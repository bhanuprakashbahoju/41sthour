import { problem } from '../content/site.js'
import { AmaraOverwhelmed } from '../illustrations/Amara.jsx'
import { IconAdminGrowth, IconDoorAjar, IconOvertime } from '../illustrations/Icons.jsx'
import { Annotation } from './ui/Annotation.jsx'
import { Container, Section, SectionHeader } from './ui/Section.jsx'
import { Reveal } from './ui/Reveal.jsx'
import { Source } from './ui/Source.jsx'

const icons = {
  overtime: IconOvertime,
  admin: IconAdminGrowth,
  door: IconDoorAjar,
}

function StatCard({ stat, index }) {
  const Icon = icons[stat.icon]

  return (
    <Reveal delay={index * 110} className="h-full">
      <article className="paper-card flex h-full flex-col gap-5 p-6 sm:p-7">
        <Reveal variant="ink" delay={index * 110 + 200}>
          <Icon className="h-14 w-14 text-ink" />
        </Reveal>

        <div>
          <p className="font-serif text-[2.1rem] leading-none text-ink sm:text-[2.4rem]">
            {stat.figure}
          </p>
          <p className="mt-2 text-[0.82rem] font-medium uppercase tracking-[0.14em] text-red">
            {stat.unit}
          </p>
        </div>

        <p className="text-[0.98rem] leading-relaxed text-ink-soft">{stat.statement}</p>

        <Source className="mt-auto pt-1">{stat.source}</Source>
      </article>
    </Reveal>
  )
}

export function Problem() {
  return (
    <Section id="story" aria-labelledby="story-heading" className="py-20 sm:py-28">
      <Container>
        <SectionHeader
          id="story-heading"
          eyebrow={problem.eyebrow}
          heading={problem.heading}
          intro={problem.intro}
        />

        {/* the scene from the film */}
        <div className="relative mt-14 sm:mt-16">
          <Reveal variant="ink" delay={100}>
            <AmaraOverwhelmed className="mx-auto w-full max-w-2xl text-ink" />
          </Reveal>
        </div>

        {/* the numbers */}
        <div className="mt-14 grid gap-5 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {problem.stats.map((stat, i) => (
            <StatCard key={stat.icon} stat={stat} index={i} />
          ))}
        </div>

        {/* the framing */}
        <div className="relative mt-16 sm:mt-20">
          <Reveal className="max-w-2xl">
            <p className="font-serif text-[1.3rem] leading-[1.45] text-ink sm:text-[1.6rem]">
              {problem.framing}
            </p>
          </Reveal>

          <Annotation
            arrow="up-right"
            delay={400}
            arrowClassName="w-14 -ml-1"
            className="mt-6 lg:absolute lg:right-0 lg:top-4 lg:mt-0"
          >
            {problem.annotation}
          </Annotation>
        </div>
      </Container>
    </Section>
  )
}
