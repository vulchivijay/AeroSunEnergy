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
      className="bg-[linear-gradient(135deg,rgba(23,37,84,0.96),rgba(49,46,129,0.92),rgba(15,23,42,0.98))] px-2 py-1 text-slate-800 shadow-sm border-b border-slate-600"
    >
      <div className="relative mx-auto flex w-full items-center gap-2 overflow-hidden bg-[linear-gradient(135deg,rgba(23,37,84,0.96),rgba(49,46,129,0.92),rgba(15,23,42,0.98))] text-white shadow-sm">
        <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-amber-300 via-sky-400 to-violet-500" aria-hidden="true" />
        <span className="ml-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-950/80 text-white shadow-sm">
          <Landmark className="h-4 w-4" aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1 truncate uppercase text-[#F59E0B] text-[12px] font-semibold tracking-wide leading-5">
          {heading}
        </span>

        <button
          type="button"
          onClick={() => setIsExpanded((expanded) => !expanded)}
          aria-label={isExpanded ? toggleClose : toggleOpen}
          aria-expanded={isExpanded}
          aria-controls={contentId}
          className="mr-2 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-700 text-white transition hover:border-amber-300/60 hover:bg-white/10 hover:text-amber-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
        >
          {isExpanded ? (
            <ChevronUp className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>
      <div
        id={contentId}
        hidden={!isExpanded}
        className={`${isExpanded ? 'grid' : 'hidden'} w-full grid-cols-1 gap-4 p-4 lg:grid-cols-2`}
      >
        {children}
      </div>
    </section>
  )
}
