'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import {
  ChevronLeft,
  FolderKanban,
  Headset,
  LayoutDashboard,
  LogOut,
  Mail,
  MailPlus,
  Receipt,
  ShoppingCart,
  Star,
  Users,
  type LucideIcon,
} from 'lucide-react'

import { createContext, useCallback, useState, type ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import { useToast } from '@/app/components/ui/ToastContext'
import { COLLECTIONS } from '@/lib/auth/collections'

export const DashboardSidebarContentContext = createContext<
  ((content: ReactNode | null) => void) | null
>(null)

type DashboardLink = {
  label: string
  href: string
  icon: LucideIcon
  collection?: string
}

type DashboardGroup = {
  label: string | null
  links: DashboardLink[]
}

const dashboardGroups: DashboardGroup[] = [
  {
    label: null,
    links: [
      { label: 'Overview', href: '/auth/dashboard', icon: LayoutDashboard },
      { label: 'Projects', href: '/auth/dashboard/projects', icon: FolderKanban },
    ],
  },
  {
    label: null,
    links: [
      {
        label: 'Contact submissions',
        href: `/auth/dashboard?collection=${COLLECTIONS.contactSubmissions}`,
        icon: MailPlus,
        collection: COLLECTIONS.contactSubmissions,
      },
      {
        label: 'Customer reviews',
        href: `/auth/dashboard?collection=${COLLECTIONS.customerReviews}`,
        icon: Star,
        collection: COLLECTIONS.customerReviews,
      },
      {
        label: 'Newsletter submissions',
        href: `/auth/dashboard?collection=${COLLECTIONS.newsletterSubmissions}`,
        icon: Mail,
        collection: COLLECTIONS.newsletterSubmissions,
      },
    ],
  },
  {
    label: null,
    links: [
      {
        label: 'Invoice & Receipt Template',
        href: '/auth/dashboard/invoice-receipt',
        icon: Receipt,
      },
      {
        label: 'Purchase Order Template',
        href: '/auth/dashboard/purchase-order',
        icon: ShoppingCart,
      },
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
  const requestedCollection = useSearchParams().get('collection') ?? ''
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [sidebarContent, setSidebarContent] = useState<ReactNode | null>(null)
  const setDashboardSidebarContent = useCallback(
    (content: ReactNode | null) => setSidebarContent(content),
    [],
  )
  const visibleDashboardGroups = dashboardGroups
    .map((group) => ({
      ...group,
      links: group.links.filter(
        (item) => item.collection !== COLLECTIONS.customerReviews || user.role === 'admin',
      ),
    }))
    .filter((group) => group.links.length > 0)
  const overviewItem = dashboardGroups[0].links[0]
  const activeItem =
    visibleDashboardGroups
      .flatMap((group) => group.links)
      .find((item) =>
        item.collection
          ? pathname === '/auth/dashboard' && requestedCollection === item.collection
          : item.href === '/auth/dashboard'
            ? pathname === item.href && !requestedCollection
            : pathname === item.href || pathname.startsWith(`${item.href}/`),
      ) ??
    (requestedCollection === COLLECTIONS.users
      ? {
          label: 'Users',
          href: `/auth/dashboard?collection=${COLLECTIONS.users}`,
          icon: Users,
          collection: COLLECTIONS.users,
        }
      : overviewItem)
  const pageTitle = activeItem.label
  const ActiveIcon = activeItem.icon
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
      <div className="min-h-screen bg-[#fbfcfa] text-slate-900 md:flex md:h-screen md:min-h-0 md:overflow-hidden">
        <aside
          id="dashboard-sidebar"
          className={`flex flex-col border-b border-white/15 bg-[linear-gradient(135deg,rgba(6,17,39,0.96),rgba(20,33,90,0.92),rgba(56,28,87,0.98))] px-0 py-0 text-white md:sticky md:top-0 md:h-screen md:shrink-0 md:overflow-hidden md:border-b-0 md:border-r md:px-0 ${
            sidebarCollapsed ? 'md:w-18 md:px-2' : 'md:w-[320px]'
          }`}
        >
          <div
            className={`flex h-20 shrink-0 items-center border-b border-white/15 py-2 ${
              sidebarCollapsed ? 'justify-center gap-1 px-0' : 'justify-between gap-1 px-0'
            }`}
          >
            <Link
              href="/auth/dashboard"
              aria-label="AeroSun Energy dashboard"
              className={`flex min-w-0 items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300 ${
                sidebarCollapsed ? 'justify-center' : 'flex-1 px-2'
              }`}
            >
              <Image
                src="/images/logo.webp"
                alt="AeroSun Energy"
                width={70}
                height={52}
                priority
                className={`shrink-0 object-contain ${
                  sidebarCollapsed ? 'h-7 w-7' : 'h-auto w-14'
                }`}
              />
              {!sidebarCollapsed && (
                <div className="flex min-w-0 flex-col items-start justify-center text-left font-(--font-logo)">
                  <div className="flex items-center justify-start gap-1">
                    <span className="whitespace-nowrap text-xl font-bold tracking-wider text-[#20A44A] sm:text-2xl">
                      AeroSun
                    </span>
                    <span className="relative whitespace-nowrap text-xl font-bold tracking-wider text-[#F59E0B] sm:text-2xl">
                      Energy
                      <sup className="absolute -right-4 top-2 text-[9px] font-normal text-white">
                        TM
                      </sup>
                    </span>
                  </div>
                  <div className="max-w-[16rem] whitespace-normal break-keep text-sm font-normal tracking-normal leading-5 text-white">
                    - Power from Sun and Wind -
                  </div>
                </div>
              )}
            </Link>
            <button
              type="button"
              onClick={() => setSidebarCollapsed((collapsed) => !collapsed)}
              aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              aria-controls="dashboard-sidebar"
              aria-expanded={!sidebarCollapsed}
              title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className={`hidden shrink-0 items-center justify-center rounded-md text-white/75 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-emerald-300 md:flex ${
                sidebarCollapsed ? 'h-6 w-6' : 'h-7 w-7'
              }`}
            >
              <ChevronLeft
                className={`h-4 w-4 transition-transform ${sidebarCollapsed ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
          </div>
          <div
            className={`min-h-0 md:flex-1 md:overflow-y-auto md:overscroll-contain ${
              sidebarCollapsed ? 'px-2 md:px-1' : 'px-3 md:px-4'
            }`}
          >
            <nav
              className="flex gap-2 overflow-x-auto py-3 md:block md:space-y-2 md:overflow-visible md:pb-0 md:pt-4"
              aria-label="Dashboard pages"
            >
              {visibleDashboardGroups.map((group) => {
                const links = group.links
                if (!links.length) return null

                return (
                  <section
                    key={group.label ?? group.links[0]?.href ?? 'dashboard-group'}
                    className="flex shrink-0 gap-2 md:block md:space-y-2"
                  >
                    {group.label && (
                      <p
                        className={`hidden px-2 pb-1 pt-2 uppercase text-white/75 text-[11px] font-semibold tracking-[0.14em] leading-5 ${
                          sidebarCollapsed ? '' : 'md:block'
                        }`}
                      >
                        {group.label}
                      </p>
                    )}
                    {links.map((item) => {
                      const active = activeItem.href === item.href
                      const Icon = item.icon

                      return (
                        <div key={item.href}>
                          <Link
                            href={item.href}
                            aria-current={active ? 'page' : undefined}
                            aria-label={item.label}
                            title={sidebarCollapsed ? item.label : undefined}
                            className={`flex min-h-11 shrink-0 items-center gap-2.5 rounded-xl border-l-[3px] px-2.5 py-2 text-sm tracking-normal transition-colors md:w-full ${
                              active
                                ? 'border-emerald-300 bg-white font-semibold text-slate-900 shadow-sm'
                                : 'border-transparent font-medium text-white/80 hover:bg-white/10 hover:text-white'
                            } ${sidebarCollapsed ? 'md:justify-center md:px-0' : ''}`}
                          >
                            <Icon
                              className={`h-4.5 w-4.5 shrink-0 ${active ? 'text-emerald-800' : 'text-white/70'}`}
                              aria-hidden="true"
                            />
                            <span className={sidebarCollapsed ? 'hidden' : 'truncate'}>
                              {item.label}
                            </span>
                          </Link>
                        </div>
                      )
                    })}
                  </section>
                )
              })}
            </nav>
            {pathname === '/auth/dashboard' && sidebarContent && !sidebarCollapsed && (
              <div className="mt-2 px-2 pb-4">{sidebarContent}</div>
            )}
          </div>
          <div
            className={`mt-3 shrink-0 border-t border-white/15 py-3 ${
              sidebarCollapsed ? 'px-2 md:px-1' : 'px-3 md:px-4'
            }`}
          >
            <p
              className={`mb-2 px-2 uppercase text-white/75 text-[11px] font-semibold tracking-[0.14em] leading-5 ${
                sidebarCollapsed ? 'hidden' : ''
              }`}
            >
              Settings
            </p>
            <div className="space-y-2">
              <Link
                href="/auth/dashboard?collection=users"
                title={sidebarCollapsed ? 'Users' : undefined}
                className={`flex min-h-10 items-center gap-2.5 rounded-xl px-2.5 text-sm tracking-normal text-white/80 transition-colors hover:bg-white/10 hover:text-white ${
                  sidebarCollapsed ? 'justify-center px-0' : ''
                }`}
              >
                <Users className="h-4 w-4 shrink-0 text-white/70" aria-hidden="true" />
                <span className={sidebarCollapsed ? 'hidden' : ''}>Users</span>
              </Link>
              <div
                className={`flex items-center gap-2 ${sidebarCollapsed ? 'justify-center' : 'justify-between'}`}
              >
                <LogoutButton collapsed={sidebarCollapsed} />
                {!sidebarCollapsed && (
                  <span className="shrink-0 text-sm capitalize text-white/75">
                    {user.role} access
                  </span>
                )}
              </div>
            </div>
          </div>
        </aside>
        <div className="min-w-0 flex-1 md:flex md:h-full md:min-h-0 md:flex-col md:overflow-hidden">
          <header className="sticky top-0 z-40 h-20 shrink-0 border-b border-white/15 bg-linear-to-r from-[#202b56] via-[#2c2e64] to-[#3a235c] text-white shadow-sm">
            <div className="flex h-full min-w-0 items-center justify-between gap-3 px-4 sm:px-6">
              <h1 className="hidden min-w-0 items-center gap-2 truncate text-base font-semibold tracking-normal text-white sm:flex">
                <ActiveIcon className="h-5 w-5 shrink-0 text-amber-300" aria-hidden="true" />
                {pageTitle}
              </h1>
              <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
                <div className="hidden min-w-0 text-right sm:block">
                  <p
                    title={displayName}
                    className="max-w-[min(60ch,40vw)] truncate whitespace-nowrap text-sm font-medium tracking-normal text-white/90"
                  >
                    {headerDisplayName}
                  </p>
                </div>
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-sm font-semibold tracking-normal text-white ring-1 ring-white/30"
                  aria-label={`Signed in as ${displayName}`}
                >
                  {initials || 'U'}
                </span>
                <Link
                  href="/contact"
                  aria-label="Help Center"
                  title="Help Center"
                  className="flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg px-2 text-sm font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300 sm:px-3"
                >
                  <Headset className="h-4 w-4 text-amber-300" aria-hidden="true" />
                  <span className="hidden sm:inline">Help Center</span>
                </Link>
              </div>
            </div>
          </header>
          <div className="min-w-0 md:min-h-0 md:flex-1 md:overflow-y-auto md:overscroll-contain">
            {children}
          </div>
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
        collapsed ? 'justify-center px-0' : 'flex-1'
      }`}
      disabled={pending}
      onClick={handleLogout}
      type="button"
      aria-label={pending ? 'Signing out' : 'Log out'}
      title={collapsed ? 'Log out' : undefined}
    >
      <LogOut className="h-4 w-4 shrink-0 text-white/70" aria-hidden="true" />
      <span className={collapsed ? 'hidden' : ''}>{pending ? 'Signing out...' : 'Log out'}</span>
    </button>
  )
}
