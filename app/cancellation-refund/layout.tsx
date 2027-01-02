import type { Metadata } from 'next'

import { pageSeoMetadata } from '@/lib/seoMetadata'
export const metadata: Metadata = pageSeoMetadata.cancellationRefund

export default function CancellationRefundLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
