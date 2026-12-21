import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import type { Translations } from '@/lib/LocaleContext'

export function SolarStructuringLinkSection({
  content,
}: {
  content: Translations['solarStructuringPage']['discoveryLink']
}) {
  return (
    <div className="mt-10 mx-auto max-w-7xl flex flex-col gap-5 rounded-2xl bg-[#0b4327] p-6 text-white shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-8">
      <div className="max-w-3xl">
        <h2 className="text-xl font-semibold tracking-tight! sm:text-2xl">{content.title}</h2>
        <p className="mt-2 text-base leading-6 text-white/80 sm:text-base">{content.description}</p>
      </div>
      <Link
        href="/solar-structuring"
        prefetch={false}
        className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-amber-300 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-amber-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-200"
      >
        {content.label}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </div>
  )
}
