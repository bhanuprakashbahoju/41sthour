# The 41st Hour

The "learn more" companion site to the short film of the same name — a student pitch from
**Aston University to Adobe** on upskilling teaching staff to use Generative AI as a creative
teaching co-pilot.

Most visitors arrive by scanning a QR code at the end of the film, on a phone, on mobile data.
The site is built for that: mobile-first, static, no backend, and light enough to load fast on
a bad connection.

---

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
```

## Build it

```bash
npm run build      # outputs to dist/
npm run preview    # serve the production build at http://localhost:4173
```

## Deploy it

The build is a plain static folder, so anything that serves files will work.

**Vercel** — import the repo. It auto-detects Vite; no configuration needed.
Build command `npm run build`, output directory `dist`.

**Netlify** — `netlify.toml` in the repo already sets the build command and publish
directory. Or drag the `dist/` folder onto the Netlify dashboard.

**Anywhere else** — upload the contents of `dist/`. `base` is set to `./` in
`vite.config.js`, so it also works from a subdirectory.

---

## Editing the copy

**All prose lives in [`src/content/site.js`](src/content/site.js).** Headings, paragraphs,
statistics, source notes, policy clauses, team names — every word on the page is in that one
file, grouped by section in page order. Components read from it and never hard-code text, so
you can rewrite the pitch without touching layout or illustration code.

A few things worth knowing:

- **Every statistic has a `source` field**, which renders inline beneath it. If you add a
  figure, add its source.
- **Team names are placeholders** (`Team member one` … `six`). Replace them in `about.team`.
- **The policy clauses are verbatim** as supplied. Clause 2 has `showTrafficLight: true`,
  which renders the traffic-light graphic inline inside that clause.
- **Nav labels have a `short` variant** used below the `sm` breakpoint so all five items fit
  at 375px.

### References

The Harvard reference list is in its own clearly-marked file:
**[`src/content/references.js`](src/content/references.js)**. Paste your entries into the
`references` array as plain strings, already sorted.

The entries currently there are stubs carrying only the author and year cited elsewhere on the
site — titles, publishers and URLs are marked `[COMPLETE THIS]` because they were not invented
for you. Anything still containing a bracketed placeholder renders with a red **incomplete**
marker and a count at the top of the list, so an unfinished citation cannot quietly ship.
Set the array to `[]` to hide the list until you're ready.

### One thing to decide

The pitch shorthand reads `GOVERN → EQUIP → TRAIN → PILOT → SCALE`, but the detailed roadmap
has five stages ending in **SUSTAIN**, with the three-tier training sitting *inside* EQUIP.
The site renders the five detailed stages so no content is lost, and titles the second one
**"Equip & Train"** so the TRAIN beat still lands. If you'd rather match the deck exactly,
change the `label` fields in `blueprint.steps`.

---

## How it's built

| | |
|---|---|
| Framework | React 19 + Vite 6 |
| Styling | Tailwind CSS 4 (CSS-first config, no `tailwind.config.js`) |
| Fonts | Fraunces (headings), Caveat (red annotations), system sans (body) |
| Illustrations | Inline SVG components — no image files |

```
src/
  content/
    site.js          ← all copy
    references.js    ← the Harvard reference list
  components/
    Nav, Hero, Problem, Evidence, Blueprint, Policy, Payoff, About, Footer
    ui/              ← Reveal, Section, Annotation, Source
  illustrations/
    ink.jsx          ← shared stroke primitives (P, Dot, Fill, Ink)
    Amara.jsx        ← the recurring character, in three scenes
    Marks.jsx        ← red annotation arrows, squiggles, the gold wings
    Icons.jsx        ← statistic, evidence and pipeline icons
    TrafficLight.jsx ← the data-classification graphic
  hooks/
    useScrollSpy.js  ← nav highlighting + reading-progress hairline
  index.css          ← design tokens, reveal animation, print stylesheet
```

### The palette is deliberately strict

Defined as tokens in `src/index.css`:

- **Black ink `#1A1A1A`** — the default for everything.
- **Red `#EB1000`** — tension, problems, and the hand-lettered margin notes. Nothing else.
- **Gold `#F0A500`** — *payoff moments only*: the covenant, the mentoring sparks, the wings.
- **Green `#2E7D4F`** — appears in exactly one place, the traffic-light data rule.

The traffic light is the one spot where the palette opens up. Its amber lamp borrows the gold
token, because a traffic light without an amber lamp doesn't read as a traffic light — it is
the same colour but a different job, and it's the only exception in the build.

### The illustrations

Every drawing is a React component made of `<path>` elements, so it stays crisp at any size and
can animate.

- The **hand-drawn wobble is authored into the path geometry** — straight lines are gently
  curved, circles are slightly off-round. It is *not* an SVG filter, because a
  `feDisplacementMap` re-rendering every frame during the draw-on animation is exactly the kind
  of thing that stutters on a mid-range phone.
- Every stroke carries `pathLength={1}`, which lets **one** CSS rule animate
  `stroke-dashoffset` from 1 → 0 regardless of the path's real length. That's the "draw on"
  effect, in `index.css` under `.reveal-ink`.
- Strokes use `currentColor`, so an illustration is coloured by the Tailwind text colour of
  whatever wraps it.
- Amara's face is drawn as a **jaw contour, not a full circle** — the hair covers the crown, and
  drawing a whole skull underneath leaves a second arc showing through that reads as a hood.

### Accessibility

- Illustrations that carry meaning have `role="img"` and a `<title>`; decorative ones are
  `aria-hidden`. Red margin annotations are decorative — their text is always repeated in the
  surrounding prose.
- Semantic heading hierarchy, one `h1`, no skipped levels.
- Skip-to-content link, visible focus rings, full keyboard operation of the roadmap accordion
  and the reference list.
- Collapsed roadmap panels use `inert`, so they stay out of the tab order and the
  accessibility tree while still animating open and closed.
- **`prefers-reduced-motion: reduce`** removes all reveal transitions and renders every
  illustration fully drawn — verified, not just declared.
- Statistics use `<cite>` for their source notes.

### The PDF button

"Download the full policy (PDF)" adds a `printing-policy` class to `<html>`, calls
`window.print()`, and removes the class on `afterprint`. The print stylesheet in `index.css`
hides everything except `#policy`, so the reader gets the policy document on its own —
choose "Save as PDF" in the print dialogue. No PDF file to keep in sync, and it always matches
the copy on the page.

---

## Credits

Illustration style inspired by Ian Xiaohei Illustrations.
