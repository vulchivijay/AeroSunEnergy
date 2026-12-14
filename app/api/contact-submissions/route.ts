import { randomBytes } from 'node:crypto'
import { ObjectId } from 'mongodb'
import { z } from 'zod'
import { withApiLogging } from '@/lib/apiLogging'
import { getDatabase, type WebsiteFormSubmissionDocument, type WebsiteFormSubmissionValue } from '@/lib/auth/database'
import { COLLECTIONS } from '@/lib/auth/collections'
import { queueFormNotification } from '@/lib/formSubmissionNotification'
import { saveSubmissionUnlessDuplicate } from '@/lib/formSubmissionIdentity'
import { isValidEmailAddress, normalizeIndianMobileNumber } from '@/lib/validation/contact'
import { electricityBillOptions, financingOptions, indianStates, solarNeedOptions } from '@/lib/contactFormOptions'

export const runtime = 'nodejs'

const MAX_REQUEST_LENGTH = 64 * 1024

const contactSchema = z.object({
  fullName: z.string().trim().min(2).max(100),
  email: z.string().trim().max(254),
  phone: z.string().trim().max(13).optional(),
  solarNeed: z.string().trim().optional(),
  state: z.string().trim().optional(),
  townCity: z.string().trim().min(2).max(100),
  monthlyAverageElectricityBill: z.string().trim().optional(),
  interestedInFinancing: z.string().trim().optional(),
  projectType: z.string().trim().optional(),
  usage: z.string().trim().optional(),
  message: z.string().trim().optional(),
}).strict()

function jsonResponse(body: unknown, status: number): Response {
  return Response.json(body, {
    status,
    headers: { 'Cache-Control': 'no-store' },
  })
}

function getErrorCode(error: unknown): string {
  if (typeof error === 'object' && error !== null) {
    const name = 'name' in error && typeof error.name === 'string' ? error.name : undefined
    const code = 'code' in error && (typeof error.code === 'string' || typeof error.code === 'number')
      ? String(error.code)
      : undefined
    if (name && code) return `${name} (${code})`
    if (name) return name
    if (code) return code
  }
  return 'UNKNOWN'
}

async function readBody(request: Request): Promise<unknown | null> {
  const contentType = request.headers.get('content-type')?.split(';', 1)[0].trim().toLowerCase()
  if (contentType !== 'application/json') return null
  const contentLength = Number(request.headers.get('content-length') ?? 0)
  if (contentLength > MAX_REQUEST_LENGTH) return null
  try {
    const text = await request.text()
    if (new TextEncoder().encode(text).byteLength > MAX_REQUEST_LENGTH) return null
    return JSON.parse(text) as unknown
  } catch {
    return null
  }
}

async function postContact(request: Request): Promise<Response> {
  const body = await readBody(request)
  const parsed = contactSchema.safeParse(body)
  if (!parsed.success || !isValidEmailAddress(parsed.data.email)) {
    return jsonResponse({ error: 'invalid_input' }, 400)
  }

  const data = parsed.data
  const hasQualificationFields = Boolean(
    data.solarNeed || data.state || data.monthlyAverageElectricityBill || data.interestedInFinancing,
  )

  if (hasQualificationFields) {
    if (
      !data.phone ||
      !normalizeIndianMobileNumber(data.phone) ||
      !solarNeedOptions.some((option) => option.value === data.solarNeed) ||
      !indianStates.some((state) => state === data.state) ||
      !electricityBillOptions.some((option) => option.value === data.monthlyAverageElectricityBill) ||
      (data.interestedInFinancing &&
        !financingOptions.some((option) => option.value === data.interestedInFinancing))
    ) {
      return jsonResponse({ error: 'invalid_input' }, 400)
    }
  } else if (!data.projectType && (!data.message || data.message.trim().length < 10)) {
    return jsonResponse({ error: 'invalid_input' }, 400)
  }

  const payload: Record<string, WebsiteFormSubmissionValue> = {
    fullName: data.fullName,
    email: data.email,
    townCity: data.townCity,
  }
  if (data.phone) {
    const phone = normalizeIndianMobileNumber(data.phone)
    if (phone) payload.phone = phone
  }
  for (const [key, value] of Object.entries(data)) {
    if (
      key === 'fullName' ||
      key === 'email' ||
      key === 'phone' ||
      key === 'townCity' ||
      !value
    ) continue
    payload[key] = value
  }

  const referenceCode = `ACF-${randomBytes(8).toString('hex').toUpperCase()}`
  const now = new Date()

  try {
    const database = await getDatabase()
    const saved = await saveSubmissionUnlessDuplicate(database, {
      email: payload.email,
      phone: payload.phone,
      name: payload.fullName,
    }, () =>
      database.collection<WebsiteFormSubmissionDocument>(COLLECTIONS.contactSubmissions).insertOne({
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
      return jsonResponse({ error: 'duplicate_submission' }, 409)
    }

    try {
      await queueFormNotification(database, 'contact', referenceCode, payload, now)
    } catch (error) {
      console.error(
        'Contact form was saved, but its email notification could not be queued.',
        getErrorCode(error),
      )
      return jsonResponse(
        { error: 'email_notification_unavailable', referenceCode, submissionSaved: true },
        503,
      )
    }

    return jsonResponse({ referenceCode }, 201)
  } catch (error) {
    console.error('Contact form submission failed.', getErrorCode(error))
    return jsonResponse({ error: 'service_unavailable' }, 503)
  }
}

export const POST = withApiLogging(postContact)
