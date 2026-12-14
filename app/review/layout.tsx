import type { Metadata } from 'next'
import { pageSeoMetadata } from '@/lib/seoMetadata'

export const metadata: Metadata = pageSeoMetadata.review

export default function ReviewLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
