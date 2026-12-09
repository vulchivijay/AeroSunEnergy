'use client'

import { X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

type GoogleCseWindow = Window & {
  __gcse?: {
    parsetags?: 'explicit' | 'onload'
  }
  google?: {
    search?: {
      cse?: {
        element?: {
          render?: (options: { div: string; tag: 'search' }) => void
        }
      }
    }
  }
}

let googleCseLoadPromise: Promise<void> | null = null

function loadGoogleCse(cx: string) {
  const cseWindow = window as GoogleCseWindow
  if (cseWindow.google?.search?.cse?.element?.render) {
    return Promise.resolve()
  }
  if (googleCseLoadPromise) return googleCseLoadPromise

  cseWindow.__gcse = { ...cseWindow.__gcse, parsetags: 'explicit' }

  let script = document.querySelector<HTMLScriptElement>(
    'script[data-aerosun-google-search]'
  )

  if (!script) {
    script = document.createElement('script')
    script.dataset.aerosunGoogleSearch = 'true'
    script.src = `https://cse.google.com/cse.js?cx=${cx}`
    script.async = true
  }

  googleCseLoadPromise = new Promise<void>((resolve, reject) => {
    script.addEventListener('load', () => resolve(), { once: true })
    script.addEventListener(
      'error',
      () => {
        script.remove()
        googleCseLoadPromise = null
        reject(new Error('Google Custom Search failed to load.'))
      },
      { once: true }
    )
    if (!script.isConnected) document.head.appendChild(script)
  })

  return googleCseLoadPromise
}

const googleResultsUtilities = [
  '!static',
  '!inset-auto',
  '!w-full',
  '!max-w-full',
  '!h-auto',
  '!max-h-none',
  '!overflow-visible',
] as const

const googleOverlayUtilities = ['!hidden'] as const

type HomeSiteSearchModalProps = {
  cx: string | undefined
  open: boolean
  onClose: () => void
}

export function HomeSiteSearchModal({
  cx,
  open,
  onClose,
}: HomeSiteSearchModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const searchRenderedRef = useRef(false)
  const [searchError, setSearchError] = useState(false)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  useEffect(() => {
    if (!open || !cx) return

    let cancelled = false

    loadGoogleCse(cx)
      .then(() => {
        if (cancelled) return

        const elementApi = (window as GoogleCseWindow).google?.search?.cse?.element
        if (!elementApi?.render) {
          throw new Error('Google Custom Search did not initialize.')
        }

        if (!searchRenderedRef.current) {
          elementApi.render({ div: 'home-google-search', tag: 'search' })
          searchRenderedRef.current = true
        }
        setSearchError(false)
      })
      .catch((error: unknown) => {
        console.error('Unable to initialize homepage search.', error)
        if (!cancelled) setSearchError(true)
      })

    return () => {
      cancelled = true
    }
  }, [open, cx])

  useEffect(() => {
    if (!open || !cx) return

    const dialog = dialogRef.current
    if (!dialog) return

    const applySearchStyles = (element: Element) => {
      if (element.matches('.gsc-results-wrapper-visible')) {
        element.classList.add(...googleResultsUtilities)
      }
      if (element.matches('.gsc-modal-background-image')) {
        element.classList.add(...googleOverlayUtilities)
      }
      element
        .querySelectorAll('.gsc-results-wrapper-visible')
        .forEach((results) => results.classList.add(...googleResultsUtilities))
      element
        .querySelectorAll('.gsc-modal-background-image')
        .forEach((overlay) => overlay.classList.add(...googleOverlayUtilities))
    }

    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'attributes' && mutation.target instanceof Element) {
          applySearchStyles(mutation.target)
        }
        mutation.addedNodes.forEach((node) => {
          if (node instanceof Element) applySearchStyles(node)
        })
      })
    })
    observer.observe(dialog, {
      attributes: true,
      attributeFilter: ['class'],
      childList: true,
      subtree: true,
    })
    applySearchStyles(dialog)

    return () => observer.disconnect()
  }, [open, cx])

  const closeDialog = () => {
    const dialog = dialogRef.current
    if (dialog?.open) dialog.close()
    onClose()
  }

  return (
    <>
      <dialog
        ref={dialogRef}
        id="home-site-search-popup"
        aria-labelledby="home-site-search-heading"
        onClose={onClose}
        onCancel={onClose}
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
        {cx ? (
          <>
            <div
              id="home-google-search"
              className="gcse-search"
              hidden={searchError}
            />
            {searchError && (
              <p role="status" className="text-sm text-slate-600">
                Site search could not be loaded. Please try again later.
              </p>
            )}
          </>
        ) : (
          <p className="text-sm text-slate-600">
            Site search is temporarily unavailable. Please try again later.
          </p>
        )}
      </dialog>
    </>
  )
}
