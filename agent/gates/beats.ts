// ============================================================
// S3D BEAT SHEET GATE (3D Shorts studio, spec §6b, §7, §8 step 4)
// beats.json = one beat per script sentence: which set, what state it is in,
// what ACTS on screen, which camera move, which text overlays.
// Refuses: a sentence with no beat / two beats; an empty or repeated action;
// any stretch > 4 s where nothing changes; a number said but not shown;
// > 3 overlays in a beat; unknown camera moves; too many cuts.
// ============================================================
import { allSentences, type ScriptDoc, type TimedWord } from '../schema'

export type Overlay = { kind: 'hud' | 'label' | 'badge'; text: string }
// # a moment = a second action inside the same sentence, on a spoken word (nth occurrence, default 1)
export type Moment = { word: string; nth?: number; state?: string; action: string; sfx?: string }
export type Beat = {
  sid: string; set: string; state: string; action: string; cam: string
  overlays?: Overlay[]; moments?: Moment[]
  sfx?: { cue: string; word?: string; nth?: number; at?: number }[] // # sound cues (agent/sound.ts): on a word, or `at` s after the line starts
  ambience?: string                                               // # ambience bed for this line (library.json, category ambience)
}

export const CAMS = ['drift', 'dollyIn', 'orbit', 'craneUp', 'follow', 'chain', 'hold-change'] as const
export const MAX_HOLD = 4.0
export const MAX_OVERLAYS = 3
export const SECONDS_PER_CUT = 5

// ------------------------------------------------------------ numbers
const ONES: Record<string, number> = { zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19 }
const TENS: Record<string, number> = { twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90 }
const SCALES: Record<string, number> = { thousand: 1e3, million: 1e6, billion: 1e9 }
const MONEYISH = new Set(['dollar', 'dollars', 'bucks', 'percent', 'cents'])
const isNumWord = (w: string) => w in ONES || w in TENS || w === 'hundred' || w in SCALES

// # every meaningful number in a text, normalised ("$2,000" and "two thousand dollars" → "2000").
// # Small counts (≤ 10) are skipped unless they are money or a percent ("one house" is not a stat).
export function numbersIn(text: string): string[] {
  const out: string[] = []
  for (const m of text.matchAll(/(\$)?(\d[\d,]*(?:\.\d+)?)(%)?/g)) {
    const v = Number(m[2].replace(/,/g, ''))
    if (v > 10 || m[1] || m[3]) out.push(String(v))
  }
  const toks = text.toLowerCase().replace(/[^a-z\s-]/g, ' ').replace(/-/g, ' ').split(/\s+/).filter(Boolean)
  for (let i = 0; i < toks.length; i++) {
    if (!isNumWord(toks[i])) continue
    let total = 0, cur = 0, j = i
    while (j < toks.length && (isNumWord(toks[j]) || (toks[j] === 'and' && j + 1 < toks.length && isNumWord(toks[j + 1])))) {
      const w = toks[j]
      if (w in ONES) cur += ONES[w]
      else if (w in TENS) cur += TENS[w]
      else if (w === 'hundred') cur = (cur || 1) * 100
      else if (w in SCALES) { total += (cur || 1) * SCALES[w]; cur = 0 }
      j++
    }
    const v = total + cur
    if (v > 10 || MONEYISH.has(toks[j] ?? '')) out.push(String(v))
    i = j - 1
  }
  return out
}

// ------------------------------------------------------------ the gate
const norm = (w: string) => w.toLowerCase().replace(/[^a-z0-9']/g, '')

export function gateBeats(beats: Beat[], script: ScriptDoc, words: TimedWord[]): { ok: boolean; problems: string[] } {
  const problems: string[] = []
  const sents = allSentences(script)
  const ids = sents.map((s) => s.id)
  const seen = new Map<string, number>()
  for (const b of beats) seen.set(b.sid, (seen.get(b.sid) ?? 0) + 1)
  for (const id of ids) if (!seen.has(id)) problems.push(`${id}: no beat — every sentence needs something acting on screen`)
  for (const [id, n] of seen) {
    if (n > 1) problems.push(`${id}: ${n} beats — one beat per sentence (use moments for extra actions)`)
    if (!ids.includes(id)) problems.push(`${id}: beat for a sentence that is not in the script`)
  }
  const order = beats.map((b) => ids.indexOf(b.sid)).filter((i) => i >= 0)
  if (order.some((v, i) => i > 0 && v < order[i - 1])) problems.push('beats are not in script order')

  const wordsOf = (sid: string) => words.filter((w) => w.sid === sid)
  const changes: number[] = [] // # times when something on screen changes
  let prev: Beat | undefined
  let cuts = 0
  for (const b of beats) {
    const ws = wordsOf(b.sid)
    const s = sents.find((x) => x.id === b.sid)
    if (!b.action?.trim()) problems.push(`${b.sid}: empty action — say what moves or changes on screen`)
    else if (prev && b.action.trim() === prev.action.trim()) problems.push(`${b.sid}: same action as ${prev.sid} — every line needs its own action`)
    if (!(CAMS as readonly string[]).includes(b.cam)) problems.push(`${b.sid}: unknown camera move "${b.cam}" (use ${CAMS.join(', ')})`)
    if ((b.overlays?.length ?? 0) > MAX_OVERLAYS) problems.push(`${b.sid}: ${b.overlays!.length} overlays — at most ${MAX_OVERLAYS} text items at once`)
    if (s) {
      const shown = new Set(numbersIn([b.action, ...(b.overlays ?? []).map((o) => o.text), ...(b.moments ?? []).map((m) => m.action)].join(' ')))
      for (const n of numbersIn(s.text)) if (!shown.has(n)) problems.push(`${b.sid}: says ${n} but it is not on screen (overlay or action)`)
    }
    if (prev && b.set !== prev.set) cuts++
    if (ws.length) {
      changes.push(ws[0].s)
      for (const m of b.moments ?? []) {
        const hits = ws.filter((w) => norm(w.w) === norm(m.word))
        const hit = hits[(m.nth ?? 1) - 1]
        if (!hit) problems.push(`${b.sid}: moment word "${m.word}"${m.nth ? ` #${m.nth}` : ''} not found in the sentence`)
        else changes.push(hit.s)
      }
    }
    prev = b
  }
  // # hold check: gaps between changes (and to the end of the voice)
  changes.sort((a, b) => a - b)
  const end = words.length ? words[words.length - 1].e : 0
  for (let i = 0; i < changes.length; i++) {
    const next = i + 1 < changes.length ? changes[i + 1] : end
    if (next - changes[i] > MAX_HOLD + 1e-6) {
      const sid = words.find((w) => w.s >= changes[i])?.sid ?? '?'
      problems.push(`${sid}: nothing changes for ${(next - changes[i]).toFixed(1)} s (max ${MAX_HOLD} s) — add a moment`)
    }
  }
  const allowed = Math.max(1, Math.ceil(end / SECONDS_PER_CUT))
  if (cuts > allowed) problems.push(`${cuts} set changes in ${end.toFixed(0)} s — at most one per ${SECONDS_PER_CUT} s (${allowed}); stay in a set and change it instead`)
  return { ok: problems.length === 0, problems }
}
