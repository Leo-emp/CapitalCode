// ============================================================
// Shot-per-phrase helper for the rr pieces (owner rule r165, 2026-12-19).
// A piece lists its cuts as [cue frame, shot id, camera start x/y/zoom, optional camera end x/y/zoom].
// shotOf() returns which shot is on screen and its camera: a calm, eased push from the start framing
// to the end framing over the shot's length (the next cut's cue), so every shot has its own frame and
// a gentle move — no dizzy swings (owner: calm camera, varied moves per shot).
// ============================================================
import { lerp, easeInOut, span } from '../kit'

export type CutDef<T extends string> = [at: number, id: T, x: number, y: number, z: number, x1?: number, y1?: number, z1?: number]

export const shotOf = <T extends string>(f: number, list: CutDef<T>[]) => {
  // # the last cut whose cue has passed (the first one covers anything before it)
  let i = 0
  for (let k = 0; k < list.length; k++) if (f >= list[k][0]) i = k
  const [a, id, x, y, z, x1 = x, y1 = y, z1 = z * 1.05] = list[i]
  // # the shot lasts until the next cut; the final shot gets ~4 s for its push
  const b = i + 1 < list.length ? list[i + 1][0] : a + 120
  const t = easeInOut(span(f, a, b))
  return { id, cam: { x: lerp(x, x1, t), y: lerp(y, y1, t), z: lerp(z, z1, t) } }
}
