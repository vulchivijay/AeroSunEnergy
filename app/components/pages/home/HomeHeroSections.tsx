import Link from 'next/link'
import Slider from '@/app/components/ui/Slider'
import OptimizedImage from '@/app/components/ui/OptimizedImage'
import { HeroSlideContent, type HeroSlideData } from '@/app/components/ui/HeroSlideContent'
import type { Translations } from '@/lib/LocaleContext'

type Slide = HeroSlideData & { panelClass: string }

function HomeHeroSlider({ t }: { t: Translations }) {
  const slides: Slide[] = t.home.heroSlider

  return (
    <Slider autoplay interval={5000} pauseOnHover ariaLabel={t.home.heroSliderAriaLabel}>
      {slides.map((slide, index) => (
        <div
          key={slide.title}
          className="relative h-full w-full overflow-hidden bg-linear-to-br from-white to-[#f1f2f6]"
        >
          <div className="absolute inset-0">
            <OptimizedImage
              src={slide.image}
              alt={slide.title}
              fill
              priority={index === 0}
              loading={index === 0 ? 'eager' : 'lazy'}
              sizes="100vw"
            />
          </div>
          <div className="absolute inset-0 bg-black/35" />
          <div
            className="absolute left-4 top-1/2 hidden -translate-y-1/2 flex-col gap-2 lg:flex"
            aria-hidden="true"
          >
            <span className="h-14 w-px bg-linear-to-b from-transparent via-[#137c63]/50 to-transparent" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#f59e0b]" />
            <span className="h-14 w-px bg-linear-to-b from-transparent via-[#137c63]/50 to-transparent" />
          </div>
          <div className="group relative z-10 flex h-full w-full items-center justify-start p-3 sm:p-8 lg:pl-[7vw] lg:pr-[5vw]">
            <div className="relative w-full max-w-[720px] overflow-hidden rounded-xl border border-slate-200 bg-[linear-gradient(135deg,rgba(255,255,255,0.9),rgba(244,250,246,0.78))] shadow-md backdrop-blur-md before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-[linear-gradient(180deg,#ff9933_0%,#ff9933_33%,#ffffff_33%,#ffffff_66%,#138808_66%,#138808_100%)] before: before:content-[''] after:absolute after:-right-14 after:-top-16 after:h-36 after:w-36 after:rounded-full after:border after:border-[#137c63]/10 after:content-[''] lg:w-1/2">
              <div
                className="absolute right-5 top-6 h-14 w-14 rounded-full border border-[#20a44a]/15 sm:h-20 sm:w-20"
                aria-hidden="true"
              />
              <div
                className="absolute right-10 top-11 h-2.5 w-2.5 rounded-full bg-[#20a44a]/70 sm:right-13 sm:top-15"
                aria-hidden="true"
              />
              <HeroSlideContent
                slide={slide}
                actions={
                  <>
                    <Link
                      href="/contact"
                      prefetch={false}
                      className="rounded-full bg-[#0f5f4b] px-4 py-2 uppercase text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#0b493b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f5f4b] text-sm font-semibold tracking-wide leading-5"
                    >
                      {t.hero.buttons.quote}
                    </Link>
                    <Link
                      href="/solar-calculator"
                      className="rounded-full border border-slate-200 bg-white/70 px-4 py-2 uppercase text-[#102b28] transition hover:-translate-y-0.5 hover:border-[#137c63]/40 hover:bg-white text-sm font-semibold tracking-wide leading-5"
                    >
                      {t.hero.buttons.estimateSavings}
                    </Link>
                  </>
                }
                variant="premium"
                headingLevel={index === 0 ? 'h1' : 'h2'}
              />
            </div>
          </div>
        </div>
      ))}
    </Slider>
  )
}

export function HomeHeroSections({ t }: { t: Translations }) {
  return <HomeHeroSlider t={t} />
}
