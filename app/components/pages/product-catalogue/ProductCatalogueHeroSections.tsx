import { ArrowUpRight, Building2, Download, Sun, Tractor, Zap } from 'lucide-react'
import Link from 'next/link'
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

export function ProductCatalogueHeroSections({ t }: { t: Translations }) {
  const c = t.productCataloguePage
  const productsLinkLabel =
    t.navbar.links.find(({ href }) => href === '/about/product-catalogue')?.label ?? c.hero.title
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#0b1c2b] text-white">
        <div
          className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(125,211,252,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(125,211,252,0.06)_1px,transparent_1px),radial-gradient(ellipse_at_80%_10%,rgba(14,165,233,0.22),transparent_40%),radial-gradient(ellipse_at_0%_100%,rgba(20,184,166,0.14),transparent_38%)] bg-[size:42px_42px,42px_42px,auto,auto]"
          aria-hidden="true"
        />
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
          <p className="inline-flex w-fit items-center gap-2 border border-cyan-200/30 bg-cyan-200/10 px-4 py-2 uppercase text-cyan-200 text-sm font-semibold tracking-[0.18em] leading-5">
            <span className="shrink-0 h-2 w-2 rounded-full bg-current" aria-hidden="true" />
            {c.hero.badge}
          </p>
          <h1 className="mt-6 max-w-5xl text-white text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight! leading-tight">
            {c.hero.title}
            <span className="mt-2 text-cyan-300"> {c.hero.titleAccent} </span>
          </h1>
          <p className="mt-5 uppercase text-cyan-100/80 text-sm font-semibold tracking-[0.2em] leading-5">
            {c.hero.tagline}
          </p>
          <p className="mt-6 max-w-3xl text-slate-300 text-base font-normal tracking-normal leading-6 sm:leading-7">
            {c.hero.description}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="/product-catalogue.pdf"
              download="product-catalogue.pdf"
              className="inline-flex min-h-12 items-center gap-2 bg-cyan-300 px-5 py-3 text-sm font-bold text-[#0b1c2b] transition-colors hover:bg-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300 tracking-normal"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              {c.hero.downloadLabel}
            </a>
            <Link
              href="/products"
              className="inline-flex min-h-12 items-center gap-2 border border-cyan-100/30 bg-white/6 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/[0.12] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
            >
              {productsLinkLabel}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.hero.audiences.map(({ label, description }, index) => {
              const Icon = [Sun, Building2, Tractor, Zap][index]
              return (
                <div
                  key={label}
                  className="border border-cyan-100/20 border-t-2 border-t-cyan-300 bg-white/6 p-5 backdrop-blur-sm"
                >
                  <Icon className="h-5 w-5 text-cyan-300" aria-hidden="true" />
                  <p className="mt-4 uppercase text-cyan-200 text-sm font-semibold tracking-[0.16em] leading-5">
                    {label}
                  </p>
                  <p className="mt-1 text-slate-200 text-base font-normal tracking-normal leading-6 sm:leading-7">
                    {description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>
      <section className="bg-[#edf3f7]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
          <SectionHeading
            number="01"
            eyebrow={c.residential.eyebrow}
            title={c.residential.title}
            description={c.residential.description}
          />
          <div className="grid gap-5 lg:grid-cols-2">
            <DetailCard title={c.residential.suitableForLabel}>
              <BulletList items={c.residential.suitableFor} />
            </DetailCard>
            <DetailCard title={c.residential.systemOptionsLabel}>
              <div className="space-y-4 text-sm leading-7 text-slate-700">
                {c.residential.systemOptions.map(({ label, description }) => (
                  <p key={label}>
                    <strong className="text-slate-950">{label}</strong> {description}
                  </p>
                ))}
              </div>
            </DetailCard>
            <DetailCard title={c.residential.benefitsLabel}>
              <BulletList items={c.residential.benefits} />
            </DetailCard>
            <DetailCard title={c.residential.customisationLabel}>
              <p className="text-slate-700 text-base font-normal tracking-normal leading-6 sm:leading-7">
                {c.residential.customisation}
              </p>
            </DetailCard>
          </div>
          <p className="mt-5 border-l-2 border-amber-500 pl-4 italic text-teal-800 text-base font-normal tracking-normal leading-6 sm:leading-7">
            {c.residential.tagline}
          </p>
        </div>
      </section>
    </>
  )
}
