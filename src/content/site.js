/**
 * ALL SITE COPY LIVES HERE.
 * ---------------------------------------------------------------------------
 * Every heading, paragraph, statistic and source note on the page is defined in
 * this file. Components read from it and never hard-code prose, so you can edit
 * the pitch without touching layout or illustration code.
 *
 * Every statistic carries a `source` string, which is rendered inline beneath
 * it. Full Harvard references go in `references.js`.
 */

/** `short` is used below the `sm` breakpoint so all five fit at 375px. */
export const nav = [
  { id: 'story', label: 'Story', short: 'Story' },
  { id: 'evidence', label: 'Evidence', short: 'Evidence' },
  { id: 'blueprint', label: 'The Blueprint', short: 'Blueprint' },
  { id: 'policy', label: 'The Policy', short: 'Policy' },
  { id: 'about', label: 'About', short: 'About' },
]

/* ------------------------------------------------------------------ 1. HERO */

export const hero = {
  title: 'The 41st Hour',
  subtitle:
    'A strategic blueprint for GenAI in the curriculum — starting with the people who teach.',
  fromFilm: 'You just watched the film. Here’s the plan behind it.',
  scrollCue: 'Read the blueprint',
  annotation: 'this is Amara.\nshe teaches.',
  meta: 'Aston University × Adobe',
}

/* --------------------------------------------------------------- 2. PROBLEM */

export const problem = {
  eyebrow: 'The Problem',
  heading: 'The hours have to come from somewhere.',
  intro:
    'Amara’s week has forty hours in it. The teaching, the marking, the pastoral care, the compliance, the module admin — they do not. So the work spills into a forty-first hour, and a forty-second, and the part of the job she trained for is the part that gets squeezed.',
  stats: [
    {
      icon: 'overtime',
      figure: 'More than two',
      unit: 'unpaid days a week',
      statement: 'UK academics work more than two unpaid days a week.',
      source: 'UCU, 2022',
    },
    {
      icon: 'admin',
      figure: '83%',
      unit: 'growth in admin',
      statement: 'Teaching staff say administrative work has grown 83% in three years.',
      source: 'UCU, 2022',
    },
    {
      icon: 'door',
      figure: 'More than half',
      unit: 'have considered leaving',
      statement: 'More than half of faculty have considered leaving the profession.',
      source: 'TimelyCare, 2024',
    },
  ],
  framing:
    'Right now, almost every university in the country is writing an AI policy about students — what they may use, what counts as cheating, how to detect it. Almost nobody is equipping the staff who teach. We think that is the wrong way round. The people carrying the workload are the people best placed to redesign it.',
  annotation: 'nobody is\nequipping\nthe staff',
}

/* -------------------------------------------------------------- 3. EVIDENCE */

export const evidence = {
  eyebrow: 'The Evidence',
  heading: 'Three lenses on the same case.',
  intro:
    'We looked at this as a business problem, a governance problem and a global problem. The three answers pointed the same way.',
  columns: [
    {
      id: 'business',
      icon: 'bulb',
      kicker: 'Lens one',
      title: 'The business case',
      lede: 'Creative AI improves the teaching, and it protects the teacher.',
      points: [
        {
          text: '91% of educators report better learning outcomes when creative AI is part of the work — and creative activity itself is linked to lower burnout.',
          source: 'Adobe/Advanis, 2025',
        },
        {
          text: 'Only 17% of faculty rate their own AI skills as advanced.',
          source: 'DEC, 2025',
        },
        {
          text: '80% cite no clear institutional guidance, and just 6% feel properly trained.',
          source: 'DEC, 2025',
        },
        {
          text: 'The sector’s stated preference is to upskill existing staff rather than hire new specialists.',
          source: 'EDUCAUSE, 2026',
        },
      ],
      takeaway:
        'The appetite is there and the outcome is proven. The gap is enablement — and enablement is cheap compared to attrition.',
    },
    {
      id: 'governance',
      icon: 'shield',
      kicker: 'Lens two',
      title: 'The governance case',
      lede: 'The risks are real, known, and already solved elsewhere.',
      risks: {
        label: 'The risks',
        items: [
          'Hallucination — confident, plausible, wrong.',
          'Bias — inherited from training data, amplified in teaching material.',
          'Data privacy — student and staff information leaving the institution.',
        ],
      },
      fixes: {
        label: 'The fixes',
        items: [
          'Human-in-the-loop verification on everything that reaches a classroom.',
          'The traffic-light data rule, so staff know what may go into a tool.',
          'Russell Group principles on generative AI, plus the NIST AI Risk Management Framework.',
        ],
      },
      takeaway:
        'None of this requires inventing new governance. It requires adopting governance that already exists and making it legible to the people using the tools.',
    },
    {
      id: 'global',
      icon: 'globe',
      kicker: 'Lens three',
      title: 'The global case',
      lede: 'The sector is moving. It is moving in the wrong direction first.',
      points: [
        {
          text: 'Two-thirds of universities have AI guidance in place or in development — but it is overwhelmingly student-facing.',
          source: 'UNESCO, 2025',
        },
        {
          text: 'Arizona State University runs roughly 700 staff-led AI projects, showing the model scales beyond a pilot.',
          source: 'See references',
        },
        {
          text: "King's College London and institutions across Hong Kong have taken comparable staff-first approaches.",
          source: 'See references',
        },
        {
          text: 'Our training tiers map directly onto UNESCO’s AI Competency Framework for Teachers.',
          source: 'UNESCO, 2024',
        },
      ],
      takeaway:
        'Aston does not need to be first. It needs to be first to do it for the staff — and there is a framework ready to anchor it.',
    },
  ],
}

