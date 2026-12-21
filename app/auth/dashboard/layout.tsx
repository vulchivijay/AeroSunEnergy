import type { Metadata } from 'next'
import { pageSeoMetadata } from '@/lib/seoMetadata'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { getSessionToken, getSessionUser } from '@/lib/auth/session'
import { isLocalDashboardReadOnlyPreview } from '@/lib/auth/localDashboardPreview'
import DashboardHeader from './DashboardHeader'

export const metadata: Metadata = pageSeoMetadata.authDashboard

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const isLocalPreview = isLocalDashboardReadOnlyPreview((await headers()).get('host'))
  const token = isLocalPreview ? null : await getSessionToken()
  const user = token ? await getSessionUser(token) : null
  if (!user && !isLocalPreview) redirect('/auth')

  return (
    <div className="min-h-screen md:h-screen md:overflow-hidden">
      <DashboardHeader
        user={user ?? { name: 'Local Development', email: 'local@localhost', role: 'monitor' }}
      >
        {children}
      </DashboardHeader>
    </div>
  )
}
