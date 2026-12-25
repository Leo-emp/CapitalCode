// # THROWAWAY SPIKE v3 (2026-10-23): same words + timing as AluxSync, scenes
// # re-composed after a side-by-side with Alux: big cropped foreground hero,
// # black negative space, pastel building with a hint of perspective, grain
// # texture inside the shapes, natural pose with fingers, parallax depth.
import React from 'react'
import {
  AbsoluteFill, Audio, Easing, interpolate, Sequence, spring, staticFile, useCurrentFrame,
} from 'remotion'
import { C, clamp, END, Flames, FONTS, FPS, K, out, SceneNumbers, sfx } from './AluxSync'
import { Character, GrainDefs, poseAt } from './Rig'
import { VOICE_FILE, WORDS } from './voiceWords'

const thinkF = Math.round(WORDS.find((w) => w.w.toLowerCase().startsWith('think'))!.s * FPS)

const P = {
  wall: '#F3C9B6', wallShade: '#C98D88', side: '#B9746F', trim: '#E8806F', cream: '#FBEFE3',
  glass: '#0E1420', shirt1: '#53C6FF', shirt2: '#1E9BE8', shirt3: '#0B5C9E', skin: '#0B1626', pants: '#0E2240',
}

// # Grain: noise multiplied inside each shape (printed-ink shading)
const Defs: React.FC = () => (
  <defs>
    <filter id="grain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="7" result="n" />
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.7 0.55" result="dots" />
      <feComposite in="dots" in2="SourceGraphic" operator="in" result="d" />
      <feBlend in="SourceGraphic" in2="d" mode="multiply" />
    </filter>
    <linearGradient id="g-shirt" x1="0.1" y1="0" x2="0.9" y2="1">
      <stop offset="0%" stopColor={P.shirt1} /><stop offset="45%" stopColor={P.shirt2} /><stop offset="100%" stopColor={P.shirt3} />
    </linearGradient>
    <linearGradient id="g-arm" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#3AB6F7" /><stop offset="100%" stopColor="#0A4F8A" />
    </linearGradient>
    <linearGradient id="g-pants" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor="#081830" /><stop offset="60%" stopColor={P.pants} /><stop offset="100%" stopColor="#1B3D66" />
    </linearGradient>
    <linearGradient id="g-skin" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor="#060D18" /><stop offset="100%" stopColor="#182B45" />
    </linearGradient>
    <linearGradient id="g-wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor={P.wall} /><stop offset="100%" stopColor={P.wallShade} />
    </linearGradient>
    <linearGradient id="g-glass" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#2A3550" /><stop offset="100%" stopColor={P.glass} />
    </linearGradient>
    <linearGradient id="g-warm" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#FFE6AE" /><stop offset="100%" stopColor="#E59A4A" />
    </linearGradient>
    <radialGradient id="g-spill" cx="0.5" cy="0"><stop offset="0%" stopColor="#FFD58A" stopOpacity={0.4} /><stop offset="100%" stopColor="#FFD58A" stopOpacity={0} /></radialGradient>
    <radialGradient id="fireGlow"><stop offset="0%" stopColor="#FF6A2A" stopOpacity={0.55} /><stop offset="100%" stopColor="#FF6A2A" stopOpacity={0} /></radialGradient>
  </defs>
)

