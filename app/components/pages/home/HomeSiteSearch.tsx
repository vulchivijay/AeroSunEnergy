'use client'

import { Search, X } from 'lucide-react'
import { useState } from 'react'
import { HomeSiteSearchModal } from './HomeSiteSearchModal'

export function HomeSiteSearch({ cx }: { cx: string | undefined }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls="home-site-search-popup"
        aria-haspopup="dialog"
        className="relative z-[10000] inline-flex min-h-6 items-center gap-2 rounded-b-2xl border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-800 shadow-2xl transition hover:border-emerald-700 hover:text-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
      >
        {isOpen ? (
          <X className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Search className="h-4 w-4" aria-hidden="true" />
        )}
        {isOpen ? 'Close search' : 'Search site'}
      </button>
      <HomeSiteSearchModal
        cx={cx}
        open={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </>
  )
}
