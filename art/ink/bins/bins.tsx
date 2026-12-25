// ============================================================
// INK SHORT — "The Stinky Bin Cheat Code" (script approved by the owner 2026-12-23)
// Job: temp/jobs/20261223-1813_the-stinky-bin-cheat-code · sets.tsx (street, bins, rig) · a.tsx (s1–s17) · b.tsx (s18–s33)
// ============================================================
import DATA from './data.json'
import { makeInkReel, type InkShot } from '../Reel'
import { W, at } from './cue'
import * as A from './a'
import * as B from './b'
export const BINS_FRAMES = DATA.frames
export const SHOTS: [number, InkShot][] = [
  [0, A.S1], [at('s2'), A.S2], [at('s3'), A.S3], [at('s4'), A.S4], [at('s5'), A.S5a], [at('s5', 'yells'), A.S5b], [at('s6'), A.S6], [at('s7'), A.S7], [at('s8'), A.S8a], [at('s8', 'and'), A.S8b],
  [at('s9'), A.S9], [at('s10'), A.S10], [at('s11'), A.S11], [at('s12'), A.S12], [at('s13'), A.S13], [at('s14'), A.S14], [at('s15'), A.S15], [at('s16'), A.S16], [at('s17'), A.S17],
  [at('s18'), B.S18], [at('s19'), B.S19], [at('s20'), B.S20], [at('s21'), B.S21], [at('s22'), B.S22], [at('s23'), B.S23], [at('s24'), B.S24], [at('s25'), B.S25], [at('s26'), B.S26], [at('s27'), B.S27],
  [at('s28'), B.S28], [at('s29'), B.S29], [at('s30'), B.S30], [at('s31'), B.S31], [at('s32'), B.S32a], [at('s32', "didn't"), B.S32b], [at('s33'), B.S33],
]
type Sfx = [number, string, number]
const on = (sid: string, w: string, name: string, v: number, d = 0, nth = 1): Sfx => [at(sid, w, nth) + d, name, v]
const run = (sid: string, w: string, name: string, v: number, n: number, gap: number, d = 0): Sfx[] => Array.from({ length: n }, (_, i) => on(sid, w, name, v, d + i * gap))
const SFX: Sfx[] = [
  on('s1', 'twenty', 'cash', 0.34), on('s1', 'most', 'riser', 0.26), on('s1', 'disgusting', 'impact', 0.42), ...run('s1', 'disgusting', 'flutter', 0.26, 3, 11, 4), on('s2', 'yes', 'pop', 0.42), on('s2', 'yes', 'ding', 0.25, 3),
  on('s3', "it's", 'swish', 0.3), ...run('s3', 'washing', 'softpop', 0.2, 6, 7), on('s4', 'green', 'whoosh', 0.3), on('s4', 'moving', 'thump', 0.45), on('s4', 'moving', 'pop', 0.34, 4), on('s4', 'moving', 'pop', 0.3, 8),
  on('s5', 'he', 'swish', 0.28), on('s5', 'hey', 'impact', 0.36), on('s5', 'mine', 'pop', 0.36), on('s5', 'mine', 'thud', 0.3, 6), on('s6', 'wet', 'softpop', 0.34), on('s6', 'wet', 'softpop', 0.26, 7), on('s6', 'smell', 'flutter', 0.36), on('s7', 'so', 'whoosh', 0.32),
  on('s8', 'ten', 'chime', 0.34), on('s8', 'twenty', 'cash', 0.42), on('s8', 'look', 'whoosh', 0.32), on('s9', 'forty', 'impact', 0.45), on('s10', 'eighty', 'impact', 0.45), ...run('s10', 'eighty', 'tick', 0.24, 8, 3, 3), on('s11', 'nobody', 'flutter', 0.38), on('s11', 'any', 'flutter', 0.32),
  on('s12', 'pressure', 'thud', 0.5), on('s12', 'trailer', 'thud', 0.55), on('s12', 'tank', 'thud', 0.55), on('s12', 'dirty', 'softpop', 0.34), on('s13', 'five', 'impact', 0.5), ...run('s13', 'five', 'flutter', 0.24, 5, 10, 8), on('s13', 'everything', 'coin', 0.4),
  ...run('s14', 'you', 'thump', 0.34, 2, 5, 7), on('s14', 'every', 'thump', 0.34), on('s14', 'most', 'click', 0.36), on('s14', 'people', 'thump', 0.34, 4), on('s14', 'same', 'thump', 0.32), on('s15', 'no', 'pop', 0.36), on('s15', 'myself', 'pop', 0.3), on('s15', 'myself', 'thud', 0.55, 13),
  on('s16', 'by', 'swish', 0.28), ...run('s16', 'three', 'click', 0.45, 3, 5), on('s17', 'you', 'whoosh', 0.24), on('s17', 'big', 'thump', 0.42),
  on('s18', 'then', 'flutter', 0.42), on('s18', 'july', 'impact', 0.42), on('s19', "it's", 'riser', 0.34), on('s19', 'ninety-five', 'impact', 0.42), on('s19', 'whole', 'whoosh', 0.3), on('s19', 'smell', 'flutter', 0.36),
  ...run('s20', 'rings', 'ding', 0.4, 3, 4), ...run('s21', 'then', 'ding', 0.34, 5, 5), on('s22', 'nobody', 'thud', 0.42), on('s22', 'nobody', 'thud', 0.38, 5), on('s22', 'nobody', 'thud', 0.38, 10), on('s23', 'by', 'swish', 0.28), ...run('s23', 'by', 'softpop', 0.2, 10, 4, 4), on('s23', 'thirty', 'impact', 0.42), on('s23', 'thirty', 'cash', 0.46, 0, 2),
  on('s24', 'and', 'chime', 0.28), on('s24', 'coming', 'pop', 0.38), ...run('s25', 'a', 'tick', 0.32, 7, 8, 3), on('s25', 'dirty', 'impact', 0.42), on('s25', 'again', 'flutter', 0.34), on('s26', 'next', 'whoosh', 0.28), on('s26', 'next', 'cash', 0.36, 5), on('s26', 'month', 'whoosh', 0.26, -5, 2), on('s26', 'month', 'cash', 0.38, 5, 2),
  on('s27', 'you', 'whoosh', 0.36), on('s27', 'one', 'whoosh', 0.32), ...run('s28', 'calls', 'ding', 0.34, 2, 5), on('s29', 'two', 'impact', 0.46), ...run('s29', 'two', 'tick', 0.2, 6, 4, 4), on('s29', 'every', 'riser', 0.24), ...run('s29', 'every', 'softpop', 0.24, 5, 4),
  on('s30', 'congrats', 'chime', 0.5), on('s30', 'congrats', 'pop', 0.42), on('s31', 'three', 'impact', 0.44), on('s31', 'brings', 'riser', 0.32), on('s31', 'nine', 'impact', 0.55), on('s31', 'nine', 'cash', 0.5, 4), on('s31', 'month', 'coin', 0.34),
  on('s32', 'and', 'swish', 0.28), on('s32', 'neighbor', 'pop', 0.28), on('s32', 'touch', 'whoosh', 0.28), on('s32', 'trash', 'pop', 0.42, -4), on('s33', 'follow', 'whoosh', 0.34), on('s33', 'business', 'chime', 0.32),
]
SFX.sort((p, q) => p[0] - q[0])
export const InkBins = makeInkReel({ frames: DATA.frames, voice: DATA.voice, words: W, sentences: DATA.sentences, shots: SHOTS, sfx: SFX, halftone: [at('s18')] })
