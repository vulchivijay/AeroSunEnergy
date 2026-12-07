import type { Metadata } from 'next'

import { pageSeoMetadata } from '@/lib/seoMetadata'
export const metadata: Metadata = pageSeoMetadata.solarEnergy

export default function SolarEnergyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
