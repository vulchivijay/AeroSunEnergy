import type { Metadata } from 'next'

import { pageSeoMetadata } from '@/lib/seoMetadata'
export const metadata: Metadata = pageSeoMetadata.aboutProductCatalogue

export default function ProductCatalogueLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
