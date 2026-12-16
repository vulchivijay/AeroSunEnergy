'use client'

import type { ReactNode } from 'react'
import { useEffect, useId, useState } from 'react'
import { ChevronDown, ChevronUp, Landmark } from 'lucide-react'

const NOTICE_AUTO_COLLAPSE_DELAY_MS = 60 * 1000

type NoticeGroupProps = {
  children: ReactNode
  heading: string
  toggleOpen: string
  toggleClose: string
}

export function NoticeGroup({ children, heading, toggleOpen, toggleClose }: NoticeGroupProps) {
  const contentId = useId()
  const [isExpanded, setIsExpanded] = useState(true)

  useEffect(() => {
    if (!isExpanded) return

    const timeoutId = window.setTimeout(
      () => setIsExpanded(false),
      NOTICE_AUTO_COLLAPSE_DELAY_MS,
    )
    return () => window.clearTimeout(timeoutId)
  }, [isExpanded])

  return (
    <section
      aria-label="PM Solar Subsidy Scheme notices"
      className="mx-auto my-2 w-[calc(100%-1rem)] max-w-[88rem] rounded-[1.65rem] border-2 border-[#101d5a] bg-[#f7f9ff] p-1 text-slate-800 shadow-[0_12px_28px_rgba(15,23,42,0.18)] sm:w-[calc(100%-2rem)]"
    >
      <div className="relative flex min-h-16 items-center gap-3 overflow-hidden rounded-[1.35rem] border border-white/10 bg-[linear-gradient(110deg,#06143d_0%,#173b83_54%,#075985_100%)] px-4 py-2 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,transparent_54%,rgba(56,189,248,0.2)_54.2%,transparent_54.6%),linear-gradient(155deg,transparent_65%,rgba(147,197,253,0.18)_65.2%,transparent_65.6%)]" aria-hidden="true" />
        <div className="absolute inset-y-0 left-0 w-1.5 bg-[#ffb900]" aria-hidden="true" />
        <span className="relative ml-1 grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-amber-200/80 bg-[linear-gradient(145deg,#ffe68a,#fbbf24)] text-[#071b50] shadow-[0_3px_10px_rgba(0,0,0,0.22)]">
          <Landmark className="h-6 w-6" strokeWidth={2.2} aria-hidden="true" />
        </span>
        <span className="relative h-9 w-px bg-white/55" aria-hidden="true" />
        <span className="relative min-w-0 flex-1 truncate uppercase text-[#ffd24d] text-sm font-bold tracking-wide">
          {heading}
        </span>

        <button
          type="button"
          onClick={() => setIsExpanded((expanded) => !expanded)}
          aria-label={isExpanded ? toggleClose : toggleOpen}
          aria-expanded={isExpanded}
          aria-controls={contentId}
          className="relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-sky-300/70 bg-[#071b50]/70 text-white shadow-sm transition hover:border-amber-300 hover:bg-white/15 hover:text-amber-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
        >
          {isExpanded ? (
            <ChevronUp className="h-5 w-5" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>
      <div
        id={contentId}
        hidden={!isExpanded}
        className={`${isExpanded ? 'grid' : 'hidden'} w-full grid-cols-1 gap-3 rounded-b-[1.15rem] bg-[linear-gradient(135deg,#fff_0%,#f2f7ff_100%)] p-2 sm:gap-4 sm:p-3 lg:grid-cols-2`}
      >
        {children}
      </div>
    </section>
  )
}