// ============================================================
// HERO — 3/4 view, hand on chin, low angle, cropped by the frame
// ============================================================
const Hero: React.FC = () => {
  const f = useCurrentFrame()
  const breathe = Math.sin(f / 20) * 3
  const tilt = Math.sin(f / 45) * 1.5
  return (
    <g filter="url(#grain)">
      {/* # Legs: wide at the bottom (low camera), cut by the frame */}
      <path d="M150 600 L96 1200 L282 1200 L292 730 L318 1200 L470 1200 L432 600 Z" fill="url(#g-pants)" />
      <path d="M292 730 L300 1200" stroke="#2C5A8A" strokeWidth={3} opacity={0.6} />
      <g transform={`translate(0 ${breathe * 0.4})`}>
        {/* # Sweater torso, turned toward the shop */}
        <path d="M140 316 C185 288 255 282 305 286 C356 291 392 308 412 344 L436 612 C386 650 222 660 150 616 L118 426 C116 374 120 334 140 316 Z" fill="url(#g-shirt)" />
        <path d="M412 344 L436 612 C420 624 404 632 390 636 L372 360 Z" fill="#0A4F8A" opacity={0.55} />
        <path d="M160 330 C170 420 172 520 180 600" stroke="#8EE0FF" strokeWidth={4} fill="none" opacity={0.5} />
        <path d="M250 292 L287 352 L324 292 L310 289 L287 326 L264 289 Z" fill={P.cream} />
        {/* # Left arm folded across the chest */}
        <path d="M150 340 C118 410 122 490 168 530" stroke="url(#g-arm)" strokeWidth={84} strokeLinecap="round" fill="none" />
        <path d="M168 530 L352 476" stroke="url(#g-arm)" strokeWidth={70} strokeLinecap="round" fill="none" />
        <path d="M150 512 Q250 494 352 446" stroke="#8EE0FF" strokeWidth={4} fill="none" opacity={0.55} />
        {/* # Hand gripping the other arm (fingers) */}
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={364 + i * 4} y={432 + i * 16} width={40} height={15} rx={7.5} fill="#13243A" transform={`rotate(-12 ${364 + i * 4} ${432 + i * 16})`} />
        ))}
        {/* # Right arm: elbow resting on the left forearm, hand at the chin */}
        <path d="M398 350 C410 420 380 470 338 500" stroke="url(#g-arm)" strokeWidth={80} strokeLinecap="round" fill="none" />
        <path d="M338 500 C318 420 316 330 322 262" stroke="#0E5C9C" strokeWidth={64} strokeLinecap="round" fill="none" />
        <path d="M360 488 C342 410 342 330 348 270" stroke="#8EE0FF" strokeWidth={4} fill="none" opacity={0.6} />
        <path d="M296 272 L350 256" stroke={P.cream} strokeWidth={12} strokeLinecap="round" />
      </g>
      {/* # Neck + head (3/4 profile), slight thinking tilt */}
      <path d="M244 244 L302 244 L308 304 L238 304 Z" fill="#0A1422" />
      <g transform={`rotate(${tilt} 280 200)`}>
        <path d="M204 126 C204 66 254 36 304 46 C348 56 368 96 362 146 L376 176 L362 184 C364 206 352 230 327 236 L302 238 C292 256 272 268 247 264 C217 256 204 216 204 176 Z" fill="url(#g-skin)" />
        <path d="M208 120 C206 170 214 230 246 262" stroke="#3AB6F7" strokeWidth={4} fill="none" opacity={0.8} />
        <ellipse cx={236} cy={168} rx={14} ry={22} fill="#0A1422" />
        <path d="M318 146 L342 142" stroke="#9FD8FF" strokeWidth={4} strokeLinecap="round" />
        <path d="M330 206 L350 204" stroke="#2A4A70" strokeWidth={3} strokeLinecap="round" />
        {/* # Cap */}
        <path d="M198 114 C202 44 282 18 342 48 C362 58 370 82 364 104 L414 112 C416 124 384 130 352 124 L200 130 Z" fill="url(#g-shirt)" />
        <path d="M232 64 C262 40 312 38 340 56" stroke="#9BE6FF" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.8} />
      </g>
      {/* # Hand at the chin with fingers on the cheek */}
      <g transform={`translate(0 ${breathe * 0.4}) rotate(${tilt} 280 200)`}>
        <path d="M300 268 C292 236 304 214 326 212 C344 212 352 230 346 252 C342 268 330 276 316 276 Z" fill="#13243A" />
        {[0, 1, 2].map((i) => <rect key={i} x={318 + i * 9} y={180 + i * 4} width={13} height={42 - i * 4} rx={6.5} fill="#13243A" />)}
        <path d="M346 214 C350 200 360 196 366 204" stroke="#13243A" strokeWidth={12} strokeLinecap="round" fill="none" />
      </g>
    </g>
  )
}

