'use client'

import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Card, CardContent } from '@/app/components/ui/Card'
import { DashboardFormDataNotice } from '../DashboardFormDataNotice'
import { isDuplicateSubmissionError, submitWebsiteForm } from '@/lib/websiteFormSubmission'
import { SharedFormField } from '@/app/components/forms/SharedFormField'
import { createBusinessContactSchema } from '@/app/components/forms/businessContactSchema'
import { getFirstFormErrorMessage } from '@/lib/formValidation'
import { useToast } from '@/app/components/ui/ToastContext'
import { DashboardCollapsibleSection } from '@/app/components/ui/DashboardCollapsibleSection'
import { dashboardCopy } from '../dashboardCopy'

const createInvoiceSchema = (validation: typeof dashboardCopy.invoiceReceipt.validation) =>
  z.object({
    ...createBusinessContactSchema(validation).shape,
    invoiceNumber: z.string().trim().min(2, validation.invoiceNumber),
    projectName: z.string().trim().min(3, validation.projectName),
    invoiceDate: z.string().min(1, validation.invoiceDate),
    amount: z.string().trim().min(1, validation.amount),
    paymentMode: z.string().min(1, validation.paymentMode),
    receiptNote: z.string().trim().min(10, validation.receiptNote),
    paymentReceived: z.boolean().refine((value) => value === true, {
      message: validation.paymentReceived,
    }),
  })

type InvoiceFormValues = z.infer<ReturnType<typeof createInvoiceSchema>>

