import Link from 'next/link'
import { ArrowRight, MapPin } from 'lucide-react'
import type { Translations } from '@/lib/LocaleContext'

export function HomeLocalServiceAreas({ t }: { t: Translations }) {
  const content = t.home.localServiceAreas

  return (
    <section
      className="bg-white px-4 py-10 sm:px-6 sm:py-12 lg:px-10"
      aria-labelledby="local-service-areas-title"
    >
      <div className="mx-auto grid max-w-7xl gap-6 rounded-3xl border border-indigo-100 bg-linear-to-br from-indigo-50 via-white to-amber-50 p-6 shadow-sm sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-10">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white px-3 py-1.5 text-sm font-bold uppercase tracking-wide text-indigo-800">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            {content.eyebrow}
          </p>
          <h2
            id="local-service-areas-title"
            className="mt-4 max-w-3xl text-2xl font-extrabold leading-tight text-slate-950 sm:text-3xl"
          >
            {content.title}
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-700 sm:text-base sm:leading-7">
            {content.description}
          </p>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label={content.areaListLabel}>
            {content.solutions.map((solution) => (
              <li
                key={solution}
                className="rounded-full border border-violet-200 bg-white px-4 py-2 text-sm font-semibold text-violet-900 shadow-sm"
              >
                {solution}
              </li>
            ))}
          </ul>
          <p className="mt-4 max-w-3xl text-sm leading-5 text-slate-600 sm:text-sm sm:leading-6">
            {content.serviceNote}
          </p>
        </div>
        <Link
          href="/contact"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-indigo-700 px-6 py-3 text-sm font-bold text-white transition hover:bg-violet-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
        >
          {content.cta}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
