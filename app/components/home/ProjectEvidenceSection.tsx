'use client'

import { useState } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight, MapPin, Quote } from 'lucide-react'
import Link from 'next/link'
import type { ApprovedCustomerReview } from '@/lib/customerReviews'
import type { Translations } from '@/lib/LocaleContext'

type EvidenceContent = Translations['home']['trustSections']['evidence']

export default function ProjectEvidenceSection({
  content,
  reviews,
  reviewUnavailable,
}: {
  content: EvidenceContent
  reviews: ApprovedCustomerReview[]
  reviewUnavailable: boolean
}) {
  const [startIndex, setStartIndex] = useState(0)
  const hasCarousel = reviews.length > 3
  const cards = hasCarousel
    ? Array.from({ length: 3 }, (_, offset) => reviews[(startIndex + offset) % reviews.length])
    : reviews.slice(0, 3)

  const showPrevious = () => {
    setStartIndex((current) => (current - 1 + reviews.length) % reviews.length)
  }

  const showNext = () => {
    setStartIndex((current) => (current + 1) % reviews.length)
  }

  return (
    <section
      className="bg-linear-to-br from-white to-[#f1f2f6] px-4 py-14 sm:px-6 lg:px-10 lg:py-18"
      aria-labelledby="testimonials-title"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-5">
          <div>
            <p className="before:inline-block before:h-2 before:w-2 before:shrink-0 before:self-center before:align-middle before:rounded-full before:bg-current before:content-[''] inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 uppercase text-violet-800 text-sm font-semibold tracking-wide leading-5">
              {content.eyebrow}
            </p>
            <h2
              id="testimonials-title"
              className="mt-3 text-slate-950 text-2xl sm:text-3xl font-semibold tracking-tight! leading-snug"
            >
              {content.title}
            </h2>
          </div>
          <p className="max-w-3xl text-black text-base font-normal tracking-normal leading-6 sm:leading-7 lg:pb-1 hidden">
            {content.description}
          </p>
        </div>

        {hasCarousel ? (
          <div
            className="mt-5 flex items-center justify-center gap-3"
            aria-label="Testimonial navigation"
          >
            <button
              type="button"
              onClick={showPrevious}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-800 shadow-sm transition hover:border-violet-400 hover:text-violet-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700"
              aria-label="Previous testimonials"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={showNext}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-800 shadow-sm transition hover:border-violet-400 hover:text-violet-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700"
              aria-label="Next testimonials"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        ) : null}

        {cards.length > 0 ? (
          <div className="mt-8 flex flex-wrap items-stretch justify-center gap-5">
            {cards.map((card, index) => (
              <article
                key={`${card.name}-${index}`}
                className={`relative isolate flex min-h-80 w-full flex-col items-center overflow-hidden rounded-[1.75rem] border px-6 py-8 text-center shadow-[0_18px_50px_-32px_rgba(15,23,42,0.45)] transition-transform duration-300 hover:-translate-y-1 sm:px-7 md:w-[calc((100%-2.5rem)/3)] md:max-w-[26rem] ${
                  index === 1
                    ? 'border-violet-300 bg-[#171b3d] text-white md:-translate-y-3 md:hover:-translate-y-4'
                    : 'border-slate-200 bg-white text-slate-950'
                }`}
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full blur-2xl ${
                    index === 1 ? 'bg-violet-400/25' : 'bg-amber-300/25'
                  }`}
                />
                <div
                  className={`relative flex h-12 w-12 items-center justify-center rounded-full ${
                    index === 1 ? 'bg-amber-300 text-slate-950' : 'bg-violet-100 text-violet-800'
                  }`}
                >
                  <Quote className="h-5 w-5" aria-hidden="true" />
                </div>

                <p
                  className={`mt-5 rounded-full px-3 py-1 text-[11px] font-bold uppercase leading-5 tracking-wide ${
                    index === 1 ? 'bg-white/10 text-amber-200' : 'bg-violet-50 text-violet-800'
                  }`}
                >
                  Approved customer
                </p>

                <blockquote
                  className={`mt-5 flex-1 text-base leading-7 sm:leading-8 ${
                    index === 1 ? 'text-white' : 'text-slate-800'
                  }`}
                >
                  “{card.quote}”
                </blockquote>

                <div
                  className={`mt-7 w-full border-t pt-5 ${
                    index === 1 ? 'border-white/15' : 'border-slate-200'
                  }`}
                >
                  <p
                    className={`text-base font-bold ${index === 1 ? 'text-amber-200' : 'text-slate-950'}`}
                  >
                    {card.name}
                  </p>
                  <p
                    className={`mt-1 inline-flex items-center gap-1 text-sm ${
                      index === 1 ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {card.location}
                  </p>
                </div>
              </article>
            ))}
          </div>
        ) : null}

        <div className="mt-5 flex flex-col gap-4 rounded-xl border border-amber-300 bg-amber-50/80 p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-3xl text-amber-950 text-base font-normal tracking-normal leading-6 sm:leading-7">
            {reviewUnavailable ? content.unavailable : content.note}
          </p>
          <Link
            href="/review"
            prefetch={false}
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#b45309] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#92400e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 tracking-normal"
          >
            {content.cta}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
