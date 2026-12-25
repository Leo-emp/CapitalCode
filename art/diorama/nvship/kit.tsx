// ============================================================
// SHORT — "Nvidia Lost Jensen. What happens next?" (2026-11-17)
// Own world: THE NIGHT VOYAGE. Nvidia is a giant green cargo ship
// crossing a moonlit sea; its captain just walked off the bridge.
// Palette: midnight navy sky, deep teal sea, Nvidia green glow,
// polished brass, warm cabin light. Nothing from the long's theatre.
// House rules: no camera zoom (things move, the camera doesn't),
// nothing covers anything else, short labels only, safe area
// x 60–940, y 220–1270 (captions live below).
// ============================================================
import React from 'react'
import { lerp, on } from '../kit'
import { Sky } from '../shorts/hooks1117'
import { W, H } from '../shorts/tall'

export const CX = 500
export const NIGHT = '#071224', NIGHT2 = '#143657', SEA = '#0E3A4E', SEA2 = '#05202E', MOON = '#F7EECF'
export const NV = '#76B900', NVL = '#B9F24E', NVD = '#3F6600'
export const BRASS = '#E0B04E', BRASSD = '#8A6420', HULL = '#18231E', HULL2 = '#2A3A31'
export const CREAM = '#FFF3DC', INK = '#08121C', RED = '#FF5A4E', FOG = '#CFDCE8', WOOD = '#8A5A32', WOODD = '#4E3019', WARM = '#FFD98A'
export const TXT = (size: number, ls = 1) => ({ font: `400 ${size}px "Bebas Neue"`, letterSpacing: ls })

// # a fixed pseudo-random so stars/waves never jitter between frames
const rnd = (k: number) => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) }

