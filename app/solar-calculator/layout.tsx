import type { Metadata } from 'next'

import { pageSeoMetadata } from '@/lib/seoMetadata'
export const metadata: Metadata = pageSeoMetadata.solarCalculator

export default function EstimationCalculatorLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
