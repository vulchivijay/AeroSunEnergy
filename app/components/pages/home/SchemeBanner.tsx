import { DigitalNumber } from '@/app/components/ui/DigitalNumber'
import { Notice } from '@/app/components/ui/Notice'
import { NoticeGroup } from '@/app/components/ui/NoticeGroup'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CalendarDays,
  Globe2,
  House,
  IndianRupee,
  Info,
  Landmark,
  Leaf,
  ShieldCheck,
  Zap,
} from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import CountdownDays from '@/app/components/home/CountdownDays'
import { HomepageSubsidyEligibilityForm } from '@/app/components/forms/HomepageSubsidyEligibilityForm'
import { HomeSiteSearch } from '@/app/components/pages/home/HomeSiteSearch'
import type { Translations } from '@/lib/LocaleContext'

const TARGET_DATE = new Date('2027-03-31T23:59:59+05:30')
const metricIcons = [IndianRupee, CalendarDays, ShieldCheck, Leaf]
const benefitIcons = [Leaf, House, Zap, Globe2]
const sunRayAngles = Array.from({ length: 16 }, (_, index) => index * 22.5)
const bannerSparklePositions = [
  [5, 12], [17, 47], [33, 17], [39, 87], [52, 22],
  [68, 12], [77, 47], [94, 24], [8, 78], [23, 16],
  [35, 43], [47, 60], [56, 80], [64, 34], [71, 86],
  [83, 12], [90, 66], [98, 42], [4, 53], [44, 9],
] as const

