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
    <div className="mb-8 max-w-3xl">
      <p
        className={`inline-flex w-fit items-center gap-2 border px-3 py-1.5 uppercase before:h-2 before:w-2 before:shrink-0 before:self-center before:align-middle before:rounded-full before:bg-current before:content-[''] ${inverse ? 'border-amber-300/20 bg-white/[0.08] text-amber-200' : 'border-emerald-900/15 bg-white/75 text-emerald-900'} text-sm font-semibold tracking-[0.18em] leading-5`}
      >
        {number} / {eyebrow}
      </p>
      <h2
        className={`mt-4 font-serif ${inverse ? 'text-white' : 'text-[#173c32]'} text-3xl sm:text-4xl font-medium tracking-tight! leading-snug`}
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

export function CompanyProfilePartnershipAndFutureSections({ t }: { t: Translations }) {
  const cp = t.about.companyProfile

  const reasonsToWorkWithUs = cp.reasonsToWorkWithUs

  const futurePriorities = cp.futurePriorities
  return (
    <>
      <section className="bg-[#f6f5eb]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
          <SectionHeading
            number="11"
            eyebrow={cp.whyWorkEyebrow}
            title={cp.whyWorkTitle}
            description={cp.whyWorkDescription}
          />
          <div className="grid gap-3 sm:grid-cols-2">
            {reasonsToWorkWithUs.map((reason) => (
              <div
                key={reason}
                className="border-l-2 border-emerald-800 bg-white/75 px-5 py-4 text-base leading-7 text-slate-700"
              >
                {reason}
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="border-y border-emerald-900/10 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
          <SectionHeading
            number="12"
            eyebrow={cp.futureEyebrow}
            title={cp.futureTitle}
            description={cp.futureDescription}
          />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {futurePriorities.map((priority, index) => (
              <div
                key={priority}
                className="flex gap-4 border border-emerald-900/15 bg-[#fbfaf5] p-5"
              >
                <span className="font-mono text-sm font-bold text-emerald-800 tracking-normal tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <p className="text-slate-700 text-base font-normal tracking-normal leading-6 sm:leading-7">
                  {priority}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
