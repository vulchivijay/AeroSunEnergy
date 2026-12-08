import type { Metadata } from 'next'

import { pageSeoMetadata } from '@/lib/seoMetadata'
export const metadata: Metadata = pageSeoMetadata.customerAgreement

export default function CustomerAgreementLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
