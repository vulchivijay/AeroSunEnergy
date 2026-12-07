import type { Metadata } from 'next'
import { pageSeoMetadata } from '@/lib/seoMetadata'

export const metadata: Metadata = pageSeoMetadata.solarWaterPumps

export default function SolarWaterPumpsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
