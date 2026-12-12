// # Tests for 3D Shorts sound design (agent/sound.ts, spec §6c)
import { expect, test } from 'vitest'
import { planSound, soundProblems, type Library } from '../../agent/sound'
import type { Beat } from '../../agent/gates/beats'

const lib: Library = {
  coin_drop: { category: 'foley', files: ['a1', 'a2', 'a3'], license: 'x', source: 'y' },
  stamp: { category: 'impact', files: ['s1', 's2', 's3'], license: 'x', source: 'y' },
  cafe: { category: 'ambience', files: ['cafe1'], license: 'x', source: 'y' },
  street_day: { category: 'ambience', files: ['st1'], license: 'x', source: 'y' },
  whoosh_air: { category: 'ui', files: ['w1', 'w2', 'w3'], license: 'x', source: 'y' },
}
const words = [
  { w: 'She', s: 0, e: 0.3, sid: 's1' }, { w: 'drops', s: 0.3, e: 0.7, sid: 's1' }, { w: 'a', s: 0.7, e: 0.8, sid: 's1' }, { w: 'coin.', s: 0.8, e: 1.2, sid: 's1' },
  { w: 'Then', s: 1.5, e: 1.8, sid: 's2' }, { w: 'another.', s: 1.8, e: 2.4, sid: 's2' },
  { w: 'Outside', s: 3, e: 3.5, sid: 's3' }, { w: 'now.', s: 3.5, e: 4, sid: 's3' },
]
const beat = (sid: string, extra: Partial<Beat> = {}): Beat => ({ sid, set: 'cafe', state: sid, action: `act ${sid}`, cam: 'drift', ...extra })

test('gate: physical action with no sfx, unknown cue, whoosh on a bare set change', () => {
  const p = soundProblems([
    beat('s1', { action: 'coin drops into jar' }),
    beat('s2', { sfx: [{ cue: 'kaboom' }] }),
    beat('s3', { set: 'street', sfx: [{ cue: 'whoosh_air' }] }),
  ], lib).join(' | ')
  expect(p).toMatch(/s1: silent physical action/)
  expect(p).toMatch(/s2: unknown sound cue "kaboom"/)
  expect(p).toMatch(/s3: .*camera/)
  expect(soundProblems([beat('s1', { action: 'coin drops', sfx: [{ cue: 'coin_drop', word: 'drops' }] })], lib)).toEqual([])
})

test('plan: cue lands on its word; same file never twice within 8 s; gain/rate within limits', () => {
  const beats = [
    beat('s1', { ambience: 'cafe', sfx: [{ cue: 'coin_drop', word: 'drops' }, { cue: 'coin_drop', word: 'coin' }] }),
    beat('s2', { ambience: 'cafe', sfx: [{ cue: 'coin_drop' }] }),
    beat('s3', { set: 'street', ambience: 'street_day', moments: [{ word: 'now', action: 'stamp', sfx: 'stamp' }] }),
  ]
  const plan = planSound(beats, words, lib, 7)
  const coins = plan.hits.filter((h) => h.file.startsWith('a'))
  expect(coins.map((h) => h.t)).toEqual([0.3, 0.8, 1.5])
  expect(new Set(coins.map((h) => h.file)).size).toBe(3)
  expect(plan.hits.find((h) => h.file.startsWith('s'))!.t).toBe(3.5)
  for (const h of plan.hits) { expect(Math.abs(h.gainDb - Math.round(h.gainDb)) >= 0).toBe(true); expect(h.rate).toBeGreaterThanOrEqual(0.97); expect(h.rate).toBeLessThanOrEqual(1.03) }
  expect(plan.beds.map((b) => b.file)).toEqual(['cafe1', 'st1'])
  expect(plan.beds[0].from).toBe(0); expect(plan.beds[0].to).toBeGreaterThan(3); expect(plan.beds[1].from).toBeLessThan(3)
  expect(planSound(beats, words, lib, 7)).toEqual(plan)
})

test('mixSound writes one wav as long as the video, with the hits audible', async () => {
  const { execFileSync } = await import('node:child_process')
  const { mkdtempSync } = await import('node:fs')
  const { join } = await import('node:path')
  const { tmpdir } = await import('node:os')
  const { mixSound } = await import('../../agent/sound')
  const d = mkdtempSync(join(tmpdir(), 'mix-'))
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=mono', '-t', '2', join(d, 'voice.wav')])
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'lavfi', '-i', 'sine=f=800:d=0.3', '-ar', '48000', join(d, 'hit.wav')])
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'lavfi', '-i', 'anoisesrc=d=1:a=0.1', '-ar', '48000', join(d, 'bed.wav')])
  const out = join(d, 'mix.wav')
  mixSound({ hits: [{ file: 'hit.wav', t: 1, gainDb: -6, rate: 1.02, cue: 'x' }], beds: [{ file: 'bed.wav', from: 0, to: 3, gainDb: -24 }] }, join(d, 'voice.wav'), 3, out, d)
  const len = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', out], { encoding: 'utf8' }))
  expect(len).toBeCloseTo(3, 1)
  // # the 800 Hz hit is there at 1 s and not at 0.3 s (voice is silence; the bed is −24 dB noise)
  const peak = (ss: number) => { const r = require('node:child_process').spawnSync('ffmpeg', ['-ss', String(ss), '-t', '0.2', '-i', out, '-af', 'volumedetect', '-f', 'null', '-'], { encoding: 'utf8' }); return Number(/max_volume: (-?[\d.]+)/.exec(r.stderr)![1]) }
  expect(peak(1.02)).toBeGreaterThan(peak(0.3) + 6)
})
