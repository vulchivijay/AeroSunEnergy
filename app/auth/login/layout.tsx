import type { Metadata } from 'next'

import { pageSeoMetadata } from '@/lib/seoMetadata'
export const metadata: Metadata = pageSeoMetadata.authLogin

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
