// # Hero Explains Shorts (owner 2026-12-06): hard cuts by default, but a plan can still choose
import { expect, test } from 'vitest'
import { withFormatDefaults } from '../../agent/timeline'

test('a hero-explains job cuts hard between scenes by default', () => {
  expect(withFormatDefaults({ shots: [] } as { shots: never[]; cuts?: 'hard' }, { format: 'hero-explains' }).cuts).toBe('hard')
})
test('other jobs keep the paper wipe', () => {
  expect(withFormatDefaults({ shots: [] } as { shots: never[]; cuts?: 'hard' }, { kind: 'short' }).cuts).toBeUndefined()
})

import { gateScript } from '../../agent/gates/script'
test('a number written as words counts as a hook number', () => {
  const doc = { title: 'T', area: 'personal-finance', format: 'guide', thesis: 'a clear thesis that is long enough to pass', chapters: [{ title: 'Short', sentences: [{ id: 's1', text: 'Here are ten financial goals to hit before you turn twenty-five.', central: true }] }] }
  const r = gateScript(doc as never, { facts: [] } as never, { sources: [], minWords: 1, maxWords: 99 })
  expect(r.problems.some((p) => p.includes('weak hook'))).toBe(false)
})
