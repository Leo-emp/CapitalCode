// ============================================================
// POSTS — CapitalCode carousels for Instagram + Facebook (4:5) and
// TikTok (9:16). A post is DATA: its slides (a drawn scene + a few
// words each), its colours, its save line and its captions + tags.
// The layout lives in one place (frame.tsx), so every post looks
// like the owner-approved Uber reference (docs/posts-reference/).
// Design: docs/superpowers/specs/2026-12-03-capitalcode-posts-design.md
// ============================================================
import type React from 'react'

// # '45' = Instagram + Facebook feed post (one file works on both), '916' = TikTok photo post
export type Ratio = '45' | '916'
export const POST_SIZE: Record<Ratio, { w: number; h: number }> = {
  '45': { w: 1080, h: 1350 },
  '916': { w: 1080, h: 1920 },
}

// # one slide of a carousel
export type PostSlide = {
  scene: React.FC        // # the drawn scene, in 1080×1920 story coordinates, poses fully settled
  crop45: number         // # 4:5 shows a 1080×1350 window of the scene starting at this y (0…570)
  kicker: string         // # small amber line above the headline ("FRIDAY NIGHT. IT STARTS RAINING.")
  head: string[]         // # the big Bebas headline, 1–2 lines
  hot?: number           // # which headline line is drawn in the warm "hot" colour
  note?: string          // # optional one short sentence under the headline
  pill?: string          // # slide 1 only: the 4:5 swipe pill text (default "Why? →"), e.g. "See the 5 tricks →"
  facts?: string[]       // # fact ids (facts.json) behind the important numbers/years on this slide
  examples?: string[]    // # example numbers on purpose (e.g. "$14", "$31") — fine without a source (owner 2026-12-04)
}

// # the post's own colours (a spin-off uses its video's palette)
// # note: the one-line note colour, picked to complement the post's set (owner 2026-12-04); falls back to kicker
export type Palette = { kicker: string; hot: string; ink: string; save: string; note?: string }

export type Post = {
  id: string             // # slug, e.g. 'uber-rain'
  title: string          // # the topic in plain words (ledger + README)
  job: string | null     // # spin-off: the video job folder name it comes from; fresh topic: null
  art: string            // # the art folder its scenes may import from (art/diorama/<art>), e.g. 'storyuber'
  palette: Palette
  // # where the words sit. 'center' (default, owner 2026-12-19 r164): text is the value, so the text block sits in the
  // # vertical middle on a soft band wash and the scene frames it above + below. 'top' = the old Uber-reference layout,
  // # kept only for the posts made before 2026-12-19.
  layout?: 'center' | 'top'
  slides: PostSlide[]    // # 5–7
  save: string           // # the save pill on the last slide ("Save for the next storm")
  caption: {
    ig: string           // # Instagram + Facebook caption: 1–2 sentences (5–8 only when long)
    tiktok: string       // # TikTok caption: same length rule
    long?: boolean       // # true only for a post that needs extra explaining (5–8 sentences)
    tags: string[]       // # Instagram + Facebook hashtags: 5–10
    tiktokTags: string[] // # TikTok hashtags: 3–6
  }
}

export const makePost = (p: Post): Post => p
