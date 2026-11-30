import { getRequestTranslations } from '@/lib/serverLocale';
import { AboutHeroSections } from '@/app/components/pages/about/AboutHeroSections';
import { AboutStoryAndGovernanceSections } from '@/app/components/pages/about/AboutStoryAndGovernanceSections';
import { AboutLeadershipAndStrengthsSections } from '@/app/components/pages/about/AboutLeadershipAndStrengthsSections';
import { AboutRoadmapSections } from '@/app/components/pages/about/AboutRoadmapSections';
import { AboutServicesAndCommitmentsSections } from '@/app/components/pages/about/AboutServicesAndCommitmentsSections';
import { AboutWorkAndImpactSections } from '@/app/components/pages/about/AboutWorkAndImpactSections';
import { ScrollReveal } from '@/app/components/ui/ScrollReveal';

export default async function AboutPage() {
  const t = await getRequestTranslations()

  return (
    <main className="overflow-hidden bg-white text-slate-900">
      <ScrollReveal><AboutHeroSections t={t} /></ScrollReveal>
      <ScrollReveal><AboutStoryAndGovernanceSections t={t} /></ScrollReveal>
      <ScrollReveal><AboutLeadershipAndStrengthsSections t={t} /></ScrollReveal>
      <ScrollReveal><AboutRoadmapSections t={t} /></ScrollReveal>
      <ScrollReveal><AboutServicesAndCommitmentsSections t={t} /></ScrollReveal>
      <ScrollReveal><AboutWorkAndImpactSections t={t} /></ScrollReveal>
    </main>
  )
}
