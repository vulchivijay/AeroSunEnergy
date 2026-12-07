import type { Metadata } from 'next'

import { pageSeoMetadata } from '@/lib/seoMetadata'
export const metadata: Metadata = pageSeoMetadata.finance

export default function FinanceLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
