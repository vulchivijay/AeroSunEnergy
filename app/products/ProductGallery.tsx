'use client'

import Image from 'next/image'
import { ChevronLeft, ChevronRight, Image as ImageIcon, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { getProductImageSource } from './productImageSource'

export type ProductGalleryImage = {
  src: string
  alt: string
}

type ProductGalleryProps = {
  productName: string
  images: ProductGalleryImage[]
  labels: {
    comingSoon: string
    galleryLabel: string
    openGallery: string
    previousImage: string
    nextImage: string
    closeGallery: string
  }
}

export default function ProductGallery({ productName, images, labels }: ProductGalleryProps) {
  const slides: Array<ProductGalleryImage | undefined> =
    images.length > 0 ? images : [undefined, undefined, undefined]
  const [activeIndex, setActiveIndex] = useState(0)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const modalRef = useRef<HTMLDivElement>(null)

  const showPrevious = () => {
    setActiveIndex((index) => (index - 1 + slides.length) % slides.length)
  }

  const showNext = () => {
    setActiveIndex((index) => (index + 1) % slides.length)
  }

  useEffect(() => {
    if (!isModalOpen) return

    const previousFocus =
      document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousOverflow = document.body.style.overflow
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsModalOpen(false)
      if (event.key === 'ArrowLeft') {
        setActiveIndex((index) => (index - 1 + slides.length) % slides.length)
      }
      if (event.key === 'ArrowRight') {
        setActiveIndex((index) => (index + 1) % slides.length)
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    modalRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      previousFocus?.focus()
    }
  }, [isModalOpen, slides.length])

  const renderSlide = (inModal: boolean) => {
    const slide = slides[activeIndex]

    if (!slide) {
      return (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-linear-to-br from-white via-slate-50 to-slate-200 text-slate-500">
          <div className="flex h-20 w-20 items-center justify-center rounded-full border border-slate-200 bg-white/80 shadow-sm">
            <ImageIcon className="h-9 w-9" aria-hidden="true" />
          </div>
          <span className="rounded-full border border-slate-200 bg-white/90 px-5 py-2 text-sm font-semibold shadow-sm">
            {labels.comingSoon}
          </span>
          {slides.length > 1 && (
            <span className="text-xs font-medium tracking-wide text-slate-400">
              {activeIndex + 1} / {slides.length}
            </span>
          )}
        </div>
      )
    }

    return (
      <Image
        src={getProductImageSource(slide.src)}
        alt={slide.alt || productName}
        fill
        sizes={inModal ? '100vw' : '(max-width: 1024px) 100vw, 55vw'}
        className={`object-contain transition-transform duration-300 ${
          inModal ? '' : 'group-hover:scale-105'
        }`}
        unoptimized
      />
    )
  }

  const renderControls = (inModal: boolean) => (
    <>
      {slides.length > 1 && (
        <>
          <button
            type="button"
            aria-label={labels.previousImage}
            onClick={showPrevious}
            className={`absolute left-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-white/90 text-slate-900 shadow-md transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
              inModal ? 'sm:left-6' : ''
            }`}
          >
            <ChevronLeft className="h-6 w-6" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label={labels.nextImage}
            onClick={showNext}
            className={`absolute right-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-white/90 text-slate-900 shadow-md transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
              inModal ? 'sm:right-6' : ''
            }`}
          >
            <ChevronRight className="h-6 w-6" aria-hidden="true" />
          </button>
        </>
      )}
      {slides.length > 1 && (
        <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full bg-slate-950/55 px-3 py-2">
          {slides.map((slide, index) => (
            <button
              key={slide ? `${slide.src}-${index}` : `placeholder-${index}`}
              type="button"
              aria-label={`${productName}, image ${index + 1}`}
              aria-pressed={index === activeIndex}
              onClick={() => setActiveIndex(index)}
              className={`h-2.5 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                index === activeIndex ? 'w-7 bg-white' : 'w-2.5 bg-white/60 hover:bg-white'
              }`}
            />
          ))}
        </div>
      )}
    </>
  )

  return (
    <>
      <section aria-label={`${productName} ${labels.galleryLabel}`} className="w-full">
        <div className="relative aspect-square overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-sm">
          <button
            type="button"
            aria-label={labels.openGallery}
            onClick={() => setIsModalOpen(true)}
            className="group absolute inset-0 cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-teal-700"
          >
            {renderSlide(false)}
          </button>
          {renderControls(false)}
        </div>
      </section>

      {isModalOpen && (
        <div
          ref={modalRef}
          role="dialog"
          aria-modal="true"
          aria-label={`${productName} ${labels.galleryLabel}`}
          tabIndex={-1}
          onClick={(event) => {
            if (event.target === event.currentTarget) setIsModalOpen(false)
          }}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/95 p-4 outline-none sm:p-8"
        >
          <button
            type="button"
            aria-label={labels.closeGallery}
            onClick={() => setIsModalOpen(false)}
            className="absolute right-4 top-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-slate-900 shadow-lg transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-6 sm:top-6"
          >
            <X className="h-6 w-6" aria-hidden="true" />
          </button>
          <div className="relative h-[86vh] max-h-[900px] w-full max-w-7xl overflow-hidden rounded-2xl bg-slate-100">
            <div className="group absolute inset-0">{renderSlide(true)}</div>
            {renderControls(true)}
          </div>
        </div>
      )}
    </>
  )
}
