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
import { HomeLocalServiceAreas } from '@/app/components/pages/home/HomeLocalServiceAreas';
import { HomeWindEnergySections } from '@/app/components/pages/home/HomeWindEnergySections';
import { HomeBrandsSection } from '@/app/components/pages/home/HomeBrandsSection';
import { HomeHybridEnergySection } from '@/app/components/pages/home/HomeHybridEnergySection';
import { HomeHeroSections } from './components/pages/home/HomeHeroSections';
import { TrustRibbon } from '@/app/components/ui/TrustRibbon';
import { getLatestApprovedCustomerReview } from '@/lib/customerReviews';
import Notifications from '@/app/components/layout/chrome/Notifications'

export const metadata: Metadata = pageSeoMetadata.home;
export const revalidate = 0;

export default async function Home() {
  const reviewResultPromise = getLatestApprovedCustomerReview()
    .then((review) => ({ review, unavailable: false as const }))
    .catch((error: unknown) => {
      console.error(
        'Homepage customer reviews could not be loaded.',
        error instanceof Error ? error.name : 'UNKNOWN',
      )
      return { review: null, unavailable: true as const }
    })
  const [t, reviewResult] = await Promise.all([
    getRequestTranslations(),
    reviewResultPromise,
  ])

  return (
    <main>
      <Notifications />
      <SchemeBanner t={t} />
      <TrustRibbon leadingContent={<HomeStatsRibbon t={t} />} />
      <HomeLocalServiceAreas t={t} />
      <HomeSolarOfferingsSections t={t} />
      <HomeTrustAndRecognitionSections t={t} />
      <HomeSolarStorySections t={t} />
      <HomeEvidenceSections
        t={t}
        review={reviewResult.review}
        reviewUnavailable={reviewResult.unavailable}
      />
      <HomeFinancialCalculators />
      <HomeHeroSections t={t} />
      <HomeWindEnergySections t={t} />
      <HomeHybridEnergySection t={t} />
      <HomeBrandsSection t={t} />
    </main>
  )
}
