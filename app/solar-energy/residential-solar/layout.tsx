import type { Metadata } from 'next'
import { pageSeoMetadata } from '@/lib/seoMetadata'

export const metadata: Metadata = pageSeoMetadata.residentialSolar

export default function ResidentialSolarLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
