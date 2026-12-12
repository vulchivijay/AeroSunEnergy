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
  const projectCategoriesData =
    projectsPage.projectCategories ?? projectData.projectCategories
  const projectStepsData = projectsPage.projectSteps
  const labels = projectsPage.labels

  return (
    <main className="min-h-screen bg-[#f7f7f2] text-slate-800">
      <header className="relative isolate overflow-hidden border-b border-violet-100/15 bg-linear-to-br from-[#0b102b] via-[#182b5c] to-[#3a2856] text-white shadow-sm backdrop-blur-2xl ring-1 ring-inset ring-white/10">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(rgba(224,231,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(224,231,255,0.045)_1px,transparent_1px),radial-gradient(ellipse_at_78%_14%,rgba(251,191,36,0.3),transparent_24%),radial-gradient(ellipse_at_14%_95%,rgba(59,130,246,0.3),transparent_42%),radial-gradient(ellipse_at_100%_100%,rgba(192,132,252,0.22),transparent_38%)] bg-[size:54px_54px,54px_54px,auto,auto,auto]" />
        <div className="absolute -right-20 top-[-12rem] -z-10 h-[35rem] w-[35rem] rounded-full border border-amber-100/10">
          <div className="absolute inset-10 rounded-full border border-amber-100/10" />
          <div className="absolute inset-20 rounded-full border border-amber-100/10" />
          <div className="absolute inset-32 rounded-full border border-amber-100/10" />
        </div>
        <div className="mx-auto my-6 grid w-[calc(100%-2rem)] max-w-7xl items-center gap-10 rounded-xl border border-white/15 bg-white/15 px-5 py-14 shadow-sm backdrop-blur-2xl ring-1 ring-inset ring-white/15 sm:px-8 sm:py-20 lg:my-8 lg:grid-cols-[1fr_auto] lg:px-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-100/25 bg-amber-100/5 px-3 py-1.5 text-xs uppercase text-amber-100 text-xs font-semibold tracking-wide leading-5">
              <span className="shrink-0 h-2 w-2 rounded-full bg-current shadow-sm" />
              {labels.badge}
            </div>
            <h1 className="mt-6 text-white text-3xl sm:text-4xl lg:text-5xl font-bold !tracking-tight leading-tight">
              {labels.heroTitle}
              <span className="mt-1 block text-amber-300">{labels.heroTitleAccent}</span>
            </h1>
            <p className="mt-5 max-w-2xl text-slate-300 text-sm sm:text-base font-normal tracking-normal leading-6 sm:leading-7">
              {labels.heroDescription}
            </p>
          </div>
          <div className="flex w-fit items-center gap-4 rounded-xl border border-white/15 bg-white/[0.06] px-5 py-4 backdrop-blur">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-300/10 text-xl text-amber-200">↗</span>
            <span className="text-base leading-5 text-slate-300">
              {labels.projectFocus}
              <strong className="block text-base font-bold text-white tracking-normal">{labels.projectFocusSteps}</strong>
            </span>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-wrap gap-x-8 gap-y-3 px-5 py-4 text-xs uppercase text-amber-100/70 sm:px-8 lg:px-10 text-xs font-semibold tracking-wide leading-5">
            {labels.projectTypes.map((item) => <span key={item}>{item}</span>)}
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 sm:py-14 lg:grid-cols-[minmax(0,1fr)_290px] lg:gap-12 lg:px-10 lg:py-16">
        <article className="min-w-0">
          <section id="project-approach" className="scroll-mt-28 mb-8 rounded-xl border border-slate-200 bg-gradient-to-br from-white to-[#f1f2f6] p-6 shadow-sm sm:p-8">
            <div className="flex items-start gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-lg text-emerald-800">i</span>
              <div>
                <p className="before:inline-block before:h-2 before:w-2 before:shrink-0 before:self-center before:align-middle before:rounded-full before:bg-current before:content-[''] before:mr-2 inline-flex w-fit rounded-full border border-slate-200 bg-emerald-50 px-3 py-1.5 uppercase text-emerald-800 text-xs font-semibold tracking-wide leading-5">{labels.approach}</p>
                <p className="mt-2 text-slate-600 text-sm sm:text-base font-normal tracking-normal leading-6 sm:leading-7">{labels.approachDescription}</p>
              </div>
            </div>
            <div className="mt-6 grid gap-3 border-t border-slate-200 pt-5 sm:grid-cols-2">
              {projectStepsData.map((step, index) => (
                <div key={step} className="flex gap-3 rounded-xl bg-[#f4f8fc] p-3">
                  <span className="font-mono text-base font-bold text-emerald-700 tracking-normal tabular-nums">0{index + 1}</span>
                  <span className="text-base leading-5 text-slate-600">{step}</span>
                </div>
              ))}
            </div>
          </section>

          <section id="project-categories" className="scroll-mt-28 mb-8 overflow-hidden rounded-xl border border-slate-200 bg-gradient-to-br from-[#f1f2f6] to-white shadow-sm">
            <div className="flex items-start gap-4 p-5 sm:p-6">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 font-mono text-base font-bold text-emerald-800 tracking-normal tabular-nums">01</span>
              <div className="min-w-0 flex-1">
                <h2 className="text-slate-950 text-2xl sm:text-3xl font-semibold !tracking-tight leading-snug">{labels.solutions}</h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {projectCategoriesData.map((project, index) => (
                    <Link
                      key={project.slug}
                      href={`/projects/${project.slug}`}
                      className="group rounded-xl bg-[#f4f8fc] p-4 transition hover:-translate-y-0.5 hover:bg-white hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                    >
                      <div className="mb-3 flex items-center gap-3">
                        <div className={`h-1.5 flex-1 rounded-full bg-linear-to-r ${projectCategoryAccents[index] ?? projectCategoryAccents[0]}`} aria-hidden="true" />
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-blue-700" aria-hidden="true" />
                      </div>
                      <h3 className="text-slate-900 text-xl sm:text-2xl font-semibold !tracking-tight leading-snug">{project.title}</h3>
                      <p className="mt-2 text-slate-600 text-sm sm:text-base font-normal tracking-normal leading-6 sm:leading-7">{project.description}</p>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {project.outcomes.map((outcome) => (
                          <li key={outcome} className="before:inline-block before:h-2 before:w-2 before:shrink-0 before:self-center before:align-middle before:rounded-full before:bg-current before:content-[''] before:mr-2 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-600 tracking-normal">{outcome}</li>
                        ))}
                      </ul>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <div className="h-px bg-linear-to-r from-emerald-100 via-sky-100 to-transparent" />
          </section>

          <ProjectStatusFilter content={projectsPage} projects={projectCategoriesData} />

          <p className="mt-7 rounded-xl border border-slate-200 bg-white p-5 text-slate-600 text-sm sm:text-base font-normal tracking-normal leading-6 sm:leading-7">
            {labels.contactPrompt}{' '}
            <a href="/contact#contact-form-title" className="font-bold text-emerald-800 underline decoration-emerald-300 underline-offset-4 hover:text-sky-800 tracking-normal">{labels.contactEnquiryLink}</a>
            {' '}{labels.or}{' '}<a href="/services" className="font-bold text-emerald-800 underline decoration-emerald-300 underline-offset-4 hover:text-sky-800 tracking-normal">{labels.contactServicesLink}</a>.
          </p>
        </article>

        <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
          <nav aria-label={labels.sectionsLabel} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 px-5 py-4">
              <p className="before:inline-block before:h-2 before:w-2 before:shrink-0 before:self-center before:align-middle before:rounded-full before:bg-current before:content-[''] before:mr-2 inline-flex w-fit rounded-full border border-slate-200 bg-emerald-50 px-3 py-1.5 uppercase text-emerald-800 text-xs font-semibold tracking-wide leading-5">{labels.findTopic}</p>
              <p className="mt-1 text-slate-900 text-sm sm:text-base font-normal tracking-normal leading-6 sm:leading-7">{labels.projectOverview}</p>
            </div>
            <ol className="space-y-1 p-3">
              {[
                ['project-approach', labels.approach],
                ['project-categories', labels.solutions],
                ['project-pipeline', labels.statusOverview],
              ].map(([id, label], index) => (
                <li key={id}>
                  <a href={`#${id}`} className="flex items-start gap-3 rounded-xl px-3 py-2.5 text-base leading-5 text-slate-600 transition hover:bg-emerald-50 hover:text-emerald-900">
                    <span className="font-mono font-bold text-emerald-700/70 tracking-normal tabular-nums">{String(index + 1).padStart(2, '0')}</span>
                    <span>{label}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <section className="rounded-xl bg-gradient-to-br from-[#f1f2f6] to-white p-5">
            <p className="before:inline-block before:h-2 before:w-2 before:shrink-0 before:self-center before:align-middle before:rounded-full before:bg-current before:content-[''] before:mr-2 inline-flex w-fit rounded-full border border-slate-200 bg-white/70 px-3 py-1.5 uppercase text-emerald-800 text-xs font-semibold tracking-wide leading-5">{labels.planningPriorities}</p>
            <ul className="mt-4 space-y-3 text-base leading-6 text-slate-700">
              {labels.planningSteps.map((step) => <li key={step}>{step}</li>)}
            </ul>
          </section>
          <section className="rounded-xl border border-emerald-200 bg-gradient-to-br from-white to-[#f1f2f6] p-5">
            <p className="before:inline-block before:h-2 before:w-2 before:shrink-0 before:self-center before:align-middle before:rounded-full before:bg-current before:content-[''] before:mr-2 inline-flex w-fit rounded-full border border-slate-200 bg-white/75 px-3 py-1.5 uppercase text-emerald-800 text-xs font-semibold tracking-wide leading-5">{labels.startConversation}</p>
            <p className="mt-3 text-slate-700 text-sm sm:text-base font-normal tracking-normal leading-6 sm:leading-7">{labels.startConversationDescription}</p>
            <a href="/contact#contact-form-title" className="mt-4 inline-flex rounded-full bg-[#101c32] px-4 py-2.5 text-base font-bold text-white transition hover:bg-emerald-900 tracking-normal">{labels.requestConsultation}</a>
          </section>
        </aside>
      </div>
    </main>
  )
}
