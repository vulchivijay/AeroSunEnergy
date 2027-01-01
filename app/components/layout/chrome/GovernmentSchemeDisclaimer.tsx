'use client'

import { useLocale } from '@/lib/LocaleContext'

export default function GovernmentSchemeDisclaimer() {
  const { t } = useLocale()

  return (
    <aside
      role="note"
      aria-label="AeroSun Energy independence disclaimer"
      className="relative z-[80] border-b-2 border-amber-400 bg-[#fff4cc] px-4 py-2 text-slate-950 shadow-sm"
    >
      <p className="text-[14px] font-medium leading-5 lg:text-center">
        {t.governmentSchemeDisclaimer}
      </p>
    </aside>
  )
}
