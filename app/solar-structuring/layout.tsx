import type { Metadata } from 'next'

const title = 'Solar Mounting Structure Planning and Roof Readiness'
const description =
  'Learn how roof condition, site loads, mounting options, water management, and installation checks inform a site-specific solar structure plan.'

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "Free energy",
    "Free electricity",
    "Free solar quotation",
    "Free solar installation",
    "Free solar consultation",
    "Solar calculator",
    "Solar loan calculator",
    'solar mounting structure',
    'rooftop solar structure planning',
    'solar panel mounting system',
    'roof readiness for solar panels',
    'solar structure site assessment',
    'solar roof load assessment',
    'solar mounting and waterproofing',
    'AeroSun Energy solar installation',
  ],
  alternates: {
    canonical: '/solar-structuring',
  },
  openGraph: {
    title: `${title} | AeroSun Energy Private Limited`,
    description,
    url: 'https://aerosunenergy.in/solar-structuring',
    siteName: 'AeroSun Energy',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function SolarStructuringLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
