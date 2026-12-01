import { DigitalNumber } from '@/app/components/ui/DigitalNumber'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Coins,
  FileCheck,
  House,
  Info,
  Landmark,
  Leaf,
  Sprout,
  Users,
  Zap,
} from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import CountdownDays from '@/app/components/home/CountdownDays'
import type { Translations } from '@/lib/LocaleContext'

const TARGET_DATE = new Date('2027-03-31T23:59:59+05:30')
const metricIcons = [Coins, House, FileCheck]
const benefitIcons = [Zap, Leaf, Users, Sprout]

export function SchemeBanner({ t }: { t: Translations }) {
  const banner = t.home.schemeBanner
  const capacityGuide = banner.capacityGuide
  const digitalFontStyle = t.componentData.companyAge.digitalFontStyle
  const capacityRows = t.solarPage.capacityTable.rows

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-slate-50 via-white to-emerald-50/60 text-[#172554]">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full bg-emerald-100/70 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 left-1/4 h-80 w-80 rounded-full bg-[#ede9fe]/55 blur-3xl" />

      <div className="relative isolate overflow-hidden text-white shadow-xl" style={{
          background:
            'radial-gradient(ellipse at 82% 80%, rgba(255,180,89,.38), transparent 34%), radial-gradient(ellipse at 54% 8%, rgba(70,151,255,.25), transparent 36%), linear-gradient(112deg,#06143f 0%,#102c9e 34%,#4932b3 64%,#9a3fa7 82%,#f27d61 100%)',
        }}>
        <div className="relative grid bg-black/50 pb-16 lg:min-h-[650px] lg:grid-cols-[1.08fr_0.92fr]">
          <div className="relative z-20 order-1 flex flex-col p-5 sm:p-8 lg:order-1 lg:p-10">
            <div className="inline-flex w-fit items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-2.5 backdrop-blur-sm">
              <Landmark className="h-8 w-8 shrink-0 text-amber-200" strokeWidth={1.6} aria-hidden="true" />
              <span className="h-9 w-px bg-white/25" aria-hidden="true" />
              <span>
                <span className="block text-sm font-semibold leading-5 tracking-wider text-white">{banner.badge}</span>
                <span className="block text-xs leading-5 text-blue-100/80">{banner.badgeSubtitle}</span>
              </span>
            </div>

            <h2 className="mt-6 text-4xl font-extrabold !tracking-tight leading-[1.03] sm:text-5xl xl:text-6xl">
              {banner.title}
              <span className="mt-1 block text-[#ffd42a]">{banner.titleAccent}</span>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-blue-50/90 sm:text-base sm:leading-7">
              <DigitalNumber value={banner.description} />
            </p>

            <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
              {banner.metrics.map((metric, index) => {
                const MetricIcon = metricIcons[index] ?? BadgeCheck

                return (
                  <div key={metric.label} className="min-w-0 rounded-2xl border border-white/15 bg-white/[0.07] p-3 backdrop-blur-sm sm:p-4">
                    <MetricIcon className="h-5 w-5 text-amber-300 sm:h-6 sm:w-6" aria-hidden="true" />
                    <p className="mt-2 text-base font-bold text-white sm:text-xl">
                      <DigitalNumber value={metric.value} />
                    </p>
                    <p className="mt-1 text-[10px] leading-4 text-blue-100/80 sm:text-xs">{metric.label}</p>
                  </div>
                )
              })}
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/contact"
                prefetch={false}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#ffd42a] px-6 text-sm font-bold text-slate-950 shadow-lg transition hover:bg-amber-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-200"
              >
                {banner.ctaPrimary}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/know-eligibility"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/55 bg-white/[0.04] px-6 text-sm font-bold text-white transition hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-200"
              >
                {banner.ctaSecondary}
              </Link>
            </div>

            <div className="mt-auto grid grid-cols-2 gap-x-3 gap-y-4 border-t border-white/15 pt-5 sm:grid-cols-4 lg:mt-8">
              {banner.benefits.map((benefit, index) => {
                const BenefitIcon = benefitIcons[index] ?? Leaf

                return (
                  <div key={benefit} className="flex min-w-0 items-center gap-2 text-[10px] leading-4 text-blue-50/90 sm:text-xs">
                    <BenefitIcon className="h-4 w-4 shrink-0 text-lime-300" aria-hidden="true" />
                    <span>{benefit}</span>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="relative order-2 h-[310px] overflow-hidden bg-transparent sm:h-[390px] lg:order-2 lg:h-full lg:min-h-[650px]">
            <div aria-hidden="true" className="pointer-events-none absolute left-[39%] top-[18%] h-64 w-64 -translate-x-1/2 rounded-full bg-[#bd8d18] shadow-[0_0_70px_rgba(212,161,22,0.3)] sm:h-80 sm:w-80" />
            <Image
              src="/images/narendra-modi.webp"
              alt={banner.presidentName}
              width={1024}
              height={1536}
              sizes="(min-width: 1024px) 46vw, 100vw"
              preload
              className="absolute inset-0 h-full w-full object-contain object-bottom max-sm:object-[35%_bottom]"
            />
            <blockquote className="absolute right-3 top-4 z-20 flex w-[43%] max-w-48 gap-1 sm:right-6 sm:top-8">
              <span aria-hidden="true" className="-mt-2 shrink-0 font-serif text-4xl font-bold leading-none text-blue-100 sm:text-5xl">“</span>
              <div className="min-w-0">
                <p className="text-[10px] font-semibold leading-[1.35] text-white sm:text-sm sm:leading-5">{banner.presidentQuote}</p>
                <div aria-hidden="true" className="mt-2 flex h-1 w-full overflow-hidden rounded-full">
                  <span className="w-1/3 bg-[#FF9933]" />
                  <span className="w-1/3 bg-white" />
                  <span className="w-1/3 bg-[#138808]" />
                </div>
                <p className="mt-2 text-[10px] font-bold leading-4 tracking-[0.1em] text-white sm:text-xs">- {banner.presidentName}</p>
                <p className="text-[9px] leading-4 tracking-[0.1em] text-blue-100/85 sm:text-[11px]">{banner.presidentCaption}</p>
              </div>
            </blockquote>
            <div className="pointer-events-none absolute bottom-3 right-0 z-20 aspect-[3/1] w-[72%] max-w-[350px] rotate-[-7deg] sm:bottom-5 sm:right-3">
              <svg viewBox="0 0 360 120" className="absolute inset-0 h-full w-full" aria-hidden="true">
                <path d="M12 35C25 26 37 25 51 29C63 20 78 19 91 25C106 19 121 20 135 26C149 17 165 18 179 25C194 18 209 20 222 26C238 20 253 22 267 28C283 21 299 23 312 30C325 25 338 28 347 36C351 44 345 50 350 57C345 64 348 72 340 77C342 84 334 89 323 89C311 97 297 91 284 96C270 101 255 94 241 99C226 104 210 96 195 101C180 105 165 96 150 101C135 105 120 96 105 101C90 105 76 96 62 100C48 103 36 96 28 87C18 84 21 76 14 69C19 62 13 55 17 49C11 44 12 39 12 35Z" fill="#fff" />
              </svg>
              <p className="absolute inset-x-4 top-[28%] text-center text-xs font-black italic leading-[1.05] tracking-wider text-emerald-950 sm:text-base lg:text-lg">
                <span className="block">{banner.cleanEnergy}</span>
                <span className="block">{banner.strongerIndia}</span>
              </p>
              <div aria-hidden="true" className="absolute bottom-[11%] left-1/2 flex h-[24%] w-[42%] -translate-x-1/2 flex-col overflow-hidden rounded-sm border border-slate-300/70">
                <span className="h-1/3 w-full bg-[#FF9933]" />
                <span className="h-1/3 w-full bg-white" />
                <span className="h-1/3 w-full bg-[#138808]" />
                <svg
                  viewBox="0 0 100 100"
                  className="absolute left-1/2 top-1/2 z-10 h-full aspect-square -translate-x-1/2 -translate-y-1/2"
                  aria-hidden="true"
                >
                  <circle cx="50" cy="50" r="43" fill="none" stroke="#000080" strokeWidth="4" />
                  <circle cx="50" cy="50" r="5" fill="#000080" />
                  {Array.from({ length: 24 }, (_, index) => (
                    <line
                      key={index}
                      x1="50"
                      y1="50"
                      x2="50"
                      y2="10"
                      stroke="#000080"
                      strokeWidth="2"
                      transform={`rotate(${index * 15} 50 50)`}
                    />
                  ))}
                </svg>
              </div>
            </div>
          </div>
        </div>
        <a
          href="#scheme-banner-details"
          className="absolute bottom-2 left-1/2 z-30 inline-flex -translate-x-1/2 flex-col items-center gap-1 text-xs text-white/90 transition hover:text-white focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200"
        >
          <span className="flex h-12 w-8 items-center justify-center rounded-full border border-white/60 bg-white/10">
            <ArrowDown className="h-6 w-5 animate-bounce" aria-hidden="true" />
          </span>
          {banner.learnMore}
        </a>
      </div>

      <div id="scheme-banner-details" className="relative mx-auto max-w-7xl py-5 scroll-mt-24 sm:py-8 lg:py-10">
        <div className="mt-4 grid items-stretch gap-4 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="flex items-center gap-5 rounded-2xl border border-amber-200 bg-gradient-to-br from-[#fffdf7] to-[#fff3d8] p-5 shadow-sm sm:p-6">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-400 text-amber-950 shadow-sm">
              <Info className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="text-sm leading-6 text-amber-950 sm:text-base sm:leading-7"><DigitalNumber value={t.subsidyNotice} /></p>
          </div>

          <div className="flex items-center justify-between gap-5 rounded-2xl border border-slate-700 bg-gradient-to-br from-[#102a43] to-[#0c4a4b] p-5 text-white shadow-sm sm:p-6">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase leading-5 tracking-wide text-amber-200">{banner.offerLabel}</p>
              <p className="mt-1 text-sm leading-5 text-white sm:text-base"><DigitalNumber value={banner.offerText} /></p>
              <p className="mt-2 text-xs font-semibold text-emerald-200"><DigitalNumber value={banner.badgeSuffix} /></p>
            </div>
            <div className="shrink-0 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-center">
              <span className="block text-3xl font-bold leading-none tabular-nums text-cyan-200" style={digitalFontStyle}>
                <CountdownDays targetTime={TARGET_DATE.getTime()} initialDays="000" />
              </span>
              <span className="mt-2 block text-[10px] font-semibold uppercase leading-4 tracking-wide text-blue-100 sm:text-xs">
                {banner.daysLabel}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-6 grid items-stretch gap-5 xl:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] xl:gap-6">
          <div className="flex flex-col items-start justify-center rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-slate-600 text-sm sm:text-base font-normal tracking-normal leading-6 sm:leading-7">
              <DigitalNumber value={capacityGuide.description} />
            </p>
            <a
              href="https://pmsuryaghar.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-emerald-800 px-5 py-3 text-sm text-white transition hover:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700 tracking-normal"
            >
              {capacityGuide.portalCta}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] border-collapse text-left text-sm text-slate-800 [&_th]:border-b [&_th]:border-slate-200 [&_td]:border-b [&_td]:border-slate-200 [&_th]:px-4 [&_th]:py-3 [&_td]:px-4 [&_td]:py-3">
                <caption className="sr-only">{t.ui.suitableRooftopCapacity}</caption>
                <thead className="bg-amber-700 font-bold text-white tracking-normal">
                  <tr className="uppercase text-xs font-semibold tracking-wide leading-5">
                    <th scope="col" className="px-5 py-5 sm:px-6">
                      {t.ui.averageMonthlyUsage}
                    </th>
                    <th scope="col" className="px-5 py-5 sm:px-6">
                      {t.ui.suitableRooftopCapacity}
                    </th>
                    <th scope="col" className="px-5 py-5 sm:px-6">
                      {t.ui.bestFit}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-emerald-100">
                  {capacityRows.map((row) => (
                    <tr key={row.usage} className="odd:bg-white even:bg-emerald-50/70 transition-colors hover:bg-emerald-100/70">
                      <td className="px-5 py-5 text-[#172a28] sm:px-6 tabular-nums"><DigitalNumber value={row.usage} /></td>
                      <td className="px-5 py-5 font-bold text-[#087a61] sm:px-6 tracking-normal tabular-nums"><DigitalNumber value={row.capacity} /></td>
                      <td className="px-5 py-5 text-slate-500 sm:px-6 tabular-nums"><DigitalNumber value={row.tag} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="bg-[#fff4e5] px-5 py-4 text-slate-600 sm:px-6 text-sm sm:text-base font-normal tracking-normal leading-6 sm:leading-7">
              <DigitalNumber value={capacityGuide.notice} />
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
