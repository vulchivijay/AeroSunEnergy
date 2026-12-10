'use client'

import Script from 'next/script'
import { useEffect, useState } from 'react'
import { useLocale } from '@/lib/LocaleContext'

const TRACKING_COOKIE_KEY = 'aerosun_cookie_consent'

export default function ConsentAwareTracking({
  gtmId,
  googleAdsId,
  gaMeasurementId,
}: {
  gtmId?: string
  googleAdsId?: string
  gaMeasurementId?: string
}) {
  const { t } = useLocale()
  const adsTagIds = Array.from(new Set([
    ...(googleAdsId ? [googleAdsId] : []),
    ...t.componentData.consentAwareTracking.adsTagIds,
  ]))
  const [hasConsent, setHasConsent] = useState(false)

  useEffect(() => {
    try {
      window.localStorage.removeItem(TRACKING_COOKIE_KEY)
    } catch (error) {
      console.error('Unable to clear tracking consent for this page load.', error)
    }

    const syncConsent = () => {
      setHasConsent(window.localStorage.getItem(TRACKING_COOKIE_KEY) === 'accepted')
    }

    const handleConsentChange = (event: Event) => {
      const choice = (event as CustomEvent<{ choice?: string }>).detail?.choice
      setHasConsent(choice === 'accepted')
    }

    window.addEventListener('aerosun-cookie-consent', handleConsentChange)
    window.addEventListener('storage', syncConsent)

    return () => {
      window.removeEventListener('aerosun-cookie-consent', handleConsentChange)
      window.removeEventListener('storage', syncConsent)
    }
  }, [])

  if (!hasConsent) return null

  const gtagId = googleAdsId || gaMeasurementId || adsTagIds[0]

  return (
    <>
      {gtmId && (
        <>
          <Script id="google-tag-manager-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
            `}
          </Script>
          <Script
            id="google-tag-manager"
            src={`https://www.googletagmanager.com/gtm.js?id=${gtmId}`}
            strategy="afterInteractive"
          />
        </>
      )}
      <Script id="google-gtag-config" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          gtag('js', new Date());
          ${gaMeasurementId ? `gtag('config', ${JSON.stringify(gaMeasurementId)}${gtmId ? ', { send_page_view: false }' : ''});` : ''}
          ${adsTagIds.map((id) => `gtag('config', ${JSON.stringify(id)});`).join('\n')}
        `}
      </Script>
      <Script
        id="google-gtag"
        src={`https://www.googletagmanager.com/gtag/js?id=${gtagId}`}
        strategy="afterInteractive"
      />
    </>
  )
}
