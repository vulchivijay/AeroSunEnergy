import type { Metadata } from 'next'

import { pageSeoMetadata } from '@/lib/seoMetadata'
export const metadata: Metadata = pageSeoMetadata.solarStructuring

export default function SolarStructuringLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
