import { randomBytes } from 'node:crypto'
import { ObjectId } from 'mongodb'
import { withApiLogging } from '@/lib/apiLogging'
import {
  getDatabase,
  type WebsiteFormSubmissionDocument,
} from '@/lib/auth/database'
import { COLLECTIONS } from '@/lib/auth/collections'
import {
  getSubmissionIdentityForForm,
  saveSubmissionUnlessDuplicate,
} from '@/lib/formSubmissionIdentity'
import {
  isValidWebsiteSubmission,
  normalizeWebsiteSubmissionData,
  websiteSubmissionRequestSchema,
  type WebsiteSubmissionFormType,
} from '@/lib/websiteFormValidation'
import {
  getApiErrorCode,
  jsonNoStore,
  readApiJsonBody,
  type ApiJsonBodyResult,
} from '@/lib/apiRequest'

export const runtime = 'nodejs'

const MAX_REQUEST_LENGTH = 64 * 1024
type FormType = WebsiteSubmissionFormType

const submissionCollections: Record<FormType, string> = {
  newsletter: COLLECTIONS.newsletterSubmissions,
  solar_assessment: COLLECTIONS.solarAssessmentSubmissions,
  customer_enquiry: COLLECTIONS.customerEnquirySubmissions,
  warranty_policy: COLLECTIONS.warrantyPolicySubmissions,
  purchase_order: COLLECTIONS.purchaseOrderSubmissions,
  invoice_receipt: COLLECTIONS.invoiceReceiptSubmissions,
  customer_agreement: COLLECTIONS.customerAgreementSubmissions,
  installation_checklist: COLLECTIONS.installationChecklistSubmissions,
}

async function postSubmission(request: Request) {
  let body: ApiJsonBodyResult
  try {
    body = await readApiJsonBody(request, MAX_REQUEST_LENGTH)
  } catch (error) {
    console.error('Website form request body could not be read.', getApiErrorCode(error))
    return jsonNoStore({ error: 'invalid_request' }, 400)
  }

  if (!body.ok) {
    return jsonNoStore({ error: body.error }, body.status)
  }

  const parsed = websiteSubmissionRequestSchema.safeParse(body.data)
  if (!parsed.success || !isValidWebsiteSubmission(parsed.data.formType, parsed.data.data)) {
    return jsonNoStore({ error: 'invalid_input' }, 400)
  }

  const { formType } = parsed.data
  const data = normalizeWebsiteSubmissionData(formType, parsed.data.data)
  const referenceCode = `ASF-${randomBytes(8).toString('hex').toUpperCase()}`

  try {
    const now = new Date()
    const database = await getDatabase()
    const identity = getSubmissionIdentityForForm(formType, data)
    const saved = await saveSubmissionUnlessDuplicate(database, identity, () =>
      database
        .collection<WebsiteFormSubmissionDocument>(submissionCollections[formType])
        .insertOne({
          _id: new ObjectId(),
          reference_code: referenceCode,
          form_type: formType,
          payload: data,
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
    console.error('Website form submission failed.', getApiErrorCode(error))
    return jsonNoStore({ error: 'service_unavailable' }, 503)
  }
}

export const POST = withApiLogging(postSubmission)
