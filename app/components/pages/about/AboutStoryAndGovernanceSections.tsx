import { BadgeCheck, Calculator, ChevronRight, ClipboardCheck, FileCheck2, FileText, Handshake, Hourglass, Receipt, Rocket, ShieldCheck, Store, UserRound, Users, type LucideIcon } from "lucide-react";
import { OptimizedImage } from "@/app/components/ui";
import { DigitalNumber } from "@/app/components/ui/DigitalNumber";
import type { Translations } from '@/lib/LocaleContext';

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
      <section className="bg-gradient-to-br from-[#f1f2f6] to-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
          <div className="grid gap-5 border-b border-slate-200 pb-7 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end sm:gap-x-8 lg:gap-x-12 lg:pb-9">
            <h2 className="mt-0 max-w-4xl border-l-[3px] border-[#087a61] pl-5 text-[#152b29] text-2xl sm:text-3xl font-semibold !tracking-tight leading-snug">
              {pageStrings.storyHeading}
            </h2>
            <p className="mb-1 inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-white/75 px-4 py-2 uppercase text-[#137c63] before:h-2 before:w-2 before:shrink-0 before:self-center before:align-middle before:rounded-full before:bg-current before:content-[''] text-xs font-semibold tracking-wide leading-5">{pageStrings.storyBadge}</p>
            <div className="h-px w-full bg-gradient-to-r from-[#137c63]/25 via-amber-500/25 to-transparent sm:col-span-2" />
          </div>
          <div className="grid gap-7 pt-8 text-sm leading-7 text-slate-600 sm:grid-cols-2 sm:text-base sm:leading-8 lg:grid-cols-3 lg:gap-10">
            <p className="border-l-2 border-slate-200 pl-5 text-base font-normal tracking-normal leading-6 sm:leading-7">
              {content.founderBioParagraph1.map((segment, index) => {
                      const text = index === 0 || index === 2
                      return text ? (
                        <strong key={segment} className={index === 0 ? 'font-bold text-[#152b29] tracking-normal' : 'font-bold text-[#137c63] tracking-normal'}>
                          {segment}
                        </strong>
                      ) : segment
                    })}
            </p>
            <p className="border-l-2 border-slate-200 pl-5 text-base font-normal tracking-normal leading-6 sm:leading-7">
              {content.founderBioParagraph2.map((segment, index) => index === 1 ? (
                <strong key={segment} className="font-bold text-[#137c63] tracking-normal">{segment}</strong>
                    ) : segment)}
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
      style: 'border-emerald-200 bg-emerald-50 text-emerald-950',
      iconStyle: 'bg-emerald-500 text-white',
      dividerStyle: 'bg-emerald-500',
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
      style: 'border-blue-200 bg-blue-50 text-blue-950',
      iconStyle: 'bg-blue-100 text-blue-900',
      dividerStyle: 'bg-blue-500',
    },
  ]

  return (
      <section id="compliance" aria-labelledby="governance-title" className="border-y border-[#d6e8e3] bg-[#f5faf8]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-10 lg:py-12">
          <div className="overflow-hidden rounded-3xl border border-emerald-100 bg-white p-3 shadow-[0_18px_50px_rgba(7,94,88,0.08)] sm:p-4">
            <header className="relative isolate overflow-hidden rounded-2xl bg-[#063c3b] px-5 py-7 text-white shadow-sm sm:px-8 sm:py-8 lg:px-10">
              <div className="absolute inset-0 -z-10" aria-hidden="true">
                <OptimizedImage
                  src="/images/slider/slider-5.webp"
                  alt=""
                  fill
                  sizes="100vw"
                  className="object-cover object-center opacity-60"
                />
                <div className="absolute inset-0 bg-[linear-gradient(100deg,#063c3b_0%,rgba(6,60,59,0.96)_38%,rgba(6,60,59,0.35)_100%)]" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#063c3b]/45 via-transparent to-transparent" />
                <div className="absolute -right-24 -top-36 h-80 w-80 rounded-full border-[18px] border-lime-300/40" />
              </div>
              <div className="pointer-events-none absolute -right-14 -top-28 -z-10 h-80 w-80 rounded-full border border-teal-100/20" aria-hidden="true" />
              <div className="pointer-events-none absolute -right-2 -top-20 -z-10 h-64 w-64 rounded-full border border-teal-100/15" aria-hidden="true" />
              <div className="relative grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_auto]">
                <div className="max-w-3xl">
                  <p className="inline-flex items-center gap-3 uppercase text-emerald-50 text-xs font-semibold tracking-wide leading-5">
                    <span className="h-1 w-7 rounded-full bg-lime-400" aria-hidden="true" />
                    {a.governanceBadge}
                    <span className="hidden h-px w-20 bg-emerald-300/50 sm:inline-block" aria-hidden="true" />
                  </p>
                  <h2 id="governance-title" className="mt-3 max-w-3xl text-white text-3xl sm:text-4xl lg:text-5xl font-bold !tracking-tight leading-tight">
                    {a.governanceHeading}
                  </h2>
                  <p className="mt-2 max-w-2xl text-emerald-50/90 text-sm sm:text-base font-normal tracking-normal leading-6 sm:leading-7">
                    {a.governanceDescription}
                  </p>
                </div>
                <div className="flex items-center gap-4 sm:gap-6">
                  <div className="relative hidden h-24 w-28 items-center justify-center sm:flex" aria-hidden="true">
                    <div className="absolute h-20 w-16 rotate-6 rounded-xl border-2 border-teal-100/50 bg-teal-50/10" />
                    <div className="relative flex h-20 w-16 -rotate-6 items-center justify-center rounded-xl border-2 border-teal-100 bg-white text-[#087a61] shadow-sm">
                      <FileCheck2 className="h-11 w-11" strokeWidth={1.6} />
                    </div>
                    <BadgeCheck className="absolute bottom-0 right-1 h-9 w-9 rounded-full bg-amber-300 text-[#075e4b]" strokeWidth={2} />
                  </div>
                  <div className="flex w-fit items-center gap-3 rounded-2xl border-2 border-lime-300/80 bg-emerald-950/60 px-4 py-3 shadow-lg backdrop-blur-sm">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-lime-200" aria-hidden="true">
                      <ShieldCheck className="h-7 w-7" strokeWidth={1.8} />
                    </span>
                    <span className="text-3xl font-bold leading-none text-lime-300 tracking-normal tabular-nums">
                      <DigitalNumber value={String(approvalRowsData.length).padStart(2, '0')} />
                    </span>
                    <span className="max-w-24 border-l border-lime-300/60 pl-3 uppercase text-white text-xs font-semibold tracking-wide leading-5">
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
                  <div key={card.label} className={`flex min-h-20 items-center gap-3 rounded-2xl border px-4 py-3 shadow-sm sm:gap-4 sm:px-5 ${card.style}`}>
                    <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${card.iconStyle}`} aria-hidden="true">
                      <Icon className="h-6 w-6" strokeWidth={2} />
                    </span>
                    <span className={`h-12 w-px shrink-0 ${card.dividerStyle}`} aria-hidden="true" />
                    <span className="text-3xl font-bold leading-none tracking-normal tabular-nums">
                      <DigitalNumber value={String(card.value).padStart(2, '0')} />
                    </span>
                    <span className="text-sm font-medium leading-5 sm:text-base">
                      {card.label}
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
                    className="flex min-h-20 items-center gap-2 overflow-hidden rounded-2xl border border-[#d8e7e5] bg-[linear-gradient(120deg,#ffffff_0%,#f8fcfb_100%)] p-2.5 shadow-[0_5px_16px_rgba(7,94,88,0.08)] transition-shadow hover:shadow-[0_9px_22px_rgba(7,94,88,0.12)] sm:gap-3 sm:p-3"
                  >
                    <div className="flex h-14 w-10 shrink-0 items-center justify-center bg-gradient-to-b from-emerald-600 to-emerald-800 text-white [clip-path:polygon(0_0,100%_0,82%_100%,0_100%)] sm:w-11">
                      <span className="pr-1 font-mono text-sm font-bold tracking-normal tabular-nums">
                        <DigitalNumber value={String(index + 1).padStart(2, '0')} />
                      </span>
                    </div>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#e1f3ee] text-[#075e58] sm:h-12 sm:w-12" aria-hidden="true">
                      <Icon className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={1.8} />
                    </span>
                    <span className="h-10 w-px shrink-0 bg-lime-500" aria-hidden="true" />
                    <div className="min-w-0 flex-1 py-1">
                      <h3 className="text-sm font-semibold leading-5 text-[#102b33] sm:text-base">
                        {row.label}
                      </h3>
                      <span className={`mt-1.5 inline-flex max-w-full items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold leading-4 sm:text-xs ${statusStyle.badge}`}>
                        <span className={`h-2 w-2 shrink-0 rounded-full ${statusStyle.dot}`} aria-hidden="true" />
                        <span className="truncate">{row.status}</span>
                      </span>
                    </div>
                    <ChevronRight className="h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
                  </article>
                )
              })}
            </div>
            <div className="relative mt-4 flex items-center gap-3 overflow-hidden rounded-2xl border border-emerald-200 bg-gradient-to-r from-[#e7f7f0] via-[#f2faf6] to-[#e0f3e8] px-4 py-4 sm:gap-4 sm:px-6">
              <div aria-hidden="true" className="pointer-events-none absolute -bottom-16 right-0 h-32 w-64 rotate-[-12deg] rounded-full border-[18px] border-emerald-300/30" />
              <Handshake className="relative h-8 w-8 shrink-0 text-emerald-800" strokeWidth={2} aria-hidden="true" />
              <span className="relative h-9 w-px shrink-0 bg-emerald-600" aria-hidden="true" />
              <p className="relative text-sm font-medium leading-6 text-slate-800 sm:text-base sm:leading-7">
                {content.governanceCommitment}
              </p>
            </div>
          </div>
        </div>
      </section>
  )
}
