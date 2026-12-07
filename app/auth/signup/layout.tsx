import type { Metadata } from 'next'

import { pageSeoMetadata } from '@/lib/seoMetadata'
export const metadata: Metadata = pageSeoMetadata.authSignup

export default function SignupLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
