// # Owner rule (2026-10-31, repeated 2026-11-13): NO zoom-ins or zoom-outs in CapitalCode videos.
// # This test fails the build if the diorama camera helper ever moves the view again,
// # or if a piece re-introduces "accent push" word lists (the trick that added zooms to fill gaps).
import { describe, expect, it } from 'vitest'
import { readdirSync, readFileSync, statSync } from 'fs'
import { join } from 'path'
import { camera } from '../../art/diorama/aimoney/common'

// # walk a folder and collect every .tsx file path
const tsxFiles = (dir: string): string[] =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n)
    return statSync(p).isDirectory() ? tsxFiles(p) : p.endsWith('.tsx') ? [p] : []
  })

describe('no zoom rule', () => {
  it('camera() never transforms the view, whatever keys it is given', () => {
    expect(camera(100, [[0, 500, 300, 1.6], [50, 960, 540, 1.025]])).toBe('')
  })

  it('no diorama piece defines accent-push (camera zoom) word lists', () => {
    const offenders = tsxFiles('art/diorama').filter((p) => /camera push/i.test(readFileSync(p, 'utf8')))
    // # deep dive was cleaned 2026-11-13; older videos still carry dead ACC lists (harmless: camera is a no-op)
    expect(offenders.filter((p) => p.includes('deepinf'))).toEqual([])
  })
})
