// ============================================================
// SHORT — "How to Build a Billion-Dollar Business in 8 Steps" (Dropbox story) — drawing kit (ds- prefix, tall 1080×1920)
// Art direction (drawn fresh for this Short): BLUE NIGHT. A midnight-blue world lit by warm lamps: a small bedroom,
// a night bus with rain-streaked windows, a cloud sky where blue file boxes float, a dorm desk, and a gold vault.
// Palette: deep navy + electric sky-blue + paper white + warm gold. Content inside x 60–1020, y 420–1240;
// headline at y 330; captions own y 1290–1490 (kept clear); floor colour fills below.
// ============================================================
import React from 'react'
import { clamp01, easeOut, lerp, span } from '../kit'

export const W = 1080, H = 1920, CX = 540, FLOOR = 1240
export const D = {
  ink: '#16203A', inkSoft: '#5A6684', navy: '#0F1A3A', navyL: '#1E2C5C', blue: '#2F7CF6', blueL: '#8EC2FF', blueLL: '#DCEBFF', sky: '#BFE0FF',
  white: '#FFFFFF', paper: '#F6F8FC', gold: '#F4C24F', goldD: '#AE7F1C', goldL: '#FFE7A1', lamp: '#FFD98A', coral: '#FF6B5E', green: '#3EBB7A', red: '#E2463C',
  wood: '#9A6A44', woodD: '#6A4428', teal: '#2EC4B6', violet: '#8C7CF0',
}
export const TXT = (size: number, ls = 2): React.CSSProperties => ({ font: `400 ${size}px "Bebas Neue"`, letterSpacing: ls })
export const cues = <K extends Record<string, string>>(c: (k: string) => number, K: K) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as { [P in keyof K]: number }
export const fadeIn = (f: number, a: number, d = 7) => (a <= 0 ? 1 : clamp01((f - a) / d))
// # true crossfade: a scene stays fully drawn until the next one (drawn on top) has fully faded in
export const scene = (f: number, a: number, b: number, d = 7) => (f >= b + d ? 0 : fadeIn(f, a, d))
// # the old dip (both fade together) — only where the next scene is drawn underneath
export const sceneDip = (f: number, a: number, b: number, d = 7) => (f >= b ? 0 : fadeIn(f, a, d) * (1 - clamp01((f - (b - d)) / d)))
export const win = (f: number, a: number, b: number, d = 7) => clamp01((f - a) / d) * (1 - clamp01((f - (b - d)) / d))

export const DDefs: React.FC = () => (
  <>
    <rect width={W} height={H} fill={D.navy} />
    <defs>
      <linearGradient id="ds-night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0B1330" /><stop offset="1" stopColor="#2A3C7A" /></linearGradient>
      <linearGradient id="ds-dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9CCBFF" /><stop offset="1" stopColor="#E9F3FF" /></linearGradient>
      <linearGradient id="ds-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A3A70" /><stop offset="1" stopColor="#3A4E8E" /></linearGradient>
      <linearGradient id="ds-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#B78A62" /><stop offset="1" stopColor="#8A6240" /></linearGradient>
      <linearGradient id="ds-box" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6FB0FF" /><stop offset="1" stopColor="#2F6FE0" /></linearGradient>
      <linearGradient id="ds-vault" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1A1E3E" /><stop offset="1" stopColor="#0C0F24" /></linearGradient>
      <radialGradient id="ds-gold" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#FFF6CF" /><stop offset="0.4" stopColor={D.goldL} /><stop offset="0.8" stopColor={D.gold} /><stop offset="1" stopColor={D.goldD} /></radialGradient>
      <radialGradient id="ds-glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FFF1C8" stopOpacity="0.95" /><stop offset="1" stopColor="#FFF1C8" stopOpacity="0" /></radialGradient>
      <radialGradient id="ds-blueglow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#9FD0FF" stopOpacity="0.9" /><stop offset="1" stopColor="#9FD0FF" stopOpacity="0" /></radialGradient>
      <radialGradient id="ds-vig" cx="0.5" cy="0.42" r="0.8"><stop offset="0.55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#050A1C" stopOpacity="0.35" /></radialGradient>
      <filter id="ds-grain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="9" /><feColorMatrix values="0 0 0 0 0.2  0 0 0 0 0.2  0 0 0 0 0.25  0 0 0 0.06 0" /></filter>
    </defs>
  </>
)
export const DGrain: React.FC = () => <><rect width={W} height={H} filter="url(#ds-grain)" /><rect width={W} height={H} fill="url(#ds-vig)" /></>
export const Shade: React.FC<{ x: number; y: number; w: number; o?: number }> = ({ x, y, w, o = 1 }) => <ellipse cx={x} cy={y} rx={w / 2} ry={w / 10} fill="#050A1C" opacity={0.25 * o} />
export const Ground: React.FC<{ fill?: string }> = ({ fill = 'url(#ds-floor)' }) => <rect y={FLOOR} width={W} height={H - FLOOR} fill={fill} />

