// ============================================================
// INK SHORT — "How Much Money Do You Actually Need to Retire?" (owner's own script 2026-12-26)
// Job: temp/jobs/20261226-0032_how-much-money-do-you-actually-need-to-retire · sets.tsx (honey farm) · a.tsx (s1–s10) · b.tsx (s11–s24)
// ============================================================
import DATA from './data.json'
import { makeInkReel, type InkShot } from '../Reel'
import { W, at } from './cue'
import * as A from './a'
import * as B from './b'
export const HONEY_FRAMES = DATA.frames
export const SHOTS: [number, InkShot][] = [
  [0, A.S1a], [at('s1', 'need'), A.S1b], [at('s2'), A.S2], [at('s3'), A.S3], [at('s4'), A.S4], [at('s5'), A.S5], [at('s6'), A.S6a], [at('s6', 'called'), A.S6b],
  [at('s7'), A.S7a], [at('s7', 'instead'), A.S7b], [at('s7', 'you'), A.S7c], [at('s7', 'made'), A.S7d], [at('s8'), A.S8a], [at('s8', 'withdraw'), A.S8b], [at('s8', 'in'), A.S8c], [at('s8', 'to'), A.S8d],
  [at('s9'), A.S9a], [at('s9', 'giving'), A.S9b], [at('s9', 'and'), A.S9c], [at('s10'), A.S10a], [at('s10', 'you'), A.S10b], [at('s10', 'to'), A.S10c],
  [at('s11'), B.S11a], [at('s11', 'two'), B.S11b], [at('s12'), B.S12], [at('s13'), B.S13a], [at('s13', 'you'), B.S13b], [at('s14'), B.S14a], [at('s14', 'equals'), B.S14b],
  [at('s15'), B.S15a], [at('s15', 'approximately'), B.S15b], [at('s15', 'to'), B.S15c], [at('s15', 'in'), B.S15d], [at('s16'), B.S16], [at('s17'), B.S17],
  [at('s18'), B.S18a], [at('s18', 'retirement'), B.S18b], [at('s18', 'how'), B.S18c], [at('s19'), B.S19a], [at('s19', 'to'), B.S19b], [at('s20'), B.S20a], [at('s20', 'may'), B.S20b], [at('s20', 'than'), B.S20c],
  [at('s21'), B.S21a], [at('s21', 'equals'), B.S21b], [at('s22'), B.S22a], [at('s22', 'just'), B.S22b], [at('s23'), B.S23a], [at('s23', 'that'), B.S23b], [at('s23', 'not'), B.S23c], [at('s24'), B.S24a], [at('s24', 'for'), B.S24b],
]
type Sfx = [number, string, number]
const on = (sid: string, w: string | undefined, name: string, v: number, d = 0): Sfx => [Math.max(0, at(sid, w) + d), name, v]
// # owner 2026-12-26 "too many sound effects" (v1 had 226): ONE soft sound per big moment only, no runs of clicks/pops, silence between
const SFX: Sfx[] = [
  on('s1', 'need', 'whoosh', 0.26), on('s2', undefined, 'cash', 0.32), on('s3', 'million', 'impact', 0.34), on('s5', 'much', 'whoosh', 0.28),
  on('s6', 'four', 'thud', 0.38), on('s7', 'salary', 'crack', 0.28, 4), on('s7', 'portfolio', 'pop', 0.3, -5),
  on('s8', 'retire', 'chime', 0.3, -4), on('s8', 'four', 'pop', 0.34), on('s9', 'invested', 'thud', 0.34), on('s9', 'grow', 'chime', 0.24), on('s10', 'inflation', 'impact', 0.3),
  on('s11', undefined, 'whoosh', 0.24), on('s11', 'two', 'pop', 0.34), on('s12', 'twenty', 'cash', 0.32), on('s13', 'twenty', 'impact', 0.34), on('s14', 'six', 'impact', 0.42), on('s14', 'six', 'cash', 0.38, 4),
  on('s15', 'six', 'ding', 0.26), on('s15', 'withdraw', 'swish', 0.24, -4), on('s16', undefined, 'whoosh', 0.24), on('s17', 'one', 'impact', 0.4), on('s18', 'make', 'crack', 0.3, 5), on('s19', 'need', 'pop', 0.32),
  on('s20', 'eight', 'cash', 0.34), on('s21', 'twenty', 'thud', 0.36), on('s21', 'number', 'chime', 0.32), on('s22', 'millionaire', 'thud', 0.32, 5), on('s23', 'choice', 'chime', 0.28), on('s23', 'necessity', 'crack', 0.38, 4),
  on('s24', 'capitalcode', 'pop', 0.32), on('s24', 'lessons', 'ding', 0.26),
]
SFX.sort((p, q) => p[0] - q[0])
export const InkHoney = makeInkReel({ frames: DATA.frames, voice: DATA.voice, words: W, sentences: DATA.sentences, shots: SHOTS, sfx: SFX, halftone: [at('s11')] })
