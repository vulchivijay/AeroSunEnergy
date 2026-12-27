import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import type { Translations } from '@/lib/LocaleContext'

type AboutSubpageKey = 'companyProfile' | 'productCatalogue' | 'researchDevelopment'

export function AboutSubpagesNavigation({
  t,
  currentPage,
}: {
  t: Translations
  currentPage?: AboutSubpageKey
}) {
  const section = t.about.subpagesNavigation
  const links: {
    key: AboutSubpageKey
    href: string
    title: string
    description: string
  }[] = [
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
      title: t.navbar.researchDevelopment,
      description: section.researchDescription,
    },
  ]

  if (currentPage) {
    return (
      <section className="relative isolate overflow-hidden border-b border-indigo-100 bg-[#f5f5f5]">
        <div className="relative mx-auto grid max-w-7xl gap-4 px-4 py-5 sm:px-6 lg:grid-cols-[0.8fr_2.2fr] lg:items-center lg:gap-8 lg:px-10">
          <div>
            <p className="inline-flex rounded-full border border-indigo-200 bg-white/80 px-3 py-1 uppercase text-indigo-800 text-sm font-semibold tracking-wide leading-5">
              {section.eyebrow}
            </p>
            <h2 className="mt-2 text-slate-950 text-lg font-semibold tracking-tight! leading-snug">
              {section.title}
            </h2>
          </div>
          <nav aria-label={section.title} className="grid gap-2 sm:grid-cols-2">
            {links.map(({ key, href, title }, index) => {
              const isActive = key === currentPage
              return (
                <Link
                  key={key}
                  href={href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`group flex min-h-12 items-center gap-3 border-l-2 px-4 py-3 shadow-sm transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700 ${
                    isActive
                      ? 'border-indigo-700 bg-indigo-100 text-indigo-950 shadow-inner'
                      : 'border-indigo-200 bg-white/75 hover:border-indigo-600 hover:bg-white hover:shadow-md'
                  }`}
                >
                  <span
                    className={`font-mono text-sm font-semibold tracking-[0.2em] tabular-nums ${isActive ? 'text-indigo-900' : 'text-indigo-700'}`}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="flex-1 text-sm font-semibold leading-snug">{title}</span>
                  <ArrowUpRight
                    className={`h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${isActive ? 'text-indigo-900' : 'text-indigo-700'}`}
                    aria-hidden="true"
                  />
                </Link>
              )
            })}
          </nav>
        </div>
      </section>
    )
  }

  return (
    <section className="relative isolate overflow-hidden border-b border-indigo-100 bg-[#f5f5f5]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border border-indigo-900/10 sm:-right-8"
      >
        <div className="absolute inset-8 rounded-full border border-indigo-900/10" />
        <div className="absolute inset-16 rounded-full border border-indigo-900/10" />
      </div>
      <div className="relative mx-auto grid max-w-7xl gap-8 p-4 sm:p-6 lg:grid-cols-[0.8fr_2.2fr] lg:items-center lg:gap-12">
        <div className="max-w-xl">
          <p className="rounded-full border border-indigo-200 bg-white/80 px-3 py-1 uppercase text-indigo-800 text-sm font-semibold tracking-wide leading-5 hidden">
            {section.eyebrow}
          </p>
          <h2 className="mt-3 text-slate-950 text-2xl sm:text-3xl font-semibold tracking-tight! leading-snug">
            {section.title}
          </h2>
          <p className="mt-3 text-slate-600 text-base font-normal tracking-normal leading-6 sm:leading-7 hidden">
            {section.description}
          </p>
        </div>

        <nav aria-label={section.title} className="grid gap-3 sm:grid-cols-3">
          {links.map(({ key, href, title, description }, index) => (
            <Link
              key={key}
              href={href}
              className="group flex flex-col border-l-2 border-indigo-200 bg-white/75 px-4 shadow-sm transition hover:border-indigo-600 hover:bg-white hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700 sm:px-5"
            >
              <span className="font-mono text-sm font-semibold tracking-[0.2em] text-indigo-700 tabular-nums hidden">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="my-2 flex items-start justify-between gap-3 text-slate-950 text-base font-semibold leading-snug">
                {title}
                <ArrowUpRight
                  className="mt-0.5 h-4 w-4 shrink-0 text-indigo-700 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
              <span className="mt-2 line-clamp-3 text-slate-600 text-sm leading-6 hidden">
                {description}
              </span>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  )
}
