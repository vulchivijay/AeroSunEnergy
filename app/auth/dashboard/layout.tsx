import type { Metadata } from 'next'
import { pageSeoMetadata } from '@/lib/seoMetadata'
import { redirect } from 'next/navigation'
import { getSessionToken, getSessionUser } from '@/lib/auth/session'
import DashboardHeader from './DashboardHeader'

export const metadata: Metadata = pageSeoMetadata.authDashboard

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const token = await getSessionToken()
  if (!token) redirect('/auth')

  const user = await getSessionUser(token)
  if (!user) redirect('/auth')

  return (
    <div className="min-h-screen">
      <DashboardHeader user={user}>{children}</DashboardHeader>
    </div>
  )
}
