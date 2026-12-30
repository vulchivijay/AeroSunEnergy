import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getProjectCategorySeoMetadata } from '@/lib/seoMetadata'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const metadata = getProjectCategorySeoMetadata(slug)

  if (!metadata) notFound()
  return metadata
}

export default function ProjectCategoryLayout({ children }: { children: React.ReactNode }) {
  return <main className="min-h-screen bg-slate-50 text-slate-900">{children}</main>
}
