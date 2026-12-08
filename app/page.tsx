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
import { HomeSiteSearch } from '@/app/components/pages/home/HomeSiteSearch'

export const metadata: Metadata = pageSeoMetadata.home;
export const revalidate = 0;

export default async function Home() {
  const t = await getRequestTranslations()
  const googleCustomSearchCx = process.env.__GOOGLE_CUSTOM_SEARCH_CX?.trim()

  if (!googleCustomSearchCx) {
    console.error(
      'Homepage site search is disabled: configure __GOOGLE_CUSTOM_SEARCH_CX in the server environment to enable it.'
    )
  }

  return (
    <main>
      <SchemeBanner t={t} />
      <TrustRibbon leadingContent={<HomeStatsRibbon t={t} />} />
      <HomeSolarOfferingsSections t={t} />
      <HomeTrustAndRecognitionSections t={t} />
      <div id="home-hero-section" className="relative">
        {googleCustomSearchCx && (
          <div className="sticky top-[5.5rem] z-[55] -mb-11 flex h-11 justify-end px-4 lg:top-32">
            <HomeSiteSearch cx={googleCustomSearchCx} />
          </div>
        )}
        <HomeHeroSections t={t} />
      </div>
      <HomeSolarStorySections t={t} />
      <HomeEvidenceSections t={t} />
      <HomeFinancialCalculators />
      <HomeWindEnergySections t={t} />
      <HomeHybridEnergySection t={t} />
      <HomeBrandsSection t={t} />
    </main>
  )
}
