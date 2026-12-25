// ============================================================
// "7 Realistic Ways to Earn Passive Income" (Hero Explains, 2026-12-21, job 20261221-1034_7-realistic-ways-to-earn-passive-income)
// The video's OWN kit, drawn fresh (rule r83): palette, set builders and props. Nothing imported from other videos'
// folders; only the shared engine (kit easing, story/kit Shot/Cast/Grade/Rays/LightPool/Steam).
// Look for this video: warm peach + teal "golden hour" world, mint money, brass-and-teal machinery.
// Every prop has an ink outline, a shaded side, a highlight and a soft contact shadow so it sits in its set.
// Motion rule (scene gate): nothing loops on the raw frame counter; every move starts on a cue (f - at).
// NO PILE-UPS (owner 2026-12-21): money is drawn as neat rows / single stacks / a jar that fills, never heaps.
// ============================================================
import React from 'react'
import { clamp01, easeInOut, easeOut, lerp } from '../kit'

// ------------------------------------------------------------ palette
export const INK = '#1F1A2E'          // # outline ink (deep plum, softer than black)
export const GOLD = '#F6C453', GOLD_D = '#D29A2E', GOLD_L = '#FFE49A'
export const MINT = '#7FD3A8', MINT_D = '#3FA172', MINT_L = '#C4F0D8'
export const TEAL = '#2E9C9A', TEAL_D = '#1F6F74', TEAL_L = '#8FD8D2'
export const PEACH = '#FFC9A3', PEACH_D = '#F29A73', CORAL = '#F0675A', CREAM = '#FFF5E6'
export const PLUM = '#4A3A6A', NAVY = '#26304F', SKY = '#9ED8F0', RED = '#E0463C', WOOD = '#B8794A', WOOD_D = '#8A5530'
export const BB = (size: number): React.CSSProperties => ({ fontFamily: 'Bebas Neue', fontSize: size })

// ------------------------------------------------------------ timing helpers (all cue-relative)
export const pop = (f: number, at: number, d = 10) => easeOut(clamp01((f - at) / d))
// # springy landing: overshoots a little then settles
export const spring = (f: number, at: number, d = 14) => { const t = clamp01((f - at) / d); return t <= 0 ? 0 : 1 + Math.sin(t * Math.PI) * 0.18 * (1 - t) }
// # a value that runs 0→1 between a cue and ~10 frames before the next cut (animations finish before the cut, owner 12-08)
export const fin = (f: number, a: number, nextCut: number) => easeInOut(clamp01((f - a) / Math.max(4, nextCut - 10 - a)))
// # a gentle push-in per shot (cuts are hard; each shot gets its own calm move)
export const push = (f: number, a: number, b: number, x = 540, y = 960, z0 = 1, z1 = 1.05) => ({ x, y, z: lerp(z0, z1, easeInOut(clamp01((f - a) / Math.max(1, b - a)))) })
// # a cue-relative wobble (decays to rest, never an endless loop)
export const wob = (f: number, at: number, amp = 6, d = 24) => { const t = clamp01((f - at) / d); return t <= 0 || t >= 1 ? 0 : Math.sin((f - at) * 0.9) * amp * (1 - t) }
// # point on a parabolic arc from a to b
export const arc = (a: { x: number; y: number }, b: { x: number; y: number }, t: number, lift = 140) => ({ x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t) - Math.sin(t * Math.PI) * lift })

// ------------------------------------------------------------ basic shapes
export const Shadow: React.FC<{ x: number; y: number; rx: number; o?: number }> = ({ x, y, rx, o = 0.26 }) => <ellipse cx={x} cy={y} rx={rx} ry={rx * 0.17} fill="#000" opacity={o} />

