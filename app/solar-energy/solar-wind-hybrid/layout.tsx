import type { Metadata } from 'next'
import { pageSeoMetadata } from '@/lib/seoMetadata'

export const metadata: Metadata = pageSeoMetadata.solarWindHybrid

export default function SolarWindHybridLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
