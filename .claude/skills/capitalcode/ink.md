# Ink Shorts (CapitalCode "ink" style, since 2026-12-11)

Owner 2026-12-11: "build everything we need for that kind of video. match their quality. only better is acceptable."
Source ref: `research/references/viral_short/owner_refs/ref5/` (self-storage "never fix a toilet", 64 s). Read
`ref5/NOTES.md` in full before every ink video: layout px, fonts, palette, camera table, transitions, caption sync,
audio. Study it, never copy it: our own cast (light-faced "you" in the CapitalCode-gold hoodie), our own topics/wording.

## Engine (all in `art/ink/`)
| file | what |
|---|---|
| `kit.tsx` | palette, ink outline width, halftone + paper patterns (`InkDefs`), motion (`popS`, `slamS`, `shake`, `keyed`, `prog`), devices: `NoSign`, `Burst`, `Stamp`, `Slam` (big red 3D number), `Pill` ("A MONTH"), `Sparkles`, `Mark` (!/?), `SpeedLines` |
| `you.tsx` | the cast rig: `Actor` (looks `you`, `sam`, `suit`, `mia`; add looks to `LOOKS`), poses (`POSES`, `poseAt` springs, `walkPose`), faces (smile, grin, shock, worried, sad, neutral, smug, cool), lip-sync via `talk`, blinks, breathing |
| `props.tsx` | sets + props: `Sky`, `Sun`, `Cloud`, `Hills`, `Ground` (grass/sidewalk/road + paper under), `Tree`, `Office`, `Dealership`, `House`, `Truck`, `OldCar`, `Calendar`, `FlyPage`, `Envelope`, `Contract`, `Bill`, `Wallet`, `RainCloud`, `PovHands`, `Lobby` |
| `devices.tsx` | `Phone` + `AppRow` + `PhoneHand` (POV app), `Confetti`, `MoneyRain`, `IsoGrid` (any "lots of units" lot that fills/grows), `Bunting`, `PostSign` |
| `Frame.tsx` | paper band, chapter tag, word-synced headline captions, watermark, `CloudFrame` (flashback), `HalftoneWipe` |
| `captions.ts` | script markup → phrases/key words/digit numbers/chapters (`*key*`, `[$2,000|two thousand dollars]`, ` / ` break, `chapter:`); `spokenText` for the voice; `cueFinder` for cues |
| `Reel.tsx` | `makeInkReel(def)` composes a video: shots by frame, SFX, halftone wipes, cloud spans, voice (+ optional music) |
| `TruckSample.tsx` | the look test (first 26 s of the Truck reel) |
| `cast.tsx` | **owner 2026-12-12: use OUR EXACT usual cast.** Same props as the ink `Actor`; draws the real HD rig (`art/rig/hd/CharacterHD`: hero, buyer, roomie, worker, guest2…) with an ink outline. Scenes import `Actor` from `../cast`, never the ink redraws in `you.tsx` |

New topic = new file `art/ink/<topic>/<topic>.tsx` with its own sets/props built to this bar, registered as a
Composition in `art/compositions.tsx` (`makeInkReel`). Never reuse a whole set from another video unchanged.

## Script (ref5 shape, our words)
- "You" story in the present tense: the viewer lives it. ~200–230 words, ~60–70 s at Andrew HD +8 %.
- Pain hook → the usual way's problems → "so you do something different" → cheap setup → how money comes in →
  a problem → the twist (the rule that makes it work) → resolve → "legal cheat code" moment → scale-up (numbers
  grow) → "Congrats!" → payoff number → **last line calls back the hook**.
- Short sentences, concrete drawable nouns, round numbers, literally true (facts.json with sources).
- Caption markup in script.json: one `*key*` per phrase, numbers as `[$2,000|two thousand dollars]`, `chapter` on
  the first sentence of each part (~10–14 chapters, 2–5 lower-case words).
- Show the owner the script; never voice or draw before explicit approval.

