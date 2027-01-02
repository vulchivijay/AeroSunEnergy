import { z } from 'zod'
import { indianStates } from '@/lib/contactFormOptions'

export const customerReviewSubmissionSchema = z
  .object({
    fullName: z.string().trim().min(2).max(80),
    email: z.string().trim().email().max(254),
    townCity: z.string().trim().min(2).max(100),
    state: z.enum(indianStates),
    review: z.string().trim().min(20).max(1200),
    consent: z.literal(true),
    website: z.string().max(0).optional(),
  })
  .strict()

export function isValidCustomerReviewSubmission(value: unknown): boolean {
  return customerReviewSubmissionSchema.safeParse(value).success
}
