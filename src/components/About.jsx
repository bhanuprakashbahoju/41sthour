import { about } from '../content/site.js'
import { isIncomplete, references } from '../content/references.js'
import { Chevron } from '../illustrations/Icons.jsx'
import { Container, Section, SectionHeader } from './ui/Section.jsx'
import { Reveal } from './ui/Reveal.jsx'

/**
 * The full Harvard reference list, in a native <details> so it stays
 * keyboard-accessible and collapsible without any JavaScript.
 *
 * Entries still containing a bracketed placeholder are flagged in red so an
 * unfinished citation cannot quietly ship into the pitch. Edit the list in
 * src/content/references.js.
 */
function ReferenceList() {
  if (references.length === 0) {
    return (
      <p className="mt-4 text-[0.92rem] text-ink-faint">
        Reference list to follow — see{' '}
        <code className="rounded bg-paper-deep px-1.5 py-0.5 text-[0.85em]">
          src/content/references.js
        </code>
        .
      </p>
    )
  }

  const outstanding = references.filter(isIncomplete).length

  return (
    <details className="group mt-6 border-t border-ink pt-5">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
        <span className="font-serif text-[1.15rem] leading-snug sm:text-[1.3rem]">
          {about.referencesLabel}
          <span className="ml-2 whitespace-nowrap align-middle font-sans text-[0.72rem] font-medium uppercase tracking-[0.12em] text-ink-faint">
            {references.length} entries
          </span>
        </span>
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-rule transition-colors group-hover:border-ink">
          <Chevron className="h-4 w-4 transition-transform duration-300 group-open:rotate-180" />
        </span>
      </summary>

      {outstanding > 0 && (
        <p className="mt-5 rounded-lg border-l-[3px] border-red bg-red-wash px-4 py-3 text-[0.86rem] leading-relaxed text-ink-soft">
          <strong className="font-semibold text-red">
            {outstanding} {outstanding === 1 ? 'reference is' : 'references are'} still incomplete.
          </strong>{' '}
          Placeholders are marked in brackets below — replace them in{' '}
          <code className="rounded bg-paper px-1.5 py-0.5 text-[0.9em]">
            src/content/references.js
          </code>{' '}
          before the pitch.
        </p>
      )}

      <ol className="mt-5 space-y-3.5">
        {references.map((entry, i) => (
          <li key={i} className="pl-6 -indent-6 text-[0.9rem] leading-relaxed text-ink-soft">
            {entry}
            {isIncomplete(entry) && (
              <span className="ml-2 whitespace-nowrap align-middle text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-red">
                incomplete
              </span>
            )}
          </li>
        ))}
      </ol>
    </details>
  )
}

export function About() {
  return (
    <Section id="about" aria-labelledby="about-heading" className="py-20 sm:py-28">
      <Container>
        <SectionHeader
          id="about-heading"
          eyebrow={about.eyebrow}
          heading={about.heading}
          intro={about.intro}
        />

        <div className="mt-12 grid gap-12 sm:mt-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* the team */}
          <Reveal>
            <h3 className="font-serif text-[1.3rem] leading-snug">{about.pitchLine}</h3>
            <ul className="mt-5 grid gap-x-6 gap-y-4 sm:grid-cols-2">
              {about.team.map((member) => (
                <li key={member.name} className="border-t border-rule pt-3">
                  <p className="text-[0.98rem] font-medium leading-snug text-ink">{member.name}</p>
                  <p className="mt-0.5 text-[0.84rem] leading-snug text-ink-faint">{member.role}</p>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* the sources */}
          <Reveal delay={100}>
            <p className="text-[0.98rem] leading-relaxed text-ink-soft">{about.citationNote}</p>
            <ReferenceList />
          </Reveal>
        </div>
      </Container>
    </Section>
  )
}
