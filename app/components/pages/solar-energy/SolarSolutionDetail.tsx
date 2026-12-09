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
  return (
    <>
      <main className="overflow-hidden bg-white text-slate-900">
        <header className="relative isolate min-h-[520px] overflow-hidden bg-[#102a43] text-white sm:min-h-[580px]">
          <div className="absolute inset-0 -z-10">
            <OptimizedImage
              src={imageSrc}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-45"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,25,47,0.94)_0%,rgba(22,48,82,0.78)_52%,rgba(22,48,82,0.28)_100%)]" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#102a43]/80 via-transparent to-[#102a43]/25" />
          </div>

          <div className="mx-auto flex min-h-[520px] max-w-7xl flex-col px-4 py-12 sm:min-h-[580px] sm:px-6 sm:py-16 lg:px-10">
            <div className="flex flex-1 items-center">
              <div className="max-w-4xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 uppercase text-amber-100 text-xs font-semibold tracking-wide leading-5">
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

        <section className="bg-gradient-to-br from-white to-[#f1f2f6]">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 sm:py-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 lg:px-10 lg:py-16">
            <div>
              <p className="inline-flex rounded-full border border-sky-100 bg-sky-50 px-3 py-1 uppercase text-sky-800 text-xs font-semibold tracking-wide leading-5">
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
                  className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-800">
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

        <section className="border-y border-slate-200 bg-[#102a43] text-white">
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
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-[#10234f] transition hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
              >
                {labels.contactCta}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/solar-calculator"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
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
