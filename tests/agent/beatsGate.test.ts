// # Tests for the S3D beat sheet gate (agent/gates/beats.ts)
import { expect, test } from 'vitest'
import { gateBeats, numbersIn, type Beat } from '../../agent/gates/beats'
import type { ScriptDoc, TimedWord } from '../../agent/schema'

const script = (texts: string[]): ScriptDoc => ({ title: 't', area: 'investing', format: 'explainer', thesis: 't', chapters: [{ title: 'c', sentences: texts.map((text, i) => ({ id: `s${i + 1}`, text })) }] })
// # words: each sentence's words 0.3 s apart, sentences back to back
const timed = (sc: ScriptDoc, gap = 0.3): TimedWord[] => {
  let t = 0; const out: TimedWord[] = []
  for (const s of sc.chapters[0].sentences) { for (const w of s.text.split(' ')) { out.push({ w, s: t, e: t + 0.25, sid: s.id }); t += gap } t += 0.3 }
  return out
}
const SC = script(['Sam buys a rundown house.', 'He rents it out for two thousand dollars a month.', 'Now the trick.', 'He refinances.'])
const good: Beat[] = [
  { sid: 's1', set: 'street', state: 'boarded', action: 'house pops in boarded up, Sam waves', cam: 'drift' },
  { sid: 's2', set: 'street', state: 'rented', action: 'tenant walks in, RENTED sign slams', cam: 'hold-change', overlays: [{ kind: 'label', text: '+$2,000 / MONTH' }] },
  { sid: 's3', set: 'bank', state: 'enter', action: 'camera flies through the bank door', cam: 'dollyIn' },
  { sid: 's4', set: 'bank', state: 'loan', action: 'banker stamps the new loan', cam: 'orbit' },
]

test('a good beat sheet passes', () => {
  const r = gateBeats(good, SC, timed(SC))
  expect(r.problems).toEqual([]); expect(r.ok).toBe(true)
})
test('a missing or duplicated sentence is refused, naming the sid', () => {
  expect(gateBeats(good.filter((b) => b.sid !== 's3'), SC, timed(SC)).problems.join(' ')).toMatch(/s3/)
  expect(gateBeats([...good, good[3]], SC, timed(SC)).ok).toBe(false)
})
test('a number said in words must be on screen in that beat', () => {
  const noTag = good.map((b) => (b.sid === 's2' ? { ...b, overlays: [] } : b))
  expect(gateBeats(noTag, SC, timed(SC)).problems.join(' ')).toMatch(/s2.*2000/)
  expect(numbersIn('two thousand dollars a month')).toEqual(['2000'])
  expect(numbersIn('+$2,000 / MONTH')).toEqual(['2000'])
  expect(numbersIn('seventy five percent of one hundred eighty seven thousand')).toEqual(['75', '187000'])
  expect(numbersIn('one house into five')).toEqual([]) // # small counts are exempt unless money/percent
})
test('the same set state held longer than 4 s is refused; a moment inside resets it', () => {
  const long = script(['He waits and waits and waits and waits and waits and waits and waits and waits and waits.'])
  const b: Beat[] = [{ sid: 's1', set: 'room', state: 'idle', action: 'he waits', cam: 'drift' }]
  expect(gateBeats(b, long, timed(long)).problems.join(' ')).toMatch(/4/)
  const withMoment: Beat[] = [{ ...b[0], moments: [{ word: 'and', nth: 4, action: 'clock hand jumps' }, { word: 'and', nth: 8, action: 'he sighs' }] }]
  expect(gateBeats(withMoment, long, timed(long)).ok).toBe(true)
})
test('empty or repeated action, too many overlays and unknown camera moves are refused', () => {
  const bad: Beat[] = [
    { ...good[0], action: '' },
    { ...good[1], overlays: [{ kind: 'label', text: '$2,000' }, { kind: 'hud', text: 'a' }, { kind: 'hud', text: 'b' }, { kind: 'badge', text: 'c' }] },
    { ...good[2], cam: 'spin' },
    { ...good[3], action: good[2].action },
  ]
  const p = gateBeats(bad, SC, timed(SC)).problems.join(' | ')
  expect(p).toMatch(/s1.*action/); expect(p).toMatch(/s2.*overlays/); expect(p).toMatch(/s3.*camera/); expect(p).toMatch(/s4.*same action/)
})
