# CapitalCode Posts — carousel system (design)

2026-12-03 · status: draft for owner approval (rev 2: autonomous agent)

## 1. Intent

Grow the CapitalCode audience on **Instagram, Facebook and TikTok** with **carousels** (swipe posts) only. **No single-image posts (owner 2026-12-04).** Posts must stand on their own (not trailers for a video) and must look like the channel: the usual cast, the story-Short drawing style, and each video's own colours.

Success = posts people **save and share**, made with the same quality bar as the videos, cheap enough to post several times a week.

## 2. Goals, non-goals, anti-goals

**Owner quality bar (2026-12-03)**
- **Every slide** is a detail-dense, beautifully drawn, polished scene at the hero/reference level (see the Dense Every Shot rule). No plain cards, no thin sets, on any slide, teaching slides included.
- The words on each slide make clear, complete sense, and the slides together tell a **great story**.
- Every post ends on a **great takeaway**: something useful the reader can act on or remember.
- It is an **intelligent agent**: it makes posts from videos **and** independent posts on fresh topics it finds itself. Both are first-class; standalone is not an afterthought.

**Goals**
- **Carousels only** (owner 2026-12-04: "I wont do single image anymore. only carousel").
- **A fully autonomous agent (owner picked B, 2026-12-03):** one run finds topics, researches, writes, draws, renders, checks its own work, fixes it and packages finished posts. The owner sees only finished posts.
- Two sources, both first-class, one engine (`cc post`):
  1. **from a video job**: a finished story Short's own drawn scenes and script become a carousel.
  2. **fresh topic**: a post-only topic the agent finds itself, researched, written and drawn fresh.
- Every post exports **4:5 (1080×1350)** for Instagram + Facebook (the same file works on both) and **9:16 (1080×1920)** for TikTok photo mode, laid out again rather than stretched.
- Every post comes out as a ready-to-upload folder: slides, captions, hashtags, sources, contact sheet.

**Non-goals (for now)**
- Auto-posting. The owner posts by hand; the half-built IG uploader (`src/uploaders/instagram.ts`, Reels only) is left alone. Auto-posting is a later project.
- Video Reels made from posts.
- A web dashboard.

**Anti-goals (a failure even if it "works")**
- Looking like a generic finance carousel: text walls, bullet lists, stock icons, plain navy cards.
- A new "post look" different from the channel (owner 2026-12-03: "our usual casts/character and our drawing style. the colors as well").
- Reusing one video's art in another video's or topic's post (fresh-art rule r82/r83). Reusing a video's **own** art for **its own** post is allowed.
- Any wrong or unsourced fact or number.
- Drawing errors the owner has rejected before: rain splashes or puddles on bodies, props floating near hands instead of gripped, characters cut off at the edges, text over faces or key objects.
- A "follow us / next time" line (no-CTA rule). The last slide ends on the takeaway plus a **save** prompt (owner approved it on the example).

## 3. Constraints (from the repo and the owner's rules)

- Render with Remotion stills, using the existing `renderStills()` in `agent/render.ts` (one browser for all stills, to save memory). Laptop memory is often low, so render one post at a time.
- Art lives in code under `art/`; scenes reuse the story kit (`art/diorama/story/kit.tsx`: `Cast`, `Grade`, `LightPool`, `BigHand`, `handOf`, `headTopOf`) and the cast (`art/rig/hd/CharacterHD.tsx`, hero = "you", glasses + blue blazer).
- Fonts: brand fonts via `loadBrandFonts()`. Headline font is Bebas Neue, kicker and body Inter, wordmark Georgia serif + `Emblem`.
- Facts: the same sourced `facts.json` discipline as videos. A spin-off reads its job's own `facts.json`; a fresh topic builds one.
- House drawing rules apply: full bodies, nothing covering anything, actor faces camera doing the action, props gripped, every slide shows exactly what its words say.

## 4. Approaches considered

| | How | Trade-off |
|---|---|---|
| A. Spin-off only | `cc post <job>` turns a video's scenes into posts | Fast and cheap, but no post-only topics |
| B. Standalone only | `cc post new <topic>`: research, story, fresh art | Best for growth, slower, every post needs new art |
| **C. One engine, both modes (picked)** | Same post format, renderer, gates and package; the input is either a video job or a new topic | A little more up-front work; posts can start right away from the ~60 finished videos, and post-only topics come next |

**The owner picked C (2026-12-03).**

