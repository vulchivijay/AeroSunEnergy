import { MongoClient, ObjectId, type Db, type Document } from 'mongodb'
import { COLLECTIONS } from './collections'

export interface AuthUserDocument extends Document {
  _id: ObjectId
  name: string
  email: string
  password_hash: string
  role?: 'admin' | 'operator' | 'monitor'
  approved?: boolean
  created_at: Date
}

export interface AuthSessionDocument extends Document {
  _id: ObjectId
  user_id: ObjectId
  token_hash: string
  expires_at: Date
  created_at: Date
}

export type WebsiteFormSubmissionValue = string | number | boolean | string[]

export interface WebsiteFormSubmissionDocument extends Document {
  _id: ObjectId
  reference_code: string
  form_type: string
  payload: Record<string, WebsiteFormSubmissionValue>
  status: string
  created_at: Date
  updated_at: Date
}

let databasePromise: Promise<Db> | undefined

async function ensureSubmissionIdentityKeyIndex(database: Db): Promise<void> {
  await database
    .collection(COLLECTIONS.submissionIdentityKeys)
    .createIndex(
      { reservation_key_hash: 1 },
      { unique: true, name: 'uq_submission_identity_key_hash' },
    )
}

async function connectDatabase(): Promise<Db> {
  const uri = process.env._MONGODB_URI?.trim()
  const databaseName = process.env._MONGODB_DB?.trim()
  if (!uri || !databaseName) {
    throw new Error('_MONGODB_URI and _MONGODB_DB are required.')
  }

  const client = new MongoClient(uri, {
    maxPoolSize: 5,
    serverSelectionTimeoutMS: 10_000,
  })

  try {
    await client.connect()
    const database = client.db(databaseName)
    await ensureSubmissionIdentityKeyIndex(database)
    await Promise.all([
      database
        .collection(COLLECTIONS.users)
        .createIndex({ email: 1 }, { unique: true, name: 'uq_auth_users_email' }),
      database
        .collection(COLLECTIONS.sessions)
        .createIndex({ token_hash: 1 }, { unique: true, name: 'uq_auth_sessions_token_hash' }),
      database
        .collection(COLLECTIONS.sessions)
        .createIndex({ expires_at: 1 }, { name: 'ix_auth_sessions_expires_at' }),
      database
        .collection(COLLECTIONS.referrals)
        .createIndex(
          { reference_code: 1 },
          { unique: true, name: 'uq_solar_referrals_reference_code' },
        ),
      database
        .collection(COLLECTIONS.referrals)
        .createIndex(
          { status: 1, created_at: -1 },
          { name: 'ix_solar_referrals_status_created_at' },
        ),
      database
        .collection(COLLECTIONS.contactSubmissions)
        .createIndex(
          { reference_code: 1 },
          { unique: true, name: 'uq_contact_submissions_reference_code' },
        ),
      database
        .collection(COLLECTIONS.contactSubmissions)
        .createIndex(
          { status: 1, created_at: -1 },
          { name: 'ix_contact_submissions_status_created' },
        ),
      database
        .collection(COLLECTIONS.newsletterSubmissions)
        .createIndex(
          { reference_code: 1 },
          { unique: true, name: 'uq_newsletter_submissions_reference_code' },
        ),
      database
        .collection(COLLECTIONS.newsletterSubmissions)
        .createIndex(
          { status: 1, created_at: -1 },
          { name: 'ix_newsletter_submissions_status_created' },
        ),
      database
        .collection(COLLECTIONS.solarAssessmentSubmissions)
        .createIndex(
          { reference_code: 1 },
          { unique: true, name: 'uq_solar_assessment_submissions_reference_code' },
        ),
      database
        .collection(COLLECTIONS.solarAssessmentSubmissions)
        .createIndex(
          { status: 1, created_at: -1 },
          { name: 'ix_solar_assessment_submissions_status_created' },
        ),
      database
        .collection(COLLECTIONS.customerEnquirySubmissions)
        .createIndex(
          { reference_code: 1 },
          { unique: true, name: 'uq_customer_enquiry_submissions_reference_code' },
        ),
      database
        .collection(COLLECTIONS.customerEnquirySubmissions)
        .createIndex(
          { status: 1, created_at: -1 },
          { name: 'ix_customer_enquiry_submissions_status_created' },
        ),
      database
        .collection(COLLECTIONS.warrantyPolicySubmissions)
        .createIndex(
          { reference_code: 1 },
          { unique: true, name: 'uq_warranty_policy_submissions_reference_code' },
        ),
      database
        .collection(COLLECTIONS.warrantyPolicySubmissions)
        .createIndex(
          { status: 1, created_at: -1 },
          { name: 'ix_warranty_policy_submissions_status_created' },
        ),
      database
        .collection(COLLECTIONS.purchaseOrderSubmissions)
        .createIndex(
          { reference_code: 1 },
          { unique: true, name: 'uq_purchase_order_submissions_reference_code' },
        ),
      database
        .collection(COLLECTIONS.purchaseOrderSubmissions)
        .createIndex(
          { status: 1, created_at: -1 },
          { name: 'ix_purchase_order_submissions_status_created' },
        ),
      database
        .collection(COLLECTIONS.invoiceReceiptSubmissions)
        .createIndex(
          { reference_code: 1 },
          { unique: true, name: 'uq_invoice_receipt_submissions_reference_code' },
        ),
      database
        .collection(COLLECTIONS.invoiceReceiptSubmissions)
        .createIndex(
          { status: 1, created_at: -1 },
          { name: 'ix_invoice_receipt_submissions_status_created' },
        ),
      database
        .collection(COLLECTIONS.customerAgreementSubmissions)
        .createIndex(
          { reference_code: 1 },
          { unique: true, name: 'uq_customer_agreement_submissions_reference_code' },
        ),
      database
        .collection(COLLECTIONS.customerAgreementSubmissions)
        .createIndex(
          { status: 1, created_at: -1 },
          { name: 'ix_customer_agreement_submissions_status_created' },
        ),
      database
        .collection(COLLECTIONS.installationChecklistSubmissions)
        .createIndex(
          { reference_code: 1 },
          { unique: true, name: 'uq_installation_checklist_submissions_reference_code' },
        ),
      database
        .collection(COLLECTIONS.installationChecklistSubmissions)
        .createIndex(
          { status: 1, created_at: -1 },
          { name: 'ix_installation_checklist_submissions_status_created' },
        ),
      database
        .collection(COLLECTIONS.energySavingsReportSubmissions)
        .createIndex(
          { reference_code: 1 },
          { unique: true, name: 'uq_energy_savings_report_submissions_reference_code' },
        ),
      database
        .collection(COLLECTIONS.energySavingsReportSubmissions)
        .createIndex(
          { status: 1, created_at: -1 },
          { name: 'ix_energy_savings_report_submissions_status_created' },
        ),
      database
        .collection(COLLECTIONS.customerReviews)
        .createIndex(
          { status: 1, reviewed_at: -1, created_at: -1 },
          { name: 'ix_customer_reviews_status_reviewed_created' },
        ),
      database
        .collection(COLLECTIONS.projects)
        .createIndex({ slug: 1 }, { unique: true, name: 'uq_projects_slug' }),
    ])
    return database
  } catch (error) {
    await client.close()
    throw error
  }
}

export function getDatabase(): Promise<Db> {
  if (!databasePromise) {
    databasePromise = connectDatabase().catch((error: unknown) => {
      databasePromise = undefined
      throw error
    })
  }
  return databasePromise
}
