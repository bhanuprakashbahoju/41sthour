import { evidence } from '../content/site.js'
import { IconBulb, IconGlobe, IconShield } from '../illustrations/Icons.jsx'
import { Container, Section, SectionHeader } from './ui/Section.jsx'
import { Reveal } from './ui/Reveal.jsx'
import { Source } from './ui/Source.jsx'

const icons = {
  bulb: IconBulb,
  shield: IconShield,
  globe: IconGlobe,
}

/** A cited finding: the claim, then its source beneath it. */
function Point({ point }) {
  return (
    <li className="border-l border-rule pl-4">
      <p className="text-[0.95rem] leading-relaxed text-ink-soft">{point.text}</p>
      <Source className="mt-1.5">{point.source}</Source>
    </li>
  )
}

/** The governance column's paired risks-and-fixes lists. */
function PairedList({ group, tone }) {
  const accent = tone === 'risk' ? 'text-red' : 'text-ink'
  const marker = tone === 'risk' ? 'bg-red' : 'bg-ink'

  return (
    <div>
      <h4 className={`text-[0.72rem] font-semibold uppercase tracking-[0.18em] ${accent}`}>
        {group.label}
      </h4>
      <ul className="mt-3 space-y-2.5">
        {group.items.map((item) => (
          <li key={item} className="flex gap-3">
            <span aria-hidden="true" className={`mt-[0.6rem] h-1 w-1 shrink-0 rounded-full ${marker}`} />
            <span className="text-[0.95rem] leading-relaxed text-ink-soft">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Column({ column, index }) {
  const Icon = icons[column.icon]

  return (
    <Reveal delay={index * 120} className="h-full">
      <article className="flex h-full flex-col gap-6 border-t-2 border-ink pt-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow">{column.kicker}</p>
            <h3 className="mt-2 font-serif text-[1.5rem] leading-tight sm:text-[1.65rem]">
              {column.title}
            </h3>
          </div>
          <Reveal variant="ink" delay={index * 120 + 250}>
            <Icon className="h-12 w-12 shrink-0 text-ink" />
          </Reveal>
        </div>

        <p className="font-serif text-[1.08rem] leading-snug text-ink">{column.lede}</p>

        {column.points && (
          <ul className="space-y-4">
            {column.points.map((point) => (
              <Point key={point.text} point={point} />
            ))}
          </ul>
        )}

        {column.risks && (
          <div className="space-y-6">
            <PairedList group={column.risks} tone="risk" />
            <PairedList group={column.fixes} tone="fix" />
          </div>
        )}

        <p className="mt-auto rounded-lg bg-paper-deep px-4 py-3.5 text-[0.92rem] leading-relaxed text-ink">
          {column.takeaway}
        </p>
      </article>
    </Reveal>
  )
}

export function Evidence() {
  return (
    <Section
      id="evidence"
      aria-labelledby="evidence-heading"
      className="border-y border-rule bg-paper-deep/40 py-20 sm:py-28"
    >
      <Container>
        <SectionHeader
          id="evidence-heading"
          eyebrow={evidence.eyebrow}
          heading={evidence.heading}
          intro={evidence.intro}
        />

        <div className="mt-14 grid gap-12 sm:mt-16 lg:grid-cols-3 lg:gap-10">
          {evidence.columns.map((column, i) => (
            <Column key={column.id} column={column} index={i} />
          ))}
        </div>
      </Container>
    </Section>
  )
}
