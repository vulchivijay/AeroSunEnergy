import { ArrowUpRight, Check, Sun } from 'lucide-react'
import Link from 'next/link'
import { OptimizedImage } from '@/app/components/ui'
import type { Translations } from '@/lib/LocaleContext'
import { getRequestTranslations } from '@/lib/serverLocale'
import { SolarSolutionsNavigation } from '@/app/components/pages/solar-energy/SolarSolutionsNavigation'
import { ResidentialSolarCostTable } from '@/app/components/pages/solar-energy/ResidentialSolarCostTable'

type SolarSolutionContent = Translations['solarSolutions'][keyof Translations['solarSolutions']]
type SolarSolutions = Translations['solarSolutions']
type SolarSolutionKey = keyof SolarSolutions
type SolarSolutionsUi = Translations['solarSolutionsUi']
type SolarSolutionPlanning = Translations['solarSolutionPlanning']
type SolarSolutionApplications = Translations['solarSolutionApplications']

type SolarSolutionTheme = {
  heroBase: string
  heroOverlay: string
  heroBadge: string
  detailBackground: string
  detailEyebrow: string
  benefitCard: string
  benefitIcon: string
  planningCard: string
  planningMarker: string
  applicationLayout: string
  applicationCard: string
  applicationMarker: string
  applicationText: string
  contactBackground: string
  contactDecoration: string
  contactButtonShape: string
  primaryAction: string
  secondaryAction: string
}

