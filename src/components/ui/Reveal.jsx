import { useEffect, useRef, useState } from 'react'

/**
 * Reveals its children once they scroll into view.
 *
 * Two variants:
 *   variant="lift"  (default) — fade and rise a little.
 *   variant="ink"             — draw the SVG strokes on, no movement.
 *
 * Motion preferences are handled entirely in CSS (see index.css), so this
 * component behaves identically either way; the reduced-motion rules simply
 * make the end state the only state.
 */
export function Reveal({
  as: Tag = 'div',
  variant = 'lift',
  delay = 0,
  once = true,
  className = '',
  children,
  ...rest
}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Without IntersectionObserver, show everything rather than nothing.
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          if (once) observer.disconnect()
        } else if (!once) {
          setVisible(false)
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [once])

  const base = variant === 'ink' ? 'reveal-ink' : 'reveal'

  return (
    <Tag
      ref={ref}
      className={`${base} ${visible ? 'is-visible' : ''} ${className}`}
      style={delay ? { '--reveal-delay': `${delay}ms` } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  )
}
