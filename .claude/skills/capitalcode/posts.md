# CapitalCode Posts (carousels) — the posts agent

Triggers: "/capitalcode post", "/capitalcode post N", "/capitalcode post <job|topic>".
Carousels only (owner 2026-12-04: "I wont do single image anymore. only carousel."), 5–8 slides, for
**Instagram + Facebook (4:5, 1080×1350, one shared file)** and **TikTok (9:16, 1080×1920, laid out again, not stretched)**.
Purpose: grow the audience. A post stands on its own; it is never a trailer for a video.
Autonomy **B**: fully on its own. The owner only sees finished posts.

Design: `docs/superpowers/specs/2026-12-03-capitalcode-posts-design.md`. Code: `art/posts/` (one file per post,
listed in `art/posts/index.ts`), `agent/posts.ts`, `agent/commands/post.ts`, `agent/gates/post.ts`.

## 1. Start

1. Run `npx tsx agent/cli.ts learn brief` and read every rule with area `posts` (and the drawing rules).
2. Look at `docs/posts-reference/uber_45_1..5.png` and `uber_916_*.png`: the owner-approved Uber carousel, the
   **minimum bar** every post must meet or beat. Its code is `art/posts/uber-rain.tsx`.
3. Read spec §5 (what a post is) — summarised in "The look" below.

## 2. Batch

