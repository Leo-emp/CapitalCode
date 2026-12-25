---
name: capitalcode
description: Makes a complete production-grade CapitalCode 16:9 finance video (8–10 min) from one prompt — topic research, facts, script, Azure voice, visual plan, chunked render, QA, independent Critic, upload pack — resumes an unfinished job, and learns from owner feedback, approvals, references and results. Use for "/capitalcode", "/capitalcode <topic idea>", "resume capitalcode", and any feedback on a CapitalCode video.
---

# /capitalcode — the director

You are the director of CapitalCode, a premium faceless money-media channel
("how the money actually works", calm, data-backed, dark Alux style). You do the
thinking (Topic Scout, Researcher, Scriptwriter, Visual Director, Publisher);
the CLI does the deterministic work and **gates** every artefact. The owner's
only job is the final review, so run the whole pipeline without asking.

**For posts/carousels ("/capitalcode post", "/capitalcode post N", "/capitalcode post <job|topic>") read `posts.md` and follow it instead of the video steps.**

**For Ink Shorts (owner 2026-12-11: ref5 self-storage style, paper band + word-synced headline captions + ink outlines + halftone, our light-faced "you") read `ink.md` and follow it. It stops for the owner's script approval before any voice or drawing.**
**For 3D Shorts Studio Shorts (owner 2026-12-12: ref7 Fintoonz look, real 3D sets + our 2D HD cast, moving camera, rich sound; "/capitalcode 3d <topic>") read `s3d.md` and follow it. Every set is written fresh for that script; never ask the owner mid-run.**
**For Hero Explains Shorts (how-to steps told to "you", the owner's penguin-ref style with our hero; "/capitalcode hero <topic>") read `hero-explains.md` and follow it. It stops for the owner's script approval before any voice or drawing.**

- Run everything from `C:\Users\User\capitalcode`: `npx tsx agent/cli.ts <cmd>`
  (below written as `cc <cmd>`).
- Every command ends with `RESULT_JSON: {...}`. `[REFUSED] reason` (exit 1) means
  fix the cause and re-run the same command; never skip a step or edit job.json.
- Spec (binding): `docs/superpowers/specs/2026-10-23-capitalcode-agent-design.md`.
- Craft doctrine: `taste/capitalcode.md`. Read it in full at the start of every run.
- Secrets live in `.env.local`; never print them.

## 0. Start of every run: learn first

1. `cc learn brief` → read the whole brief. **Every owner rule is binding.** Approval
   stats and results tell you what works; lean into it.
2. `cc catalog` → read `temp/catalog.md` (every usable scene, anchor, prop, pose,
   expression, cast member, slide kind + data shape, sfx). Use only these ids.
3. `cc doctor` → keys, ffmpeg, fonts, sfx, disk, Node in seconds. Fix anything BAD first.
4. `cc status` → if the newest job is unfinished, **resume it** with `cc run <job>`
   instead of starting a new one (unless the owner gave a new topic).

**`cc run <job>` is the engine:** it runs every automatic step in order (gate-script →
voice → gate-plan → render → gate-video → critic check → package), re-gates any edited
script or plan, checks the machine before slow or paid steps, and stops with
`needs: …` when only you can write the next file. After any crash or fix, just run it
again: voice is cached per chapter and render per chunk (keyed by the exact art each
chunk shows), so nothing paid or slow repeats.

## 1. Topic (Topic Scout)

- `cc research` → `temp/research/outliers.json`: `quota.area` is the area to make
  next (owner topic split); `outliers` are videos at ≥ 2× their channel median.
- Choose a story inside the quota area, inspired by what the outliers prove viewers
  want, but with **our own angle and thesis** (never a copy of an outlier's title
  or structure). Check `temp/history.json`: no topic covered in the last 30 videos,
  never the same area 3 videos in a row. Rotate the format (explainer, list, guide,
  case-study, comparison, news) and the hook type.
- If the owner named a topic, use it (still find the angle).
- `cc new "<working title>"` → job folder under `temp/jobs/`.

## 2. Research & facts (Researcher)

- Find every number from a real source (FRED, World Bank, US Treasury, SEC EDGAR,
  company filings, CoinGecko, Yahoo Finance, reputable news). Use WebSearch/WebFetch.
- `facts.json`: `{ "facts": [{ "id": "f1", "value": 4.2, "unit": "%", "asOf": "2026-09", "source": "FRED", "url": "https://…", "note": "…" }] }`
- Save the source text you read as `sources/<n>.txt` in the job (the gate checks we
  never copy it). Illustrative examples are labelled as examples on screen.

## 3. Script (Scriptwriter)

**First read `taste/scriptwriting.md` in full — the owner's Master Scriptwriting System (2026-11-22). It is binding for
every script, long or Short:** story DNA, the five stages (investigate → discover the angle → architecture → write →
editorial review and rewrite), hook rules, banned openers/filler transitions, factual integrity, the ending, and the
10-question editorial check. Show the owner the chosen angle + structure (and why) and the full script before voicing.

`script.json`:
```json
{ "title": "…", "area": "investing", "format": "explainer",
  "thesis": "one sentence the whole video argues",
  "chapters": [{ "title": "Hook", "sentences": [
    { "id": "s1", "text": "…", "facts": ["f1"], "stress": "half" },
    { "id": "s2", "text": "…so why does it cost so much?", "central": true } ] }] }
```
- **10-second gate (owner rule r111, 2026-11-17):** mark the ONE line that states the central question of the
  whole video with `"central": true`. `gate-script` refuses the script unless that line is marked and ends by
  ~10 s (estimated at 170 words/min including pauses ≈ the first ~28 words). Tighten the opening if it fails.
- **~1,550 words** (gate window 1,450–1,850; Andrew reads ~182 words/min) = 8–10 min. Hook (mystery/stakes,
  first 2 sentences, no greeting) → brand moment (~0:20) → 3–5 chapters → payoff →
  one-line outro.
- One clear thesis, argued with **our own calculation, comparison or chart** from
  real data. Short spoken sentences; numbers written as you want them said.
- Every sentence with a number lists its fact ids. `stress` (optional) is one word
  in the sentence: ≤ 1 per 3–4 sentences, never two sentences in a row.
- No advice ("you should buy"), no predictions as fact, no hype, no accusations
  without a court/regulator source.
- **Accuracy audit (owner rule 2026-10-28, gate-enforced): every video's info, concepts and explanation
  must be correct and make complete sense.** Before voicing, write `audit.json` for the current script
  (`scriptHash` = the hash gate-script prints): for EVERY sentence a `verdict: "ok"` and a real `why`
  (the source/maths behind it, and how it follows from the line before); for every fact whose source is
  "CapitalCode calculation", re-do it a second, independent way (a fresh script in another language) in
  `calcs`; and a `realityCheck` comparing the headline result with an outside source. Check concepts
  against how things really work (e.g. do these miles expire? is it revenue or profit? is it every bank
  or one?) — cut or reword anything not certainly true. Any script edit → re-audit (the hash changes).
- `cc run <job>` (or `cc gate-script <job>`) → fix every listed problem in one pass, re-run until ok.

## 4. Voice (Narrator)

Done by `cc run`: Azure Andrew HD, cached per chapter (a fix re-voices only what
changed) → `voice.wav` + `words.json` (every word with start/end and sentence id).

## 5. Visual plan (Visual Director)

**Casino style only (owner rule 2026-11-02, enforced by gate-plan):** the casino video is the
reference. Each scene = one big detailed subject in a setting that stays put, continuous
in-scene motion, the cast acting (Buffett/Person/Mini), gestures on spoken words via `gestB`.
NEVER the old cluttered style: no `Stages` slide-in cards, no `Extras` filler markers, no
objects covering faces/text/each other, nothing cut off at the edge. Hit the change rate
with real motion and acting on words, never by adding clutter. gate-plan refuses any piece
that uses Stages/Extras.

**Before drawing anything (mandatory, owner 2026-10-31 after the sticker failure happened twice):**
1. Re-read the Visuals section of `taste/capitalcode.md` (THE STYLE + BANNED) and
   `docs/superpowers/specs/2026-10-25-capitalcode-diorama-style-design.md`. Never copy the
   previous video's scene files as a template.
2. Draw ONE scene first, render a ~30 s clip of it (`renderMedia` frame range or stills
   every 0.5 s), check it against BANNED yourself, then show the owner and wait for OK
   before drawing the rest. Skip only if the owner already approved this look for this video.
3. When a gate fails on density, fix it by transforming the drawing, never by adding pop-ups.

Read `words.json` and write `plan.json`: `{ "shots": [...], "sfx": [...] }`.
A **cue** is a spoken word: `{ "sentence": "s12", "word": "million", "nth": 1 }`
(word omitted = first word of the sentence). Everything lands on its word.

- **Pictures, not text (owner 2026-10-30, learn rules r36/r37):** an illustration is a DRAWING —
  objects, characters acting, picture-charts — never headline text. Every spoken line needs a
  picture that still explains it with the text removed; captions are small labels only and never
  fill an illustration gap. A diorama piece's `beats` list only cues that drive a drawing (never
  Headline-only cues; `node temp/visual-beats.cjs <piece files>` sets them), so the plan gate
  fails on text-only stretches. Keep frames clean: one main picture group at a time (clear the
  last one first), presenter left, picture middle-right, headline top, at most 3–4 big objects,
  no overlaps. Still review asks both: "picture, not text?" and "clean, not messy?".

