import type { Db } from 'mongodb'
import type { WebsiteFormType } from './websiteFormSubmission'
import type { WebsiteFormSubmissionValue } from './auth/database'
import { COLLECTIONS } from './auth/collections'

type NotificationFormType = WebsiteFormType | 'referral' | 'energy_savings_report'

const NOTIFICATION_EMAIL = 'customercare@aerosunenergy.in'
const MAIL_FROM_ADDRESS = 'customercare@aerosunenergy.in'
const EMAIL_QUEUE_DATABASE = 'aerosunenergy-db'
const EMAIL_QUEUE_COLLECTION = COLLECTIONS.mail

function formatFieldName(field: string): string {
  return field
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase())
}

function formatFieldValue(value: WebsiteFormSubmissionValue): string {
  if (Array.isArray(value)) return value.join(', ')
  if (typeof value === 'boolean') return value ? 'Yes' : 'No'
  return String(value)
}

function assertEmailQueueDatabase(database: Db): void {
  if (database.databaseName !== EMAIL_QUEUE_DATABASE) {
    const error = new Error(
      `Email notifications require the ${EMAIL_QUEUE_DATABASE} Firestore database.`,
    )
    error.name = 'EmailQueueDatabaseMismatchError'
    throw error
  }
}

export async function queueCustomMail(
  database: Db,
  to: string,
  subject: string,
  text: string,
): Promise<void> {
  assertEmailQueueDatabase(database)
  await database.collection(EMAIL_QUEUE_COLLECTION).insertOne({
    to,
    from: MAIL_FROM_ADDRESS,
    message: { subject, text },
  })
}

export async function queueFormNotification(
  database: Db,
  formType: NotificationFormType,
  referenceCode: string,
  details: Record<string, WebsiteFormSubmissionValue>,
  receivedAt: Date,
): Promise<void> {
  const formLabel = formType.replace(/_/g, ' ')
  const submittedDetails = Object.entries(details)
    .filter(([field]) => !/(bank|account|ifsc|signature|seal)/i.test(field))
    .map(([field, value]) => `${formatFieldName(field)}: ${formatFieldValue(value)}`)

  await queueCustomMail(
    database,
    NOTIFICATION_EMAIL,
    `New website form submission: ${formLabel} (${referenceCode})`,
    [
      `A new ${formLabel} form submission was received.`,
      `Reference: ${referenceCode}`,
      `Received: ${receivedAt.toISOString()}`,
      'Submitted details (banking and signature fields are omitted):',
      ...(submittedDetails.length > 0 ? submittedDetails : ['No email-safe details were submitted.']),
      '',
      'The complete submission is available in the AeroSun Energy dashboard.',
      'https://aerosunenergy.in/auth/dashboard',
    ].join('\n'),
  )
}
