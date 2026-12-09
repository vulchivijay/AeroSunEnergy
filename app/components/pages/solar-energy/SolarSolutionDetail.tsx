import { ArrowUpRight, Check } from 'lucide-react'
import Link from 'next/link'
import { OptimizedImage } from '@/app/components/ui'
import RenewableEnergySection from '@/app/components/ui/RenewableEnergySection'
import type { Translations } from '@/lib/LocaleContext'
import { getRequestTranslations } from '@/lib/serverLocale'
import { SolarSolutionsNavigation } from '@/app/components/pages/solar-energy/SolarSolutionsNavigation'

type SolarSolutionContent =
  Translations['solarSolutions'][keyof Translations['solarSolutions']]
type SolarSolutions = Translations['solarSolutions']
type SolarSolutionKey = keyof SolarSolutions
type SolarSolutionsUi = Translations['solarSolutionsUi']

type SolarSolutionTheme = {
  heroBase: string
  heroOverlay: string
  heroBadge: string
  detailBackground: string
  detailEyebrow: string
  benefitCard: string
  benefitIcon: string
  contactBackground: string
  primaryAction: string
  secondaryAction: string
}

const solarSolutionThemes: Record<SolarSolutionKey, SolarSolutionTheme> = {
  residentialSolar: {
    heroBase: 'bg-amber-950',
    heroOverlay: 'bg-gradient-to-br from-amber-950/95 via-amber-950/65 to-orange-400/25',
    heroBadge: 'border-amber-200/30 bg-amber-100/10 text-amber-100',
    detailBackground: 'bg-[#fff8ed]',
    detailEyebrow: 'border-amber-200 bg-white text-amber-900',
    benefitCard: 'border-amber-200 bg-white',
    benefitIcon: 'bg-amber-100 text-amber-900',
    contactBackground: 'bg-amber-950',
    primaryAction: 'bg-amber-300 text-amber-950 hover:bg-amber-200 focus-visible:outline-amber-300',
    secondaryAction: 'border-amber-100/50 hover:bg-amber-100/10 focus-visible:outline-amber-100',
  },
  commercialSolar: {
    heroBase: 'bg-sky-950',
    heroOverlay: 'bg-gradient-to-br from-sky-950/95 via-sky-950/65 to-cyan-400/25',
    heroBadge: 'border-cyan-200/30 bg-cyan-100/10 text-cyan-100',
    detailBackground: 'bg-[#eef8fc]',
    detailEyebrow: 'border-sky-200 bg-white text-sky-900',
    benefitCard: 'border-sky-200 bg-white',
    benefitIcon: 'bg-sky-100 text-sky-900',
    contactBackground: 'bg-sky-950',
    primaryAction: 'bg-cyan-300 text-sky-950 hover:bg-cyan-200 focus-visible:outline-cyan-300',
    secondaryAction: 'border-cyan-100/50 hover:bg-cyan-100/10 focus-visible:outline-cyan-100',
  },
  industrialSolar: {
    heroBase: 'bg-slate-950',
    heroOverlay: 'bg-gradient-to-br from-slate-950/95 via-slate-900/70 to-orange-500/25',
    heroBadge: 'border-orange-200/30 bg-orange-100/10 text-orange-100',
    detailBackground: 'bg-[#f3f5f7]',
    detailEyebrow: 'border-orange-200 bg-white text-orange-900',
    benefitCard: 'border-slate-300 bg-white',
    benefitIcon: 'bg-orange-100 text-orange-900',
    contactBackground: 'bg-slate-950',
    primaryAction: 'bg-orange-300 text-slate-950 hover:bg-orange-200 focus-visible:outline-orange-300',
    secondaryAction: 'border-slate-100/50 hover:bg-white/10 focus-visible:outline-slate-100',
  },
  solarBatteryStorage: {
    heroBase: 'bg-violet-950',
    heroOverlay: 'bg-gradient-to-br from-violet-950/95 via-indigo-950/70 to-fuchsia-400/25',
    heroBadge: 'border-violet-200/30 bg-violet-100/10 text-violet-100',
    detailBackground: 'bg-[#f6f1fc]',
    detailEyebrow: 'border-violet-200 bg-white text-violet-900',
    benefitCard: 'border-violet-200 bg-white',
    benefitIcon: 'bg-violet-100 text-violet-900',
    contactBackground: 'bg-violet-950',
    primaryAction: 'bg-violet-300 text-violet-950 hover:bg-violet-200 focus-visible:outline-violet-300',
    secondaryAction: 'border-violet-100/50 hover:bg-violet-100/10 focus-visible:outline-violet-100',
  },
  solarWaterPumps: {
    heroBase: 'bg-cyan-950',
    heroOverlay: 'bg-gradient-to-br from-cyan-950/95 via-sky-950/65 to-teal-400/25',
    heroBadge: 'border-cyan-200/30 bg-cyan-100/10 text-cyan-100',
    detailBackground: 'bg-[#effafa]',
    detailEyebrow: 'border-cyan-200 bg-white text-cyan-900',
    benefitCard: 'border-cyan-200 bg-white',
    benefitIcon: 'bg-cyan-100 text-cyan-900',
    contactBackground: 'bg-cyan-950',
    primaryAction: 'bg-cyan-300 text-cyan-950 hover:bg-cyan-200 focus-visible:outline-cyan-300',
    secondaryAction: 'border-cyan-100/50 hover:bg-cyan-100/10 focus-visible:outline-cyan-100',
  },
  solarWindHybrid: {
    heroBase: 'bg-emerald-950',
    heroOverlay: 'bg-gradient-to-br from-emerald-950/95 via-teal-950/70 to-lime-400/20',
    heroBadge: 'border-emerald-200/30 bg-emerald-100/10 text-emerald-100',
    detailBackground: 'bg-[#f0f8f2]',
    detailEyebrow: 'border-emerald-200 bg-white text-emerald-900',
    benefitCard: 'border-emerald-200 bg-white',
    benefitIcon: 'bg-emerald-100 text-emerald-900',
    contactBackground: 'bg-emerald-950',
    primaryAction: 'bg-lime-300 text-emerald-950 hover:bg-lime-200 focus-visible:outline-lime-300',
    secondaryAction: 'border-emerald-100/50 hover:bg-emerald-100/10 focus-visible:outline-emerald-100',
  },
  microgridSolutions: {
    heroBase: 'bg-indigo-950',
    heroOverlay: 'bg-gradient-to-br from-indigo-950/95 via-blue-950/70 to-fuchsia-400/25',
    heroBadge: 'border-indigo-200/30 bg-indigo-100/10 text-indigo-100',
    detailBackground: 'bg-[#f1f3fc]',
    detailEyebrow: 'border-indigo-200 bg-white text-indigo-900',
    benefitCard: 'border-indigo-200 bg-white',
    benefitIcon: 'bg-indigo-100 text-indigo-900',
    contactBackground: 'bg-indigo-950',
    primaryAction: 'bg-indigo-300 text-indigo-950 hover:bg-indigo-200 focus-visible:outline-indigo-300',
    secondaryAction: 'border-indigo-100/50 hover:bg-indigo-100/10 focus-visible:outline-indigo-100',
  },
}

