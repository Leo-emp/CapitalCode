// ============================================================
// UBER-IN-THE-RAIN STORY SHORT — props drawn fresh for this video (2026-12-03).
// Art direction: a rainy Friday night in the city, warm neon on wet streets. Plum-violet sky (not navy), amber shop light,
// magenta + teal neon, glossy puddles with reflections; the driver's home is warm amber; the Toronto morning is soft
// silver-peach. Rain is drawn as STILL streaks + splash rings (no endless motion). Everything outlined (toy-diorama cartoon).
// The ride app is generic (no brand logo): a white card UI with a teal "ride" button and a map.
// ============================================================
import React from 'react'
import { lerp, clamp01 } from '../kit'
import { Crowd } from '../story/kit'

export const SW = 1080, SH = 1920
export const INK = '#241A2E'
export const PLUM = ['#4A2E6A', '#6A3E7E', '#9A5A8A'] as const     // # night sky: top, middle, horizon glow
export const NEON = { pink: '#FF4FA0', teal: '#2EE6D0', amber: '#FFB547', lime: '#B6F24A' }
export const WARM = '#FFD08A', CAR = '#3A3F52', TEAL = '#14B8A6', RED = '#F0453A', ORANGE = '#FF9A2E'
export const BB = (size: number, ls = 1) => ({ font: `400 ${size}px "Bebas Neue"`, letterSpacing: ls })
export const IN = (size: number, w = 700) => ({ font: `${w} ${size}px "Inter"` })

