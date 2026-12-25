// ============================================================
// LONG VIDEO — "How to Build a Billion-Dollar Business" — drawing kit (bb- prefix)
// Art direction (owner r82/r83, drawn fresh for this video): THE GROWING TOWER.
// A warm apricot-cream city at golden hour: paper-cream sky fading to apricot, sage-green awnings,
// cobalt-blue glass, terracotta brick and mustard sun. The through-line object is YOUR BUSINESS:
// it starts as a tiny kiosk on a kitchen table and grows one floor per step (problem, reach, repeat,
// multiplier) until it is a glass tower. A navy dusk version of the city is used for risk beats
// (businesses closing, the multiplier falling). Depth: three layers (far skyline, mid street, near
// table), soft floor shadows, gradient glass with highlights, brick texture, paper grain + vignette.
// One picture group at a time (scenes dip), no zooms (r56), every label stuck to its part.
// Only engine helpers (timing, Person rig, Headline) are shared with other videos.
// ============================================================
import React from 'react'
import { clamp01, easeOut, lerp, span } from '../kit'

// # palette for this video only
export const B = {
  ink: '#2A2230', inkSoft: '#6E6272', inkL: '#A89BA8',
  cream: '#FFF6EA', creamD: '#F6E6CF', apricot: '#F7C59A', apricotD: '#E89E68', apricotL: '#FCE2C8',
  sage: '#7FAE8C', sageD: '#4F7F5E', sageL: '#CFE4D3',
  cobalt: '#3E6FD8', cobaltD: '#244A9E', cobaltL: '#BFD3FA', glass: '#A9C6F2',
  brick: '#C8664A', brickD: '#8E3F2C', brickL: '#E79A7F',
  mustard: '#F2B83B', mustardD: '#B8841A', mustardL: '#FCE39A',
  gold: '#F5C451', goldD: '#B08420', goldL: '#FFE7A0',
  rose: '#E9798A', roseD: '#B04B5E', roseL: '#F8C9D0',
  wood: '#B57B52', woodD: '#7A4C2E', woodL: '#D9A378',
  dusk: '#1E2447', duskL: '#353D6E', duskD: '#141833', lamp: '#FFD27A',
  red: '#D9413A', green: '#3E9B5A', white: '#FFFFFF', steel: '#C3CAD3', steelD: '#808A97',
}
export const BIG = (size: number, ls = 1): React.CSSProperties => ({ font: `400 ${size}px "Bebas Neue"`, letterSpacing: ls })
export const BODY = (size: number, w = 600): React.CSSProperties => ({ font: `${w} ${size}px Inter` })
export const FLOOR = 905

export const cues = <K extends Record<string, string>>(c: (k: string) => number, K: K) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as { [P in keyof K]: number }
// # scenes dip (old gone by b, next starts at b) — never two pictures at once
export const fadeIn = (f: number, a: number, d = 8) => (a <= 0 ? 1 : clamp01((f - a) / d))
export const scene = (f: number, a: number, b: number, d = 8) => (f >= b ? 0 : fadeIn(f, a, d) * (1 - clamp01((f - (b - d)) / d)))
// # visible from a until b (fades out over d before b)
export const win = (f: number, a: number, b: number, d = 8) => clamp01((f - a) / d) * (1 - clamp01((f - (b - d)) / d))
export const grow = (f: number, a: number, d = 14) => easeOut(span(f, a, a + d))
export const draw = (p: number, len = 2000) => ({ strokeDasharray: len, strokeDashoffset: len * (1 - clamp01(p)) })
// # a little spring overshoot for things that land
export const pop = (f: number, a: number, d = 12) => { const x = clamp01((f - a) / d); return x <= 0 ? 0 : 1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2) }

