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
      className="group inline-flex items-center gap-3 rounded-2xl border border-emerald-100 bg-white p-2 pr-3 text-left shadow-[0_12px_35px_-12px_rgba(6,78,59,0.5)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_16px_40px_-12px_rgba(6,78,59,0.6)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#128C7E]"
    >
      <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#25D366] to-[#128C7E] text-white shadow-sm">
        <MessageCircle className="h-6 w-6" strokeWidth={2.2} aria-hidden="true" />
        <span className="absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#FF9933]" aria-hidden="true" />
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="text-[10px] font-semibold uppercase leading-4 tracking-[0.14em] text-emerald-800">
          AeroSun Energy
        </span>
        <span className="text-sm font-bold leading-5 text-slate-900">
          {footer.whatsappCta}
        </span>
      </span>
      <span className="ml-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-800 transition group-hover:bg-emerald-100">
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </span>
    </a>
  )
}
