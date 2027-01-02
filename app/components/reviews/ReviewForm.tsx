'use client'

import { useState, type FormEvent } from 'react'
import { ArrowUpRight, ChevronDown, MessageSquareQuote } from 'lucide-react'
import type { Translations } from '@/lib/LocaleContext'
import { indianStates } from '@/lib/contactFormOptions'
import { isValidCustomerReviewSubmission } from '@/lib/validation/customerReviewSubmission'

type ReviewPageContent = Translations['reviewPage']

const controlClasses =
  'min-h-11 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-violet-700 focus:ring-4 focus:ring-violet-700/10'
const labelClasses = 'grid gap-2 text-sm font-semibold text-slate-800'

export function ReviewForm({ content }: { content: ReviewPageContent }) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    setError('')

    const formData = new FormData(form)
    const submission = {
      fullName: formData.get('fullName'),
      email: formData.get('email'),
      townCity: formData.get('townCity'),
      state: formData.get('state'),
      review: formData.get('review'),
      consent: formData.get('consent') === 'on',
      website: formData.get('website'),
    }
    if (!isValidCustomerReviewSubmission(submission)) {
      setError(content.invalidInput)
      return
    }

    setIsSubmitting(true)
    try {
      const response = await fetch('/api/customer-reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submission),
      })

      if (!response.ok) {
        setError(response.status === 400 ? content.invalidInput : content.error)
        return
      }

      form.reset()
      setIsSubmitted(true)
    } catch {
      setError(content.error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-violet-950/5">
      <header className="bg-[#201b4b] px-6 py-8 text-white sm:px-10 sm:py-10">
        <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-bold uppercase tracking-wide text-violet-100">
          <MessageSquareQuote className="h-4 w-4" aria-hidden="true" />
          {content.eyebrow}
        </p>
        <h1 className="mt-5 text-3xl font-semibold tracking-tight! sm:text-4xl">{content.title}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-violet-100 sm:text-base sm:leading-7">
          {content.description}
        </p>
      </header>

      {isSubmitted ? (
        <div className="p-6 sm:p-10" role="status">
          <p className="rounded-xl border border-violet-200 bg-violet-50 p-5 text-base font-semibold leading-7 text-violet-950">
            {content.success}
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid gap-5 p-6 sm:p-10">
          <label className={labelClasses}>
            {content.fullName}
            <input
              className={controlClasses}
              name="fullName"
              type="text"
              autoComplete="name"
              minLength={2}
              maxLength={80}
              required
            />
          </label>

          <label className={labelClasses}>
            {content.email}
            <input
              className={controlClasses}
              name="email"
              type="email"
              autoComplete="email"
              maxLength={254}
              required
            />
            <span className="font-normal leading-6 text-slate-500">{content.emailPrivacy}</span>
          </label>

          <div className="grid gap-5 sm:grid-cols-2">
            <label className={labelClasses}>
              {content.townCity}
              <input
                className={controlClasses}
                name="townCity"
                type="text"
                autoComplete="address-level2"
                minLength={2}
                maxLength={100}
                required
              />
            </label>

            <label className={labelClasses}>
              {content.state}
              <span className="relative">
                <select
                  className={`${controlClasses} appearance-none pr-10`}
                  name="state"
                  defaultValue=""
                  required
                >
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
                  className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-600"
                  aria-hidden="true"
                />
              </span>
            </label>
          </div>

          <label className={labelClasses}>
            {content.review}
            <textarea
              className={`${controlClasses} min-h-36 resize-y`}
              name="review"
              minLength={20}
              maxLength={1200}
              required
              placeholder={content.reviewPlaceholder}
            />
          </label>

          <label className="flex items-start gap-3 text-sm leading-6 text-slate-700">
            <input
              className="mt-1 h-4 w-4 shrink-0 accent-violet-700"
              name="consent"
              type="checkbox"
              required
            />
            <span>{content.consent}</span>
          </label>

          <p className="text-sm leading-6 text-slate-600">{content.dataNotice}</p>

          <label className="hidden" aria-hidden="true">
            Website
            <input name="website" type="text" tabIndex={-1} autoComplete="off" />
          </label>

          {error && (
            <p className="text-sm font-medium text-rose-700" role="alert">
              {error}
            </p>
          )}

          <button
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#5b3cc4] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#4b2fad] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? content.submitting : content.submit}
            {!isSubmitting && <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
          </button>
        </form>
      )}
    </section>
  )
}
