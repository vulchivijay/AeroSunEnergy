import type { Metadata } from 'next'
import { pageSeoMetadata } from '@/lib/seoMetadata'

export const metadata: Metadata = pageSeoMetadata.commercialSolar

export default function CommercialSolarLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
