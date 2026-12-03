// ============================================================
// POSTS — helpers behind `cc post …`: where each slide PNG lives,
// which facts a post is checked against, which art files its
// scenes import (the fresh-art rule), and rendering every slide
// in both ratios with ONE browser (laptop memory, 2026-11-19).
// ============================================================
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { ff } from './audio'
import { JOBS_DIR, POSTS_TMP, ROOT } from './paths'
import { renderStills } from './render'
import type { FactsDoc } from './schema'
import type { Post, Ratio } from '../art/posts/registry'

// # temp/posts/<id>/render/<ratio>/<NN>.png — one file per slide, overwritten on every render
export const slidePath = (id: string, ratio: Ratio, n: number) => join(POSTS_TMP, id, 'render', ratio, `${String(n).padStart(2, '0')}.png`)
export const sheetPath = (id: string) => join(POSTS_TMP, id, 'render', 'sheet.png')

// # spin-off: its video's facts.json; fresh topic: temp/posts/<id>/facts.json; neither → no facts (every number must then be an example)
export const factsFor = (post: Post): FactsDoc => {
  const file = post.job ? join(JOBS_DIR, post.job, 'facts.json') : join(POSTS_TMP, post.id, 'facts.json')
  if (!existsSync(file)) return { facts: [] }
  return JSON.parse(readFileSync(file, 'utf8')) as FactsDoc
}

// # every relative import in art/posts/<id>.tsx (and a folder art/posts/<id>/ if the post has one), as repo paths without extension
export const importsOf = (post: Post): string[] => {
  const base = join(ROOT, 'art', 'posts')
  const files = [join(base, `${post.id}.tsx`)]
  const folder = join(base, post.id)
  if (existsSync(folder)) for (const f of readdirSync(folder)) if (/\.tsx?$/.test(f)) files.push(join(folder, f))
  const out = new Set<string>()
  for (const f of files.filter(existsSync)) {
    for (const m of readFileSync(f, 'utf8').matchAll(/from\s+['"](\.[^'"]+)['"]/g)) {
      out.add(relative(ROOT, resolve(dirname(f), m[1])).replace(/\\/g, '/').replace(/\.tsx?$/, ''))
    }
  }
  return [...out]
}

// # render the chosen slides (1-based) in the chosen ratios → slidePath(); returns the files written
export const renderPost = async (post: Post, ratios: Ratio[], slides: number[]): Promise<string[]> => {
  const files: string[] = []
  for (const ratio of ratios) {
    for (const n of slides) {
      const target = slidePath(post.id, ratio, n)
      mkdirSync(dirname(target), { recursive: true })
      const [png] = await renderStills('Post', { id: post.id, slide: n, ratio }, [0], dirname(target), `tmp_${n}`)
      renameSync(png, target)
      files.push(target)
    }
  }
  return files
}

// # the 4:5 slides side by side, each 540 px wide, for one-glance review
export const makeSheet = (post: Post): string => {
  const files = post.slides.map((_, i) => slidePath(post.id, '45', i + 1))
  const out = sheetPath(post.id)
  ff([...files.flatMap((f) => ['-i', f]), '-filter_complex',
    `${files.map((_, i) => `[${i}:v]scale=540:-2[v${i}]`).join(';')};${files.map((_, i) => `[v${i}]`).join('')}hstack=inputs=${files.length}`, out], 'post sheet')
  return out
}
