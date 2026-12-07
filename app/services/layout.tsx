import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Explore our solar, wind, and hybrid energy services | AeroSun Energy Private Limited',
  description:
    'Explore renewable energy services for solar, wind, and hybrid projects, including consultation, system design, installation, maintenance, and technical support. Free energy, Free electricity, and free solar consultation available. Explore our solar calculator and solar loan calculator for your home or business.',
  keywords: [
    "Free energy",
    "Free electricity",
    "Free solar quotation",
    "Free solar installation",
    "Free solar consultation",
    "Solar calculator",
    "Solar loan calculator",
    'renewable energy services',
    'solar energy services India',
    'wind energy services',
    'hybrid energy systems',
    'solar installation company',
    'solar maintenance services',
    'solar system design',
    'AeroSun Energy services',
    'energy consultation',
    'solar and wind project services',
    'battery backup systems',
    'commercial solar service',
    'industrial solar service',
    'solar water pumping installation',
    'rooftop solar service',
    'solar EPC services',
    'renewable energy consulting',
    'solar monitoring services',
    'solar cleaning services',
    'solar maintenance contract',
    'energy system engineering',
    'AeroSun Energy support services',
    'hybrid power services',
    'solar panel installation service',
    'renewable power project support',
    'off-grid solar service',
    'solar rooftop engineering',
    'solar installation',
    'solar panel installation',
    'solar system installation',
    'solar power installation',
    'solar energy installation',
    'solar service',
    'solar panel service',
    'commercial solar',
  ],
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    title: 'Explore our solar, wind, and hybrid energy services | AeroSun Energy Private Limited',
    description:
      'Explore renewable energy services for solar, wind, and hybrid projects, including consultation, system design, installation, maintenance, and technical support.',
    url: 'https://aerosunenergy.in/services',
    siteName: 'AeroSun Energy',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
