import Image from 'next/image'
import { SolarConsultationForm } from '@/app/components/forms/SolarConsultationForm'
import type { Translations } from '@/lib/LocaleContext'

export function SolarConsultationHero({ t }: { t: Translations }) {
  const banner = t.home.solarConsultationBanner

  return (
    <section className="relative isolate overflow-hidden bg-slate-950 text-white">
      <Image
        src="/images/aerosun_energy_office_realistic.png"
        alt=""
        width={1671}
        height={941}
        priority
        sizes="100vw"
        className="absolute inset-0 h-full w-full object-cover opacity-35"
      />
      <div
        className="absolute inset-0 bg-linear-to-br from-slate-950/95 via-slate-950/80 to-emerald-950/75"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:px-10 lg:py-20">
        <div>
          <p className="inline-flex rounded-full border border-emerald-200/30 bg-white/10 px-4 py-2 text-sm font-semibold uppercase tracking-wide text-emerald-100">
            {banner.eyebrow}
          </p>
          <h1 className="mt-5 max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
            {banner.title}{' '}
            <span className="text-emerald-300">{banner.titleAccent}</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-200 sm:text-lg">
            {banner.description}
          </p>
        </div>
        <SolarConsultationForm content={t.home.solarConsultation} />
      </div>
    </section>
  )
}
