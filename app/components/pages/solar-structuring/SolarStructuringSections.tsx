import { ArrowRight, ClipboardCheck, Compass, House, Ruler, ShieldCheck, Wind } from 'lucide-react'
import Link from 'next/link'
import type { Translations } from '@/lib/LocaleContext'

const factorIcons = [House, Wind, Compass, ShieldCheck]
const stepIcons = [ClipboardCheck, Ruler, ShieldCheck]

function ContentTable({
  headers,
  rows,
}: {
  headers: readonly string[]
  rows: readonly (readonly string[])[]
}) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200">
      <table className="w-full min-w-max border-collapse text-left text-sm">
        <thead className="bg-slate-100 text-slate-900">
          <tr>
            {headers.map((header) => (
              <th key={header} scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 bg-white">
          {rows.map((row, rowIndex) => (
            <tr key={`${row[0]}-${rowIndex}`}>
              {row.map((cell, cellIndex) => (
                cellIndex === 0
                  ? <th key={`${cell}-${cellIndex}`} scope="row" className="whitespace-nowrap px-4 py-3 font-medium text-slate-800">{cell}</th>
                  : <td key={`${cell}-${cellIndex}`} className="whitespace-nowrap px-4 py-3 text-slate-600">{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function SolarStructuringSections({ t }: { t: Translations }) {
  const page = t.solarStructuringPage

  return (
    <>
      <header className="relative isolate overflow-hidden bg-slate-950 text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_18%_90%,rgba(16,185,129,0.2),transparent_38%),radial-gradient(ellipse_at_88%_10%,rgba(14,165,233,0.2),transparent_34%)]"
        />
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1fr_auto] lg:items-center lg:px-10">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-emerald-100/20 bg-white/5 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-emerald-100">
              <span className="h-2 w-2 rounded-full bg-current" aria-hidden="true" />
              {page.hero.eyebrow}
            </p>
            <h1 className="mt-6 text-3xl font-bold leading-tight !tracking-tight sm:text-4xl lg:text-5xl">
              {page.hero.title}
              <span className="mt-1 block text-amber-300">{page.hero.titleAccent}</span>
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base sm:leading-7">
              {page.hero.description}
            </p>
            <Link
              href="/contact"
              prefetch={false}
              className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-amber-300 px-6 text-sm font-bold text-slate-950 transition hover:bg-amber-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-200"
            >
              {page.hero.cta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="hidden h-56 w-56 items-center justify-center rounded-full border border-emerald-200/20 bg-white/[0.04] lg:flex">
            <div className="flex h-40 w-40 items-center justify-center rounded-full border border-amber-200/40 bg-amber-300/10 text-amber-200">
              <House className="h-20 w-20" strokeWidth={1.2} aria-hidden="true" />
            </div>
          </div>
        </div>
      </header>

      <section id="stand-foundation-guide" className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
              {page.fabricationGuide.eyebrow}
            </p>
            <h2 className="mt-3 text-2xl font-bold !tracking-tight text-slate-900 sm:text-3xl">
              {page.fabricationGuide.title}
            </h2>
            <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-slate-700">
              {page.fabricationGuide.note}
            </p>
          </div>

          <div className="mt-10">
            <h3 className="text-xl font-bold text-slate-900">{page.fabricationGuide.stand.title}</h3>
            <div className="mt-6 space-y-8">
              {page.fabricationGuide.stand.groups.map((group) => (
                <section key={group.title} aria-label={group.title}>
                  <h4 className="text-lg font-semibold text-slate-900">{group.title}</h4>
                  <div className="mt-4 grid gap-5 lg:grid-cols-2">
                    {group.items.map((item) => (
                      <article key={item.title} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                        <h5 className="border-b border-slate-200 px-5 py-4 font-semibold text-slate-900">
                          {item.title}
                        </h5>
                        <ContentTable
                          headers={[page.fabricationGuide.columns.component, page.fabricationGuide.columns.measurement]}
                          rows={item.rows}
                        />
                        {item.details && (
                          <ul className="grid gap-2 border-t border-slate-200 px-5 py-4 sm:grid-cols-2">
                            {item.details.map((detail) => (
                              <li key={detail} className="text-sm leading-5 text-slate-600">{detail}</li>
                            ))}
                          </ul>
                        )}
                      </article>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <div className="mt-8 grid gap-8 xl:grid-cols-2">
              <article>
                <h4 className="mb-3 text-lg font-semibold text-slate-900">
                  {page.fabricationGuide.stand.materialGrades.title}
                </h4>
                <ContentTable
                  headers={page.fabricationGuide.stand.materialGrades.headers}
                  rows={page.fabricationGuide.stand.materialGrades.rows}
                />
              </article>
              <article>
                <h4 className="mb-3 text-lg font-semibold text-slate-900">
                  {page.fabricationGuide.stand.recommendations.title}
                </h4>
                <div className="grid gap-4 sm:grid-cols-3">
                  {page.fabricationGuide.stand.recommendations.groups.map((group) => (
                    <div key={group.title} className="min-w-0">
                      <h5 className="mb-2 font-semibold text-slate-800">{group.title}</h5>
                      <ContentTable
                        headers={[page.fabricationGuide.columns.component, page.fabricationGuide.columns.measurement]}
                        rows={group.rows}
                      />
                    </div>
                  ))}
                </div>
              </article>
            </div>
          </div>

          <section className="mt-14 border-t border-slate-200 pt-10" aria-labelledby="foundation-anchor-title">
            <div className="max-w-3xl">
              <h3 id="foundation-anchor-title" className="text-xl font-bold text-slate-900">
                {page.fabricationGuide.foundation.title}
              </h3>
              <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-slate-700">
                {page.fabricationGuide.foundation.note}
              </p>
            </div>
            <div className="mt-8 space-y-8">
              {page.fabricationGuide.foundation.groups.map((group) => (
                <section key={group.title} aria-label={group.title}>
                  <h4 className="text-lg font-semibold text-slate-900">{group.title}</h4>
                  <div className="mt-4 grid gap-5 lg:grid-cols-2">
                    {group.items.map((item) => (
                      <article key={item.title} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                        <h5 className="border-b border-slate-200 px-5 py-4 font-semibold text-slate-900">
                          {item.title}
                        </h5>
                        <ContentTable
                          headers={[page.fabricationGuide.columns.component, page.fabricationGuide.columns.measurement]}
                          rows={item.rows}
                        />
                        {item.details && (
                          <ul className="grid gap-2 border-t border-slate-200 px-5 py-4 sm:grid-cols-2">
                            {item.details.map((detail) => (
                              <li key={detail} className="text-sm leading-5 text-slate-600">{detail}</li>
                            ))}
                          </ul>
                        )}
                      </article>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <div className="mt-10 grid gap-8 xl:grid-cols-2">
              <article>
                <h4 className="mb-3 text-lg font-semibold text-slate-900">
                  {page.fabricationGuide.foundation.anchorSelection.title}
                </h4>
                <ContentTable
                  headers={page.fabricationGuide.foundation.anchorSelection.headers}
                  rows={page.fabricationGuide.foundation.anchorSelection.rows}
                />
              </article>
              <article>
                <h4 className="mb-3 text-lg font-semibold text-slate-900">
                  {page.fabricationGuide.foundation.basePlateSelection.title}
                </h4>
                <ContentTable
                  headers={page.fabricationGuide.foundation.basePlateSelection.headers}
                  rows={page.fabricationGuide.foundation.basePlateSelection.rows}
                />
              </article>
            </div>

            <div className="mt-10">
              <h4 className="mb-3 text-lg font-semibold text-slate-900">
                {page.fabricationGuide.foundation.recommendations.title}
              </h4>
              <div className="grid gap-5 lg:grid-cols-3">
                {page.fabricationGuide.foundation.recommendations.groups.map((group) => (
                  <article key={group.title} className="min-w-0">
                    <h5 className="mb-2 font-semibold text-slate-800">{group.title}</h5>
                    <ContentTable
                      headers={[page.fabricationGuide.columns.component, page.fabricationGuide.columns.measurement]}
                      rows={group.rows}
                    />
                  </article>
                ))}
              </div>
            </div>

            <article className="mt-10">
              <h4 className="mb-3 text-lg font-semibold text-slate-900">
                {page.fabricationGuide.foundation.customerSummary.title}
              </h4>
              <ContentTable
                headers={page.fabricationGuide.foundation.customerSummary.headers}
                rows={page.fabricationGuide.foundation.customerSummary.rows}
              />
            </article>
          </section>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">{page.intro.eyebrow}</p>
          <h2 className="mt-3 text-2xl font-bold !tracking-tight text-slate-900 sm:text-3xl">
            {page.intro.title}
          </h2>
          <p className="mt-4 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
            {page.intro.description}
          </p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {page.factors.map((factor, index) => {
            const FactorIcon = factorIcons[index] ?? ShieldCheck

            return (
              <article key={factor.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <FactorIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-base font-semibold text-slate-900">{factor.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{factor.description}</p>
              </article>
            )
          })}
        </div>
      </section>

      <section id="customer-guide" className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
              {page.customerGuide.eyebrow}
            </p>
            <h2 className="mt-3 text-2xl font-bold !tracking-tight text-slate-900 sm:text-3xl">
              {page.customerGuide.title}
            </h2>
            <p className="mt-4 text-sm leading-6 text-slate-600 sm:text-base">
              {page.customerGuide.intro}
            </p>
          </div>
          <div className="mt-8 grid gap-5 xl:grid-cols-2">
            {[
              page.customerGuide.residential,
              page.customerGuide.commercial,
              page.customerGuide.industrial,
              page.customerGuide.carParking,
              page.customerGuide.agricultural,
            ].map((guide) => (
              <article key={guide.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
                <h3 className="text-lg font-semibold text-slate-900">{guide.title}</h3>
                <div className="mt-4">
                  <ContentTable headers={guide.headers} rows={guide.rows} />
                </div>
                {'bestFor' in guide && (
                  <p className="mt-4 text-sm leading-6 text-slate-600">{guide.bestFor}</p>
                )}
                {'benefits' in guide && (
                  <div className="mt-4">
                    <h4 className="text-sm font-semibold text-slate-900">{guide.benefitTitle}</h4>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {guide.benefits.map((benefit) => (
                        <li key={benefit} className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-900">
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {'note' in guide && <p className="mt-4 text-sm leading-6 text-slate-600">{guide.note}</p>}
              </article>
            ))}
          </div>
          <article className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 sm:p-6">
            <h3 className="text-lg font-semibold text-slate-900">{page.customerGuide.structureFit.title}</h3>
            <div className="mt-4">
              <ContentTable
                headers={[page.customerGuide.structureFit.applicationHeader, page.customerGuide.structureFit.structureHeader]}
                rows={page.customerGuide.structureFit.rows}
              />
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-700">{page.customerGuide.structureFit.cta}</p>
          </article>
        </div>
      </section>

      <section id="solar-price-guide" className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">{page.priceGuide.eyebrow}</p>
          <h2 className="mt-3 text-2xl font-bold !tracking-tight text-slate-900 sm:text-3xl">{page.priceGuide.title}</h2>
          <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-slate-700">
            {page.priceGuide.note}
          </p>
        </div>
        <div className="mt-6">
          <ContentTable headers={page.priceGuide.headers} rows={page.priceGuide.rows} />
        </div>
        <div className="mt-8 grid gap-6 xl:grid-cols-2">
          <article>
            <h3 className="mb-3 text-lg font-semibold text-slate-900">{page.priceGuide.systemComparison.title}</h3>
            <ContentTable headers={page.priceGuide.systemComparison.headers} rows={page.priceGuide.systemComparison.rows} />
          </article>
          <article>
            <h3 className="mb-3 text-lg font-semibold text-slate-900">{page.priceGuide.structureComparison.title}</h3>
            <ContentTable headers={page.priceGuide.structureComparison.headers} rows={page.priceGuide.structureComparison.rows} />
          </article>
        </div>
        <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
          <h3 className="text-lg font-semibold text-slate-900">{page.priceGuide.popularChoices.title}</h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {page.priceGuide.popularChoices.items.map(([audience, recommendation]) => (
              <li key={audience} className="rounded-xl bg-white p-4 text-sm leading-6 text-slate-700">
                <span className="font-semibold text-slate-900">{audience}:</span> {recommendation}
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-5 text-xs leading-5 text-slate-500">{page.priceGuide.disclaimer}</p>
      </section>

      <section id="residential-subsidy-guide" className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
          <div className="max-w-3xl">
            <h2 className="text-2xl font-bold !tracking-tight text-slate-900 sm:text-3xl">{page.subsidyGuide.title}</h2>
            <h3 className="mt-2 text-base font-semibold text-emerald-800">{page.subsidyGuide.subtitle}</h3>
            <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-slate-700">
              {page.subsidyGuide.note}
            </p>
          </div>
          <div className="mt-6">
            <ContentTable headers={page.subsidyGuide.headers} rows={page.subsidyGuide.rows} />
          </div>
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">{page.subsidyGuide.benefitsTitle}</h3>
              <ul className="mt-3 space-y-2">
                {page.subsidyGuide.benefits.map((benefit) => (
                  <li key={benefit} className="text-sm leading-6 text-slate-600">{benefit}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-900">{page.subsidyGuide.recommendedTitle}</h3>
              <ul className="mt-3 space-y-2">
                {page.subsidyGuide.recommended.map(([audience, system]) => (
                  <li key={audience} className="text-sm leading-6 text-slate-600">
                    <span className="font-semibold text-slate-800">{audience}:</span> {system}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-8">
            <h3 className="mb-3 text-lg font-semibold text-slate-900">{page.subsidyGuide.billComparison.title}</h3>
            <ContentTable headers={page.subsidyGuide.billComparison.headers} rows={page.subsidyGuide.billComparison.rows} />
          </div>
          <ul className="mt-5 space-y-2 text-xs leading-5 text-slate-500">
            {page.subsidyGuide.footerNotes.map((note) => <li key={note}>{note}</li>)}
          </ul>
          <div className="mt-8 rounded-2xl bg-slate-50 p-5 sm:p-6">
            <h3 className="text-lg font-semibold text-slate-900">{page.subsidyGuide.questionsTitle}</h3>
            <ul className="mt-3 grid gap-2 sm:grid-cols-3">
              {page.subsidyGuide.questions.map((question) => (
                <li key={question} className="text-sm leading-6 text-slate-600">{question}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="structure-dimensions" className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
              {page.dimensions.eyebrow}
            </p>
            <h2 className="mt-3 text-2xl font-bold !tracking-tight text-slate-900 sm:text-3xl">
              {page.dimensions.title}
            </h2>
            <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-slate-700">
              {page.dimensions.note}
            </p>
          </div>

          <div className="mt-10 space-y-10">
            {page.dimensions.groups.map((group) => (
              <section key={group.title} aria-label={group.title}>
                <h3 className="text-xl font-bold text-slate-900">{group.title}</h3>
                <div className="mt-4 grid gap-5 lg:grid-cols-2">
                  {group.items.map((item) => (
                    <article key={item.title} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                      <h4 className="border-b border-slate-200 px-5 py-4 text-base font-semibold text-slate-900">
                        {item.title}
                      </h4>
                      <div className="overflow-x-auto">
                        <table className="w-full min-w-[22rem] border-collapse text-left text-sm">
                          <thead className="bg-slate-100 text-slate-800">
                            <tr>
                              <th scope="col" className="px-5 py-3 font-semibold">
                                {page.dimensions.columns.component}
                              </th>
                              <th scope="col" className="px-5 py-3 font-semibold">
                                {page.dimensions.columns.size}
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {item.specs.map((spec) => (
                              <tr key={spec.component}>
                                <th scope="row" className="px-5 py-3 font-medium text-slate-800">
                                  {spec.component}
                                </th>
                                <td className="px-5 py-3 text-slate-600">{spec.size}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      {item.details.map((detail) => (
                        <div key={detail.title} className="border-t border-slate-200 px-5 py-4">
                          <h5 className="text-sm font-semibold text-slate-900">{detail.title}</h5>
                          <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                            {detail.items.map((value) => (
                              <li key={value} className="text-sm leading-5 text-slate-600">
                                {value}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-12">
            <h3 className="text-xl font-bold text-slate-900">{page.dimensions.commonCustomerSizes.title}</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {page.dimensions.commonCustomerSizes.items.map((entry) => (
                <article key={entry.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <h4 className="font-semibold text-slate-900">{entry.title}</h4>
                  <ul className="mt-3 space-y-2">
                    {entry.details.map((detail) => (
                      <li key={detail} className="text-sm leading-5 text-slate-600">{detail}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="solar-reference-charts" className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
            {page.referenceCharts.eyebrow}
          </p>
          <h2 className="mt-3 text-2xl font-bold !tracking-tight text-slate-900 sm:text-3xl">
            {page.referenceCharts.title}
          </h2>
          <p className="mt-4 text-sm leading-6 text-slate-600">{page.referenceCharts.note}</p>
        </div>
        <article className="mt-7">
          <h3 className="mb-3 text-lg font-semibold text-slate-900">{page.referenceCharts.measurement.title}</h3>
          <ContentTable
            headers={page.referenceCharts.measurement.headers}
            rows={page.referenceCharts.measurement.rows}
          />
        </article>
        <div className="mt-8 grid gap-8 xl:grid-cols-2">
          <article>
            <h3 className="mb-3 text-lg font-semibold text-slate-900">{page.referenceCharts.rooftopSpace.title}</h3>
            <ContentTable headers={page.referenceCharts.rooftopSpace.headers} rows={page.referenceCharts.rooftopSpace.rows} />
          </article>
          <article>
            <h3 className="mb-3 text-lg font-semibold text-slate-900">{page.referenceCharts.groundLand.title}</h3>
            <ContentTable headers={page.referenceCharts.groundLand.headers} rows={page.referenceCharts.groundLand.rows} />
          </article>
          <article>
            <h3 className="mb-3 text-lg font-semibold text-slate-900">{page.referenceCharts.materials.title}</h3>
            <ContentTable headers={page.referenceCharts.materials.headers} rows={page.referenceCharts.materials.rows} />
          </article>
          <article>
            <h3 className="mb-3 text-lg font-semibold text-slate-900">{page.referenceCharts.quickRecommendations.title}</h3>
            <ContentTable
              headers={page.referenceCharts.quickRecommendations.headers}
              rows={page.referenceCharts.quickRecommendations.rows}
            />
          </article>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
              {page.structureTypes.eyebrow}
            </p>
            <h2 className="mt-3 text-2xl font-bold !tracking-tight text-slate-900 sm:text-3xl">
              {page.structureTypes.title}
            </h2>
          </div>
          <div className="mt-10 space-y-10">
            {page.structureTypes.groups.map((group) => (
              <section key={group.title} aria-label={group.title}>
                <h3 className="text-xl font-bold text-slate-900">{group.title}</h3>
                <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {group.items.map((item) => (
                    <article key={item.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                      <h4 className="text-base font-semibold text-slate-900">{item.title}</h4>
                      <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
                      {item.details && (
                        <ul className="mt-4 space-y-2 border-t border-slate-200 pt-4">
                          {item.details.map((detail) => (
                            <li key={detail} className="flex gap-2 text-sm leading-6 text-slate-700">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" aria-hidden="true" />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">{page.process.eyebrow}</p>
            <h2 className="mt-3 text-2xl font-bold !tracking-tight text-slate-900 sm:text-3xl">
              {page.process.title}
            </h2>
          </div>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {page.process.steps.map((step, index) => {
              const StepIcon = stepIcons[index] ?? ClipboardCheck

              return (
                <article key={step.number} className="relative rounded-2xl border border-slate-200 bg-slate-50 p-6">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold tabular-nums text-emerald-700">{step.number}</span>
                    <StepIcon className="h-5 w-5 text-emerald-700" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-slate-900">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{step.description}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-2 lg:px-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">{page.materials.eyebrow}</p>
          <h2 className="mt-3 text-2xl font-bold !tracking-tight text-slate-900">{page.materials.title}</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {page.materials.items.map((material) => (
              <article key={material.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="font-semibold text-slate-900">{material.title}</h3>
                <ul className="mt-3 space-y-2">
                  {material.details.map((detail) => (
                    <li key={detail} className="text-sm leading-6 text-slate-600">
                      {detail}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">{page.mountingMethods.eyebrow}</p>
          <h2 className="mt-3 text-2xl font-bold !tracking-tight text-slate-900">{page.mountingMethods.title}</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {page.mountingMethods.items.map((method) => (
              <article key={method.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="font-semibold text-slate-900">{method.title}</h3>
                <ul className="mt-3 space-y-2">
                  {method.details.map((detail) => (
                    <li key={detail} className="text-sm leading-6 text-slate-600">
                      {detail}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
              {page.recommendations.eyebrow}
            </p>
            <h2 className="mt-3 text-2xl font-bold !tracking-tight text-slate-900 sm:text-3xl">
              {page.recommendations.title}
            </h2>
          </div>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
              <thead className="bg-slate-100 text-slate-900">
                <tr>
                  <th scope="col" className="px-5 py-4 font-semibold">{page.recommendations.columns.application}</th>
                  <th scope="col" className="px-5 py-4 font-semibold">{page.recommendations.columns.structure}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {page.recommendations.rows.map((row) => (
                  <tr key={row.application}>
                    <th scope="row" className="px-5 py-4 font-medium text-slate-800">{row.application}</th>
                    <td className="px-5 py-4 text-slate-600">{row.structure}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
            {page.serviceCategories.eyebrow}
          </p>
          <h2 className="mt-3 text-2xl font-bold !tracking-tight text-slate-900 sm:text-3xl">
            {page.serviceCategories.title}
          </h2>
          <p className="mt-4 text-sm leading-6 text-slate-600 sm:text-base">
            {page.serviceCategories.description}
          </p>
        </div>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {page.serviceCategories.items.map((category) => (
            <li key={category} className="rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-950">
              {category}
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
          <div className="max-w-3xl">
            <h2 className="text-2xl font-bold !tracking-tight text-slate-900 sm:text-3xl">
              {page.structureServices.title}
            </h2>
            <p className="mt-4 text-sm leading-6 text-slate-600 sm:text-base">
              {page.structureServices.description}
            </p>
          </div>
          <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {page.structureServices.items.map((service, index) => (
              <li key={service} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
                <span className="text-sm font-bold tabular-nums text-emerald-700">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="text-sm font-medium leading-5 text-slate-800">{service}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1fr_auto] lg:items-center lg:px-10">
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-amber-700" aria-hidden="true" />
            <div>
              <h2 className="text-lg font-semibold text-slate-900">{page.safety.title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-700">{page.safety.description}</p>
            </div>
          </div>
        </div>
        <div className="lg:max-w-sm">
          <h2 className="text-xl font-bold text-slate-900">{page.contact.title}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">{page.contact.description}</p>
          <Link
            href="/contact"
            prefetch={false}
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-emerald-800 px-5 text-sm font-semibold text-white transition hover:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
          >
            {page.contact.cta}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  )
}
