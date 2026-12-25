# Covers — CURRENT SYSTEM (v2, owner rules 2026-11-13 → 11-17). READ THIS FIRST.

Everything below the "History" line is older and is overridden where it disagrees with this section.
Quality bar = the approved index-fund $100 Short (`art/covers/v2/index100.tsx`) and the 2026-11-17 batch
(`art/covers/v2/shorts1117*.tsx`, `long1117a–f.tsx`). Open a few of those before drawing — match that level.

## 1. Two styles only — pick one per video
| Style | What it looks like | Use when |
|---|---|---|
| **SCENE** | A full busy scene: our hero full-body reacting (sweat, wide eyes), small extras reacting, fire/glow/flying cash, ONE huge shock number up top | The story is a shock / loss / huge number |
| **MIX** (like index $100) | One clear mini-story: real brand objects (drawn in their real colours) + our small full-body hero reacting to them + a contrast element; real numbers from the video on tags | The story is "where money goes / who wins" — most videos |

Both: a high-quality, appealing drawing that tells a story at a glance (curiosity gap), never a lone icon.

**Owner rules 2026-12-10 (hard):**
- **NEVER an angry face on a cover** (owner 2026-12-23, 10 habits cover: "not angry face ever"). Use worried, shocked, thinking or smiling. A scene lifted from the video can carry `angry`: check the face and override it.
- **NEVER show the answers on a cover.** No list of the signs/steps/tips, no checklist of the video's points. Tease them (e.g. numbered "?" signs, closed boxes); the viewer must watch to find out.
- **Covers are RICH**: a full detailed scene (room/street/set with props, depth, glow, extras), like index $100 and the 11-17 batch. Never a flat colour band + a few icons or a text board.
- The headline must read as a full, sensible phrase (e.g. "5 SIGNS YOU'RE DOING WELL FINANCIALLY", not "5 SIGNS YOU'RE DOING WELL").
- On "package": package with a MIX or SCENE cover straight away. No re-reading rule files.

## 2. The cover = the video's MAIN idea
- Build picture + headline from the title's core question, never from a side example in the script
  (owner rejected a .99 cover about "price up, sales up"; the video is about why prices end in .99).
- Test: someone who read only the title sees at once that the cover answers/teases THAT question.
- Get the thesis + sourced facts: `PYTHONIOENCODING=utf8 python scripts/cover-thesis.py long|short "<title>"`. Every number must come from the video's facts; hedge forecasts ("?") and never overclaim ("NEARLY EVERY AI CHIP", not "EVERY").

## 3. Headline
- 2–4 huge words (max ~5) that ADD to the title, never repeat it. Examples that shipped: "SAME PIZZA. BIGGER SLICE." (buybacks), "IT'S NOT THE PAYMENT" (car costs, iceberg), "$0 TAX. THEY BORROW." (Bezos).
- Draw it with `<Head p="<palette id>" lines=[…] x y />` from `art/covers/v2/headline.tsx` — never hard-code colours.
- **Colours vary and suit the cover:** run `npx tsx scripts/cover-palcheck.ts "<main bg hex>"`, take a high scorer not marked RECENT, then add `{ cover, pal, bg }` to `LOG` in `art/covers/v2/palette.ts`. No palette repeats within 4 covers.
- Vary background colours across videos too (no run of dark covers).

## 4. People
- Famous people → `<Famous>` (section "Famous people" below). They must be recognisable without a name.
- Our cast → `Person` from `shorts1117.tsx` / `long1116.tsx`. Working looks: hero, buyer, investor, investorF, owner, worker. **zoe and max are broken** (HD looks missing) — don't use.
- Full-body and mid-size, not giant close-ups ("don't make people too big too up close").
- Two people in a vs/split: same ground line, same size, mirrored, fully in frame.

