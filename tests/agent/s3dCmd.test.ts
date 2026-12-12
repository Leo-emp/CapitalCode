// # Tests for the 3D Shorts studio helpers (agent/s3d.ts)
import { mkdtempSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { expect, test } from 'vitest'
import { beatsCheck, chunkRanges, prepS3d } from '../../agent/s3d'
import { markStep, newJob } from '../../agent/jobs'

test('chunkRanges splits frames into ≤600-frame inclusive ranges', () => {
  expect(chunkRanges(1500)).toEqual([[0, 599], [600, 1199], [1200, 1499]])
  expect(chunkRanges(600)).toEqual([[0, 599]])
})

const fixtureJob = (voiced: boolean) => {
  const root = mkdtempSync(join(tmpdir(), 's3d-'))
  const dir = newJob('t', { root: join(root, 'jobs') })
  writeFileSync(join(dir, 'script.json'), JSON.stringify({ title: 't', area: 'investing', format: 'explainer', thesis: 't', chapters: [{ title: 'c', sentences: [{ id: 's1', text: 'Sam buys a house.' }, { id: 's2', text: 'Now the trick.' }] }] }))
  writeFileSync(join(dir, 'words.json'), JSON.stringify([
    { w: 'Sam', s: 0, e: 0.3, sid: 's1' }, { w: 'buys', s: 0.3, e: 0.6, sid: 's1' }, { w: 'a', s: 0.6, e: 0.7, sid: 's1' }, { w: 'house.', s: 0.7, e: 1.1, sid: 's1' },
    { w: 'Now', s: 1.5, e: 1.7, sid: 's2' }, { w: 'the', s: 1.7, e: 1.8, sid: 's2' }, { w: 'trick.', s: 1.8, e: 2.2, sid: 's2' },
  ]))
  writeFileSync(join(dir, 'voice.wav'), 'RIFF')
  if (voiced) markStep(dir, 'voice')
  return { root, dir }
}

test('s3d-prep refuses before voice, then writes data.json with frames from the last word', () => {
  const a = fixtureJob(false)
  expect(() => prepS3d(a.dir, 'x', a.root)).toThrow(/voice/)
  const b = fixtureJob(true)
  const d = prepS3d(b.dir, 'demo', b.root)
  expect(d.frames).toBe(Math.ceil((2.2 + 1.2) * 30))
  const file = join(b.root, 'art', 's3d', 'jobs', 'demo', 'data.json')
  expect(JSON.parse(readFileSync(file, 'utf8')).words[0]).toEqual({ t: 'Sam', s: 0, e: 0.3, sid: 's1' })
  expect(existsSync(join(b.root, 'public', 's3d', 'demo', 'voice.wav'))).toBe(true)
})

test('s3d-beats refuses a missing sentence and passes a full sheet', () => {
  const { dir } = fixtureJob(true)
  writeFileSync(join(dir, 'beats.json'), JSON.stringify([{ sid: 's1', set: 'street', state: 'a', action: 'house pops in', cam: 'drift' }]))
  expect(beatsCheck(dir).problems.join(' ')).toMatch(/s2/)
  writeFileSync(join(dir, 'beats.json'), JSON.stringify([{ sid: 's1', set: 'street', state: 'a', action: 'house pops in', cam: 'drift' }, { sid: 's2', set: 'street', state: 'b', action: 'Sam winks', cam: 'drift' }]))
  expect(beatsCheck(dir)).toEqual({ ok: true, problems: [] })
})
