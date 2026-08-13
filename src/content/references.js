/* ===========================================================================
 *
 *   ██  PASTE YOUR HARVARD REFERENCES HERE  ██
 *
 *   This is the clearly-marked section for the reference list.
 *
 *   Replace the array below with your own entries. Each entry is a single
 *   string containing one complete Harvard reference. Markup is not required —
 *   the list renders as plain text with a hanging indent, alphabetically in
 *   whatever order you put them in (so paste them already sorted).
 *
 *   The entries currently in the array are STUBS. They carry only the author
 *   and year cited inline elsewhere on the site; the titles, publishers and
 *   URLs are marked [COMPLETE THIS] because we have not invented them for you.
 *   Anything left unfinished renders with a visible red marker on the page so
 *   it cannot be missed before the pitch.
 *
 *   To hide the reference list entirely until you're ready, set the array
 *   to [] and the About section will show a short "coming soon" note instead.
 *
 * ======================================================================== */

export const references = [
  'Adobe and Advanis (2025) [COMPLETE THIS — full title]. [Place of publication]: Adobe.',
  'Digital Education Council (2025) [COMPLETE THIS — full title of the DEC faculty AI survey]. [Publisher]. Available at: [URL] (Accessed: [date]).',
  'EDUCAUSE (2026) [COMPLETE THIS — full title]. Boulder, CO: EDUCAUSE. Available at: [URL] (Accessed: [date]).',
  'National Institute of Standards and Technology (2023) Artificial Intelligence Risk Management Framework (AI RMF 1.0). [COMPLETE THIS — confirm edition, series number and URL].',
  'Russell Group (2023) [COMPLETE THIS — Russell Group principles on the use of generative AI tools in education]. Available at: [URL] (Accessed: [date]).',
  'TimelyCare (2024) [COMPLETE THIS — full title of the faculty wellbeing report]. [Publisher]. Available at: [URL] (Accessed: [date]).',
  'UCU (2022) [COMPLETE THIS — full title of the UCU workload report]. London: University and College Union. Available at: [URL] (Accessed: [date]).',
  'UNESCO (2024) AI Competency Framework for Teachers. [COMPLETE THIS — confirm place of publication and URL]. Paris: UNESCO.',
  'UNESCO (2025) [COMPLETE THIS — full title of the global survey of university AI guidance]. Paris: UNESCO. Available at: [URL] (Accessed: [date]).',
  '[ADD] Arizona State University — source for the ~700 staff AI projects figure.',
  "[ADD] King's College London — source for the staff-first AI approach.",
  '[ADD] Hong Kong institutions — source for the scaled staff enablement example.',
]

/** A reference still containing a bracketed placeholder gets flagged on-page. */
export const isIncomplete = (entry) => /\[(COMPLETE THIS|ADD|URL|date|Publisher|Place of publication)/i.test(entry)
