import type { Metadata } from 'next'

import { pageSeoMetadata } from '@/lib/seoMetadata'
export const metadata: Metadata = pageSeoMetadata.referralProgramme

export default function ReferralProgrammeLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
