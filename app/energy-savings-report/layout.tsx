import type { Metadata } from 'next'
import { generateEnergySavingsReportMetadata } from '@/lib/seoMetadata'

export async function generateMetadata(): Promise<Metadata> {
  return generateEnergySavingsReportMetadata()
}

export default function EnergySavingsReportLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