export const Grad: React.FC<{ id: string; top: string; bottom: string; y?: number; h?: number; x?: number; w?: number; mid?: string }> = ({ id, top, bottom, mid, y = 0, h = SH, x = 0, w = SW }) => (
  <g><defs><linearGradient id={`${id}-g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={top} />{mid && <stop offset="55%" stopColor={mid} />}<stop offset="100%" stopColor={bottom} /></linearGradient></defs>
    <rect x={x} y={y} width={w} height={h} fill={`url(#${id}-g)`} /></g>
)
// # a soft radial glow (neon / lamp / window light)
export const Glow: React.FC<{ id: string; x: number; y: number; r: number; c: string; o?: number }> = ({ id, x, y, r, c, o = 0.5 }) => (
  <g><defs><radialGradient id={`${id}-r`}><stop offset="0%" stopColor={c} stopOpacity={o} /><stop offset="100%" stopColor={c} stopOpacity={0} /></radialGradient></defs>
    <circle cx={x} cy={y} r={r} fill={`url(#${id}-r)`} /></g>
)

// # RAIN — still diagonal streaks in 3 depths + splash rings on the ground. amt 0..1 fades it in (rain "starting").
export const Rain: React.FC<{ amt?: number; y0?: number; y1?: number; ground?: number; seed?: number; c?: string }> = ({ amt = 1, y0 = 0, y1 = SH, ground, seed = 1, c = '#DDE8FF' }) => {
  const n = Math.round(150 * clamp01(amt))
  return <g opacity={0.25 + 0.55 * clamp01(amt)}>
    {Array.from({ length: n }, (_, k) => {
      const q = (k * 7919 + seed * 104729) % 100003, x = q % 1180 - 50, y = y0 + ((q * 13) % Math.max(1, y1 - y0)), d = k % 3
      const L = [26, 44, 70][d], wd = [1.6, 2.4, 3.4][d], op = [0.35, 0.55, 0.8][d]
      return <path key={k} d={`M${x} ${y} l${-L * 0.22} ${L}`} stroke={c} strokeWidth={wd} strokeLinecap="round" opacity={op} />
    })}
    {ground !== undefined && Array.from({ length: Math.round(26 * clamp01(amt)) }, (_, k) => {
      const q = (k * 6271 + seed * 3301) % 9973, x = q % 1080, y = ground + ((q * 7) % (SH - ground))
      const s = 0.6 + ((y - ground) / (SH - ground + 1)) * 1.2
      return <g key={`s${k}`} transform={`translate(${x} ${y}) scale(${s})`} opacity={0.6}><ellipse rx={22} ry={6} fill="none" stroke={c} strokeWidth={2.4} /><path d="M-6 -6 l-6 -12 M6 -6 l6 -12 M0 -8 v-14" stroke={c} strokeWidth={2.4} strokeLinecap="round" /></g>
    })}
  </g>
}

// # the night sky: plum gradient, heavy rain clouds, a far skyline with lit windows
export const NightSky: React.FC<{ id: string; h?: number; clouds?: number }> = ({ id, h = 1100, clouds = 1 }) => (
  <g><Grad id={id} top={PLUM[0]} mid={PLUM[1]} bottom={PLUM[2]} h={h} />
    {[[140, 160, 1.3], [520, 110, 1.1], [900, 190, 1.4], [330, 330, 1], [760, 360, 1.15]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`} opacity={0.55 + 0.4 * clouds}>
      <ellipse rx={170} ry={56} fill="#5E4478" /><ellipse cx={-90} cy={-24} rx={100} ry={52} fill="#6E5288" /><ellipse cx={80} cy={-30} rx={110} ry={58} fill="#664A80" /><ellipse cx={20} cy={20} rx={150} ry={30} fill="#4E3668" /></g>)}
    {Array.from({ length: 16 }, (_, k) => { const bh = 180 + ((k * 53) % 260), bx = k * 70 - 10
      return <g key={k}><rect x={bx} y={h - bh} width={62} height={bh} fill={k % 2 ? '#3A2A52' : '#43305C'} />
        {Array.from({ length: Math.floor(bh / 46) }, (_, r) => [0, 1].map((cI) => ((k + r + cI) % 3 ? <rect key={`${r}${cI}`} x={bx + 10 + cI * 26} y={h - bh + 16 + r * 46} width={14} height={20} fill={(k + r) % 4 ? '#FFD88A' : '#9AE8FF'} opacity={0.7} /> : null)))}</g> })}
  </g>
)

// # WET STREET — dark asphalt with glossy streaks, kerb, lane marks, reflections of lights (pass light colours)
export const WetRoad: React.FC<{ y: number; lights?: [number, string][]; lanes?: boolean }> = ({ y, lights = [], lanes = true }) => (
  <g><rect x={0} y={y} width={SW} height={SH - y} fill="#2E2838" />
    {Array.from({ length: 10 }, (_, k) => <rect key={k} x={0} y={y + 30 + k * k * 9} width={SW} height={3} fill="#3E3650" opacity={0.7} />)}
    {lights.map(([x, c], k) => <g key={k}><path d={`M${x - 26} ${y + 10} L${x - 70} ${SH} L${x + 70} ${SH} L${x + 26} ${y + 10} Z`} fill={c} opacity={0.18} /><rect x={x - 6} y={y + 20} width={12} height={SH - y} fill={c} opacity={0.22} /></g>)}
    {lanes && [0, 1, 2, 3, 4].map((k) => <rect key={`l${k}`} x={k * 240 + 40} y={y + (SH - y) * 0.55} width={130} height={14} rx={7} fill="#E8E2F0" opacity={0.75} />)}
    {[[180, 0.62], [720, 0.8], [430, 0.9]].map(([px, fy], k) => <ellipse key={`p${k}`} cx={px} cy={y + (SH - y) * fy} rx={140 + k * 30} ry={26 + k * 6} fill="#5A4E78" opacity={0.6} stroke="#8A7EAA" strokeWidth={2} />)}
  </g>
)
// # a pavement strip (wet slabs + kerb) in front of shops
export const Pavement: React.FC<{ y: number; h?: number }> = ({ y, h = 150 }) => (
  <g><rect x={0} y={y} width={SW} height={h} fill="#5A5068" />{Array.from({ length: 10 }, (_, k) => <rect key={k} x={k * 112} y={y} width={3} height={h} fill="#4A4258" />)}
    <rect x={0} y={y + h * 0.5} width={SW} height={3} fill="#4A4258" /><rect x={0} y={y + h - 14} width={SW} height={14} fill="#8A80A0" stroke={INK} strokeWidth={3} />
    {[120, 520, 880].map((x, k) => <ellipse key={k} cx={x} cy={y + h * 0.4} rx={70} ry={10} fill="#8A7EAA" opacity={0.45} />)}</g>
)

// # the restaurant / bar you just left: warm windows, striped awning, string lights, menu board, plants, door glow
export const Restaurant: React.FC<{ x: number; y: number; s?: number; open?: number }> = ({ x, y, s = 1, open = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-470} y={-760} width={940} height={760} fill="#8A3E4A" stroke={INK} strokeWidth={7} />
    {Array.from({ length: 14 }, (_, r) => <rect key={r} x={-466} y={-756 + r * 54} width={932} height={3} fill="#74323E" />)}
    <rect x={-400} y={-720} width={800} height={110} rx={14} fill="#2A1A2E" stroke={INK} strokeWidth={5} />
    <text x={0} y={-640} textAnchor="middle" fill={NEON.amber} style={BB(84, 10)}>LUCA'S</text>
    <path d="M-470 -560 H470 L440 -470 H-440 Z" fill="#F4EBDD" stroke={INK} strokeWidth={6} />{Array.from({ length: 10 }, (_, k) => k % 2 ? null : <path key={k} d={`M${-470 + k * 94} -560 h94 l-3 90 h-94 Z`} fill="#2E9A7A" />)}
    {Array.from({ length: 11 }, (_, k) => <circle key={`b${k}`} cx={-440 + k * 88} cy={-460 + (k % 2) * 14} r={9} fill="#FFE6A0" stroke={INK} strokeWidth={2} />)}
    <path d="M-440 -460 Q-220 -430 0 -460 T440 -460" stroke={INK} strokeWidth={2} fill="none" />
    {[-300, 300].map((wx) => <g key={wx}><rect x={wx - 130} y={-420} width={260} height={300} fill={WARM} stroke={INK} strokeWidth={6} />
      <rect x={wx - 130} y={-420} width={260} height={300} fill="#FF9A5A" opacity={0.25} /><path d={`M${wx} -420 V-120`} stroke={INK} strokeWidth={4} />
      {[-70, 60].map((tx) => <g key={tx}><rect x={wx + tx - 40} y={-200} width={80} height={10} fill="#7A3A2A" /><circle cx={wx + tx - 18} cy={-230} r={18} fill="#5A2E3A" /><circle cx={wx + tx + 22} cy={-226} r={16} fill="#3A3A5A" /></g>)}
      <circle cx={wx - 70} cy={-360} r={14} fill="#FFF4D0" /><circle cx={wx + 70} cy={-360} r={14} fill="#FFF4D0" /></g>)}
    <rect x={-110} y={-430} width={220} height={430} fill="#3A2028" stroke={INK} strokeWidth={6} />
    <rect x={-96} y={-416} width={192 * open} height={416} fill={WARM} opacity={0.9} /><circle cx={60} cy={-210} r={8} fill="#F2C24A" />
    <g transform="translate(-300 0)"><path d="M-60 0 L-40 -170 H40 L60 0 Z" fill="#2A1A2E" stroke={INK} strokeWidth={4} /><rect x={-34} y={-150} width={68} height={60} fill="#F4EBDD" /><path d="M-24 -136 h48 M-24 -120 h36 M-24 -104 h42" stroke="#8A3E4A" strokeWidth={4} /></g>
    {[-210, 210].map((px) => <g key={px}><rect x={px - 40} y={-70} width={80} height={70} fill="#B8643A" stroke={INK} strokeWidth={4} /><circle cx={px} cy={-100} r={46} fill="#3E9A5A" stroke={INK} strokeWidth={4} /><circle cx={px - 16} cy={-114} r={12} fill="#FFFFFF" opacity={0.18} /></g>)}
  </g>
)
// # a row of shop fronts for the busy street: neon signs, lit windows, awnings
export const ShopRow: React.FC<{ y: number; h?: number }> = ({ y, h = 620 }) => {
  const shops: [number, number, string, string, string][] = [[0, 290, '#6A4A8A', NEON.pink, 'NOODLES'], [290, 250, '#3E6A7A', NEON.teal, 'CAFE'], [540, 270, '#8A4A3A', NEON.amber, 'BAR'], [810, 270, '#4A5A8A', NEON.lime, 'BOOKS']]
  return <g>{shops.map(([x, w, wall, neon, name], k) => <g key={k}>
    <rect x={x} y={y - h} width={w} height={h} fill={wall} stroke={INK} strokeWidth={6} />
    {[0, 1].map((r) => [0, 1].map((cc) => <rect key={`${r}${cc}`} x={x + 30 + cc * (w / 2 - 10)} y={y - h + 40 + r * 120} width={w / 2 - 60} height={90} fill={(k + r + cc) % 3 ? '#FFD88A' : '#5A4A6A'} stroke={INK} strokeWidth={4} />))}
    <rect x={x + 20} y={y - 300} width={w - 40} height={70} rx={12} fill="#1E1626" stroke={INK} strokeWidth={4} />
    <text x={x + w / 2} y={y - 248} textAnchor="middle" fill={neon} style={BB(54, 6)}>{name}</text>
    <path d={`M${x + 10} ${y - 220} h${w - 20} l-16 50 h${-(w - 52)} Z`} fill={neon} opacity={0.85} stroke={INK} strokeWidth={4} />
    <rect x={x + 26} y={y - 165} width={w - 52} height={165} fill="#FFE2A8" stroke={INK} strokeWidth={5} /><rect x={x + 26} y={y - 165} width={w - 52} height={165} fill={neon} opacity={0.12} />
    {[0, 1, 2].map((j) => <rect key={j} x={x + 46 + j * ((w - 92) / 3)} y={y - 60} width={(w - 92) / 3 - 14} height={50} rx={6} fill={['#E8735A', '#5AB0E8', '#F2C24A'][(k + j) % 3]} stroke={INK} strokeWidth={3} />)}
  </g>)}</g>
}
// # street lamp with a warm cone (still)
export const Lamp: React.FC<{ x: number; y: number; h?: number; flip?: boolean }> = ({ x, y, h = 700, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
    <path d={`M30 ${-h + 40} L-120 0 L240 0 Z`} fill={WARM} opacity={0.1} />
    <rect x={-9} y={-h} width={18} height={h} fill="#2E2A3A" stroke={INK} strokeWidth={3} /><path d={`M0 ${-h} q50 -24 80 6`} stroke="#2E2A3A" strokeWidth={12} fill="none" />
    <path d={`M56 ${-h + 4} h54 l-8 30 h-38 Z`} fill="#2E2A3A" stroke={INK} strokeWidth={3} /><ellipse cx={83} cy={-h + 36} rx={20} ry={8} fill="#FFF0C0" />
  </g>
)
// # an umbrella (open amount 0..1), drawn around a handle point
export const Umbrella: React.FC<{ x: number; y: number; s?: number; c?: string; open?: number; r?: number }> = ({ x, y, s = 1, c = NEON.pink, open = 1, r = 0 }) => {
  const w = lerp(30, 170, clamp01(open))
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0 0 V-230" stroke={INK} strokeWidth={7} /><path d="M0 0 q0 26 -22 26" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
    <path d={`M${-w} -200 Q0 ${-200 - w * 0.9} ${w} -200 Q${w * 0.66} -222 ${w * 0.33} -200 Q0 -222 ${-w * 0.33} -200 Q${-w * 0.66} -222 ${-w} -200 Z`} fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d={`M${-w * 0.33} -200 Q0 ${-200 - w * 0.9} 0 ${-200 - w * 0.62}`} stroke="#FFFFFF" strokeWidth={4} fill="none" opacity={0.3} />
  </g>
}

// # a generic ride car (side view), with optional glowing roof light and lit headlights. dir 1 = facing right
export const RideCar: React.FC<{ x: number; y: number; s?: number; c?: string; dir?: 1 | -1; roof?: string; lights?: boolean; driver?: boolean }> = ({ x, y, s = 1, c = '#5A6A8A', dir = 1, roof, lights = true, driver = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`}>
    <ellipse cx={0} cy={6} rx={250} ry={18} fill="#000" opacity={0.3} />
    {lights && <path d="M230 -60 L520 -110 L520 20 L230 -30 Z" fill="#FFF4C8" opacity={0.22} />}
    <path d="M-240 -40 Q-246 -96 -196 -104 L-120 -110 Q-70 -186 30 -188 L110 -186 Q170 -180 210 -110 L236 -104 Q258 -90 250 -40 Z" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-100 -112 Q-58 -170 20 -172 L28 -112 Z" fill="#9ACAE8" stroke={INK} strokeWidth={4} /><path d="M44 -112 L40 -172 L100 -170 Q150 -166 182 -112 Z" fill="#9ACAE8" stroke={INK} strokeWidth={4} />
    {driver && <g><circle cx={110} cy={-136} r={18} fill="#3A2A2A" /><rect x={92} y={-120} width={36} height={14} fill="#3A2A2A" /></g>}
    <path d="M-70 -150 L-40 -168" stroke="#FFFFFF" strokeWidth={6} opacity={0.5} /><rect x={-238} y={-70} width={488} height={10} fill="#000" opacity={0.15} />
    <rect x={226} y={-86} width={26} height={20} rx={6} fill="#FFF4C8" stroke={INK} strokeWidth={3} /><rect x={-246} y={-82} width={18} height={18} rx={4} fill="#F0453A" stroke={INK} strokeWidth={3} />
    {[-140, 140].map((wx) => <g key={wx}><circle cx={wx} cy={-30} r={44} fill="#1E1A24" stroke={INK} strokeWidth={5} /><circle cx={wx} cy={-30} r={18} fill="#8A8AA0" /></g>)}
    {roof && <g><rect x={-30} y={-212} width={80} height={26} rx={8} fill={roof} stroke={INK} strokeWidth={4} /><circle cx={10} cy={-200} r={60} fill={roof} opacity={0.18} /></g>}
  </g>
)
// # a yellow taxi (side view) with roof sign; lit = sign on (free)
export const Taxi: React.FC<{ x: number; y: number; s?: number; dir?: 1 | -1; lit?: boolean; full?: boolean }> = ({ x, y, s = 1, dir = 1, lit = true, full }) => (
  <g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`}>
    <ellipse cx={0} cy={6} rx={262} ry={18} fill="#000" opacity={0.3} />
    <path d="M-250 -40 Q-256 -96 -206 -104 L-120 -110 Q-76 -180 20 -182 L120 -180 Q176 -174 214 -110 L246 -104 Q266 -90 258 -40 Z" fill="#FFC21E" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-100 -112 Q-62 -164 14 -166 L22 -112 Z" fill="#9ACAE8" stroke={INK} strokeWidth={4} /><path d="M40 -112 L36 -166 L112 -164 Q156 -160 186 -112 Z" fill="#9ACAE8" stroke={INK} strokeWidth={4} />
    {full && <g><circle cx={-40} cy={-134} r={18} fill="#4A3A4A" /><circle cx={110} cy={-136} r={18} fill="#3A2A2A" /></g>}
    <rect x={-250} y={-74} width={508} height={16} fill={INK} /> {Array.from({ length: 16 }, (_, k) => <rect key={k} x={-250 + k * 32} y={-74 + (k % 2) * 8} width={16} height={8} fill="#FFFFFF" />)}
    <rect x={-40} y={-214} width={100} height={32} rx={8} fill={lit ? '#FFF6C8' : '#8A8270'} stroke={INK} strokeWidth={4} /><text x={10} y={-190} textAnchor="middle" fill={INK} style={BB(26, 3)}>TAXI</text>
    {lit && <circle cx={10} cy={-198} r={70} fill="#FFF6C8" opacity={0.2} />}
    {[-146, 146].map((wx) => <g key={wx}><circle cx={wx} cy={-30} r={44} fill="#1E1A24" stroke={INK} strokeWidth={5} /><circle cx={wx} cy={-30} r={18} fill="#8A8AA0" /></g>)}
    <rect x={234} y={-86} width={26} height={20} rx={6} fill="#FFF4C8" stroke={INK} strokeWidth={3} />
  </g>
)
// # a city bus (side view) with lit windows and passengers
export const Bus: React.FC<{ x: number; y: number; s?: number; dir?: 1 | -1 }> = ({ x, y, s = 1, dir = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`}>
    <ellipse cx={0} cy={6} rx={480} ry={20} fill="#000" opacity={0.3} />
    <rect x={-470} y={-360} width={940} height={330} rx={34} fill="#E8503E" stroke={INK} strokeWidth={7} /><rect x={-470} y={-120} width={940} height={20} fill="#FFFFFF" opacity={0.85} />
    {Array.from({ length: 6 }, (_, k) => <g key={k}><rect x={-430 + k * 140} y={-320} width={120} height={150} rx={10} fill="#FFE2A8" stroke={INK} strokeWidth={4} />
      {k % 2 === 0 && <g><circle cx={-380 + k * 140} cy={-226} r={22} fill={['#5A3A6A', '#3A5A7A', '#7A4A3A'][k % 3]} /><rect x={-404 + k * 140} y={-206} width={48} height={36} rx={10} fill={['#5A3A6A', '#3A5A7A', '#7A4A3A'][k % 3]} /></g>}</g>)}
    <rect x={330} y={-320} width={110} height={290} rx={8} fill="#FFE2A8" stroke={INK} strokeWidth={4} /><path d="M385 -320 V-30" stroke={INK} strokeWidth={4} />
    <rect x={-440} y={-352} width={260} height={30} rx={6} fill="#1E1626" /><g transform={`translate(-310 -328) scale(${dir} 1)`}><text x={0} y={0} textAnchor="middle" fill={NEON.amber} style={BB(28, 3)}>12  CENTRAL</text></g>{/* # un-mirror the sign when the bus faces left */}
    {[-300, 300].map((wx) => <g key={wx}><circle cx={wx} cy={-30} r={50} fill="#1E1A24" stroke={INK} strokeWidth={5} /><circle cx={wx} cy={-30} r={20} fill="#8A8AA0" /></g>)}
  </g>
)
// # a bus shelter with a bench, roof and an ad panel
export const Shelter: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-300} y={-620} width={600} height={30} rx={8} fill="#3A3A4E" stroke={INK} strokeWidth={5} />
    <rect x={-290} y={-590} width={580} height={560} fill="#BFE2F2" opacity={0.25} stroke="#8AA4B8" strokeWidth={4} />
    {[-290, 290].map((px) => <rect key={px} x={px - 8} y={-600} width={16} height={600} fill="#3A3A4E" stroke={INK} strokeWidth={3} />)}
    <rect x={150} y={-560} width={130} height={260} fill="#FFE2A8" stroke={INK} strokeWidth={4} /><circle cx={215} cy={-460} r={40} fill="#FF7A9A" /><rect x={170} y={-380} width={90} height={14} fill="#5A3A6A" />
    <rect x={-240} y={-200} width={360} height={24} rx={6} fill="#8A5A3A" stroke={INK} strokeWidth={4} /><rect x={-220} y={-176} width={14} height={176} fill="#3A3A4E" /><rect x={90} y={-176} width={14} height={176} fill="#3A3A4E" />
    <rect x={-280} y={-680} width={140} height={60} rx={8} fill="#2E9A7A" stroke={INK} strokeWidth={4} /><text x={-210} y={-636} textAnchor="middle" fill="#FFFFFF" style={BB(40, 4)}>BUS</text>
  </g>
)

