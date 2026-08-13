import { Ink, P, Dot } from './ink.jsx'

/* =========================================================================
   THE PROBLEM — one icon per statistic.
   ========================================================================= */

/** Unpaid hours: a clock with two extra arcs pushing past its own edge. */
export function IconOvertime({ className = '' }) {
  return (
    <Ink
      viewBox="0 0 80 80"
      className={className}
      title="A clock face with extra time arcs drawn outside it in red."
    >
      <g>
        <P d="M40 13C55 13 67.5 25.5 67 40.5C66.5 55.5 54 68 39 67.5C24 67 12 54.5 12.5 39.5C13 24.5 25 13 40 13Z" />
        <P d="M40 40C40 32 40 27 40 22" w={1.8} />
        <P d="M40 40C46.5 44 51 46.5 55 49" w={1.8} />
      </g>
      {/* the hours coming round again */}
      <g className="text-red">
        <P d="M9 33C11 18 23 7 40 7C56 7 68 17 70.5 31" w={2} />
        <P d="M64.5 25.5C67 28 69 30.5 70.5 32.5C72.5 30.5 74.5 28.5 77 26.5" w={2} />
      </g>
    </Ink>
  )
}

/** Admin growth: a rising stack of paper with a red arrow climbing it. */
export function IconAdminGrowth({ className = '' }) {
  return (
    <Ink
      viewBox="0 0 80 80"
      className={className}
      title="A growing stack of paperwork with a red arrow rising alongside it."
    >
      <g>
        <P d="M12 64C24 61 42 62 56 64" w={1.8} />
        <P d="M14 55C26 52 44 53 58 55" w={1.8} />
        <P d="M11 46C23 43 41 44 55 46" w={1.8} />
        <P d="M15 37C27 34 45 35 59 37" w={1.8} />
        <P d="M12 28C24 25 42 26 56 28" w={1.8} />
      </g>
      <g className="text-red">
        <P d="M69 64C69.5 48 69 32 68.5 19" w={2.2} />
        <P d="M62 27C64.5 23 66.5 20 68.5 17.5C70.5 20 72.5 23 75 27" w={2.2} />
      </g>
    </Ink>
  )
}

/** Considered leaving: a door left ajar, with a red arrow heading out. */
export function IconDoorAjar({ className = '' }) {
  return (
    <Ink
      viewBox="0 0 80 80"
      className={className}
      title="A doorway standing ajar, with a red arrow pointing out through it."
    >
      <g>
        <P d="M22 13C21.5 34 21.5 54 22 70" />
        <P d="M62 13C62.5 34 62.5 54 62 70" />
        <P d="M22 13C35 11 49 11 62 13" />
        <P d="M22 70C35 72 49 72 62 70" />
      </g>
      <g>
        <P d="M45 17C51 19 57 21 59 22C59 38 59 54 59 66C56 66 51 66 45 66C45 50 45 33 45 17Z" w={1.8} />
        <Dot cx={49} cy={43} r={2.2} />
      </g>
      <g className="text-red">
        <P d="M36 41C29 41 22 41 13 41" w={2.2} />
        <P d="M21 34C18 36.5 15.5 39 13.5 41C15.5 43 18 45.5 21 48" w={2.2} />
      </g>
    </Ink>
  )
}

/* =========================================================================
   THE EVIDENCE — one icon per lens.
   ========================================================================= */

/** The business case: a lightbulb — creative teaching, better learning. */
export function IconBulb({ className = '' }) {
  return (
    <Ink
      viewBox="0 0 80 80"
      className={className}
      title="A lightbulb drawn in line art, with rays."
    >
      <g>
        <P d="M40 15C51 15 59 23 59 33C59 40 55 44 52 48C50 51 49 53 49 56C43 57 37 57 31 56C31 53 30 51 28 48C25 44 21 40 21 33C21 23 29 15 40 15Z" />
        <P d="M32 61C37 62 43 62 48 61" w={1.7} />
        <P d="M34 66C38 67 42 67 46 66" w={1.7} />
        <P d="M35 45C37 39 43 39 45 45" w={1.5} />
      </g>
      <g>
        <P d="M40 8C40 5.5 40 4 40 2.5" w={1.7} />
        <P d="M15 20C12.5 18 11 16.5 9.5 15" w={1.7} />
        <P d="M65 20C67.5 18 69 16.5 70.5 15" w={1.7} />
      </g>
    </Ink>
  )
}

/** The governance case: a shield with a verification tick. */
export function IconShield({ className = '' }) {
  return (
    <Ink
      viewBox="0 0 80 80"
      className={className}
      title="A shield with a tick inside it, drawn in line art."
    >
      <g>
        <P d="M40 10C50 15 60 18.5 68 18.5C68 34 66 50.5 58 60.5C52 67.5 46 70.5 40 72.5C34 70.5 28 67.5 22 60.5C14 50.5 12 34 12 18.5C20 18.5 30 15 40 10Z" />
      </g>
      <g>
        <P d="M29 40C33 45 36 48.5 38 50.5C43 43 48 36 53.5 29.5" w={2.2} />
      </g>
    </Ink>
  )
}