const solarSolutionThemes: Record<SolarSolutionKey, SolarSolutionTheme> = {
  residentialSolar: {
    heroBase: 'bg-amber-950',
    heroOverlay: 'bg-linear-to-br from-amber-950/95 via-amber-950/65 to-orange-400/25',
    heroBadge: 'border-amber-200/30 bg-amber-100/10 text-amber-100',
    detailBackground: 'bg-[#fff8ed]',
    detailEyebrow: 'border-amber-200 bg-white text-amber-900',
    benefitCard: 'border-amber-200 bg-white',
    benefitIcon: 'bg-amber-100 text-amber-900',
    planningCard: 'rounded-2xl border-amber-200 bg-white shadow-sm',
    planningMarker: 'rounded-full bg-amber-100 text-amber-900',
    applicationLayout: 'grid gap-4 md:grid-cols-2',
    applicationCard:
      'first:md:col-span-2 rounded-2xl border border-amber-200 bg-white p-5 shadow-sm sm:p-6',
    applicationMarker: 'rounded-full bg-amber-100 text-amber-900',
    applicationText: 'text-slate-700',
    contactBackground: 'bg-linear-to-br from-amber-900 via-amber-950 to-orange-950',
    contactDecoration: 'border-amber-100/20',
    contactButtonShape: 'rounded-full',
    primaryAction:
      'bg-amber-300 text-amber-950 shadow-md hover:bg-amber-200 hover:shadow-lg focus-visible:outline-amber-300',
    secondaryAction:
      'border-amber-100/70 bg-amber-100/5 hover:bg-amber-100/15 focus-visible:outline-amber-100',
  },
  commercialSolar: {
    heroBase: 'bg-sky-950',
    heroOverlay: 'bg-linear-to-br from-sky-950/95 via-sky-950/65 to-cyan-400/25',
    heroBadge: 'border-cyan-200/30 bg-cyan-100/10 text-cyan-100',
    detailBackground: 'bg-[#eef8fc]',
    detailEyebrow: 'border-sky-200 bg-white text-sky-900',
    benefitCard: 'border-sky-200 bg-white',
    benefitIcon: 'bg-sky-100 text-sky-900',
    planningCard: 'border-x-0 border-y-2 border-sky-200 bg-white shadow-sm',
    planningMarker: 'bg-sky-100 text-sky-900',
    applicationLayout:
      'flex flex-col divide-y divide-sky-200 border-y border-sky-200 bg-white lg:flex-row lg:divide-x lg:divide-y-0',
    applicationCard: 'flex flex-1 items-start gap-4 p-5 sm:p-6',
    applicationMarker: 'bg-sky-100 text-sky-900',
    applicationText: 'text-slate-700',
    contactBackground: 'bg-linear-to-br from-sky-900 via-slate-950 to-cyan-950',
    contactDecoration: 'border-cyan-100/20',
    contactButtonShape: 'rounded-xl',
    primaryAction:
      'bg-cyan-300 text-sky-950 shadow-md hover:bg-cyan-200 hover:shadow-lg focus-visible:outline-cyan-300',
    secondaryAction:
      'border-cyan-100/70 bg-cyan-100/5 hover:bg-cyan-100/15 focus-visible:outline-cyan-100',
  },
  industrialSolar: {
    heroBase: 'bg-slate-950',
    heroOverlay: 'bg-linear-to-br from-slate-950/95 via-slate-900/70 to-orange-500/25',
    heroBadge: 'border-orange-200/30 bg-orange-100/10 text-orange-100',
    detailBackground: 'bg-[#f3f5f7]',
    detailEyebrow: 'border-orange-200 bg-white text-orange-900',
    benefitCard: 'border-slate-300 bg-white',
    benefitIcon: 'bg-orange-100 text-orange-900',
    planningCard: 'border-l-4 border-slate-300 bg-white shadow-sm',
    planningMarker: 'bg-slate-900 text-orange-200',
    applicationLayout: 'space-y-3',
    applicationCard:
      'flex items-start gap-5 border border-slate-300 border-l-4 border-l-orange-400 bg-slate-900 p-5 text-white sm:p-6',
    applicationMarker: 'bg-orange-300 text-slate-950',
    applicationText: 'text-white/85',
    contactBackground: 'bg-linear-to-br from-slate-800 via-slate-950 to-orange-950',
    contactDecoration: 'border-orange-100/20',
    contactButtonShape: 'rounded-md',
    primaryAction:
      'bg-orange-300 text-slate-950 shadow-md hover:bg-orange-200 hover:shadow-lg focus-visible:outline-orange-300',
    secondaryAction:
      'border-orange-100/70 bg-orange-100/5 hover:bg-orange-100/15 focus-visible:outline-orange-100',
  },
  solarBatteryStorage: {
    heroBase: 'bg-violet-950',
    heroOverlay: 'bg-linear-to-br from-violet-950/95 via-indigo-950/70 to-fuchsia-400/25',
    heroBadge: 'border-violet-200/30 bg-violet-100/10 text-violet-100',
    detailBackground: 'bg-[#f6f1fc]',
    detailEyebrow: 'border-violet-200 bg-white text-violet-900',
    benefitCard: 'border-violet-200 bg-white',
    benefitIcon: 'bg-violet-100 text-violet-900',
    planningCard: 'rounded-xl border-violet-200 bg-linear-to-br from-white to-violet-100 shadow-sm',
    planningMarker: 'rounded-lg bg-violet-200 text-violet-950',
    applicationLayout: 'grid gap-4 md:grid-cols-3',
    applicationCard:
      'rounded-xl border border-violet-200 bg-linear-to-br from-white to-violet-50 p-5 shadow-sm sm:p-6',
    applicationMarker: 'rounded-lg bg-violet-200 text-violet-950',
    applicationText: 'text-slate-700',
    contactBackground: 'bg-linear-to-br from-violet-900 via-indigo-950 to-fuchsia-950',
    contactDecoration: 'border-violet-100/20',
    contactButtonShape: 'rounded-2xl',
    primaryAction:
      'bg-violet-200 text-violet-950 shadow-md hover:bg-violet-100 hover:shadow-lg focus-visible:outline-violet-200',
    secondaryAction:
      'border-violet-100/70 bg-violet-100/5 hover:bg-violet-100/15 focus-visible:outline-violet-100',
  },
  solarWaterPumps: {
    heroBase: 'bg-cyan-950',
    heroOverlay: 'bg-linear-to-br from-cyan-950/95 via-sky-950/65 to-teal-400/25',
    heroBadge: 'border-cyan-200/30 bg-cyan-100/10 text-cyan-100',
    detailBackground: 'bg-[#effafa]',
    detailEyebrow: 'border-cyan-200 bg-white text-cyan-900',
    benefitCard: 'border-cyan-200 bg-white',
    benefitIcon: 'bg-cyan-100 text-cyan-900',
    planningCard: 'rounded-[2rem_0.5rem_2rem_0.5rem] border-cyan-200 bg-white shadow-sm',
    planningMarker: 'rounded-full border-2 border-cyan-200 bg-cyan-50 text-cyan-950',
    applicationLayout: 'grid gap-5 md:grid-cols-3',
    applicationCard:
      'rounded-[2rem_0.5rem_2rem_0.5rem] border border-cyan-200 bg-white p-5 shadow-sm sm:p-6',
    applicationMarker: 'rounded-full border-2 border-cyan-200 bg-cyan-50 text-cyan-950',
    applicationText: 'text-slate-700',
    contactBackground: 'bg-linear-to-br from-cyan-900 via-teal-950 to-blue-950',
    contactDecoration: 'border-teal-100/20',
    contactButtonShape: 'rounded-[1.25rem_0.25rem_1.25rem_0.25rem]',
    primaryAction:
      'bg-teal-300 text-teal-950 shadow-md hover:bg-teal-200 hover:shadow-lg focus-visible:outline-teal-300',
    secondaryAction:
      'border-teal-100/70 bg-teal-100/5 hover:bg-teal-100/15 focus-visible:outline-teal-100',
  },
  solarWindHybrid: {
    heroBase: 'bg-emerald-950',
    heroOverlay: 'bg-linear-to-br from-emerald-950/95 via-teal-950/70 to-lime-400/20',
    heroBadge: 'border-emerald-200/30 bg-emerald-100/10 text-emerald-100',
    detailBackground: 'bg-[#f0f8f2]',
    detailEyebrow: 'border-emerald-200 bg-white text-emerald-900',
    benefitCard: 'border-emerald-200 bg-white',
    benefitIcon: 'bg-emerald-100 text-emerald-900',
    planningCard: 'rounded-lg border-t-4 border-emerald-400 bg-white shadow-sm',
    planningMarker: 'rounded-full bg-emerald-100 text-emerald-950',
    applicationLayout: 'relative grid gap-4 md:grid-cols-3',
    applicationCard: 'relative border-t-4 border-emerald-400 bg-white p-5 pt-6 shadow-sm sm:p-6',
    applicationMarker: 'rounded-full bg-emerald-100 text-emerald-950',
    applicationText: 'text-slate-700',
    contactBackground: 'bg-linear-to-br from-emerald-900 via-emerald-950 to-teal-950',
    contactDecoration: 'border-lime-100/20',
    contactButtonShape: 'rounded-full',
    primaryAction:
      'bg-lime-300 text-emerald-950 shadow-md hover:bg-lime-200 hover:shadow-lg focus-visible:outline-lime-300',
    secondaryAction:
      'border-lime-100/70 bg-lime-100/5 hover:bg-lime-100/15 focus-visible:outline-lime-100',
  },
  microgridSolutions: {
    heroBase: 'bg-indigo-950',
    heroOverlay: 'bg-linear-to-br from-indigo-950/95 via-blue-950/70 to-fuchsia-400/25',
    heroBadge: 'border-indigo-200/30 bg-indigo-100/10 text-indigo-100',
    detailBackground: 'bg-[#f1f3fc]',
    detailEyebrow: 'border-indigo-200 bg-white text-indigo-900',
    benefitCard: 'border-indigo-200 bg-white',
    benefitIcon: 'bg-indigo-100 text-indigo-900',
    planningCard:
      'rounded-xl border border-dashed border-indigo-300 bg-white shadow-[inset_0_0_0_4px_rgb(238_242_255)]',
    planningMarker: 'rounded-md bg-indigo-950 text-white',
    applicationLayout: 'grid gap-4 sm:grid-cols-2 xl:grid-cols-3',
    applicationCard:
      'rounded-xl border border-dashed border-indigo-300 bg-white p-5 shadow-[inset_0_0_0_4px_rgb(238_242_255)] sm:p-6',
    applicationMarker: 'rounded-md bg-indigo-950 text-white',
    applicationText: 'text-slate-700',
    contactBackground: 'bg-linear-to-br from-indigo-900 via-slate-950 to-violet-950',
    contactDecoration: 'border-indigo-100/20',
    contactButtonShape: 'rounded-lg',
    primaryAction:
      'bg-indigo-200 text-indigo-950 shadow-md hover:bg-indigo-100 hover:shadow-lg focus-visible:outline-indigo-200',
    secondaryAction:
      'border-indigo-100/70 bg-indigo-100/5 hover:bg-indigo-100/15 focus-visible:outline-indigo-100',
  },
}

