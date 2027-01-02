import { cookies } from 'next/headers'
import en from '@/public/locales/en/index.json'
import enProducts from '@/public/locales/en/products.json'
import { mergeLocaleData } from '@/lib/localeData'
import type { Translations } from '@/lib/LocaleContext'
import { loadLocaleProjects, mergeLocaleProjects } from '@/lib/localeProjects'

type Locale = 'en' | 'hi' | 'te' | 'ta' | 'kn' | 'ml'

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

const productLocaleLoaders: Record<Locale, () => Promise<unknown>> = {
  en: () => import('@/public/locales/en/products.json').then((module) => module.default),
  hi: () => import('@/public/locales/hi/products.json').then((module) => module.default),
  te: () => import('@/public/locales/te/products.json').then((module) => module.default),
  ta: () => import('@/public/locales/ta/products.json').then((module) => module.default),
  kn: () => import('@/public/locales/kn/products.json').then((module) => module.default),
  ml: () => import('@/public/locales/ml/products.json').then((module) => module.default),
}

function isLocale(value: string | undefined): value is Locale {
  return (
    value === 'en' ||
    value === 'hi' ||
    value === 'te' ||
    value === 'ta' ||
    value === 'kn' ||
    value === 'ml'
  )
}

export async function getRequestTranslations(): Promise<Translations> {
  const localeValue = (await cookies()).get('locale')?.value
  if (!isLocale(localeValue) || localeValue === 'en') return en

  const localized = await localeLoaders[localeValue]()
  return mergeLocaleData(en, localized)
}

export async function getRequestProductsCatalog(): Promise<typeof enProducts> {
  const localeValue = (await cookies()).get('locale')?.value
  const locale: Locale = isLocale(localeValue) ? localeValue : 'en'
  if (locale === 'en') return enProducts

  const localized = await productLocaleLoaders[locale]()
  return mergeLocaleData(enProducts, localized)
}
