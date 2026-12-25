// ============================================================
// SHORT SCENE RULES — owner HARD RULES (2026-11-18, said many times):
//   1. never only one scene for a video — every story section gets its own rich, illustrated setting
//   2. never plain-colour backgrounds — a setting lists the things drawn in it (≥ 3), a gradient sky is not a scene
//   3. backgrounds stay still — no endless looping motion (flicker / sway / drift / spin on the bare frame counter)
//   4. no text lists — stacked lines of words are not an illustration
// This gate reads each Short piece's declared `scenes` + its source file and REFUSES the plan when a rule breaks,
// so a rushed run can't skip them. Pixel checks (plain backgrounds, empty frames) live in the stills gate.
// ============================================================
import { readFileSync } from 'node:fs'
import { findPiece } from '../../art/diorama/registry'

export const SCENE_RULES = { minScenes: 4, maxSceneSec: 25, minDrawn: 3 }

// # endless motion driven by the raw frame counter `f` (not by a cue): sin/cos(f…), (f * k) % m, f / k % 1, floor(f / k) reels
const LOOP_RES: [RegExp, string][] = [
  [/Math\.(?:sin|cos)\(\s*f\s*[\/*+-]/g, 'Math.sin/cos(f …) — endless flicker/sway'],
  [/\(\s*f\s*\*\s*[\d.]+\s*\)\s*%/g, '(f * k) % m — endless drift'],
  [/\(\s*f\s*\/\s*[\d.]+\s*\)\s*%/g, '(f / k) % m — endless loop'],
  [/rotate\(\$\{\s*f\s*[*\/]/g, 'rotate(f …) — endless spin'],
  [/Math\.floor\(\s*f\s*\/\s*[\d.]+\s*\)/g, 'Math.floor(f / k) — endless cycling'],
  [/\(\s*f\s*\/\s*[\d.]+\s*\)\s*%\s*1/g, 'f / k % 1 — endless loop'],
]
const lineOf = (src: string, i: number) => src.slice(0, i).split('\n').length

export const loopMotion = (src: string): string[] => {
  const out: string[] = []
  for (const [re, what] of LOOP_RES) for (const m of src.matchAll(re)) out.push(`line ${lineOf(src, m.index ?? 0)}: ${what}`)
  return [...new Set(out)]
}

// # a text list: rows mapped by index that draw ONLY words (text/Label, maybe a highlight rect) stacked down the
// # frame (y grows with the index) — e.g. a menu of item names, a checklist, a statement of lines. No drawn shapes.
export const textLists = (src: string): string[] => {
  const out: string[] = []
  for (const m of src.matchAll(/\.map\(\s*\(([^)]*)\)\s*=>/g)) {
    const start = (m.index ?? 0) + m[0].length
    // # the callback body: up to the ')' that closes .map(
    let depth = 1, j = start
    for (; j < src.length && depth > 0; j++) { if (src[j] === '(') depth++; else if (src[j] === ')') depth-- }
    const body = src.slice(start, j)
    const idx = (m[1].split(',').pop() ?? '').trim().replace(/[^\w]/g, '')
    if (!idx || !/<text|<Label/.test(body)) continue
    const stacked = new RegExp(String.raw`\b${idx}\s*\*\s*\d{2,}`).test(body) && /y=\{/.test(body)
    const yOnIndex = new RegExp(String.raw`y=\{[^}]*\b${idx}\b`).test(body) || new RegExp(String.raw`(?:const|let)\s+\w+\s*=[^\n]*\b${idx}\s*\*`).test(body)
    const drawn = /<(path|circle|ellipse|polyline|polygon|line)\b|<(?!Label\b)[A-Z]\w*/.test(body)
    if (stacked && yOnIndex && !drawn) out.push(`line ${lineOf(src, m.index ?? 0)}: rows of text stacked by index (a text list)`)
  }
  return out
}

type Shot = { kind: string; piece?: string; id: string }
export const sceneRules = (shots: Shot[], spoken: Record<string, number>, duration: number): string[] => {
  const problems: string[] = []
  const scenes: { t: number; name: string; piece: string }[] = []
  const linted = new Set<string>()
  for (const s of shots) {
    if (s.kind !== 'piece' || !s.piece) continue
    const p = findPiece(s.piece)
    if (!p) continue
    if (p.src && !linted.has(p.src)) {
      linted.add(p.src)
      let src = ''
      try { src = readFileSync(p.src, 'utf8') } catch { problems.push(`${s.id}: cannot read the art source ${p.src}`) }
      for (const l of loopMotion(src)) problems.push(`${p.src.split(/[\\/]/).pop()}: ${l} — backgrounds stay still; move things only on a cue (on(f, cue …))`)
      for (const l of textLists(src)) problems.push(`${p.src.split(/[\\/]/).pop()}: ${l} — text lists are not illustrations; draw each item`)
    }
    if (!p.scenes?.length) { problems.push(`${s.id}: piece ${p.id} declares no scenes — list its illustrated settings (scenes: [{ at, name, drawn: [≥ ${SCENE_RULES.minDrawn} things] }])`); continue }
    for (const sc of p.scenes) {
      if (spoken[sc.at] === undefined) problems.push(`${s.id}: scene "${sc.name}" starts on cue "${sc.at}", which is not spoken`)
      else scenes.push({ t: spoken[sc.at] / 30, name: sc.name.trim().toLowerCase(), piece: p.id })
      if ((sc.drawn ?? []).filter((d) => d.trim() && !/^(sky|gradient|background|colour|color|plain)/i.test(d.trim())).length < SCENE_RULES.minDrawn)
        problems.push(`${s.id}: scene "${sc.name}" lists ${sc.drawn?.length ?? 0} drawn things — a setting needs ≥ ${SCENE_RULES.minDrawn} illustrated elements (a plain sky/gradient is not a scene)`)
    }
  }
  scenes.sort((a, b) => a.t - b.t)
  const merged = scenes.filter((x, i) => i === 0 || x.name !== scenes[i - 1].name)
  const distinct = new Set(merged.map((x) => x.name))
  if (distinct.size < SCENE_RULES.minScenes) problems.push(`only ${distinct.size} distinct scene(s) in the whole Short (${[...distinct].join(', ')}) — never one scene for a video; want ≥ ${SCENE_RULES.minScenes} different illustrated settings`)
  merged.forEach((x, i) => {
    const end = i + 1 < merged.length ? merged[i + 1].t : duration
    if (end - x.t > SCENE_RULES.maxSceneSec) problems.push(`scene "${x.name}" (${x.piece}) stays on screen ${(end - x.t).toFixed(1)} s (max ${SCENE_RULES.maxSceneSec} s) — move to a new setting with the story`)
  })
  if (merged.length && merged[0].t > 0.5) problems.push(`the first scene starts at ${merged[0].t.toFixed(1)} s — frame 0 needs an illustrated setting`)
  return problems
}
