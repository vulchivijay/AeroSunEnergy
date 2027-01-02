import { COLLECTIONS } from '@/lib/auth/collections'
import { getDatabase } from '@/lib/auth/database'
import type { Translations } from '@/lib/LocaleContext'
import { UsersRound } from 'lucide-react'

async function getCompletedCustomerCount(): Promise<number | null> {
  try {
    const database = await getDatabase()
    return await database.collection(COLLECTIONS.contactSubmissions).countDocuments({
      status: /^completed$/i,
    })
  } catch (error) {
    console.error(
      'Unable to load public customer counts.',
      error instanceof Error ? `${error.name}: ${error.message}` : 'UNKNOWN',
    )
    return null
  }
}

export async function HomeStatsRibbon({ t }: { t: Translations }) {
  const content = t.home.statsRibbon
  const completedCustomerCount = await getCompletedCustomerCount()
  if (completedCustomerCount === null || completedCustomerCount === 0) return null

  const numberFormat = new Intl.NumberFormat('en-IN')
  const stats = [
    {
      id: 'happy-customers',
      icon: UsersRound,
      label: content.happyCustomers,
      value: numberFormat.format(completedCustomerCount),
      cardClass: 'from-violet-200/20 via-[#201b53] to-[#101238]',
      iconClass: 'rounded-full border-violet-200/25 bg-violet-200/10 text-violet-200 translate-y-1',
      displayClass:
        'border-violet-200/20 text-violet-100 drop-shadow-[0_0_10px_rgba(167,139,250,0.35)]',
    },
  ]

  return (
    <section
      aria-label={content.ariaLabel}
      className="relative isolate overflow-hidden px-4 py-7 text-white sm:py-9"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-36 h-80 w-80 rounded-full border border-amber-100/10"
      >
        <div className="absolute inset-8 rounded-full border border-white/[0.06]" />
        <div className="absolute inset-16 rounded-full border border-white/[0.05]" />
      </div>
      <div
        className="relative mx-auto grid max-w-7xl items-center gap-3"
        style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))' }}
      >
        {stats.map((stat) => (
          <div
            key={stat.id}
            className={`group relative isolate flex min-h-[128px] items-center justify-center gap-2.5 rounded-xl border border-slate-700 bg-[#281f69]/50 p-3 shadow-md backdrop-blur-xl sm:min-h-[140px] sm:gap-3 sm:p-4 ${stat.cardClass}`}
          >
            <span
              className={`relative grid h-12 w-12 shrink-0 place-items-center border shadow-[0_0_22px_rgba(255,255,255,0.06)] transition-transform group-hover:scale-110 sm:h-14 sm:w-14 ${stat.iconClass}`}
            >
              <stat.icon aria-hidden="true" className="h-10 w-10" strokeWidth={1.9} />
            </span>
            <div className="flex min-w-0 flex-col items-center gap-1">
              <div
                className={`relative min-w-0 rounded-xl border bg-slate-950/35 px-2 py-1.5 text-center shadow-[inset_0_1px_8px_rgba(0,0,0,0.4)] ${stat.displayClass}`}
              >
                <p className="font-[family-name:var(--font-digital)] text-xl font-semibold tabular-nums tracking-wider sm:text-2xl lg:text-3xl">
                  {stat.value}
                </p>
              </div>
              <p className="text-xs font-medium leading-tight text-white/85 text-center">
                {stat.label}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
