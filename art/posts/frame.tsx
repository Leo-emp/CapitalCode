// ============================================================
// POST FRAME — the one layout every carousel slide uses (from the
// owner-approved Uber reference, 2026-12-03):
//   • the drawn scene (4:5 = a 1080×1350 window of the 1080×1920 set)
//   • an ink wash at the top so the words read over any set
//   • kicker (small, amber) → 1–2 line Bebas headline → optional note
//   • footer: Emblem + "CapitalCode" + a counter / "Why? →" / save pill
// 9:16 (TikTok): logo top-left like the Shorts, words start at y=230,
// nothing in the bottom 340 px (TikTok's caption + buttons), no counter.
// ============================================================
import React from 'react'
import { AbsoluteFill } from 'remotion'
import { Emblem } from '../logo/Emblem'
import { POST_SIZE, type Post, type PostSlide, type Ratio } from './registry'

const bebas = (size: number): React.CSSProperties => ({ fontFamily: '"Bebas Neue"', fontSize: size, lineHeight: 0.92, letterSpacing: 1 })
const inter = (size: number, w = 800): React.CSSProperties => ({ fontFamily: 'Inter', fontWeight: w, fontSize: size })

// # layout numbers (Global Constraints of the posts plan)
export const FRAME = {
  '45': { top: 70, bottom: 56, head: 132 },
  '916': { top: 230, bottom: 340, head: 150, logoTop: 120 },
} as const

export const PostFrame: React.FC<{ post: Post; slide: PostSlide; n: number; total: number; ratio: Ratio }> = ({ post, slide, n, total, ratio }) => {
  const { ink, kicker, hot, save } = post.palette
  const noteC = post.palette.note ?? kicker
  const H = POST_SIZE[ratio].h
  const tall = ratio === '916'
  const { top, bottom, head } = FRAME[ratio]
  // # 4:5 shows a window of the tall set; 9:16 shows all of it
  const vy = tall ? 0 : slide.crop45
  const last = n === total
  const Scene = slide.scene
  // # the pill bottom-right: save line on the last slide, "Why? →" on slide 1 (4:5), else the counter (4:5 only)
  const pill = last ? post.save : tall ? null : n === 1 ? 'Why? →' : `${n}/${total}`
  // # TikTok: the save pill goes under the headline, not at the bottom (at the bottom it covered the scene's key object, 2026-12-04)
  const pillInText = tall && last
  const pillStyle: React.CSSProperties = { ...inter(30, 700), color: '#FFFFFF', background: last ? save : '#FFFFFF26',
    border: `3px solid ${last ? ink : 'transparent'}`, padding: '12px 26px', borderRadius: 40 }
  return (
    <AbsoluteFill style={{ background: ink }}>
      <svg width={1080} height={H} viewBox={`0 ${vy} 1080 ${H}`} style={{ position: 'absolute', inset: 0 }}>
        <Scene />
      </svg>
      {/* # a soft dark wash behind the headline so it reads over any set */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: top + (slide.note ? 560 : 420), background: `linear-gradient(${ink}F0, ${ink}C0 65%, ${ink}00)` }} />
      <div style={{ position: 'absolute', left: 64, right: 64, top }}>
        <div style={{ ...inter(32), color: kicker, letterSpacing: 3 }}>{slide.kicker}</div>
        {slide.head.map((l, k) => (
          <div key={k} style={{ ...bebas(head), color: k === slide.hot ? hot : '#FFFFFF', marginTop: k ? 0 : 14, textShadow: `0 6px 0 ${ink}` }}>{l}</div>
        ))}
        {/* # the note: its own complementary colour (palette.note) + the headlines' plain drop shadow, on a deeper wash — pale text blended into light sets;
            owner 2026-12-04: change the text colour only, no box behind it */}
        {slide.note && <div style={{ ...inter(36, 700), color: noteC, marginTop: 18, maxWidth: 900, textShadow: `0 3px 0 ${ink}` }}>{slide.note}</div>}
        {pillInText && <div data-pill="text" style={{ ...pillStyle, display: 'inline-block', marginTop: 28 }}>{pill}</div>}
      </div>
      {/* # footer wash, logo + wordmark (top-left on TikTok, like the Shorts) */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: bottom + 150, background: `linear-gradient(${ink}00, ${ink}B3)` }} />
      <div style={{ position: 'absolute', left: 60, ...(tall ? { top: FRAME['916'].logoTop } : { bottom }), display: 'flex', alignItems: 'center', gap: 16 }}>
        <svg width={64} height={64} viewBox="0 0 64 64"><Emblem size={64} /></svg>
        <span style={{ fontFamily: 'Georgia, serif', fontSize: 34, color: '#F0EAE1' }}>CapitalCode</span>
      </div>
      {pill && !pillInText && <div data-pill="footer" style={{ position: 'absolute', right: 60, bottom: bottom + 8, ...pillStyle }}>{pill}</div>}
    </AbsoluteFill>
  )
}
