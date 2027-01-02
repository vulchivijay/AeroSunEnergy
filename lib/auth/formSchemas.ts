import { z } from 'zod'
import { authErrorCodes } from '@/lib/auth/errorCodes'
import { createEmailAddressSchema } from '@/lib/validation/contact'

export const signupSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, authErrorCodes.nameRequired)
      .max(100, authErrorCodes.nameTooLong),
    email: createEmailAddressSchema(authErrorCodes.emailInvalid).transform((email) =>
      email.toLowerCase(),
    ),
    password: z
      .string()
      .min(12, authErrorCodes.passwordTooShort)
      .max(128, authErrorCodes.passwordTooLong),
    confirmPassword: z.string().min(1, authErrorCodes.confirmPasswordRequired),
  })
  .refine((details) => details.password === details.confirmPassword, {
    path: ['confirmPassword'],
    message: authErrorCodes.passwordMismatch,
  })

export const loginSchema = z.object({
  email: createEmailAddressSchema(authErrorCodes.emailInvalid).transform((email) =>
    email.toLowerCase(),
  ),
  password: z
    .string()
    .min(1, authErrorCodes.passwordRequired)
    .max(128, authErrorCodes.passwordTooLong),
})
