import { isValidContactSubmission } from '@/lib/validation/contactSubmission'
import {
  isValidWebsiteSubmission,
  websiteSubmissionRequestSchema,
  type WebsiteSubmissionFormType,
} from '@/lib/websiteFormValidation'

export type WebsiteFormType =
  | 'contact'
  | WebsiteSubmissionFormType

type SubmissionResponse = {
  referenceCode: string
}

export function isDuplicateSubmissionError(error: unknown): boolean {
  return error instanceof Error && error.message === 'duplicate_submission'
}

function isSubmissionResponse(value: unknown): value is SubmissionResponse {
  return (
    typeof value === 'object' &&
    value !== null &&
    'referenceCode' in value &&
    typeof value.referenceCode === 'string'
  )
}

export async function submitWebsiteForm(
  formType: WebsiteFormType,
  data: Record<string, unknown>,
): Promise<string> {
  if (formType === 'contact') {
    if (!isValidContactSubmission(data)) throw new Error('invalid_input')
  } else {
    const parsed = websiteSubmissionRequestSchema.safeParse({ formType, data })
    if (
      !parsed.success ||
      !isValidWebsiteSubmission(formType, parsed.data.data)
    ) {
      throw new Error('invalid_input')
    }
  }

  const endpoint = formType === 'contact' ? '/api/contact-submissions' : '/api/form-submissions'
  const body = formType === 'contact' ? JSON.stringify(data) : JSON.stringify({ formType, data })
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body,
  })

  let result: unknown
  try {
    result = await response.json()
  } catch {
    throw new Error('The form submission response was invalid.')
  }

  if (!response.ok || !isSubmissionResponse(result)) {
    if (
      typeof result === 'object' &&
      result !== null &&
      'error' in result &&
      result.error === 'duplicate_submission'
    ) {
      throw new Error('duplicate_submission')
    }
    throw new Error('The form submission could not be saved.')
  }

  return result.referenceCode
}
