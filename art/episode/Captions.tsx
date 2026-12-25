// ============================================================
// CAPTIONS — big word-by-word captions on a Short (1080×1920):
// 1–3 words at a time in a band just above YouTube's bottom
// controls, the spoken word in gold. White with a navy outline so
// they read on both moods (cream day, navy night).
// ============================================================
import React from 'react'
import type { CaptionChunk } from '../../agent/captions'

// # the caption band: lowered 160 px (owner 2026-11-23: "lower it a bit so it doesnt get in the way of drawings");
// # now y 1450-1650, still above y 1700 (YouTube title/channel strip) and clear of the right 140 px buttons
export const CAPTION_BAND = { top: 1450, height: 200, left: 60, right: 160 }

// # Which caption card is up, and which of its words is being spoken (time in seconds)
export const captionAt = (caps: CaptionChunk[], t: number) => {
  const c = caps.find((x, i) => t >= x.s && t < Math.min(caps[i + 1]?.s ?? Infinity, x.e + 0.6))
  return c ? { card: c, word: c.words.findIndex((w) => t >= w.s && t < w.e) } : null
}

// # story Shorts (owner 2026-11-20): a SMALL subtitle bar low under the action, never over the characters.
// # Bottom edge at y 1700 keeps it above YouTube's title/channel strip; x-centred in the band clear of the right buttons.
export const BAR_BAND = { bottom: 1700, left: 60, right: 160 }
const Bar: React.FC<{ card: CaptionChunk; t: number }> = ({ card, t }) => {
  // # no fade-in (owner 2026-11-22: caption felt late) — the phrase is fully solid the frame it appears
  const k = 1
  return (
    <div style={{ position: 'absolute', top: BAR_BAND.bottom - 80, height: 80, left: BAR_BAND.left, right: BAR_BAND.right, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: k }}>
      <div style={{ fontFamily: 'Inter, Arial, Helvetica, sans-serif', fontWeight: 700, fontSize: 44, lineHeight: 1.15, color: '#FFFFFF', textAlign: 'center', whiteSpace: 'nowrap' }}>
        {/* # each word shows once it is spoken (owner rule r27); upcoming words keep their space so the line never jumps,
            # and the dark bar is drawn per spoken word, so it grows with the words instead of showing an empty tail */}
        {card.words.map((w, i) => {
          const said = t >= w.s, first = i === 0, last = i === card.words.length - 1
          return <span key={i} style={{ opacity: said ? 1 : 0, background: 'rgba(14,12,18,0.84)', padding: `12px ${last ? 26 : 0}px 12px ${first ? 26 : 0}px`,
            borderRadius: `${first ? 14 : 0}px ${last ? 14 : 0}px ${last ? 14 : 0}px ${first ? 14 : 0}px` }}>{(first ? '' : ' ') + w.text}</span>
        })}
      </div>
    </div>
  )
}

export const Captions: React.FC<{ caps: CaptionChunk[]; t: number }> = ({ caps, t }) => {
  const cap = captionAt(caps, t)
  if (!cap) return null
  if (cap.card.bar) return <Bar card={cap.card} t={t} />
  // # each card pops in over 0.12 s
  const k = Math.min(1, (t - cap.card.s) / 0.12)
  return (
    <div style={{ position: 'absolute', top: CAPTION_BAND.top, height: CAPTION_BAND.height, left: CAPTION_BAND.left, right: CAPTION_BAND.right,
      display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: '0 26px', textAlign: 'center',
      fontFamily: 'Bebas Neue', fontSize: 112, lineHeight: 1, letterSpacing: 1, transform: `scale(${0.92 + 0.08 * k})`, opacity: 0.4 + 0.6 * k }}>
      {cap.card.words.map((w, i) => (
        // # a word shows only once it is spoken (owner rule r27): upcoming words keep their space but stay invisible, so the card never jumps
        <span key={i} style={{ opacity: t >= w.s ? 1 : 0, color: i === cap.word ? '#F2C14E' : '#FFFFFF', WebkitTextStroke: '10px #0E1B33', paintOrder: 'stroke fill',
          textShadow: '0 8px 22px rgba(14,27,51,0.45)', display: 'inline-block', transform: `scale(${i === cap.word ? 1.08 : 1})` }}>{w.text}</span>
      ))}
    </div>
  )
}
