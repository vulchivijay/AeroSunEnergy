import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import type { Translations } from '@/lib/LocaleContext'

export function AboutSubpagesNavigation({ t }: { t: Translations }) {
  const section = t.about.subpagesNavigation
  const links = [
    {
      key: 'companyProfile',
      href: '/about/company-profile',
      title: t.about.ctaCompanyProfile,
      description: t.about.companyProfile.intro,
    },
    {
      key: 'productCatalogue',
      href: '/about/product-catalogue',
      title: t.about.ctaProductCatalogue,
      description: t.productCataloguePage.hero.description,
    },
    {
      key: 'researchDevelopment',
      href: '/about/research',
      title: t.navbar.dashboardPages.researchDevelopment,
      description: section.researchDescription,
    },
  ]

  return (
    <section className="bg-gradient-to-br from-white to-[#f1f2f6]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
        <div className="mb-8 max-w-3xl">
          <p className="inline-flex rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 uppercase text-emerald-800 text-xs font-semibold tracking-wide leading-5">
            {section.eyebrow}
          </p>
          <h2 className="mt-3 text-slate-950 text-2xl sm:text-3xl font-semibold !tracking-tight leading-snug">
            {section.title}
          </h2>
          <p className="mt-4 text-slate-600 text-sm sm:text-base font-normal tracking-normal leading-6 sm:leading-7">
            {section.description}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {links.map(({ key, href, title, description }, index) => (
            <Link
              key={key}
              href={href}
              className="group flex min-h-44 flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 sm:p-6"
            >
              <span className="font-mono text-xs font-semibold text-emerald-800 tabular-nums">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="mt-3 flex items-start justify-between gap-3 text-slate-950 text-lg font-semibold leading-snug">
                {title}
                <ArrowUpRight
                  className="mt-1 h-4 w-4 shrink-0 text-emerald-700 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
              <span className="mt-2 line-clamp-3 text-slate-600 text-sm leading-6">
                {description}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
