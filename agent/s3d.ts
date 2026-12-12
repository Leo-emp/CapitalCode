// ============================================================
// 3D Shorts studio helpers (owner 2026-12-12) — pure/file work used by
// agent/commands/s3d.ts; kept apart from the CLI so tests can import them.
// ============================================================
import { copyFileSync, existsSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { isDone, loadJob, readJson, writeJson } from './jobs'
import { refuse } from './result'
import { gateBeats, type Beat } from './gates/beats'
import { soundProblems, type Library } from './sound'
import { allSentences, type ScriptDoc, type TimedWord } from './schema'

export const JOBS_ROOT = join('art', 's3d', 'jobs')
export const REF7_FRAMES = join('research', 'references', 'viral_short', 'owner_refs', 'ref7', 'frames')
export const REF7_VIDEO = join('research', 'references', 'viral_short', 'owner_refs', 'ref7', 'ref7.mp4')
export const FINAL_LUFS = -14
export const SFX_LIBRARY = join('public', 'sfx', 's3d', 'library.json')

// # frame ranges for a chunked render (inclusive ends)
export function chunkRanges(frames: number, size = 600): [number, number][] {
  const out: [number, number][] = []
  for (let a = 0; a < frames; a += size) out.push([a, Math.min(frames, a + size) - 1])
  return out
}

// # copy voice + words for the video's art (pure file work; `root` lets tests use a temp tree)
export function prepS3d(dir: string, name: string, root = '.') {
  if (!isDone(dir, 'voice')) refuse('run voice first')
  const script = readJson<ScriptDoc>(join(dir, 'script.json'))
  const words = readJson<TimedWord[]>(join(dir, 'words.json'))
  const pub = join(root, 'public', 's3d', name), art = join(root, JOBS_ROOT, name)
  mkdirSync(pub, { recursive: true }); mkdirSync(art, { recursive: true })
  copyFileSync(join(dir, 'voice.wav'), join(pub, 'voice.wav'))
  const frames = Math.ceil((words[words.length - 1].e + 1.2) * 30)
  const data = {
    job: dir, voice: `s3d/${name}/voice.wav`, frames,
    words: words.map((w) => ({ t: w.w, s: w.s, e: w.e, sid: w.sid })),
    sentences: allSentences(script).map((s) => ({ id: s.id, text: s.text })),
  }
  writeJson(join(art, 'data.json'), data)
  writeJson(join(dir, 'job.json'), { ...loadJob(dir), s3d: { name, prepared: new Date().toISOString() } })
  return data
}

export function beatsCheck(dir: string, lib = SFX_LIBRARY) {
  if (!existsSync(join(dir, 'beats.json'))) return { ok: false, problems: ['beats.json missing — write one beat per sentence'] }
  const beats = readJson<Beat[]>(join(dir, 'beats.json'))
  const r = gateBeats(beats, readJson<ScriptDoc>(join(dir, 'script.json')), readJson<TimedWord[]>(join(dir, 'words.json')))
  // # sound rules (spec §6c) whenever the library is there: physical actions are heard, cues exist, no camera whooshes
  const problems = existsSync(lib) ? [...r.problems, ...soundProblems(beats, readJson<Library>(lib))] : r.problems
  return { ok: problems.length === 0, problems }
}