// ------------------------------------------------------------ the night sea: stars, moon, layered waves
export const NightSea: React.FC<{ id: string; f: number; hz?: number; moonX?: number; moonY?: number; storm?: number }> = ({ id, f, hz = 820, moonX = 790, moonY = 500, storm = 0 }) => (
  <g>
    <Sky id={id} top={NIGHT} bottom={NIGHT2} />
    {Array.from({ length: 46 }, (_, k) => <circle key={k} cx={40 + rnd(k) * 1000} cy={200 + rnd(k + 99) * (hz - 240)} r={1.5 + rnd(k + 7) * 2.5} fill={CREAM} opacity={(0.35 + 0.5 * Math.abs(Math.sin(f / 18 + k))) * (1 - storm)} />)}
    <circle cx={moonX} cy={moonY} r={150} fill={MOON} opacity={0.08} />
    <circle cx={moonX} cy={moonY} r={95} fill={MOON} opacity={0.12} />
    <circle cx={moonX} cy={moonY} r={58} fill={MOON} />
    <circle cx={moonX - 18} cy={moonY - 10} r={10} fill="#E6DAB2" /><circle cx={moonX + 16} cy={moonY + 16} r={7} fill="#E6DAB2" />
    {/* # storm clouds roll in over the moon */}
    {storm > 0 && [[-260, 0], [60, -40], [300, 10]].map(([dx, dy], k) => <g key={k} opacity={storm} transform={`translate(${moonX + dx + Math.sin(f / 40 + k) * 20} ${moonY + dy})`}>
      <ellipse cx={0} cy={0} rx={230} ry={60} fill="#1C2C44" /><ellipse cx={-60} cy={-34} rx={110} ry={60} fill="#22344F" /><ellipse cx={70} cy={-24} rx={90} ry={50} fill="#1E3049" /></g>)}
    <defs><linearGradient id={`${id}-sea`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={SEA} /><stop offset="100%" stopColor={SEA2} /></linearGradient></defs>
    <rect x={0} y={hz} width={W} height={H - hz} fill={`url(#${id}-sea)`} />
    {/* # moon path on the water */}
    {Array.from({ length: 9 }, (_, k) => <rect key={k} x={moonX - 70 + Math.sin(f / 9 + k) * 18 + k * 2} y={hz + 14 + k * 26} width={140 - k * 6} height={5} rx={3} fill={MOON} opacity={0.5 - k * 0.04} />)}
    {/* # far wave lines */}
    {Array.from({ length: 6 }, (_, r) => <path key={r} d={wave(hz + 30 + r * r * 16, 10 + r * 4, f * (0.6 + r * 0.25) + r * 40)} stroke="#2E6A80" strokeWidth={3 + r} fill="none" opacity={0.5} />)}
  </g>
)
// # one wavy line across the frame at height y
export const wave = (y: number, amp: number, phase: number) => {
  let d = `M-40 ${y}`
  for (let x = -40; x <= W + 40; x += 40) d += ` L${x} ${y + Math.sin((x + phase) / 60) * amp * 0.5}`
  return d
}
// # a front band of sea (drawn AFTER a ship so the hull sits in the water)
export const FrontSea: React.FC<{ id: string; f: number; y: number }> = ({ id, f, y }) => (
  <g>
    <path d={`${wave(y, 14, f * 2)} L${W + 40} ${H} L-40 ${H} Z`} fill={SEA} />
    <path d={wave(y, 14, f * 2)} stroke="#5FB3C9" strokeWidth={5} fill="none" opacity={0.8} />
    <path d={`${wave(y + 60, 18, f * 2.6 + 90)} L${W + 40} ${H} L-40 ${H} Z`} fill={SEA2} opacity={0.85} />
    {Array.from({ length: 7 }, (_, k) => <path key={k} d={`M${(k * 170 + f * 3) % (W + 200) - 100} ${y + 30 + (k % 3) * 40} q20 -12 40 0`} stroke="#8FD3E2" strokeWidth={4} fill="none" opacity={0.6} />)}
  </g>
)

// ------------------------------------------------------------ the Nvidia cargo ship, side-on (waterline at y=0)
// # crates 0..1 = how much cargo is stacked; lights 0..1 cabin glow; holes 0..1 = coin leaks open
// # tone recolours the same ship: the Nvidia freighter, a grey rival, or a white Apple liner
export const TONES = { nv: { hull: HULL, band: NV, c1: NV, c2: '#5E9300', name: 'NVIDIA', nameCol: NVL }, rival: { hull: '#2B2F36', band: '#8C939E', c1: '#9AA2AE', c2: '#7A828E', name: 'RIVAL', nameCol: '#D5DAE2' }, apple: { hull: '#EDEDF2', band: '#9AA0AA', c1: '#DADDE4', c2: '#C2C6CF', name: 'APPLE', nameCol: '#5A606B' } }
export const Ship: React.FC<{ x: number; y: number; s?: number; f: number; crates?: number; lights?: number; bob?: number; tone?: keyof typeof TONES }> = ({ x, y, s = 1, f, crates = 1, lights = 1, bob = 1, tone = 'nv' }) => {
  const T = TONES[tone]
  const roll = Math.sin(f / 22) * 1.4 * bob, dy = Math.sin(f / 17) * 6 * bob
  const nCr = Math.round(10 * crates)
  return (
    <g transform={`translate(${x} ${y + dy}) rotate(${roll}) scale(${s})`}>
      {/* # funnel with the green chip mark */}
      <rect x={-300} y={-330} width={80} height={130} rx={6} fill={HULL2} stroke={INK} strokeWidth={5} />
      <rect x={-300} y={-330} width={80} height={24} fill={T.band} />
      {tone === 'nv' && <g transform="translate(-260 -255)"><rect x={-20} y={-20} width={40} height={40} rx={5} fill={NVD} stroke={NVL} strokeWidth={3} />{[-12, 0, 12].map((d) => <g key={d}><path d={`M${d} -20 v-8 M${d} 20 v8 M-20 ${d} h-8 M20 ${d} h8`} stroke={NVL} strokeWidth={3} /></g>)}</g>}
      {tone === 'apple' && <g transform="translate(-260 -255)"><circle r={20} fill={RED} stroke={INK} strokeWidth={3} /><path d="M2 -20 q8 -14 18 -12" stroke="#3E9A1E" strokeWidth={5} fill="none" /></g>}
      {[0, 1, 2].map((k) => <circle key={k} cx={-262 + Math.sin(f / 10 + k) * 10 + k * 14} cy={-360 - k * 40 - ((f * 1.2) % 40)} r={18 + k * 8} fill="#3A4A58" opacity={0.45 - k * 0.12} />)}
      {/* # the bridge house at the stern, warm windows */}
      <path d="M-380 -200 L-150 -200 L-150 -60 L-380 -60 Z" fill="#E9E2D0" stroke={INK} strokeWidth={6} />
      <path d="M-395 -214 L-135 -214 L-135 -196 L-395 -196 Z" fill="#C9BFA8" stroke={INK} strokeWidth={5} />
      {[-350, -290, -230].map((wx) => <rect key={wx} x={wx} y={-178} width={46} height={36} rx={4} fill={WARM} opacity={0.35 + 0.65 * lights} stroke={INK} strokeWidth={4} />)}
      {[-350, -290, -230].map((wx) => <rect key={wx} x={wx} y={-118} width={46} height={30} rx={4} fill={WARM} opacity={0.25 + 0.6 * lights} stroke={INK} strokeWidth={4} />)}
      {/* # green cargo crates stacked on deck (chip icon on each) */}
      {Array.from({ length: nCr }, (_, k) => {
        const col = k % 5, row = Math.floor(k / 5)
        return <g key={k} transform={`translate(${-110 + col * 92} ${-108 - row * 62})`}>
          <rect x={0} y={0} width={86} height={58} rx={4} fill={k % 2 ? T.c1 : T.c2} stroke={INK} strokeWidth={4} />
          {[16, 34, 52, 70].map((d) => <path key={d} d={`M${d} 6 V52`} stroke={NVD} strokeWidth={3} opacity={0.6} />)}
          {tone === 'nv' && <rect x={33} y={19} width={20} height={20} rx={3} fill={NVD} stroke={NVL} strokeWidth={2} />}
        </g>
      })}
      {/* # hull with the green band and name */}
      <path d="M-420 -60 L400 -60 Q470 -66 500 -120 L440 70 Q430 90 400 90 L-380 90 Q-410 90 -420 60 Z" fill={T.hull} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <path d="M-416 -40 L430 -40 L422 -8 L-416 -8 Z" fill={T.band} />
      <text x={110} y={58} textAnchor="middle" fill={T.nameCol} style={TXT(70, 6)}>{T.name}</text>
      {[-340, -280, -220, -160].map((px) => <circle key={px} cx={px} cy={30} r={11} fill={WARM} opacity={0.3 + 0.6 * lights} stroke={INK} strokeWidth={3} />)}
      {/* # mast with a green light at the bow */}
      <path d="M360 -60 L360 -230" stroke={INK} strokeWidth={8} /><circle cx={360} cy={-236} r={12} fill={NVL} opacity={0.6 + 0.4 * Math.sin(f / 6)} />
      <path d="M360 -226 L-150 -206" stroke={INK} strokeWidth={3} opacity={0.6} />
    </g>
  )
}

// ------------------------------------------------------------ the brass ship's wheel (helm)
export const Helm: React.FC<{ x: number; y: number; r?: number; spin?: number; glow?: number }> = ({ x, y, r = 140, spin = 0, glow = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    {glow > 0 && <circle r={r * 1.8} fill={NVL} opacity={0.18 * glow} />}
    <g transform={`rotate(${spin})`}>
      {Array.from({ length: 8 }, (_, k) => <g key={k} transform={`rotate(${k * 45})`}>
        <path d={`M0 0 L0 ${-r - 52}`} stroke={WOODD} strokeWidth={16} strokeLinecap="round" />
        <path d={`M0 ${-r - 6} L0 ${-r - 56}`} stroke={WOOD} strokeWidth={22} strokeLinecap="round" />
      </g>)}
      <circle r={r} fill="none" stroke={WOODD} strokeWidth={30} />
      <circle r={r} fill="none" stroke={WOOD} strokeWidth={20} />
      <circle r={r - 18} fill="none" stroke={BRASS} strokeWidth={6} />
      <circle r={38} fill={BRASS} stroke={BRASSD} strokeWidth={8} /><circle r={14} fill={BRASSD} />
    </g>
  </g>
)

// ------------------------------------------------------------ the captain's cap (white top, black peak, gold badge)
export const CaptainCap: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number }> = ({ x, y, s = 1, r = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <path d="M-110 0 Q-120 -70 0 -80 Q120 -70 110 0 Z" fill="#F4F1EA" stroke={INK} strokeWidth={6} />
    <rect x={-100} y={-12} width={200} height={30} rx={8} fill="#1B1F2A" stroke={INK} strokeWidth={5} />
    <path d="M-100 16 Q0 52 110 14 L96 6 Q0 30 -96 8 Z" fill="#0E1118" stroke={INK} strokeWidth={4} />
    <circle cx={0} cy={-36} r={18} fill={BRASS} stroke={BRASSD} strokeWidth={4} /><path d="M-6 -36 h12 M0 -42 v12" stroke={BRASSD} strokeWidth={3} />
  </g>
)

// ------------------------------------------------------------ the bridge interior: wood walls, big window onto the night sea, console
export const BridgeRoom: React.FC<{ id: string; f: number; storm?: number; fog?: number; flash?: number; moonX?: number }> = ({ id, f, storm = 0, fog = 0, flash = 0, moonX = 760 }) => (
  <g>
    <rect x={0} y={0} width={W} height={H} fill="#2A1A10" />
    {Array.from({ length: 9 }, (_, k) => <rect key={k} x={k * 120} y={0} width={116} height={H} fill={k % 2 ? '#3A2414' : '#33200F'} />)}
    {/* # the big window: a night sea seen through brass frames */}
    <clipPath id={`${id}-win`}><rect x={70} y={400} width={940} height={520} rx={18} /></clipPath>
    <g clipPath={`url(#${id}-win)`}>
      <NightSea id={`${id}-ws`} f={f} hz={760} moonX={moonX} moonY={520} storm={storm} />
      {fog > 0 && Array.from({ length: 5 }, (_, k) => <ellipse key={k} cx={(k * 260 + f * 1.5) % 1300 - 100} cy={620 + (k % 2) * 120} rx={300} ry={90} fill={FOG} opacity={0.5 * fog} />)}
      {flash > 0 && <g opacity={flash}><rect x={70} y={400} width={940} height={520} fill="#EAF2FF" opacity={0.55} /><path d="M640 400 L590 560 L640 560 L570 760" stroke="#FFFFFF" strokeWidth={12} fill="none" strokeLinejoin="round" /></g>}
    </g>
    <rect x={70} y={400} width={940} height={520} rx={18} fill="none" stroke={BRASS} strokeWidth={18} />
    {[383, 697].map((mx) => <rect key={mx} x={mx - 7} y={400} width={14} height={520} fill={BRASS} />)}
    <rect x={70} y={400} width={940} height={520} rx={18} fill="none" stroke={BRASSD} strokeWidth={4} />
    {/* # floor planks */}
    <rect x={0} y={1180} width={W} height={H - 1180} fill="#4A2E18" />
    {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M0 ${1200 + k * 46} H${W}`} stroke="#2C1A0C" strokeWidth={4} />)}
  </g>
)
// # the console under the window with glowing dials (drawn AFTER whoever stands behind it)
export const Console: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <path d="M40 1010 L1040 1010 L1060 1190 L20 1190 Z" fill="#3B2A1E" stroke={INK} strokeWidth={6} />
    <rect x={40} y={990} width={1000} height={30} rx={8} fill={BRASS} stroke={BRASSD} strokeWidth={4} />
    {[150, 860].map((dx, k) => <g key={dx} transform={`translate(${dx} 1095)`}><circle r={46} fill="#0C1A14" stroke={BRASS} strokeWidth={8} /><path d={`M0 0 L${Math.cos(f / 20 + k) * 34} ${Math.sin(f / 20 + k) * 34}`} stroke={NVL} strokeWidth={5} /><circle r={7} fill={BRASS} /></g>)}
  </g>
)
// # the sea chart: parchment map, a dotted route past buoys 1, 2, 3; the little ship sails along it (at 0..3)
export const ROUTE = [{ x: 260, y: 1150 }, { x: 330, y: 930 }, { x: 700, y: 820 }, { x: 560, y: 560 }]
export const SeaChart: React.FC<{ f: number; at: number; lit?: number[]; big3?: number }> = ({ f, at, lit = [1, 1, 1], big3 = 0 }) => {
  const seg = Math.min(2.999, Math.max(0, at)), i = Math.floor(seg), t = seg - i
  const a = ROUTE[i], b = ROUTE[i + 1]
  const sx = lerp(a.x, b.x, t), sy = lerp(a.y, b.y, t)
  return (
    <g>
      <rect x={0} y={0} width={W} height={H} fill="#1A120A" />
      <rect x={50} y={390} width={900} height={880} rx={22} fill="#E9D7A8" stroke="#8A6A34" strokeWidth={10} />
      <rect x={70} y={410} width={860} height={840} rx={14} fill="none" stroke="#B8975A" strokeWidth={3} strokeDasharray="10 8" />
      {/* # coastlines and depth rings */}
      <path d="M50 700 Q160 640 140 520 Q130 450 220 390 L50 390 Z" fill="#C9B27E" stroke="#8A6A34" strokeWidth={4} />
      <path d="M950 1000 Q830 1060 860 1170 Q880 1240 800 1270 L950 1270 Z" fill="#C9B27E" stroke="#8A6A34" strokeWidth={4} />
      {[0, 1, 2].map((k) => <ellipse key={k} cx={520} cy={860} rx={180 + k * 110} ry={120 + k * 80} fill="none" stroke="#C8AE72" strokeWidth={3} opacity={0.7} />)}
      {/* # compass rose */}
      <g transform="translate(820 500)"><circle r={60} fill="none" stroke="#8A6A34" strokeWidth={4} /><path d="M0 -70 L12 0 L0 70 L-12 0 Z" fill="#8A6A34" /><path d="M-70 0 L0 -12 L70 0 L0 12 Z" fill="#B8975A" /><text y={-78} textAnchor="middle" fill="#6A4E22" style={TXT(30)}>N</text></g>
      {/* # dotted route */}
      <path d={`M${ROUTE.map((p) => `${p.x} ${p.y}`).join(' L')}`} stroke="#B0412E" strokeWidth={7} strokeDasharray="4 16" strokeLinecap="round" fill="none" />
      {/* # buoys 1, 2, 3 (3 is the big gold one) */}
      {ROUTE.slice(1).map((p, k) => {
        const big = k === 2 ? 1 + 0.5 * big3 : 1
        return <g key={k} transform={`translate(${p.x} ${p.y}) scale(${big})`} opacity={0.35 + 0.65 * lit[k]}>
          {k === 2 && big3 > 0 && <circle r={90} fill={BRASS} opacity={0.35 * big3 * (0.8 + 0.2 * Math.sin(f / 5))} />}
          <circle r={44} fill={k === 2 ? BRASS : RED} stroke={INK} strokeWidth={6} />
          <text y={16} textAnchor="middle" fill={k === 2 ? INK : CREAM} style={TXT(50)}>{String(k + 1)}</text>
        </g>
      })}
      {/* # the little green ship on the route */}
      <g transform={`translate(${sx} ${sy + Math.sin(f / 8) * 3})`}>
        <path d="M-46 0 L46 0 L34 22 L-38 22 Z" fill={HULL} stroke={INK} strokeWidth={4} /><rect x={-44} y={4} width={88} height={6} fill={NV} />
        <rect x={-30} y={-26} width={30} height={26} fill="#E9E2D0" stroke={INK} strokeWidth={3} /><rect x={4} y={-18} width={36} height={18} fill={NV} stroke={INK} strokeWidth={3} />
      </g>
    </g>
  )
}

// ------------------------------------------------------------ a numbered buoy light on the horizon
export const Buoy: React.FC<{ x: number; y: number; n: number; s?: number; lit?: number; f: number; col?: string }> = ({ x, y, n, s = 1, lit = 1, f, col = NVL }) => (
  <g transform={`translate(${x} ${y + Math.sin(f / 14 + n) * 5}) scale(${s})`}>
    <circle cx={0} cy={-150} r={90} fill={col} opacity={0.22 * lit * (0.8 + 0.2 * Math.sin(f / 5))} />
    <path d="M-50 0 L-30 -110 L30 -110 L50 0 Z" fill={RED} stroke={INK} strokeWidth={6} />
    <path d="M-42 -44 L42 -44 L38 -70 L-38 -70 Z" fill={CREAM} />
    <rect x={-22} y={-170} width={44} height={60} rx={8} fill={lit > 0.5 ? col : '#3A4A58'} stroke={INK} strokeWidth={5} />
    <path d="M-30 -170 L0 -200 L30 -170 Z" fill={INK} />
    <text y={-46} textAnchor="middle" fill={INK} style={TXT(44)}>{String(n)}</text>
    <ellipse cx={0} cy={4} rx={70} ry={12} fill="#5FB3C9" opacity={0.5} />
  </g>
)

// ------------------------------------------------------------ small things
// # a chip glyph (green die with pins)
export const Chip: React.FC<{ x: number; y: number; s?: number; glow?: number; o?: number }> = ({ x, y, s = 1, glow = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {glow > 0 && <circle r={110} fill={NVL} opacity={0.25 * glow} />}
    {[-36, -12, 12, 36].map((d) => <g key={d}><rect x={d - 6} y={-78} width={12} height={22} fill={BRASS} /><rect x={d - 6} y={56} width={12} height={22} fill={BRASS} /><rect x={-78} y={d - 6} width={22} height={12} fill={BRASS} /><rect x={56} y={d - 6} width={22} height={12} fill={BRASS} /></g>)}
    <rect x={-60} y={-60} width={120} height={120} rx={12} fill="#15261A" stroke={INK} strokeWidth={6} />
    <rect x={-38} y={-38} width={76} height={76} rx={6} fill={NV} stroke={NVL} strokeWidth={4} />
  </g>
)
// # a share certificate
export const ShareCert: React.FC<{ x: number; y: number; s?: number; r?: number; price?: string; o?: number }> = ({ x, y, s = 1, r = 0, price, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-120} y={-80} width={240} height={160} rx={8} fill={CREAM} stroke={INK} strokeWidth={6} />
    <rect x={-106} y={-66} width={212} height={132} rx={4} fill="none" stroke={NV} strokeWidth={4} />
    <text y={-18} textAnchor="middle" fill={INK} style={TXT(40, 2)}>NVIDIA</text>
    <text y={30} textAnchor="middle" fill={NVD} style={TXT(price ? 48 : 32)}>{price ?? '1 SHARE'}</text>
  </g>
)
// # a rolled-up newspaper that flaps like a gull
export const Paper: React.FC<{ x: number; y: number; s?: number; f: number; k?: number }> = ({ x, y, s = 1, f, k = 0 }) => {
  const flap = Math.sin(f / 3 + k) * 22
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M0 0 L-70 ${-20 - flap} L-66 ${20 - flap} Z`} fill="#E8E4DA" stroke={INK} strokeWidth={4} />
      <path d={`M0 0 L70 ${-20 - flap} L66 ${20 - flap} Z`} fill="#F4F1EA" stroke={INK} strokeWidth={4} />
      <path d={`M-50 ${-8 - flap * 0.7} L-14 -2 M18 -2 L52 ${-8 - flap * 0.7}`} stroke={INK} strokeWidth={3} />
    </g>
  )
}
// # rolling fog band
export const Fog: React.FC<{ f: number; y: number; o: number; w?: number }> = ({ f, y, o, w = 1 }) => o > 0.001 ? (
  <g opacity={o}>{Array.from({ length: 6 }, (_, k) => <ellipse key={k} cx={((k * 230 + f * 1.2 * w) % 1400) - 160} cy={y + (k % 3) * 40} rx={260} ry={70} fill={FOG} opacity={0.55} />)}</g>
) : null
export const fadeIn = (f: number, a: number, d = 8) => on(f, a, d)
export { lerp }
