import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, CalendarClock } from 'lucide-react'
import { getRequestTranslations } from '@/lib/serverLocale'

const GUIDELINES_URL =
  'https://www.meecl.nic.in/wp-content/uploads/2024/08/Annexure-C-Operational-Guidelines-for-the-Implementation-of-PM-Surya-Ghar-Muft-Bijli-Yojana.pdf#page=12'
const PORTAL_URL = 'https://pmsuryaghar.gov.in/'

function TimelineTable({
  headings,
  rows,
}: {
  headings: { activity: string; timeline: string }
  rows: { activity: string; timeline: string }[]
}) {
  return (
    <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200">
      <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
        <thead className="bg-slate-100 text-slate-900">
          <tr>
            <th scope="col" className="px-4 py-3 font-semibold">
              {headings.activity}
            </th>
            <th scope="col" className="px-4 py-3 font-semibold">
              {headings.timeline}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 bg-white">
          {rows.map((row) => (
            <tr key={row.activity}>
              <th scope="row" className="px-4 py-3 font-medium text-slate-800">
                {row.activity}
              </th>
              <td className="px-4 py-3 leading-6 text-slate-600">{row.timeline}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default async function PmSuryaGharPage() {
  const t = await getRequestTranslations()
  const page = t.subsidyPages.pmSuryaGhar

  return (
    <main className="min-h-screen bg-[#f7f7f2] text-slate-900">
      <header className="bg-[#102a43] text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
          <Link
            href="/solar-project-planning"
            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-100 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {page.backLink}
          </Link>
          <div className="mt-8 flex items-center gap-4">
            <p className="inline-flex rounded-full border border-emerald-200/30 bg-white/10 px-4 py-2 text-sm font-semibold uppercase tracking-wide text-emerald-100">
              {page.eyebrow}
            </p>
          </div>
          <h1 className="mt-5 max-w-4xl text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
            {page.title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-slate-200 sm:text-lg">
            {page.intro}
          </p>
          <p className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-amber-200">
            <CalendarClock className="h-4 w-4" aria-hidden="true" />
            {page.updated}
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 sm:py-14 lg:px-10">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {page.customerTitle}
          </h2>
          <p className="mt-3 max-w-4xl text-sm leading-6 text-slate-600">{page.customerIntro}</p>
          <TimelineTable headings={page.tableHeadings} rows={page.customerRows} />
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <h2 className="border-l-4 border-emerald-700 pl-4 text-2xl font-semibold tracking-tight text-emerald-900 sm:text-3xl">
            {page.reportedTitle}
          </h2>
          <p className="mt-3 max-w-4xl text-sm leading-6 text-slate-600">{page.reportedIntro}</p>
          <TimelineTable headings={page.tableHeadings} rows={page.reportedRows} />
          <p className="mt-4 text-sm font-medium leading-6 text-slate-700">{page.reportedNotice}</p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {page.complaintsTitle}
          </h2>
          <p className="mt-3 max-w-4xl text-sm leading-6 text-slate-600">{page.complaintsIntro}</p>
          <TimelineTable headings={page.tableHeadings} rows={page.complaintsRows} />
          <p className="mt-4 text-sm leading-6 text-slate-600">{page.complaintsNotice}</p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{page.paymentTitle}</h2>
          <p className="mt-3 max-w-4xl text-sm leading-6 text-slate-600">{page.paymentIntro}</p>
          <ol className="mt-6 grid gap-4 md:grid-cols-2">
            {page.paymentSteps.map((step, index) => (
              <li key={step.title} className="rounded-xl bg-slate-50 p-5">
                <p className="font-mono text-sm font-semibold text-emerald-800">0{index + 1}</p>
                <h3 className="mt-2 font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{step.detail}</p>
              </li>
            ))}
          </ol>
          <p className="mt-5 text-sm leading-6 text-slate-600">{page.guidelineNotice}</p>
        </section>

        <section className="grid gap-5 lg:grid-cols-2">
          <article className="rounded-2xl border border-indigo-200 bg-indigo-50 p-5 sm:p-8">
            <p className="text-sm font-bold uppercase tracking-wide text-indigo-800">
              {page.deadlineBadge}
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950">
              {page.deadlineTitle}
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-700">{page.deadlineText}</p>
          </article>
          <article className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 sm:p-8">
            <p className="text-sm font-bold uppercase tracking-wide text-emerald-800">
              {page.internalBadge}
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950">
              {page.internalTitle}
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-700">{page.internalIntro}</p>
          </article>
        </section>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="p-5 sm:p-8">
            <TimelineTable headings={page.tableHeadings} rows={page.internalRows} />
          </div>
          <div className="border-t border-slate-200 bg-slate-50 px-5 py-6 sm:px-8">
            <h2 className="text-lg font-semibold">{page.sourcesTitle}</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#137c63] px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-800"
              >
                {page.portalLink}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={GUIDELINES_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:border-slate-500"
              >
                {page.guidelinesLink}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <p className="mt-5 text-sm leading-6 text-slate-600">{page.finalNotice}</p>
          </div>
        </section>
      </div>
    </main>
  )
}