// # PHONE — a big hand-held phone with a generic ride app. screen: 'map' | 'price' | 'route' | 'arriving' | 'driver'
export type PhoneProps = { x: number; y: number; s?: number; r?: number; screen: 'home' | 'map' | 'price' | 'route' | 'arriving' | 'driver'; price?: number; usual?: number; heat?: number; car?: number; eta?: string; held?: boolean }
export const Phone: React.FC<PhoneProps> = ({ x, y, s = 1, r = 0, screen, price = 0, usual = 14, heat = 0, car = 0, eta = '4 MIN', held = false }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-190} y={-380} width={380} height={760} rx={56} fill="#1E1A24" stroke={INK} strokeWidth={8} />
    <rect x={-170} y={-356} width={340} height={712} rx={40} fill="#F6F4FA" />
    <rect x={-50} y={-346} width={100} height={22} rx={11} fill="#1E1A24" />
    <g>
      {screen === 'home' && <g>
        <Grad id="ph-home" top="#7A5AA8" bottom="#E88AA8" x={-170} y={-356} w={340} h={712} />
        {Array.from({ length: 12 }, (_, k) => <rect key={k} x={-140 + (k % 4) * 76} y={-260 + Math.floor(k / 4) * 96} width={56} height={56} rx={16} fill={k === 5 ? INK : ['#FFD06A', '#5AD0E8', '#FF8A7A', '#8AE88A'][k % 4]} stroke="#FFFFFF" strokeWidth={k === 5 ? 4 : 0} />)}
        <g transform="translate(-26 -102)"><rect x={-28} y={-28} width={56} height={56} rx={16} fill={INK} /><path d="M-14 -4 h28 v12 h-28 Z M-10 8 a4 4 0 1 0 0.1 0 M10 8 a4 4 0 1 0 0.1 0" fill={TEAL} /></g>
        <text x={0} y={-300} textAnchor="middle" fill="#FFFFFF" style={IN(40, 800)}>9:47</text>
      </g>}
      {(screen === 'map' || screen === 'route' || screen === 'arriving' || screen === 'driver' || screen === 'price') && <MapTiles w={340} h={712} x={-170} y={-356} heat={heat} />}
      {screen === 'price' && <g><path d="M-90 60 Q-60 -80 30 -120 T90 -290" stroke={TEAL} strokeWidth={14} fill="none" strokeLinecap="round" /><circle cx={-90} cy={60} r={20} fill={INK} /><rect x={74} y={-310} width={32} height={32} fill={INK} />{[[-110, -200], [60, -10], [-20, -280]].map(([cx, cy], k) => <g key={k} transform={`translate(${cx} ${cy})`}><rect x={-22} y={-13} width={44} height={26} rx={7} fill={INK} /></g>)}<rect x={-160} y={-340} width={320} height={64} rx={20} fill="#FFFFFF" stroke="#D8D2E4" strokeWidth={3} /><circle cx={-130} cy={-308} r={10} fill={TEAL} /><text x={-110} y={-298} fill={INK} style={IN(24, 700)}>Home</text></g>}
      {screen === 'route' && <g><path d="M-90 220 Q-60 40 40 0 T90 -220" stroke={TEAL} strokeWidth={14} fill="none" strokeLinecap="round" /><circle cx={-90} cy={220} r={20} fill={INK} /><rect x={74} y={-240} width={32} height={32} fill={INK} /></g>}
      {screen === 'arriving' && <g><path d="M-120 -200 Q-40 -80 0 60" stroke={TEAL} strokeWidth={12} fill="none" strokeDasharray="22 14" /><g transform={`translate(${lerp(-120, 0, car)} ${lerp(-200, 60, car)})`}><rect x={-30} y={-18} width={60} height={36} rx={10} fill={INK} /><rect x={-20} y={-12} width={40} height={14} rx={4} fill="#9ACAE8" /></g><circle cx={0} cy={80} r={22} fill={TEAL} stroke="#FFFFFF" strokeWidth={6} /></g>}
      {screen === 'driver' && <g>{[[-60, -140], [70, -40], [-40, 120]].map(([px, py], k) => <g key={k} transform={`translate(${px} ${py})`}><rect x={-26} y={-16} width={52} height={32} rx={8} fill={INK} /></g>)}</g>}
      {(screen === 'price' || screen === 'route' || screen === 'arriving') && <g>
        <rect x={-170} y={130} width={340} height={226} rx={30} fill="#FFFFFF" stroke="#D8D2E4" strokeWidth={3} /><rect x={-40} y={144} width={80} height={8} rx={4} fill="#D8D2E4" />
        {screen === 'arriving' ? <g><text x={-140} y={230} fill={INK} style={IN(38, 800)}>Driver arriving</text><text x={-140} y={290} fill={TEAL} style={BB(70, 2)}>{eta}</text></g> : <g>
          <g transform="translate(-120 220)"><rect x={-30} y={-20} width={60} height={40} rx={10} fill={INK} /><rect x={-20} y={-14} width={40} height={14} rx={4} fill="#9ACAE8" /></g>
          <text x={-70} y={214} fill={INK} style={IN(32, 800)}>Ride</text><text x={-70} y={246} fill="#8A84A0" style={IN(22, 600)}>Same route</text>
          {price > 0 && <g><text x={150} y={240} textAnchor="end" fill={price > usual ? RED : INK} style={BB(86, 1)}>${Math.round(price)}</text>
            {price > usual + 0.5 && <g><text x={150} y={176} textAnchor="end" fill="#8A84A0" style={BB(40, 1)}>${usual}</text><path d={`M${150 - 62} 162 l66 0`} stroke="#8A84A0" strokeWidth={4} /><path d="M-150 296 h300" stroke="none" /></g>}</g>}
          <rect x={-150} y={276} width={300} height={62} rx={31} fill={TEAL} /><text x={0} y={320} textAnchor="middle" fill="#FFFFFF" style={IN(30, 800)}>Confirm ride</text>
        </g>}
      </g>}
    </g>
    <rect x={-170} y={-356} width={340} height={712} rx={40} fill="none" stroke="#FFFFFF" strokeWidth={3} opacity={0.4} />
    <path d="M-150 -330 L-60 -330 L-150 -100 Z" fill="#FFFFFF" opacity={0.08} />
    {held && <g>{[120, 180, 240].map((fy) => <rect key={fy} x={168} y={fy} width={52} height={40} rx={20} fill="#1E2F55" stroke="#15213F" strokeWidth={3} />)}<rect x={-232} y={150} width={60} height={44} rx={22} fill="#1E2F55" stroke="#15213F" strokeWidth={3} transform="rotate(-20 -200 172)" /></g>}
  </g>
)
// # map tiles for the app: blocks, roads, a river; heat 0..1 tints a central zone orange→red (the surge area)
export const MapTiles: React.FC<{ x: number; y: number; w: number; h: number; heat?: number; cx?: number; cy?: number; rad?: number }> = ({ x, y, w, h, heat = 0, cx, cy, rad }) => {
  const hc = heat < 0.5 ? `rgba(255,170,60,${0.2 + heat})` : `rgba(240,${Math.round(lerp(140, 50, (heat - 0.5) * 2))},50,${0.5 + heat * 0.25})`
  const cols = Math.ceil(w / 90), rows = Math.ceil(h / 90)
  return <g><defs><clipPath id={`mt${x}${y}${w}`}><rect x={x} y={y} width={w} height={h} rx={40} /></clipPath></defs><g clipPath={`url(#mt${x}${y}${w})`}>
    <rect x={x} y={y} width={w} height={h} fill="#EEEAF2" />
    {Array.from({ length: cols * rows }, (_, k) => { const i = k % cols, j = Math.floor(k / cols)
      return <rect key={k} x={x + i * 90 + 12} y={y + j * 90 + 12} width={66} height={66} rx={8} fill={(i * 3 + j * 5) % 7 === 0 ? '#C8E8C0' : '#DCD8E6'} /> })}
    <path d={`M${x} ${y + h * 0.7} Q${x + w * 0.4} ${y + h * 0.6} ${x + w} ${y + h * 0.78}`} stroke="#A8D4F2" strokeWidth={34} fill="none" />
    <path d={`M${x + w * 0.5} ${y} V${y + h}`} stroke="#FFFFFF" strokeWidth={14} /><path d={`M${x} ${y + h * 0.35} H${x + w}`} stroke="#FFFFFF" strokeWidth={14} />
    {heat > 0 && <g><circle cx={cx ?? x + w * 0.52} cy={cy ?? y + h * 0.36} r={(rad ?? w * 0.42) * (0.7 + 0.3 * clamp01(heat * 2))} fill={hc} /><circle cx={cx ?? x + w * 0.52} cy={cy ?? y + h * 0.36} r={(rad ?? w * 0.42) * 0.55} fill={hc} /></g>}
  </g></g>
}

