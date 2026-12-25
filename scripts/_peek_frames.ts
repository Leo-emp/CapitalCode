// # dev helper: render chosen seconds of a job's timeline to PNGs for a quick visual check (not part of the pipeline)
import { join } from 'node:path'
import { mkdirSync, rmSync } from 'node:fs'
import { readJson, loadJob } from '../agent/jobs'
import { buildTimeline, withFormatDefaults } from '../agent/timeline'
import { renderStills } from '../agent/render'
import { jobCaptions } from '../agent/captions'
import { timedTokens } from '../agent/package'

const [dir, ...secs] = process.argv.slice(2)
const plan = readJson<never>(join(dir, 'plan.json'))
const words = readJson<{ e: number }[]>(join(dir, 'words.json'))
const captions = jobCaptions(loadJob(dir), timedTokens(words as never, readJson(join(dir, 'script.json')) as never).flatMap((x) => x.toks))
const tl = buildTimeline(withFormatDefaults(plan, loadJob(dir)), words as never, words[words.length - 1].e, undefined, captions)
const out = join(dir, 'peek'); rmSync(out, { recursive: true, force: true }); mkdirSync(out, { recursive: true })
await renderStills('Episode', { timeline: tl }, secs.map((s) => Math.round(Number(s) * 30)), out, 'p')
console.log('done', out)
