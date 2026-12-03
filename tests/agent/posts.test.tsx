// # Posts: the post model, the shared slide frame and the Uber post built on it
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import { getPost } from '../../art/posts/index'
import { PostStill } from '../../art/posts/PostStill'
import type { Ratio } from '../../art/posts/registry'

const RATIOS: Ratio[] = ['45', '916']
const html = (slide: number, ratio: Ratio) => renderToStaticMarkup(<PostStill id="uber-rain" slide={slide} ratio={ratio} />)

test('getPost(\'uber-rain\') has 5 slides, a save line, job + art "storyuber"', () => {
  const p = getPost('uber-rain')
  expect(p.slides.length).toBe(5)
  expect(p.save).toBe('Save for the next storm')
  expect(p.art).toBe('storyuber')
  expect(p.job).toBe('20261203-1740_why-your-uber-costs-more-when-it-rains')
})

test('getPost(\'nope\') throws unknown post', () => {
  expect(() => getPost('nope')).toThrow('unknown post "nope"')
})

test('PostStill renders every slide in both ratios', () => {
  const p = getPost('uber-rain')
  for (const r of RATIOS) for (let n = 1; n <= 5; n++) expect(html(n, r)).toContain(p.slides[n - 1].head[0])
})

test('9:16 hides the counter pill but keeps the save pill', () => {
  expect(html(2, '916')).not.toContain('2/5')
  expect(html(5, '916')).toContain('Save for the next storm')
  // # the 4:5 version does show the counter
  expect(html(2, '45')).toContain('2/5')
})

test('9:16 puts the save pill under the headline, clear of the scene (it covered the $17 phone at the bottom)', () => {
  expect(html(5, '916')).toContain('data-pill="text"')
  expect(html(5, '916')).not.toContain('data-pill="footer"')
  expect(html(5, '45')).toContain('data-pill="footer"')
})

test('4:5 slide 1 shows "Why? →"', () => {
  expect(html(1, '45')).toContain('Why? →')
  expect(html(1, '916')).not.toContain('Why? →')
})
