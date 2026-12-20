import { ArrowUpRight, PackageCheck } from 'lucide-react'
import Link from 'next/link'
import { OptimizedImage } from '@/app/components/ui'
import { getRequestProductsCatalog, getRequestTranslations } from '@/lib/serverLocale'
import ProductCatalog from './ProductCatalog'

export default async function ProductsPage() {
  const [t, consumer] = await Promise.all([
    getRequestTranslations(),
    getRequestProductsCatalog(),
  ])
  const catalogue = t.productCataloguePage

  return (
    <main className="min-h-screen bg-[#f3f6f7] text-slate-900">
      <header className="relative isolate min-h-[620px] overflow-hidden bg-[#102a43] text-white sm:min-h-[680px]">
        <div className="absolute inset-0 -z-10">
          <OptimizedImage
            src="/images/aerosun_energy_smart_solar_innovations.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,25,47,0.94)_0%,rgba(22,48,82,0.78)_52%,rgba(22,48,82,0.28)_100%)]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#102a43]/80 via-transparent to-[#102a43]/25" />
        </div>

        <div className="mx-auto flex min-h-[620px] max-w-7xl flex-col justify-between px-4 py-10 sm:min-h-[680px] sm:px-6 sm:py-14 lg:px-10">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-white/10 px-4 py-2 text-xs font-semibold uppercase leading-5 tracking-wide text-white/90 backdrop-blur-md">
              <PackageCheck className="h-4 w-4" aria-hidden="true" />
              {catalogue.hero.badge}
            </span>
          </div>

          <div className="max-w-4xl py-16 lg:py-20">
            <p className="inline-flex w-fit rounded-full border border-amber-300/25 bg-white/10 px-4 py-2 text-xs font-semibold uppercase leading-5 tracking-wide text-amber-200">
              {catalogue.hero.tagline}
            </p>
            <h1 className="mt-5 text-3xl font-bold leading-tight !tracking-tight text-white sm:text-4xl lg:text-5xl">
              {catalogue.hero.title}
              <span className="block text-cyan-200">{catalogue.hero.titleAccent}</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base font-normal leading-6 tracking-normal text-white/75 sm:leading-7">
              {catalogue.hero.description}
            </p>
            <Link
              href="/about/product-catalogue"
              className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-full border border-amber-300/30 bg-white/10 px-5 text-sm font-semibold text-white transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-200"
            >
              {catalogue.hero.badge}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>

      <section
        aria-label={catalogue.hero.title + ' ' + catalogue.hero.titleAccent}
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20"
      >
        <ProductCatalog
          categories={consumer.categories}
          items={consumer.items}
          labels={{
            allCategories: consumer.allCategories,
            filterLabel: consumer.filterLabel,
            searchLabel: consumer.searchLabel,
            searchPlaceholder: consumer.searchPlaceholder,
            noResults: consumer.noResults,
            viewDetails: consumer.viewDetails,
            manufacturerLabel: consumer.manufacturerLabel,
            comingSoon: consumer.comingSoon,
          }}
        />

        <p className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-slate-700">
          {catalogue.disclaimer}
        </p>
      </section>
    </main>
  )
}
