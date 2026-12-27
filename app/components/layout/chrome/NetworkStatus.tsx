'use client'

import { useEffect, useState } from 'react'
import { useLocale } from '@/lib/LocaleContext'
import { RefreshCw, WifiOff } from 'lucide-react'

export default function NetworkStatus() {
  const { t } = useLocale()
  const content = t.systemUi.networkStatus
  const [isOffline, setIsOffline] = useState(false)
  const [hasMounted, setHasMounted] = useState(false)
  const [retryMessage, setRetryMessage] = useState('')

  useEffect(() => {
    const updateConnection = () => {
      setIsOffline(!navigator.onLine)
      setHasMounted(true)
    }

    updateConnection()
    window.addEventListener('online', updateConnection)
    window.addEventListener('offline', updateConnection)

    return () => {
      window.removeEventListener('online', updateConnection)
      window.removeEventListener('offline', updateConnection)
    }
  }, [])

  if (!hasMounted || !isOffline) return null

  function retry() {
    if (navigator.onLine) {
      window.location.reload()
      return
    }

    setRetryMessage(content.retryOffline)
  }

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={content.accessibilityLabel}
      className="relative z-[70] flex flex-wrap items-center justify-center gap-x-3 gap-y-2 border-b border-[#f5c76a]/20 bg-[#ff6900] px-2 py-1 text-center text-sm text-white"
    >
      <WifiOff className="h-4 w-4 shrink-0 text-[#ffffff]" aria-hidden="true" />
      <p className="text-sm font-normal tracking-normal leading-5">{content.offlineMessage}</p>
      <button
        type="button"
        onClick={retry}
        className="inline-flex min-h-9 items-center gap-2 px-2 py-1 text-sm underline underline-offset-2 tracking-normal leading-5 text-[#ffffff] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffffff]"
      >
        <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
        {content.retry}
      </button>
      {retryMessage && (
        <span className="sr-only" aria-live="polite">
          {retryMessage}
        </span>
      )}
    </div>
  )
}
