import { Info } from 'lucide-react'
import type { ReactNode } from 'react'

export function EnergyDevelopmentNotice({
  children,
  variant = 'banner',
}: {
  children: ReactNode
  variant?: 'banner' | 'inline'
}) {
  const content = (
    <div
      className={`flex items-center gap-3 text-sm tracking-normal leading-5 sm:leading-6 ${
        variant === 'inline'
          ? 'inline-flex max-w-4xl rounded-lg border border-indigo-200 bg-indigo-50 px-2 py-1 text-slate-800 shadow-sm'
          : 'mx-auto max-w-7xl'
      }`}
    >
      <span
        className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-indigo-100 text-indigo-800"
        aria-hidden="true"
      >
        <Info className="h-4.5 w-4.5" strokeWidth={2.2} />
      </span>
      <p>{children}</p>
    </div>
  )

  if (variant === 'inline') {
    return (
      <div role="note" className="mt-4 hidden">
        {content}
      </div>
    )
  }

  return (
    <div
      role="note"
      className="hidden border-b border-indigo-200 bg-indigo-50 px-4 py-3 text-slate-800 sm:px-6 lg:px-10"
    >
      {content}
    </div>
  )
}
