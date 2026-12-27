import {
  BadgeCheck,
  Calculator,
  ChevronRight,
  ClipboardCheck,
  FileCheck2,
  FileText,
  Handshake,
  Hourglass,
  Receipt,
  Rocket,
  ShieldCheck,
  Store,
  UserRound,
  Users,
  type LucideIcon,
} from 'lucide-react'
import type { Translations } from '@/lib/LocaleContext'

const governanceIcons: LucideIcon[] = [
  FileCheck2,
  Users,
  Receipt,
  ClipboardCheck,
  Calculator,
  ShieldCheck,
  UserRound,
  Store,
  Rocket,
  FileText,
]

const governanceStatusStyles = {
  approved: {
    badge: 'border-emerald-200 bg-emerald-100 text-emerald-900',
    dot: 'bg-emerald-600',
  },
  inProcess: {
    badge: 'border-amber-200 bg-amber-100 text-amber-950',
    dot: 'bg-amber-500',
  },
  appointment: {
    badge: 'border-blue-200 bg-blue-100 text-blue-950',
    dot: 'bg-blue-600',
  },
}

function getGovernanceStatusStyle(statusType: string) {
  if (statusType === 'approved') return governanceStatusStyles.approved
  if (statusType === 'inProcess') return governanceStatusStyles.inProcess
  if (statusType === 'appointment') return governanceStatusStyles.appointment
  throw new Error(`Unknown governance status type: ${statusType}`)
}

export function AboutStorySection({ t }: { t: Translations }) {
  const a = t.about
  const content = a.pageContent
  const pageStrings = {
    storyBadge: a.storyBadge,
    storyHeading: a.storyHeading,
  }

  return (
    <section className="bg-linear-to-br from-[#f1f2f6] to-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
        <div className="grid gap-5 border-b border-slate-200 pb-7 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end sm:gap-x-8 lg:gap-x-12 lg:pb-9">
          <h2 className="mt-0 max-w-4xl border-l-[3px] border-[#087a61] pl-5 text-[#152b29] text-2xl sm:text-3xl font-semibold tracking-tight! leading-snug">
            {pageStrings.storyHeading}
          </h2>
          <p className="mb-1 inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-white/75 px-4 py-2 uppercase text-[#137c63] before:h-2 before:w-2 before:shrink-0 before:self-center before:align-middle before:rounded-full before:bg-current before:content-[''] text-sm font-semibold tracking-wide leading-5">
            {pageStrings.storyBadge}
          </p>
          <div className="h-px w-full bg-linear-to-r from-[#137c63]/25 via-amber-500/25 to-transparent sm:col-span-2" />
        </div>
        <div className="grid gap-7 pt-8 text-sm leading-7 text-slate-600 sm:grid-cols-2 sm:text-base sm:leading-8 lg:grid-cols-3 lg:gap-10">
          <p className="border-l-2 border-slate-200 pl-5 text-base font-normal tracking-normal leading-6 sm:leading-7">
            {content.founderBioParagraph1.map((segment, index) => {
              const text = index === 0 || index === 2
              return text ? (
                <strong
                  key={segment}
                  className={
                    index === 0
                      ? 'font-bold text-[#152b29] tracking-normal'
                      : 'font-bold text-[#137c63] tracking-normal'
                  }
                >
                  {segment}
                </strong>
              ) : (
                segment
              )
            })}
          </p>
          <p className="border-l-2 border-slate-200 pl-5 text-base font-normal tracking-normal leading-6 sm:leading-7">
            {content.founderBioParagraph2.map((segment, index) =>
              index === 1 ? (
                <strong key={segment} className="font-bold text-[#137c63] tracking-normal">
                  {segment}
                </strong>
              ) : (
                segment
              ),
            )}
          </p>
          <p className="border-l-2 border-slate-200 pl-5 text-base font-normal tracking-normal leading-6 sm:leading-7">
            {content.founderBioParagraph3}
          </p>
        </div>
      </div>
    </section>
  )
}

