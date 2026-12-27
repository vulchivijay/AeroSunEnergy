import Link from 'next/link'
import type { Translations } from '@/lib/LocaleContext'

export function EnergySavingsReportHeroSections({ t }: { t: Translations }) {
  const content = t.energySavingsReport

  return (
    <section className="relative overflow-hidden bg-linear-to-br from-white to-[#f1f2f6] text-[#152b29]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-10">
        <nav aria-label={content.breadcrumbLabel} className="text-sm text-slate-600">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link
                href="/"
                className="underline decoration-slate-300 underline-offset-4 hover:text-emerald-800"
              >
                {content.breadcrumbHome}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-medium text-slate-800">
              {content.breadcrumbCurrent}
            </li>
          </ol>
        </nav>

        <div className="mt-8 max-w-4xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-4 py-2 text-sm font-semibold uppercase leading-5 tracking-wide text-emerald-800">
            <span className="h-2 w-2 shrink-0 rounded-full bg-current" aria-hidden="true" />
            {content.eyebrow}
          </p>
          <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-[#137c63] sm:text-4xl lg:text-5xl">
            {content.title}
          </h1>
          <p className="mt-5 max-w-3xl text-lg font-semibold leading-7 text-slate-800 sm:text-xl sm:leading-8">
            {content.subtitle}
          </p>
          <p className="mt-5 max-w-2xl text-sm font-normal leading-6 text-slate-600 sm:text-base sm:leading-7">
            {content.intro}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#energy-report-form"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#087a61] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#075e4b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#087a61]"
            >
              {content.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
