import { about, hero } from '../content/site.js'
import { Container } from './ui/Section.jsx'

export function Footer() {
  return (
    <footer className="border-t border-rule py-10 sm:py-12">
      <Container>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-serif text-[1.15rem] leading-none">
              The 41<sup className="text-[0.55em]">st</sup> Hour
            </p>
            <p className="mt-2 text-[0.84rem] text-ink-faint">{hero.meta}</p>
          </div>

          <p className="max-w-xs text-[0.8rem] leading-relaxed text-ink-faint sm:text-right">
            {about.styleCredit}
          </p>
        </div>
      </Container>
    </footer>
  )
}
