'use client'

import { ArrowUpRight, MessageCircle } from 'lucide-react'
import { useLocale } from '@/lib/LocaleContext'

export default function WhatsAppChatButton() {
  const { t } = useLocale()
  const footer = t.footer
  const phoneNumber = footer.phoneHref.replace(/\D/g, '')
  const message = encodeURIComponent(footer.whatsappGreeting)
  const href = `https://wa.me/${phoneNumber}?text=${message}`

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={footer.whatsappCta}
      className="group inline-flex h-14 w-14 items-center justify-center rounded-full border border-indigo-100 bg-white p-1 text-left shadow-[0_12px_35px_-12px_rgba(49,46,129,0.32)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_16px_40px_-12px_rgba(49,46,129,0.4)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-700 sm:h-auto sm:w-auto sm:gap-3 sm:rounded-2xl sm:p-2 sm:pr-3"
    >
      <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-indigo-600 to-violet-800 text-white shadow-sm sm:rounded-xl">
        <svg
          className="whatsapp-square-trace pointer-events-none"
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="whatsapp-square-gradient"
              gradientUnits="userSpaceOnUse"
              x1="4"
              y1="4"
              x2="60"
              y2="60"
            >
              <stop stopColor="#FF3B30" />
              <stop offset=".17" stopColor="#FF9500" />
              <stop offset=".34" stopColor="#FFCC00" />
              <stop offset=".5" stopColor="#34C759" />
              <stop offset=".67" stopColor="#00C7BE" />
              <stop offset=".83" stopColor="#007AFF" />
              <stop offset="1" stopColor="#AF52DE" />
            </linearGradient>
          </defs>
          <rect
            x="4"
            y="4"
            width="56"
            height="56"
            rx="12"
            pathLength="100"
            stroke="url(#whatsapp-square-gradient)"
            strokeWidth="2.5"
            strokeDasharray="30 70"
            strokeLinecap="round"
          />
        </svg>
        <MessageCircle
          className="whatsapp-chat-icon relative z-10 h-6 w-6"
          strokeWidth={2.2}
          aria-hidden="true"
        />
        <span
          className="absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#FF9933]"
          aria-hidden="true"
        />
      </span>
      <span className="hidden min-w-0 flex-col sm:flex">
        <span className="text-[10px] font-semibold uppercase leading-4 tracking-[0.14em] text-indigo-800">
          AeroSun Energy
        </span>
        <span className="text-sm font-bold leading-5 text-slate-900">{footer.whatsappCta}</span>
      </span>
      <span className="ml-1 hidden h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-50 text-violet-800 transition group-hover:bg-violet-100 sm:flex">
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </span>
    </a>
  )
}
