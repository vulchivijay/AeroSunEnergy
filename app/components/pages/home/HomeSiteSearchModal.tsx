'use client'

import Script from 'next/script'
import { X } from 'lucide-react'
import { useEffect, useRef } from 'react'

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

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const applySearchStyles = () => {
      dialog
        .querySelectorAll('.gsc-results-wrapper-visible')
        .forEach((results) => results.classList.add(...googleResultsUtilities))
      dialog
        .querySelectorAll('.gsc-modal-background-image')
        .forEach((overlay) => overlay.classList.add(...googleOverlayUtilities))
    }

    const observer = new MutationObserver(applySearchStyles)
    observer.observe(dialog, {
      attributes: true,
      attributeFilter: ['class'],
      childList: true,
      subtree: true,
    })
    applySearchStyles()

    return () => observer.disconnect()
  }, [])

  return (
    <>
      {cx && (
        <Script
          src={`https://cse.google.com/cse.js?cx=${cx}`}
          strategy="afterInteractive"
        />
      )}
      <dialog
        ref={dialogRef}
        id="home-site-search-popup"
        aria-labelledby="home-site-search-heading"
        onClose={onClose}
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
            onClick={() => dialogRef.current?.close()}
            aria-label="Close site search"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-slate-600 transition hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        {cx ? (
          <div className="gcse-search" />
        ) : (
          <p className="text-sm text-slate-600">
            Site search is temporarily unavailable. Please try again later.
          </p>
        )}
      </dialog>
    </>
  )
}
