import type { Metadata } from 'next'

import { pageSeoMetadata } from '@/lib/seoMetadata'
export const metadata: Metadata = pageSeoMetadata.authDashboardNintydaysTracker

export default function NinetyDayTrackerLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
