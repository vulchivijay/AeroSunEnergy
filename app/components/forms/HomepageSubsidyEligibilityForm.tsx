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
    const fullName = String(formData.get('fullName') ?? '').trim()
    const phone = String(formData.get('phone') ?? '').trim()
    const pinCode = String(formData.get('pinCode') ?? '').trim()
    const townCity = String(formData.get('townCity') ?? '').trim()
    const whatsappNumber = t.footer.phoneHref.replace(/\D/g, '')
    const whatsappMessage = [
      content.title,
      `${content.fullName}: ${fullName}`,
      `${content.whatsAppNumber}: ${phone}`,
      `${content.city}: ${townCity}`,
      `${content.pinCode}: ${pinCode}`,
    ].join('\n')
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`
    const whatsappWindow = window.open('about:blank', '_blank')
    setIsSubmitting(true)

    try {
      const referenceCode = await submitWebsiteForm('contact', {
        fullName,
        phone,
        pinCode,
        townCity,
        state: content.submission.state,
        projectType: content.submission.projectType,
        message: content.submission.message,
      })
      trackGoogleAdsConversion()
      toast.success(`${t.formSubmission.success} ${t.formSubmission.referenceLabel}: ${referenceCode}`)
      form.reset()
      if (whatsappWindow) {
        whatsappWindow.opener = null
        whatsappWindow.location.href = whatsappUrl
      } else {
        window.location.assign(whatsappUrl)
      }
    } catch (error) {
      whatsappWindow?.close()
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
    <section
      className="mt-5 rounded-2xl border border-sky-100/35 bg-linear-to-br from-[#06143f]/80 via-[#0c2e69]/70 to-[#06143f]/80 p-4 text-white shadow-[0_20px_48px_rgba(2,12,43,0.5)] ring-1 ring-white/10 backdrop-blur-[1px] sm:p-5"
      aria-labelledby="subsidy-eligibility-title"
    >
      <p className="text-xs font-bold uppercase tracking-wide text-white">{content.eyebrow}</p>
      <h3 id="subsidy-eligibility-title" className="mt-1 text-lg font-bold leading-snug text-[#ffd42a]">
        {content.title}
      </h3>
      <p className="mt-1 text-xs leading-5 text-blue-50">{content.description}</p>

      <form onSubmit={handleSubmit} className="mt-4 grid gap-3 sm:grid-cols-2">
        <label htmlFor={nameInputId} className="block text-xs font-semibold text-white">
          <span className="flex items-center gap-1.5">
            <UserRound className="h-3.5 w-3.5 text-blue-100" aria-hidden="true" />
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
            className="mt-1.5 min-h-10 w-full rounded-lg border border-white/80 bg-white px-3 text-sm text-slate-950 outline-none transition placeholder:text-slate-500 hover:border-amber-300 focus:border-amber-400 focus:ring-4 focus:ring-amber-300/30"
          />
        </label>
        <label htmlFor={phoneInputId} className="block text-xs font-semibold text-white">
          <span className="flex items-center gap-1.5">
            <Phone className="h-3.5 w-3.5 text-blue-100" aria-hidden="true" />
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
            className="mt-1.5 min-h-10 w-full rounded-lg border border-white/80 bg-white px-3 text-sm text-slate-950 outline-none transition placeholder:text-slate-500 hover:border-amber-300 focus:border-amber-400 focus:ring-4 focus:ring-amber-300/30"
          />
        </label>
        <label htmlFor={cityInputId} className="block text-xs font-semibold text-white">
          <span className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-blue-100" aria-hidden="true" />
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
            className="mt-1.5 min-h-10 w-full rounded-lg border border-white/80 bg-white px-3 text-sm text-slate-950 outline-none transition placeholder:text-slate-500 hover:border-amber-300 focus:border-amber-400 focus:ring-4 focus:ring-amber-300/30"
          />
        </label>
        <label htmlFor={pinCodeInputId} className="block text-xs font-semibold text-white">
          <span className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-blue-100" aria-hidden="true" />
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
            className="mt-1.5 min-h-10 w-full rounded-lg border border-white/80 bg-white px-3 text-sm text-slate-950 outline-none transition placeholder:text-slate-500 hover:border-amber-300 focus:border-amber-400 focus:ring-4 focus:ring-amber-300/30"
          />
        </label>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#ffd42a] px-5 py-3 text-sm font-bold text-[#06143f] shadow-[0_6px_18px_rgba(255,212,42,0.24)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#ffe36a] hover:shadow-[0_10px_26px_rgba(255,212,42,0.38)] active:translate-y-0 active:bg-[#f5c400] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-200 disabled:cursor-wait disabled:opacity-70 sm:col-span-2"
        >
          {isSubmitting ? content.submitting : content.submit}
        </button>
        <div className="sm:col-span-2">
          <FormDataNotice className="text-xs text-slate-100" />
        </div>
      </form>
    </section>
  )
}
