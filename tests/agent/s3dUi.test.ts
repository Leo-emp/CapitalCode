// # Tests for S3D overlay logic (art/s3d/ui.tsx): karaoke lines + on-screen text load
import { expect, test } from 'vitest'
import { buildLines, lineAt, textLoad } from '../../art/s3d/ui'

const W = (t: string, s: number, sid: string) => ({ t, s, e: s + 0.25, sid })
const words = [
  W('He', 0, 's1'), W('rents', 0.3, 's1'), W('it', 0.6, 's1'), W('out', 0.8, 's1'), W('for', 1.0, 's1'), W('$2,000', 1.2, 's1'), W('a', 1.6, 's1'), W('month.', 1.8, 's1'),
  W('Now', 2.6, 's2'), W('the', 2.9, 's2'), W('trick.', 3.1, 's2'),
]

test('lines never mix sentences and stay within 22 characters', () => {
  const lines = buildLines(words, new Set())
  for (const l of lines) {
    const sids = new Set(l.words.map((w) => words.find((x) => x.s === w.s)!.sid))
    expect(sids.size).toBe(1)
    const text = l.words.map((w) => w.w).join(' ')
    if (l.words.length > 1) expect(text.length).toBeLessThanOrEqual(22)
  }
})
test('numbers and chosen key words are marked key', () => {
  const lines = buildLines(words, new Set(['trick']))
  const all = lines.flatMap((l) => l.words)
  expect(all.find((w) => w.w === '$2,000')!.key).toBe(true)
  expect(all.find((w) => w.w === 'trick.')!.key).toBe(true)
  expect(all.find((w) => w.w === 'rents')!.key).toBeFalsy()
})
test('lineAt: first line at its own start, last line until its end (never blank between)', () => {
  const lines = buildLines(words, new Set())
  expect(lineAt(lines, lines[0].from)).toBe(lines[0])
  expect(lineAt(lines, 3.1 + 0.25 + 0.3)).toBe(lines[lines.length - 1])
  for (let t = lines[0].from; t < lines[lines.length - 1].to; t += 0.05) expect(lineAt(lines, t)).not.toBeNull()
})
test('textLoad counts items on screen (from inclusive, to exclusive)', () => {
  const items = [{ from: 0, to: 2 }, { from: 1, to: 3 }, { from: 2, to: 4 }]
  expect(textLoad(1.5, items)).toBe(2)
  expect(textLoad(2, items)).toBe(2)
  expect(textLoad(4, items)).toBe(0)
})
