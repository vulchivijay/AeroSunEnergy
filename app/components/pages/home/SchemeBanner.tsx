import { DigitalNumber } from '@/app/components/ui/DigitalNumber'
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
const metricCardThemes = [
  'border-sky-200/70 from-blue-600 via-blue-800 to-indigo-950 shadow-[0_12px_28px_rgba(14,116,204,0.34)]',
  'border-emerald-200/70 from-green-500 via-green-700 to-emerald-950 shadow-[0_12px_28px_rgba(16,185,129,0.32)]',
  'border-amber-200/70 from-amber-500 via-orange-700 to-orange-950 shadow-[0_12px_28px_rgba(245,158,11,0.32)]',
  'border-violet-200/70 from-fuchsia-600 via-purple-800 to-indigo-950 shadow-[0_12px_28px_rgba(168,85,247,0.32)]',
] as const
const metricIconThemes = [
  'border-white/50 bg-white/15 text-white shadow-[inset_0_1px_8px_rgba(255,255,255,0.25)]',
  'border-white/50 bg-white/15 text-white shadow-[inset_0_1px_8px_rgba(255,255,255,0.25)]',
  'border-white/50 bg-white/15 text-white shadow-[inset_0_1px_8px_rgba(255,255,255,0.25)]',
  'border-white/50 bg-white/15 text-white shadow-[inset_0_1px_8px_rgba(255,255,255,0.25)]',
] as const
const benefitIconThemes = [
  'border-emerald-200 bg-emerald-50 text-emerald-700',
  'border-sky-200 bg-sky-50 text-sky-700',
  'border-amber-200 bg-amber-50 text-amber-700',
  'border-violet-200 bg-violet-50 text-violet-700',
] as const
const benefitAccentThemes = [
  'bg-emerald-500',
  'bg-sky-500',
  'bg-amber-500',
  'bg-violet-500',
] as const
const sunRayAngles = Array.from({ length: 16 }, (_, index) => index * 22.5)
const bannerSparklePositions = [
  [5, 12],
  [17, 47],
  [33, 17],
  [39, 87],
  [52, 22],
  [68, 12],
  [77, 47],
  [94, 24],
  [8, 78],
  [23, 16],
  [35, 43],
  [47, 60],
  [56, 80],
  [64, 34],
  [71, 86],
  [83, 12],
  [90, 66],
  [98, 42],
  [4, 53],
  [44, 9],
] as const