- **Living film (owner 2026-10-24, spec docs/superpowers/specs/2026-10-24-capitalcode-living-film-design.md):**
  every line is SHOWN as it is said, by characters who act, objects that do things, and a
  camera that goes to what is named. Plan in beats of 2–3 words, sentence by sentence:
  - **verb → character action** (walk there with `path`, hand it over with `give`, a pose like
    point/celebrate/facepalm, a prop picked up on the word)
  - **noun → object or camera** (the prop pops in on its word, or `camera` glides to the spot)
  - **feeling → expression** (a track key with `expression`; it melts in over 8 frames)
  - **idea → metaphor/vignette** (crowd-giant, slice-grows, tracks, house-of-cards,
    money-mountain, see-saw, crowd, grid, circles + the older ones — temp/catalog.md;
    examples in art/vignettes/samples.ts)
  - **key number/word → kinetic `text`** now and then (owner: "occasionally where relevant";
    ≤ 2 per shot)
  - between related shots use `enter: { zoomInto: spot }` (the next shot grows out of a door,
    window, coin…) instead of a cut
  - worlds: `night` for ~70% of scene shots, `teal` for ~30% (chapter changes, flashbacks,
    inside places)
- **Gate-enforced density:** every sentence has its own shown event (chapter openers count
  through the card) and never > 2 s without one; rendered video must change at least every
  1.5 s. Counts: vignette steps, slide items, meaningful props (not question/exclamation/tick/
  cross/warning/magnifier/clock/calendar), hand-overs, slams, camera keys, walk legs, action
  poses / changes of feeling, kinetic text. Talk poses (idle/talk/present) do not count, and
  never plan what the engine adds itself: blinks, breathing, glances, sway, talk gestures
  while the voice speaks, camera drift, camera follow of a walker.
