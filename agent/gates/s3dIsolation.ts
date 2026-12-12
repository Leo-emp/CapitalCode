// ============================================================
// S3D ISOLATION GATE — owner 2026-12-12 (approach B): every video's sets and
// objects are written fresh for that video. A job's art folder
// (art/s3d/jobs/<name>/) may import only:
//   - its own files
//   - the shared engine: art/s3d/{look,mats,film,act,cam,ui,hero2d,acting,life,particles,transition}
//   - the approved cast + motion helpers: art/rig/**, art/motion/**, art/uid
//   - packages (react, three, remotion …)
// Anything else (another job, art/s3d/props, cutout, fx, spanx/, cafe/) is refused.
// ============================================================
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, relative, resolve, sep } from 'node:path'

export const ENGINE = ['look', 'mats', 'film', 'act', 'cam', 'ui', 'hero2d', 'acting', 'life', 'particles', 'transition']

const walk = (d: string): string[] => readdirSync(d).flatMap((f) => {
  const p = join(d, f)
  return statSync(p).isDirectory() ? walk(p) : /\.(tsx?|jsx?)$/.test(f) ? [p] : []
})
const inside = (p: string, dir: string) => { const r = relative(dir, p); return !!r && !r.startsWith('..') && !r.includes(':') }

export function checkIsolation(jobsRoot: string, name: string): { ok: boolean; problems: string[] } {
  const jobDir = resolve(jobsRoot, name)
  const s3d = dirname(resolve(jobsRoot))
  const art = dirname(s3d)
  const problems: string[] = []
  for (const file of walk(jobDir)) {
    const src = readFileSync(file, 'utf8')
    for (const m of src.matchAll(/(?:import|export)\s[^'"]*?from\s+['"]([^'"]+)['"]|import\s+['"]([^'"]+)['"]/g)) {
      const spec = m[1] ?? m[2]
      if (!spec.startsWith('.')) continue // # package
      const target = resolve(dirname(file), spec)
      const ok =
        target === jobDir || inside(target, jobDir) ||
        ENGINE.some((e) => target === join(s3d, e)) ||
        inside(target, join(art, 'rig')) || inside(target, join(art, 'motion')) || target === join(art, 'uid')
      if (!ok) problems.push(`${relative(jobsRoot, file).split(sep).join('/')}: imports "${spec}" — each video draws its own art; only the shared engine (${ENGINE.join(', ')}), art/rig and art/motion may be shared`)
    }
  }
  return { ok: problems.length === 0, problems }
}
