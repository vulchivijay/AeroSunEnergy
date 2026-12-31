import type { Metadata } from 'next'

import { pageSeoMetadata } from '@/lib/seoMetadata'
export const metadata: Metadata = pageSeoMetadata.authDashboardCustomerEnquiry

export default function CustomerEnquiryLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
