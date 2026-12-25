// ============================================================
// REVOICE-CLEAN — rebuild <job>/voice.wav from the cached raw Azure take (<job>/voice/raw.wav) with the owner-approved
// clean chain (2026-11-24): plain gain + SLOW_LIMIT to -14 LUFS, no stress boost, no compressor. Word timings are
// unchanged (same raw audio), so the plan/timeline stay valid. Then `cc render <job>` remixes (-12 for Shorts) + muxes.
// Usage: npx tsx scripts/revoice-clean.ts <job dir>
// ============================================================
import { existsSync, copyFileSync } from 'node:fs'
import { join } from 'node:path'
import { normalize, SLOW_LIMIT } from '../agent/audio'

const dir = process.argv[2]
if (!dir) throw new Error('usage: revoice-clean.ts <job dir>')
const raw = join(dir, 'voice', 'raw.wav'), out = join(dir, 'voice.wav')
if (!existsSync(raw)) throw new Error(`no raw take at ${raw} (voice the job first)`)
if (existsSync(out) && !existsSync(join(dir, 'voice_fastlimit.wav'))) copyFileSync(out, join(dir, 'voice_fastlimit.wav')) // # keep the old one once
const level = normalize(raw, out, -14, '', SLOW_LIMIT)
console.log(`voice.wav rebuilt from raw: ${level.toFixed(1)} LUFS (slow limiter, no compressor)`)
