// ============================================================
// VOICE — Azure Andrew HD per chapter (cached by content hash so a
// chapter is never paid for twice), word timings mapped to sentence
// ids by character offset, chapters joined with short pauses,
// natural stress (+3 dB on the few marked words), −14 LUFS.
// ============================================================
import { createHash } from 'node:crypto'
// # 48 kHz voice is part of the cache key (owner 2026-12-05), so a switch never reuses a 24 kHz take
import { VOICE_48K } from './azure'
import { existsSync, mkdirSync, renameSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { type Aligner, realign, snapToOnsets, speechOnsets } from './align'
import { concatWavs, duration, normalize, SLOW_LIMIT } from './audio'
import { readJson, writeJson } from './jobs'
import type { ScriptDoc, TimedWord } from './schema'

export const VOICE = 'en-US-Andrew:DragonHDLatestNeural'
// # OWNER 2026-12-02: calm number reading OFF by default ("too soft. just normal"); CC_CALM_NUMBERS=1 turns it on for one run
export const CALM_NUMBERS = process.env.CC_CALM_NUMBERS === '1'

// # A synthesiser writes `outWav` and returns word timings (seconds) with the
// # character offset of each word inside `text`
export type SynthWord = { w: string; s: number; e: number; offset: number }
export type Synth = (text: string, outWav: string, o?: { rate?: string }) => Promise<{ words: SynthWord[] }>

const norm = (w: string) => w.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9'$%.]/g, '')

// # ffmpeg volume expression: +db on each window with 30 ms ramps
export const stressFilter = (windows: { s: number; e: number }[], db = 3): string => {
  if (!windows.length) return ''
  const k = (10 ** (db / 20) - 1).toFixed(4)
  const terms = windows.map(({ s, e }) => `between(t,${+s.toFixed(3)},${+e.toFixed(3)})*min(1,min((t-${+s.toFixed(3)})/0.03,(${+e.toFixed(3)}-t)/0.03))`)
  return `volume='1+${k}*(${terms.join('+')})':eval=frame`
}

// # Aligner safety net (2026-11-17, milk Short): the listener sometimes loses its place and BUNCHES a run of words onto
// # one instant (10 words at 59.28–59.44 s while Azure had them spread over 57.1–59.5 s), which faked a 2.5 s pause and
// # would have popped every drawing at once. Any run of 3+ words starting within 0.12 s, or any word more than 1.2 s
// # from the synth's time, goes back to the synth's time (kept in order between its neighbours).
export const unbunch = (synth: TimedWord[], aligned: TimedWord[]) => {
  const n = aligned.length, bad = new Array(n).fill(false)
  for (let i = 0; i < n; i++) if (Math.abs(aligned[i].s - synth[i].s) > 1.2) bad[i] = true
  for (let i = 0; i + 2 < n; i++) {
    let j = i
    while (j + 1 < n && aligned[j + 1].s - aligned[i].s < 0.12) j++
    if (j - i >= 2) for (let k = i; k <= j; k++) bad[k] = true
  }
  const out = aligned.map((w, i) => (bad[i] ? { ...w, s: synth[i].s, e: synth[i].e } : w))
  for (let i = 1; i < n; i++) if (out[i].s < out[i - 1].s) out[i] = { ...out[i], s: out[i - 1].s, e: Math.max(out[i].e, out[i - 1].s) }
  return { words: out, fixed: bad.filter(Boolean).length }
}

export type VoiceResult ={ words: TimedWord[]; chapters: { file: string; duration: number }[]; duration: number }

// # align (optional): listens to the finished voice.wav and moves every word to when it is really heard
export const voiceJob = async (dir: string, opts: { synth: Synth; gap?: number; voice?: string; align?: Aligner }): Promise<VoiceResult> => {
  const gap = opts.gap ?? 0.6
  const script = readJson<ScriptDoc>(join(dir, 'script.json'))
  const vdir = join(dir, 'voice')
  mkdirSync(vdir, { recursive: true })

  const chapters: VoiceResult['chapters'] = []
  const all: TimedWord[] = []
  let t0 = 0
  for (const [ci, ch] of script.chapters.entries()) {
    // # chapter text + each sentence's character range
    let text = ''
    const ranges: { sid: string; a: number; b: number }[] = []
    for (const s of ch.sentences) {
      if (text) text += ' '
      ranges.push({ sid: s.id, a: text.length, b: text.length + s.text.length })
      text += s.text
    }
    // # a chapter's speaking rate (owner 2026-11-17: clear, unhurried hook) is part of the cache key
    const hash = createHash('sha256').update(`${opts.voice ?? VOICE}\n${VOICE_48K ? '48k\n' : ''}${CALM_NUMBERS ? 'calm-numbers-v1\n' : ''}${ch.rate ? `rate=${ch.rate}\n` : ''}${process.env.CC_VOICE_TEMP ? `temp=${process.env.CC_VOICE_TEMP}\n` : ''}${text}`).digest('hex').slice(0, 16)
    const wav = `ch_${ci}_${hash}.wav`, meta = join(vdir, `ch_${ci}_${hash}.json`)
    let words: SynthWord[]
    if (existsSync(join(vdir, wav)) && existsSync(meta)) words = readJson<{ words: SynthWord[] }>(meta).words
    else {
      // # temp name keeps a .wav extension so ffmpeg-based synths can infer the format
      const part = join(vdir, wav.replace(/\.wav$/, '.part.wav'))
      const r = await opts.synth(text, part, ch.rate ? { rate: ch.rate } : undefined)
      // # rename only after success, so a crash never leaves a "cached" half file
      renameSync(part, join(vdir, wav))
      writeJson(meta, { text, words: r.words })
      words = r.words
    }
    const d = duration(join(vdir, wav))
    // # 2026-11-17 guard: if Azure cut the audio short, the last words are timed at/after the end with no length.
    // # Refuse (and drop the bad cache) instead of shipping a voice that stops mid-sentence.
    const cut = words.filter((w) => w.s >= d - 0.05)
    if (cut.length) {
      rmSync(join(vdir, wav), { force: true }); rmSync(meta, { force: true })
      throw new Error(`voice: chapter ${ci} audio ends at ${d.toFixed(2)} s but ${cut.length} word(s) come after it ("${cut.map((w) => w.w).join(' ')}") — Azure cut it short; run voice again`)
    }
    chapters.push({ file: wav, duration: d })
    for (const w of words) {
      const r = ranges.find((x) => w.offset >= x.a && w.offset < x.b) ?? ranges.reduce((p, x) => (w.offset >= x.a ? x : p), ranges[0])
      all.push({ w: w.w, s: +(w.s + t0).toFixed(3), e: +(w.e + t0).toFixed(3), sid: r.sid })
    }
    t0 += d + (ci < script.chapters.length - 1 ? gap : 0)
  }

  // # every sentence must have voiced words (catches offset mismatches)
  for (const s of script.chapters.flatMap((c) => c.sentences))
    if (!all.some((w) => w.sid === s.id)) throw new Error(`voice: no words mapped to sentence ${s.id} — word offsets do not match the text`)

  // # join chapters, then stress + loudness in one pass
  const raw = join(vdir, 'raw.wav')
  concatWavs(chapters.map((c) => join(vdir, c.file)), gap, raw)
  const windows = script.chapters.flatMap((c) => c.sentences).filter((s) => s.stress).flatMap((s) => {
    const hit = all.find((w) => w.sid === s.id && norm(w.w) === norm(s.stress!))
    return hit ? [{ s: hit.s, e: hit.e }] : []
  })
  // # owner 2026-11-24: no stress boost and the slow limiter only (the old fast limiter made the voice sound hoarse)
  void windows
  // # OWNER 2026-12-11 (jacket Short): "make the voiceover -13LUFS" → CC_VOICE_LUFS overrides the −14 default for one run
  // # (accepts −20…−10 only; anything else falls back to −14 so a typo never blasts or buries the voice)
  const lufsEnv = Number(process.env.CC_VOICE_LUFS)
  const voiceLufs = Number.isFinite(lufsEnv) && lufsEnv >= -20 && lufsEnv <= -10 ? lufsEnv : -14
  // # CC_VOICE_FAST_LIMIT=1 (one run only): the 11-Nov limiter (alimiter 0.8, normalize's default) instead of SLOW_LIMIT
  // # CC_VOICE_CLEAN=1 (one run only, OWNER 2026-12-12 borrow Short): the slow limiter cracked "deliberately"; owner A/B'd
  // # "no processing, only made louder is on point" → plain gain to target + a near-transparent safety limiter (0.99)
  if (process.env.CC_VOICE_CLEAN === '1') normalize(raw, join(dir, 'voice.wav'), voiceLufs, '', 'alimiter=limit=0.99:level=false')
  else if (process.env.CC_VOICE_FAST_LIMIT === '1') normalize(raw, join(dir, 'voice.wav'), voiceLufs)
  else normalize(raw, join(dir, 'voice.wav'), voiceLufs, '', SLOW_LIMIT)
  // # Azure's word times drift (up to ~1 s early in lists of names) → re-time from the real audio;
  // # keep Azure's times only if the listener heard too little of the script to trust it
  let timed = all
  if (opts.align) {
    const r = realign(all, opts.align(join(dir, 'voice.wav')))
    if (r.matched >= all.length * 0.6) timed = snapToOnsets(r.words, speechOnsets(join(dir, 'voice.wav')))
    else console.log(`  align: only ${r.matched}/${all.length} words heard — keeping the synth's times`)
    if (timed !== all && timed.length === all.length) {
      const f = unbunch(all, timed)
      if (f.fixed) console.log(`  align: ${f.fixed} bunched/drifted word(s) put back on the synth's times`)
      timed = f.words
    }
  }
  writeJson(join(dir, 'words.json'), timed)
  return { words: timed, chapters, duration: duration(join(dir, 'voice.wav')) }
}
