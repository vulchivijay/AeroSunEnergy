import { getRequestTranslations } from '@/lib/serverLocale'
import { SolarPlanningPage } from '@/app/components/pages/SolarPlanningPage'

export default async function PmSuryaGharPage() {
  const t = await getRequestTranslations()
  return (
    <SolarPlanningPage
      content={t.solarPlanningPages.design}
      formContent={t.contact.form}
    />
  )
}
