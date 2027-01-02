import { getRequestTranslations } from '@/lib/serverLocale'
import { SolarPlanningPage } from '@/app/components/pages/SolarPlanningPage'

export default async function RegionalSolarPlanningPage() {
  const t = await getRequestTranslations()

  return (
    <SolarPlanningPage
      content={t.solarPlanningPages.regional}
      formContent={t.contact.form}
    />
  )
}
