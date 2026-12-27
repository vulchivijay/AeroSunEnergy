'use client'

import { useId, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ReceiptText } from 'lucide-react'
import { useLocale, type Translations } from '@/lib/LocaleContext'

const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 2,
})

const numberFormatter = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 1,
})

type AnalyzerContent = Translations['electricityBillAnalyzer']

function formatCurrency(value: number) {
  return currencyFormatter.format(value)
}

export function ElectricityBillAnalyzer() {
  const { t } = useLocale()
  const content: AnalyzerContent = t.electricityBillAnalyzer
  const billAmountId = useId()
  const unitsConsumedId = useId()
  const billingDaysId = useId()
  const [billAmountInput, setBillAmountInput] = useState('')
  const [unitsConsumedInput, setUnitsConsumedInput] = useState('')
  const [billingDaysInput, setBillingDaysInput] = useState('')

  const billAmount = Number(billAmountInput)
  const unitsConsumed = Number(unitsConsumedInput)
  const enteredDays = Number(billingDaysInput)
  const hasValidBillingPeriod =
    billingDaysInput === '' ||
    (Number.isInteger(enteredDays) && enteredDays >= 1 && enteredDays <= 90)
  const billingDays = billingDaysInput === '' ? 30 : enteredDays
  const hasValidBill =
    Number.isFinite(billAmount) &&
    billAmount >= 0.01 &&
    billAmount <= 10_000_000 &&
    Number.isFinite(unitsConsumed) &&
    unitsConsumed >= 0.01 &&
    unitsConsumed <= 10_000_000 &&
    hasValidBillingPeriod

  const analysis = hasValidBill
    ? {
        dailyUsage: unitsConsumed / billingDays,
        monthlyUsage: (unitsConsumed / billingDays) * 30,
        annualUsage: (unitsConsumed / billingDays) * 365,
        effectiveCostPerUnit: billAmount / unitsConsumed,
        annualizedBill: (billAmount / billingDays) * 365,
      }
    : null

  return (
    <main className="min-h-[70vh] bg-linear-to-br from-slate-50 via-white to-emerald-50/60 px-4 py-12 text-slate-900 sm:px-6 sm:py-16 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <header className="max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-2 uppercase text-emerald-800 text-sm font-semibold tracking-wide leading-5">
            <ReceiptText className="h-4 w-4" aria-hidden="true" />
            {content.eyebrow}
          </p>
          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            {content.title}
          </h2>
          <p className="mt-4 max-w-2xl text-slate-600 text-base font-normal tracking-normal leading-6 sm:leading-7">
            {content.description}
          </p>
        </header>

        <div className="mt-8 grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[1fr_1fr]">
          <section aria-labelledby="bill-analyzer-inputs-title" className="p-5 sm:p-8">
            <h2
              id="bill-analyzer-inputs-title"
              className="text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl"
            >
              {content.billDetailsTitle}
            </h2>
            <div className="mt-6 grid gap-5">
              <label htmlFor={billAmountId} className="block text-sm font-semibold text-slate-800">
                {content.billAmount}
                <span className="ml-1 text-red-600" aria-hidden="true">
                  *
                </span>
                <span className="mt-1 block text-sm font-normal text-slate-500">
                  {content.billAmountHint}
                </span>
                <span className="mt-2 flex min-h-12 items-center rounded-lg border border-slate-300 bg-white px-4 focus-within:border-emerald-700 focus-within:ring-2 focus-within:ring-emerald-700/15">
                  <span className="mr-2 text-slate-500" aria-hidden="true">
                    ₹
                  </span>
                  <input
                    id={billAmountId}
                    type="number"
                    inputMode="decimal"
                    min="0.01"
                    max="10000000"
                    step="0.01"
                    required
                    value={billAmountInput}
                    onChange={(event) => setBillAmountInput(event.target.value)}
                    className="min-w-0 flex-1 bg-transparent text-base font-normal outline-none"
                  />
                </span>
              </label>

              <label
                htmlFor={unitsConsumedId}
                className="block text-sm font-semibold text-slate-800"
              >
                {content.unitsConsumed}
                <span className="ml-1 text-red-600" aria-hidden="true">
                  *
                </span>
                <span className="mt-1 block text-sm font-normal text-slate-500">
                  {content.unitsConsumedHint}
                </span>
                <span className="mt-2 flex min-h-12 items-center rounded-lg border border-slate-300 bg-white px-4 focus-within:border-emerald-700 focus-within:ring-2 focus-within:ring-emerald-700/15">
                  <input
                    id={unitsConsumedId}
                    type="number"
                    inputMode="decimal"
                    min="0.01"
                    max="10000000"
                    step="0.01"
                    required
                    value={unitsConsumedInput}
                    onChange={(event) => setUnitsConsumedInput(event.target.value)}
                    className="min-w-0 flex-1 bg-transparent text-base font-normal outline-none"
                  />
                  <span className="ml-2 text-sm text-slate-500">{content.unitsSuffix}</span>
                </span>
              </label>

              <label htmlFor={billingDaysId} className="block text-sm font-semibold text-slate-800">
                {content.billingDays}
                <span className="mt-1 block text-sm font-normal text-slate-500">
                  {content.billingDaysHint}
                </span>
                <span className="mt-2 flex min-h-12 items-center rounded-lg border border-slate-300 bg-white px-4 focus-within:border-emerald-700 focus-within:ring-2 focus-within:ring-emerald-700/15">
                  <input
                    id={billingDaysId}
                    type="number"
                    inputMode="numeric"
                    min="1"
                    max="90"
                    step="1"
                    value={billingDaysInput}
                    onChange={(event) => setBillingDaysInput(event.target.value)}
                    className="min-w-0 flex-1 bg-transparent text-base font-normal outline-none"
                  />
                  <span className="ml-2 text-sm text-slate-500">{content.daysSuffix}</span>
                </span>
              </label>
            </div>
          </section>

          <section
            aria-labelledby="bill-analyzer-results-title"
            className="border-t border-slate-200 bg-slate-50 p-5 sm:p-8 lg:border-l lg:border-t-0"
          >
            <h2
              id="bill-analyzer-results-title"
              className="text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl"
            >
              {content.resultsTitle}
            </h2>
            {analysis ? (
              <dl aria-live="polite" className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-emerald-200 bg-white p-4">
                  <dt className="text-sm text-slate-600">{content.effectiveCostPerUnit}</dt>
                  <dd className="mt-2 text-2xl font-bold text-emerald-800">
                    {formatCurrency(analysis.effectiveCostPerUnit)}
                    <span className="ml-1 text-sm font-medium">{content.perUnitSuffix}</span>
                  </dd>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <dt className="text-sm text-slate-600">{content.dailyUsage}</dt>
                  <dd className="mt-2 text-2xl font-bold text-slate-950">
                    {numberFormatter.format(analysis.dailyUsage)}
                    <span className="ml-1 text-sm font-medium text-slate-600">
                      {content.unitsSuffix}
                    </span>
                  </dd>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <dt className="text-sm text-slate-600">{content.monthlyUsage}</dt>
                  <dd className="mt-2 text-2xl font-bold text-slate-950">
                    {numberFormatter.format(analysis.monthlyUsage)}
                    <span className="ml-1 text-sm font-medium text-slate-600">
                      {content.unitsSuffix}
                    </span>
                  </dd>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <dt className="text-sm text-slate-600">{content.annualUsage}</dt>
                  <dd className="mt-2 text-2xl font-bold text-slate-950">
                    {numberFormatter.format(analysis.annualUsage)}
                    <span className="ml-1 text-sm font-medium text-slate-600">
                      {content.unitsSuffix}
                    </span>
                  </dd>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 sm:col-span-2">
                  <dt className="text-sm text-slate-600">{content.annualizedBill}</dt>
                  <dd className="mt-2 text-2xl font-bold text-slate-950">
                    {formatCurrency(analysis.annualizedBill)}
                  </dd>
                </div>
              </dl>
            ) : (
              <p
                aria-live="polite"
                className="mt-6 rounded-xl border border-dashed border-slate-300 bg-white p-5 text-slate-600 text-base font-normal tracking-normal leading-6 sm:leading-7"
              >
                {content.resultsPrompt}
              </p>
            )}
            <p className="mt-5 text-sm leading-5 text-slate-500">{content.disclaimer}</p>
          </section>
        </div>

        <div className="mt-6 flex flex-col gap-4 rounded-2xl bg-emerald-950 p-5 text-white sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">{content.solarCtaTitle}</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-emerald-100">
              {content.solarCtaDescription}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/energy-savings-report"
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-amber-300 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-amber-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-200"
            >
              {t.energySavingsReport.cta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="#solar-savings-estimator"
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full border border-white/40 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-100"
            >
              {content.solarCta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
