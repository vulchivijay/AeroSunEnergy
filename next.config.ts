import type { NextConfig } from 'next'

const SITE_URL = 'https://aerosunenergy.in'

const nextConfig: NextConfig = {
  devIndicators: {
    position: 'bottom-left',
  },
  experimental: {
    inlineCss: true,
  },
  productionBrowserSourceMaps: true,
  images: {
    qualities: [70, 75],
  },
  async redirects() {
    return [
      {
        source: '/docs',
        destination: '/not-found',
        permanent: false,
      },
      {
        source: '/docs/:path*',
        destination: '/not-found',
        permanent: false,
      },
      {
        source: '/estimation-calculator',
        destination: '/solar-calculator',
        permanent: true,
      },
      {
        source: '/services/estimation',
        destination: '/solar-calculator',
        permanent: true,
      },
      {
        source: '/finance',
        destination: '/project-budgeting',
        permanent: true,
      },
      {
        source: '/know-eligibility',
        destination: '/site-feasibility',
        permanent: true,
      },
      {
        source: '/subsidy',
        destination: '/solar-project-planning',
        permanent: true,
      },
      {
        source: '/subsidy/pm-surya-ghar',
        destination: '/solar-project-planning/pm-surya-ghar',
        permanent: true,
      },
      {
        source: '/subsidy/statewise-subsidy',
        destination: '/solar-project-planning/statewise-subsidy',
        permanent: true,
      },
      {
        source: '/login',
        destination: '/auth/login',
        permanent: true,
      },
      {
        source: '/signup',
        destination: '/auth/signup',
        permanent: true,
      },
      {
        source: '/privacy-policy',
        destination: '/policies',
        permanent: true,
      },
      {
        source: '/terms',
        destination: '/policies',
        permanent: true,
      },
      {
        source: '/solarenergy',
        destination: '/solar-energy',
        permanent: true,
      },
      {
        source: '/windenergy',
        destination: '/wind-energy',
        permanent: true,
      },
      {
        source: '/hybridenergy',
        destination: '/hybrid-energy',
        permanent: true,
      },
      {
        source: '/cancellation',
        destination: '/cancellation-refund',
        permanent: true,
      },
      {
        source: '/dashboard',
        destination: '/auth/dashboard',
        permanent: true,
      },
      {
        source: '/auth/dashboard/billing',
        destination: '/auth/dashboard',
        permanent: true,
      },
      {
        source: '/auth/dashboard/billing/:path*',
        destination: '/auth/dashboard/:path*',
        permanent: true,
      },
      {
        source: '/billing',
        destination: '/auth/dashboard',
        permanent: true,
      },
      {
        source: '/billing/:path*',
        destination: '/auth/dashboard/:path*',
        permanent: true,
      },
      {
        source: '/auth/billing',
        destination: '/auth/dashboard',
        permanent: true,
      },
      {
        source: '/auth/billing/:path*',
        destination: '/auth/dashboard/:path*',
        permanent: true,
      },
      {
        source: '/auth/dashboard/terms-conditions',
        destination: '/terms-conditions',
        permanent: true,
      },
      {
        source: '/customer-enquiry',
        destination: '/contact',
        permanent: true,
      },
      {
        source: '/auth/dashboard/customer-agreement',
        destination: '/customer-agreement',
        permanent: true,
      },
      {
        source: '/auth/dashboard/installation-checklist',
        destination: '/installation-checklist',
        permanent: true,
      },
      {
        source: '/invoice-receipt',
        destination: '/auth/dashboard/invoice-receipt',
        permanent: true,
      },
      {
        source: '/purchase-order',
        destination: '/auth/dashboard/purchase-order',
        permanent: true,
      },
      {
        source: '/auth/dashboard/warranty-policy',
        destination: '/warranty-policy',
        permanent: true,
      },
      {
        source: '/nintydays-tracker',
        destination: '/auth/dashboard/nintydays-tracker',
        permanent: true,
      },
      {
        source: '/auth/dashboard/research-development',
        destination: '/research-development',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.aerosunenergy.in' }],
        destination: `${SITE_URL}/:path*`,
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'aerosunenergy.com' }],
        destination: `${SITE_URL}/:path*`,
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.aerosunenergy.com' }],
        destination: `${SITE_URL}/:path*`,
        permanent: true,
      },
    ]
  },
  async headers() {
    const authHeaders = [
      {
        source: '/auth',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive, nosnippet' },
          { key: 'Cache-Control', value: 'private, no-store, no-cache, must-revalidate' },
        ],
      },
      {
        source: '/auth/:path*',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive, nosnippet' },
          { key: 'Cache-Control', value: 'private, no-store, no-cache, must-revalidate' },
        ],
      },
    ]
    const publicAuthHeaders = ['/auth/login', '/auth/signup'].map((source) => ({
      source,
      headers: [{ key: 'X-Robots-Tag', value: 'index, follow' }],
    }))
    const docsHeaders = [
      {
        source: '/docs',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive, nosnippet' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          ...(process.env.NODE_ENV === 'production'
            ? [{ key: 'Cache-Control', value: 'no-store, no-cache, must-revalidate' }]
            : []),
        ],
      },
      {
        source: '/docs/:path*',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive, nosnippet' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          ...(process.env.NODE_ENV === 'production'
            ? [{ key: 'Cache-Control', value: 'no-store, no-cache, must-revalidate' }]
            : []),
        ],
      },
    ]

    if (process.env.NODE_ENV !== 'production') {
      return [...docsHeaders, ...authHeaders, ...publicAuthHeaders]
    }

    const productionCacheHeaders = [
      { key: 'Cache-Control', value: 'public, max-age=86400, must-revalidate' },
    ]

    return [
      ...docsHeaders,
      {
        source: '/((?!_next/static|images|api|favicon.ico).*)',
        headers: [
          {
            key: 'Vary',
            value:
              'Cookie, cf-ipcity, cf-region, cf-region-code, x-vercel-ip-city, x-vercel-ip-country-region',
          },
        ],
      },
      { source: '/:path*', headers: productionCacheHeaders },
      {
        source: '/',
        headers: [{ key: 'Cache-Control', value: 'private, no-store, no-cache, must-revalidate' }],
      },
      { source: '/_next/static/:path*', headers: productionCacheHeaders },
      { source: '/images/:path*', headers: productionCacheHeaders },
      { source: '/favicon.ico', headers: productionCacheHeaders },
      { source: '/api/:path*', headers: [{ key: 'Cache-Control', value: 'no-store' }] },
      ...authHeaders,
      ...publicAuthHeaders,
    ]
  },
}

export default nextConfig
