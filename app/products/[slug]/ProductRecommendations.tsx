'use client'

import Link from 'next/link'
import { useEffect, useMemo, useSyncExternalStore } from 'react'

type RecommendationProduct = {
  id: string
  name: string
  category: string
  manufacturer: string
}

type ProductRecommendationsProps = {
  currentProductId: string
  currentCategory: string
  items: RecommendationProduct[]
  labels: {
    similarProducts: string
    recentlyViewedProducts: string
    manufacturerLabel: string
    viewDetails: string
    comingSoon: string
  }
}

const RECENTLY_VIEWED_KEY = 'aerosun-recently-viewed-products'
const MAX_RECENTLY_VIEWED = 8
const MAX_RECOMMENDATIONS = 4

function subscribeToRecentlyViewed(callback: () => void) {
  window.addEventListener('storage', callback)

  return () => {
    window.removeEventListener('storage', callback)
  }
}

function getRecentlyViewedSnapshot() {
  try {
    return window.localStorage.getItem(RECENTLY_VIEWED_KEY)
  } catch (error) {
    console.error('Unable to read recently viewed products from local storage.', error)
    return null
  }
}

function getServerRecentlyViewedSnapshot() {
  return null
}

export default function ProductRecommendations({
  currentProductId,
  currentCategory,
  items,
  labels,
}: ProductRecommendationsProps) {
  const storedRecentlyViewed = useSyncExternalStore(
    subscribeToRecentlyViewed,
    getRecentlyViewedSnapshot,
    getServerRecentlyViewedSnapshot,
  )
  const productsById = useMemo(() => new Map(items.map((item) => [item.id, item])), [items])
  const recentlyViewedIds = useMemo(() => {
    if (!storedRecentlyViewed) return []

    try {
      const parsed: unknown = JSON.parse(storedRecentlyViewed)
      return Array.isArray(parsed)
        ? parsed.filter((id): id is string => typeof id === 'string')
        : []
    } catch (error) {
      console.error('Unable to parse recently viewed products from local storage.', error)
      return []
    }
  }, [storedRecentlyViewed])
  const similarProducts = items
    .filter((item) => item.category === currentCategory && item.id !== currentProductId)
    .slice(0, MAX_RECOMMENDATIONS)
  const recentlyViewedProducts = recentlyViewedIds
    .map((id) => productsById.get(id))
    .filter((item): item is RecommendationProduct => item !== undefined)
    .slice(0, MAX_RECOMMENDATIONS)

  useEffect(() => {
    const knownProductIds = new Set(items.map((item) => item.id))
    const previousIds = [
      ...new Set(
        recentlyViewedIds.filter(
          (id): id is string =>
            typeof id === 'string' && id !== currentProductId && knownProductIds.has(id),
        ),
      ),
    ]

    try {
      window.localStorage.setItem(
        RECENTLY_VIEWED_KEY,
        JSON.stringify([currentProductId, ...previousIds].slice(0, MAX_RECENTLY_VIEWED)),
      )
    } catch (error) {
      console.error('Unable to save recently viewed products to local storage.', error)
    }
  }, [currentProductId, items, recentlyViewedIds])

  const renderProducts = (products: RecommendationProduct[]) => (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {products.map((item) => (
        <Link
          key={item.id}
          href={`/products/${item.id}`}
          className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700"
        >
          <div className="relative -mx-5 -mt-5 mb-5 aspect-[4/3] overflow-hidden rounded-t-2xl bg-slate-100">
            <div className="absolute inset-3 flex items-center justify-center rounded-xl border border-dashed border-slate-300 bg-linear-to-br from-white to-slate-100">
              <span className="rounded-full border border-slate-200 bg-white/90 px-4 py-2 text-sm font-semibold text-slate-500 shadow-sm">
                {labels.comingSoon}
              </span>
            </div>
          </div>
          <h3 className="font-semibold leading-snug text-slate-950 group-hover:text-teal-800">
            {item.name}
          </h3>
          <p className="mt-2 text-sm text-slate-600">
            {labels.manufacturerLabel} {item.manufacturer}
          </p>
          <span className="mt-auto pt-4 text-sm font-semibold text-teal-800 hidden">
            {labels.viewDetails} <span aria-hidden="true">→</span>
          </span>
        </Link>
      ))}
    </div>
  )

  return (
    <div className="mt-12 space-y-12">
      {similarProducts.length > 0 && (
        <section aria-labelledby="similar-products-heading">
          <h2 id="similar-products-heading" className="mb-5 text-2xl font-bold text-slate-950">
            {labels.similarProducts}
          </h2>
          {renderProducts(similarProducts)}
        </section>
      )}

      {recentlyViewedProducts.length > 0 && (
        <section aria-labelledby="recently-viewed-products-heading">
          <h2
            id="recently-viewed-products-heading"
            className="mb-5 text-2xl font-bold text-slate-950"
          >
            {labels.recentlyViewedProducts}
          </h2>
          {renderProducts(recentlyViewedProducts)}
        </section>
      )}
    </div>
  )
}