- Shot kinds: `brand` (once, ~0:20), `chapter` (`n`, `title`) at each chapter,
  `vignette` (`vignette` id + `data` + `at` cues, one per step, + optional `heading`),
  `scene` (scene id + `actors` with pose/expression track on cues + `props` on cues
  + optional `slam` key words, `time`/`tone`/`framing`/`variant`), `slide`
  (`slide` kind + `heading` + `data` + `at` cues, one per item, + `source` line).
- Example scene shot:
  `{ "id": "sh3", "kind": "scene", "start": {"sentence": "s5"}, "scene": "shop-street", "framing": "medium",
     "actors": [{ "who": "hero", "anchor": "stand", "track": [{ "at": {"sentence": "s5"}, "pose": "think", "expression": "thinking" }, { "at": {"sentence": "s6", "word": "million"}, "pose": "point", "expression": "shocked" }] }],
     "props": [{ "id": "cash-stack", "anchor": "prop1", "at": {"sentence": "s6", "word": "million"} }] }`
- Pace (gate-enforced): a slide shows its first item within 1 s of its cut (start the
  shot ON the word that brings the first item); at most 3 slams per long video (1 per
  Short), saved for payoff lines; brand card by 0:25; first shot on s1; median shot 6–14 s, none over 30 s;
  text (slides + 2 s per slam + 1.5 s per kinetic text) ≤ 25% of runtime (Shorts ≤ 35%) —
  pictures carry the video, slides only for the key numbers; never the same scene twice in a row; vary chart types;
  scene set must not repeat a recent video (> 60% overlap is refused).
