import type { Metadata } from 'next'

import { pageSeoMetadata } from '@/lib/seoMetadata'
export const metadata: Metadata = pageSeoMetadata.auth

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
