import { getRequestTranslations } from '@/lib/serverLocale';
import { WindEnergyHeroSections } from '@/app/components/pages/wind-energy/WindEnergyHeroSections';
import { WindEnergyOverviewSections } from '@/app/components/pages/wind-energy/WindEnergyOverviewSections';
import { WindEnergyElectricalSections } from '@/app/components/pages/wind-energy/WindEnergyElectricalSections';
import { WindEnergyCapacitySections } from '@/app/components/pages/wind-energy/WindEnergyCapacitySections';
import { WindEnergyServicesSections } from '@/app/components/pages/wind-energy/WindEnergyServicesSections';
import { EnergyDevelopmentNotice } from '@/app/components/ui/EnergyDevelopmentNotice';
import { ScrollReveal } from '@/app/components/ui/ScrollReveal';

export default async function WindEnergyPage() {
  const t = await getRequestTranslations()

  return (
    <main className="overflow-hidden bg-white text-slate-900">
      <ScrollReveal><EnergyDevelopmentNotice>{t.home.wind.notice}</EnergyDevelopmentNotice></ScrollReveal>
      <ScrollReveal><WindEnergyHeroSections t={t} /></ScrollReveal>

      {/* <SharedHeroSlider slides={windSlidesLocalized} ariaLabel={windPage.labels.sliderAriaLabel} interval={5200} /> */}

      <ScrollReveal><WindEnergyOverviewSections t={t} /></ScrollReveal>

      <ScrollReveal><WindEnergyElectricalSections t={t} /></ScrollReveal>

      <ScrollReveal><WindEnergyCapacitySections t={t} /></ScrollReveal>

      <ScrollReveal><WindEnergyServicesSections t={t} /></ScrollReveal>
    </main>
  )
}
