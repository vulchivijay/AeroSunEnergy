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

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li
          key={item}
          className="flex gap-3 text-sm leading-7 text-slate-700 sm:text-base"
        >
          <span
            className="mt-2 h-2 w-2 shrink-0 rounded-full bg-emerald-800"
            aria-hidden="true"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function CompanyProfileVisionAndMissionSections({ t }: { t: Translations }) {
  const cp = t.about.companyProfile;

  const missionPoints = cp.missionPoints;
  return (
    <>
      <section className="bg-[#f6f5eb]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
          <SectionHeading
            number="02"
            eyebrow={cp.section2Eyebrow}
            title={cp.section2Title}
          />
          <p className="max-w-4xl border-l-4 border-amber-600 bg-white p-6 text-slate-700 shadow-[0_12px_40px_-32px_rgba(23,60,50,0.55)] sm:p-8 text-sm sm:text-base font-normal tracking-normal leading-6 sm:leading-7">
            {cp.section2Text}
          </p>
        </div>
      </section>
      <section className="bg-[#e9eee5]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
          <SectionHeading
            number="03"
            eyebrow={cp.section3Eyebrow}
            title={cp.section3Title}
          />
          <div className="border border-emerald-900/15 bg-white p-6 sm:p-8">
            <BulletList items={missionPoints} />
          </div>
        </div>
      </section>
    </>
  )
}
