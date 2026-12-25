// # CLI: voice — synthesises the gated script with Azure (cached per chapter), writes voice.wav + words.json
import { existsSync, rmSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { join } from 'node:path'
import { azureSynth } from '../azure'
import { register } from '../cli'
import { isDone, loadJob, markStep, unmarkFrom } from '../jobs'
import { refuse, result } from '../result'
import { whisperAligner } from '../align'
import { voiceJob } from '../voice'
import { duration } from '../audio'
import { fileHash } from './script'

// # The script must be gated, and unchanged since the gate (else re-gate first)
export const checkVoiceReady = (dir: string) => {
  if (!existsSync(join(dir, 'script.json'))) refuse(`script.json missing in ${dir}`)
  if (!isDone(dir, 'gate_script')) refuse('run gate-script first')
  const gated = loadJob(dir).steps.gate_script?.hash
  if (gated !== fileHash(join(dir, 'script.json'))) refuse('script.json changed since gate-script — run gate-script again')
}

register('voice', 'voice <job>  — Azure Andrew HD voice-over (cached), voice.wav + words.json', async (a) => {
  const dir = a[0] ?? refuse('give the job folder')
  checkVoiceReady(dir)
  const r = await voiceJob(dir, { synth: azureSynth(), align: whisperAligner })
  // # owner 2026-11-24: natural flow — cut mid-sentence pauses + even out any number still louder than its neighbours
  // # (fresh voice → drop the old un-smoothed backups first, so the script smooths THIS take)
  // # OWNER 2026-12-02 (morning): "too soft. just normal" → calm reading OFF. Later the same day (IKEA Short): "when it says
  // # numbers… sudden high note… a pause after saying numbers… make sure [they] don't happen again in the videos" →
  // # smoothing (number pitch + volume + no pause after numbers) is ON by default again; CC_SMOOTH_VOICE=0 skips it.
  if (process.env.CC_SMOOTH_VOICE !== '0') {
    for (const f of ['voice.unsmoothed.wav', 'words.unsmoothed.json']) rmSync(join(dir, f), { force: true })
    process.stderr.write(execFileSync('python', ['scripts/smooth-voice.py', dir], { encoding: 'utf8' }))
  }
  // # smoothing cuts pauses → measure the FINAL voice.wav, not the pre-smoothing length (IKEA 2026-12-02: stale 128 s vs 124.4 s)
  const dur = duration(join(dir, 'voice.wav'))
  unmarkFrom(dir, 'voice')
  markStep(dir, 'voice', { duration: +dur.toFixed(2), words: r.words.length, hash: fileHash(join(dir, 'script.json')) })
  result({ ok: true, duration: +dur.toFixed(2), words: r.words.length, next: 'plan' })
})