export const solarSolutionImages = {
  residentialSolar: '/images/slider/slider-1.webp',
  commercialSolar: '/images/slider/slider-5.webp',
  industrialSolar: '/images/slider/slider-5.webp',
  solarBatteryStorage: '/images/slider/slider-3.webp',
  solarWaterPumps: '/images/slider/slider-6.webp',
  solarWindHybrid: '/images/slider/slider-3.webp',
  microgridSolutions: '/images/slider/slider-2.webp',
} as const

export async function renderSolarSolutionPage(
  key: SolarSolutionKey,
) {
  const t = await getRequestTranslations()

  return (
    <SolarSolutionDetail
      content={t.solarSolutions[key]}
      solutions={t.solarSolutions}
      labels={t.solarSolutionsUi}
      imageSrc={solarSolutionImages[key]}
      currentSolution={key}
    />
  )
}

export function SolarSolutionDetail({
  content,
  solutions,
  labels,
  imageSrc,
  currentSolution,
}: {
  content: SolarSolutionContent
  solutions: SolarSolutions
  labels: SolarSolutionsUi
  imageSrc: string
  currentSolution: SolarSolutionKey
}) {
  const theme = solarSolutionThemes[currentSolution]

  return (
    <>
      <main className={`overflow-hidden ${theme.detailBackground} text-slate-900`}>
        <header className={`relative isolate min-h-[520px] overflow-hidden text-white sm:min-h-[580px] ${theme.heroBase}`}>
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
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />
          </div>

          <div className="mx-auto flex min-h-[520px] max-w-7xl flex-col px-4 py-12 sm:min-h-[580px] sm:px-6 sm:py-16 lg:px-10">
            <div className="flex flex-1 items-center">
              <div className="max-w-4xl">
                <span className={`inline-flex items-center gap-2 border px-4 py-2 uppercase text-xs font-semibold tracking-[0.18em] leading-5 backdrop-blur-md ${theme.heroBadge}`}>
                  <span className="h-2 w-2 rounded-full bg-current" aria-hidden="true" />
                  {content.eyebrow}
                </span>
                <h1 className="mt-5 text-white text-3xl sm:text-4xl lg:text-5xl font-bold !tracking-tight leading-tight">
                  {content.title}
                </h1>
                <p className="mt-6 max-w-3xl text-white/80 text-sm sm:text-base font-normal tracking-normal leading-6 sm:leading-7">
                  {content.subtitle}
                </p>
              </div>
            </div>
          </div>
        </header>

        <SolarSolutionsNavigation
          solutions={solutions}
          labels={labels}
          currentSolution={currentSolution}
        />

        <section className={theme.detailBackground}>
          <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 sm:py-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 lg:px-10 lg:py-16">
            <div>
              <p className={`inline-flex border px-3 py-1 uppercase text-xs font-semibold tracking-[0.18em] leading-5 ${theme.detailEyebrow}`}>
                {labels.detailEyebrow}
              </p>
              <h2 className="mt-3 text-slate-950 text-2xl sm:text-3xl font-semibold !tracking-tight leading-snug">
                {content.sectionTitle}
              </h2>
              <p className="mt-4 text-slate-600 text-sm sm:text-base font-normal tracking-normal leading-6 sm:leading-7">
                {content.description}
              </p>
            </div>

            <ul className="grid gap-4 sm:grid-cols-2">
              {content.benefits.map((benefit) => (
                <li
                  key={benefit}
                  className={`flex items-start gap-4 border p-5 shadow-sm sm:p-6 ${theme.benefitCard}`}
                >
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center ${theme.benefitIcon}`}>
                    <Check className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
                  </span>
                  <span className="text-slate-700 text-sm sm:text-base leading-6 sm:leading-7">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={`border-y border-white/10 text-white ${theme.contactBackground}`}>
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 sm:py-12 lg:flex-row lg:items-center lg:justify-between lg:px-10">
            <div className="max-w-2xl">
              <h2 className="text-white text-2xl sm:text-3xl font-semibold !tracking-tight leading-snug">
                {labels.contactHeading}
              </h2>
              <p className="mt-3 text-white/75 text-sm sm:text-base leading-6 sm:leading-7">
                {labels.contactDescription}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className={`inline-flex min-h-12 items-center justify-center gap-2 px-6 py-3 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-4 ${theme.primaryAction}`}
              >
                {labels.contactCta}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/solar-calculator"
                className={`inline-flex min-h-12 items-center justify-center border px-6 py-3 text-sm font-semibold text-white transition focus-visible:outline-2 focus-visible:outline-offset-4 ${theme.secondaryAction}`}
              >
                {labels.calculatorCta}
              </Link>
            </div>
          </div>
        </section>
      </main>
      <RenewableEnergySection background="first" />
    </>
  )
}
