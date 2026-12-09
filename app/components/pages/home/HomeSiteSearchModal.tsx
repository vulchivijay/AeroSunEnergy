'use client'

import { Search, X } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'

type SearchResult = {
  title: string
  link: string
  snippet: string
}

type SearchState = 'idle' | 'loading' | 'results' | 'empty' | 'error'

function isSearchResult(value: unknown): value is SearchResult {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false
  return (
    'title' in value &&
    typeof value.title === 'string' &&
    'link' in value &&
    typeof value.link === 'string' &&
    'snippet' in value &&
    typeof value.snippet === 'string'
  )
}

type HomeSiteSearchModalProps = {
  open: boolean
  onClose: () => void
}

export function HomeSiteSearchModal({
  open,
  onClose,
}: HomeSiteSearchModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const searchInputRef = useRef<HTMLInputElement>(null)
  const searchRequestRef = useRef<AbortController | null>(null)
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [searchState, setSearchState] = useState<SearchState>('idle')

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) {
      dialog.showModal()
      searchInputRef.current?.focus()
    }
    if (!open && dialog.open) dialog.close()
  }, [open])

  const abortSearch = () => {
    searchRequestRef.current?.abort()
    searchRequestRef.current = null
  }

  const closeDialog = () => {
    abortSearch()
    const dialog = dialogRef.current
    if (dialog?.open) dialog.close()
    onClose()
  }

  const handleSearch = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const normalizedQuery = query.trim()
    if (!normalizedQuery) {
      setSearchState('error')
      return
    }

    abortSearch()
    const controller = new AbortController()
    searchRequestRef.current = controller
    setResults([])
    setSearchState('loading')

    try {
      const response = await fetch('/api/site-search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: normalizedQuery }),
        signal: controller.signal,
      })
      const payload: unknown = await response.json()
      if (!response.ok) {
        throw new Error(`Site search returned HTTP ${response.status}.`)
      }
      if (
        typeof payload !== 'object' ||
        payload === null ||
        !('results' in payload) ||
        !Array.isArray(payload.results) ||
        !payload.results.every(isSearchResult)
      ) {
        throw new Error('Site search returned an invalid result.')
      }

      setResults(payload.results)
      setSearchState(payload.results.length > 0 ? 'results' : 'empty')
    } catch (error) {
      if (controller.signal.aborted) return
      console.error('Homepage search failed.', error)
      setSearchState('error')
    } finally {
      if (searchRequestRef.current === controller) searchRequestRef.current = null
    }
  }

  const handleClose = () => {
    abortSearch()
    onClose()
  }

  return (
    <>
      <dialog
        ref={dialogRef}
        id="home-site-search-popup"
        aria-labelledby="home-site-search-heading"
        onClose={handleClose}
        onCancel={handleClose}
        onClick={(event) => {
          const dialog = dialogRef.current
          if (!dialog) return

          const bounds = dialog.getBoundingClientRect()
          const clickedOutside =
            event.clientX < bounds.left ||
            event.clientX > bounds.right ||
            event.clientY < bounds.top ||
            event.clientY > bounds.bottom
          if (clickedOutside) dialog.close()
        }}
        className="fixed inset-0 z-[10001] m-0 h-dvh w-screen max-h-none max-w-none overflow-y-auto border-0 bg-white p-4 shadow-2xl backdrop:bg-slate-950/55 md:inset-auto md:left-1/2 md:top-1/2 md:h-auto md:max-h-[calc(100dvh-3rem)] md:w-[min(42rem,calc(100vw-2rem))] md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-2xl md:border md:border-slate-200 md:p-5"
      >
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2
            id="home-site-search-heading"
            className="text-xl font-semibold text-slate-950"
          >
            Search AeroSun Energy
          </h2>
          <button
            type="button"
            onClick={closeDialog}
            aria-label="Close site search"
            className="relative z-20 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-slate-600 transition hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <form onSubmit={handleSearch} className="flex items-center gap-2">
            <label htmlFor="home-site-search-query" className="sr-only">
              Search AeroSun Energy
            </label>
            <input
              ref={searchInputRef}
              id="home-site-search-query"
              type="search"
              required
              maxLength={120}
              placeholder="Search AeroSun Energy"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="min-h-12 min-w-0 flex-1 rounded-lg border border-slate-300 px-4 text-base text-slate-900 outline-none placeholder:text-slate-500 focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20"
            />
            <button
              type="submit"
              aria-label="Search Google"
              disabled={searchState === 'loading'}
              className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-lg bg-emerald-700 px-4 font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
            </button>
        </form>
        <div className="mt-4">
          {searchState === 'loading' && (
            <p role="status" className="text-sm text-slate-600">Searching…</p>
          )}
          {searchState === 'error' && (
            <p role="alert" className="text-sm text-red-700">
              Search is temporarily unavailable. Please try again.
            </p>
          )}
          {searchState === 'empty' && (
            <p role="status" className="text-sm text-slate-600">
              No results found. Try a different search.
            </p>
          )}
          {searchState === 'results' && (
            <ul
              aria-label="Search results"
              className="max-h-[55dvh] space-y-4 overflow-y-auto pr-2"
            >
              {results.map((result) => (
                <li key={result.link} className="border-b border-slate-200 pb-4 last:border-0">
                  <a
                    href={result.link}
                    className="font-semibold text-emerald-800 underline-offset-2 hover:underline"
                  >
                    {result.title}
                  </a>
                  {result.snippet && (
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {result.snippet}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </dialog>
    </>
  )
}
