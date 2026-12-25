# CapitalCode Posts Agent Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A fully autonomous agent that makes CapitalCode carousels (4:5 for IG/FB, 9:16 for TikTok; no single images, owner 2026-12-04), both from finished story Shorts and from fresh topics it finds, checks its own work and hands over ready-to-upload folders.

**Architecture:** Same split as the video agent. `cc post …` commands (TypeScript, `agent/commands/post.ts`) do the fixed steps: gates, Remotion still renders, contact sheet, package, ledger. Claude, running a new `posts.md` section of the repo's capitalcode skill, is the agent: it picks topics, researches, writes, draws scenes in code under `art/posts/`, reviews the stills and loops. Posts are data files (`makePost`) rendered by one `Post` composition through a shared `<PostFrame>`.

**Tech Stack:** TypeScript, React, Remotion 4 stills (`renderStills` in `agent/render.ts`), ffmpeg via `ff()` in `agent/audio.ts`, vitest.

**Spec:** `docs/superpowers/specs/2026-12-03-capitalcode-posts-design.md` (approved 2026-12-04). Approved look reference: `docs/posts-reference/uber_*.png`, built by `spike/posts/UberPosts.tsx`.

## Global Constraints

- Sizes: 4:5 = **1080×1350** (Instagram + Facebook share the file), 9:16 = **1080×1920** (TikTok). Scenes are drawn in 1080×1920 story space; the 4:5 slide is a 1080×1350 window starting at `crop45`.
- Carousel = **5–7 slides**. **No single-image posts** (owner 2026-12-04).
- 9:16 layout: logo top-left at top 120, text starts at y = **230**, nothing in the bottom **340 px**, no counter pill (except the save pill on the last slide). 4:5 layout: text top **70**, footer bottom **56**.
- Words: headline ≤ **2 lines**, note = one sentence ≤ **2 lines**, kicker ≤ **40** characters. No word-count limit; words must make clear, complete sense, never a paragraph.
- Numbers: important numbers/years must be cited in `facts` (ids in the facts doc); example numbers are allowed only when listed in the slide's `examples`.
- Captions + tags are required on every post (owner 2026-12-04). Caption length: **1–2 sentences**, or **5–8 sentences** when `caption.long` is true (a post that needs extra explaining); never 3–4 or more than 8; tags not counted. IG/FB caption with **5–10** tags, TikTok caption with **3–6** tags; every tag starts with `#`, has no spaces and is unique; the IG/FB caption is ≤ **2,200** characters and the TikTok caption ≤ **2,200** characters including tags; same number and banned-word rules as the slides.
- Banned sign-offs: "follow", "see you next time", "next time on", "not investment advice". ("NEXT TIME IT RAINS" as a kicker is allowed.)
- Last slide carries the save pill (`post.save`); slide 1 says "Why? →" on 4:5.
- A post's scenes import only from its own art folder, the shared kits (`art/diorama/story`, `art/rig`, `art/logo`, `art/kit`) or `art/posts/<slug>/`.
- Agent defaults: **3 posts per run**, at least **1 fresh topic** per batch, at most **3 fix rounds**, then hold (`output/posts/_held/<slug>/`), never ship below the bar.
- Fonts via the brand loader; headline Bebas Neue, kicker/body Inter, wordmark Georgia + `Emblem`.
- Code is heavily commented (owner learning rule), comments start with `// #` like the rest of the repo.
- Git: the branch `feat/capitalcode-agent` has many uncommitted changes from other sessions. **Always `git add` explicit paths only**, never `-A`/`.`.

## Review Focus