// # hex-grid city surge map (the DRIVER's view): hexes; `hot` lists [col,row,heat 0..1]
export const HexMap: React.FC<{ x: number; y: number; cols: number; rows: number; r?: number; hot: (c: number, r: number) => number }> = ({ x, y, cols, rows, r = 58, hot }) => {
  const hw = r * Math.sqrt(3)
  return <g>{Array.from({ length: cols * rows }, (_, k) => { const c = k % cols, rr = Math.floor(k / cols), cx = x + c * hw + (rr % 2) * hw / 2, cy = y + rr * r * 1.5
    const t = clamp01(hot(c, rr))
    const fill = t <= 0.01 ? '#E4E0EC' : t < 0.5 ? `rgb(255,${Math.round(lerp(220, 150, t * 2))},${Math.round(lerp(170, 60, t * 2))})` : `rgb(${Math.round(lerp(255, 225, (t - 0.5) * 2))},${Math.round(lerp(150, 50, (t - 0.5) * 2))},${Math.round(lerp(60, 50, (t - 0.5) * 2))})`
    const pts = Array.from({ length: 6 }, (_, i) => { const a = Math.PI / 6 + (i * Math.PI) / 3; return `${cx + (r - 3) * Math.cos(a)},${cy + (r - 3) * Math.sin(a)}` }).join(' ')
    return <polygon key={k} points={pts} fill={fill} stroke="#FFFFFF" strokeWidth={4} opacity={0.92} /> })}</g>
}

