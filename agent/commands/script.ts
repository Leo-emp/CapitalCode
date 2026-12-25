// # CLI: gate-script — validates script.json + facts.json (+ sources/*.txt) and pins the script hash
import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { register } from '../cli'
import { type AuditDoc, checkAudit } from '../gates/audit'
import { gateScript } from '../gates/script'
import { loadJob, markStep, readJson, unmarkFrom } from '../jobs'
import { refuse, result } from '../result'
import type { FactsDoc, ScriptDoc } from '../schema'
import { bannedPhrases, loadMemory } from '../learning'

export const SHORT_WORDS = [160, 360] as const
// # owner 2026-12-19 ("fix the gate"): a script the owner wrote himself (job.json "ownerScript": true) is never
// # refused for length below what still fits a Short: 530 words ≈ 2:55 at ~182 words/min (gate-video stops at 179 s)
export const OWNER_SHORT_MAX = 530
export const fileHash = (file: string) => createHash('sha256').update(readFileSync(file)).digest('hex').slice(0, 16)

export const readSources = (dir: string): string[] => {
  const d = join(dir, 'sources')
  return existsSync(d) ? readdirSync(d).filter((f) => f.endsWith('.txt')).map((f) => readFileSync(join(d, f), 'utf8')) : []
}

register('gate-script', 'gate-script <job>  — check script.json + facts.json before voicing', (a) => {
  const dir = a[0] ?? refuse('give the job folder')
  for (const f of ['script.json', 'facts.json']) if (!existsSync(join(dir, f))) refuse(`${f} missing in ${dir}`)
  const script = readJson<ScriptDoc>(join(dir, 'script.json'))
  const facts = readJson<FactsDoc>(join(dir, 'facts.json'))
  // # owner 2026-12-17: Shorts run ~50 s–2:00 like the owner refs (31–65 s) → 160–360 words (~182 words/min)
  const job = loadJob(dir), short = job.kind === 'short'
  // # a long video of a chosen length: ~182 words a minute, −10% / +12% around it
  const timed = !short && job.minutes ? { minWords: Math.round(job.minutes * 182 * 0.9), maxWords: Math.round(job.minutes * 182 * 1.12), label: `a ${job.minutes}-minute video` } : {}
  // # owner-approved shorter Short (2026-11-20 gym v2, ~70 s): job.json "shortWords": [min, max] replaces the 2–3 min range
  // # (an owner-written script ignores it: OWNER_SHORT_MAX above wins, owner 2026-12-19)
  const shortWords = (j: object) => { const w = (j as { shortWords?: unknown }).shortWords; if ((j as { ownerScript?: unknown }).ownerScript === true) return {}; return Array.isArray(w) && w.length === 2 ? { minWords: +w[0], maxWords: +w[1], label: 'an owner-approved short Short' } : {} }
  // # owner asked for a build-up before the central line (2026-11-20 gym v2): job.json "centralMaxS" moves the 10 s limit
  // # owner 2026-12-14: job.json "ownerScript": true = the owner wrote the hook himself, so the regex hook check is skipped
const centralOverride = (j: object) => { const v = (j as { centralMaxS?: unknown }).centralMaxS; const o = (j as { ownerScript?: unknown }).ownerScript === true; return { ...(typeof v === 'number' ? { centralMaxS: v } : {}), ...(o ? { ownerHook: true } : {}) } }
  const r = gateScript(script, facts, { sources: readSources(dir), banned: bannedPhrases(loadMemory()), ...(short ? ((job as { ownerScript?: unknown }).ownerScript === true ? { minWords: SHORT_WORDS[0], maxWords: OWNER_SHORT_MAX, label: 'an owner-written Short (under 3:00)' } : { minWords: SHORT_WORDS[0], maxWords: SHORT_WORDS[1], label: 'a 50 s–2 min Short' }) : timed), ...shortWords(job), ...centralOverride(job) })
  if (!r.ok) {
    for (const p of r.problems) console.log(`  - ${p}`)
    refuse(`script gate failed with ${r.problems.length} problem(s)`)
  }
  const hash = fileHash(join(dir, 'script.json'))
  // # owner rule: no voice until every line is audited for correct info, concepts and sense (audit.json for THIS script)
  const auditFile = join(dir, 'audit.json')
  const audit = checkAudit(script, facts, existsSync(auditFile) ? readJson<AuditDoc>(auditFile) : undefined, hash)
  if (audit.length) {
    for (const p of audit) console.log(`  - ${p}`)
    refuse(`accuracy audit incomplete: ${audit.length} problem(s) (script hash ${hash})`)
  }
  unmarkFrom(dir, 'facts')
  markStep(dir, 'facts', { count: facts.facts.length })
  markStep(dir, 'script', { hash, words: r.words })
  markStep(dir, 'gate_script', { hash })
  result({ ok: true, words: r.words, hash, next: 'voice' })
})
