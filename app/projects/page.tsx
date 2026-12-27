import { getRequestTranslations } from '@/lib/serverLocale'
import ProjectStatusFilter from '@/app/components/projects/ProjectStatusFilter'
import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import projectData from '@/public/locales/en/projects.json'

const projectCategoryAccents = [
  'from-blue-500 via-indigo-500 to-amber-400',
  'from-violet-500 via-indigo-500 to-sky-400',
  'from-amber-400 via-orange-500 to-rose-500',
  'from-cyan-400 via-blue-500 to-violet-500',
]

export default async function ProjectsPage() {
  const t = await getRequestTranslations()
  const projectsPage = t.projectsPage
  const projectCategoriesData = projectsPage.projectCategories ?? projectData.projectCategories
  const projectStepsData = projectsPage.projectSteps
  const labels = projectsPage.labels

  return (
    <main className="min-h-screen bg-[#f7f7f2] text-slate-800">
      <header className="relative isolate overflow-hidden border-b border-emerald-950/10 bg-[#eef4ed] text-slate-950">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-52 h-[42rem] w-[42rem] rounded-full border border-emerald-950/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-48 -left-36 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(16,124,99,0.12),transparent_68%)]"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-9 sm:px-6 sm:py-12 lg:px-10 lg:py-14">
          <div className="grid gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(20rem,0.9fr)]">
            <section className="flex flex-col justify-center rounded-4xl border border-white/80 bg-white/75 p-6 shadow-[0_24px_70px_rgba(15,35,28,0.08)] backdrop-blur sm:p-9 lg:p-11">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-800/15 bg-emerald-50 px-4 py-2 text-sm font-bold uppercase tracking-[0.16em] text-emerald-900">
                <span className="h-2 w-2 rounded-full bg-emerald-600" aria-hidden="true" />
                {labels.badge}
              </div>
              <h1 className="mt-7 max-w-4xl text-4xl font-bold leading-[1.06] tracking-tight! text-slate-950 sm:text-5xl lg:text-6xl">
                {labels.heroTitle}
                <span className="mt-1 block text-emerald-800">{labels.heroTitleAccent}</span>
              </h1>
              <p className="mt-5 max-w-2xl text-slate-600 text-base font-normal tracking-normal leading-6 sm:leading-7">
                {labels.heroDescription}
              </p>
              <Link
                href="#project-pipeline"
                className="mt-7 inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-[#102f2b] px-5 text-sm font-bold text-white transition hover:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
              >
                {labels.statusOverview}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </section>

            <aside className="relative isolate min-h-88 overflow-hidden rounded-4xl bg-[#103c37] p-6 text-white shadow-[0_24px_70px_rgba(15,35,28,0.18)] sm:p-8 lg:min-h-full">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border border-emerald-100/15"
              >
                <div className="absolute inset-8 rounded-full border border-emerald-100/15" />
                <div className="absolute inset-16 rounded-full border border-emerald-100/15" />
                <div className="absolute inset-24 rounded-full border border-emerald-100/15" />
              </div>
              <div className="relative flex h-full flex-col justify-between gap-10">
                <div className="flex items-start justify-between gap-4">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-200">
                    {labels.projectFocus}
                  </p>
                  <ArrowUpRight className="h-5 w-5 text-amber-300" aria-hidden="true" />
                </div>
                <div className="flex items-end gap-5">
                  <span className="font-mono text-7xl font-bold leading-none tracking-tight text-amber-200 sm:text-8xl">
                    {String(projectStepsData.length).padStart(2, '0')}
                  </span>
                  <p className="max-w-xs pb-1 text-xl font-semibold leading-snug text-white sm:text-2xl">
                    {labels.projectFocusSteps}
                  </p>
                </div>
                <div aria-hidden="true" className="flex items-center gap-2">
                  {projectStepsData.map((step) => (
                    <span key={step} className="h-1.5 flex-1 rounded-full bg-emerald-100/40" />
                  ))}
                </div>
              </div>
            </aside>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-emerald-950/10 pt-5">
            {labels.projectTypes.map((item, index) => (
              <span
                key={item}
                className="inline-flex min-h-9 items-center gap-2 rounded-full border border-emerald-950/10 bg-white/70 px-3 text-sm font-semibold text-slate-700"
              >
                <span className="font-mono text-[10px] text-emerald-800/70" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {item}
              </span>
            ))}
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 sm:py-14 lg:grid-cols-[minmax(0,1fr)_290px] lg:gap-12 lg:px-10 lg:py-16">
        <article className="min-w-0">
          <section
            id="project-approach"
            className="scroll-mt-28 mb-8 rounded-xl border border-slate-200 bg-linear-to-br from-white to-[#f1f2f6] p-6 shadow-sm sm:p-8"
          >
            <div className="flex items-start gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-lg text-emerald-800">
                i
              </span>
              <div>
                <p className="before:inline-block before:h-2 before:w-2 before:shrink-0 before:self-center before:align-middle before:rounded-full before:bg-current before:content-[''] before:mr-2 inline-flex w-fit rounded-full border border-slate-200 bg-emerald-50 px-3 py-1.5 uppercase text-emerald-800 text-sm font-semibold tracking-wide leading-5">
                  {labels.approach}
                </p>
                <p className="mt-2 text-slate-600 text-base font-normal tracking-normal leading-6 sm:leading-7">
                  {labels.approachDescription}
                </p>
              </div>
            </div>
            <div className="mt-6 grid gap-3 border-t border-slate-200 pt-5 sm:grid-cols-2">
              {projectStepsData.map((step, index) => (
                <div key={step} className="flex gap-3 rounded-xl bg-[#f4f8fc] p-3">
                  <span className="font-mono text-base font-bold text-emerald-700 tracking-normal tabular-nums">
                    0{index + 1}
                  </span>
                  <span className="text-base leading-5 text-slate-600">{step}</span>
                </div>
              ))}
            </div>
          </section>

          <section
            id="project-categories"
            className="scroll-mt-28 mb-8 overflow-hidden rounded-xl border border-slate-200 bg-linear-to-br from-[#f1f2f6] to-white shadow-sm"
          >
            <div className="flex items-start gap-4 p-5 sm:p-6">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 font-mono text-base font-bold text-emerald-800 tracking-normal tabular-nums">
                01
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="text-slate-950 text-2xl sm:text-3xl font-semibold tracking-tight! leading-snug">
                  {labels.solutions}
                </h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {projectCategoriesData.map((project, index) => (
                    <Link
                      key={project.slug}
                      href={`/projects/${project.slug}`}
                      className="group rounded-xl bg-[#f4f8fc] p-4 transition hover:-translate-y-0.5 hover:bg-white hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                    >
                      <div className="mb-3 flex items-center gap-3">
                        <div
                          className={`h-1.5 flex-1 rounded-full bg-linear-to-r ${projectCategoryAccents[index] ?? projectCategoryAccents[0]}`}
                          aria-hidden="true"
                        />
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-blue-700"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="text-slate-900 text-xl sm:text-2xl font-semibold tracking-tight! leading-snug">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-slate-600 text-base font-normal tracking-normal leading-6 sm:leading-7">
                        {project.description}
                      </p>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {project.outcomes.map((outcome) => (
                          <li
                            key={outcome}
                            className="before:inline-block before:h-2 before:w-2 before:shrink-0 before:self-center before:align-middle before:rounded-full before:bg-current before:content-[''] before:mr-2 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-sm font-semibold text-slate-600 tracking-normal"
                          >
                            {outcome}
                          </li>
                        ))}
                      </ul>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <div className="h-px bg-linear-to-r from-emerald-100 via-sky-100 to-transparent" />
          </section>
        </article>

        <aside className="space-y-5">
          <nav
            aria-label={labels.sectionsLabel}
            className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
          >
            <div className="border-b border-slate-200 px-5 py-4">
              <p className="before:inline-block before:h-2 before:w-2 before:shrink-0 before:self-center before:align-middle before:rounded-full before:bg-current before:content-[''] before:mr-2 inline-flex w-fit rounded-full border border-slate-200 bg-emerald-50 px-3 py-1.5 uppercase text-emerald-800 text-sm font-semibold tracking-wide leading-5">
                {labels.findTopic}
              </p>
              <p className="mt-1 text-slate-900 text-base font-normal tracking-normal leading-6 sm:leading-7">
                {labels.projectOverview}
              </p>
            </div>
            <ol className="space-y-1 p-3">
              {[
                ['project-approach', labels.approach],
                ['project-categories', labels.solutions],
                ['project-pipeline', labels.statusOverview],
              ].map(([id, label], index) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="flex items-start gap-3 rounded-xl px-3 py-2.5 text-base leading-5 text-slate-600 transition hover:bg-emerald-50 hover:text-emerald-900"
                  >
                    <span className="font-mono font-bold text-emerald-700/70 tracking-normal tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span>{label}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <section className="rounded-xl bg-linear-to-br from-[#f1f2f6] to-white p-5">
            <p className="before:inline-block before:h-2 before:w-2 before:shrink-0 before:self-center before:align-middle before:rounded-full before:bg-current before:content-[''] before:mr-2 inline-flex w-fit rounded-full border border-slate-200 bg-white/70 px-3 py-1.5 uppercase text-emerald-800 text-sm font-semibold tracking-wide leading-5">
              {labels.planningPriorities}
            </p>
            <ul className="mt-4 space-y-3 text-base leading-6 text-slate-700">
              {labels.planningSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>
          </section>
          <section className="rounded-xl border border-emerald-200 bg-linear-to-br from-white to-[#f1f2f6] p-5">
            <p className="before:inline-block before:h-2 before:w-2 before:shrink-0 before:self-center before:align-middle before:rounded-full before:bg-current before:content-[''] before:mr-2 inline-flex w-fit rounded-full border border-slate-200 bg-white/75 px-3 py-1.5 uppercase text-emerald-800 text-sm font-semibold tracking-wide leading-5">
              {labels.startConversation}
            </p>
            <p className="mt-3 text-slate-700 text-base font-normal tracking-normal leading-6 sm:leading-7">
              {labels.startConversationDescription}
            </p>
            <a
              href="/contact#contact-form-title"
              className="mt-4 inline-flex rounded-full bg-[#101c32] px-4 py-2.5 text-base font-bold text-white transition hover:bg-emerald-900 tracking-normal"
            >
              {labels.requestConsultation}
            </a>
          </section>
        </aside>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
        <ProjectStatusFilter content={projectsPage} projects={projectCategoriesData} />

        <p className="mt-7 rounded-xl border border-slate-200 bg-white p-5 text-slate-600 text-base font-normal tracking-normal leading-6 sm:leading-7">
          {labels.contactPrompt}{' '}
          <a
            href="/contact#contact-form-title"
            className="font-bold text-emerald-800 underline decoration-emerald-300 underline-offset-4 hover:text-sky-800 tracking-normal"
          >
            {labels.contactEnquiryLink}
          </a>{' '}
          {labels.or}{' '}
          <a
            href="/services"
            className="font-bold text-emerald-800 underline decoration-emerald-300 underline-offset-4 hover:text-sky-800 tracking-normal"
          >
            {labels.contactServicesLink}
          </a>
          .
        </p>
      </div>
    </main>
  )
}
