import { isValidEmailAddress, normalizeIndianMobileNumber } from '@/lib/validation/contact'

export const MAX_ENERGY_SAVINGS_REPORT_FILE_BYTES = 10 * 1024 * 1024

const allowedContentTypes = new Set(['application/pdf', 'image/jpeg', 'image/png'])

export type EnergySavingsReportError =
  | 'invalid_form_fields'
  | 'bill_required'
  | 'bill_too_large'
  | 'unsupported_bill_type'

export function isValidEnergySavingsReportFields(fields: {
  name: string
  company: string
  phone: string
  email: string
  location: string
}): boolean {
  return (
    fields.name.length >= 2 &&
    fields.name.length <= 100 &&
    fields.company.length <= 120 &&
    normalizeIndianMobileNumber(fields.phone) !== null &&
    isValidEmailAddress(fields.email) &&
    fields.location.length >= 2 &&
    fields.location.length <= 150
  )
}

export function detectEnergySavingsBillContentType(bytes: Uint8Array): string | null {
  if (String.fromCharCode(...bytes.subarray(0, 5)) === '%PDF-') return 'application/pdf'
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return 'image/jpeg'
  const pngSignature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]
  if (pngSignature.every((byte, index) => bytes[index] === byte)) {
    return 'image/png'
  }
  return null
}

export async function validateEnergySavingsBillFile(
  file: File | null,
): Promise<Exclude<EnergySavingsReportError, 'invalid_form_fields'> | null> {
  if (!file || file.size === 0) return 'bill_required'
  if (file.size > MAX_ENERGY_SAVINGS_REPORT_FILE_BYTES) return 'bill_too_large'

  const detectedContentType = detectEnergySavingsBillContentType(
    new Uint8Array(await file.slice(0, 8).arrayBuffer()),
  )
  if (!detectedContentType || (file.type && file.type !== detectedContentType)) {
    return 'unsupported_bill_type'
  }

  return null
}

export function isAllowedEnergySavingsBillContentType(contentType: string): boolean {
  return allowedContentTypes.has(contentType)
}
