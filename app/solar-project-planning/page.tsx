import Link from 'next/link'
import { ArrowUpRight, Sprout, Sun, UtilityPole } from 'lucide-react'
import { getRequestTranslations } from '@/lib/serverLocale'

const programIcons = [Sun, Sprout, UtilityPole]

export default async function SolarProjectPlanningPage() {
  const t = await getRequestTranslations()
  const page = t.subsidyPages.index

  return (
    <main className="min-h-screen bg-[#f7f7f2] text-slate-900">
      <header className="bg-[#102a43] text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
          <p className="inline-flex rounded-full border border-emerald-200/30 bg-white/10 px-4 py-2 text-sm font-semibold uppercase tracking-wide text-emerald-100">
            {page.eyebrow}
          </p>
          <h1 className="mt-5 max-w-4xl text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
            {page.title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-slate-200 sm:text-lg">
            {page.description}
          </p>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-10">
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-amber-950 sm:p-6">
          <h2 className="font-semibold">{page.noticeTitle}</h2>
          <p className="mt-2 text-sm leading-6">{page.notice}</p>
        </div>

        <div className="mt-12 max-w-3xl">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{page.typesTitle}</h2>
          <p className="mt-3 text-base leading-7 text-slate-600">{page.typesIntro}</p>
        </div>

        <div className="mt-7 grid gap-5 lg:grid-cols-3">
          {page.items.map((item, index) => {
            const Icon = programIcons[index] ?? Sun
            const link = item.href.startsWith('http') ? (
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 font-semibold text-emerald-800 underline-offset-4 hover:underline"
              >
                {item.linkText}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <Link
                href={item.href}
                className="mt-5 inline-flex items-center gap-2 font-semibold text-emerald-800 underline-offset-4 hover:underline"
              >
                {item.linkText}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )

            return (
              <article
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <p className="mt-5 text-sm font-semibold uppercase tracking-wide text-emerald-800">
                  {item.category}
                </p>
                <h3 className="mt-2 text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{item.description}</p>
                <p className="mt-3 text-sm leading-6 text-slate-700">{item.note}</p>
                {link}
              </article>
            )
          })}
        </div>

        <p className="mt-8 text-sm leading-6 text-slate-600">{page.disclaimer}</p>
      </section>
    </main>
  )
}
