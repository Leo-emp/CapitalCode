// # Tests for the aligner safety net (voice.ts unbunch), 2026-11-17 milk Short bug
import { describe, expect, test } from 'vitest'
import { unbunch } from '../../agent/voice'

const W = (w: string, s: number) => ({ w, s, e: s + 0.2, sid: 's1' })

describe('unbunch', () => {
  test('a run of words bunched on one instant goes back to the synth times', () => {
    const synth = [W('basket', 56.3), W('and', 57.1), W('most', 57.34), W('of', 57.54), W('it', 57.66), W('snack', 59.5)]
    const aligned = [W('basket', 56.22), W('and', 58.68), W('most', 59.28), W('of', 59.28), W('it', 59.28), W('snack', 59.76)]
    const r = unbunch(synth, aligned)
    expect(r.words.map((w) => w.s)).toEqual([56.22, 57.1, 57.34, 57.54, 57.66, 59.76])
    expect(r.fixed).toBe(4)
  })
  test('good alignment (small drift, spread out) is kept', () => {
    const synth = [W('a', 1), W('b', 1.5), W('c', 2)]
    const aligned = [W('a', 1.3), W('b', 1.9), W('c', 2.4)]
    expect(unbunch(synth, aligned).fixed).toBe(0)
  })
})
