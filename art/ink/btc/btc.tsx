// ============================================================
// INK SHORT — "How Bitcoin Went From Almost Worthless to a Global Asset" (owner's own script 2026-12-26)
// Job: temp/jobs/20261226-0141_how-bitcoin-went-from-almost-worthless-to-a-global-asset · sets.tsx (Coin City) · a.tsx (s1–s12) · b.tsx (s13–s28)
// ============================================================
import DATA from './data.json'
import { makeInkReel, type InkShot } from '../Reel'
import { W, at } from './cue'
import * as A from './a'
import * as B from './b'
export const BTC_FRAMES = DATA.frames
export const SHOTS: [number, InkShot][] = [
  [0, A.S1a], [at('s1', 'for'), A.S1b], [at('s1', 'only'), A.S1c], [at('s1', 'years'), A.S1d], [at('s2'), A.S2], [at('s3'), A.S3a], [at('s3', 'become'), A.S3b],
  [at('s4'), A.S4a], [at('s4', 'when'), A.S4b], [at('s4', 'introduced'), A.S4c], [at('s5'), A.S5], [at('s6'), A.S6a], [at('s6', 'that'), A.S6b], [at('s6', 'without'), A.S6c],
  [at('s7'), A.S7a], [at('s7', 'but'), A.S7b], [at('s8'), A.S8a], [at('s8', 'little'), A.S8b], [at('s8', 'and'), A.S8c],
  [at('s9'), A.S9], [at('s10'), A.S10a], [at('s10', 'exchanged'), A.S10b], [at('s10', 'for'), A.S10c], [at('s10', 'worth'), A.S10d], [at('s11'), A.S11], [at('s12'), A.S12a], [at('s12', 'to'), A.S12b], [at('s12', 'giving'), A.S12c],
  [at('s13'), B.S13], [at('s14'), B.S14], [at('s15'), B.S15], [at('s16'), B.S16a], [at('s16', 'and'), B.S16b], [at('s17'), B.S17], [at('s18'), B.S18a], [at('s18', 'twenty'), B.S18b], [at('s18', 'creating'), B.S18c],
  [at('s19'), B.S19], [at('s20'), B.S20a], [at('s20', 'while'), B.S20b], [at('s20', 'began'), B.S20c], [at('s21'), B.S21a], [at('s21', 'an'), B.S21b], [at('s22'), B.S22a], [at('s22', 'while'), B.S22b],
  [at('s23'), B.S23a], [at('s23', 'approved'), B.S23b], [at('s23', 'bringing'), B.S23c], [at('s24'), B.S24], [at('s25'), B.S25a], [at('s25', 'doesnt'), B.S25b], [at('s26'), B.S26a], [at('s26', 'people'), B.S26b],
  [at('s27'), B.S27a], [at('s27', 'or'), B.S27b], [at('s28'), B.S28a], [at('s28', 'for'), B.S28b],
]
type Sfx = [number, string, number]
const on = (sid: string, w: string | undefined, name: string, v: number, d = 0): Sfx => [Math.max(0, at(sid, w) + d), name, v]
// # owner 2026-12-26 "too many sound effects": one soft sound per big moment, about one every 3 seconds, silence between
const SFX: Sfx[] = [
  on('s1', 'nothing', 'coin', 0.28), on('s1', 'thousands', 'impact', 0.36), on('s1', 'thousands', 'cash', 0.32, 4), on('s2', 'bitcoins', 'chime', 0.28), on('s3', 'become', 'whoosh', 0.26),
  on('s4', 'two', 'thud', 0.34), on('s4', 'introduced', 'swish', 0.26), on('s5', 'idea', 'ding', 0.3), on('s6', 'send', 'whoosh', 0.28), on('s6', 'banks', 'crack', 0.3, 3),
  on('s7', 'launched', 'whoosh', 0.36), on('s7', 'nobody', 'thump', 0.3), on('s8', 'little', 'softpop', 0.28), on('s8', 'and', 'thud', 0.28, 10), on('s9', 'may', 'pop', 0.3),
  on('s10', 'ten', 'impact', 0.36), on('s10', 'two', 'pop', 0.32), on('s10', 'forty', 'cash', 0.34), on('s12', 'goods', 'ding', 0.24), on('s12', 'price', 'pop', 0.3),
  on('s13', undefined, 'thud', 0.34), on('s15', 'demand', 'pop', 0.32), on('s16', 'and', 'coin', 0.26), on('s17', 'limited', 'thud', 0.34), on('s18', undefined, 'whoosh', 0.24), on('s18', 'million', 'impact', 0.4),
  on('s19', 'adoption', 'pop', 0.32), on('s20', 'buy', 'click', 0.42), on('s20', 'buy', 'chime', 0.26, 5), on('s21', 'beyond', 'crack', 0.46), on('s22', 'digital', 'chime', 0.28), on('s22', 'alternative', 'whoosh', 0.28),
  on('s23', 'approved', 'impact', 0.42, 9), on('s23', 'mainstream', 'ding', 0.32), on('s24', 'interesting', 'swish', 0.26), on('s25', 'value', 'thud', 0.38), on('s26', 'pay', 'chime', 0.3), on('s27', 'revolution', 'pop', 0.3), on('s27', 'bets', 'thud', 0.32),
  on('s28', 'capitalcode', 'pop', 0.32), on('s28', 'insights', 'chime', 0.26),
]
SFX.sort((p, q) => p[0] - q[0])
export const InkBtc = makeInkReel({ frames: DATA.frames, voice: DATA.voice, words: W, sentences: DATA.sentences, shots: SHOTS, sfx: SFX, halftone: [at('s13')] })
