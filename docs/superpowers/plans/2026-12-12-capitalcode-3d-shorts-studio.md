# CapitalCode 3D Shorts Studio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A new `/capitalcode` Shorts option (`--s3d`) that turns a topic into a 1:00–2:30 9:16 Short at ref7 quality: our 2D HD cast in fresh, code-built 3D sets that change on every line, with a camera that never stops.

**Architecture:** Mirrors the Ink mode (job format flag + guide `s3d.md` + `s3d-*` commands + per-video art folder). Shared engine only: renderer/finish (`art/s3d/look.tsx`, `mats.tsx`, `film.tsx`), `HeroCard`, a motion toolkit, named camera moves, overlays, a beat-sheet gate and an isolation gate. Every set and object for a video lives in `art/s3d/jobs/<name>/` and may not import another video's art or any shared object code.

**Tech Stack:** TypeScript, Remotion 4 + `@remotion/three` + three.js / R3F, vitest, ffmpeg, Python (contact sheets), Azure Andrew HD voice (existing).

**Spec:** `docs/superpowers/specs/2026-12-12-capitalcode-3d-shorts-studio-design.md`

## Global Constraints

- 1080×1920, 30 fps, length 1:00–2:30; gate-video refuses > 179 s.
- Script words for this format: `shortWords: [150, 420]`.
- Final mix −14 LUFS, true peak ≤ −1 dBTP; when using ffmpeg `alimiter`, pass `level=disabled`.
- Render on the laptop with `--gl=angle`, in frame chunks of ≤ 600 frames with up to 3 retries per chunk; one render at a time.
- Lighting: neutral + bright, soft side daylight; no warm grade/haze/dust/heavy bloom/grain. DOF only on close-ups (`postAt`).
- Captions always (karaoke: said = white, coming = 45 % white, key/number words = `#ffcf3f`), at y 1500 ± 60; ≤ 3 other text items on screen at once; a number shows only in the sentence that says it.
- No downloaded models, no AI images; no shared objects between videos (not even window/chair/plant); `art/s3d/props.tsx` and `cutout.tsx` are off-limits to `art/s3d/jobs/**`.
- CTA "Follow for more valuable insights."; never the "not investment advice" line; hero = `who="hero"`.
- Owner checkpoints never block: the pipeline saves script + key stills for the owner and continues.
- Existing Shorts formats (hero-explains, ink, story, explainer, `--short` 360–530 words) are untouched.
- Motion: every 1 s window above 0.35 × ref7's median motion score (motion meter). Sound: same SFX file never twice within 8 s; ≥ 3 variants per cue; no whoosh on cuts/camera moves; ambience ≈ −22 dB under voice; foley 10–14 dB under voice peak.
- Commit only the files a task names (the working tree has unrelated owner changes).

## Review Focus

1. A sentence whose number is said as words ("two thousand dollars") must still be matched by its on-screen number ("$2,000") in the beat gate — normalise both sides.
2. A beat sheet that skips a sentence id or lists one twice must be refused, not silently rendered with a gap.
3. A chunked render where one chunk fails 3 times must stop with a refusal naming the frame range, never stitch a short video.
4. A job art file importing `../../props`, `../../cutout`, `../spanx/...` or `../<other job>/...` must be refused by the isolation gate, including `export … from` re-exports.
5. Karaoke must handle a word whose start time equals the line's start and the last word after its end (line stays until `to`), never flashing empty.

---

### Task 1: `--s3d` job format

**Files:**
- Modify: `agent/cli.ts:15-28`
- Test: `tests/agent/s3dFormat.test.ts`

**Interfaces:**
- Produces: `job.json` with `{ format: 's3d', kind: 'short', shortWords: [150, 420] }` for `cc new "<topic>" --s3d`.

