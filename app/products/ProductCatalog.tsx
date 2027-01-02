'use client'

import Image from 'next/image'
import { useMemo, useState } from 'react'
import Link from 'next/link'
import { ChevronDown, Search, SlidersHorizontal } from 'lucide-react'
import { getProductImageSource } from './productImageSource'

type CatalogProduct = {
  id: string
  name: string
  category: string
  manufacturer: string
  description?: string
  features?: string[]
  image?: {
    src: string
    alt: string
  }
}

type CatalogCategory = {
  id: string
  label: string
}

type ProductCatalogProps = {
  categories: CatalogCategory[]
  items: CatalogProduct[]
  labels: {
    allCategories: string
    filterLabel: string
    searchLabel: string
    searchPlaceholder: string
    noResults: string
    viewDetails: string
    manufacturerLabel: string
    comingSoon: string
  }
}

export default function ProductCatalog({ categories, items, labels }: ProductCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState('')
  const [search, setSearch] = useState('')
  const [failedImageSources, setFailedImageSources] = useState<Set<string>>(() => new Set())
  const categoryLabels = useMemo(
    () => new Map(categories.map((category) => [category.id, category.label])),
    [categories],
  )
  const filteredItems = useMemo(() => {
    const query = search.trim().toLocaleLowerCase()

    return items.filter((product) => {
      const matchesCategory = !selectedCategory || product.category === selectedCategory
      const searchableText = [
        product.name,
        categoryLabels.get(product.category) ?? '',
        product.description ?? '',
        ...(product.features ?? []),
      ]
        .join(' ')
        .toLocaleLowerCase()

      return matchesCategory && (!query || searchableText.includes(query))
    })
  }, [categoryLabels, items, search, selectedCategory])

  return (
    <>
      <div className="relative mb-8 overflow-hidden rounded-2xl border border-slate-200 bg-[linear-gradient(135deg,#ffffff_0%,#f1f7f5_100%)] p-4 shadow-sm sm:p-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-14 -top-20 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(20,184,166,0.12),transparent_70%)]"
        />
        <div className="relative grid gap-5 md:grid-cols-[minmax(0,1.35fr)_minmax(16rem,0.85fr)] md:items-end">
          <div>
            <label
              htmlFor="product-search"
              className="mb-2 block text-sm font-bold uppercase tracking-[0.12em] text-slate-600"
            >
              {labels.searchLabel}
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-teal-800"
                aria-hidden="true"
              />
              <input
                id="product-search"
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={labels.searchPlaceholder}
                className="min-h-14 w-full rounded-2xl border border-slate-200 bg-white/90 py-3 pl-12 pr-4 text-base text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-teal-700 focus:ring-4 focus:ring-teal-700/10"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="product-category"
              className="mb-2 block text-sm font-bold uppercase tracking-[0.12em] text-slate-600"
            >
              {labels.filterLabel}
            </label>
            <div className="relative">
              <SlidersHorizontal
                className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-teal-800"
                aria-hidden="true"
              />
              <select
                id="product-category"
                value={selectedCategory}
                onChange={(event) => setSelectedCategory(event.target.value)}
                className="min-h-14 w-full appearance-none rounded-2xl border border-slate-200 bg-white/90 py-3 pl-12 pr-11 text-base text-slate-900 shadow-sm outline-none transition hover:border-slate-300 focus:border-teal-700 focus:ring-4 focus:ring-teal-700/10"
              >
                <option value="">
                  {labels.allCategories} ({items.length})
                </option>
                {categories.map((category) => {
                  const count = items.filter((product) => product.category === category.id).length

                  return (
                    <option key={category.id} value={category.id}>
                      {category.label} ({count})
                    </option>
                  )
                })}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>

      {filteredItems.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-live="polite">
          {filteredItems.map((product, index) => {
            const image = product.image

            return (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700"
              >
                <div className="relative -mx-5 -mt-5 mb-5 aspect-[4/3] overflow-hidden rounded-t-2xl bg-slate-100">
                  {image && !failedImageSources.has(image.src) ? (
                    <Image
                      src={getProductImageSource(image.src)}
                      alt={image.alt || product.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
                      unoptimized
                      onError={() => {
                        setFailedImageSources((sources) => new Set(sources).add(image.src))
                      }}
                    />
                  ) : (
                    <div className="absolute inset-3 flex items-center justify-center rounded-xl border border-dashed border-slate-300 bg-linear-to-br from-white to-slate-100">
                      <span className="rounded-full border border-slate-200 bg-white/90 px-4 py-2 text-sm font-semibold text-slate-500 shadow-sm">
                        {labels.comingSoon}
                      </span>
                    </div>
                  )}
                </div>
                <span className="font-mono text-sm font-bold tracking-widest text-teal-800 hidden">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <p className="mt-4 text-sm font-bold uppercase tracking-[0.12em] text-teal-800 hidden">
                  {categoryLabels.get(product.category)}
                </p>
                <h2 className="mt-3 text-lg font-semibold leading-snug text-slate-950">
                  {product.name}
                </h2>
                <p className="mt-2 text-sm font-medium text-slate-600">
                  {labels.manufacturerLabel} {product.manufacturer}
                </p>
                {product.description && (
                  <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">
                    {product.description}
                  </p>
                )}
                {product.features && product.features.length > 0 && (
                  <ul className="mt-4 space-y-2">
                    {product.features.map((feature) => (
                      <li key={feature} className="flex gap-2 text-sm leading-6 text-slate-700">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <span className="mt-5 hidden items-center gap-2 text-sm font-semibold text-teal-800 group-hover:text-teal-950">
                  {labels.viewDetails}
                  <span aria-hidden="true">→</span>
                </span>
              </Link>
            )
          })}
        </div>
      ) : (
        <p className="rounded-xl border border-slate-200 bg-white p-6 text-center text-slate-600">
          {labels.noResults}
        </p>
      )}
    </>
  )
}
