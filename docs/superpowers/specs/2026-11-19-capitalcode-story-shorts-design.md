# CapitalCode Story Shorts — animated storytelling

Date: 2026-11-19 · Status: draft for owner approval · Replaces the *look and script style* of
`2026-10-25-capitalcode-shorts-design.md` for Shorts. Long videos do not change at all.

## Why

Week-1 analytics (2026-11-18) showed that viewers skip lesson-style videos and watch stories. The
owner then found a video on the same idea as our "Why Investing Beats Saving" (18 views): an
animated story about one person keeping $10,000 in a safe for 10 years. It got far more views.
The difference is how it's told, not the topic. Our Shorts explained mechanisms with objects that
transform. The new Shorts follow a person through a money situation, and the lesson arrives as the
twist.

Owner, in their own words: "animated videos with storytelling", "high quality animated video",
"interesting storytelling animated videos with a hint of lesson", "their video is animated
storytelling short video".

## References (in `research/references/`)

| File | What we take from it |
|---|---|
| `short_ref3.mp4` ($10k in a safe, 3:43) | the target: one person's money story, twist ("false security"), lesson at the end; calm clean sets; small full-body characters; POV hands; small top labels; idea cards (ours bright, not navy); crowd scenes |
| `short_millionaire_ferrari.mp4` (77 s) | storytelling rhythm: odd action in the first 2 s, a doubter, twist, ending question, loop back to frame 1 |
| `spike/BuffetTest.tsx` → `output/spike_buffet/buffet_test_v4.mp4` | proof that our cast can really animate: walk, reach, grab a plate, food piling up, sitting, eating |

Never copy their characters, art, stories or wording. Only the genre.

## What the owner decided

1. **Shorts only.** Long videos stay exactly as they are (owner: "long videos stays as it is nothing changes").
2. **Our current HD cast** (`art/rig/Actor.tsx`), not a new cast. New poses and faces may be added.
3. **Real character animation**: the cast acts out every line (walking, grabbing, eating, counting, opening, reacting).
4. **Framing**: characters "not too big or too upclose": mostly full-body inside the set, zoom about 1.0–1.3×. Hands-only close-ups are fine. In the test the owner wanted Mike "a bit bigger but the frame still the same" → hero scale ≈1.3 (≈730 px tall on a 1920 px frame).
5. **Camera**: moves and zooms "allowed only when relevant": following a walk, a reveal, a tilt with a growing pile, a gentle push on a reaction. Never drift or zoom to fill time.
6. **Script in second person, present tense**: "You walk into a buffet… you grab a plate and plan to eat more than it's worth." The viewer is the hero; everyone else gets a role name ("the manager", "your friend").
7. **Hooks**: personal and curiosity-driven, different for every topic (owner: "hook personal. curiosity").
8. **Story, not lesson**: one story, one twist, one takeaway as a hint near the end (existing rules r120–r122 stay).
9. **Format**: vertical 1080×1920, 1.5–3:00 (under 3:00 for YouTube Shorts). Story sets the length.

## Goals

- A viewer who never cared about finance watches to the end because they want to know what happens to "you".
- Every line is a picture of something happening: a person doing something in a place.
- Looks like a polished animated film: lit sets with depth, smooth acting, cuts and camera with purpose.
- Fresh art for every Short (r82/r83): its own sets, props and palette.

## Non-goals

- Changing long videos, covers, the voice engine or packaging.
- A new cast or 3D/Blender.
- Widescreen Shorts.

## Anti-goals (failure even if it works)

- A lesson with a character pasted in ("Here's how inflation works…").
- Big heads filling the screen, or the camera constantly pushing in and out.
- Characters standing still beside objects that do the acting (the old explainer look).
- Walls of text or text standing in for the picture.
- Every Short opening the same way ("You walk into…").

## The Short, beat by beat