// # NEW YORK skyline (generic towers, a spire, a bridge, water towers) — dusky rain palette
export const NYSkyline: React.FC<{ y: number; c?: string; win?: string }> = ({ y, c = '#4A3A62', win = '#FFD88A' }) => (
  <g>
    {[[20, 380, 120], [140, 520, 110], [250, 430, 130], [380, 760, 120], [500, 600, 140], [640, 480, 120], [760, 680, 110], [870, 420, 130], [990, 560, 100]].map(([x, h, w], k) => <g key={k}>
      <rect x={x} y={y - h} width={w} height={h} fill={k % 2 ? c : '#55426E'} stroke={INK} strokeWidth={4} />
      {Array.from({ length: Math.floor(h / 50) }, (_, r) => [0, 1, 2].map((cc) => ((k + r * 2 + cc) % 4 ? <rect key={`${r}${cc}`} x={x + 14 + cc * (w / 3 - 4)} y={y - h + 20 + r * 50} width={w / 3 - 22} height={22} fill={win} opacity={0.7} /> : null)))}
      {k === 3 && <g><path d={`M${x} ${y - h} L${x + 60} ${y - h - 120} L${x + w} ${y - h} Z`} fill="#6A5A82" stroke={INK} strokeWidth={4} /><rect x={x + 56} y={y - h - 240} width={8} height={130} fill="#8A7AA2" /></g>}
      {k === 5 && <g><rect x={x + 30} y={y - h - 60} width={44} height={50} fill="#8A5A3A" stroke={INK} strokeWidth={3} /><path d={`M${x + 26} ${y - h - 60} L${x + 52} ${y - h - 84} L${x + 78} ${y - h - 60} Z`} fill="#6A4A2A" stroke={INK} strokeWidth={3} /></g>}</g>)}
  </g>
)
// # TORONTO skyline: the tall needle tower with its pod, lake-front towers — soft morning palette
export const TOSkyline: React.FC<{ y: number }> = ({ y }) => (
  <g>
    <g transform={`translate(380 ${y})`}><path d="M-26 0 L-8 -820 L8 -820 L26 0 Z" fill="#B8B4C8" stroke={INK} strokeWidth={5} /><ellipse cx={0} cy={-620} rx={64} ry={30} fill="#9A96B0" stroke={INK} strokeWidth={5} /><rect x={-60} y={-640} width={120} height={20} fill="#FFE2A8" opacity={0.8} /><rect x={-3} y={-1000} width={6} height={190} fill="#8A86A0" /><ellipse cx={0} cy={-800} rx={22} ry={12} fill="#9A96B0" stroke={INK} strokeWidth={3} /></g>
    {[[0, 300, 140], [150, 420, 110], [500, 520, 130], [640, 380, 120], [770, 600, 120], [900, 440, 180]].map(([x, h, w], k) => <g key={k}><rect x={x} y={y - h} width={w} height={h} fill={k % 2 ? '#8A92B0' : '#9AA2BE'} stroke={INK} strokeWidth={4} />
      {Array.from({ length: Math.floor(h / 46) }, (_, r) => <rect key={r} x={x + 12} y={y - h + 18 + r * 46} width={w - 24} height={14} fill="#DCE4F2" opacity={0.7} />)}</g>)}
  </g>
)
// # an amber living room for the driver at home: window with rain, sofa, lamp, plant, framed photos, a coat hook with keys
export const DriverRoom: React.FC<{ id: string; floorY?: number }> = ({ id, floorY = 1420 }) => (
  <g><Grad id={id} top="#E8A86A" bottom="#F2C88E" h={floorY} />
    {Array.from({ length: 12 }, (_, k) => <rect key={k} x={k * 92} y={0} width={4} height={floorY} fill="#D89A5E" opacity={0.6} />)}
    <g transform="translate(560 300)"><rect x={-260} y={0} width={520} height={560} fill="#4A2E6A" stroke={INK} strokeWidth={10} />
      <rect x={-250} y={10} width={500} height={540} fill="#3A2852" /><NYWindowCity />
      <path d="M0 0 V560 M-260 280 H260" stroke={INK} strokeWidth={8} />
      {Array.from({ length: 40 }, (_, k) => <path key={k} d={`M${-240 + ((k * 97) % 480)} ${20 + ((k * 61) % 520)} l-5 22`} stroke="#C8D8FF" strokeWidth={3} opacity={0.7} />)}
      <path d="M-300 -30 Q-220 280 -300 600 L-330 600 L-330 -30 Z" fill="#C8503A" stroke={INK} strokeWidth={5} /><path d="M300 -30 Q220 280 300 600 L330 600 L330 -30 Z" fill="#C8503A" stroke={INK} strokeWidth={5} />
      <rect x={-340} y={-50} width={680} height={24} rx={12} fill="#7A4A2A" stroke={INK} strokeWidth={4} /></g>
    {[[150, 380, '#FFE0B0'], [150, 600, '#B8E0F2']].map(([fx, fy, art], k) => <g key={k}><rect x={(fx as number) - 70} y={fy as number} width={140} height={170} fill="#8A5A3A" stroke={INK} strokeWidth={5} /><rect x={(fx as number) - 54} y={(fy as number) + 16} width={108} height={138} fill={art as string} /><circle cx={fx as number} cy={(fy as number) + 70} r={26} fill="#E8735A" opacity={0.7} /></g>)}
    <g transform="translate(960 700)"><rect x={-60} y={-8} width={120} height={14} rx={7} fill="#7A4A2A" stroke={INK} strokeWidth={4} />{[-36, 0, 36].map((hx) => <path key={hx} d={`M${hx} 6 v30 q0 14 12 14`} stroke={INK} strokeWidth={6} fill="none" />)}</g>
    <rect x={0} y={floorY} width={SW} height={SH - floorY} fill="#9A5A3A" />{Array.from({ length: 8 }, (_, k) => <rect key={k} x={0} y={floorY + 20 + k * k * 9} width={SW} height={4} fill="#86492E" />)}
    <ellipse cx={540} cy={floorY + 220} rx={460} ry={90} fill="#E8C86A" stroke={INK} strokeWidth={5} /><ellipse cx={540} cy={floorY + 220} rx={360} ry={60} fill="#D8504A" opacity={0.7} />
    <g transform={`translate(110 ${floorY})`}><rect x={-12} y={-560} width={24} height={560} fill="#4A3A2A" /><path d="M-80 -560 L80 -560 L50 -680 L-50 -680 Z" fill="#FFE6A0" stroke={INK} strokeWidth={5} /><circle cx={0} cy={-540} r={200} fill="#FFE6A0" opacity={0.16} /></g>
    <g transform={`translate(990 ${floorY})`}><rect x={-46} y={-90} width={92} height={90} fill="#C8643A" stroke={INK} strokeWidth={4} />{[-50, -20, 10, 40].map((lx, k) => <ellipse key={lx} cx={lx * 0.6} cy={-150 - k * 30} rx={26} ry={60} fill={k % 2 ? '#3E9A5A' : '#4EB06A'} stroke={INK} strokeWidth={3} transform={`rotate(${lx / 2} ${lx * 0.6} ${-150 - k * 30})`} />)}</g>
  </g>
)
const NYWindowCity = () => <g>{Array.from({ length: 9 }, (_, k) => <rect key={k} x={-250 + k * 56} y={330 - ((k * 61) % 160)} width={50} height={220 + ((k * 61) % 160)} fill="#2A1E3E" />)}
  {Array.from({ length: 30 }, (_, k) => <rect key={`w${k}`} x={-240 + ((k * 53) % 480)} y={360 + ((k * 37) % 170)} width={10} height={14} fill="#FFD88A" opacity={0.7} />)}</g>
