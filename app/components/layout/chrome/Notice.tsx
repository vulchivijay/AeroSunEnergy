import type { ReactNode } from 'react'
import { ChevronRight, CircleAlert, TriangleAlert } from 'lucide-react'

const noticeStyles = {
  warning: {
    container: 'border-amber-300 bg-[linear-gradient(115deg,#fff1bc_0%,#fff9e6_72%,#fff0b6_100%)] text-slate-950 shadow-[0_6px_16px_rgba(217,119,6,0.12)]',
    accent: 'bg-[#ffb900]',
    decoration: 'border-amber-300/50 bg-amber-200/30',
    iconFrame: 'text-[#10245f]',
    icon: 'h-10 w-10',
    Icon: TriangleAlert,
  },
  danger: {
    container: 'border-pink-300 bg-[linear-gradient(115deg,#ffe5ef_0%,#fff0f6_72%,#ffd9e8_100%)] text-slate-950 shadow-[0_6px_16px_rgba(190,24,93,0.12)]',
    accent: 'bg-[#f4143c]',
    decoration: 'border-pink-300/50 bg-pink-200/30',
    iconFrame: 'text-white',
    icon: 'h-10 w-10',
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
      className={`relative flex min-h-32 items-center gap-3 overflow-hidden rounded-[1.4rem] border p-4 pl-5 sm:gap-5 sm:p-5 sm:pl-6 ${container}`}
    >
      <span
        className={`absolute inset-y-0 left-0 w-14 sm:w-16 ${accent}`}
        style={{ clipPath: 'ellipse(100% 78% at 0% 50%)' }}
        aria-hidden="true"
      />
      <span
        className={`pointer-events-none absolute -bottom-16 -right-10 h-32 w-32 rounded-full border-8 ${decoration}`}
        aria-hidden="true"
      />
      <span className={`relative z-10 grid h-12 w-12 shrink-0 place-items-center ${iconFrame}`}>
        <Icon className={icon} strokeWidth={2.2} aria-hidden="true" />
      </span>
      <div className="relative z-10 min-w-0 flex-1 text-sm leading-6 sm:text-base sm:leading-7">
        {children}
      </div>
      <span className={`relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full ${variant === 'warning' ? 'bg-amber-300/50 text-[#10245f]' : 'bg-pink-300/50 text-[#10245f]'}`} aria-hidden="true">
        <ChevronRight className="h-6 w-6" strokeWidth={2.5} />
      </span>
    </div>
  )
}
