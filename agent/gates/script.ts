// ============================================================
// SCRIPT GATE — free checks before any voice is paid for or any
// frame is rendered. Returns every problem (not just the first)
// so Claude can fix the script in one pass.
// ============================================================
import { allSentences, AREAS, countWords, type FactsDoc, FORMATS, type ScriptDoc } from '../schema'

export type GateOpts = { sources: string[]; centralMaxS?: number; ownerHook?: boolean; minWords?: number; maxWords?: number; banned?: string[]; label?: string }

const BANNED = ['welcome back', 'in this video', 'smash that like', 'like and subscribe', "don't forget to subscribe", 'without further ado', 'hey guys']
const GUARDRAILS: [RegExp, string][] = [
  [/\byou should (buy|sell|invest in)\b/i, 'personal investment advice ("you should buy/sell")'],
  [/\b(buy|sell) (it|this|now)\b.*\bnow\b|\bbuy now\b/i, 'personal investment advice ("buy now")'],
  [/\bguaranteed?\b|\bcan't lose\b|\brisk-free\b/i, 'guarantee language'],
  [/\bwill (go to|reach|hit|be worth) \$?\d/i, 'price prediction stated as fact'],
  [/\b\d+x\b.*\b(soon|easily|guaranteed)\b/i, 'get-rich hype'],
]
// # hook words: a question, a number, a stake, or the owner-approved r103/r104 twist words
// #   (e.g. "manipulated", "trick", "ripped off", "counting on it", "not your fault", "the plan all along")
// # 2026-12-06 owner-written Hero Explains hook ('If you don't want to be broke before your payday again, do these exact steps') = a stake: broke/payday/exact steps
// # spelled-out money counts as a stake: since 2026-12-04 every number is written as words (voice rule), so "d" alone misses them;
// # spelled counts and ages ("ten goals", "turn twenty-five") are hook numbers too (2026-12-07)
const PARADOX = /\bthe (more|harder|less|faster|richer|longer)\b[^.]*,\s*the (more|harder|less|faster|richer|poorer|longer)\b/i
const HOOK = /\?|\d|\b(why|how|secret|nobody|lost|lose|crash|billion|million|never|mistake|truth|manipulat\w*|trick\w*|ripped|overpay\w*|counting on|fault|plan all along|hidden|charged|for free|dollars?|pounds?|percent|hundred|thousand|broke|payday|exact steps|three|four|five|six|seven|eight|nine|ten|twelve|twenty\S*|thirty\S*|forty\S*|fifty\S*)\b/i
export const CENTRAL_WPM = 170, CENTRAL_MAX_S = 10
const NUMBER = /\d|%|\$|£|€/
// # lesson-style wording the week-1 analytics showed viewers ignore (r120/r121)
const LESSON_TITLE = [/\bexplained\b/i, /\bactually works?\b/i, /\bstep by step\b/i, /\beverything you need to know\b/i, /\bvs\.?\b/i, /\bfor beginners\b/i, /\bbasics?\b/i]
const LESSON_CHAPTER = /^\s*(lesson|step|rule|part|tip|mistake)\s*(\d+|one|two|three|four|five|six|seven|eight|nine|ten)\b/i
const LESSON_LINE = [/\btoday,? we('| wi)ll (learn|cover|look at|break down|explain)\b/i, /\blet'?s break (it |this )?down\b/i, /\blesson (\d+|one|two|three|four|five)\b/i, /\bin this lesson\b/i]

const ngrams = (text: string, n: number) => {
  const w = text.toLowerCase().replace(/[^a-z0-9$%' ]+/g, ' ').split(/\s+/).filter(Boolean)
  const out = new Set<string>()
  for (let i = 0; i + n <= w.length; i++) out.add(w.slice(i, i + n).join(' '))
  return out
}

export const gateScript = (script: ScriptDoc, facts: FactsDoc, opts: GateOpts) => {
  const problems: string[] = []
  // # Andrew HD reads ~182 words/min (measured on the first long video, 2026-10-24) → 8–10 min ≈ 1,450–1,850 words
  const min = opts.minWords ?? 1450, max = opts.maxWords ?? 1850
  const sents = allSentences(script)
  const ids = new Set<string>()
  for (const s of sents) {
    if (ids.has(s.id)) problems.push(`duplicate sentence id "${s.id}"`)
    ids.add(s.id)
  }

  // # length
  const words = sents.reduce((n, s) => n + countWords(s.text), 0)
  if (words < min || words > max) problems.push(`script has ${words} words; needs ${min}–${max} for ${opts.label ?? 'an 8–10 min video'}`)

  // # identity: thesis, area, format
  if (countWords(script.thesis ?? '') < 6) problems.push('thesis missing or too thin — every video argues a clear point of view')
  if (!(AREAS as readonly string[]).includes(script.area)) problems.push(`unknown area "${script.area}" (areas: ${AREAS.join(', ')})`)
  if (!(FORMATS as readonly string[]).includes(script.format)) problems.push(`unknown format "${script.format}" (formats: ${FORMATS.join(', ')})`)

  // # 10-SECOND GATE (owner 2026-11-17, rule r111): the central question of the whole video must be spoken by ~10 s,
  // # so viewers know at once what they will find out. The writer marks that line with "central": true. Speaking time
  // # is estimated at 170 words/min, the voice's real pace INCLUDING pauses (measured on the 2026-11-17 Shorts hooks).
  const central = sents.findIndex((s) => s.central)
  if (central < 0) problems.push('10-second gate: mark the line that states the central question with "central": true')
  else {
    const spoken = sents.slice(0, central + 1).reduce((n, s) => n + countWords(s.text), 0)
    const secs = (spoken / CENTRAL_WPM) * 60
    const maxS = opts.centralMaxS ?? CENTRAL_MAX_S
    if (secs > maxS) problems.push(`10-second gate: the central question (${sents[central].id}) ends at ~${secs.toFixed(1)} s; it must be spoken by ${maxS} s, so tighten the opening`)
  }

  // # hook in the first three sentences (r103: personal line -> twist -> 'here is the secret')
  // # owner 2026-12-14 (ref9 model): a paradox hook "the harder you X, the harder Y" is a twist too
  if (!opts.ownerHook && !sents.slice(0, 3).some((s) => HOOK.test(s.text) || PARADOX.test(s.text))) problems.push('weak hook: the first three sentences need a question, a stake, a number or a twist (see learn rules r103/r104)')

  // # every number is sourced
  const factIds = new Set(facts.facts.map((f) => f.id))
  for (const s of sents) {
    if (NUMBER.test(s.text) && !(s.facts && s.facts.length)) problems.push(`${s.id}: number without a fact id ("${s.text.slice(0, 60)}")`)
    for (const f of s.facts ?? []) if (!factIds.has(f)) problems.push(`${s.id}: fact "${f}" not in facts.json`)
  }

  // # STORY, NOT LESSON (owner 2026-11-18, rules r120/r121, from week-1 YouTube + Facebook analytics):
  // #   viewers skip lesson-style videos, so titles must carry a twist (never a subject + "Explained" /
  // #   "Actually Works" / "vs"), and chapters must be story beats, never "Lesson 1" / "Step 2" / "Rule 3".
  // # owner 2026-12-19: a title the owner wrote himself (job ownerScript → ownerHook) is his call, so it is not regex-checked
  if (!opts.ownerHook) for (const re of LESSON_TITLE) if (re.test(script.title ?? '')) problems.push(`story not lesson: title "${script.title}" sounds like a lesson (${re.source}); title the twist instead (r121)`)
  for (const c of script.chapters) if (LESSON_CHAPTER.test(c.title ?? '')) problems.push(`story not lesson: chapter "${c.title}" is a lesson/step heading; make it a story beat (r120)`)
  for (const s of sents) for (const re of LESSON_LINE) if (re.test(s.text)) problems.push(`${s.id}: story not lesson: "${s.text.slice(0, 50)}" sounds like a teacher; tell what happened instead (r120)`)

  // # banned phrases + guardrails
  for (const s of sents) {
    const low = s.text.toLowerCase()
    for (const b of BANNED) if (low.includes(b)) problems.push(`${s.id}: banned phrase "${b}"`)
    for (const b of opts.banned ?? []) if (low.includes(b)) problems.push(`${s.id}: owner rule bans "${b}"`)
    for (const [re, why] of GUARDRAILS) if (re.test(s.text)) problems.push(`${s.id}: guardrail — ${why}`)
  }

  // # natural stress: word present, never consecutive, at most ~1 in 3 sentences
  let stressed = 0
  sents.forEach((s, i) => {
    if (!s.stress) return
    stressed++
    if (!new RegExp(`\\b${s.stress.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(s.text)) problems.push(`${s.id}: stress word "${s.stress}" is not in the sentence`)
    if (i > 0 && sents[i - 1].stress) problems.push(`${s.id}: stress in consecutive sentences (${sents[i - 1].id}, ${s.id})`)
  })
  if (stressed > Math.ceil(sents.length / 3)) problems.push(`too many stressed words (${stressed} in ${sents.length} sentences; max ~1 in 3)`)

  // # originality: no copying from sources (8-word overlap ≤ 2%, no 12-word run)
  if (opts.sources.length) {
    const scriptText = sents.map((s) => s.text).join(' ')
    const mine8 = ngrams(scriptText, 8)
    const src8 = new Set(opts.sources.flatMap((t) => [...ngrams(t, 8)]))
    const shared = [...mine8].filter((g) => src8.has(g)).length
    const src12 = new Set(opts.sources.flatMap((t) => [...ngrams(t, 12)]))
    const run12 = [...ngrams(scriptText, 12)].some((g) => src12.has(g))
    if (mine8.size && (shared / mine8.size > 0.02 || run12)) problems.push(`copied text: ${(100 * shared / mine8.size).toFixed(1)}% 8-word overlap with sources — rewrite in our own words`)
  }

  return { ok: problems.length === 0, problems, words }
}
