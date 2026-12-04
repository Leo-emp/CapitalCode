// # The post gate: what every carousel must pass before it is rendered
import { describe, expect, test } from 'vitest'
import { checkPost, headFits, numbersIn, postedText } from '../../agent/gates/post'
import { getPost } from '../../art/posts/index'
import { makePost, type Post, type PostSlide } from '../../art/posts/registry'
import type { FactsDoc } from '../../agent/schema'

const Scene = () => null
const slide = (o: Partial<PostSlide> = {}): PostSlide => ({ scene: Scene, crop45: 400, kicker: 'A KICKER', head: ['ONE LINE'], ...o })
// # a valid 5-slide post; each test breaks one thing
const post = (o: Partial<Post> = {}, slides?: PostSlide[]): Post => makePost({
  id: 't', title: 'T', job: null, art: 'storyuber',
  palette: { kicker: '#FFB547', hot: '#FFD08A', ink: '#241A2E', save: '#14B8A6' },
  slides: slides ?? [slide(), slide(), slide(), slide(), slide()],
  save: 'Save this',
  caption: { ig: 'A short caption.', tiktok: 'Short.', tags: ['#money', '#a', '#b', '#c', '#d'], tiktokTags: ['#money', '#a', '#b'] },
  ...o,
})
const NO_FACTS: FactsDoc = { facts: [] }
const problems = (p: Post, facts = NO_FACTS, importsFrom?: string[]) => checkPost(p, { facts, importsFrom })
const set = (k: number, o: Partial<PostSlide>) => { const s = [slide(), slide(), slide(), slide(), slide()]; s[k] = slide(o); return s }

// # owner 2026-12-04 asked for an 8-slide buffet post (5 tricks): the cap is now 8
test('slide count 5–8', () => {
  expect(problems(post({}, [slide(), slide(), slide(), slide()]))).toContain('needs 5–8 slides (got 4)')
  expect(problems(post({}, Array.from({ length: 8 }, () => slide()))).some((x) => x.includes('slides (got'))).toBe(false)
  expect(problems(post({}, Array.from({ length: 9 }, () => slide())))).toContain('needs 5–8 slides (got 9)')
  expect(problems(post())).toEqual([])
  expect(problems(post({}, Array.from({ length: 7 }, () => slide())))).toEqual([])
})

test('headline ≤ 2 lines', () => {
  expect(problems(post({}, set(1, { head: ['A', 'B', 'C'] })))).toContain('slide 2: headline has 3 lines (max 2)')
})

test('kicker ≤ 40 chars', () => {
  expect(problems(post({}, set(0, { kicker: 'K'.repeat(41) })))).toContain('slide 1: kicker is 41 characters (max 40)')
})

test('note is 1–2 sentences and fits 2 lines', () => {
  expect(problems(post({}, set(2, { note: 'One. Two. Three.' })))).toContain('slide 3: note must be 1–2 sentences')
  // # the owner-approved Uber slide 4 note has two short sentences
  expect(problems(post({}, set(2, { note: 'More cars come out. The price falls back.' })))).toEqual([])
  expect(problems(post({}, set(2, { note: 'word '.repeat(25).trim() + '.' })))).toContain('slide 3: note is too long for 2 lines (max 90 characters)')
})

test('headFits', () => {
  expect(headFits('SAME RIDE.', 132)).toBe(true)
  expect(headFits('A VERY VERY VERY LONG HEADLINE LINE', 132)).toBe(false)
  expect(problems(post({}, set(0, { head: ['A VERY VERY VERY LONG HEADLINE LINE'] })))).toContain('slide 1: headline line "A VERY VERY VERY LONG HEADLINE LINE" is too wide')
})

test('finds $1,825 / 2012 / 3× / 22%', () => {
  expect(numbersIn('$5 → $1,825 in 2012, 3× more, 22%')).toEqual(['$5', '$1,825', '2012', '3×', '22%'])
  expect(numbersIn('$1.50 a cup')).toEqual(['$1.50'])
})

