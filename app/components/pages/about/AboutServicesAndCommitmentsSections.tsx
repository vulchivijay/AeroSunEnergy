import type { Translations } from '@/lib/LocaleContext'

export function AboutServicesAndCommitmentsSections({ t }: { t: Translations }) {
  const a = t.about

  const content = a.pageContent
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#f8f5ed] text-[#152b29]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 -top-24 h-72 w-72 rounded-full border border-amber-900/[0.08]"
        />
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
          <div className="relative mb-8 max-w-3xl">
            <p className="inline-flex w-fit items-center gap-2 rounded-full border border-amber-200 bg-white/80 px-4 py-2 uppercase text-amber-800 before:h-2 before:w-2 before:shrink-0 before:self-center before:align-middle before:rounded-full before:bg-current before:content-[''] text-sm font-semibold tracking-wide leading-5">
              {content.commitmentsBadge}
            </p>
            <h2 className="mt-4 text-[#102a36] text-3xl sm:text-4xl font-semibold tracking-tight! leading-tight">
              {content.commitmentsHeading}
            </h2>
          </div>
          <div className="relative grid gap-4 lg:grid-cols-[0.85fr_1.15fr]">
            {[
              { title: content.promiseGroupTitle, points: content.promisePoints },
              { title: content.missionGroupTitle, points: content.missionPoints },
            ].map((group, groupIndex) => (
              <article
                key={group.title}
                className={
                  groupIndex === 0
                    ? 'rounded-2xl bg-[#4a294b] p-6 text-white shadow-sm sm:p-8'
                    : 'rounded-2xl border border-emerald-100 bg-white p-6 text-slate-900 shadow-sm sm:p-8'
                }
              >
                <p
                  className={`font-mono text-sm font-bold tracking-[0.2em] ${groupIndex === 0 ? 'text-amber-200' : 'text-emerald-700'}`}
                >
                  0{groupIndex + 1}
                </p>
                <h3
                  className={`mt-4 text-xl sm:text-2xl font-semibold tracking-tight! leading-snug ${groupIndex === 0 ? 'text-white' : 'text-[#102a36]'}`}
                >
                  {group.title}
                </h3>
                <ul className="mt-5 space-y-0">
                  {group.points.map((point, index) => (
                    <li
                      key={point}
                      className={`flex gap-4 border-b py-4 last:border-0 ${groupIndex === 0 ? 'border-white/15' : 'border-slate-200'}`}
                    >
                      <span
                        className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg font-mono text-sm font-bold tabular-nums ${groupIndex === 0 ? 'bg-white/10 text-amber-200' : 'bg-violet-50 text-violet-700'}`}
                      >
                        0{index + 1}
                      </span>
                      <span
                        className={`text-sm leading-7 ${groupIndex === 0 ? 'text-white/80' : 'text-slate-700'}`}
                      >
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="relative mt-5 flex flex-col gap-5 border-l-2 border-amber-400 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <p className="uppercase text-[#a95600] text-sm font-semibold tracking-wide leading-5">
                {content.contactCalloutTitle}
              </p>
              <p className="mt-2 text-[#152b29] text-lg font-semibold tracking-normal leading-snug">
                {content.contactCalloutDescription}
              </p>
            </div>
            <a
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-violet-700 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-violet-800 tracking-normal"
            >
              {content.contactAction}{' '}
              <span aria-hidden="true" className="ml-2">
                &rarr;
              </span>
            </a>
          </div>
        </div>
      </section>
      <section className="bg-[#102a43] text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
          <div className="mb-8 max-w-3xl">
            <p className="inline-flex w-fit items-center gap-2 rounded-full border border-cyan-100/20 bg-white/10 px-4 py-2 uppercase text-cyan-100 before:h-2 before:w-2 before:shrink-0 before:self-center before:align-middle before:rounded-full before:bg-current before:content-[''] text-sm font-semibold tracking-wide leading-5">
              {content.workBadge}
            </p>
            <h2 className="mt-3 text-white text-2xl sm:text-3xl font-semibold tracking-tight! leading-snug">
              {content.workHeading}
            </h2>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            <article className="rounded-2xl border-t-4 border-sky-500 bg-white p-6 text-slate-900 shadow-sm sm:p-8">
              <p className="uppercase text-sky-800 text-sm font-semibold tracking-wide leading-5">
                {content.qualityHeading}
              </p>
              <div className="mt-5 divide-y divide-slate-200">
                {content.qualityPoints.map((point, index) => (
                  <div key={point} className="flex gap-4 py-3 first:pt-0 last:pb-0">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-sky-50 font-mono text-sm font-bold text-sky-800 tabular-nums">
                      0{index + 1}
                    </span>
                    <p className="text-slate-700 text-base font-normal tracking-normal leading-6 sm:leading-7">
                      {point}
                    </p>
                  </div>
                ))}
              </div>
            </article>
            <article className="rounded-2xl border-t-4 border-amber-400 bg-[#f8f5ed] p-6 text-slate-900 shadow-sm sm:p-8">
              <p className="uppercase text-amber-800 text-sm font-semibold tracking-wide leading-5">
                {content.ethicsHeading}
              </p>
              <div className="mt-5 divide-y divide-amber-900/10">
                {content.ethicsPoints.map((point, index) => (
                  <div key={point} className="flex gap-4 py-3 first:pt-0 last:pb-0">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-amber-100 font-mono text-sm font-bold text-amber-800 tabular-nums">
                      0{index + 1}
                    </span>
                    <p className="text-slate-700 text-base font-normal tracking-normal leading-6 sm:leading-7">
                      {point}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  )
}
