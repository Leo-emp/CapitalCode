// # Tests for the motion meter (scripts/motion-meter.py): still footage is flagged, moving footage is not
import { execFileSync } from 'node:child_process'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { expect, test } from 'vitest'

const meter = (file: string) => JSON.parse(execFileSync('python', ['scripts/motion-meter.py', file, '--threshold', '0.5'], { encoding: 'utf8' }))

test('a still clip is all still windows; a moving clip has none', () => {
  const d = mkdtempSync(join(tmpdir(), 'motion-'))
  const still = join(d, 'still.mp4'), moving = join(d, 'moving.mp4')
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'lavfi', '-i', 'color=c=0x336699:s=320x568:d=3:r=30', '-pix_fmt', 'yuv420p', still])
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'lavfi', '-i', 'testsrc2=s=320x568:d=3:r=30', '-pix_fmt', 'yuv420p', moving])
  const s = meter(still), m = meter(moving)
  expect(s.still).toEqual([{ from: 0, to: 3 }])
  expect(m.still).toEqual([])
})
