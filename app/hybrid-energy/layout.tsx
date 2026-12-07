import type { Metadata } from 'next'

import { pageSeoMetadata } from '@/lib/seoMetadata'
export const metadata: Metadata = pageSeoMetadata.hybridEnergy

export default function HybridEnergyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