// ============================================================
// SHOP — pastel, side wall for depth, lights switch on with the cue
// ============================================================
const Shop: React.FC<{ lightsOn: number; ownerGone: number; sale: number }> = ({ lightsOn, ownerGone, sale }) => {
  const f = useCurrentFrame()
  const scallops = (x0: number, x1: number, y: number, r: number, fill: string) => {
    const n = Math.floor((x1 - x0) / (r * 2))
    let d = `M${x0} ${y - r}`
    for (let i = 0; i < n; i++) d += ` L${x0 + i * r * 2} ${y} Q${x0 + i * r * 2 + r} ${y + r * 1.4} ${x0 + (i + 1) * r * 2} ${y}`
    return <path d={`${d} L${x1} ${y - r} Z`} fill={fill} />
  }
  return (
    <g filter="url(#grain)">
      {/* # Side wall: a hint of perspective */}
      <path d="M690 250 L740 236 L740 880 L690 900 Z" fill={P.side} />
      {/* # Main body */}
      <rect x={740} y={236} width={1060} height={644} fill="url(#g-wall)" />
      {[[780, 300], [860, 330], [1640, 290], [1700, 360], [1010, 420], [1580, 440], [820, 620], [1700, 640]].map(([x, y], i) => (
        <rect key={i} x={x} y={y} width={46} height={14} rx={2} fill={P.trim} opacity={0.35} />
      ))}
      {/* # Roof with scalloped tiles */}
      <rect x={720} y={206} width={1100} height={34} fill={P.trim} />
      {scallops(720, 1820, 240, 16, P.trim)}
      {/* # Upper windows: glass with light streaks */}
      {[860, 1140, 1420].map((x) => (
        <g key={x}>
          <rect x={x} y={290} width={210} height={160} fill="url(#g-glass)" stroke={P.cream} strokeWidth={8} />
          <path d={`M${x + 20} ${300} L${x + 70} ${300} L${x + 20} ${380} Z`} fill="#ffffff" opacity={0.12} />
          <path d={`M${x + 90} ${300} L${x + 110} ${300} L${x + 40} ${440} L${x + 20} ${440} Z`} fill="#ffffff" opacity={0.07} />
          <rect x={x - 12} y={450} width={234} height={12} fill={P.cream} />
        </g>
      ))}
      {/* # Awning */}
      <rect x={800} y={520} width={940} height={26} fill={P.trim} />
      {Array.from({ length: 13 }, (_, i) => (
        <path key={i} fill={i % 2 ? P.cream : P.trim}
          d={`M${800 + i * 72.3} 546 L${872 + i * 72.3} 546 L${872 + i * 72.3} 588 Q${836 + i * 72.3} 612 ${800 + i * 72.3} 588 Z`} />
      ))}
      {/* # Shop window: dark until "business", then warm interior lights up */}
      <rect x={820} y={630} width={560} height={210} fill="url(#g-glass)" />
      <rect x={820} y={630} width={560} height={210} fill="url(#g-warm)" opacity={lightsOn} />
      {[690, 760, 826].map((sy, i) => (
        <g key={sy} opacity={0.25 + 0.75 * lightsOn}>
          <rect x={830} y={sy} width={540} height={6} fill="#8A5A2B" />
          {Array.from({ length: 12 }, (_, j) => <rect key={j} x={842 + j * 44} y={sy - (20 + ((i * 5 + j * 7) % 14))} width={28} height={20 + ((i * 5 + j * 7) % 14)} rx={4}
            fill={[P.trim, '#7FB8D8', '#9ACB9A', P.cream, '#E8C27A'][(i + j) % 5]} />)}
        </g>
      ))}
      <path d="M836 642 L980 642 L860 830 L836 830 Z" fill="#ffffff" opacity={0.1} />
      <rect x={820} y={630} width={560} height={210} fill="none" stroke={P.cream} strokeWidth={10} />
      {/* # SALE card in the window (pops on "earns") */}
      <g transform={`translate(1250 700) rotate(-8) scale(${sale})`} opacity={Math.min(1, sale * 2)}>
        <rect x={-70} y={-28} width={140} height={56} rx={4} fill={P.cream} stroke={P.trim} strokeWidth={3} />
        <text x={0} y={14} textAnchor="middle" fill="#C24A3E" style={{ fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 36 }}>SALE</text>
      </g>
      {/* # Door with glass panels and the owner */}
      <rect x={1440} y={610} width={250} height={270} fill="#1A2233" stroke={P.cream} strokeWidth={10} />
      <rect x={1462} y={630} width={96} height={230} fill="url(#g-glass)" />
      <rect x={1572} y={630} width={96} height={230} fill="url(#g-glass)" />
      <rect x={1462} y={630} width={96} height={230} fill="url(#g-warm)" opacity={lightsOn * 0.9} />
      <rect x={1572} y={630} width={96} height={230} fill="url(#g-warm)" opacity={lightsOn * 0.9} />
      <g opacity={ownerGone * (0.3 + 0.7 * lightsOn)} transform={`translate(0 ${(1 - ownerGone) * -24})`}>
        <ellipse cx={1512} cy={700} rx={24} ry={28} fill="#13243A" />
        <path d="M1474 860 Q1476 748 1512 738 Q1548 748 1550 860 Z" fill="#2E7D5B" />
        <path d="M1494 756 L1530 756 L1536 860 L1488 860 Z" fill={P.cream} />
      </g>
      {ownerGone > 0 && ownerGone < 1 && Array.from({ length: 16 }, (_, i) => (
        <circle key={i} cx={1480 + (i * 37) % 70} cy={820 - (1 - ownerGone) * (60 + (i * 23) % 120)} r={3 + (i % 3)} fill="#FFD58A" opacity={ownerGone} />
      ))}
      <rect x={1590} y={640} width={60} height={70} fill={P.cream} opacity={0.85} transform="rotate(4 1620 675)" />
      {/* # Plants */}
      {[1400, 1730].map((px) => (
        <g key={px}>
          {[[-34, -80], [-10, -108], [16, -96], [38, -66], [-48, -50]].map(([dx, dy], k) => (
            <path key={k} d={`M${px} 880 Q${px + dx / 2 - 6} ${880 + dy / 2} ${px + dx} ${880 + dy}`} stroke={k % 2 ? '#3E9E6A' : '#5BBF85'} strokeWidth={10} strokeLinecap="round" fill="none"
              transform={`rotate(${Math.sin(f / 28 + k + px) * 3} ${px} 880)`} />
          ))}
          <path d={`M${px - 30} 880 L${px + 30} 880 L${px + 22} 918 L${px - 22} 918 Z`} fill={P.cream} />
        </g>
      ))}
      {/* # Ground + warm light spill when the lights come on */}
      <rect x={690} y={880} width={1130} height={40} fill="#E5A79D" />
      <ellipse cx={1150} cy={930} rx={520} ry={60} fill="url(#g-spill)" opacity={lightsOn} />
    </g>
  )
}

