// # Tests for the script gate (spec §4 step 4, §5 guardrails, §5c monetisation)
import { describe, expect, test } from 'vitest'
import { gateScript } from '../../agent/gates/script'
import type { FactsDoc, ScriptDoc } from '../../agent/schema'

const filler = (n: number, seed: string) =>
  Array.from({ length: n }, (_, i) => `${seed} point ${"abcdefghijklmnopqrstuvwxyz"[i % 26]} explains how incentives shape what owners and buyers decide over many careful years.`)

// # A valid ~1,550-word script (Andrew HD reads ~182 wpm, measured 2026-10-24): hook with a stake, thesis, sourced numbers, sparse stress
const make = (): { script: ScriptDoc; facts: FactsDoc } => {
  const intro = [
    { id: 's1', text: 'Why would anyone pay one million dollars for a shop that earns 350,000 a year?', facts: ['f1'], central: true },
    { id: 's2', text: 'Because buyers are not paying for the past.', stress: 'past' },
  ]
  const body = filler(92, 'This').map((text, i) => ({ id: `s${i + 3}`, text }))
  return {
    script: {
      title: 'Why a small shop sells for $1M', area: 'business', format: 'explainer',
      thesis: 'Buyers pay for future earnings and risk, not for past profit alone.',
      chapters: [{ title: 'The question', sentences: intro }, { title: 'The answer', sentences: body }],
    },
    facts: { facts: [{ id: 'f1', value: 350000, unit: 'USD/year', asOf: '2026', source: 'Illustrative example', url: '' }] },
  }
}

