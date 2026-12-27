import {
  ArrowRight,
  Check,
  ClipboardCheck,
  Compass,
  House,
  Ruler,
  ShieldCheck,
  Wind,
} from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import type { Translations } from '@/lib/LocaleContext'

const factorIcons = [House, Wind, Compass, ShieldCheck]
const stepIcons = [ClipboardCheck, Ruler, ShieldCheck]

const dimensionImages: readonly (readonly (string | undefined)[])[] = [
  [
    '/images/solar-structuring/standard_rooftop_solar_structure_infographic.webp',
    '/images/solar-structuring/premium_elevated_solar_canopy_diagram.webp',
  ],
  [
    '/images/solar-structuring/solar_canopy_for_modern_campuses.webp',
    '/images/solar-structuring/modern_solar_carport_infographic.webp',
  ],
  [
    '/images/solar-structuring/industrial_rooftop_solar_stand_infographic.webp',
    '/images/solar-structuring/heavy-duty_elevated_solar_structure_infographic.webp',
  ],
  [undefined, undefined],
  ['/images/solar-structuring/agrivoltaics_farming_beneath_solar_canopies.webp'],
]

const structureTypeImages: readonly (readonly (readonly string[])[])[] = [
  [
    ['/images/solar-structuring/standard_rooftop_solar_structure_guide.webp'],
    ['/images/solar-structuring/premium_elevated_solar_canopy_infographic.webp'],
    [],
  ],
  [
    ['/images/solar-structuring/solar_canopy_for_green_campuses.webp'],
    [
      '/images/solar-structuring/double-car_solar_carport_specifications.webp',
      '/images/solar-structuring/commercial_elevated_solar_parking_structure.webp',
    ],
    [],
  ],
  [[], [], []],
  [['/images/solar-structuring/agricultural_solar_pump_structure_infographic.webp'], []],
]

