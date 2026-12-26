import { createSign } from 'node:crypto'

const TOKEN_ENDPOINT = 'https://oauth2.googleapis.com/token'
const ANALYTICS_ENDPOINT = 'https://analyticsdata.googleapis.com/v1beta'
const ANALYTICS_SCOPE = 'https://www.googleapis.com/auth/analytics.readonly'
const REPORT_PERIOD_DAYS = 90

type ServiceAccount = {
  client_email: string
  private_key: string
}

type AnalyticsMetric = 'activeUsers' | 'sessions' | 'screenPageViews' | 'engagementRate'

export type GoogleAnalyticsDailyRow = {
  date: string
  activeUsers: number
  sessions: number
  screenPageViews: number
  engagementRate: number
}

export type GoogleAnalyticsReport = {
  periodDays: number
  summary: Omit<GoogleAnalyticsDailyRow, 'date'>
  daily: GoogleAnalyticsDailyRow[]
  sources: { sourceMedium: string; sessions: number }[]
}

export type GoogleAnalyticsErrorCode =
  | 'analytics_not_configured'
  | 'analytics_configuration_invalid'
  | 'analytics_auth_failed'
  | 'analytics_report_failed'
  | 'analytics_response_invalid'

export class GoogleAnalyticsError extends Error {
  constructor(readonly code: GoogleAnalyticsErrorCode) {
    super(code)
    this.name = 'GoogleAnalyticsError'
  }
}

type AccessTokenCache = { token: string; expiresAt: number }

let accessTokenCache: AccessTokenCache | null = null
let accessTokenRequest: Promise<string> | null = null

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function readServiceAccount(): { propertyId: string; serviceAccount: ServiceAccount } {
  const propertyId = process.env._GOOGLE_ANALYTICS_PROPERTY_ID?.trim()
  const serviceAccountJson = process.env._GOOGLE_ANALYTICS_SERVICE_ACCOUNT_JSON?.trim()
  if (!propertyId || !serviceAccountJson) {
    throw new GoogleAnalyticsError('analytics_not_configured')
  }
  if (!/^\d+$/.test(propertyId)) {
    throw new GoogleAnalyticsError('analytics_configuration_invalid')
  }

  let credentials: unknown
  try {
    credentials = JSON.parse(serviceAccountJson)
  } catch {
    throw new GoogleAnalyticsError('analytics_configuration_invalid')
  }

  if (
    !isRecord(credentials) ||
    typeof credentials.client_email !== 'string' ||
    typeof credentials.private_key !== 'string' ||
    !credentials.client_email.trim() ||
    !credentials.private_key.trim()
  ) {
    throw new GoogleAnalyticsError('analytics_configuration_invalid')
  }

  return {
    propertyId,
    serviceAccount: {
      client_email: credentials.client_email,
      private_key: credentials.private_key.replace(/\\n/g, '\n'),
    },
  }
}

function encodeBase64Url(value: string): string {
  return Buffer.from(value).toString('base64url')
}

function createSignedAssertion(serviceAccount: ServiceAccount): string {
  const now = Math.floor(Date.now() / 1000)
  const header = encodeBase64Url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }))
  const claims = encodeBase64Url(JSON.stringify({
    iss: serviceAccount.client_email,
    scope: ANALYTICS_SCOPE,
    aud: TOKEN_ENDPOINT,
    iat: now,
    exp: now + 3600,
  }))
  const unsignedAssertion = `${header}.${claims}`

  try {
    const signer = createSign('RSA-SHA256')
    signer.update(unsignedAssertion)
    signer.end()
    return `${unsignedAssertion}.${signer.sign(serviceAccount.private_key, 'base64url')}`
  } catch {
    throw new GoogleAnalyticsError('analytics_configuration_invalid')
  }
}

async function requestAccessToken(serviceAccount: ServiceAccount): Promise<string> {
  const response = await fetch(TOKEN_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: createSignedAssertion(serviceAccount),
    }),
    cache: 'no-store',
    signal: AbortSignal.timeout(10_000),
  })

  if (!response.ok) throw new GoogleAnalyticsError('analytics_auth_failed')

  const payload: unknown = await response.json()
  if (
    !isRecord(payload) ||
    typeof payload.access_token !== 'string' ||
    typeof payload.expires_in !== 'number'
  ) {
    throw new GoogleAnalyticsError('analytics_response_invalid')
  }

  accessTokenCache = {
    token: payload.access_token,
    expiresAt: Date.now() + Math.max(payload.expires_in - 60, 0) * 1000,
  }
  return payload.access_token
}