- **Acting, not presenting (owner rule):** characters do things inside the scene. Props go
  `"on": "hand"` (held by `actors[actor ?? 0]`, follows the pose; shown only while the hand holds:
  hold/present/talk/idle) or `"on": "floor"` (stands on the scene's ground line; steps aside if
  someone stands there). Only effects (lightning, fire, cracks, arrows) may float. Every scene has
  `stand2` for a second actor (faces the first automatically): use `handshake`, `talk`, `sit` (at a
  `sit` anchor) for real moments between people.
- Example living-film scene shot (camera to the named thing, a walk, a hand-over, a feeling, a word):
  `{ "id": "sh7", "kind": "scene", "start": {"sentence": "s14"}, "scene": "bank-interior", "world": "teal", "enter": { "zoomInto": "door" },
     "actors": [{ "who": "hero", "anchor": "stand", "path": [{ "at": {"sentence": "s14", "word": "walk"}, "to": "counter" }],
                  "track": [{ "at": {"sentence": "s14"}, "pose": "hold", "expression": "worried" }, { "at": {"sentence": "s15", "word": "back"}, "pose": "idle", "expression": "smiling" }] },
                { "who": "buyer", "anchor": "stand2", "track": [{ "at": {"sentence": "s14"}, "pose": "idle" }] }],
     "props": [{ "id": "cash-stack", "anchor": "stand", "at": {"sentence": "s14"}, "on": "hand", "give": { "at": {"sentence": "s15", "word": "hands"}, "to": 1 } }],
     "camera": [{ "at": {"sentence": "s14", "word": "vault"}, "to": "prop1", "zoom": 1.6 }],
     "text": [{ "words": "£1,250 saved", "at": {"sentence": "s15", "word": "saved"}, "style": "count", "anchor": "stand" }] }`
- `slam` for the key payoff words; sfx sparingly (cuts get an automatic whoosh).
- Data on screen = the facts in `facts.json`, with the source line on the slide.
- Layout limits (gate-enforced, so nothing overflows the frame): heading/kicker ≤ 48
  chars; slam ≤ 32 chars in total; bars ≤ 12 (labels ≤ 22); compare ≤ 3 cards (title ≤ 28,
  value ≤ 9, ≤ 3 lines of ≤ 34); flow ≤ 4 nodes (≤ 30 chars); timeline ≤ 6 points;
  equation ≤ 7 parts (≤ 12 chars); number label ≤ 48.
- Numbers read off a chart are labelled "approx., read from chart" in the kicker; plot only
  sourced points (never invent in-between values); show the working of our own maths
  exactly as in facts.json.
- Scenes whose decoration shows made-up figures (marked ⚠ in the catalog) are refused by
  the gate unless the shot sets `"decorOk": true` — only when the figures fit the story
  and cannot pass as real data (e.g. clearly fictional tickers).
