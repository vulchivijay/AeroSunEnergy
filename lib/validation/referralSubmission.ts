import { z } from 'zod'
import { createIndianMobileSchema } from '@/lib/validation/contact'

const indianMobileSchema = createIndianMobileSchema('Enter a valid Indian mobile number.')

export const referralSubmissionSchema = z
  .object({
    referrerName: z.string().trim().min(2).max(100),
    referrerPhone: indianMobileSchema,
    referredName: z.string().trim().min(2).max(100),
    referredPhone: indianMobileSchema,
    postalCode: z.string().regex(/^\d{6}$/),
    propertyType: z.enum(['house', 'apartment', 'commercial', 'other']),
    consent: z.literal(true),
  })
  .strict()
  .superRefine((referral, context) => {
    if (referral.referrerPhone === referral.referredPhone) {
      context.addIssue({
        code: 'custom',
        path: ['referredPhone'],
        message: 'Referral contact must be different from referrer contact.',
      })
    }
  })

export function isValidReferralSubmission(value: unknown): boolean {
  return referralSubmissionSchema.safeParse(value).success
}