- [ ] **Step 1: Write the failing test** `s3d flag creates a short job with format s3d and 150–420 words`: run the `new` command handler with `['three kinds of income', '--s3d']` (temp jobs dir via the env/paths helper used by `tests/agent/jobs.test.ts`), read `job.json`, assert `format === 's3d'`, `kind === 'short'`, `shortWords` equals `[150, 420]`.
- [ ] **Step 2:** `npx vitest run tests/agent/s3dFormat.test.ts` → FAIL (format undefined).
- [ ] **Step 3:** In `agent/cli.ts` add `--s3d` beside `--ink` (help text: `--s3d = 3D Shorts studio (ref7 style), 1:00–2:30`), treat it as a short, write the fields above.
- [ ] **Step 4:** Re-run → PASS. Run `npx vitest run tests/agent/cli.test.ts tests/agent/jobs.test.ts` → PASS.
- [ ] **Step 5:** `git add agent/cli.ts tests/agent/s3dFormat.test.ts && git commit -m "cc: --s3d job format (3D Shorts studio)"`

### Task 2: Motion toolkit

**Files:**
- Create: `art/s3d/act.ts`
- Test: `tests/agent/s3dAct.test.ts`

**Interfaces (all pure, `t` and `t0` in seconds):**
- `fall(t, t0, y0, yEnd, g = 9): number | null` — y under gravity; `null` before `t0`; clamps at `yEnd` once landed.
- `landedAt(t0, y0, yEnd, g = 9): number` — landing time.
- `popIn(t, t0, dur = 0.25): { s: number; sy: number }` — scale 0→1.08→1 with vertical squash `sy`; `{s:0,sy:0}` before `t0`; `{s:1,sy:1}` after `t0+dur`.
- `growTo(t, t0, dur, from, to): number` — eased (cubic out) value.
- `arc(t, t0, dur, a: V3, b: V3, h): V3 | null` — parabolic hop from a to b peaking `h` above the higher end; `null` before `t0`; `b` after.
- `slam(t, t0, drop = 0.6, dur = 0.18): { y: number; squash: number }` — drops `drop` m onto 0 with a damped bounce, settles to `{y:0,squash:1}` by `t0+dur+0.3`.
- `countUp(t, t0, dur, from, to): number` — integer, eased, exact `to` at end.
- `swap(t, t0, dur = 0.35): { a: number; b: number; puff: number }` — opacity-like weights A→B and a puff 0→1→0 peaking at `t0+dur/2`.
- `stackCount(t, times: number[]): number` — how many of `times` are ≤ t.

- [ ] **Step 1: Write the failing tests**, one per function, e.g. `fall` returns `null` at `t0-0.01`, `y0` at `t0`, `yEnd` at `landedAt+0.5`; `popIn(t0+0.25).s === 1`; `growTo(t0+dur) === to`; `arc(t0+dur/2)[1] > max(a[1], b[1])`; `slam(t0+dur+0.3)` → `{y:0,squash:1}` (toBeCloseTo 3); `countUp(t0+dur,…,60,140) === 140`; `swap(t0+dur).b === 1` and `swap(t0+dur/2).puff` is the max of 20 samples; `stackCount(1, [0, 0.5, 1, 2]) === 3`.
- [ ] **Step 2:** `npx vitest run tests/agent/s3dAct.test.ts` → FAIL (module missing).
- [ ] **Step 3:** Implement `art/s3d/act.ts` (import `V3` from `./look`).
- [ ] **Step 4:** Re-run → PASS.
- [ ] **Step 5:** Commit `art/s3d/act.ts tests/agent/s3dAct.test.ts` — "s3d: motion toolkit".

### Task 3: Named camera moves

**Files:**
- Create: `art/s3d/cam.ts`
- Test: `tests/agent/s3dCam.test.ts`

**Interfaces:**
- Consumes: `CamKey` from `art/s3d/film.tsx`.
- Produces (each returns `CamKey[]` with `u` from 0 to 1, increasing):
  - `drift(look: V3, from: V3, side = 0.25, fov = 40)` — slow lateral slide of `side` m.
  - `dollyIn(look: V3, from: V3, to: V3, fov = 40)`.
  - `orbit(look: V3, radius: number, height: number, a0: number, a1: number, fov = 40, n = 5)`.
  - `craneUp(look: V3, from: V3, toHeight: number, back = 1.5, fov = 40)` — rises and pulls back to an aerial view, look point drops with it.
  - `follow(path: V3[], lookAhead: V3, dist: number, height: number, fov = 40)` — camera trails a moving subject's path.
  - `chain(...moves: { keys: CamKey[]; share: number }[])` — joins moves into one shot; `share` values sum to 1.

