import { useState } from 'react'
import { policy } from '../content/site.js'
import { IconDownload } from '../illustrations/Icons.jsx'
import { LampDot, TrafficLight } from '../illustrations/TrafficLight.jsx'
import { Container, Section, SectionHeader } from './ui/Section.jsx'
import { Reveal } from './ui/Reveal.jsx'

/**
 * Prints the policy on its own. A class on <html> switches the print
 * stylesheet into "policy only" mode (see index.css), and is removed again
 * once the dialogue closes — including when the user cancels.
 */
function printPolicy() {
  const root = document.documentElement
  root.classList.add('printing-policy')

  const cleanup = () => {
    root.classList.remove('printing-policy')
    window.removeEventListener('afterprint', cleanup)
  }

  window.addEventListener('afterprint', cleanup)
  window.print()

  // Safari does not always fire afterprint; this is the belt-and-braces.
  window.setTimeout(cleanup, 1500)
}

const bandStyles = {
  green: {
    border: 'border-signal-green',
    wash: 'bg-signal-green-wash',
    text: 'text-signal-green',
  },
  amber: { border: 'border-gold', wash: 'bg-gold-wash', text: 'text-gold' },
  red: { border: 'border-red', wash: 'bg-red-wash', text: 'text-red' },
}

function Band({ band, onFocus, onBlur }) {
  const style = bandStyles[band.tone]

  return (
    <div
      className={`min-w-0 rounded-xl border-l-[3px] ${style.border} ${style.wash} p-4 transition-shadow sm:p-5`}
      onMouseEnter={onFocus}
      onMouseLeave={onBlur}
      onFocus={onFocus}
      onBlur={onBlur}
      tabIndex={0}
    >
      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
        <LampDot tone={band.tone} className="h-5 w-5 shrink-0" />
        <h4 className={`font-serif text-[1.15rem] leading-none ${style.text}`}>{band.name}</h4>
        <span className="min-w-0 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-ink-soft">
          {band.rule}
        </span>
      </div>

      <ul className="mt-3 flex flex-wrap gap-x-2 gap-y-2">
        {band.items.map((item) => (
          <li
            key={item}
            /* min-w-0 lets a long entry wrap instead of setting the width of
               the whole band — matters on a 320px screen. */
            className="min-w-0 rounded-2xl border border-ink/12 bg-paper/70 px-3 py-1 text-[0.84rem] leading-snug text-ink-soft"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

/** The prominent graphic that sits inside clause 2. */
function TrafficLightRule() {
  const [active, setActive] = useState(null)
  const { trafficLight } = policy

  return (
    <div className="mt-5 rounded-2xl border border-rule bg-paper/60 p-5 sm:p-7">
      <h4 className="font-serif text-[1.15rem] leading-snug sm:text-[1.3rem]">
        {trafficLight.heading}
      </h4>
      <p className="mt-2 max-w-xl text-[0.95rem] leading-relaxed text-ink-soft">
        {trafficLight.lede}
      </p>

      <div className="mt-6 grid gap-6 sm:grid-cols-[auto_1fr] sm:gap-8">
        <Reveal variant="ink" className="mx-auto sm:mx-0">
          <TrafficLight active={active} className="h-auto w-[104px] text-ink sm:w-[132px]" />
        </Reveal>

        <div className="min-w-0 space-y-3.5">
          {trafficLight.bands.map((band) => (
            <Band
              key={band.tone}
              band={band}
              onFocus={() => setActive(band.tone)}
              onBlur={() => setActive(null)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function Clause({ clause }) {
  return (
    <li className="border-t border-rule py-6 first:border-t-0 sm:py-7">
      <div className="grid grid-cols-[auto_1fr] gap-4 sm:gap-6">
        <span
          aria-hidden="true"
          className="mt-0.5 font-serif text-[1.4rem] leading-none tabular-nums text-ink-faint sm:text-[1.7rem]"
        >
          {String(clause.n).padStart(2, '0')}
        </span>

        <div className="min-w-0">
          <h3 className="font-serif text-[1.2rem] leading-snug sm:text-[1.35rem]">
            <span className="sr-only">Clause {clause.n}: </span>
            {clause.title}
          </h3>
          <p className="mt-2 text-[0.98rem] leading-relaxed text-ink-soft">{clause.text}</p>
          {clause.showTrafficLight && <TrafficLightRule />}
        </div>
      </div>
    </li>
  )
}

export function Policy() {
  return (
    <Section
      id="policy"
      aria-labelledby="policy-heading"
      className="border-y border-rule bg-paper-deep/40 py-20 sm:py-28"
    >
      <Container>
        <SectionHeader
          id="policy-heading"
          eyebrow={policy.eyebrow}
          heading={policy.heading}
          intro={policy.standfirst}
        />

        <Reveal delay={120} className="mt-10 sm:mt-12">
          <article className="paper-card overflow-hidden">
            {/* Printed PDFs need their own title block. Hidden on screen, and
                hidden from assistive tech either way — the section already has
                this heading, and a duplicate would just add noise. */}
            <div className="print-only px-6 pt-6" aria-hidden="true">
              <p className="font-serif text-2xl">Staff GenAI Acceptable Use Policy</p>
              <p className="mt-1 text-sm">Aston University — proposed for adoption</p>
            </div>

            {/* document header */}
            <dl className="grid gap-x-6 gap-y-4 border-b border-rule bg-paper/70 p-6 sm:grid-cols-2 sm:p-7 lg:grid-cols-4">
              {policy.docMeta.map((meta) => (
                <div key={meta.label}>
                  <dt className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-ink-faint">
                    {meta.label}
                  </dt>
                  <dd className="mt-1 text-[0.9rem] leading-snug text-ink">{meta.value}</dd>
                </div>
              ))}
            </dl>

            {/* the nine clauses */}
            <ol className="px-6 sm:px-8">
              {policy.clauses.map((clause) => (
                <Clause key={clause.n} clause={clause} />
              ))}
            </ol>

            {/* download */}
            <div className="no-print flex flex-col gap-3 border-t border-rule bg-paper/70 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
              <p className="text-[0.82rem] leading-snug text-ink-faint">{policy.downloadHint}</p>
              <button
                type="button"
                onClick={printPolicy}
                className="inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full bg-ink px-5 py-3 text-[0.9rem] font-medium text-paper transition-colors hover:bg-red"
              >
                <IconDownload className="h-[1.15rem] w-[1.15rem]" />
                {policy.downloadLabel}
              </button>
            </div>
          </article>
        </Reveal>
      </Container>
    </Section>
  )
}
