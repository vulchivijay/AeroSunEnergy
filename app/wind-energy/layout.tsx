import type { Metadata } from 'next'

import { pageSeoMetadata } from '@/lib/seoMetadata'
export const metadata: Metadata = pageSeoMetadata.windEnergy

export default function WindEnergyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