// # Distant hills + a small line-art cloud (Alux-style negative space)
const Backdrop: React.FC = () => (
  <g>
    <path d="M-40 1080 L120 860 L230 960 L360 800 L560 1080 Z" fill="#0C3F6E" opacity={0.85} />
    <path d="M-40 1080 L60 980 L150 1040 L260 940 L420 1080 Z" fill="#1673B8" opacity={0.6} />
    <path d="M1700 140 Q1720 116 1746 128 Q1762 108 1786 124 Q1808 124 1806 142 Z" fill="none" stroke="#2A6FA8" strokeWidth={3} />
  </g>
)

// ============================================================
// SCENES
// ============================================================
const Opening: React.FC = () => {
  const f = useCurrentFrame()
  // # Pose track on the words: walk in → "think" → point on "earns" → shrug on "don't"
  const track: [number, string][] = [[0, 'walkA']]
  for (let k = 8; k < thinkF; k += 8) track.push([k, (k / 8) % 2 ? 'walkB' : 'walkA'])
  track.push([thinkF, 'think'], [C.earns, 'point'], [C.dont - 2, 'shrug'])
  const pose = poseAt(f, FPS, track)
  const walkX = interpolate(f, [0, thinkF], [-260, 330], { ...clamp, easing: Easing.out(Easing.quad) })
  const lights = interpolate(f, [C.business, C.business + 2, C.business + 4, C.business + 6, C.business + 9], [0, 1, 0.2, 1, 1], clamp)
  const sale = spring({ frame: f - C.earns, fps: FPS, config: { damping: 9, stiffness: 200 } })
  // # Parallax: hero moves more than the shop, hills least
  const t = f / C.picture
  const dim = interpolate(f, [C.buyers - 3, C.buyers + 3], [0, 0.82], clamp)
  const b1 = spring({ frame: f - C.buyers, fps: FPS, config: { damping: 11, stiffness: 220 } })
  const b2 = spring({ frame: f - C.dont, fps: FPS, config: { damping: 9, stiffness: 240 } })
  const shake = f >= C.dont ? Math.max(0, 1 - (f - C.dont) / 10) : 0
  const exit = interpolate(f, [C.picture - 6, C.picture], [1, 0], clamp)
  return (
    <AbsoluteFill style={{ background: '#000', opacity: exit }}>
      <AbsoluteFill style={{ filter: `blur(${dim * 10}px)`, transform: `translate(${shake * 12 * Math.sin(f * 2.9)}px, ${shake * 8 * Math.cos(f * 3.1)}px)` }}>
        <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
          <Defs />
          <g transform={`translate(${-10 * t} 0)`}><Backdrop /></g>
          <g transform={`translate(${-30 * t} 0) scale(${1 + 0.03 * t})`} style={{ transformOrigin: '1250px 600px' }}><Shop lightsOn={lights} ownerGone={1} sale={sale} /></g>
          <g transform={`translate(${walkX - 50 * t} 700) scale(1.05)`}><Character pose={pose} id="hero" /></g>
        </svg>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: '#000', opacity: dim }} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 40, fontFamily: 'Bebas Neue' }}>
        <div style={{ fontSize: 200, color: K.text, transform: `scale(${2 - b1})`, opacity: Math.min(1, b1 * 2) }}>BUYERS</div>
        <div style={{ fontSize: 200, color: K.red, transform: `scale(${2.2 - 1.2 * b2})`, opacity: Math.min(1, b2 * 2), textShadow: '0 0 40px rgba(240,69,75,0.6)' }}>DON'T.</div>
      </AbsoluteFill>
    </AbsoluteFill>
  )
}

