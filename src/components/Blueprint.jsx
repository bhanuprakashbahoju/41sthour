import { useState } from 'react'
import { blueprint } from '../content/site.js'
import { Ink, P } from '../illustrations/ink.jsx'
import {
  Chevron,
  IconEquip,
  IconGovern,
  IconPilot,
  IconScale,
  IconSustain,
} from '../illustrations/Icons.jsx'
import { Container, Section, SectionHeader } from './ui/Section.jsx'
import { Reveal } from './ui/Reveal.jsx'

const icons = {
  govern: IconGovern,
  equip: IconEquip,
  pilot: IconPilot,
  scale: IconScale,
  sustain: IconSustain,
}

/** A hand-drawn arrow linking two nodes of the pipeline. */
function Connector() {
  return (
    // Height matches the node circle so the arrow lines up with its centre.
    <div className="flex h-11 min-w-[8px] flex-1 items-center px-0.5 sm:h-16" aria-hidden="true">
      <Ink viewBox="0 0 48 12" preserveAspectRatio="none" className="h-3 w-full text-ink-faint">
        <P d="M2 6C12 4.5 26 7.5 40 6" w={1.6} vectorEffect="non-scaling-stroke" />
        <P d="M34 2.5C36.5 4 39 5.2 41 6C39 6.9 36.5 8.2 34 9.8" w={1.6} vectorEffect="non-scaling-stroke" />
      </Ink>
    </div>
  )
}

/** The pipeline diagram: five illustrated nodes, GOVERN through SUSTAIN. */
function Pipeline({ steps, openIds, onSelect }) {
  return (
    <Reveal variant="ink" delay={80}>
      <ol className="flex items-start justify-between" aria-label="Roadmap overview">
        {steps.map((step, i) => {
          const Icon = icons[step.icon]
          const isOpen = openIds.has(step.id)

          return (
            <li key={step.id} className="contents">
              {i > 0 && <Connector />}
              <div className="flex w-[2.9rem] shrink-0 flex-col items-center sm:w-20">
                <button
                  type="button"
                  onClick={() => onSelect(step.id)}
                  aria-expanded={isOpen}
                  aria-controls={`panel-${step.id}`}
                  className="group flex flex-col items-center gap-1.5"
                >
                  <span
                    className={`relative flex h-11 w-11 items-center justify-center rounded-full border-2 transition-colors duration-300 sm:h-16 sm:w-16 ${
                      isOpen
                        ? 'border-ink bg-ink text-paper'
                        : 'border-ink bg-paper text-ink group-hover:bg-paper-deep'
                    }`}
                  >
                    <Icon className="h-6 w-6 sm:h-8 sm:w-8" />
                  </span>
                  <span
                    className={`text-[0.55rem] font-semibold uppercase tracking-[0.04em] transition-colors sm:text-[0.7rem] sm:tracking-[0.14em] ${
                      isOpen ? 'text-ink' : 'text-ink-faint group-hover:text-ink'
                    }`}
                  >
                    {step.short}
                  </span>
                  <span className="sr-only">
                    {step.timing} — {isOpen ? 'collapse' : 'expand'} details
                  </span>
                </button>
              </div>
            </li>
          )
        })}
      </ol>
    </Reveal>
  )
}

/** Bulleted detail line. */
function Item({ children }) {
  return (
    <li className="flex gap-3">
      <span aria-hidden="true" className="mt-[0.62rem] h-1 w-1 shrink-0 rounded-full bg-ink" />
      <span className="text-[0.95rem] leading-relaxed text-ink-soft">{children}</span>
    </li>
  )
}

/** The three training tiers inside EQUIP. */
function Tiers({ tiers }) {
  return (
    <ol className="grid gap-4 sm:grid-cols-3">
      {tiers.map((tier) => (
        <li key={tier.name} className="paper-card-soft flex flex-col gap-2 p-4">
          <h4 className="font-serif text-[1.02rem] leading-tight">{tier.name}</h4>
          <p className="text-[0.72rem] font-medium uppercase tracking-[0.1em] text-ink-faint">
            {tier.who}
          </p>
          <p className="text-[0.9rem] leading-relaxed text-ink-soft">{tier.detail}</p>
        </li>
      ))}
    </ol>
  )
}

