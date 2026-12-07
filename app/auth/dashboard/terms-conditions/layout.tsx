import type { Metadata } from 'next'

import { pageSeoMetadata } from '@/lib/seoMetadata'
export const metadata: Metadata = pageSeoMetadata.authDashboardTermsConditions

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
