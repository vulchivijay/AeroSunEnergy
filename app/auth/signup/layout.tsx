import type { Metadata } from 'next'

const signupUrl = 'https://aerosunenergy.in/auth/signup'
const signupImageUrl = `${signupUrl}/opengraph-image.png`

export const metadata: Metadata = {
  title: 'Create an account to access your customer dashboard and project resources',
  description: 'Create an AeroSun Energy account to access your customer dashboard and project resources.',
  keywords: [
    'AeroSun Energy account registration',
    'AeroSun customer signup',
    'renewable energy customer account',
    'register AeroSun Energy account',
    'solar customer account signup',
    'wind energy customer registration',
    'hybrid energy customer signup',
    'AeroSun account creation',
    'renewable project account setup',
    'solar installation customer account',
    'AeroSun client registration',
    'customer portal registration',
    'AeroSun project dashboard account',
    'renewable energy account signup',
    'AeroSun customer portal',
    'solar for homeowners',
    'solar power for homes',
    'solar panels for homes',
  ],
  alternates: {
    canonical: '/auth/signup',
  },
  openGraph: {
    title: 'Create an account to access your customer dashboard | AeroSun Energy',
    description: 'Create an AeroSun Energy account to access your customer dashboard and project resources.',
    url: signupUrl,
    siteName: 'AeroSun Energy',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: signupImageUrl,
        width: 1200,
        height: 630,
        alt: 'Create an AeroSun Energy account',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Create an account to access your customer dashboard | AeroSun Energy',
    description: 'Create an AeroSun Energy account to access your customer dashboard and project resources.',
    images: [signupImageUrl],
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

export default function SignupLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