/* ------------------------------------------------------------- 4. BLUEPRINT */

/**
 * NOTE ON THE PIPELINE LABELS
 * The pitch deck shorthand reads GOVERN → EQUIP → TRAIN → PILOT → SCALE, but
 * the detailed roadmap has five stages ending in SUSTAIN, with the three-tier
 * training sitting inside EQUIP. We render the five detailed stages so nothing
 * loses its content, and title the second stage "Equip & Train" so the TRAIN
 * beat still lands. To restore the deck wording, edit `label` below.
 */
export const blueprint = {
  eyebrow: 'The Blueprint',
  heading: 'Five stages, two years, one covenant.',
  intro:
    'This is the centrepiece: a roadmap Aston could start on Monday. Governance first, because nothing else is safe without it. Training second, because tools without training are shelfware. Then a pilot small enough to fail, and a scale-up big enough to matter.',
  hint: 'Tap a stage to open it',
  steps: [
    {
      id: 'govern',
      label: 'Govern',
      short: 'Govern',
      icon: 'govern',
      timing: 'Months 0–3',
      lede: 'Put the rules in place before the tools.',
      items: [
        'Stand up an AI in Education Steering Group — with teaching faculty at the table, not just IT and legal.',
        'Adopt the Russell Group principles on generative AI alongside the NIST AI Risk Management Framework.',
        'Update the policies that already exist rather than writing a standalone AI policy nobody reads.',
        'Publish the data-classification rule — the traffic light — in plain language.',
        'Designate one approved enterprise tool, on terms that guarantee no training on institutional inputs.',
        'Run a baseline survey so every later claim about time saved has a number to be measured against.',
      ],
    },
    {
      id: 'equip',
      label: 'Equip & Train',
      short: 'Equip',
      icon: 'equip',
      timing: 'Months 3–9',
      lede: 'Three tiers, mapped to UNESCO’s AI Competency Framework for Teachers.',
      tiers: [
        {
          name: 'Tier 1 — Acquire',
          who: 'All staff · mandatory · ~3 hours',
          detail:
            'The floor. What the tools do, where they fail, what the traffic light means. Completion unlocks tool access — this is the training gate.',
        },
        {
          name: 'Tier 2 — Deepen',
          who: 'Voluntary · hands-on',
          detail:
            'Real teaching use cases built in Adobe Express and Firefly: lecture visuals, accessible resources, differentiated material, assessment scaffolds.',
        },
        {
          name: 'Tier 3 — Create',
          who: 'Champions · by nomination',
          detail:
            'The multiplier. Champions build discipline-specific prompt libraries and teach their peers, so capability compounds instead of depending on a vendor.',
        },
      ],
      items: [],
    },
    {
      id: 'pilot',
      label: 'Pilot',
      short: 'Pilot',
      icon: 'pilot',
      timing: 'Months 6–12',
      lede: 'Opt-in, staff-led, and small enough to fail safely.',
      items: [
        'Run an opt-in innovation challenge modelled on Arizona State’s approach.',
        'Staff propose their own use cases — the people doing the work choose what to automate.',
        'Log two things for every project: hours saved, and where those hours went.',
        'Publicise quick wins early and specifically. Momentum is a governance asset.',
      ],
    },
    {
      id: 'scale',
      label: 'Scale',
      short: 'Scale',
      icon: 'scale',
      timing: 'Year 1–2',
      lede: 'Turn what worked into something the whole institution can pick up.',
      items: [
        'A living playbook of prompts and worked examples, owned by staff and versioned openly.',
        'Champions run discipline-specific clinics rather than generic all-staff sessions.',
        'The reinvestment covenant: reclaimed hours are formally committed to mentoring and feedback, and reported annually.',
        'A localisation kit so other campuses and partner institutions can adopt the model without starting again.',
      ],
    },
    {
      id: 'sustain',
      label: 'Sustain',
      short: 'Sustain',
      icon: 'sustain',
      timing: 'Ongoing',
      lede: 'Measure the teaching first, the time second.',
      items: [
        'KPIs led by teaching impact — student outcomes, feedback quality, staff retention — with time saved as the supporting metric, never the headline.',
        'Annual review of the policy, the tooling and the tiers by the Steering Group.',
        'Share practice through sector networks so the work outlives the people who started it.',
      ],
    },
  ],
}

