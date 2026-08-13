import { hero } from '../content/site.js'
import { AmaraStanding } from '../illustrations/Amara.jsx'
import { ScrollCue } from '../illustrations/Marks.jsx'
import { Annotation } from './ui/Annotation.jsx'
import { Container } from './ui/Section.jsx'
import { Reveal } from './ui/Reveal.jsx'

export function Hero() {
  return (
    <div className="relative overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-24">
      <Container>
        {/* On a phone the title leads and Amara sits between the two blocks of
            copy; on a wide screen she moves into her own column alongside. */}
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:grid-rows-[auto_auto] lg:items-center lg:gap-x-16 lg:gap-y-9">
          {/* ---- title ---- */}
          <div className="lg:col-start-1 lg:row-start-1 lg:self-end">
            <Reveal>
              <p className="eyebrow">{hero.meta}</p>
            </Reveal>

            <Reveal delay={60}>
              <h1 className="mt-4 text-[3.25rem] leading-[0.94] tracking-[-0.03em] sm:text-[4.5rem] lg:text-[5.5rem]">
                The 41<sup className="text-[0.5em] tracking-normal">st</sup> Hour
              </h1>
            </Reveal>

            <Reveal delay={140}>
              <p className="mt-6 max-w-lg font-serif text-[1.2rem] leading-snug text-ink sm:text-[1.45rem]">
                {hero.subtitle}
              </p>
            </Reveal>
          </div>

          {/* ---- Amara ---- */}
          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
            <div className="relative mx-auto w-full max-w-[250px] sm:max-w-[300px] lg:max-w-[340px]">
              {/* On a phone the note sits above her so the hand-lettering never
                  crosses the drawing; on a wide screen it moves into the
                  margin beside her head. */}
              <Annotation
                arrow="down-left"
                delay={1200}
                arrowClassName="w-12 self-end -mr-1"
                className="mb-1 ml-auto w-max sm:absolute sm:right-0 sm:top-2 sm:mb-0 sm:ml-0 lg:-right-6"
              >
                {hero.annotation}
              </Annotation>

              <Reveal variant="ink" delay={200}>
                <AmaraStanding className="w-full text-ink" />
              </Reveal>
            </div>
          </div>

          {/* ---- the line from the film, and the way in ---- */}
          <div className="lg:col-start-1 lg:row-start-2 lg:self-start">
            <Reveal delay={220}>
              <div className="flex items-start gap-3">
                <span aria-hidden="true" className="mt-2 h-px w-8 shrink-0 bg-red" />
                <p className="max-w-sm text-[0.98rem] leading-relaxed text-ink-soft">
                  {hero.fromFilm}
                </p>
              </div>
            </Reveal>

            <Reveal delay={300}>
              <a
                href="#story"
                className="group mt-9 inline-flex items-center gap-3 rounded-full border border-ink px-5 py-2.5 text-[0.9rem] font-medium transition-colors hover:bg-ink hover:text-paper"
              >
                {hero.scrollCue}
                <ScrollCue className="h-5 w-3 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            </Reveal>
          </div>
        </div>
      </Container>
    </div>
  )
}
