'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  ReactNode,
} from 'react'
import { useRouter } from 'next/navigation'
import en from '@/public/locales/en/index.json'
import { mergeLocaleData } from '@/lib/localeData'
import {
  loadLocaleProjects,
  mergeLocaleProjects,
  type LocalizedProjectCategory,
} from '@/lib/localeProjects'

export type Locale = 'en' | 'hi' | 'te' | 'ta' | 'kn' | 'ml'

const LOCALE_STORAGE_KEY = 'locale'
const LOCALE_CHANGE_EVENT = 'aerosun-locale-change'

const localeIndexLoaders: Record<Exclude<Locale, 'en'>, () => Promise<unknown>> = {
  hi: () => import('@/public/locales/hi/index.json').then((module) => module.default),
  te: () => import('@/public/locales/te/index.json').then((module) => module.default),
  ta: () => import('@/public/locales/ta/index.json').then((module) => module.default),
  kn: () => import('@/public/locales/kn/index.json').then((module) => module.default),
  ml: () => import('@/public/locales/ml/index.json').then((module) => module.default),
}

async function loadLocaleTranslations(locale: Exclude<Locale, 'en'>) {
  const [localized, projects] = await Promise.all([
    localeIndexLoaders[locale](),
    loadLocaleProjects(locale),
  ])
  return mergeLocaleProjects(localized, projects)
}

const localeLoaders: Record<Exclude<Locale, 'en'>, () => Promise<unknown>> = {
  hi: () => loadLocaleTranslations('hi'),
  te: () => loadLocaleTranslations('te'),
  ta: () => loadLocaleTranslations('ta'),
  kn: () => loadLocaleTranslations('kn'),
  ml: () => loadLocaleTranslations('ml'),
}

const conceptLocaleLoaders: Record<Locale, () => Promise<LocaleConceptFile>> = {
  en: () =>
    import('@/public/locales/en/basic-electrical-concepts.json').then((module) => module.default),
  hi: () =>
    import('@/public/locales/hi/basic-electrical-concepts.json').then((module) => module.default),
  te: () =>
    import('@/public/locales/te/basic-electrical-concepts.json').then((module) => module.default),
  ta: () =>
    import('@/public/locales/ta/basic-electrical-concepts.json').then((module) => module.default),
  kn: () =>
    import('@/public/locales/kn/basic-electrical-concepts.json').then((module) => module.default),
  ml: () =>
    import('@/public/locales/ml/basic-electrical-concepts.json').then((module) => module.default),
}

export function isLocale(value: string): value is Locale {
  return (
    value === 'en' ||
    value === 'hi' ||
    value === 'te' ||
    value === 'ta' ||
    value === 'kn' ||
    value === 'ml'
  )
}

function getLocalStorageLocale(): Locale | undefined {
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY)
    return saved && isLocale(saved) ? saved : undefined
  } catch {
    return undefined
  }
}

function getCookieLocale(): Locale | undefined {
  const saved = document.cookie
    .split(';')
    .map((cookie) => cookie.trim())
    .find((cookie) => cookie.startsWith(`${LOCALE_STORAGE_KEY}=`))
    ?.slice(LOCALE_STORAGE_KEY.length + 1)

  return saved && isLocale(saved) ? saved : undefined
}

function getStoredLocale(): Locale {
  return getLocalStorageLocale() ?? getCookieLocale() ?? 'en'
}

function getBrowserLocale(): Locale {
  if (typeof navigator === 'undefined') return 'en'

  const candidates = [...(navigator.languages ?? []), navigator.language]
  for (const candidate of candidates) {
    const language = candidate?.toLowerCase().split(/[-_]/)[0]
    if (language && isLocale(language)) return language
  }
  return 'en'
}

function getBrowserLanguage() {
  return navigator.language
}

function getServerBrowserLanguage() {
  return 'en'
}

function subscribeToBrowserLanguage(callback: () => void) {
  window.addEventListener('languagechange', callback)
  return () => window.removeEventListener('languagechange', callback)
}

export type BrowserLocation = {
  latitude: number
  longitude: number
  accuracy: number
}

function saveLocaleCookie(locale: Locale) {
  const secure = window.location.protocol === 'https:' ? '; Secure' : ''
  document.cookie = `${LOCALE_STORAGE_KEY}=${locale}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`
}

function subscribeToLocale(callback: () => void) {
  window.addEventListener('storage', callback)
  window.addEventListener(LOCALE_CHANGE_EVENT, callback)

  return () => {
    window.removeEventListener('storage', callback)
    window.removeEventListener(LOCALE_CHANGE_EVENT, callback)
  }
}

export type ComponentContent = {
  purpose?: string
  working?: string
  types?: string[]
  applications?: string[]
  benefits?: string[]
  components?: string[]
}

export type ConceptComponent = {
  name: string
  category?: string
  image?: string
  content?: ComponentContent
}