function Stage({ step, index, isOpen, onToggle }) {
  const Icon = icons[step.icon]

  return (
    <li className="relative">
      <div className="grid grid-cols-[auto_1fr] gap-4 sm:gap-6">
        {/* the rail */}
        <div className="flex flex-col items-center" aria-hidden="true">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-[1.5px] border-ink bg-paper text-ink sm:h-11 sm:w-11">
            <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
          </span>
          {index < 4 && (
            <Reveal variant="ink" className="w-2 flex-1 py-1.5">
              <Ink viewBox="0 0 8 100" preserveAspectRatio="none" className="h-full w-2 text-ink/30">
                <P
                  d="M4 0C3 22 5 44 4 62C3 80 4.5 90 4 100"
                  w={1.6}
                  vectorEffect="non-scaling-stroke"
                />
              </Ink>
            </Reveal>
          )}
        </div>

        {/* the stage */}
        <div className="pb-8 sm:pb-10">
          <h3>
            <button
              type="button"
              onClick={onToggle}
              aria-expanded={isOpen}
              aria-controls={`panel-${step.id}`}
              id={`stage-${step.id}`}
              className="group flex w-full items-start gap-3 text-left"
            >
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-serif text-[1.45rem] leading-tight tracking-tight sm:text-[1.8rem]">
                    {step.label}
                  </span>
                  <span className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-red">
                    {step.timing}
                  </span>
                </span>
                <span className="mt-1.5 block font-serif text-[1.02rem] leading-snug text-ink-soft sm:text-[1.1rem]">
                  {step.lede}
                </span>
              </span>

              <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-rule transition-colors group-hover:border-ink">
                <Chevron
                  className={`h-4 w-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                />
              </span>
            </button>
          </h3>

          {/* 0fr → 1fr gives a height transition without measuring anything */}
          <div
            className="grid transition-[grid-template-rows] duration-500 ease-out"
            style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
          >
            <div className="overflow-hidden">
              <div
                id={`panel-${step.id}`}
                role="region"
                aria-labelledby={`stage-${step.id}`}
                /* `inert` keeps collapsed detail out of the tab order and the
                   accessibility tree without breaking the height transition
                   the way `hidden` would. */
                inert={!isOpen}
                className="pt-5"
              >
                {step.tiers && <Tiers tiers={step.tiers} />}
                {step.items?.length > 0 && (
                  <ul className="space-y-2.5">
                    {step.items.map((item) => (
                      <Item key={item}>{item}</Item>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </li>
  )
}

export function Blueprint() {
  const [openIds, setOpenIds] = useState(() => new Set([blueprint.steps[0].id]))

  const toggle = (id) =>
    setOpenIds((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })

  const allOpen = openIds.size === blueprint.steps.length

  const toggleAll = () =>
    setOpenIds(allOpen ? new Set() : new Set(blueprint.steps.map((s) => s.id)))

  return (
    <Section id="blueprint" aria-labelledby="blueprint-heading" className="py-20 sm:py-28">
      <Container>
        <SectionHeader
          id="blueprint-heading"
          eyebrow={blueprint.eyebrow}
          heading={blueprint.heading}
          intro={blueprint.intro}
        />

        <div className="mt-12 sm:mt-14">
          <Pipeline steps={blueprint.steps} openIds={openIds} onSelect={toggle} />
        </div>

        <div className="mt-10 flex items-center justify-between gap-4 border-t border-rule pt-5 sm:mt-12">
          <p className="text-[0.8rem] text-ink-faint">{blueprint.hint}</p>
          <button
            type="button"
            onClick={toggleAll}
            className="shrink-0 rounded-full border border-rule px-3.5 py-1.5 text-[0.78rem] font-medium transition-colors hover:border-ink hover:bg-ink hover:text-paper"
          >
            {allOpen ? 'Collapse all' : 'Expand all'}
          </button>
        </div>

        <ol className="mt-8 sm:mt-10">
          {blueprint.steps.map((step, i) => (
            <Stage
              key={step.id}
              step={step}
              index={i}
              isOpen={openIds.has(step.id)}
              onToggle={() => toggle(step.id)}
            />
          ))}
        </ol>
      </Container>
    </Section>
  )
}