export const solarSolutionImages = {
  residentialSolar: '/images/slider/slider-1.webp',
  commercialSolar: '/images/slider/slider-5.webp',
  industrialSolar: '/images/slider/slider-5.webp',
  solarBatteryStorage: '/images/slider/slider-3.webp',
  solarWaterPumps: '/images/slider/slider-4.webp',
  solarWindHybrid: '/images/slider/slider-7.webp',
  microgridSolutions: '/images/slider/slider-20.webp',
} as const

export async function renderSolarSolutionPage(key: SolarSolutionKey) {
  const t = await getRequestTranslations()

  return (
    <SolarSolutionDetail
      content={t.solarSolutions[key]}
      solutions={t.solarSolutions}
      labels={t.solarSolutionsUi}
      planning={t.solarSolutionPlanning[key]}
      applications={t.solarSolutionApplications[key]}
      imageSrc={solarSolutionImages[key]}
      currentSolution={key}
    />
  )
}

export function SolarSolutionDetail({
  content,
  solutions,
  labels,
  planning,
  applications,
  imageSrc,
  currentSolution,
}: {
  content: SolarSolutionContent
  solutions: SolarSolutions
  labels: SolarSolutionsUi
  planning: SolarSolutionPlanning[SolarSolutionKey]
  applications: SolarSolutionApplications[SolarSolutionKey]
  imageSrc: string
  currentSolution: SolarSolutionKey
}) {
  const theme = solarSolutionThemes[currentSolution]
  const isResidentialSolution = currentSolution === 'residentialSolar'

  return (
    <>
      <main className={`overflow-hidden ${theme.detailBackground} text-slate-900`}>
        <header
          className={`relative isolate min-h-[520px] overflow-hidden text-white sm:min-h-[580px] ${theme.heroBase}`}
        >
          <div className="absolute inset-0 -z-10">
            <OptimizedImage
              src={imageSrc}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-45"
            />
            <div className={`absolute inset-0 ${theme.heroOverlay}`} />
            <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-black/10" />
          </div>

          <div className="mx-auto flex min-h-[520px] max-w-7xl flex-col px-4 py-12 sm:min-h-[580px] sm:px-6 sm:py-16 lg:px-10">
            <div className="flex flex-1 items-center">
              <div className="max-w-4xl">
                <span
                  className={`inline-flex items-center gap-2 border px-4 py-2 uppercase text-sm font-semibold tracking-[0.18em] leading-5 backdrop-blur-md ${theme.heroBadge}`}
                >
                  <span className="h-2 w-2 rounded-full bg-current" aria-hidden="true" />
                  {content.eyebrow}
                </span>
                <h1 className="mt-5 text-white text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight! leading-tight">
                  {content.title}
                </h1>
                <p className="mt-6 max-w-3xl text-white/80 text-base font-normal tracking-normal leading-6 sm:leading-7">
                  {content.subtitle}
                </p>
              </div>
            </div>
          </div>
        </header>

        {isResidentialSolution ? (
          <>
            <section
              id="solution-details"
              className={`relative overflow-hidden ${theme.detailBackground}`}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full border border-slate-900/5"
              />
              <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16 lg:px-10 lg:py-24">
                <div className="lg:py-6">
                  <p
                    className={`inline-flex rounded-full border px-3 py-1 uppercase text-sm font-semibold tracking-[0.18em] leading-5 ${theme.detailEyebrow}`}
                  >
                    <span className="mr-2 font-mono opacity-60">01</span>
                    {labels.detailEyebrow}
                  </p>
                  <h2 className="mt-6 text-slate-950 text-4xl sm:text-5xl font-semibold tracking-tight! leading-[1.08]">
                    {content.sectionTitle}
                  </h2>
                  <p className="mt-6 max-w-xl text-slate-600 text-base font-normal tracking-normal leading-7 sm:text-lg sm:leading-8">
                    {content.description}
                  </p>
                </div>

                <div className="relative isolate overflow-hidden rounded-4xl bg-linear-to-br from-amber-950 via-amber-900 to-orange-900 p-6 text-white shadow-2xl shadow-amber-950/15 sm:p-8 lg:p-10">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 -z-10 h-64 w-64 rounded-full border border-amber-100/15"
                  >
                    <div className="absolute inset-8 rounded-full border border-amber-100/10" />
                    <div className="absolute inset-16 rounded-full border border-amber-100/10" />
                  </div>
                  <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-100/20 bg-amber-100/10 text-amber-200">
                    <Sun className="h-8 w-8" strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <ul className="relative divide-y divide-white/15">
                    {content.benefits.map((benefit, index) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-4 py-5 first:pt-0 last:pb-0"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-300 text-amber-950">
                          <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                        </span>
                        <span className="flex-1 pt-1 text-sm leading-6 text-amber-50 sm:text-base sm:leading-7">
                          {benefit}
                        </span>
                        <span
                          aria-hidden="true"
                          className="pt-1 font-mono text-sm tabular-nums text-amber-100/50"
                        >
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            <section className="relative overflow-hidden border-y border-amber-200 bg-[#f7eddc]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full border border-amber-900/10"
              />
              <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
                <div className="mb-10 grid gap-6 lg:grid-cols-[1fr_0.8fr] lg:items-end lg:gap-12">
                  <div>
                    <p
                      className={`inline-flex rounded-full border px-3 py-1 uppercase text-sm font-semibold tracking-[0.18em] leading-5 ${theme.detailEyebrow}`}
                    >
                      <span className="mr-2 font-mono opacity-60">02</span>
                      {labels.applicationsEyebrow}
                    </p>
                    <h2 className="mt-5 max-w-3xl text-slate-950 text-4xl sm:text-5xl font-semibold tracking-tight! leading-[1.08]">
                      {labels.applicationsHeading}
                    </h2>
                  </div>
                  <p className="max-w-xl text-slate-600 text-base leading-7 sm:text-lg sm:leading-8 lg:justify-self-end">
                    {labels.applicationsDescription}
                  </p>
                </div>
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {applications.map((application, index) => (
                    <li
                      key={application}
                      className="group relative flex min-h-52 flex-col items-start gap-8 overflow-hidden rounded-3xl border border-amber-200 bg-white p-6 shadow-[0_12px_36px_rgba(120,53,15,0.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(120,53,15,0.12)] sm:p-7"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute right-5 top-2 font-mono text-6xl font-bold leading-none text-amber-900/[0.05]"
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span
                        aria-hidden="true"
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-950 font-mono text-sm font-bold tabular-nums text-amber-100"
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="relative text-base font-medium leading-7 text-slate-800 sm:text-lg">
                        {application}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section className="bg-[#fff8ed]">
              <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
                <div className="mb-10 grid gap-5 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-12">
                  <div>
                    <p
                      className={`inline-flex rounded-full border px-3 py-1 uppercase text-sm font-semibold tracking-[0.18em] leading-5 ${theme.detailEyebrow}`}
                    >
                      <span className="mr-2 font-mono opacity-60">03</span>
                      {labels.planningEyebrow}
                    </p>
                    <h2 className="mt-5 text-slate-950 text-3xl sm:text-4xl font-semibold tracking-tight! leading-tight">
                      {labels.planningHeading}
                    </h2>
                  </div>
                  <p className="max-w-2xl text-slate-600 text-base leading-7 sm:leading-8 lg:justify-self-end">
                    {labels.planningDescription}
                  </p>
                </div>
                <div className="relative">
                  <div
                    aria-hidden="true"
                    className="absolute left-[16.7%] right-[16.7%] top-7 hidden h-px bg-amber-900/20 md:block"
                  />
                  <ol className="relative grid gap-5 md:grid-cols-3 md:gap-6">
                    {planning.map((point, index) => (
                      <li key={point} className="flex flex-col items-start">
                        <span className="z-10 mb-4 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-amber-300 font-mono text-lg font-bold tabular-nums text-amber-950 ring-4 ring-[#fff8ed] shadow-sm">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <div className="min-h-40 w-full rounded-2xl border border-amber-200 bg-white p-6 shadow-sm sm:p-7">
                          <p className="text-slate-700 text-base leading-7 sm:text-lg sm:leading-8">
                            {point}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </section>
          </>
        ) : (
          <>
            <section className={theme.detailBackground}>
              <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 sm:py-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 lg:px-10 lg:py-16">
                <div>
                  <p
                    className={`inline-flex border px-3 py-1 uppercase text-sm font-semibold tracking-[0.18em] leading-5 ${theme.detailEyebrow}`}
                  >
                    {labels.detailEyebrow}
                  </p>
                  <h2 className="mt-3 text-slate-950 text-2xl sm:text-3xl font-semibold tracking-tight! leading-snug">
                    {content.sectionTitle}
                  </h2>
                  <p className="mt-4 text-slate-600 text-base font-normal tracking-normal leading-6 sm:leading-7">
                    {content.description}
                  </p>
                </div>

                <ul className="grid gap-4 sm:grid-cols-2">
                  {content.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className={`flex items-start gap-4 border p-5 shadow-sm sm:p-6 ${theme.benefitCard}`}
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center ${theme.benefitIcon}`}
                      >
                        <Check className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
                      </span>
                      <span className="text-slate-700 text-base leading-6 sm:leading-7">
                        {benefit}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section className={`${theme.detailBackground} border-y border-slate-900/5`}>
              <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
                <div className="mb-7 max-w-3xl">
                  <p
                    className={`inline-flex border px-3 py-1 uppercase text-sm font-semibold tracking-[0.18em] leading-5 ${theme.detailEyebrow}`}
                  >
                    {labels.applicationsEyebrow}
                  </p>
                  <h2 className="mt-3 text-slate-950 text-2xl sm:text-3xl font-semibold tracking-tight! leading-snug">
                    {labels.applicationsHeading}
                  </h2>
                  <p className="mt-3 text-slate-600 text-base leading-6 sm:leading-7">
                    {labels.applicationsDescription}
                  </p>
                </div>
                <ul className={theme.applicationLayout}>
                  {applications.map((application, index) => (
                    <li key={application} className={theme.applicationCard}>
                      <span
                        aria-hidden="true"
                        className={`flex h-9 w-9 shrink-0 items-center justify-center font-mono text-sm font-bold tabular-nums ${theme.applicationMarker}`}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={`pt-1 text-base leading-6 sm:leading-7 ${theme.applicationText}`}
                      >
                        {application}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section className={theme.detailBackground}>
              <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
                <div className="mb-7 max-w-3xl">
                  <p
                    className={`inline-flex border px-3 py-1 uppercase text-sm font-semibold tracking-[0.18em] leading-5 ${theme.detailEyebrow}`}
                  >
                    {labels.planningEyebrow}
                  </p>
                  <h2 className="mt-3 text-slate-950 text-2xl sm:text-3xl font-semibold tracking-tight! leading-snug">
                    {labels.planningHeading}
                  </h2>
                  <p className="mt-3 text-slate-600 text-base leading-6 sm:leading-7">
                    {labels.planningDescription}
                  </p>
                </div>
                <ol className="grid gap-4 md:grid-cols-3">
                  {planning.map((point, index) => (
                    <li
                      key={point}
                      className={`flex min-h-40 items-start gap-4 p-5 sm:p-6 ${theme.planningCard}`}
                    >
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center font-mono text-sm font-bold tabular-nums ${theme.planningMarker}`}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="pt-1 text-slate-700 text-base leading-6 sm:leading-7">
                        {point}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </section>
          </>
        )}

        {isResidentialSolution && <ResidentialSolarCostTable />}

        <section
          className={`relative isolate overflow-hidden border-y border-white/10 text-white ${theme.contactBackground}`}
        >
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute -right-32 -top-44 h-96 w-96 rounded-full border ${theme.contactDecoration}`}
          >
            <div className={`absolute inset-10 rounded-full border ${theme.contactDecoration}`} />
            <div className={`absolute inset-20 rounded-full border ${theme.contactDecoration}`} />
          </div>
          <div className="relative mx-auto flex max-w-7xl flex-col gap-8 px-4 py-14 sm:px-6 sm:py-16 lg:flex-row lg:items-center lg:justify-between lg:px-10 lg:py-20">
            <div className="max-w-2xl">
              <h2 className="text-white text-3xl sm:text-4xl font-semibold tracking-tight! leading-tight">
                {labels.contactHeading}
              </h2>
              <p className="mt-4 text-white/90 text-base leading-7 sm:text-lg sm:leading-8">
                {labels.contactDescription}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className={`inline-flex min-h-12 items-center justify-center gap-2 px-6 py-3 text-sm font-semibold transition duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 ${theme.contactButtonShape} ${theme.primaryAction}`}
              >
                {labels.contactCta}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/solar-calculator"
                className={`inline-flex min-h-12 items-center justify-center border px-6 py-3 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 ${theme.contactButtonShape} ${theme.secondaryAction}`}
              >
                {labels.calculatorCta}
              </Link>
            </div>
          </div>
        </section>

        <SolarSolutionsNavigation
          solutions={solutions}
          labels={labels}
          currentSolution={currentSolution}
        />
      </main>
    </>
  )
}
