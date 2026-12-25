# 3D Shorts Studio (S3D): ref7-style CapitalCode Shorts

The owner's call on 2026-12-12: the look is ref7 (Fintoonz BRRRR, "one house into five"), with neutral, bright, ref-like lighting.
- Sets are real 3D. The heroes stay our approved 2D HD cast, drawn on camera-facing cards.
- The camera always moves, and the cast acts out every beat.
- Shorts run 1 to just over 2 minutes.
- **Approach B:** only the engine is shared. Every set, prop and object is written fresh for this script, in `art/s3d/jobs/<name>/`. Small generic pieces are not shared either; the isolation gate refuses them.
- This is an extra Shorts option. It does not replace the others.
- Never ask the owner for approvals mid-run ("i check later"). Make the calls and keep building.

Design doc: `docs/superpowers/specs/2026-12-12-capitalcode-3d-shorts-studio-design.md`. Study of ref7: `ref7/NOTES.md`. Lighting comes from ref8: neutral and bright, with no warm bloom, no depth blur and no dust or grain looks.

## Steps

1. **Topic + script.** Use the normal CC script path: facts.json, audit.json, `gate-script`.
   - The script model is ref7: a hook question, "Here's how it works", one example worked step by step with round numbers, a twist, the honest risk, a "the first … is the hardest" line, then one "Follow for more …" line fitted to the topic (rule r159).
   - Numbers are written as words.
   - Aim for 190–260 words, which gives 65–110 s. Re-voice if the result is under 60 s.
2. **Voice:** `cc voice` (Andrew HD, plain settings, smoothing on). Then `s3d-prep <job> <name>`, which writes `art/s3d/jobs/<name>/data.json` with the word times.
3. **Sets.** Write one file per set, plus a `kit.tsx` with this video's own palette, coins, jars, tags and so on.
   - Time every action with `W(sid, word)`. It throws on a typo, so motion always lands on the spoken word.
   - Engine imports allowed: look, mats, film, act, cam, ui, hero2d, acting, life, particles, transition; `art/rig/**`; `art/motion/**`.
   - Scale: cars ≈ 2× a person, doors ≈ 1.2× a person. Use depth layers: towers behind, the street in front.
   - Build the whole set as a vertical frame (9:16). Keep text inside y≈200–1500.
4. **Shots** in `index.tsx`: each shot has `{id, from, to, cam keys, exposure, shake, post}`, with keys every 1–2 s. Register the shot list in `art/s3d/jobs/registry.ts`.
   - Open every set wide, then push or orbit. Close-ups are for payoffs only.
   - Use depth blur only to pull focus.
5. **Stills gate:** `s3d-stills <job> <Comp> <frames…>`, then read `s3d_stills/compare.jpg` (ours beside ref7). Fix these before rendering:
   - empty frames;
   - tags too small to read on a phone;
   - the cast blocking the payoff;
   - props cut off by the frame.
6. **Beats:** `beats.json` has one beat per sentence: `{sid, set, state, action, cam, overlays, moments, sfx, ambience}`. Run `s3d-beats <job>`. The gate refuses:
   - a hold longer than 4 s;
   - a spoken number that is missing on screen;
   - a physical action with no sound;
   - an unknown cue.
   If a sound is missing, add it to `scripts/sfx-cues.json` (Mixkit) or synthesise one (own work) into `public/sfx/s3d/` and `library.json`.
7. **Sound:** `s3d-sound <job>` writes `sound/plan.json` and `sound/mix.wav`. Gains: voice on top, impact −9, foley −11, ui −13, beds −24.
8. **Render:** `s3d-render <job> <Comp>` runs these steps:
   1. isolation check;
   2. chunked muted render;
   3. the mix;
   4. −14 LUFS;
   5. mux;
   6. a 1 fps QA sheet;
   7. the motion meter.
   It refuses if the loudness is off by more than 0.7, if there are still stretches, or if any frame is blank or a one-frame flash (a frame unlike both neighbours). Run it in the background with a file log, one render at a time.
9. **Review:** open `qa/` and score the ref7 scorecard below. Every item must pass and the total must be ≥ 10/12. Then package as usual (cover, upload pack).

## Ref7 scorecard (each 0/1)

1. Every set is a real 3D place with depth: foreground, midground and background.
2. The light is neutral and bright, the colours read clearly, and nothing is muddy or crushed.
3. The camera moves in every shot, with no locked-off holds over 1.5 s.
4. A new set or a clear state change happens every ≤ 4 s.
5. Every spoken number is on screen as a tag or label at that word.
6. Every key noun is acted out on its word (the car parks, the light goes out, coins land).
7. The cast acts: they walk, hand things over, react. They are not floating stickers.
8. Tags are readable at phone size, with at most 3 text items on screen at once.
9. Every physical action has its own sound, and ambience changes with the set.
10. Fresh art: nothing is imported from another job, and the isolation gate passed.
11. The ending pays off the whole idea in one wide shot (the machine and jar).
12. Voice is at −14 LUFS, smooth, with no clipping. The CTA is one "Follow for more …" line fitted to the topic (rule r159), with no CTA card.

## Motion craft (from the animation-director skill, 2026-12-14)

Every key action in a set gets **wind-up → action → settle**, written as frame counts at 30 fps:

| Action | Wind-up | Action | Settle |
|---|---|---|---|
| pop-in (tag, coin, icon) | 0–2 | 6–8, overshoot once | 6–10 |
| object slides in | 0 | 12–18, ease out | 6 |
| hop / jump | 6–8 crouch | 12–16 on an arc | 3 squash + 8–12 spring |
| heavy landing (jar, bag) | | 2–3 squash | 12–20 |
| hit / stamp | 4–6 | 1–2 | hold 2–4, recoil 8 |
| hold after an action | | 12–24 before the next | |

- Squash keeps volume (`sx = 1/√sy` in 3D): soft things 20–30 %, rigid 3–5 %.
- Loose parts (tie, hair, sign, door) trail the body by 2–5 frames and swing to rest (damped 2–3 Hz).
- Several things entering: stagger 2–4 frames each. Living things move on arcs, never straight lines.
- Use the engine helpers in `act.ts` / `acting.ts` (settle, overshoot, squash) instead of plain lerps.

**Depth and air pass, per set:** haze toward far things; one soft object near the lens; dust or motes catching the key light; a contact shadow under everything that touches the ground. Before the stills gate, score each still on LIGHT, DEPTH, AIR and CLARITY: 0 (missing), 1 (weak) or 2 (directed). Anything under 2 on CLARITY gets fixed first.

## Surfaces and detail (owner 2026-12-14: "more details and more real natural texture")

- Build set boxes with real-size UVs (`boxUV(w,h,d,1,1)`: one tile = 1 m). A plain 0..1 box smears one plank across a whole floor.
- Big surfaces always use a textured material: `mat.siding / shingles / brick / stucco / plaster / wallpaper / subway / tile / marble / planks / wood / concrete / asphalt / grass / leaves`. Each carries relief (bump) and shine variation. `mat.paint` has roller marks; `mat.flat` is only for screens, signs and seams.
- Plants and trees are leafy irregular lumps (a per-video Foliage of `mat.leaves`), never single flat-shaded balls.
- Every set gets a dressing pass: trim, gutters, sills, handles, seams, bumpers, counter clutter, plants, books. Keep dressing off the key prop (the jar, a tap) and its tags.
- Ambient occlusion is on by default (`post.ao`, `post.aoRadius`).
