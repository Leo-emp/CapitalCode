// ============================================================
// INK SHORT — "The Sauna on Wheels Cheat Code" (script approved by the owner 2026-12-25)
// Job: temp/jobs/20261225-2226_the-sauna-on-wheels-cheat-code · sets.tsx (snow world, sauna, lodge) · a.tsx (s1–s22) · b.tsx (s23–s45)
// ============================================================
import DATA from './data.json'
import { makeInkReel, type InkShot } from '../Reel'
import { W, at } from './cue'
import * as A from './a'
import * as B from './b'
export const SAUNA_FRAMES = DATA.frames
export const SHOTS: [number, InkShot][] = [
  [0, A.S1a], [at('s1', 'to'), A.S1b], [at('s2'), A.S2], [at('s3'), A.S3a], [at('s3', 'just'), A.S3b], [at('s4'), A.S4a], [at('s4', 'and'), A.S4b], [at('s5'), A.S5], [at('s6'), A.S6a], [at('s6', 'and'), A.S6b],
  [at('s7'), A.S7a], [at('s7', 'your'), A.S7b], [at('s8'), A.S8], [at('s9'), A.S9], [at('s10'), A.S10], [at('s11'), A.S11], [at('s12'), A.S12], [at('s13'), A.S13], [at('s14'), A.S14a], [at('s14', 'so'), A.S14b],
  [at('s15'), A.S15], [at('s16'), A.S16], [at('s17'), A.S17], [at('s18'), A.S18a], [at('s18', 'and'), A.S18b], [at('s19'), A.S19], [at('s20'), A.S20], [at('s21'), A.S21], [at('s22'), A.S22],
  [at('s23'), B.S23a], [at('s23', 'and'), B.S23b], [at('s24'), B.S24], [at('s25'), B.S25a], [at('s25', 'and'), B.S25b], [at('s26'), B.S26], [at('s27'), B.S27], [at('s28'), B.S28], [at('s29'), B.S29], [at('s30'), B.S30],
  [at('s31'), B.S31], [at('s32'), B.S32a], [at('s32', 'and'), B.S32b], [at('s33'), B.S33], [at('s34'), B.S34a], [at('s34', 'monday'), B.S34b], [at('s35'), B.S35], [at('s36'), B.S36], [at('s37'), B.S37],
  [at('s38'), B.S38], [at('s39'), B.S39], [at('s40'), B.S40], [at('s41'), B.S41], [at('s42'), B.S42], [at('s43'), B.S43], [at('s44'), B.S44a], [at('s44', 'and'), B.S44b], [at('s45'), B.S45],
]
type Sfx = [number, string, number]
const on = (sid: string, w: string | undefined, name: string, v: number, d = 0): Sfx => [Math.max(0, at(sid, w) + d), name, v]
const run = (sid: string, w: string | undefined, name: string, v: number, n: number, gap: number, d = 0): Sfx[] => Array.from({ length: n }, (_, i) => on(sid, w, name, v, d + i * gap))
const SFX: Sfx[] = [
  on('s1', 'six', 'cash', 0.44), on('s1', 'six', 'impact', 0.4), on('s1', 'weekend', 'pop', 0.34), on('s1', 'to', 'whoosh', 0.34), on('s1', 'box', 'chime', 0.3), on('s2', 'bed', 'pop', 0.36, -6), on('s2', 'bed', 'thud', 0.42, 5), on('s2', 'tv', 'pop', 0.36, -6), on('s2', 'tv', 'thud', 0.42, 5), on('s2', 'toilet', 'pop', 0.36, -6), on('s2', 'toilet', 'thud', 0.42, 5),
  on('s3', 'and', 'riser', 0.28), ...run('s3', 'laughed', 'softpop', 0.3, 5, 6), ...run('s3', 'just', 'ding', 0.34, 3, 5), on('s3', 'book', 'pop', 0.4),
  on('s4', undefined, 'flutter', 0.36), on('s4', 'fifteen', 'cash', 0.42), on('s4', 'fifteen', 'impact', 0.4), on('s4', 'and', 'swish', 0.3), on('s4', 'better', 'chime', 0.34), on('s5', 'trailer', 'thud', 0.55), on('s5', 'wood', 'thud', 0.52), on('s5', 'stove', 'thud', 0.58), on('s5', 'stove', 'crack', 0.2, 2),
  ...run('s6', undefined, 'thump', 0.34, 7, 8, 3), on('s6', 'and', 'swish', 0.3), on('s6', 'anybody', 'flutter', 0.3), on('s7', 'open', 'riser', 0.3, -5), on('s7', 'open', 'whoosh', 0.38), on('s7', 'door', 'chime', 0.32), ...run('s7', 'your', 'tick', 0.24, 9, 7, 3), on('s7', 'twice', 'pop', 0.34), ...run('s8', undefined, 'softpop', 0.32, 5, 5),
  on('s9', 'savings', 'flutter', 0.38), on('s9', 'savings', 'coin', 0.3, 4), on('s9', 'hot', 'impact', 0.38), on('s10', 'sauna', 'whoosh', 0.34, -4), on('s10', 'rent', 'pop', 0.42), on('s11', 'photo', 'click', 0.6), ...run('s11', 'sends', 'ding', 0.28, 4, 7, 8), on('s11', 'sends', 'whoosh', 0.34),
  ...run('s12', undefined, 'tick', 0.32, 4, 14), on('s12', 'nobody', 'thump', 0.4), ...run('s13', undefined, 'tick', 0.36, 4, 14), on('s13', 'nobody', 'thump', 0.44), on('s14', undefined, 'swish', 0.24), on('s14', 'right', 'pop', 0.3), on('s14', 'sale', 'thud', 0.58), on('s14', 'sale', 'crack', 0.24, 2),
  on('s15', undefined, 'chime', 0.26), ...run('s15', 'knocks', 'thump', 0.6, 3, 8), on('s16', undefined, 'swish', 0.3), on('s16', 'ad', 'pop', 0.38), on('s17', 'buy', 'thud', 0.46), on('s18', undefined, 'swish', 0.28), on('s18', 'this', 'pop', 0.32), on('s18', "it's", 'whoosh', 0.34), on('s18', 'rent', 'pop', 0.42, -6), on('s18', 'rent', 'ding', 0.26),
  on('s19', undefined, 'riser', 0.4), ...run('s19', undefined, 'tick', 0.26, 9, 5, 2), on('s20', undefined, 'impact', 0.6), on('s20', undefined, 'cash', 0.44, 5), on('s21', 'yes', 'chime', 0.4), on('s21', 'yes', 'cash', 0.42, 4), on('s22', 'take', 'crack', 0.34), on('s22', 'take', 'whoosh', 0.44, 2),
  on('s23', undefined, 'whoosh', 0.38), on('s23', 'friday', 'pop', 0.38), on('s23', 'and', 'whoosh', 0.36), on('s23', 'sunday', 'pop', 0.38), on('s23', 'sunday', 'cash', 0.38, 5), on('s24', 'staff', 'thud', 0.42, 5), on('s24', 'kitchen', 'thud', 0.42, 5), on('s24', 'sheets', 'thud', 0.42, 5), ...(['staff', 'kitchen', 'sheets'].map((w) => on('s24', w, 'pop', 0.34, -6))),
  on('s25', 'love', 'chime', 0.36), on('s25', 'and', 'swish', 0.3), ...run('s25', 'all', 'pop', 0.34, 3, 5), on('s26', undefined, 'chime', 0.32), ...run('s26', 'every', 'thump', 0.3, 12, 5), on('s26', 'march', 'thud', 0.46), on('s27', 'problem', 'impact', 0.55), on('s27', 'problem', 'riser', 0.24, 4), on('s28', undefined, 'whoosh', 0.28), on('s28', 'tuesday', 'thud', 0.46),
  ...run('s29', undefined, 'click', 0.42, 4, 5, 8), on('s29', 'sits', 'whoosh', 0.34), on('s29', 'nothing', 'impact', 0.55), on('s30', undefined, 'swish', 0.26), on('s30', 'who', 'pop', 0.3), ...run('s30', 'guests', 'softpop', 0.32, 4, 4), on('s31', undefined, 'whoosh', 0.42), on('s31', 'ski', 'pop', 0.38),
  on('s32', 'broke', 'crack', 0.56), on('s32', 'broke', 'impact', 0.36), ...run('s32', 'complaining', 'pop', 0.38, 3, 6), ...run('s32', 'complaining', 'ding', 0.3, 3, 6, 3), on('s33', 'sauna', 'pop', 0.38), ...run('s33', 'one', 'tick', 0.38, 6, 4, -6), on('s33', 'hour', 'ding', 0.42), on('s34', 'thousand', 'impact', 0.55), on('s34', 'thousand', 'cash', 0.5, 4), on('s34', 'week', 'pop', 0.3),
  on('s34', 'monday', 'pop', 0.38), on('s34', 'monday', 'swish', 0.28), on('s34', 'thursday', 'pop', 0.38), on('s34', 'all', 'chime', 0.28), ...run('s35', 'weekdays', 'pop', 0.3, 4, 4, -14), on('s35', 'weekdays', 'cash', 0.38), on('s35', 'neighbors', 'whoosh', 0.42, -8), ...run('s35', 'weekends', 'pop', 0.32, 3, 4, -10), on('s35', 'weekends', 'cash', 0.4), ...run('s36', undefined, 'click', 0.45, 6, 3), on('s36', 'legal', 'impact', 0.5), on('s36', 'legal', 'chime', 0.36, 4),
  ...run('s37', undefined, 'thump', 0.34, 6, 6), on('s37', 'second', 'pop', 0.42), on('s37', 'third', 'pop', 0.44), on('s38', undefined, 'chime', 0.5), on('s38', undefined, 'flutter', 0.36, 4), on('s39', 'bring', 'riser', 0.42), on('s39', 'nineteen', 'impact', 0.62), on('s39', 'nineteen', 'cash', 0.54, 4), ...run('s39', 'nineteen', 'coin', 0.3, 4, 8, 12), on('s39', 'month', 'pop', 0.32),
  on('s40', undefined, 'swish', 0.28), ...run('s40', 'rings', 'ding', 0.46, 4, 4, -4), on('s41', 'book', 'pop', 0.32), on('s41', 'know', 'riser', 0.36), on('s42', undefined, 'whoosh', 0.4), on('s42', 'brother', 'impact', 0.55), on('s43', 'free', 'pop', 0.4, -14), on('s44', 'smile', 'chime', 0.36), on('s44', 'and', 'swish', 0.28), on('s44', 'six', 'impact', 0.65), on('s44', 'six', 'cash', 0.52, 5), on('s45', undefined, 'whoosh', 0.42), on('s45', 'business', 'pop', 0.4), on('s45', 'business', 'chime', 0.34, 3),
]
SFX.sort((p, q) => p[0] - q[0])
export const InkSauna = makeInkReel({ frames: DATA.frames, voice: DATA.voice, words: W, sentences: DATA.sentences, shots: SHOTS, sfx: SFX, halftone: [at('s4'), at('s40')] })
