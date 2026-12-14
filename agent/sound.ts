// ============================================================
// SOUND — 3D Shorts sound design (spec §6c; owner 2026-12-12 "rich sound effects").
//   soundProblems  gate: physical action with no sfx, unknown cue, whoosh on a bare set change
//   planSound      beats → timed hits (cue on its word, variant rotation: a file never
//                  repeats within 8 s, ±2 dB gain, ±3 % rate) + ambience beds per run of beats
//   mixSound       ffmpeg graph: voice + beds (−24 dB) + hits by category → one wav
// Library: public/sfx/s3d/library.json (scripts/sfx-import.py).
// ============================================================
import { execFileSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'
import type { Beat } from './gates/beats'

export type Library = Record<string, { category: 'foley' | 'ui' | 'impact' | 'ambience' | string; files: string[]; license: string; source: string }>
export type SfxCue = { cue: string; word?: string; nth?: number; at?: number }
type Word = { w: string; s: number; e: number; sid: string }
export type Hit = { file: string; t: number; gainDb: number; rate: number; cue: string }
export type Bed = { file: string; from: number; to: number; gainDb: number }
export type SoundPlan = { hits: Hit[]; beds: Bed[] }

export const PHYSICAL = /\b(drop|slam|stamp|pay|hand|open|close|pour|break|fall|count|ring)\w*/i
export const NO_REPEAT_S = 8
export const BED_DB = -24
export const CAT_DB: Record<string, number> = { impact: -9, foley: -11, ui: -13 }
const CAMERA_SFX = /whoosh|swish|swoosh/i

const norm = (w: string) => w.toLowerCase().replace(/[^a-z0-9$%]/g, '')
const cuesOf = (b: Beat): string[] => [...(b.sfx ?? []).map((c) => c.cue), ...(b.moments ?? []).flatMap((m) => (m.sfx ? [m.sfx] : []))]

export function soundProblems(beats: Beat[], lib: Library): string[] {
  const problems: string[] = []
  beats.forEach((b, i) => {
    const cues = cuesOf(b)
    if (PHYSICAL.test(b.action) && !(b.sfx?.length)) problems.push(`${b.sid}: silent physical action "${b.action}" — give it an sfx cue`)
    for (const m of b.moments ?? []) if (PHYSICAL.test(m.action) && !m.sfx) problems.push(`${b.sid}: silent physical action in moment "${m.action}"`)
    for (const c of cues) if (!lib[c] || lib[c].category === 'ambience') problems.push(`${b.sid}: unknown sound cue "${c}"`)
    if (b.ambience && lib[b.ambience]?.category !== 'ambience') problems.push(`${b.sid}: unknown ambience "${b.ambience}"`)
    const setChange = i > 0 && beats[i - 1].set !== b.set
    if (setChange && !PHYSICAL.test(b.action) && cues.some((c) => CAMERA_SFX.test(c))) problems.push(`${b.sid}: whoosh on a set change with no physical action — no camera SFX`)
  })
  return problems
}

// # small seeded PRNG (mulberry32) so the same beats + seed give the same mix
const rng = (seed: number) => () => {
  seed |= 0; seed = (seed + 0x6d2b79f5) | 0
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}

const wordTime = (words: Word[], sid: string, word: string, nth = 1) => {
  const hits = words.filter((w) => w.sid === sid && norm(w.w) === norm(word))
  return hits[nth - 1]?.s
}

export function planSound(beats: Beat[], words: Word[], lib: Library, seed: number): SoundPlan {
  const r = rng(seed)
  const lastPlayed = new Map<string, number>()
  const span = (sid: string) => { const ws = words.filter((w) => w.sid === sid); return { s: ws[0]?.s ?? 0, e: ws[ws.length - 1]?.e ?? 0 } }
  const want: { cue: string; t: number }[] = []
  for (const b of beats) {
    const { s } = span(b.sid)
    for (const c of b.sfx ?? []) want.push({ cue: c.cue, t: c.word ? (wordTime(words, b.sid, c.word, c.nth) ?? s) : s + (c.at ?? 0) })
    for (const m of b.moments ?? []) if (m.sfx) want.push({ cue: m.sfx, t: wordTime(words, b.sid, m.word, m.nth) ?? s })
  }
  want.sort((a, b) => a.t - b.t)
  const hits: Hit[] = []
  for (const w of want) {
    const e = lib[w.cue]
    if (!e) continue
    const fresh = e.files.filter((f) => !(lastPlayed.has(f) && w.t - lastPlayed.get(f)! < NO_REPEAT_S))
    const pool = fresh.length ? fresh : [...e.files].sort((a, b) => (lastPlayed.get(a) ?? -1e9) - (lastPlayed.get(b) ?? -1e9)).slice(0, 1)
    const file = pool[Math.floor(r() * pool.length)]
    // # the same file twice on one moment just doubles its volume (+6 dB): keep one (different takes still layer)
    if (hits.some((h) => h.file === file && Math.abs(h.t - w.t) < 0.05)) continue
    lastPlayed.set(file, w.t)
    hits.push({ file, cue: w.cue, t: +w.t.toFixed(3), gainDb: +((CAT_DB[e.category] ?? -12) + (r() * 4 - 2)).toFixed(2), rate: +(0.97 + r() * 0.06).toFixed(4) })
  }
  // # beds: one per run of beats sharing an ambience, overlapping 0.8 s at each change
  const beds: Bed[] = []
  for (let i = 0; i < beats.length; i++) {
    const a = beats[i].ambience
    if (!a || !lib[a]) continue
    let j = i
    while (j + 1 < beats.length && beats[j + 1].ambience === a) j++
    const files = lib[a].files
    beds.push({ file: files[Math.floor(r() * files.length)], from: Math.max(0, span(beats[i].sid).s - (i ? 0.4 : 0)), to: j < beats.length - 1 ? span(beats[j + 1].sid).s + 0.4 : span(beats[j].sid).e + 1.2 /* # runs on to the next line, no hole in a pause */, gainDb: BED_DB })
    i = j
  }
  return { hits, beds }
}

// # one ffmpeg run: voice (padded to `durationS`) + looped beds with 0.8 s fades + hits (rate, gain, delay)
export function mixSound(plan: SoundPlan, voiceWav: string, durationS: number, outWav: string, publicDir = 'public') {
  const inputs: string[] = ['-i', voiceWav]
  const parts: string[] = [`[0:a]aresample=48000,aformat=channel_layouts=mono,apad=whole_dur=${durationS}[v]`]
  const labels = ['[v]']
  plan.beds.forEach((b, i) => {
    inputs.push('-stream_loop', '-1', '-i', `${publicDir}/${b.file}`)
    const len = Math.max(0.1, b.to - b.from), k = inputs.filter((x) => x === '-i').length - 1
    parts.push(`[${k}:a]aresample=48000,aformat=channel_layouts=mono,atrim=0:${len.toFixed(3)},afade=t=in:d=0.8,afade=t=out:st=${Math.max(0, len - 0.8).toFixed(3)}:d=0.8,volume=${b.gainDb}dB,adelay=${Math.round(b.from * 1000)}:all=1[b${i}]`)
    labels.push(`[b${i}]`)
  })
  plan.hits.forEach((h, i) => {
    inputs.push('-i', `${publicDir}/${h.file}`)
    const k = inputs.filter((x) => x === '-i').length - 1
    parts.push(`[${k}:a]aformat=channel_layouts=mono,asetrate=${Math.round(48000 * h.rate)},aresample=48000,volume=${h.gainDb}dB,adelay=${Math.round(h.t * 1000)}:all=1[h${i}]`)
    labels.push(`[h${i}]`)
  })
  parts.push(`${labels.join('')}amix=inputs=${labels.length}:duration=first:normalize=0[out]`)
  const script = `${outWav}.filter.txt`
  writeFileSync(script, parts.join(';\n'))
  execFileSync('ffmpeg', ['-v', 'error', '-y', ...inputs, '-/filter_complex', script, '-map', '[out]', '-ar', '48000', '-c:a', 'pcm_s24le', outWav])
}
