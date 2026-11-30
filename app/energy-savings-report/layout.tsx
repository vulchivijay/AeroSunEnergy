import type { Metadata } from 'next'
import { getRequestTranslations } from '@/lib/serverLocale'

const reportUrl = 'https://aerosunenergy.in/energy-savings-report'
const reportImageUrl = `${reportUrl}/opengraph-image.png`

export async function generateMetadata(): Promise<Metadata> {
  const content = (await getRequestTranslations()).energySavingsReport
  return {
    title: content.metaTitle,
    description: content.metaDescription,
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
