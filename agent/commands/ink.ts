// ============================================================
// CLI: Ink Shorts (owner 2026-12-11, ref5 style — .claude/skills/capitalcode/ink.md)
//   ink-prep   <job> <name>            voice + timings + caption script → public/ink/<name>/ + art/ink/<name>/data.json
//   ink-stills <job> <CompId> f1 f2…   render stills at chosen frames + a contact sheet (job/ink_stills/)
//   ink-render <job> <CompId>          render picture → own voice+SFX mix (no Remotion audio) → −13.5 LUFS slow limiter → final.mp4 + QA sheet
// ============================================================
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { execFileSync, spawnSync } from 'node:child_process'
import { join } from 'node:path'
import { register } from '../cli'
import { isDone, loadJob, readJson, writeJson } from '../jobs'
import { refuse, result } from '../result'
import { spokenText } from '../../art/ink/captions'
import { duration, normalize, SLOW_LIMIT } from '../audio'
import type { ScriptDoc, TimedWord } from '../schema'

const norm = (s: string) => s.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9' ]/g, ' ').replace(/\s+/g, ' ').trim()
const npx = process.platform === 'win32' ? 'npx.cmd' : 'npx'
const run = (args: string[]) => {
  const r = spawnSync(npx, args, { stdio: 'inherit', shell: process.platform === 'win32' })
  if (r.status !== 0) refuse(`failed: npx ${args.join(' ')}`)
}
const bundle = (dir: string) => {
  const out = join(dir, 'ink_bundle')
  // # a half-written bundle (e.g. disk full) blocks the next one → always start clean
  rmSync(out, { recursive: true, force: true })
  run(['remotion', 'bundle', 'art/index.tsx', `--out-dir=${out}`, '--log=error'])
  return out
}
// # integrated loudness of a media file (LUFS)
export const lufs = (file: string) => {
  const r = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', file, '-af', 'ebur128', '-f', 'null', '-'], { encoding: 'utf8' })
  const m = [...(r.stderr ?? '').matchAll(/I:\s+(-?[\d.]+) LUFS/g)]
  return m.length ? Number(m[m.length - 1][1]) : NaN
}

register('ink-prep', 'ink-prep <job> <name>  — Ink Short: copy voice + timings + caption script into public/ink/<name>/ and art/ink/<name>/data.json', (a) => {
  const [dir, name] = a
  if (!dir || !name) refuse('usage: ink-prep <job> <name>')
  if (!isDone(dir, 'voice')) refuse('run voice first (plain `voice`: payday settings −14 LUFS, slow limiter, smoothing — owner-approved for ink 2026-12-12)')
  const script = readJson<ScriptDoc>(join(dir, 'script.json'))
  const words = readJson<TimedWord[]>(join(dir, 'words.json'))
  const sents = script.chapters.flatMap((c) => c.sentences)
  // # guard: each caption, with its markup removed, must say exactly what the voice says
  const bad = sents.filter((s) => s.cap && norm(spokenText(s.cap)) !== norm(s.text))
  if (bad.length) refuse(`cap does not match spoken text: ${bad.map((s) => `${s.id}: "${spokenText(s.cap!)}" vs "${s.text}"`).join(' | ')}`)
  const capWords = sents.reduce((n, s) => n + spokenText(s.cap ?? s.text).split(/\s+/).length, 0)
  if (capWords !== words.length) refuse(`caption words (${capWords}) ≠ timed words (${words.length}) — check hyphens/numbers in the script`)
  mkdirSync(join('public', 'ink', name), { recursive: true }); mkdirSync(join('art', 'ink', name), { recursive: true })
  copyFileSync(join(dir, 'voice.wav'), join('public', 'ink', name, 'voice.wav'))
  const dur = words[words.length - 1].e + 1.2
  writeJson(join('art', 'ink', name, 'data.json'), {
    job: dir, voice: `ink/${name}/voice.wav`, frames: Math.ceil(dur * 30),
    words: words.map((w) => ({ t: w.w, s: w.s, e: w.e, sid: w.sid })),
    sentences: sents.map((s) => ({ id: s.id, text: s.cap ?? s.text, ...(s.chapter ? { chapter: s.chapter } : {}) })),
  })
  writeJson(join(dir, 'job.json'), { ...loadJob(dir), ink: { name, prepared: new Date().toISOString() } })
  result({ ok: true, data: `art/ink/${name}/data.json`, frames: Math.ceil(dur * 30), next: `draw art/ink/${name}/${name}.tsx, register it, then ink-stills` })
})

