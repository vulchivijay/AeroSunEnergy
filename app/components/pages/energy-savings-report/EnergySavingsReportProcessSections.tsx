import type { Translations } from '@/lib/LocaleContext'

export function EnergySavingsReportProcessSections({ t }: { t: Translations }) {
  const content = t.energySavingsReport

  return (
    <>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
        <header className="grid gap-4 border-b border-slate-200 pb-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
          <h2 className="border-l-[3px] border-[#087a61] pl-5 text-2xl font-semibold leading-snug tracking-tight text-[#152b29] sm:text-3xl">
            {content.stepsHeading}
          </h2>
        </header>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {content.steps.map((step) => (
            <article
              key={step.number}
              className="rounded-2xl border border-[#b8dcd5] bg-[linear-gradient(135deg,#ffffff_0%,#f8fcfb_70%,#e9f7f3_100%)] p-5 shadow-[0_6px_18px_rgba(7,94,88,0.07)] sm:p-6"
            >
              <p className="text-xs font-semibold uppercase leading-5 tracking-wide text-emerald-800">
                {step.label} {step.number}
              </p>
              <h3 className="mt-3 text-lg font-semibold leading-snug text-slate-950">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-[#d6e8e3] bg-[#f5faf8]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
          <article className="rounded-3xl bg-[linear-gradient(110deg,#063c3b_0%,#075e58_58%,#092c3c_100%)] px-6 py-7 text-white shadow-sm sm:px-9 sm:py-9 lg:px-10">
            <h2 className="text-2xl font-semibold leading-tight tracking-tight text-amber-200 sm:text-3xl">
              {content.realBenefitsHeading}
            </h2>
            <p className="mt-4 max-w-4xl text-lg font-semibold leading-7 text-white sm:text-xl sm:leading-8">
              {content.savingsClaim}
            </p>
            <p className="mt-4 max-w-4xl text-sm leading-6 text-teal-50/90 sm:text-base sm:leading-7">
              {content.solutionOptions}
            </p>
            <p className="mt-4 max-w-4xl text-sm leading-5 text-teal-100/80">
              {content.savingsCaveat}
            </p>
          </article>
        </div>
      </section>
    </>
  )
}
