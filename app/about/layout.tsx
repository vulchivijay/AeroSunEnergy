import type { Metadata } from 'next'

import { pageSeoMetadata } from '@/lib/seoMetadata'
export const metadata: Metadata = pageSeoMetadata.about

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
