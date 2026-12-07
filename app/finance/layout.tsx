import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Explore solar financing and PM Surya Ghar loan options | AeroSun Energy Private Limited',
  description:
    'Explore PM Surya Ghar solar loans, rooftop solar financing, eligibility, subsidy details, repayment terms, and application steps. Confirm current offers with your bank. Free energy, Free electricity, and free solar consultation available. Explore our solar calculator and solar loan calculator for your home or business.',
  keywords: [
    "Free energy",
    "Free electricity",
    "Free solar quotation",
    "Free solar installation",
    "Free solar consultation",
    "Solar calculator",
    "Solar loan calculator",
    'PM Surya Ghar solar loan',
    'rooftop solar financing',
    'solar loan eligibility in India',
    'solar subsidy and loan guide',
    'AeroSun Energy finance',
    'rooftop solar loan interest',
    'PM Surya Ghar financing eligibility',
    'solar bank loan application',
    'residential solar loan India',
    'solar loan for homeowners',
    'solar financing guide India',
    'solar project payment options',
    'solar subsidy application process',
    'solar loan repayment terms',
    'AeroSun solar financing guide',
    'PM Surya Ghar Muft Bijli Yojana',
    'rooftop solar subsidy India',
    'solar EMI calculator',
    'solar system cost in India',
    'solar panel price in India',
    'government solar scheme',
    'solar for homeowners',
    'solar power for home cost',
    'solar cost',
    'solar panels for homes',
    'solar for home',
    'solar energy cost',
    'solar system installation cost',
  ],
  alternates: {
    canonical: '/finance',
  },
  openGraph: {
    title: 'Explore solar financing and PM Surya Ghar loan options | AeroSun Energy Private Limited',
    description:
      'Explore PM Surya Ghar solar loans, rooftop solar financing, eligibility, subsidy details, repayment terms, and application steps. Confirm current offers with your bank.',
    url: 'https://aerosunenergy.in/finance',
    siteName: 'AeroSun Energy',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function FinanceLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