// # a sofa (side-on, front view)
export const Sofa: React.FC<{ x: number; y: number; s?: number; c?: [string, string] }> = ({ x, y, s = 1, c = ['#3E8A9A', '#2E6A78'] }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-330} y={-300} width={660} height={190} rx={40} fill={c[1]} stroke={INK} strokeWidth={6} />
    <rect x={-300} y={-150} width={600} height={110} rx={26} fill={c[0]} stroke={INK} strokeWidth={6} />
    {[-360, 300].map((ax) => <rect key={ax} x={ax} y={-200} width={60} height={170} rx={26} fill={c[1]} stroke={INK} strokeWidth={6} />)}
    {[-150, 150].map((px) => <rect key={px} x={px - 120} y={-280} width={240} height={150} rx={30} fill={c[0]} stroke={INK} strokeWidth={4} opacity={0.9} />)}
    <rect x={-300} y={-40} width={20} height={40} fill="#4A3A2A" /><rect x={280} y={-40} width={20} height={40} fill="#4A3A2A" />
    <rect x={150} y={-260} width={120} height={100} rx={20} fill="#F2C24A" stroke={INK} strokeWidth={4} transform="rotate(-10 210 -210)" />
  </g>
)
// # a mug of tea with steam (still)
export const Mug: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-30} y={-60} width={60} height={60} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><path d="M30 -46 q24 0 24 18 t-24 18" stroke={INK} strokeWidth={5} fill="none" />
    <path d="M-10 -76 q-10 -14 0 -28 M10 -80 q10 -14 0 -28" stroke="#FFFFFF" strokeWidth={5} fill="none" opacity={0.7} /><rect x={-30} y={-40} width={60} height={12} fill="#E8735A" /></g>
)
// # car keys on a ring
export const Keys: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><circle r={22} fill="none" stroke="#C8C0A0" strokeWidth={7} /><rect x={8} y={14} width={22} height={70} rx={6} fill="#C8C0A0" stroke={INK} strokeWidth={3} transform="rotate(-20)" /><rect x={-40} y={6} width={50} height={66} rx={16} fill="#2A2A30" stroke={INK} strokeWidth={3} transform="rotate(20)" /><circle cx={-6} cy={46} r={7} fill={RED} /></g>
)
// # a stopwatch: t 0..1 sweeps the hand; label shown underneath via the shot
export const Stopwatch: React.FC<{ x: number; y: number; s?: number; t: number; c?: string }> = ({ x, y, s = 1, t, c = TEAL }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-26} y={-250} width={52} height={50} rx={10} fill="#8A8AA0" stroke={INK} strokeWidth={5} /><rect x={-60} y={-276} width={120} height={34} rx={14} fill="#8A8AA0" stroke={INK} strokeWidth={5} />
    <circle r={210} fill="#FFFFFF" stroke={INK} strokeWidth={10} /><circle r={186} fill="none" stroke="#E4E0EC" strokeWidth={4} />
    <path d={`M0 0 L0 -180 A180 180 0 ${t > 0.5 ? 1 : 0} 1 ${180 * Math.sin(t * Math.PI * 2)} ${-180 * Math.cos(t * Math.PI * 2)} Z`} fill={c} opacity={0.3} />
    {Array.from({ length: 12 }, (_, k) => <rect key={k} x={-5} y={-196} width={10} height={k % 3 ? 18 : 30} fill={INK} transform={`rotate(${k * 30})`} />)}
    <rect x={-7} y={-170} width={14} height={180} rx={7} fill={RED} transform={`rotate(${t * 360})`} /><circle r={16} fill={INK} /></g>
)
// # a wall clock with minute hand position m (minutes, 0..60)
export const Clock: React.FC<{ x: number; y: number; s?: number; m: number; h?: number }> = ({ x, y, s = 1, m, h = 9.7 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={110} fill="#FFFFFF" stroke={INK} strokeWidth={8} />{Array.from({ length: 12 }, (_, k) => <rect key={k} x={-4} y={-100} width={8} height={18} fill={INK} transform={`rotate(${k * 30})`} />)}
    <rect x={-6} y={-60} width={12} height={66} rx={6} fill={INK} transform={`rotate(${h * 30})`} /><rect x={-4} y={-90} width={8} height={96} rx={4} fill={RED} transform={`rotate(${m * 6})`} /><circle r={10} fill={INK} /></g>
)
// # a little rider figure holding up a glowing phone (for request stacks / crowds)
export const Asker: React.FC<{ x: number; y: number; s?: number; c?: string; glow?: number }> = ({ x, y, s = 1, c = '#7A5A9A', glow = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><circle cx={0} cy={-150} r={30} fill={c} stroke={INK} strokeWidth={4} /><rect x={-34} y={-116} width={68} height={116} rx={26} fill={c} stroke={INK} strokeWidth={4} />
    <path d="M24 -96 L58 -150" stroke={c} strokeWidth={18} strokeLinecap="round" /><rect x={48} y={-196} width={30} height={48} rx={6} fill={glow > 0.5 ? '#9AF2E8' : '#5A5A70'} stroke={INK} strokeWidth={3} />
    {glow > 0.5 && <circle cx={63} cy={-172} r={46} fill="#9AF2E8" opacity={0.25 * glow} />}</g>
)
// # a big price tag on a string
export const PriceTag: React.FC<{ x: number; y: number; s?: number; r?: number; text: string; c?: string; ink?: string }> = ({ x, y, s = 1, r = 0, text, c = '#FFFFFF', ink = INK }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M0 -150 V-80" stroke={INK} strokeWidth={5} />
    <path d="M-110 -80 H70 L130 0 L70 80 H-110 Z" fill={c} stroke={INK} strokeWidth={7} strokeLinejoin="round" /><circle cx={70} cy={0} r={14} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
    <text x={-30} y={34} textAnchor="middle" fill={ink} style={BB(100, 1)}>{text}</text></g>
)
// # a taxi meter close-up: a fixed fare and a sun + cloud sticker showing the same price
export const Meter: React.FC<{ x: number; y: number; s?: number; fare: string }> = ({ x, y, s = 1, fare }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-300} y={-170} width={600} height={340} rx={30} fill="#2A2A34" stroke={INK} strokeWidth={8} />
    <rect x={-260} y={-130} width={520} height={160} rx={14} fill="#1A1E16" stroke="#4A4A54" strokeWidth={4} /><text x={230} y={0} textAnchor="end" fill="#FF6A4A" style={BB(150, 6)}>{fare}</text>
    {[-180, -60, 60, 180].map((bx, k) => <rect key={bx} x={bx - 46} y={66} width={92} height={60} rx={12} fill={['#E8503E', '#4A4A54', '#4A4A54', '#2EB06A'][k]} stroke={INK} strokeWidth={4} />)}</g>
)
// # a rope for the tug of war, sagging between two x positions; knot marker at m (0..1)
export const Rope: React.FC<{ x0: number; x1: number; y: number; m: number }> = ({ x0, x1, y, m }) => (
  <g><path d={`M${x0} ${y} Q${(x0 + x1) / 2} ${y + 40} ${x1} ${y}`} stroke="#C89A5A" strokeWidth={22} fill="none" strokeLinecap="round" /><path d={`M${x0} ${y} Q${(x0 + x1) / 2} ${y + 40} ${x1} ${y}`} stroke="#8A6A3A" strokeWidth={6} fill="none" strokeDasharray="18 22" />
    <rect x={lerp(x0, x1, m) - 14} y={y + 4} width={28} height={50} fill={RED} stroke={INK} strokeWidth={4} /></g>
)

// ============================================================ v2 sets (2026-12-03) — more distinct places, denser detail
// # BUSY CORNER — a crossing: zebra stripes, traffic lights (red), a subway entrance, a big billboard, tall corner block, signal posts
export const BusyCorner: React.FC<{ id: string; rain?: number; y?: number }> = ({ id, rain = 1, y = 1240 }) => (
  <g>
    <NightSky id={id} h={y - 200} clouds={rain} />
    <rect x={560} y={140} width={520} height={y - 140} fill="#5A3E6A" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 12 }, (_, r) => Array.from({ length: 5 }, (_, cc) => <rect key={`${r}${cc}`} x={590 + cc * 96} y={170 + r * 82} width={62} height={52} fill={(r * 5 + cc) % 4 ? '#FFD88A' : '#4A3A5A'} stroke={INK} strokeWidth={3} />))}
    <g transform="translate(40 220)"><rect x={0} y={0} width={480} height={300} rx={14} fill="#1E1626" stroke={INK} strokeWidth={6} /><rect x={14} y={14} width={452} height={272} rx={8} fill="#FF7AA8" />
      <circle cx={140} cy={150} r={90} fill="#FFE07A" stroke={INK} strokeWidth={5} /><path d="M100 140 q40 60 80 0" stroke={INK} strokeWidth={8} fill="none" /><circle cx={110} cy={120} r={10} fill={INK} /><circle cx={170} cy={120} r={10} fill={INK} />
      <text x={330} y={140} textAnchor="middle" fill="#FFFFFF" style={BB(70, 4)}>FRESH</text><text x={330} y={210} textAnchor="middle" fill="#FFFFFF" style={BB(70, 4)}>JUICE</text>
      <rect x={60} y={300} width={16} height={y - 520} fill="#2E2A3A" /><rect x={404} y={300} width={16} height={y - 520} fill="#2E2A3A" /></g>
    <rect x={0} y={y - 300} width={560} height={300} fill="#4A3E5E" stroke={INK} strokeWidth={5} />{[0, 1, 2, 3].map((k) => <rect key={k} x={30 + k * 130} y={y - 260} width={100} height={130} fill="#FFE2A8" stroke={INK} strokeWidth={4} />)}
    <g transform={`translate(860 ${y})`}><rect x={-170} y={-150} width={340} height={150} fill="#2E5A4A" stroke={INK} strokeWidth={5} /><rect x={-150} y={-190} width={300} height={50} rx={8} fill="#2EB06A" stroke={INK} strokeWidth={4} /><text y={-152} textAnchor="middle" fill="#FFFFFF" style={BB(40, 6)}>SUBWAY</text>
      {[0, 1, 2, 3].map((k) => <rect key={k} x={-120} y={-120 + k * 30} width={240} height={10} fill="#1E3A30" />)}<rect x={-130} y={-150} width={10} height={150} fill="#8AE8B8" /><rect x={120} y={-150} width={10} height={150} fill="#8AE8B8" /></g>
    <rect x={0} y={y} width={SW} height={120} fill="#5A5068" /><rect x={0} y={y + 106} width={SW} height={14} fill="#8A80A0" stroke={INK} strokeWidth={3} />
    <WetRoad y={y + 120} lights={[[240, RED], [520, NEON.amber], [800, NEON.teal]]} lanes={false} />
    {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${60 + k * 130} ${y + 210} L${20 + k * 140} ${SH - 40} L${110 + k * 140} ${SH - 40} L${130 + k * 130} ${y + 210} Z`} fill="#EEE8F4" opacity={0.75} />)}
    {[[70, false], [1010, true]].map(([x, fl], k) => <g key={k} transform={`translate(${x} ${y + 110}) scale(${fl ? -1 : 1} 1)`}><rect x={-8} y={-560} width={16} height={560} fill="#2E2A3A" stroke={INK} strokeWidth={3} />
      <rect x={-34} y={-560} width={68} height={170} rx={12} fill="#1E1A24" stroke={INK} strokeWidth={4} /><circle cx={0} cy={-520} r={20} fill={RED} /><circle cx={0} cy={-475} r={20} fill="#4A3A2A" /><circle cx={0} cy={-430} r={20} fill="#2A4A2A" /><circle cx={0} cy={-520} r={60} fill={RED} opacity={0.2} />
      <rect x={14} y={-330} width={60} height={70} rx={8} fill="#1E1A24" stroke={INK} strokeWidth={3} /><rect x={30} y={-316} width={28} height={40} rx={4} fill="#FF6A3A" /></g>)}
  </g>
)
// # BROWNSTONES — a New York side street: stoops with railings, fire escapes, bay windows, trees in pits, a water tower on the roofline
export const Brownstones: React.FC<{ id: string; y?: number }> = ({ id, y = 1260 }) => (
  <g>
    <NightSky id={id} h={600} clouds={1} />
    <NYSkyline y={560} c="#4A3A62" />
    {[0, 1, 2, 3].map((k) => { const x = k * 270, col = ['#8A4A3A', '#7A3E34', '#94563E', '#82463A'][k]
      return <g key={k}><rect x={x} y={300} width={270} height={y - 300} fill={col} stroke={INK} strokeWidth={6} /><rect x={x} y={286} width={270} height={30} fill="#5A2E26" stroke={INK} strokeWidth={4} />
        {Array.from({ length: 10 }, (_, r) => <rect key={r} x={x + 4} y={330 + r * 90} width={262} height={3} fill="#6A342A" opacity={0.6} />)}
        {[0, 1, 2].map((r) => [0, 1].map((cc) => <g key={`${r}${cc}`}><rect x={x + 36 + cc * 120} y={360 + r * 210} width={80} height={130} fill={(k + r + cc) % 3 ? '#FFD88A' : '#3A2A3A'} stroke={INK} strokeWidth={4} /><rect x={x + 28 + cc * 120} y={350 + r * 210} width={96} height={14} fill="#E8D8C0" /><rect x={x + 30 + cc * 120} y={490 + r * 210} width={92} height={10} fill="#E8D8C0" /></g>))}
        <g stroke="#2A2026" strokeWidth={5} fill="none"><path d={`M${x + 20} ${560} h230 M${x + 20} ${770} h230`} /><path d={`M${x + 20} ${560} v40 h230 v-40 M${x + 20} ${770} v40 h230 v-40`} />{[0, 1, 2, 3, 4, 5].map((j) => <path key={j} d={`M${x + 30 + j * 44} 560 v40 M${x + 30 + j * 44} 770 v40`} />)}<path d={`M${x + 60} 600 L${x + 200} 770`} /></g>
        <path d={`M${x + 70} ${y} L${x + 70} ${y - 150} L${x + 200} ${y - 150} L${x + 200} ${y}`} fill="#C8B8A0" stroke={INK} strokeWidth={4} />{[0, 1, 2, 3, 4].map((j) => <rect key={j} x={x + 70} y={y - 150 + j * 30} width={130 + j * 0} height={6} fill="#A89880" />)}
        <rect x={x + 100} y={y - 300} width={70} height={150} fill="#3A2028" stroke={INK} strokeWidth={4} /><rect x={x + 108} y={y - 292} width={54} height={60} fill="#FFE2A8" opacity={0.8} />
        <path d={`M${x + 60} ${y - 150} L${x + 30} ${y} M${x + 210} ${y - 150} L${x + 240} ${y}`} stroke={INK} strokeWidth={6} /></g> })}
    <rect x={0} y={y} width={SW} height={110} fill="#5A5068" /><rect x={0} y={y + 96} width={SW} height={14} fill="#8A80A0" stroke={INK} strokeWidth={3} />
    {[140, 680].map((tx) => <g key={tx}><rect x={tx - 40} y={y + 50} width={80} height={20} fill="#3A2A1E" /><rect x={tx - 10} y={y - 260} width={20} height={310} fill="#5A3A2A" stroke={INK} strokeWidth={3} /><circle cx={tx} cy={y - 330} r={130} fill="#3E6A4A" stroke={INK} strokeWidth={5} /><circle cx={tx - 50} cy={y - 380} r={60} fill="#4E8A5A" opacity={0.8} /></g>)}
    <WetRoad y={y + 110} lights={[[360, '#FFD88A'], [900, NEON.amber]]} />
  </g>
)
// # STATION — a train-station front with a big clock, arched entrance, a taxi rank sign + shelter rail along the kerb
export const Station: React.FC<{ id: string; y?: number; m?: number }> = ({ id, y = 1240, m = 50 }) => (
  <g>
    <NightSky id={id} h={700} clouds={1} />
    <rect x={0} y={260} width={SW} height={y - 260} fill="#B8A07A" stroke={INK} strokeWidth={6} />{Array.from({ length: 14 }, (_, r) => <rect key={r} x={0} y={280 + r * 70} width={SW} height={3} fill="#9A8460" />)}
    <path d="M-20 260 L540 120 L1100 260 Z" fill="#8A6A4A" stroke={INK} strokeWidth={6} />
    <g transform="translate(540 300)"><Clock x={0} y={0} s={0.9} m={m} /></g>
    {[180, 540, 900].map((ax) => <g key={ax}><path d={`M${ax - 130} ${y} V${y - 400} Q${ax} ${y - 560} ${ax + 130} ${y - 400} V${y} Z`} fill="#FFE2A8" stroke={INK} strokeWidth={6} /><path d={`M${ax - 130} ${y - 400} Q${ax} ${y - 560} ${ax + 130} ${y - 400}`} stroke="#8A6A4A" strokeWidth={14} fill="none" />
      {[-60, 0, 60].map((dx) => <path key={dx} d={`M${ax + dx} ${y} V${y - 440}`} stroke="#C8A878" strokeWidth={6} />)}<Crowd n={3} x0={ax - 110} x1={ax + 110} y={y} s={0.45} colors={['#6A4A5A', '#4A5A6A', '#5A4A3A']} o={0.6} /></g>)}
    <rect x={0} y={y - 650} width={SW} height={40} fill="#8A6A4A" /><text x={540} y={y - 618} textAnchor="middle" fill="#FFF2D0" style={BB(40, 16)}>CENTRAL STATION</text>
    <rect x={0} y={y} width={SW} height={120} fill="#5A5068" /><rect x={0} y={y + 106} width={SW} height={14} fill="#8A80A0" stroke={INK} strokeWidth={3} />
    {Array.from({ length: 12 }, (_, k) => <rect key={k} x={k * 95 + 20} y={y + 20} width={10} height={80} fill="#C8C2D8" />)}<rect x={0} y={y + 20} width={SW} height={10} fill="#C8C2D8" />
    <WetRoad y={y + 120} lights={[[300, '#FFE2A8'], [780, '#FFE2A8']]} />
  </g>
)
// # QUIET STREET — two blocks away: low terraced houses, hedges, a single lamp, a parked bike, calm blue-violet light, few lit windows
export const QuietStreet: React.FC<{ id: string; y?: number }> = ({ id, y = 1260 }) => (
  <g>
    <NightSky id={id} h={y - 300} clouds={0.7} />
    {[0, 1, 2, 3, 4].map((k) => { const x = k * 216, col = ['#6A7AA8', '#7A6AA0', '#5E86A0', '#7A72A8', '#6A80A0'][k]
      return <g key={k}><rect x={x} y={y - 560} width={216} height={560} fill={col} stroke={INK} strokeWidth={5} /><path d={`M${x - 6} ${y - 560} L${x + 108} ${y - 680} L${x + 222} ${y - 560} Z`} fill="#4A4A6A" stroke={INK} strokeWidth={5} />
        <rect x={x + 30} y={y - 480} width={64} height={90} fill={k % 2 ? '#FFD88A' : '#3A3A5A'} stroke={INK} strokeWidth={4} /><rect x={x + 122} y={y - 480} width={64} height={90} fill={k === 2 ? '#FFD88A' : '#3A3A5A'} stroke={INK} strokeWidth={4} />
        <rect x={x + 76} y={y - 230} width={64} height={230} fill="#3A2A3A" stroke={INK} strokeWidth={4} /><circle cx={x + 128} cy={y - 120} r={5} fill="#F2C24A" /><rect x={x + 60} y={y - 250} width={96} height={20} fill="#E8E2F0" opacity={0.6} />
        <ellipse cx={x + 30} cy={y - 30} rx={60} ry={40} fill="#3E6A4A" stroke={INK} strokeWidth={4} /><ellipse cx={x + 190} cy={y - 30} rx={50} ry={36} fill="#4E7A5A" stroke={INK} strokeWidth={4} /></g> })}
    <rect x={0} y={y} width={SW} height={110} fill="#5A5A70" /><rect x={0} y={y + 96} width={SW} height={14} fill="#8A8AA0" stroke={INK} strokeWidth={3} />
    <Lamp x={880} y={y + 20} h={760} flip />
    <g transform={`translate(260 ${y + 80})`} stroke={INK} strokeWidth={6} fill="none"><circle cx={-50} cy={-40} r={40} /><circle cx={60} cy={-40} r={40} /><path d="M-50 -40 L0 -100 L50 -100 L60 -40 M0 -100 L14 -40 L-50 -40 M50 -100 L42 -126 M-6 -114 h28" /></g>
    <WetRoad y={y + 110} lights={[[960, WARM]]} />
  </g>
)
// # CAR DASH — inside a ride car at night: windscreen with rain and city bokeh, wipers, dashboard, a phone on a vent mount
export const CarDash: React.FC<{ id: string; children?: React.ReactNode }> = ({ id, children }) => (
  <g>
    <Grad id={id} top="#3A2458" mid="#5A3470" bottom="#2A1E38" h={1100} />
    {Array.from({ length: 14 }, (_, k) => <circle key={k} cx={(k * 197) % 1080} cy={300 + ((k * 331) % 700)} r={40 + ((k * 37) % 70)} fill={[NEON.pink, NEON.teal, NEON.amber, '#FFFFFF', RED][k % 5]} opacity={0.18} />)}
    <Rain amt={0.8} y1={1100} seed={91} />
    <path d="M0 0 H1080 V140 Q540 60 0 140 Z" fill="#1E1A24" /><path d="M0 0 V1150 L120 1100 L60 0 Z M1080 0 V1150 L960 1100 L1020 0 Z" fill="#1E1A24" />
    <path d="M140 1060 L620 520" stroke="#1E1A24" strokeWidth={16} strokeLinecap="round" /><path d="M560 1080 L1000 560" stroke="#1E1A24" strokeWidth={16} strokeLinecap="round" />
    <path d="M0 1060 Q540 960 1080 1060 V1920 H0 Z" fill="#2E2836" stroke={INK} strokeWidth={6} /><path d="M0 1120 Q540 1030 1080 1120" stroke="#4A4256" strokeWidth={10} fill="none" />
    <g transform="translate(240 1480)"><circle r={230} fill="none" stroke="#1E1A24" strokeWidth={46} /><circle r={60} fill="#3A3444" stroke={INK} strokeWidth={5} /><path d="M-230 0 H-60 M60 0 H230" stroke="#1E1A24" strokeWidth={34} /></g>
    <rect x={640} y={1180} width={280} height={60} rx={14} fill="#1E1A24" />{[0, 1, 2, 3, 4].map((k) => <rect key={k} x={656 + k * 52} y={1196} width={40} height={28} rx={6} fill="#3A3444" />)}
    {children}
  </g>
)
// # RESEARCH DESK — a study office at night: window with rainy skyline, bookshelf, desk lamp pool, papers, a laptop with a chart
export const ResearchDesk: React.FC<{ id: string; deskY?: number }> = ({ id, deskY = 1500 }) => (
  <g>
    <Grad id={id} top="#E8D8B8" bottom="#D8C49A" h={deskY} />
    <g transform="translate(60 120)"><rect x={0} y={0} width={420} height={560} fill="#3A2852" stroke={INK} strokeWidth={10} /><g transform="translate(-270 -10) scale(0.5)"><NYSkyline y={1100} /></g>
      <path d="M210 0 V560 M0 280 H420" stroke={INK} strokeWidth={8} />{Array.from({ length: 30 }, (_, k) => <path key={k} d={`M${10 + ((k * 97) % 400)} ${10 + ((k * 61) % 540)} l-4 18`} stroke="#C8D8FF" strokeWidth={3} opacity={0.7} />)}</g>
    <g transform="translate(560 120)">{[0, 1, 2, 3].map((r) => <g key={r}><rect x={0} y={r * 150 + 130} width={480} height={18} fill="#7A5A3A" stroke={INK} strokeWidth={4} />{Array.from({ length: 12 }, (_, k) => <rect key={k} x={6 + k * 39} y={r * 150 + 40 + ((k * 13) % 30)} width={34} height={90 - ((k * 13) % 30)} fill={['#C8503A', '#3A6A8A', '#E8A24A', '#5A8A5A', '#7A5A9A'][(k + r) % 5]} stroke={INK} strokeWidth={3} />)}</g>)}</g>
    <rect x={0} y={deskY} width={SW} height={SH - deskY} fill="#8A5A3A" stroke={INK} strokeWidth={6} /><rect x={0} y={deskY} width={SW} height={24} fill="#A86E44" />
    {[[200, deskY + 120, -8], [330, deskY + 160, 6], [860, deskY + 140, -4]].map(([px, py, r], k) => <g key={k} transform={`translate(${px} ${py}) rotate(${r})`}><rect x={-90} y={-60} width={180} height={120} fill="#FFFDF6" stroke={INK} strokeWidth={4} />{[0, 1, 2, 3].map((j) => <rect key={j} x={-70} y={-40 + j * 22} width={140 - j * 20} height={8} rx={4} fill="#C8C2B8" />)}</g>)}
    <g transform={`translate(960 ${deskY})`}><rect x={-10} y={-300} width={20} height={300} fill="#3A3A44" /><path d="M-90 -300 L90 -300 L50 -380 L-50 -380 Z" fill="#2EB06A" stroke={INK} strokeWidth={5} /><circle cx={0} cy={-200} r={260} fill="#FFE6A0" opacity={0.16} /></g>
  </g>
)
// # a big city map (printed style): streets, a park, the river, blocks — base for surge overlays
export const CityMap: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <g><rect x={x} y={y} width={w} height={h} rx={40} fill="#F2EEE6" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 8 }, (_, i) => Array.from({ length: 12 }, (_, j) => <rect key={`${i}${j}`} x={x + 30 + i * (w - 60) / 8} y={y + 30 + j * (h - 60) / 12} width={(w - 60) / 8 - 16} height={(h - 60) / 12 - 16} rx={6} fill={(i * 7 + j * 3) % 11 === 0 ? '#BFE0B0' : (i + j) % 3 ? '#E0DAD0' : '#D6CFC4'} />))}
    <path d={`M${x} ${y + h * 0.62} Q${x + w * 0.35} ${y + h * 0.55} ${x + w * 0.6} ${y + h * 0.66} T${x + w} ${y + h * 0.6}`} stroke="#A8D4F2" strokeWidth={46} fill="none" />
    <path d={`M${x + w * 0.2} ${y} L${x + w * 0.8} ${y + h}`} stroke="#FFFFFF" strokeWidth={18} /><path d={`M${x} ${y + h * 0.3} H${x + w}`} stroke="#FFFFFF" strokeWidth={18} /><path d={`M${x + w * 0.5} ${y} V${y + h}`} stroke="#FFE6A0" strokeWidth={14} />
  </g>
)
// # a heat blob layer over a map: center + radius + heat (0 none → 1 red)
export const Heat: React.FC<{ id: string; x: number; y: number; r: number; t: number }> = ({ id, x, y, r, t }) => (
  <g opacity={clamp01(t * 1.6)}><Glow id={`${id}a`} x={x} y={y} r={r * 1.5} c={ORANGE} o={0.55} /><Glow id={`${id}b`} x={x} y={y} r={r} c={t > 0.5 ? RED : ORANGE} o={0.4 + 0.5 * clamp01((t - 0.4) * 2)} /></g>
)
