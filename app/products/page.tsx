import { ArrowUpRight, PackageCheck } from 'lucide-react'
import Link from 'next/link'
import { OptimizedImage } from '@/app/components/ui'
import { getRequestTranslations } from '@/lib/serverLocale'

export default async function ProductsPage() {
  const t = await getRequestTranslations()
  const catalogue = t.productCataloguePage

  return (
    <main className="min-h-screen bg-[#f4f7f2]">
      <header className="relative isolate min-h-[620px] overflow-hidden bg-[#102a43] text-white sm:min-h-[680px]">
        <div className="absolute inset-0 -z-10">
          <OptimizedImage
            src="/images/aerosun_energy_smart_solar_innovations.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,25,47,0.94)_0%,rgba(22,48,82,0.78)_52%,rgba(22,48,82,0.28)_100%)]" />
          <div className="absolute inset-0 bg-linear-to-t from-[#102a43]/80 via-transparent to-[#102a43]/25" />
        </div>

        <div className="mx-auto flex min-h-[620px] max-w-7xl flex-col justify-between px-4 py-10 sm:min-h-[680px] sm:px-6 sm:py-14 lg:px-10">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-white/10 px-4 py-2 text-sm font-semibold uppercase leading-5 tracking-wide text-white/90 backdrop-blur-md">
              <PackageCheck className="h-4 w-4" aria-hidden="true" />
              {catalogue.hero.badge}
            </span>
          </div>

          <div className="max-w-4xl py-16 lg:py-20">
            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight! text-white sm:text-4xl lg:text-5xl">
              {catalogue.hero.title}
              <span className="block text-cyan-200">{catalogue.hero.titleAccent}</span>
            </h2>
            <p className="mt-6 max-w-2xl text-base font-normal leading-6 tracking-normal text-white/75 sm:leading-7">
              {catalogue.hero.description}
            </p>
            <Link
              href="/about/product-catalogue"
              className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-full border border-amber-300/30 bg-white/10 px-5 text-sm font-semibold text-white transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-200"
            >
              {catalogue.hero.badge}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>

      <section className="relative isolate overflow-hidden bg-[#f4f7f2] px-3 py-6 sm:px-6 sm:py-10 lg:px-10">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_12%_16%,rgba(32,164,74,0.1),transparent_28%),radial-gradient(circle_at_86%_84%,rgba(14,165,233,0.1),transparent_30%)]"
        />

        <section className="relative isolate mx-auto flex min-h-[40rem] max-w-[88rem] items-center overflow-hidden rounded-[2rem] border border-emerald-900/10 bg-[#edf6ee] shadow-[0_30px_80px_rgba(31,83,54,0.12)] sm:min-h-[46rem] sm:rounded-[2.5rem]">
          <div
            aria-hidden="true"
            className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_75%_32%,rgba(14,165,233,0.12),transparent_34%),linear-gradient(115deg,#f8fbf4_0%,#e7f5ef_56%,#f4f7e9_100%)]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 z-0 opacity-35 [background-image:linear-gradient(rgba(20,83,45,0.28)_1px,transparent_1px),linear-gradient(90deg,rgba(20,83,45,0.28)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:linear-gradient(90deg,black,transparent_80%)]"
          />

          <svg
            aria-hidden="true"
            className="absolute inset-0 z-10 h-full w-full"
            viewBox="0 0 1200 760"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <radialGradient id="products-sun" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fff7c2" />
                <stop offset="48%" stopColor="#fcd879" />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.08" />
              </radialGradient>
              <linearGradient id="products-panel" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.72" />
                <stop offset="55%" stopColor="#145578" stopOpacity="0.86" />
                <stop offset="100%" stopColor="#071d31" />
              </linearGradient>
              <linearGradient id="products-horizon" x1="0" x2="1">
                <stop offset="0%" stopColor="#166534" stopOpacity="0" />
                <stop offset="50%" stopColor="#14532d" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#166534" stopOpacity="0" />
              </linearGradient>
              <filter id="products-glow" x="-100%" y="-100%" width="300%" height="300%">
                <feGaussianBlur stdDeviation="22" />
              </filter>
            </defs>

            <circle
              cx="935"
              cy="254"
              r="152"
              fill="#fbbf24"
              opacity="0.23"
              filter="url(#products-glow)"
              className="motion-safe:animate-[pulse_5s_ease-in-out_infinite]"
            />
            <circle cx="935" cy="254" r="103" fill="url(#products-sun)" />
            <circle cx="935" cy="254" r="143" fill="none" stroke="#286653" strokeOpacity="0.32" />
            <circle cx="935" cy="254" r="178" fill="none" stroke="#145578" strokeOpacity="0.25" />
            <path
              d="M564 356C709 206 817 178 956 190c119 10 191 80 239 174"
              fill="none"
              stroke="#1b6b4a"
              strokeOpacity="0.6"
              strokeWidth="1.5"
            />
            <circle cx="694" cy="267" r="4" fill="#166534" />
            <circle cx="1096" cy="309" r="3" fill="#075985" />

            <g fill="none" stroke="#d9f4ed" strokeLinecap="round">
              <path d="M889 305v274" stroke="#286653" strokeOpacity="0.72" strokeWidth="5" />
              <g
                className="motion-safe:animate-[spin_18s_linear_infinite]"
                style={{ transformBox: 'view-box', transformOrigin: '889px 305px' }}
              >
                <path
                  d="M889 305l-77-101M889 305l111-62M889 305l-9 124"
                  stroke="#286653"
                  strokeOpacity="0.8"
                  strokeWidth="8"
                />
              </g>
              <circle cx="889" cy="305" r="9" fill="#f0fdf4" stroke="none" />
              <path d="M1080 384v166" stroke="#286653" strokeOpacity="0.52" strokeWidth="4" />
              <g
                className="motion-safe:animate-[spin_25s_linear_infinite]"
                style={{ transformBox: 'view-box', transformOrigin: '1080px 384px' }}
              >
                <path
                  d="M1080 384l-48-63M1080 384l70-38M1080 384l-7 76"
                  stroke="#286653"
                  strokeOpacity="0.6"
                  strokeWidth="6"
                />
              </g>
              <circle cx="1080" cy="384" r="6" fill="#f0fdf4" stroke="none" />
            </g>

            <path
              d="M0 571c189-53 290-38 432-9 167 34 266 35 399-16 116-45 236-49 369-4v218H0z"
              fill="#79bd8b"
              opacity="0.32"
            />
            <path
              d="M0 621c202-48 323-21 485 13 170 36 306 17 450-29 91-29 177-29 265-8"
              fill="none"
              stroke="url(#products-horizon)"
              strokeWidth="2.5"
            />
            <path
              d="M0 651c218-38 352-3 503 23 174 31 293 3 414-32 119-35 206-24 283-7"
              fill="none"
              stroke="#166534"
              strokeOpacity="0.38"
              strokeWidth="1.5"
            />

            <path
              d="M335 472l357-57 277 151-402 101z"
              fill="url(#products-panel)"
              stroke="#a5f3fc"
              strokeOpacity="0.7"
              strokeWidth="2"
            />
            <path
              d="M335 472l232 195M424 458l230 194M514 444l229 195M603 430l230 195"
              stroke="#bae6fd"
              strokeOpacity="0.35"
              strokeWidth="1.5"
            />
            <path
              d="M381 516l375-57M428 559l375-56M478 603l375-56"
              stroke="#bae6fd"
              strokeOpacity="0.32"
              strokeWidth="1.5"
            />
            <path
              d="M433 667l-17 37m441-37 23 34"
              stroke="#9bd6cc"
              strokeOpacity="0.7"
              strokeWidth="5"
            />
            <path
              d="M330 478l-98 59m733 82 109 10"
              fill="none"
              stroke="#4ade80"
              strokeOpacity="0.44"
              strokeWidth="2"
            />
            <circle cx="232" cy="537" r="4" fill="#86efac" />
            <circle cx="1074" cy="629" r="4" fill="#86efac" />
          </svg>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 bg-linear-to-r from-[#f7fbf6]/88 via-[#f7fbf6]/55 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-2/5 bg-linear-to-t from-[#d8eadc]/50 to-transparent"
          />

          <div className="relative z-30 w-full px-7 py-12 sm:px-12 sm:py-16 lg:px-20 lg:py-24">
            <h1 className="max-w-[13ch] font-[family-name:var(--font-digital)] text-5xl font-bold leading-[1.08] tracking-[-0.06em] text-[#123528] drop-shadow-[0_5px_22px_rgba(255,255,255,0.65)] sm:text-6xl lg:text-8xl">
              Coming <span className="text-[#16804b]">Soon</span>
            </h1>
          </div>
        </section>
      </section>
    </main>
  )
}
