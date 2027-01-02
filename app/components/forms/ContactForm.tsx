'use client'

import { useState, type FormEvent } from 'react'
import { ChevronDown, Mail, MapPin, Phone, Send, ShieldCheck, Sun, UserRound } from 'lucide-react'
import { FormDataNotice } from '@/app/components/forms/FormDataNotice'
import { useToast } from '@/app/components/ui/ToastContext'
import { useLocale, type Translations } from '@/lib/LocaleContext'
import { indianStates, solarNeedOptions } from '@/lib/contactFormOptions'
import { trackGoogleAdsContactConversion } from '@/lib/googleAdsConversion'
import { isDuplicateSubmissionError, submitWebsiteForm } from '@/lib/websiteFormSubmission'
import { INDIAN_MOBILE_HTML_PATTERN } from '@/lib/validation/contact'

type ContactFormContent = Translations['contact']['form']

const controlClasses =
  'mt-1.5 min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10'
const selectClasses = `${controlClasses} appearance-none pr-10`
const labelClasses = 'block min-w-0 text-sm font-bold leading-5 text-slate-900 sm:text-sm'

export default function ContactForm({ content }: { content: ContactFormContent }) {
  const { t } = useLocale()
  const toast = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    setIsSubmitting(true)

    try {
      const referenceCode = await submitWebsiteForm('contact', {
        fullName: String(formData.get('fullName') ?? '').trim(),
        email: String(formData.get('email') ?? '').trim(),
        phone: String(formData.get('phone') ?? '').trim(),
        solarNeed: String(formData.get('solarNeed') ?? '').trim(),
        state: String(formData.get('state') ?? '').trim(),
        townCity: String(formData.get('townCity') ?? '').trim(),
      })
      trackGoogleAdsContactConversion()
      toast.success(`${content.success} ${t.formSubmission.referenceLabel}: ${referenceCode}`)
      form.reset()
    } catch (error) {
      toast.error(
        isDuplicateSubmissionError(error) ? t.formSubmission.duplicate : t.formSubmission.error,
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form
      aria-labelledby="contact-form-title"
      className="grid content-start gap-4 bg-white p-5 sm:p-7 lg:p-9"
      onSubmit={handleSubmit}
    >
      <div className="mb-1 flex items-center gap-3">
        <span className="h-px flex-1 bg-indigo-100" aria-hidden="true" />
        <span className="inline-flex max-w-full items-center gap-2 rounded-full bg-indigo-50 px-4 py-2 text-center text-sm font-bold leading-5 text-indigo-900 sm:text-sm">
          <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
          {content.sustainableFuture}
        </span>
        <span className="h-px flex-1 bg-indigo-100" aria-hidden="true" />
      </div>

      <label className={labelClasses}>
        <span className="flex items-center gap-2">
          <UserRound className="h-4 w-4 shrink-0 text-indigo-700" aria-hidden="true" />
          {content.fullName}
          <span className="text-red-600" aria-hidden="true">
            *
          </span>
        </span>
        <input
          className={controlClasses}
          name="fullName"
          type="text"
          autoComplete="name"
          minLength={2}
          maxLength={100}
          required
          placeholder={content.fullNamePlaceholder}
        />
      </label>

      <label className={labelClasses}>
        <span className="flex items-center gap-2">
          <Phone className="h-4 w-4 shrink-0 text-indigo-700" aria-hidden="true" />
          {content.phone}
          <span className="text-red-600" aria-hidden="true">
            *
          </span>
        </span>
        <input
          className={controlClasses}
          name="phone"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          pattern={INDIAN_MOBILE_HTML_PATTERN}
          maxLength={13}
          required
          placeholder={content.phonePlaceholder}
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className={labelClasses}>
          <span className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-indigo-700" aria-hidden="true" />
            {content.townCity}
            <span className="text-red-600" aria-hidden="true">
              *
            </span>
          </span>
          <input
            className={controlClasses}
            name="townCity"
            type="text"
            autoComplete="address-level2"
            minLength={2}
            maxLength={100}
            required
            placeholder={content.townCityPlaceholder}
          />
        </label>

        <label className={labelClasses}>
          <span className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-indigo-700" aria-hidden="true" />
            {content.state}
            <span className="text-red-600" aria-hidden="true">
              *
            </span>
          </span>
          <span className="relative block">
            <select className={selectClasses} name="state" required defaultValue="">
              <option value="" disabled>
                {content.statePlaceholder}
              </option>
              {indianStates.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-700"
              aria-hidden="true"
            />
          </span>
        </label>
      </div>

      <label className={labelClasses}>
        <span className="flex items-center gap-2">
          <Sun className="h-4 w-4 shrink-0 text-indigo-700" aria-hidden="true" />
          {content.solarNeed}
        </span>
        <span className="relative block">
          <select className={selectClasses} name="solarNeed" defaultValue="">
            <option value="">{content.solarNeedPlaceholder}</option>
            {solarNeedOptions.map((option, index) => (
              <option key={option.value} value={option.value}>
                {content.solarNeedOptions[index]}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-700"
            aria-hidden="true"
          />
        </span>
      </label>

      <label className={labelClasses}>
        <span className="flex items-center gap-2">
          <Mail className="h-4 w-4 shrink-0 text-indigo-700" aria-hidden="true" />
          {content.email}
        </span>
        <input
          className={controlClasses}
          name="email"
          type="email"
          autoComplete="email"
          maxLength={254}
          placeholder={content.emailPlaceholder}
        />
      </label>

      <div className="grid gap-3 pt-1">
        <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
          <FormDataNotice className="text-slate-600" />
        </div>
        <button
          className="group inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-linear-to-r from-indigo-700 via-violet-700 to-[#4c1d95] px-5 py-3 text-base font-bold text-white shadow-[0_8px_18px_-8px_rgba(79,70,229,0.55)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-8px_rgba(79,70,229,0.6)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-700 disabled:cursor-wait disabled:opacity-70"
          type="submit"
          disabled={isSubmitting}
        >
          <Send className="h-5 w-5 -rotate-12" aria-hidden="true" />
          {isSubmitting ? t.formSubmission.saving : content.submit}
        </button>
      </div>
    </form>
  )
}
