// ============================================================
// INK CAPTIONS FROM THE SCRIPT — turns script sentences (with light markup) + the
// voice's word timings into headline phrases, key words, digit numbers and chapters.
//
// Markup inside a sentence's text (the voice reads the plain words):
//   *word*  or  *two words*         → shown in red italic serif (the key word of the phrase)
//   [$2,000|two thousand dollars]   → the voice says "two thousand dollars", the caption shows "$2,000"
//   [*$2,000*|two thousand dollars] → both: a red digit number
//   " / "                            → force a phrase break here (otherwise breaks at , . ? ! and every ≤5 words)
// Each sentence may carry  chapter: "too much stuff"  → a new "// 05 — too much stuff" tag from that sentence.
// ============================================================
import type { Phrase, Tok, Word } from './Frame'

export type InkSentence = { id: string; text: string; chapter?: string }
type Unit = { show: string; spoken: string[]; key: boolean; brk: boolean }

// # the plain text the voice must read (markup removed): used for TTS + alignment
export const spokenText = (text: string) =>
  text.replace(/\[([^|\]]+)\|([^\]]+)\]/g, '$2').replace(/\*/g, '').replace(/\s\/\s/g, ' ').replace(/\s+/g, ' ').trim()

// # split one marked-up sentence into display units, each mapped to the spoken words it covers
const units = (text: string): Unit[] => {
  const out: Unit[] = []
  const re = /\[([^|\]]+)\|([^\]]+)\]|\*([^*]+)\*|(\s\/\s)|(\S+)/g
  let m: RegExpExecArray | null
  while ((m = re.exec(text))) {
    if (m[4]) { if (out.length) out[out.length - 1].brk = true; continue }
    if (m[1]) {
      const key = m[1].startsWith('*')
      const show = m[1].replace(/\*/g, '')
      // # trailing punctuation written after the ] belongs to the number ("[$100|a hundred dollars],")
      const tail = text.slice(re.lastIndex).match(/^[,.?!;:]+/)?.[0] ?? ''
      if (tail) re.lastIndex += tail.length
      out.push({ show: show + tail, spoken: m[2].trim().split(/\s+/), key, brk: false })
      continue
    }
    if (m[3]) { m[3].trim().split(/\s+/).forEach((w) => out.push({ show: w, spoken: [w], key: true, brk: false })); continue }
    out.push({ show: m[5], spoken: [m[5]], key: false, brk: false })
  }
  return out
}
const ends = (s: string) => /[,.?!;:]$/.test(s)

// # build phrases: one card per clause; long clauses split into balanced chunks of ≤ maxWords
export const inkPhrases = (sentences: InkSentence[], words: Word[], maxWords = 5) => {
  let wi = 0
  const phrases: Phrase[] = []
  const chapters: [number, string][] = []
  for (const s of sentences) {
    const us = units(s.text)
    // # attach timings: each unit starts at the time of its first spoken word
    const timed = us.map((u) => {
      const first = words[wi], last = words[Math.min(words.length - 1, wi + u.spoken.length - 1)]
      wi += u.spoken.length
      return { ...u, s: first?.s ?? 0, e: last?.e ?? 0 }
    })
    if (s.chapter && timed.length) chapters.push([timed[0].s, s.chapter])
    // # clauses → chunks
    let clause: typeof timed = []
    const flush = () => {
      if (!clause.length) return
      const n = Math.ceil(clause.length / maxWords), size = Math.ceil(clause.length / n)
      for (let i = 0; i < clause.length; i += size) {
        const part = clause.slice(i, i + size)
        // # never leave a single dangling word as its own card when it can join the previous one
        if (part.length === 1 && i > 0 && phrases.length && clause.length > 1) {
          const prev = phrases[phrases.length - 1]
          prev.toks.push({ text: part[0].show, s: part[0].s, key: part[0].key }); prev.end = part[0].e; continue
        }
        phrases.push({ toks: part.map((u): Tok => ({ text: u.show, s: u.s, key: u.key })), s: part[0].s, end: part[part.length - 1].e })
      }
      clause = []
    }
    for (const u of timed) { clause.push(u); if (ends(u.show) || u.brk) flush() }
    flush()
  }
  return { phrases, chapters: chapters.length ? chapters : [[0, ''] as [number, string]] }
}

// # cue lookup for drawing code: frame where the n-th occurrence of a spoken word starts (case/punct-insensitive)
export const cueFinder = (words: Word[], fps = 30) => {
  const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9$']/g, '')
  return (word: string, nth = 1, after = 0) => {
    let k = 0
    for (const w of words) if (w.s * fps >= after && norm(w.t) === norm(word) && ++k === nth) return Math.round(w.s * fps)
    throw new Error(`cue "${word}" #${nth} not found`)
  }
}