const Ending: React.FC = () => {
  const f = useCurrentFrame()
  const g = f + C.but - 6
  const enter = interpolate(f, [0, 8], [0, 1], clamp)
  const zoom = interpolate(g, [C.but, C.disappears + 10, C.flames, C.flames + 20], [1.0, 1.35, 1.35, 1.18], { ...clamp, easing: Easing.inOut(Easing.cubic) })
  const ownerGone = interpolate(g, [C.disappears, C.disappears + 18], [1, 0], clamp)
  const fire = interpolate(g, [C.flames - 2, C.flames + 14], [0, 1], { ...clamp, easing: out })
  const card = spring({ frame: g - C.deal, fps: FPS, config: { damping: 12, stiffness: 180 } })
  const burn = interpolate(g, [C.flames, C.flames + 30], [0, 1], clamp)
  const shake = g >= C.flames ? Math.max(0, 1 - (g - C.flames) / 14) : 0
  const flash = interpolate(g, [C.flames, C.flames + 2, C.flames + 12], [0, 0.4, 0], clamp)
  return (
    <AbsoluteFill style={{ background: '#000', opacity: enter }}>
      <AbsoluteFill style={{ transformOrigin: '1560px 760px', transform: `scale(${zoom}) translate(${shake * 14 * Math.sin(g * 2.7)}px, ${shake * 10 * Math.cos(g * 3.3)}px)` }}>
        <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
          <Defs />
          <Backdrop />
          <Shop lightsOn={1} ownerGone={ownerGone} sale={0} />
          <Flames x={700} y={882} w={1120} h={420} p={fire} />
        </svg>
      </AbsoluteFill>
      <div style={{ position: 'absolute', left: 820, top: 280, width: 400, padding: '28px 34px', background: P.cream, borderRadius: 8,
        transform: `translateY(${(1 - card) * 120}px) rotate(${-4 + (1 - card) * 10}deg)`, opacity: Math.min(1, card * 2) * (1 - burn * 0.9),
        clipPath: `inset(0 0 ${burn * 100}% 0)`, boxShadow: '0 20px 60px rgba(0,0,0,0.6)', fontFamily: 'Inter' }}>
        <div style={{ fontSize: 22, letterSpacing: 5, color: '#6B5A45', fontWeight: 700 }}>SALE AGREEMENT</div>
        <div style={{ fontSize: 76, fontWeight: 800, color: '#14202E', marginTop: 6 }}>$1.05m</div>
        <div style={{ height: 2, background: '#C9B89A', margin: '14px 0' }} />
        <div style={{ fontSize: 20, color: '#6B5A45' }}>Buyer ___________   Owner ___________</div>
      </div>
      <AbsoluteFill style={{ background: '#FF8A3A', opacity: flash, mixBlendMode: 'screen' }} />
    </AbsoluteFill>
  )
}

export const AluxSync3: React.FC = () => (
  <AbsoluteFill style={{ background: '#000' }}>
    <style>{FONTS}</style>
    <Audio src={staticFile(VOICE_FILE)} />
    <Sequence durationInFrames={C.picture}><Opening /></Sequence>
    <Sequence from={C.picture} durationInFrames={C.but - C.picture}><SceneNumbers /></Sequence>
    <Sequence from={C.but - 6}><Ending /></Sequence>
    {[[C.people, 'swish', 0.35], [C.business, 'tick', 0.5], [C.earns, 'swish', 0.45], [C.buyers, 'whoosh', 0.35], [C.dont, 'impact', 0.55],
      [C.picture - 4, 'whoosh', 0.4], [C.shop, 'swish', 0.35], [C.three, 'swish', 0.4], [C.three2, 'swish', 0.4],
      [C.one, 'whoosh', 0.3], [C.million, 'tick', 0.6], [C.but - 6, 'whoosh', 0.4], [C.deal, 'swish', 0.45],
      [C.flames - 2, 'impact', 0.6]].map(([at, n, v], i) => (
      <Sequence key={i} from={at as number}><Audio src={sfx(n as string)} volume={v as number} /></Sequence>
    ))}
  </AbsoluteFill>
)
export const AluxSync3Frames = END
