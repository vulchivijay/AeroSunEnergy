import { DigitalNumber } from '@/app/components/ui/DigitalNumber'
import type { Translations } from '@/lib/LocaleContext'

export function AboutRoadmapSections({ t }: { t: Translations }) {
  const a = t.about

  const content = a.pageContent
  return (
    <>
      <section id="roadmap" className="relative isolate overflow-hidden bg-[#fbf5eb]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-28 h-96 w-96 rounded-full border border-amber-900/[0.07]"
        />
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
          <div className="relative mb-8 grid gap-4 border-b border-amber-900/15 pb-7 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
            <div>
              <p className="inline-flex w-fit items-center gap-2 rounded-full border border-amber-200 bg-white/80 px-4 py-2 uppercase text-amber-900 text-sm font-semibold tracking-wide leading-5">
                {content.roadmapBadge}
              </p>
              <h2 className="mt-3 max-w-3xl text-[#102a36] text-2xl sm:text-3xl font-semibold tracking-tight! leading-snug">
                {content.roadmapHeading}
              </h2>
            </div>
            <span className="font-mono text-sm font-bold tracking-[0.2em] text-amber-800">
              01 / {String(content.futureGoals.length).padStart(2, '0')}
            </span>
          </div>
          <div className="relative grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
            <article className="rounded-2xl bg-[#713f12] p-6 text-white shadow-[0_16px_40px_rgba(113,63,18,0.15)] sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h3 className="text-white text-xl sm:text-2xl font-semibold tracking-tight! leading-snug">
                  {content.immediatePrioritiesHeading}
                </h3>
                <span className="inline-flex items-center gap-2 rounded-full border border-amber-200/30 bg-amber-200/10 px-3 py-1 uppercase text-amber-200 text-sm font-semibold tracking-wide leading-5">
                  <span className="h-2 w-2 rounded-full bg-amber-300" aria-hidden="true" />
                  {content.currentStatusLabel}
                </span>
              </div>
              <ol className="mt-6 space-y-0">
                {content.currentGoals.map((goal, index) => (
                  <li key={goal} className="flex gap-4 border-b border-white/15 py-3 last:border-0">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/10 font-mono text-sm font-bold text-amber-200 tabular-nums">
                      <DigitalNumber value={String(index + 1).padStart(2, '0')} />
                    </span>
                    <span className="text-base leading-6 text-white/80">{goal}</span>
                  </li>
                ))}
              </ol>
            </article>
            <article className="rounded-2xl border border-amber-100 bg-white p-6 shadow-sm sm:p-8">
              <h3 className="text-slate-950 text-xl sm:text-2xl font-semibold tracking-tight! leading-snug">
                {content.growthRoadmapHeading}
              </h3>
              <div className="mt-6 space-y-0">
                {content.futureGoals.map((group, index) => (
                  <div
                    key={group.title}
                    className="relative border-l border-amber-200 pb-6 pl-6 last:border-transparent last:pb-0"
                  >
                    <span className="absolute -left-[6px] top-1 h-3 w-3 rounded-full border-2 border-white bg-amber-600 ring-1 ring-amber-200" />
                    <p className="uppercase text-amber-800 text-sm font-semibold tracking-wide leading-5">
                      {content.phaseLabel} 0{index + 1}
                    </p>
                    <h4 className="mt-1 text-slate-950 text-lg font-semibold tracking-normal leading-snug">
                      {group.title}
                    </h4>
                    <ul className="mt-3 space-y-2">
                      {group.items.map((item) => (
                        <li key={item} className="flex gap-2 text-sm leading-6 text-slate-700">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600"
                            aria-hidden="true"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>
      <section
        id="capabilities"
        className="bg-linear-to-br from-white to-[#f1f2f6] border-y border-slate-200 bg-white"
      >
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-white/75 px-4 py-2 uppercase text-teal-800 before:h-2 before:w-2 before:shrink-0 before:self-center before:align-middle before:rounded-full before:bg-current before:content-[''] text-sm font-semibold tracking-wide leading-5">
                {content.servicesBadge}
              </p>
              <h2 className="mt-3 max-w-3xl text-slate-950 text-2xl sm:text-3xl font-semibold tracking-tight! leading-snug">
                {content.servicesHeading}
              </h2>
            </div>
            <span className="text-sm font-semibold text-slate-600 tracking-normal">
              {content.servicesAudience}
            </span>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {content.serviceGroups.map((group, index) => (
              <article
                key={group.title}
                className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#9fcbb5] hover:shadow-md sm:p-6"
              >
                <div
                  className={`absolute inset-x-0 top-0 h-1 bg-linear-to-r ${a.serviceAccents[index]}`}
                />
                <p className="font-mono text-[#137c63] tabular-nums text-base font-normal tracking-normal leading-6 sm:leading-7">
                  0{index + 1} / {content.solutionsLabel.toUpperCase()}
                </p>
                <h3 className="mt-4 text-slate-950 text-xl sm:text-2xl font-semibold tracking-tight! leading-snug">
                  {group.title}
                </h3>
                <ul className="mt-5 space-y-3">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-7 text-slate-700"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
