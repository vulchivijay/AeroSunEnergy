const comingSoonNavigationHrefs = new Set([
  '/wind-energy',
  '/hybrid-energy',
  '/products',
])

export const comingSoonNavigationBadgeClassName =
  'px-1 py-0.5'

export function isComingSoonNavigationLink(href: string) {
  return comingSoonNavigationHrefs.has(href)
}

