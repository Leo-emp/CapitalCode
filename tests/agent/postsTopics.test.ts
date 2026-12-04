// # Post topics: the ledger (what's been posted/held), new fresh topics, spin-off sources, holding a post that failed review
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { expect, test, vi } from 'vitest'

// # ledger, post folders and art/posts/<slug>/ go to temp dirs; temp/jobs stays the real one (spin-off sources read it)
const T = vi.hoisted(() => ({ tmp: '', out: '', root: '' }))
vi.mock('../../agent/paths', async (orig) => {
  const real = await orig<typeof import('../../agent/paths')>()
  const { mkdtempSync: mk } = await import('node:fs'); const { tmpdir: td } = await import('node:os'); const { join: j } = await import('node:path')
  T.tmp = mk(j(td(), 'cc-posts-')); T.out = mk(j(td(), 'cc-postsout-')); T.root = mk(j(td(), 'cc-root-'))
  return { ...real, POSTS_TMP: T.tmp, OUT_POSTS: T.out, ROOT: T.root }
})

const { addLedger, holdPost, loadLedger, slugOf, spinOffSources } = await import('../../agent/posts')
const { runCommand } = await import('../../agent/result')

const run = async (args: string[]) => {
  const { COMMANDS } = await import('../../agent/cli')
  await import('../../agent/commands/post')
  const lines: string[] = []
  const log = vi.spyOn(console, 'log').mockImplementation((s) => { lines.push(String(s)) })
  const code = await runCommand(() => COMMANDS.post.run(args))
  log.mockRestore()
  return { code, lines }
}

test('slugOf', () => {
  expect(slugOf('Why Your Uber Costs More!')).toBe('why-your-uber-costs-more')
  expect(slugOf('  The $1 Pizza — Again ')).toBe('the-1-pizza-again')
})

test('the ledger starts empty and keeps what is added', () => {
  expect(loadLedger()).toEqual([])
  addLedger({ id: 'why-gyms-love-january', title: 'Why Gyms Love January', mode: 'fresh', status: 'packaged', at: '2026-12-04' })
  expect(loadLedger().map((e) => e.id)).toContain('why-gyms-love-january')
})

test('refuses a topic already in the ledger', async () => {
  addLedger({ id: 'why-gyms-love-january', title: 'Why Gyms Love January', mode: 'fresh', status: 'packaged', at: '2026-12-04' })
  const { code, lines } = await run(['new', 'Why Gyms Love January'])
  expect(code).toBe(1)
  expect(lines.join('\n')).toContain('already posted')
})

test('refuses a topic that is already a post', async () => {
  const { code, lines } = await run(['new', 'Why your Uber doubles when it rains'])
  expect(code).toBe(1)
  expect(lines.join('\n')).toContain('already posted')
})

test('post new starts a fresh topic: post.json, facts.json, empty art folder', async () => {
  const { code } = await run(['new', 'Why Hotels Hide The Resort Fee'])
  expect(code).toBe(0)
  const dir = join(T.tmp, 'why-hotels-hide-the-resort-fee')
  expect(JSON.parse(readFileSync(join(dir, 'post.json'), 'utf8'))).toEqual({ title: 'Why Hotels Hide The Resort Fee', angle: '', slides: [] })
  expect(JSON.parse(readFileSync(join(dir, 'facts.json'), 'utf8'))).toEqual({ facts: [] })
  expect(existsSync(join(T.root, 'art', 'posts', 'why-hotels-hide-the-resort-fee'))).toBe(true)
})

test('spinOffSources finds story Shorts and skips used ones', () => {
  const src = spinOffSources()
  // # Shorts that already have a post (uber-rain, ikea-build, buffet-smile) are skipped
  for (const k of ['uber', 'ikea', 'buffet']) expect(src.some((s) => s.job.includes(k))).toBe(false)
  // # every source has a story art folder
  for (const s of src) expect(s.art).toMatch(/^story/)
  // # one per topic, no repeats
  expect(new Set(src.map((s) => s.title.toLowerCase())).size).toBe(src.length)
})

test('holdPost writes NOTE.txt and a held ledger entry', () => {
  const f = join(T.tmp, 'held-one', 'render', '45', '01.png'); mkdirSync(join(f, '..'), { recursive: true }); writeFileSync(f, 'png')
  const dir = holdPost('held-one', 'slide 3 phone covers the hand after 3 fix rounds')
  expect(readFileSync(join(dir, 'NOTE.txt'), 'utf8')).toContain('slide 3 phone covers the hand')
  expect(existsSync(join(dir, 'render', '45', '01.png'))).toBe(true)
  expect(dir.replace(/\\/g, '/')).toContain('/_held/held-one')
  expect(loadLedger().find((e) => e.id === 'held-one')?.status).toBe('held')
})
