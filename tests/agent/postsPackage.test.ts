// # cc post package — the upload-ready folder the owner posts from (no real render: fake PNGs in a temp dir)
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { expect, test, vi } from 'vitest'

const T = vi.hoisted(() => ({ tmp: '', out: '' }))
vi.mock('../../agent/paths', async (orig) => {
  const real = await orig<typeof import('../../agent/paths')>()
  const { mkdtempSync: mk } = await import('node:fs'); const { tmpdir: td } = await import('node:os'); const { join: j } = await import('node:path')
  T.tmp = mk(j(td(), 'cc-posts-')); T.out = mk(j(td(), 'cc-postsout-'))
  return { ...real, POSTS_TMP: T.tmp, OUT_POSTS: T.out }
})
// # the contact sheet needs ffmpeg + real PNGs; here it is faked as a copy
vi.mock('../../agent/audio', async (orig) => ({ ...(await orig<object>()), ff: (args: string[]) => { writeFileSync(args.at(-1) as string, 'png'); return '' } }))

const { captionText, packagePost, readmeText, slidePath } = await import('../../agent/posts')
const { getPost } = await import('../../art/posts/index')
const uber = getPost('uber-rain')

test('captionText ends with the tags', () => {
  const ig = captionText(uber, 'ig')
  expect(ig.startsWith(uber.caption.ig)).toBe(true)
  expect(ig.endsWith(uber.caption.tags.join(' '))).toBe(true)
  expect(captionText(uber, 'tiktok').endsWith(uber.caption.tiktokTags.join(' '))).toBe(true)
  expect(ig.toLowerCase()).not.toContain('follow')
})

test('refuses when a slide png is missing', () => {
  expect(() => packagePost(uber)).toThrow('slide 1 (45) is not rendered — run cc post render uber-rain')
})

test('packages a full set', () => {
  for (const r of ['45', '916'] as const) for (let n = 1; n <= 5; n++) { const f = slidePath('uber-rain', r, n); mkdirSync(join(f, '..'), { recursive: true }); writeFileSync(f, `png ${r} ${n}`) }
  const dir = packagePost(uber, new Date('2026-12-04T10:00:00'))
  expect(dir.replace(/\\/g, '/').endsWith('/2026-12-04_uber-rain')).toBe(true)
  expect(readdirSync(join(dir, 'ig-fb')).sort()).toEqual(['01.png', '02.png', '03.png', '04.png', '05.png'])
  expect(readdirSync(join(dir, 'tiktok')).length).toBe(5)
  // # slide order is kept: tiktok/03.png is the 9:16 slide 3
  expect(readFileSync(join(dir, 'tiktok', '03.png'), 'utf8')).toBe('png 916 3')
  for (const f of ['caption_ig_fb.txt', 'caption_tiktok.txt', 'sources.txt', 'README.txt', 'sheet.png']) expect(existsSync(join(dir, f))).toBe(true)
  expect(readFileSync(join(dir, 'caption_ig_fb.txt'), 'utf8')).toBe(captionText(uber, 'ig'))
  // # the Uber job's facts are cited in sources.txt
  expect(readFileSync(join(dir, 'sources.txt'), 'utf8')).toContain('Brodeur')
})

test('readmeText says which folder goes to which app', () => {
  const r = readmeText(uber)
  expect(r).toContain('ig-fb/')
  expect(r).toContain('Instagram')
  expect(r).toContain('Facebook')
  expect(r).toContain('tiktok/')
  expect(r).toContain('5 slides')
})

