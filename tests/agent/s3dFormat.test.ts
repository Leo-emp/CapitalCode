// # Tests for the job-format flags of `cc new` (3D Shorts studio = --s3d, owner 2026-12-12)
import { expect, test } from 'vitest'
import { formatFields } from '../../agent/formats'

test('--s3d makes a short job with format s3d and 150–420 words', () => {
  expect(formatFields(['three kinds of income', '--s3d'])).toEqual({ short: true, fields: { format: 's3d', shortWords: [150, 420] } })
})
test('existing formats are unchanged', () => {
  expect(formatFields(['x', '--ink'])).toEqual({ short: true, fields: { format: 'ink', shortWords: [170, 250] } })
  expect(formatFields(['x', '--hero'])).toEqual({ short: true, fields: { format: 'hero-explains', shortWords: [120, 300] } })
  expect(formatFields(['x', '--short'])).toEqual({ short: true, fields: {} })
  expect(formatFields(['x'])).toEqual({ short: false, fields: {} })
})
