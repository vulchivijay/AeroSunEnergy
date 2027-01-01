'use client'

import { useId, type FormEvent } from 'react'
import { MapPin, Phone, UserRound } from 'lucide-react'
import { useToast } from '@/app/components/ui/ToastContext'
import { useLocale, type Translations } from '@/lib/LocaleContext'

type SubsidyEligibilityContent = Translations['home']['subsidyEligibility']

export function HomepageSubsidyEligibilityForm({
  content,
}: {
  content: SubsidyEligibilityContent
}) {
  const nameInputId = useId()
  const phoneInputId = useId()
  const pinCodeInputId = useId()
  const cityInputId = useId()
  const { t } = useLocale()
  const toast = useToast()

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const whatsAppNumber = t.footer.phoneHref.replace(/\D/g, '')

    if (!whatsAppNumber) {
      toast.error(t.estimation.whatsAppUnavailable)
      return
    }

    const message = [
      content.title,
      `${content.fullName}: ${String(formData.get('fullName') ?? '').trim()}`,
      `${content.whatsAppNumber}: ${String(formData.get('phone') ?? '').trim()}`,
      `${content.city}: ${String(formData.get('townCity') ?? '').trim()}`,
      `${content.pinCode}: ${String(formData.get('pinCode') ?? '').trim()}`,
    ].join('\n')
    const url = `https://wa.me/${whatsAppNumber}?text=${encodeURIComponent(message)}`
    const whatsAppWindow = window.open(url, '_blank')

    if (whatsAppWindow) {
      whatsAppWindow.opener = null
    } else {
      window.location.assign(url)
    }
  }

  return (
    <section
      className="relative mt-5 overflow-hidden rounded-2xl border border-sky-100/35 bg-linear-to-br from-[#06143f]/80 via-[#0c2e69]/70 to-[#06143f]/80 p-4 text-white shadow-[0_20px_48px_rgba(2,12,43,0.5)] ring-1 ring-white/10 backdrop-blur-[1px] sm:p-5"
      aria-labelledby="subsidy-eligibility-title"
    >
      <p className="text-xs font-bold uppercase tracking-wide text-white">{content.eyebrow}</p>
      <h3
        id="subsidy-eligibility-title"
        className="mt-1 text-lg font-semibold leading-snug text-[#ffd42a]"
      >
        {content.title}
      </h3>
      <p className="mt-1 text-sm leading-5 text-blue-50">{content.description}</p>
      
      <form onSubmit={handleSubmit} className="mt-4">
        <fieldset className="grid gap-3 sm:grid-cols-2">
          <label htmlFor={nameInputId} className="block text-sm font-semibold text-white">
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
          <label htmlFor={phoneInputId} className="block text-sm font-semibold text-white">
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
          <label htmlFor={cityInputId} className="block text-sm font-semibold text-white">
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
          <label htmlFor={pinCodeInputId} className="block text-sm font-semibold text-white">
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
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#ffd42a] px-5 py-3 text-sm font-bold text-[#06143f] shadow-[0_6px_18px_rgba(255,212,42,0.24)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#ffe36a] hover:shadow-[0_10px_26px_rgba(255,212,42,0.38)] active:translate-y-0 active:bg-[#f5c400] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-200 sm:col-span-2"
          >
            {content.submit}
          </button>
        </fieldset>
      </form>
    </section>
  )
}
