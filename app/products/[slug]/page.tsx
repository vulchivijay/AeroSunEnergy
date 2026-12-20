import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import enProducts from '@/public/locales/en/products.json'
import { getRequestProductsCatalog } from '@/lib/serverLocale'
import ProductGallery, { type ProductGalleryImage } from '../ProductGallery'

function isProductGalleryImage(value: unknown): value is ProductGalleryImage {
  return typeof value === 'object' &&
    value !== null &&
    'src' in value &&
    typeof value.src === 'string' &&
    'alt' in value &&
    typeof value.alt === 'string'
}

export function generateStaticParams() {
  return enProducts.items.map(({ id }) => ({ slug: id }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const catalog = await getRequestProductsCatalog()
  const product = catalog.items.find(({ id }) => id === slug)

  if (!product) notFound()

  return {
    title: `${product.name} | AeroSun Energy`,
    description: product.description ?? `${product.name} from the AeroSun Energy solar products range.`,
  }
}

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const catalog = await getRequestProductsCatalog()
  const product = catalog.items.find(({ id }) => id === slug)

  if (!product) notFound()

  const category = catalog.categories.find(({ id }) => id === product.category)
  if (!category) {
    throw new Error(`Missing product category "${product.category}" for product "${product.id}"`)
  }
  const features = 'features' in product && Array.isArray(product.features)
    ? product.features.filter((feature): feature is string => typeof feature === 'string')
    : []
  const galleryImages = 'images' in product && Array.isArray(product.images)
    ? product.images.filter(isProductGalleryImage)
    : []

  return (
    <main className="min-h-screen bg-[#f3f6f7] px-4 py-10 text-slate-900 sm:px-6 sm:py-14 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/products"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 transition hover:border-teal-700 hover:text-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
        >
          <span aria-hidden="true">←</span>
          {catalog.backToProducts}
        </Link>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-10">
          <ProductGallery
            productName={product.name}
            images={galleryImages}
            labels={{
              comingSoon: catalog.comingSoon,
              galleryLabel: catalog.galleryLabel,
              openGallery: catalog.openGallery,
              previousImage: catalog.previousImage,
              nextImage: catalog.nextImage,
              closeGallery: catalog.closeGallery,
            }}
          />

          <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-800">
              {category.label}
            </p>
            <h1 className="mt-4 text-3xl font-bold leading-tight !tracking-tight text-slate-950 sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-3 text-sm font-medium text-slate-600">
              {catalog.manufacturerLabel} {product.manufacturer}
            </p>

            <section aria-labelledby="product-details-heading" className="mt-8">
              <h2 id="product-details-heading" className="text-xl font-semibold text-slate-950">
                {catalog.productDetails}
              </h2>
              <p className="mt-3 text-base leading-7 text-slate-700">
                {product.description ?? catalog.detailsPending}
              </p>
            </section>

            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-slate-50 p-4">
                <dt className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  {catalog.categoryLabel}
                </dt>
                <dd className="mt-2 font-semibold text-slate-900">{category.label}</dd>
              </div>
              {product.priority && (
                <div className="rounded-xl bg-slate-50 p-4">
                  <dt className="text-xs font-bold uppercase tracking-wide text-slate-500">
                    {catalog.priorityLabel}
                  </dt>
                  <dd className="mt-2 font-semibold text-slate-900">
                    {product.priority === 'medium' ? catalog.mediumPriority : catalog.highPriority}
                  </dd>
                </div>
              )}
            </dl>

            {features.length > 0 && (
              <section aria-labelledby="product-features-heading" className="mt-8">
                <h2 id="product-features-heading" className="text-xl font-semibold text-slate-950">
                  {catalog.featuresLabel}
                </h2>
                <ul className="mt-4 grid gap-3">
                  {features.map((feature) => (
                    <li key={feature} className="flex gap-3 rounded-xl bg-slate-50 p-4 text-slate-700">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-teal-600" aria-hidden="true" />
                      <span className="leading-6">{feature}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </article>
        </div>
      </div>
    </main>
  )
}