export function AboutGovernanceSection({ t }: { t: Translations }) {
  const a = t.about
  const content = a.pageContent
  const approvalRowsData = a.governanceRows
  const counts = {
    approved: approvalRowsData.filter((row) => row.statusType === 'approved').length,
    inProcess: approvalRowsData.filter((row) => row.statusType === 'inProcess').length,
    appointments: approvalRowsData.filter((row) => row.statusType === 'appointment').length,
  }
  const summaryCards = [
    {
      value: counts.approved,
      label: content.approvedRecordsLabel,
      icon: BadgeCheck,
      style: 'border-sky-200 bg-sky-50 text-sky-950',
      iconStyle: 'bg-sky-700 text-white',
      dividerStyle: 'bg-sky-600',
    },
    {
      value: counts.inProcess,
      label: content.underProcessLabel,
      icon: Hourglass,
      style: 'border-amber-200 bg-amber-50 text-amber-950',
      iconStyle: 'bg-amber-400 text-amber-950',
      dividerStyle: 'bg-amber-500',
    },
    {
      value: counts.appointments,
      label: content.professionalAppointmentsLabel,
      icon: Users,
      style: 'border-violet-200 bg-violet-50 text-violet-950',
      iconStyle: 'bg-violet-100 text-violet-900',
      dividerStyle: 'bg-violet-500',
    },
  ]

  return (
    <section
      id="compliance"
      aria-labelledby="governance-title"
      className="border-y border-slate-200"
    >
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-4 lg:py-12">
        <div className="overflow-hidden rounded-3xl">
          <header className="relative isolate min-h-[188px] overflow-hidden rounded-3xl bg-[#0b1838] px-4 py-4 text-white shadow-sm sm:px-6 sm:py-5 lg:px-8">
            <div className="absolute inset-0 -z-10" aria-hidden="true">
              <div className="absolute inset-0 bg-[url('/images/projects/1/1.png')] bg-cover bg-center" />
              <div className="absolute inset-0 bg-[linear-gradient(100deg,#0b1838_0%,rgba(11,24,56,0.96)_40%,rgba(11,24,56,0.08)_100%)]" />
              <div className="absolute inset-0 bg-linear-to-t from-[#0b1838]/45 via-transparent to-transparent" />
              <div className="absolute -right-24 -top-36 h-80 w-80 rounded-full border-[18px] border-sky-300/40" />
            </div>
            <div className="relative grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_auto]">
              <div className="max-w-[32rem]">
                <p className="inline-flex items-center gap-3 uppercase text-emerald-50 text-sm font-semibold tracking-wide leading-5">
                  <span className="h-1 w-7 rounded-full bg-amber-400" aria-hidden="true" />
                  {a.governanceBadge}
                  <span
                    className="hidden h-px w-20 bg-sky-300/50 sm:inline-block"
                    aria-hidden="true"
                  />
                </p>
                <h2
                  id="governance-title"
                  className="mt-2 max-w-[32rem] text-white text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight! leading-[1.03]"
                >
                  {a.governanceHeading}
                </h2>
                <p className="mt-2 max-w-2xl text-emerald-50/90 text-sm sm:text-base font-normal tracking-normal leading-6 sm:leading-7">
                  {a.governanceDescription}
                </p>
              </div>
              <div className="flex items-center gap-4 sm:gap-6">
                <div
                  className="relative h-24 w-24 shrink-0 items-center justify-center rounded-full border-8 border-sky-100/30 bg-sky-300/15 text-sky-50 sm:flex"
                  aria-hidden="true"
                >
                  <ShieldCheck className="h-16 w-16" strokeWidth={1.7} />
                </div>
                <div className="flex w-fit items-center gap-3 rounded-2xl border-2 border-amber-300/80 bg-slate-950/70 px-4 py-3 shadow-lg backdrop-blur-sm">
                  <span className="text-3xl font-bold leading-none text-amber-300 tracking-normal tabular-nums">
                    {String(approvalRowsData.length).padStart(2, '0')}
                  </span>
                  <span className="max-w-24 border-l border-amber-300/60 pl-3 uppercase text-white text-sm font-semibold tracking-wide leading-5">
                    {content.companyRecordsLabel}
                  </span>
                </div>
              </div>
            </div>
          </header>
          <div className="grid gap-3 py-4 sm:grid-cols-3 sm:gap-4 sm:py-5">
            {summaryCards.map((card) => {
              const Icon = card.icon
              return (
                <div
                  key={card.label}
                  className={`flex min-h-20 items-center gap-2 rounded-2xl border px-3 py-3 shadow-sm sm:gap-3 sm:px-4 ${card.style}`}
                >
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${card.iconStyle}`}
                    aria-hidden="true"
                  >
                    <Icon className="h-6 w-6" strokeWidth={2} />
                  </span>
                  <span className={`h-12 w-px shrink-0 ${card.dividerStyle}`} aria-hidden="true" />
                  <span className="min-w-0">
                    <span className="block text-3xl font-bold leading-none tracking-normal tabular-nums">
                      {String(card.value).padStart(2, '0')}
                    </span>
                    <span className="mt-1 block whitespace-nowrap text-sm font-medium leading-5 sm:text-sm">
                      {card.label}
                    </span>
                  </span>
                </div>
              )
            })}
          </div>
          <div className="grid gap-3 lg:grid-cols-2">
            {approvalRowsData.map((row, index) => {
              const Icon = governanceIcons[index] ?? FileCheck2
              const statusStyle = getGovernanceStatusStyle(row.statusType)
              return (
                <article
                  key={row.label}
                  className="relative flex min-h-[68px] items-center gap-2 rounded-2xl border border-slate-200 bg-[linear-gradient(120deg,#ffffff_0%,#f8f9fc_100%)] p-2 shadow-[0_5px_16px_rgba(30,41,59,0.08)] transition-shadow hover:shadow-[0_9px_22px_rgba(30,41,59,0.12)] sm:gap-2.5 sm:p-2.5 ml-12"
                >
                  <div className="absolute -left-8 sm:-left-9 top-1 sm:top-1.25 flex h-12 w-9 shrink-0 items-center justify-center bg-linear-to-b from-slate-700 to-indigo-950 text-white [clip-path:polygon(0_0,100%_0,82%_100%,0_100%)] sm:h-14 sm:w-10">
                    <span className="pr-1 font-mono text-sm font-bold tracking-normal tabular-nums sm:text-sm">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sky-100 text-indigo-900 sm:h-11 sm:w-11"
                    aria-hidden="true"
                  >
                    <Icon className="h-6 w-6" strokeWidth={1.8} />
                  </span>
                  <span className="h-10 w-px shrink-0 bg-amber-400" aria-hidden="true" />
                  <div className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-x-2 gap-y-1">
                    <h3 className="min-w-0 flex-1 text-sm font-semibold leading-4 text-[#102b33] sm:text-sm sm:leading-5">
                      {row.label}
                    </h3>
                    <span
                      className={`inline-flex max-w-full shrink-0 items-center gap-1 rounded-full border px-2 py-1 text-[10px] font-semibold leading-4 sm:gap-1.5 sm:px-2.5 sm:text-xs ${statusStyle.badge}`}
                    >
                      <span
                        className={`h-2 w-2 shrink-0 rounded-full ${statusStyle.dot}`}
                        aria-hidden="true"
                      />
                      <span className="truncate">{row.status}</span>
                    </span>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-indigo-700" aria-hidden="true" />
                </article>
              )
            })}
          </div>
          <div className="relative mt-4 hidden items-center gap-3 overflow-hidden rounded-2xl border border-amber-200 bg-linear-to-r from-amber-50 via-slate-50 to-indigo-50 px-4 py-4 sm:gap-4 sm:px-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 right-0 h-32 w-64 rotate-[-12deg] rounded-full border-[18px] border-indigo-300/30"
            />
            <Handshake
              className="relative h-8 w-8 shrink-0 text-indigo-900"
              strokeWidth={2}
              aria-hidden="true"
            />
            <span className="relative h-9 w-px shrink-0 bg-amber-500" aria-hidden="true" />
            <p className="relative text-sm font-medium leading-6 text-slate-800 sm:text-base sm:leading-7">
              {content.governanceCommitment}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
