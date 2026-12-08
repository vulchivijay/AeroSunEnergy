import type { Metadata } from 'next'

import { pageSeoMetadata } from '@/lib/seoMetadata'
export const metadata: Metadata = pageSeoMetadata.termsConditions

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