export type BasicConceptMeta = {
  title?: string
  description?: string
  keywords?: string[]
  canonical?: string
}

export type ConceptCollection = {
  title: string
  description: string
  meta?: BasicConceptMeta
  components: ConceptComponent[]
}

type LocaleConceptFile = {
  basic_electrical_concepts?: ConceptCollection
  electrical_concepts?: ConceptCollection
}

export type Translations = typeof en & {
  projectsPage: typeof en.projectsPage & {
    projectCategories?: LocalizedProjectCategory[]
  }
}

export async function getBasicElectricalConceptData(locale: Locale): Promise<ConceptCollection> {
  const localeFile = await conceptLocaleLoaders[locale]()
  let collection = localeFile.basic_electrical_concepts ?? localeFile.electrical_concepts

  if (!collection && locale !== 'en') {
    const fallbackFile = await conceptLocaleLoaders.en()
    collection = fallbackFile.basic_electrical_concepts ?? fallbackFile.electrical_concepts
  }

  if (!collection) {
    throw new Error(
      `Missing basic electrical concepts data for locale "${locale}" and English fallback`,
    )
  }

  return collection
}

interface LocaleContextValue {
  locale: Locale
  setLocale: (l: Locale) => void
  browserLanguage: string
  location: BrowserLocation | null
  locationError: string | null
  requestLocation: () => void
  t: Translations
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: 'en',
  setLocale: () => {},
  browserLanguage: 'en',
  location: null,
  locationError: null,
  requestLocation: () => {},
  t: en,
})

export function LocaleProvider({ children }: { children: ReactNode }) {
  const router = useRouter()
  const locale = useSyncExternalStore<Locale>(subscribeToLocale, getStoredLocale, () => 'en')
  const [localizedTranslations, setLocalizedTranslations] = useState<{
    locale: Locale
    translations: Translations
  } | null>(null)
  const browserLanguage = useSyncExternalStore(
    subscribeToBrowserLanguage,
    getBrowserLanguage,
    getServerBrowserLanguage,
  )
  const [location, setLocation] = useState<BrowserLocation | null>(null)
  const [locationError, setLocationError] = useState<string | null>(null)

  useEffect(() => {
    const preferredLocale = getLocalStorageLocale()
    const cookieLocale = getCookieLocale()
    if (preferredLocale && preferredLocale !== cookieLocale) {
      saveLocaleCookie(preferredLocale)
      router.refresh()
    }
  }, [router])

  useEffect(() => {
    if (getLocalStorageLocale() || getCookieLocale()) return
    const detectedLocale = getBrowserLocale()
    if (detectedLocale !== 'en') {
      try {
        window.localStorage.setItem(LOCALE_STORAGE_KEY, detectedLocale)
      } catch {
        console.error(`Unable to save locale preference "${detectedLocale}".`)
      }
      saveLocaleCookie(detectedLocale)
      window.dispatchEvent(new Event(LOCALE_CHANGE_EVENT))
      router.refresh()
    }
  }, [router])

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  useEffect(() => {
    if (locale === 'en') return

    let cancelled = false
    void localeLoaders[locale]()
      .then((localized) => {
        if (!cancelled) {
          setLocalizedTranslations({
            locale,
            translations: mergeLocaleData(en, localized),
          })
        }
      })
      .catch((error: unknown) => {
        if (cancelled) return
        console.error(`Unable to load translations for locale "${locale}".`, error)
        setLocalizedTranslations(null)
      })

    return () => {
      cancelled = true
    }
  }, [locale])

  const setLocale = useCallback(
    (l: Locale) => {
      try {
        window.localStorage.setItem(LOCALE_STORAGE_KEY, l)
      } catch {
        console.error(`Unable to save locale preference "${l}".`)
      }
      saveLocaleCookie(l)
      window.dispatchEvent(new Event(LOCALE_CHANGE_EVENT))
      router.refresh()
    },
    [router],
  )

  const requestLocation = useCallback(() => {
    setLocationError(null)
    if (!('geolocation' in navigator)) {
      setLocationError('Geolocation is not supported by this browser.')
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
        })
      },
      (error) => {
        setLocationError(error.message || 'Unable to get your location.')
      },
      {
        enableHighAccuracy: false,
        timeout: 10000,
        maximumAge: 300000,
      },
    )
  }, [])

  const translations =
    locale === 'en'
      ? en
      : localizedTranslations?.locale === locale
        ? localizedTranslations.translations
        : en

  const contextValue = useMemo(
    () => ({
      locale,
      setLocale,
      browserLanguage,
      location,
      locationError,
      requestLocation,
      t: translations,
    }),
    [locale, setLocale, browserLanguage, location, locationError, requestLocation, translations],
  )

  return <LocaleContext.Provider value={contextValue}>{children}</LocaleContext.Provider>
}

export function useLocale() {
  return useContext(LocaleContext)
}
