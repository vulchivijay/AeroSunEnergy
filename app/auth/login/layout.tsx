import type { Metadata } from 'next'

const loginUrl = 'https://aerosunenergy.in/auth/login'
const loginImageUrl = `${loginUrl}/opengraph-image.png`

export const metadata: Metadata = {
  title: 'Sign in to view your dashboard and project resources',
  description: 'Sign in to your AeroSun Energy account to view your dashboard and project resources.',
  keywords: [
    'AeroSun Energy login',
    'AeroSun customer account login',
    'renewable energy project dashboard',
    'AeroSun portal sign in',
    'solar customer login',
    'wind project account login',
    'hybrid energy account login',
    'AeroSun dashboard access',
    'customer project status',
    'solar installation account access',
    'renewable energy client portal',
    'AeroSun account access',
    'customer login for solar projects',
    'wind energy customer portal',
    'AeroSun project resources',
    'solar panels for homes',
    'solar for homeowners',
  ],
  alternates: {
    canonical: '/auth/login',
  },
  openGraph: {
    title: 'Sign in to view your dashboard and project resources | AeroSun Energy',
    description: 'Sign in to your AeroSun Energy account to view your dashboard and project resources.',
    url: loginUrl,
    siteName: 'AeroSun Energy',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: loginImageUrl,
        width: 1200,
        height: 630,
        alt: 'Sign in to AeroSun Energy',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sign in to view your dashboard and project resources | AeroSun Energy',
    description: 'Sign in to your AeroSun Energy account to view your dashboard and project resources.',
    images: [loginImageUrl],
  },
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
}

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
