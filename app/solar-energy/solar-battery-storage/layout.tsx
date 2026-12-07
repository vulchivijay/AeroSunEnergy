import type { Metadata } from 'next'
import { pageSeoMetadata } from '@/lib/seoMetadata'

export const metadata: Metadata = pageSeoMetadata.solarBatteryStorage

export default function SolarBatteryStorageLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