async function getAccessToken(serviceAccount: ServiceAccount): Promise<string> {
  if (accessTokenCache && accessTokenCache.expiresAt > Date.now()) {
    return accessTokenCache.token
  }
  if (!accessTokenRequest) {
    accessTokenRequest = requestAccessToken(serviceAccount).finally(() => {
      accessTokenRequest = null
    })
  }
  return accessTokenRequest
}

function toMetricValue(row: unknown, index: number): number {
  if (!isRecord(row) || !Array.isArray(row.metricValues)) {
    throw new GoogleAnalyticsError('analytics_response_invalid')
  }
  const metric = row.metricValues[index]
  if (!isRecord(metric) || typeof metric.value !== 'string') {
    throw new GoogleAnalyticsError('analytics_response_invalid')
  }
  const value = Number(metric.value)
  if (!Number.isFinite(value)) throw new GoogleAnalyticsError('analytics_response_invalid')
  return value
}

function toDimensionValue(row: unknown, index: number): string {
  if (!isRecord(row) || !Array.isArray(row.dimensionValues)) {
    throw new GoogleAnalyticsError('analytics_response_invalid')
  }
  const dimension = row.dimensionValues[index]
  if (!isRecord(dimension) || typeof dimension.value !== 'string') {
    throw new GoogleAnalyticsError('analytics_response_invalid')
  }
  return dimension.value
}

function readReportRows(report: unknown): unknown[] {
  if (!isRecord(report)) throw new GoogleAnalyticsError('analytics_response_invalid')
  if (report.rows === undefined) return []
  if (!Array.isArray(report.rows)) throw new GoogleAnalyticsError('analytics_response_invalid')
  return report.rows
}

function readReportTotal(report: unknown): Omit<GoogleAnalyticsDailyRow, 'date'> {
  if (!isRecord(report) || !Array.isArray(report.totals) || !report.totals[0]) {
    throw new GoogleAnalyticsError('analytics_response_invalid')
  }
  return {
    activeUsers: toMetricValue(report.totals[0], 0),
    sessions: toMetricValue(report.totals[0], 1),
    screenPageViews: toMetricValue(report.totals[0], 2),
    engagementRate: toMetricValue(report.totals[0], 3),
  }
}

export async function getGoogleAnalyticsReport(): Promise<GoogleAnalyticsReport> {
  const { propertyId, serviceAccount } = readServiceAccount()
  const accessToken = await getAccessToken(serviceAccount)
  const response = await fetch(
    `${ANALYTICS_ENDPOINT}/properties/${propertyId}:batchRunReports`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        requests: [
          {
            dateRanges: [{ startDate: `${REPORT_PERIOD_DAYS}daysAgo`, endDate: 'yesterday' }],
            dimensions: [{ name: 'date' }],
            metrics: [
              { name: 'activeUsers' },
              { name: 'sessions' },
              { name: 'screenPageViews' },
              { name: 'engagementRate' },
            ],
            metricAggregations: ['TOTAL'],
            orderBys: [{ dimension: { dimensionName: 'date' } }],
            limit: '100',
          },
          {
            dateRanges: [{ startDate: `${REPORT_PERIOD_DAYS}daysAgo`, endDate: 'yesterday' }],
            dimensions: [{ name: 'sessionSourceMedium' }],
            metrics: [{ name: 'sessions' }],
            orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
            limit: '8',
          },
        ],
      }),
      cache: 'no-store',
      signal: AbortSignal.timeout(15_000),
    },
  )

  if (!response.ok) throw new GoogleAnalyticsError('analytics_report_failed')
  const payload: unknown = await response.json()
  if (!isRecord(payload) || !Array.isArray(payload.reports) || payload.reports.length !== 2) {
    throw new GoogleAnalyticsError('analytics_response_invalid')
  }

  const dailyRows = readReportRows(payload.reports[0]).map((row) => {
    const rawDate = toDimensionValue(row, 0)
    if (!/^\d{8}$/.test(rawDate)) {
      throw new GoogleAnalyticsError('analytics_response_invalid')
    }
    return {
      date: `${rawDate.slice(0, 4)}-${rawDate.slice(4, 6)}-${rawDate.slice(6, 8)}`,
      activeUsers: toMetricValue(row, 0),
      sessions: toMetricValue(row, 1),
      screenPageViews: toMetricValue(row, 2),
      engagementRate: toMetricValue(row, 3),
    }
  })
  const sources = readReportRows(payload.reports[1]).map((row) => ({
    sourceMedium: toDimensionValue(row, 0),
    sessions: toMetricValue(row, 0),
  }))

  return {
    periodDays: REPORT_PERIOD_DAYS,
    summary: readReportTotal(payload.reports[0]),
    daily: dailyRows,
    sources,
  }
}
