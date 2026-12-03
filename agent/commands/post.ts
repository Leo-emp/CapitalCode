// # CLI: post — carousel posts (art/posts) for Instagram + Facebook (4:5) and TikTok (9:16)
//   post list                 every post: spin-off or fresh, rendered?, packaged?
//   post check <id>           run the post gate (words, numbers vs facts, crops, captions + tags, art imports)
//   post preview <id>         gate, then slide 1 in both ratios → temp/posts/<id>/preview/
//   post render <id>          gate, then every slide in both ratios + a contact sheet
//   post new "<title>"         start a fresh topic: temp/posts/<slug>/post.json + facts.json, empty art/posts/<slug>/
//   post ledger / sources     what has been posted or held / story Shorts that can still become a post
//   post hold <id> "<note>"    keep a post that failed review out of the upload folders
//   post package <id>         gate, then the upload folder output/posts/<date>_<id>/ (slides, captions + tags, sources, README)
import { copyFileSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { register } from '../cli'
import { checkPost } from '../gates/post'
import { OUT_POSTS, POSTS_TMP, ROOT } from '../paths'
import { addLedger, alreadyPosted, factsFor, holdPost, importsOf, loadLedger, makeSheet, packagePost, renderPost, slidePath, slugOf, spinOffSources } from '../posts'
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

register('post', 'post list | new "<title>" | sources | ledger | check <id> | preview <id> | render <id> | package <id> | hold <id> "<note>"  — carousel posts (art/posts) for IG/FB 4:5 + TikTok 9:16', async (a) => {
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
    addLedger({ id: post.id, title: post.title, mode: post.job ? 'spin-off' : 'fresh', status: 'packaged', at: new Date().toISOString(), folder: dir, job: post.job ?? undefined })
    return result({ ok: true, id: post.id, dir })
  }
  if (sub === 'new') {
    const title = a.slice(1).join(' ').trim()
    if (!title) refuse('give the topic title: post new "Why …"')
    if (alreadyPosted(title)) refuse(`already posted: "${title}" (cc post ledger)`)
    const slug = slugOf(title), dir = join(POSTS_TMP, slug)
    mkdirSync(dir, { recursive: true })
    writeFileSync(join(dir, 'post.json'), JSON.stringify({ title, angle: '', slides: [] }, null, 1))
    writeFileSync(join(dir, 'facts.json'), JSON.stringify({ facts: [] }, null, 1))
    mkdirSync(join(ROOT, 'art', 'posts', slug), { recursive: true })
    return result({ ok: true, id: slug, dir })
  }
  if (sub === 'ledger') {
    const all = loadLedger()
    for (const e of all) console.log(`${e.at.slice(0, 10)}  ${e.status.padEnd(8)} ${e.mode.padEnd(8)} ${e.id}${e.note ? ` — ${e.note}` : ''}`)
    return result({ ok: true, ledger: all })
  }
  if (sub === 'sources') {
    const src = spinOffSources()
    for (const s of src) console.log(`${s.job}  (art/diorama/${s.art})  — ${s.title}`)
    return result({ ok: true, sources: src })
  }
  if (sub === 'hold') {
    const note = a.slice(2).join(' ').trim()
    if (!id || !note) refuse('use: post hold <id> "<what still fails>"')
    return result({ ok: true, id, dir: holdPost(id as string, note) })
  }
  refuse('use: post new "<title>" | ledger | sources | hold <id> "<note>" | list | check <id> | preview <id> | render <id> | package <id>')
})
