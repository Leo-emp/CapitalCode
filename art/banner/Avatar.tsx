// ============================================================
// PROFILE PICTURE — 1080 × 1080 social avatar (YouTube, TikTok,
// Instagram, Facebook, X). Every platform crops to a CIRCLE, so
// everything important sits inside the centre circle (r = 540).
// Look = the banner's premium brand: deep navy, champagne-metal
// emblem, one fine gold market line — plus our usual hero.
// Variants:
//   halo  → big emblem glowing behind the hero, serif name plate
//   badge → hero alone, emblem in a round champagne badge, no text
// ============================================================
import React from 'react'
import { AbsoluteFill } from 'remotion'
import { COLORS, fontFaces } from '../tokens'
import { Emblem } from '../logo/Emblem'
import { Actor, actorHeight } from '../rig/Actor'
import { getPose } from '../rig/pose'

export const AVATAR = { w: 1080, h: 1080 }

const NAVY0 = '#04070D', NAVY1 = '#0B1626', NAVY2 = '#16294A'
const GOLD = '#D9B877', GOLD_L = '#F3E2B8'
// # cream background (owner 2026-12-04: no navy background)
const CREAM0 = '#FBF6EC', CREAM1 = '#F3E9D6', CREAM2 = '#E8D9BC', GOLD_D = '#B08A4E'

// # a gentle rising market line behind the hero (decoration, not data)
const LINE: [number, number][] = Array.from({ length: 28 }, (_, i) => {
  const x = -20 + i * 42
  const s = Math.sin(i * 12.9898 + 4.1) * 43758.5453
  return [x, 820 - (i / 27) * 420 + Math.sin(i / 2.1) * 26 + ((s - Math.floor(s)) - 0.5) * 30]
})
const path = (pts: [number, number][]) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ')

