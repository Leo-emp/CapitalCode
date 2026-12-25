// ============================================================
// LONG VIDEO — "Can Nvidia Survive Without Jensen Huang?"
// Art direction (owner r82/r83, drawn fresh for this video): THE EMPTY STAGE.
// A grand keynote theatre: plum-black hall, deep red velvet curtains with gold trim, a polished wooden stage,
// warm gold spotlights cutting through haze, a giant LED screen, and the audience as rim-lit silhouettes in
// the foreground (three depth layers). Nvidia green is the only cold colour: it means the chips, the
// engine. Red = falling prices. Cream "daylight" scenes (lemonade street, the Apple orchard) are where we explain.
// The through-line object is ONE EMPTY STOOL in a spotlight: the seat nobody fills yet.
// Jensen himself is the owner-approved famous-faces caricature (art/covers/v2/famous.tsx), never a new look.
// Only engine helpers (timing, Person rig, Label/Headline) are shared with other videos.
// ============================================================
import React from 'react'
import { clamp01, easeInOut, lerp, rnd, span } from '../kit'
import { Label } from '../charts'
import { Famous, type FMood } from '../../covers/v2/famous'

// # palette for this video only
export const PLUM = '#1C0A26', PLUM2 = '#34143F', PLUM3 = '#4E1F5A', VELVET = '#8E1B36', VELVETD = '#4A0A1C', VELVETL = '#C23A55'
export const GOLD = '#F0C25A', GOLDD = '#A87A22', GREEN = '#7BE04A', GREEND = '#3E9A1E', RED = '#FF4D5E', REDD = '#A8213A'
export const CREAM = '#F7EEDC', INK = '#120A18', WOOD = '#6B3A22', WOODD = '#2A140B', SKIN = '#E6B68C', WHITE = '#FFF8EE'
export const TXT = (size: number, ls = 1): React.CSSProperties => ({ font: `400 ${size}px "Bebas Neue"`, letterSpacing: ls })

// # a camera over the whole drawing: keys [frame, centreX, centreY, zoom], eased between keys
export type Cam = [at: number, x: number, y: number, z: number]
export const cam = (f: number, keys: Cam[], d = 18) => {
  let [, x, y, z] = keys[0]
  for (let i = 1; i < keys.length; i++) {
    const t = easeInOut(span(f, keys[i][0], keys[i][0] + d))
    x = lerp(x, keys[i][1], t); y = lerp(y, keys[i][2], t); z = lerp(z, keys[i][3], t)
  }
  // # keep the frame inside the drawing (never show black past an edge)
  x = Math.min(1920 - 960 / z, Math.max(960 / z, x)); y = Math.min(1080 - 540 / z, Math.max(540 / z, y))
  return `translate(960 540) scale(${z}) translate(${-x} ${-y})`
}

