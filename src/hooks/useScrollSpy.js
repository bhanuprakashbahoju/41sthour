import { useEffect, useState } from 'react'

/**
 * Returns the id of the section currently occupying the middle of the viewport.
 *
 * The observer root is squeezed to a thin horizontal band across the centre of
 * the screen, so exactly one section is "in the band" at a time and the nav
 * never flickers between two neighbours.
 */
export function useScrollSpy(ids) {
  // Starts null so nothing is highlighted while the hero is still on screen.
  const [activeId, setActiveId] = useState(null)

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return

    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean)
    if (!elements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((entry) => entry.isIntersecting)
        if (hit) setActiveId(hit.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )

    elements.forEach((el) => observer.observe(el))

    // Above the first section there is no active item — the observer only
    // fires on crossings, so scrolling back to the hero needs its own check.
    const first = elements[0]
    const onScroll = () => {
      if (window.scrollY + window.innerHeight * 0.55 < first.offsetTop) setActiveId(null)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [ids])

  return activeId
}

/** Scroll progress through the document, 0 → 1, for the hairline under the nav. */
export function useScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      setProgress(scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0)
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return progress
}
