import { randomBytes } from 'node:crypto'
import { Readable } from 'node:stream'
import { pipeline } from 'node:stream/promises'
import { GridFSBucket, ObjectId } from 'mongodb'
import { withApiLogging } from '@/lib/apiLogging'
import {
  getDatabase,
  type WebsiteFormSubmissionDocument,
  type WebsiteFormSubmissionValue,
} from '@/lib/auth/database'
import { COLLECTIONS } from '@/lib/auth/collections'
import { queueFormNotification } from '@/lib/formSubmissionNotification'
import { saveSubmissionUnlessDuplicate } from '@/lib/formSubmissionIdentity'
import { isValidEmailAddress, normalizeIndianMobileNumber } from '@/lib/validation/contact'

export const runtime = 'nodejs'

const MAX_FILE_BYTES = 10 * 1024 * 1024
const MAX_REQUEST_BYTES = MAX_FILE_BYTES + 128 * 1024
const BILL_BUCKET_NAME = COLLECTIONS.reportBills
const allowedContentTypes = new Set(['application/pdf', 'image/jpeg', 'image/png'])

type MultipartResult = { formData: FormData } | { response: Response }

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

async function readBoundedMultipart(request: Request): Promise<MultipartResult> {
  const contentType = request.headers.get('content-type')?.toLowerCase() ?? ''
  if (!contentType.startsWith('multipart/form-data;')) {
    return { response: jsonResponse({ error: 'multipart_required' }, 415) }
  }

  const contentLength = Number(request.headers.get('content-length') ?? '0')
  if (Number.isFinite(contentLength) && contentLength > MAX_REQUEST_BYTES) {
    return { response: jsonResponse({ error: 'request_too_large' }, 413) }
  }

  const reader = request.body?.getReader()
  if (!reader) return { response: jsonResponse({ error: 'invalid_request_body' }, 400) }

  const chunks: Uint8Array[] = []
  let totalBytes = 0
  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    totalBytes += value.byteLength
    if (totalBytes > MAX_REQUEST_BYTES) {
      void reader.cancel().catch((error: unknown) => {
        console.error('Could not cancel an oversized energy report request.', getErrorCode(error))
      })
      return { response: jsonResponse({ error: 'request_too_large' }, 413) }
    }
    chunks.push(value)
  }

  const body = new Uint8Array(totalBytes)
  let offset = 0
  for (const chunk of chunks) {
    body.set(chunk, offset)
    offset += chunk.byteLength
  }

  const headers = new Headers(request.headers)
  headers.delete('content-length')
  try {
    const boundedRequest = new Request(request.url, {
      method: 'POST',
      headers,
      body,
    })
    return { formData: await boundedRequest.formData() }
  } catch {
    return { response: jsonResponse({ error: 'invalid_multipart_body' }, 400) }
  }
}

function detectBillContentType(bytes: Buffer): string | null {
  if (bytes.subarray(0, 5).toString('ascii') === '%PDF-') return 'application/pdf'
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return 'image/jpeg'
  if (bytes.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) {
    return 'image/png'
  }
  return null
}

function getStringField(formData: FormData, field: string): string {
  const value = formData.get(field)
  return typeof value === 'string' ? value.trim() : ''
}

