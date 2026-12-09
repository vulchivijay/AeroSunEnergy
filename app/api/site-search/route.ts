import { withApiLogging } from '@/lib/apiLogging'

export const runtime = 'nodejs'

const MAX_QUERY_LENGTH = 120
const MAX_BODY_BYTES = 2048
const MAX_REQUESTS_PER_MINUTE = 12
const RATE_LIMIT_WINDOW_MS = 60_000
const rateLimitBuckets = new Map<string, { count: number; resetsAt: number }>()

type SearchResult = {
  title: string
  link: string
  snippet: string
}

function jsonResponse(body: unknown, status: number, headers?: HeadersInit): Response {
  return Response.json(body, {
    status,
    headers: {
      'Cache-Control': 'no-store',
      ...headers,
    },
  })
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function getClientKey(request: Request): string {
  const forwardedFor = request.headers.get('x-forwarded-for')?.split(',')[0].trim()
  return forwardedFor || request.headers.get('x-real-ip')?.trim() || 'unknown'
}

function isRateLimited(request: Request): boolean {
  const now = Date.now()
  const clientKey = getClientKey(request)
  const existing = rateLimitBuckets.get(clientKey)

  if (!existing || existing.resetsAt <= now) {
    rateLimitBuckets.set(clientKey, {
      count: 1,
      resetsAt: now + RATE_LIMIT_WINDOW_MS,
    })
    if (rateLimitBuckets.size > 1000) {
      for (const [key, bucket] of rateLimitBuckets) {
        if (bucket.resetsAt <= now) rateLimitBuckets.delete(key)
      }
    }
    return false
  }

  if (existing.count >= MAX_REQUESTS_PER_MINUTE) return true
  existing.count += 1
  return false
}

function toSearchResult(value: unknown): SearchResult | null {
  if (!isRecord(value)) return null
  const title = typeof value.title === 'string' ? value.title.trim() : ''
  const snippet = typeof value.snippet === 'string' ? value.snippet.trim() : ''
  const rawLink = typeof value.link === 'string' ? value.link : ''
  if (!title || !rawLink) return null

  try {
    const url = new URL(rawLink)
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return null
    return { title, link: url.toString(), snippet }
  } catch {
    return null
  }
}

async function postSiteSearch(request: Request): Promise<Response> {
  const origin = request.headers.get('origin')
  if (origin && origin !== new URL(request.url).origin) {
    return jsonResponse({ error: 'invalid_origin' }, 403)
  }

  const contentLength = Number(request.headers.get('content-length') ?? '0')
  if (contentLength > MAX_BODY_BYTES) {
    return jsonResponse({ error: 'request_too_large' }, 413)
  }

  let rawBody: string
  try {
    rawBody = await request.text()
  } catch {
    return jsonResponse({ error: 'invalid_request_body' }, 400)
  }
  if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
    return jsonResponse({ error: 'request_too_large' }, 413)
  }

  let body: unknown
  try {
    body = JSON.parse(rawBody)
  } catch {
    return jsonResponse({ error: 'invalid_request_body' }, 400)
  }

  const query = isRecord(body) && typeof body.query === 'string'
    ? body.query.trim()
    : ''
  if (query.length === 0 || query.length > MAX_QUERY_LENGTH) {
    return jsonResponse({ error: 'invalid_query' }, 400)
  }
  if (isRateLimited(request)) {
    return jsonResponse(
      { error: 'rate_limited' },
      429,
      { 'Retry-After': String(RATE_LIMIT_WINDOW_MS / 1000) },
    )
  }

  const apiKey = process.env._GOOGLE_CUSTOM_SEARCH_API_KEY?.trim()
  const cx = process.env._GOOGLE_CUSTOM_SEARCH_CX?.trim()
  if (!apiKey || !cx) {
    console.error('Site search is unavailable because its server configuration is incomplete.')
    return jsonResponse({ error: 'search_unavailable' }, 503)
  }

  const searchUrl = new URL('https://www.googleapis.com/customsearch/v1')
  searchUrl.searchParams.set('key', apiKey)
  searchUrl.searchParams.set('cx', cx)
  searchUrl.searchParams.set('q', query)
  searchUrl.searchParams.set('num', '8')

  let upstreamResponse: Response
  try {
    upstreamResponse = await fetch(searchUrl, {
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    })
  } catch (error) {
    console.error(
      'Google Custom Search request failed.',
      error instanceof Error ? error.name : 'UNKNOWN',
    )
    return jsonResponse({ error: 'search_provider_unavailable' }, 502)
  }

  if (!upstreamResponse.ok) {
    console.error('Google Custom Search returned an unsuccessful response.', {
      status: upstreamResponse.status,
    })
    return jsonResponse({ error: 'search_provider_unavailable' }, 502)
  }

  let payload: unknown
  try {
    payload = await upstreamResponse.json()
  } catch (error) {
    console.error(
      'Google Custom Search returned an invalid response.',
      error instanceof Error ? error.name : 'UNKNOWN',
    )
    return jsonResponse({ error: 'invalid_search_response' }, 502)
  }

  const items = isRecord(payload) && Array.isArray(payload.items) ? payload.items : []
  const results = items
    .map(toSearchResult)
    .filter((result): result is SearchResult => result !== null)
    .slice(0, 8)

  return jsonResponse({ results }, 200)
}

export const POST = withApiLogging(postSiteSearch)
