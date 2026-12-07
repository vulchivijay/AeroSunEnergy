import type { Metadata } from 'next'

import { pageSeoMetadata } from '@/lib/seoMetadata'
export const metadata: Metadata = pageSeoMetadata.policies

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
