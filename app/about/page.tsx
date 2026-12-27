import { getRequestTranslations } from '@/lib/serverLocale'
import { AboutSubpagesNavigation } from '@/app/components/pages/about/AboutSubpagesNavigation'
import { AboutHeroSections } from '@/app/components/pages/about/AboutHeroSections'
import {
  AboutGovernanceSection,
  AboutStorySection,
} from '@/app/components/pages/about/AboutStoryAndGovernanceSections'
import {
  AboutCompanyStrengthsSection,
  AboutLeadershipSection,
} from '@/app/components/pages/about/AboutLeadershipAndStrengthsSections'
import { AboutRoadmapSections } from '@/app/components/pages/about/AboutRoadmapSections'
import { AboutServicesAndCommitmentsSections } from '@/app/components/pages/about/AboutServicesAndCommitmentsSections'
import { AboutWorkAndImpactSections } from '@/app/components/pages/about/AboutWorkAndImpactSections'

export default async function AboutPage() {
  const t = await getRequestTranslations()

  return (
    <main className="overflow-hidden bg-white text-slate-900">
      <AboutHeroSections t={t} />
      <AboutLeadershipSection t={t} />
      <AboutStorySection t={t} />
      <AboutGovernanceSection t={t} />
      <AboutCompanyStrengthsSection t={t} />
      <AboutRoadmapSections t={t} />
      <AboutServicesAndCommitmentsSections t={t} />
      <AboutWorkAndImpactSections t={t} />
      <AboutSubpagesNavigation t={t} />
    </main>
  )
}
