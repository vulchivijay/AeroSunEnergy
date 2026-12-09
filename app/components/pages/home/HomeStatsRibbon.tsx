import { COLLECTIONS } from '@/lib/auth/collections'
import { getDatabase } from '@/lib/auth/database'
import type { Translations } from '@/lib/LocaleContext'
import { BadgeCheck, FileText, HardHat, UsersRound, Zap } from 'lucide-react'

async function getQuotationCounts(): Promise<{ requested: number; inProgress: number; completed: number }> {
  try {
    const database = await getDatabase()
    const quotations = database.collection(COLLECTIONS.contactSubmissions)
    const [requested, inProgress, completed] = await Promise.all([
      quotations.countDocuments(),
      quotations.countDocuments({
        status: /^in[\s_-]*progress$/i,
      }),
      quotations.countDocuments({
        status: /^completed$/i,
      }),
    ])

    return { requested, inProgress, completed }
  } catch (error) {
    console.error(
      'Unable to load public quotation counts.',
      error instanceof Error ? `${error.name}: ${error.message}` : 'UNKNOWN',
    )
    return { requested: 0, inProgress: 0, completed: 0 }
  }
}

export async function HomeStatsRibbon({ t }: { t: Translations }) {
  const content = t.home.statsRibbon
  const quotationCounts = await getQuotationCounts()
  const numberFormat = new Intl.NumberFormat('en-IN')
  const stats = [
    {
      id: 'quotation-requested',
      icon: FileText,
      label: content.quotationRequested,
      value: numberFormat.format(quotationCounts.requested),
      cardClass: 'from-amber-200/20 via-[#10342c] to-[#082a2c]',
      iconClass: 'rounded-xl border-amber-200/25 bg-amber-200/10 text-amber-200 -translate-y-1',
      displayClass: 'border-amber-200/20 text-amber-100 drop-shadow-[0_0_10px_rgba(251,191,36,0.35)]',
    },
    {
      id: 'happy-customers',
      icon: UsersRound,
      label: content.happyCustomers,
      value: numberFormat.format(quotationCounts.completed),
      cardClass: 'from-emerald-200/20 via-[#10342c] to-[#082a2c]',
      iconClass: 'rounded-full border-emerald-200/25 bg-emerald-200/10 text-emerald-200 translate-y-1',
      displayClass: 'border-emerald-200/20 text-emerald-100 drop-shadow-[0_0_10px_rgba(52,211,153,0.35)]',
    },
    {
      id: 'projects-in-progress',
      icon: HardHat,
      label: content.inProgressProjects,
      value: numberFormat.format(quotationCounts.inProgress),
      cardClass: 'from-cyan-200/20 via-[#10342c] to-[#082a2c]',
      iconClass: 'rounded-lg border-sky-200/25 bg-sky-200/10 text-sky-200 rotate-[-6deg]',
      displayClass: 'border-sky-200/20 text-sky-100 drop-shadow-[0_0_10px_rgba(56,189,248,0.35)]',
    },
    {
      id: 'installations-completed',
      icon: BadgeCheck,
      label: content.installationsCompleted,
      value: '0',
      cardClass: 'from-lime-200/20 via-[#10342c] to-[#082a2c]',
      iconClass: 'rounded-full border-lime-200/25 bg-lime-200/10 text-lime-200 scale-110',
      displayClass: 'border-lime-200/20 text-lime-100 drop-shadow-[0_0_10px_rgba(163,230,53,0.35)]',
    },
    {
      id: 'max-capacity',
      icon: Zap,
      label: content.maxCapacity,
      value: '0 kW',
      cardClass: 'from-orange-200/20 via-[#10342c] to-[#082a2c]',
      iconClass: 'rounded-xl border-orange-200/25 bg-orange-200/10 text-orange-200 translate-y-[-2px]',
      displayClass: 'border-orange-200/20 text-orange-100 drop-shadow-[0_0_10px_rgba(251,146,60,0.35)]',
    },
  ]

  return (
    <section
      aria-label={content.ariaLabel}
      className="relative isolate overflow-hidden px-4 py-7 text-white sm:py-9"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-36 h-80 w-80 rounded-full border border-amber-100/10">
        <div className="absolute inset-8 rounded-full border border-white/[0.06]" />
        <div className="absolute inset-16 rounded-full border border-white/[0.05]" />
      </div>
      <div className="relative mx-auto grid max-w-7xl grid-cols-2 items-center gap-3 md:grid-cols-4 lg:grid-cols-5">
        {stats.map((stat) => (
          <div
            key={stat.id}
            className={`group relative isolate flex min-h-[128px] items-center justify-center gap-2.5 rounded-xl border border-slate-700 bg-[#281f69]/50 p-3 shadow-md backdrop-blur-xl sm:min-h-[140px] sm:gap-3 sm:p-4 ${
              stat.cardClass
            } ${
              stat.id === 'max-capacity' ? 'col-span-2 md:col-span-2 md:col-start-2 lg:col-span-1 lg:col-start-auto' : ''
            }`}
          >
            <span className={`relative grid h-12 w-12 shrink-0 place-items-center border shadow-[0_0_22px_rgba(255,255,255,0.06)] transition-transform group-hover:scale-110 sm:h-14 sm:w-14 ${stat.iconClass}`}>
              <stat.icon aria-hidden="true" className="h-10 w-10" strokeWidth={1.9} />
            </span>
            <div className="flex min-w-0 flex-col items-center gap-1">
              <div className={`relative min-w-0 rounded-xl border bg-slate-950/35 px-2 py-1.5 text-center shadow-[inset_0_1px_8px_rgba(0,0,0,0.4)] ${stat.displayClass}`}>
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
