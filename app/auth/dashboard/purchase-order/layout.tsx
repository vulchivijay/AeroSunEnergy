import type { Metadata } from 'next'

import { pageSeoMetadata } from '@/lib/seoMetadata'
export const metadata: Metadata = pageSeoMetadata.authDashboardPurchaseOrder

export default function PurchaseOrderLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
