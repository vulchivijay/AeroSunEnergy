import { MessageCircle, PhoneCall } from 'lucide-react'
import { getLatestApprovedCustomerReviews } from '@/lib/customerReviews'
import { getRequestTranslations } from '@/lib/serverLocale'
import ProjectEvidenceSection from '@/app/components/home/ProjectEvidenceSection'
import ContactForm from '@/app/components/forms/ContactForm'

export default async function Contact() {
  const reviewResultPromise = getLatestApprovedCustomerReviews(12)
    .then((reviews) => ({ reviews, unavailable: false as const }))
    .catch((error: unknown) => {
      console.error(
        'Contact-page customer reviews could not be loaded.',
        error instanceof Error ? error.name : 'UNKNOWN',
      )
      return { reviews: [] as const, unavailable: true as const }
    })
  const [t, reviewResult] = await Promise.all([getRequestTranslations(), reviewResultPromise])
  const c = t.contact
  const footer = t.footer
  const phoneNumber = footer.phoneHref.replace(/\D/g, '')
  const whatsappHref = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(footer.whatsappGreeting)}`

  return (
    <main className="overflow-x-clip">
      <section
        className="relative isolate overflow-hidden bg-[#f6f7fb] px-4 py-8 sm:px-6 sm:py-12 lg:px-10 lg:py-16"
        aria-labelledby="contact-form-title"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_8%_0%,rgba(99,102,241,0.12),transparent_34%),radial-gradient(ellipse_at_100%_90%,rgba(251,191,36,0.15),transparent_30%)]"
        />
        <div className="relative mx-auto max-w-7xl">
          <div className="mb-5 flex items-center justify-between border-b border-slate-200 pb-4">
            <p className="text-xs font-semibold uppercase leading-5 tracking-wide text-indigo-800">
              AeroSun Energy <span className="mx-2 text-amber-600">/</span> {c.contactUs}
            </p>
            <span className="hidden text-sm font-semibold uppercase leading-5 tracking-wide text-slate-500 sm:block">
              {c.location}
            </span>
          </div>

          <div className="grid overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-[0_24px_70px_-30px_rgba(15,23,42,0.28)] lg:grid-cols-[0.85fr_1.15fr]">
            <aside className="relative isolate flex flex-col justify-between gap-10 overflow-hidden bg-[#171b3d] p-6 text-white sm:p-9 lg:p-11">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 -z-10 h-72 w-72 rounded-full bg-violet-500/25 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-20 -z-10 h-72 w-72 rounded-full bg-amber-400/15 blur-3xl"
              />
              <div>
                <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold uppercase leading-5 tracking-wide text-amber-200">
                  {c.badge}
                </p>
                <h1
                  id="contact-form-title"
                  className="mt-7 max-w-xl text-3xl font-extrabold tracking-tight! leading-tight sm:text-4xl lg:text-5xl"
                >
                  {c.form.title}
                  <span className="mt-1 block text-amber-300">{c.form.titleAccent}</span>
                </h1>
                <p className="mt-5 max-w-lg text-sm font-medium leading-6 text-slate-200 sm:text-base sm:leading-7">
                  {c.form.description}
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                <a
                  href={`tel:${footer.phoneHref}`}
                  className="group flex min-h-16 items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.07] p-4 transition hover:border-amber-300/60 hover:bg-white/[0.12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-400/20 text-indigo-100">
                    <PhoneCall className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-bold text-white">{c.callNow}</span>
                    <span className="mt-0.5 block text-sm text-slate-300">{footer.phone}</span>
                  </span>
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-16 items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.07] p-4 transition hover:border-amber-300/60 hover:bg-white/[0.12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-300 text-slate-950">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 text-sm font-bold text-white">{footer.whatsappCta}</span>
                </a>
              </div>
            </aside>

            <ContactForm content={c.form} />
          </div>
        </div>
      </section>

      <ProjectEvidenceSection
        content={t.home.trustSections.evidence}
        reviews={[...reviewResult.reviews]}
        reviewUnavailable={reviewResult.unavailable}
      />

      <section
        className="bg-white px-4 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16"
        aria-labelledby="contact-faq-title"
      >
        <div className="mx-auto grid max-w-7xl gap-7 lg:grid-cols-[0.7fr_1.3fr] lg:gap-12">
          <header>
            <p className="inline-flex items-center rounded-full border border-indigo-100 bg-indigo-50 px-4 py-2 text-sm font-semibold uppercase leading-5 tracking-wide text-indigo-800">
              {c.faqHeader}
            </p>
            <h2
              id="contact-faq-title"
              className="mt-4 max-w-md text-3xl font-semibold tracking-tight! leading-tight text-slate-950 sm:text-4xl"
            >
              {c.faqTitle}
            </h2>
            <p className="mt-4 max-w-md text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              {c.faqIntro}
            </p>
          </header>

          <div className="space-y-3">
            {t.solarFaqs.items.map((faq, index) => (
              <details
                key={faq.question}
                name="contact-solar-faq"
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors open:border-indigo-200 open:bg-indigo-50/30"
              >
                <summary className="grid cursor-pointer list-none grid-cols-[2.5rem_minmax(0,1fr)_2rem] items-center gap-3 px-4 py-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-indigo-700 [&::-webkit-details-marker]:hidden sm:gap-4 sm:px-6">
                  <span
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 font-mono text-sm font-semibold text-amber-900"
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-sm font-semibold leading-6 text-slate-900 sm:text-base">
                    {faq.question}
                  </span>
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-indigo-800 transition-transform duration-200 group-open:rotate-45"
                    aria-hidden="true"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeWidth="2" d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </summary>
                <div className="ml-[4.25rem] border-t border-slate-100 px-4 py-5 sm:ml-[5.5rem] sm:px-6">
                  <p className="max-w-3xl text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
                    {faq.answer}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
