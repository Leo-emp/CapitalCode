# CapitalCode 3D Shorts Studio: design

Date: 2026-12-12 · Status: draft for owner approval (builder check done; owner answers folded in)

## 1. Intent and why

The owner is adopting a new house style for all future CapitalCode Shorts. The quality bar is the owner's
reference ref7 (Fintoonz BRRRR "one house into five", `research/references/viral_short/owner_refs/ref7/`,
full study in `NOTES.md` there). Owner, 2026-12-12: "i like its visuals better, it looks good quality… take
note of its script. it has a good script… we gonna adopt this style for future videos. so we need a studio
production quality system that can generate videos like" ref7.

Why: current CC videos "look like stills and don't have much movement". ref7 and ref8 have a camera that
never stops, sets that change state on every line, and objects that act. The owner wants to keep our own 2D
cast ("the scenes 3D but heroes 2D").

**Quality is the top priority.** Owner: "quality is really important. focus on quality. every video should be
created specifically for a certain script of each video". Slower builds are acceptable (standing rule since
2026-11-23: "its ok to take longer. quality is priority").

## 2. Goals

- From one topic, the `/capitalcode` pipeline produces a finished 9:16 Short of **1:00 to about 2:30** at ref7
  quality, in the new style, ready for the owner to review.
- Scripts follow the ref7 script model (section 5).
- Every video's sets, props and actions are written fresh for that script (owner picked approach B).
- Every spoken line is acted out on screen by something that moves or changes (ref7: house boarded → fixed →
  rented; bars grow; coins fly; tags stack).
- The camera is always moving (slow drift/dolly/orbit inside a set, a few big crane moves), with few cuts.
- Our approved 2D HD cast (`art/rig`, hero = blue-jacket "you") stands inside the 3D sets via `HeroCard`.

## 3. Non-goals

- Long 16:9 videos (later; this studio must not block extending to them).
- A reusable library of finished sets, rooms or props (owner chose B, see section 4).
- Downloaded 3D model kits or AI images (standing rule: everything code-built).
- Changing research, facts audit, voice engine, covers or publishing beyond what this style needs.

## 4. Approaches considered

| | Approach | Trade-off | Verdict |
|---|---|---|---|
| A | Generators with dials (one house/office/street generator, varied per video) | Most up-front work; fastest per video; some family resemblance | Not chosen |
| **B** | **Engine only; every set and prop written from scratch per video** | Most unique; slowest per video; quality depends on strict gates | **Owner's pick (2026-12-12)** |
| C | Free downloaded 3D packs | Fast detail; generic look; breaks the no-kits rule | Dropped |

Owner: "can reuse some but i dont like everything repeated", then picked B. So the shared layer is the
**engine and finishing system**; nothing a viewer would recognise as "the same set" is shared.

### Shared (built once, used by every video)
- 3D renderer in Remotion (`art/s3d/look.tsx`, `film.tsx`): camera keys, PostFX, `postAt` (per-shot changing
  post, e.g. blur only on close-ups).
- **Finish rules as code helpers**: bevelled-box helper, material presets (paint, wood, metal, glass, plaster,
  emissive window grids), lighting rig (section 6), soft shadows, distance haze.
- `HeroCard` (`art/s3d/hero2d.tsx`): any approved HD cast member, any pose/expression, standing in 3D.
- **Acting toolkit** (motion helpers, not art): fall-with-gravity, pop-in with squash, grow-to-value,
  fly-along-arc, slam-down with bounce, count-up numbers, stack/unstack, swap state A→B with dust puff.
  Each video draws its own objects; these only move them.
- Overlay layer: karaoke captions, HUD panel component, world-anchored label component, number badge.
- Camera move library by name (drift, dolly-in, orbit, crane-up-to-aerial, follow, rack-focus push).
- Pipeline steps, gates, QA and the ref7 comparison tooling.

### Fresh per video (never copied from another video)
Art direction (world, era, palette), every set, every prop, every set-state change, every label text,
the shot list and camera paths. The engine refuses to import set/prop files from another job folder.

