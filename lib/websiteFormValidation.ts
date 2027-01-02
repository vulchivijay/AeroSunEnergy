import { z } from 'zod'
import {
  isValidEmailAddress,
  isValidIndianMobileNumber,
  normalizeIndianMobileNumber,
} from '@/lib/validation/contact'

export const websiteSubmissionFormTypes = [
  'newsletter',
  'solar_assessment',
  'customer_enquiry',
  'warranty_policy',
  'purchase_order',
  'invoice_receipt',
  'customer_agreement',
  'installation_checklist',
] as const

export type WebsiteSubmissionFormType = (typeof websiteSubmissionFormTypes)[number]
export type WebsiteSubmissionValue = string | number | boolean | string[]

const customerEnquiryFields = new Set([
  'quotation_reference',
  'quotation_revision',
  'quotation_date',
  'quotation_valid_until',
  'customer_name',
  'company_organisation',
  'contact_person',
  'mobile_number',
  'customer_email',
  'customer_enquiry_reference',
  'installation_address',
  'district',
  'state',
  'pin_code',
  'customer_category',
  'site_survey_date',
  'project_name',
  'proposed_capacity_kwp',
  'system_configuration',
  'installation_type',
  'price_subtotal',
  'price_gst',
  'price_other_charges',
  'price_total',
  'total_amount_words',
  'gst_treatment',
  'installed_capacity',
  'daily_generation',
  'monthly_generation',
  'annual_generation',
  'self_consumption',
  'grid_export',
  'performance_ratio',
  'generation_site_location',
  'solar_resource_assessment',
  'panel_orientation',
  'panel_tilt',
  'shading_assessment',
  'system_losses',
  'average_monthly_bill',
  'estimated_monthly_generation',
  'estimated_monthly_savings',
  'estimated_annual_savings',
  'total_project_investment',
  'payback_period',
  'electricity_tariff',
  'financial_self_consumption',
  'export_compensation',
  'annual_degradation',
  'fixed_demand_charges',
  'additional_work',
  'bank_account_name',
  'bank_name',
  'bank_account_number',
  'bank_ifsc',
  'bank_branch',
  'acceptance_customer_name',
  'customer_signature',
  'customer_acceptance_date',
  'customer_acceptance_place',
  'authorised_representative',
  'authorised_designation',
  'authorised_signature',
  'authorisation_date',
  'company_seal',
  'accept_terms',
])

const allowedFields: Record<WebsiteSubmissionFormType, (field: string) => boolean> = {
  newsletter: (field) => field === 'email',
  solar_assessment: (field) =>
    [
      'name',
      'phone',
      'pinCode',
      'propertyType',
      'monthlyBill',
      'recommendedKw',
      'annualGeneration',
      'annualSavings',
      'twentyFiveYearSavings',
      'roofArea',
    ].includes(field),
  customer_enquiry: (field) =>
    customerEnquiryFields.has(field) ||
    /^(price_item|scope_activity|schedule_duration|warranty_provider|warranty_period|payment_percentage|payment_amount)_\d+$/.test(
      field,
    ),
  warranty_policy: (field) =>
    [
      'customerName',
      'companyName',
      'email',
      'phone',
      'projectName',
      'productLine',
      'warrantyStart',
      'servicePlan',
      'acceptTerms',
    ].includes(field),
  purchase_order: (field) =>
    [
      'customerName',
      'companyName',
      'email',
      'phone',
      'poNumber',
      'projectTitle',
      'supplierName',
      'productLine',
      'quantity',
      'unitPrice',
      'totalValue',
      'deliverySchedule',
      'warranty',
      'termsAccepted',
    ].includes(field),
  invoice_receipt: (field) =>
    [
      'customerName',
      'companyName',
      'email',
      'phone',
      'invoiceNumber',
      'projectName',
      'invoiceDate',
      'amount',
      'paymentMode',
      'receiptNote',
      'paymentReceived',
    ].includes(field),
  customer_agreement: (field) =>
    [
      'customerName',
      'companyName',
      'email',
      'phone',
      'agreementNumber',
      'agreementDate',
      'projectReference',
      'projectType',
      'systemCapacity',
      'projectLocation',
      'quotedAmount',
      'siteAccessDate',
      'scopeItems',
      'acceptanceCustomerName',
      'signature',
      'acceptanceDate',
      'acceptancePlace',
      'agreed',
    ].includes(field),
  installation_checklist: (field) =>
    [
      'customerName',
      'companyName',
      'email',
      'phone',
      'projectName',
      'siteLocation',
      'installationDate',
      'checklistStatus',
      'safetyCheck',
      'commissioningCheck',
      'notes',
    ].includes(field),
}