register('ink-stills', 'ink-stills <job> <CompId> <frame…>  — stills at those frames (one browser) + contact sheet in <job>/ink_stills', async (a) => {
  const [dir, id, ...frames] = a
  if (!dir || !id || !frames.length) refuse('usage: ink-stills <job> <CompId> <frame…>')
  const out = join(dir, 'ink_stills')
  // # one shared browser for every still (a browser per frame took ~25 s each, 2026-12-12)
  const { renderStills } = await import('../render')
  const files = await renderStills(id, {}, frames.map(Number), out, 'f')
  execFileSync('python', ['scripts/ink-sheet.py', out, ...files], { stdio: 'inherit' })
  result({ ok: true, sheet: join(out, 'sheet.jpg') })
})

register('ink-render', 'ink-render <job> <CompId>  — render picture, rebuild soundtrack (voice+SFX), −13.5 LUFS slow limiter, final.mp4 + qa/sheet_1fps.jpg', async (a) => {
  const [dir, id] = a
  if (!dir || !id) refuse('usage: ink-render <job> <CompId>')
  // # OWNER 2026-12-12 (parking Short, approved): final = −13.5 LUFS through the slow limiter, like the payday Short (−13.6, peak −3.7)
  const target = Number(process.env.CC_FINAL_LUFS ?? -13.5)
  // # the voice Remotion plays is public/<def.voice>; refuse a stale copy (2026-12-12: an old voice shipped twice)
  const comps = readFileSync('art/compositions.tsx', 'utf8')
  const mod = comps.match(new RegExp(`import \\{[^}]*\\b${id}\\b[^}]*\\} from '\\./(ink/[^']+)'`))?.[1] ?? refuse(`${id}: not an ink composition in art/compositions.tsx`)
  const def = ((await import(`../../art/${mod}`)) as Record<string, { inkDef?: { voice: string; sfx: [number, string, number][]; music?: { src: string; volume?: number } } }>)[id]?.inkDef
    ?? refuse(`${id}: no inkDef (made with makeInkReel?)`)
  const pub = join('public', def.voice)
  if (existsSync(join(dir, 'voice.wav')) && readFileSync(pub).compare(readFileSync(join(dir, 'voice.wav'))) !== 0) refuse(`${pub} differs from ${dir}/voice.wav — run ink-prep first`)
  const b = bundle(dir), raw = join(dir, 'ink_raw.mp4'), fin = join(dir, 'final.mp4')
  run(['remotion', 'render', b, id, raw, '--concurrency=4', '--log=error'])
  // # OWNER 2026-12-12: Remotion's <Audio> put 3–4-frame gaps in the voice every ~5 s ("glitches") → ignore its audio track.
  // # Rebuild voice + every SFX sample-exact (scripts/ink-mix.py), level it with the slow limiter, mux onto the picture.
  const spec = join(dir, 'ink_mix.json'), mixRaw = join(dir, 'ink_mix_raw.wav'), mix = join(dir, 'ink_mix.wav')
  writeFileSync(spec, JSON.stringify({ duration: duration(raw), voice: pub, sfx: def.sfx, music: def.music ? { src: join('public', def.music.src), volume: def.music.volume ?? 1 } : null, sfxDir: 'public/sfx/cc', fps: 30, sfxFrames: 75 }))
  execFileSync('python', ['scripts/ink-mix.py', spec, mixRaw], { stdio: 'inherit' })
  normalize(mixRaw, mix, target, '', SLOW_LIMIT)
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', raw, '-i', mix, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-ac', '2', '-shortest', '-movflags', '+faststart', fin])
  const got = lufs(fin)
  mkdirSync(join(dir, 'qa'), { recursive: true })
  execFileSync('python', ['scripts/ink-sheet.py', '--video', fin, join(dir, 'qa', 'sheet_1fps.jpg')], { stdio: 'inherit' })
  writeJson(join(dir, 'job.json'), { ...loadJob(dir), ink: { ...(loadJob(dir) as { ink?: object }).ink, rendered: new Date().toISOString(), lufs: got } })
  if (!(Math.abs(got - target) <= 0.7)) refuse(`final loudness ${got} LUFS, wanted ${target} ±0.7`)
  result({ ok: true, final: fin, lufs: got, sheet: join(dir, 'qa', 'sheet_1fps.jpg') })
})
void existsSync; void readFileSync; void writeFileSync
