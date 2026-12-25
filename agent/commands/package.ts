// # CLI: package — metadata check, 3 thumbnails (Shorts: 3 covers), captions, chapters, sources, review note → output/<kind>/<Title>_date_time/
import { copyFileSync, existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs'
import { basename, join } from 'node:path'
import { COVERS } from '../../art/covers/index'
import { ff } from '../audio'
import { register } from '../cli'
import { isDone, loadJob, markStep, readJson, writeJson } from '../jobs'
import { captionsSrt, chapterLines, checkMeta, folderName, sourcesTxt } from '../package'
import { HISTORY_FILE, OUT_LONG, OUT_SHORTS } from '../paths'
import { renderStills } from '../render'
import { refuse, result } from '../result'
import type { FactsDoc, MetaDoc, PlanDoc, ScriptDoc, TimedWord } from '../schema'
import { readHistory } from './plan'
import type { CriticDoc } from './qa'
import type { Timeline } from '../timeline'

// # PNG → JPEG under YouTube's 2 MB thumbnail limit
const toJpeg = (png: string, jpg: string) => {
  for (const q of [2, 4, 6, 9]) {
    ff(['-i', png, '-q:v', String(q), jpg], 'thumbnail jpeg')
    if (statSync(jpg).size < 1_900_000) return
  }
  throw new Error(`${jpg} is over 2 MB even at low quality`)
}

// # a custom drawn cover (art/covers, owner 2026-11-08): `{ "cover": "<id>" }` in metadata.thumbnails
const drawnCover = async (dir: string, out: string, id: string, i: number) => {
  const [png] = await renderStills('Cover', { id }, [0], join(dir, 'thumbs'), `cover_${i + 1}`)
  const jpg = join(out, `thumb_${i + 1}.jpg`)
  toJpeg(png, jpg)
  return jpg
}

export const packageJob = async (dir: string, now = new Date()) => {
  const job = loadJob(dir)
  const short = job.kind === 'short'
  const meta = readJson<MetaDoc>(join(dir, 'metadata.json'))
  const script = readJson<ScriptDoc>(join(dir, 'script.json'))
  const facts = readJson<FactsDoc>(join(dir, 'facts.json'))
  const words = readJson<TimedWord[]>(join(dir, 'words.json'))
  const critic = existsSync(join(dir, 'critic.json')) ? readJson<CriticDoc>(join(dir, 'critic.json')) : null
  const qa = existsSync(join(dir, 'qa', 'report.json')) ? readJson<{ stats: object; flags: number[] }>(join(dir, 'qa', 'report.json')) : null

  const name = folderName(meta.titles[0], now)
  const out = join(short ? OUT_SHORTS : OUT_LONG, name)
  mkdirSync(out, { recursive: true })
  copyFileSync(join(dir, 'final.mp4'), join(out, `${name}_${short ? 'short' : 'long'}.mp4`))

  // # thumbnails: 3 per video — long: 1280×720 drawn from the video's own art (ThumbLong.tsx; old specs with `layout` still use Thumbnail.tsx);
  // # Short: 1080×1920 covers drawn from the Short's own art (ThumbShort.tsx)
  const thumbs: string[] = []
  if (short) {
    // # ink Shorts (2026-12-12) have no timeline.json: they only use drawn covers, so read it lazily
    const timeline = existsSync(join(dir, 'timeline.json')) ? readJson<Timeline>(join(dir, 'timeline.json')) : ({} as Timeline)
    for (const [i, raw] of meta.thumbnails.entries()) {
      const spec = raw as Record<string, any>
      if (spec.cover) { thumbs.push(await drawnCover(dir, out, spec.cover, i)); continue }
      const crop = spec.crop ? { frame: timeline.cues![spec.crop.at] + (spec.crop.offset ?? 0), x: spec.crop.x, y: spec.crop.y, w: spec.crop.w, h: spec.crop.h } : undefined
      const [png] = await renderStills('ThumbShort', { timeline, title: spec.title, bg: spec.bg, crop, character: spec.character }, [0], join(dir, 'thumbs'), `cover_${i + 1}`)
      const jpg = join(out, `thumb_${i + 1}.jpg`)
      toJpeg(png, jpg)
      thumbs.push(jpg)
    }
  } else
    for (const [i, raw] of meta.thumbnails.entries()) {
      const spec = raw as Record<string, any>
      if (spec.cover) { thumbs.push(await drawnCover(dir, out, spec.cover, i)); continue }
      const timeline = spec.style ? readJson<Timeline>(join(dir, 'timeline.json')) : null
      const crop = timeline && spec.crop ? { frame: timeline.cues![spec.crop.at] + (spec.crop.offset ?? 0), x: spec.crop.x, y: spec.crop.y, w: spec.crop.w, h: spec.crop.h } : undefined
      const [png] = spec.style
        ? await renderStills('ThumbLong', { timeline, style: spec.style, words: spec.words, accent: spec.accent, panel: spec.panel, crop, character: spec.character }, [0], join(dir, 'thumbs'), `thumb_${i + 1}`)
        : await renderStills('Thumb', spec, [0], join(dir, 'thumbs'), `thumb_${i + 1}`)
      const jpg = join(out, `thumb_${i + 1}.jpg`)
      toJpeg(png, jpg)
      thumbs.push(jpg)
    }

  // # long videos also get a separate Instagram Reel cover (owner 2026-11-13): a hand-made '<x>-ig' cover for this job,
  // # else the automatic tall version of the first drawn cover (art/covers/igauto.tsx)
  const first = (meta.thumbnails[0] as Record<string, any> | undefined)?.cover as string | undefined
  if (!short && first) {
    const hand = COVERS.find((c) => c.job === basename(dir) && c.id.endsWith('-ig'))
    const igId = hand?.id ?? `${first}-ig`
    const [png] = await renderStills('Cover', { id: igId }, [0], join(dir, 'thumbs'), 'ig_cover')
    toJpeg(png, join(out, 'ig_cover.jpg'))
  }

  const chapters = short ? [] : chapterLines(words, script)
  const sources = sourcesTxt(facts)
  // # owner rule r90: never a "not financial advice" disclaimer line, in the video OR the description (removed 2026-11-17)
  const description = [meta.description.trim(), chapters.length >= 3 ? `Chapters\n${chapters.join('\n')}` : '', sources.trim()].filter(Boolean).join('\n\n')
  writeFileSync(join(out, 'titles.txt'), meta.titles.map((t, i) => `${i + 1}. ${t}`).join('\n') + '\n')
  writeFileSync(join(out, 'description.txt'), description + '\n')
  writeFileSync(join(out, 'tags.txt'), meta.tags.join(', ') + '\n')
  writeFileSync(join(out, 'captions.srt'), captionsSrt(words, script))
  writeFileSync(join(out, 'sources.txt'), sources)
  // # owner 2026-12-08: posting caption = its own short story (relatable opener, the insight behind the video, one question,
  // # "Follow us for more!"), never the video repeated; metadata.postCaption holds it, description is only the fallback
  if (short) writeFileSync(join(out, 'captions_for_posting.txt'), `${meta.titles[0]}\n\n${(meta.postCaption ?? meta.description).trim()}\n\n${meta.tags.map((t) => `#${t.replace(/\s+/g, '')}`).join(' ')}\n`)
  writeFileSync(join(out, 'review_note.md'), [
    `# ${meta.titles[0]}`, '',
    `Thesis: ${script.thesis}`, `Area: ${script.area} · Format: ${script.format}`, '',
    // # a Critic skipped because the owner approved the video says so plainly (never "not run" or a fake score)
    '## Critic', critic ? `Score ${critic.score}/10 — ${critic.notes ?? ''}` : ((job.steps.critic as { ownerApproved?: string } | undefined)?.ownerApproved ? `skipped — owner approved: ${(job.steps.critic as { ownerApproved?: string }).ownerApproved}` : 'not run'), '',
    ...(() => {
      const st = job.steps.critic as { round?: number; flagged?: string[]; note?: string } | undefined
      return st?.flagged?.length ? [`Accepted after round ${st.round} without a further Critic pass. Director's note: ${st.note}`, 'Fixes from that round (check them while watching):', ...st.flagged.map((f) => `- [ ] ${f}`), ''] : []
    })(),
    '## QA', qa ? `${JSON.stringify(qa.stats)} · flicker flags: ${qa.flags.length}` : 'not run', '',
    '## Upload checklist',
    `- [ ] Pick a title (titles.txt) and ${short ? 'a cover (thumb_1..3.jpg, 1080×1920) — upload it in YouTube Studio on desktop (no A/B test for Shorts); post as a Short (vertical, under 3:00)' : 'a thumbnail (thumb_1..3.jpg) — A/B test with "Test & compare"; Instagram: ig_cover.jpg (1080×1920)'}`,
    '- [ ] Paste description.txt (chapters + sources included) and tags.txt',
    `- [ ] ${short ? 'Burned-in captions are in the video' : 'Upload captions.srt as English subtitles'}`,
    '- [ ] Altered/synthetic content: "No" (illustrated animation, no realistic people) — the voice is AI; mention it in the description if you prefer',
    '- [ ] Watch once end to end before publishing', '',
  ].join('\n'))

  // # history feeds the variety gate and the topic quota for later videos
  // # ink Shorts have no plan.json → no scene/slide history entries
  const plan: PlanDoc = existsSync(join(dir, 'plan.json')) ? readJson<PlanDoc>(join(dir, 'plan.json')) : ({ shots: [] } as unknown as PlanDoc)
  const hist = readHistory()
  hist.push({ job: dir, scenes: [...new Set(plan.shots.flatMap((s) => (s.kind === 'scene' ? [s.scene] : [])))],
    slides: [...new Set(plan.shots.flatMap((s) => (s.kind === 'slide' ? [s.slide] : [])))], area: script.area, format: script.format, kind: job.kind, title: meta.titles[0], date: now.toISOString() })
  writeJson(HISTORY_FILE, hist.filter((h, i, all) => all.findIndex((x) => x.job === h.job) === i))
  return { folder: out, thumbs: thumbs.length }
}

register('package', 'package <job>  — metadata.json → thumbnails, captions, description, review note in output/', async (a) => {
  const dir = a[0] ?? refuse('give the job folder')
  if (!isDone(dir, 'critic')) refuse('run critic first (the Critic must pass the video)')
  if (!existsSync(join(dir, 'metadata.json'))) refuse('metadata.json missing')
  const short = loadJob(dir).kind === 'short'
  const cues = existsSync(join(dir, 'timeline.json')) ? readJson<Timeline>(join(dir, 'timeline.json')).cues : undefined
  // # drawn covers must exist and pass the cover gate
  const { COVERS } = await import('../../art/covers/index')
  const { checkCover } = await import('../gates/cover')
  for (const t of readJson<MetaDoc>(join(dir, 'metadata.json')).thumbnails as Record<string, any>[]) {
    if (!t.cover) continue
    const cv = COVERS.find((x) => x.id === t.cover) ?? refuse(`unknown cover "${t.cover}"`)
    if ((cv.canvas === 'tall') !== short) refuse(`cover ${cv.id} is ${cv.canvas}, wrong shape for this video`)
    // # v2 covers (owner 2026-11-13+) follow the newer rules (2–4 huge words, mascot optional) and are owner-reviewed, so the old gate (hero + 3–12 words) does not apply
    if (cv.job === 'v2') continue
    const { problems } = checkCover(cv)
    if (problems.length) { for (const p of problems) console.log(`  - ${cv.id}: ${p}`); refuse(`cover ${cv.id} fails the cover gate`) }
  }
  const bad = checkMeta(readJson<MetaDoc>(join(dir, 'metadata.json')), { short, cues })
  if (bad.length) { for (const p of bad) console.log(`  - ${p}`); refuse(`metadata has ${bad.length} problem(s)`) }
  const r = await packageJob(dir)
  markStep(dir, 'package', r)
  result({ ok: true, ...r })
})
