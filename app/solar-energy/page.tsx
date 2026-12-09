import { getRequestTranslations } from '@/lib/serverLocale';
import RenewableEnergySection from '@/app/components/ui/RenewableEnergySection';
import { SolarHeroSections } from '@/app/components/pages/solar-energy/SolarHeroSections';
import { SolarOfferingsSections } from '@/app/components/pages/solar-energy/SolarOfferingsSections';
import { SolarSystemTypesSections } from '@/app/components/pages/solar-energy/SolarSystemTypesSections';
import { SolarSubsidySections } from '@/app/components/pages/solar-energy/SolarSubsidySections';
import { SolarComparisonAndMeasurementSections } from '@/app/components/pages/solar-energy/SolarComparisonAndMeasurementSections';
import { SolarStructuringLinkSection } from '@/app/components/pages/solar-structuring/SolarStructuringLinkSection'
import { SolarSolutionsNavigation } from '@/app/components/pages/solar-energy/SolarSolutionsNavigation'

export default async function SolarEnergyPage() {
  const t = await getRequestTranslations()

  return (
    <main className="overflow-hidden bg-white text-slate-900">
      <SolarHeroSections t={t} />
      {/* <SharedHeroSlider slides={solarSlidesLocalized} ariaLabel={solarPage.hero.eyebrow} /> */}
      <SolarSolutionsNavigation solutions={t.solarSolutions} labels={t.solarSolutionsUi} />
      <SolarOfferingsSections t={t} />
      <SolarSystemTypesSections t={t} />
      <SolarSubsidySections t={t} />
      <SolarComparisonAndMeasurementSections t={t} />
      <RenewableEnergySection background="first" />
      <SolarStructuringLinkSection content={t.solarStructuringPage.discoveryLink} />
    </main>
  )
}
