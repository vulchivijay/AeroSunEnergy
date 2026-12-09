import Link from "next/link";
import { ArrowRight, Globe2, Mail, MapPin, Phone } from "lucide-react";
import type { Translations } from '@/lib/LocaleContext';

export function CompanyProfileContactSections({ t }: { t: Translations }) {
  const cp = t.about.companyProfile;
  return (
    <>
      <section className="bg-[#f6f5eb]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
          <div className="grid border border-emerald-900/15 bg-white lg:grid-cols-[0.8fr_1.2fr]">
            <div className="relative overflow-hidden bg-emerald-950 p-7 text-white sm:p-10">
              <div aria-hidden="true" className="absolute -bottom-16 -right-10 h-48 w-48 rounded-full border border-amber-300/30" />
              <div aria-hidden="true" className="absolute -bottom-8 -right-2 h-32 w-32 rounded-full border border-amber-300/20" />
              <p className="relative inline-flex w-fit items-center gap-2 border border-amber-300/30 bg-white/[0.06] px-3 py-1.5 uppercase text-amber-200 text-xs font-semibold tracking-[0.18em] leading-5 before:h-2 before:w-2 before:rounded-full before:bg-current before:content-['']">
                13 / {cp.contactEyebrow}
              </p>
              <h2 className="relative mt-5 font-serif text-3xl sm:text-4xl font-medium !tracking-tight leading-snug">
                {cp.contactTitle}
              </h2>
              <p className="relative mt-5 italic text-emerald-100 text-lg font-semibold tracking-normal leading-snug">
                {cp.contactTagline}
              </p>
            </div>
            <div className="space-y-5 p-7 sm:p-10">
              <h3 className="text-[#112c2a] text-xl sm:text-2xl font-semibold !tracking-tight leading-snug">
                {cp.contactCompany}
              </h3>
              <p className="flex gap-3 text-slate-600 text-sm sm:text-base font-normal tracking-normal leading-6 sm:leading-7">
                <MapPin
                  className="mt-1 h-4 w-4 shrink-0 text-emerald-800"
                  aria-hidden="true"
                />
                {cp.officeText}.
              </p>
              <a
                className="flex items-center gap-3 text-sm text-slate-700 transition hover:text-teal-800"
                href="https://aerosunenergy.in/"
              >
                <Globe2
                  className="h-4 w-4 text-emerald-800"
                  aria-hidden="true"
                />
                {cp.contactWebsite}
              </a>
              <div className="flex items-center gap-3 text-sm text-slate-700">
                <Mail
                  className="h-4 w-4 text-emerald-800"
                  aria-hidden="true"
                />
                {cp.contactEmail}
              </div>
              <a
                className="flex items-center gap-3 text-sm text-slate-700 transition hover:text-teal-800"
                href="tel:+918099181075"
              >
                <Phone
                  className="h-4 w-4 text-emerald-800"
                  aria-hidden="true"
                />
                {cp.contactPhone}
              </a>
              <Link
                href="/contact"
                className="group inline-flex min-h-11 items-center gap-2 bg-emerald-900 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-800 tracking-normal"
              >
                {cp.contactAction}
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
