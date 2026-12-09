import { createElement } from 'react'
import Link from 'next/link'
import type { LucideIcon } from 'lucide-react'

export type NavigationLink = {
  label: string
  href: string
  disabled?: boolean
}

export function NavbarNavigationLink({
  link,
  mobile = false,
  pathname,
  getNavigationIcon,
  isActive,
  closeMenu,
  comingSoonLabel,
  goToLabel,
}: {
  link: NavigationLink
  mobile?: boolean
  pathname: string
  getNavigationIcon: (href: string) => LucideIcon
  isActive: (href: string) => boolean
  closeMenu: () => void
  comingSoonLabel: string
  goToLabel: string
}) {
  const disabled = Boolean(link.disabled)
  const active = isActive(link.href) && !disabled
  const hasActiveSubpage = !disabled && (
    (link.href === '/about' && pathname.startsWith('/about/')) ||
    (link.href === '/solar-energy' && pathname.startsWith('/solar-energy/'))
  )
  const subpageOutline = hasActiveSubpage
    ? 'bg-[#137c63]/20 outline outline-1 outline-offset-[-2px] outline-[#137c63]'
    : ''
  const navigationIcon = getNavigationIcon(link.href)
  const classes = mobile
    ? `flex min-h-12 w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition ${subpageOutline} ${
        disabled
          ? 'cursor-not-allowed text-white/50'
          : active
            ? 'bg-linear-to-r from-[#137c63] to-[#20A44A] text-white shadow-sm ring-1 ring-inset ring-white/40'
            : 'text-white/90 hover:bg-white/10 hover:text-amber-100 hover:shadow-sm'
      }`
    : `group relative z-10 flex h-full min-w-0 flex-col items-center gap-1 rounded-xl p-1 text-sm transition-colors xl:text-xs ${subpageOutline} ${
        active
          ? 'bg-linear-to-r from-[#137c63] to-[#20A44A] text-white shadow-sm'
          : disabled
            ? 'cursor-not-allowed text-white/50'
            : 'text-white/90 hover:bg-white/10 hover:text-amber-100 hover:shadow-sm'
      }`

  const content = (
    <span className={mobile ? 'flex w-full items-center justify-between gap-3' : 'flex w-full min-w-0 flex-col items-center gap-1'}>
      {mobile ? (
        <span>{link.label}</span>
      ) : (
        <div className="flex w-full min-w-0 flex-col items-center">
          <span
            className={`relative mb-1 flex h-8 w-8 items-center justify-center rounded-full border transition-all duration-300 ${
              active
                ? 'border-slate-200 bg-white/20 text-white shadow-sm'
                : 'border-slate-700 bg-white/10 text-white/90 shadow-sm group-hover:border-amber-200/50 group-hover:bg-white/15 group-hover:text-amber-100'
            }`}
          >
            {createElement(navigationIcon, {
              className: 'h-4 w-4',
              strokeWidth: 1.7,
              'aria-hidden': true,
            })}
            {disabled && (
              <span className="absolute left-[50%] -top-1 translate-[-50%] z-10 whitespace-nowrap rounded-t-xl rounded-br-xl border border-slate-200 bg-[#e5e7eb] px-1.5 py-0.5 cursor-default uppercase text-[#333333] shadow-sm text-xs font-semibold tracking-wide leading-5">
                {comingSoonLabel}
              </span>
            )}
          </span>
          <span className="block min-w-0 w-full max-w-full whitespace-normal break-keep text-center leading-tight line-clamp-2">
            {link.label}
          </span>
        </div>
      )}
      {disabled && (
        <span className={`${mobile ? 'inline-flex' : 'hidden'} items-center gap-1.5 rounded-full border border-slate-200 bg-[#e5e7eb] px-2 py-1 uppercase text-[#333333] text-xs font-semibold tracking-wide leading-5`}>
          <span className="shrink-0 h-2 w-2 rounded-full bg-current" aria-hidden="true" />
          {comingSoonLabel}
        </span>
      )}
    </span>
  )

  if (disabled) {
    return (
      <button key={link.href} type="button" disabled aria-disabled="true" className={classes}>
        {content}
      </button>
    )
  }

  return (
    <Link
      key={link.href}
      href={link.href}
      prefetch={link.href !== '/contact'}
      onClick={() => {
        if (mobile) closeMenu()
      }}
      aria-current={active ? 'page' : undefined}
      aria-label={`${goToLabel} ${link.label}`}
      className={classes}
    >
      {content}
    </Link>
  )
}
