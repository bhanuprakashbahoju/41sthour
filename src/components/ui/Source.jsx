/**
 * The inline source note that sits under every statistic on the page.
 * Rendered as a <cite> so the citation is semantic, not just small grey text.
 */
export function Source({ children, className = '' }) {
  return (
    <cite className={`block text-[0.78rem] not-italic leading-snug text-ink-faint ${className}`}>
      <span aria-hidden="true">— </span>
      <span className="sr-only">Source: </span>
      {children}
    </cite>
  )
}
