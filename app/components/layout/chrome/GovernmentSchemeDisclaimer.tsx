'use client'

import { useLocale } from '@/lib/LocaleContext'

export default function GovernmentSchemeDisclaimer() {
  const { t } = useLocale()

  return (
    <aside className="border-y border-amber-200 bg-amber-50 px-4 py-2.5 text-slate-800">
      <p className="mx-auto max-w-7xl text-sm font-medium leading-6">
        {t.governmentSchemeDisclaimer}
      </p>
    </aside>
  )
}
