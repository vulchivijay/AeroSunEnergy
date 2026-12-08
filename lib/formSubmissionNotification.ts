import nodemailer from 'nodemailer'
import type { WebsiteFormType } from './websiteFormSubmission'
import type { WebsiteFormSubmissionValue } from './auth/database'

type NotificationFormType = WebsiteFormType | 'referral' | 'energy_savings_report'

const NOTIFICATION_EMAIL = 'customercare@aerosunenergy.in'
const MAIL_FROM_ADDRESS = 'customercare@aerosunenergy.in'

class SmtpConfigurationError extends Error {
  readonly code: string

  constructor(code: string, message: string) {
    super(message)
    this.name = 'SmtpConfigurationError'
    this.code = code
  }
}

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

function createSmtpTransport() {
  const host = process.env._SMTP_HOST?.trim()
  const user = process.env._SMTP_USER?.trim()
  const password = process.env._SMTP_PASS
  const port = Number(process.env._SMTP_PORT ?? '587')

  if (!host || !user || !password) {
    throw new SmtpConfigurationError(
      'SMTP_CONFIG_MISSING',
      '_SMTP_HOST, _SMTP_USER, and _SMTP_PASS must be configured.',
    )
  }
  if (!Number.isInteger(port) || port < 1 || port > 65_535) {
    throw new SmtpConfigurationError(
      '_SMTP_PORT_INVALID',
      '_SMTP_PORT must be an integer between 1 and 65535.',
    )
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass: password },
  })
}

export async function sendCustomMail(
  to: string,
  subject: string,
  text: string,
): Promise<void> {
  await createSmtpTransport().sendMail({
    from: MAIL_FROM_ADDRESS,
    to,
    subject,
    text,
  })
}

export async function sendFormNotification(
  formType: NotificationFormType,
  referenceCode: string,
  details: Record<string, WebsiteFormSubmissionValue>,
  receivedAt: Date,
): Promise<void> {
  const formLabel = formType.replace(/_/g, ' ')
  const submittedDetails = Object.entries(details)
    .filter(([field]) => !/(bank|account|ifsc|signature|seal)/i.test(field))
    .map(([field, value]) => `${formatFieldName(field)}: ${formatFieldValue(value)}`)

  await sendCustomMail(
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
