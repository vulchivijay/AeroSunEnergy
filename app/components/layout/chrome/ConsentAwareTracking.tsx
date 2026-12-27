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
  const adsTagIds = Array.from(
    new Set([
      ...(googleAdsId ? [googleAdsId] : []),
      ...t.componentData.consentAwareTracking.adsTagIds,
    ]),
  )
  const [consent, setConsent] = useState<'loading' | 'accepted' | 'declined'>('loading')

  useEffect(() => {
    const syncConsent = () => {
      const savedConsent = window.localStorage.getItem(TRACKING_COOKIE_KEY)
      setConsent(
        savedConsent === 'accepted'
          ? 'accepted'
          : savedConsent === 'declined'
            ? 'declined'
            : 'loading',
      )
    }

    const handleConsentChange = (event: Event) => {
      const choice = (event as CustomEvent<{ choice?: string }>).detail?.choice
      setConsent(
        choice === 'accepted' ? 'accepted' : choice === 'declined' ? 'declined' : 'loading',
      )
    }

    syncConsent()
    window.addEventListener('aerosun-cookie-consent', handleConsentChange)
    window.addEventListener('storage', syncConsent)

    return () => {
      window.removeEventListener('aerosun-cookie-consent', handleConsentChange)
      window.removeEventListener('storage', syncConsent)
    }
  }, [])

  const gtagId = googleAdsId || gaMeasurementId || adsTagIds[0]
  const consentGranted = consent === 'accepted'

  return (
    <>
      {consent !== 'loading' && (
        <Script id="google-consent-mode" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            window.gtag = window.gtag || function gtag(){window.dataLayer.push(arguments);};
            window.gtag('consent', 'default', {
              ad_storage: ${consentGranted ? "'granted'" : "'denied'"},
              analytics_storage: ${consentGranted ? "'granted'" : "'denied'"},
              ad_user_data: ${consentGranted ? "'granted'" : "'denied'"},
              ad_personalization: ${consentGranted ? "'granted'" : "'denied'"},
              wait_for_update: 500
            });
          `}
        </Script>
      )}
      {consent !== 'accepted' ? null : (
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
              window.gtag = window.gtag || function gtag(){window.dataLayer.push(arguments);};
              window.gtag('js', new Date());
              ${gaMeasurementId ? `window.gtag('config', ${JSON.stringify(gaMeasurementId)}${gtmId ? ', { send_page_view: false }' : ''});` : ''}
              ${adsTagIds.map((id) => `window.gtag('config', ${JSON.stringify(id)});`).join('\n')}
            `}
          </Script>
          {gtagId && (
            <Script
              id="google-gtag"
              src={`https://www.googletagmanager.com/gtag/js?id=${gtagId}`}
              strategy="afterInteractive"
            />
          )}
        </>
      )}
    </>
  )
}
