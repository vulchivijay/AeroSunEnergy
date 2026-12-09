import { getRequestTranslations } from '@/lib/serverLocale'
import { AboutSubpagesNavigation } from '@/app/components/pages/about/AboutSubpagesNavigation'
import { ResearchPageSections } from '@/app/components/pages/research/ResearchPageSections'

export default async function ResearchPage() {
  const t = await getRequestTranslations()

  return (
    <main className="overflow-hidden bg-white text-slate-900">
      <AboutSubpagesNavigation t={t} currentPage="researchDevelopment" />
      <ResearchPageSections t={t} />
    </main>
  )
}
