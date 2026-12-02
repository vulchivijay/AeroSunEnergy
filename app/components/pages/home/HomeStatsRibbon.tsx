import { COLLECTIONS } from '@/lib/auth/collections'
import { getDatabase } from '@/lib/auth/database'
import type { Translations } from '@/lib/LocaleContext'

async function getPeopleQuotedCount(): Promise<number | null> {
  try {
    const database = await getDatabase()
    const emails = await database
      .collection(COLLECTIONS.submissions)
      .distinct<string | number>('payload.customer_email', { form_type: 'customer_enquiry' })

    return new Set(
      emails
        .filter((email): email is string => typeof email === 'string')
        .map((email) => email.trim().toLowerCase())
        .filter(Boolean),
    ).size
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
      label: content.quotationRequested,
      value: peopleQuotedCount === null ? content.unavailable : numberFormat.format(peopleQuotedCount),
    },
    { label: content.happyCustomers, value: '0' },
    { label: content.installationsCompleted, value: '0' },
    { label: content.inProgressProjects, value: '1' },
    { label: content.maxCapacity, value: '0 kW' },
  ]

  return (
    <section
      aria-label={content.ariaLabel}
      className="relative overflow-hidden border-y border-emerald-950/10 bg-[#0b4327] text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(245,158,11,0.2),transparent_58%)]"
      />
      <div className="relative mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-white/15 md:grid-cols-5 md:divide-y-0">
        {stats.map((stat) => (
          <div key={stat.label} className="px-3 py-5 text-center sm:px-6 sm:py-6">
            <p className="font-[family-name:var(--font-digital)] text-3xl font-bold tabular-nums tracking-tight text-amber-300 sm:text-4xl">
              {stat.value}
            </p>
            <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-emerald-50/85 sm:text-xs">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