export default function InvoiceReceiptPage() {
  const toast = useToast()
  const content = dashboardCopy.invoiceReceipt
  const defaultValues = content.defaultValues
  const { labels } = content
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InvoiceFormValues>({
    resolver: zodResolver(createInvoiceSchema(content.validation)),
    defaultValues,
    mode: 'onBlur',
    reValidateMode: 'onChange',
  })

  const onSubmit = async (data: InvoiceFormValues) => {
    let referenceCode: string
    try {
      referenceCode = await submitWebsiteForm('invoice_receipt', data)
    } catch (error) {
      toast.error(
        isDuplicateSubmissionError(error)
          ? dashboardCopy.formSubmission.duplicate
          : dashboardCopy.formSubmission.error,
      )
      return
    }

    reset(defaultValues)
    toast.success(
      `${content.feedback.success} ${dashboardCopy.formSubmission.referenceLabel}: ${referenceCode}`,
    )
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(249,115,22,0.12),transparent_18%),linear-gradient(180deg,#f8fafc_0%,#fff7ed_30%,#f8fafc_100%)] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <span className="before:inline-block before:h-2 before:w-2 before:shrink-0 before:self-center before:align-middle before:rounded-full before:bg-current before:content-[''] before:mr-2 inline-flex items-center rounded-full border border-orange-200 bg-white/80 px-4 py-2 text-sm uppercase text-orange-700 shadow-sm backdrop-blur-sm text-sm font-semibold tracking-wide leading-5">
            {labels.badge}
          </span>
          <h1 className="mt-5 text-slate-900 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight! leading-tight">
            {labels.title}
          </h1>
          <p className="mx-auto mt-4 max-w-3xl text-slate-600 text-base font-normal tracking-normal leading-6 sm:leading-7">
            {labels.description}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <Card className="overflow-hidden border border-slate-200 bg-white/85 shadow-sm backdrop-blur-md">
            <CardContent className="p-5 sm:p-7 lg:p-8">
              <div className="space-y-6">
                <DashboardCollapsibleSection
                  title={labels.sections.summary.title}
                  className="bg-linear-to-br from-white to-[#f1f2f6]"
                >
                  <p className="mt-3 text-slate-600 text-base font-normal tracking-normal leading-6 sm:leading-7">
                    {labels.sections.summary.text}
                  </p>
                </DashboardCollapsibleSection>

                <DashboardCollapsibleSection
                  title={labels.sections.paymentBreakdown.title}
                  className="bg-linear-to-br from-[#f1f2f6] to-white"
                >
                  <div className="mt-3 space-y-3 text-base leading-7 text-slate-600">
                    {labels.sections.paymentBreakdown.items.map((item) => (
                      <p key={item.label}>
                        <span className="font-semibold text-slate-800 tracking-normal">
                          {item.label}
                        </span>{' '}
                        {item.text}
                      </p>
                    ))}
                  </div>
                </DashboardCollapsibleSection>

                <DashboardCollapsibleSection
                  title={labels.sections.acknowledgement.title}
                  className="bg-linear-to-br from-white to-[#f1f2f6]"
                >
                  <p className="mt-3 text-slate-600 text-base font-normal tracking-normal leading-6 sm:leading-7">
                    {labels.sections.acknowledgement.text}
                  </p>
                </DashboardCollapsibleSection>

                <DashboardCollapsibleSection
                  title={labels.sections.support.title}
                  className="bg-linear-to-br from-[#f1f2f6] to-white"
                >
                  <p className="mt-3 text-slate-600 text-base font-normal tracking-normal leading-6 sm:leading-7">
                    {labels.sections.support.text}
                  </p>
                </DashboardCollapsibleSection>
              </div>
            </CardContent>
          </Card>

          <Card className="overflow-hidden border border-slate-700 bg-linear-to-br from-slate-950 via-slate-900 to-orange-950 text-white shadow-sm">
            <CardContent className="p-5 sm:p-7">
              <p className="uppercase text-orange-200 text-sm font-semibold tracking-wide leading-5">
                {labels.formTitle}
              </p>
              <h2 className="mt-3 text-2xl sm:text-3xl font-semibold tracking-tight! leading-snug">
                {labels.formHeading}
              </h2>

              <form
                onSubmit={handleSubmit(onSubmit, (formErrors) =>
                  toast.error(
                    getFirstFormErrorMessage(formErrors) ?? dashboardCopy.formSubmission.error,
                  ),
                )}
                noValidate
                className="mt-6 space-y-4"
              >
                <Field
                  label={labels.fields.customerName.label}
                  name="customerName"
                  placeholder={labels.fields.customerName.placeholder}
                  register={register}
                  error={errors.customerName}
                />

                <Field
                  label={labels.fields.companyName.label}
                  name="companyName"
                  placeholder={labels.fields.companyName.placeholder}
                  register={register}
                  error={errors.companyName}
                />

                <Field
                  label={labels.fields.email.label}
                  name="email"
                  type="email"
                  placeholder={labels.fields.email.placeholder}
                  register={register}
                  error={errors.email}
                />

                <Field
                  label={labels.fields.phone.label}
                  name="phone"
                  type="tel"
                  placeholder={labels.fields.phone.placeholder}
                  register={register}
                  error={errors.phone}
                />

                <Field
                  label={labels.fields.invoiceNumber.label}
                  name="invoiceNumber"
                  placeholder={labels.fields.invoiceNumber.placeholder}
                  register={register}
                  error={errors.invoiceNumber}
                />

                <Field
                  label={labels.fields.projectName.label}
                  name="projectName"
                  placeholder={labels.fields.projectName.placeholder}
                  register={register}
                  error={errors.projectName}
                />

                <Field
                  label={labels.fields.invoiceDate.label}
                  name="invoiceDate"
                  type="date"
                  register={register}
                  error={errors.invoiceDate}
                />

                <Field
                  label={labels.fields.amount.label}
                  name="amount"
                  placeholder={labels.fields.amount.placeholder}
                  register={register}
                  error={errors.amount}
                />

                <div>
                  <label
                    htmlFor="paymentMode"
                    className="mb-2 block text-slate-100 text-sm font-semibold tracking-normal leading-5"
                  >
                    {labels.fields.paymentMode.label}
                  </label>
                  <select
                    id="paymentMode"
                    {...register('paymentMode')}
                    aria-invalid={Boolean(errors.paymentMode)}
                    aria-describedby={errors.paymentMode ? 'paymentMode-error' : undefined}
                    className="w-full rounded-lg border border-slate-700 bg-white/5 px-4 py-3 text-base text-white outline-none transition-all duration-200 focus:border-orange-400 focus:ring-4 focus:ring-orange-500/30"
                  >
                    <option value="" className="text-slate-900">
                      {labels.fields.paymentMode.placeholder}
                    </option>
                    {labels.paymentOptions.map((option) => (
                      <option key={option} value={option} className="text-slate-900">
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.paymentMode && (
                    <p
                      id="paymentMode-error"
                      className="mt-2 text-rose-300 text-base font-normal tracking-normal leading-6 sm:leading-7"
                    >
                      {errors.paymentMode.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="receiptNote"
                    className="mb-2 block text-slate-100 text-sm font-semibold tracking-normal leading-5"
                  >
                    {labels.fields.receiptNote.label}
                  </label>
                  <textarea
                    id="receiptNote"
                    {...register('receiptNote')}
                    rows={5}
                    placeholder={labels.fields.receiptNote.placeholder}
                    aria-invalid={Boolean(errors.receiptNote)}
                    aria-describedby={errors.receiptNote ? 'receiptNote-error' : undefined}
                    className="w-full rounded-lg border border-slate-700 bg-white/5 px-4 py-3 text-base text-white outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-orange-400 focus:ring-4 focus:ring-orange-500/30"
                  />
                  {errors.receiptNote && (
                    <p
                      id="receiptNote-error"
                      className="mt-2 text-rose-300 text-base font-normal tracking-normal leading-6 sm:leading-7"
                    >
                      {errors.receiptNote.message}
                    </p>
                  )}
                </div>

                <label className="flex items-start gap-3 rounded-xl border border-slate-700 bg-white/5 p-3 text-slate-200 text-sm font-semibold tracking-normal leading-5">
                  <input
                    type="checkbox"
                    {...register('paymentReceived')}
                    className="mt-1 h-4 w-4 rounded-lg border-slate-300 text-orange-500 focus:ring-orange-400"
                  />
                  <span>{labels.fields.paymentReceived}</span>
                </label>
                {errors.paymentReceived && (
                  <p className="text-rose-300 text-base font-normal tracking-normal leading-6 sm:leading-7">
                    {errors.paymentReceived.message}
                  </p>
                )}

                <DashboardFormDataNotice className="text-slate-300" />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full items-center justify-center rounded-full bg-white px-5 py-3 text-base font-semibold text-slate-900 transition-all duration-200 hover:-translate-y-0.5 hover:bg-orange-100 disabled:cursor-not-allowed disabled:opacity-60 tracking-normal"
                >
                  {isSubmitting ? dashboardCopy.formSubmission.saving : labels.submit}
                </button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  )
}

type FieldProps = {
  label: string
  name: keyof InvoiceFormValues
  placeholder?: string
  type?: string
  register: ReturnType<typeof useForm<InvoiceFormValues>>['register']
  error?: { message?: string }
}

function Field({ label, name, placeholder, type = 'text', register, error }: FieldProps) {
  return (
    <SharedFormField
      label={label}
      name={name}
      placeholder={placeholder}
      type={type}
      register={register}
      error={error}
      labelClassName="mb-2 block text-sm font-semibold leading-5 text-slate-100"
      inputClassName="w-full rounded-lg border border-slate-700 bg-white/5 px-4 py-3 text-base font-normal tracking-normal leading-6 text-white outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-orange-400 focus:ring-4 focus:ring-orange-500/30"
      errorClassName="mt-2 text-sm font-normal tracking-normal leading-5 text-rose-300"
    />
  )
}
