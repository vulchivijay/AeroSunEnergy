import type { Metadata } from 'next'

import { pageSeoMetadata } from '@/lib/seoMetadata'
export const metadata: Metadata = pageSeoMetadata.projectBudgeting

export default function ProjectBudgetingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