// ------------------------------------------------------------ worlds
// # a small bedroom at night: navy wall, a round window with stars and the moon (kept below the headline band)
export const Bedroom: React.FC<{ f?: number }> = ({ f = 0 }) => (
  <g>
    <rect width={W} height={FLOOR} fill="url(#ds-wall)" />
    <g transform="translate(300 600)"><circle r={170} fill="#E9F3FF" /><circle r={152} fill="url(#ds-night)" />{Array.from({ length: 9 }, (_, k) => <circle key={k} cx={Math.cos(k * 2.1) * 100} cy={Math.sin(k * 1.7) * 90} r={3} fill="#FFF3D6" opacity={0.5 + 0.4 * Math.sin(f / 14 + k)} />)}<circle cx={60} cy={-50} r={36} fill="#FFF4D6" /><circle cx={76} cy={-60} r={32} fill="#1A2756" /><path d="M-152 0 H152 M0 -152 V152" stroke="#E9F3FF" strokeWidth={10} /></g>
    <g transform="translate(900 500)"><rect x={-90} y={-70} width={180} height={140} rx={8} fill="#E9F3FF" /><rect x={-78} y={-58} width={156} height={116} fill="#6FB0FF" opacity={0.6} /><path d="M-78 58 L-20 0 L20 30 L50 6 L78 40 V58 Z" fill="#2F6FE0" /></g>
    <rect y={FLOOR - 24} width={W} height={24} fill="#1A2756" />
    <Ground />
  </g>
)
// # a night bus interior: a row of rain-streaked windows with city lights sliding past, seat backs, a grab bar
export const Bus: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <rect width={W} height={FLOOR} fill="#3A4A7E" />
    <rect x={40} y={460} width={1000} height={360} rx={30} fill="#0E1636" />
    <svg x={40} y={460} width={1000} height={360}>{Array.from({ length: 14 }, (_, k) => { const x = ((k * 160 - f * 6) % 2240 + 2240) % 2240 - 120; return <g key={k}><rect x={x} y={140 - (k % 3) * 40} width={110} height={300} fill={['#26346A', '#1E2A5A', '#2E3E7A'][k % 3]} />{[0, 1, 2].map((r) => <rect key={r} x={x + 20 + (r % 2) * 46} y={170 - (k % 3) * 40 + r * 50} width={24} height={20} fill={D.lamp} opacity={0.75} />)}</g> })}
      {Array.from({ length: 24 }, (_, k) => { const x = (k * 97 + f * 2) % 1000, y = (k * 53 + f * 7) % 360; return <path key={k} d={`M${x} ${y} l-14 22`} stroke="#BFD6FF" strokeWidth={3} opacity={0.4} /> })}
    </svg>
    {[290, 540, 790].map((x) => <rect key={x} x={x - 6} y={460} width={12} height={360} fill="#5A6AA0" />)}
    <rect x={40} y={420} width={1000} height={14} rx={7} fill="#C9D2E6" />
    {[160, 920].map((x) => <g key={x}><rect x={x - 110} y={880} width={220} height={260} rx={30} fill="#2F7CF6" /><rect x={x - 110} y={880} width={220} height={40} rx={20} fill="#5A9BFF" /></g>)}
    <rect y={FLOOR - 20} width={W} height={20} fill="#2A3460" />
    <Ground fill="#4A5578" />
  </g>
)
// # a cloud sky at dawn with soft cloud banks; file boxes float in it
export const CloudSky: React.FC<{ f: number; night?: boolean }> = ({ f, night }) => (
  <g>
    <rect width={W} height={FLOOR} fill={night ? 'url(#ds-night)' : 'url(#ds-dawn)'} />
    {[[180, 560, 1], [860, 700, 1.2], [420, 1000, 1.4], [980, 1120, 1]].map(([x, y, s], k) => <g key={k} transform={`translate(${x + Math.sin(f / 60 + k) * 10} ${y}) scale(${s})`} opacity={night ? 0.25 : 0.9}><ellipse rx={150} ry={50} fill="#FFFFFF" /><ellipse cx={-60} cy={-30} rx={80} ry={50} fill="#FFFFFF" /><ellipse cx={50} cy={-40} rx={90} ry={60} fill="#FFFFFF" /></g>)}
    <rect y={FLOOR} width={W} height={H - FLOOR} fill={night ? '#1A2756' : '#DCEBFF'} />
  </g>
)
// # a dorm desk scene: warm lamp, pinboard, a big desk
export const Dorm: React.FC<{ f?: number }> = ({ f = 0 }) => (
  <g>
    <rect width={W} height={FLOOR} fill="#33457E" />
    <circle cx={300} cy={640} r={260} fill="url(#ds-glow)" opacity={0.28 + 0.03 * Math.sin(f / 25)} />
    <g transform="translate(250 580) scale(0.85)"><rect x={-170} y={-120} width={340} height={240} rx={10} fill="#C9A27A" />{[[-100, -50, D.coral], [20, -60, D.gold], [100, 30, D.teal], [-60, 50, D.blueL]].map(([x, y, c], k) => <rect key={k} x={Number(x) - 40} y={Number(y) - 30} width={80} height={60} rx={4} fill={String(c)} transform={`rotate(${(k - 1.5) * 6} ${x} ${y})`} />)}</g>
    <rect y={FLOOR - 24} width={W} height={24} fill="#22305E" />
    <Ground />
  </g>
)
// # a gold vault for the money step
export const Vault: React.FC<{ f?: number }> = ({ f = 0 }) => (
  <g>
    <rect width={W} height={FLOOR} fill="url(#ds-vault)" />
    <circle cx={CX} cy={760} r={480} fill="url(#ds-glow)" opacity={0.16 + 0.04 * Math.sin(f / 25)} />
    {[90, 990].map((x) => <rect key={x} x={x - 34} y={440} width={68} height={FLOOR - 440} fill="#262A50" />)}
    <Ground fill="#141834" /><rect y={FLOOR} width={W} height={6} fill={D.gold} opacity={0.3} />
  </g>
)