// # THE HALL: back wall, proscenium, curtains (close 0..1), stage floor, haze. lights 0..1 dims everything.
export const Hall: React.FC<{ id: string; f: number; lights?: number; close?: number; warm?: number; screenGlow?: number }> = ({ id, f, lights = 1, close = 0, warm = 1, screenGlow = 0 }) => {
  const sway = Math.sin(f / 40) * 6
  const cw = lerp(250, 980, easeInOut(close)) // # each curtain's width
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-wall`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0E0414" /><stop offset="70%" stopColor={PLUM2} /><stop offset="100%" stopColor={PLUM} /></linearGradient>
        <linearGradient id={`${id}-floor`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={WOOD} /><stop offset="100%" stopColor={WOODD} /></linearGradient>
        <linearGradient id={`${id}-cur`} x1="0" y1="0" x2="1" y2="0">
          {Array.from({ length: 9 }, (_, k) => <stop key={k} offset={`${(k / 8) * 100}%`} stopColor={k % 2 ? VELVETD : VELVET} />)}
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="0.5" cy="0.5" r="0.5"><stop offset="0%" stopColor={GOLD} stopOpacity={0.35} /><stop offset="100%" stopColor={GOLD} stopOpacity={0} /></radialGradient>
      </defs>
      <rect width={1920} height={1080} fill={`url(#${id}-wall)`} />
      {/* # back wall panels with faint gold rims (far layer) */}
      {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={140 + k * 280} y={120} width={220} height={600} rx={8} fill="none" stroke={GOLDD} strokeOpacity={0.12 * lights} strokeWidth={3} />)}
      <ellipse cx={960} cy={560} rx={760} ry={320} fill={`url(#${id}-glow)`} opacity={0.9 * lights * warm} />
      {/* # the stage floor: planks that run toward the back, a shine, and the front lip */}
      <path d="M0 790 L1920 790 L1920 1080 L0 1080 Z" fill={`url(#${id}-floor)`} />
      {Array.from({ length: 17 }, (_, k) => { const xb = -200 + k * 145, xt = 300 + k * 82
        return <path key={k} d={`M${xt} 790 L${xb} 1080`} stroke={WOODD} strokeOpacity={0.55} strokeWidth={3} /> })}
      {[840, 900, 975].map((y, k) => <path key={k} d={`M0 ${y} L1920 ${y}`} stroke={WOODD} strokeOpacity={0.35} strokeWidth={2} />)}
      <ellipse cx={960} cy={860} rx={620} ry={60} fill={GOLD} opacity={0.10 * lights * warm} />
      <rect x={0} y={786} width={1920} height={6} fill={GOLD} opacity={0.35} />
      {/* # the LED screen's green light spills onto the polished floor */}
      <ellipse cx={960} cy={830} rx={560} ry={50} fill={GREEN} opacity={0.14 * screenGlow} />
      <ellipse cx={960} cy={830} rx={300} ry={26} fill={GREEN} opacity={0.12 * screenGlow} />
      {/* # footlights along the stage front: warm bulbs with soft halos */}
      {Array.from({ length: 24 }, (_, k) => <g key={k}><circle cx={40 + k * 80} cy={1066} r={22} fill={GOLD} opacity={0.18 * lights} /><circle cx={40 + k * 80} cy={1066} r={7} fill={WHITE} opacity={0.85 * lights} /></g>)}
      {/* # proscenium: valance with scallops + gold trim */}
      <rect x={0} y={0} width={1920} height={70} fill={VELVETD} />
      {Array.from({ length: 16 }, (_, k) => <path key={k} d={`M${k * 120} 70 Q${k * 120 + 60} ${120 + Math.sin(f / 30 + k) * 3} ${k * 120 + 120} 70 Z`} fill={VELVET} stroke={GOLD} strokeWidth={3} />)}
      <rect x={0} y={64} width={1920} height={8} fill={GOLD} />
      {/* # curtains, left and right, with folds and tie-back sway */}
      {[-1, 1].map((sd) => {
        const x0 = sd < 0 ? 0 : 1920 - cw
        return <g key={sd}>
          <path d={sd < 0 ? `M0 60 L${cw} 60 Q${cw - 60 + sway} 520 ${cw - 10} 1080 L0 1080 Z` : `M1920 60 L${x0} 60 Q${x0 + 60 - sway} 520 ${x0 + 10} 1080 L1920 1080 Z`} fill={`url(#${id}-cur)`} stroke={INK} strokeWidth={4} />
          <path d={sd < 0 ? `M${cw - 6} 60 Q${cw - 66 + sway} 520 ${cw - 16} 1080` : `M${x0 + 6} 60 Q${x0 + 66 - sway} 520 ${x0 + 16} 1080`} stroke={VELVETL} strokeOpacity={0.5} strokeWidth={8} fill="none" />
          {close < 0.05 && <circle cx={sd < 0 ? cw - 40 : x0 + 40} cy={560} r={16} fill={GOLD} stroke={INK} strokeWidth={3} />}
        </g>
      })}
      <rect width={1920} height={1080} fill="#000" opacity={0.55 * (1 - lights)} />
    </g>
  )
}

