import Link from 'next/link'
import { getRequestTranslations } from '@/lib/serverLocale'

export default async function PoliciesPage() {
  const t = await getRequestTranslations()
  const content = t.legalPages.privacyPolicy

  return (
    <main className="min-h-screen bg-[#f7f7f2] text-slate-800">
      <header className="relative isolate overflow-hidden bg-[linear-gradient(135deg,#102a43_0%,#1d4e89_55%,#312e81_100%)] text-white">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_18%_90%,rgba(14,165,233,0.24),transparent_38%),radial-gradient(ellipse_at_88%_10%,rgba(99,102,241,0.2),transparent_34%)]" />
        <div className="absolute -right-20 top-[-12rem] -z-10 h-[35rem] w-[35rem] rounded-full border border-sky-100/10">
          <div className="absolute inset-10 rounded-full border border-sky-100/10" />
          <div className="absolute inset-20 rounded-full border border-sky-100/10" />
          <div className="absolute inset-32 rounded-full border border-sky-100/10" />
        </div>
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1fr_auto] lg:px-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-100/20 bg-white/10 px-4 py-2 uppercase text-sky-100 text-sm font-semibold tracking-wide leading-5">
              <span className="shrink-0 h-2 w-2 rounded-full bg-current shadow-sm" />
              {content.badge}
            </div>
            <h1 className="mt-6 text-white text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight! leading-tight">
              {content.title}
              <span className="mt-1 block text-sky-300">{content.titleAccent}</span>
            </h1>
            <p className="mt-5 max-w-2xl text-slate-200 text-base font-normal tracking-normal leading-6 sm:leading-7">
              {content.description}
            </p>
          </div>
          <div className="flex w-fit items-center gap-4 rounded-xl border border-slate-700 bg-white/[0.08] px-5 py-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-300/15 text-xl text-sky-200">
              ◎
            </span>
            <span className="text-sm leading-5 text-slate-200">
              {content.updatedLabel}
              <strong className="block text-sm font-bold text-white tracking-normal">
                {content.effectiveDate}
              </strong>
            </span>
          </div>
        </div>
        <div className="border-t border-slate-700">
          <div className="mx-auto flex max-w-7xl flex-wrap gap-x-8 gap-y-3 px-4 py-4 text-sm uppercase text-sky-100/75 sm:px-6 lg:px-10 text-sm font-semibold tracking-wide leading-5">
            {content.headerTopics.map((topic) => (
              <span key={topic}>{topic}</span>
            ))}
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 sm:py-14 lg:grid-cols-[minmax(0,1fr)_290px] lg:gap-12 lg:px-10 lg:py-16">
        <article className="min-w-0">
          <div className="mb-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-start gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-lg text-sky-800">
                i
              </span>
              <div>
                <p className="uppercase text-sky-800 text-sm font-semibold tracking-wide leading-5">
                  {content.summaryTitle}
                </p>
                <p className="mt-2 text-slate-600 text-base font-normal tracking-normal leading-6 sm:leading-7">
                  {content.summary}
                </p>
              </div>
            </div>
            <div className="mt-6 grid gap-3 border-t border-slate-200 pt-5 sm:grid-cols-3">
              {content.summaryItems.map((item, index) => (
                <div key={item.label} className="flex gap-3 rounded-xl bg-slate-50 p-3">
                  <span className="font-mono text-sm font-bold text-sky-700 tracking-normal tabular-nums">
                    0{index + 1}
                  </span>
                  <span className="text-sm leading-5 text-slate-600">
                    <strong className="block text-sm text-slate-900">{item.label}</strong>
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {content.sections.map((section, index) => (
              <section
                key={section.heading}
                id={`privacy-${index + 1}`}
                className={`scroll-mt-28 overflow-hidden rounded-xl border border-slate-200 ${index % 2 === 0 ? 'bg-linear-to-br from-white to-[#f1f2f6]' : 'bg-linear-to-br from-[#f1f2f6] to-white'}`}
              >
                <div className="flex items-start gap-4 p-5 sm:p-6">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-sky-200 bg-sky-50 font-mono text-sm font-bold text-sky-800 tracking-normal tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-slate-950 text-2xl sm:text-3xl font-semibold tracking-tight! leading-snug">
                      {section.heading}
                    </h2>
                    <p className="mt-3 text-slate-600 text-base font-normal tracking-normal leading-6 sm:leading-7">
                      {section.content}
                    </p>
                    <ul className="mt-4 space-y-2.5">
                      {section.bullets.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm leading-7 text-slate-600"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="h-px bg-linear-to-r from-sky-100 via-indigo-100 to-transparent" />
              </section>
            ))}
          </div>

          <p className="mt-7 rounded-xl border border-slate-200 bg-white p-5 text-slate-600 text-base font-normal tracking-normal leading-6 sm:leading-7">
            {content.clarification}{' '}
            <Link
              href="/contact"
              className="font-bold text-sky-800 underline decoration-sky-300 underline-offset-4 hover:text-indigo-800 tracking-normal"
            >
              {content.contactLink}
            </Link>{' '}
            {content.clarificationEnd}
          </p>
        </article>

        <aside className="space-y-5">
          <nav
            aria-label={content.navLabel}
            className="overflow-hidden rounded-xl border border-slate-200 bg-white"
          >
            <div className="border-b border-slate-200 px-5 py-4">
              <p className="uppercase text-sky-800 text-sm font-semibold tracking-wide leading-5">
                {content.findTopic}
              </p>
              <p className="mt-1 text-slate-900 text-base font-normal tracking-normal leading-6 sm:leading-7">
                {content.contents}
              </p>
            </div>
            <ol className="max-h-[55vh] space-y-1 overflow-y-auto p-3 lg:max-h-[calc(100vh-15rem)]">
              {content.sections.map((section, index) => (
                <li key={section.heading}>
                  <a
                    href={`#privacy-${index + 1}`}
                    className="flex items-start gap-3 rounded-xl px-3 py-2.5 text-sm leading-5 text-slate-600 transition hover:bg-sky-50 hover:text-sky-900"
                  >
                    <span className="font-mono font-bold text-sky-700/70 tracking-normal tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span>{section.heading.replace(/^\d+\.\s*/, '')}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <section
            className={`rounded-xl p-5 ${content.sections.length % 2 === 0 ? 'bg-linear-to-br from-white to-[#f1f2f6]' : 'bg-linear-to-br from-[#f1f2f6] to-white'}`}
          >
            <p className="uppercase text-sky-800 text-sm font-semibold tracking-wide leading-5">
              {content.protectedInfoTitle}
            </p>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-700">
              {content.protectedInfo.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section
            className={`rounded-xl border border-slate-200 p-5 ${content.sections.length % 2 === 0 ? 'bg-linear-to-br from-[#f1f2f6] to-white' : 'bg-linear-to-br from-white to-[#f1f2f6]'}`}
          >
            <p className="uppercase text-[#137c63] text-sm font-semibold tracking-wide leading-5">
              {content.principlesTitle}
            </p>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-700">
              {content.principles.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </main>
  )
}