## 5. Three sizes, every video, every folder
| Platform | File | Size | Logo |
|---|---|---|---|
| YouTube long | `new_cover.jpg` | 1920×1080 | top-left |
| YouTube Shorts | `new_cover.jpg` | 1080×1920 | (30, **180**) — inside the Shorts shelf crop y≈151–1769 |
| TikTok | `new_cover_tiktok.jpg` | 1080×1440 | drawn on 9:16 with logo (30,270), cropped y 240–1680 |
| FB + IG | `new_cover_fb_ig.jpg` | 1080×1920 | (30, 30); key art inside y 240–1680 |

- **Shorts:** draw once on 9:16 (all key art in y 240–1680), wrap with `pair3(title, id, concept, Scene)` from `shorts1117.tsx` → ids `v2-<id>-yt / -fb / -tt`.
- **Long:** `L3(title, id, concept, C)` from `long1116.tsx` → wide + hand-laid tall `-t` (TikTok) and `-f` (FB/IG). The component gets `c: 'wide'|'tall'`; put the drawing in `<Art c box=[x0,y0,x1,feetY] floor>` and the headline in `<H c p lines x y>` with separate positions per canvas. Do NOT use the old auto `igauto` tall crop for v2 covers.
- Register: new file → export a `V2[]` → add to `V2_ALL` in `art/covers/v2/index.ts` (Shorts files go in `BASE` in `art/covers/index.ts`). Check the line still contains your entry after saving — other sessions edit it too.

## 6. Render → review → place
1. `CC_PORT=3490 npx tsx scripts/cover-v2render.ts v2-<id>-yt v2-<id>-fb …` → `temp/v2covers/`. (Port busy → try 3460/3480.)
2. **Look at every PNG yourself**, like a viewer at phone size: clipped text, labels hidden behind objects, overlaps, empty quarter, logo position, faces recognisable, headline matches the main idea. Fix and re-render before showing the owner.
3. Place: `python scripts/cover-placev2.py short|long <id> "<exact title>" …` — copies all 3 sizes into EVERY output folder of that title (duplicates too), backs up old covers to `old_thumbs/prev_*.jpg` first, and for long videos also refreshes `ig_cover.jpg`.
4. Never touch packaged `thumb_*.jpg`. `cc package` skips the old cover gate for job `v2`.
5. Before starting, check no other session is already drawing that title (look at recent files in `art/covers/v2/`).

---------------------------------------------------------------- History (older rules) ----

# Covers — custom drawn thumbnails (owner rule 2026-11-08)

Every video (Short 1080×1920 `tall`, long 1920×1080 `wide`) gets 3 covers drawn just for it:
a well drawn scene, a hero whose expression fits the story, and big visible words. No fixed layout.

## How
1. Read the script. Write 3 **different concepts** (not one layout 3 times). Each = one picture that tells the story at a glance:
   a clash (you vs the bank), a surprise (tiny coin vs mountain), a before/after, a trap, a reveal.
2. Draw them in `art/covers/<topic>.tsx` with the kit (`kit.tsx`, `cast.tsx`, `words.tsx`); list them in `art/covers/index.ts`.
   `job` = the job folder name. Custom drawings go inside `<Part name kind x y w h>` so the gate can measure them.
3. `npx tsx agent/cli.ts cover <job>` → checks, then renders `<job>/covers/*.png`, `*_phone.png`, `sheet.png`.
   **Look at the sheet AND a phone copy.** Fix what reads badly, re-run. Then put `{ "cover": "<id>" }` ×3 in metadata.thumbnails.

## Design rules (what illustrated channels do)
- **One focal point.** The eye lands on the hero's face or the stake object first. Burst rays or a glow sit behind it.
- **Hero big.** Close-up or half-body; face ≥ 9 % of a tall cover's height, ≥ 17 % of a wide one. Real emotion
  (shocked, smug, worried, angry, smiling, thinking) — never neutral. Pose acts it out (holdUp, shock, despair, pointUp…).
- **Words state the point**, 2–6 words, readable alone ("EVERY SWIPE PAYS VISA", not "WAIT FOR IT"). One key word in the accent colour.
  Tall ≥ 110 px, wide ≥ 100 px. The words are part of the art — place and tilt them to fit the scene.
