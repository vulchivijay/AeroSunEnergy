import type { Metadata } from 'next'
import { pageSeoMetadata } from '@/lib/seoMetadata'

export const metadata: Metadata = pageSeoMetadata.industrialSolar

export default function IndustrialSolarLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
