import { randomBytes } from 'node:crypto'
import { z } from 'zod'
import { ObjectId } from 'mongodb'
import { withApiLogging } from '@/lib/apiLogging'
import { getDatabase } from '@/lib/auth/database'
import { COLLECTIONS } from '@/lib/auth/collections'
import { saveSubmissionUnlessDuplicate } from '@/lib/formSubmissionIdentity'
import { createIndianMobileSchema } from '@/lib/validation/contact'
import {
  getApiErrorCode,
  jsonNoStore,
  readApiJsonBody,
  type ApiJsonBodyResult,
} from '@/lib/apiRequest'

export const runtime = 'nodejs'

const MAX_REQUEST_LENGTH = 8_192

const indianMobileSchema = createIndianMobileSchema('Enter a valid Indian mobile number.')

const referralSchema = z
  .object({
    referrerName: z.string().trim().min(2).max(100),
    referrerPhone: indianMobileSchema,
    referredName: z.string().trim().min(2).max(100),
    referredPhone: indianMobileSchema,
    postalCode: z.string().regex(/^\d{6}$/),
    propertyType: z.enum(['house', 'apartment', 'commercial', 'other']),
    consent: z.literal(true),
  })
  .strict()
  .superRefine((referral, context) => {
    if (referral.referrerPhone === referral.referredPhone) {
      context.addIssue({
        code: 'custom',
        path: ['referredPhone'],
        message: 'Referral contact must be different from referrer contact.',
      })
    }
  })

async function postReferral(request: Request) {
  let body: ApiJsonBodyResult
  try {
    body = await readApiJsonBody(request, MAX_REQUEST_LENGTH)
  } catch (error) {
    console.error('Referral request body could not be read.', getApiErrorCode(error))
    return jsonNoStore({ error: 'invalid_request' }, 400)
  }

  if (!body.ok) {
    return jsonNoStore({ error: body.error }, body.status)
  }

  const parsed = referralSchema.safeParse(body.data)
  if (!parsed.success) {
    return jsonNoStore({ error: 'invalid_input' }, 400)
  }

  const referral = parsed.data
  const referenceCode = `ASR-${randomBytes(8).toString('hex').toUpperCase()}`

  try {
    const now = new Date()
    const database = await getDatabase()
    const saved = await saveSubmissionUnlessDuplicate(
      database,
      [
        { name: referral.referrerName, phone: referral.referrerPhone },
        { name: referral.referredName, phone: referral.referredPhone },
      ],
      () =>
        database.collection(COLLECTIONS.referrals).insertOne({
          _id: new ObjectId(),
          reference_code: referenceCode,
          referrer_name: referral.referrerName,
          referrer_phone: referral.referrerPhone,
          referred_name: referral.referredName,
          referred_phone: referral.referredPhone,
          postal_code: referral.postalCode,
          property_type: referral.propertyType,
          status: 'new',
          referrer_permission_confirmed_at: now,
          created_at: now,
          updated_at: now,
        }),
    )
    if (saved.duplicate) {
      return jsonNoStore({ error: 'duplicate_submission' }, 409)
    }

    return jsonNoStore({ referenceCode }, 201)
  } catch (error) {
    console.error('Referral submission failed.', getApiErrorCode(error))
    return jsonNoStore({ error: 'service_unavailable' }, 503)
  }
}

export const POST = withApiLogging(postReferral)
