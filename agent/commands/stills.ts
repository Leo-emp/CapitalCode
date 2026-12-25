// ============================================================
// GATE-STILLS — owner HARD RULES (2026-11-18): never plain-colour backgrounds, never an empty frame.
// Renders a still every 2 s of a Short, measures each one (agent/tools/scenecheck.py) and refuses if any frame
// is too plain or too empty. `render` refuses a Short until this has passed for the CURRENT plan + art source
// (any edit to plan.json or a piece file means run gate-stills again).
// ============================================================
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { register } from '../cli'
import { loadJob, readJson } from '../jobs'
import { renderStills } from '../render'
import { refuse, result } from '../result'
import { buildTimeline, withFormatDefaults } from '../timeline'
import { jobCaptions } from '../captions'
import { timedTokens } from '../package'
import type { ScriptDoc } from '../schema'
import { findPiece } from '../../art/diorama/registry'
import { WIPE } from '../../art/episode/Episode'
import '../../art/diorama/pieces'

export const STILL_LIMITS = { maxFlat: 0.5, maxMedianFlat: 0.38, minEdge: 6 }

// # the plan + every art file its pieces come from: changing any of them invalidates the stills check
export const sceneHash = (dir: string) => {
  const plan = readJson<{ shots: { kind: string; piece?: string }[] }>(join(dir, 'plan.json'))
  const h = createHash('sha256').update(readFileSync(join(dir, 'plan.json')))
  const srcs = [...new Set(plan.shots.flatMap((s) => (s.kind === 'piece' && s.piece ? [findPiece(s.piece)?.src ?? ''] : [])))].sort()
  for (const s of srcs) if (s && existsSync(s)) h.update(readFileSync(s))
  return h.digest('hex').slice(0, 16)
}

register('gate-stills', 'gate-stills <job>  — Short only: a still every 2 s, refuses plain-colour backgrounds and empty frames (required before render)', async (a) => {
  const dir = a.find((x) => !x.startsWith('--')) ?? refuse('give the job folder')
  const plan = readJson<Parameters<typeof buildTimeline>[0]>(join(dir, 'plan.json'))
  const words = readJson<{ e: number }[]>(join(dir, 'words.json'))
  // # the same word captions the real render draws, so the check sees exactly what the viewer sees
  const captions = jobCaptions(loadJob(dir), timedTokens(words as never, readJson<ScriptDoc>(join(dir, 'script.json'))).flatMap((x) => x.toks))
  const tl = buildTimeline(withFormatDefaults(plan, loadJob(dir)), words as never, words[words.length - 1].e, undefined, captions)
  const total = Math.round(words[words.length - 1].e * 30)
  // # the zig-zag paper wipe between two pieces is a brief drawn transition (WIPE frames each side of the cut), not a
  // # scene — sample just past it so the gate judges the illustrated settings themselves
  const cuts = tl.shots.filter((x, i) => i > 0 && x.shot.kind === 'piece' && tl.shots[i - 1].shot.kind === 'piece').map((x) => x.from)
  const frames = Array.from({ length: Math.floor(total / 60) + 1 }, (_, i) => i * 60 + 8).map((fr) => {
    const c = cuts.find((at) => fr >= at - WIPE - 1 && fr < at + WIPE + 6)
    return c === undefined ? fr : c + WIPE + 6
  })
  const out = join(dir, 'stills_check'); rmSync(out, { recursive: true, force: true }); mkdirSync(out, { recursive: true })
  await renderStills('Episode', { timeline: tl }, frames, out, 'g')
  const py = process.platform === 'win32' ? 'python' : 'python3'
  const { stills } = JSON.parse(execFileSync(py, [join(process.cwd(), 'agent', 'tools', 'scenecheck.py'), out], { encoding: 'utf8' })) as { stills: { file: string; flat: number; edge: number }[] }
  const problems: string[] = []
  stills.forEach((s, i) => {
    const t = `${((frames[i] ?? 0) / 30).toFixed(0)} s`
    if (s.flat > STILL_LIMITS.maxFlat) problems.push(`${t}: ${Math.round(s.flat * 100)}% of the frame is plain colour (max ${STILL_LIMITS.maxFlat * 100}%) — draw a rich, detailed setting (${s.file})`)
    if (s.edge < STILL_LIMITS.minEdge) problems.push(`${t}: almost nothing drawn (detail ${s.edge}, min ${STILL_LIMITS.minEdge}) — never an empty frame (${s.file})`)
  })
  const med = [...stills.map((s) => s.flat)].sort((x, y) => x - y)[Math.floor(stills.length / 2)] ?? 1
  if (med > STILL_LIMITS.maxMedianFlat) problems.push(`median plain area ${Math.round(med * 100)}% (max ${STILL_LIMITS.maxMedianFlat * 100}%) — the backgrounds overall are too plain`)
  const ok = problems.length === 0
  writeFileSync(join(dir, 'scenecheck.json'), JSON.stringify({ ok, hash: sceneHash(dir), medianFlat: med, stills, problems }, null, 1))
  if (!ok) { for (const p of problems.slice(0, 40)) console.log('  - ' + p); refuse(`stills gate failed with ${problems.length} problem(s)`) }
  result({ ok: true, stills: stills.length, medianFlat: med, next: 'render' })
})
