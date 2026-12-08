import type { Metadata } from 'next'

import { pageSeoMetadata } from '@/lib/seoMetadata'
export const metadata: Metadata = pageSeoMetadata.installationChecklist

export default function InstallationChecklistLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
