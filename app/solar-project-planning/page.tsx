import { getRequestTranslations } from '@/lib/serverLocale'
import { SolarPlanningPage } from '@/app/components/pages/SolarPlanningPage'

export default async function SolarProjectPlanningPage() {
  const t = await getRequestTranslations()
  return (
    <SolarPlanningPage
      content={t.solarPlanningPages.overview}
      formContent={t.contact.form}
    />
  )
}