How much the agent does on its own:

| | Owner sees | Trade-off |
|---|---|---|
| A. Check-in at the words | topic, angle, slide words before drawing | No wasted drawing, but it needs the owner every post |
| **B. Fully on its own (picked)** | only finished posts | Fastest for the owner. It needs a strict self-review (§6.5), because a weak story only shows up at the end |
| C. Topic list, then words | a topic list, then the words | Most control, slowest |

**The owner picked B (2026-12-03).** The video rule "show angle + script before voice" does not apply to posts. The "no Critic" rule (videos, since 2026-11-03) does not apply either: with no owner check before the finish, the agent has to review its own posts.

## 5. What a post is (decided with the owner)

Look = **style C**. **Approved reference (owner 2026-12-03: "I like this post you did for uber"):** the 5-slide Uber carousel in `docs/posts-reference/uber_45_1..5.png` (+ TikTok `uber_916_*.png`), built by `spike/posts/UberPosts.tsx`. This is the minimum bar every post must meet or beat:

- **Slide 1, the hook:** a full drawn scene from the story (cast acting, rich set) plus a 2-line Bebas headline, the second line in warm amber (`#FFD08A`). A small amber Inter kicker above it sets the moment ("FRIDAY NIGHT. IT STARTS RAINING.").
- **Middle slides, teaching:** still drawn scenes, one idea per slide, numbers shown as objects (12 people vs 3 cars), the mechanism step by step with real numbers.
- **Twist slide:** the turn that makes it a story, not a lesson.
- **Last slide:** one takeaway headline plus a "Save for …" pill. No follow line.
- **Footer (4:5):** Emblem + "CapitalCode" serif bottom-left; a slide counter pill bottom-right ("Why? →" on slide 1).
- **9:16:** logo top-left (like the Shorts); text starts at y=230; the bottom 340 px holds no text (TikTok's caption + buttons); no counter pill.
- A dark ink wash behind the headline and footer so the words read over any set.
- Colours = the source video's own palette (Uber = plum-neon night). Standalone posts get their own palette, like every video.

**No single image** (owner 2026-12-04).

## 6. How it works

### 6.1 Files

```
art/posts/
  registry.ts        # Post / Slide types + makePost()
  index.ts           # every post listed here (like art/covers/index.ts)
  frame.tsx          # <PostFrame>: crop, headline wash, kicker/head/note, footer, 4:5 vs 9:16 layout
  <slug>.tsx         # one file per post: its slides (scene + words)
art/compositions.tsx # + "Post" composition (props: id, slide, ratio)
agent/commands/post.ts   # cc post …
agent/gates/post.ts      # checks before render
```

A post file declares data, not layout:

```ts
export const UBER_POST = makePost({
  id: 'uber-rain', job: '20261203-1740_why-your-uber-costs-more-when-it-rains',  // or job: null for standalone
  palette: { kicker: '#FFB547', hot: '#FFD08A', ink: '#241A2E' },
  slides: [
    { scene: SceneHook, crop45: 470, kicker: 'FRIDAY NIGHT. IT STARTS RAINING.', head: ['SAME RIDE.', 'DOUBLE THE PRICE.'], hot: 1, facts: ['f3'] },
    …
  ],
  caption: { ig: '…', tiktok: '…', tags: ['#money', …] },
  save: 'Save for the next storm',
})
```

- `scene` is a React component drawn in the 1080×1920 story coordinate space, with poses fully settled (a fixed frame). The 4:5 slide shows a 1080×1350 window starting at `crop45`; 9:16 shows the whole set.
- **Source job (my call):** `job` names exactly one job folder. Facts and script are read from it, and its art folder is named in the post file (`art: "storyuber"`). The gate checks that scenes import only from that folder, the shared kits (`art/diorama/story`, `art/rig`, `art/logo`) or `art/posts/<slug>/`. When a topic has several jobs, use the newest one the owner approved.
- Spin-off scenes import that job's own sets/props (`art/diorama/<job art>/props.tsx`) and may lift a shot from its piece. Fresh-topic scenes are drawn fresh in `art/posts/<slug>/`.
- `facts` on each slide lists the fact ids its numbers come from.

### 6.2 Commands

| Command | Does |
|---|---|
| `cc post list` | every post: id, mode, status (drawn / checked / rendered / packaged) |
| `cc post <id> --check` | runs the gates only |
| `cc post <id> --preview` | renders slide 1 in both ratios to `temp/posts/<id>/preview/` for a quick look before the full render (owner rule: review stills before the full render) |
| `cc post <id>` | gates → renders every slide 4:5 + 9:16 → contact sheet |
| `cc post package <id>` | builds the upload folder (6.4) |
| `cc post new "<topic>"` | fresh topic: makes `temp/posts/<id>/` with `post.json` + `facts.json` scaffolds |
| `cc post ledger` | every topic posted, held or rejected (`temp/posts/ledger.json`), so topics never repeat |
| `cc post sources` | video jobs usable as spin-offs (story Shorts with a 9:16 art folder, facts and script) that don't have a post yet |

### 6.3 Gates (automatic checks before render)

- 5–7 slides; slide 1 has a scene with at least one cast member; the last slide has the save pill.
- Headline ≤ 2 lines and each line fits the width at its font size (measured with the font metrics already in `art/fontData.ts`); kicker ≤ 40 characters; note = one sentence, ≤ 2 lines. **No hard word count (owner 2026-12-03):** each slide's words must make clear, complete sense, and must never read like a long paragraph. The hard limits are line counts (headline 2, note 2); "complete sense" is part of the visual pass.
- **Numbers (owner 2026-12-03):** important numbers and years (real prices, percentages, study results, dates) must be fact-checked: a cited fact in `facts.json`, listed in the slide's `facts`. Example numbers that only illustrate a point ("$14 → $31" for a price jump, "12 people, 3 drivers") are fine without a source. The slide marks them `examples: ["$14", "$31"]` so the gate knows they are examples on purpose. Any number that is neither cited nor marked as an example fails the gate.
- `crop45` keeps the 1350 window inside the 1920 set.
- Spin-off: the job exists and has `facts.json` + `script.json`. Fresh topic: the post's own `facts.json` has a source for every fact.
- Banned sign-offs: "follow", "see you next time" / "next time on", "not investment advice" (r90). ("NEXT TIME IT RAINS" as a kicker is fine; it is a takeaway, not a sign-off.)
- Drawing problems (overlaps, splashes on bodies, grip) can't be checked automatically. They're caught by **a mandatory visual pass**: Claude views every rendered still at full size before showing the owner (check-before-showing rule), using the contact sheet plus close crops of any hands holding props.

### 6.4 The upload folder

```
output/posts/<YYYY-MM-DD>_<slug>/
  ig-fb/01.png … 0N.png      # 1080×1350
  tiktok/01.png … 0N.png     # 1080×1920
  caption_ig_fb.txt          # caption + hashtags (IG and FB share it)
  caption_tiktok.txt
  sources.txt
  sheet.png                  # all slides on one image, for review
  README.txt                 # which files go where + the order
```

**Captions + tags are required for every post (owner 2026-12-04: "the agent must also generate captions, tags for each post").** The agent writes them itself from the post's story and facts, one set per platform:
- **Length (owner 2026-12-04): not too long.** Normally **1–2 sentences**. Only for a post that needs extra explaining, **5–8 sentences**. Nothing in between, and never longer. The agent picks the long form only when the slides alone can't make the idea clear, and marks it (`caption.long: true`). Hashtags don't count as sentences.
- **Instagram + Facebook** (`caption_ig_fb.txt`): the caption (the first sentence makes people want to swipe), then **5–10 hashtags**, a mix of broad (#money #personalfinance) and topic (#uber #surgepricing).
- **TikTok** (`caption_tiktok.txt`): the same length rule, then **3–6 hashtags**.
- Every number in a caption follows the same fact rule as the slides. No "follow" line, no "not investment advice". Captions and tags are checked by the gate (§6.3) and by the caption rubric (§6.5).

### 6.5 The agent loop (one run = a batch of posts, fully on its own)

The agent is Claude running the `capitalcode` skill's Posts section ("/capitalcode post", "/capitalcode post 5", "/capitalcode post <job|topic>"). The `cc post` commands do the fixed steps. Default batch: **3 posts per run** (my call), one at a time (memory). It never stops to ask during routine steps (owner's Don't Ask rule).

1. **Find topics.** Mix the two sources each run (my call: at least 1 fresh topic per batch):
   - **Spin-offs:** `cc post sources` lists the 16 story Shorts that don't have a post yet.
   - **Fresh topics:** web search for money stories getting attention now, plus evergreen money mechanisms people save (hidden fees, how a business really makes money, "you" stories). Long 16:9 videos count as fresh topics: their scenes don't crop to 4:5, so they get fresh art.
   - Score each candidate on: save-worthy takeaway, a "you" hook (r103 formula), the visual story fitting in 5–7 scenes, and no repeat in the ledger. Keep the top ones.
2. **Research.** Same sourcing standard as videos. Every important number and year gets a source in `facts.json`. Example numbers are marked as examples (§6.3).
3. **Write.** Angle, 5–7 slide words (hook → problem → how it works, step by step → twist → takeaway), captions. Self-review the words against the **story rubric** (below) and rewrite until it passes.
4. **Draw.** Every slide is a fresh, detail-dense scene (a spin-off may use its own video's art). It has its own palette and art direction, uses the usual cast, and the owner's drawing rules apply.
5. **Render.** `cc post <id> --check`, then `cc post <id>`.
6. **Self-review the images.** View every still at full size, plus close crops of hands, props and text edges. Score against the **picture rubric** (below), fix, re-render. Up to **3 fix rounds**.
7. **Ship or hold.** Pass → `cc post package`. Still failing after 3 rounds → move it to `output/posts/_held/<slug>/` with a note saying what's wrong; never ship it. Either way, write the result to the ledger.
8. **Report.** One short message at the end: the finished posts with folder paths and sheet images, plus any held ones and why.

**Story rubric** (every item must pass):
- Slide 1 stops the scroll: a "you" moment or a surprising number, made concrete.
- Each slide moves the story forward. No slide repeats another's point.
- The mechanism is explained step by step with numbers, literally (no stand-in analogies).
- A twist that makes it a story, not a lesson.
- A **great takeaway**: specific and usable ("wait 5 minutes or walk 2 streets"), not a platitude.
- Every slide's words make clear, complete sense on their own and never read like a paragraph.
- Every important number and year is sourced.

**Caption rubric** (every item must pass):
- Line 1 makes someone want to swipe, and it is not just the slide-1 headline repeated.
- It adds to the story in plain words and makes complete sense. Short (1–2 sentences) unless the post truly needs explaining (5–8).
- Tags fit the topic and the audience. No spammy or unrelated tags.

**Picture rubric** (every item must pass):
- Every slide is a detail-dense, polished scene at the reference bar. No plain or thin set on any slide.
- The scene shows exactly what its words say (the action, the object, the number as objects).
- Cast: full body, faces camera doing the action, props really gripped, natural anatomy.
- Nothing covers anything: text clear of faces and key objects, no element cut off at the edges, nothing under the footer or the TikTok bottom area.
- Weather and effects behave: rain and splashes behind or on the ground, never on bodies.
- Palette is the post's own, bright and polished. It is not another post's look.

### 6.6 Skill and learning

- Add a **Posts** section to the `capitalcode` skill (`~/.claude/skills/capitalcode/SKILL.md`): triggers ("/capitalcode post <job|topic>"), the steps above, the style rules in §5, and the owner's post feedback.
- Owner feedback on posts goes into the existing learning log (`cc learn`) as numbered rules, like video feedback.

## 7. Build order

1. Post types, `<PostFrame>`, and the `Post` composition. Port the Uber spike onto them (it becomes post #1).
2. Gates and `cc post --check / --preview / render`.
3. `cc post package` plus captions.
4. `cc post new`, `ledger`, `sources`.
5. The skill's Posts section: the agent loop, both rubrics, ship-or-hold.
6. First real run: a batch of 3 (1 spin-off + 2 fresh topics), end to end on its own, to prove the loop.
7. Learning hook: owner feedback on finished posts becomes numbered rules.

## 8. Calls I made (owner may change)

- 5–7 slides per carousel (the Uber example has 5).
- A save pill on the last slide, and no slide counter on TikTok.
- Manual posting first; the upload folder is the hand-off.
- Batch of 3 per run, at least 1 fresh topic per batch, at most 3 self-fix rounds, then hold rather than ship.
- Spin-offs only from the 16 story Shorts; long-video topics are redone as fresh topics with fresh art.
- No time cap per post: quality first.

## 9. Left to the builder

- Exact font-metric measurement method for the line-fit gate.
- Contact-sheet layout.
- How scenes from a job's existing `piece` are lifted (import a shot component vs re-compose from props). Re-compose from props when a shot uses camera moves or animation timing.
