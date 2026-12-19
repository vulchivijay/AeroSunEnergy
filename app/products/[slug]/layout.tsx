import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { createSeoMetadata } from '@/lib/seoMetadata'
import { products } from '@/lib/products'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const product = products.find((candidate) => candidate.slug === slug)

  if (!product) notFound()

  return createSeoMetadata({
    ...product.seo,
    openGraphImage: `/images/opengraph/products/${slug}.png`,
  })
}

export default function ProductLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <main className="min-h-screen bg-[#f3f6f7] text-slate-900">{children}</main>
}
