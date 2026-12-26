import { withApiLogging } from '@/lib/apiLogging'
import { getDashboardAccess, isDashboardAccessResponse } from '@/lib/auth/dashboardAccess'
import { getGoogleAnalyticsReport, GoogleAnalyticsError } from '@/lib/googleAnalytics'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

function jsonResponse(body: unknown, status = 200): Response {
  return Response.json(body, {
    status,
    headers: { 'Cache-Control': 'no-store' },
  })
}

async function getAnalytics(request: Request): Promise<Response> {
  const access = await getDashboardAccess(request)
  if (isDashboardAccessResponse(access)) return access.response

  try {
    return jsonResponse(await getGoogleAnalyticsReport())
  } catch (error) {
    const code = error instanceof GoogleAnalyticsError
      ? error.code
      : 'analytics_unavailable'
    console.error('Dashboard Google Analytics report failed.', { code })
    return jsonResponse({ error: code }, 503)
  }
}

export const GET = withApiLogging(getAnalytics)
