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
  currentSolution,
}: {
  solutions: SolarSolutions
  labels: Translations['solarSolutionsUi']
  currentSolution?: SolarSolutionKey
}) {
  if (currentSolution) {
    const isResidentialSolar = currentSolution === 'residentialSolar'

    return (
      <section
        className={`relative isolate overflow-hidden border-b ${isResidentialSolar ? 'border-amber-200 bg-[#fff8ed]' : 'border-emerald-100 bg-[#f2f7f3]'}`}
      >
        <div className="relative mx-auto grid max-w-7xl gap-4 px-4 py-5 sm:px-6 lg:grid-cols-[0.8fr_2.2fr] lg:items-center lg:gap-8 lg:px-10">
          <div>
            <p
              className={`inline-flex rounded-full border bg-white/80 px-3 py-1 uppercase text-sm font-semibold tracking-wide leading-5 ${isResidentialSolar ? 'border-amber-200 text-amber-900' : 'border-emerald-200 text-emerald-800'}`}
            >
              {labels.overviewEyebrow}
            </p>
            <h2 className="mt-2 text-slate-950 text-lg font-semibold tracking-tight! leading-snug">
              {labels.overviewTitle}
            </h2>
          </div>
          <nav
            aria-label={labels.overviewTitle}
            className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3"
          >
            {solarSolutionRoutes.map(({ key, href }, index) => {
              const isActive = key === currentSolution

              return (
                <Link
                  key={key}
                  href={href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`group flex min-h-12 items-center gap-3 border-l-2 px-4 py-3 shadow-sm transition focus-visible:outline-2 focus-visible:outline-offset-2 ${
                    isResidentialSolar
                      ? isActive
                        ? 'border-amber-700 bg-amber-100 text-amber-950 shadow-inner focus-visible:outline-amber-700'
                        : 'border-amber-200 bg-white/75 hover:border-amber-600 hover:bg-white hover:shadow-md focus-visible:outline-amber-700'
                      : isActive
                        ? 'border-emerald-700 bg-emerald-100 text-emerald-950 shadow-inner focus-visible:outline-emerald-700'
                        : 'border-emerald-200 bg-white/75 hover:border-emerald-600 hover:bg-white hover:shadow-md focus-visible:outline-emerald-700'
                  }`}
                >
                  <span
                    className={`font-mono text-sm font-semibold tracking-[0.2em] tabular-nums ${
                      isResidentialSolar
                        ? isActive
                          ? 'text-amber-900'
                          : 'text-amber-700'
                        : isActive
                          ? 'text-emerald-900'
                          : 'text-emerald-700'
                    }`}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="flex-1 text-sm font-semibold leading-snug">
                    {solutions[key].title}
                  </span>
                  <ArrowUpRight
                    className={`h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                      isResidentialSolar
                        ? isActive
                          ? 'text-amber-900'
                          : 'text-amber-700'
                        : isActive
                          ? 'text-emerald-900'
                          : 'text-emerald-700'
                    }`}
                    aria-hidden="true"
                  />
                </Link>
              )
            })}
          </nav>
        </div>
      </section>
    )
  }

  return (
    <section className="relative isolate overflow-hidden border-b border-emerald-100 bg-[#f2f7f3] mt-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border border-emerald-900/10 sm:-right-8"
      >
        <div className="absolute inset-8 rounded-full border border-emerald-900/10" />
        <div className="absolute inset-16 rounded-full border border-emerald-900/10" />
      </div>
      <div className="relative mx-auto grid max-w-7xl gap-8 p-4 sm:p-6 lg:grid-cols-[0.8fr_2.2fr] lg:items-center lg:gap-12">
        <div className="max-w-xl">
          <p className="rounded-full border border-emerald-200 bg-white/80 px-3 py-1 uppercase text-emerald-800 text-sm font-semibold tracking-wide leading-5 hidden">
            {labels.overviewEyebrow}
          </p>
          <h2 className="mt-3 text-slate-950 text-2xl sm:text-3xl font-semibold tracking-tight! leading-snug">
            {labels.overviewTitle}
          </h2>
          <p className="mt-3 text-slate-600 text-base font-normal tracking-normal leading-6 sm:leading-7 hidden">
            {labels.overviewDescription}
          </p>
        </div>

        <nav aria-label={labels.overviewTitle} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {solarSolutionRoutes.map(({ key, href }, index) => {
            const solution = solutions[key]

            return (
              <Link
                key={key}
                href={href}
                className="group flex flex-col border-l-2 border-emerald-200 bg-white/75 px-4 shadow-sm transition hover:border-emerald-600 hover:bg-white hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 sm:px-5"
              >
                <span className="font-mono text-sm font-semibold tracking-[0.2em] text-emerald-700 tabular-nums hidden">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="my-2 flex items-start justify-between gap-3 text-slate-950 text-base font-semibold leading-snug">
                  {solution.title}
                  <ArrowUpRight
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
                <span className="mt-2 line-clamp-3 text-slate-600 text-sm leading-6 hidden">
                  {solution.subtitle}
                </span>
              </Link>
            )
          })}
        </nav>
      </div>
    </section>
  )
}
