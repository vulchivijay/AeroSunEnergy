import { ArrowUpRight, BadgeCheck } from 'lucide-react'
import Link from 'next/link'
import ProjectEvidenceSection from '@/app/components/home/ProjectEvidenceSection'
import type { ApprovedCustomerReview } from '@/lib/customerReviews'
import type { Translations } from '@/lib/LocaleContext'

function HomeWarrantySection({ t }: { t: Translations }) {
  const content = t.home.trustSections.warranty

  return (
    <section
      className="relative isolate bg-linear-to-br from-[#f1f2f6] to-white px-4 py-14 text-slate-900 sm:px-6 lg:px-10 lg:py-18"
      aria-labelledby="warranty-transparency-title"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_10%_0%,rgba(129,140,248,0.13),transparent_35%),radial-gradient(ellipse_at_100%_100%,rgba(56,189,248,0.12),transparent_32%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-12">
        <header className="lg:sticky lg:top-24 lg:self-start">
          <h2
            id="warranty-transparency-title"
            className="mt-3 text-slate-950 text-2xl sm:text-3xl font-semibold tracking-tight! leading-snug"
          >
            {content.warrantyHeading}
          </h2>
        </header>

        <div className="space-y-4">
          <article className="rounded-xl border border-slate-200 bg-white/75 p-5 shadow-sm sm:p-6">
            <ul className="mt-5 grid gap-3">
              {content.warrantyItems.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl bg-slate-100/80 p-3 text-sm leading-6 text-slate-700"
                >
                  <BadgeCheck className="mt-1 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <div className="flex flex-col gap-3 rounded-xl bg-amber-300 p-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-end sm:p-5">
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-center text-sm font-semibold text-slate-900 transition hover:bg-amber-50 tracking-normal"
            >
              {content.warrantyCta}
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export function HomeEvidenceSections({
  t,
  reviews,
  reviewUnavailable,
}: {
  t: Translations
  reviews: ApprovedCustomerReview[]
  reviewUnavailable: boolean
}) {
  const home = t.home
  return (
    <>
      <HomeWarrantySection t={t} />
      <ProjectEvidenceSection
        content={home.trustSections.evidence}
        reviews={reviews}
        reviewUnavailable={reviewUnavailable}
      />
    </>
  )
}