## Visual bar (every shot, self-check on stills before showing)
- Paper band top 0–330 px + fade; nothing but captions in it. World = a strip between paper top and paper below the road.
- Ink outlines (5 px), flat pastels, halftone on every shaded side, red only for numbers / stamps / NO signs.
- Every spoken noun pops on its word; something moves every moment (clouds, sun, cars, bunting, breathing, blinks).
- Camera always moving: slow push (×1.03–1.1 per shot), follow-pans with speed lines, punch-ins (×1.15–1.45 in
  2–3 frames) on impact words, long push along the set to the thing named. Hard cuts ~ every 3 s; picture changes ~ every 0.7 s.
- ~6 POV-hand shots per video (contract, phone, tool, keypad). Faces carry the line (shock, worried, grin, cool).
- Transitions: hard cuts; cloud frame for "if this were…" flashbacks; ONE halftone wipe at the climax/time jump.
- Big red slam numbers for every money/amount beat + black pill ("A MONTH"). After the camera move, their centre must land at screen y ≥ 600 (never under the paper band) — check the 1 fps sheet of the RENDERED video, not only the planned stills.
- SFX only on big moments (~1 per 3 s, soft, no runs of clicks/pops; owner 2026-12-26 "too many sound effects"), ≈ −14 LUFS final. Music bed only if the owner OKs it (CC rule: no music).
- No CTA, no "follow". End on the callback line + its gag.

## Pipeline (cc commands, owner 2026-12-11)
1. `cc new "<topic>" --ink` → job (170–250 words).
2. facts.json + script.json: each sentence has `text` (spoken, numbers as words), `cap` (caption markup: `*key*`,
   `[$150|a hundred and fifty dollars]`, ` / ` break) and `chapter` where a new chapter tag starts; audit.json; `gate-script`.
3. `cc voice <job>` (plain, NO CC_VOICE_* env): Andrew HD, 48 kHz, NATURAL pace (no rate), −14 LUFS, slow limiter, smoothing ON = the payday settings (owner-approved for ALL ink videos 2026-12-12 on parking: "the voice is ok now. save that voice setting for ink videos"). A rushed phrase → ask the owner for ONE new Azure take; never stretch audio, never loop paid retakes.
4. `cc ink-prep <job> <name>` → `art/ink/<name>/data.json` + `public/ink/<name>/voice.wav` (refuses if caption ≠ voice).
5. Draw `art/ink/<name>/<name>.tsx` with `makeInkReel` (shots cued by `at(word index)`), register in `art/compositions.tsx`.
6. `cc ink-stills <job> <CompId> <frames…>` (one browser) → `<job>/ink_stills/sheet.jpg`; fix; repeat.
7. `cc ink-render temp/jobs/<job> <CompId>` (full job path) → `<job>/final.mp4`, `qa/sheet_1fps.jpg`. It IGNORES Remotion's audio (its `<Audio>` left 3–4-frame gaps every ~5 s = "glitches", 2026-12-12) and rebuilds voice + SFX sample-exact (scripts/ink-mix.py), −13.5 LUFS via the slow limiter (≈ −13.6 / peak −3.7 like payday). Refuses if public/ink/<name>/voice.wav ≠ job voice.wav (run ink-prep).

Cast: our usual characters as ink looks in `you.tsx`: `hero` (navy skin, glasses, blue suit, champagne tie), `buyer`,
`roomie`, `worker`, `guest2`; faces include `sleep`. Check C: free space before rendering (bundle fails when the disk is full).

## Render
`npx remotion bundle art/index.tsx --out-dir=temp/ink/bundle`, stills per phrase with `npx remotion still temp/ink/bundle <Id> out.png --frame=N`,
contact sheet, self-check vs ref5 sheets side by side, then `npx remotion render temp/ink/bundle <Id> out.mp4`
(or the cloud render), loudness check (−14 LUFS ±1), open for the owner.