- **Clean frame.** 1–3 main objects, ≤ 7 parts in all, nothing piled up; things overlap only on purpose (`touches`, e.g. a card in hand).
- **No dead areas.** Each third of the frame carries part of the story.
- **Bright and saturated**, strong contrast between hero, object and background. Vary the palette per video.
- **Background colour (owner 2026-11-12):** never the same palette on every video. Default = light backgrounds the owner likes: cream, beige, sand, pale peach, soft sky and other light tones. Darker backgrounds (navy, deep plum, charcoal) ONLY for negative videos: downfall, crash, shockwave, scam, loss. Pick the background from the video's mood before drawing.
- **Keep clear of YouTube's overlays:** Shorts — nothing key below y 1560 or at the right edge below y 1100; long — the bottom-right timestamp.
- **Every claim in the words must be true** and match the video's sourced facts.

## Learn
When the owner approves or rejects a cover, add one line below with why.

## Log
- 2026-11-08 visa-1 (first cover): close-up hero holding the card up, shocked; Visa toll booth with coins pouring out; road below.
- 2026-11-09 owner: words must make viewers curious, not state the obvious — 'EVERY SWIPE PAYS VISA' rejected → 'HOW VISA MAKES BILLIONS'.

## Owner feedback 2026-11-09 — Spotify cover "not bad but could improve a lot"
- Draw the story, not a symbol: show the money moving / splitting between who gets what, not a generic coin pile.
- The key object must be instantly recognisable and big (headphones, record, product) — no weak stand-ins like a phone with a ♪.
- The hero reacts TO the key object (looks / points at it); the reaction must have a target.
- Fill the centre with one strong scene; no empty middle.
- Words tease the twist (a number or a surprise from the sourced facts), not a copy of the title.

## Owner rule 2026-11-10 — cover TEXT (overrides earlier word advice)
- One complete, natural sentence that says what the video is about, simply, and makes viewers want to know.
- Good: "HOW BILLIONAIRES USE TRUST FUNDS TO BEAT THE SYSTEM", "WHERE MOST OF AMAZON'S PROFIT COMES FROM".
- Bad: clipped puzzles / fragments like "AMAZON'S PROFIT ISN'T THE STORE", "IT'S FREE. SO WHO PAYS?".
- Usually starts How / Why / Where / Who / What; up to ~10 words over 2–3 lines.

## Log 2026-11-10 — all 37 covers redone (v2) under the full-sentence rule
- Wide layout that works: words 3 lines top-right (x≈1380, y≈50–64, sizes 105–150); hero left (x≈300–420, feet 1310, scale 1.85); story scene in x 860–1700, y 480–960.
- `point` pose reaches ≈540 px right of the hero: keep objects right of x≈860 at hand height or the hand covers them.
- Words at y < ~50 trip the edge check; keep y ≥ 50.
- Tall layout: words 3 lines centred (x 540, y 80–150, sizes 110–150, ≤ 16–19 chars a line), scene y 700–1350, hero bottom-left.
- New drawings: Record, Headphones (draw.tsx). Money splits = big pile vs small pile + price tags (e.g. Spotify 68¢ / 32¢).

## Famous people (owner approved 2026-11-16: "recognizable")
- Use `Famous` from `art/covers/v2/famous.tsx` — NOT the old generic `Face` in v2/kit.tsx.
- `<Famous who="buffett|musk|jensen|zuck|bezos|altman" mood="auto|smiling|laugh|smirk|blank|calm|shocked|worried|angry" x y s flip cue />`
  - x = centre, y = chin line; s=1 → head ≈ 480 px tall (use s 0.35–0.5 on covers).
  - `cue` (default on) adds each person's signature item: Buffett Coke can, Musk X tee, Zuck Meta logo tee, Bezos Amazon box, Altman ChatGPT badge (Jensen's leather jacket is built in). Turn it off when the scene already shows the brand (e.g. Musk on a Tesla cover).
- Reference sheet (top row signature look, bottom row shocked): `art/covers/v2/famous_reference.png`. Test sheet cover id `v2-famous-test` (art/covers/v2/famoustest.tsx).
- Recognition comes from outfit + hair + signature item, not the face alone — keep those when adding a new person.