| Beat | Time | What happens |
|---|---|---|
| Hook | 0–3 s | "You" doing something personal and a bit odd; a question the viewer needs answered |
| Setup | ~3–30 s | the plan, the setting, the stakes in numbers that happen in the story |
| Doubter / tension | middle | someone or something that knows better (the manager smiles, the safe stays closed) |
| Twist | last third | what really happened to you, the money mechanism shown as events (bread first, small plates; prices rising at an auction) |
| Hint of lesson | 1 line | the takeaway in one sentence, never a lecture |
| End | last 2 s | a question to the viewer ("Who really won?") and a frame that loops to the opening |

## Script rules (new, for story Shorts)

- Second person, present tense. Short sentences (3–10 words), each one an action we can draw.
- Numbers happen in the story ("fifteen dollars, all you can eat"), every figure in `facts.json` with a source.
- Dialogue may be used for other characters ("Why would you…?").
- No teacher lines (existing gate), no "Step/Lesson N", and the takeaway sentence appears only once.
- Every sentence carries a stage direction in the plan: who, where, action, feeling.

## Pictures

- **Sets**: a new lit set for each part of the story (about every 10–20 s): key light, lamp cones, vignette, textured walls and floors. Drawn fresh per Short.
- **Colour (owner 2026-11-19: "dont use navy too much, we need to use colors that can attract and make people stay")**: bright, warm, saturated sets that pop on a phone feed: sunny yellows, corals, teals, mint, warm wood, sky blues, with a different palette per set so the eye gets something new. Navy/dark only for a short dark beat (night, a vault, bad news), never as the default. Our cast's dark-blue skin and blue jacket stand out best against these lighter, warmer sets.
- **Shots**: wide, medium (full-body) and hands-only close-ups, with a new shot every 2–3 s via hard cuts (≈70 shots and ≈17 settings in a 2:47 Short, owner 2026-11-19: "we would need more scenes and shots"). No big-face close-ups.
- **Cinematic feel (owner 2026-11-19: "make sure it gives cinematic feel")**: a motivated light source in every set (lamp pools, window rays, heat-lamp glow, rim light on the cast, soft contact shadows); three depth layers (a soft out-of-focus foreground element, the action, a lit background); off-centre composition, framing through doors and over shoulders, low angles for power beats; shot rhythm wide → medium → hands detail → reaction, cutting on action; slow purposeful camera moves only (dolly along a line, reveal, pull-back); a colour grade per set; steam/rays that rise on a cue and settle (backgrounds never loop); SFX on every action.
- **Acting**: built on the rig (`art/rig/pose.ts`, `motion/walk.ts`, `motion/acting.ts`). Add poses as stories need them: the test added eating (`eatA/eatB`); next are chewing mouth, sweat drop and bigger whole-body reactions.
- **Props in hands** follow the hand (`heldPoint`), and sets are laid out from the rig, so hands really land on things (the counter top sits where the reaching hand lands).
- **Idea moments**: concept cards with an icon in a spotlight (e.g. "$10,000 — not stolen") in the Short's own bright palette (not navy), and crowds of simple background people for economy ideas, both used sparingly.
- **Text**: small top labels for time and key numbers ("10 YEARS", "$15") plus the existing word-by-word captions in the lower-middle band. Safe areas from the 2026-10-25 design stay.
- **Sound**: Andrew HD voice, subtle SFX on actions (plate clink, footsteps, door), Shorts loudness as today (−9 to −10 LUFS).

## What changes in the code (for the plan to detail)

- A **story-scene kit** for Shorts: set + actors + held props + camera keys per shot on the tall canvas, generalising `spike/BuffetTest.tsx` (camera with no drift, clamped to the set).
- A **story script mode** for `--short` jobs: the script gate checks second person and present tense and adds hook-curiosity checks; it keeps r120–r122.
- A **plan schema** where each sentence has a shot (set, framing, actors with pose/expression/action, props, camera move with a reason).
- **New poses and faces** in `art/rig/pose.ts` / `CharacterHD.tsx` for the stories planned.
- Long-video code paths stay untouched.

## Left to the builder

Exact gate thresholds, the plan file format, how sets are stored, SFX choices and the shot-length
spread, as long as they meet the rules above.

## First video

A story remake of the "Investing Beats Saving" idea: a personal, curiosity hook about money you
saved, a fresh story, sets and twist of our own (not the safe story). The buffet test continues
as a style sandbox.
