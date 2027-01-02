import enProjects from '@/public/locales/en/projects.json'
import { mergeLocaleData } from '@/lib/localeData'

export type LocalizedProjectCategory = {
  [
    Key in keyof (typeof enProjects.projectCategories)[number]
  ]: (typeof enProjects.projectCategories)[number][Key]
}

export type LocaleProjectData = {
  projectCategories: LocalizedProjectCategory[]
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

export function mergeLocaleProjects(localized: unknown, projects: LocaleProjectData): unknown {
  if (!isRecord(localized) || !isRecord(localized.projectsPage)) {
    throw new Error('Locale data is missing the projects page.')
  }

  return {
    ...localized,
    projectsPage: {
      ...localized.projectsPage,
      projectCategories: projects.projectCategories,
    },
  }
}

type ProjectLocale = 'hi' | 'te' | 'ta' | 'kn' | 'ml'

const projectLocaleLoaders: Record<ProjectLocale, () => Promise<unknown>> = {
  hi: () => import('@/public/locales/hi/projects.json').then((module) => module.default),
  te: () => import('@/public/locales/te/projects.json').then((module) => module.default),
  ta: () => import('@/public/locales/ta/projects.json').then((module) => module.default),
  kn: () => import('@/public/locales/kn/projects.json').then((module) => module.default),
  ml: () => import('@/public/locales/ml/projects.json').then((module) => module.default),
}

export async function loadLocaleProjects(locale: ProjectLocale): Promise<LocaleProjectData> {
  const localized = await projectLocaleLoaders[locale]()
  return mergeLocaleData(enProjects, localized)
}