export const BDefs: React.FC<{ dark?: boolean }> = ({ dark }) => (
  <>
    <rect width={1920} height={1080} fill={dark ? B.dusk : B.cream} />
    <defs>
      <linearGradient id="bb-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF8EE" /><stop offset="0.6" stopColor="#FDE7CF" /><stop offset="1" stopColor={B.apricot} /></linearGradient>
      <linearGradient id="bb-dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={B.duskD} /><stop offset="0.7" stopColor={B.duskL} /><stop offset="1" stopColor="#5A4A7A" /></linearGradient>
      <linearGradient id="bb-glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#DCE8FD" /><stop offset="0.45" stopColor={B.glass} /><stop offset="1" stopColor={B.cobalt} /></linearGradient>
      <linearGradient id="bb-glassD" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5D7FC8" /><stop offset="1" stopColor={B.cobaltD} /></linearGradient>
      <linearGradient id="bb-wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={B.woodL} /><stop offset="0.15" stopColor={B.wood} /><stop offset="1" stopColor={B.woodD} /></linearGradient>
      <linearGradient id="bb-street" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E9D3B8" /><stop offset="1" stopColor="#CDB194" /></linearGradient>
      <linearGradient id="bb-streetD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2B2F55" /><stop offset="1" stopColor="#1A1D3A" /></linearGradient>
      <linearGradient id="bb-sage" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9CC6A6" /><stop offset="1" stopColor={B.sageD} /></linearGradient>
      <linearGradient id="bb-brick" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={B.brickL} /><stop offset="1" stopColor={B.brickD} /></linearGradient>
      <linearGradient id="bb-steel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={B.steelD} /><stop offset="0.45" stopColor="#F1F4F7" /><stop offset="1" stopColor={B.steel} /></linearGradient>
      <radialGradient id="bb-gold" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#FFF6CF" /><stop offset="0.4" stopColor={B.goldL} /><stop offset="0.8" stopColor={B.gold} /><stop offset="1" stopColor={B.goldD} /></radialGradient>
      <radialGradient id="bb-sun" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FFF3C9" /><stop offset="0.5" stopColor={B.mustardL} stopOpacity="0.8" /><stop offset="1" stopColor={B.mustardL} stopOpacity="0" /></radialGradient>
      <radialGradient id="bb-glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FFF3C9" stopOpacity="0.95" /><stop offset="1" stopColor="#FFF3C9" stopOpacity="0" /></radialGradient>
      <radialGradient id="bb-lampglow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor={B.lamp} stopOpacity="0.9" /><stop offset="1" stopColor={B.lamp} stopOpacity="0" /></radialGradient>
      <radialGradient id="bb-vig" cx="0.5" cy="0.45" r="0.75"><stop offset="0.6" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#3A2210" stopOpacity="0.2" /></radialGradient>
      <pattern id="bb-bricks" width="60" height="30" patternUnits="userSpaceOnUse"><rect width="60" height="30" fill={B.brick} /><path d="M0 15 H60 M30 0 V15 M0 15 V30 M60 15 V30" stroke={B.brickD} strokeWidth={2} opacity={0.45} /></pattern>
      <pattern id="bb-tile" width="80" height="80" patternUnits="userSpaceOnUse"><rect width="80" height="80" fill="#FBEFDF" /><rect width="40" height="40" fill="#F5E2C9" /><rect x="40" y="40" width="40" height="40" fill="#F5E2C9" /></pattern>
      <filter id="bb-grain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="11" /><feColorMatrix values="0 0 0 0 0.25  0 0 0 0 0.18  0 0 0 0 0.12  0 0 0 0.06 0" /></filter>
      <filter id="bb-soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="10" /></filter>
    </defs>
  </>
)
export const BGrain: React.FC = () => <><rect width={1920} height={1080} filter="url(#bb-grain)" pointerEvents="none" /><rect width={1920} height={1080} fill="url(#bb-vig)" pointerEvents="none" /></>