// # a spotlight cone from the rig above onto the floor at (x, y); haze motes drift through it
export const Spot: React.FC<{ id: string; f: number; x: number; y?: number; w?: number; o?: number; col?: string }> = ({ id, f, x, y = 880, w = 230, o = 1, col = GOLD }) => (
  <g opacity={o} style={{ mixBlendMode: 'screen' }}>
    <defs><linearGradient id={`${id}-cone`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={col} stopOpacity={0.05} /><stop offset="100%" stopColor={col} stopOpacity={0.38} /></linearGradient>
      <radialGradient id={`${id}-pool`} cx="0.5" cy="0.5" r="0.5"><stop offset="0%" stopColor={WHITE} stopOpacity={0.75} /><stop offset="100%" stopColor={col} stopOpacity={0} /></radialGradient></defs>
    <path d={`M${x - 40} 70 L${x + 40} 70 L${x + w} ${y} L${x - w} ${y} Z`} fill={`url(#${id}-cone)`} />
    <ellipse cx={x} cy={y} rx={w * 1.1} ry={46} fill={`url(#${id}-pool)`} />
    {Array.from({ length: 10 }, (_, k) => { const t = ((f * 0.6 + rnd(k) * 400) % 400) / 400
      return <circle key={k} cx={x + (rnd(k + 3) - 0.5) * w * 1.2 * t + Math.sin(f / 25 + k) * 10} cy={lerp(120, y - 30, t)} r={2 + rnd(k + 7) * 2.5} fill={WHITE} opacity={0.5 * Math.sin(Math.PI * t)} /> })}
  </g>
)

// # the giant LED screen behind the stage; children are drawn inside it (clipped); glitch 0..1 tears it to static
export const Screen: React.FC<{ id: string; f: number; o?: number; glitch?: number; off?: number; children?: React.ReactNode }> = ({ id, f, o = 1, glitch = 0, off = 0, children }) => (
  <g opacity={o}>
    <defs><clipPath id={`${id}-clip`}><rect x={500} y={190} width={920} height={500} rx={10} /></clipPath>
      <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0B1A12" /><stop offset="100%" stopColor="#050A08" /></linearGradient></defs>
    <rect x={486} y={176} width={948} height={528} rx={16} fill="#06030A" stroke="#2A2030" strokeWidth={6} />
    <rect x={500} y={190} width={920} height={500} rx={10} fill={`url(#${id}-bg)`} />
    <g clipPath={`url(#${id}-clip)`}>
      <g opacity={1 - off}>{children}</g>
      {glitch > 0 && Array.from({ length: 18 }, (_, k) => <rect key={k} x={500 + rnd(k + Math.floor(f / 2)) * 300 - 150} y={190 + k * 28} width={920 + 300} height={6 + rnd(k * 5 + Math.floor(f / 2)) * 22} fill={k % 3 ? '#B8C0C8' : GREEN} opacity={glitch * (0.25 + 0.5 * rnd(k + f))} />)}
      {/* # LED scanlines */}
      {Array.from({ length: 50 }, (_, k) => <rect key={k} x={500} y={190 + k * 10} width={920} height={2} fill="#000" opacity={0.18} />)}
    </g>
    <rect x={500} y={190} width={920} height={500} rx={10} fill="none" stroke={GREEN} strokeOpacity={0.25 * (1 - off)} strokeWidth={3} />
  </g>
)

// # a glowing AI chip (drawn fresh: dark die, green core, gold pins); glow 0..1
export const Chip: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number; glow?: number }> = ({ x, y, s = 1, r = 0, o = 1, glow = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <circle r={150} fill={GREEN} opacity={0.22 * glow} /><circle r={100} fill={GREEN} opacity={0.25 * glow} />
    {[-1, 1].flatMap((sd) => [-60, -30, 0, 30, 60].map((p) => <g key={`${sd}${p}`}>
      <rect x={sd * 92 - 12} y={p - 6} width={24} height={12} rx={3} fill={GOLD} stroke={INK} strokeWidth={2} />
      <rect x={p - 6} y={sd * 92 - 12} width={12} height={24} rx={3} fill={GOLD} stroke={INK} strokeWidth={2} /></g>))}
    <rect x={-84} y={-84} width={168} height={168} rx={18} fill="#1A2420" stroke={INK} strokeWidth={6} />
    <rect x={-52} y={-52} width={104} height={104} rx={10} fill="#0C1410" stroke={GREEN} strokeWidth={4} strokeOpacity={0.6 + 0.4 * glow} />
    <rect x={-30} y={-30} width={60} height={60} rx={6} fill={GREEN} opacity={0.35 + 0.6 * glow} />
    {[-40, -14, 14, 40].map((p) => <path key={p} d={`M${p} -52 L${p} -30 M-52 ${p} L-30 ${p}`} stroke={GREEN} strokeWidth={3} opacity={0.7 * glow} />)}
    <path d="M-70 -76 L-20 -76" stroke="#FFFFFF" strokeOpacity={0.35} strokeWidth={6} strokeLinecap="round" />
  </g>
)

// # JENSEN on the big screen: the approved caricature + his own arm raising a chip (raise 0..1); bob keeps him alive
export const JensenLive: React.FC<{ f: number; x: number; y: number; s: number; raise: number; mood?: FMood; glow?: number }> = ({ f, x, y, s, raise, mood = 'smiling', glow = 1 }) => {
  const bob = Math.sin(f / 14) * 6, tilt = Math.sin(f / 33) * 2
  const hx = lerp(250, 330, raise), hy = lerp(330, -170, easeInOut(raise))
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${s})`}>
      <g transform={`rotate(${tilt} 0 -200)`}><Famous who="jensen" mood={mood} x={0} y={0} /></g>
      {/* # the arm in the leather sleeve, from his shoulder to the raised hand */}
      <path d={`M210 150 Q${hx + 90} ${lerp(200, 40, raise)} ${hx} ${hy + 40}`} fill="none" stroke={INK} strokeWidth={142} strokeLinecap="round" />
      <path d={`M210 150 Q${hx + 90} ${lerp(200, 40, raise)} ${hx} ${hy + 40}`} fill="none" stroke="#0C0C0E" strokeWidth={124} strokeLinecap="round" />
      <path d={`M240 120 Q${hx + 70} ${lerp(180, 30, raise)} ${hx + 20} ${hy + 70}`} fill="none" stroke="#5E626C" strokeWidth={10} strokeLinecap="round" opacity={0.8} />
      <Chip x={hx} y={hy - 70} s={0.95} r={-6 + 6 * raise} glow={glow * raise} />
      <ellipse cx={hx} cy={hy + 10} rx={62} ry={50} fill={SKIN} stroke={INK} strokeWidth={8} />
      <path d={`M${hx - 40} ${hy - 10} q14 -30 30 0 M${hx - 8} ${hy - 14} q14 -30 30 0`} fill="none" stroke={INK} strokeWidth={6} />
    </g>
  )
}

// # a backlit presenter silhouette on stage (full body, so the stage reads as a keynote); raise 0..1 lifts the chip
export const Presenter: React.FC<{ f: number; x: number; y: number; s?: number; raise: number; o?: number }> = ({ f, x, y, s = 1, raise, o = 1 }) => {
  const hx = lerp(70, 92, raise), hy = lerp(-250, -470, easeInOut(raise)), sway = Math.sin(f / 18) * 3
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <ellipse cx={0} cy={4} rx={110} ry={18} fill="#000" opacity={0.45} />
      <path d="M-38 0 L-30 -180 L30 -180 L38 0 L14 0 L4 -120 L-4 -120 L-14 0 Z" fill="#08060C" />
      <path d={`M-62 -170 Q-70 -300 -40 -330 L40 -330 Q70 -300 62 -170 Z`} fill="#0A090E" stroke="#3A3A44" strokeWidth={3} />
      <path d={`M-52 -320 Q-80 -250 -64 -190`} stroke="#0A090E" strokeWidth={30} strokeLinecap="round" fill="none" />
      <path d={`M48 -318 Q${hx + 10} ${(hy - 318) / 2} ${hx} ${hy + 20}`} stroke="#0A090E" strokeWidth={30} strokeLinecap="round" fill="none" />
      <g transform={`rotate(${sway} 0 -360)`}>
        <circle cx={0} cy={-372} r={42} fill="#0A090E" />
        <path d="M-40 -386 Q-30 -428 10 -424 Q44 -420 44 -384 Q20 -404 -40 -386 Z" fill="#D9DCE2" opacity={0.9} />
      </g>
      <path d="M-62 -170 Q-70 -300 -40 -330 M62 -170 Q70 -300 40 -330 M-38 0 L-30 -180 M38 0 L30 -180" stroke={GOLD} strokeOpacity={0.7} strokeWidth={4} fill="none" />
      <path d="M-14 -170 L0 -150 L14 -170 L0 -320 Z" fill="#1C1E22" />
      <Chip x={hx} y={hy} s={0.22} glow={raise} />
    </g>
  )
}

// # the tall stage stool: the empty seat at the heart of this video; glow 0..1 rims it in gold
export const Stool: React.FC<{ x: number; y: number; s?: number; o?: number; glow?: number }> = ({ x, y, s = 1, o = 1, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={4} rx={120} ry={20} fill="#000" opacity={0.45} />
    {[-1, 1].map((sd) => <path key={sd} d={`M${sd * 20} -240 L${sd * 74} 0`} stroke={INK} strokeWidth={16} strokeLinecap="round" />)}
    {[-1, 1].map((sd) => <path key={sd} d={`M${sd * 20} -240 L${sd * 74} 0`} stroke="#3A2A36" strokeWidth={9} strokeLinecap="round" />)}
    <path d="M-52 -90 L52 -90" stroke="#3A2A36" strokeWidth={10} />
    <ellipse cx={0} cy={-246} rx={86} ry={26} fill="#2A1A26" stroke={INK} strokeWidth={6} />
    <ellipse cx={0} cy={-252} rx={80} ry={20} fill="#4A2E40" />
    <ellipse cx={-20} cy={-256} rx={34} ry={6} fill="#FFFFFF" opacity={0.25} />
    {glow > 0 && <ellipse cx={0} cy={-250} rx={96} ry={32} fill="none" stroke={GOLD} strokeWidth={4} opacity={glow} />}
  </g>
)

// # the audience: rows of rim-lit heads in the foreground (nearest layer); flash = phone cameras
export const Crowd: React.FC<{ f: number; o?: number; flash?: number; y?: number }> = ({ f, o = 1, flash = 0, y = 1080 }) => (
  <g opacity={o}>
    {[0, 1].map((row) => Array.from({ length: 13 - row }, (_, k) => {
      const x = 40 + k * 150 + row * 75 + Math.sin(f / 30 + k) * 3, yy = y - 30 + row * -36, r = 62 - row * 10
      return <g key={`${row}-${k}`}>
        <path d={`M${x - r * 1.5} ${yy + 120} Q${x - r * 1.4} ${yy + 30} ${x} ${yy + 30} Q${x + r * 1.4} ${yy + 30} ${x + r * 1.5} ${yy + 120} Z`} fill={row ? '#150A1C' : '#0A050E'} />
        <circle cx={x} cy={yy - 20} r={r} fill={row ? '#150A1C' : '#0A050E'} />
        <path d={`M${x - r * 0.8} ${yy - 20 - r * 0.6} Q${x} ${yy - 20 - r * 1.05} ${x + r * 0.8} ${yy - 20 - r * 0.6}`} stroke={GOLD} strokeOpacity={0.35} strokeWidth={4} fill="none" />
        {flash > 0 && rnd(k * 3 + row + Math.floor(f / 6)) > 0.8 && <g><rect x={x + 30} y={yy - 110} width={34} height={56} rx={6} fill="#20202A" /><circle cx={x + 47} cy={yy - 90} r={30} fill={WHITE} opacity={0.55 * flash} /></g>}
      </g>
    }))}
  </g>
)

// # a drawn apple (the fruit, not a logo): rot 0..1 browns and wrinkles it, gold 0..1 makes it shine
export const AppleFruit: React.FC<{ x: number; y: number; s?: number; rot?: number; gold?: number; o?: number }> = ({ x, y, s = 1, rot = 0, gold = 0, o = 1 }) => {
  const body = rot > 0 ? `rgb(${Math.round(lerp(214, 120, rot))},${Math.round(lerp(50, 86, rot))},${Math.round(lerp(58, 52, rot))})` : gold > 0 ? `rgb(${Math.round(lerp(214, 240, gold))},${Math.round(lerp(50, 180, gold))},${Math.round(lerp(58, 60, gold))})` : '#D63238'
  const sq = 1 - 0.18 * rot
  return (
    <g transform={`translate(${x} ${y}) scale(${s * sq} ${s})`} opacity={o}>
      {gold > 0 && <circle r={190} fill={GOLD} opacity={0.25 * gold} />}
      <path d="M0 -96 C-60 -140 -150 -110 -150 -10 C-150 90 -80 150 -30 140 C-12 136 12 136 30 140 C80 150 150 90 150 -10 C150 -110 60 -140 0 -96 Z" fill={body} stroke={INK} strokeWidth={8} />
      <path d="M-100 -50 C-110 -20 -100 30 -76 60" stroke="#FFFFFF" strokeOpacity={0.45 - 0.35 * rot} strokeWidth={16} strokeLinecap="round" fill="none" />
      <path d="M0 -96 Q6 -140 24 -160" stroke="#5A3A1E" strokeWidth={10} strokeLinecap="round" fill="none" />
      <path d="M18 -128 Q70 -170 100 -130 Q60 -110 18 -128 Z" fill={rot > 0.5 ? '#7A6A2A' : '#4CAF50'} stroke={INK} strokeWidth={5} />
      {rot > 0.2 && <g opacity={rot}><path d="M-70 -20 q20 14 40 0 M20 40 q20 14 40 0 M-40 80 q16 10 30 0" stroke="#4A2E1A" strokeWidth={6} fill="none" /><circle cx={60} cy={-30} r={18} fill="#4A2E1A" opacity={0.6} /></g>}
    </g>
  )
}

// # a gold-framed theatre pedestal with a plaque attached to its front
export const Plinth: React.FC<{ x: number; y: number; t: string; sub?: string; col?: string; o?: number; s?: number }> = ({ x, y, t, sub, col = GOLD, o = 1, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={6} rx={190} ry={24} fill="#000" opacity={0.4} />
    <path d="M-150 0 L-130 -200 L130 -200 L150 0 Z" fill={PLUM3} stroke={INK} strokeWidth={6} />
    <rect x={-170} y={-224} width={340} height={30} rx={6} fill={GOLDD} stroke={INK} strokeWidth={5} />
    <rect x={-110} y={-160} width={220} height={sub ? 120 : 80} rx={8} fill={INK} stroke={col} strokeWidth={4} />
    <Label x={0} y={sub ? -104 : -104} text={t} size={58} font="Bebas Neue" color={col} />
    {sub && <Label x={0} y={-56} text={sub} size={36} font="Bebas Neue" color={WHITE} />}
  </g>
)

// # a gold-framed theatre programme card; items light up one by one (lit[k] 0..1)
export const Programme: React.FC<{ x: number; y: number; o?: number; title: string; items: string[]; lit: number[]; s?: number }> = ({ x, y, o = 1, title, items, lit, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-250 -380 L-250 -440 M250 -380 L250 -440" stroke={GOLDD} strokeWidth={5} />
    <rect x={-360} y={-380} width={720} height={720} rx={18} fill={CREAM} stroke={INK} strokeWidth={8} />
    <rect x={-336} y={-356} width={672} height={672} rx={10} fill="none" stroke={GOLDD} strokeWidth={4} />
    <Label x={0} y={-270} text={title} size={74} font="Bebas Neue" color={VELVET} />
    <path d="M-120 -240 L120 -240" stroke={GOLDD} strokeWidth={4} />
    {items.map((t, k) => <g key={k} transform={`translate(0 ${-160 + k * 112})`} opacity={0.3 + 0.7 * clamp01(lit[k])}>
      <circle cx={-270} cy={-14} r={34} fill={lit[k] > 0.5 ? VELVET : '#B9A88E'} />
      <Label x={-270} y={2} text={`${k + 1}`} size={46} font="Bebas Neue" color={CREAM} />
      <Label x={-216} y={4} text={t} size={52} font="Bebas Neue" color={INK} anchor="start" />
    </g>)}
  </g>
)
