// # cc post — list / check / preview / render, and the helpers behind them
import { expect, test, vi } from 'vitest'
import { factsFor, importsOf, slidePath } from '../../agent/posts'
import { getPost } from '../../art/posts/index'
import { runCommand } from '../../agent/result'

test('slidePath is stable per id/ratio/slide', () => {
  expect(slidePath('uber-rain', '45', 2).replace(/\\/g, '/')).toMatch(/temp\/posts\/uber-rain\/render\/45\/02\.png$/)
  expect(slidePath('uber-rain', '916', 5).replace(/\\/g, '/')).toMatch(/temp\/posts\/uber-rain\/render\/916\/05\.png$/)
})

test('factsFor reads the job facts for a spin-off', () => {
  expect(factsFor(getPost('uber-rain')).facts.map((f) => f.id)).toContain('f_22')
})

test('factsFor a post with no facts file is empty, not an error', () => {
  expect(factsFor({ ...getPost('uber-rain'), id: 'no-such-post', job: null }).facts).toEqual([])
})

test('importsOf finds the storyuber import', () => {
  const imps = importsOf(getPost('uber-rain'))
  expect(imps).toContain('art/diorama/storyuber/props')
  expect(imps).toContain('art/diorama/story/kit')
  expect(imps).toContain('art/posts/registry')
})

const run = async (args: string[]) => {
  const { COMMANDS } = await import('../../agent/cli')
  await import('../../agent/commands/post')
  const lines: string[] = []
  const log = vi.spyOn(console, 'log').mockImplementation((s) => { lines.push(String(s)) })
  const code = await runCommand(() => COMMANDS.post.run(args))
  log.mockRestore()
  const last = lines.filter((l) => l.startsWith('RESULT_JSON: ')).at(-1) ?? 'RESULT_JSON: {}'
  return { code, out: JSON.parse(last.slice(13)), lines }
}

test('post check uber-rain passes', async () => {
  const { code, out } = await run(['check', 'uber-rain'])
  expect(code).toBe(0)
  expect(out.ok).toBe(true)
})

test('post list shows uber-rain as a spin-off', async () => {
  const { out } = await run(['list'])
  expect(out.posts.find((p: { id: string }) => p.id === 'uber-rain')).toMatchObject({ id: 'uber-rain', mode: 'spin-off' })
})

test('post check of an unknown id refuses', async () => {
  const { code } = await run(['check', 'nope'])
  expect(code).not.toBe(0)
})
