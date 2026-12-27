'use client'

import { useLocale } from '@/lib/LocaleContext'

export default function Loading() {
  const { t } = useLocale()
  const content = t.systemUi.pageLoader

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={content.accessibilityLabel}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-white/85 backdrop-blur-sm"
    >
      <div className="w-full max-w-md px-6">
        <div className="mb-6 flex items-center justify-between text-sm uppercase text-slate-600 font-semibold tracking-wide leading-5">
          <span>{content.loading}</span>
          <span className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="page-loader-spinner h-3.5 w-3.5 rounded-full border-2 border-[#20A44A]/30 border-t-[#20A44A]"
            />
            {content.route}
          </span>
        </div>

        <div className="page-loader-track relative h-1.5 overflow-hidden rounded-full bg-slate-200/80">
          <div className="page-loader-progress absolute inset-y-0 left-0 w-1/3 rounded-full bg-linear-to-r from-[#FF9933] via-white to-[#138808]" />
        </div>
      </div>
    </div>
  )
}
