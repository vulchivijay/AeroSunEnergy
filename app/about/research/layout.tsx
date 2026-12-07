import type { Metadata } from 'next'

import { pageSeoMetadata } from '@/lib/seoMetadata'
export const metadata: Metadata = pageSeoMetadata.aboutResearch

export default function ResearchLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