/** The global case: a globe with meridians. */
export function IconGlobe({ className = '' }) {
  return (
    <Ink
      viewBox="0 0 80 80"
      className={className}
      title="A globe drawn in line art with meridians and latitude lines."
    >
      <g>
        <P d="M40 10C56.5 10 70 23.5 69.5 40.5C69 57 55.5 70 39 69.5C22.5 69 9.5 55.5 10 39C10.5 22.5 23.5 10 40 10Z" />
      </g>
      <g>
        <P d="M40 10C50 20 54 30 54 40C54 50 50 60 40 69.5" w={1.6} />
        <P d="M40 10C30 20 26 30 26 40C26 50 30 60 40 69.5" w={1.6} />
        <P d="M10.5 40C24 43 56 43 69.5 40" w={1.6} />
        <P d="M15 24C27 27 53 27 65 24" w={1.5} />
        <P d="M15 56C27 53 53 53 65 56" w={1.5} />
      </g>
    </Ink>
  )
}

/* =========================================================================
   THE BLUEPRINT — one icon per stage of the pipeline.
   ========================================================================= */

/** GOVERN: pillars — the institution putting its rules in place. */
export function IconGovern({ className = '' }) {
  return (
    <Ink viewBox="0 0 64 64" className={className}>
      <g>
        <P d="M8 22C20 14 32 9 32 9C32 9 44 14 56 22C40 23.5 24 23.5 8 22Z" w={1.9} />
        <P d="M9 53C24 55.5 40 55.5 55 53" w={1.9} />
      </g>
      <g>
        <P d="M16 27C15.5 35 15.5 43 16 50" w={1.8} />
        <P d="M32 27C31.5 35 31.5 43 32 50" w={1.8} />
        <P d="M48 27C47.5 35 47.5 43 48 50" w={1.8} />
      </g>
    </Ink>
  )
}

/** EQUIP: three ascending tiers — Acquire, Deepen, Create. */
export function IconEquip({ className = '' }) {
  return (
    <Ink viewBox="0 0 64 64" className={className}>
      <g>
        <P d="M12 52C12 46 12 42 12 38C16.5 37 21 37 25 38C25 42 25 46 25 52" w={1.8} />
        <P d="M25 52C25 43 25 37 25 30.5C29.5 29.5 34 29.5 38 30.5C38 37 38 43 38 52" w={1.8} />
        <P d="M38 52C38 39 38 30 38 22C42.5 21 47 21 51 22C51 30 51 39 51 52" w={1.8} />
      </g>
      <g>
        <P d="M8 54C24 56 40 56 56 54" w={1.9} />
      </g>
    </Ink>
  )
}

/** PILOT: a paper plane — small, opt-in, sent up to see how it flies. */
export function IconPilot({ className = '' }) {
  return (
    <Ink viewBox="0 0 64 64" className={className}>
      <g>
        <P d="M8 30C22 24 40 16 56 10C50 24 44 38 38 52C35 46 33 42 30 38C22 35 15 32 8 30Z" w={1.9} />
      </g>
      <g>
        <P d="M30 38C38 29 47 19 56 10" w={1.6} />
        <P d="M30 38C27.5 42 25.5 45.5 23.5 49C25.5 45 27.5 41.5 30 38" w={1.5} />
      </g>
    </Ink>
  )
}

/** SCALE: one node branching out to many. */
export function IconScale({ className = '' }) {
  return (
    <Ink viewBox="0 0 64 64" className={className}>
      <g>
        <P d="M18 32C28 32 32 21 42 19" w={1.8} />
        <P d="M18 32C28 32 32 32 42 32" w={1.8} />
        <P d="M18 32C28 32 32 43 42 45" w={1.8} />
      </g>
      <g>
        <Dot cx={13} cy={32} r={4} />
        <Dot cx={47} cy={18} r={3.4} />
        <Dot cx={47} cy={32} r={3.4} />
        <Dot cx={47} cy={46} r={3.4} />
      </g>
    </Ink>
  )
}

/** SUSTAIN: a loop that keeps going round. */
export function IconSustain({ className = '' }) {
  return (
    <Ink viewBox="0 0 64 64" className={className}>
      <g>
        <P d="M52 32C52 43.5 43 52.5 32 52.5C21 52.5 12 43.5 12 32C12 20.5 21 11.5 32 11.5C39 11.5 45 15 48.5 20.5" w={1.9} />
        <P d="M39.5 20C43.5 20.5 46.5 21 49 21C48.5 18.5 48 15.5 47.5 12.5" w={1.9} />
      </g>
      <g>
        <P d="M25 32C25 28 28 25.5 32 25.5C36 25.5 39 28 39 32C39 36 36 38.5 32 38.5C28 38.5 25 36 25 32Z" w={1.5} opacity={0.5} />
      </g>
    </Ink>
  )
}

/* =========================================================================
   Small utility marks.
   ========================================================================= */

/** Chevron used by disclosure buttons. Rotates via CSS, so no draw-on. */
export function Chevron({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path
        d="M5 9C8 12 10.5 14.5 12 16C13.5 14.5 16 12 19 9"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** Printer / download glyph for the policy button. */
export function IconDownload({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3.5C11.8 8 11.8 11.5 12 15" />
        <path d="M7.5 11C9 12.5 10.7 14 12 15.3C13.3 14 15 12.5 16.5 11" />
        <path d="M4 17C4 19 4.2 20.4 4.5 20.6C9 21 15 21 19.5 20.6C19.8 20.4 20 19 20 17" />
      </g>
    </svg>
  )
}
