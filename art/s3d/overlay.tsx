// art/s3d/overlay.tsx
// -----------------------------------------------------------------------------
// 2D layer drawn over the 3D picture (ref6 measurements, 1080x1920):
//   Captions   1–3 words, white heavy rounded sans (Montserrat 900), ~66 px,
//              thin dark outline + soft drop shadow, centred at y≈1345 (70 %),
//              each chunk appears ON its first spoken word with a tiny pop.
//              Short function words ride with the next word ("the bank,").
//   NameTag    navy plate, 3 px white border, white caps, pops above the head.
//   Subscribe  red SUBSCRIBE pill + bell + white-glove cursor tap → grey
//              "SUBSCRIBED ✓", with a white speech card under it.
// -----------------------------------------------------------------------------
import React from 'react'
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion'

export const CAP_FONT = 'Montserrat'
export type Word = { w: string; s: number; e: number }

const JOIN = new Set(['a', 'an', 'the', 'to', 'of', 'in', 'on', 'her', 'his', 'my', 'your', 'and', 'is', 'at', 'with', 'for', 'so', 'into', 'every', 'one', 'it', 'was', 'she', 'he'])
// group words into caption chunks (max 3 words, max ~16 chars)
export function chunks(words: Word[]) {
  const out: { text: string; s: number }[] = []
  let cur: Word[] = []
  const flush = () => { if (cur.length) out.push({ text: cur.map((w) => w.w).join(' '), s: cur[0].s }); cur = [] }
  for (const w of words) {
    cur.push(w)
    const bare = w.w.toLowerCase().replace(/[^a-z']/g, '')
    const ends = /[.,?!]$/.test(w.w)
    const len = cur.map((x) => x.w).join(' ').length
    if (ends || cur.length >= 3 || len > 14 || !JOIN.has(bare)) flush()
  }
  flush()
  return out
}

export function Captions({ words }: { words: Word[] }) {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const t = frame / fps
  const cs = chunks(words)
  let i = -1
  for (let k = 0; k < cs.length; k++) if (cs[k].s - 0.03 <= t) i = k
  if (i < 0) return null
  const c = cs[i]
  const age = t - c.s
  const last = words[words.length - 1]
  if (i === cs.length - 1 && t > last.e + 0.8) return null
  const pop = interpolate(age, [0, 0.07, 0.14], [0.86, 1.05, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' })
  return (
    <AbsoluteFill style={{ alignItems: 'center', pointerEvents: 'none' }}>
      <div style={{
        position: 'absolute', top: 1345, transform: `translateY(-50%) scale(${pop})`,
        fontFamily: CAP_FONT, fontWeight: 900, fontSize: 68, color: '#ffffff', letterSpacing: 0.5,
        WebkitTextStroke: '3px rgba(20,14,10,0.9)', paintOrder: 'stroke fill',
        textShadow: '0 5px 0 rgba(20,12,8,0.55), 0 8px 18px rgba(0,0,0,0.35)', whiteSpace: 'nowrap',
      } as React.CSSProperties}>{c.text}</div>
    </AbsoluteFill>
  )
}

export function NameTag({ text, x, y, from, to }: { text: string; x: number; y: number; from: number; to: number }) {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  if (frame < from || frame > to) return null
  const s = spring({ frame: frame - from, fps, config: { damping: 11, stiffness: 180 } })
  return (
    <div style={{
      position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${s})`,
      background: 'linear-gradient(#24346a,#18244d)', border: '4px solid #ffffff', borderRadius: 14,
      padding: '12px 26px 10px', fontFamily: CAP_FONT, fontWeight: 900, fontSize: 44, color: '#fff', letterSpacing: 1,
      boxShadow: '0 6px 0 rgba(10,14,30,0.5), 0 10px 24px rgba(0,0,0,0.35)', whiteSpace: 'nowrap',
    }}>{text}</div>
  )
}

function Bell({ ring }: { ring: number }) {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" style={{ transform: `rotate(${Math.sin(ring * 1.4) * 18 * Math.max(0, 1 - ring / 25)}deg)`, transformOrigin: '50% 10%' }}>
      <path d="M32 6c-2 0-3 1.4-3 3v2C20 13 16 20 16 29v11l-5 7h42l-5-7V29c0-9-4-16-13-18V9c0-1.6-1-3-3-3z" fill="#f6c443" stroke="#3a2519" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M25 50c0 4 3 7 7 7s7-3 7-7" fill="#f6c443" stroke="#3a2519" strokeWidth="3.5" />
    </svg>
  )
}
function Glove() {
  return (
    <svg width="110" height="120" viewBox="0 0 110 120">
      <path d="M38 10c0-6 10-6 10 0v40l4-2c0-6 10-6 10 0l4-1c0-6 10-6 10 0l3 0c0-5 9-5 9 1v32c0 16-12 30-30 30H50C36 110 26 98 24 86L14 62c-3-6 4-11 9-7l15 15V10z" fill="#ffffff" stroke="#2a2a2a" strokeWidth="4" strokeLinejoin="round" />
      <path d="M52 48v18M66 47v19M80 47v19" stroke="#2a2a2a" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}
// from = frame the widget appears; it clicks at from+12, stays until `to`
export function Subscribe({ from, to, card, x = 300, y = 160 }: { from: number; to: number; card: string; x?: number; y?: number }) {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  if (frame < from || frame > to) return null
  const f = frame - from
  const inS = spring({ frame: f, fps, config: { damping: 12, stiffness: 170 } })
  const out = interpolate(frame, [to - 6, to], [1, 0], { extrapolateLeft: 'clamp' })
  const click = 13
  const done = f >= click
  const press = interpolate(f, [click - 2, click, click + 3], [1, 0.9, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  const gx = interpolate(f, [0, click - 1, click + 10], [200, 40, 120], { extrapolateRight: 'clamp' })
  const gy = interpolate(f, [0, click - 1, click + 10], [90, 22, 70], { extrapolateRight: 'clamp' })
  const gOp = interpolate(f, [0, 3, click + 8, click + 14], [0, 1, 1, 0], { extrapolateRight: 'clamp' })
  return (
    <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${inS * out})`, fontFamily: CAP_FONT }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{
          transform: `scale(${press})`, background: done ? 'linear-gradient(#5a5f6e,#444957)' : 'linear-gradient(#ff3b3b,#d81f26)',
          color: '#fff', fontWeight: 900, fontSize: 40, padding: '14px 30px', borderRadius: 40, letterSpacing: 1,
          border: '4px solid #2a1a14', boxShadow: '0 5px 0 rgba(0,0,0,0.35)', whiteSpace: 'nowrap',
        }}>{done ? 'SUBSCRIBED ✓' : 'SUBSCRIBE'}</div>
        <Bell ring={Math.max(0, f - click)} />
      </div>
      <div style={{
        margin: '16px auto 0', width: 'fit-content', background: '#fffdf6', border: '4px solid #2a1a14', borderRadius: 18,
        padding: '10px 24px', fontWeight: 900, fontSize: 36, color: '#20160f', textAlign: 'center', lineHeight: 1.12,
        boxShadow: '0 5px 0 rgba(0,0,0,0.3)', transform: `scale(${spring({ frame: f - 4, fps, config: { damping: 12 } })})`,
      }}>{card.split('|').map((l, i) => <div key={i}>{l}</div>)}</div>
      <div style={{ position: 'absolute', left: gx, top: gy, opacity: gOp }}><Glove /></div>
    </div>
  )
}
