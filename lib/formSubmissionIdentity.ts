import type { Db, Document } from 'mongodb'
import { COLLECTIONS } from '@/lib/auth/collections'
import { normalizeIndianMobileNumber } from '@/lib/validation/contact'

const existingSubmissionFields = [
  { formType: 'contact', collection: COLLECTIONS.contactSubmissions, email: 'email', phone: 'phone' },
  { formType: 'customer_enquiry', collection: COLLECTIONS.customerEnquirySubmissions, email: 'customer_email', phone: 'mobile_number' },
  { formType: 'warranty_policy', collection: COLLECTIONS.warrantyPolicySubmissions, email: 'email', phone: 'phone' },
  { formType: 'purchase_order', collection: COLLECTIONS.purchaseOrderSubmissions, email: 'email', phone: 'phone' },
  { formType: 'invoice_receipt', collection: COLLECTIONS.invoiceReceiptSubmissions, email: 'email', phone: 'phone' },
  { formType: 'customer_agreement', collection: COLLECTIONS.customerAgreementSubmissions, email: 'email', phone: 'phone' },
  { formType: 'installation_checklist', collection: COLLECTIONS.installationChecklistSubmissions, email: 'email', phone: 'phone' },
  { formType: 'energy_savings_report', collection: COLLECTIONS.energySavingsReportSubmissions, email: 'email', phone: 'phone' },
] as const

type SubmissionIdentitySaveResult<T> =
  | { duplicate: true }
  | { duplicate: false; result: T }

function isDuplicateKeyError(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    (error.code === 11000 || error.code === '11000')
  )
}

function escapeRegularExpression(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function getPayloadValue(document: Document, field: string): unknown {
  const payload = document.payload
  if (typeof payload !== 'object' || payload === null || Array.isArray(payload)) return undefined
  return (payload as Record<string, unknown>)[field]
}

export function getSubmissionIdentityForForm(
  formType: string,
  data: Record<string, unknown>,
): { email: unknown; phone: unknown } {
  const fields = existingSubmissionFields.find((submission) => submission.formType === formType)
  return fields
    ? { email: data[fields.email], phone: data[fields.phone] }
    : { email: undefined, phone: undefined }
}

async function hasExistingSubmission(
  database: Db,
  email: string,
  phone: string,
): Promise<boolean> {
  const candidates = await Promise.all(existingSubmissionFields.map(async (fields) => {
    const emailPath = `payload.${fields.email}`
    const phonePath = `payload.${fields.phone}`
    const documents = await database
      .collection<Document>(fields.collection)
      .find({
        [emailPath]: {
          $regex: `^${escapeRegularExpression(email)}$`,
          $options: 'i',
        },
      })
      .project({ [phonePath]: 1 })
      .toArray()
    return { documents, phoneField: fields.phone }
  }))

  return candidates.some(({ documents, phoneField }) =>
    documents.some((document) =>
      normalizeIndianMobileNumber(String(getPayloadValue(document, phoneField) ?? '')) === phone,
    ),
  )
}

export async function saveSubmissionUnlessDuplicate<T>(
  database: Db,
  email: unknown,
  phone: unknown,
  save: () => Promise<T>,
): Promise<SubmissionIdentitySaveResult<T>> {
  const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : ''
  const normalizedPhone = typeof phone === 'string' ? normalizeIndianMobileNumber(phone) : null
  if (!normalizedEmail || !normalizedPhone) {
    return { duplicate: false, result: await save() }
  }

  const identity = database.collection(COLLECTIONS.submissionIdentities)
  if (await identity.findOne({ email: normalizedEmail, phone: normalizedPhone }, { projection: { _id: 1 } })) {
    return { duplicate: true }
  }

  if (await hasExistingSubmission(database, normalizedEmail, normalizedPhone)) {
    return { duplicate: true }
  }

  try {
    await identity.insertOne({
      email: normalizedEmail,
      phone: normalizedPhone,
      created_at: new Date(),
    })
  } catch (error) {
    if (isDuplicateKeyError(error)) return { duplicate: true }
    throw error
  }

  try {
    return { duplicate: false, result: await save() }
  } catch (error) {
    try {
      await identity.deleteOne({ email: normalizedEmail, phone: normalizedPhone })
    } catch (cleanupError) {
      console.error(
        'Unable to release a form-submission identity reservation.',
        cleanupError instanceof Error ? cleanupError.name : 'UNKNOWN',
      )
    }
    throw error
  }
}
