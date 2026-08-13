import { Ink, P, Dot } from './ink.jsx'

/**
 * The data-classification traffic light.
 *
 * This is the one place on the site where the palette opens up: green appears
 * here and nowhere else, and the amber lamp borrows the gold token because a
 * traffic light without an amber lamp does not read as a traffic light. Every
 * other use of gold on the page is a payoff moment.
 *
 * `active` dims the two lamps that aren't being discussed, so the graphic can
 * highlight a band when its row is focused.
 */
export function TrafficLight({ active = null, className = '' }) {
  const lamp = (key) => (active === null || active === key ? 1 : 0.22)

  return (
    <Ink
      viewBox="0 0 162 316"
      className={className}
      title="A hand-drawn traffic light. The green lamp means permitted, amber means approved enterprise tools only, and red means prohibited without approval from the Data Protection Officer."
    >
      {/* housing */}
      <g>
        <P d="M48 21C48 13 54 8 62 8C75 8 88 8 100 8C108 8 114 13 114 21C114 90 114 200 114 272C114 280 108 285 100 285C88 285 75 285 62 285C54 285 48 280 48 272C48 200 48 90 48 21Z" w={2.2} />
        <P d="M81 285C81 292 81 297 81 301" w={2} />
        <P d="M60 303C74 306 90 306 102 303" w={2} />
      </g>

      {/* hoods */}
      <g>
        <P d="M52 53C57 42 67.5 35 81 35C94.5 35 105 42 110 53" w={1.7} />
        <P d="M52 131C57 120 67.5 113 81 113C94.5 113 105 120 110 131" w={1.7} />
        <P d="M52 209C57 198 67.5 191 81 191C94.5 191 105 198 110 209" w={1.7} />
      </g>

      {/* lamp rings */}
      <g>
        <P d="M81 42C95.5 42 107.5 53.5 107 68.5C106.5 83 94.5 94.5 80.5 94C66 93.5 55 82 55.5 67.5C56 53 66.5 42 81 42Z" w={1.9} />
        <P d="M81 120C95.5 120 107.5 131.5 107 146.5C106.5 161 94.5 172.5 80.5 172C66 171.5 55 160 55.5 145.5C56 131 66.5 120 81 120Z" w={1.9} />
        <P d="M81 198C95.5 198 107.5 209.5 107 224.5C106.5 239 94.5 250.5 80.5 250C66 249.5 55 238 55.5 223.5C56 209 66.5 198 81 198Z" w={1.9} />
      </g>

      {/* lamp glass */}
      <g className="text-signal-green" style={{ opacity: lamp('green'), transition: 'opacity .35s ease' }}>
        <Dot cx={81} cy={68} r={20} />
      </g>
      <g className="text-gold" style={{ opacity: lamp('amber'), transition: 'opacity .35s ease' }}>
        <Dot cx={81} cy={146} r={20} />
      </g>
      <g className="text-red" style={{ opacity: lamp('red'), transition: 'opacity .35s ease' }}>
        <Dot cx={81} cy={224} r={20} />
      </g>

      {/* glint on the glass */}
      <g>
        <P d="M68 60C70 56 74 53 78 52" w={1.4} opacity={0.35} />
        <P d="M68 138C70 134 74 131 78 130" w={1.4} opacity={0.35} />
        <P d="M68 216C70 212 74 209 78 208" w={1.4} opacity={0.35} />
      </g>
    </Ink>
  )
}

/** Compact lamp used as a bullet beside each band's copy. */
export function LampDot({ tone, className = '' }) {
  const toneClass = {
    green: 'text-signal-green',
    amber: 'text-gold',
    red: 'text-red',
  }[tone]

  return (
    <Ink viewBox="0 0 40 40" className={className}>
      <g className={toneClass}>
        <Dot cx={20} cy={20} r={13} />
      </g>
      <g className="text-ink">
        <P d="M20 5C28.5 5 35.5 11.8 35 20.5C34.5 29 27.5 35.4 19 35C10.5 34.6 4.4 27.8 5 19.3C5.6 11 12 5 20 5Z" w={1.8} />
      </g>
    </Ink>
  )
}
