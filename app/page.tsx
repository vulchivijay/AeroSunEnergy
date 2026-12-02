import type { Metadata } from 'next';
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

const homeTitle = 'Solar Panel Installation & Renewable Energy Solutions | AeroSun Energy';
const homeDescription =
  'Discover reliable rooftop solar, on-grid, off-grid, wind and hybrid energy solutions with AeroSun Energy. Get expert installation, affordable solar systems and PM Surya Ghar subsidy assistance.';

export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description: homeDescription,
  openGraph: {
    title: homeTitle,
    description: homeDescription,
    url: 'https://aerosunenergy.in',
    siteName: 'AeroSun Energy',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: 'https://aerosunenergy.in/images/og-image.webp',
        width: 1200,
        height: 630,
        alt: 'AeroSun Energy renewable energy solutions',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: homeTitle,
    description: homeDescription,
    images: ['https://aerosunenergy.in/images/og-image.webp'],
  },
};

export default async function Home() {
  const t = await getRequestTranslations()

  return (
    <main>
      <SchemeBanner t={t} />
      <TrustRibbon leadingContent={<HomeStatsRibbon t={t} />} />
      <HomeSolarOfferingsSections t={t} />
      <HomeTrustAndRecognitionSections t={t} />
      <HomeHeroSections t={t} />
      <HomeSolarStorySections t={t} />
      <HomeEvidenceSections t={t} />
      <HomeFinancialCalculators />
      <HomeWindEnergySections t={t} />
      <HomeHybridEnergySection t={t} />
      <HomeBrandsSection t={t} />
    </main>
  )
}