1. **A 4:5 crop that hides the action**: a `crop45` that puts the cast's head under the headline wash, or the feet under the footer. Expected: the gate refuses a `crop45` outside 0…570, and the picture rubric catches the rest. Pinned in Task 2 (`crop45 out of range`).
2. **A number written as a word or with a symbol** ("31%", "$1,825", "2012", "3×"): the number gate must still find it and demand a fact or an example. Pinned in Task 2 (`finds $1,825 / 2012 / 3× / 22%`).
3. **Re-running a render after a fix** must overwrite the old slide PNGs, not leave stale `_000000` files beside new ones. Pinned in Task 3 (`slidePath is stable per id/ratio/slide`).
4. **Packaging a post that was never rendered**, or rendered with fewer slides than the post now has: package must refuse, not ship a half folder. Pinned in Task 4 (`refuses when a slide png is missing`).
5. **The same topic twice**: a fresh topic whose slug or title already sits in the ledger must be refused by `cc post new`. Pinned in Task 5 (`refuses a topic already in the ledger`).

---

### Task 1: Post model, frame, composition, and the Uber post on it

**Files:**
- Create: `art/posts/registry.ts`, `art/posts/frame.tsx`, `art/posts/PostStill.tsx`, `art/posts/index.ts`, `art/posts/uber-rain.tsx`
- Modify: `art/compositions.tsx` (add the `Post` composition next to `Cover`)
- Test: `tests/agent/posts.test.tsx`

**Interfaces:**
- Produces (`art/posts/registry.ts`):
  ```ts
  export type Ratio = '45' | '916'
  export const POST_SIZE: Record<Ratio, { w: number; h: number }> // { '45': {w:1080,h:1350}, '916': {w:1080,h:1920} }
  export type PostSlide = { scene: React.FC; crop45: number; kicker: string; head: string[]; hot?: number; note?: string; facts?: string[]; examples?: string[] }
  export type Palette = { kicker: string; hot: string; ink: string; save: string }
  export type Post = { id: string; title: string; job: string | null; art: string; palette: Palette; slides: PostSlide[]; save: string;
    caption: { ig: string; tiktok: string; long?: boolean; tags: string[]; tiktokTags: string[] } }
  export const makePost = (p: Post): Post => p
  ```
- Produces (`art/posts/index.ts`): `POSTS: Post[]`, `getPost(id: string): Post` (throws `unknown post "<id>"`).
- Produces (`art/posts/PostStill.tsx`): `PostStill: React.FC<{ id: string; slide: number; ratio: Ratio }>`. `slide` is 1-based.
- Produces (`art/posts/frame.tsx`): `PostFrame: React.FC<{ post: Post; slide: PostSlide; n: number; total: number; ratio: Ratio }>`, the layout from the spike (`spike/posts/UberPosts.tsx`, the `UberPost` body): viewBox crop, ink wash, kicker/head/note, footer, 9:16 rules from Global Constraints. The palette replaces the spike's hard-coded colours (`NEON.amber` → `palette.kicker`, `WARM` → `palette.hot`, `INK` → `palette.ink`, `TEAL` → `palette.save`).
- Composition: `<Composition id="Post" component={PostStill} durationInFrames={1} fps={FPS} width={1080} height={1350} defaultProps={{ id: 'uber-rain', slide: 1, ratio: '45' }} calculateMetadata={({props}) => ({ width: 1080, height: POST_SIZE[props.ratio].h })} />`

- [ ] **Step 1: Write the failing tests** in `tests/agent/posts.test.tsx`:
  - `getPost('uber-rain') has 5 slides, a save line, job + art "storyuber"`: expect `slides.length` 5, `save` = `'Save for the next storm'`, `art` = `'storyuber'`, `job` = `'20261203-1740_why-your-uber-costs-more-when-it-rains'`.
  - `getPost('nope') throws unknown post`.
  - `PostStill renders every slide in both ratios`: for n in 1..5 and both ratios, `renderToStaticMarkup(<PostStill id="uber-rain" slide={n} ratio={r} />)` does not throw and contains the slide's first head line.
  - `9:16 hides the counter pill but keeps the save pill`: markup for `slide=2, ratio='916'` does not contain `2/5`; `slide=5, ratio='916'` contains `Save for the next storm`.
  - `4:5 slide 1 shows "Why? →"`.
