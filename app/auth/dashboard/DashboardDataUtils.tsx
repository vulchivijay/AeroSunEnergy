import { Database, FileText, MailPlus, Users, type LucideIcon } from 'lucide-react'
import { DigitalNumber } from '@/app/components/ui/DigitalNumber'
import { COLLECTIONS } from '@/lib/auth/collections'

export type DashboardRole = 'admin' | 'operator' | 'monitor'
export type DashboardRow = Record<string, unknown> & { id?: string }
export type DashboardResponse = {
  collection: string
  page: number
  pageSize: number
  total: number
  role: DashboardRole
  rows: DashboardRow[]
}
export type CollectionsResponse = {
  collections: string[]
  counts: Record<string, number>
  role: DashboardRole
}

export const formTypeOptions = [
  ['all', 'All form types'],
  ['contact', 'Contact'],
  ['newsletter', 'Newsletter'],
  ['solar_assessment', 'Solar assessment'],
  ['customer_enquiry', 'Customer enquiry'],
  ['warranty_policy', 'Warranty'],
  ['purchase_order', 'Purchase order'],
  ['invoice_receipt', 'Invoice / receipt'],
  ['customer_agreement', 'Customer agreement'],
  ['installation_checklist', 'Installation checklist'],
  ['energy_savings_report', 'Energy savings report'],
] as const

const formSubmissionFields: Record<string, string[]> = {
  contact: [
    'fullName',
    'email',
    'phone',
    'solarNeed',
    'state',
    'townCity',
    'monthlyAverageElectricityBill',
    'interestedInFinancing',
    'projectType',
    'message',
  ],
  newsletter: ['email'],
  solar_assessment: ['name', 'phone', 'propertyType', 'monthlyBill', 'pinCode'],
  customer_enquiry: [
    'customer_name',
    'customer_email',
    'mobile_number',
    'project_name',
    'price_total',
  ],
  warranty_policy: ['customerName', 'email', 'phone', 'projectName', 'productLine'],
  purchase_order: ['customerName', 'poNumber', 'projectTitle', 'supplierName', 'totalValue'],
  invoice_receipt: ['customerName', 'invoiceNumber', 'projectName', 'amount', 'paymentMode'],
  customer_agreement: [
    'customerName',
    'projectReference',
    'projectType',
    'systemCapacity',
    'quotedAmount',
  ],
  installation_checklist: [
    'customerName',
    'companyName',
    'projectName',
    'siteLocation',
    'installationDate',
    'checklistStatus',
  ],
  energy_savings_report: ['name', 'company', 'phone', 'email', 'location', 'uploadedBillId'],
}

const collectionIcons: Record<string, LucideIcon> = {
  [COLLECTIONS.users]: Users,
  [COLLECTIONS.contactSubmissions]: MailPlus,
  [COLLECTIONS.newsletterSubmissions]: MailPlus,
  [COLLECTIONS.solarAssessmentSubmissions]: MailPlus,
  [COLLECTIONS.customerEnquirySubmissions]: MailPlus,
  [COLLECTIONS.warrantyPolicySubmissions]: MailPlus,
  [COLLECTIONS.purchaseOrderSubmissions]: MailPlus,
  [COLLECTIONS.invoiceReceiptSubmissions]: MailPlus,
  [COLLECTIONS.customerAgreementSubmissions]: MailPlus,
  [COLLECTIONS.installationChecklistSubmissions]: MailPlus,
  [COLLECTIONS.energySavingsReportSubmissions]: MailPlus,
  [COLLECTIONS.referrals]: FileText,
}

export const submissionCollectionNames: ReadonlySet<string> = new Set([
  COLLECTIONS.contactSubmissions,
  COLLECTIONS.newsletterSubmissions,
  COLLECTIONS.solarAssessmentSubmissions,
  COLLECTIONS.customerEnquirySubmissions,
  COLLECTIONS.warrantyPolicySubmissions,
  COLLECTIONS.purchaseOrderSubmissions,
  COLLECTIONS.invoiceReceiptSubmissions,
  COLLECTIONS.customerAgreementSubmissions,
  COLLECTIONS.installationChecklistSubmissions,
  COLLECTIONS.energySavingsReportSubmissions,
])

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export function isDashboardRole(value: unknown): value is DashboardRole {
  return value === 'admin' || value === 'operator' || value === 'monitor'
}

export function isCollectionsResponse(value: unknown): value is CollectionsResponse {
  return (
    isRecord(value) &&
    Array.isArray(value.collections) &&
    value.collections.every((collection) => typeof collection === 'string') &&
    isRecord(value.counts) &&
    Object.values(value.counts).every(
      (count) => Number.isSafeInteger(count) && Number(count) >= 0,
    ) &&
    isDashboardRole(value.role)
  )
}

