import { getRequestTranslations } from '@/lib/serverLocale'
import { SolarPlanningPage } from '@/app/components/pages/SolarPlanningPage'

export default async function SiteFeasibilityPage() {
  const t = await getRequestTranslations()

  return (
    <SolarPlanningPage
      content={t.solarPlanningPages.feasibility}
      formContent={t.contact.form}
    />
  )
}
