import { getRequestTranslations } from '@/lib/serverLocale'
import { SolarPlanningPage } from '@/app/components/pages/SolarPlanningPage'

export default async function FinancePage() {
  const t = await getRequestTranslations()
  return (
    <SolarPlanningPage
      content={t.solarPlanningPages.financing}
      formContent={t.contact.form}
    />
  )
}
