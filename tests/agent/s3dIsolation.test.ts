// # Tests for the S3D isolation gate: every video's art is its own (owner 2026-12-12, approach B)
import { join } from 'node:path'
import { expect, test } from 'vitest'
import { checkIsolation } from '../../agent/gates/s3dIsolation'

const root = join(__dirname, '../fixtures/s3d/art/s3d/jobs')

test('a job using only its own files + the shared engine passes', () => {
  expect(checkIsolation(root, 'a')).toEqual({ ok: true, problems: [] })
})
test('importing another video’s art is refused', () => {
  const r = checkIsolation(root, 'bad1')
  expect(r.ok).toBe(false); expect(r.problems.join(' ')).toMatch(/b\/bank/)
})
test('shared object code (props, cutout, spanx) is refused, re-exports too', () => {
  expect(checkIsolation(root, 'bad2').problems.join(' ')).toMatch(/props/)
  const p = checkIsolation(root, 'bad3').problems.join(' ')
  expect(p).toMatch(/cutout/); expect(p).toMatch(/spanx/)
})
