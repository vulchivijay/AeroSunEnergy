import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, CalendarClock } from 'lucide-react'
import { getRequestTranslations } from '@/lib/serverLocale'

function DataTable({
  headings,
  rows,
  primaryKey,
}: {
  headings: { [key: string]: string }
  rows: { [key: string]: string }[]
  primaryKey: string
}) {
  const columns = Object.entries(headings)

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200">
      <table className="w-full min-w-[44rem] border-collapse text-left text-sm">
        <thead className="bg-slate-100 text-slate-900">
          <tr>
            {columns.map(([key, label]) => (
              <th key={key} scope="col" className="px-4 py-3 font-semibold">
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 bg-white">
          {rows.map((row) => (
            <tr key={row[primaryKey]} className="odd:bg-white even:bg-slate-50/60">
              {columns.map(([key], columnIndex) => (
                <th
                  key={key}
                  scope={columnIndex === 0 ? 'row' : undefined}
                  className={
                    columnIndex === 0
                      ? 'px-4 py-3 font-medium text-slate-900'
                      : 'px-4 py-3 font-normal leading-6 text-slate-600'
                  }
                >
                  {row[key]}
                </th>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default async function StateWiseSolarSubsidyPage() {
  const t = await getRequestTranslations()
  const page = t.subsidyPages.stateWiseSolarSubsidy

  return (
    <main className="min-h-screen bg-[#f7f7f2] text-slate-900">
      <header className="bg-[#102a43] text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
          <Link
            href="/subsidy"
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
            {page.stateSectionTitle}
          </h2>
          <p className="mt-3 max-w-4xl text-sm leading-6 text-slate-600">
            {page.stateSectionIntro}
          </p>
          <div className="mt-5">
            <DataTable
              headings={page.stateTableHeadings}
              rows={page.stateRows}
              primaryKey="state"
            />
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {page.utSectionTitle}
          </h2>
          <div className="mt-5">
            <DataTable headings={page.utTableHeadings} rows={page.utRows} primaryKey="ut" />
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {page.capacityTitle}
          </h2>
          <p className="mt-3 max-w-4xl text-sm leading-6 text-slate-600">{page.capacityIntro}</p>
          <div className="mt-5">
            <DataTable
              headings={page.capacityTableHeadings}
              rows={page.capacityRows}
              primaryKey="capacity"
            />
          </div>
          <p className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm font-medium leading-6 text-amber-950">
            {page.capacityImportant}
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{page.highestTitle}</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">{page.highestIntro}</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {page.highestCards.map((card) => (
              <article
                key={card.state}
                className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5"
              >
                <p className="text-sm font-bold uppercase tracking-wide text-emerald-800">
                  {card.state}
                </p>
                <p className="mt-3 text-2xl font-bold text-slate-950">{card.amount}</p>
                <p className="mt-2 text-sm leading-6 text-slate-700">{card.note}</p>
              </article>
            ))}
          </div>
          <p className="mt-5 text-sm leading-6 text-slate-700">{page.highestNotice}</p>
        </section>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="p-5 sm:p-8">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {page.sourcesTitle}
            </h2>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={page.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#137c63] px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-800"
              >
                {page.portalLink}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={page.mnreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:border-slate-500"
              >
                {page.mnreLink}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={page.stateDataUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:border-slate-500"
              >
                {page.stateDataLink}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <p className="mt-5 text-sm leading-6 text-slate-600">{page.sourcesNotice}</p>
          </div>
        </section>
      </div>
    </main>
  )
}