async function postReport(request: Request): Promise<Response> {
  const parsed = await readBoundedMultipart(request)
  if ('response' in parsed) return parsed.response

  const formData = parsed.formData
  const name = getStringField(formData, 'name')
  const company = getStringField(formData, 'company')
  const submittedPhone = getStringField(formData, 'phone')
  const email = getStringField(formData, 'email')
  const location = getStringField(formData, 'location')
  const browserLanguage = getStringField(formData, 'browserLanguage')
  const submittedLatitude = getStringField(formData, 'latitude')
  const submittedLongitude = getStringField(formData, 'longitude')
  const submittedLocationAccuracy = getStringField(formData, 'locationAccuracy')
  const latitude = Number(submittedLatitude)
  const longitude = Number(submittedLongitude)
  const locationAccuracy = Number(submittedLocationAccuracy)
  const phone = normalizeIndianMobileNumber(submittedPhone)
  const uploadedBills = formData.getAll('electricityBill')

  if (
    name.length < 2 ||
    name.length > 100 ||
    company.length > 120 ||
    !phone ||
    !isValidEmailAddress(email) ||
    location.length < 2 ||
    location.length > 150
  ) {
    return jsonResponse({ error: 'invalid_form_fields' }, 400)
  }
  if (uploadedBills.length !== 1 || !(uploadedBills[0] instanceof File) || uploadedBills[0].size === 0) {
    return jsonResponse({ error: 'bill_required' }, 400)
  }
  const uploadedBill = uploadedBills[0]
  if (uploadedBill.size > MAX_FILE_BYTES) {
    return jsonResponse({ error: 'bill_too_large' }, 413)
  }

  const billBytes = Buffer.from(await uploadedBill.arrayBuffer())
  const detectedContentType = detectBillContentType(billBytes)
  if (
    !detectedContentType ||
    !allowedContentTypes.has(detectedContentType) ||
    (uploadedBill.type && uploadedBill.type !== detectedContentType)
  ) {
    return jsonResponse({ error: 'unsupported_bill_type' }, 415)
  }

  const extension = detectedContentType === 'application/pdf'
    ? 'pdf'
    : detectedContentType === 'image/jpeg'
      ? 'jpg'
      : 'png'
  const referenceCode = `AESR-${randomBytes(8).toString('hex').toUpperCase()}`
  const uploadedBillId = new ObjectId()
  const receivedAt = new Date()
  const payload: Record<string, WebsiteFormSubmissionValue> = {
    name,
    company,
    phone,
    email,
    location,
    browserLanguage,
    uploadedBillId: uploadedBillId.toHexString(),
  }
  if (
    submittedLatitude &&
    submittedLongitude &&
    Number.isFinite(latitude) &&
    Number.isFinite(longitude) &&
    latitude >= -90 &&
    latitude <= 90 &&
    longitude >= -180 &&
    longitude <= 180
  ) {
    payload.latitude = latitude
    payload.longitude = longitude
    if (Number.isFinite(locationAccuracy) && locationAccuracy >= 0) {
      payload.locationAccuracy = locationAccuracy
    }
  }

  try {
    const database = await getDatabase()
    const bucket = new GridFSBucket(database, { bucketName: BILL_BUCKET_NAME })
    const saved = await saveSubmissionUnlessDuplicate(database, { email, phone, name }, async () => {
      try {
        await pipeline(
          Readable.from([billBytes]),
          bucket.openUploadStreamWithId(uploadedBillId, `${referenceCode}.${extension}`, {
            metadata: { referenceCode, contentType: detectedContentType },
          }),
        )
        await database.collection<WebsiteFormSubmissionDocument>(COLLECTIONS.energySavingsReportSubmissions).insertOne({
          _id: new ObjectId(),
          reference_code: referenceCode,
          form_type: 'energy_savings_report',
          payload,
          status: 'new',
          created_at: receivedAt,
          updated_at: receivedAt,
        })
      } catch (error) {
        try {
          await bucket.delete(uploadedBillId)
        } catch (cleanupError) {
          console.error('Failed to remove an unlinked energy report bill.', getErrorCode(cleanupError))
        }
        throw error
      }
    })
    if (saved.duplicate) {
      return jsonResponse({ error: 'duplicate_submission' }, 409)
    }

    try {
      await queueFormNotification(
        database,
        'energy_savings_report',
        referenceCode,
        payload,
        receivedAt,
      )
    } catch (error) {
      console.error(
        'Energy savings report was saved, but its email notification could not be queued.',
        getErrorCode(error),
      )
      return jsonResponse(
        { error: 'email_notification_unavailable', referenceCode, submissionSaved: true },
        503,
      )
    }

    return jsonResponse({ referenceCode }, 201)
  } catch (error) {
    console.error('Energy savings report submission failed.', getErrorCode(error))
    return jsonResponse({ error: 'service_unavailable' }, 503)
  }
}

export const POST = withApiLogging(postReport)
