import type { Metadata } from 'next'
import { pageSeoMetadata } from '@/lib/seoMetadata'

export const metadata: Metadata = pageSeoMetadata.solarProjectPlanning

export default function SolarProjectPlanningLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
