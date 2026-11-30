import { getRequestTranslations } from '@/lib/serverLocale';
import TirupatiEnergySection from '@/app/components/ui/TirupatiEnergySection';
import { HybridEnergyHeroSections } from '@/app/components/pages/hybrid-energy/HybridEnergyHeroSections';
import { HybridEnergyCategoriesSections } from '@/app/components/pages/hybrid-energy/HybridEnergyCategoriesSections';
import { HybridEnergySolutionsAndServicesSections } from '@/app/components/pages/hybrid-energy/HybridEnergySolutionsAndServicesSections';
import { HybridEnergyApplicationsAndPrioritiesSections } from '@/app/components/pages/hybrid-energy/HybridEnergyApplicationsAndPrioritiesSections';
import { EnergyDevelopmentNotice } from '@/app/components/ui/EnergyDevelopmentNotice';
import { ScrollReveal } from '@/app/components/ui/ScrollReveal';

export default async function HybridEnergyPage() {
  const t = await getRequestTranslations()

  return (
    <main className="overflow-hidden bg-white text-slate-900">
      <ScrollReveal><EnergyDevelopmentNotice>{t.home.hybrid.notice}</EnergyDevelopmentNotice></ScrollReveal>
      <ScrollReveal><HybridEnergyHeroSections t={t} /></ScrollReveal>

      {/* <SharedHeroSlider slides={hybridSlidesLocalized} ariaLabel={hybridPage.labels.sliderAriaLabel} /> */}

      <ScrollReveal><HybridEnergyCategoriesSections t={t} /></ScrollReveal>

      <ScrollReveal><HybridEnergySolutionsAndServicesSections t={t} /></ScrollReveal>

      <ScrollReveal><HybridEnergyApplicationsAndPrioritiesSections t={t} /></ScrollReveal>
      <ScrollReveal><TirupatiEnergySection /></ScrollReveal>
    </main>
  )
}
