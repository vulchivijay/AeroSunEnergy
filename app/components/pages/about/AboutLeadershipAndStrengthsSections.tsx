import { DigitalNumber } from '@/app/components/ui/DigitalNumber'
import { Leaf, UsersRound, Zap } from 'lucide-react'
import type { Translations } from '@/lib/LocaleContext'

export function AboutLeadershipSection({ t }: { t: Translations }) {
  const a = t.about

  const content = a.pageContent

  const coreValuesData = content.leadershipValues

  const founderProfilesData = a.leadershipProfiles
  const profileAccents = [
    {
      icon: Leaf,
      card: 'border-t-sky-500 bg-white text-[#152b29]',
      initial: 'bg-sky-100 text-sky-800',
      role: 'text-sky-700',
      iconBox: 'bg-sky-100 text-sky-700',
      description: 'text-slate-600',
      divider: 'border-slate-200',
    },
    {
      icon: Zap,
      card: 'border-t-cyan-400 bg-[#06283a] text-white',
      initial: 'bg-slate-700 text-white',
      role: 'text-cyan-300',
      iconBox: 'bg-cyan-950 text-cyan-300',
      description: 'text-white/75',
      divider: 'border-white/20',
    },
    {
      icon: UsersRound,
      card: 'border-t-amber-400 bg-white text-[#152b29]',
      initial: 'bg-amber-100 text-orange-600',
      role: 'text-orange-600',
      iconBox: 'bg-amber-100 text-orange-600',
      description: 'text-slate-600',
      divider: 'border-slate-200',
    },
  ]

  const pageStrings = {
    leadershipBadge: a.leadershipBadge,
    leadershipHeading: a.leadershipHeading,
    leadershipIntro: a.leadershipIntro,
  }
  return (
    <section
      id="leadership"
      className="relative isolate overflow-hidden bg-linear-to-br from-white via-[#f8faf9] to-[#f1f2f6]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -top-32 h-96 w-96 rounded-full border border-indigo-900/[0.07]"
      >
        <div className="absolute inset-10 rounded-full border border-indigo-900/[0.06]" />
        <div className="absolute inset-20 rounded-full border border-indigo-900/[0.05]" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
        <div className="max-w-3xl">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-indigo-200 bg-indigo-100/80 px-4 py-2 uppercase text-indigo-800 text-sm font-semibold tracking-wide leading-5">
            <UsersRound aria-hidden="true" className="h-4 w-4" />
            {pageStrings.leadershipBadge}
          </p>
          <h2 className="mt-4 text-[#102a36] text-3xl sm:text-4xl font-bold tracking-tight! leading-tight">
            {pageStrings.leadershipHeading}
          </h2>
          <div aria-hidden="true" className="mt-2 h-1 w-20 rounded-full bg-indigo-600" />
          <p className="mt-4 max-w-2xl text-slate-600 text-base font-normal tracking-normal leading-6 sm:leading-7">
            {pageStrings.leadershipIntro}
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {founderProfilesData.map((profile, index) => {
            const accent = profileAccents[index % profileAccents.length]
            const ProfileIcon = accent.icon

            return (
              <article
                key={profile.name}
                className={`flex min-h-[320px] flex-col rounded-2xl border border-slate-200 border-t-4 p-5 shadow-[0_16px_40px_rgba(15,23,42,0.10)] sm:p-6 ${accent.card}`}
              >
                <div className="flex items-center gap-4">
                  <span
                    className={`grid h-16 w-16 shrink-0 place-items-center rounded-2xl text-3xl font-bold ${accent.initial}`}
                  >
                    {profile.initials}
                  </span>
                  <span aria-hidden="true" className={`h-12 w-px ${accent.divider} border-l`} />
                  <div className="min-w-0">
                    <h3 className="text-xl sm:text-2xl font-semibold tracking-tight! leading-snug">
                      {profile.name}
                    </h3>
                    <p
                      className={`mt-1 uppercase text-sm font-bold tracking-wide leading-5 ${accent.role}`}
                    >
                      {profile.role}
                    </p>
                  </div>
                </div>

                <div className={`mt-6 flex items-start gap-3 border-t pt-5 ${accent.divider}`}>
                  <span
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${accent.iconBox}`}
                  >
                    <ProfileIcon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <p className={`text-sm leading-6 ${accent.description}`}>{profile.description}</p>
                </div>
              </article>
            )
          })}
        </div>

        <div className="mt-12 border-t border-slate-200 pt-8">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {coreValuesData.map((value, index) => (
              <article
                key={value.title}
                className="min-h-56 border-l-2 border-indigo-500 bg-white p-5 shadow-sm sm:p-6"
              >
                <span className="font-mono text-sm font-bold tracking-[0.2em] text-indigo-700 tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-6 text-slate-950 text-xl sm:text-2xl font-semibold tracking-tight! leading-snug">
                  {value.title}
                </h3>
                <p className="mt-3 text-slate-700 text-base font-normal tracking-normal leading-6 sm:leading-7">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function AboutCompanyStrengthsSection({ t }: { t: Translations }) {
  const content = t.about.pageContent

  return (
    <section className="relative isolate overflow-hidden bg-[#312e81] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-28 h-96 w-96 rounded-full border border-indigo-100/10"
      >
        <div className="absolute inset-10 rounded-full border border-indigo-100/[0.08]" />
        <div className="absolute inset-20 rounded-full border border-indigo-100/[0.06]" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
        <header className="grid gap-5 border-b border-white/15 pb-7 sm:grid-cols-[minmax(0,1fr)_minmax(16rem,0.7fr)] sm:items-end">
          <div>
            <p className="inline-flex rounded-full border border-amber-200/30 bg-amber-200/10 px-4 py-2 uppercase text-amber-200 text-sm font-semibold tracking-wide leading-5">
              {content.whySectionBadge}
            </p>
            <h2 className="mt-4 max-w-2xl text-white text-3xl sm:text-4xl font-semibold tracking-tight! leading-tight">
              {content.whyHeading}
            </h2>
          </div>
          <p className="text-indigo-50/75 text-base font-normal tracking-normal leading-6 sm:leading-7">
            {content.whyDescription}
          </p>
        </header>

        <div className="mt-7 grid grid-cols-2 gap-3 xl:grid-cols-4">
          {content.companyStrengthsStats.map((stat) => (
            <div key={stat.label} className="border-l-2 border-amber-300 bg-white/6 p-4 sm:p-5">
              <p className="text-amber-200 text-xl sm:text-2xl font-semibold tracking-normal leading-snug tabular-nums">
                <DigitalNumber value={stat.value} />
              </p>
              <p className="mt-2 uppercase text-white/65 text-sm font-semibold tracking-wide leading-5">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          <article className="rounded-2xl bg-[#f1f2fb] p-5 text-[#102a36] sm:p-6">
            <h3 className="text-xl sm:text-2xl font-semibold tracking-tight! leading-snug">
              {content.strengthsHeading}
            </h3>
            <ul className="mt-4 space-y-3">
              {content.companyStrengths.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-7 text-slate-700">
                  <span
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-indigo-600"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </article>
          <article className="rounded-2xl border border-white/15 bg-white/[0.05] p-5 sm:p-6">
            <h3 className="text-white text-xl sm:text-2xl font-semibold tracking-tight! leading-snug">
              {content.customerReasonsHeading}
            </h3>
            <ul className="mt-4 space-y-3">
              {content.whyChooseUs.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-7 text-white/75">
                  <span
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-amber-300"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {content.reasons.map((reason) => (
            <article key={reason.title} className="border-t border-amber-200/40 pt-4">
              <p className="uppercase text-amber-200 text-sm font-semibold tracking-wide leading-5">
                {reason.title}
              </p>
              <p className="mt-2 text-white/75 text-sm leading-6">{reason.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
