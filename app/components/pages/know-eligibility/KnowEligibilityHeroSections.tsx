import type { Translations } from '@/lib/LocaleContext'

export function KnowEligibilityHeroSections({ t }: { t: Translations }) {
  const page = t.knowEligibilityPage

  const labels = page.labels
  return (
    <>
      <header className="relative isolate overflow-hidden border-b border-slate-700 bg-linear-to-br from-[#142f42] via-[#45306e] to-[#075e54] text-white shadow-sm backdrop-blur-2xl ring-1 ring-inset ring-white/10">
        <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_18%_90%,rgba(251,191,36,0.28),transparent_38%),radial-gradient(ellipse_at_88%_10%,rgba(45,212,191,0.3),transparent_34%)]" />
        <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle,rgba(255,255,255,0.36)_0.75px,transparent_0.75px)] [background-size:24px_24px] opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="pointer-events-none absolute -right-24 -top-36 z-0 h-[38rem] w-[38rem] rounded-full bg-linear-to-br from-amber-300/25 via-fuchsia-400/15 to-teal-300/25 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 top-[-5rem] z-0 h-[35rem] w-[35rem] rounded-full border border-emerald-100/25">
          <div className="absolute inset-10 rounded-full border border-emerald-100/15" />
          <div className="absolute inset-20 rounded-full border border-emerald-100/15" />
          <div className="absolute inset-32 rounded-full border border-emerald-100/15" />
        </div>
        <div className="relative z-10 mx-auto my-6 grid w-[calc(100%-2rem)] max-w-7xl items-center gap-10 rounded-xl border border-teal-100/25 bg-linear-to-br from-[#112e46]/95 via-[#462b74]/94 to-[#0d7669]/95 px-5 py-14 shadow-[0_24px_70px_rgba(4,14,30,0.34)] backdrop-blur-2xl ring-1 ring-inset ring-white/15 sm:px-8 sm:py-20 lg:my-8 lg:grid-cols-[1fr_auto] lg:px-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-100/20 bg-white/5 px-3 py-1.5 text-sm uppercase text-emerald-100 text-sm font-semibold tracking-wide leading-5">
              <span className="shrink-0 h-2 w-2 rounded-full bg-current shadow-sm" />
              {labels.badge}
            </div>
            <h1 className="mt-6 text-white text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight! leading-tight">
              {labels.heroTitle}
              <span className="mt-1 block text-emerald-300">{labels.heroTitleAccent}</span>
            </h1>
            <p className="mt-5 max-w-2xl text-slate-300 text-base font-normal tracking-normal leading-6 sm:leading-7">
              {labels.heroDescription}
            </p>
          </div>
          <div className="flex w-fit items-center gap-4 rounded-xl border border-teal-100/25 bg-linear-to-br from-[#0a5360]/75 via-[#18385e]/80 to-[#573072]/75 px-5 py-4 shadow-[0_12px_30px_rgba(3,14,30,0.22)] backdrop-blur">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-300/15 text-xl text-amber-200">
              ₹
            </span>
            <span className="text-xs leading-5 text-slate-300">
              {labels.subsidySnapshot}
              <strong className="block text-base font-bold text-white tracking-normal">
                {labels.subsidyAmount}
              </strong>
            </span>
          </div>
        </div>
        <div className="relative z-10 border-t border-slate-700">
          <div className="mx-auto flex max-w-7xl flex-wrap gap-x-8 gap-y-3 px-5 py-4 text-sm uppercase text-emerald-100/60 sm:px-8 lg:px-10 text-sm font-semibold tracking-wide leading-5">
            {labels.quickLinks.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </header>
    </>
  )
}