// ------------------------------------------------------------ backdrops
// # far skyline: soft layered towers in apricot haze (depth layer 1)
export const Skyline: React.FC<{ dark?: boolean; y?: number; o?: number }> = ({ dark, y = FLOOR, o = 1 }) => {
  const T = [[60, 260, 120], [200, 380, 90], [320, 300, 140], [500, 460, 100], [640, 340, 130], [820, 520, 110], [960, 300, 150], [1140, 420, 100], [1280, 360, 140], [1460, 500, 110], [1600, 330, 130], [1760, 410, 120]]
  return (
    <g opacity={o}>
      {T.map(([x, h, w], k) => <g key={k}>
        <rect x={x} y={y - h} width={w} height={h} fill={dark ? '#2C3363' : '#EDC6A0'} />
        {Array.from({ length: Math.floor(h / 46) }, (_, r) => <rect key={r} x={x + 14} y={y - h + 20 + r * 46} width={w - 28} height={14} rx={3} fill={dark ? (r % 3 === 0 ? B.lamp : '#3E4682') : '#F9E3CB'} opacity={dark ? 0.7 : 0.9} />)}
      </g>)}
    </g>
  )
}
// # a golden-hour street: sky, sun, skyline, pavement (the main outdoor world)
export const Street: React.FC<{ f?: number; dark?: boolean }> = ({ f = 0, dark }) => (
  <g>
    <rect width={1920} height={FLOOR} fill={dark ? 'url(#bb-dusk)' : 'url(#bb-sky)'} />
    {!dark && <><circle cx={1580} cy={260} r={220} fill="url(#bb-sun)" /><circle cx={1580} cy={260} r={70} fill="#FFE9A8" /></>}
    {dark && Array.from({ length: 26 }, (_, k) => <circle key={k} cx={(k * 173) % 1920} cy={40 + ((k * 89) % 360)} r={k % 4 === 0 ? 3 : 2} fill="#FFF3D6" opacity={0.4 + 0.4 * Math.sin(f / 14 + k)} />)}
    {!dark && [[300, 170, 1], [1000, 120, 0.8]].map(([x, yy, s], k) => <g key={k} transform={`translate(${x + Math.sin(f / 100 + k) * 14} ${yy}) scale(${s})`} fill="#FFFFFF" opacity={0.85}><ellipse rx={110} ry={30} /><ellipse cx={-46} cy={-20} rx={56} ry={36} /><ellipse cx={38} cy={-28} rx={66} ry={42} /></g>)}
    <Skyline dark={dark} />
    <rect y={FLOOR} width={1920} height={1080 - FLOOR} fill={dark ? 'url(#bb-streetD)' : 'url(#bb-street)'} />
    <rect y={FLOOR} width={1920} height={8} fill={dark ? '#3A3F6E' : '#DDBF9E'} />
    {Array.from({ length: 12 }, (_, k) => <rect key={k} x={k * 170 + 20} y={FLOOR + 80} width={90} height={8} rx={4} fill={dark ? '#454B80' : '#E2C9AC'} />)}
  </g>
)
// # a sunny kitchen: tiled wall, a window onto the skyline, a wooden counter top
export const Kitchen: React.FC<{ f?: number; dark?: boolean }> = ({ f = 0, dark }) => (
  <g>
    <rect width={1920} height={FLOOR} fill={dark ? '#262B52' : 'url(#bb-tile)'} />
    <g transform="translate(1180 250)">
      <rect width={560} height={440} rx={14} fill={B.white} />
      <rect x={20} y={20} width={520} height={400} rx={8} fill={dark ? 'url(#bb-dusk)' : 'url(#bb-sky)'} />
      <svg x={20} y={20} width={520} height={400} viewBox="660 400 1100 505" preserveAspectRatio="xMidYMax slice"><Skyline dark={dark} /></svg>
      {!dark && <circle cx={420} cy={110} r={40} fill="#FFE9A8" />}
      <rect x={272} y={20} width={16} height={400} fill={B.white} /><rect x={20} y={212} width={520} height={14} fill={B.white} />
      <rect x={-20} y={430} width={600} height={22} rx={6} fill="#EFE2CF" />
    </g>
    <rect x={120} y={260} width={300} height={22} rx={6} fill={B.woodD} />
    {[0, 1, 2].map((k) => <g key={k} transform={`translate(${160 + k * 90} 282)`}><rect x={-4} width={8} height={40} fill={B.woodD} /><circle cy={66} r={30} fill={[B.sage, B.mustard, B.brick][k]} /><circle cy={66} r={18} fill="#FFF" opacity={0.3} /></g>)}
    <rect y={FLOOR - 40} width={1920} height={40} fill={B.woodL} />
    <rect y={FLOOR} width={1920} height={1080 - FLOOR} fill="url(#bb-wood)" />
    {[0, 1, 2].map((k) => <path key={k} d={`M0 ${FLOOR + 50 + k * 40} q480 ${k % 2 ? 8 : -8} 960 0 t960 0`} stroke={B.woodD} strokeWidth={2} fill="none" opacity={0.25} />)}
    <ellipse cx={1460} cy={FLOOR - 10} rx={300} ry={40} fill={B.apricot} opacity={0.25 + 0.05 * Math.sin(f / 30)} />
  </g>
)

