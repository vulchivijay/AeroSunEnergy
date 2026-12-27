'use client'

import { useId, useState, type FormEvent } from 'react'
import { Printer } from 'lucide-react'
import { FormDataNotice } from '@/app/components/forms/FormDataNotice'
import { useToast } from '@/app/components/ui/ToastContext'
import { useLocale, type Translations } from '@/lib/LocaleContext'
import { trackGoogleAdsQuoteConversion } from '@/lib/googleAdsConversion'
import { isDuplicateSubmissionError, submitWebsiteForm } from '@/lib/websiteFormSubmission'
import type { Calculation } from './SolarCalculatorControls'

type ProposalContent = Translations['estimation']['proposalGenerator']

type CustomerDetails = {
  name: string
  phone: string
  pinCode: string
}

export function CustomSolarProposalGenerator({
  content,
  calculatorText,
  calculation,
  propertyType,
  monthlyBill,
  capacityUnit,
  formatCurrency,
  formatSystemCapacity,
}: {
  content: ProposalContent
  calculatorText: Translations['estimation']['calculator']
  calculation: Calculation
  propertyType: string
  monthlyBill: number
  capacityUnit: string
  formatCurrency: (amount: number) => string
  formatSystemCapacity: (capacityKw: number, capacityUnit: string) => string
}) {
  const nameInputId = useId()
  const phoneInputId = useId()
  const pinCodeInputId = useId()
  const { t } = useLocale()
  const toast = useToast()
  const [customerDetails, setCustomerDetails] = useState<CustomerDetails | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const details = {
      name: String(formData.get('name') ?? '').trim(),
      phone: String(formData.get('phone') ?? '').trim(),
      pinCode: String(formData.get('pinCode') ?? '').trim(),
    }

    setIsSubmitting(true)
    try {
      const referenceCode = await submitWebsiteForm('solar_assessment', {
        ...details,
        propertyType,
        monthlyBill,
        recommendedKw: calculation.recommendedKw,
        annualGeneration: calculation.annualGeneration,
        annualSavings: calculation.annualSavings,
        roofArea: calculation.roofArea,
      })
      trackGoogleAdsQuoteConversion()
      setCustomerDetails(details)
      toast.success(
        `${t.formSubmission.success} ${t.formSubmission.referenceLabel}: ${referenceCode}`,
      )
      form.reset()
    } catch (error) {
      if (isDuplicateSubmissionError(error)) {
        setCustomerDetails(details)
        toast.info(content.duplicateSaved)
        form.reset()
      } else {
        toast.error(t.formSubmission.error)
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  function printProposal() {
    const clearPrintMode = () => {
      delete document.body.dataset.printProposal
    }

    document.body.dataset.printProposal = 'true'
    window.addEventListener('afterprint', clearPrintMode, { once: true })
    window.print()
  }

  return (
    <section
      className="mx-auto mt-8 max-w-7xl rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
      aria-labelledby="custom-proposal-generator-title"
    >
      <header className="max-w-3xl">
        <p className="uppercase text-indigo-800 text-sm font-semibold tracking-wide leading-5">
          {content.eyebrow}
        </p>
        <h2
          id="custom-proposal-generator-title"
          className="mt-2 text-2xl font-semibold tracking-tight! leading-snug text-slate-950 sm:text-3xl"
        >
          {content.title}
        </h2>
        <p className="mt-3 text-slate-600 text-base font-normal tracking-normal leading-6 sm:leading-7">
          {content.description}
        </p>
      </header>

      <form onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <label htmlFor={nameInputId} className="block text-sm font-semibold text-slate-800">
          {content.name}
          <input
            id={nameInputId}
            name="name"
            type="text"
            autoComplete="name"
            minLength={2}
            maxLength={100}
            pattern=".*\S.*"
            required
            className="mt-2 min-h-12 w-full rounded-lg border border-slate-300 bg-white px-4 text-base font-normal outline-none focus:border-indigo-700 focus:ring-2 focus:ring-indigo-700/15"
          />
        </label>
        <label htmlFor={phoneInputId} className="block text-sm font-semibold text-slate-800">
          {content.phone}
          <input
            id={phoneInputId}
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            pattern="(?:\+?91)?[6-9][0-9]{9}"
            maxLength={13}
            required
            className="mt-2 min-h-12 w-full rounded-lg border border-slate-300 bg-white px-4 text-base font-normal outline-none focus:border-indigo-700 focus:ring-2 focus:ring-indigo-700/15"
          />
        </label>
        <label htmlFor={pinCodeInputId} className="block text-sm font-semibold text-slate-800">
          {content.pinCode}
          <input
            id={pinCodeInputId}
            name="pinCode"
            type="text"
            inputMode="numeric"
            autoComplete="postal-code"
            pattern="[1-9][0-9]{5}"
            maxLength={6}
            required
            className="mt-2 min-h-12 w-full rounded-lg border border-slate-300 bg-white px-4 text-base font-normal outline-none focus:border-indigo-700 focus:ring-2 focus:ring-indigo-700/15"
          />
        </label>
        <div className="sm:col-span-2 lg:col-span-3">
          <FormDataNotice />
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-indigo-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-violet-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 disabled:cursor-wait disabled:opacity-70 sm:col-span-2 lg:col-span-3 lg:w-fit"
        >
          {isSubmitting ? content.saving : content.generate}
        </button>
      </form>

      {customerDetails && (
        <section
          className="proposal-print-area mt-8 rounded-xl border border-indigo-200 bg-white p-5 sm:p-8"
          aria-labelledby="generated-proposal-title"
          aria-live="polite"
        >
          <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="uppercase text-indigo-800 text-sm font-semibold tracking-wide leading-5">
                AeroSun Energy
              </p>
              <h3
                id="generated-proposal-title"
                className="mt-2 text-xl font-semibold tracking-tight! leading-snug text-slate-950 sm:text-2xl"
              >
                {content.reportTitle}
              </h3>
            </div>
            <button
              type="button"
              onClick={printProposal}
              className="proposal-print-actions inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-indigo-700 px-4 py-2 text-sm font-semibold text-indigo-800 transition hover:bg-indigo-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              {content.print}
            </button>
          </div>

          <dl className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-lg bg-slate-50 p-4">
              <dt className="text-sm text-slate-600">{content.customer}</dt>
              <dd className="mt-1 font-semibold text-slate-950">{customerDetails.name}</dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-4">
              <dt className="text-sm text-slate-600">{content.phone}</dt>
              <dd className="mt-1 font-semibold text-slate-950">{customerDetails.phone}</dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-4">
              <dt className="text-sm text-slate-600">{content.pinCode}</dt>
              <dd className="mt-1 font-semibold text-slate-950">{customerDetails.pinCode}</dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-4">
              <dt className="text-sm text-slate-600">{content.propertyType}</dt>
              <dd className="mt-1 font-semibold text-slate-950">{propertyType}</dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-4">
              <dt className="text-sm text-slate-600">{content.monthlyBill}</dt>
              <dd className="mt-1 font-semibold text-slate-950">{formatCurrency(monthlyBill)}</dd>
            </div>
            <div className="rounded-lg bg-indigo-50 p-4">
              <dt className="text-sm text-slate-600">{content.systemSize}</dt>
              <dd className="mt-1 font-semibold text-indigo-900">
                {formatSystemCapacity(calculation.recommendedKw, capacityUnit)}
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-4">
              <dt className="text-sm text-slate-600">{content.annualGeneration}</dt>
              <dd className="mt-1 font-semibold text-slate-950">
                {calculation.annualGeneration.toLocaleString('en-IN')} {content.unitsSuffix}
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-4">
              <dt className="text-sm text-slate-600">{content.estimatedAnnualSavings}</dt>
              <dd className="mt-1 font-semibold text-slate-950">
                {formatCurrency(calculation.annualSavings)}
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-4">
              <dt className="text-sm text-slate-600">{content.grossSystemCost}</dt>
              <dd className="mt-1 font-semibold text-slate-950">
                {formatCurrency(calculation.totalPrice)}
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-4">
              <dt className="text-sm text-slate-600">{content.indicativeSubsidy}</dt>
              <dd className="mt-1 font-semibold text-slate-950">
                {formatCurrency(calculation.subsidy)}
              </dd>
            </div>
            <div className="rounded-lg border border-indigo-200 bg-indigo-50 p-4 sm:col-span-2 lg:col-span-1">
              <dt className="text-sm text-slate-700">
                {calculation.netMeteringWaived
                  ? calculatorText.finalEffectiveCost
                  : calculatorText.finalEffectiveCostBeforeMetering}
              </dt>
              <dd className="mt-1 text-lg font-bold text-indigo-900">
                {formatCurrency(calculation.finalEffectiveCost)}
              </dd>
            </div>
          </dl>

          <p className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
            {content.disclaimer}
          </p>
          <p className="mt-3 text-sm leading-5 text-slate-500">{calculatorText.assumptions}</p>
        </section>
      )}
    </section>
  )
}
