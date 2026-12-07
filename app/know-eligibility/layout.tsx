import type { Metadata } from 'next'

import { pageSeoMetadata } from '@/lib/seoMetadata'
export const metadata: Metadata = pageSeoMetadata.knowEligibility

export default function KnowEligibilityLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
