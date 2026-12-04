// ============================================================
// POST GATE — checks a carousel post BEFORE it is rendered.
// Owner rules (2026-12-03/04):
//   • 5–8 slides, a save line on the last slide
//   • words make clear sense and never read like a paragraph:
//     headline ≤ 2 lines that fit the width, kicker ≤ 40 chars,
//     note 1–2 sentences that fit 2 lines
//   • important numbers/years are fact-checked (cited in facts.json);
//     example numbers ("$14 → $31") are fine when marked as examples
//   • captions + tags on every post: IG/FB 5–10 tags, TikTok 3–6,
//     captions 1–2 sentences (5–8 only for a post that needs explaining)
//   • no "follow" / "see you next time" / "not investment advice"
//   • a post's scenes use only its own video's art + the shared kits
// Drawing problems (overlaps, grip, splashes) can't be measured here:
// the agent views every rendered still (the picture rubric).
// ============================================================
import type { FactsDoc } from '../schema'
import type { Post, PostSlide } from '../../art/posts/registry'

// # the 4:5 window (1350 tall) must stay inside the 1920-tall story set
const CROP_MAX = 1920 - 1350
const KICKER_MAX = 40
const NOTE_MAX = 90          // # ≈ 2 lines of 36 px Inter in the 820 px note column
// # the largest headline size of the two layouts (4:5 = 132, 9:16 = 150): a line must fit both without wrapping
const HEAD_SIZE = 150 // # = FRAME["916"].head in art/posts/frame.tsx (4:5 is 132)
const TEXT_W = 952           // # 1080 − 64 − 64 side margins
const POST_MAX = 2200        // # Instagram / TikTok caption limit
const BANNED = ['follow', 'see you next time', 'next time on', 'not investment advice']
// # folders any post may import from, besides its own video's art (art/diorama/<post.art>)
const SHARED = ['art/diorama/story/', 'art/rig/', 'art/logo/', 'art/kit', 'art/posts/']

// ------------------------------------------------------------ small measures
// # every number token: $14, $1,825, $1.50, 22%, 3×, 2012, 12
export const numbersIn = (text: string): string[] => text.match(/\$?\d{1,3}(?:,\d{3})+(?:\.\d+)?[%×]?|\$?\d+(?:\.\d+)?[%×]?/g) ?? []
const bare = (t: string) => t.replace(/[$,%×]/g, '')
// # equal as numbers when both are numbers ($0.30 = 0.3), else as text
const same = (a: string, b: string) => { const x = Number(bare(a)), y = Number(bare(b)); return bare(a) === bare(b) || (Number.isFinite(x) && Number.isFinite(y) && x === y) }

// # Bebas Neue advance widths in em, read from public/fonts/BebasNeue-Regular.ttf (hmtx); upper case only — headlines are caps
const BEBAS_EM: Record<string, number> = {
  ' ': 0.16, '!': 0.21, '"': 0.336, '#': 0.412, '$': 0.4, '%': 0.589, '&': 0.417, "'": 0.188, '(': 0.276, ')': 0.276, '+': 0.4, ',': 0.188, '-': 0.27, '.': 0.188, '/': 0.389,
  ':': 0.188, ';': 0.188, '?': 0.363, '×': 0.4, '·': 0.188,
  A: 0.401, B: 0.404, C: 0.383, D: 0.406, E: 0.363, F: 0.344, G: 0.391, H: 0.42, I: 0.192, J: 0.265, K: 0.414, L: 0.344, M: 0.538, N: 0.427, O: 0.4, P: 0.386, Q: 0.4, R: 0.403, S: 0.372,
  T: 0.364, U: 0.402, V: 0.382, W: 0.557, X: 0.406, Y: 0.394, Z: 0.362,
}
// # the frame's headline letterSpacing (art/posts/frame.tsx bebas()) and the slack measured on real renders:
// # "EVERY SINGLE NIGHT." (≈962 px at 150) stayed on one line in the 952 px column, "THE MANAGER SMILES." (≈1032) wrapped
const HEAD_TRACK = 1, HEAD_SLACK = 16
// # does one headline line fit the width without wrapping?
export const headFits = (line: string, size: number, width = TEXT_W): boolean => {
  const chars = [...line.toUpperCase()]
  const px = chars.reduce((w, ch) => w + (BEBAS_EM[ch] ?? (/[0-9]/.test(ch) ? 0.4 : 0.45)) * size, 0) + Math.max(0, chars.length - 1) * HEAD_TRACK
  return px <= width + HEAD_SLACK
}

// # sentences end at . ! ? followed by a space or the end (so $1.50 is not a sentence end)
export const sentences = (text: string): number => text.split(/[.!?]+(?=\s|$)/).filter((s) => s.trim()).length

const bannedIn = (text: string) => BANNED.filter((b) => new RegExp(`\\b${b}\\b`, 'i').test(text))

