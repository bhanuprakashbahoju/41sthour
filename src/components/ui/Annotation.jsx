import { CurlyArrow } from '../../illustrations/Marks.jsx'
import { Reveal } from './Reveal.jsx'

/**
 * A red margin note — hand-lettered text with a small curved arrow, the way
 * you'd scribble on a printout. Decorative by design: the text is repeated in
 * the surrounding prose, so it's hidden from screen readers to avoid noise.
 *
 * Newlines in `children` become line breaks, so annotations keep their
 * hand-written ragged shape.
 */
export function Annotation({
  children,
  arrow = 'down-right',
  className = '',
  delay = 500,
  arrowClassName = 'w-14',
}) {
  const lines = String(children).split('\n')

  // Arrows that point downward sit below the text; upward ones sit above.
  const arrowBelow = arrow.startsWith('down') || arrow === 'right' || arrow === 'left'

  const arrowEl = (
    <CurlyArrow
      dir={arrow}
      className={`${arrowClassName} h-auto text-red ${arrowBelow ? 'mt-1' : 'mb-1'}`}
    />
  )

  return (
    <Reveal
      variant="ink"
      delay={delay}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <div className="flex flex-col items-start">
        {!arrowBelow && arrowEl}
        {/* `data-fill` reuses the ink-reveal fade rule — see index.css. */}
        <p data-fill="" className="annotation -rotate-[3deg]">
          {lines.map((line, i) => (
            <span key={i} className="block">
              {line}
            </span>
          ))}
        </p>
        {arrowBelow && arrowEl}
      </div>
    </Reveal>
  )
}
