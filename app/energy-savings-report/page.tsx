import { getRequestTranslations } from '@/lib/serverLocale'
import { EnergySavingsReportFormSection } from '@/app/components/pages/energy-savings-report/EnergySavingsReportFormSection'
import { EnergySavingsReportHeroSections } from '@/app/components/pages/energy-savings-report/EnergySavingsReportHeroSections'
import { EnergySavingsReportOverviewSections } from '@/app/components/pages/energy-savings-report/EnergySavingsReportOverviewSections'
import { EnergySavingsReportProcessSections } from '@/app/components/pages/energy-savings-report/EnergySavingsReportProcessSections'
import { EnergySavingsReportStructuredData } from '@/app/components/pages/energy-savings-report/EnergySavingsReportStructuredData'

export default async function EnergySavingsReportPage() {
  const t = await getRequestTranslations()

  return (
    <main className="overflow-hidden bg-white text-slate-900">
      <EnergySavingsReportStructuredData t={t} />
      <EnergySavingsReportHeroSections t={t} />
      <EnergySavingsReportOverviewSections t={t} />
      <EnergySavingsReportProcessSections t={t} />
      <EnergySavingsReportFormSection t={t} />
    </main>
  )
}
