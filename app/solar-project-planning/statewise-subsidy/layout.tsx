import type { Metadata } from 'next'
import { pageSeoMetadata } from '@/lib/seoMetadata'

export const metadata: Metadata = pageSeoMetadata.stateWiseSolarSubsidy

export default function StateWiseSolarSubsidyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
