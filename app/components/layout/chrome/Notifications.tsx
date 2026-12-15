'use client'

import { useEffect, useState } from 'react'
import { useLocale } from '@/lib/LocaleContext'
import { Notice } from '@/app/components/ui/Notice'
import { NoticeGroup } from '@/app/components/ui/NoticeGroup'
import { ChevronDown, ChevronUp, Megaphone } from 'lucide-react'

const NOTIFICATION_AUTO_COLLAPSE_DELAY_MS = 60 * 1000

export default function Notifications() {
  const { t } = useLocale()
  const { text: notificationText, highlight: notificationBoldText, tail: notificationEndText } = t.notifications
  const [isExpanded, setIsExpanded] = useState(true)

  useEffect(() => {
    if (!isExpanded) return

    const timeoutId = window.setTimeout(
      () => setIsExpanded(false),
      NOTIFICATION_AUTO_COLLAPSE_DELAY_MS,
    )
    return () => window.clearTimeout(timeoutId)
  }, [isExpanded])

  return (
    <>
      <div className="hidden bg-[linear-gradient(135deg,rgba(23,37,84,0.96),rgba(49,46,129,0.92),rgba(15,23,42,0.98))] p-2 text-slate-800 shadow-sm broder border-b border-slate-600 sm:block">
        <div className="relative mx-auto flex w-full items-center gap-2 overflow-hidden bg-[linear-gradient(135deg,rgba(23,37,84,0.96),rgba(49,46,129,0.92),rgba(15,23,42,0.98))] text-white shadow-sm">
          <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-amber-300 via-sky-400 to-violet-500" aria-hidden="true" />
          <div className="ml-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-950/80 text-white shadow-sm">
            <Megaphone className="h-4 w-4" aria-hidden="true" />
          </div>

          <div id="site-notification-content" hidden={!isExpanded} className="min-w-0 flex-1 py-1">
            <div className="mb-1 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-white shadow-sm" aria-hidden="true" />
              <span className="uppercase text-white text-xs tracking-wide leading-5">
                {t.notifications.badge}
              </span>
            </div>
            <p className="text-white text-xs leading-5">
              {notificationText}
              <span className="underline underline-offset-4 text-[#ffb321]">{notificationBoldText}</span>
              {notificationEndText}
            </p>
          </div>

          {!isExpanded && (
            <span className="min-w-0 flex-1 truncate uppercase text-[#F59E0B] text-xs font-semibold tracking-wide leading-5">
              {t.notifications.badge}
            </span>
          )}

          <button
            type="button"
            onClick={() => setIsExpanded((expanded) => !expanded)}
            aria-label={isExpanded ? t.notifications.toggleClose : t.notifications.toggleOpen}
            aria-expanded={isExpanded}
            aria-controls="site-notification-content"
            className="mr-2 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-700 text-white transition hover:border-amber-300/60 hover:bg-white/10 hover:text-amber-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
          >
            {isExpanded ? (
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
      <NoticeGroup
        heading={t.notifications.badge}
        toggleOpen={t.home.schemeNotices.toggleOpen}
        toggleClose={t.home.schemeNotices.toggleClose}
      >
        <Notice variant="warning">
          <p>
            {t.home.schemeNotices.allocation.before}
            <strong>{t.home.schemeNotices.allocation.emphasis}</strong>
            {t.home.schemeNotices.allocation.after}
          </p>
        </Notice>
        <Notice variant="danger">
          <p>
            {t.home.schemeNotices.installation.before}
            <strong>{t.home.schemeNotices.installation.emphasis}</strong>
            {t.home.schemeNotices.installation.after}
          </p>
        </Notice>
      </NoticeGroup>
    </>
  )
}
