import { Wind } from 'lucide-react'
import type { Translations } from '@/lib/LocaleContext'

function SectionHeading({
  number,
  eyebrow,
  title,
  description,
  inverse = false,
}: {
  number: string
  eyebrow: string
  title: string
  description?: string
  inverse?: boolean
}) {
  return (
    <div className="mb-7 max-w-3xl">
      <p
        className={`inline-flex w-fit items-center gap-2 border px-3 py-1.5 uppercase before:h-2 before:w-2 before:shrink-0 before:self-center before:align-middle before:rounded-full before:bg-current before:content-[''] ${inverse ? 'border-cyan-200/20 bg-white/[0.08] text-cyan-200' : 'border-sky-800/15 bg-white text-sky-900'} text-sm font-semibold tracking-[0.18em] leading-5`}
      >
        {number} / {eyebrow}
      </p>
      <h2
        className={`mt-4 ${inverse ? 'text-white' : 'text-[#12283a]'} text-3xl sm:text-4xl font-semibold tracking-tight! leading-snug`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 ${inverse ? 'text-indigo-100/90' : ' text-slate-600 '} text-base font-normal tracking-normal leading-6 sm:leading-7`}
        >
          {description}
        </p>
      )}
    </div>
  )
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm leading-7 sm:text-base">
          <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-teal-600" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

function DetailCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border border-sky-900/10 border-l-4 border-l-sky-600 bg-white p-5 shadow-sm sm:p-6">
      <h3 className="mb-4 text-[#12283a] text-xl sm:text-2xl font-semibold tracking-tight! leading-snug">
        {title}
      </h3>
      {children}
    </div>
  )
}

export function ProductCatalogueWindSections({ t }: { t: Translations }) {
  const c = t.productCataloguePage
  return (
    <>
      <section className="bg-[#dfeaf1]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
          <SectionHeading
            number="06"
            eyebrow={c.wind.eyebrow}
            title={c.wind.title}
            description={c.wind.description}
          />
          <div className="mb-6 inline-flex flex-wrap items-center gap-3 border border-sky-900/10 bg-white px-5 py-3 shadow-sm">
            <Wind className="h-5 w-5 text-sky-700" aria-hidden="true" />
            <span className="text-xs uppercase text-slate-700 text-sm font-semibold tracking-wide leading-5">
              {c.wind.developmentRangeLabel}
            </span>
            <span className="font-mono text-lg font-bold text-sky-900 tracking-normal tabular-nums">
              100 W – 10 kW
            </span>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="border border-sky-900/10 border-l-4 border-l-sky-600 bg-white p-5 sm:p-6">
              <h3 className="mb-4 text-[#12283a] text-xl sm:text-2xl font-semibold tracking-tight! leading-snug">
                {c.wind.applicationsLabel}
              </h3>
              <BulletList items={c.wind.applications} />
            </div>
            <div className="border border-sky-900/10 border-l-4 border-l-cyan-600 bg-white p-5 sm:p-6">
              <h3 className="mb-4 text-[#12283a] text-xl sm:text-2xl font-semibold tracking-tight! leading-snug">
                {c.wind.focusLabel}
              </h3>
              <BulletList items={c.wind.focus} />
            </div>
          </div>
          <div className="mt-5 bg-[#12283a] p-6 text-white sm:p-8">
            <p className="inline-flex w-fit items-center gap-2 border border-cyan-200/30 bg-white/[0.08] px-3 py-1.5 uppercase text-cyan-200 text-sm font-semibold tracking-[0.18em] leading-5 before:h-2 before:w-2 before:rounded-full before:bg-current before:content-['']">
              {c.wind.projectLabel}
            </p>
            <h3 className="mt-3 text-xl sm:text-2xl font-semibold tracking-tight! leading-snug">
              {c.wind.productName}
            </h3>
            <p className="mt-2 text-slate-300 text-base font-normal tracking-normal leading-6 sm:leading-7">
              {c.wind.configurationLabel}
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {c.wind.configuration.map((item) => (
                <p
                  key={item}
                  className="flex gap-3 text-slate-200 text-base font-normal tracking-normal leading-6 sm:leading-7"
                >
                  <span
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan-300"
                    aria-hidden="true"
                  />
                  {item}
                </p>
              ))}
            </div>
            <p className="mt-6 border-t border-white/15 pt-5 text-slate-200 text-base font-normal tracking-normal leading-6 sm:leading-7">
              <strong className="text-white">{c.wind.statusLabel}</strong>{' '}
              {c.wind.statusTemplate.replace('{status}', c.wind.status)}
            </p>
          </div>
          <p className="mt-6 border-l-4 border-cyan-600 pl-4 italic text-sky-900 text-base font-normal tracking-normal leading-6 sm:leading-7">
            {c.wind.tagline}
          </p>
        </div>
      </section>
      <section className="border-y border-sky-900/10 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
          <SectionHeading
            number="07"
            eyebrow={c.hybrid.eyebrow}
            title={c.hybrid.title}
            description={c.hybrid.description}
          />
          <div className="grid gap-5 lg:grid-cols-3">
            <DetailCard title={c.hybrid.architectureLabel}>
              <BulletList items={c.hybrid.architecture} />
            </DetailCard>
            <DetailCard title={c.hybrid.applicationsLabel}>
              <BulletList items={c.hybrid.applications} />
            </DetailCard>
            <DetailCard title={c.hybrid.benefitsLabel}>
              <BulletList items={c.hybrid.benefits} />
            </DetailCard>
          </div>
          <p className="mt-5 border-l-4 border-cyan-600 bg-sky-50 px-5 py-4 text-slate-700 text-base font-normal tracking-normal leading-6 sm:leading-7">
            {c.hybrid.caveat}
          </p>
          <p className="mt-5 border-l-4 border-cyan-600 pl-4 italic text-sky-900 text-base font-normal tracking-normal leading-6 sm:leading-7">
            {c.hybrid.tagline}
          </p>
        </div>
      </section>
    </>
  )
}