// ------------------------------------------------------------ helpers
// # a soft ground shadow under any object
export const Shade: React.FC<{ x: number; y: number; w: number; o?: number }> = ({ x, y, w, o = 1 }) => <ellipse cx={x} cy={y} rx={w / 2} ry={w / 10} fill="#4A2A14" opacity={0.16 * o} />
// # a tag that hangs off the thing it names: a short string line + a rounded label
export const Tag: React.FC<{ x: number; y: number; text: string; o?: number; color?: string; ink?: string; size?: number; dx?: number; dy?: number }> = ({ x, y, text, o = 1, color = B.white, ink = B.ink, size = 40, dx = 0, dy = -70 }) => {
  if (o <= 0.01) return null
  const w = text.length * size * 0.5 + 44
  return (
    <g opacity={o}>
      <path d={`M${x} ${y} L${x + dx} ${y + dy + size * 0.7}`} stroke={B.inkSoft} strokeWidth={3} />
      <circle cx={x} cy={y} r={6} fill={B.inkSoft} />
      <g transform={`translate(${x + dx} ${y + dy})`}>
        <rect x={-w / 2 + 3} y={-size * 0.65 + 5} width={w} height={size * 1.35} rx={size * 0.3} fill="#3A2210" opacity={0.15} />
        <rect x={-w / 2} y={-size * 0.65} width={w} height={size * 1.35} rx={size * 0.3} fill={color} stroke={B.ink} strokeOpacity={0.12} strokeWidth={2} />
        <text y={size * 0.33} textAnchor="middle" fill={ink} style={BIG(size, 1.5)}>{text}</text>
      </g>
    </g>
  )
}
// # a big drawn tick / cross that strokes itself in
export const Tick: React.FC<{ x: number; y: number; r?: number; p: number }> = ({ x, y, r = 50, p }) => p <= 0 ? null : (
  <g transform={`translate(${x} ${y})`}><circle r={r} fill={B.green} opacity={easeOut(p)} /><path d={`M${-r * 0.45} 0 L${-r * 0.1} ${r * 0.35} L${r * 0.5} ${-r * 0.35}`} stroke="#fff" strokeWidth={r * 0.2} fill="none" strokeLinecap="round" strokeLinejoin="round" style={draw(span(p, 0.3, 1), r * 2)} /></g>
)
export const Cross: React.FC<{ x: number; y: number; r?: number; p: number }> = ({ x, y, r = 60, p }) => p <= 0 ? null : (
  <g transform={`translate(${x} ${y})`} opacity={Math.min(1, p * 3)}>
    <path d={`M${-r} ${-r} L${r} ${r}`} stroke={B.red} strokeWidth={r * 0.24} strokeLinecap="round" style={draw(span(p, 0, 0.5), r * 3)} />
    <path d={`M${r} ${-r} L${-r} ${r}`} stroke={B.red} strokeWidth={r * 0.24} strokeLinecap="round" style={draw(span(p, 0.5, 1), r * 3)} />
  </g>
)

