import { ObjectId } from 'mongodb'
import { z } from 'zod'
import { withApiLogging } from '@/lib/apiLogging'
import { COLLECTIONS } from '@/lib/auth/collections'
import { getDatabase } from '@/lib/auth/database'
import type { CustomerReviewDocument } from '@/lib/customerReviews'
import { indianStates } from '@/lib/contactFormOptions'

export const runtime = 'nodejs'

const MAX_REQUEST_LENGTH = 16 * 1024
const reviewSchema = z
  .object({
    fullName: z.string().trim().min(2).max(80),
    email: z.string().trim().email().max(254),
    townCity: z.string().trim().min(2).max(100),
    state: z.enum(indianStates),
    review: z.string().trim().min(20).max(1200),
    consent: z.literal(true),
    website: z.string().max(0).optional(),
  })
  .strict()

function jsonResponse(body: unknown, status: number): Response {
  return Response.json(body, {
    status,
    headers: { 'Cache-Control': 'no-store' },
  })
}

function getErrorCode(error: unknown): string {
  if (typeof error === 'object' && error !== null) {
    const name = 'name' in error && typeof error.name === 'string' ? error.name : undefined
    const code =
      'code' in error && (typeof error.code === 'string' || typeof error.code === 'number')
        ? String(error.code)
        : undefined
    if (name && code) return `${name} (${code})`
    if (name) return name
    if (code) return code
  }
  return 'UNKNOWN'
}

async function readJsonBody(
  request: Request,
): Promise<{ value: unknown } | { response: Response }> {
  const contentType = request.headers.get('content-type')?.split(';', 1)[0].trim().toLowerCase()
  if (contentType !== 'application/json') {
    return { response: jsonResponse({ error: 'invalid_content_type' }, 415) }
  }

  const contentLength = Number(request.headers.get('content-length') ?? '0')
  if (contentLength > MAX_REQUEST_LENGTH) {
    return { response: jsonResponse({ error: 'request_too_large' }, 413) }
  }

  try {
    const text = await request.text()
    if (new TextEncoder().encode(text).byteLength > MAX_REQUEST_LENGTH) {
      return { response: jsonResponse({ error: 'request_too_large' }, 413) }
    }
    return { value: JSON.parse(text) as unknown }
  } catch {
    return { response: jsonResponse({ error: 'invalid_request_body' }, 400) }
  }
}

async function postCustomerReview(request: Request): Promise<Response> {
  const body = await readJsonBody(request)
  if ('response' in body) return body.response

  const parsed = reviewSchema.safeParse(body.value)
  if (!parsed.success || parsed.data.website) {
    return jsonResponse({ error: 'invalid_input' }, 400)
  }

  const now = new Date()
  const data = parsed.data

  try {
    const database = await getDatabase()
    await database.collection<CustomerReviewDocument>(COLLECTIONS.customerReviews).insertOne({
      _id: new ObjectId(),
      full_name: data.fullName,
      email: data.email.toLowerCase(),
      town_city: data.townCity,
      state: data.state,
      review: data.review,
      consent: true,
      status: 'pending',
      created_at: now,
      updated_at: now,
    })
    return jsonResponse({ submitted: true }, 201)
  } catch (error) {
    console.error('Customer review submission failed.', getErrorCode(error))
    return jsonResponse({ error: 'service_unavailable' }, 503)
  }
}

export const POST = withApiLogging(postCustomerReview)