**Owner 2026-12-12: no shared objects, not even small generic ones** (window, chair, plant, tree, car): every
object is written fresh per video. The shared helpers above only build/finish/move things (bevel, materials,
lights, motion); they never draw a recognisable object. Existing object code in `art/s3d/props.tsx` and the
Spanx cast in `cutout.tsx` belong to the Spanx job and are not used by this style (they stay where they are).

## 5. Script model (from ref7, binding for this style)

Shape: **question or rule hook with an impossible-sounding or high-stakes result → "Here's the playbook."-style
2–4 word promise → one named everyman (or "you") walks the steps, one action and one real number per sentence →
"Now the trick." mid-video re-hook → the twist → 3–5 word punchline → scale it ("Two, three, five.") → name the
method after showing it → honest risk line → one-line close that loops to the hook → CTA.**

- Sentences 5–9 words. Every number in a sentence is shown on screen as it is said.
- Length 1:00–2:30 (≈150–420 words at Andrew's pace); the length follows the story, not a target.
- Existing binding rules still apply: `taste/scriptwriting.md`, fact audit, numbers written as spoken words,
  CTA "Follow for more valuable insights.", no "not investment advice" line, "you"-first hooks where the
  story is a "you" story, hero = usual hero.
- ref8's list format ("you need three kinds of… Number one…") is a second allowed shape for list topics.

## 6. Look and finish standard

- **Target look (my call):** ref7's shapes and materials: clean, bevelled, mostly matte surfaces, simple faceted
  trees, emissive window grids, crisp UI overlays. Plus the owner-approved ref8 lighting touches below. The
  key-frame gate scores against ref7 frames.

- **Lighting (owner 2026-12-12):** neutral and bright like ref8/ref7: soft daylight from one side (window/blind
  stripes allowed), clean whites, true colours, glossy metal/glass highlights, shallow depth of field ONLY on
  close-ups. NOT the Spanx look (no warm orange grade, haze, dust, heavy bloom or grain).
- **Depth:** every wide frame has 4–5 layers (foreground cast/prop → main set → mid detail → far layer such as
  street/towers/sky).
- **Density:** many small, specific props per set; bevelled edges on everything; soft contact shadows.
- **Cast:** 2D HD cast, large and readable in frame; faces never covered; they act on the beat (point, react,
  walk, hand over, celebrate), not just idle.
- **Camera:** never locked; 1 set held as long as the story stays there while the set changes state;
  cuts only when the story changes place (ref7: 10 cuts in 64 s).

## 6b. Motion standard (owner 2026-12-12: "motion needs a lot more")

Nothing on screen is ever still. Every frame has motion on four levels at once:
1. **Camera** always moving (named moves; set-to-set changes are camera fly-throughs, whip-pans or match cuts,
   not plain hard cuts, unless the story jumps in time).
2. **Story action** on every line: the thing the line talks about changes (state swaps, grows, falls, flies,
   stacks, breaks, lights up), with overshoot and settle, never linear slides.
3. **Cast acting:** characters walk with visible legs, enter and exit, gesture on stressed words, react
   (surprise, joy, worry) to what just happened, hand things to each other, look at the action; supporting
   cast and background extras move too.
4. **Ambient life:** something always alive in the world: steam, plants and trees sway, cars and people pass
   outside, lights flicker on, clouds drift, dust puffs on impacts, particles (coins, confetti, sparkles,
   paper) when money moves.

Measured, not judged by eye: a QA motion meter samples the render every 0.5 s and refuses any 1-second
window whose frame-to-frame change is below a threshold calibrated on ref7.

## 6c. Sound standard (owner 2026-12-12: "rich sound effects")

Rich means many, varied, real-sounding sounds, never the same sample repeated (the 2026-11-21 complaint was
repetition):
- **Foley on every physical action** (coin clinks, door, footsteps, paper, stamp, register, glass, keys).
- **Ambience bed per set** (café murmur, street traffic, office hum, night crickets), crossfaded at set
  changes, low under the voice.
- **UI ticks** for counters and labels, soft.
- **Variety rule:** every sound has ≥ 3 variants; the same file never plays twice within 8 s; random
  pitch ±3 % and gain ±2 dB per hit.
- **No whooshes on cuts or camera moves** (standing rule: no camera SFX). A transition may carry a sound
  only if something physical happens.
- Mix: voice on top (−14 LUFS final); ambience about −30 LUFS; foley peaks about 10–14 dB under the voice.
- Library: free, commercially usable sources only (Mixkit / Pixabay / CC0), license noted per file;
  grows over time, at least 120 files before the proof video.

## 7. On-screen text (my call, owner may override)

ref7 is text-heavy; the CC rule is "pictures, not text". Compromise:
- Karaoke captions always (spoken words white, upcoming grey, numbers/key words yellow), bottom third.
- Note: the HUD panels sit at the top of the frame. The older top-text ban was for story Shorts; this style
  follows ref7, which the owner chose. Owner may still say no.
- A number appears as a HUD panel or world label **only in the line that says it**.
- At most 3 text items besides captions on screen at once; at most one HUD row per scene.
- Prefer showing the number with an object (bar, stack, tag on the thing) over a panel.

## 8. Pipeline (new steps replace "Visual plan" + "Render" for Shorts in this style)

1. Topic → research → facts (unchanged).
2. **Script** in the ref7 model → gate-script + audit (unchanged gates) → owner sees angle + script.
3. Voice (Azure Andrew HD, unchanged) → `words.json`.
4. **Beat sheet** (`beats.json`): every sentence → what acts on screen, which set, which state, which camera
   move, which overlay. Gate: no sentence without an on-screen action; no set state unchanged for more than
   ~4 s; overlay limits (section 7).
5. **Art direction + set design** (`art/s3d/<job>/`): world, palette, set list with layer plan, prop list.
   Fresh code per job.
6. **Key-frame gate vs ref7:** one hero still per set rendered at full size and placed side by side with a
   matched ref7 frame; scored on a fixed checklist (depth layers, prop density, finish, lighting, cast size
   and acting, text load). Must pass before building the remaining shots. Owner sees these stills
   (standing rule: review stills before the full render).
7. **Shot build** → half-scale review render of the whole Short → contact-sheet check (framing, nothing cut
   off, actions read, text inside safe zone) → fixes.
8. **Full render** in frame chunks (Spanx lesson) → mix (−14 LUFS, alimiter level=disabled) → gate-video.
9. **Self-check against ref7** (no Critic subagent: owner rule since 2026-11-03): contact sheets of the
   final next to ref7 frames, fix anything below the bar → package (covers, titles) → owner.

**Owner checkpoints do not stop the pipeline** (owner 2026-12-12: "i check later"). Script and key-frame
stills are saved for the owner and the run continues to the finished video, so a Short can finish overnight.
Owner feedback afterwards goes through the normal learn step and a redo of the affected parts.

## 9. Constraints

- Remotion + Three.js on the owner's laptop (Windows, `--gl=angle`); renders one at a time; chunked.
- 1080×1920, 30 fps; ≤179 s (gate-video).
- No AI images, no downloaded models, no shared set/prop files between videos.
- Story channel and other brands stay separate (never share art with CC).
- **One more Shorts option, not a replacement** (owner 2026-12-12): hero-explains loops, ink style, story
  Shorts and explainer Shorts stay as they are. This style gets its own mode/command and its own gates; old
  `--short` gates (360–530 words) are not changed. Length here: 1:00–2:30.
- **Time per video: no ceiling** (quality first); long renders run overnight, chunked.

## 10. Anti-goals (failure even if it "works")

- Looks like stills: locked camera, or a set that doesn't change while the voice moves on.
- Samey: a viewer could tell two videos share a room, a house or a prop.
- Washed-out or warm-hazy lighting; flat boxes without bevels; empty sets.
- Text-wall frames.
- A pretty video whose pictures don't match the exact line being spoken.

## 11. First deliverable

Proof Short: "three kinds of income" (owner's chosen topic) built end to end in this system, judged against
ref7 by the owner before the system is called done. **My call:** told in the ref7 story model (one named
person builds three incomes step by step with real numbers, "Now the trick", twist, punchline), so the proof
tests the main script model; started clean (no reuse of the earlier Income-loop job or the café test files).

## 12. Left to the builder

File layout inside `art/s3d/`, gate implementation details, checklist scoring scale, chunk sizes, which camera
moves ship first, how the Critic pack is laid out.
