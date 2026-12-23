import type { Metadata } from 'next'
import { pageSeoMetadata } from '@/lib/seoMetadata'

export const metadata: Metadata = pageSeoMetadata.pmSuryaGhar

export default function PmSuryaGharLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
