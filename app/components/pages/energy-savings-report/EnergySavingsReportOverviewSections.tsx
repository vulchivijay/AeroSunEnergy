import type { Translations } from '@/lib/LocaleContext'

export function EnergySavingsReportOverviewSections({ t }: { t: Translations }) {
  const content = t.energySavingsReport

  return (
    <section className="border-y border-[#d6e8e3] bg-[#f5faf8]">
      <div className="mx-auto grid max-w-7xl gap-5 px-4 py-12 sm:px-6 sm:py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:px-10 lg:py-16">
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <h2 className="mt-2 text-2xl font-semibold leading-snug tracking-tight text-[#152b29]">
            {content.analysisHeading}
          </h2>
          <p className="mt-3 text-sm font-normal leading-6 text-slate-600 sm:text-base sm:leading-7">
            {content.analysisDescription}
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {content.benefits.map((benefit) => (
              <li key={benefit} className="flex gap-3 text-sm leading-6 text-slate-700">
                <span className="font-bold text-emerald-700" aria-hidden="true">
                  ✓
                </span>
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </article>

        <article className="rounded-2xl border border-[#b8dcd5] bg-white/70 p-5 sm:p-8">
          <h2 className="mt-2 text-2xl font-semibold leading-snug tracking-tight text-[#152b29]">
            {content.audienceHeading}
          </h2>
          <ul className="mt-6 grid gap-3">
            {content.audiences.map((audience) => (
              <li
                key={audience}
                className="flex gap-3 text-sm leading-6 text-slate-700 sm:text-base"
              >
                <span className="font-bold text-emerald-700" aria-hidden="true">
                  •
                </span>
                <span>{audience}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  )
}
