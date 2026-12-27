import { randomBytes } from 'node:crypto'
import { ObjectId } from 'mongodb'
import { z } from 'zod'
import { withApiLogging } from '@/lib/apiLogging'
import {
  getDatabase,
  type WebsiteFormSubmissionDocument,
  type WebsiteFormSubmissionValue,
} from '@/lib/auth/database'
import { COLLECTIONS } from '@/lib/auth/collections'
import { saveSubmissionUnlessDuplicate } from '@/lib/formSubmissionIdentity'
import { isValidEmailAddress, normalizeIndianMobileNumber } from '@/lib/validation/contact'
import {
  electricityBillOptions,
  financingOptions,
  indianStates,
  solarNeedOptions,
} from '@/lib/contactFormOptions'
import { getApiErrorCode, jsonNoStore, readApiJsonBody } from '@/lib/apiRequest'

export const runtime = 'nodejs'

const MAX_REQUEST_LENGTH = 64 * 1024

const contactSchema = z
  .object({
    fullName: z.string().trim().min(2).max(100),
    email: z.string().trim().max(254).optional(),
    phone: z.string().trim().min(10).max(13),
    pinCode: z
      .string()
      .regex(/^[1-9]\d{5}$/)
      .optional(),
    solarNeed: z.string().trim().optional(),
    state: z.string().trim().min(1).max(100),
    townCity: z.string().trim().min(2).max(100),
    monthlyAverageElectricityBill: z.string().trim().optional(),
    interestedInFinancing: z.string().trim().optional(),
    projectType: z.string().trim().optional(),
    usage: z.string().trim().optional(),
    message: z.string().trim().optional(),
  })
  .strict()

async function postContact(request: Request): Promise<Response> {
  let body: unknown
  try {
    const result = await readApiJsonBody(request, MAX_REQUEST_LENGTH)
    body = result.ok ? result.data : null
  } catch (error) {
    console.error('Contact request body could not be read.', getApiErrorCode(error))
    body = null
  }
  const parsed = contactSchema.safeParse(body)
  if (!parsed.success) return jsonNoStore({ error: 'invalid_input' }, 400)

  const data = parsed.data
  const phone = normalizeIndianMobileNumber(data.phone)
  if (
    !phone ||
    (data.email && !isValidEmailAddress(data.email)) ||
    !indianStates.some((state) => state === data.state) ||
    (data.solarNeed && !solarNeedOptions.some((option) => option.value === data.solarNeed)) ||
    (data.monthlyAverageElectricityBill &&
      !electricityBillOptions.some(
        (option) => option.value === data.monthlyAverageElectricityBill,
      )) ||
    (data.interestedInFinancing &&
      !financingOptions.some((option) => option.value === data.interestedInFinancing))
  ) {
    return jsonNoStore({ error: 'invalid_input' }, 400)
  }

  const payload: Record<string, WebsiteFormSubmissionValue> = {
    fullName: data.fullName,
    phone,
    townCity: data.townCity,
    state: data.state,
  }
  if (data.email) {
    payload.email = data.email
  }
  for (const [key, value] of Object.entries(data)) {
    if (
      key === 'fullName' ||
      key === 'email' ||
      key === 'phone' ||
      key === 'townCity' ||
      key === 'state' ||
      !value
    )
      continue
    payload[key] = value
  }

  const referenceCode = `ACF-${randomBytes(8).toString('hex').toUpperCase()}`
  const now = new Date()

  try {
    const database = await getDatabase()
    const saved = await saveSubmissionUnlessDuplicate(
      database,
      {
        email: payload.email,
        phone,
        name: payload.fullName,
      },
      () =>
        database
          .collection<WebsiteFormSubmissionDocument>(COLLECTIONS.contactSubmissions)
          .insertOne({
            _id: new ObjectId(),
            reference_code: referenceCode,
            form_type: 'contact',
            payload,
            status: 'new',
            created_at: now,
            updated_at: now,
          }),
    )
    if (saved.duplicate) {
      return jsonNoStore({ error: 'duplicate_submission' }, 409)
    }

    return jsonNoStore({ referenceCode }, 201)
  } catch (error) {
    console.error('Contact form submission failed.', getApiErrorCode(error))
    return jsonNoStore({ error: 'service_unavailable' }, 503)
  }
}

export const POST = withApiLogging(postContact)
