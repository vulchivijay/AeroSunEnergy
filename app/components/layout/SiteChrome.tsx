'use client'

import type { ReactNode } from 'react'
import dynamic from 'next/dynamic'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { LocaleProvider } from '@/lib/LocaleContext'
import en from '@/public/locales/en/index.json'
import ProductionProtector from './chrome/ProductionProtector'
import ConsentAwareTracking from './chrome/ConsentAwareTracking'
import ToastProvider from './chrome/ToastProvider'
import NetworkStatus from './chrome/NetworkStatus'
import Navbar from './chrome/SiteNavbar'
import Footer from './chrome/SiteFooter'
import BackToTop from './chrome/BackToTop'
import WhatsAppChatButton from './chrome/WhatsAppChatButton'
import GovernmentSchemeDisclaimer from './chrome/GovernmentSchemeDisclaimer'

const DeferredOverlays = dynamic(() => import('./DeferredOverlays'), {
  ssr: false,
  loading: () => null,
})

function DeferredOverlayLoader() {
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => setIsReady(true), 1000)
    return () => window.clearTimeout(timer)
  }, [])

  return isReady ? <DeferredOverlays /> : null
}

export default function SiteChrome({
  children,
  gtmId,
  googleAdsId,
  gaMeasurementId,
}: {
  children: ReactNode
  gtmId?: string
  googleAdsId?: string
  gaMeasurementId?: string
}) {
  const pathname = usePathname() ?? ''
  const isDashboardRoute = pathname === '/auth/dashboard' || pathname.startsWith('/auth/dashboard/')

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <>
      {process.env.NODE_ENV === 'production' ? <ProductionProtector /> : null}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(en.componentData.jsonLdSchema) }}
      />
      <ConsentAwareTracking
        gtmId={gtmId}
        googleAdsId={googleAdsId}
        gaMeasurementId={gaMeasurementId}
      />
      <LocaleProvider>
        <ToastProvider>
          <NetworkStatus />
          <DeferredOverlayLoader />
          {!isDashboardRoute && (
            <>
              <GovernmentSchemeDisclaimer />
              <Navbar />
            </>
          )}
          <div id="main-content" tabIndex={-1} className="scroll-mt-32 outline-none">
            {children}
          </div>
          {!isDashboardRoute && <Footer />}
          <div className="fixed bottom-5 left-5 z-50">
            <BackToTop />
          </div>
          <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
            {!isDashboardRoute && <WhatsAppChatButton />}
          </div>
        </ToastProvider>
      </LocaleProvider>
    </>
  )
}
