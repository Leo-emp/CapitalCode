// ============================================================
// CLI: 3D Shorts studio (owner 2026-12-12, ref7 style — .claude/skills/capitalcode/s3d.md)
//   s3d-prep   <job> <name>             voice + timings → public/s3d/<name>/ + art/s3d/jobs/<name>/data.json
//   s3d-beats  <job>                    beat sheet gate (agent/gates/beats.ts)
//   s3d-stills <job> <CompId> f1 f2…    isolation gate → stills → compare.jpg beside ref7 frames
//   s3d-render <job> <CompId>           isolation gate → chunked silent render (retries) → concat →
//                                       sound mix (agent/sound.ts when present, else voice) → −14 LUFS → final.mp4
// The picture is rendered MUTED and the audio is mixed by ffmpeg: Remotion <Audio> left
// 3–4-frame gaps in the voice (Ink Short, 2026-12-12).
// ============================================================
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { execFileSync, spawnSync } from 'node:child_process'
import { join } from 'node:path'
import { register } from '../cli'
import { loadJob, markStep, readJson } from '../jobs'
import { beatsCheck, chunkRanges, FINAL_LUFS, JOBS_ROOT, prepS3d, REF7_FRAMES, REF7_VIDEO, SFX_LIBRARY } from '../s3d'
import { mixSound, planSound, type Library } from '../sound'
import type { Beat } from '../gates/beats'
import type { TimedWord } from '../schema'
import { refuse, result } from '../result'
import { checkIsolation } from '../gates/s3dIsolation'
import { duration, lufs, normalize, SLOW_LIMIT } from '../audio'

const nameOf = (dir: string) => (loadJob(dir) as { s3d?: { name?: string } }).s3d?.name ?? refuse('run s3d-prep first')
const isolate = (dir: string) => {
  const r = checkIsolation(JOBS_ROOT, nameOf(dir))
  if (!r.ok) refuse(`isolation: ${r.problems.join(' | ')}`)
}
const npx = process.platform === 'win32' ? 'npx.cmd' : 'npx'
const run = (args: string[]) => spawnSync(npx, args, { stdio: 'inherit', shell: process.platform === 'win32' }).status === 0
const bundle = (dir: string) => {
  const out = join(dir, 's3d_bundle')
  rmSync(out, { recursive: true, force: true })
  if (!run(['remotion', 'bundle', 'art/s3d/index.tsx', `--out-dir=${out}`, '--log=error'])) refuse('bundle failed')
  return out
}

// # motion meter (scripts/motion-meter.py): still windows vs 0.35 × ref7's median motion
const motionStill = (file: string, out: string) => {
  const r = JSON.parse(execFileSync('python', ['scripts/motion-meter.py', file, '--ref', REF7_VIDEO], { encoding: 'utf8', maxBuffer: 64 << 20 }))
  writeFileSync(out, JSON.stringify(r, null, 1))
  // # glitches (blank frames, one-frame flashes) count as problems too: an empty frame at a shot
  // # gap flashed in incomes3 v2 (2026-12-14) and passed every other gate
  const g = (r.glitches ?? []) as { frame: number; kind: string }[]
  if (g.length) refuse(`glitch frames (motion meter): ${g.slice(0, 12).map((x) => `f${x.frame} ${x.kind}`).join(', ')} — look at them, fix the cause, re-render that chunk`)
  return r.still as { from: number; to: number }[]
}

register('s3d-motion', 's3d-motion <job> [video]  — motion meter: lists any still 1 s stretches (default: <job>/final.mp4)', (a) => {
  const [dir, file] = a
  if (!dir) refuse('usage: s3d-motion <job> [video]')
  mkdirSync(join(dir, 'qa'), { recursive: true })
  const still = motionStill(file ?? join(dir, 'final.mp4'), join(dir, 'qa', 'motion.json'))
  if (still.length) refuse(`still stretches: ${still.map((x) => `${x.from}–${x.to} s`).join(', ')}`)
  result({ ok: true, report: join(dir, 'qa', 'motion.json') })
})

register('s3d-prep', 's3d-prep <job> <name>  — 3D Short: voice + timings → public/s3d/<name>/ + art/s3d/jobs/<name>/data.json', (a) => {
  const [dir, name] = a
  if (!dir || !name) refuse('usage: s3d-prep <job> <name>')
  const d = prepS3d(dir, name)
  result({ ok: true, data: join(JOBS_ROOT, name, 'data.json'), frames: d.frames, next: 'write beats.json, then s3d-beats' })
})

register('s3d-beats', 's3d-beats <job>  — beat sheet gate: an action per line, numbers on screen, nothing still > 4 s', (a) => {
  const [dir] = a
  if (!dir) refuse('usage: s3d-beats <job>')
  const r = beatsCheck(dir)
  if (!r.ok) refuse(r.problems.join('\n'))
  result({ ok: true })
})

