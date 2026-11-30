import { EnergySavingsReportRequestForm } from '@/app/components/forms/EnergySavingsReportRequestForm'
import type { Translations } from '@/lib/LocaleContext'

export function EnergySavingsReportFormSection({ t }: { t: Translations }) {
  const content = t.energySavingsReport

  return (
    <section className="mx-auto grid max-w-7xl gap-6 px-4 py-12 sm:px-6 sm:py-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-8 lg:px-10 lg:py-16">
      <aside className="h-fit rounded-3xl bg-[linear-gradient(110deg,#063c3b_0%,#075e58_58%,#092c3c_100%)] p-6 text-white sm:p-8">
        <p className="inline-flex items-center gap-2 rounded-full border border-amber-300/70 bg-black/10 px-4 py-2 text-xs font-semibold uppercase leading-5 tracking-wide text-amber-200">
          <span className="h-2 w-2 rounded-full bg-amber-300" aria-hidden="true" />
          {content.limitedOfferHeading}
        </p>
        <h2 className="mt-4 text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
          {content.formHeading}
        </h2>
        <p className="mt-4 text-sm leading-6 text-teal-50/90 sm:text-base sm:leading-7">
          {content.limitedOfferDescription}
        </p>
      </aside>
      <EnergySavingsReportRequestForm content={content} />
    </section>
  )
}
