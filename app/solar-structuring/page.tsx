import { getRequestTranslations } from '@/lib/serverLocale'
import { SolarStructuringSections } from '@/app/components/pages/solar-structuring/SolarStructuringSections'

export default async function SolarStructuringPage() {
  const t = await getRequestTranslations()

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <SolarStructuringSections t={t} />
    </main>
  )
}