- [ ] **Step 2: Run and see them fail.** Run: `npx vitest run tests/agent/posts.test.tsx`. Expected: FAIL (cannot find module `art/posts/index`).
- [ ] **Step 3: Implement** the files above. In `uber-rain.tsx`, move the five scenes, the umbrella helpers and the slide words from `spike/posts/UberPosts.tsx` (current version, including the umbrella pose fix and rain drawn behind the cast). Use palette `{ kicker: '#FFB547', hot: '#FFD08A', ink: '#241A2E', save: '#14B8A6' }`, `examples` on slides 1/3/4/5 for `$14`, `$31`, `$17`, `12`, `3`, `5`, `2`. Write the captions per spec §6.4: 1–2 sentences each (the Uber post needs no extra explaining), IG/FB 5–10 tags, TikTok 3–6 tags, no follow line.
- [ ] **Step 4: Run tests.** Run: `npx vitest run tests/agent/posts.test.tsx`. Expected: PASS.
- [ ] **Step 5: Pixel check against the reference.** Run: `npx remotion still art/index.tsx Post temp/posts/check/u1.png --props='{"id":"uber-rain","slide":1,"ratio":"45"}'`. Open the PNG and compare it to `docs/posts-reference/uber_45_1.png`: same scene, words and footer.
- [ ] **Step 6: Commit.** `git add art/posts tests/agent/posts.test.tsx art/compositions.tsx && git commit -m "feat(posts): post model, frame, Post composition, Uber post"`

### Task 2: Post gate

**Files:**
- Create: `agent/gates/post.ts`
- Test: `tests/agent/postGate.test.ts`

**Interfaces:**
- Consumes: `Post`, `PostSlide` (Task 1); `FactsDoc` from `agent/schema.ts`.
- Produces:
  ```ts
  export const numbersIn = (text: string): string[]   // tokens like '$14', '$1,825', '22%', '2012', '3×', '12'
  export const headFits = (line: string, size: number, width?: number): boolean  // width default 952
  export const checkPost = (post: Post, ctx: { facts: FactsDoc; importsFrom?: string[] }): string[]  // problems, [] = pass
  ```

