import type { Metadata } from 'next'
import { getRequestTranslations } from '@/lib/serverLocale'

const reportUrl = 'https://aerosunenergy.in/energy-savings-report'
const reportImageUrl = `${reportUrl}/opengraph-image.png`

export async function generateMetadata(): Promise<Metadata> {
  const content = (await getRequestTranslations()).energySavingsReport
  return {
    title: content.metaTitle,
    description: content.metaDescription,
    keywords: [
      "Free energy",
      "Free electricity",
      "Free solar quotation",
      "Free solar installation",
      "Free solar consultation",
      "Solar calculator",
      "Solar loan calculator",
      'energy savings report',
      'free energy savings report',
      'electricity bill analysis',
      'free electricity bill analysis',
      'personalized energy savings report',
      'renewable energy assessment',
      'free renewable energy assessment',
      'electricity savings report',
      'home energy savings report',
      'commercial energy savings report',
      'industrial energy savings report',
      'solar savings report',
      'solar energy savings estimate',
      'rooftop solar savings report',
      'solar system savings analysis',
      'wind energy savings report',
      'hybrid energy savings report',
      'solar battery savings analysis',
      'electricity bill savings calculator',
      'monthly energy savings estimate',
      'power bill analysis India',
      'renewable energy savings India',
      'solar payback and ROI report',
      'solar system cost and savings report',
      'reduce electricity bill',
      'cut electricity costs',
      'AeroSun Energy savings report',
      'AeroSun Energy free assessment',
      'AeroSun Energy India',
    ],
    alternates: {
      canonical: '/energy-savings-report',
    },
    openGraph: {
      title: content.metaTitle,
      description: content.metaDescription,
      url: reportUrl,
      siteName: 'AeroSun Energy',
      type: 'website',
      images: [
        {
          url: reportImageUrl,
          width: 1200,
          height: 630,
          alt: content.metaTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: content.metaTitle,
      description: content.metaDescription,
      images: [reportImageUrl],
    },
    robots: {
      index: true,
      follow: true,
    },
  }
}

export default function EnergySavingsReportLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
