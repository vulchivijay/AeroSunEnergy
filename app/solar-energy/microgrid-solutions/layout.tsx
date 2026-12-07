import type { Metadata } from 'next'
import { pageSeoMetadata } from '@/lib/seoMetadata'

export const metadata: Metadata = pageSeoMetadata.microgridSolutions

export default function MicrogridSolutionsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
