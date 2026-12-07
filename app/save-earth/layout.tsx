import type { Metadata } from 'next'

import { pageSeoMetadata } from '@/lib/seoMetadata'
export const metadata: Metadata = pageSeoMetadata.saveEarth

export default function SaveEarthLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