- [ ] **Step 1: Write the failing tests:** every move returns ≥ 2 keys, `u[0] === 0`, last `u === 1`, `u` strictly increasing; `orbit` keys all at `radius` (±1e-6) from `look` in xz; `craneUp` last `pos[1] === toHeight`; `chain` of two moves with shares 0.4/0.6 has its join at `u = 0.4` and no duplicate `u`.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement `art/s3d/cam.ts`.
- [ ] **Step 4:** Run → PASS.
- [ ] **Step 5:** Commit — "s3d: named camera moves".

### Task 4: Overlays (karaoke, HUD row, world label, badge)

**Files:**
- Create: `art/s3d/ui.tsx`
- Test: `tests/agent/s3dUi.test.ts`

**Interfaces:**
- Consumes: job `data.json` words (`{ t: string; s: number; e: number; sid: string }[]`) from Task 7.
- Produces:
  - `type CapLine = { from: number; to: number; words: { w: string; s: number; key?: boolean }[] }`
  - `buildLines(words, keyWords: Set<string>, maxChars = 22): CapLine[]` — splits per sentence then by `maxChars`; a line's `to` is the next line's `from` (last line: last word `e + 0.6`); words containing a digit, `$` or `%` are `key`.
  - `lineAt(lines: CapLine[], t: number): CapLine | null`.
  - `<Karaoke lines={CapLine[]} />` — style per Global Constraints (Montserrat 900, 74 px, 4 px dark stroke).
  - `<HudRow panels={{ label: string; value: string; col: string }[]} from={number} to={number} />` — JetBrains Mono, panels 300×104 at y 120 (as in `art/s3d/cafe/test.tsx`).
  - `<WorldLabel p={V3} text={string} col={string} w?={number} />` — camera-facing 3D pill (canvas texture cached by text+col), `depthTest false`.
  - `textLoad(t: number, items: { from: number; to: number }[]): number` — how many overlay items are visible at `t`.
- Move the JetBrains Mono `FontFace` load into `art/s3d/ui.tsx`'s companion font loader used by `art/s3d/index.tsx` (it is already in index.tsx — keep a single loader).

- [ ] **Step 1: Write the failing tests:** `buildLines` on 2 sentences never puts words of different `sid` in one line; no line text > 22 chars unless it is one word; `lineAt(lines, lines[0].from)` is line 0 and `lineAt` at the last word's `e + 0.3` is the last line (Review Focus 5); `$2,000`, `75%`, `5` are `key`; `textLoad` counts overlaps correctly at boundaries (`from` inclusive, `to` exclusive).
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement `art/s3d/ui.tsx` (components lifted from `art/s3d/cafe/test.tsx`, logic in the tested functions).
- [ ] **Step 4:** Run → PASS.
- [ ] **Step 5:** Commit — "s3d: overlays (karaoke, HUD, world label)".

### Task 5: Beat sheet schema + gate

**Files:**
- Create: `agent/gates/beats.ts`
- Test: `tests/agent/beatsGate.test.ts`

**Interfaces:**
- Consumes: `ScriptDoc`, `TimedWord` from `agent/schema.ts`.
- Produces:
  - `type Beat = { sid: string; set: string; state: string; action: string; cam: string; overlays?: { kind: 'hud' | 'label' | 'badge'; text: string }[] }`
  - `gateBeats(beats: Beat[], script: ScriptDoc, words: TimedWord[]): { ok: boolean; problems: string[] }`
  - `numbersIn(text: string): string[]` — normalised numbers from digits ("$2,000" → "2000", "75%" → "75") and spoken words ("two thousand dollars" → "2000", "seventy five percent" → "75").

