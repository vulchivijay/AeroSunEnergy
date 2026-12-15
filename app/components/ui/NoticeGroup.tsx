'use client'

import type { ReactNode } from 'react'
import { useEffect, useId, useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

const NOTICE_AUTO_COLLAPSE_DELAY_MS = 2 * 60 * 1000

type NoticeGroupProps = {
  children: ReactNode
  toggleOpen: string
  toggleClose: string
}

export function NoticeGroup({ children, toggleOpen, toggleClose }: NoticeGroupProps) {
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
    <section aria-label="PM Solar Subsidy Scheme notices">
      <div className="flex justify-end px-4 pt-3">
        <button
          type="button"
          onClick={() => setIsExpanded((expanded) => !expanded)}
          aria-label={isExpanded ? toggleClose : toggleOpen}
          aria-expanded={isExpanded}
          aria-controls={contentId}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/50 text-white transition hover:border-amber-300/60 hover:bg-white/10 hover:text-amber-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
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
        className={`${isExpanded ? 'grid' : 'hidden'} w-full grid-cols-1 gap-4 p-4 pt-2 lg:grid-cols-2`}
      >
        {children}
      </div>
    </section>
  )
}