- N = the number given, else **3 posts per run**. One post at a time (laptop memory).
- Pick topics from both sources, **at least 1 fresh topic per batch**:
  - **Spin-offs:** `npx tsx agent/cli.ts post sources` — story Shorts that don't have a post yet (9:16 art that crops to 4:5).
  - **Fresh topics:** web search for money stories getting attention now, plus evergreen money mechanisms people save
    (hidden fees, how a business really makes money, "you" stories). Long 16:9 videos count as fresh topics (their scenes
    don't crop to 4:5, so they get fresh art).
  - `npx tsx agent/cli.ts post ledger` — never repeat a topic in it.
- Score each candidate on: save-worthy takeaway, a "you" hook (r103 formula), the visual story fitting in 5–8 scenes,
  no repeat in the ledger. Keep the top ones.

## 3. Per post

1. **Research.** Fresh topic: `post new "<title>"` (makes `temp/posts/<slug>/post.json` + `facts.json` and the empty
   `art/posts/<slug>/`). Same sourcing standard as videos: every important number and year (real prices, percentages,
   study results, dates) gets a source in `facts.json`. Spin-off: its video's `facts.json` is used.
2. **Write** the angle, 5–8 slides (hook → problem → how it works, step by step → twist → takeaway) and the
   **captions + tags for IG/FB and TikTok**. Loop the **story rubric** and the **caption rubric** until both pass.
3. **Draw** every slide's scene: `art/posts/<slug>.tsx` (+ helpers in `art/posts/<slug>/`). Fresh palette and art
   direction for a fresh topic; a spin-off imports only its own video's art (`art/diorama/<its folder>/`) plus the shared
   kits (`art/diorama/story/`, `art/rig/`, `art/logo/`, `art/kit`, `art/posts/`). Scenes are drawn in 1080×1920 story
   coordinates, poses fully settled (f=200, keys at 0); 4:5 shows a 1350-tall window from `crop45` (0–570).
4. **Register** the post in `art/posts/index.ts`.
5. `npx tsx agent/cli.ts post check <id>` → fix until it passes.
6. `npx tsx agent/cli.ts post render <id>` (if port 3177 is taken by another session: `CC_PORT=3291`).
7. **View every PNG at full size** (`temp/posts/<id>/render/45/*.png`, `916/*.png`, `sheet.png`) **plus close crops of
   hands, props and text edges**. Score against the **picture rubric**. Fix → re-render, **up to 3 fix rounds**.
8. Pass → `npx tsx agent/cli.ts post package <id>` (writes the ledger). Still failing after 3 rounds →
   `npx tsx agent/cli.ts post hold <id> "<what's wrong>"` (→ `output/posts/_held/<id>/` + NOTE.txt). Never ship a held post.

## 4. Never ask

Routine steps (check, render, fix, re-render, package, hold) run without check-ins (Don't Ask rule). After a memory
kill, relaunch the render without asking (Ignore Low Memory rule). Render one post at a time.

## 5. Report

One message at the end: each finished post's folder `output/posts/<YYYY-MM-DD>_<slug>/` + its `sheet.png`, and any held
posts with why.

## 6. Learning

When the owner reacts to a post: `npx tsx agent/cli.ts learn rule --area=posts --source=feedback "<rule>"`, and update
the memory file `feedback_capitalcode_posts_style.md`.

## Text first (owner 2026-12-19, rule r164 — overrides "The look" below where they differ)

Carousels deliver value **through the words**. So:
- **The text block sits in the vertical middle of every slide**, centred, on a soft band wash. This is `frame.tsx`'s default
  `layout: 'center'` (only posts made before 2026-12-19 say `layout: 'top'`; never use `top` for a new post).
- **Draw every scene for it:** the 1080×1920 set keeps faces, hands, key props and on-screen numbers **above or below
  the middle band** (4:5 middle ≈ y 420–930 of the visible window; 9:16 ≈ y 650–1250). The scene frames the words. It never
  sits behind them.
- **Polished and professional:** clean type, even spacing, nothing murky. Every slide gives the reader a real insight.
- **Words make complete sense alone:** someone who sees only that one slide knows what it is about and what it means for
  them, in simple plain words. Kicker = the plain topic or moment, headline = the point, note = the "why" or the number
  behind it. **The note adds something new and never repeats the headline.** No teaser or riddle lines ("The trick?") that
  leave the reader wondering.

## The look (spec §5 — owner-approved Uber reference)

- **Slide 1, the hook:** a full drawn scene from the story (cast acting, rich set) plus a 2-line Bebas headline, the second
  line in the warm hot colour. A small amber Inter kicker above it sets the moment ("FRIDAY NIGHT. IT STARTS RAINING.").
- **Middle slides, teaching:** still drawn scenes, one idea per slide, numbers shown as objects (12 people vs 3 cars), the
  mechanism step by step with real numbers.
- **Twist slide:** the turn that makes it a story, not a lesson.
- **Last slide:** one takeaway headline plus a "Save for …" pill. No follow line.
- **Footer (4:5):** Emblem + "CapitalCode" serif bottom-left; a slide counter pill bottom-right ("Why? →" on slide 1).
- **9:16:** logo top-left (like the Shorts); text starts at y=230; the bottom 340 px holds no text (TikTok's caption +
  buttons); no counter pill; the save pill sits under the last headline.
- A dark ink wash behind the headline and footer so the words read over any set (all done by `art/posts/frame.tsx`).
- Colours = the source video's own palette (Uber = plum-neon night). Standalone posts get their own palette.
- The usual cast and drawing style (hero = "you": navy, glasses, blue jacket). Owner drawing fixes: rain and splashes are
  drawn behind the cast, never on bodies; anything held (umbrella, phone) is really gripped by the handle.

## Words (gate + owner 2026-12-03)

- 5–8 slides. Headline ≤ 2 lines that fit the width; kicker ≤ 40 characters; note 1–2 short sentences, ≤ 2 lines.
- **No hard word count:** each slide's words must make clear, complete sense, and must never read like a long paragraph.
- **Numbers:** important numbers and years must be fact-checked — a cited fact in `facts.json`, listed in the slide's
  `facts`. Example numbers that only illustrate a point ("$14 → $31", "12 people, 3 drivers") are fine without a source;
  mark them `examples: ["$14", "$31"]`. Any number that is neither cited nor marked as an example fails the gate.
- Banned sign-offs: "follow", "see you next time" / "next time on", "not investment advice" (r90). ("NEXT TIME IT
  RAINS" as a kicker is fine; it is a takeaway, not a sign-off.)

## Captions + tags (spec §6.4 — required for every post)

- **Length (owner 2026-12-04): not too long.** Normally **1–2 sentences**. Only for a post that needs extra explaining,
  **5–8 sentences**. Nothing in between, and never longer. Pick the long form only when the slides alone can't make the
  idea clear, and mark it (`caption.long: true`). Hashtags don't count as sentences.
- **Instagram + Facebook** (`caption_ig_fb.txt`): the caption (the first sentence makes people want to swipe), then
  **5–10 hashtags**, a mix of broad (#money #personalfinance) and topic (#uber #surgepricing).
- **TikTok** (`caption_tiktok.txt`): the same length rule, then **3–6 hashtags**.
- Every number in a caption follows the same fact rule as the slides. No "follow" line, no "not investment advice".

## Story rubric (every item must pass)

- Slide 1 stops the scroll: a "you" moment or a surprising number, made concrete.
- Each slide moves the story forward. No slide repeats another's point.
- The mechanism is explained step by step with numbers, literally (no stand-in analogies).
- A twist that makes it a story, not a lesson.
- A **great takeaway**: specific and usable ("wait 5 minutes or walk 2 streets"), not a platitude.
- Every slide's words make clear, complete sense on their own and never read like a paragraph.
- Read each slide alone, as a stranger: is it obvious what it is about and what it means for you? Simple words, no
  teaser, no jargon, the note never repeats the headline. If not, rewrite (r164).
- Every important number and year is sourced.

## Caption rubric (every item must pass)

- Line 1 makes someone want to swipe, and it is not just the slide-1 headline repeated.
- It adds to the story in plain words and makes complete sense. Short (1–2 sentences) unless the post truly needs
  explaining (5–8).
- Tags fit the topic and the audience. No spammy or unrelated tags.

## Picture rubric (every item must pass)

- Text block in the middle (`layout` center), big and clear. No face, hand, key prop or number hidden behind the band.
- The slide looks polished and professional, like a premium finance brand. Clean, not murky.

- Every slide is a detail-dense, polished scene at the reference bar. No plain or thin set on any slide.
- The scene shows exactly what its words say (the action, the object, the number as objects).
- Cast: full body, faces camera doing the action, props really gripped, natural anatomy.
- Nothing covers anything: text clear of faces and key objects, no element cut off at the edges, nothing under the footer
  or the TikTok bottom area.
- Weather and effects behave: rain and splashes behind or on the ground, never on bodies.
- Palette is the post's own, bright and polished. It is not another post's look.
