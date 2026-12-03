// # CLI: post — carousel posts (art/posts) for Instagram + Facebook (4:5) and TikTok (9:16)
//   post list                 every post: spin-off or fresh, rendered?, packaged?
//   post check <id>           run the post gate (words, numbers vs facts, crops, captions + tags, art imports)
//   post preview <id>         gate, then slide 1 in both ratios → temp/posts/<id>/preview/
//   post render <id>          gate, then every slide in both ratios + a contact sheet
//   post package <id>         gate, then the upload folder output/posts/<date>_<id>/ (slides, captions + tags, sources, README)
import { copyFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { register } from '../cli'
import { checkPost } from '../gates/post'
import { OUT_POSTS, POSTS_TMP } from '../paths'
import { factsFor, importsOf, makeSheet, packagePost, renderPost, slidePath } from '../posts'
import { refuse, result } from '../result'
import { getPost, POSTS } from '../../art/posts/index'
import type { Post } from '../../art/posts/registry'

const RATIOS = ['45', '916'] as const

// # the gate, printed; refuses when anything is wrong
export const gatePost = (post: Post) => {
  const problems = checkPost(post, { facts: factsFor(post), importsFrom: importsOf(post) })
  for (const p of problems) console.log(`  - ${p}`)
  if (problems.length) refuse(`post ${post.id} has ${problems.length} problem(s)`)
}

const find = (id: string | undefined) => {
  if (!id) refuse('give the post id (cc post list)')
  try { return getPost(id as string) } catch (e) { return refuse((e as Error).message) }
}

export const isPackaged = (id: string) => existsSync(OUT_POSTS) && readdirSync(OUT_POSTS).some((d) => d.endsWith(`_${id}`))

register('post', 'post list | check <id> | preview <id> | render <id> | package <id>  — carousel posts (art/posts) for IG/FB 4:5 + TikTok 9:16', async (a) => {
  const [sub, id] = a
  if (sub === 'list') {
    const posts = POSTS.map((p) => ({ id: p.id, title: p.title, mode: p.job ? 'spin-off' : 'fresh', rendered: existsSync(slidePath(p.id, '45', 1)), packaged: isPackaged(p.id) }))
    for (const p of posts) console.log(`${p.id}  (${p.mode})  rendered: ${p.rendered ? 'yes' : 'no'}  packaged: ${p.packaged ? 'yes' : 'no'}  — ${p.title}`)
    return result({ ok: true, posts })
  }
  if (sub === 'check') {
    const post = find(id)
    gatePost(post)
    return result({ ok: true, id: post.id, slides: post.slides.length })
  }
  if (sub === 'preview') {
    const post = find(id)
    gatePost(post)
    const files = await renderPost(post, [...RATIOS], [1])
    const out = join(POSTS_TMP, post.id, 'preview')
    mkdirSync(out, { recursive: true })
    const copies = files.map((f, i) => { const c = join(out, `01_${RATIOS[i]}.png`); copyFileSync(f, c); return c })
    return result({ ok: true, id: post.id, files: copies })
  }
  if (sub === 'render') {
    const post = find(id)
    gatePost(post)
    const files = await renderPost(post, [...RATIOS], post.slides.map((_, i) => i + 1))
    const sheet = makeSheet(post)
    return result({ ok: true, id: post.id, files, sheet })
  }
  if (sub === 'package') {
    const post = find(id)
    gatePost(post)
    let dir = ''
    try { dir = packagePost(post) } catch (e) { refuse((e as Error).message) }
    return result({ ok: true, id: post.id, dir })
  }
  refuse('use: post list | check <id> | preview <id> | render <id> | package <id>')
})