// # a short sticker label attached to what it names (1–3 words)
export const Label: React.FC<{ x: number; y: number; text: string; bg?: string; ink?: string; o?: number; s?: number; rot?: number }> = ({ x, y, text, bg = GOLD, ink = INK, o = 1, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <rect x={-text.length * 14 - 24} y={-36} width={text.length * 28 + 48} height={70} rx={18} fill={INK} transform="translate(5 6)" opacity={0.35} />
    <rect x={-text.length * 14 - 24} y={-36} width={text.length * 28 + 48} height={70} rx={18} fill={bg} stroke={INK} strokeWidth={6} />
    <text y={18} textAnchor="middle" fill={ink} style={BB(52)}>{text}</text>
  </g>
)

// # gold coin; `spin` turns it edge-on and back
export const Coin: React.FC<{ x: number; y: number; s?: number; spin?: number; o?: number }> = ({ x, y, s = 1, spin = 0, o = 1 }) => {
  const sx = Math.max(0.15, Math.abs(Math.cos(spin)))
  return <g transform={`translate(${x} ${y}) scale(${s * sx} ${s})`} opacity={o}>
    <circle r={26} fill={GOLD_D} stroke={INK} strokeWidth={4} /><circle r={20} fill={GOLD} /><path d="M-12 -12 A17 17 0 0 1 8 -16" stroke={GOLD_L} strokeWidth={4} fill="none" strokeLinecap="round" />
    <text y={9} textAnchor="middle" fill={GOLD_D} style={BB(28)}>$</text>
  </g>
}

// # one neat banknote bundle (n bills squared up, never a heap)
export const Cash: React.FC<{ x: number; y: number; s?: number; n?: number; o?: number; rot?: number; face?: number }> = ({ x, y, s = 1, n = 3, o = 1, rot = 0, face = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    {Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(0 ${-i * 8})`}>
      <rect x={-72} y={-34} width={144} height={68} rx={7} fill={i === n - 1 ? MINT : MINT_D} stroke={INK} strokeWidth={4} />
      {i === n - 1 && <><rect x={-60} y={-24} width={120} height={48} rx={4} fill="none" stroke={MINT_D} strokeWidth={3} /><circle r={16} fill={MINT_L} stroke={MINT_D} strokeWidth={3} /><text y={8} textAnchor="middle" fill={MINT_D} style={BB(24)}>$</text></>}
    </g>)}
    <rect x={-10} y={-34 - (n - 1) * 8} width={20} height={68 + (n - 1) * 8} fill={GOLD} stroke={INK} strokeWidth={3} opacity={n > 1 ? 1 : 0} />
    {/* optional cartoon face (lazy money on the sofa) */}
    {face > 0 && <g transform={`translate(0 ${-(n - 1) * 8})`} opacity={face}>
      <path d="M-34 -4 q8 6 16 0" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" /><path d="M18 -4 q8 6 16 0" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d="M-10 14 q10 6 20 0" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
    </g>}
  </g>
)

// # glass jar that fills with coins as `fill` goes 0..1 (coins stack in neat layers inside)
export const Jar: React.FC<{ x: number; y: number; s?: number; fill?: number; label?: string; o?: number }> = ({ x, y, s = 1, fill = 0, label, o = 1 }) => {
  const rows = Math.round(clamp01(fill) * 6)
  return <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <Shadow x={0} y={4} rx={90} />
    <path d="M-80 -20 Q-86 -200 -64 -230 L64 -230 Q86 -200 80 -20 Q80 0 60 0 L-60 0 Q-80 0 -80 -20Z" fill="#DDF3F6" opacity={0.55} stroke={INK} strokeWidth={5} />
    {Array.from({ length: rows }, (_, r) => <g key={r}>{[-44, 0, 44].map((cx, k) => <g key={k} transform={`translate(${cx + (r % 2) * 10 - 5} ${-24 - r * 30}) scale(1 0.42)`}><circle r={24} fill={GOLD_D} stroke={INK} strokeWidth={5} /><circle r={18} fill={GOLD} /></g>)}</g>)}
    <path d="M-56 -200 Q-62 -110 -56 -40" stroke="#FFFFFF" strokeWidth={8} fill="none" opacity={0.6} strokeLinecap="round" />
    <rect x={-70} y={-262} width={140} height={34} rx={8} fill={TEAL} stroke={INK} strokeWidth={5} />
    {label && <g transform="translate(0 -120)"><rect x={-58} y={-24} width={116} height={42} rx={8} fill={CREAM} stroke={INK} strokeWidth={4} /><text y={8} textAnchor="middle" fill={INK} style={BB(30)}>{label}</text></g>}
  </g>
}

// # smartphone; children draw on the screen (a 124×232 box centred at 0,0)
export const Phone: React.FC<{ x: number; y: number; s?: number; rot?: number; o?: number; glow?: number; children?: React.ReactNode }> = ({ x, y, s = 1, rot = 0, o = 1, glow = 0, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    {glow > 0 && <circle r={180} fill="#CFEFFF" opacity={0.28 * glow} />}
    <rect x={-72} y={-132} width={144} height={264} rx={24} fill="#22283A" stroke={INK} strokeWidth={6} />
    <rect x={-62} y={-116} width={124} height={232} rx={12} fill="#F7FAFD" />
    <rect x={-20} y={-126} width={40} height={6} rx={3} fill="#3A4256" />
    <g>{children}</g>
  </g>
)

// # laptop seen from the front-ish; children draw on the screen (box 300×190 centred at 0,-110)
export const Laptop: React.FC<{ x: number; y: number; s?: number; open?: number; glow?: number; children?: React.ReactNode }> = ({ x, y, s = 1, open = 1, glow = 0, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Shadow x={0} y={6} rx={190} />
    {glow > 0 && <ellipse cx={0} cy={-110} rx={240} ry={170} fill="#CFEFFF" opacity={0.25 * glow} />}
    <g transform={`translate(0 0) scale(1 ${Math.max(0.04, open)})`}>
      <rect x={-170} y={-220} width={340} height={220} rx={14} fill="#2A3044" stroke={INK} strokeWidth={6} />
      <rect x={-152} y={-204} width={304} height={190} rx={6} fill="#EAF6FB" />
      {open > 0.6 && <g transform="translate(0 -110)">{children}</g>}
    </g>
    <path d="M-200 0 L200 0 L220 22 L-220 22Z" fill="#C9CFDC" stroke={INK} strokeWidth={5} />
    <rect x={-40} y={4} width={80} height={8} rx={4} fill="#9AA2B4" />
  </g>
)

// # wall calendar; `page` text on the big tear-off page, `flip` 0..1 animates the old page lifting away
export const Calendar: React.FC<{ x: number; y: number; s?: number; page: string; head?: string; flip?: number; prev?: string; headC?: string }> = ({ x, y, s = 1, page, head = 'TODAY', flip = 1, prev, headC = CORAL }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-80} y={-96} width={160} height={190} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
    <rect x={-80} y={-96} width={160} height={50} rx={10} fill={headC} stroke={INK} strokeWidth={5} />
    {[-40, 0, 40].map((cx) => <circle key={cx} cx={cx} cy={-96} r={8} fill={INK} />)}
    <text y={-58} textAnchor="middle" fill="#FFF" style={BB(36)}>{head}</text>
    <text y={50} textAnchor="middle" fill={INK} style={BB(page.length > 3 ? 54 : 96)}>{page}</text>
    {prev && flip < 1 && <g transform={`translate(0 ${-46}) rotate(${-140 * easeInOut(flip)}) translate(0 ${46})`} opacity={1 - flip * 0.6}>
      <rect x={-78} y={-46} width={156} height={138} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
      <text y={50} textAnchor="middle" fill={INK} style={BB(prev.length > 3 ? 54 : 96)}>{prev}</text>
    </g>}
  </g>
)

// # house plant in a pot (adds life to every room)
export const Plant: React.FC<{ x: number; y: number; s?: number; c?: string; pot?: string }> = ({ x, y, s = 1, c = MINT_D, pot = CORAL }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Shadow x={0} y={4} rx={60} />
    {[[-50, -150, -30], [40, -170, 25], [-10, -200, -5], [60, -120, 50], [-70, -110, -55]].map(([lx, ly, r], i) => (
      <ellipse key={i} cx={lx * 0.6} cy={ly * 0.7} rx={22} ry={62} transform={`rotate(${r} ${lx * 0.6} ${ly * 0.7})`} fill={i % 2 ? c : MINT} stroke={INK} strokeWidth={4} />
    ))}
    <path d="M-46 -70 L46 -70 L36 0 L-36 0Z" fill={pot} stroke={INK} strokeWidth={5} />
    <rect x={-52} y={-82} width={104} height={18} rx={6} fill={pot} stroke={INK} strokeWidth={4} />
    <path d="M14 -64 L8 -6" stroke="#FFFFFF" strokeWidth={5} opacity={0.35} />
  </g>
)

// # framed picture on a wall
export const Picture: React.FC<{ x: number; y: number; w?: number; h?: number; frame?: string; art?: 'hills' | 'sun' | 'boat' | 'abstract' }> = ({ x, y, w = 170, h = 130, frame = WOOD, art = 'hills' }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2 + 6} y={-h / 2 + 8} width={w} height={h} fill="#000" opacity={0.18} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={frame} stroke={INK} strokeWidth={5} />
    <rect x={-w / 2 + 12} y={-h / 2 + 12} width={w - 24} height={h - 24} fill="#BFE6F2" />
    {art === 'hills' && <><path d={`M${-w / 2 + 12} ${h / 2 - 12} Q${-w / 6} ${-h / 6} 0 ${h / 6} Q${w / 5} ${-h / 5} ${w / 2 - 12} ${h / 6} V${h / 2 - 12}Z`} fill={MINT_D} /><circle cx={w / 4} cy={-h / 5} r={14} fill={GOLD} /></>}
    {art === 'sun' && <><rect x={-w / 2 + 12} y={0} width={w - 24} height={h / 2 - 12} fill={PEACH_D} /><circle cx={0} cy={4} r={h / 5} fill={GOLD} /></>}
    {art === 'boat' && <><rect x={-w / 2 + 12} y={h / 8} width={w - 24} height={h / 2 - 12 - h / 8} fill={TEAL} /><path d={`M-30 ${h / 8} L30 ${h / 8} L20 ${h / 8 + 14} L-20 ${h / 8 + 14}Z M0 ${h / 8} V${-h / 4} L24 ${h / 10}Z`} fill={CREAM} stroke={INK} strokeWidth={2} /></>}
    {art === 'abstract' && <><circle cx={-w / 6} cy={0} r={h / 4} fill={CORAL} /><rect x={0} y={-h / 4} width={w / 4} height={h / 2} fill={TEAL} /></>}
  </g>
)

// # a window with sky, frame, sill and a curtain; `kind` sets the time of day outside
export const Window: React.FC<{ id: string; x: number; y: number; w?: number; h?: number; kind?: 'day' | 'dusk' | 'night' | 'dawn'; city?: boolean; curtain?: string }> = ({ id, x, y, w = 300, h = 360, kind = 'day', city = true, curtain = CORAL }) => {
  const sky = { day: ['#7CC8F0', '#D8F2FF'], dusk: ['#F08A6A', '#FFD2A0'], night: ['#1A2246', '#3A4A80'], dawn: ['#F6B08A', '#FFE8C0'] }[kind]
  return <g transform={`translate(${x} ${y})`}>
    <defs><linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky[0]} /><stop offset="1" stopColor={sky[1]} /></linearGradient>
      <clipPath id={`${id}-clip`}><rect x={-w / 2} y={-h / 2} width={w} height={h} /></clipPath></defs>
    <rect x={-w / 2 - 16} y={-h / 2 - 16} width={w + 32} height={h + 32} rx={6} fill={CREAM} stroke={INK} strokeWidth={6} />
    <g clipPath={`url(#${id}-clip)`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={`url(#${id}-sky)`} />
      {kind === 'night' && <><circle cx={w / 4} cy={-h / 4} r={26} fill="#FFF3C8" />{[[-w / 3, -h / 3], [-w / 8, -h / 5], [w / 6, -h / 2.6], [-w / 2.6, -h / 8]].map(([sx, sy], i) => <circle key={i} cx={sx} cy={sy} r={3} fill="#FFF" />)}</>}
      {(kind === 'day' || kind === 'dawn') && <circle cx={w / 4} cy={kind === 'dawn' ? h / 6 : -h / 4} r={30} fill="#FFF1A8" />}
      {kind === 'day' && <g fill="#FFFFFF" opacity={0.9}><ellipse cx={-w / 5} cy={-h / 3.2} rx={50} ry={16} /><ellipse cx={-w / 5 + 34} cy={-h / 3.2 - 12} rx={30} ry={14} /></g>}
      {city && [[-w / 2, 0.55, 70], [-w / 2 + 70, 0.4, 60], [-w / 2 + 130, 0.62, 80], [-w / 2 + 210, 0.48, 70], [-w / 2 + 280, 0.58, 90]].map(([bx, hh, bw], i) => (
        <g key={i}><rect x={bx} y={h / 2 - h * hh} width={bw} height={h * hh} fill={kind === 'night' ? '#2A3260' : kind === 'dusk' ? '#B8607A' : '#8AAACC'} opacity={0.9} />
          {Array.from({ length: 4 }, (_, k) => <rect key={k} x={bx + 12 + (k % 2) * 26} y={h / 2 - h * hh + 16 + Math.floor(k / 2) * 30} width={12} height={14} fill={kind === 'night' ? '#FFD66A' : '#E8F4FF'} opacity={0.8} />)}</g>
      ))}
    </g>
    <rect x={-4} y={-h / 2} width={8} height={h} fill={CREAM} stroke={INK} strokeWidth={3} />
    <rect x={-w / 2} y={-4} width={w} height={8} fill={CREAM} stroke={INK} strokeWidth={3} />
    <rect x={-w / 2 - 30} y={h / 2 + 10} width={w + 60} height={22} rx={6} fill={CREAM} stroke={INK} strokeWidth={5} />
    {/* curtains drawn back to each side */}
    <path d={`M${-w / 2 - 50} ${-h / 2 - 40} Q${-w / 2 + 10} ${0} ${-w / 2 - 30} ${h / 2 + 20} L${-w / 2 - 70} ${h / 2 + 20} L${-w / 2 - 70} ${-h / 2 - 40}Z`} fill={curtain} stroke={INK} strokeWidth={5} />
    <path d={`M${w / 2 + 50} ${-h / 2 - 40} Q${w / 2 - 10} ${0} ${w / 2 + 30} ${h / 2 + 20} L${w / 2 + 70} ${h / 2 + 20} L${w / 2 + 70} ${-h / 2 - 40}Z`} fill={curtain} stroke={INK} strokeWidth={5} />
    <rect x={-w / 2 - 90} y={-h / 2 - 52} width={w + 180} height={14} rx={7} fill={WOOD_D} stroke={INK} strokeWidth={4} />
  </g>
}

// # a room shell: wall gradient with subtle stripes, wainscot, skirting, plank floor; children = wall decor
export const Room: React.FC<{ id: string; wall?: [string, string]; floor?: [string, string]; floorY?: number; stripes?: boolean; wains?: string; children?: React.ReactNode }> = ({ id, wall = ['#F7B79A', '#FFE0C8'], floor = ['#C4875A', '#A86C44'], floorY = 1260, stripes = true, wains, children }) => (
  <g>
    <defs><linearGradient id={`${id}-w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={wall[0]} /><stop offset="1" stopColor={wall[1]} /></linearGradient>
      <linearGradient id={`${id}-f`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={floor[0]} /><stop offset="1" stopColor={floor[1]} /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={floorY} fill={`url(#${id}-w)`} />
    {stripes && Array.from({ length: 14 }, (_, i) => <rect key={i} x={i * 80 + 20} y={0} width={34} height={floorY} fill="#FFFFFF" opacity={0.07} />)}
    {wains && <><rect x={0} y={floorY - 300} width={1080} height={300} fill={wains} /><rect x={0} y={floorY - 312} width={1080} height={18} fill={CREAM} stroke={INK} strokeWidth={3} />
      {Array.from({ length: 7 }, (_, i) => <rect key={i} x={30 + i * 152} y={floorY - 270} width={120} height={230} rx={6} fill="none" stroke="#000" strokeOpacity={0.12} strokeWidth={5} />)}</>}
    {children}
    <rect x={0} y={floorY} width={1080} height={1920 - floorY} fill={`url(#${id}-f)`} />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-200 + i * 170} 1920 L${380 + i * 40} ${floorY}`} stroke="#000" strokeOpacity={0.09} strokeWidth={4} />)}
    {[0.18, 0.42, 0.7].map((t, i) => <path key={i} d={`M0 ${floorY + (1920 - floorY) * t} H1080`} stroke="#000" strokeOpacity={0.06} strokeWidth={3} />)}
    <rect x={0} y={floorY - 6} width={1080} height={26} fill={CREAM} stroke={INK} strokeWidth={4} />
  </g>
)

// # a floor lamp with a warm light cone
export const FloorLamp: React.FC<{ x: number; y: number; s?: number; on?: number }> = ({ x, y, s = 1, on = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={-420} rx={170} ry={120} fill={GOLD_L} opacity={0.22 * on} />
    <Shadow x={0} y={4} rx={60} />
    <rect x={-6} y={-400} width={12} height={400} fill={WOOD_D} stroke={INK} strokeWidth={3} />
    <ellipse cx={0} cy={-4} rx={46} ry={10} fill={WOOD_D} stroke={INK} strokeWidth={4} />
    <path d="M-70 -400 L70 -400 L46 -490 L-46 -490Z" fill={on > 0.5 ? GOLD_L : PEACH} stroke={INK} strokeWidth={5} />
  </g>
)

// # bookshelf with colourful books, a plant and a trophy
export const Shelf: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 260 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={0} width={w} height={14} fill={WOOD_D} stroke={INK} strokeWidth={4} />
    {Array.from({ length: Math.floor(w / 34) - 2 }, (_, i) => <rect key={i} x={-w / 2 + 10 + i * 30} y={-(60 + (i % 3) * 14)} width={26} height={60 + (i % 3) * 14} fill={[CORAL, TEAL, GOLD, PLUM, MINT_D][i % 5]} stroke={INK} strokeWidth={3} />)}
    <g transform={`translate(${w / 2 - 40} 0)`}><path d="M-18 -50 L18 -50 L14 0 L-14 0Z" fill={TEAL} stroke={INK} strokeWidth={3} /><circle cx={0} cy={-66} r={22} fill={MINT_D} stroke={INK} strokeWidth={3} /></g>
  </g>
)

// # rug on the floor (perspective ellipse with a pattern ring)
export const Rug: React.FC<{ x: number; y: number; rx?: number; c?: string; c2?: string }> = ({ x, y, rx = 360, c = TEAL, c2 = GOLD }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse rx={rx} ry={rx * 0.2} fill={c} stroke={INK} strokeWidth={5} />
    <ellipse rx={rx * 0.78} ry={rx * 0.15} fill="none" stroke={c2} strokeWidth={8} strokeDasharray="18 14" />
    <ellipse rx={rx * 0.45} ry={rx * 0.08} fill={c2} opacity={0.4} />
  </g>
)

// # wall clock showing a time; `spin` advances the hands (cue-driven time-lapse)
export const Clock: React.FC<{ x: number; y: number; s?: number; h?: number; m?: number }> = ({ x, y, s = 1, h = 10, m = 10 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={62} fill={CREAM} stroke={INK} strokeWidth={7} />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-3} y={-54} width={6} height={12} fill={INK} transform={`rotate(${i * 30})`} />)}
    <rect x={-4} y={-30} width={8} height={34} rx={4} fill={INK} transform={`rotate(${(h % 12) * 30 + m * 0.5})`} />
    <rect x={-3} y={-46} width={6} height={50} rx={3} fill={CORAL} transform={`rotate(${m * 6})`} />
    <circle r={6} fill={INK} />
  </g>
)

// # coffee mug (steam is added by the shot with story/kit Steam on a cue)
export const Mug: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = TEAL }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M30 -50 q34 0 34 22 q0 22 -34 22" fill="none" stroke={INK} strokeWidth={8} />
    <path d="M-36 -70 L36 -70 L30 0 L-30 0Z" fill={c} stroke={INK} strokeWidth={5} />
    <ellipse cx={0} cy={-70} rx={36} ry={9} fill="#6A3A1E" stroke={INK} strokeWidth={4} />
    <path d="M-20 -58 L-16 -12" stroke="#FFF" strokeWidth={5} opacity={0.35} />
  </g>
)

// # desk with drawers (top surface at y; legs/drawers below)
export const Desk: React.FC<{ x: number; y: number; w?: number; c?: string; c2?: string }> = ({ x, y, w = 620, c = WOOD, c2 = WOOD_D }) => (
  <g transform={`translate(${x} ${y})`}>
    <Shadow x={0} y={250} rx={w * 0.55} />
    <rect x={-w / 2 + 20} y={20} width={200} height={230} fill={c2} stroke={INK} strokeWidth={5} />
    {[60, 140].map((dy) => <g key={dy}><rect x={-w / 2 + 34} y={dy} width={172} height={64} rx={6} fill={c} stroke={INK} strokeWidth={4} /><rect x={-w / 2 + 100} y={dy + 26} width={40} height={10} rx={5} fill={GOLD} /></g>)}
    <rect x={w / 2 - 50} y={20} width={30} height={230} fill={c2} stroke={INK} strokeWidth={5} />
    <rect x={-w / 2} y={-6} width={w} height={32} rx={6} fill={c} stroke={INK} strokeWidth={6} />
    <rect x={-w / 2 + 10} y={-2} width={w - 20} height={8} rx={4} fill="#FFFFFF" opacity={0.25} />
  </g>
)

// # sofa (seat top at y)
export const Sofa: React.FC<{ x: number; y: number; w?: number; c?: string; c2?: string }> = ({ x, y, w = 560, c = TEAL, c2 = TEAL_D }) => (
  <g transform={`translate(${x} ${y})`}>
    <Shadow x={0} y={150} rx={w * 0.55} />
    <rect x={-w / 2} y={-210} width={w} height={200} rx={40} fill={c2} stroke={INK} strokeWidth={6} />
    <rect x={-w / 2 + 20} y={-20} width={w - 40} height={120} rx={24} fill={c} stroke={INK} strokeWidth={6} />
    <line x1={0} y1={-10} x2={0} y2={90} stroke={INK} strokeWidth={4} opacity={0.5} />
    <rect x={-w / 2 - 30} y={-80} width={80} height={200} rx={30} fill={c2} stroke={INK} strokeWidth={6} />
    <rect x={w / 2 - 50} y={-80} width={80} height={200} rx={30} fill={c2} stroke={INK} strokeWidth={6} />
    {[-w / 2 + 10, w / 2 - 30].map((lx) => <rect key={lx} x={lx} y={120} width={20} height={34} fill={WOOD_D} stroke={INK} strokeWidth={3} />)}
    <rect x={-w / 2 + 50} y={-160} width={110} height={90} rx={20} fill={GOLD} stroke={INK} strokeWidth={4} transform={`rotate(-8 ${-w / 2 + 105} -115)`} />
  </g>
)

// # the MONEY MACHINE (this video's running prop): a brass-and-teal cabinet with a glass dome, gauge, crank and a chute.
// # `build` 0..1 = how finished it is (parts appear in order), `run` 0..1 lights it up, `gauge` 0..1 needle
export const MoneyMachine: React.FC<{ x: number; y: number; s?: number; build?: number; run?: number; gauge?: number; crank?: number }> = ({ x, y, s = 1, build = 1, run = 0, gauge = 0, crank = 0 }) => {
  const part = (k: number) => clamp01(build * 5 - k)   // # 5 parts appear one after another
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Shadow x={0} y={6} rx={210} o={0.3} />
    {run > 0 && <ellipse cx={0} cy={-260} rx={300} ry={260} fill={GOLD_L} opacity={0.25 * run} />}
    {/* base + feet */}
    <g opacity={part(0)}>
      <rect x={-190} y={-60} width={380} height={60} rx={12} fill={TEAL_D} stroke={INK} strokeWidth={6} />
      {[-160, 160].map((fx) => <rect key={fx} x={fx - 24} y={-8} width={48} height={18} rx={6} fill={GOLD_D} stroke={INK} strokeWidth={4} />)}
    </g>
    {/* cabinet body with rivets and a hatch */}
    <g opacity={part(1)}>
      <rect x={-160} y={-330} width={320} height={276} rx={22} fill={TEAL} stroke={INK} strokeWidth={6} />
      <rect x={-140} y={-310} width={40} height={236} rx={12} fill="#FFFFFF" opacity={0.14} />
      {[-130, 130].flatMap((rx) => [-300, -90].map((ry) => <circle key={`${rx}${ry}`} cx={rx} cy={ry} r={7} fill={GOLD} stroke={INK} strokeWidth={2} />))}
      {/* coin chute + tray at the front */}
      <rect x={-56} y={-150} width={112} height={70} rx={10} fill={INK} />
      <path d="M-90 -76 L90 -76 L110 -40 L-110 -40Z" fill={GOLD_D} stroke={INK} strokeWidth={5} />
    </g>
    {/* gauge */}
    <g opacity={part(2)} transform="translate(-80 -238)">
      <circle r={46} fill={CREAM} stroke={INK} strokeWidth={6} />
      <path d="M-34 10 A36 36 0 0 1 34 10" stroke={MINT_D} strokeWidth={8} fill="none" />
      <rect x={-3} y={-34} width={6} height={36} rx={3} fill={CORAL} transform={`rotate(${-70 + 140 * gauge})`} />
      <circle r={6} fill={INK} />
    </g>
    {/* crank wheel on the side */}
    <g opacity={part(3)} transform={`translate(176 -200) rotate(${crank * 360})`}>
      <circle r={44} fill={GOLD} stroke={INK} strokeWidth={6} />
      {[0, 60, 120].map((a) => <rect key={a} x={-4} y={-40} width={8} height={80} fill={GOLD_D} transform={`rotate(${a})`} />)}
      <circle cx={0} cy={-40} r={12} fill={CORAL} stroke={INK} strokeWidth={4} />
    </g>
    {/* glass dome with a gold coin inside */}
    <g opacity={part(4)}>
      <rect x={-110} y={-350} width={220} height={26} rx={8} fill={GOLD_D} stroke={INK} strokeWidth={5} />
      <path d="M-96 -350 Q-96 -500 0 -500 Q96 -500 96 -350Z" fill="#D8F4FA" opacity={0.6} stroke={INK} strokeWidth={5} />
      <g transform="translate(40 -400)"><Coin x={0} y={0} s={1.5} spin={run * 3} /></g>
      <path d="M-70 -380 Q-70 -460 -20 -480" stroke="#FFFFFF" strokeWidth={8} fill="none" opacity={0.7} strokeLinecap="round" />
      <circle cx={0} cy={-512} r={14} fill={run > 0.5 ? CORAL : '#8A6A6A'} stroke={INK} strokeWidth={4} />
      {run > 0.5 && <circle cx={0} cy={-512} r={28} fill={CORAL} opacity={0.3} />}
    </g>
  </g>
}

// # a numbered door for the seven-ways hallway; `open` 0..1 swings it inward, light pours out; `inside` draws the world behind
export const NumDoor: React.FC<{ x: number; y: number; s?: number; n: number; c?: string; open?: number; glow?: number; inside?: React.ReactNode; id: string }> = ({ x, y, s = 1, n, c = CORAL, open = 0, glow = 0, inside, id }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs><clipPath id={`${id}-in`}><rect x={-110} y={-400} width={220} height={400} /></clipPath></defs>
    {glow > 0 && <ellipse cx={0} cy={-200} rx={220} ry={300} fill={GOLD_L} opacity={0.35 * glow} />}
    {/* frame */}
    <rect x={-130} y={-420} width={260} height={420} rx={8} fill={CREAM} stroke={INK} strokeWidth={6} />
    {/* the world behind the door */}
    <g clipPath={`url(#${id}-in)`}>
      <rect x={-110} y={-400} width={220} height={400} fill={GOLD_L} />
      {inside}
    </g>
    {/* door leaf, hinged on the left, narrows as it opens */}
    <g transform={`translate(-110 0) scale(${1 - 0.82 * easeInOut(open)} 1)`}>
      <rect x={0} y={-400} width={220} height={400} fill={c} stroke={INK} strokeWidth={6} />
      <rect x={24} y={-370} width={172} height={150} rx={8} fill="none" stroke={INK} strokeOpacity={0.35} strokeWidth={5} />
      <rect x={24} y={-190} width={172} height={160} rx={8} fill="none" stroke={INK} strokeOpacity={0.35} strokeWidth={5} />
      <circle cx={192} cy={-196} r={10} fill={GOLD} stroke={INK} strokeWidth={3} />
    </g>
    {/* brass number plate above */}
    <g transform="translate(0 -470)"><rect x={-56} y={-40} width={112} height={76} rx={14} fill={GOLD} stroke={INK} strokeWidth={6} /><text y={24} textAnchor="middle" fill={INK} style={BB(70)}>{n}</text></g>
  </g>
)

// # the "seven ways" hallway shell (wall, sconces, runner) used by the number cards
export const Hallway: React.FC<{ id: string; tint?: string }> = ({ id, tint = '#F6A98A' }) => (
  <g>
    <defs><linearGradient id={`${id}-hw`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={PLUM} /><stop offset="0.55" stopColor={tint} /><stop offset="1" stopColor="#FFD9BE" /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={1300} fill={`url(#${id}-hw)`} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${i * 96 + 30} 0 V1300`} stroke="#FFFFFF" strokeOpacity={0.06} strokeWidth={30} />)}
    <rect x={0} y={1000} width={1080} height={300} fill="#00000014" />
    <rect x={0} y={990} width={1080} height={16} fill={CREAM} stroke={INK} strokeWidth={3} />
    <rect x={0} y={1300} width={1080} height={620} fill="#A86C44" />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-200 + i * 170} 1920 L${380 + i * 40} 1300`} stroke="#000" strokeOpacity={0.1} strokeWidth={4} />)}
    <path d="M300 1920 L470 1300 L610 1300 L780 1920Z" fill={TEAL} stroke={INK} strokeWidth={5} />
    <path d="M340 1920 L490 1300 M740 1920 L590 1300" stroke={GOLD} strokeWidth={8} strokeDasharray="20 14" />
    <rect x={0} y={1294} width={1080} height={20} fill={CREAM} stroke={INK} strokeWidth={4} />
  </g>
)
