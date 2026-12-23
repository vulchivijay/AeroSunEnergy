import type { Metadata } from 'next'
import { pageSeoMetadata } from '@/lib/seoMetadata'

export const metadata: Metadata = pageSeoMetadata.subsidies

export default function SubsidyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
