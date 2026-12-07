import type { Metadata } from 'next'
import { pageSeoMetadata } from '@/lib/seoMetadata'
import { redirect } from 'next/navigation'
import { getSessionToken, getSessionUser } from '@/lib/auth/session'
import DashboardHeader from './DashboardHeader'

export const metadata: Metadata = pageSeoMetadata.authDashboardDebug

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const token = await getSessionToken()
  const user = token ? await getSessionUser(token) : null
  if (!user && process.env.NODE_ENV === 'production') redirect('/auth')

  return (
    <div className="min-h-screen">
      <DashboardHeader
        user={user ?? { name: 'Debug User', email: 'debug@localhost', role: 'admin' }}
      >
        {children}
      </DashboardHeader>
    </div>
  )
}