export function isDashboardResponse(value: unknown): value is DashboardResponse {
  return (
    isRecord(value) &&
    typeof value.collection === 'string' &&
    typeof value.page === 'number' &&
    typeof value.pageSize === 'number' &&
    typeof value.total === 'number' &&
    isDashboardRole(value.role) &&
    Array.isArray(value.rows) &&
    value.rows.every(isRecord)
  )
}

export function formatValue(value: unknown): string {
  if (value === null || value === undefined || value === '') return '—'
  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean')
    return String(value)
  if (Array.isArray(value)) return value.map(formatValue).join(', ')
  return JSON.stringify(value) ?? String(value)
}

export function renderNumericValue(value: unknown) {
  if (typeof value === 'number') return <DigitalNumber value={value} />
  if (typeof value === 'string' && /^[\s₹$+-]*\d[\d,. /:-]*(?:[a-zA-Z²/]+)?\s*%?$/.test(value)) {
    return <DigitalNumber value={value} />
  }
  return formatValue(value)
}

function formatFieldLabel(field: string): string {
  return field
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase())
}

export function formatSubmissionDate(value: unknown): string {
  if (typeof value !== 'string') return formatValue(value)
  const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
  if (dateOnly) return `${dateOnly[3]}-${dateOnly[2]}-${dateOnly[1]}`

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  const day = String(date.getDate()).padStart(2, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  return `${day}-${month}-${date.getFullYear()}`
}

export function renderSubmissionDetails(
  row: DashboardRow,
  billLabels: { field: string; download: string; restricted: string },
  canDownloadBill: boolean,
) {
  const payload = row.payload
  if (!isRecord(payload)) return '—'
  const fields = formSubmissionFields[String(row.form_type)] ?? []
  const details = fields
    .filter(
      (field) => payload[field] !== undefined && payload[field] !== null && payload[field] !== '',
    )
    .map(
      (field) =>
        [
          field,
          /date/i.test(field) ? formatSubmissionDate(payload[field]) : payload[field],
        ] as const,
    )

  if (details.length === 0) return '—'

  return (
    <dl className="grid gap-x-4 gap-y-1 sm:grid-cols-2">
      {details.map(([field, value]) => (
        <div key={field} className="min-w-0">
          <dt className="inline text-sm font-semibold text-slate-500 tracking-normal">
            {field === 'uploadedBillId' ? billLabels.field : formatFieldLabel(field)}:
          </dt>
          <dd
            className={`inline text-sm text-slate-800 ${field === 'message' ? 'line-clamp-2' : 'wrap-break-word'}`}
          >
            {field === 'uploadedBillId' &&
            typeof value === 'string' &&
            /^[a-f\d]{24}$/i.test(value) ? (
              canDownloadBill ? (
                <a
                  href={`/api/energy-savings-reports/bills/${value}`}
                  className="font-semibold text-emerald-800 underline underline-offset-2"
                >
                  {billLabels.download}
                </a>
              ) : (
                billLabels.restricted
              )
            ) : (
              renderNumericValue(value)
            )}
          </dd>
        </div>
      ))}
    </dl>
  )
}

export function formatCollectionName(collection: string): string {
  if (collection === COLLECTIONS.customerReviews) return 'Customer reviews'
  if (collection === COLLECTIONS.contactSubmissions) return 'Contact submissions'
  if (collection === COLLECTIONS.newsletterSubmissions) return 'Newsletter submissions'
  if (collection === COLLECTIONS.solarAssessmentSubmissions) return 'Solar assessment submissions'
  if (collection === COLLECTIONS.customerEnquirySubmissions) return 'Customer enquiry submissions'
  if (collection === COLLECTIONS.warrantyPolicySubmissions) return 'Warranty policy submissions'
  if (collection === COLLECTIONS.purchaseOrderSubmissions) return 'Purchase order submissions'
  if (collection === COLLECTIONS.invoiceReceiptSubmissions) return 'Invoice receipt submissions'
  if (collection === COLLECTIONS.customerAgreementSubmissions)
    return 'Customer agreement submissions'
  if (collection === COLLECTIONS.installationChecklistSubmissions)
    return 'Installation checklist submissions'
  if (collection === COLLECTIONS.energySavingsReportSubmissions)
    return 'Energy savings report submissions'
  return collection.replace(/_/g, ' ')
}

export function getCollectionIcon(collection: string): LucideIcon {
  return collectionIcons[collection] ?? Database
}

export function editableJson(row: DashboardRow): string {
  const fields = Object.fromEntries(Object.entries(row).filter(([key]) => key !== 'id'))
  return JSON.stringify(fields, null, 2)
}

export async function getApiError(response: Response): Promise<string> {
  try {
    const body: unknown = await response.json()
    if (isRecord(body) && typeof body.message === 'string') return body.message
    if (isRecord(body) && typeof body.error === 'string') return body.error
  } catch {
    return response.statusText
      ? `${response.status} ${response.statusText}`
      : `Request failed (${response.status}).`
  }
  return response.statusText
    ? `${response.status} ${response.statusText}`
    : `Request failed (${response.status}).`
}