const requiredFields: Record<WebsiteSubmissionFormType, string[]> = {
  newsletter: ['email'],
  solar_assessment: ['name', 'phone', 'pinCode', 'propertyType', 'monthlyBill'],
  customer_enquiry: [
    'quotation_reference',
    'customer_name',
    'customer_email',
    'mobile_number',
    'project_name',
    'pin_code',
    'price_total',
    'accept_terms',
  ],
  warranty_policy: [
    'customerName',
    'email',
    'phone',
    'projectName',
    'productLine',
    'warrantyStart',
    'servicePlan',
    'acceptTerms',
  ],
  purchase_order: [
    'customerName',
    'email',
    'phone',
    'poNumber',
    'projectTitle',
    'supplierName',
    'productLine',
    'quantity',
    'unitPrice',
    'totalValue',
    'deliverySchedule',
    'warranty',
    'termsAccepted',
  ],
  invoice_receipt: [
    'customerName',
    'email',
    'phone',
    'invoiceNumber',
    'projectName',
    'invoiceDate',
    'amount',
    'paymentMode',
    'receiptNote',
    'paymentReceived',
  ],
  customer_agreement: ['customerName', 'email', 'phone', 'agreed'],
  installation_checklist: [
    'customerName',
    'email',
    'phone',
    'projectName',
    'siteLocation',
    'installationDate',
    'checklistStatus',
    'safetyCheck',
    'commissioningCheck',
    'notes',
  ],
}

const submissionValueSchema = z.union([
  z.string().max(4_000),
  z.number().finite(),
  z.boolean(),
  z.array(z.string().max(200)).max(100),
])

export const websiteSubmissionRequestSchema = z
  .object({
    formType: z.enum(websiteSubmissionFormTypes),
    data: z.record(z.string().regex(/^[A-Za-z][A-Za-z0-9_]{0,63}$/), submissionValueSchema),
  })
  .strict()

export function isValidWebsiteSubmission(
  formType: WebsiteSubmissionFormType,
  data: Record<string, WebsiteSubmissionValue>,
): boolean {
  const entries = Object.entries(data)
  if (entries.length === 0 || entries.length > 180) return false
  if (entries.some(([field]) => !allowedFields[formType](field))) return false

  if (
    !requiredFields[formType].every((field) => {
      const value = data[field]
      return typeof value === 'string'
        ? value.trim().length > 0
        : value === true || (typeof value === 'number' && Number.isFinite(value))
    })
  ) {
    return false
  }

  const emailField = formType === 'customer_enquiry' ? 'customer_email' : 'email'
  if (
    [
      'newsletter',
      'customer_enquiry',
      'warranty_policy',
      'purchase_order',
      'invoice_receipt',
      'customer_agreement',
      'installation_checklist',
    ].includes(formType) &&
    !isValidEmailAddress(data[emailField])
  ) {
    return false
  }

  const phoneField = formType === 'customer_enquiry' ? 'mobile_number' : 'phone'
  if (
    data[phoneField] !== undefined &&
    String(data[phoneField]).trim() &&
    !isValidIndianMobileNumber(data[phoneField])
  ) {
    return false
  }

  if (
    formType === 'solar_assessment' &&
    (typeof data.monthlyBill !== 'number' || data.monthlyBill < 500 || data.monthlyBill > 50_000)
  ) {
    return false
  }

  if (
    formType === 'solar_assessment' &&
    (typeof data.name !== 'string' ||
      data.name.trim().length < 2 ||
      typeof data.pinCode !== 'string' ||
      !/^[1-9]\d{5}$/.test(data.pinCode))
  ) {
    return false
  }

  if (
    formType === 'customer_enquiry' &&
    ((typeof data.price_total !== 'string' && typeof data.price_total !== 'number') ||
      !/^\d+(?:\.\d{1,2})?$/.test(String(data.price_total)) ||
      typeof data.pin_code !== 'string' ||
      !/^[1-9]\d{5}$/.test(data.pin_code))
  ) {
    return false
  }

  return true
}

export function normalizeWebsiteSubmissionData(
  formType: WebsiteSubmissionFormType,
  data: Record<string, WebsiteSubmissionValue>,
): Record<string, WebsiteSubmissionValue> {
  const normalized = { ...data }
  const emailField = formType === 'customer_enquiry' ? 'customer_email' : 'email'
  if (typeof normalized[emailField] === 'string') {
    normalized[emailField] = normalized[emailField].trim()
  }

  const phoneField = formType === 'customer_enquiry' ? 'mobile_number' : 'phone'
  if (typeof normalized[phoneField] === 'string' && normalized[phoneField].trim()) {
    const mobileNumber = normalizeIndianMobileNumber(normalized[phoneField])
    if (mobileNumber) normalized[phoneField] = mobileNumber
  }

  return normalized
}
