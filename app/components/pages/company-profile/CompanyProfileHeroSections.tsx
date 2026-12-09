import { Download, Sun, Wind, Zap } from "lucide-react";
import type { Translations } from '@/lib/LocaleContext';

function SectionHeading({
  number,
  eyebrow,
  title,
  description,
  inverse = false,
}: {
  number: string;
  eyebrow: string;
  title: string;
  description?: string;
  inverse?: boolean;
}) {
  return (
    <div className="mb-8 max-w-3xl">
      <p
        className={`inline-flex w-fit items-center gap-2 border px-3 py-1.5 uppercase before:h-2 before:w-2 before:shrink-0 before:self-center before:align-middle before:rounded-full before:bg-current before:content-[''] ${inverse ? "border-amber-300/20 bg-white/[0.08] text-amber-200" : "border-emerald-900/15 bg-white/75 text-emerald-900"} text-xs font-semibold tracking-[0.18em] leading-5`}
      >
        {number} / {eyebrow}
      </p>
      <h2
        className={`mt-4 font-serif ${inverse ? "text-white" : "text-[#173c32]"} text-3xl sm:text-4xl font-medium !tracking-tight leading-snug`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 ${inverse ? "text-emerald-100/90" : "text-slate-600"} text-sm sm:text-base font-normal tracking-normal leading-6 sm:leading-7`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export function CompanyProfileHeroSections({ t }: { t: Translations }) {
  const cp = t.about.companyProfile;
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#f5f3e8] text-[#173c32]">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_10%,rgba(185,146,69,0.16),transparent_36%),radial-gradient(ellipse_at_4%_95%,rgba(19,124,99,0.12),transparent_38%)]"
          aria-hidden="true"
        />
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 sm:py-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16 lg:px-10 lg:py-20">
          <div>
          <p className="inline-flex items-center gap-2 border border-emerald-900/15 bg-white/75 px-4 py-2 uppercase text-emerald-900 text-xs font-semibold tracking-[0.18em] leading-5">
            <span
              className="shrink-0 h-2 w-2 rounded-full bg-current"
              aria-hidden="true"
            />
            {cp.badge}
          </p>
          <h1 className="mt-6 max-w-4xl font-serif text-emerald-900 text-4xl sm:text-5xl lg:text-6xl font-medium !tracking-tight leading-[1.08]">
            {cp.title}
            <span className="mt-2 block text-[#283f37]"> {cp.subtitle} </span>
          </h1>
          <p className="mt-5 uppercase text-amber-800 text-xs font-semibold tracking-[0.2em] leading-5">
            {cp.motto}
          </p>
          <p className="mt-6 max-w-3xl border-l-2 border-amber-600 pl-5 text-slate-700 text-sm sm:text-base font-normal tracking-normal leading-6 sm:leading-7">
            {cp.intro}
          </p>
          <a
            href="/company-profile.pdf"
            download="company-profile.pdf"
            className="mt-7 inline-flex min-h-12 items-center gap-2 border border-emerald-900 bg-emerald-900 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-800 tracking-normal"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            {cp.downloadLabel}
          </a>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="border border-emerald-900/15 border-t-2 border-t-amber-600 bg-white/80 p-5 sm:p-6">
              <p className="uppercase text-emerald-900 text-xs font-semibold tracking-[0.16em] leading-5">
                {cp.officeLabel}
              </p>
              <p className="mt-3 text-[#283f37] text-sm sm:text-base font-normal tracking-normal leading-6 sm:leading-7">
                {cp.officeText}
              </p>
            </div>
            <div className="border border-emerald-900/15 border-t-2 border-t-emerald-800 bg-white/80 p-5 sm:p-6">
              <p className="uppercase text-emerald-900 text-xs font-semibold tracking-[0.16em] leading-5">
                {cp.cinLabel}
              </p>
              <p className="mt-3 font-mono text-emerald-900 tabular-nums text-xs font-semibold tracking-wide leading-5">
                U35106AP2026PTC128748
              </p>
            </div>
            <div className="border border-emerald-900/15 border-t-2 border-t-amber-600 bg-white/80 p-5 sm:col-span-2 sm:p-6">
              <p className="uppercase text-emerald-900 text-xs font-semibold tracking-[0.16em] leading-5">
                {cp.focusLabel}
              </p>
              <div className="mt-3 flex flex-wrap gap-2 text-sm font-semibold text-[#283f37] tracking-normal">
                {cp.focusTags?.map((tag: string, idx: number) => (
                  <span key={tag} className="inline-flex items-center gap-1.5">
                    {idx === 0 && (
                    <Sun
                      className="h-4 w-4 text-emerald-800"
                      aria-hidden="true"
                    />
                          )}
                    {idx === 1 && (
                    <Wind
                      className="h-4 w-4 text-emerald-800"
                      aria-hidden="true"
                    />
                          )}
                    {idx === 2 && (
                    <Zap
                      className="h-4 w-4 text-emerald-800"
                      aria-hidden="true"
                    />
                          )}
                    {tag}
                  </span>
                      ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="border-y border-emerald-900/10 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
          <SectionHeading
            number="01"
            eyebrow={cp.section1Eyebrow}
            title={cp.section1Title}
            description={cp.section1Description}
          />
        </div>
      </section>
    </>
  )
}