// ------------------------------------------------------------ the cast of objects
// # a stack of gold coins (n coins), each with an edge and a highlight
export const Coins: React.FC<{ x: number; y: number; n: number; s?: number; o?: number }> = ({ x, y, n, s = 1, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <Shade x={0} y={4} w={150} />
    {Array.from({ length: Math.max(0, Math.round(n)) }, (_, k) => <g key={k} transform={`translate(${(k % 2) * 3 - 1} ${-k * 16})`}>
      <ellipse cx={0} cy={0} rx={62} ry={18} fill={B.goldD} /><rect x={-62} y={-12} width={124} height={12} fill={B.goldD} /><ellipse cx={0} cy={-12} rx={62} ry={18} fill="url(#bb-gold)" /><ellipse cx={0} cy={-12} rx={42} ry={11} fill="none" stroke={B.goldD} strokeWidth={3} opacity={0.6} />
    </g>)}
  </g>
)
// # a pair of tailor's scissors; open = 0 closed .. 1 wide open
export const Scissors: React.FC<{ x: number; y: number; s?: number; r?: number; open?: number; o?: number }> = ({ x, y, s = 1, r = 0, open = 0.5, o = 1 }) => {
  if (o <= 0.01) return null
  const a = 6 + open * 22
  const Blade: React.FC<{ sign: number }> = ({ sign }) => (
    <g transform={`rotate(${sign * a})`}>
      <path d={`M0 0 L240 ${sign * -10} Q262 ${sign * -4} 240 ${sign * 8} L0 ${sign * 16} Z`} fill="url(#bb-steel)" stroke={B.steelD} strokeWidth={3} />
      <path d={`M0 ${sign * 4} L-80 ${sign * 40}`} stroke={B.rose} strokeWidth={20} strokeLinecap="round" />
      <ellipse cx={-120} cy={sign * 60} rx={52} ry={38} fill="none" stroke={B.rose} strokeWidth={20} />
      <ellipse cx={-120} cy={sign * 60} rx={52} ry={38} fill="none" stroke={B.roseD} strokeWidth={4} opacity={0.5} />
    </g>
  )
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}><Blade sign={1} /><Blade sign={-1} /><circle r={14} fill={B.steelD} /><circle r={6} fill="#EEF1F4" /></g>
}
// # a pantyhose leg hanging from a hanger; cut = 0..1 the foot falls away
export const Hose: React.FC<{ x: number; y: number; s?: number; cut?: number; o?: number }> = ({ x, y, s = 1, cut = 0, o = 1 }) => {
  if (o <= 0.01) return null
  const fall = easeOut(cut)
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <path d="M-120 -40 L0 -110 L120 -40" stroke={B.steelD} strokeWidth={8} fill="none" strokeLinejoin="round" /><path d="M0 -110 q0 -30 22 -30" stroke={B.steelD} strokeWidth={8} fill="none" />
      <rect x={-130} y={-44} width={260} height={14} rx={7} fill={B.steel} />
      <path d="M-60 -30 C-70 80 -60 200 -50 300 L50 300 C60 200 70 80 60 -30 Z" fill="#C79A82" opacity={0.85} />
      <path d="M-60 -30 C-64 30 -62 60 -60 90 L60 90 C62 60 64 30 60 -30 Z" fill="#9C6E5A" opacity={0.7} />
      <path d="M-40 0 C-44 100 -40 200 -36 290" stroke="#E7C7B4" strokeWidth={8} fill="none" opacity={0.6} />
      <g transform={`translate(${fall * 30} ${fall * 420}) rotate(${fall * 40})`} opacity={1 - span(cut, 0.85, 1)}>
        <path d="M-50 300 C-52 340 -54 380 -40 410 C-10 440 60 440 80 420 C90 400 60 380 50 350 L50 300 Z" fill="#C79A82" opacity={0.85} />
      </g>
      {cut > 0 && <path d="M-56 300 L56 300" stroke={B.roseD} strokeWidth={4} strokeDasharray="10 8" opacity={1 - span(cut, 0.6, 1)} />}
    </g>
  )
}
// # a mail-order box with a smile-free brand stripe; open = flaps up
export const Box: React.FC<{ x: number; y: number; s?: number; o?: number; open?: number; label?: string; color?: string }> = ({ x, y, s = 1, o = 1, open = 0, label, color = B.cobalt }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <Shade x={0} y={0} w={260} />
    <path d="M-120 -150 L120 -150 L120 0 L-120 0 Z" fill="#D9A877" /><path d="M-120 -150 L120 -150 L120 -120 L-120 -120 Z" fill="#C8955F" />
    <rect x={-120} y={-96} width={240} height={36} fill={color} />
    {label && <text y={-68} textAnchor="middle" fill="#fff" style={BIG(30, 2)}>{label}</text>}
    <path d={`M-120 -150 L${-120 - 40 * open} ${-150 - 90 * open} L${-10 - 20 * open} ${-150 - 90 * open} L0 -150 Z`} fill="#E3B788" />
    <path d={`M120 -150 L${120 + 40 * open} ${-150 - 90 * open} L${10 + 20 * open} ${-150 - 90 * open} L0 -150 Z`} fill="#CFA06E" />
    <path d="M-20 -150 V0" stroke="#B9875A" strokeWidth={4} opacity={0.6} />
  </g>
)
// # a single razor (handle + head)
export const Razor: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number }> = ({ x, y, s = 1, r = 0, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-14} y={0} width={28} height={190} rx={14} fill={B.cobalt} /><rect x={-14} y={60} width={28} height={70} rx={8} fill={B.cobaltD} />
    <rect x={-60} y={-34} width={120} height={36} rx={10} fill="url(#bb-steel)" stroke={B.steelD} strokeWidth={3} />
    <path d="M-52 -26 H52 M-52 -16 H52 M-52 -6 H52" stroke={B.steelD} strokeWidth={2} />
  </g>
)
// # a small video camera on a tripod with a red REC light
export const Camera: React.FC<{ x: number; y: number; s?: number; o?: number; rec?: number; f?: number }> = ({ x, y, s = 1, o = 1, rec = 0, f = 0 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M0 0 L-90 260 M0 0 L90 260 M0 0 L0 270" stroke={B.ink} strokeWidth={10} strokeLinecap="round" />
    <rect x={-120} y={-110} width={200} height={110} rx={18} fill={B.ink} /><rect x={-108} y={-98} width={176} height={86} rx={12} fill="#3B3550" />
    <path d="M80 -86 L150 -116 V6 L80 -24 Z" fill="#3B3550" /><circle cx={-60} cy={-130} r={34} fill={B.ink} /><circle cx={20} cy={-130} r={34} fill={B.ink} /><circle cx={-60} cy={-130} r={14} fill="#6E6886" /><circle cx={20} cy={-130} r={14} fill="#6E6886" />
    <circle cx={-90} cy={-80} r={10} fill={B.red} opacity={rec > 0 ? 0.5 + 0.5 * Math.sin(f / 4) : 0.25} />
  </g>
)
// # a video play card (a phone-sized frame with a big play triangle and a view counter)
export const PlayCard: React.FC<{ x: number; y: number; s?: number; o?: number; views?: string; p?: number }> = ({ x, y, s = 1, o = 1, views, p = 0 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-180} y={-110} width={360} height={220} rx={22} fill={B.ink} />
    <rect x={-166} y={-96} width={332} height={170} rx={14} fill={B.apricotL} />
    <circle cx={0} cy={-12} r={46} fill={B.red} /><path d="M-14 -36 L24 -12 L-14 12 Z" fill="#fff" />
    <rect x={-150} y={86} width={300} height={8} rx={4} fill="#4A4460" /><rect x={-150} y={86} width={300 * clamp01(p)} height={8} rx={4} fill={B.red} />
    {views && <text x={0} y={150} textAnchor="middle" fill={B.ink} style={BIG(40, 1)}>{views}</text>}
  </g>
)
// # everyday objects for the hook: a toothpaste tube, a coffee cup, and a phone with app icons
export const Toothpaste: React.FC<{ x: number; y: number; s?: number; o?: number; lit?: number }> = ({ x, y, s = 1, o = 1, lit = 0 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <circle cx={0} cy={-60} r={130} fill="url(#bb-glow)" opacity={lit} />
    <Shade x={0} y={0} w={240} />
    <path d="M-110 -10 L80 -40 L80 -90 L-110 -110 Z" fill="#FFFFFF" stroke={B.inkL} strokeWidth={3} />
    <path d="M-110 -10 L-110 -110 L-124 -104 L-124 -16 Z" fill="#E8E2DA" />
    <path d="M-60 -22 L40 -38 L40 -86 L-60 -98 Z" fill={B.cobalt} /><path d="M-40 -60 h60" stroke="#fff" strokeWidth={10} strokeLinecap="round" />
    <rect x={80} y={-80} width={40} height={30} rx={6} fill={B.brick} />
  </g>
)
export const Mug: React.FC<{ x: number; y: number; s?: number; o?: number; lit?: number; f?: number }> = ({ x, y, s = 1, o = 1, lit = 0, f = 0 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <circle cx={0} cy={-90} r={140} fill="url(#bb-glow)" opacity={lit} />
    <Shade x={0} y={0} w={200} />
    {[0, 1, 2].map((k) => <path key={k} d={`M${-30 + k * 30} -190 q-18 -30 0 -60 q18 -30 0 -60`} stroke="#FFFFFF" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.6 * (0.5 + 0.5 * Math.sin(f / 10 + k))} />)}
    <path d="M70 -150 q70 0 70 50 q0 50 -70 50" stroke={B.sageD} strokeWidth={20} fill="none" />
    <path d="M-80 -170 L80 -170 L66 -10 Q60 0 50 0 L-50 0 Q-60 0 -66 -10 Z" fill="url(#bb-sage)" />
    <ellipse cx={0} cy={-170} rx={80} ry={16} fill="#5B3A22" /><ellipse cx={0} cy={-170} rx={80} ry={16} fill="none" stroke={B.sageL} strokeWidth={6} />
  </g>
)
// # a phone lying up on the table with a grid of app icons; lit = glow
export const AppPhone: React.FC<{ x: number; y: number; s?: number; o?: number; lit?: number; f?: number }> = ({ x, y, s = 1, o = 1, lit = 0, f = 0 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <circle cx={0} cy={-170} r={170} fill="url(#bb-glow)" opacity={lit} />
    <Shade x={0} y={0} w={220} />
    <rect x={-95} y={-340} width={190} height={340} rx={30} fill={B.ink} />
    <rect x={-82} y={-324} width={164} height={300} rx={20} fill="#FDF3E6" />
    {Array.from({ length: 9 }, (_, k) => { const cx = -50 + (k % 3) * 50, cy = -280 + Math.floor(k / 3) * 60, hot = k === 4
      return <rect key={k} x={cx - 18} y={cy - 18 - (hot ? 6 * lit * (1 + Math.sin(f / 5)) / 2 : 0)} width={36} height={36} rx={10} fill={[B.cobalt, B.brick, B.sage, B.mustard, B.rose, B.cobaltD, B.sageD, B.apricotD, B.brickL][k]} /> })}
    <rect x={-30} y={-46} width={60} height={8} rx={4} fill="#C9B9A8" />
  </g>
)
// # a big money bag with a $ (the "millions behind them" thought)
export const MoneyBag: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <Shade x={0} y={0} w={220} />
    <path d="M-40 -200 Q0 -230 40 -200 L30 -170 L-30 -170 Z" fill={B.sageD} />
    <path d="M-30 -170 C-150 -130 -140 0 0 0 C140 0 150 -130 30 -170 Z" fill="url(#bb-sage)" />
    <rect x={-44} y={-182} width={88} height={18} rx={9} fill={B.mustard} />
    <text y={-50} textAnchor="middle" fill="#FFFFFF" style={BIG(110)}>$</text>
  </g>
)
// # a light bulb (the genius idea)
export const Bulb: React.FC<{ x: number; y: number; s?: number; o?: number; lit?: number }> = ({ x, y, s = 1, o = 1, lit = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <circle cx={0} cy={-120} r={130} fill="url(#bb-glow)" opacity={lit} />
    <path d="M-60 -130 a60 60 0 1 1 120 0 c0 40 -30 50 -30 80 h-60 c0 -30 -30 -40 -30 -80 Z" fill={B.mustardL} stroke={B.mustardD} strokeWidth={5} />
    <rect x={-30} y={-48} width={60} height={14} rx={4} fill={B.steelD} /><rect x={-30} y={-30} width={60} height={14} rx={4} fill={B.steel} /><rect x={-20} y={-14} width={40} height={14} rx={6} fill={B.steelD} />
    <path d="M-18 -90 q18 -40 36 0" stroke={B.mustardD} strokeWidth={5} fill="none" />
  </g>
)
// # a thought cloud attached to a head point (hx, hy): little puffs lead from the head up to the cloud
export const Thought: React.FC<{ x: number; y: number; hx: number; hy: number; w?: number; h?: number; o?: number; children?: React.ReactNode }> = ({ x, y, hx, hy, w = 520, h = 340, o = 1, children }) => o <= 0.01 ? null : (
  <g opacity={o}>
    {[0.25, 0.5].map((t, k) => <circle key={k} cx={lerp(hx, x - w * 0.3, t)} cy={lerp(hy, y + h * 0.4, t)} r={10 + k * 8} fill="#FFFFFF" stroke={B.inkL} strokeWidth={2} />)}
    <g transform={`translate(${x} ${y})`}>
      <path d={`M${-w / 2} 0 q0 ${-h / 2} ${w * 0.25} ${-h / 2} q${w * 0.1} ${-h * 0.18} ${w * 0.25} ${-h * 0.05} q${w * 0.15} ${-h * 0.12} ${w * 0.25} ${h * 0.05} q${w * 0.25} 0 ${w * 0.25} ${h / 2} q0 ${h / 2} ${-w * 0.25} ${h / 2} h${-w / 2} q${-w * 0.25} 0 ${-w * 0.25} ${-h / 2} Z`} fill="#FFFFFF" stroke={B.inkL} strokeWidth={3} />
      {children}
    </g>
  </g>
)
// # YOUR BUSINESS — the through-line: a kiosk base that grows floors. floors = 0..4 (fractional grows the next one),
// # each floor carries a small emblem of its step; lit[k] = that floor glows; mystery = the 4th floor shows a "?"
export type Emblem = 'scissors' | 'megaphone' | 'loop' | 'multiply'
const EMB: Emblem[] = ['scissors', 'megaphone', 'loop', 'multiply']
export const EmblemIcon: React.FC<{ kind: Emblem; s?: number; color?: string }> = ({ kind, s = 1, color = B.white }) => (
  <g transform={`scale(${s})`}>
    {kind === 'scissors' && <g><circle cx={-22} cy={14} r={13} fill="none" stroke={color} strokeWidth={7} /><circle cx={22} cy={14} r={13} fill="none" stroke={color} strokeWidth={7} /><path d="M-14 4 L16 -34 M14 4 L-16 -34" stroke={color} strokeWidth={7} strokeLinecap="round" /></g>}
    {kind === 'megaphone' && <g><path d="M-34 -10 L10 -30 V30 L-34 10 Z" fill={color} /><rect x={-44} y={-12} width={14} height={24} rx={4} fill={color} /><path d="M20 -18 q14 18 0 36 M30 -28 q24 28 0 56" stroke={color} strokeWidth={6} fill="none" strokeLinecap="round" /></g>}
    {kind === 'loop' && <g><path d="M-28 6 a30 30 0 1 1 10 22" stroke={color} strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M-40 14 L-26 32 L-10 16" stroke={color} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>}
    {kind === 'multiply' && <g><path d="M-24 -24 L24 24 M24 -24 L-24 24" stroke={color} strokeWidth={11} strokeLinecap="round" /></g>}
  </g>
)
export const Business: React.FC<{ x: number; y: number; s?: number; floors: number; lit?: number[]; mystery?: number; o?: number; f?: number; sign?: string }> = ({ x, y, s = 1, floors, lit = [], mystery = 0, o = 1, f = 0, sign = 'YOUR BUSINESS' }) => {
  if (o <= 0.01) return null
  const FH = 120, W = 300
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <Shade x={0} y={0} w={W + 160} />
      {/* # the kiosk base: brick, a striped sage awning, a counter window and a hanging sign */}
      <rect x={-W / 2} y={-170} width={W} height={170} fill="url(#bb-bricks)" />
      <rect x={-W / 2 + 30} y={-120} width={W - 60} height={90} rx={8} fill="#FFF3DC" /><rect x={-W / 2 + 30} y={-40} width={W - 60} height={16} fill={B.woodD} />
      <path d={`M${-W / 2 - 20} -170 H${W / 2 + 20} L${W / 2} -128 H${-W / 2} Z`} fill={B.sage} />
      {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${-W / 2 - 20 + k * ((W + 40) / 6)} -170 h${(W + 40) / 12} L${-W / 2 + k * (W / 6) + W / 12} -128 h${-W / 12} Z`} fill={B.sageL} />)}
      <g transform="translate(0 -196)"><rect x={-130} y={-26} width={260} height={46} rx={10} fill={B.ink} /><text y={10} textAnchor="middle" fill={B.goldL} style={BIG(32, 2)}>{sign}</text></g>
      {/* # floors grow up out of the roof, glass with mullions; the newest one rises on its cue */}
      {EMB.map((kind, k) => {
        const g = clamp01(floors - k); if (g <= 0) return null
        const top = -222 - (k + 1) * FH, h = FH * easeOut(g), isM = k === 3 && mystery > 0
        const glow = lit[k] ?? 0
        return (
          <g key={k} clipPath={undefined}>
            <rect x={-W / 2 + 10} y={-222 - k * FH - h} width={W - 20} height={h} fill={k % 2 ? 'url(#bb-glassD)' : 'url(#bb-glass)'} stroke={B.cobaltD} strokeWidth={3} />
            {g > 0.6 && <g opacity={span(g, 0.6, 1)}>
              {[1, 2, 3].map((m) => <rect key={m} x={-W / 2 + 10 + m * ((W - 20) / 4) - 2} y={top + 6} width={4} height={FH - 12} fill={B.cobaltD} opacity={0.35} />)}
              <path d={`M${-W / 2 + 24} ${top + 12} l50 0 l-40 ${FH - 24} l-10 0 Z`} fill="#FFFFFF" opacity={0.25} />
              <circle cx={0} cy={top + FH / 2} r={40} fill={glow > 0 ? B.mustard : B.cobaltD} opacity={0.85} />
              {glow > 0 && <circle cx={0} cy={top + FH / 2} r={40 + 30 * glow} fill={B.mustardL} opacity={0.35 * glow * (0.7 + 0.3 * Math.sin(f / 6))} />}
              {isM ? <text x={0} y={top + FH / 2 + 22} textAnchor="middle" fill="#FFFFFF" style={BIG(64)} opacity={mystery}>?</text> : <g transform={`translate(0 ${top + FH / 2})`}><EmblemIcon kind={kind} s={0.9} /></g>}
            </g>}
          </g>
        )
      })}
      {floors >= 1 && <rect x={-W / 2 + 4} y={-222 - Math.min(4, floors) * FH - 14} width={W - 8} height={14} rx={4} fill={B.cobaltD} />}
      <rect x={-W / 2 + 4} y={-232} width={W - 8} height={12} rx={4} fill={B.brickD} opacity={floors > 0 ? 1 : 0} />
    </g>
  )
}
// # a giant gold "billion" tower — the destination: a tall stepped gold building with a crown and $1B plaque
export const GoldTower: React.FC<{ x: number; y: number; s?: number; h?: number; o?: number; f?: number }> = ({ x, y, s = 1, h = 1, o = 1, f = 0 }) => {
  if (o <= 0.01) return null
  const H = 560 * easeOut(h)
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <circle cx={0} cy={-H * 0.7} r={300} fill="url(#bb-glow)" opacity={0.6 * h} />
      <Shade x={0} y={0} w={420} />
      <rect x={-150} y={-H} width={300} height={H} fill="url(#bb-gold)" stroke={B.goldD} strokeWidth={4} />
      <rect x={-100} y={-H - 70 * h} width={200} height={70 * h} fill="url(#bb-gold)" stroke={B.goldD} strokeWidth={4} />
      <path d={`M0 ${-H - 70 * h - 90 * h} L-40 ${-H - 70 * h} H40 Z`} fill={B.goldD} />
      {Array.from({ length: Math.floor(H / 60) }, (_, r) => <g key={r}>{[-1, 0, 1].map((cx) => <rect key={cx} x={cx * 80 - 26} y={-H + 30 + r * 60} width={52} height={30} rx={4} fill={(r + cx + Math.floor(f / 20)) % 5 === 0 ? '#FFF6CF' : B.goldD} opacity={0.75} />)}</g>)}
    </g>
  )
}
