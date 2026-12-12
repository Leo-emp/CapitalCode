// # Tests for the 3D Shorts sound library (public/sfx/s3d/library.json, spec §6c)
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { expect, test } from 'vitest'

type Entry = { category: string; files: string[]; license: string; source: string }
const lib = (): Record<string, Entry> => JSON.parse(readFileSync('public/sfx/s3d/library.json', 'utf8'))
const CUES = ['coin_drop', 'coin_pile', 'cash_count', 'register', 'card_tap', 'stamp', 'paper', 'page_flip', 'door_open', 'door_close', 'footsteps_wood', 'footsteps_street', 'keys', 'glass_set', 'cup_set', 'chair', 'typing', 'phone_buzz', 'notification', 'pop', 'squash_bounce', 'crack', 'break_glass', 'thud_soft', 'bar_grow', 'counter_tick', 'label_pop', 'sparkle', 'confetti', 'sigh_room', 'crowd_cheer_small']
const AMB = ['cafe', 'street_day', 'street_night', 'office', 'bank_lobby', 'home_quiet', 'park']
const probe = (f: string) => execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'stream=sample_rate:format=duration', '-of', 'json', join('public', f)], { encoding: 'utf8' })

test('every cue exists with ≥ 3 variants on disk, licence and source recorded', () => {
  const l = lib()
  for (const c of CUES) {
    expect(l[c], c).toBeDefined()
    expect(l[c].files.length, c).toBeGreaterThanOrEqual(3)
    for (const f of l[c].files) expect(existsSync(join('public', f)), f).toBe(true)
    expect(l[c].license.length).toBeGreaterThan(0); expect(l[c].source.length).toBeGreaterThan(0)
  }
})
test('ambience beds exist, each ≥ 20 s, all files 48 kHz', () => {
  const l = lib()
  for (const a of AMB) {
    expect(l[a]?.category, a).toBe('ambience')
    for (const f of l[a].files) expect(Number(JSON.parse(probe(f)).format.duration), f).toBeGreaterThanOrEqual(20)
  }
  for (const e of Object.values(l)) for (const f of e.files) expect(JSON.parse(probe(f)).streams[0].sample_rate, f).toBe('48000')
}, 120_000)
