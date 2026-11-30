import { getRequestTranslations } from '@/lib/serverLocale';
import TirupatiEnergySection from '@/app/components/ui/TirupatiEnergySection';
import { SolarHeroSections } from '@/app/components/pages/solar-energy/SolarHeroSections';
import { SolarOfferingsSections } from '@/app/components/pages/solar-energy/SolarOfferingsSections';
import { SolarSystemTypesSections } from '@/app/components/pages/solar-energy/SolarSystemTypesSections';
import { SolarSubsidySections } from '@/app/components/pages/solar-energy/SolarSubsidySections';
import { SolarComparisonAndMeasurementSections } from '@/app/components/pages/solar-energy/SolarComparisonAndMeasurementSections';
import { ScrollReveal } from '@/app/components/ui/ScrollReveal';

export default async function SolarEnergyPage() {
  const t = await getRequestTranslations()

  return (
    <main className="overflow-hidden bg-white text-slate-900">
      <ScrollReveal><SolarHeroSections t={t} /></ScrollReveal>

      {/* <SharedHeroSlider slides={solarSlidesLocalized} ariaLabel={solarPage.hero.eyebrow} /> */}

      <ScrollReveal><SolarOfferingsSections t={t} /></ScrollReveal>

      <ScrollReveal><SolarSystemTypesSections t={t} /></ScrollReveal>

      <ScrollReveal><SolarSubsidySections t={t} /></ScrollReveal>

      <ScrollReveal><SolarComparisonAndMeasurementSections t={t} /></ScrollReveal>
      <ScrollReveal><TirupatiEnergySection background="first" /></ScrollReveal>
    </main>
  )
}
