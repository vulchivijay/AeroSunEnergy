import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getRequestTranslations } from '@/lib/serverLocale'
import { products } from '@/lib/products'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function getString(record: Record<string, unknown>, key: string): string | undefined {
  const value = record[key]
  return typeof value === 'string' ? value : undefined
}

function formatFieldLabel(value: string) {
  return value
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/^./, (character) => character.toUpperCase())
}

function ProductValue({ value }: { value: unknown }) {
  if (typeof value === 'string') {
    return <p className="text-base leading-7 text-slate-700">{value}</p>
  }

  if (!Array.isArray(value)) return null

  return (
    <ul className="space-y-3">
      {value.map((item: unknown, index: number) => {
        if (typeof item === 'string') {
          return (
            <li key={`${item}-${index}`} className="flex gap-3 text-base leading-7 text-slate-700">
              <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-teal-600" aria-hidden="true" />
              <span>{item}</span>
            </li>
          )
        }

        if (!isRecord(item)) return null

        const title = getString(item, 'label') ?? getString(item, 'title')
        const description = getString(item, 'description') ?? getString(item, 'detail')

        return (
          <li key={`${title ?? 'item'}-${index}`} className="rounded-xl bg-slate-50 p-4">
            {title && <h3 className="font-semibold text-slate-950">{title}</h3>}
            {description && <p className="mt-1 text-base leading-7 text-slate-700">{description}</p>}
          </li>
        )
      })}
    </ul>
  )
}

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }))
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const product = products.find((candidate) => candidate.slug === slug)

  if (!product) notFound()

  const t = await getRequestTranslations()
  const catalogue = t.productCataloguePage
  const section = catalogue[product.sectionKey]
  if (!isRecord(section)) {
    throw new Error(`Missing product catalogue content for slug: ${slug}`)
  }

  const sectionFields = section
  const title = getString(sectionFields, 'title') ?? product.seo.title
  const description = getString(sectionFields, 'description') ?? product.seo.description
  const tagline = getString(sectionFields, 'tagline')
  const statusTemplate = getString(sectionFields, 'statusTemplate')
  const status = getString(sectionFields, 'status')
  const statusText = statusTemplate && status
    ? statusTemplate.replace('{status}', status)
    : undefined
  const detailFields = Object.entries(sectionFields).filter(([key]) =>
    ![
      'eyebrow',
      'title',
      'description',
      'tagline',
      'status',
      'statusTemplate',
    ].includes(key) && !key.endsWith('Label'),
  )

  return (
    <>
      <header className="relative isolate overflow-hidden bg-[#102b35] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-36 -top-44 h-[38rem] w-[38rem] rounded-full border border-cyan-100/10"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-10 lg:px-10">
          <Link
            href="/products"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 bg-white/[0.07] px-4 text-sm font-semibold text-white transition hover:bg-white/[0.12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {catalogue.hero.title} {catalogue.hero.titleAccent}
          </Link>

          <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-end">
            <div className="max-w-4xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-200">
                {getString(sectionFields, 'eyebrow')}
              </p>
              <h1 className="mt-4 text-4xl font-bold leading-tight !tracking-tight sm:text-5xl lg:text-6xl">
                {title}
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-7 text-slate-200 sm:text-lg sm:leading-8">
                {description}
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-cyan-300 px-5 text-sm font-bold text-[#102b35] transition hover:bg-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {catalogue.contact.action}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-12 lg:px-10 lg:py-16">
        <article className="min-w-0">
          <section aria-label={title} className="grid gap-4 sm:grid-cols-2">
            {detailFields.map(([key, value]) => {
              const label = getString(sectionFields, `${key}Label`) ?? formatFieldLabel(key)

              return (
                <div key={key} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                  <h2 className="mb-3 text-lg font-semibold leading-snug text-slate-950">
                    {label}
                  </h2>
                  <ProductValue value={value} />
                </div>
              )
            })}
            {product.sectionKey === 'wind' && (
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <h2 className="mb-3 text-lg font-semibold leading-snug text-slate-950">
                  {getString(sectionFields, 'developmentRangeLabel')}
                </h2>
                <ProductValue value="100 W – 10 kW" />
              </div>
            )}
            {statusText && (
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:p-6">
                <h2 className="mb-3 text-lg font-semibold leading-snug text-slate-950">
                  {getString(sectionFields, 'statusLabel') ?? 'Status'}
                </h2>
                <ProductValue value={statusText} />
              </div>
            )}
          </section>

          {tagline && (
            <p className="mt-6 border-l-4 border-teal-600 bg-white px-5 py-4 text-base italic leading-7 text-teal-900">
              {tagline}
            </p>
          )}

          <p className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-slate-700">
            {catalogue.disclaimer}
          </p>
        </article>

        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-800">
            {catalogue.contact.eyebrow}
          </p>
          <h2 className="mt-3 text-2xl font-semibold leading-snug !tracking-tight text-slate-950">
            {catalogue.contact.title}
          </h2>
          <p className="mt-3 text-base leading-7 text-slate-600">
            {catalogue.contact.description}
          </p>
          <Link
            href="/contact"
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#102b35] px-5 text-sm font-bold text-white transition hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          >
            {catalogue.contact.action}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </aside>
      </div>
    </>
  )
}
