import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import type { Translations } from '@/lib/LocaleContext'

type SolarSolutions = Translations['solarSolutions']
type SolarSolutionKey = keyof SolarSolutions

const solarSolutionRoutes: { key: SolarSolutionKey; href: string }[] = [
  { key: 'residentialSolar', href: '/solar-energy/residential-solar' },
  { key: 'commercialSolar', href: '/solar-energy/commercial-solar' },
  { key: 'industrialSolar', href: '/solar-energy/industrial-solar' },
  { key: 'solarBatteryStorage', href: '/solar-energy/solar-battery-storage' },
  { key: 'solarWaterPumps', href: '/solar-energy/solar-water-pumps' },
  { key: 'solarWindHybrid', href: '/solar-energy/solar-wind-hybrid' },
  { key: 'microgridSolutions', href: '/solar-energy/microgrid-solutions' },
]

export function SolarSolutionsNavigation({
  solutions,
  labels,
}: {
  solutions: SolarSolutions
  labels: Translations['solarSolutionsUi']
}) {
  return (
    <section className="bg-gradient-to-br from-white to-[#f1f2f6]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
        <div className="mb-8 max-w-3xl">
          <p className="inline-flex rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 uppercase text-emerald-800 text-xs font-semibold tracking-wide leading-5">
            {labels.overviewEyebrow}
          </p>
          <h2 className="mt-3 text-slate-950 text-2xl sm:text-3xl font-semibold !tracking-tight leading-snug">
            {labels.overviewTitle}
          </h2>
          <p className="mt-4 text-slate-600 text-sm sm:text-base font-normal tracking-normal leading-6 sm:leading-7">
            {labels.overviewDescription}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {solarSolutionRoutes.map(({ key, href }, index) => {
            const solution = solutions[key]

            return (
              <Link
                key={key}
                href={href}
                className="group flex min-h-44 flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 sm:p-6"
              >
                <span className="font-mono text-xs font-semibold text-emerald-800 tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="mt-3 flex items-start justify-between gap-3 text-slate-950 text-lg font-semibold leading-snug">
                  {solution.title}
                  <ArrowUpRight
                    className="mt-1 h-4 w-4 shrink-0 text-emerald-700 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
                <span className="mt-2 text-slate-600 text-sm leading-6">
                  {solution.subtitle}
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
