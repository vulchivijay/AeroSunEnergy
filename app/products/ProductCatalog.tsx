'use client'

import { useMemo, useState } from 'react'

type CatalogProduct = {
  id: string
  name: string
  category: string
  priority?: string
  description?: string
  features?: string[]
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
    searchLabel: string
    searchPlaceholder: string
    noResults: string
    highPriority: string
    mediumPriority: string
  }
}

export default function ProductCatalog({ categories, items, labels }: ProductCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState('')
  const [search, setSearch] = useState('')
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
      ].join(' ').toLocaleLowerCase()

      return matchesCategory && (!query || searchableText.includes(query))
    })
  }, [categoryLabels, items, search, selectedCategory])

  return (
    <>
      <div className="mb-8 space-y-5">
        <div>
          <label htmlFor="product-search" className="mb-2 block text-sm font-semibold text-slate-800">
            {labels.searchLabel}
          </label>
          <input
            id="product-search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={labels.searchPlaceholder}
            className="min-h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-base text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20 sm:max-w-xl"
          />
        </div>

        <div className="flex flex-wrap gap-2" aria-label={labels.allCategories}>
          <button
            type="button"
            aria-pressed={!selectedCategory}
            onClick={() => setSelectedCategory('')}
            className={`min-h-10 rounded-full border px-4 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
              !selectedCategory
                ? 'border-teal-800 bg-teal-800 text-white'
                : 'border-slate-300 bg-white text-slate-700 hover:border-teal-700'
            }`}
          >
            {labels.allCategories}
            <span className="ml-2 opacity-75">{items.length}</span>
          </button>
          {categories.map((category) => {
            const count = items.filter((product) => product.category === category.id).length
            const isSelected = selectedCategory === category.id

            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedCategory(isSelected ? '' : category.id)}
                className={`min-h-10 rounded-full border px-4 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
                  isSelected
                    ? 'border-teal-800 bg-teal-800 text-white'
                    : 'border-slate-300 bg-white text-slate-700 hover:border-teal-700'
                }`}
              >
                {category.label}
                <span className="ml-2 opacity-75">{count}</span>
              </button>
            )
          })}
        </div>
      </div>

      {filteredItems.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
          {filteredItems.map((product, index) => {
            const isMedium = product.priority === 'medium'

            return (
              <article
                key={product.id}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-xs font-bold tracking-widest text-teal-800">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {product.priority && (
                    <span className={`rounded-full px-3 py-1 text-xs font-bold ${
                      isMedium
                        ? 'bg-amber-50 text-amber-800'
                        : 'bg-teal-50 text-teal-800'
                    }`}>
                      {isMedium ? labels.mediumPriority : labels.highPriority}
                    </span>
                  )}
                </div>
                <p className="mt-4 text-xs font-bold uppercase tracking-[0.12em] text-teal-800">
                  {categoryLabels.get(product.category)}
                </p>
                <h2 className="mt-3 text-lg font-semibold leading-snug text-slate-950">
                  {product.name}
                </h2>
                {product.description && (
                  <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">
                    {product.description}
                  </p>
                )}
                {product.features && product.features.length > 0 && (
                  <ul className="mt-4 space-y-2">
                    {product.features.map((feature) => (
                      <li key={feature} className="flex gap-2 text-sm leading-6 text-slate-700">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600" aria-hidden="true" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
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