Rules (each a problem string naming the sid):
1. Every script sentence id appears exactly once, in script order (Review Focus 2).
2. `action` non-empty and not equal to the previous beat's action.
3. No (set, state) pair held for more than 4.0 s of voice time (span = first word `s` of the first beat → last word `e` of the last consecutive beat with the same pair).
4. Every number in the sentence (via `numbersIn`) appears in that beat's overlay texts or action text (Review Focus 1).
5. ≤ 3 overlays per beat; `cam` is one of `drift|dollyIn|orbit|craneUp|follow|chain|hold-change` (hold-change = camera drifts while the set changes).
6. Cuts (set changes) ≤ 1 per 5 s of voice on average.

- [ ] **Step 1: Write the failing tests:** a valid 4-sentence fixture passes; missing sid → problem mentions the sid; duplicate sid refused; "He rents it out for two thousand dollars a month." with overlay "+$2,000 / MONTH" passes, with no overlay fails; same set+state across 5 s refused; 4 overlays refused; unknown cam refused.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement `agent/gates/beats.ts`.
- [ ] **Step 4:** Run → PASS.
- [ ] **Step 5:** Commit — "s3d: beat sheet gate".

### Task 6: Isolation gate (fresh art per video)

**Files:**
- Create: `agent/gates/s3dIsolation.ts`
- Test: `tests/agent/s3dIsolation.test.ts`, fixtures `tests/fixtures/s3d/jobs/{a,b}/*.tsx`

**Interfaces:**
- Produces: `checkIsolation(jobsRoot: string, name: string): { ok: boolean; problems: string[] }` — scans every `.ts/.tsx` under `jobsRoot/name`, resolves each `import … from` and `export … from` specifier; allowed targets: inside `jobsRoot/name`, `art/s3d/{look,mats,film,act,cam,ui,hero2d}`, `art/rig/**`, `art/motion/**`, packages. Everything else (other job folders, `art/s3d/props`, `art/s3d/cutout`, `art/s3d/spanx/**`, `art/s3d/cafe/**`, `art/s3d/fx`) is a problem naming file + specifier.

- [ ] **Step 1: Write the failing tests:** fixture `a` importing `../b/sets` refused; `a` importing `../../props` refused; `export { X } from '../../cutout'` refused (Review Focus 4); `a` importing `../../act` and `../../../rig/pose` passes.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement with a regex over `from\s+['"]([^'"]+)['"]` plus `path.resolve`.
- [ ] **Step 4:** Run → PASS.
- [ ] **Step 5:** Commit — "s3d: isolation gate".

### Task 7: `s3d-*` commands (prep, beats, stills vs ref7, render)

**Files:**
- Create: `agent/commands/s3d.ts`, `scripts/s3d-compare.py`, `art/s3d/jobs/registry.ts`
- Modify: `agent/cli.ts` (import `./commands/s3d` beside `./commands/ink`), `art/s3d/index.tsx` (register every entry of `registry.ts` as a 1080×1920 composition with its own duration)
- Test: `tests/agent/s3dCmd.test.ts`

**Interfaces:**
- Consumes: Task 4 word format, Task 5 `gateBeats`, Task 6 `checkIsolation`.
- Produces:
  - `s3d-prep <job> <name>` — requires voice; copies `voice.wav` → `public/s3d/<name>/voice.wav`; writes `art/s3d/jobs/<name>/data.json` `{ job, voice, frames, words, sentences }` (frames = ceil((last e + 1.2) × 30)), like `ink-prep`.
  - `s3d-beats <job>` — runs `gateBeats` on `<job>/beats.json`; refuses with all problems.
  - `s3d-stills <job> <CompId> <frame…>` — runs `checkIsolation` first; renders stills (shared browser, `renderStills` from `agent/render`); `scripts/s3d-compare.py <out> <ref7 frames dir> <files…>` writes `compare.jpg`, each still beside the ref7 frame nearest in brightness/layout (simple: same index order from `research/references/viral_short/owner_refs/ref7/frames`, picked by the user-given `--ref=` list or evenly spaced).
  - `s3d-render <job> <CompId>` — `checkIsolation`; bundle `art/s3d/index.tsx`; `chunkRanges(frames: number, size = 600): [number, number][]`; render each chunk with `--gl=angle --concurrency=3`, up to 3 tries, refusing `chunk <a>-<b> failed 3 times` (Review Focus 3); concat; two-pass loudnorm to −14 LUFS TP −1 (as `ink-render`, no alimiter auto-gain); `final.mp4` + `qa/sheet_1fps.jpg`; marks the job's render step done.
  - `registry.ts`: `export const S3D_JOBS: { id: string; component: React.FC; frames: number }[]`.

