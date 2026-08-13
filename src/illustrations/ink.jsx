/**
 * Shared primitives for every illustration on the site.
 *
 * Two rules keep the whole set consistent:
 *
 * 1. Strokes use `currentColor`, so an illustration is coloured by the Tailwind
 *    text colour of whatever wraps it (`text-ink`, `text-red`, `text-gold`).
 * 2. Every stroke carries `pathLength={1}`, which lets one CSS rule in
 *    index.css animate stroke-dashoffset from 1 → 0 regardless of the path's
 *    real length. That is the "draw on" effect.
 *
 * The hand-drawn wobble is authored into the path data itself — straight lines
 * are gently curved, circles are slightly off-round. Doing it in the geometry
 * rather than with an SVG filter means it costs nothing at runtime, which
 * matters when the animation is running on a phone over mobile data.
 */

/** A drawn stroke. `w` is stroke width. */
export function P({ d, w = 2, className, ...rest }) {
  return (
    <path
      d={d}
      pathLength={1}
      data-draw=""
      fill="none"
      stroke="currentColor"
      strokeWidth={w}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...rest}
    />
  )
}

/** A solid dot — eyes, lamps, punctuation. Fades in rather than drawing. */
export function Dot({ cx, cy, r = 3, className, ...rest }) {
  return (
    <circle cx={cx} cy={cy} r={r} data-fill="" fill="currentColor" className={className} {...rest} />
  )
}

/** A filled shape that fades in (used for lamp glass and gold accents). */
export function Fill({ d, className, ...rest }) {
  return <path d={d} data-fill="" fill="currentColor" className={className} {...rest} />
}

/**
 * Standard wrapper. Illustrations are decorative by default (`aria-hidden`);
 * pass `title` to make one a labelled image for screen readers instead.
 */
export function Ink({ viewBox, title, className = '', children, ...rest }) {
  const labelled = Boolean(title)
  return (
    <svg
      viewBox={viewBox}
      className={className}
      role={labelled ? 'img' : undefined}
      aria-hidden={labelled ? undefined : 'true'}
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      {labelled && <title>{title}</title>}
      {children}
    </svg>
  )
}
