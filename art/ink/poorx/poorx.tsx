// ============================================================
// INK SHORT — "Why Being Poor Is Expensive" (script pasted by the owner 2026-12-22, used word for word; no CTA)
// Job: temp/jobs/20261222-1958_why-being-poor-is-expensive · sets.tsx (places + props) · a.tsx (s1–s13) · b.tsx (s14–s25)
// ============================================================
import DATA from './data.json'
import { makeInkReel, type InkShot } from '../Reel'
import { W, at } from './cue'
import * as A from './a'
import * as B from './b'
export const POORX_FRAMES = DATA.frames
const SHOTS: [number, InkShot][] = [
  [0, A.S1], [at('s2'), A.S2a], [at('s2', 'less') - 6, A.S2b], [at('s3'), A.S3], [at('s4'), A.S4a], [at('s4', 'while'), A.S4b], [at('s5'), A.S5], [at('s6'), A.S6], [at('s7'), A.S7],
  [at('s8'), A.S8], [at('s9'), A.S9], [at('s10'), A.S10], [at('s11'), A.S11], [at('s12'), A.S12a], [at('s12', 'someone'), A.S12b], [at('s13'), A.S13a], [at('s13', 'might'), A.S13b], [at('s13', 'meaning'), A.S13c],
  [at('s14'), B.S14], [at('s15'), B.S15a], [at('s15', 'and'), B.S15b], [at('s15', 'you', 2), B.S15c], [at('s16'), B.S16a], [at('s16', 'can'), B.S16b], [at('s17'), B.S17], [at('s18'), B.S18], [at('s19'), B.S19], [at('s20'), B.S20],
  [at('s21'), B.S21], [at('s22'), B.S22], [at('s23'), B.S23], [at('s24'), B.S24], [at('s25'), B.S25a], [at('s25', 'before'), B.S25b],
]
type Sfx = [number, string, number]
const on = (sid: string, w: string, name: string, v: number, d = 0, nth = 1): Sfx => [at(sid, w, nth) + d, name, v]
const SFX: Sfx[] = [
  ...[0, 4, 8, 12, 16].map((d) => on('s1', 'poor', 'tick', 0.22, d)), on('s1', 'expensive', 'impact', 0.45), on('s2', 'cruel', 'flutter', 0.3), on('s2', 'part', 'flutter', 0.25), on('s2', 'less', 'whoosh', 0.3), on('s2', 'more', 'riser', 0.25), on('s2', 'paying', 'thud', 0.5),
  on('s3', 'imagine', 'pop', 0.3), on('s3', 'two', 'pop', 0.3), ...[0, 6, 12, 18].map((d) => on('s3', 'need', 'softpop', 0.3, d)), on('s3', 'same', 'thud', 0.45), on('s4', 'one', 'click', 0.35), on('s4', 'money', 'chime', 0.35), on('s4', 'while', 'swish', 0.3), on('s4', 'paycheck', 'thump', 0.4), on('s4', 'paycheck', 'thump', 0.4, 0, 2),
  on('s5', 'surprisingly', 'swish', 0.3), on('s5', 'pay', 'pop', 0.35), on('s5', 'almost', 'pop', 0.35), on('s5', 'everything', 'impact', 0.4), on('s6', 'why', 'riser', 0.3), on('s7', "let's", 'whoosh', 0.3), on('s7', 'bulk', 'thud', 0.5),
  on('s8', 'someone', 'swish', 0.3), on('s8', 'larger', 'thud', 0.45, 3), on('s8', 'lower', 'ding', 0.4), on('s9', 'but', 'swish', 0.3), on('s9', 'struggling', 'flutter', 0.35), on('s9', 'only', 'impact', 0.35), on('s9', 'smaller', 'pop', 0.35),
  ...[0, 6, 12, 18, 24, 30, 36, 42].map((d) => on('s10', 'you', 'tick', 0.22, d)), on('s10', 'same', 'pop', 0.35), on('s10', 'time', 'cash', 0.35, 8), on('s11', 'then', 'swish', 0.3), on('s11', 'credit', 'glitch', 0.3), on('s11', 'credit', 'chime', 0.3, 8),
  on('s12', 'unexpected', 'crack', 0.45), on('s12', 'unexpected', 'impact', 0.4, 2), on('s12', 'someone', 'swish', 0.3), on('s12', 'pay', 'cash', 0.35), on('s12', 'immediately', 'thud', 0.5), on('s13', 'but', 'whoosh', 0.3), on('s13', 'without', 'flutter', 0.35), on('s13', 'might', 'swish', 0.3), on('s13', 'rely', 'pop', 0.3), on('s13', 'high-interest', 'impact', 0.42), on('s13', 'meaning', 'swish', 0.3), on('s13', 'extra', 'tick', 0.3), on('s13', 'extra', 'impact', 0.42, 10), on('s13', 'because', 'thud', 0.45),
  on('s14', 'and', 'whoosh', 0.35), on('s14', 'stop', 'thump', 0.35), on('s15', 'breaks', 'crack', 0.45), on('s15', 'breaks', 'impact', 0.42), on('s15', 'and', 'swish', 0.3), on('s15', 'afford', 'flutter', 0.35), on('s15', 'delay', 'pop', 0.3), on('s15', 'delay', 'flutter', 0.3, 9), on('s15', 'delay', 'flutter', 0.3, 18),
  on('s16', 'eventually', 'riser', 0.3), on('s16', 'small', 'pop', 0.35), on('s16', 'can', 'swish', 0.3), on('s16', 'bigger', 'crack', 0.4), on('s16', 'bigger', 'thud', 0.5, 11), on('s16', 'expensive', 'impact', 0.48), on('s17', 'this', 'whoosh', 0.35), on('s17', 'vicious', 'riser', 0.3),
  on('s18', 'you', 'swish', 0.3), on('s18', 'money', 'thud', 0.45, 6), ...[0, 7, 14].map((d) => on('s18', 'cheaper', 'pop', 0.3, d)), on('s19', 'so', 'swish', 0.3), on('s19', 'expensive', 'coin', 0.35), on('s19', 'short-term', 'coin', 0.35), on('s19', 'choices', 'coin', 0.35),
  on('s20', 'and', 'whoosh', 0.3), on('s20', 'costs', 'coin', 0.32), on('s20', 'costs', 'coin', 0.28, 12), on('s20', 'harder', 'thump', 0.35), on('s20', 'save', 'coin', 0.28), on('s20', 'ahead', 'thud', 0.35), on('s21', 'economists', 'swish', 0.3), on('s21', 'call', 'tick', 0.3), on('s21', 'poverty', 'impact', 0.42), on('s21', 'premium', 'impact', 0.48),
  on('s22', 'so', 'swish', 0.3), on('s22', 'less', 'flutter', 0.35), on('s23', "it's", 'whoosh', 0.3), on('s23', 'fewer', 'thud', 0.48, 4), on('s23', 'financial', 'thud', 0.48, 4), on('s23', 'options', 'thud', 0.5, 4), on('s24', 'and', 'chime', 0.3), on('s24', 'biggest', 'chime', 0.35), on('s24', 'luxury', 'impact', 0.48),
  on('s25', "it's", 'swish', 0.3), on('s25', 'ability', 'thump', 0.3), on('s25', 'avoid', 'ding', 0.4), on('s25', 'expensive', 'thump', 0.25), on('s25', 'before', 'whoosh', 0.35), on('s25', 'happen', 'chime', 0.38, 8),
]
export const InkPoorx = makeInkReel({ frames: DATA.frames, voice: DATA.voice, words: W, sentences: DATA.sentences, shots: SHOTS, sfx: SFX, halftone: [at('s17')] })
