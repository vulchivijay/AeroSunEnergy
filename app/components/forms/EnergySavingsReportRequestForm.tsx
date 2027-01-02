'use client'

import { useId, useState, type ChangeEvent, type FormEvent } from 'react'
import { useLocale, type Translations } from '@/lib/LocaleContext'
import { trackGoogleAdsConversion } from '@/lib/googleAdsConversion'
import {
  type EnergySavingsReportError,
  isValidEnergySavingsReportFields,
  MAX_ENERGY_SAVINGS_REPORT_FILE_BYTES,
  validateEnergySavingsBillFile,
} from '@/lib/validation/energySavingsReport'
import { INDIAN_MOBILE_HTML_PATTERN } from '@/lib/validation/contact'

type ReportContent = Translations['energySavingsReport']

type SubmissionResult = {
  referenceCode?: string
  submissionSaved?: boolean
  error?: string
}

function isSubmissionResult(value: unknown): value is SubmissionResult {
  return typeof value === 'object' && value !== null
}

export function EnergySavingsReportRequestForm({ content }: { content: ReportContent }) {
  const { t, browserLanguage, location, locationError, requestLocation } = useLocale()
  const nameId = useId()
  const companyId = useId()
  const phoneId = useId()
  const emailId = useId()
  const locationId = useId()
  const billId = useId()
  const [selectedFile, setSelectedFile] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState('')
  const [referenceCode, setReferenceCode] = useState('')
  const [messageIsError, setMessageIsError] = useState(false)

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0]
    setMessage('')
    if (!file) {
      setSelectedFile('')
      return
    }

    if (file.size > MAX_ENERGY_SAVINGS_REPORT_FILE_BYTES) {
      event.currentTarget.value = ''
      setSelectedFile('')
      setMessage(content.fileSizeError)
      setMessageIsError(true)
      return
    }
    setSelectedFile(file.name)
    setMessageIsError(false)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    setSubmitting(true)
    setMessage('')
    setReferenceCode('')

    try {
      const formData = new FormData(form)
      const fields = {
        name: String(formData.get('name') ?? '').trim(),
        company: String(formData.get('company') ?? '').trim(),
        phone: String(formData.get('phone') ?? '').trim(),
        email: String(formData.get('email') ?? '').trim(),
        location: String(formData.get('location') ?? '').trim(),
      }
      if (!isValidEnergySavingsReportFields(fields)) {
        setMessage(content.invalidFieldsError)
        setMessageIsError(true)
        return
      }

      const selectedBill = formData.get('electricityBill')
      const billError = await validateEnergySavingsBillFile(
        selectedBill instanceof File ? selectedBill : null,
      )
      if (billError) {
        const messages: Record<EnergySavingsReportError, string> = {
          invalid_form_fields: content.invalidFieldsError,
          bill_required: content.billRequiredError,
          bill_too_large: content.fileSizeError,
          unsupported_bill_type: content.fileTypeError,
        }
        setMessage(messages[billError])
        setMessageIsError(true)
        return
      }

      const response = await fetch('/api/energy-savings-reports', {
        method: 'POST',
        body: formData,
      })
      const result: unknown = await response.json()

      if (isSubmissionResult(result)) {
        if (typeof result.referenceCode === 'string') setReferenceCode(result.referenceCode)
        if (response.ok && typeof result.referenceCode === 'string') {
          trackGoogleAdsConversion()
          setMessage(content.success)
          setMessageIsError(false)
          form.reset()
          setSelectedFile('')
          return
        }
        if (result.submissionSaved === true && typeof result.referenceCode === 'string') {
          setMessage(content.notificationError)
          setMessageIsError(true)
          form.reset()
          setSelectedFile('')
          return
        }
        if (typeof result.error === 'string') {
          const knownErrors: Record<string, string> = {
            bill_required: content.billRequiredError,
            bill_too_large: content.fileSizeError,
            duplicate_submission: t.formSubmission.duplicate,
            invalid_form_fields: content.invalidFieldsError,
            request_too_large: content.fileSizeError,
            unsupported_bill_type: content.fileTypeError,
          }
          setMessage(knownErrors[result.error] ?? content.genericError)
          setMessageIsError(true)
          return
        }
      }

      setMessage(content.genericError)
      setMessageIsError(true)
    } catch {
      setMessage(content.genericError)
      setMessageIsError(true)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section
      id="energy-report-form"
      className="scroll-mt-24 rounded-2xl border border-emerald-200 bg-white p-5 shadow-sm sm:p-8"
      aria-labelledby="energy-report-form-title"
    >
      <header className="max-w-3xl">
        <p className="text-xs font-semibold uppercase leading-5 tracking-wide text-emerald-800">
          {content.limitedOfferHeading}
        </p>
        <h2
          id="energy-report-form-title"
          className="mt-2 text-2xl font-semibold leading-snug tracking-tight text-slate-950 sm:text-3xl"
        >
          {content.formHeading}
        </h2>
        <p className="mt-3 text-sm font-normal leading-6 text-slate-600 sm:text-base sm:leading-7">
          {content.formDescription}
        </p>
      </header>

      <form
        onSubmit={(event) => void handleSubmit(event)}
        className="mt-6 grid gap-4 sm:grid-cols-2"
      >
        <input type="hidden" name="browserLanguage" value={browserLanguage} />
        {location && (
          <>
            <input type="hidden" name="latitude" value={location.latitude} />
            <input type="hidden" name="longitude" value={location.longitude} />
            <input type="hidden" name="locationAccuracy" value={location.accuracy} />
          </>
        )}
        <label htmlFor={nameId} className="block text-sm font-semibold text-slate-800">
          {content.name}
          <span className="ml-1 text-red-600" aria-hidden="true">
            *
          </span>
          <input
            id={nameId}
            name="name"
            type="text"
            autoComplete="name"
            minLength={2}
            maxLength={100}
            required
            className="mt-2 min-h-12 w-full rounded-lg border border-slate-300 bg-white px-4 text-base font-normal outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15"
          />
        </label>
        <label htmlFor={companyId} className="block text-sm font-semibold text-slate-800">
          {content.company}
          <input
            id={companyId}
            name="company"
            type="text"
            autoComplete="organization"
            maxLength={120}
            className="mt-2 min-h-12 w-full rounded-lg border border-slate-300 bg-white px-4 text-base font-normal outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15"
          />
        </label>
        <label htmlFor={phoneId} className="block text-sm font-semibold text-slate-800">
          {content.phone}
          <span className="ml-1 text-red-600" aria-hidden="true">
            *
          </span>
          <input
            id={phoneId}
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            pattern={INDIAN_MOBILE_HTML_PATTERN}
            maxLength={24}
            required
            className="mt-2 min-h-12 w-full rounded-lg border border-slate-300 bg-white px-4 text-base font-normal outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15"
          />
        </label>
        <label htmlFor={emailId} className="block text-sm font-semibold text-slate-800">
          {content.email}
          <span className="ml-1 text-red-600" aria-hidden="true">
            *
          </span>
          <input
            id={emailId}
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            required
            className="mt-2 min-h-12 w-full rounded-lg border border-slate-300 bg-white px-4 text-base font-normal outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15"
          />
        </label>
        <label
          htmlFor={locationId}
          className="block text-sm font-semibold text-slate-800 sm:col-span-2"
        >
          <span className="flex items-center justify-between gap-3">
            <span>
              {content.location}
              <span className="ml-1 text-red-600" aria-hidden="true">
                *
              </span>
            </span>
            <button
              type="button"
              onClick={requestLocation}
              className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-bold text-emerald-800 transition hover:bg-emerald-100"
            >
              Use my location
            </button>
          </span>
          <input
            id={locationId}
            name="location"
            type="text"
            autoComplete="address-level2"
            minLength={2}
            maxLength={150}
            required
            value={
              location
                ? `${location.latitude.toFixed(5)}, ${location.longitude.toFixed(5)}`
                : undefined
            }
            readOnly={Boolean(location)}
            className="mt-2 min-h-12 w-full rounded-lg border border-slate-300 bg-white px-4 text-base font-normal outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15"
          />
          {locationError && (
            <span className="mt-1 block text-sm font-normal text-red-700">{locationError}</span>
          )}
        </label>
        <label
          htmlFor={billId}
          className="block text-sm font-semibold text-slate-800 sm:col-span-2"
        >
          {content.uploadBill}
          <span className="ml-1 text-red-600" aria-hidden="true">
            *
          </span>
          <input
            id={billId}
            name="electricityBill"
            type="file"
            accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
            required
            onChange={handleFileChange}
            className="mt-2 min-h-12 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal file:mr-3 file:rounded-md file:border-0 file:bg-emerald-50 file:px-3 file:py-1.5 file:font-semibold file:text-emerald-900"
          />
          <span className="mt-1 block text-sm font-normal text-slate-500">
            {content.uploadHint}
          </span>
          {selectedFile && (
            <span className="mt-1 block break-all text-sm font-normal text-slate-600">
              {selectedFile}
            </span>
          )}
        </label>

        <div className="sm:col-span-2">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-emerald-800 px-6 text-sm font-bold text-white transition-colors hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:text-base"
          >
            {submitting ? content.submitting : content.submit}
          </button>
        </div>
      </form>

      <p className="mt-4 text-sm leading-5 text-slate-600">{content.privacyNotice}</p>
      <p className="mt-3 text-sm leading-5 text-slate-500">{content.noObligation}</p>

      {(message || referenceCode) && (
        <div
          className={`mt-5 rounded-xl border p-4 text-sm leading-6 ${
            messageIsError
              ? 'border-amber-300 bg-amber-50 text-amber-950'
              : 'border-emerald-300 bg-emerald-50 text-emerald-950'
          }`}
          role={messageIsError ? 'alert' : 'status'}
          aria-live="polite"
        >
          {message}
          {referenceCode && <span className="ml-1 font-semibold">{referenceCode}</span>}
        </div>
      )}
    </section>
  )
}
