import { useMemo } from 'react'
import { nav } from '../content/site.js'
import { useScrollProgress, useScrollSpy } from '../hooks/useScrollSpy.js'

/**
 * Sticky minimal nav. All five destinations fit at 375px by dropping the
 * definite article from the two longest labels below the `sm` breakpoint.
 * A hairline under the bar shows reading progress through the document.
 */
export function Nav() {
  const ids = useMemo(() => nav.map((item) => item.id), [])
  const active = useScrollSpy(ids)
  const progress = useScrollProgress()

  return (
    <header className="no-print sticky top-0 z-50">
      <div className="border-b border-rule bg-paper/85 backdrop-blur-md backdrop-saturate-150">
        <nav aria-label="Sections" className="mx-auto w-full max-w-6xl px-4 sm:px-8">
          <ul className="flex items-center justify-between gap-1 py-3 sm:justify-start sm:gap-0">
            {nav.map((item, i) => {
              const isActive = active === item.id
              return (
                <li key={item.id} className="flex items-center">
                  {i > 0 && (
                    <span aria-hidden="true" className="hidden px-3 text-ink-faint sm:inline">
                      ·
                    </span>
                  )}
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative rounded-sm px-1 py-1 text-[0.78rem] tracking-wide transition-colors sm:text-[0.9rem] ${
                      isActive ? 'text-ink' : 'text-ink-faint hover:text-ink'
                    }`}
                  >
                    <span className="sm:hidden">{item.short}</span>
                    <span className="hidden sm:inline">{item.label}</span>
                    <span
                      aria-hidden="true"
                      className={`absolute -bottom-0.5 left-1 right-1 h-[1.5px] origin-left rounded-full bg-red transition-transform duration-300 ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>

      {/* reading progress */}
      <div
        aria-hidden="true"
        className="h-[2px] origin-left bg-ink/70"
        style={{ transform: `scaleX(${progress})` }}
      />
    </header>
  )
}
