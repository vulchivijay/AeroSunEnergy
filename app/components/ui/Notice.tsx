import type { ReactNode } from 'react'
import { CircleAlert, TriangleAlert } from 'lucide-react'

const noticeStyles = {
  warning: {
    container: 'border-amber-400 bg-amber-100 text-amber-950 shadow-sm',
    accent: 'bg-amber-500',
    decoration: 'border-amber-300/50 bg-amber-200/30',
    iconFrame: 'rounded-2xl border border-amber-200 bg-white/85 text-amber-700 shadow-sm',
    icon: 'h-6 w-6',
    Icon: TriangleAlert,
  },
  danger: {
    container: 'border-rose-400 bg-rose-100 text-rose-950 shadow-sm',
    accent: 'bg-rose-600',
    decoration: 'border-rose-300/50 bg-rose-200/30',
    iconFrame: 'rounded-full bg-rose-700 text-white shadow-md shadow-rose-200',
    icon: 'h-6 w-6',
    Icon: CircleAlert,
  },
} as const

type NoticeProps = {
  variant: keyof typeof noticeStyles
  children: ReactNode
}

export function Notice({ variant, children }: NoticeProps) {
  const { container, accent, decoration, iconFrame, icon, Icon } = noticeStyles[variant]

  return (
    <div
      role="note"
      className={`relative flex items-start gap-2 overflow-hidden rounded-2xl border p-2 shadow-sm ${container}`}
    >
      <span className={`absolute inset-y-0 left-0 w-1.5 ${accent}`} aria-hidden="true" />
      <span
        className={`pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full border-8 ${decoration}`}
        aria-hidden="true"
      />
      <span className={`relative z-10 grid h-8 w-8 shrink-0 place-items-center ${iconFrame} ml-0.5`}>
        <Icon className={icon} aria-hidden="true" />
      </span>
      <div className="relative z-10 min-w-0 text-xs pr-16 leading-6 sm:leading-7">
        {children}
      </div>
    </div>
  )
}
