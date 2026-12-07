import type { Metadata } from 'next'

import { pageSeoMetadata } from '@/lib/seoMetadata'
export const metadata: Metadata = pageSeoMetadata.projects

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