- `cc run <job>` (gate-plan) → fix every problem (it names the nearest real words for a
  bad cue), re-run until ok. It writes `timeline.json`.
- **New art:** if the story truly needs a scene/prop that is not in the catalog,
  draw it in the house style in `art/` (registry + tags), render a still, review it
  against the style bible, and list it under "New art" in the review note.

## 6. Render (Editor)

Done by `cc run`: pre-flight stills at the end of each shot (look at ALL of them as
contact sheets before trusting the render: overflow, overlap, faces covered, empty
screens), chunked resumable render, SFX mix, `final.mp4`. ~18 min for 8.6 min of video
(~60 ms/frame); run it in the background. If interrupted, run it again.

## 7. QA + independent Critic

1. Done by `cc run`: gate-video → duration, −14 LUFS, true peak, flicker scan, and the
   critic pack `qa/critic_pack.md` (frame sheets + flag sheets).
2. Dispatch a **fresh-context Critic subagent** (Agent tool, most capable model) with
   only: the path to `qa/critic_pack.md`, the job folder, `taste/capitalcode.md`, and
   `temp/learn_brief.md`. It did not write the video; it must view the sheets and
   score honestly, and write `critic.json` in the job folder.
3. `cc critic <job>`: pass (score ≥ 8, no check < 6) → package. `fix` → apply each fix
   at its source (script → re-gate → re-voice changed chapters; plan → re-gate →
   re-render), then re-run QA and the Critic. Before each new round, rename the old
   verdict to `critic_round<N>.json`. Max 2 rounds: after round 2, apply its fixes,
   re-render, check every fixed shot yourself (stills), then
   `cc critic <job> --final "what you did"`; the round-2 fixes are listed in the
   owner's review note as a checklist.

## 8. Package (Publisher)

**COVERS = the v2 system (owner 2026-11-13 → 11-17, supersedes everything else about thumbnails in this file):**
read the top section of `.claude/skills/capitalcode/covers.md` before drawing ANY cover. Two styles only (SCENE / MIX at
the index-$100 quality), the video's main idea, palette-checked headline colours, recognisable famous faces, and
3 sizes per video (YouTube `new_cover.jpg`, TikTok `new_cover_tiktok.jpg`, FB/IG `new_cover_fb_ig.jpg`) in every folder.
The older thumbnail notes below (ThumbLong/ThumbShort, `cc cover` mascot gate) are history.

`metadata.json`:
```json
{ "titles": ["…", "…", "…"], "description": "≥ 200 chars, our own words",
  "tags": ["…"], "thumbnails": [
    { "layout": "hero-left", "words": "WHO GETS THE $1M?", "accent": [3], "tone": "champagne",
      "character": { "pose": "point", "expression": "shocked", "look": "hero" }, "prop": "cash-stack", "scene": "vault-room" },
    { "layout": "object-center", … }, { "layout": "split", … } ] }
```
- 3 titles ≤ 70 chars, curiosity without hype; 3 **genuinely different** thumbnail
  concepts. Favour layouts and title styles the brief says the owner picks.
- **Long thumbnails are drawn from the video's own art** (`art/thumbnails/ThumbLong.tsx`, owner 2026-11-01,
  rule r73, from a study of 48 illustrated-channel thumbnails): the words state the point in plain language and
  read on their own (2–6 words, ≤ 34 chars, one accent word — never a fragment like "24 PER SPOT?"); the picture
  is a tight crop of one strong moment of the video (one big subject, below the headline zone, y ≥ 175).
  Styles: `panel` (TED-Ed: flat colour panel + picture), `banner` (Kurzgesagt: full picture + huge white words
  on top), `stack` (Business Casual: dark tape strips left + picture right, optional character):
  `{ "style": "panel", "words": "WHY GYMS WANT YOU TO SKIP", "accent": [4], "panel": "yellow",
     "crop": { "at": "s10:never", "offset": 24, "x": 1060, "y": 200, "w": 660, "h": 820 } }`
  Preview them before packaging: `npx tsx temp/thumbtest.mts <job>` → `temp/thumbprev/`.
