'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  ChevronLeft,
  Headset,
  LayoutDashboard,
  LogOut,
  Receipt,
  ShieldCheck,
  ShoppingCart,
} from 'lucide-react'

import { useLocale } from '@/lib/LocaleContext'
import { createContext, useCallback, useState, type ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import { useToast } from '@/app/components/ui/ToastContext'

export const DashboardSidebarContentContext = createContext<
  ((content: ReactNode | null) => void) | null
>(null)

const dashboardGroups = [
  {
    label: null,
    links: [
      { key: 'overview', href: '/auth/dashboard', icon: LayoutDashboard },
    ],
  },
  {
    label: 'DOCUMENTS',
    links: [
      { key: 'invoiceReceipt', href: '/auth/dashboard/invoice-receipt', icon: Receipt },
      { key: 'purchaseOrder', href: '/auth/dashboard/purchase-order', icon: ShoppingCart },
    ],
  },
] as const

type DashboardUser = {
  name: string
  email: string
  role: 'admin' | 'operator' | 'monitor'
}

export default function DashboardHeader({
  user,
  children,
}: {
  user: DashboardUser
  children: React.ReactNode
}) {
  const pathname = usePathname() ?? ''
  const { t } = useLocale()
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [sidebarContent, setSidebarContent] = useState<ReactNode | null>(null)
  const setDashboardSidebarContent = useCallback(
    (content: ReactNode | null) => setSidebarContent(content),
    [],
  )
  const activeItem = dashboardGroups
    .map((group) =>
      group.links.find((item) =>
        item.href === '/auth/dashboard'
          ? pathname === item.href
          : pathname === item.href || pathname.startsWith(`${item.href}/`),
      ),
    )
    .find((item) => item !== undefined)
  const pageTitle = activeItem ? t.navbar.dashboardPages[activeItem.key] : 'Dashboard'
  const displayName = user.name || user.email
  const displayNameCharacters = Array.from(displayName)
  const headerDisplayName =
    displayNameCharacters.length > 60
      ? `${displayNameCharacters.slice(0, 59).join('')}…`
      : displayName
  const initials = displayName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()

  return (
    <DashboardSidebarContentContext.Provider value={setDashboardSidebarContent}>
    <div className="min-h-screen bg-[#fbfcfa] text-slate-900 md:flex">
        <aside
          id="dashboard-sidebar"
          className={`flex flex-col border-b border-white/15 bg-[linear-gradient(135deg,rgba(6,17,39,0.96),rgba(20,33,90,0.92),rgba(56,28,87,0.98))] px-0 py-0 text-white md:sticky md:top-0 md:h-screen md:shrink-0 md:overflow-hidden md:border-b-0 md:border-r md:px-0 ${
            sidebarCollapsed ? 'md:w-[72px] md:px-2' : 'md:w-[320px]'
          }`}
        >
          <div
            className={`flex h-16 shrink-0 items-center border-b border-white/15 px-3 ${
              sidebarCollapsed ? 'justify-center gap-1' : 'justify-between gap-2'
            }`}
          >
            <Link
              href="/auth/dashboard"
              className={`flex min-w-0 items-center rounded-lg bg-white p-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300 ${
                sidebarCollapsed ? 'justify-center' : 'flex-1'
              }`}
            >
              <Image
                src={sidebarCollapsed ? '/images/logo.webp' : '/images/logo-company.webp'}
                alt="AeroSun Energy"
                width={220}
                height={48}
                priority
                className={
                  sidebarCollapsed
                    ? 'h-7 w-7 shrink-0 object-contain'
                    : 'h-auto w-full max-w-[220px] object-contain'
                }
              />
            </Link>
            <button
              type="button"
              onClick={() => setSidebarCollapsed((collapsed) => !collapsed)}
              aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              aria-controls="dashboard-sidebar"
              aria-expanded={!sidebarCollapsed}
              title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="hidden h-7 w-7 shrink-0 items-center justify-center rounded-md text-white/75 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-emerald-300 md:flex"
            >
              <ChevronLeft
                className={`h-4 w-4 transition-transform ${sidebarCollapsed ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
          </div>
          <div className={`min-h-0 md:flex-1 md:overflow-y-auto md:overscroll-contain ${
            sidebarCollapsed ? 'px-2 md:px-1' : 'px-3 md:px-4'
          }`}>
            {pathname === '/auth/dashboard' && sidebarContent && (
              <div className={sidebarCollapsed ? 'hidden' : 'mb-4 mt-4'}>
                {sidebarContent}
              </div>
            )}
            <nav className="flex gap-2 overflow-x-auto py-3 md:block md:overflow-visible md:py-4" aria-label="Dashboard pages">
              {dashboardGroups.map((group) => {
                const links = group.links
                if (!links.length) return null

                return (
                  <section key={group.label ?? 'overview'} className="flex shrink-0 gap-1 md:mb-4 md:block md:space-y-1">
                    {group.label && (
                      <p className={`hidden px-2 pb-1 pt-2 uppercase text-white/75 text-[11px] font-semibold tracking-[0.14em] leading-5 ${
                        sidebarCollapsed ? '' : 'md:block'
                      }`}>
                        {group.label}
                      </p>
                    )}
                    {links.map((item) => {
                      const active =
                        item.href === '/auth/dashboard'
                          ? pathname === item.href
                          : pathname === item.href || pathname.startsWith(`${item.href}/`)
                      const Icon = item.icon

                      return (
                        <div key={item.href}>
                          <Link
                            href={item.href}
                            aria-current={active ? 'page' : undefined}
                            aria-label={t.navbar.dashboardPages[item.key]}
                            title={sidebarCollapsed ? t.navbar.dashboardPages[item.key] : undefined}
                            className={`flex min-h-11 shrink-0 items-center gap-2.5 rounded-xl border-l-[3px] px-2.5 py-2 text-sm tracking-normal transition-colors md:w-full ${
                              active
                                ? 'border-emerald-300 bg-white font-semibold text-slate-900 shadow-sm'
                                : 'border-transparent font-medium text-white/80 hover:bg-white/10 hover:text-white'
                            } ${sidebarCollapsed ? 'md:justify-center md:px-0' : ''}`}
                          >
                            <Icon
                              className={`h-[18px] w-[18px] shrink-0 ${active ? 'text-emerald-800' : 'text-white/70'}`}
                              aria-hidden="true"
                            />
                            <span className={sidebarCollapsed ? 'hidden' : 'truncate'}>
                              {t.navbar.dashboardPages[item.key]}
                            </span>
                          </Link>
                        </div>
                      )
                    })}
                  </section>
                )
              })}
            </nav>
          </div>
          <div className="mt-3 shrink-0 border-t border-white/15 pt-3 md:mt-0 md:pt-4">
            <p className={`mb-2 px-2 uppercase text-white/75 text-[11px] font-semibold tracking-[0.14em] leading-5 ${
              sidebarCollapsed ? 'hidden' : ''
            }`}>
              Settings
            </p>
            <div
              className={`flex min-h-10 items-center gap-2.5 rounded-xl px-2.5 text-sm text-white/80 ${
                sidebarCollapsed ? 'justify-center px-0' : ''
              }`}
              title={sidebarCollapsed ? `${user.role} access` : undefined}
            >
              <ShieldCheck className="h-4 w-4 shrink-0 text-white/70" aria-hidden="true" />
              <span className={sidebarCollapsed ? 'hidden' : 'truncate capitalize'}>
                {user.role} access
              </span>
            </div>
            <Link
              href="/contact"
              title={sidebarCollapsed ? 'Help Center' : undefined}
              className={`flex min-h-10 items-center gap-2.5 rounded-xl px-2.5 text-sm tracking-normal text-white/80 transition-colors hover:bg-white/10 hover:text-white ${
                sidebarCollapsed ? 'justify-center px-0' : ''
              }`}
            >
              <Headset className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
              <span className={sidebarCollapsed ? 'hidden' : ''}>Help Center</span>
            </Link>
            <LogoutButton collapsed={sidebarCollapsed} />
          </div>
        </aside>
        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-40 h-16 border-b border-slate-200 bg-white">
            <div className="flex h-full min-w-0 items-center justify-between gap-3 px-4 sm:px-6">
              <h1 className="hidden truncate text-base font-semibold tracking-normal text-slate-900 sm:block">
                {pageTitle}
              </h1>
              <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
                <div className="hidden min-w-0 text-right sm:block">
                  <p
                    title={displayName}
                    className="max-w-[min(60ch,40vw)] truncate whitespace-nowrap text-sm font-medium tracking-normal text-slate-800"
                  >
                    {headerDisplayName}
                  </p>
                </div>
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold tracking-normal text-slate-700 ring-1 ring-slate-200"
                  aria-label={`Signed in as ${displayName}`}
                >
                  {initials || 'U'}
                </span>
              </div>
            </div>
          </header>
          {children}
        </div>
    </div>
    </DashboardSidebarContentContext.Provider>
  )
}


function LogoutButton({ collapsed }: { collapsed: boolean }) {
  const router = useRouter()
  const toast = useToast()
  const [pending, setPending] = useState(false)

  async function handleLogout() {
    setPending(true)

    try {
      const response = await fetch('/api/auth/logout', { method: 'POST' })
      if (!response.ok) {
        const result = (await response.json()) as { error?: string }
        toast.error(result.error ?? 'Unable to sign out. Please try again.')
        return
      }

      toast.success('Signed out.')
      router.replace('/auth')
      router.refresh()
    } catch {
      toast.error('Unable to reach the server. Please try again.')
    } finally {
      setPending(false)
    }
  }

  return (
    <button
      className={`flex min-h-10 items-center gap-2.5 rounded-xl px-2.5 text-sm tracking-normal text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300 disabled:cursor-wait disabled:opacity-65 ${
        collapsed ? 'justify-center px-0' : 'w-full'
      }`}
      disabled={pending}
      onClick={handleLogout}
      type="button"
      aria-label={pending ? 'Signing out' : 'Log out'}
      title={collapsed ? 'Log out' : undefined}
    >
      <LogOut className="h-4 w-4 shrink-0 text-white/70" aria-hidden="true" />
      <span className={collapsed ? 'hidden' : ''}>
        {pending ? 'Signing out...' : 'Log out'}
      </span>
    </button>
  )
}
