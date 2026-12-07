import type { Metadata } from 'next'

import { pageSeoMetadata } from '@/lib/seoMetadata'
export const metadata: Metadata = pageSeoMetadata.services

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