function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}: {
  eyebrow?: string
  title: string
  description?: string
  light?: boolean
}) {
  return (
    <div className="max-w-3xl border-l-2 border-amber-400 pl-5 sm:pl-7">
      {eyebrow && (
        <p
          className={`font-mono text-[0.68rem] font-bold uppercase tracking-[0.22em] ${light ? 'text-amber-300' : 'text-emerald-800'}`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`mt-3 text-3xl font-bold leading-[1.08] tracking-tight! sm:text-4xl ${light ? 'text-white' : 'text-slate-950'}`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 max-w-2xl text-sm leading-7 sm:text-base ${light ? 'text-slate-300' : 'text-slate-600'}`}
        >
          {description}
        </p>
      )}
    </div>
  )
}

function StructureIllustration({ src, alt }: { src: string; alt: string }) {
  return (
    <figure className="group relative isolate aspect-[3/2] overflow-hidden border border-slate-200 bg-[#f7f6f0] p-2">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 bg-[linear-gradient(90deg,rgba(51,65,85,.045)_1px,transparent_1px),linear-gradient(rgba(51,65,85,.045)_1px,transparent_1px)] bg-[size:22px_22px]"
      />
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
        className="z-10 object-contain p-3 transition-transform duration-500 hover:scale-[1.015]"
      />
    </figure>
  )
}

function IllustrationAlt({ alt, className = '' }: { alt: string; className?: string }) {
  return (
    <div
      role="img"
      aria-label={alt}
      className={`flex aspect-[3/2] items-center justify-center border border-dashed border-emerald-900/20 bg-[#f2f1e9] p-6 text-center ${className}`}
    >
      <div className="max-w-xs">
        <Ruler className="mx-auto h-8 w-8 text-emerald-800/50" aria-hidden="true" />
        <p className="mt-3 text-sm font-semibold leading-6 text-slate-600">{alt}</p>
      </div>
    </div>
  )
}

function ContentTable({
  headers,
  rows,
}: {
  headers: readonly string[]
  rows: readonly (readonly string[])[]
}) {
  return (
    <div className="w-full min-w-0 overflow-hidden border border-slate-200 bg-white">
      <table className="w-full min-w-0 table-fixed border-collapse text-left text-sm">
        <thead className="bg-[#263548] text-white">
          <tr>
            {headers.map((header) => (
              <th
                key={header}
                scope="col"
                className="wrap-break-word border-b-2 border-amber-400 px-2 py-3 font-mono text-[0.65rem] font-bold uppercase tracking-wider sm:px-5 sm:text-xs"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {rows.map((row, rowIndex) => (
            <tr
              key={`${row[0]}-${rowIndex}`}
              className="odd:bg-white even:bg-[#f5f6f7] hover:bg-amber-50"
            >
              {row.map((cell, cellIndex) =>
                cellIndex === 0 ? (
                  <th
                    key={`${cell}-${cellIndex}`}
                    scope="row"
                    className="wrap-break-word px-2 py-3 font-semibold text-emerald-950 sm:px-5"
                  >
                    {cell}
                  </th>
                ) : (
                  <td
                    key={`${cell}-${cellIndex}`}
                    className="wrap-break-word px-2 py-3 text-slate-600 sm:px-5"
                  >
                    {cell}
                  </td>
                ),
              )}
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
      <header className="relative isolate overflow-hidden bg-[#041b12] text-white">
        <Image
          src="/images/solar-structuring/aerosun_solar_structure_showcase.webp"
          alt=""
          fill
          preload
          sizes="100vw"
          className="z-0 object-cover object-center opacity-40"
        />
        <div className="absolute inset-0 z-10 bg-linear-to-r from-[#03170f] via-[#041b12]/90 to-[#041b12]/55" />
        <div
          aria-hidden="true"
          className="absolute -right-36 -top-40 z-20 h-[36rem] w-[36rem] rounded-full border border-emerald-100/10"
        />
        <div
          aria-hidden="true"
          className="absolute -right-16 -top-20 z-20 h-[28rem] w-[28rem] rounded-full border border-emerald-100/10"
        />
        <div className="relative z-30 mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1fr_auto] lg:items-end lg:px-10">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-emerald-200/30 bg-emerald-950/50 px-4 py-2 text-sm font-bold uppercase tracking-[0.18em] text-emerald-100 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-amber-300" aria-hidden="true" />
              {page.hero.eyebrow}
            </p>
            <h1 className="mt-7 text-4xl font-bold leading-[1.06] tracking-tight! sm:text-5xl lg:text-7xl">
              {page.hero.title}
              <span className="mt-2 block text-amber-300">{page.hero.titleAccent}</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-200 sm:text-lg sm:leading-8">
              {page.hero.description}
            </p>
            <Link
              href="/contact"
              prefetch={false}
              className="mt-9 inline-flex min-h-12 items-center gap-3 rounded-full bg-amber-300 px-6 text-sm font-bold text-slate-950 shadow-lg shadow-black/20 transition hover:bg-amber-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200"
            >
              {page.hero.cta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="hidden items-center gap-4 rounded-2xl border border-white/15 bg-slate-950/35 p-5 backdrop-blur-md lg:flex">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-200">
              <House className="h-7 w-7" strokeWidth={1.5} aria-hidden="true" />
            </div>
            <p className="max-w-44 text-sm font-medium leading-6 text-white">{page.hero.eyebrow}</p>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden bg-[#f1f4f7]">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(51,65,85,.04)_1px,transparent_1px),linear-gradient(rgba(51,65,85,.04)_1px,transparent_1px)] bg-[size:32px_32px]"
        />
        <div
          aria-hidden="true"
          className="absolute -right-32 top-12 h-80 w-80 rounded-full border border-emerald-900/10"
        />
        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <SectionHeading eyebrow={page.intro.eyebrow} title={page.intro.title} />
            <p className="max-w-3xl border-l-2 border-emerald-800 pl-6 text-base leading-8 text-slate-700 sm:text-lg">
              {page.intro.description}
            </p>
          </div>
          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {page.factors.map((factor, index) => {
              const FactorIcon = factorIcons[index] ?? ShieldCheck

              return (
                <article
                  key={factor.title}
                  className="group border border-slate-200/80 bg-white/85 p-5 transition-colors hover:border-emerald-800/40 sm:p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-bold tracking-widest text-emerald-700">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <FactorIcon
                      className="h-5 w-5 text-emerald-800 transition-transform group-hover:scale-110"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-7 text-base font-bold text-slate-950">{factor.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{factor.description}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section id="foundation-anchor-guide" className="bg-[#eaf0f5]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
            <SectionHeading
              eyebrow={page.fabricationGuide.eyebrow}
              title={page.fabricationGuide.foundation.title}
            />
            <p className="border-l-4 border-amber-400 bg-white p-5 text-sm leading-7 text-slate-700 sm:p-6">
              {page.fabricationGuide.foundation.note}
            </p>
          </div>

          <div className="mt-12 space-y-12">
            {page.fabricationGuide.foundation.groups.map((group, groupIndex) => (
              <section
                key={group.title}
                aria-label={group.title}
                className="grid gap-5 lg:grid-cols-[15rem_1fr]"
              >
                <div className="flex items-start gap-4 lg:block">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-slate-700 bg-slate-800 font-mono text-sm font-bold text-amber-300">
                    {String(groupIndex + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-1 text-xl font-bold leading-snug text-slate-950 lg:mt-4">
                    {group.title}
                  </h3>
                </div>
                <div className="grid gap-5 xl:grid-cols-2">
                  {group.items.map((item) => (
                    <article
                      key={item.title}
                      className="overflow-hidden border border-slate-300 bg-white shadow-[0_12px_30px_-24px_rgba(15,23,42,.35)]"
                    >
                      <h4 className="border-b border-slate-200 bg-[#f7f6f0] px-5 py-4 font-semibold text-slate-950">
                        {item.title}
                      </h4>
                      <ContentTable
                        headers={[
                          page.fabricationGuide.columns.component,
                          page.fabricationGuide.columns.measurement,
                        ]}
                        rows={item.rows}
                      />
                      {item.details && (
                        <ul className="grid gap-2 border-t border-slate-200 p-5 sm:grid-cols-2">
                          {item.details.map((detail) => (
                            <li
                              key={detail}
                              className="flex items-start gap-2 text-sm leading-6 text-slate-600"
                            >
                              <Check
                                className="mt-1 h-4 w-4 shrink-0 text-emerald-700"
                                aria-hidden="true"
                              />
                              {detail}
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

          <div className="mt-14 grid gap-8 xl:grid-cols-2">
            <article className="border border-slate-800 bg-slate-800 p-5 text-white sm:p-7">
              <h3 className="mb-4 text-xl font-bold">
                {page.fabricationGuide.foundation.anchorSelection.title}
              </h3>
              <ContentTable
                headers={page.fabricationGuide.foundation.anchorSelection.headers}
                rows={page.fabricationGuide.foundation.anchorSelection.rows}
              />
            </article>
            <article className="border border-slate-900 bg-slate-900 p-5 text-white sm:p-7">
              <h3 className="mb-4 text-xl font-bold">
                {page.fabricationGuide.foundation.basePlateSelection.title}
              </h3>
              <ContentTable
                headers={page.fabricationGuide.foundation.basePlateSelection.headers}
                rows={page.fabricationGuide.foundation.basePlateSelection.rows}
              />
            </article>
          </div>

          <div className="mt-8 grid gap-8 xl:grid-cols-[1fr_2fr]">
            <h3 className="text-xl font-bold text-slate-950">
              {page.fabricationGuide.foundation.recommendations.title}
            </h3>
            <div className="grid gap-4 md:grid-cols-3">
              {page.fabricationGuide.foundation.recommendations.groups.map((group) => (
                <article key={group.title} className="min-w-0 border border-slate-300 bg-white p-4">
                  <h4 className="mb-3 font-semibold text-slate-900">{group.title}</h4>
                  <ContentTable
                    headers={[
                      page.fabricationGuide.columns.component,
                      page.fabricationGuide.columns.measurement,
                    ]}
                    rows={group.rows}
                  />
                </article>
              ))}
            </div>
          </div>
          <article className="mt-8 border border-slate-300 bg-[#e8edf2] p-5 sm:p-6">
            <h3 className="mb-4 text-lg font-bold text-emerald-950">
              {page.fabricationGuide.foundation.customerSummary.title}
            </h3>
            <ContentTable
              headers={page.fabricationGuide.foundation.customerSummary.headers}
              rows={page.fabricationGuide.foundation.customerSummary.rows}
            />
          </article>
        </div>
      </section>

      <section id="solar-price-guide" className="relative overflow-hidden bg-[#1d2938] text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(245,158,11,.12),transparent_30%)]"
        />
        <div
          aria-hidden="true"
          className="absolute -left-24 top-1/3 h-80 w-80 rounded-full border border-emerald-300/10"
        />
        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-[0.65fr_1.35fr] lg:items-end">
            <SectionHeading eyebrow={page.priceGuide.eyebrow} title={page.priceGuide.title} light />
            <p className="rounded-2xl border border-amber-300/30 bg-amber-300/10 p-5 text-sm leading-7 text-amber-100 sm:p-6">
              {page.priceGuide.note}
            </p>
          </div>
          <div className="mt-10 border border-white/15 bg-white p-2 shadow-2xl shadow-black/20 sm:p-4">
            <ContentTable headers={page.priceGuide.headers} rows={page.priceGuide.rows} />
          </div>
          <div className="mt-8 grid gap-5 xl:grid-cols-2">
            <article className="border border-white/15 bg-white/[0.04] p-5 sm:p-6">
              <h3 className="mb-4 text-lg font-bold">{page.priceGuide.systemComparison.title}</h3>
              <ContentTable
                headers={page.priceGuide.systemComparison.headers}
                rows={page.priceGuide.systemComparison.rows}
              />
            </article>
            <article className="border border-white/15 bg-white/[0.04] p-5 sm:p-6">
              <h3 className="mb-4 text-lg font-bold">
                {page.priceGuide.structureComparison.title}
              </h3>
              <ContentTable
                headers={page.priceGuide.structureComparison.headers}
                rows={page.priceGuide.structureComparison.rows}
              />
            </article>
          </div>
          <div className="mt-8 border border-slate-600 bg-[#263548] p-5 sm:p-7">
            <h3 className="text-lg font-bold">{page.priceGuide.popularChoices.title}</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {page.priceGuide.popularChoices.items.map(([audience, recommendation]) => (
                <li
                  key={audience}
                  className="border border-white/15 bg-white/6 p-4 text-sm leading-6 text-slate-100"
                >
                  <span className="mb-2 block font-bold text-amber-200">{audience}</span>
                  {recommendation}
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-5 text-sm leading-5 text-emerald-100/70">{page.priceGuide.disclaimer}</p>
        </div>
      </section>

      <section id="residential-subsidy-guide" className="bg-[#efe7d5]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:px-10">
          <div>
            <span className="inline-flex border border-amber-900/20 bg-amber-200 px-3 py-1 font-mono text-[0.68rem] font-bold uppercase tracking-[0.18em] text-amber-950">
              {page.subsidyGuide.subtitle}
            </span>
            <h2 className="mt-5 text-3xl font-bold tracking-tight! text-slate-950 sm:text-4xl">
              {page.subsidyGuide.title}
            </h2>
            <p className="mt-5 text-sm leading-7 text-slate-700 sm:text-base">
              {page.subsidyGuide.note}
            </p>
            <div className="mt-8 border border-amber-900/15 bg-[#f9f6ee] p-5 sm:p-6">
              <h3 className="font-bold text-slate-950">{page.subsidyGuide.benefitsTitle}</h3>
              <ul className="mt-4 space-y-3">
                {page.subsidyGuide.benefits.map((benefit) => (
                  <li key={benefit} className="flex gap-3 text-sm leading-6 text-slate-700">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="space-y-6">
            <div className="border border-amber-900/15 bg-[#f9f6ee] p-3 shadow-xl shadow-amber-900/5 sm:p-5">
              <ContentTable headers={page.subsidyGuide.headers} rows={page.subsidyGuide.rows} />
              <ul className="mt-4 space-y-2 px-2 text-sm leading-5 text-slate-500">
                {page.subsidyGuide.footerNotes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              <article className="border border-slate-950 bg-slate-950 p-5 text-white">
                <h3 className="font-bold">{page.subsidyGuide.recommendedTitle}</h3>
                <ul className="mt-4 space-y-3">
                  {page.subsidyGuide.recommended.map(([audience, system]) => (
                    <li
                      key={audience}
                      className="border-l-2 border-amber-300 pl-3 text-sm leading-6 text-slate-200"
                    >
                      <span className="font-semibold text-white">{audience}:</span> {system}
                    </li>
                  ))}
                </ul>
              </article>
              <article className="border border-amber-900/15 bg-[#f9f6ee] p-5">
                <h3 className="font-bold text-slate-950">{page.subsidyGuide.questionsTitle}</h3>
                <ul className="mt-4 space-y-3">
                  {page.subsidyGuide.questions.map((question) => (
                    <li key={question} className="flex gap-2 text-sm leading-6 text-slate-600">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500"
                        aria-hidden="true"
                      />
                      {question}
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section id="structure-dimensions" className="bg-[#f4f6f8]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
            <SectionHeading eyebrow={page.dimensions.eyebrow} title={page.dimensions.title} />
            <p className="border-l-4 border-amber-400 bg-[#edece2] p-5 text-sm leading-7 text-slate-700 sm:p-6">
              {page.dimensions.note}
            </p>
          </div>

          <figure className="group mt-10 overflow-hidden border border-slate-300 bg-white">
            <div className="overflow-hidden bg-[#f4f3ec]">
              <Image
                src="/images/solar-structuring/solar_structure_measurement_reference_chart.webp"
                alt={page.dimensions.title}
                width={1536}
                height={1024}
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="h-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.01]"
              />
            </div>
          </figure>

          <div className="mt-14 space-y-14">
            {page.dimensions.groups.map((group, groupIndex) => (
              <section key={group.title} aria-label={group.title}>
                <div className="mb-5 flex items-center gap-4">
                  <span className="h-px flex-1 bg-slate-400/50" />
                  <h3 className="text-center text-xl font-bold text-slate-950 sm:text-2xl">
                    {group.title}
                  </h3>
                  <span className="h-px flex-1 bg-slate-400/50" />
                </div>
                <div className="grid gap-6 lg:grid-cols-2">
                  {group.items.map((item, itemIndex) => {
                    const image = dimensionImages[groupIndex]?.[itemIndex]

                    return (
                      <article
                        key={item.title}
                        className="group overflow-hidden border border-slate-300 bg-white shadow-[0_12px_30px_-24px_rgba(15,23,42,.35)] transition-shadow hover:shadow-xl"
                      >
                        {image ? (
                          <div className="bg-[#f3f2eb] p-2">
                            <StructureIllustration src={image} alt={item.title} />
                          </div>
                        ) : (
                          <div className="bg-[#f3f2eb] p-2">
                            <IllustrationAlt alt={item.title} />
                          </div>
                        )}
                        <div className="p-5 sm:p-7">
                          {image && (
                            <h4 className="text-lg font-bold text-slate-950">{item.title}</h4>
                          )}
                          <div className="mt-4">
                            <ContentTable
                              headers={[
                                page.dimensions.columns.component,
                                page.dimensions.columns.size,
                              ]}
                              rows={item.specs.map((spec) => [spec.component, spec.size])}
                            />
                          </div>
                          {item.details.map((detail) => (
                            <div key={detail.title} className="mt-5 border-t border-slate-200 pt-4">
                              <h5 className="text-sm font-bold text-emerald-950">{detail.title}</h5>
                              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                                {detail.items.map((value) => (
                                  <li
                                    key={value}
                                    className="border-l-2 border-slate-400 bg-[#f1f3f5] px-3 py-2 text-sm leading-5 text-slate-600"
                                  >
                                    {value}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </article>
                    )
                  })}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-[#eef2f6]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
          <SectionHeading eyebrow={page.structureTypes.eyebrow} title={page.structureTypes.title} />
          <div className="mt-12 space-y-12">
            {page.structureTypes.groups.map((group, groupIndex) => (
              <section
                key={group.title}
                aria-label={group.title}
                className="grid gap-5 lg:grid-cols-[15rem_1fr]"
              >
                <div className="border-l-2 border-amber-400 pl-5">
                  <p className="font-mono text-sm font-bold tracking-[0.2em] text-emerald-800">
                    {String(groupIndex + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-3 text-xl font-bold leading-snug text-slate-950">
                    {group.title}
                  </h3>
                </div>
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {group.items.map((item, itemIndex) => {
                    const images = structureTypeImages[groupIndex]?.[itemIndex] ?? []
                    const isFeatured = groupIndex === 0 && itemIndex === 0

                    return (
                      <article
                        key={item.title}
                        className={`group border p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                          isFeatured
                            ? 'border-slate-800 bg-slate-800 text-white md:col-span-2 xl:col-span-1'
                            : 'border-slate-300 bg-[#faf9f4] hover:border-emerald-800/40 hover:bg-white'
                        }`}
                      >
                        {images.length > 0 ? (
                          <div
                            className={`mb-5 grid gap-2 ${images.length > 1 ? 'grid-cols-2' : ''}`}
                          >
                            {images.map((src) => (
                              <StructureIllustration key={src} src={src} alt={item.title} />
                            ))}
                          </div>
                        ) : (
                          <IllustrationAlt alt={item.title} className="mb-5" />
                        )}
                        {images.length > 0 && (
                          <h4
                            className={`text-lg font-bold ${isFeatured ? 'text-white' : 'text-slate-950'}`}
                          >
                            {item.title}
                          </h4>
                        )}
                        <p
                          className={`mt-2 text-sm leading-6 ${isFeatured ? 'text-emerald-50/80' : 'text-slate-600'}`}
                        >
                          {item.description}
                        </p>
                        {item.details && (
                          <ul
                            className={`mt-4 space-y-2 border-t pt-4 ${isFeatured ? 'border-white/15' : 'border-slate-200'}`}
                          >
                            {item.details.map((detail) => (
                              <li
                                key={detail}
                                className={`flex gap-2 text-sm leading-6 ${isFeatured ? 'text-emerald-50' : 'text-slate-700'}`}
                              >
                                <Check
                                  className="mt-1 h-4 w-4 shrink-0 text-emerald-500"
                                  aria-hidden="true"
                                />
                                <span>{detail}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </article>
                    )
                  })}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#1d2938] text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,.025)_1px,transparent_1px),linear-gradient(rgba(255,255,255,.025)_1px,transparent_1px)] bg-[size:40px_40px]"
        />
        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
          <SectionHeading eyebrow={page.process.eyebrow} title={page.process.title} light />
          <div className="relative mt-12 grid gap-5 lg:grid-cols-3">
            <div
              aria-hidden="true"
              className="absolute left-[16%] right-[16%] top-8 hidden h-px bg-amber-400/40 lg:block"
            />
            {page.process.steps.map((step, index) => {
              const StepIcon = stepIcons[index] ?? ClipboardCheck

              return (
                <article
                  key={step.number}
                  className="relative border border-white/15 bg-[#29394d] p-6 sm:p-8"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-bold tracking-[0.2em] text-amber-300">
                      {step.number}
                    </span>
                    <span className="flex h-12 w-12 items-center justify-center border border-sky-300/25 bg-sky-300/10 text-sky-200">
                      <StepIcon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="mt-7 text-xl font-bold">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{step.description}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#eaf0f5]">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-2 lg:px-10">
          <div>
            <SectionHeading eyebrow={page.materials.eyebrow} title={page.materials.title} />
            <div className="mt-8 space-y-3">
              {page.materials.items.map((material, index) => (
                <article
                  key={material.title}
                  className="group flex gap-4 border border-slate-300 bg-white p-5 transition hover:border-emerald-800/50 hover:shadow-md"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-slate-700 bg-slate-800 font-mono text-sm font-bold text-amber-300">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-bold text-slate-950">{material.title}</h3>
                    <ul className="mt-2 space-y-1">
                      {material.details.map((detail) => (
                        <li key={detail} className="text-sm leading-6 text-slate-600">
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div>
            <SectionHeading
              eyebrow={page.mountingMethods.eyebrow}
              title={page.mountingMethods.title}
            />
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {page.mountingMethods.items.map((method, index) => (
                <article
                  key={method.title}
                  className="border border-slate-300 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-bold tracking-widest text-emerald-700">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <Compass className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-bold text-slate-950">{method.title}</h3>
                  <ul className="mt-2 space-y-1">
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
        </div>
      </section>

      <section className="bg-[#f8f7f1]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">
            <SectionHeading
              eyebrow={page.recommendations.eyebrow}
              title={page.recommendations.title}
            />
            <div className="grid gap-3 sm:grid-cols-2">
              {page.recommendations.rows.map((row, index) => (
                <article
                  key={row.application}
                  className="flex gap-4 border border-slate-200 bg-white p-4 transition-colors hover:border-amber-400"
                >
                  <span className="font-mono text-sm font-bold text-emerald-700">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-slate-950">{row.application}</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-600">{row.structure}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#e6ecf2]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <SectionHeading
              eyebrow={page.serviceCategories.eyebrow}
              title={page.serviceCategories.title}
              description={page.serviceCategories.description}
            />
            <div className="grid gap-3 sm:grid-cols-2">
              {page.serviceCategories.items.map((category, index) => (
                <div
                  key={category}
                  className="flex items-center gap-4 border border-emerald-900/15 bg-[#f9faf5] p-4"
                >
                  <span className="font-mono text-sm font-bold text-emerald-700">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-sm font-semibold text-emerald-950">{category}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-12 border-t border-emerald-900/20 pt-8">
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
              <div>
                <h3 className="text-2xl font-bold tracking-tight! text-slate-950">
                  {page.structureServices.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {page.structureServices.description}
                </p>
              </div>
              <ol className="grid gap-3 sm:grid-cols-2">
                {page.structureServices.items.map((service, index) => (
                  <li
                    key={service}
                    className="flex gap-4 border border-emerald-900/10 bg-[#f9faf5] p-4 shadow-sm"
                  >
                    <span className="font-mono text-sm font-bold text-emerald-700">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm font-medium leading-6 text-slate-800">{service}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#1d2938] text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-stretch lg:px-10">
          <div className="border border-amber-200/20 bg-amber-300/10 p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-amber-300 text-emerald-950">
                <ShieldCheck className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-xl font-bold text-white">{page.safety.title}</h2>
                <p className="mt-3 text-sm leading-7 text-emerald-50/80">
                  {page.safety.description}
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-start justify-center border border-sky-700 bg-[#2d4d69] p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-100">
              {page.hero.eyebrow}
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight! text-white sm:text-3xl">
              {page.contact.title}
            </h2>
            <p className="mt-3 text-sm leading-7 text-emerald-50/80">{page.contact.description}</p>
            <Link
              href="/contact"
              prefetch={false}
              className="mt-6 inline-flex min-h-11 items-center gap-3 rounded-full bg-white px-5 text-sm font-bold text-emerald-950 transition hover:bg-amber-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              {page.contact.cta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
