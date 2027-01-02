import { ObjectId } from 'mongodb'
import { withApiLogging } from '@/lib/apiLogging'
import { COLLECTIONS } from '@/lib/auth/collections'
import { getDatabase } from '@/lib/auth/database'
import type { CustomerReviewDocument } from '@/lib/customerReviews'
import { customerReviewSubmissionSchema } from '@/lib/validation/customerReviewSubmission'
import {
  getApiErrorCode,
  jsonNoStore,
  readApiJsonBody,
  type ApiJsonBodyResult,
} from '@/lib/apiRequest'

export const runtime = 'nodejs'

const MAX_REQUEST_LENGTH = 16 * 1024
async function postCustomerReview(request: Request): Promise<Response> {
  let body: ApiJsonBodyResult
  try {
    body = await readApiJsonBody(request, MAX_REQUEST_LENGTH, {
      invalidJson: 'invalid_request_body',
    })
  } catch (error) {
    console.error('Customer review request body could not be read.', getApiErrorCode(error))
    return jsonNoStore({ error: 'invalid_request_body' }, 400)
  }
  if (!body.ok) return jsonNoStore({ error: body.error }, body.status)

  const parsed = customerReviewSubmissionSchema.safeParse(body.data)
  if (!parsed.success || parsed.data.website) {
    return jsonNoStore({ error: 'invalid_input' }, 400)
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
    return jsonNoStore({ submitted: true }, 201)
  } catch (error) {
    console.error('Customer review submission failed.', getApiErrorCode(error))
    return jsonNoStore({ error: 'service_unavailable' }, 503)
  }
}

export const POST = withApiLogging(postCustomerReview)
