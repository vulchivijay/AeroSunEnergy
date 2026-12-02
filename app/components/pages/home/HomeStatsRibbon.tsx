import { COLLECTIONS } from '@/lib/auth/collections'
import { getDatabase } from '@/lib/auth/database'
import type { Translations } from '@/lib/LocaleContext'
import { BadgeCheck, FileText, HardHat, UsersRound, Zap } from 'lucide-react'

async function getPeopleQuotedCount(): Promise<number | null> {
  try {
    const database = await getDatabase()
    return await database
      .collection(COLLECTIONS.submissions)
      .countDocuments({ form_type: 'customer_enquiry' })
  } catch (error) {
    console.error(
      'Unable to load the public quote count.',
      error instanceof Error ? error.name : 'UNKNOWN',
    )
    return null
  }
}

export async function HomeStatsRibbon({ t }: { t: Translations }) {
  const content = t.home.statsRibbon
  const peopleQuotedCount = await getPeopleQuotedCount()
  const numberFormat = new Intl.NumberFormat('en-IN')
  const stats = [
    {
      id: 'quotation-requested',
      icon: FileText,
      label: content.quotationRequested,
      value: peopleQuotedCount === null ? content.unavailable : numberFormat.format(peopleQuotedCount),
      cardClass: 'from-amber-300/15 via-[#10342c] to-[#071b2b]',
      iconClass: 'rounded-xl border-amber-200/25 bg-amber-200/10 text-amber-200 -translate-y-1',
      displayClass: 'border-amber-200/20 text-amber-100 drop-shadow-[0_0_10px_rgba(251,191,36,0.35)]',
    },
    {
      id: 'happy-customers',
      icon: UsersRound,
      label: content.happyCustomers,
      value: '0',
      cardClass: 'from-emerald-300/15 via-[#10342c] to-[#071b2b]',
      iconClass: 'rounded-full border-emerald-200/25 bg-emerald-200/10 text-emerald-200 translate-y-1',
      displayClass: 'border-emerald-200/20 text-emerald-100 drop-shadow-[0_0_10px_rgba(52,211,153,0.35)]',
    },
    {
      id: 'projects-in-progress',
      icon: HardHat,
      label: content.inProgressProjects,
      value: '1',
      cardClass: 'from-sky-300/15 via-[#10342c] to-[#071b2b]',
      iconClass: 'rounded-lg border-sky-200/25 bg-sky-200/10 text-sky-200 rotate-[-6deg]',
      displayClass: 'border-sky-200/20 text-sky-100 drop-shadow-[0_0_10px_rgba(56,189,248,0.35)]',
    },
    {
      id: 'installations-completed',
      icon: BadgeCheck,
      label: content.installationsCompleted,
      value: '0',
      cardClass: 'from-lime-300/15 via-[#10342c] to-[#071b2b]',
      iconClass: 'rounded-full border-lime-200/25 bg-lime-200/10 text-lime-200 scale-110',
      displayClass: 'border-lime-200/20 text-lime-100 drop-shadow-[0_0_10px_rgba(163,230,53,0.35)]',
    },
    {
      id: 'max-capacity',
      icon: Zap,
      label: content.maxCapacity,
      value: '0 kW',
      cardClass: 'from-orange-300/15 via-[#10342c] to-[#071b2b]',
      iconClass: 'rounded-xl border-orange-200/25 bg-orange-200/10 text-orange-200 translate-y-[-2px]',
      displayClass: 'border-orange-200/20 text-orange-100 drop-shadow-[0_0_10px_rgba(251,146,60,0.35)]',
    },
  ]

  return (
    <section
      aria-label={content.ariaLabel}
      className="relative isolate overflow-hidden border-y border-white/10 bg-[linear-gradient(115deg,#061d1a_0%,#0b432d_48%,#102b48_100%)] px-4 py-7 text-white sm:py-9"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_18%_0%,rgba(16,185,129,0.2),transparent_45%),radial-gradient(ellipse_at_88%_100%,rgba(56,189,248,0.18),transparent_45%)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-36 h-80 w-80 rounded-full border border-amber-100/10">
        <div className="absolute inset-8 rounded-full border border-white/[0.06]" />
        <div className="absolute inset-16 rounded-full border border-white/[0.05]" />
      </div>
      <div className="relative mx-auto grid max-w-7xl grid-cols-2 items-center gap-3 md:grid-cols-4 lg:grid-cols-5">
        {stats.map((stat) => (
          <div
            key={stat.id}
            className={`group relative isolate flex min-h-28 items-center justify-center gap-2.5 overflow-hidden rounded-[1.4rem] px-2.5 py-4 shadow-[0_16px_34px_-24px_rgba(0,0,0,0.8)] backdrop-blur-sm transition duration-200 hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgba(0,0,0,0.9)] sm:gap-3 sm:px-3 ${
              stat.cardClass
            } ${
              stat.id === 'max-capacity' ? 'col-span-2 md:col-span-2 md:col-start-2 lg:col-span-1 lg:col-start-auto' : ''
            }`}
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-10 -right-8 h-24 w-24 rounded-full bg-white/[0.035] blur-xl transition group-hover:bg-white/[0.08]" />
            <span className={`relative grid h-12 w-12 shrink-0 place-items-center border shadow-[0_0_22px_rgba(255,255,255,0.06)] transition-transform group-hover:scale-110 sm:h-14 sm:w-14 ${stat.iconClass}`}>
              <stat.icon aria-hidden="true" className="h-10 w-10" strokeWidth={1.9} />
            </span>
            <div className={`relative rounded-xl border bg-slate-950/35 px-2 py-1.5 shadow-[inset_0_1px_8px_rgba(0,0,0,0.4)] ${stat.displayClass}`}>
              <p className="font-[family-name:var(--font-digital)] text-xl font-bold tabular-nums tracking-wider sm:text-2xl lg:text-3xl">
                {stat.value}
              </p>
              <p className="sr-only">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
