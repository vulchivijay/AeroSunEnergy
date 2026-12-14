import { ArrowUpRight, MessageSquareQuote } from "lucide-react";
import Link from "next/link";
import type { ApprovedCustomerReview } from "@/lib/customerReviews";
import type { Translations } from "@/lib/LocaleContext";

type EvidenceContent = Translations["home"]["trustSections"]["evidence"];

export default function ProjectEvidenceSection({
  content,
  review,
  reviewUnavailable,
}: {
  content: EvidenceContent;
  review: ApprovedCustomerReview | null;
  reviewUnavailable: boolean;
}) {
  return (
    <section
      className="bg-gradient-to-br from-white to-[#f1f2f6] px-4 py-14 sm:px-6 lg:px-10 lg:py-18"
      aria-labelledby="testimonials-title"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="before:inline-block before:h-2 before:w-2 before:shrink-0 before:self-center before:align-middle before:rounded-full before:bg-current before:content-[''] inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 uppercase text-violet-800 text-xs font-semibold tracking-wide leading-5">
              {content.eyebrow}
            </p>
            <h2
              id="testimonials-title"
              className="mt-3 text-slate-950 text-2xl sm:text-3xl font-semibold !tracking-tight leading-snug"
            >
              {content.title}
            </h2>
          </div>
          <p className="max-w-3xl text-black text-sm sm:text-base font-normal tracking-normal leading-6 sm:leading-7 lg:pb-1">
            {content.description}
          </p>
        </div>

        {review ? (
          <article className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
            <MessageSquareQuote className="h-8 w-8 text-violet-800" aria-hidden="true" />
            <blockquote className="mt-5 max-w-5xl text-lg font-semibold leading-8 text-slate-950 sm:text-2xl sm:leading-10">
              “{review.quote}”
            </blockquote>
            <div className="mt-7 border-t border-slate-200 pt-5">
              <p className="text-base font-bold text-slate-950">{review.name}</p>
              <p className="mt-1 text-sm text-slate-600">{review.location}</p>
            </div>
          </article>
        ) : null}

        <div className="mt-5 flex flex-col gap-4 rounded-xl border border-amber-300 bg-amber-50/80 p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-3xl text-amber-950 text-sm sm:text-base font-normal tracking-normal leading-6 sm:leading-7">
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
  );
}
