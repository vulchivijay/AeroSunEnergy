import { ClipboardCheck, House, Sun } from 'lucide-react'
import ContactForm from '@/app/components/forms/ContactForm'
import type { Translations } from '@/lib/LocaleContext'

type SolarPlanningContent = Translations['solarPlanningPages']['overview']

const sectionIcons = [Sun, House, ClipboardCheck]

export function SolarPlanningPage({
  content,
  formContent,
}: {
  content: SolarPlanningContent
  formContent: Translations['contact']['form']
}) {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-linear-to-br from-slate-950 via-sky-950 to-emerald-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-10 lg:py-20">
          <p className="inline-flex rounded-full border border-emerald-200/30 bg-white/10 px-4 py-2 text-sm font-semibold uppercase tracking-wide text-emerald-100">
            {content.eyebrow}
          </p>
          <h1 className="mt-5 max-w-4xl text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
            {content.title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-slate-200 sm:text-lg">
            {content.description}
          </p>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[0.85fr_1.15fr] lg:px-10">
        <section aria-label={content.consultationTitle}>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {content.sectionsTitle}
          </h2>
          <div className="mt-5 grid gap-4">
            {content.sections.map((section, index) => {
              const Icon = sectionIcons[index] ?? ClipboardCheck

              return (
                <article
                  key={section.title}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold">{section.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{section.description}</p>
                </article>
              )
            })}
          </div>
        </section>

        <section
          aria-labelledby="contact-form-title"
          className="h-fit overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="border-b border-slate-200 bg-emerald-50 px-5 py-5 sm:px-7">
            <h2 id="contact-form-title" className="text-2xl font-semibold tracking-tight">
              {content.consultationTitle}
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              {content.consultationDescription}
            </p>
          </div>
          <ContactForm content={formContent} />
        </section>
      </div>
    </main>
  )
}
