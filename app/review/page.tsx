import { ReviewForm } from '@/app/components/reviews/ReviewForm'
import { getRequestTranslations } from '@/lib/serverLocale'

export default async function ReviewPage() {
  const t = await getRequestTranslations()

  return (
    <main className="min-h-screen bg-gradient-to-br from-white via-violet-50/50 to-slate-100 px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <ReviewForm content={t.reviewPage} />
    </main>
  )
}