// # the text that actually gets posted: the caption, a blank line, the tags
export const postedText = (c: Post['caption'], where: 'ig' | 'tiktok'): string =>
  `${where === 'ig' ? c.ig : c.tiktok}\n\n${(where === 'ig' ? c.tags : c.tiktokTags).join(' ')}`

// ------------------------------------------------------------ the gate
export const checkPost = (post: Post, ctx: { facts: FactsDoc; importsFrom?: string[] }): string[] => {
  const p: string[] = []
  const factById = new Map(ctx.facts.facts.map((f) => [f.id, f]))

  // # a number passes when it's one of this slide's cited facts, or marked as an example on purpose
  const numberOk = (tok: string, facts: string[], examples: string[]) =>
    examples.some((e) => same(e, tok)) || facts.some((id) => { const f = factById.get(id); return f != null && same(String(f.value), tok) })

  // # slides
  const n = post.slides.length
  // # 5–8 (owner 2026-12-04: the 5-trick buffet post needs 8)
  if (n < 5 || n > 8) p.push(`needs 5–8 slides (got ${n})`)
  post.slides.forEach((s: PostSlide, i) => {
    const at = `slide ${i + 1}`
    if (s.head.length < 1 || s.head.length > 2) p.push(`${at}: headline has ${s.head.length} lines (max 2)`)
    for (const l of s.head) if (!headFits(l, HEAD_SIZE)) p.push(`${at}: headline line "${l}" is too wide`)
    if (s.kicker.length > KICKER_MAX) p.push(`${at}: kicker is ${s.kicker.length} characters (max ${KICKER_MAX})`)
    if (s.note) {
      if (sentences(s.note) > 2) p.push(`${at}: note must be 1–2 sentences`)
      if (s.note.length > NOTE_MAX) p.push(`${at}: note is too long for 2 lines (max ${NOTE_MAX} characters)`)
    }
    if (s.crop45 < 0 || s.crop45 > CROP_MAX) p.push(`${at}: crop45 ${s.crop45} is outside 0–${CROP_MAX}`)
    for (const id of s.facts ?? []) if (!factById.has(id)) p.push(`${at}: fact "${id}" is not in facts.json`)
    const words = [s.kicker, ...s.head, s.note ?? ''].join(' ')
    for (const tok of numbersIn(words)) if (!numberOk(tok, s.facts ?? [], s.examples ?? [])) p.push(`${at}: "${tok}" is neither a cited fact nor a marked example`)
    for (const b of bannedIn(words)) p.push(`${at}: banned sign-off "${b}"`)
  })
  if (!post.save.trim()) p.push('the last slide needs a save line')

  // # art: only this post's own video's art + the shared kits (fresh-art rule r82/r83)
  for (const imp of ctx.importsFrom ?? []) {
    const ok = imp.startsWith(`art/diorama/${post.art}/`) || imp === `art/diorama/${post.art}` || SHARED.some((s) => imp.startsWith(s))
    if (!ok) p.push(`imports another video's art: ${imp}`)
  }

  // # captions + tags (owner 2026-12-04)
  const c = post.caption
  const allFacts = post.slides.flatMap((s) => s.facts ?? []), allExamples = post.slides.flatMap((s) => s.examples ?? [])
  const caps: [string, string, 'ig' | 'tiktok'][] = [['Instagram/Facebook', c.ig, 'ig'], ['TikTok', c.tiktok, 'tiktok']]
  for (const [name, text, where] of caps) {
    if (!text.trim()) { p.push(`needs ${name === 'TikTok' ? 'a' : 'an'} ${name} caption`); continue }
    const k = sentences(text)
    if (c.long ? k > 8 : k > 2) p.push(c.long ? `${name} caption has ${k} sentences (max 8)` : `${name} caption has ${k} sentences (1–2, or 5–8 with long: true)`)
    else if (c.long && k < 5) p.push(`${name} caption has ${k} sentences (1–2, or 5–8 with long: true)`)
    const len = postedText(c, where).length
    if (len > POST_MAX) p.push(`${name} caption is ${len} characters (max ${POST_MAX})`)
    for (const tok of numbersIn(text)) if (!numberOk(tok, allFacts, allExamples)) p.push(`caption: "${tok}" is neither a cited fact nor a marked example`)
    for (const b of bannedIn(text)) p.push(`caption: banned sign-off "${b}"`)
  }
  const tagSets: [string, string[], number, number][] = [['Instagram/Facebook', c.tags, 5, 10], ['TikTok', c.tiktokTags, 3, 6]]
  for (const [name, tags, lo, hi] of tagSets) {
    if (tags.length < lo || tags.length > hi) p.push(`needs ${lo}–${hi} ${name} tags (got ${tags.length})`)
    const seen = new Set<string>()
    for (const t of tags) {
      if (!t.startsWith('#')) p.push(`tag "${t}" must start with #`)
      if (/\s/.test(t)) p.push(`tag "${t}" has a space`)
      if (seen.has(t.toLowerCase())) p.push(`tag "${t}" is repeated`)
      seen.add(t.toLowerCase())
    }
  }
  return [...new Set(p)]
}