// ------------------------------------------------------------ objects
export const Tag: React.FC<{ x: number; y: number; text: string; o?: number; color?: string; ink?: string; size?: number }> = ({ x, y, text, o = 1, color = D.white, ink = D.ink, size = 50 }) => {
  if (o <= 0.01) return null
  const w = text.length * size * 0.5 + 50
  return <g opacity={o} transform={`translate(${x} ${y})`}><rect x={-w / 2 + 4} y={-size * 0.65 + 6} width={w} height={size * 1.35} rx={size * 0.3} fill="#000" opacity={0.2} /><rect x={-w / 2} y={-size * 0.65} width={w} height={size * 1.35} rx={size * 0.3} fill={color} /><text y={size * 0.33} textAnchor="middle" fill={ink} style={TXT(size, 2)}>{text}</text></g>
}
export const Tick: React.FC<{ x: number; y: number; r?: number; p: number }> = ({ x, y, r = 56, p }) => p <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${easeOut(p)})`}><circle r={r} fill={D.green} /><path d={`M${-r * 0.45} 0 L${-r * 0.1} ${r * 0.35} L${r * 0.5} ${-r * 0.35}`} stroke="#fff" strokeWidth={r * 0.2} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
)
export const Cross: React.FC<{ x: number; y: number; r?: number; p: number }> = ({ x, y, r = 70, p }) => p <= 0 ? null : (
  <g transform={`translate(${x} ${y})`}><path d={`M${-r} ${-r} L${r} ${r}`} stroke={D.red} strokeWidth={r * 0.24} strokeLinecap="round" strokeDasharray={r * 3} strokeDashoffset={r * 3 * (1 - clamp01(p * 2))} /><path d={`M${r} ${-r} L${-r} ${r}`} stroke={D.red} strokeWidth={r * 0.24} strokeLinecap="round" strokeDasharray={r * 3} strokeDashoffset={r * 3 * (1 - clamp01(p * 2 - 1))} /></g>
)
// # the USB stick: a small blue stick with a silver plug; glow optional
export const Usb: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number; glow?: number }> = ({ x, y, s = 1, r = 0, o = 1, glow = 0 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    {glow > 0 && <circle r={160} fill="url(#ds-glow)" opacity={glow} />}
    <rect x={-70} y={-26} width={110} height={52} rx={14} fill={D.blue} /><rect x={-70} y={-26} width={110} height={16} rx={8} fill="#6FB0FF" />
    <rect x={40} y={-18} width={44} height={36} rx={4} fill="#C9D2E6" /><rect x={54} y={-10} width={8} height={8} fill="#5A6684" /><rect x={68} y={-10} width={8} height={8} fill="#5A6684" />
    <circle cx={-48} cy={0} r={7} fill="#0F1A3A" />
  </g>
)
// # a laptop; children draw on the screen (screen 360×220 centred at 0,-130)
export const Laptop: React.FC<{ x: number; y: number; s?: number; o?: number; glow?: number; children?: React.ReactNode }> = ({ x, y, s = 1, o = 1, glow = 0, children }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {glow > 0 && <circle cy={-130} r={260} fill="url(#ds-blueglow)" opacity={glow} />}
    <rect x={-195} y={-260} width={390} height={250} rx={16} fill="#2A2E44" /><rect x={-180} y={-245} width={360} height={220} rx={8} fill={D.paper} />
    <svg x={-180} y={-245} width={360} height={220} viewBox="-180 -110 360 220">{children}</svg>
    <path d="M-240 0 L-195 -12 H195 L240 0 Z" fill="#4A4E64" /><rect x={-240} y={0} width={480} height={10} rx={5} fill="#2A2E44" />
  </g>
)
// # a desk; children sit on top (y = -170)
export const Desk: React.FC<{ x: number; y: number; s?: number; o?: number; children?: React.ReactNode }> = ({ x, y, s = 1, o = 1, children }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <Shade x={0} y={0} w={460} /><rect x={-220} y={-180} width={440} height={24} rx={8} fill={D.woodD} />
    <rect x={-200} y={-156} width={16} height={156} fill={D.woodD} /><rect x={184} y={-156} width={16} height={156} fill={D.woodD} />
    <g transform="translate(0 -180)">{children}</g>
  </g>
)
// # an open blue box (the "drop box") that files fly into; fill 0..1 shows stacked file cards inside
export const FileBox: React.FC<{ x: number; y: number; s?: number; o?: number; fill?: number; glow?: number }> = ({ x, y, s = 1, o = 1, fill = 0, glow = 0 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {glow > 0 && <circle cy={-80} r={220} fill="url(#ds-blueglow)" opacity={glow} />}
    <Shade x={0} y={0} w={280} />
    <path d="M-120 -150 L0 -200 L120 -150 L0 -100 Z" fill="#1E4FB0" />
    {Array.from({ length: Math.round(clamp01(fill) * 5) }, (_, k) => <rect key={k} x={-70 + k * 8} y={-190 + k * 6 - k * 14} width={120} height={80} rx={6} fill={['#FFFFFF', '#FFE7A1', '#DCEBFF', '#FFD0C8', '#CFF5EE'][k]} transform={`rotate(${(k - 2) * 6} 0 -150)`} />)}
    <path d="M-120 -150 L0 -100 V0 L-120 -50 Z" fill="url(#ds-box)" /><path d="M120 -150 L0 -100 V0 L120 -50 Z" fill="#2559C8" />
    <path d="M-120 -150 L-170 -200 L-50 -250 L0 -200 Z" fill="#8EC2FF" opacity={0.9} /><path d="M120 -150 L170 -200 L50 -250 L0 -200 Z" fill="#5A9BFF" opacity={0.9} />
  </g>
)
// # a file card (paper with a folded corner and colour lines)
export const FileCard: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number; hue?: string }> = ({ x, y, s = 1, r = 0, o = 1, hue = D.blue }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <path d="M-50 -64 H24 L50 -38 V64 H-50 Z" fill="#FFFFFF" /><path d="M24 -64 V-38 H50 Z" fill="#D8E2F2" />
    {[-24, -2, 20].map((y, k) => <rect key={y} x={-34} y={y} width={k === 2 ? 40 : 66} height={10} rx={5} fill={hue} opacity={0.7} />)}
  </g>
)
export const Coin: React.FC<{ x: number; y: number; r?: number; o?: number; label?: string }> = ({ x, y, r = 30, o = 1, label = '$' }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y})`} opacity={o}><ellipse cy={r * 0.16} rx={r} ry={r} fill={D.goldD} /><circle r={r} fill="url(#ds-gold)" /><text y={r * 0.36} textAnchor="middle" fill={D.goldD} style={TXT(r * (label.length > 2 ? 0.62 : 1.05), 0)}>{label}</text></g>
)
export const FlyThing: React.FC<{ a: [number, number]; b: [number, number]; t: number; lift?: number; children: React.ReactNode }> = ({ a, b, t, lift = 140, children }) => {
  if (t <= 0 || t >= 1) return null
  const e = easeOut(t)
  return <g transform={`translate(${lerp(a[0], b[0], e)} ${lerp(a[1], b[1], e) - Math.sin(Math.PI * e) * lift})`} opacity={t < 0.88 ? 1 : (1 - t) * 8}>{children}</g>
}
export const GoldBar: React.FC<{ x: number; y: number; w?: number; o?: number }> = ({ x, y, w = 160, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <path d={`M${-w / 2} 0 L${-w * 0.38} ${-w * 0.32} H${w * 0.38} L${w / 2} 0 Z`} fill={D.goldD} />
    <path d={`M${-w * 0.38} ${-w * 0.32} H${w * 0.38} L${w * 0.32} ${-w * 0.4} H${-w * 0.32} Z`} fill={D.goldL} />
    <path d={`M${-w / 2 + 6} -4 L${-w * 0.38 + 4} ${-w * 0.3} H${w * 0.38 - 4} L${w / 2 - 6} -4 Z`} fill="url(#ds-gold)" />
  </g>
)
export const Tower: React.FC<{ x: number; y: number; n: number; w?: number; grow?: number; o?: number }> = ({ x, y, n, w = 150, grow = 1, o = 1 }) => o <= 0.01 ? null : (
  <g opacity={o}><Shade x={x} y={y} w={w * 1.6} />{Array.from({ length: Math.ceil(n * clamp01(grow)) }, (_, j) => <GoldBar key={j} x={x} y={y - j * w * 0.33} w={w} />)}</g>
)
export const Token: React.FC<{ x: number; y: number; s?: number; hue: string; o?: number }> = ({ x, y, s = 1, hue, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><circle cy={-44} r={14} fill={hue} /><path d="M-18 0 V-14 Q-18 -28 0 -28 Q18 -28 18 -14 V0 Z" fill={hue} /></g>
)
export const Bulb: React.FC<{ x: number; y: number; s?: number; lit?: number; o?: number }> = ({ x, y, s = 1, lit = 1, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {lit > 0 && <circle r={160} fill="url(#ds-glow)" opacity={lit} />}
    <circle r={60} fill={lit > 0.5 ? '#FFE48A' : '#E6EAF2'} /><rect x={-30} y={50} width={60} height={40} rx={8} fill="#8A8EAE" />
    {lit > 0.5 && [0, 45, 90, 135, 180, 225, 270, 315].map((a) => <rect key={a} x={-4} y={-110} width={8} height={26} rx={4} fill="#FFD36B" transform={`rotate(${a})`} />)}
  </g>
)
export const Gift: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><rect x={-60} y={-46} width={120} height={92} rx={8} fill={D.coral} /><rect x={-68} y={-64} width={136} height={26} rx={6} fill="#D9473C" /><rect x={-10} y={-64} width={20} height={110} fill={D.gold} /><path d="M0 -64 Q-40 -110 -46 -78 Q-38 -60 0 -64 Q40 -110 46 -78 Q38 -60 0 -64" fill={D.gold} /></g>
)
export const MonthPage: React.FC<{ x: number; y: number; s?: number; n: number; o?: number }> = ({ x, y, s = 1, n, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><rect x={-70} y={-80} width={140} height={160} rx={12} fill="#FFFFFF" /><rect x={-70} y={-80} width={140} height={40} rx={12} fill={D.blue} /><rect x={-70} y={-52} width={140} height={12} fill={D.blue} /><text y={52} textAnchor="middle" fill={D.ink} style={TXT(76, 0)}>{n}</text></g>
)
// # eight stepping stones zig-zagging up the frame; lit[k] glows, the last can hide under a "?" cloud
export const Stones: React.FC<{ lit: number[]; hide?: number; gold?: number }> = ({ lit, hide = 0, gold = 0 }) => (
  <g>{Array.from({ length: 8 }, (_, k) => { const x = k % 2 ? 720 : 360, y = 1180 - k * 92, l = lit[k] ?? 0; return <g key={k}>
    {l > 0 && <ellipse cx={x} cy={y} rx={150} ry={50} fill="url(#ds-glow)" opacity={l} />}
    <ellipse cx={x} cy={y + 14} rx={110} ry={30} fill="#0A1230" opacity={0.5} />
    <ellipse cx={x} cy={y} rx={104} ry={30} fill={k === 7 && gold > 0 ? D.gold : l > 0 ? '#FFF6E2' : '#8E9CC8'} />
    {k === 7 && hide > 0 && <g opacity={hide} transform={`translate(${x} ${y - 30})`}><ellipse rx={150} ry={60} fill="#C9D6F2" /><ellipse cx={-60} cy={-34} rx={80} ry={50} fill="#C9D6F2" /><ellipse cx={50} cy={-40} rx={90} ry={60} fill="#C9D6F2" /><text y={10} textAnchor="middle" fill={D.navyL} style={TXT(120, 0)}>?</text></g>}
  </g> })}</g>
)
export const FollowButton: React.FC<{ x: number; y: number; press: number; ring: number; f: number; o?: number }> = ({ x, y, press, ring, f, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <rect x={-220} y={-40} width={440} height={100} rx={50} fill="#0B1330" />
    <rect x={-220} y={-50 + 10 * press} width={440} height={100} rx={50} fill={press > 0.5 ? '#8E95A3' : D.coral} />
    <text y={18 + 10 * press} textAnchor="middle" fill="#fff" style={TXT(60, 4)}>{press > 0.5 ? 'FOLLOWING' : 'FOLLOW'}</text>
    <g transform={`translate(300 0) rotate(${ring * 18 * Math.sin(f / 2)})`} opacity={clamp01(ring * 3)}><path d="M-36 24 Q-36 -42 0 -42 Q36 -42 36 24 L46 36 H-46 Z" fill={D.gold} /><circle cy={46} r={10} fill={D.goldD} /></g>
  </g>
)
export const Headline: React.FC<{ f: number; lines: [number, string, string?, number?][]; until?: number; y?: number }> = ({ f, lines: raw, until = 9e9, y = 330 }) => {
  const lines = [...raw].sort((p, q) => p[0] - q[0])
  return <g>{lines.map(([a, text, color, size], k) => {
    const b = k + 1 < lines.length ? lines[k + 1][0] : until
    const o = clamp01((f - a) / 6) * (1 - easeOut(span(f, b - 6, b)))
    if (o < 0.001) return null
    const s = size ?? 92
    return <g key={k} transform={`translate(${CX} ${y})`} opacity={o}><text y={s * 0.36} textAnchor="middle" fill={color ?? D.white} stroke="#0B1330" strokeWidth={s * 0.08} paintOrder="stroke" style={TXT(s, 3)}>{text}</text></g>
  })}</g>
}
export { clamp01, easeOut, lerp, span }