export const Avatar: React.FC<{ variant?: 'halo' | 'badge' | 'clean'; guides?: boolean }> = ({ variant = 'halo', guides = false }) => {
  const { w, h } = AVATAR
  const halo = variant === 'halo'
  const clean = variant === 'clean' // # owner 2026-12-04: just the smiling hero on cream, nothing else

  // # The hero: chest-up close crop. The rig is placed by its feet, so the
  // # feet sit far below the canvas and only head + shoulders show.
  const pose = { ...getPose('pockets'), head: 0, expression: 'smiling' as const }
  const scale = 2.95
  const H = actorHeight(pose, scale)
  const headTop = clean ? 165 : 140 // # where the top of the hair lands
  const feetY = headTop + H

  return (
    <AbsoluteFill style={{ background: CREAM1 }}>
      <style>{fontFaces()}</style>
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
        <defs>
          <radialGradient id="av-bg" cx="0.5" cy="0.42" r="0.7">
            <stop offset="0" stopColor={CREAM0} /><stop offset="0.6" stopColor={CREAM1} /><stop offset="1" stopColor={CREAM2} />
          </radialGradient>
          <radialGradient id="av-glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor={GOLD} stopOpacity={0.18} /><stop offset="0.5" stopColor={GOLD} stopOpacity={0.06} /><stop offset="1" stopColor={GOLD} stopOpacity={0} />
          </radialGradient>
          <radialGradient id="av-halo" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity={0.9} /><stop offset="0.7" stopColor={GOLD_L} stopOpacity={0.55} /><stop offset="1" stopColor={GOLD} stopOpacity={0.25} />
          </radialGradient>
          <linearGradient id="av-line" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor={GOLD_D} stopOpacity={0} /><stop offset="0.4" stopColor={GOLD_D} stopOpacity={0.45} /><stop offset="1" stopColor={GOLD_D} stopOpacity={0.85} />
          </linearGradient>
          <linearGradient id="av-ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={COLORS.champagneLight} /><stop offset="0.5" stopColor={COLORS.champagneDark} /><stop offset="1" stopColor={COLORS.champagneLight} />
          </linearGradient>
          <linearGradient id="av-word" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={COLORS.champagneLight} /><stop offset="0.55" stopColor={COLORS.champagne} /><stop offset="1" stopColor={COLORS.champagneDark} />
          </linearGradient>
          <linearGradient id="av-plate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0E1D33" /><stop offset="1" stopColor={NAVY0} />
          </linearGradient>
          {/* # fade the bottom of the hero into cream so the crop never looks cut */}
          <linearGradient id="av-floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={CREAM1} stopOpacity={0} /><stop offset="1" stopColor={CREAM2} stopOpacity={0.9} />
          </linearGradient>
          <pattern id="av-grid" width={60} height={60} patternUnits="userSpaceOnUse"><path d="M60 0 L0 0 0 60" fill="none" stroke={GOLD_D} strokeWidth={1} /></pattern>
          <filter id="av-blur"><feGaussianBlur stdDeviation="8" /></filter>
          <filter id="av-shadow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="10" stdDeviation="14" floodColor="#5A4320" floodOpacity="0.28" /></filter>
          <filter id="av-grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={7} /><feColorMatrix values="0 0 0 0 0.6  0 0 0 0 0.6  0 0 0 0 0.6  0 0 0 0.05 0" /></filter>
          <clipPath id="av-circle"><circle cx={540} cy={540} r={540} /></clipPath>
        </defs>

        <g clipPath={clean ? undefined : "url(#av-circle)"}>
          {/* ---------- background: cream, faint grid, rising gold line ---------- */}
          <rect width={w} height={h} fill="url(#av-bg)" />
          {!clean && <>
          <rect width={w} height={h} fill="url(#av-grid)" opacity={0.07} />
          <path d={`${path(LINE)} L${w + 20} ${h} L-20 ${h} Z`} fill={GOLD} opacity={0.08} />
          
          <path d={path(LINE)} fill="none" stroke="url(#av-line)" strokeWidth={3} strokeLinejoin="round" />

          {/* ---------- soft warm glow behind the hero ---------- */}
          {halo && <g>
            <circle cx={540} cy={380} r={380} fill="url(#av-glow)" />
          </g>}
          {!halo && !clean && <circle cx={540} cy={440} r={360} fill="url(#av-glow)" />}

          {/* ---------- bright halo disc + fine gold rings behind the head ---------- */}
          <circle cx={548} cy={halo ? 320 : 330} r={300} fill="url(#av-halo)" />
          <circle cx={548} cy={halo ? 320 : 330} r={262} fill="none" stroke="url(#av-ring)" strokeWidth={4} opacity={0.9} />
          <circle cx={548} cy={halo ? 320 : 330} r={284} fill="none" stroke={GOLD_D} strokeWidth={1.5} opacity={0.4} />
          </>}

          {/* ---------- the hero ---------- */}
          <g filter="url(#av-shadow)"><Actor who="hero" pose={pose} x={540} y={feetY} scale={scale} breathe={false} /></g>
          {!clean && <rect x={0} y={halo ? 900 : 940} width={w} height={180} fill="url(#av-floor)" opacity={0.7} />}

          {/* ---------- halo: serif name plate across the chest ---------- */}
          {halo && <g>
            <rect x={170} y={790} width={740} height={140} rx={70} fill="url(#av-plate)" stroke="url(#av-ring)" strokeWidth={5} filter="url(#av-shadow)" />
            <Emblem size={104} x={222} y={808} />
            <text x={350} y={884} fill="url(#av-word)" textLength={510} lengthAdjust="spacingAndGlyphs" style={{ font: '400 84px Georgia, "Times New Roman", serif' }}>CapitalCode</text>
          </g>}

          {/* ---------- badge: round emblem medallion, lower right ---------- */}
          {variant === 'badge' && <g filter="url(#av-shadow)">
            <circle cx={800} cy={800} r={150} fill={NAVY1} stroke="url(#av-ring)" strokeWidth={7} />
            <circle cx={800} cy={800} r={133} fill="none" stroke={GOLD} strokeOpacity={0.35} strokeWidth={2} />
            <Emblem size={190} x={800 - 95 - 6} y={800 - 93} />
          </g>}

          <rect width={w} height={h} filter="url(#av-grain)" />
        </g>

        {/* # thin champagne ring just inside the circle crop */}
        {!clean && <><circle cx={540} cy={540} r={526} fill="none" stroke={GOLD_D} strokeWidth={10} />
        <circle cx={540} cy={540} r={512} fill="none" stroke={GOLD} strokeWidth={2} opacity={0.6} /></>}

        {guides && <circle cx={540} cy={540} r={540} fill="none" stroke="#F0454B" strokeWidth={4} strokeDasharray="18 12" />}
      </svg>
    </AbsoluteFill>
  )
}
