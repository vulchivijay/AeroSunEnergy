import type { ReactNode } from 'react'
import { Landmark } from 'lucide-react'

type NoticeGroupProps = {
  children: ReactNode
  heading: string
}

export function NoticeGroup({ children, heading }: NoticeGroupProps) {
  return (
    <section
      aria-label="PM Solar Subsidy Scheme notices"
      className="my-2 bg-[#f7f9ff] text-slate-800 shadow-[0_12px_28px_rgba(15,23,42,0.18)]"
    >
      <div className="relative flex min-h-16 items-center gap-3 overflow-hidden bg-[linear-gradient(110deg,#06143d_0%,#173b83_54%,#075985_100%)] px-4 py-2 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,transparent_54%,rgba(56,189,248,0.2)_54.2%,transparent_54.6%),linear-gradient(155deg,transparent_65%,rgba(147,197,253,0.18)_65.2%,transparent_65.6%)]"
          aria-hidden="true"
        />
        <div className="absolute inset-y-0 left-0 w-1.5 bg-[#ffb900]" aria-hidden="true" />
        <span className="relative ml-1 grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-amber-200/80 bg-[linear-gradient(145deg,#ffe68a,#fbbf24)] text-[#071b50] shadow-[0_3px_10px_rgba(0,0,0,0.22)]">
          <Landmark className="h-6 w-6" strokeWidth={2.2} aria-hidden="true" />
        </span>
        <span className="relative h-9 w-px bg-white/55" aria-hidden="true" />
        <span className="relative min-w-0 flex-1 truncate uppercase text-[#ffd24d] text-sm font-bold tracking-wide">
          {heading}
        </span>
      </div>
      <div className="grid w-full grid-cols-1 gap-3 rounded-b-[1.15rem] bg-[linear-gradient(135deg,#fff_0%,#f2f7ff_100%)] p-2 sm:gap-4 sm:p-3">
        {children}
      </div>
    </section>
  )
}
