import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import enProducts from '@/public/locales/en/products.json'
import { createSeoMetadata } from '@/lib/seoMetadata'
import { getRequestProductsCatalog } from '@/lib/serverLocale'
import ProductGallery, { type ProductGalleryImage } from '../ProductGallery'
import ProductRecommendations from './ProductRecommendations'

function isProductGalleryImage(value: unknown): value is ProductGalleryImage {
  return (
    typeof value === 'object' &&
    value !== null &&
    'src' in value &&
    typeof value.src === 'string' &&
    'alt' in value &&
    typeof value.alt === 'string'
  )
}

type ProductSpecifications = {
  materials?: string
  storage?: string
  performance?: string
}

function getProductSpecifications(product: object): ProductSpecifications {
  if (!('specifications' in product)) return {}

  const specifications: unknown = product.specifications
  if (typeof specifications !== 'object' || specifications === null) return {}

  return {
    materials:
      'materials' in specifications && typeof specifications.materials === 'string'
        ? specifications.materials
        : undefined,
    storage:
      'storage' in specifications && typeof specifications.storage === 'string'
        ? specifications.storage
        : undefined,
    performance:
      'performance' in specifications && typeof specifications.performance === 'string'
        ? specifications.performance
        : undefined,
  }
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

  const category = catalog.categories.find(({ id }) => id === product.category)
  if (!category) {
    throw new Error(`Missing product category "${product.category}" for product "${product.id}"`)
  }
  const hasDuplicateName = catalog.items.some(
    (item) => item.id !== product.id && item.name === product.name,
  )
  const productNumber = hasDuplicateName ? ` (${product.id.slice(-2)})` : ''
  const categoryTitle = category.label
    .replace(/^Innovative\s+/i, '')
    .replace(/\s+(?:products|solutions|accessories|innovations)$/i, '')
  const titlePrefix = `${product.name}${productNumber} | `
  const brandSuffix = ' | AeroSun'
  let title = `${titlePrefix}${categoryTitle}`
  if (title.length < 45) title += brandSuffix
  if (title.length > 60) {
    const maxCategoryLength = 60 - titlePrefix.length - brandSuffix.length
    const shortCategoryTitle = categoryTitle
      .split(/\s+/)
      .reduce((current, word) => {
        const candidate = current ? `${current} ${word}` : word
        return candidate.length <= maxCategoryLength ? candidate : current
      }, '')
    title = `${titlePrefix}${shortCategoryTitle}${brandSuffix}`
  }
  const productDescription = `Explore ${product.name} in AeroSun Energy's solar product range. Review available details, development status and specifications.`
  const seoDescription =
    productDescription.length < 140
      ? productDescription.replace('specifications.', 'specifications for intended use.')
      : productDescription

  return createSeoMetadata({
    canonical: `/products/${product.id}`,
    title,
    description: seoDescription,
    keywords: [
      product.name,
      `${product.name} India`,
      `${product.name} specifications`,
      `${product.name} features`,
      `${product.name} price India`,
      `AeroSun ${product.name}`,
      category.label,
      `${category.label} products India`,
      `${category.label} product range`,
      `${category.label} system applications`,
      'solar equipment supplier India',
      'renewable energy products India',
      'clean energy technology products',
      'solar project equipment options',
      'solar product technical information',
      'AeroSun Energy product range',
      `${product.name} Tirupati`,
      `${product.name} Andhra Pradesh`,
      `${product.name} price and specifications`,
      `${product.name} solar equipment India`,
      `${product.name} supplier Tirupati`,
      `${category.label} supplier Tirupati`,
      `${category.label} price India`,
      'solar equipment Tirupati Andhra Pradesh',
      `AeroSun ${category.label} India`,
    ],
    robots: {
      index: false,
      follow: true,
      googleBot: {
        index: false,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  })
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
  const features =
    'features' in product && Array.isArray(product.features)
      ? product.features.filter((feature): feature is string => typeof feature === 'string')
      : []
  const specifications = getProductSpecifications(product)
  const specificationFields = [
    { label: catalog.materialsLabel, value: specifications.materials },
    { label: catalog.storageLabel, value: specifications.storage },
    { label: catalog.performanceLabel, value: specifications.performance },
  ]
  const galleryImages =
    'images' in product && Array.isArray(product.images)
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
            <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight! text-slate-950 sm:text-4xl">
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

            <section aria-labelledby="product-specifications-heading" className="mt-8">
              <h2
                id="product-specifications-heading"
                className="text-xl font-semibold text-slate-950"
              >
                {catalog.specificationsLabel}
              </h2>
              <dl className="mt-4 grid gap-4 sm:grid-cols-2">
                {specificationFields.map(({ label, value }) => {
                  const specification = value?.trim()

                  return (
                    <div key={label} className="rounded-xl bg-slate-50 p-4">
                      <dt className="text-xs font-bold uppercase tracking-wide text-slate-500">
                        {label}
                      </dt>
                      <dd
                        className={`mt-2 font-semibold ${specification ? 'text-slate-900' : 'text-slate-400'}`}
                      >
                        {specification || <span aria-label={catalog.detailsPending}>—</span>}
                      </dd>
                    </div>
                  )
                })}
              </dl>
            </section>

            <section aria-labelledby="product-features-heading" className="mt-8">
              <h2 id="product-features-heading" className="text-xl font-semibold text-slate-950">
                {catalog.featuresLabel}
              </h2>
              {features.length > 0 ? (
                <ul className="mt-4 grid gap-3">
                  {features.map((feature) => (
                    <li
                      key={feature}
                      className="flex gap-3 rounded-xl bg-slate-50 p-4 text-slate-700"
                    >
                      <span
                        className="mt-2 h-2 w-2 shrink-0 rounded-full bg-teal-600"
                        aria-hidden="true"
                      />
                      <span className="leading-6">{feature}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 rounded-xl bg-slate-50 p-4 font-semibold text-slate-400">
                  <span aria-label={catalog.detailsPending}>—</span>
                </p>
              )}
            </section>
          </article>
        </div>

        <ProductRecommendations
          currentProductId={product.id}
          currentCategory={product.category}
          items={catalog.items.map(({ id, name, category, manufacturer }) => ({
            id,
            name,
            category,
            manufacturer,
          }))}
          labels={{
            similarProducts: catalog.similarProducts,
            recentlyViewedProducts: catalog.recentlyViewedProducts,
            manufacturerLabel: catalog.manufacturerLabel,
            viewDetails: catalog.viewDetails,
            comingSoon: catalog.comingSoon,
          }}
        />
      </div>
    </main>
  )
}