- [ ] **Step 1: Write the failing tests:** `chunkRanges(1500)` → `[[0,599],[600,1199],[1200,1499]]`; `chunkRanges(600)` → `[[0,599]]`; `s3d-prep` on a fixture job writes `data.json` with `frames` from the last word and refuses without voice; `s3d-beats` refuses a fixture with a missing sid and passes a good one.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement the commands, the python compare sheet (PIL, 2-up pairs, 540 px wide each) and the registry wiring.
- [ ] **Step 4:** Run → PASS; `npx tsc --noEmit -p .` shows no errors in the new files.
- [ ] **Step 5:** Commit — "s3d: prep/beats/stills/render commands".

### Task 8: Guide + skill routing + ref7 scorecard

**Files:**
- Create: `.claude/skills/capitalcode/s3d.md`
- Modify: `.claude/skills/capitalcode/SKILL.md` (one routing line beside the Ink line, line 16)

**Content `s3d.md` must state (from the spec, verbatim values):** the ref7 script model and the ref8 list shape (spec §5); the look standard (§6) and text rules (§7); the 9-step pipeline (§8) mapped to commands (`cc new --s3d` → research → script gates → voice → `beats.json` + `s3d-beats` → art in `art/s3d/jobs/<name>/` registered in `registry.ts` → `s3d-stills` key frame per set + `compare.jpg` → half-scale review render (`npx remotion render art/s3d/index.tsx <Id> … --scale=0.5`) → `s3d-render` → self-check vs ref7 → package); "never stop for the owner: save script + compare.jpg for later review"; the **ref7 scorecard** (each 0–2, pass ≥ 10/12 per set): depth layers 4–5, prop density, bevel/finish, lighting neutral-bright, cast size + acting on the beat, text load ≤ 3; the motion standard (spec §6b: camera, story action, cast acting, ambient life in every frame; transitions as fly-through/whip/match cut) and sound standard (§6c: foley on every physical action, ambience per set, variety rule, no camera SFX, mix levels); build lessons from the café test (exposure ≈ 0.62, env ≤ 0.4, coloured walls, glass needs rims + highlight, hero `glow` ≈ 0.22, keep subject + action in frame mid-move).

- [ ] **Step 1:** Write `s3d.md` and the SKILL.md routing line ("For 3D Shorts studio (owner 2026-12-12, ref7 style) read `s3d.md`; it never stops for approval").
- [ ] **Step 2:** Verify: `grep -n "s3d.md" .claude/skills/capitalcode/SKILL.md` prints the line; every command named in `s3d.md` exists in `npx tsx agent/cli.ts help` output.
- [ ] **Step 3:** Commit those two files — "s3d: guide + routing".

### Task 9: Cast acting (walks, entrances, reactions, hand-offs)

**Files:**
- Create: `art/s3d/acting.ts`
- Modify: `art/s3d/hero2d.tsx` (accept `facing?: 'cam' | 'left' | 'right'`, `lean?: number`, `squash?: number`)
- Test: `tests/agent/s3dActing.test.ts`