export function SchemeBanner({ t }: { t: Translations }) {
  const banner = t.home.schemeBanner
  const capacityGuide = banner.capacityGuide
  const digitalFontStyle = t.componentData.companyAge.digitalFontStyle
  const capacityRows = t.solarPage.capacityTable.rows
  const schemeNotices = t.home.schemeNotices

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-slate-50 via-white to-emerald-50/60 text-[#172554]">
      <div className="absolute top-0 left-[50%] -translate-x-1/2 z-99 flex h-8">
        <HomeSiteSearch />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full bg-emerald-100/70 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 left-1/4 h-80 w-80 rounded-full bg-[#ede9fe]/55 blur-3xl" />
      <div className="relative isolate overflow-hidden text-white shadow-xl" style={{
          background:
            'radial-gradient(ellipse at 82% 80%, rgba(255,180,89,.38), transparent 34%), radial-gradient(ellipse at 54% 8%, rgba(70,151,255,.25), transparent 36%), linear-gradient(112deg,#06143f 0%,#102c9e 34%,#4932b3 64%,#9a3fa7 82%,#f27d61 100%)',
        }}>
        <div className="pointer-events-none absolute left-1/2 top-4 z-10 h-16 w-16 -translate-x-1/2" aria-hidden="true">
          <span className="absolute left-2 top-2 h-2 w-2 rounded-full bg-amber-100 shadow-[0_0_12px_rgba(255,237,196,0.95)] motion-safe:animate-[scheme-energy-float_3.4s_ease-in-out_infinite]" />
          <span className="absolute bottom-2 left-5 h-1.5 w-1.5 rounded-full bg-emerald-100 shadow-[0_0_10px_rgba(209,250,229,0.95)] motion-safe:animate-[scheme-energy-float_3.8s_ease-in-out_infinite]" style={{ animationDelay: '-2s' }} />
        </div>
        <div className="pointer-events-none absolute inset-0 z-10" aria-hidden="true">
          {bannerSparklePositions.map(([left, top], index) => {
            const size = index % 5 === 0 ? 3 : 2
            const color = ['#fff0c2', '#ffffff', '#baf7dd'][index % 3]

            return (
              <span
                key={`${left}-${top}`}
                className="absolute rounded-full motion-safe:animate-[scheme-energy-float_4s_ease-in-out_infinite]"
                style={{
                  left: `${left}%`,
                  top: `${top}%`,
                  width: size,
                  height: size,
                  backgroundColor: color,
                  boxShadow: `0 0 ${size * 5}px ${color}`,
                  animationDelay: `${-((index * 7) % bannerSparklePositions.length) * 0.2}s`,
                }}
              />
            )
          })}
          <span className="absolute left-[14%] top-[27%] h-1.5 w-1.5 rounded-full bg-amber-100 shadow-[0_0_10px_rgba(255,237,196,0.9)] motion-safe:animate-[scheme-energy-float_3.6s_ease-in-out_infinite]" style={{ animationDelay: '-1.4s' }} />
          <span className="absolute left-[29%] top-[63%] h-1 w-1 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)] motion-safe:animate-[scheme-energy-float_4.2s_ease-in-out_infinite]" style={{ animationDelay: '-2.2s' }} />
          <span className="absolute left-[44%] top-[35%] h-2 w-2 rounded-full bg-emerald-100 shadow-[0_0_12px_rgba(209,250,229,0.9)] motion-safe:animate-[scheme-energy-float_3.3s_ease-in-out_infinite]" style={{ animationDelay: '-0.7s' }} />
          <span className="absolute left-[59%] top-[72%] h-1.5 w-1.5 rounded-full bg-amber-50 shadow-[0_0_10px_rgba(255,251,235,0.9)] motion-safe:animate-[scheme-energy-float_4.5s_ease-in-out_infinite]" style={{ animationDelay: '-2.7s' }} />
          <span className="absolute left-[73%] top-[29%] h-1 w-1 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)] motion-safe:animate-[scheme-energy-float_3.9s_ease-in-out_infinite]" style={{ animationDelay: '-1.8s' }} />
          <span className="absolute left-[87%] top-[53%] h-1.5 w-1.5 rounded-full bg-emerald-100 shadow-[0_0_10px_rgba(209,250,229,0.9)] motion-safe:animate-[scheme-energy-float_4.1s_ease-in-out_infinite]" style={{ animationDelay: '-3.1s' }} />
          <span className="absolute left-[20%] top-[82%] h-1 w-1 rounded-full bg-amber-100 shadow-[0_0_8px_rgba(255,237,196,0.9)] motion-safe:animate-[scheme-energy-float_3.7s_ease-in-out_infinite]" style={{ animationDelay: '-2.5s' }} />
          <span className="absolute left-[81%] top-[84%] h-2 w-2 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.9)] motion-safe:animate-[scheme-energy-float_4.3s_ease-in-out_infinite]" style={{ animationDelay: '-1.1s' }} />
        </div>
        <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden" aria-hidden="true">
          <span className="absolute left-[-10%] top-[18%] h-0.5 w-36 bg-gradient-to-r from-transparent via-amber-100/90 to-white shadow-[0_0_12px_rgba(255,255,255,0.95)] motion-safe:animate-[scheme-shooting-star_10s_linear_infinite]">
            <span className="absolute -right-1 -top-1.5 h-3.5 w-3.5 rounded-full bg-white shadow-[0_0_18px_rgba(255,255,255,1)]" />
          </span>
        </div>
        <div
          className="absolute bottom-2 left-1/2 z-50 inline-flex -translate-x-1/2 flex-col items-center gap-1 text-[12px] text-white/90 transition hover:text-black focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200 shadow-2xl"
        >
          <span className="flex h-12 w-8 items-center justify-center rounded-full border border-amber-200 bg-[#20a44a]">
            <ArrowDown className="h-6 w-5 text-slate-200 motion-safe:animate-bounce" aria-hidden="true" />
          </span>
          {banner.learnMore}
        </div>
        <div className="relative overflow-hidden bg-black/50">
          <NoticeGroup
            toggleOpen={schemeNotices.toggleOpen}
            toggleClose={schemeNotices.toggleClose}
          >
            <Notice variant="warning">
              <p>
                {schemeNotices.allocation.before}
                <strong>{schemeNotices.allocation.emphasis}</strong>
                {schemeNotices.allocation.after}
              </p>
            </Notice>
            <Notice variant="danger">
              <p>
                {schemeNotices.installation.before}
                <strong>{schemeNotices.installation.emphasis}</strong>
                {schemeNotices.installation.after}
              </p>
            </Notice>
          </NoticeGroup>
        </div>
        <div className="relative overflow-hidden grid bg-black/50 lg:min-h-[650px] lg:grid-cols-[1.08fr_0.92fr]">
          <div className="relative z-20 order-1 flex flex-col p-5 sm:p-8 lg:order-1 lg:p-10">
            <div className="inline-flex w-fit items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-2.5 backdrop-blur-sm">
              <span className="relative flex h-10 w-10 shrink-0 items-center justify-center">
                <span className="absolute inset-0 rounded-full bg-amber-300/25 motion-safe:animate-ping" aria-hidden="true" />
                <Landmark className="relative h-8 w-8 text-amber-200" strokeWidth={1.6} aria-hidden="true" />
              </span>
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

            <HomepageSubsidyEligibilityForm content={t.home.subsidyEligibility} />

            <div className="mt-6 grid grid-cols-2 gap-y-4 md:grid-cols-4 md:divide-x md:divide-white/35 lg:grid-cols-4 lg:divide-x-0 2xl:grid-cols-4 2xl:divide-x 2xl:divide-white/35">
              {banner.metrics.map((metric, index) => {
                const MetricIcon = metricIcons[index] ?? BadgeCheck

                return (
                  <div key={metric.label} className="flex min-w-0 flex-col items-center px-2 text-center">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#20a44a] text-lime-300 sm:h-11 sm:w-11">
                      <MetricIcon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                    </span>
                    <p className="mt-2 whitespace-nowrap text-xs font-bold text-white sm:text-sm lg:text-base">
                      <DigitalNumber value={metric.value} />
                    </p>
                    <p className="mt-0.5 text-center text-[9px] leading-3 text-blue-100/90 sm:text-[10px] sm:leading-4">{metric.label}</p>
                  </div>
                )
              })}
            </div>

            <div className="mt-5 hidden flex-wrap gap-3">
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

            <div className="mt-5 grid grid-cols-1 gap-y-1 rounded-2xl border border-white/80 bg-[#fffdf3] px-2 py-3 text-[#173c3b] shadow-md sm:grid-cols-2 sm:gap-y-2 sm:divide-x sm:divide-emerald-900/20 sm:px-3 2xl:grid-cols-4 2xl:divide-x 2xl:divide-emerald-900/20 2xl:rounded-full">
              {banner.benefits.map((benefit, index) => {
                const BenefitIcon = benefitIcons[index] ?? Leaf
                return (
                  <div key={benefit} className="flex min-h-10 min-w-0 items-center gap-2 px-3 text-sm leading-5 sm:text-base">
                    <BenefitIcon className="h-4 w-4 shrink-0 text-[#138808]" aria-hidden="true" />
                    <span>{benefit}</span>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="relative order-2 h-[310px] overflow-hidden bg-transparent sm:h-[390px] lg:order-2 lg:h-full lg:min-h-[650px]">
            <div aria-hidden="true" className="pointer-events-none absolute left-[39%] top-[8%] z-[11] h-64 w-64 -translate-x-1/2 sm:top-[18%] sm:h-80 sm:w-80">
              {sunRayAngles.map((angle, index) => {
                const isLongRay = index % 2 === 1
                const animationClass = isLongRay
                  ? 'h-12 motion-safe:animate-[sun-ray-long_1.8s_ease-in-out_infinite]'
                  : 'h-8 motion-safe:animate-[sun-ray-short_1.8s_ease-in-out_infinite]'

                return (
                  <span
                    key={angle}
                    className="absolute inset-0"
                    style={{ transform: `rotate(${angle}deg)` }}
                  >
                    <span
                      className={`absolute left-1/2 top-0 block w-[2px] -translate-x-1/2 -translate-y-full rounded-full bg-[#ffd58a] shadow-[0_0_6px_rgba(255,196,107,0.9)] ${animationClass}`}
                      style={{ animationDelay: `${-(((index * 7) % sunRayAngles.length) * 0.1125)}s` }}
                    />
                  </span>
                )
              })}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#ffc46b] via-[#f47b3f] to-[#b83232] shadow-[0_0_70px_rgba(234,88,12,0.3)]" />
            </div>
            <Image
              src="/images/scheme-banner-flag.png"
              alt=""
              width={1536}
              height={1024}
              sizes="(min-width: 1024px) 46vw, 100vw"
              unoptimized
              className="pointer-events-none absolute -bottom-35 right-0 z-10 h-auto w-full object-contain"
            />
            <Image
              src="/images/narendra-modi.webp"
              alt={banner.presidentName}
              width={1024}
              height={1536}
              sizes="(min-width: 1024px) 46vw, 100vw"
              preload
              className="absolute inset-0 z-20 h-full w-full object-contain object-[15%_bottom] max-sm:object-[0%_bottom]"
            />
            <blockquote className="absolute right-3 top-4 z-20 flex w-[35%] max-w-48 gap-1 sm:right-6 sm:top-8">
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
            <div className="pointer-events-none absolute bottom-12 right-5 z-30 h-20 w-20" aria-hidden="true">
              <span className="absolute bottom-1 right-2 h-2.5 w-2.5 rounded-full bg-amber-200 shadow-[0_0_14px_rgba(253,230,138,0.9)] motion-safe:animate-[scheme-energy-float_3.2s_ease-in-out_infinite]" />
              <span className="absolute bottom-7 right-12 h-2 w-2 rounded-full bg-emerald-200 shadow-[0_0_12px_rgba(167,243,208,0.9)] motion-safe:animate-[scheme-energy-float_4s_ease-in-out_infinite]" style={{ animationDelay: '-1.2s' }} />
              <span className="absolute bottom-12 right-3 h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.9)] motion-safe:animate-[scheme-energy-float_3.6s_ease-in-out_infinite]" style={{ animationDelay: '-2s' }} />
              <span className="absolute left-3 top-5 h-1.5 w-1.5 rounded-full bg-amber-100 shadow-[0_0_10px_rgba(255,237,196,0.9)] motion-safe:animate-[scheme-energy-float_3.8s_ease-in-out_infinite]" style={{ animationDelay: '-0.8s' }} />
              <span className="absolute left-12 bottom-10 h-1 w-1 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)] motion-safe:animate-[scheme-energy-float_4.4s_ease-in-out_infinite]" style={{ animationDelay: '-2.4s' }} />
              <span className="absolute right-10 top-0 h-1.5 w-1.5 rounded-full bg-emerald-100 shadow-[0_0_9px_rgba(209,250,229,0.9)] motion-safe:animate-[scheme-energy-float_3.4s_ease-in-out_infinite]" style={{ animationDelay: '-1.6s' }} />
              <span className="absolute right-0 bottom-16 h-1 w-1 rounded-full bg-amber-50 shadow-[0_0_8px_rgba(255,251,235,0.9)] motion-safe:animate-[scheme-energy-float_4.2s_ease-in-out_infinite]" style={{ animationDelay: '-3s' }} />
            </div>
          </div>
        </div>
      </div>
      <div id="scheme-banner-details" className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-10 sm:py-14 lg:py-16">
        <div className="grid items-stretch gap-4 lg:grid-cols-[1.15fr_0.85fr]">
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
                <CountdownDays targetTime={TARGET_DATE.getTime()} />
              </span>
              <span className="mt-2 block text-[10px] font-semibold uppercase leading-4 tracking-wide text-blue-100 sm:text-xs">
                {banner.daysLabel}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-5 sm:mt-8 lg:mt-10 grid items-stretch gap-5 xl:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] xl:gap-6">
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
