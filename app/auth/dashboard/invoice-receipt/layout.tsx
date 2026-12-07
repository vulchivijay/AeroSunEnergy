import type { Metadata } from 'next'

import { pageSeoMetadata } from '@/lib/seoMetadata'
export const metadata: Metadata = pageSeoMetadata.authDashboardInvoiceReceipt

export default function InvoiceReceiptLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
