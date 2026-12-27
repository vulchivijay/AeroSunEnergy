import Link from 'next/link'
import { ArrowRight, Globe2, Mail, MapPin, Phone } from 'lucide-react'
import type { Translations } from '@/lib/LocaleContext'

export function ProductCatalogueContactSections({ t }: { t: Translations }) {
  const c = t.productCataloguePage
  return (
    <>
      <section className="bg-[#edf3f7]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
          <div className="overflow-hidden border border-sky-900/10 bg-white">
            <div className="grid lg:grid-cols-[0.8fr_1.2fr]">
              <div className="relative overflow-hidden bg-[#0b1c2b] p-7 text-white sm:p-10">
                <div
                  aria-hidden="true"
                  className="absolute -bottom-16 -right-10 h-48 w-48 rounded-full border border-cyan-300/25"
                />
                <p className="relative inline-flex w-fit items-center gap-2 border border-cyan-200/30 bg-white/6 px-3 py-1.5 uppercase text-cyan-200 text-sm font-semibold tracking-[0.18em] leading-5 before:h-2 before:w-2 before:rounded-full before:bg-current before:content-['']">
                  10 / {c.contact.eyebrow}
                </p>
                <h2 className="relative mt-5 text-2xl sm:text-3xl font-semibold tracking-tight! leading-snug">
                  {c.contact.title}
                </h2>
                <p className="relative mt-4 text-slate-300 text-base font-normal tracking-normal leading-6 sm:leading-7">
                  {c.contact.description}
                </p>
                <p className="relative mt-5 italic text-cyan-100 text-lg font-semibold tracking-normal leading-snug">
                  {c.contact.tagline}
                </p>
              </div>
              <div className="space-y-5 p-7 sm:p-10">
                <h3 className="text-[#112c2a] text-xl sm:text-2xl font-semibold tracking-tight! leading-snug">
                  {c.contact.company}
                </h3>
                <p className="flex gap-3 text-slate-600 text-base font-normal tracking-normal leading-6 sm:leading-7">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-sky-700" aria-hidden="true" />
                  {c.contact.address}
                </p>
                <a
                  className="flex items-center gap-3 text-sm text-slate-700 transition hover:text-teal-800"
                  href="https://aerosunenergy.in/"
                >
                  <Globe2 className="h-4 w-4 text-sky-700" aria-hidden="true" />
                  aerosunenergy.in
                </a>
                <div className="flex items-center gap-3 text-sm text-slate-700">
                  <Mail className="h-4 w-4 text-sky-700" aria-hidden="true" />
                  {c.contact.email}
                </div>
                <a
                  className="flex items-center gap-3 text-sm text-slate-700 transition hover:text-teal-800"
                  href="tel:+918099181075"
                >
                  <Phone className="h-4 w-4 text-sky-700" aria-hidden="true" />
                  {c.contact.phone}
                </a>
                <Link
                  href="/contact"
                  className="group inline-flex min-h-11 items-center gap-2 bg-sky-800 px-5 py-2.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-sky-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 tracking-normal"
                >
                  {c.contact.action}
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
            <p className="border-t border-sky-900/10 bg-[#f7fafc] px-5 py-4 text-slate-600 text-base font-normal tracking-normal leading-6 sm:leading-7">
              {c.disclaimer}
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
