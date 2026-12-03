// ============================================================
// POSTS — helpers behind `cc post …`: where each slide PNG lives,
// which facts a post is checked against, which art files its
// scenes import (the fresh-art rule), and rendering every slide
// in both ratios with ONE browser (laptop memory, 2026-11-19).
// ============================================================
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { ff } from './audio'
import { sourcesTxt } from './package'
import { JOBS_DIR, OUT_POSTS, POSTS_TMP, ROOT } from './paths'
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

// ------------------------------------------------------------ the upload folder (cc post package)
// # the text pasted into the app: caption, a blank line, the hashtags
export const captionText = (post: Post, where: 'ig' | 'tiktok'): string =>
  `${where === 'ig' ? post.caption.ig : post.caption.tiktok}\n\n${(where === 'ig' ? post.caption.tags : post.caption.tiktokTags).join(' ')}`

// # README.txt: which folder goes to which app, in slide order
export const readmeText = (post: Post): string => {
  const n = post.slides.length
  return [
    `${post.title}`,
    `${n} slides · ${post.job ? `spin-off of ${post.job}` : 'fresh topic'}`,
    '',
    'Instagram + Facebook: post ig-fb/ (01.png first) as one carousel, 4:5. Paste caption_ig_fb.txt.',
    'TikTok: post tiktok/ (01.png first) as a photo post, 9:16. Paste caption_tiktok.txt.',
    '',
    'Slides:',
    ...post.slides.map((s, i) => `  ${String(i + 1).padStart(2, '0')}  ${s.kicker} — ${s.head.join(' ')}`),
    '',
    'sources.txt lists where every checked number comes from. sheet.png shows all slides side by side.',
    '',
  ].join('\n')
}

const day = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

// # output/posts/<YYYY-MM-DD>_<id>/ — everything the owner needs to post, nothing else; refuses if any slide is not rendered
export const packagePost = (post: Post, date = new Date()): string => {
  const ratios: [Ratio, string][] = [['45', 'ig-fb'], ['916', 'tiktok']]
  for (const [r] of ratios) post.slides.forEach((_, i) => {
    if (!existsSync(slidePath(post.id, r, i + 1))) throw new Error(`slide ${i + 1} (${r}) is not rendered — run cc post render ${post.id}`)
  })
  const dir = join(OUT_POSTS, `${day(date)}_${post.id}`)
  for (const [r, folder] of ratios) {
    mkdirSync(join(dir, folder), { recursive: true })
    post.slides.forEach((_, i) => copyFileSync(slidePath(post.id, r, i + 1), join(dir, folder, `${String(i + 1).padStart(2, '0')}.png`)))
  }
  writeFileSync(join(dir, 'caption_ig_fb.txt'), captionText(post, 'ig'))
  writeFileSync(join(dir, 'caption_tiktok.txt'), captionText(post, 'tiktok'))
  const facts = factsFor(post)
  writeFileSync(join(dir, 'sources.txt'), facts.facts.length ? sourcesTxt(facts) : 'Sources\n- none: every number on these slides is an example\n')
  copyFileSync(existsSync(sheetPath(post.id)) ? sheetPath(post.id) : makeSheet(post), join(dir, 'sheet.png'))
  writeFileSync(join(dir, 'README.txt'), readmeText(post))
  return dir
}
