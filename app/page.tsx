import type { Metadata } from 'next';
import { pageSeoMetadata } from '@/lib/seoMetadata'
import { getRequestTranslations } from '@/lib/serverLocale';
import { SchemeBanner } from '@/app/components/pages/home/SchemeBanner';
import { HomeStatsRibbon } from '@/app/components/pages/home/HomeStatsRibbon';
import { HomeSolarOfferingsSections } from '@/app/components/pages/home/HomeSolarOfferingsSections';
import { HomeTrustAndRecognitionSections } from '@/app/components/pages/home/HomeTrustAndRecognitionSections';
import { HomeSolarStorySections } from '@/app/components/pages/home/HomeSolarStorySections';
import { HomeEvidenceSections } from '@/app/components/pages/home/HomeEvidenceSections';
import { HomeFinancialCalculators } from '@/app/components/pages/home/HomeFinancialCalculators';
import { HomeWindEnergySections } from '@/app/components/pages/home/HomeWindEnergySections';
import { HomeBrandsSection } from '@/app/components/pages/home/HomeBrandsSection';
import { HomeHybridEnergySection } from '@/app/components/pages/home/HomeHybridEnergySection';
import { HomeHeroSections } from './components/pages/home/HomeHeroSections';
import { TrustRibbon } from '@/app/components/ui/TrustRibbon';

export const metadata: Metadata = pageSeoMetadata.home;
export const revalidate = 0;

export default async function Home() {
  const t = await getRequestTranslations()
  const googleCustomSearchCx = process.env._GOOGLE_CUSTOM_SEARCH_CX?.trim()

  if (!googleCustomSearchCx) {
    console.error(
      'Homepage site search is disabled: configure _GOOGLE_CUSTOM_SEARCH_CX in the server environment to enable it.'
    )
  }

  return (
    <main>
      <div id="home-hero-section" className="relative">
        <SchemeBanner t={t} cx={googleCustomSearchCx} />
        <HomeHeroSections t={t} />
      </div>
      <TrustRibbon leadingContent={<HomeStatsRibbon t={t} />} />
      <HomeSolarOfferingsSections t={t} />
      <HomeTrustAndRecognitionSections t={t} />
      <HomeSolarStorySections t={t} />
      <HomeEvidenceSections t={t} />
      <HomeFinancialCalculators />
      <HomeWindEnergySections t={t} />
      <HomeHybridEnergySection t={t} />
      <HomeBrandsSection t={t} />
    </main>
  )
}
