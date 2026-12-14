// Shots laid end to end must cover every frame exactly once: no gap (an empty frame flashes on
// screen, as at f873 in incomes3 v2) and no empty last frame.
import { describe, it, expect } from 'vitest'
import { shotSpans } from '../../art/s3d/film'

const shot = (from: number, to: number) => ({ id: `${from}`, from, to, cam: [], scene: () => null }) as any

describe('shotSpans', () => {
  it('leaves no gap where rounding start and length separately did', () => {
    // 29.083 s and 29.1 s style boundaries: old code gave start 872 + len 0 → a 1-frame hole
    const shots = [shot(0, 10.0167), shot(10.0167, 29.0999), shot(29.0999, 40.05)]
    const spans = shotSpans(shots, 30, 1202)
    for (let i = 1; i < spans.length; i++) expect(spans[i].start).toBe(spans[i - 1].start + spans[i - 1].dur)
  })

  it('stretches the last shot to the composition end', () => {
    const spans = shotSpans([shot(0, 5), shot(5, 65.17)], 30, 1956)
    const last = spans[spans.length - 1]
    expect(last.start + last.dur).toBe(1956)
  })

  it('covers frames 0..total-1 with random boundaries', () => {
    let seed = 7
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
    for (let run = 0; run < 200; run++) {
      const cuts = [0]
      while (cuts[cuts.length - 1] < 60) cuts.push(cuts[cuts.length - 1] + 1 + rnd() * 6)
      const shots = cuts.slice(0, -1).map((c, i) => shot(c, cuts[i + 1]))
      const total = Math.round(cuts[cuts.length - 1] * 30) + 2
      const spans = shotSpans(shots, 30, total)
      expect(spans[0].start).toBe(0)
      for (let i = 1; i < spans.length; i++) expect(spans[i].start).toBe(spans[i - 1].start + spans[i - 1].dur)
      expect(spans[spans.length - 1].start + spans[spans.length - 1].dur).toBe(total)
    }
  })
})
