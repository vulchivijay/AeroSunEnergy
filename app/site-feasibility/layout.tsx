import type { Metadata } from 'next'

import { pageSeoMetadata } from '@/lib/seoMetadata'
export const metadata: Metadata = pageSeoMetadata.siteFeasibility

export default function SiteFeasibilityLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