/* ---------------------------------------------------------------- 5. POLICY */

export const policy = {
  eyebrow: 'The Policy',
  heading: 'Staff GenAI Acceptable Use Policy',
  standfirst:
    'Not an appendix — the deliverable. Nine clauses, written to be adopted as they stand, updated into existing institutional policy rather than bolted on beside it.',
  docMeta: [
    { label: 'Applies to', value: 'All teaching and professional services staff' },
    { label: 'Owner', value: 'AI in Education Steering Group' },
    { label: 'Review', value: 'Annual' },
    { label: 'Status', value: 'Proposed — for adoption' },
  ],
  downloadLabel: 'Download the full policy (PDF)',
  downloadHint: 'Opens your print dialogue — choose “Save as PDF”.',

  trafficLight: {
    heading: 'Clause 2 — the data classification traffic light',
    lede: 'One rule, three colours. If a member of staff can remember this, the policy is working.',
    bands: [
      {
        tone: 'green',
        name: 'GREEN',
        rule: 'Permitted',
        items: [
          'Public information',
          'General academic concepts',
          "Staff's own original teaching ideas, with no personal data",
        ],
      },
      {
        tone: 'amber',
        name: 'AMBER',
        rule: 'Approved enterprise tools only',
        items: [
          'Internal documents',
          'Unpublished teaching materials',
          'Institutional intellectual property',
          'Unpublished research, with consent',
        ],
      },
      {
        tone: 'red',
        name: 'RED',
        rule: 'Prohibited without DPO approval',
        items: [
          'Student personal data',
          'Grades and assessment submissions',
          'Special-category data',
          'HR data',
          'Confidential or privileged material',
        ],
      },
    ],
  },

  /**
   * The nine clauses, verbatim. Clause 2 renders the traffic-light graphic
   * inline; the other eight are text only.
   */
  clauses: [
    {
      n: 1,
      title: 'Approved tools',
      text: 'Approved tools only for non-public data.',
    },
    {
      n: 2,
      title: 'Data classification',
      text: 'Data classification traffic light.',
      showTrafficLight: true,
    },
    {
      n: 3,
      title: 'Human accountability',
      text: 'Human accountability — staff own accuracy/fairness of AI output; all AI curriculum content reviewed and verified before use.',
    },
    {
      n: 4,
      title: 'Bias check',
      text: 'Bias check before classroom use.',
    },
    {
      n: 5,
      title: 'Transparency',
      text: 'Transparency — disclose substantive AI assistance; no AI-only decisions on marking/progression/misconduct.',
    },
    {
      n: 6,
      title: 'IP protection',
      text: 'IP protection — no third-party copyrighted material or unpublished research into tools that may retain inputs.',
    },
    {
      n: 7,
      title: 'Training gate',
      text: 'Training gate — tool access requires Tier 1 training + annual refresher.',
    },
    {
      n: 8,
      title: 'Incident reporting',
      text: 'Incident reporting — suspected data exposure to the DPO within 24 hours.',
    },
    {
      n: 9,
      title: 'Annual review',
      text: 'Annual review by the Steering Group.',
    },
  ],
}

/* ---------------------------------------------------------------- 6. PAYOFF */

export const payoff = {
  eyebrow: 'The Covenant',
  line: 'Every hour saved becomes an hour taught.',
  body: 'This is the part that makes the rest of it worth doing. Time reclaimed from admin does not quietly disappear into a heavier workload — it is committed, in writing and reported annually, to the things only a human teacher can do. Mentoring. Feedback. The conversation after the seminar.',
  closing: 'Don’t just give universities licences. Give their teachers wings.',
  annotation: 'this is the\nwhole point',
}

/* ----------------------------------------------------------------- 7. ABOUT */

export const about = {
  eyebrow: 'About',
  heading: 'Who made this, and why.',
  intro:
    'The 41st Hour is a student pitch from Aston University to Adobe, arguing that the highest-return investment in educational AI is not another student licence — it is the confidence of the person at the front of the room.',
  pitchLine: 'Aston University × Adobe',

  /** Placeholder names — replace with the real team. */
  team: [
    { name: 'Team member one', role: 'Project lead & strategy' },
    { name: 'Team member two', role: 'Business case & research' },
    { name: 'Team member three', role: 'Governance, risk & policy' },
    { name: 'Team member four', role: 'Global benchmarking' },
    { name: 'Team member five', role: 'Film direction & illustration' },
    { name: 'Team member six', role: 'Design & web' },
  ],

  citationNote:
    'Every figure quoted on this page is cited inline, with full Harvard references below.',
  referencesLabel: 'Full reference list (Harvard)',
  styleCredit: 'Illustration style inspired by Ian Xiaohei Illustrations.',
}
