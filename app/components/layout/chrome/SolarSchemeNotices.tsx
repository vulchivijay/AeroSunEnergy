'use client'

import { useLocale } from '@/lib/LocaleContext'
import { Notice, NoticeGroup } from '@/app/components/ui'

export default function SolarSchemeNotices() {
  const { t } = useLocale()

  return (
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
  )
}
