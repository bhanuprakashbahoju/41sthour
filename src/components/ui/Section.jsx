import { Reveal } from './Reveal.jsx'

/** Consistent page gutter. Comfortable at 375px, never cramped on desktop. */
export function Container({ className = '', children }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>
}

/** A top-level page section with its own heading landmark. */
export function Section({ id, className = '', children, ...rest }) {
  return (
    <section id={id} className={`relative ${className}`} {...rest}>
      {children}
    </section>
  )
}

/** The eyebrow + rule + heading + intro block that opens every section. */
export function SectionHeader({ eyebrow, heading, intro, id, className = '' }) {
  return (
    <header className={`max-w-2xl ${className}`}>
      <Reveal className="flex items-center gap-3">
        <span className="eyebrow">{eyebrow}</span>
        <span className="ink-rule h-px flex-1 max-w-24" />
      </Reveal>

      <Reveal delay={80}>
        <h2 id={id} className="mt-5 text-[2rem] leading-[1.1] sm:text-[2.6rem] lg:text-[3.1rem]">
          {heading}
        </h2>
      </Reveal>

      {intro && (
        <Reveal delay={160}>
          <p className="mt-5 text-[1.0625rem] leading-relaxed text-ink-soft sm:text-lg">{intro}</p>
        </Reveal>
      )}
    </header>
  )
}
