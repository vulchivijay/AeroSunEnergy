'use client'

import { useId, useState, type FormEvent } from 'react'
import { MapPin, Phone, UserRound } from 'lucide-react'
import { FormDataNotice } from '@/app/components/forms/FormDataNotice'
import { useToast } from '@/app/components/ui/ToastContext'
import { useLocale, type Translations } from '@/lib/LocaleContext'
import { trackGoogleAdsConversion } from '@/lib/googleAdsConversion'
import { isDuplicateSubmissionError, submitWebsiteForm } from '@/lib/websiteFormSubmission'

type SubsidyEligibilityContent = Translations['home']['subsidyEligibility']

export function HomepageSubsidyEligibilityForm({
  content,
}: {
  content: SubsidyEligibilityContent
}) {
  const { t } = useLocale()
  const toast = useToast()
  const nameInputId = useId()
  const phoneInputId = useId()
  const pinCodeInputId = useId()
  const cityInputId = useId()
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    setIsSubmitting(true)

    try {
      const referenceCode = await submitWebsiteForm('contact', {
        fullName: String(formData.get('fullName') ?? '').trim(),
        phone: String(formData.get('phone') ?? '').trim(),
        pinCode: String(formData.get('pinCode') ?? '').trim(),
        townCity: String(formData.get('townCity') ?? '').trim(),
        state: 'Andhra Pradesh',
        projectType: 'PM Surya Ghar subsidy eligibility',
        message: 'Homepage request to confirm current PM Surya Ghar subsidy eligibility and local service availability.',
      })
      trackGoogleAdsConversion()
      toast.success(`${t.formSubmission.success} ${t.formSubmission.referenceLabel}: ${referenceCode}`)
      form.reset()
    } catch (error) {
      toast.error(
        isDuplicateSubmissionError(error)
          ? t.formSubmission.duplicate
          : t.formSubmission.error,
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="mt-5 rounded-2xl border border-white/20 bg-white p-4 text-slate-950 shadow-xl sm:p-5" aria-labelledby="subsidy-eligibility-title">
      <p className="text-xs font-bold uppercase tracking-wide text-indigo-800">{content.eyebrow}</p>
      <h3 id="subsidy-eligibility-title" className="mt-1 text-lg font-extrabold leading-snug text-slate-950 sm:text-xl">
        {content.title}
      </h3>
      <p className="mt-1 text-xs leading-5 text-slate-600 sm:text-sm">{content.description}</p>

      <form onSubmit={handleSubmit} className="mt-4 grid gap-3 sm:grid-cols-2">
        <label htmlFor={nameInputId} className="block text-xs font-semibold text-slate-800">
          <span className="flex items-center gap-1.5">
            <UserRound className="h-3.5 w-3.5 text-indigo-700" aria-hidden="true" />
            {content.fullName}
          </span>
          <input
            id={nameInputId}
            name="fullName"
            type="text"
            autoComplete="name"
            minLength={2}
            maxLength={100}
            required
            placeholder={content.fullNamePlaceholder}
            className="mt-1.5 min-h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-950 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15"
          />
        </label>
        <label htmlFor={phoneInputId} className="block text-xs font-semibold text-slate-800">
          <span className="flex items-center gap-1.5">
            <Phone className="h-3.5 w-3.5 text-indigo-700" aria-hidden="true" />
            {content.whatsAppNumber}
          </span>
          <input
            id={phoneInputId}
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            pattern="(?:\+?91)?[6-9][0-9]{9}"
            maxLength={13}
            required
            placeholder={content.whatsAppPlaceholder}
            className="mt-1.5 min-h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-950 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15"
          />
        </label>
        <label htmlFor={cityInputId} className="block text-xs font-semibold text-slate-800">
          <span className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-indigo-700" aria-hidden="true" />
            {content.city}
          </span>
          <input
            id={cityInputId}
            name="townCity"
            type="text"
            autoComplete="address-level2"
            minLength={2}
            maxLength={100}
            required
            placeholder={content.cityPlaceholder}
            className="mt-1.5 min-h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-950 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15"
          />
        </label>
        <label htmlFor={pinCodeInputId} className="block text-xs font-semibold text-slate-800">
          <span className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-indigo-700" aria-hidden="true" />
            {content.pinCode}
          </span>
          <input
            id={pinCodeInputId}
            name="pinCode"
            type="text"
            inputMode="numeric"
            autoComplete="postal-code"
            pattern="[1-9][0-9]{5}"
            maxLength={6}
            required
            placeholder={content.pinCodePlaceholder}
            className="mt-1.5 min-h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-950 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15"
          />
        </label>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-indigo-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-violet-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 disabled:cursor-wait disabled:opacity-70 sm:col-span-2"
        >
          {isSubmitting ? content.submitting : content.submit}
        </button>
        <div className="sm:col-span-2">
          <FormDataNotice className="text-xs text-slate-500" />
        </div>
      </form>
    </section>
  )
}
