import { ArrowUpRight, PackageCheck } from 'lucide-react'
import Link from 'next/link'
import { getRequestTranslations } from '@/lib/serverLocale'
import { products } from '@/lib/products'

export default async function ProductsPage() {
  const t = await getRequestTranslations()
  const catalogue = t.productCataloguePage

  return (
    <main className="min-h-screen bg-[#f3f6f7] text-slate-900">
      <header className="relative isolate overflow-hidden bg-[#102b35] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-36 -top-44 h-[38rem] w-[38rem] rounded-full border border-cyan-100/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-48 -left-24 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(20,184,166,0.2),transparent_68%)]"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
          <p className="inline-flex items-center gap-2 rounded-full border border-cyan-100/20 bg-white/[0.06] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-cyan-100">
            <PackageCheck className="h-4 w-4" aria-hidden="true" />
            {catalogue.hero.badge}
          </p>
          <h1 className="mt-6 max-w-4xl text-4xl font-bold leading-tight !tracking-tight sm:text-5xl lg:text-6xl">
            {catalogue.hero.title}
            <span className="mt-1 block text-cyan-300">{catalogue.hero.titleAccent}</span>
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-slate-200 sm:text-lg sm:leading-8">
            {catalogue.hero.description}
          </p>
          <Link
            href="/about/product-catalogue"
            className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 bg-white/[0.07] px-5 text-sm font-semibold text-white transition hover:bg-white/[0.12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200"
          >
            {catalogue.hero.badge}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </header>

      <section
        aria-label={catalogue.hero.title + ' ' + catalogue.hero.titleAccent}
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20"
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => {
            const section = catalogue[product.sectionKey]

            return (
              <Link
                key={product.slug}
                href={`/products/${product.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-teal-300 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700"
              >
                <div className="mb-6 flex items-center justify-between gap-4">
                  <span className="font-mono text-sm font-bold tracking-widest text-teal-800">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <ArrowUpRight
                    className="h-5 w-5 text-slate-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-teal-700"
                    aria-hidden="true"
                  />
                </div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-800">
                  {section.eyebrow}
                </p>
                <h2 className="mt-3 text-2xl font-semibold leading-snug !tracking-tight text-slate-950">
                  {section.title}
                </h2>
                <p className="mt-3 flex-1 text-base leading-7 text-slate-600">
                  {section.description}
                </p>
              </Link>
            )
          })}
        </div>

        <p className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-slate-700">
          {catalogue.disclaimer}
        </p>
      </section>
    </main>
  )
}