- [ ] **Step 1: Write the failing tests** (each builds a small `Post` with `makePost` and asserts the problem text is included):
  - `slide count 5–7`: 4 slides → `'needs 5–7 slides (got 4)'`; 8 → `'(got 8)'`; 5 and 7 pass.
  - `headline ≤ 2 lines`: 3 lines → `'slide 2: headline has 3 lines (max 2)'`.
  - `kicker ≤ 40 chars` → `'slide 1: kicker is 41 characters (max 40)'`.
  - `note is one sentence`: `'One. Two.'` → `'slide 3: note must be one sentence'`.
  - `headFits`: `headFits('SAME RIDE.', 132)` true; `headFits('A VERY VERY VERY LONG HEADLINE LINE', 132)` false.
  - `finds $1,825 / 2012 / 3× / 22%`: `numbersIn('$5 → $1,825 in 2012, 3× more, 22%')` equals `['$5','$1,825','2012','3×','22%']`.
  - `uncited number fails, example or cited passes`: head `'$31 TONIGHT'` with no facts/examples → `'slide 1: "$31" is neither a cited fact nor a marked example'`. With `examples: ['$31']` it passes. With `facts: ['f_22']` and a fact `{ id: 'f_22', value: 22 }` and head `'22% MORE RIDES'`, it passes.
  - `fact id must exist`: `facts: ['f_x']` → `'slide 1: fact "f_x" is not in facts.json'`.
  - `crop45 out of range`: 600 → `'slide 1: crop45 600 is outside 0–570'`.
  - `banned sign-offs`: note `'Follow for more'` → `'slide 5: banned sign-off "follow"'`. Kicker `'NEXT TIME IT RAINS'` passes; `'see you next time'` fails.
  - `last slide needs the save line`: `save: ''` → `'the last slide needs a save line'`.
  - `imports outside the allowed folders`: `importsFrom: ['art/diorama/storybuffet/props']` with `art: 'storyuber'` → `'imports another video\'s art: art/diorama/storybuffet/props'`.
  - `captions + tags required`: an empty `caption.ig` → `'needs an Instagram/Facebook caption'`; an empty `caption.tiktok` → `'needs a TikTok caption'`; 4 IG tags → `'needs 5–10 Instagram/Facebook tags (got 4)'`; 7 TikTok tags → `'needs 3–6 TikTok tags (got 7)'`; tag `'money'` → `'tag "money" must start with #'`; tag `'#per sonal'` → `'tag "#per sonal" has a space'`; a repeated tag → `'tag "#money" is repeated'`; IG caption over 2,200 characters → `'Instagram/Facebook caption is 2201 characters (max 2200)'`.
  - `caption length`: a 3-sentence `caption.ig` → `'Instagram/Facebook caption has 3 sentences (1–2, or 5–8 with long: true)'`; a 6-sentence caption without `long` → the same problem with 6; 6 sentences with `long: true` passes; 9 sentences with `long: true` → `'… has 9 sentences (max 8)'`; 1 and 2 sentences pass. Sentences are counted by splitting on `. ! ?` followed by a space or the end, ignoring `$1.50`-style decimals.
  - `caption numbers and sign-offs`: caption `'Prices jump 40% in the rain'` with no fact or example → `'caption: "40%" is neither a cited fact nor a marked example'` (numbers in captions use the union of all slides' `facts` and `examples`); caption containing `'Follow for more'` → `'caption: banned sign-off "follow"'`.
  - `the Uber post passes`: `checkPost(getPost('uber-rain'), { facts: <the Uber job facts.json>, importsFrom: <its imports> })` equals `[]`.
- [ ] **Step 2: Run and see them fail.** `npx vitest run tests/agent/postGate.test.ts`. Expected: FAIL (module not found).
- [ ] **Step 3: Implement.**
  - `headFits`: Bebas Neue advance width ≈ **0.40 em** per uppercase character/digit, **0.22 em** per space or punctuation mark; fits if the sum × size ≤ width.
  - Head size is 132 on 4:5 (the 9:16 head is bigger, but its line count is the same, so check at 132 only).
  - Number matching: a cited number passes when the token without its `$ , % ×` symbols equals `String(fact.value)` for one of the slide's facts, or the token is listed in `examples`.
  - Allowed import prefixes: `art/diorama/${post.art}`, `art/diorama/story/`, `art/rig/`, `art/logo/`, `art/kit`, `art/posts/`.
- [ ] **Step 4: Run tests.** Expected: PASS.
- [ ] **Step 5: Commit.** `git add agent/gates/post.ts tests/agent/postGate.test.ts && git commit -m "feat(posts): post gate — slides, lines, numbers vs facts, crops, sign-offs, art imports"`

### Task 3: `cc post` check / preview / render / list

**Files:**
- Create: `agent/commands/post.ts`, `agent/posts.ts` (pure helpers)
- Modify: `agent/cli.ts` (add `await import('./commands/post')` after the cover import), `agent/paths.ts` (add `POSTS_TMP = join(ROOT,'temp','posts')`, `OUT_POSTS = join(ROOT,'output','posts')`)
- Test: `tests/agent/postsCmd.test.ts`

**Interfaces:**
- Consumes: `getPost`, `POSTS`, `Ratio` (Task 1); `checkPost` (Task 2); `renderStills(id, props, frames, outDir, prefix)` from `agent/render.ts`; `ff(args, what)` from `agent/audio.ts`.
- Produces (`agent/posts.ts`):
  ```ts
  export const slidePath = (id: string, ratio: Ratio, n: number) => string  // temp/posts/<id>/render/<ratio>/<NN>.png
  export const factsFor = (post: Post) => FactsDoc         // spin-off: temp/jobs/<job>/facts.json; fresh: temp/posts/<id>/facts.json; missing → {facts:[]}
  export const importsOf = (post: Post) => string[]        // repo-relative import paths found in art/posts/<id>.tsx and art/posts/<id>/*.tsx
  export const renderPost = async (post: Post, ratios: Ratio[], slides: number[]) => string[]  // files written
  ```
- Commands (one `register('post', …)` with subcommands):
  - `post list`: `{ id, mode: 'spin-off'|'fresh', rendered, packaged }` for each post.
  - `post check <id>`: prints problems, refuses if any.
  - `post preview <id>`: gate, then slide 1 in both ratios, then `temp/posts/<id>/preview/`.
  - `post render <id>`: gate, then all slides in both ratios (one browser via `renderStills`, renamed to `slidePath`), then `temp/posts/<id>/render/sheet.png` (the 4:5 slides `hstack`ed at 540 px wide).

- [ ] **Step 1: Write the failing tests**:
  - `slidePath is stable per id/ratio/slide`: `slidePath('uber-rain','45',2)` ends with `temp/posts/uber-rain/render/45/02.png`.
  - `factsFor reads the job facts for a spin-off`: for `uber-rain` it returns the fact `f_22`.
  - `importsOf finds the storyuber import`: it contains `art/diorama/storyuber/props`.
  - `post check uber-rain passes` (run through `runCommand`/`COMMANDS.post.run(['check','uber-rain'])` as `tests/agent/cli.test.ts` does): the result has `ok: true`.
- [ ] **Step 2: Run and see them fail.** `npx vitest run tests/agent/postsCmd.test.ts`. Expected: FAIL.
- [ ] **Step 3: Implement** the helpers and commands. `renderPost` calls `renderStills('Post', { id, slide, ratio }, [0], dir, tmpPrefix)` once per slide/ratio, then renames to `slidePath`, overwriting.
- [ ] **Step 4: Run tests.** Expected: PASS.
- [ ] **Step 5: Real render.** Run `npx tsx agent/cli.ts post render uber-rain`. Expected: RESULT_JSON `ok`, 10 PNGs (5 slides × 2 ratios) and `sheet.png`. View the sheet.
- [ ] **Step 6: Commit.** `git add agent/commands/post.ts agent/posts.ts agent/cli.ts agent/paths.ts tests/agent/postsCmd.test.ts && git commit -m "feat(posts): cc post list/check/preview/render + contact sheet"`

### Task 4: `cc post package`

**Files:**
- Modify: `agent/posts.ts`, `agent/commands/post.ts`
- Test: `tests/agent/postsCmd.test.ts` (extend)

**Interfaces:**
- Produces:
  ```ts
  export const captionText = (post: Post, where: 'ig' | 'tiktok') => string   // caption + '\n\n' + (ig: caption.tags, tiktok: caption.tiktokTags) joined by ' '
  export const readmeText = (post: Post) => string
  export const packagePost = (post: Post, date?: Date) => string             // the output folder; throws if a slide png is missing
  ```
- Output folder `output/posts/<YYYY-MM-DD>_<id>/` with `ig-fb/01..NN.png`, `tiktok/01..NN.png`, `caption_ig_fb.txt`, `caption_tiktok.txt`, `sources.txt` (reuse `sourcesTxt` from `agent/package.ts`), `sheet.png`, `README.txt` (which folder goes to which app, in slide order).
- Command: `post package <id>`.

- [ ] **Step 1: Write the failing tests**:
  - `captionText ends with the tags`: the IG caption for `uber-rain` ends with its tags joined by spaces and doesn't contain "follow".
  - `refuses when a slide png is missing`: point `slidePath` at an empty temp dir (vitest `vi.mock` of `../../agent/paths` `POSTS_TMP`); `packagePost` throws `'slide 1 (45) is not rendered — run cc post render uber-rain'`.
  - `packages a full set`: with fake PNG files created in the mocked temp dir, the folder has 5 files in `ig-fb/`, 5 in `tiktok/`, both captions, `sources.txt`, `README.txt`.
- [ ] **Step 2: Run and see them fail.** Expected: FAIL.
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Run tests.** Expected: PASS.
- [ ] **Step 5: Real package.** Run `npx tsx agent/cli.ts post package uber-rain`. Expected: the folder from the spec under `output/posts/`.
- [ ] **Step 6: Commit.** `git add agent/posts.ts agent/commands/post.ts tests/agent/postsCmd.test.ts && git commit -m "feat(posts): cc post package — upload folder, captions, sources, readme"`

### Task 5: Topics: `new`, `ledger`, `sources`, hold

**Files:**
- Modify: `agent/posts.ts`, `agent/commands/post.ts`
- Test: `tests/agent/postsCmd.test.ts` (extend)

**Interfaces:**
- Produces:
  ```ts
  export type LedgerEntry = { id: string; title: string; mode: 'spin-off' | 'fresh'; status: 'packaged' | 'held' | 'rejected'; at: string; note?: string; folder?: string }
  export const loadLedger = () => LedgerEntry[]          // temp/posts/ledger.json, [] if missing
  export const addLedger = (e: LedgerEntry) => void
  export const slugOf = (title: string) => string         // 'Why Your Uber Costs More!' → 'why-your-uber-costs-more'
  export const spinOffSources = () => { job: string; art: string; title: string }[]
  export const holdPost = (id: string, note: string) => string   // copies render/ to output/posts/_held/<id>/ + NOTE.txt, ledger status 'held'
  ```
- `spinOffSources`: jobs in `temp/jobs` whose `job.json` has `story: true`, that have `facts.json`, `script.json` and a `final.mp4`, and whose art folder `art/diorama/story<name>` exists. Find the art folder from the first `piece` id in `plan.json` via the pieces registry (`art/diorama/registry.ts`), taking the folder of the file that registers it. Drop jobs already used by a post in `POSTS` or a ledger entry. When a topic has several jobs, keep the newest.
- Commands:
  - `post new "<title>"`: refuses if `slugOf(title)` or the title is already in the ledger or `POSTS`. Otherwise writes `temp/posts/<slug>/post.json` (`{ title, angle: '', slides: [] }`) and `facts.json` (`{ facts: [] }`), and creates the empty folder `art/posts/<slug>/`.
  - `post ledger`: prints the ledger.
  - `post sources`: prints `spinOffSources()`.
  - `post hold <id> "<note>"`.
  - `post package` also records `status: 'packaged'` in the ledger.

- [ ] **Step 1: Write the failing tests**:
  - `slugOf`: `slugOf('Why Your Uber Costs More!')` = `'why-your-uber-costs-more'`.
  - `refuses a topic already in the ledger`: after `addLedger({ id: 'why-gyms-love-january', … })`, `post new "Why Gyms Love January"` refuses with `already posted`.
  - `spinOffSources finds story Shorts and skips used ones`: with the real repo, the result includes an IKEA or buffet job and does not include the Uber job (used by `uber-rain`).
  - `holdPost writes NOTE.txt and a held ledger entry`.
- [ ] **Step 2: Run and see them fail.** Expected: FAIL.
- [ ] **Step 3: Implement.** Use temp-dir mocks for the ledger tests, as in Task 4.
- [ ] **Step 4: Run tests.** Expected: PASS. Then run the whole suite: `npx vitest run`. Expected: no new failures compared with before Task 1 (note the baseline count before Task 1).
- [ ] **Step 5: Commit.** `git add agent/posts.ts agent/commands/post.ts tests/agent/postsCmd.test.ts && git commit -m "feat(posts): topics — new, ledger, spin-off sources, hold"`

### Task 6: The agent: the skill's Posts section

**Files:**
- Create: `.claude/skills/capitalcode/posts.md`
- Modify: `.claude/skills/capitalcode/SKILL.md` (one pointer line near the top: "For posts/carousels ("/capitalcode post", "/capitalcode post N", "/capitalcode post <job|topic>") read `posts.md` and follow it instead of the video steps."). Edit only that line; this file has other sessions' uncommitted edits.
- Modify: `~/.claude/skills/capitalcode/SKILL.md` description: add "and CapitalCode image posts/carousels (/capitalcode post)" so the trigger fires.
- Modify: `agent/learning.ts` `RULE_AREAS`: add `'posts'`. Test: extend `tests/agent/learning.test.ts` with `addRule` accepting area `'posts'`.

**Content of `posts.md`** (exact sections; copy the rubrics and rules verbatim from spec §5, §6.3 and §6.5):
1. **Start:** run `npx tsx agent/cli.ts learn brief` and read the rules with area `posts`. Read `docs/posts-reference/uber_45_*.png` (the minimum bar) and the spec's §5.
2. **Batch:** N = the number given or 3. Pick topics: `post sources` + `post ledger` + web search (trending money stories + evergreen mechanisms). At least 1 fresh topic. Score candidates by save-worthy takeaway, "you" hook, story that fits 5–7 scenes, not repeated.
3. **Per post:** research (facts.json: every important number/year sourced, same standard as videos) → write the slides + **captions + tags for IG/FB and TikTok** → story rubric + caption rubric loop → draw scenes (`art/posts/<slug>.tsx` + `art/posts/<slug>/`, fresh palette and art direction; spin-offs import only their own video's art) → register the post in `art/posts/index.ts` → `post check` → `post render` → **view every PNG at full size plus close crops of hands, props and text edges** → picture rubric → fix → re-render, up to 3 rounds → `post package`, or `post hold <id> "<what's wrong>"`.
4. **Never ask** during routine steps; relaunch renders after memory kills (owner rules). Render one post at a time.
5. **Report:** one message with each finished post's folder + `sheet.png`, held posts + why.
6. **Learning:** when the owner reacts to a post, run `learn rule --area=posts --source=feedback "<rule>"`, and save the memory file `feedback_capitalcode_posts_style.md`.
7. The three rubrics (story, caption, picture), verbatim from spec §6.5, plus the caption rules from spec §6.4.

- [ ] **Step 1: Write the failing test.** In `tests/agent/learning.test.ts`, test that `addRule(mem, { area: 'posts', … })` stores the rule.
- [ ] **Step 2: Run, see it fail, add `'posts'`, run, see it pass.** `npx vitest run tests/agent/learning.test.ts`.
- [ ] **Step 3: Write `posts.md`, the pointer line, and the user-level description.**
- [ ] **Step 4: Verify.** Read `posts.md` once end to end against spec §5–6. Every rubric line and every number from Global Constraints must be present.
- [ ] **Step 5: Commit.** `git add .claude/skills/capitalcode/posts.md agent/learning.ts tests/agent/learning.test.ts && git commit -m "feat(posts): posts agent skill section, posts rule area"`. For the SKILL.md pointer, use `git add -p .claude/skills/capitalcode/SKILL.md` to stage only the pointer hunk, or leave SKILL.md uncommitted and say so.

### Task 7: First real run (3 posts, fully on its own)

**Files:** whatever the agent creates under `art/posts/`, `temp/posts/`, `output/posts/`.

- [ ] **Step 1:** Run `/capitalcode post` as the owner would. Expected: 3 posts, at least 1 fresh topic, each passing `post check`, rendered, self-reviewed and packaged (or held with a note).
- [ ] **Step 2: Verify** each packaged folder: 5–7 slides per ratio, captions without "follow", `sources.txt` listing every cited fact; and view each `sheet.png` against the Uber reference.
- [ ] **Step 3: Commit** the new post files: `git add art/posts && git commit -m "feat(posts): first batch of 3 posts"`.
- [ ] **Step 4: Report** to the owner: folders, sheets, held posts and why.