**Interfaces:**
- Consumes: `cyclePose`, `mixPose`, `getPose`, `Pose`, `ExpressionId` from `art/rig/pose`; `act.ts`.
- Produces (pure; return `{ pose: Pose; p: V3; flip: boolean; squash: number }` for a `HeroCard`):
  - `walkPath(t, path: { at: number; p: V3 }[], stride = 14)` — position along timed waypoints, walk cycle while moving, idle when still, `flip` by direction, a 0.15 s ease-in/out.
  - `enter(t, t0, from: V3, to: V3)` / `exit(t, t0, from: V3, to: V3)` — walkPath wrappers.
  - `react(t, t0, kind: 'surprise' | 'joy' | 'worry' | 'nod')` — pose + expression for 0.8 s with an anticipation dip (squash 0.94) and overshoot hop for joy/surprise, then back to `idle`.
  - `gestureOn(t, stressTimes: number[], base: Pose)` — point/open-hand on each stressed word for 0.6 s, mixed back to `base`.
  - `handOff(t, t0, giver: V3, taker: V3): { giverPose: Pose; takerPose: Pose; item: V3 }` — reach → item travels by `arc` → take.
  - `lookAt(from: V3, target: V3): { flip: boolean; headTilt: number }`.
- Placement rule for the shared engine (not a prop): feet stay on the floor when legs are visible; the guide (Task 8) says sets must leave legs visible when a character walks (no counter hiding a walk).

- [ ] **Step 1: Write the failing tests:** `walkPath` is at waypoint 0 before its time, between waypoints moves monotonically, `flip` true when moving −x; pose differs between two frames 7 apart while moving and equals `idle` when still; `react(…, 'joy')` squash < 1 in the first 0.1 s and pose === idle after 0.8 s; `gestureOn` returns a non-base pose 0.1 s after a stress time; `handOff` item equals giver hand at t0 and taker at t0 + dur.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement `acting.ts`; extend `HeroCard` props.
- [ ] **Step 4:** Run → PASS.
- [ ] **Step 5:** Commit — "s3d: cast acting toolkit".

### Task 10: Ambient life, particles and transitions

**Files:**
- Create: `art/s3d/life.ts`, `art/s3d/particles.tsx`, `art/s3d/transition.ts`
- Test: `tests/agent/s3dLife.test.ts`

**Interfaces:**
- `life.ts` (pure motion curves the per-video art applies to its own objects): `sway(t, seed, amp = 0.04, hz = 0.35): number`, `flicker(t, seed): number` (0.85–1), `drift(t, speed, span, seed): number` (looping offset), `passBy(t, t0, dur, from: V3, to: V3): V3 | null` (a car/person crossing once), `steam(t, seed, n = 6): { p: V3; s: number; o: number }[]`.
- `particles.tsx`: `<Burst t t0 p kind="coins" | "confetti" | "sparkle" | "paper" | "dust" n seed />` — deterministic seeded particles with gravity, spin and fade (uses `fall`/`arc`); geometry and colours passed in by the job (the component only moves them).
- `transition.ts`: `flyThrough(aKeys: CamKey[], bKeys: CamKey[], dur = 0.6): { out: CamKey[]; in: CamKey[] }` (camera pushes into a doorway/window/object in A and continues from B), `whip(dir: 'l' | 'r', dur = 0.25)` returning a motion-blur amount curve `(u) => number` for PostFX, `matchCut(shape: 'circle' | 'rect')` metadata for the overlay layer.

- [ ] **Step 1: Write the failing tests:** `sway` stays within ±amp and differs by seed; `flicker` within [0.85, 1]; `passBy` null outside [t0, t0+dur] and equals `to` at the end; `steam` returns n puffs with opacity in [0,1]; `flyThrough` out-keys end where in-keys start (same `look` direction); `whip(…)(0.5)` is the peak.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement the three files; add a `motionBlur` uniform (directional, strength 0–1) to the PostFX in `art/s3d/look.tsx` for `whip`.
- [ ] **Step 4:** Run → PASS.
- [ ] **Step 5:** Commit — "s3d: ambient life, particles, transitions".

### Task 11: Motion meter (QA: never still)

**Files:**
- Create: `scripts/motion-meter.py`
- Modify: `agent/commands/s3d.ts` (`s3d-render` runs it on `final.mp4`; new `s3d-motion <job> [file]`)
- Test: `tests/agent/s3dMotion.test.ts` (calls the script on two tiny generated clips)