export function SchemeBanner({ t }: { t: Translations }) {
  const banner = t.home.schemeBanner
  const capacityGuide = banner.capacityGuide
  const digitalFontStyle = t.componentData.companyAge.digitalFontStyle
  const capacityRows = t.solarPage.capacityTable.rows

  return (
    <section className="relative isolate overflow-hidden bg-linear-to-br from-slate-50 via-white to-emerald-50/60 text-[#172554]">
      <div className="absolute top-0 left-[50%] -translate-x-1/2 z-99 flex h-8">
        <HomeSiteSearch />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full bg-emerald-100/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/4 h-80 w-80 rounded-full bg-[#ede9fe]/55 blur-3xl"
      />
      <div className="relative isolate overflow-hidden text-white shadow-xl">
        <div
          className="pointer-events-none absolute left-1/2 top-4 z-10 h-16 w-16 -translate-x-1/2"
          aria-hidden="true"
        >
          <span className="absolute left-2 top-2 h-2 w-2 rounded-full bg-amber-100 shadow-[0_0_12px_rgba(255,237,196,0.95)] motion-safe:animate-[scheme-energy-float_3.4s_ease-in-out_infinite]" />
          <span
            className="absolute bottom-2 left-5 h-1.5 w-1.5 rounded-full bg-emerald-100 shadow-[0_0_10px_rgba(209,250,229,0.95)] motion-safe:animate-[scheme-energy-float_3.8s_ease-in-out_infinite]"
            style={{ animationDelay: '-2s' }}
          />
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
          <span
            className="absolute left-[14%] top-[27%] h-1.5 w-1.5 rounded-full bg-amber-100 shadow-[0_0_10px_rgba(255,237,196,0.9)] motion-safe:animate-[scheme-energy-float_3.6s_ease-in-out_infinite]"
            style={{ animationDelay: '-1.4s' }}
          />
          <span
            className="absolute left-[29%] top-[63%] h-1 w-1 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)] motion-safe:animate-[scheme-energy-float_4.2s_ease-in-out_infinite]"
            style={{ animationDelay: '-2.2s' }}
          />
          <span
            className="absolute left-[44%] top-[35%] h-2 w-2 rounded-full bg-emerald-100 shadow-[0_0_12px_rgba(209,250,229,0.9)] motion-safe:animate-[scheme-energy-float_3.3s_ease-in-out_infinite]"
            style={{ animationDelay: '-0.7s' }}
          />
          <span
            className="absolute left-[59%] top-[72%] h-1.5 w-1.5 rounded-full bg-amber-50 shadow-[0_0_10px_rgba(255,251,235,0.9)] motion-safe:animate-[scheme-energy-float_4.5s_ease-in-out_infinite]"
            style={{ animationDelay: '-2.7s' }}
          />
          <span
            className="absolute left-[73%] top-[29%] h-1 w-1 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)] motion-safe:animate-[scheme-energy-float_3.9s_ease-in-out_infinite]"
            style={{ animationDelay: '-1.8s' }}
          />
          <span
            className="absolute left-[87%] top-[53%] h-1.5 w-1.5 rounded-full bg-emerald-100 shadow-[0_0_10px_rgba(209,250,229,0.9)] motion-safe:animate-[scheme-energy-float_4.1s_ease-in-out_infinite]"
            style={{ animationDelay: '-3.1s' }}
          />
          <span
            className="absolute left-[20%] top-[82%] h-1 w-1 rounded-full bg-amber-100 shadow-[0_0_8px_rgba(255,237,196,0.9)] motion-safe:animate-[scheme-energy-float_3.7s_ease-in-out_infinite]"
            style={{ animationDelay: '-2.5s' }}
          />
          <span
            className="absolute left-[81%] top-[84%] h-2 w-2 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.9)] motion-safe:animate-[scheme-energy-float_4.3s_ease-in-out_infinite]"
            style={{ animationDelay: '-1.1s' }}
          />
        </div>
        <div
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
          aria-hidden="true"
        >
          <span className="absolute left-[-10%] top-[18%] h-0.5 w-36 bg-linear-to-r from-transparent via-amber-100/90 to-white shadow-[0_0_12px_rgba(255,255,255,0.95)] motion-safe:animate-[scheme-shooting-star_10s_linear_infinite]">
            <span className="absolute -right-1 -top-1.5 h-3.5 w-3.5 rounded-full bg-white shadow-[0_0_18px_rgba(255,255,255,1)]" />
          </span>
        </div>
        <div className="absolute bottom-2 left-1/2 z-50 inline-flex -translate-x-1/2 flex-col items-center gap-1 text-[12px] text-black/90 drop-shadow-[0_1px_5px_rgba(0,0,0,0.95)] transition hover:text-black focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200 shadow-2xl">
          <span className="flex h-12 w-8 items-center justify-center rounded-full border border-amber-200 bg-[#ffd42a]">
            <ArrowDown
              className="h-6 w-5 text-slate-900 motion-safe:animate-bounce"
              aria-hidden="true"
            />
          </span>
          <span className="bg-black/75 text-slate-50 px-2 py-1">{banner.learnMore}</span>
        </div>
        <div
          className="relative overflow-hidden grid lg:min-h-[650px] lg:grid-cols-[1.08fr_0.92fr]"
          // style={{
          //   background:
          //     'linear-gradient(90deg, rgb(2, 22, 102) 0%, rgb(4, 28, 107) 5%, rgb(1, 27, 118) 10%, rgb(1, 32, 128) 15%, rgb(2 42 158) 20%, rgb(0 52 175) 25%, rgb(0 69 210) 30%, rgb(31 92 216) 35%, rgb(21 97 242) 40%, rgb(37 111 252) 45%, rgb(34, 94, 239) 50%, rgb(34, 85, 233) 55%, rgb(44, 78, 228) 60%, rgb(45 63 206) 65%, rgb(68 52 206) 70%, rgb(74 54 204) 75%, rgb(97 55 201) 80%, rgb(118 56 198) 85%, rgb(151 66 186) 90%, rgb(184 73 170) 95%, rgb(205 82 156) 100%)',
          // }}
          style={{
            background:
              'linear-gradient(90deg, rgb(18, 67, 122) 0%, rgb(13, 66, 119) 5%, rgb(13, 70, 123) 10%, rgb(17, 73, 126) 15%, rgb(18, 73, 127) 20%, rgb(23, 74, 126) 25%, rgb(30, 80, 132) 30%, rgb(42, 88, 141) 35%, rgb(33, 82, 134) 40%, rgb(36, 84, 136) 45%, rgb(49, 88, 137) 50%, rgb(63, 93, 139) 55%, rgb(66, 100, 143) 60%, rgb(83, 103, 144) 65%, rgb(94, 104, 137) 70%, rgb(102, 109, 139) 75%, rgb(95, 112, 148) 80%, rgb(102, 117, 153) 85%, rgb(116, 120, 148) 90%, rgb(125, 123, 153) 95%, rgb(130, 128, 151) 100%)',
          }}
        >
          <Image
            src="/images/aerosun_energy_office_realistic.png"
            alt="AeroSun Energy office"
            width={1671}
            height={941}
            loading="eager"
            sizes="(min-width: 640px) 100vw, 180vw"
            className="pointer-events-none absolute bottom-0 left-[-75%] z-0 h-auto w-[180%] max-w-none sm:left-0 sm:w-full"
          />
          <div className="relative z-40 order-1 flex flex-col p-4 sm:p-6 lg:p-8">
            <div className="inline-flex w-fit items-center gap-2 rounded-2xl border border-white/30 bg-[#06143f]/50 px-4 py-2.5 shadow-lg backdrop-blur-md">
              <span className="relative flex h-10 w-10 shrink-0 items-center justify-center">
                <span
                  className="absolute inset-0 rounded-full bg-amber-300/25 motion-safe:animate-ping"
                  aria-hidden="true"
                />
                <Leaf
                  className="relative h-8 w-8 text-amber-200"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </span>
              <span className="h-9 w-px bg-white/25" aria-hidden="true" />
              <span>
                <span className="block text-sm font-semibold leading-5 tracking-wider text-white">
                  {banner.badge}
                </span>
                <span className="block text-sm leading-5 text-blue-100/80">
                  {banner.badgeSubtitle}
                </span>
              </span>
            </div>
            <div className="mt-3 w-fit max-w-full rounded-2xl border border-white/25 bg-[#06143f]/40 px-4 py-4 shadow-xl backdrop-blur-md sm:px-6 sm:py-5">
              <h1 className="text-2xl font-extrabold tracking-tight! leading-[1.03] sm:text-4xl xl:text-5xl">
                <span className="block">{banner.title}</span>
                <span className="mt-1 block text-[#ffd42a]">{banner.titleAccent}</span>
              </h1>
              <p className="mt-3 text-base leading-5 text-white">
                <DigitalNumber value={banner.description} />
              </p>
              <p
                role="note"
                className="mt-3 py-2 text-[14px] leading-5 text-amber-50 animate-pulse underline underline-offset-2 hidden"
              >
                {banner.providerDisclaimer}
              </p>
              <p className="mt-3 rounded-lg border border-amber-200/70 bg-amber-50 px-4 py-1 text-[14px] leading-5 text-slate-950">
                {t.governmentSchemeDisclaimer}
              </p>
            </div>
            <HomepageSubsidyEligibilityForm content={t.home.subsidyEligibility} />
            <div className="mt-3 grid grid-cols-2 gap-3 xl:grid-cols-4">
              {banner.metrics.map((metric, index) => {
                const MetricIcon = metricIcons[index] ?? BadgeCheck

                return (
                  <div
                    key={metric.label}
                    className={`relative flex min-h-24 min-w-0 items-center gap-3 overflow-hidden rounded-[1.4rem] border bg-linear-to-br px-3 py-3 ring-1 ring-white/20 transition duration-200 hover:-translate-y-0.5 ${metricCardThemes[index] ?? metricCardThemes[0]}`}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-linear-to-b from-white/20 to-transparent"
                    />
                    <span
                      className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border ${metricIconThemes[index] ?? metricIconThemes[0]}`}
                    >
                      <MetricIcon
                        className="h-5 w-5 sm:h-6 sm:w-6"
                        strokeWidth={2.2}
                        aria-hidden="true"
                      />
                    </span>
                    <span className="relative z-10 min-w-0 text-left">
                      <span className="block text-sm font-extrabold leading-4 tracking-tight text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)] sm:text-sm xl:text-base">
                        <DigitalNumber value={metric.value} />
                      </span>
                      <span className="mt-1 block text-[10px] font-medium leading-4 text-white/95 sm:text-[11px]">
                        {metric.label}
                      </span>
                    </span>
                  </div>
                )
              })}
            </div>
            <div className="mt-3 hidden flex-wrap gap-3">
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
          </div>

          <div className="relative order-2 h-[430px] overflow-hidden bg-transparent sm:h-[470px] lg:h-full lg:min-h-[650px]">
            <div className="absolute bottom-32 left-4 right-4 sm:bottom-32 sm:left-6 sm:right-6 lg:bottom-8 lg:left-auto lg:right-8 z-40 grid grid-cols-2 gap-1 overflow-hidden rounded-[1.75rem] border border-emerald-200/90 bg-linear-to-br from-white via-sky-50 to-white p-2 text-[#173c3b] shadow-[0_14px_30px_rgba(2,24,21,0.2)] lg:grid-cols-4">
              {banner.benefits.map((benefit, index) => {
                const BenefitIcon = benefitIcons[index] ?? Leaf
                return (
                  <div
                    key={benefit}
                    className="relative flex min-h-16 min-w-0 items-center gap-1 rounded-2xl p-1 transition duration-200 hover:bg-white hover:shadow-md"
                  >
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border shadow-[inset_0_1px_5px_rgba(255,255,255,0.85)] ${benefitIconThemes[index] ?? benefitIconThemes[0]}`}
                    >
                      <BenefitIcon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 pb-1 text-[14px] font-bold leading-4 text-[#102d46]">
                      {benefit}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-2 left-[4.25rem] h-0.5 w-10 rounded-full ${benefitAccentThemes[index] ?? benefitAccentThemes[0]}`}
                    />
                  </div>
                )
              })}
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[6%] z-10 h-48 w-48 -translate-x-1/2 sm:h-60 sm:w-60 lg:left-[39%]"
            >
              {sunRayAngles.map((angle, index) => {
                const isLongRay = index % 2 === 1
                const animationClass = isLongRay
                  ? 'h-9 motion-safe:animate-[sun-ray-long_1.8s_ease-in-out_infinite]'
                  : 'h-6 motion-safe:animate-[sun-ray-short_1.8s_ease-in-out_infinite]'

                return (
                  <span
                    key={angle}
                    className="absolute inset-0"
                    style={{ transform: `rotate(${angle}deg)` }}
                  >
                    <span
                      className={`absolute left-1/2 top-0 block w-[2px] -translate-x-1/2 -translate-y-full rounded-full bg-[#ffd58a] shadow-[0_0_6px_rgba(255,196,107,0.9)] ${animationClass}`}
                      style={{
                        animationDelay: `${-(((index * 7) % sunRayAngles.length) * 0.1125)}s`,
                      }}
                    />
                  </span>
                )
              })}
              <div className="absolute inset-0 rounded-full bg-linear-to-br from-[#ffc46b] via-[#f47b3f] to-[#b83232] shadow-[0_0_70px_rgba(234,88,12,0.3)]" />
            </div>
            <div
              className="pointer-events-none absolute bottom-12 right-5 z-30 h-20 w-20"
              aria-hidden="true"
            >
              <span className="absolute bottom-1 right-2 h-2.5 w-2.5 rounded-full bg-amber-200 shadow-[0_0_14px_rgba(253,230,138,0.9)] motion-safe:animate-[scheme-energy-float_3.2s_ease-in-out_infinite]" />
              <span
                className="absolute bottom-7 right-12 h-2 w-2 rounded-full bg-emerald-200 shadow-[0_0_12px_rgba(167,243,208,0.9)] motion-safe:animate-[scheme-energy-float_4s_ease-in-out_infinite]"
                style={{ animationDelay: '-1.2s' }}
              />
              <span
                className="absolute bottom-12 right-3 h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.9)] motion-safe:animate-[scheme-energy-float_3.6s_ease-in-out_infinite]"
                style={{ animationDelay: '-2s' }}
              />
              <span
                className="absolute left-3 top-5 h-1.5 w-1.5 rounded-full bg-amber-100 shadow-[0_0_10px_rgba(255,237,196,0.9)] motion-safe:animate-[scheme-energy-float_3.8s_ease-in-out_infinite]"
                style={{ animationDelay: '-0.8s' }}
              />
              <span
                className="absolute left-12 bottom-10 h-1 w-1 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)] motion-safe:animate-[scheme-energy-float_4.4s_ease-in-out_infinite]"
                style={{ animationDelay: '-2.4s' }}
              />
              <span
                className="absolute right-10 top-0 h-1.5 w-1.5 rounded-full bg-emerald-100 shadow-[0_0_9px_rgba(209,250,229,0.9)] motion-safe:animate-[scheme-energy-float_3.4s_ease-in-out_infinite]"
                style={{ animationDelay: '-1.6s' }}
              />
              <span
                className="absolute right-0 bottom-16 h-1 w-1 rounded-full bg-amber-50 shadow-[0_0_8px_rgba(255,251,235,0.9)] motion-safe:animate-[scheme-energy-float_4.2s_ease-in-out_infinite]"
                style={{ animationDelay: '-3s' }}
              />
            </div>
          </div>
        </div>
      </div>
      <div
        id="scheme-banner-details"
        className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-10 sm:py-14 lg:py-16"
      >
        <div className="grid items-stretch gap-4 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="flex items-center gap-5 rounded-2xl border border-amber-200 bg-linear-to-br from-[#fffdf7] to-[#fff3d8] p-5 shadow-sm sm:p-6">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-400 text-amber-950 shadow-sm">
              <Info className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="text-sm leading-6 text-amber-950 sm:text-base sm:leading-7">
              <DigitalNumber value={t.subsidyNotice} />
            </p>
          </div>

          <div className="flex items-center justify-between gap-5 rounded-2xl border border-slate-700 bg-linear-to-br from-[#102a43] to-[#0c4a4b] p-5 text-white shadow-sm sm:p-6">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase leading-5 tracking-wide text-amber-200">
                {banner.offerLabel}
              </p>
              <p className="mt-1 text-sm leading-5 text-white sm:text-base">
                <DigitalNumber value={banner.offerText} />
              </p>
              <p className="mt-2 text-sm font-semibold text-emerald-200">
                <DigitalNumber value={banner.badgeSuffix} />
              </p>
            </div>
            <div className="shrink-0 rounded-xl border border-white/15 bg-white/6 px-4 py-3 text-center">
              <span
                className="block text-3xl font-bold leading-none tabular-nums text-cyan-200"
                style={digitalFontStyle}
              >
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
            <p className="text-slate-600 text-base font-normal tracking-normal leading-6 sm:leading-7">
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
                  <tr className="uppercase text-sm font-semibold tracking-wide leading-5">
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
                    <tr
                      key={row.usage}
                      className="odd:bg-white even:bg-emerald-50/70 transition-colors hover:bg-emerald-100/70"
                    >
                      <td className="px-5 py-5 text-[#172a28] sm:px-6 tabular-nums">
                        <DigitalNumber value={row.usage} />
                      </td>
                      <td className="px-5 py-5 font-bold text-[#087a61] sm:px-6 tracking-normal tabular-nums">
                        <DigitalNumber value={row.capacity} />
                      </td>
                      <td className="px-5 py-5 text-slate-500 sm:px-6 tabular-nums">
                        <DigitalNumber value={row.tag} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="bg-[#fff4e5] px-5 py-4 text-slate-600 sm:px-6 text-base font-normal tracking-normal leading-6 sm:leading-7">
              <DigitalNumber value={capacityGuide.notice} />
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
