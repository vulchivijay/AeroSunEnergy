import type { Metadata } from 'next'

import { pageSeoMetadata } from '@/lib/seoMetadata'
export const metadata: Metadata = pageSeoMetadata.aboutCompanyProfile

export default function CompanyProfileLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
