import { z } from 'zod'
import {
  electricityBillOptions,
  financingOptions,
  indianStates,
  solarNeedOptions,
} from '@/lib/contactFormOptions'
import { isValidEmailAddress, normalizeIndianMobileNumber } from '@/lib/validation/contact'

export const contactSubmissionSchema = z
  .object({
    fullName: z.string().trim().min(2).max(100),
    email: z.string().trim().max(254).optional(),
    phone: z.string().trim().min(10).max(13),
    pinCode: z
      .string()
      .regex(/^[1-9]\d{5}$/)
      .optional(),
    solarNeed: z.string().trim().optional(),
    state: z.string().trim().min(1).max(100),
    townCity: z.string().trim().min(2).max(100),
    monthlyAverageElectricityBill: z.string().trim().optional(),
    interestedInFinancing: z.string().trim().optional(),
    projectType: z.string().trim().optional(),
    usage: z.string().trim().optional(),
    message: z.string().trim().optional(),
  })
  .strict()

type ContactSubmission = z.infer<typeof contactSubmissionSchema>

export function hasValidContactSubmissionOptions(data: ContactSubmission): boolean {
  return (
    normalizeIndianMobileNumber(data.phone) !== null &&
    (!data.email || isValidEmailAddress(data.email)) &&
    indianStates.some((state) => state === data.state) &&
    (!data.solarNeed || solarNeedOptions.some((option) => option.value === data.solarNeed)) &&
    (!data.monthlyAverageElectricityBill ||
      electricityBillOptions.some(
        (option) => option.value === data.monthlyAverageElectricityBill,
      )) &&
    (!data.interestedInFinancing ||
      financingOptions.some((option) => option.value === data.interestedInFinancing))
  )
}

export function isValidContactSubmission(value: unknown): boolean {
  const parsed = contactSubmissionSchema.safeParse(value)
  return parsed.success && hasValidContactSubmissionOptions(parsed.data)
}
