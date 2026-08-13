import { Ink, P } from './ink.jsx'

/**
 * Margin marks — the red pen on top of the black ink, plus the gold wings
 * that close the film. These are the annotation vocabulary of the page.
 */

/** Small curved arrow, as if drawn beside a margin note. */
export function CurlyArrow({ dir = 'down-right', className = '' }) {
  const paths = {
    'down-right': [
      'M8 10C24 8 44 15 55 31C60 39 62 48 62 57',
      'M52 47C55.5 51.5 59 55.5 62 58.5C65 54.5 68.5 50.5 72 47',
    ],
    'down-left': [
      'M74 10C58 8 38 15 27 31C22 39 20 48 20 57',
      'M10 47C13 50.5 16.5 54.5 19.5 58.5C22.5 55.5 26 51.5 29.5 47',
    ],
    'up-right': [
      'M8 60C24 62 44 55 55 39C60 31 62 22 62 13',
      'M52 23C55.5 18.5 59 14.5 62 11.5C65 15.5 68.5 19.5 72 23',
    ],
    right: [
      'M8 40C22 26 44 22 62 32',
      'M52 24C55.5 27 59 30 62 32.5C59.5 36 57 40 55 44',
    ],
    left: [
      'M74 40C60 26 38 22 20 32',
      'M30 24C26.5 27 23 30 20 32.5C22.5 36 25 40 27 44',
    ],
  }
  const [stem, head] = paths[dir] ?? paths['down-right']
  return (
    <Ink viewBox="0 0 82 70" className={className}>
      <P d={stem} w={2} />
      <P d={head} w={2} />
    </Ink>
  )
}

/** Hand-drawn underline for emphasising a word or phrase. */
export function Squiggle({ className = '' }) {
  return (
    <Ink viewBox="0 0 200 14" className={className} preserveAspectRatio="none">
      <P d="M4 8C38 3 74 11 108 6C140 1.5 170 9 196 5" w={2.4} />
    </Ink>
  )
}

/** A loose ellipse, as if circling something on the page. */
export function CircleMark({ className = '' }) {
  return (
    <Ink viewBox="0 0 200 76" className={className} preserveAspectRatio="none">
      <P d="M112 6C154 4 194 16 196 37C198 58 156 71 104 72C52 73 8 61 5 39C2 18 44 6 96 5" w={2.2} />
    </Ink>
  )
}

/** The closing image: give their teachers wings. */
export function Wings({ className = '' }) {
  return (
    <Ink
      viewBox="0 0 200 120"
      className={className}
      title="A pair of simple line-drawn wings, open and lifting."
    >
      {/* Each wing is a closed shape: a leading edge sweeping up and out to
          the tip, and a trailing edge dipping back so the wing has real body
          rather than reading as a thin crescent. */}
      <g>
        <P d="M96 94C76 84 50 66 32 46C24 37 18 28 15 20C17 46 26 72 42 88C58 104 80 108 96 94Z" />
        <P d="M104 94C124 84 150 66 168 46C176 37 182 28 185 20C183 46 174 72 158 88C142 104 120 108 104 94Z" />
      </g>
      <g>
        <P d="M18 30C24 50 34 70 50 84" w={1.5} />
        <P d="M27 46C33 62 45 78 61 90" w={1.5} />
        <P d="M40 62C46 74 58 86 74 95" w={1.5} />
        <P d="M182 30C176 50 166 70 150 84" w={1.5} />
        <P d="M173 46C167 62 155 78 139 90" w={1.5} />
        <P d="M160 62C154 74 142 86 126 95" w={1.5} />
      </g>
      <g>
        <P d="M100 88C103 94 104 104 100 114C96 104 97 94 100 88Z" w={1.7} />
      </g>
    </Ink>
  )
}

/** Downward scroll cue under the hero. */
export function ScrollCue({ className = '' }) {
  return (
    <Ink viewBox="0 0 24 40" className={className}>
      <P d="M12 4C11.5 14 11.5 22 12 31" w={1.8} />
      <P d="M5 24C7.5 27 10 30 12 32.5C14 30 16.5 27 19 24" w={1.8} />
    </Ink>
  )
}