describe('numbers must be fact-checked or marked as examples', () => {
  const facts: FactsDoc = { facts: [{ id: 'f_22', value: 22, asOf: '2018', source: 's', url: 'u' }] }
  test('uncited number fails, example or cited passes', () => {
    expect(problems(post({}, set(0, { head: ['$31 TONIGHT'] })))).toContain('slide 1: "$31" is neither a cited fact nor a marked example')
    expect(problems(post({}, set(0, { head: ['$31 TONIGHT'], examples: ['$31'] })))).toEqual([])
    expect(problems(post({}, set(0, { head: ['22% MORE RIDES'], facts: ['f_22'] })), facts)).toEqual([])
  })
  test('numbers in the kicker and note count too', () => {
    expect(problems(post({}, set(0, { kicker: 'IN 2012' })))).toContain('slide 1: "2012" is neither a cited fact nor a marked example')
    expect(problems(post({}, set(0, { note: 'It costs $5.' })))).toContain('slide 1: "$5" is neither a cited fact nor a marked example')
  })
  test('fact id must exist', () => {
    expect(problems(post({}, set(0, { facts: ['f_x'] })))).toContain('slide 1: fact "f_x" is not in facts.json')
  })
})

test('crop45 out of range', () => {
  expect(problems(post({}, set(0, { crop45: 600 })))).toContain('slide 1: crop45 600 is outside 0–570')
  expect(problems(post({}, set(0, { crop45: -1 })))).toContain('slide 1: crop45 -1 is outside 0–570')
})

test('banned sign-offs', () => {
  expect(problems(post({}, set(4, { note: 'Follow for more' })))).toContain('slide 5: banned sign-off "follow"')
  expect(problems(post({}, set(4, { kicker: 'NEXT TIME IT RAINS' })))).toEqual([])
  expect(problems(post({}, set(4, { kicker: 'see you next time' })))).toContain('slide 5: banned sign-off "see you next time"')
  expect(problems(post({}, set(4, { note: 'This is not investment advice.' })))).toContain('slide 5: banned sign-off "not investment advice"')
})

test('last slide needs the save line', () => {
  expect(problems(post({ save: '' }))).toContain('the last slide needs a save line')
})

test('imports outside the allowed folders', () => {
  expect(problems(post(), NO_FACTS, ['art/diorama/storybuffet/props'])).toContain('imports another video\'s art: art/diorama/storybuffet/props')
  expect(problems(post(), NO_FACTS, ['art/diorama/storyuber/props', 'art/diorama/story/kit', 'art/rig/pose', 'art/logo/Emblem', 'art/kit', 'art/posts/registry'])).toEqual([])
})

