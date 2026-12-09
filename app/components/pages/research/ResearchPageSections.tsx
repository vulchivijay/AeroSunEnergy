import Link from 'next/link'
import type { Translations } from '@/lib/LocaleContext'

export function ResearchPageSections({ t }: { t: Translations }) {
  const research = t.about.companyProfile

  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#17162d] text-white">
        <div
          className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(196,181,253,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(196,181,253,0.06)_1px,transparent_1px),radial-gradient(ellipse_at_82%_10%,rgba(139,92,246,0.25),transparent_38%),radial-gradient(ellipse_at_0%_100%,rgba(45,212,191,0.12),transparent_36%)] bg-[size:44px_44px,44px_44px,auto,auto]"
          aria-hidden="true"
        />
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
          <p className="inline-flex items-center gap-2 border border-violet-200/25 bg-white/[0.06] px-4 py-2 uppercase text-violet-200 text-xs font-semibold tracking-[0.18em] leading-5">
            <span className="h-2 w-2 rounded-full bg-current" aria-hidden="true" />
            {research.innovationEyebrow}
          </p>
          <h1 className="mt-6 max-w-4xl text-white text-4xl sm:text-5xl lg:text-6xl font-bold !tracking-tight leading-tight">
            {t.navbar.dashboardPages.researchDevelopment}
          </h1>
          <h2 className="mt-4 max-w-3xl text-violet-200 text-xl sm:text-2xl font-semibold !tracking-tight leading-snug">
            {research.technologyDevelopmentTitle}
          </h2>
          <p className="mt-5 max-w-3xl text-slate-300 text-sm sm:text-base font-normal tracking-normal leading-6 sm:leading-7">
            {research.technologyDevelopmentDescription}
          </p>
        </div>
      </section>

      <section className="bg-[#f2effa]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
          <p className="inline-flex items-center gap-2 border border-violet-200 bg-white px-3 py-1.5 uppercase text-violet-800 text-xs font-semibold tracking-[0.18em] leading-5">
            <span className="h-2 w-2 rounded-full bg-current" aria-hidden="true" />
            {research.innovationEyebrow}
          </p>
          <h2 className="mt-4 text-[#22213b] text-3xl sm:text-4xl font-semibold !tracking-tight leading-snug">
            {research.innovationTitle}
          </h2>
          <p className="mt-4 max-w-3xl text-slate-600 text-sm sm:text-base font-normal tracking-normal leading-6 sm:leading-7">
            {research.innovationDescription}
          </p>
          <ol className="mt-8 grid gap-3 sm:grid-cols-2">
            {research.innovationFocus.map((item, index) => (
              <li
                key={item}
                className="flex gap-4 border border-violet-900/10 border-l-4 border-l-violet-600 bg-white p-5 shadow-sm"
              >
                <span className="font-mono text-sm font-bold text-violet-800 tracking-normal tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="text-sm leading-7 text-slate-700">{item}</span>
              </li>
            ))}
          </ol>
          <p className="mt-6 border-l-4 border-teal-500 bg-white px-5 py-4 text-slate-600 shadow-sm text-sm sm:text-base font-normal tracking-normal leading-6 sm:leading-7">
            {research.innovationNote}
          </p>
        </div>
      </section>

      <section className="border-y border-violet-900/10 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
          <p className="inline-flex items-center gap-2 border border-violet-200 bg-[#f2effa] px-3 py-1.5 uppercase text-violet-800 text-xs font-semibold tracking-[0.18em] leading-5">
            <span className="h-2 w-2 rounded-full bg-current" aria-hidden="true" />
            {research.technologyDevelopmentEyebrow}
          </p>
          <h2 className="mt-4 text-[#22213b] text-3xl sm:text-4xl font-semibold !tracking-tight leading-snug">
            {research.technologyDevelopmentTitle}
          </h2>
          <p className="mt-4 max-w-3xl text-slate-600 text-sm sm:text-base font-normal tracking-normal leading-6 sm:leading-7">
            {research.technologyDevelopmentDescription}
          </p>
          <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {research.developmentSteps.map((step, index) => (
              <li
                key={step}
                className="relative border border-violet-900/10 border-t-2 border-t-violet-600 bg-[#fbfaff] p-5 shadow-sm"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-violet-700 font-mono text-xs font-bold text-white tracking-normal tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <p className="mt-3 text-slate-700 text-sm sm:text-base font-normal tracking-normal leading-6 sm:leading-7">
                  {step}
                </p>
              </li>
            ))}
          </ol>
          <p className="mt-6 border-l-4 border-amber-500 bg-amber-50 p-5 text-amber-950 text-sm sm:text-base font-normal tracking-normal leading-6 sm:leading-7">
            {research.waitNote}
          </p>
          <div className="mt-8">
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center bg-violet-800 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-violet-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-700 tracking-normal"
            >
              {t.contact.contactUs}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
