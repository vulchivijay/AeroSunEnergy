import Image from 'next/image'
import { ArrowDown, CalendarDays, Globe, House, Leaf, ShieldCheck, Zap } from 'lucide-react'
import Link from 'next/link'
import { SolarConsultationForm } from '@/app/components/forms/SolarConsultationForm'
import type { Translations } from '@/lib/LocaleContext'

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

export function HomeHeroSections({ t }: { t: Translations }) {
  const banner = t.home.solarConsultationBanner
  const highlights = t.home.heroHighlights

  return (
    <section className="relative isolate min-h-[720px] overflow-hidden bg-slate-950 text-white lg:min-h-[calc(100svh-5rem)]">
      <Image
        src="/images/aerosun_energy_office_realistic.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 z-0 object-cover object-[center_55%]"
      />
      <div
        className="absolute inset-0 z-[1] bg-linear-to-r from-[#0b376c]/95 via-[#173e70]/75 via-55% to-[#12294a]/10"
        aria-hidden="true"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[12%] top-[7%] z-[2] h-24 w-24 sm:right-[16%] sm:h-30 sm:w-30 lg:right-[17%] lg:h-36 lg:w-36"
      >
        {sunRayAngles.map((angle, index) => {
          const animationClass =
            index % 2 === 1
              ? 'h-[18px] motion-safe:animate-[sun-ray-long_1.8s_ease-in-out_infinite]'
              : 'h-3 motion-safe:animate-[sun-ray-short_1.8s_ease-in-out_infinite]'

          return (
            <span
              key={angle}
              className="absolute inset-0"
              style={{ transform: `rotate(${angle}deg)` }}
            >
              <span
                className={`absolute left-1/2 top-0 block w-px -translate-x-1/2 -translate-y-full rounded-full bg-[#ffd58a] shadow-[0_0_6px_rgba(255,196,107,0.9)] ${animationClass}`}
                style={{
                  animationDelay: `${-(((index * 7) % sunRayAngles.length) * 0.1125)}s`,
                }}
              />
            </span>
          )
        })}
        <div className="absolute inset-0 rounded-full bg-linear-to-br from-[#ffc46b] via-[#f47b3f] to-[#b83232] shadow-[0_0_35px_rgba(234,88,12,0.3)]" />
      </div>
      <div className="pointer-events-none absolute inset-0 z-[3]" aria-hidden="true">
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
        className="pointer-events-none absolute inset-0 z-[4] overflow-hidden"
        aria-hidden="true"
      >
        <span className="absolute left-[-10%] top-[18%] h-0.5 w-36 bg-linear-to-r from-transparent via-amber-100/90 to-white shadow-[0_0_12px_rgba(255,255,255,0.95)] motion-safe:animate-[scheme-shooting-star_10s_linear_infinite]">
          <span className="absolute -right-1 -top-1.5 h-3.5 w-3.5 rounded-full bg-white shadow-[0_0_18px_rgba(255,255,255,1)]" />
        </span>
      </div>
      <div className="relative z-10 mx-auto grid max-w-[1800px] grid-cols-1 gap-6 px-4 py-8 sm:px-8 sm:py-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-start lg:px-10 lg:py-10">
        <div className="max-w-[980px] text-left">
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
            <span className="h-9 w-px shrink-0 bg-white/25" aria-hidden="true" />
            <span className="flex flex-col leading-tight">
              <span className="text-sm font-bold text-white">{banner.brand}</span>
              <span className="text-sm text-slate-300">{banner.brandSubtitle}</span>
            </span>
          </div>
          <div className="mt-3 w-fit max-w-full rounded-2xl border border-white/25 bg-[#06143f]/40 px-4 py-4 shadow-xl backdrop-blur-md sm:px-6 sm:py-5">
            <h1 className="text-2xl font-extrabold tracking-tight! leading-[1.03] text-white sm:text-4xl xl:text-5xl">
              <span className="block">{banner.title}</span>
              <span className="mt-1 block text-[#ffd42a]">{banner.titleAccent}</span>
            </h1>
            <p className="mt-3 text-base leading-5 text-white">{banner.description}</p>
          </div>
          <SolarConsultationForm content={t.home.solarConsultation} />
        </div>
      </div>
      <div className="relative z-10 mx-auto mt-4 grid max-w-[1800px] gap-4 px-4 pb-8 sm:px-8 lg:mt-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:px-10">
        <div role="group" aria-label={highlights.ariaLabel} className="grid gap-3 sm:grid-cols-3">
          {highlights.stats.map((stat, index) => {
            const Icon = index === 0 ? CalendarDays : index === 1 ? ShieldCheck : Leaf
            const cardStyle =
              index === 0
                ? 'from-emerald-500 to-emerald-950 border-emerald-100/35'
                : index === 1
                  ? 'from-orange-400 to-orange-950 border-orange-100/35'
                  : 'from-fuchsia-500 to-indigo-950 border-fuchsia-100/35'

            return (
              <article
                key={stat.label}
                className={`flex min-h-28 items-center gap-3 rounded-2xl border bg-linear-to-br p-4 text-white shadow-xl ${cardStyle}`}
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-white/30 bg-white/15">
                  <Icon aria-hidden="true" className="h-6 w-6" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xl font-bold leading-tight sm:text-2xl">
                    {stat.value}
                  </span>
                  <span className="mt-1 block text-sm leading-tight text-white/90">
                    {stat.label}
                  </span>
                </span>
                {index === 2 && (
                  <Link
                    href="#home-hero-highlights"
                    aria-label={highlights.learnMore}
                    className="group relative grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#ffd42a] text-slate-950 shadow-md"
                  >
                    <ArrowDown
                      className="h-6 w-5 motion-safe:animate-bounce motion-reduce:animate-none"
                      aria-hidden="true"
                    />
                    <span className="absolute left-1/2 top-full z-20 mt-1 -translate-x-1/2 whitespace-nowrap bg-black/75 px-2 py-1 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                      {highlights.learnMore}
                    </span>
                  </Link>
                )}
              </article>
            )
          })}
        </div>
        <div
          id="home-hero-highlights"
          role="group"
          aria-label={highlights.ariaLabel}
          className="grid grid-cols-2 gap-3 rounded-2xl border border-white/70 bg-white/95 p-4 text-slate-900 shadow-xl backdrop-blur-md sm:grid-cols-4 sm:items-center"
        >
          {highlights.benefits.map((benefit, index) => {
            const Icon = index === 0 ? Leaf : index === 1 ? House : index === 2 ? Zap : Globe
            const iconAccent =
              index === 0
                ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                : index === 1
                  ? 'border-sky-200 bg-sky-50 text-sky-700'
                  : index === 2
                    ? 'border-amber-200 bg-amber-50 text-amber-700'
                    : 'border-violet-200 bg-violet-50 text-violet-700'
            const underlineAccent =
              index === 0
                ? 'bg-emerald-500'
                : index === 1
                  ? 'bg-sky-500'
                  : index === 2
                    ? 'bg-amber-500'
                    : 'bg-violet-500'

            return (
              <div
                key={benefit}
                className="relative flex min-h-16 min-w-0 items-center gap-2 rounded-xl p-1 transition duration-200 hover:bg-white hover:shadow-md sm:min-h-20"
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md border ${iconAccent}`}
                >
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <span className="min-w-0 pb-1 text-[14px] font-bold leading-4 text-[#102d46]">
                  {benefit}
                </span>
                <span
                  aria-hidden="true"
                  className={`absolute bottom-2 left-12 h-0.5 w-10 rounded-full ${underlineAccent}`}
                />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