register('s3d-sound', 's3d-sound <job> [seed]  — sound plan + mix (voice, beds, hits) → <job>/sound/plan.json + mix.wav', (a) => {
  const [dir, seedArg] = a
  if (!dir) refuse('usage: s3d-sound <job> [seed]')
  const r = beatsCheck(dir)
  if (!r.ok) refuse(r.problems.join('\n'))
  const name = nameOf(dir)
  const data = readJson<{ frames: number; voice: string }>(join(JOBS_ROOT, name, 'data.json'))
  const plan = planSound(readJson<Beat[]>(join(dir, 'beats.json')), readJson<TimedWord[]>(join(dir, 'words.json')), readJson<Library>(SFX_LIBRARY), Number(seedArg ?? 1))
  mkdirSync(join(dir, 'sound'), { recursive: true })
  writeFileSync(join(dir, 'sound', 'plan.json'), JSON.stringify(plan, null, 1))
  mixSound(plan, join('public', data.voice), data.frames / 30, join(dir, 'sound', 'mix.wav'))
  result({ ok: true, hits: plan.hits.length, beds: plan.beds.length, mix: join(dir, 'sound', 'mix.wav') })
})

register('s3d-stills', 's3d-stills <job> <CompId> <frame…> [--ref=i,j…]  — stills + compare.jpg beside ref7 frames', (a) => {
  const [dir, id, ...rest] = a
  const frames = rest.filter((x) => !x.startsWith('--')).map(Number)
  if (!dir || !id || !frames.length) refuse('usage: s3d-stills <job> <CompId> <frame…>')
  isolate(dir)
  const b = bundle(dir), out = join(dir, 's3d_stills')
  mkdirSync(out, { recursive: true })
  const files = frames.map((f) => {
    const file = join(out, `f_${String(f).padStart(5, '0')}.png`)
    if (!run(['remotion', 'still', b, id, file, `--frame=${f}`, '--gl=angle', '--log=error'])) refuse(`still ${f} failed`)
    return file
  })
  const refs = readdirSync(REF7_FRAMES).filter((f) => f.endsWith('.jpg')).sort()
  const pick = a.find((x) => x.startsWith('--ref='))?.slice(6).split(',').map(Number)
  const chosen = files.map((_, i) => join(REF7_FRAMES, refs[pick?.[i] ?? Math.round(((i + 0.5) / files.length) * (refs.length - 1))]))
  execFileSync('python', ['scripts/s3d-compare.py', join(out, 'compare.jpg'), ...files.flatMap((f, i) => [f, chosen[i]])], { stdio: 'inherit' })
  result({ ok: true, compare: join(out, 'compare.jpg'), stills: files })
})

register('s3d-render', 's3d-render <job> <CompId>  — chunked silent render, sound mix, −14 LUFS → final.mp4 + qa sheet', async (a) => {
  const [dir, id] = a
  if (!dir || !id) refuse('usage: s3d-render <job> <CompId>')
  isolate(dir)
  const name = nameOf(dir)
  const data = readJson<{ frames: number; voice: string }>(join(JOBS_ROOT, name, 'data.json'))
  const b = bundle(dir), cdir = join(dir, 's3d_chunks')
  mkdirSync(cdir, { recursive: true })
  const list: string[] = []
  // # low-memory laptop: S3D_CONCURRENCY (default 1) + S3D_CHUNK (default 300 frames)
  const conc = process.env.S3D_CONCURRENCY ?? '1'
  for (const [s, e] of chunkRanges(data.frames, Number(process.env.S3D_CHUNK ?? 300))) {
    const f = join(cdir, `c_${s}-${e}.mp4`)
    let ok = existsSync(f)
    for (let tryN = 1; !ok && tryN <= 3; tryN++) {
      ok = run(['remotion', 'render', b, id, f, `--frames=${s}-${e}`, '--gl=angle', `--concurrency=${conc}`, '--muted', '--log=error'])
      if (!ok) rmSync(f, { force: true })
    }
    if (!ok) refuse(`chunk ${s}-${e} failed 3 times — nothing stitched`)
    list.push(`file '${f.replace(/\\/g, '/').split('/').pop()}'`)
  }
  writeFileSync(join(cdir, 'concat.txt'), list.join('\n'))
  const raw = join(dir, 's3d_raw.mp4')
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', join(cdir, 'concat.txt'), '-c', 'copy', raw])
  // # sound: the planned mix (agent/sound.ts, Task 13) when it exists, else the bare voice
  const planned = join(dir, 'sound', 'mix.wav')
  const src = existsSync(planned) ? planned : join('public', data.voice)
  const mix = join(dir, 's3d_mix.wav'), fin = join(dir, 'final.mp4')
  normalize(src, mix, FINAL_LUFS, '', SLOW_LIMIT)
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', raw, '-i', mix, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-ac', '2', '-shortest', '-movflags', '+faststart', fin])
  mkdirSync(join(dir, 'qa'), { recursive: true })
  execFileSync('python', ['scripts/ink-sheet.py', '--video', fin, join(dir, 'qa', 'sheet_1fps.jpg')], { stdio: 'inherit' })
  const got = lufs(fin)
  if (!(Math.abs(got - FINAL_LUFS) <= 0.7)) refuse(`final loudness ${got} LUFS, wanted ${FINAL_LUFS} ±0.7`)
  const still = motionStill(fin, join(dir, 'qa', 'motion.json'))
  if (still.length) refuse(`final.mp4 written, but still stretches (motion meter, spec §6b): ${still.map((x) => `${x.from}–${x.to} s`).join(', ')} — add action/camera/life there and re-render`)
  markStep(dir, 'render', { s3d: true, seconds: duration(fin), lufs: got })
  result({ ok: true, final: fin, seconds: duration(fin), lufs: got, sheet: join(dir, 'qa', 'sheet_1fps.jpg') })
})