describe('gateScript', () => {
  // # owner 2026-12-19: owner-written titles ("How to Become an Entrepreneur Step by Step for Beginners") are not refused
  test('owner-written script skips the lesson-title check', () => {
    const { script, facts } = make()
    script.title = 'How to Become an Entrepreneur Step by Step for Beginners'
    expect(gateScript(script, facts, { sources: [] }).problems.join(' ')).toMatch(/title .* sounds like a lesson/)
    expect(gateScript(script, facts, { sources: [], ownerHook: true }).problems.join(' ')).not.toMatch(/title .* sounds like a lesson/)
  })
  // # r120/r121 (owner 2026-11-18): story with a twist, never a lesson
  test('lesson-style title, chapter heading or teacher line is refused', () => {
    const { script, facts } = make()
    script.title = 'How Bonds Actually Work, Explained'
    script.chapters[1].title = 'Lesson 1: what a bond is'
    script.chapters[1].sentences[0].text = "Today we'll learn what a bond is."
    const p = gateScript(script, facts, { sources: [] }).problems.join(' ')
    expect(p).toMatch(/title .* sounds like a lesson/)
    expect(p).toMatch(/lesson\/step heading/)
    expect(p).toMatch(/sounds like a teacher/)
  })
  test('a twist title passes the story check', () => {
    const { script, facts } = make()
    script.title = "Why Airlines Sell Seats That Don't Exist"
    expect(gateScript(script, facts, { sources: [] }).problems.join(' ')).not.toMatch(/story not lesson/)
  })
  test('a good script passes', () => {
    const { script, facts } = make()
    expect(gateScript(script, facts, { sources: [] }).problems).toEqual([])
  })
  test('1,250 words is only ~7 min at the measured pace, so it is refused', () => {
    const { script, facts } = make()
    script.chapters[1].sentences = script.chapters[1].sentences.slice(0, 74)
    expect(gateScript(script, facts, { sources: [] }).problems.join(' ')).toMatch(/words/)
  })
  test('too short / too long', () => {
    const { script, facts } = make()
    script.chapters[1].sentences = script.chapters[1].sentences.slice(0, 10)
    expect(gateScript(script, facts, { sources: [] }).problems.join(' ')).toMatch(/words/)
  })
  test('a number without a fact is refused', () => {
    const { script, facts } = make()
    script.chapters[1].sentences[0].text = 'Revenue grew 40% last year.'
    expect(gateScript(script, facts, { sources: [] }).problems.join(' ')).toMatch(/number.*fact/i)
  })
  test('a fact id that does not exist is refused', () => {
    const { script, facts } = make()
    script.chapters[0].sentences[0].facts = ['f9']
    expect(gateScript(script, facts, { sources: [] }).problems.join(' ')).toMatch(/f9/)
  })
  // # r111: the 10-second gate — the central question must be marked and spoken by ~10 s (170 wpm incl. pauses)
  test('10-second gate: no line marked central is refused', () => {
    const { script, facts } = make()
    delete (script.chapters[0].sentences[0] as { central?: boolean }).central
    expect(gateScript(script, facts, { sources: [] }).problems.join(' ')).toMatch(/10-second gate: mark/)
  })
  test('10-second gate: a central question spoken after ~10 s is refused', () => {
    const { script, facts } = make()
    delete (script.chapters[0].sentences[0] as { central?: boolean }).central
    // # s1 (15 words) + s2 (8) + body s3 (~14 words each) … mark s4 → ~51 words ≈ 18 s
    ;(script.chapters[1].sentences[1] as { central?: boolean }).central = true
    expect(gateScript(script, facts, { sources: [] }).problems.join(' ')).toMatch(/10-second gate: the central question \(s4\) ends at/)
  })
  test('10-second gate: a central question inside 10 s passes', () => {
    const { script, facts } = make()
    expect(gateScript(script, facts, { sources: [] }).problems.join(' ')).not.toMatch(/10-second gate/)
  })

  // # r103/r104: the owner-approved personal hooks (no number, no question) must pass
  test('owner-approved r103 hook (personal line + twist) passes the hook check', () => {
    const { script, facts } = make()
    script.chapters[0].sentences = [{ id: 'h1', text: 'Your gym makes money every time you skip a workout.' }, { id: 'h2', text: "In fact, it's counting on it." }, { id: 'h3', text: 'Let us look closer.' }]
    expect(gateScript(script, facts, { sources: [] }).problems.join(' ')).not.toMatch(/weak hook/i)
  })

  // # 2026-12-05 owner plane hook: numbers are spelled out (voice rule), the money stake must still count
  test('spelled-out money stake passes the hook check', () => {
    const { script, facts } = make()
    script.chapters[0].sentences = [{ id: 'h1', text: 'You and Leo are sitting in identical seats.' }, { id: 'h2', text: 'But Leo paid one hundred and ninety dollars.' }, { id: 'h3', text: 'You paid two hundred and sixty.' }]
    expect(gateScript(script, facts, { sources: [] }).problems.join(' ')).not.toMatch(/weak hook/i)
  })

  // # 2026-12-06 owner-written Hero Explains hook must pass
  test('owner payday hook (broke / payday / exact steps) passes the hook check', () => {
    const { script, facts } = make()
    script.chapters[0].sentences = [{ id: 'h1', text: "If you don't want to be broke before your payday again, do these exact steps." }, { id: 'h2', text: 'Step one.' }, { id: 'h3', text: 'Open a second checking account.' }]
    expect(gateScript(script, facts, { sources: [] }).problems.join(' ')).not.toMatch(/weak hook/i)
  })

  test('weak hook (no question, stake or number in the first three sentences) is refused', () => {
    const { script, facts } = make()
    script.chapters[0].sentences = [{ id: 's1', text: 'Today we talk about shops.' }, { id: 's2', text: 'Shops are places.' }, { id: 's2b', text: 'They sell things.' }]
    expect(gateScript(script, facts, { sources: [] }).problems.join(' ')).toMatch(/hook/i)
  })
  test('banned phrases and guardrails', () => {
    const { script, facts } = make()
    script.chapters[1].sentences[1].text = 'Welcome back to the channel and smash that like button.'
    script.chapters[1].sentences[2].text = 'You should buy this stock now, it is guaranteed to double.'
    const p = gateScript(script, facts, { sources: [] }).problems.join(' ')
    expect(p).toMatch(/banned/i)
    expect(p).toMatch(/advice|guarantee/i)
  })
  test('stress: never in consecutive sentences, at most ~1 in 3, and the word must be in the sentence', () => {
    const { script, facts } = make()
    script.chapters[1].sentences[0].stress = 'explains'
    script.chapters[1].sentences[1].stress = 'explains'
    script.chapters[1].sentences[5].stress = 'zebra'
    const p = gateScript(script, facts, { sources: [] }).problems.join(' ')
    expect(p).toMatch(/consecutive/i)
    expect(p).toMatch(/zebra/)
  })
  test('copied source text (8-word overlap) is refused', () => {
    const { script, facts } = make()
    const source = script.chapters[1].sentences.slice(0, 12).map((s) => s.text).join(' ')
    expect(gateScript(script, facts, { sources: [source] }).problems.join(' ')).toMatch(/copied|overlap/i)
  })
  test('thesis, area and format are required and must be known', () => {
    const { script, facts } = make()
    script.thesis = 'Shops.'
    script.area = 'gardening' as never
    script.format = 'vlog' as never
    const p = gateScript(script, facts, { sources: [] }).problems.join(' ')
    expect(p).toMatch(/thesis/i); expect(p).toMatch(/area/i); expect(p).toMatch(/format/i)
  })
  test('duplicate sentence ids are refused', () => {
    const { script, facts } = make()
    script.chapters[1].sentences[0].id = 's1'
    expect(gateScript(script, facts, { sources: [] }).problems.join(' ')).toMatch(/duplicate/i)
  })
})
