import type { Metadata } from 'next'
import { pageSeoMetadata } from '@/lib/seoMetadata'

export const metadata: Metadata = pageSeoMetadata.githubDemo

export default function GitHubDemoLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
