// # word-timed cues: at('s5', 'almost') = frame where that word of that sentence starts (throws when the word is not there)
import DATA from './data.json'
type Wd = { t: string; s: number; e: number; sid: string }
export const W = DATA.words as Wd[]
const n = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '')
export const at = (sid: string, word?: string, nth = 1): number => {
  const ws = W.filter((w) => w.sid === sid)
  const hit = word ? ws.filter((w) => n(w.t) === n(word))[nth - 1] : ws[0]
  if (!hit) throw new Error(`cue ${sid}:${word}#${nth} not found`)
  return Math.round(hit.s * 30)
}