**Interfaces:**
- `python scripts/motion-meter.py <video> --ref <ref7.mp4>` → JSON `{ refMedian: number; threshold: number; windows: { t: number; score: number }[]; still: { from: number; to: number }[] }`. Score = mean absolute luma difference between frames 2 apart at 270 px wide, averaged per 1 s window, sampled every 0.5 s. `threshold = 0.35 × refMedian` (ref7's median window score). The first run caches ref7's median in `research/references/viral_short/owner_refs/ref7/motion.json`.
- `s3d-render` refuses (after writing `final.mp4`) with the list of still windows if any exist; `s3d-motion` prints the same for a half-scale review render.

- [ ] **Step 1: Write the failing test:** ffmpeg makes a 3 s clip of a still colour and a 3 s clip of a moving testsrc; the meter reports the still clip's every window in `still` and the moving clip none (using a fixed `--threshold 0.5` to avoid needing ref7 in the test).
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement the script (ffmpeg pipe → numpy) and the command wiring.
- [ ] **Step 4:** Run → PASS. Run it on `ref7.mp4` itself: `still` must be empty.
- [ ] **Step 5:** Commit — "s3d: motion meter".

### Task 12: Sound library (rich, varied)

**Files:**
- Create: `public/sfx/s3d/<category>/<name>_<n>.wav`, `public/sfx/s3d/library.json`, `scripts/sfx-import.py`
- Test: `tests/agent/sfxLibrary.test.ts`

**Interfaces:**
- `library.json`: `{ [cue: string]: { category: 'foley' | 'ui' | 'impact' | 'ambience'; files: string[]; license: string; source: string } }`.
- Cues at minimum (each ≥ 3 variants; ambience ≥ 1 loop of ≥ 20 s): coin_drop, coin_pile, cash_count, register, card_tap, stamp, paper, page_flip, door_open, door_close, footsteps_wood, footsteps_street, keys, glass_set, cup_set, chair, typing, phone_buzz, notification, pop, squash_bounce, crack, break_glass, thud_soft, bar_grow, counter_tick, label_pop, sparkle, confetti, sigh_room, crowd_cheer_small; ambience: cafe, street_day, street_night, office, bank_lobby, home_quiet, park.
- `scripts/sfx-import.py <src_dir> <cue>` — converts to 48 kHz mono 24-bit wav, trims silence, peak-normalises to −3 dBFS, writes variants, updates `library.json` with license + source URL given as args.
- Sources: Mixkit / Pixabay / CC0 only; the owner's licence rules (free, commercial use). Record the page URL per cue.

- [ ] **Step 1: Write the failing test:** every cue in the list above exists in `library.json`; every non-ambience cue has ≥ 3 files that exist on disk; ambience files are ≥ 20 s; every entry has a non-empty `license` and `source`; all files are 48 kHz.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Write `sfx-import.py`; source and import the sounds (download pages by hand-picked URL; listen-check a spectrogram + duration list for clipping or silence).
- [ ] **Step 4:** Run → PASS.
- [ ] **Step 5:** Commit the script, `library.json` and the wav files (check total size; if > 150 MB, store wavs on R2 like other assets and commit only `library.json` + a fetch script).

### Task 13: Sound design: cue sheet, variety rule, mixer

**Files:**
- Create: `agent/sound.ts`
- Modify: `agent/gates/beats.ts` (Beat gains `sfx?: { cue: string; at: { word?: string; offset?: number } | { t: number } }[]` and `ambience?: string`), `agent/commands/s3d.ts` (`s3d-sound <job>`; `s3d-render` mixes it)
- Test: `tests/agent/s3dSound.test.ts`

**Interfaces:**
- Consumes: `library.json` (Task 12), `Beat` (Task 5), `TimedWord`.
- Produces:
  - `planSound(beats: Beat[], words: TimedWord[], lib: Library, seed: number): { hits: { file: string; t: number; gain: number; rate: number }[]; beds: { file: string; from: number; to: number; gain: number }[] }` — resolves each cue to a variant so the same file never plays twice within 8 s, gain ±2 dB and rate ±3 % by seed; ambience beds per run of beats with the same `ambience`, 0.8 s crossfades.
  - `mixSound(plan, voiceWav, durationS, outWav)` — ffmpeg `adelay`/`amix` graph: voice, beds at −30 LUFS-ish (−22 dB relative), hits 10–14 dB under the voice peak; then the final two-pass loudnorm in `s3d-render` (−14 LUFS, TP −1).
  - Beat gate additions: an action word from a physical list (drop, slam, stamp, pay, hand, open, close, pour, break, fall, count, ring) in `action` with no `sfx` → problem "silent physical action"; an unknown cue → problem; a cue whose name contains `whoosh`/`swish` attached to a set change with no physical action → problem (no camera SFX).
  - `s3d-sound <job>` writes `<job>/sound/plan.json` + `sound/mix.wav` for listening before the render.

- [ ] **Step 1: Write the failing tests:** with a library of 3 variants and 5 hits of the same cue within 8 s, no file repeats inside 8 s (the 4th hit reuses only after 8 s, else picks the least recent); same seed → same plan, different seed → different variants; `beds` crossfade overlaps are 0.8 s; beat gate flags "He pays the bank." with no sfx and accepts it with `cash_count`; unknown cue refused; whoosh on a bare set change refused.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement `agent/sound.ts`, gate additions, `s3d-sound`, and the mix inside `s3d-render`.
- [ ] **Step 4:** Run → PASS; run `s3d-sound` on a fixture job and check `mix.wav` loudness with `lufs()` from `agent/commands/ink.ts`.
- [ ] **Step 5:** Commit — "s3d: sound design + mixer".

### Task 14: Proof Short — "three kinds of income"

**Files:**
- Create: job folder via `cc new`, `art/s3d/jobs/incomes3/*.tsx` (fresh sets/props), entry in `art/s3d/jobs/registry.ts`

Follow `s3d.md` end to end. Script in the ref7 story model (spec §11): one named person builds active, passive and portfolio income step by step with real numbers, "Now the trick", twist, 3–5 word punchline, honest risk, close, CTA. Start clean (no café-test or Income-loop files).

- [ ] **Step 1:** `npx tsx agent/cli.ts new "three kinds of income" --s3d`; research + facts; script; `run` gates pass (gate-script within 150–420 words, audit ok). Save script for the owner.
- [ ] **Step 2:** Voice (existing `cc run`); `s3d-prep <job> incomes3`.
- [ ] **Step 3:** Write `beats.json` (with `sfx` cues and `ambience` per beat); `s3d-beats <job>` → ok; `s3d-sound <job>` and listen to `sound/mix.wav`.
- [ ] **Step 4:** Build one set at a time; per set `s3d-stills` one key frame; `compare.jpg` scored ≥ 10/12 on the ref7 scorecard (write scores to `<job>/scorecard.json`); fix until it passes.
- [ ] **Step 5:** Half-scale review render; 2 fps contact sheet; `s3d-motion` on it shows no still windows; fix framing/actions/text-load/motion issues.
- [ ] **Step 6:** `s3d-render <job> Incomes3` → `final.mp4`; verify duration 60–150 s, −14 ± 0.5 LUFS, TP ≤ −1, motion meter clean, no sound file repeated within 8 s, 1 fps sheet reviewed against ref7.
- [ ] **Step 7:** Package (covers per covers.md, titles); hand off with folder path, runtime, scorecard, open issues. Commit the job art + registry entry.

---

## Self-review notes

- Spec §6b motion → Tasks 2, 3, 9, 10, 11; §6c sound → Tasks 12, 13.
- Spec §4 shared layer → Tasks 2–4, 6; §5 → Task 8 + 9; §6–7 → Tasks 4, 5, 8; §8 steps → Tasks 5, 7, 8; §9 "one more option" → Task 1 (other formats untouched); §11 → Task 9. Critic replaced by self-check (spec §8.9) → Task 8/9.
- Names used across tasks: `gateBeats`, `checkIsolation`, `chunkRanges`, `buildLines`, `S3D_JOBS`, `data.json` word shape `{t,s,e,sid}` — consistent.
