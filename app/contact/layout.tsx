import type { Metadata } from 'next'

import { pageSeoMetadata } from '@/lib/seoMetadata'
export const metadata: Metadata = pageSeoMetadata.contact

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