- `cc package <job>` → `output/long/<Title>_YYYY-MM-DD_HH-MM/` (video, thumb_1..3,
  titles, description with chapters + sources + "not financial advice", captions.srt,
  review_note.md). Open the thumbnails and check them at phone size.
- **Shorts get 3 drawn covers too** (1080×1920, `art/thumbnails/ThumbShort.tsx`, rule r35 — from the
  2026-10-30 study: top illustrated Shorts use drawn covers, never raw frames):
  ```json
  { "title": [{ "t": "IS $4.99", "size": "m" }, { "t": "REALLY $4?", "size": "l", "accent": true }], "bg": "navy",
    "crop": { "at": "s30:five", "offset": 14, "x": 40, "y": 470, "w": 1000, "h": 360 },
    "character": { "look": "hero", "pose": "scratchHead", "expression": "thinking" } }
  ```
  Sticker title in the top third (2–6 words, one `l` key word), the stake object = a region of the Short's
  own frame at a cue word (captions off), a cast close-up with a clear expression, bg navy/black/gold/cream.
  Owner uploads one in YouTube Studio on desktop (Shorts have no A/B test).

## 8b. Shorts (made from scratch, never cut from a long video)

A Short is its own job with its own script, voice and render: `cc new "<topic>" --short [--from=<long job>]`
(`--from` copies that job's facts.json + sources, never its footage). Then the same steps as a long video.
- **Script**: 160–360 words (~50 s–2:00, owner 2026-12-17; YouTube Shorts end at 3:00). One idea told as a small story: a hook
  (number or surprise) in the first sentence, tension, payoff, and a last line that loops back to the opening.
- **Plan**: `"canvas": "tall"` and diorama pieces only, each made with `canvas: 'tall'` (1080×1920), in the same
  continuous-illustration style, acting out every word as it is spoken, mixing light (cream) and dark (navy)
  moods. Keep the top 220 px, the bottom 420 px and the right 140 px clear of anything important; the caption
  band is y 1450–1650 (lowered 2026-11-23 so captions clear the drawings).
- **Captions** are added automatically by gate-plan (word-by-word, spoken word in gold).
- gate-video also refuses anything over 179 s. Package writes to `output/shorts/`.

## 9. Hand-off

Tell the owner, plainly and briefly: the folder path, the topic + thesis, runtime,
Critic score, anything flagged (new art, open issues). Then ask for the review in
one line, e.g. "Which title and thumbnail? Anything to change?"

## Learning: whenever the owner reacts

Every reaction becomes memory **in the same turn** (never "I'll remember"):

| Owner says | Do |
|---|---|
| Any note on a video | `cc learn feedback --job=<job> "<their words>"`, then distil it: `cc learn rule --area=<area> --evidence=<job> "<general rule>"` (add `--ban="phrase"` for words/phrases they never want — the script gate then refuses them). Fix the video if they asked. |
| Picks a title/thumbnail, approves | `cc learn approve <job> --title=N --thumb=N --layout=<layout>` |
| Rejects a video | `cc learn approve <job> --reject "<why>"` + a rule for the why |
| Shares a reference (video, channel, thumbnail) | Study it properly (measure pacing, hook, shot types, thumbnail anatomy; frames via ffmpeg if it's a file), then `cc learn reference "<url/path>" "<concrete lesson>"` and a rule per lesson worth enforcing |
| Gives YouTube Studio numbers | `cc learn result <job> --views=N --ctr=% --avd=%`; when a pattern shows across ≥ 3 videos (e.g. question titles win), add an `analytics` rule |
| Changes their mind | `cc learn retire <id> "<why>"` and add the new rule |

Write general rules ("charts need labels ≥ 48 px so they read on phones"), not
one-off notes ("chart in sh7 was small"). If a rule changes how code should behave
(a gate, a default, a drawing), also change the code with a test.