describe('captions + tags', () => {
  const cap = (o: Partial<Post['caption']>) => post({ caption: { ...post().caption, ...o } })
  test('captions + tags required', () => {
    expect(problems(cap({ ig: '' }))).toContain('needs an Instagram/Facebook caption')
    expect(problems(cap({ tiktok: '' }))).toContain('needs a TikTok caption')
    expect(problems(cap({ tags: ['#a', '#b', '#c', '#d'] }))).toContain('needs 5–10 Instagram/Facebook tags (got 4)')
    expect(problems(cap({ tiktokTags: ['#a', '#b', '#c', '#d', '#e', '#f', '#g'] }))).toContain('needs 3–6 TikTok tags (got 7)')
    expect(problems(cap({ tags: ['money', '#a', '#b', '#c', '#d'] }))).toContain('tag "money" must start with #')
    expect(problems(cap({ tags: ['#per sonal', '#a', '#b', '#c', '#d'] }))).toContain('tag "#per sonal" has a space')
    expect(problems(cap({ tags: ['#money', '#money', '#b', '#c', '#d'] }))).toContain('tag "#money" is repeated')
  })
  test('the posted text (caption + tags) is ≤ 2,200 characters', () => {
    const base = post().caption
    const extra = 2201 - postedText({ ...base, ig: '' }, 'ig').length
    const long = cap({ ig: 'a'.repeat(extra) })
    expect(postedText(long.caption, 'ig').length).toBe(2201)
    expect(problems(long)).toContain('Instagram/Facebook caption is 2201 characters (max 2200)')
  })
  test('caption length: 1–2 sentences, or 5–8 with long: true', () => {
    const n = (k: number) => Array.from({ length: k }, (_, i) => `Sentence ${'abc'[i % 3]}.`).join(' ')
    expect(problems(cap({ ig: n(3) }))).toContain('Instagram/Facebook caption has 3 sentences (1–2, or 5–8 with long: true)')
    expect(problems(cap({ ig: n(6) }))).toContain('Instagram/Facebook caption has 6 sentences (1–2, or 5–8 with long: true)')
    expect(problems(cap({ ig: n(6), tiktok: n(6), long: true }))).toEqual([])
    expect(problems(cap({ ig: n(9), long: true }))).toContain('Instagram/Facebook caption has 9 sentences (max 8)')
    expect(problems(cap({ ig: n(1) }))).toEqual([])
    expect(problems(cap({ ig: n(2) }))).toEqual([])
    // # a price with a decimal point is not a sentence end
    expect(problems(cap({ ig: 'A coffee is $1.50 at home. It is $5.50 out.' }))).toEqual(
      problems(cap({ ig: 'A coffee is cheap at home. It is dear out.' })).concat(['caption: "$1.50" is neither a cited fact nor a marked example', 'caption: "$5.50" is neither a cited fact nor a marked example']))
  })
  test('caption numbers and sign-offs', () => {
    expect(problems(cap({ ig: 'Prices jump 40% in the rain.' }))).toContain('caption: "40%" is neither a cited fact nor a marked example')
    // # a number marked as an example on any slide may appear in the caption
    expect(problems(post({ caption: { ...post().caption, ig: 'It went to $31.' } }, set(0, { examples: ['$31'] })))).toEqual([])
    expect(problems(cap({ ig: 'Follow for more.' }))).toContain('caption: banned sign-off "follow"')
  })
})

test('the Uber post passes', () => {
  // # the Uber post cites no facts (all its numbers are marked examples)
  expect(checkPost(getPost('uber-rain'), { facts: NO_FACTS, importsFrom: ['art/rig/pose', 'art/diorama/story/kit', 'art/diorama/storyuber/props', 'art/posts/registry'] })).toEqual([])
})

test('a cited number matches its fact by value, so $0.30 matches 0.3 and $2.25 matches 2.25', () => {
  const facts: FactsDoc = { facts: [{ id: 'f_p', value: 0.3, asOf: '2020', source: 's', url: 'u' }, { id: 'f_s', value: 2.25, asOf: '2020', source: 's', url: 'u' }] }
  expect(checkPost(post({}, set(1, { note: 'Potatoes: $0.30. Steak: $2.25.', facts: ['f_p', 'f_s'] })), { facts })).toEqual([])
})

test('a headline line must fit at the 9:16 size too (150 px), not only 4:5 (132 px)', () => {
  // # fits at 132 (≈908 px) but wraps at 150 (≈1032 px) — the TikTok slide wrapped to 3 lines
  expect(checkPost(post({}, set(1, { head: ['A SHARE BUYS MONEY.', 'NOT A SAY.'] })), { facts: { facts: [] } }).join('\n')).toContain('too wide')
})

test('headFits uses real Bebas widths: matches what the 9:16 renders did', () => {
  // # rendered on one line at 150 px
  expect(headFits('EVERY SINGLE NIGHT.', 150)).toBe(true)
  expect(headFits('TO DRIVERS AT HOME', 150)).toBe(true)
  // # wrapped to two lines at 150 px (wide M's)
  expect(headFits('THE MANAGER SMILES.', 150)).toBe(false)
})
