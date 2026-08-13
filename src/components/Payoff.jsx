import { payoff } from '../content/site.js'
import { AmaraMentoring } from '../illustrations/Amara.jsx'
import { Squiggle, Wings } from '../illustrations/Marks.jsx'
import { Annotation } from './ui/Annotation.jsx'
import { Container, Section } from './ui/Section.jsx'
import { Reveal } from './ui/Reveal.jsx'

/**
 * The emotional close. This is the only section on the page where gold is the
 * dominant accent — it is the payoff, and the palette rule exists to make this
 * moment land.
 */
export function Payoff() {
  return (
    <Section
      id="payoff"
      aria-labelledby="payoff-heading"
      className="relative overflow-hidden bg-gold-wash/60 py-20 sm:py-28"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <Reveal className="flex items-center justify-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-gold" />
            <span className="eyebrow text-gold">{payoff.eyebrow}</span>
            <span aria-hidden="true" className="h-px w-8 bg-gold" />
          </Reveal>

          <Reveal delay={80}>
            <h2
              id="payoff-heading"
              className="relative mt-6 inline-block text-[2rem] leading-[1.15] sm:text-[2.8rem] lg:text-[3.2rem]"
            >
              {payoff.line}
              <Reveal variant="ink" delay={700} className="absolute -bottom-2 left-0 w-full">
                <Squiggle className="h-2.5 w-full text-gold" />
              </Reveal>
            </h2>
          </Reveal>

          <Reveal delay={180}>
            <p className="mx-auto mt-9 max-w-xl text-[1.02rem] leading-relaxed text-ink-soft">
              {payoff.body}
            </p>
          </Reveal>
        </div>

        {/* The mentoring scene. The annotation sits above the drawing on a
            phone and beside it on a wide screen — either way its arrow points
            into the illustration, so DOM order puts it first. */}
        <div className="relative mx-auto mt-14 max-w-2xl sm:mt-16">
          <Annotation
            arrow="down-right"
            delay={1100}
            arrowClassName="w-12"
            className="mb-1 ml-1 sm:absolute sm:-left-4 sm:top-0 sm:mb-0 lg:-left-16"
          >
            {payoff.annotation}
          </Annotation>

          <Reveal variant="ink" delay={120}>
            <AmaraMentoring className="w-full text-ink" />
          </Reveal>
        </div>

        {/* the closing line */}
        <div className="mx-auto mt-16 max-w-2xl text-center sm:mt-20">
          <Reveal variant="ink" delay={100}>
            <Wings className="mx-auto h-auto w-40 text-gold sm:w-52" />
          </Reveal>

          <Reveal delay={220}>
            <p className="mt-8 font-serif text-[1.6rem] leading-[1.25] text-ink sm:text-[2.15rem]">
              {payoff.closing}
            </p>
          </Reveal>
        </div>
      </Container>
    </Section>
  )
}
