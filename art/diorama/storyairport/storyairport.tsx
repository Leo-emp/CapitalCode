// ============================================================
// STORY SHORT — "Why Your Airport Sandwich Costs 15 Dollars"
// (2026-11-19, job 20261119-1426). Second animated-story Short (spec
// 2026-11-19-capitalcode-story-shorts-design.md): YOU are the hero, our
// HD cast acts every line; we follow your $15 through three stops.
// Palette: terminal sky blue + white + sunny yellow, a fresh colour per
// set (mint security, coral cafe, amber bar, dawn kitchen); one short dark
// beat (the 4 a.m. bedroom, plum not navy).
// Sourced: ACI-NA 2019 (81 min dwell, 12% / 15.4% rent), The Hustle
// ($450–2,000 vs $56 per sq ft, everything through security, badges take
// weeks, knives counted), CBS News (LaGuardia $27 beer, street + 10%,
// 25 refunds), TSA (empty bottle). The $15 price is a story detail.
// ============================================================
import React from 'react'
import { on, span, easeOut, easeInOut, lerp, clamp01 } from '../kit'
import { getPose } from '../../rig/pose'
import { makePiece, type PieceProps } from '../registry'
import {
  act, BigHand, camAt, Cast, Chair, Cone, Crowd, Cup, cut, Diner, DinerTable, Food, FLOOR, Grade, handOf,
  Frame, Passers, Planks, traffic, Wallpaper, HERO_S, LightPool, Pill, Plate, POSE_X, Rays, seatAt, Shot, Soft, Steam, SW, SH, Tag, walking, type At,
} from '../story/kit'
import { Money, Palm, Pendant, Tiles, Wainscot, Wall } from '../storybuffet/storybuffet'
// # the gym Short's sofa (drawn fully behind the sitter, owner-fixed 2026-11-20) for the couch CTA, in this video's colours
import { hipY, SIT, Sofa, sofaAt } from '../storygym/storygym2'
// # the gym Short's front desk as the next-video teaser (it IS the gym video's set)
import { DESK_TOP, FrontDesk } from '../storygym/storygym'

// # dense still texture (the stills gate wants no large flat areas)
const Paper: React.FC<{ h?: number; y?: number; c?: string; kind?: 'diamond' | 'dot' | 'leaf'; o?: number }> = ({ h = 1330, y = 0, c = '#FFFFFF', kind = 'diamond', o = 0.3 }) => <Wallpaper y={y} h={h} c={c} kind={kind} o={o} step={60} />
const Bricks: React.FC<{ y0: number; y1: number; c?: string }> = ({ y0, y1, c = '#C9D3DE' }) => (
  <g>{Array.from({ length: Math.ceil((y1 - y0) / 50) }, (_, r) => Array.from({ length: 10 }, (_, k) => <rect key={`${r}-${k}`} x={k * 120 - (r % 2) * 60} y={y0 + r * 50} width={112} height={42} rx={4} fill={c} opacity={0.55} />))}</g>
)
const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
const HERO = (x: number, y = FLOOR, scale = HERO_S): At => ({ x, y, scale })

// ------------------------------------------------------------ shared props
const Plane: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = '#FFFFFF' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-200 0 Q-210 -26 -170 -30 L150 -30 Q210 -26 220 0 Q210 18 150 20 L-170 20 Q-210 18 -200 0 Z" fill={c} />
    <path d="M-150 -28 L-200 -110 L-160 -110 L-90 -28 Z" fill={c} /><path d="M-20 10 L-110 90 L-60 90 L60 10 Z" fill="#DDE6EE" />
    {Array.from({ length: 9 }, (_, k) => <circle key={k} cx={-110 + k * 28} cy={-10} r={6} fill="#7FB8E0" />)}
    <path d="M160 -24 Q200 -20 206 -6 L170 -6 Z" fill="#7FB8E0" />
  </g>
)
export const Sandwich: React.FC<{ x: number; y: number; s?: number; bitten?: boolean }> = ({ x, y, s = 1, bitten }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-80 0 L80 0 L0 -70 Z" fill="#E9B871" />
    <path d="M-74 -6 L74 -6" stroke="#5DBB4C" strokeWidth={10} strokeLinecap="round" /><path d="M-66 -16 L66 -16" stroke="#FFD25A" strokeWidth={9} strokeLinecap="round" />
    <path d="M-58 -26 L58 -26" stroke="#E5484D" strokeWidth={9} strokeLinecap="round" /><path d="M-80 0 L80 0 L0 -70 Z" fill="none" stroke="#C98A4A" strokeWidth={5} />
    {bitten && <circle cx={0} cy={-62} r={26} fill="#FFFFFF" opacity={0} />}
    {bitten && <path d="M-20 -52 Q-10 -70 0 -56 Q10 -72 22 -50 L0 -80 Z" fill="#FFF6E8" />}
  </g>
)
const Bottle: React.FC<{ x: number; y: number; s?: number; fill?: number }> = ({ x, y, s = 1, fill = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-26} y={-150} width={52} height={150} rx={18} fill="#DFF4FF" stroke="#7FB8E0" strokeWidth={4} />
    <rect x={-22} y={-150 * fill + 4} width={44} height={Math.max(0, 150 * fill - 8)} rx={14} fill="#4FB6F0" opacity={0.75} />
    <rect x={-16} y={-176} width={32} height={28} rx={6} fill="#2B8FE0" />
  </g>
)
const Card: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-60} y={-38} width={120} height={76} rx={10} fill="#E5484D" /><rect x={-60} y={-20} width={120} height={14} fill="#A82A30" /><rect x={-46} y={12} width={30} height={18} rx={4} fill="#F2C14E" /></g>
)
const Badge: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-70} y={-100} width={140} height={200} rx={14} fill="#FFFFFF" stroke="#2B8FE0" strokeWidth={6} />
    <rect x={-70} y={-100} width={140} height={44} rx={14} fill="#2B8FE0" /><circle cx={0} cy={-10} r={30} fill="#1E2F55" /><rect x={-46} y={40} width={92} height={10} rx={5} fill="#9AA9B8" /><rect x={-34} y={62} width={68} height={10} rx={5} fill="#9AA9B8" />
    <rect x={-18} y={-130} width={36} height={34} rx={6} fill="none" stroke="#9AA9B8" strokeWidth={6} /></g>
)
const Knife: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-8} y={0} width={16} height={70} rx={6} fill="#3A2416" /><path d="M-8 0 L8 0 L6 -110 Q0 -120 -8 -100 Z" fill="#D8E0EA" /></g>
)

// ------------------------------------------------------------ shared sets
// # the terminal: a wall of glass (sky, runway, a parked plane), white walls, glossy floor
const Terminal: React.FC<{ id: string; w?: number; sky?: [string, string]; planes?: boolean; f?: number; at?: number; crowd?: boolean }> = ({ id, w = SW, sky = ['#6FC6FF', '#D6F0FF'], planes = true, f, at = 0, crowd = true }) => (
  <g>
    <defs><linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={sky[0]} /><stop offset="100%" stopColor={sky[1]} /></linearGradient></defs>
    <rect width={w} height={1330} fill={`url(#${id}-sky)`} />
    <rect x={0} y={980} width={w} height={350} fill="#9AA9B8" /><rect x={0} y={980} width={w} height={20} fill="#7E8C9C" />
    {Array.from({ length: Math.ceil(w / 300) }, (_, k) => <rect key={k} x={k * 300 + 120} y={1120} width={110} height={10} fill="#FFFFFF" opacity={0.7} />)}
    {planes && Array.from({ length: Math.ceil(w / 1400) }, (_, k) => <Plane key={k} x={k * 1400 + 650} y={940} s={1.3} />)}
    {f !== undefined && <Plane x={lerp(-500, w + 500, span(f, at - 40, at + 320))} y={1050} s={0.75} c="#FFF7E6" />}
    {/* # window mullions */}
    {Array.from({ length: Math.ceil(w / 270) + 1 }, (_, k) => <rect key={k} x={k * 270 - 8} y={150} width={16} height={1180} fill="#E9EEF3" />)}
    <rect x={0} y={150} width={w} height={20} fill="#E9EEF3" /><rect x={0} y={0} width={w} height={150} fill="#FFFFFF" />
    <Rays id={id} x={w * 0.6} y={160} angle={24} n={5} color="#FFFFFF" o={0.2} />
    <rect x={0} y={1330} width={w} height={SH - 1330} fill="#EEF3F7" />
    {Array.from({ length: Math.ceil(w / 180) }, (_, k) => <rect key={k} x={k * 180} y={1330} width={4} height={SH - 1330} fill="#D3DCE4" />)}
    <rect x={0} y={1330} width={w} height={14} fill="#C9D3DE" />
    {f !== undefined && crowd && <Passers f={f} list={traffic(at, id.length * 3 + id.charCodeAt(id.length - 1), { n: Math.max(4, Math.round(w / 300)), y: 1440, s: 0.72 })} />}
  </g>
)
// # the airport cafe: coral wall, menu board with the $15 sandwich, glass display case
const CAFE_HERO = HERO(380)
const CAFE_TOP = handOf(getPose('offer'), CAFE_HERO).y + 18
const CafeSet: React.FC<{ id: string; price?: number; f?: number; at?: number; barista?: boolean }> = ({ id, price = 1, f, at = 0, barista = true }) => (
  <g>
    <Wall id={id} top="#FF8E6E" bottom="#FFC7A0" stripe="#FFFFFF" />
    {[200, 540, 880].map((x) => <Pendant key={x} id={id} x={x} y={300} to={CAFE_TOP} spread={380} color="#FFE2A8" />)}
    <g transform="translate(540 600)">
      <rect x={-420} y={-170} width={840} height={340} rx={20} fill="#2F3A3A" stroke="#E9B871" strokeWidth={12} />
      <text x={-380} y={-90} fill="#FFF3DC" style={{ font: '400 64px "Bebas Neue"', letterSpacing: 4 }}>GATE CAFE</text>
      <Sandwich x={-250} y={60} s={1.3} /><Cup x={-40} y={80} s={0.9} kind="coffee" />
      <text x={250} y={90} textAnchor="middle" fill="#FFD36B" opacity={price} style={{ font: '400 200px "Bebas Neue"' }}>$15</text>
    </g>
    <Wainscot y={1200} wood="#2FA38A" trim="#BFF0DA" />
    <Tiles a="#FFF4DE" b="#F3D7AC" />
    {/* # the counter, glass case of sandwiches */}
    {f !== undefined && barista && <g>
      <rect x={900} y={CAFE_TOP - 230} width={150} height={200} rx={14} fill="#3A3F4A" /><rect x={915} y={CAFE_TOP - 215} width={120} height={40} rx={6} fill="#C9D3DE" />
      <Steam f={f} at={at + 10} x={960} y={CAFE_TOP - 240} s={0.8} />
      <Cast who="owner" pose={act(f, [[at, 'push', 'smiling', 'pull', 20]])} at={{ x: 840, y: CAFE_TOP + 170, scale: 1.0 }} f={f} seed={7} shadow={false} />
    </g>}
    <rect x={0} y={CAFE_TOP - 150} width={SW} height={150} fill="#E6F6FF" opacity={0.3} />
    {[620, 780, 940].map((x) => <Sandwich key={x} x={x} y={CAFE_TOP - 10} s={0.8} />)}
    <rect x={0} y={CAFE_TOP} width={SW} height={30} fill="#F6CB86" /><rect x={0} y={CAFE_TOP + 30} width={SW} height={FLOOR - CAFE_TOP} fill="#E9A45A" />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={30 + k * 180} y={CAFE_TOP + 70} width={140} height={FLOOR - CAFE_TOP - 110} rx={10} fill="#000" opacity={0.08} />)}
  </g>
)
// # security: mint walls, yellow stanchions, the X-ray belt with grey bins, the metal-detector arch
const SEC_HERO = HERO(300)
const BELT_TOP = handOf(getPose('offer'), SEC_HERO).y + 18
const SecuritySet: React.FC<{ id: string; f: number; xray?: React.ReactNode; bagAt?: number; at?: number }> = ({ id, f, xray, bagAt, at = 0 }) => {
  const bx = bagAt === undefined ? 560 : lerp(560, 1100, easeInOut(span(f, bagAt + 6, bagAt + 70)))
  return (
    <g>
      <Wall id={id} top="#7FD9B8" bottom="#DDF8EC" stripe="#FFFFFF" />
      <rect x={0} y={250} width={SW} height={90} fill="#2FA38A" /><text x={540} y={312} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 64px "Bebas Neue"', letterSpacing: 8 }}>SECURITY CHECKPOINT</text>
      {[160, 920].map((x) => <g key={x}><Cone id={`${id}-${x}`} x={x} y0={340} y1={1300} w0={120} w1={520} color="#FFFFFF" o={0.3} /></g>)}
      {/* # the metal-detector arch */}
      <rect x={60} y={700} width={40} height={860} fill="#C9D3DE" /><rect x={300} y={700} width={40} height={860} fill="#C9D3DE" /><rect x={60} y={680} width={280} height={50} rx={10} fill="#AEB9C6" />
      <circle cx={200} cy={705} r={10} fill="#5DBB4C" />
      {/* # X-ray tunnel + monitor */}
      <rect x={680} y={BELT_TOP - 300} width={400} height={300} rx={20} fill="#AEB9C6" /><rect x={700} y={BELT_TOP - 260} width={360} height={260} fill="#3A4656" />
      {[0, 1, 2, 3].map((k) => <rect key={k} x={710 + k * 88} y={BELT_TOP - 250} width={80} height={250} fill="#2B3644" opacity={0.6} />)}
      <g transform={`translate(860 ${BELT_TOP - 520})`}><rect x={-150} y={-110} width={300} height={200} rx={14} fill="#2F3A3A" /><rect x={-134} y={-96} width={268} height={172} rx={8} fill="#1E3A5A" />{xray}</g>
      <Cast who="investorF" pose={act(f, [[at, 'waveA', 'neutral', 'waveB', 18]])} at={{ x: 500, y: 1380, scale: 0.8 }} f={f} seed={6} shadow={false} />
      <rect x={0} y={BELT_TOP} width={SW} height={26} fill="#3A4656" /><rect x={0} y={BELT_TOP + 26} width={SW} height={FLOOR - BELT_TOP} fill="#C9D3DE" />
      {Array.from({ length: 12 }, (_, k) => <circle key={k} cx={40 + k * 90} cy={BELT_TOP + 13} r={8} fill="#7E8C9C" />)}
      <rect x={bx - 110} y={BELT_TOP - 70} width={220} height={70} rx={10} fill="#9AA9B8" />
      {bagAt !== undefined && f >= bagAt && <rect x={bx - 80} y={BELT_TOP - 150} width={160} height={110} rx={16} fill="#E5484D" />}
      <Tiles a="#F4FFFB" b="#D8F5EC" y={FLOOR - 40} />
      {/* # yellow stanchions */}
      {[440, 600].map((x) => <g key={x}><rect x={x - 6} y={FLOOR - 200} width={12} height={200} fill="#F2C14E" /><ellipse cx={x} cy={FLOOR} rx={34} ry={10} fill="#B8862E" /></g>)}
      <path d={`M440 ${FLOOR - 190} Q520 ${FLOOR - 140} 600 ${FLOOR - 190}`} stroke="#2B8FE0" strokeWidth={10} fill="none" />
      <Cast who="guest" pose={act(f, [[at, 'reachDown', 'neutral', 'idle', 44]])} at={{ x: 1010, y: FLOOR, scale: 1.0 }} f={f} seed={11} />
    </g>
  )
}
// # the gate: rows of seats, a big window onto a parked plane, the gate sign
const GATE_SEAT = 1360
const GateSet: React.FC<{ id: string; w?: number; f?: number; at?: number }> = ({ id, w = SW, f, at }) => (
  <g>
    <Terminal id={id} w={w} sky={['#FFB86B', '#FFE7B8']} f={f} at={at} />
    <g transform="translate(190 450)"><rect x={-140} y={-60} width={280} height={120} rx={16} fill="#2B8FE0" /><text y={24} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 80px "Bebas Neue"', letterSpacing: 6 }}>GATE B12</text></g>
  </g>
)
const SIT_LOOPS: [string | object, string | object][] = [[POSE_X.sitSip, 'sit'], [POSE_X.sitBiteDown, POSE_X.sitBiteUp], ['sit', { ...getPose('sit'), head: 12 }]]
const SeatRow: React.FC<{ x0: number; n: number; c?: string; top?: number; f?: number; sitters?: [number, string][] }> = ({ x0, n, c = '#2B8FE0', top = GATE_SEAT, f = 0, sitters = [] }) => (
  <g>
    {Array.from({ length: n }, (_, k) => <rect key={k} x={x0 + k * 170} y={top - 250} width={150} height={240} rx={22} fill={c} />)}
    {sitters.map(([k, who], i) => {
      const at = seatAt(x0 + k * 170 + 75, top, 1.0)
      const [a, b] = SIT_LOOPS[i % SIT_LOOPS.length]
      return <Cast key={k} who={who} pose={act(f, [[0, a as never, 'neutral', b as never, 30 + i * 9]])} at={{ ...at, y: at.y + 24 }} f={f} seed={3 + i * 2} shadow={false} />
    })}
    {Array.from({ length: n }, (_, k) => <g key={k}><rect x={x0 + k * 170 - 4} y={top - 20} width={158} height={44} rx={14} fill={c} />
      <rect x={x0 + k * 170 + 60} y={top + 24} width={20} height={FLOOR - top - 24} fill="#7E8C9C" /></g>)}
  </g>
)

// ============================================================ 1: the hook (s1–s4)
const ApHook: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), starving = c('s1:starving'), fifteen = c('s1:fifteen'), s2 = c('s2'), town = c('s2:town')
  const s3 = c('s3'), money = c('s3:money'), s4 = c('s4'), follow = c('s4:follow'), step = c('s4:step'), step2 = c('s4:step#2'), last = c('s4:last')
  const shot = cut(f, [[s1, 'cafe'], [s2, 'town'], [s3, 'cash'], [s4, 'map']])
  if (shot === 'cafe') {
    const pose = act(f, [[s1, 'idle', 'neutral'], [starving, POSE_X.belly, 'worried'], [fifteen, 'shock', 'shocked']])
    return <g><CafeSet id="aph" price={on(f, fifteen - 4, 8)} f={f} at={s1} /><Cast who="hero" pose={pose} at={CAFE_HERO} f={f} />
      <Soft id="aph-fg" blur={12}><Palm x={1020} y={1990} s={1.6} /></Soft><Grade id="aph" tint="#FFB070" tintO={0.12} /></g>
  }
  if (shot === 'town') {
    // # a sunny little deli in town — you'd never pay that here
    const pose = act(f, [[s2, 'idle', 'smug'], [s2 + 8, 'shrug', 'smug']])
    return (
      <g>
        <rect width={SW} height={SH} fill="#9FDCFF" /><circle cx={860} cy={260} r={90} fill="#FFF1B0" />
        <rect x={40} y={420} width={1000} height={1150} fill="#FFD25A" /><path d="M20 420 L1060 420 L1000 540 L80 540 Z" fill="#E5484D" />
        {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${80 + k * 115} 540 L${137 + k * 115} 540 L${137 + k * 115} 600 Q${108 + k * 115} 630 ${80 + k * 115} 600 Z`} fill={k % 2 ? '#FFFFFF' : '#E5484D'} />)}
        <text x={540} y={500} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 70px "Bebas Neue"', letterSpacing: 8 }}>CORNER DELI</text>
        <rect x={560} y={700} width={420} height={480} rx={10} fill="#BDE8FF" stroke="#C98A4A" strokeWidth={14} />
        {[660, 860].map((x) => <Sandwich key={x} x={x} y={1000} s={1.1} />)}
        <rect x={0} y={1560} width={SW} height={SH} fill="#C9D3DE" /><rect x={0} y={1560} width={SW} height={20} fill="#AEB9C6" />
        <Cast who="hero" pose={pose} at={HERO(300)} f={f} />
        <Pill f={f} at={town} text="IN TOWN" />
        <Soft id="apt-fg" blur={12}><Palm x={1040} y={2000} s={1.6} /></Soft>
        <Grade id="apt" tint="#FFE07A" tintO={0.1} />
      </g>
    )
  }
  if (shot === 'cash') {
    // # your fifteen dollars, in your hand — where does it really go?
    const pose = act(f, [[s3, 'holdUp', 'thinking']])
    const at = HERO(420, FLOOR, HERO_S), hp = handOf(pose, at)
    return <g><Terminal id="apc" f={f} at={s3} /><Cast who="hero" pose={pose} at={at} f={f} />
      <Money x={hp.x} y={hp.y - 20} s={0.9} r={-8} label="10" /><Money x={hp.x + 40} y={hp.y - 50} s={0.9} r={8} label="5" />
      <Pill f={f} at={money} text="WHERE DOES IT GO?" /><Grade id="apc" tint="#9FDCFF" tintO={0.1} /></g>
  }
  // # 'map': follow your $15 — the bill floats off your hand and down the busy concourse, past the airport office,
  // # the cafe being built and the delivery door, each lighting up as its stop is named (the camera follows the money)
  const t = easeInOut(span(f, follow, last + 30))
  const bx = lerp(560, 2380, t), by = 820 - Math.sin(t * Math.PI * 3) * 70
  const doors: [number, number, string, string][] = [[step, 1000, 'AIRPORT OFFICE', '#2B8FE0'], [step2, 1680, 'CAFE BUILD', '#F2C14E'], [last, 2380, 'DELIVERIES', '#2FA38A']]
  const pose = act(f, [[s4, 'idle', 'smiling'], [follow - 4, 'point', 'smiling']])
  return (
    <g>
      <Shot cam={{ x: Math.max(540, bx), y: 960, z: 1 }} ww={2900}>
        <Terminal id="apm" w={2900} f={f} at={s4} />
        {doors.map(([at, x, label, col], k) => <g key={k}>
          <rect x={x - 200} y={700} width={400} height={630} rx={10} fill={col} /><rect x={x - 170} y={800} width={340} height={530} fill="#FFFFFF" opacity={0.85} />
          <rect x={x - 190} y={610} width={380} height={80} rx={12} fill="#2F3A4A" /><text x={x} y={668} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 52px "Bebas Neue"', letterSpacing: 4 }}>{label}</text>
          <LightPool id={`apm-d${k}`} x={x} y={1000} rx={300} ry={360} color="#FFF4C0" o={0.6 * on(f, at, 8)} />
          <g opacity={on(f, at, 8)}><circle cx={x} cy={560} r={34} fill={col} /><text x={x} y={574} textAnchor="middle" fill="#FFFFFF" style={{ font: '800 34px "Inter"' }}>{k + 1}</text></g>
        </g>)}
        <Cast who="hero" pose={pose} at={HERO(420)} f={f} />
        <Passers f={f} list={traffic(s4, 41, { n: 4, y: FLOOR, s: 1.0 })} />
        <Money x={bx} y={by} s={1.2} r={Math.sin(t * Math.PI * 4) * 14} label="15" />
      </Shot>
      <Pill f={f} at={follow} text="FOLLOW THE $15" />
      <Grade id="apm" tint="#FFE07A" tintO={0.08} />
    </g>
  )
}

// ============================================================ 2: the morning (s5–s9)
const ApMorning: React.FC<PieceProps> = ({ f, c }) => {
  const s5 = c('s5'), alarm = c('s5:alarm'), four = c('s5:four'), breakfast = c('s5:breakfast'), time = c('s5:time')
  const s6 = c('s6'), bag = c('s6:bag'), shoes = c('s6:shoes'), back = c('s6:back'), s7 = c('s7'), check = c('s7:check'), board = c('s7:board'), hour = c('s7:hour')
  const s8 = c('s8'), n81 = c('s8:81'), insideW = c('s8:inside'), before = c('s8:before'), flightW = c('s8:flight'), s9 = c('s9'), hungry = c('s9:hungry')
  const shot = cut(f, [[s5, 'bed'], [breakfast, 'run'], [s6, 'belt'], [shoes, 'shoes'], [s7, 'board'], [s8, 'wait'], [s9, 'hungry']])
  if (shot === 'bed') {
    // # the one dark beat: 4 a.m., plum bedroom, the phone glows; you sit up in shock
    const pose = act(f, [[s5, { ...getPose('sit'), head: 20, lean: -10 }, 'neutral'], [four, getPose('sit'), 'shocked']])
    const seat = seatAt(420, 1330, 1.25)
    return (
      <g>
        <rect width={SW} height={SH} fill="#3A2050" /><Paper h={1330} c="#8A6AC8" kind="leaf" o={0.3} />
        <Frame x={200} y={520} w={220} h={280} c="#E9B871" art="#5A3A8A" />
        <path d="M560 260 Q600 600 560 800 L620 800 L620 260 Z" fill="#E5484D" opacity={0.8} /><path d="M1000 260 Q960 600 1000 800 L940 800 L940 260 Z" fill="#E5484D" opacity={0.8} />
        <rect x={600} y={300} width={360} height={460} rx={12} fill="#2A1640" /><rect x={620} y={320} width={320} height={420} fill="#5A3A8A" />
        <circle cx={860} cy={420} r={40} fill="#FFF1D0" /><circle cx={880} cy={410} r={34} fill="#5A3A8A" />
        <Cast who="hero" pose={pose} at={seat} f={f} shadow={false} />
        <rect x={60} y={1330} width={900} height={60} rx={20} fill="#FFFFFF" /><rect x={40} y={1380} width={940} height={SH} rx={20} fill="#7A4AD8" />
        <rect x={120} y={1280} width={240} height={80} rx={30} fill="#FFFFFF" />
        {Array.from({ length: 8 }, (_, k) => <rect key={k} x={40} y={1420 + k * 60} width={940} height={20} fill="#5A3A9A" opacity={0.6} />)}
        <g transform="translate(860 1300)" opacity={on(f, alarm, 4)}><rect x={-60} y={-110} width={120} height={200} rx={18} fill="#1E2230" /><rect x={-50} y={-98} width={100} height={176} rx={10} fill="#FFE7A6" />
          <text y={10} textAnchor="middle" fill="#3A2416" style={{ font: '400 64px "Bebas Neue"' }}>4:00</text></g>
        <LightPool id="apb" x={860} y={1240} rx={300} ry={200} color="#FFE7A6" o={0.6 * on(f, alarm, 4)} />
        <Grade id="apb" tint="#B07AFF" tintO={0.12} vig={0.6} />
      </g>
    )
  }
  if (shot === 'run') {
    // # no breakfast, no time: you run out of your sunny kitchen past an empty plate
    const pose = act(f, [[breakfast, 'runA', 'worried', 'runB', 10]])
    return (
      <g>
        <Wall id="apr" top="#FFD25A" bottom="#FFF1C0" stripe="#FFFFFF" />
        <rect x={620} y={360} width={360} height={420} rx={10} fill="#C98A4A" /><rect x={640} y={380} width={320} height={380} fill="#FFB86B" />
        <rect x={40} y={1100} width={480} height={30} fill="#E9B871" /><rect x={60} y={1130} width={440} height={430} fill="#C27A3E" /><Plate x={280} y={1096} s={1} />
        <g transform="translate(860 300)"><circle r={90} fill="#FFFFFF" stroke="#3A2416" strokeWidth={10} /><path d={`M0 0 L0 -60 M0 0 L${44 * on(f, time, 10)} ${-30 + 30 * on(f, time, 10)}`} stroke="#3A2416" strokeWidth={9} strokeLinecap="round" /></g>
        <Tiles a="#FFF4DE" b="#F3D7AC" />
        <Cast who="hero" pose={pose} at={HERO(lerp(520, 760, easeInOut(span(f, breakfast, time + 20))))} f={f} />
        <Pill f={f} at={breakfast} text="NO BREAKFAST" until={time} /><Pill f={f} at={time} text="NO TIME" />
        <Grade id="apr" tint="#FFC060" tintO={0.1} />
      </g>
    )
  }
  if (shot === 'belt' || shot === 'shoes') {
    const pose = shot === 'belt' ? act(f, [[s6, 'idle', 'neutral'], [bag - 4, 'offer', 'neutral']])
      : act(f, [[shoes, 'reachDown', 'worried'], [back, { ...getPose('idle'), lean: 6 }, 'neutral']])
    const at = shot === 'belt' ? SEC_HERO : HERO(200, FLOOR, HERO_S)
    const hp = handOf(pose, at)
    return <g><SecuritySet id="aps" f={f} bagAt={bag} at={s6} /><Cast who="hero" pose={pose} at={at} f={f} />
      {shot === 'shoes' && f < back && <g transform={`translate(${hp.x} ${hp.y})`}><path d="M-40 0 Q-40 -40 0 -40 L20 -40 Q40 -20 50 0 Z" fill="#E5484D" /><rect x={-44} y={-4} width={98} height={12} rx={6} fill="#FFFFFF" /></g>}
      <Pill f={f} at={shot === 'belt' ? bag : shoes} text={shot === 'belt' ? 'BAG ON THE BELT' : f < back ? 'SHOES OFF' : 'SHOES BACK ON'} />
      <Grade id="aps" tint="#7AE0C8" tintO={0.1} /></g>
  }
  if (shot === 'board') {
    // # you check the departures board: your flight is over an hour away
    const pose = act(f, [[s7, 'idle', 'smiling'], [board - 4, 'lookFar', 'neutral'], [hour, 'lookFar', 'worried']])
    return (
      <g>
        <Terminal id="apd" f={f} at={s7} />
        <g transform="translate(540 520)"><rect x={-460} y={-260} width={920} height={520} rx={20} fill="#2F3A4A" />
          {[0, 1, 2, 3].map((k) => <g key={k}><rect x={-420} y={-200 + k * 115} width={840} height={90} rx={8} fill={k === 3 ? '#4A3A1A' : '#232C3A'} opacity={k === 3 ? 0.4 + 0.6 * on(f, check, 8) : 1} />
            <g transform={`translate(-360 ${-155 + k * 115}) scale(0.18)`}><Plane x={0} y={0} c={k === 3 ? '#FFD36B' : '#FFE7A6'} /></g>
            {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-280 + i * 52} y={-184 + k * 115} width={44} height={58} rx={4} fill={k === 3 ? '#FFD36B' : '#FFE7A6'} opacity={0.85} />)}
            <circle cx={360} cy={-155 + k * 115} r={22} fill={k === 3 ? '#FFD36B' : '#9FE3B0'} /></g>)}</g>
        <Cast who="hero" pose={pose} at={HERO(360)} f={f} />
        <Pill f={f} at={hour} text="OVER AN HOUR TO GO" y={900} />
        <Grade id="apd" tint="#9FDCFF" tintO={0.1} />
      </g>
    )
  }
  if (shot === 'wait') {
    // # wide on the terminal: crowds wait about 81 minutes inside (the big clock moves on the cue)
    const t = easeInOut(span(f, n81, n81 + 40))
    return (
      <g>
        <Terminal id="apw" f={f} at={s8} />
        <g transform={`translate(540 430) scale(${1 + 0.12 * on(f, insideW, 8)})`}><circle r={150} fill="#FFFFFF" stroke="#2F3A4A" strokeWidth={14} />
          <path d={`M0 0 L${Math.sin(t * Math.PI * 1.6) * 110} ${-Math.cos(t * Math.PI * 1.6) * 110}`} stroke="#E5484D" strokeWidth={12} strokeLinecap="round" />
          <path d="M0 0 L0 -70" stroke="#2F3A4A" strokeWidth={14} strokeLinecap="round" /><circle r={14} fill="#2F3A4A" /></g>
        <Passers f={f} list={traffic(s8, 21, { n: 5, y: FLOOR, s: 1.05 })} />
        <g opacity={on(f, before, 8)}><Plane x={lerp(1400, 760, easeOut(span(f, before, flightW + 20)))} y={880} s={1} /></g>
        <Pill f={f} at={n81} text="≈81 MINUTES INSIDE" color="#FFFFFF" bg="#2B8FE0" until={flightW} />
        <Pill f={f} at={flightW} text="BEFORE THEIR FLIGHT" />
        <Grade id="apw" tint="#9FDCFF" tintO={0.1} />
      </g>
    )
  }
  // # 'hungry': slumped in a gate seat, hand on your stomach
  const seat = seatAt(560, GATE_SEAT, HERO_S)
  const pose = act(f, [[s9, POSE_X.sitFull, 'worried']])
  return <g><GateSet id="apg" f={f} at={s9} /><SeatRow x0={130} n={6} f={f} sitters={[[0, 'guest'], [4, 'coder'], [5, 'roomie']]} /><Cast who="hero" pose={pose} at={{ ...seat, y: seat.y + 30 }} f={f} shadow={false} />
    <Soft id="apg-fg" blur={14}><rect x={-40} y={1720} width={1160} height={300} rx={40} fill="#2B8FE0" /></Soft>
    <Pill f={f} at={hungry} text="HUNGRY" /><Grade id="apg" tint="#FFB04A" tintO={0.12} /></g>
}

// ============================================================ 3: stuck (s10–s14)
const ApStuck: React.FC<PieceProps> = ({ f, c }) => {
  const s10 = c('s10'), growls = c('s10:growls'), cheap = c('s10:cheap'), road = c('s10:road')
  const s11 = c('s11'), stuck = c('s11:stuck'), s12 = c('s12'), knows = c('s12:knows')
  const s13 = c('s13'), counter = c('s13:counter'), fifteen = c('s13:fifteen'), sigh = c('s13:sigh'), pay = c('s13:pay'), s14 = c('s14'), follow = c('s14:follow'), money = c('s14:money')
  const shot = cut(f, [[s10, 'window'], [s11, 'glass'], [s12, 'tower'], [s13, 'counter'], [s14, 'fly']])
  if (shot === 'window') {
    // # you press up to the big window: runway, planes… no shop down the road (a slow push: the realisation)
    const pose = act(f, [[s10, POSE_X.belly, 'worried'], [cheap - 6, 'lookFar', 'thinking']])
    const at = HERO(380, FLOOR, HERO_S)
    const cam = camAt(f, [[s10, 540, 960, 1], [road, 560, 900, 1.12]], 50)
    return <g><Shot cam={cam}><Terminal id="apx" f={f} at={s10} /><Cast who="hero" pose={pose} at={at} f={f} /></Shot>
      {f >= growls && f < growls + 30 && <g opacity={1 - on(f, growls + 20, 10)}>{[0, 1, 2].map((k) => <path key={k} d={`M${560 + k * 18} ${1180 + k * 26} q20 -14 40 0 q20 14 40 0`} stroke="#2F3A4A" strokeWidth={6} fill="none" strokeLinecap="round" />)}</g>}
      <Pill f={f} at={road} text="NO SHOP DOWN THE ROAD" /><Grade id="apx" tint="#9FDCFF" tintO={0.1} /></g>
  }
  if (shot === 'glass') {
    // # stuck behind the glass wall of security: the exit is on the other side
    const pose = act(f, [[s11, 'stop', 'worried']])
    return (
      <g>
        <Wall id="apgl" top="#A8E6FF" bottom="#E8F8FF" stripe="#FFFFFF" /><Paper c="#2B8FE0" kind="diamond" o={0.18} />
        <rect x={560} y={250} width={480} height={90} rx={10} fill="#2FA38A" /><text x={800} y={315} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 64px "Bebas Neue"', letterSpacing: 6 }}>EXIT →</text>
        <Passers f={f} list={[{ who: 'guest', from: s11 - 30, x0: 560, x1: 1260, dur: 120, y: 1440, s: 0.72, seed: 2, bag: '#E5484D' }, { who: 'roomie', from: s11 + 10, x0: 560, x1: 1260, dur: 140, y: 1440, s: 0.72, seed: 5, bag: '#2FA38A' }, { who: 'buyer', from: s11 + 50, x0: 560, x1: 1260, dur: 120, y: 1440, s: 0.72, seed: 9, cup: true }]} />
        <Tiles a="#EEF3F7" b="#D3DCE4" y={1330} />
        <Cast who="hero" pose={pose} at={HERO(330)} f={f} />
        {/* # the glass wall */}
        <rect x={520} y={380} width={30} height={1200} fill="#C9D3DE" /><rect x={550} y={380} width={530} height={1200} fill="#BDE8FF" opacity={0.35} />
        {[620, 760, 900].map((x) => <path key={x} d={`M${x} 420 L${x + 80} 520`} stroke="#FFFFFF" strokeWidth={10} opacity={0.6} />)}
        <Pill f={f} at={stuck} text="STUCK PAST SECURITY" color="#FFFFFF" bg="#E5484D" />
        <Grade id="apgl" tint="#9FDCFF" tintO={0.1} />
      </g>
    )
  }
  if (shot === 'tower') {
    // # and the airport knows it: in the office above the concourse, the airport boss looks down with a smile
    const pose = act(f, [[s12, 'armsCrossed', 'neutral'], [knows, 'armsCrossed', 'smug']])
    const at = HERO(560, 1300, 1.15)
    const cam = camAt(f, [[s12, 540, 960, 1], [knows, 560, 900, 1.12]], 30)
    return <g><Shot cam={cam}>
      <rect width={SW} height={SH} fill="#2B8FE0" /><rect x={0} y={1330} width={SW} height={SH} fill="#D6F0FF" />
      <rect x={60} y={300} width={960} height={1030} rx={20} fill="#FFF7E6" /><rect x={100} y={340} width={880} height={600} fill="#BDE8FF" />
      <Plane x={420} y={820} s={1.1} /><Crowd n={5} x0={140} x1={940} y={930} s={0.4} colors={['#3A5A7A', '#5A3A6A']} o={0.6} />
      <Cone id="apto" x={540} y0={300} y1={1300} w0={300} w1={900} color="#FFE7B0" o={0.3} />
      <Cast who="investor" pose={pose} at={at} f={f} seed={8} />
      <rect x={100} y={1180} width={880} height={30} rx={8} fill="#2F3A4A" /><rect x={120} y={1210} width={840} height={130} fill="#3A4656" />
      <text x={540} y={1290} textAnchor="middle" fill="#FFD36B" style={{ font: '400 56px "Bebas Neue"', letterSpacing: 8 }}>AIRPORT OFFICE</text>
    </Shot><Grade id="apto" tint="#FFD27A" tintO={0.1} /></g>
  }
  if (shot === 'counter') {
    // # you walk up to the counter: fifteen dollars; you sigh; you tap your card anyway
    const w = walking(f, s13, counter + 6, 120, 380, 'neutral')
    const pose = w.pose ?? act(f, [[counter + 6, 'idle', 'neutral'], [fifteen, 'idle', 'shocked'], [sigh, 'slump', 'worried'], [pay - 4, 'offer', 'worried']])
    const hp = handOf(pose, HERO(w.x))
    return <g><CafeSet id="apcc" price={on(f, fifteen - 4, 6)} f={f} at={s13} barista={false} />
      <Cast who="guest2" pose={act(f, [[s13, 'idle', 'smiling'], [pay, 'receive', 'smiling']])} at={{ x: 900, y: CAFE_TOP + 150, scale: 1.05 }} f={f} seed={5} shadow={false} />
      <rect x={720} y={CAFE_TOP} width={360} height={30} fill="#F6CB86" /><rect x={720} y={CAFE_TOP + 30} width={360} height={FLOOR - CAFE_TOP} fill="#E9A45A" />
      <Cast who="hero" pose={pose} at={HERO(w.x)} f={f} flip={false} />
      {f >= pay - 4 && <Card x={hp.x} y={hp.y} s={0.6} r={-10} />}
      <Grade id="apcc" tint="#FFB070" tintO={0.12} /></g>
  }
  // # 'fly': close-up: the card taps — and your $15 flies off along the route (the camera follows the money)
  const t = easeInOut(span(f, follow, money + 30))
  return (
    <g>
      <Shot cam={{ x: lerp(540, 1600, t), y: 960, z: 1 }} ww={2200}>
        <rect width={2200} height={SH} fill="#FFE7A6" />
        {Array.from({ length: 18 }, (_, k) => <rect key={k} x={k * 124} y={0} width={60} height={SH} fill="#FFD98A" opacity={0.5} />)}
        <rect x={0} y={1180} width={2200} height={40} fill="#F6CB86" /><rect x={0} y={1220} width={2200} height={SH} fill="#E9A45A" />
        <g transform="translate(540 1180)"><rect x={-110} y={-220} width={220} height={220} rx={20} fill="#2F3A3A" /><rect x={-86} y={-196} width={172} height={90} rx={10} fill="#9FE3B0" />
          <text x={0} y={-136} textAnchor="middle" fill="#1E4A2A" style={{ font: '800 40px "Inter"' }}>$15.00</text></g>
        <BigHand x={420} y={900} rot={30} s={1.1} grip />
        <Card x={500} y={860} s={1.3} r={-20} />
        {[0, 1, 2].map((k) => <Money key={k} x={lerp(560, 1700 + k * 60, clamp01(t * 1.2 - k * 0.1))} y={lerp(900, 640 + k * 40, t) - Math.sin(t * Math.PI) * 200} s={1.2} r={t * 30 - 10 + k * 6} label="5" />)}
        <g transform="translate(1800 900)"><circle r={130} fill="#2B8FE0" /><circle r={100} fill="#FFFFFF" /><path d="M-50 30 L-50 -30 L0 -66 L50 -30 L50 30 Z" fill="#2B8FE0" /></g>
      </Shot>
      <Pill f={f} at={follow} text="FOLLOW YOUR MONEY" />
      <Grade id="apf" tint="#FFB04A" tintO={0.1} />
    </g>
  )
}

// ============================================================ 4: stop 1 — the airport's cut (s15–s18)
const ApCut: React.FC<PieceProps> = ({ f, c }) => {
  const s15 = c('s15'), airport = c('s15:airport'), shopsW = c('s15:shops'), rent = c('s15:rent'), s16 = c('s16'), keeps = c('s16:keeps'), sale = c('s16:sale')
  const s17 = c('s17'), n12 = c('s17:12'), dollarW = c('s17:dollar'), biggest = c('s17:biggest'), n15 = c('s17:15'), s18 = c('s18'), n2 = c('s18:2'), straight = c('s18:straight')
  const shot = cut(f, [[s15, 'sign'], [s16, 'till'], [s17, 'dollar'], [s18, 'split']])
  if (shot === 'sign') {
    // # STOP 1: the airport itself — the boss signs the cafe's deal: rent PLUS a share of every sale
    const pose = act(f, [[s15, 'present', 'smug'], [rent, 'point', 'smug']])
    return (
      <g>
        <Wall id="ap1" top="#6FC6FF" bottom="#D6F0FF" stripe="#FFFFFF" />
        <rect x={0} y={300} width={SW} height={120} fill="#2B8FE0" /><text x={540} y={385} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 88px "Bebas Neue"', letterSpacing: 8 }}>STOP 1: THE AIRPORT</text>
        <g transform="translate(320 900)" opacity={on(f, airport, 8)}><rect x={-200} y={-260} width={400} height={520} rx={10} fill="#FFFFFF" stroke="#9AA9B8" strokeWidth={6} />
          <text y={-190} textAnchor="middle" fill="#2F3A4A" style={{ font: '400 60px "Bebas Neue"', letterSpacing: 4 }}>CAFE LEASE</text>
          {[0, 1, 2, 3, 4].map((l) => <rect key={l} x={-150} y={-140 + l * 50} width={300 - (l % 2) * 60} height={14} rx={7} fill="#C9D3DE" />)}
          <g opacity={on(f, rent, 8)}><rect x={-160} y={120} width={320} height={80} rx={12} fill="#FFE1D6" /><text y={176} textAnchor="middle" fill="#E5484D" style={{ font: '800 34px "Inter"' }}>+ % OF EVERY SALE</text></g></g>
        <rect x={0} y={1330} width={SW} height={SH} fill="#EEF3F7" />
        <Cast who="investor" pose={pose} at={HERO(760, FLOOR, 1.2)} f={f} flip seed={8} />
        <g opacity={on(f, shopsW, 8)}><rect x={120} y={1460} width={300} height={70} rx={14} fill="#E5484D" /><text x={270} y={1508} textAnchor="middle" fill="#FFFFFF" style={{ font: '800 30px "Inter"' }}>GATE CAFE</text></g>
        <Grade id="ap1" tint="#9FDCFF" tintO={0.1} />
      </g>
    )
  }
  if (shot === 'till') {
    // # every time you pay, a slice of the sale slides down a chute marked AIRPORT
    const drop = easeInOut(span(f, keeps, sale + 10))
    return (
      <g>
        <Wall id="ap2" top="#FFB45A" bottom="#FFE2A6" stripe="#FFFFFF" h={SH} paper="dot" />
        <LightPool id="ap2" x={540} y={900} rx={560} ry={560} color="#FFFFFF" o={0.4} />
        <rect x={0} y={1220} width={SW} height={40} fill="#F6CB86" /><rect x={0} y={1260} width={SW} height={SH} fill="#E9A45A" />
        <g transform="translate(380 1220)"><rect x={-200} y={-300} width={400} height={300} rx={24} fill="#3A3F4A" /><rect x={-170} y={-270} width={340} height={110} rx={10} fill="#9FE3B0" />
          <rect x={-180} y={-60} width={360} height={60} fill="#2F3A3A" />{[0, 1, 2].map((k) => <Money key={k} x={-80 + k * 80} y={-30} s={0.7} label="5" />)}</g>
        <path d="M600 1020 L920 1260" stroke="#AEB9C6" strokeWidth={60} strokeLinecap="round" />
        <g transform="translate(940 1360)"><rect x={-120} y={-100} width={240} height={200} rx={16} fill="#2B8FE0" /><text y={20} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 56px "Bebas Neue"', letterSpacing: 4 }}>AIRPORT</text></g>
        {f >= keeps && drop < 1 && <ellipse cx={lerp(600, 920, drop)} cy={lerp(1000, 1250, drop)} rx={40} ry={14} fill="#F2C14E" stroke="#B8862E" strokeWidth={3} />}
        <Pill f={f} at={keeps} text="EVERY SALE: A CUT" />
        <Grade id="ap2" tint="#FFB04A" tintO={0.1} vig={0.4} />
      </g>
    )
  }
  if (shot === 'dollar') {
    // # hands-only at the till: your dollar on the counter; a grey-suited airport hand slides 12 cents off it —
    // # and at the biggest airports a few cents more
    const t1 = easeInOut(span(f, n12 + 4, n12 + 26)), t2 = easeInOut(span(f, n15 + 2, n15 + 22))
    const coins: [number, number, number][] = [[660, 1160, 1], [730, 1170, 1], [790, 1158, 1], [850, 1168, 2], [905, 1160, 2]]
    const hand = t2 > 0 ? t2 : t1
    return (
      <g>
        <Soft id="ap3-bg" blur={14}><CafeSet id="ap3-c" f={f} at={s17} /></Soft>
        <rect width={SW} height={SH} fill="#FFE7A6" opacity={0.2} />
        <rect x={0} y={1180} width={SW} height={40} fill="#F6CB86" /><rect x={0} y={1220} width={SW} height={SH} fill="#C27A3E" />
        {Array.from({ length: 6 }, (_, k) => <rect key={k} x={20 + k * 180} y={1260} width={150} height={600} rx={10} fill="#000" opacity={0.08} />)}
        <Money x={360} y={1120} s={2.6} label="1" />
        {coins.map(([x, y, grp], k) => {
          const t = grp === 1 ? t1 : t2
          return <ellipse key={k} cx={lerp(x, 1080, t)} cy={lerp(y, 760, t)} rx={30} ry={12} fill={k === 0 ? '#C9D3DE' : '#D8904A'} stroke="#8A5A2A" strokeWidth={3} opacity={grp === 2 ? on(f, n15 - 6, 6) : 1} />
        })}
        <BigHand x={lerp(1000, 760, Math.sin(hand * Math.PI))} y={lerp(700, 1080, Math.sin(hand * Math.PI))} rot={-140} s={1.1} grip sleeve={['#5A6270', '#3A4250']} />
        <Tag f={f} at={n12} x={760} y={980} text="12¢" s={1.3} />
        <Tag f={f} at={dollarW} x={360} y={880} text="$1" s={1.3} color="#E4FFE4" />
        <Pill f={f} at={n12} text="12¢ OF EVERY $1" until={biggest} />
        <Pill f={f} at={biggest} text="BIGGEST AIRPORTS: 15¢+" color="#FFFFFF" bg="#2B8FE0" />
        <Grade id="ap3" tint="#FFB070" tintO={0.12} />
      </g>
    )
  }
  // # 'split': your sandwich on the counter; about $2 of it slides across to the airport boss
  const t = easeInOut(span(f, n2, straight + 16))
  return (
    <g>
      <CafeSet id="ap4" f={f} at={s18} barista={false} />
      <Cast who="investor" pose={act(f, [[s18, 'idle', 'smug'], [straight, 'receive', 'smiling']])} at={HERO(860, FLOOR, 1.15)} f={f} flip seed={8} />
      <rect x={0} y={1180} width={SW} height={30} fill="#F6CB86" /><rect x={0} y={1210} width={SW} height={SH} fill="#C27A3E" />
      <Sandwich x={300} y={1180} s={2} />
      <Money x={lerp(320, 820, t)} y={1100 - Math.sin(t * Math.PI) * 160} s={1.1} r={t * 20} label="2" />
      <Pill f={f} at={n2} text="≈$2 TO THE AIRPORT" color="#FFFFFF" bg="#2B8FE0" />
      <Grade id="ap4" tint="#FFB070" tintO={0.12} />
    </g>
  )
}

// ============================================================ 5: stop 2 — building the cafe (s19–s21)
const ApBuild: React.FC<PieceProps> = ({ f, c }) => {
  const s19 = c('s19'), shop = c('s19:shop'), look = c('s19:look'), cafe = c('s19:cafe'), s20 = c('s20'), security = c('s20:security'), n450 = c('s20:450'), n2000 = c('s20:2000')
  const s21 = c('s21'), town = c('s21:town'), n56 = c('s21:56'), n36 = c('s21:36'), same = c('s21:same')
  const shot = cut(f, [[s19, 'stop2'], [look, 'around'], [s20, 'build'], [s21, 'compare']])
  if (shot === 'stop2' || shot === 'around') {
    // # STOP 2: the shop — you look around the little cafe (the camera pans with your eyes)
    const cam = shot === 'around' ? camAt(f, [[look, 360, 960, 1.15], [cafe, 760, 960, 1.15]], 40) : { x: 540, y: 960, z: 1 }
    const pose = act(f, [[s19, 'idle', 'neutral'], [look, 'lookFar', 'thinking']])
    return <g><Shot cam={cam}><CafeSet id="ap5" f={f} at={s19} /><Cast who="hero" pose={pose} at={CAFE_HERO} f={f} /></Shot>
      <Pill f={f} at={shop} text="STOP 2: THE SHOP" color="#FFFFFF" bg="#E5484D" /><Grade id="ap5" tint="#FFB070" tintO={0.12} /></g>
  }
  if (shot === 'build') {
    // # building it past security: scaffolding, a worker, a price tower rising per square foot
    const h = lerp(0, 0.25, on(f, n450, 12)) + lerp(0, 0.75, on(f, n2000, 20))
    return (
      <g>
        <Wall id="ap6" top="#FFD25A" bottom="#FFF1C0" stripe="#FFFFFF" />
        {[0, 1, 2].map((k) => <g key={k}><rect x={60} y={500 + k * 300} width={560} height={20} fill="#C98A4A" /></g>)}
        {[60, 340, 600].map((x) => <rect key={x} x={x} y={480} width={20} height={1080} fill="#C98A4A" />)}
        {Array.from({ length: 8 }, (_, k) => <rect key={k} x={60 + (k % 2) * 300} y={540 + k * 120} width={240} height={14} fill="#E5484D" transform={`rotate(-30 ${180 + (k % 2) * 300} ${540 + k * 120})`} opacity={0.5} />)}
        <Tiles a="#F4EBDD" b="#E2D3BC" />
        <Cast who="worker" pose={act(f, [[s20, 'carryHeavy', 'neutral']])} at={HERO(330, FLOOR, 1.15)} f={f} seed={4} />
        <g transform="translate(860 1500)" opacity={on(f, security, 8)}><rect x={-90} y={-1000 * h} width={180} height={1000 * h} rx={12} fill="#2B8FE0" />
          {Array.from({ length: Math.floor(h * 20) }, (_, k) => <rect key={k} x={-90} y={-k * 50 - 50} width={180} height={4} fill="#FFFFFF" opacity={0.5} />)}</g>
        <Tag f={f} at={n450} x={860} y={1180} text="$450" s={1.2} />
        <Tag f={f} at={n2000} x={860} y={440} text="$2,000" s={1.2} />
        <Pill f={f} at={security} text="PER SQUARE FOOT" y={300} />
        <Grade id="ap6" tint="#FFC060" tintO={0.1} />
      </g>
    )
  }
  // # 'compare': two building sites side by side — in town one painter and a short stack of coins; at the airport a guard,
  // # a scanner, a crew carrying everything through it, and a tower of coins
  const g1 = on(f, n56, 12), g2 = easeOut(span(f, n36, n36 + 40))
  // # one worker carries a crate through the scanner arch and stops short of the coin tower (never overlapping it)
  const crew = [walking(f, s21, s21 + 110, 690, 870, 'neutral')]
  return (
    <g>
      <rect width={SW / 2} height={SH} fill="#FFE7A6" /><rect x={SW / 2} width={SW / 2} height={SH} fill="#BDE8FF" />
      <Paper h={1400} c="#C98A4A" kind="dot" o={0.3} />
      {/* # town: a street with a little cafe being painted */}
      {[[30, 520, 110], [150, 460, 90]].map(([x, y, w], k) => <rect key={k} x={x} y={y} width={w} height={1400 - y} fill="#FFC27A" opacity={0.7} />)}
      <rect x={60} y={820} width={420} height={580} fill="#FFFFFF" /><path d="M40 820 L500 820 L470 760 L70 760 Z" fill="#E5484D" />
      <rect x={300} y={1000} width={150} height={400} fill="#FFE0B0" />
      <Cast who="worker" pose={act(f, [[s21, 'push', 'neutral', 'pull', 18]])} at={{ x: 200, y: 1400, scale: 0.8 }} f={f} seed={4} />
      {/* # airport: fence, scanner arch, a guard waving the crew through */}
      <rect x={560} y={620} width={520} height={780} fill="#E9EEF3" /><Plane x={820} y={520} s={0.7} />
      {Array.from({ length: 10 }, (_, k) => <rect key={k} x={560 + k * 54} y={1100} width={8} height={300} fill="#9AA9B8" />)}<rect x={560} y={1100} width={520} height={10} fill="#9AA9B8" />
      <rect x={760} y={960} width={20} height={440} fill="#C9D3DE" /><rect x={900} y={960} width={20} height={440} fill="#C9D3DE" /><rect x={760} y={940} width={160} height={30} rx={8} fill="#AEB9C6" />
      <Cast who="investorF" pose={act(f, [[s21, 'waveA', 'neutral', 'waveB', 16]])} at={{ x: 610, y: 1400, scale: 0.75 }} f={f} seed={6} />
      {crew.map((w, k) => {
        // # arms in the carry pose while the legs walk; the crate sits in the hands, below the face
        const pose = w.pose ? { ...w.pose, r: getPose('carry').r, l: getPose('carry').l } : getPose('carry')
        const at = { x: w.x, y: 1400, scale: 0.7 }, hp = handOf(pose, at)
        return <g key={k}><Cast who="worker" pose={pose} at={at} f={f} seed={4 + k} />
          <rect x={hp.x - 44} y={hp.y - 34} width={88} height={60} rx={6} fill="#C98A4A" /><rect x={hp.x - 44} y={hp.y - 34} width={88} height={12} fill="#000" opacity={0.12} /></g>
      })}
      <text x={270} y={430} textAnchor="middle" fill="#3A2416" style={{ font: '400 72px "Bebas Neue"', letterSpacing: 6 }} opacity={on(f, town, 6)}>IN TOWN</text>
      <text x={810} y={430} textAnchor="middle" fill="#1A3A5A" style={{ font: '400 72px "Bebas Neue"', letterSpacing: 6 }} opacity={on(f, n36, 6)}>AIRPORT</text>
      <Tiles a="#E9EEF3" b="#C9D3DE" y={1400} />
      {/* # what each square foot costs, as coin stacks */}
      {Array.from({ length: 2 }, (_, k) => <ellipse key={k} cx={460} cy={1390 - k * 14 - 10} rx={46} ry={12} fill="#F2C14E" stroke="#B8862E" strokeWidth={3} opacity={g1} />)}
      {Array.from({ length: 40 }, (_, k) => <ellipse key={k} cx={1030} cy={1390 - k * 18 - 10} rx={40} ry={11} fill="#F2C14E" stroke="#B8862E" strokeWidth={3} opacity={k / 40 < g2 ? 1 : 0} />)}
      <Tag f={f} at={n56} x={420} y={1220} text="$56" s={1.1} />
      <Pill f={f} at={n36} text="UP TO 36× MORE" color="#FFFFFF" bg="#E5484D" />
      <Pill f={f} at={same} text="SAME CAFE" y={1560} />
      <Grade id="ap7" tint="#FFE07A" tintO={0.06} vig={0.35} />
    </g>
  )
}

// ============================================================ 6: stop 3 — the delivery (s22–s27)
const XrayItem: React.FC<{ kind: 'bread' | 'crate' | 'cheese'; o: number; x: number }> = ({ kind, o, x }) => (
  <g opacity={o} transform={`translate(${x} 0)`} stroke="#7FE0FF" strokeWidth={4} fill="none">
    {kind === 'bread' && <ellipse cx={0} cy={0} rx={40} ry={24} />}
    {kind === 'crate' && <g><rect x={-40} y={-30} width={80} height={60} />{[-20, 0, 20].map((d) => <rect key={d} x={d - 6} y={-50} width={12} height={30} />)}</g>}
    {kind === 'cheese' && <path d="M-36 20 L36 20 L36 -10 L-36 -24 Z" />}
  </g>
)
const ApDelivery: React.FC<PieceProps> = ({ f, c }) => {
  const s22 = c('s22'), delivery = c('s22:delivery'), shoes = c('s22:shoes'), s23 = c('s23'), bread = c('s23:bread'), drinks = c('s23:drinks'), cheese = c('s23:cheese'), secW = c('s23:security'), you = c('s23:you')
  const s24 = c('s24'), badges = c('s24:badges'), weeks = c('s24:weeks'), s25 = c('s25'), count = c('s25:count'), knives = c('s25:knives'), day = c('s25:day')
  const s26 = c('s26'), inside = c('s26:inside'), s27 = c('s27'), bite = c('s27:bite'), fine = c('s27:fine')
  const shot = cut(f, [[s22, 'stop3'], [shoes, 'flash'], [s23, 'xray'], [s24, 'badge'], [s25, 'knives'], [s26, 'inside'], [s27, 'bite']])
  if (shot === 'stop3') {
    // # STOP 3: a delivery van at the service door, crates of bread and drinks
    return (
      <g>
        <rect width={SW} height={SH} fill="#9FDCFF" />{[[180, 200], [620, 140], [930, 260]].map(([x, y], k) => <g key={k}><ellipse cx={x} cy={y} rx={110} ry={44} fill="#FFFFFF" /><ellipse cx={x - 60} cy={y + 14} rx={60} ry={34} fill="#FFFFFF" /></g>)}
        <rect x={0} y={500} width={SW} height={1060} fill="#E9EEF3" /><Bricks y0={500} y1={1560} c="#C9D3DE" />
        {[0, 1, 2].map((k) => <rect key={k} x={990} y={1380 - k * 90} width={80} height={80} rx={6} fill="#C98A4A" />)}
        <rect x={600} y={760} width={360} height={800} fill="#9AA9B8" /><text x={780} y={720} textAnchor="middle" fill="#2F3A4A" style={{ font: '400 56px "Bebas Neue"', letterSpacing: 4 }}>SERVICE DOOR</text>
        <g transform="translate(300 1560)"><rect x={-260} y={-460} width={460} height={400} rx={20} fill="#FFFFFF" /><rect x={200} y={-360} width={140} height={300} rx={20} fill="#FFFFFF" /><rect x={220} y={-340} width={100} height={110} rx={10} fill="#BDE8FF" />
          <rect x={-260} y={-120} width={600} height={60} fill="#2FA38A" /><circle cx={-140} cy={-50} r={56} fill="#2F3A4A" /><circle cx={240} cy={-50} r={56} fill="#2F3A4A" />
          <text x={-30} y={-280} textAnchor="middle" fill="#2FA38A" style={{ font: '400 64px "Bebas Neue"', letterSpacing: 4 }}>FRESH BREAD CO.</text></g>
        <Tiles a="#C9D3DE" b="#AEB9C6" y={1560} />
        {(() => { const w = walking(f, s22, s22 + 100, 380, 720, 'neutral'); const pose = w.pose ? { ...w.pose, r: getPose('carry').r, l: getPose('carry').l } : act(f, [[s22 + 100, 'carry', 'neutral']]); const at2 = HERO(w.x, FLOOR, 1.1); const hp = handOf(pose, at2)
          return <g><Cast who="worker" pose={pose} at={at2} f={f} seed={4} /><rect x={hp.x - 70} y={hp.y - 60} width={140} height={90} rx={8} fill="#C98A4A" /><text x={hp.x} y={hp.y} textAnchor="middle" fill="#5A3A1A" style={{ font: '800 20px "Inter"' }}>BREAD</text></g> })()}
        <Pill f={f} at={delivery} text="STOP 3: THE DELIVERY" color="#FFFFFF" bg="#2FA38A" />
        <Grade id="ap8" tint="#9FDCFF" tintO={0.1} />
      </g>
    )
  }
  if (shot === 'flash' || shot === 'xray') {
    // # remember your shoes? the same belt: bread, drinks and cheese roll through the X-ray — just like you
    const xray = shot === 'xray' ? <g><XrayItem kind="bread" o={on(f, bread, 6)} x={-80} /><XrayItem kind="crate" o={on(f, drinks, 6)} x={10} /><XrayItem kind="cheese" o={on(f, cheese, 6)} x={90} /></g> : undefined
    const pose = shot === 'flash' ? act(f, [[shoes, 'reachDown', 'worried']]) : act(f, [[s23, 'push', 'neutral']])
    return <g><SecuritySet id="ap9" f={f} xray={xray} at={shoes} />
      {shot === 'flash' ? <Cast who="hero" pose={pose} at={HERO(200)} f={f} /> : <Cast who="worker" pose={pose} at={SEC_HERO} f={f} seed={4} />}
      {shot === 'xray' && <g>{[['bread', bread], ['crate', drinks], ['cheese', cheese]].map(([k, at], i) => <g key={i} opacity={on(f, at as number, 6)} transform={`translate(${lerp(500, 700, easeInOut(span(f, at as number, (at as number) + 40)))} ${BELT_TOP - 4})`}>
        {k === 'bread' && <Food kind="bread" x={0} y={0} s={1.3} />}{k === 'crate' && <g><rect x={-60} y={-80} width={120} height={80} rx={6} fill="#E5484D" />{[-30, 0, 30].map((d) => <rect key={d} x={d - 10} y={-130} width={20} height={56} rx={6} fill="#4FB6F0" />)}</g>}
        {k === 'cheese' && <path d="M-50 0 L50 0 L50 -40 L-50 -64 Z" fill="#FFD25A" />}</g>)}</g>}
      {shot === 'xray' && f >= you && <Cast who="hero" pose={act(f, [[you, 'point', 'smiling']])} at={HERO(120, FLOOR, 1.15)} f={f} />}
      {shot === 'flash' && <Pill f={f} at={shoes} text="SHOES OFF, REMEMBER?" />}
      {shot === 'xray' && <Pill f={f} at={secW} text="THROUGH SECURITY TOO" until={you} />}
      {shot === 'xray' && <Pill f={f} at={you} text="JUST LIKE YOU" />}
      <Grade id="ap9" tint="#7AE0C8" tintO={0.1} /></g>
  }
  if (shot === 'badge') {
    // # the badge office: a cafe worker waits while the calendar pages turn — weeks for one badge
    const pages = Math.round(lerp(0, 3, easeInOut(span(f, weeks - 10, weeks + 30))))
    return (
      <g>
        <Wall id="apa" top="#A98CFF" bottom="#E8E0FF" stripe="#FFFFFF" />
        <rect x={0} y={250} width={SW} height={90} fill="#6A4AD8" /><text x={540} y={315} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 64px "Bebas Neue"', letterSpacing: 8 }}>ID BADGE OFFICE</text>
        <g transform="translate(800 640)"><rect x={-160} y={-170} width={320} height={340} rx={16} fill="#FFFFFF" /><rect x={-160} y={-170} width={320} height={80} rx={16} fill="#E5484D" />
          <text y={-112} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 50px "Bebas Neue"', letterSpacing: 4 }}>WEEK {1 + pages}</text>
          {Array.from({ length: 21 }, (_, k) => <rect key={k} x={-140 + (k % 7) * 40} y={-70 + Math.floor(k / 7) * 60} width={30} height={40} rx={4} fill={k < (pages + 1) * 7 ? '#C9D3DE' : '#EEF3F7'} />)}</g>
        <Tiles a="#F4F0FF" b="#E0D8FF" y={1330} />
        <SeatRow x0={60} n={2} c="#6A4AD8" />
        <Cast who="roomie" pose={act(f, [[s24, 'sit', 'neutral'], [weeks, { ...getPose('sit'), head: -8 }, 'worried']])} at={seatAt(230, GATE_SEAT, 1.15)} f={f} seed={6} shadow={false} />
        <g opacity={on(f, badges, 8)}><Badge x={800} y={1150} s={1.3} /></g>
        <Pill f={f} at={weeks} text="BADGES TAKE WEEKS" />
        <Grade id="apa" tint="#C8A0FF" tintO={0.1} />
      </g>
    )
  }
  if (shot === 'knives') {
    // # hands-only: in the cafe kitchen, knives counted on a tray — again and again through the day
    const n = clamp01((f - count) / 6) * 4
    return (
      <g>
        <rect width={SW} height={SH} fill="#2FB7A6" />
        {Array.from({ length: 12 }, (_, r) => Array.from({ length: 8 }, (_, c2) => <rect key={`${r}-${c2}`} x={c2 * 140 + (r % 2) * 70} y={r * 110} width={130} height={100} rx={6} fill="#5FD3C2" opacity={0.5} />))}
        <Cone id="apk" x={540} y0={0} y1={1240} w0={260} w1={1000} color="#FFE7B0" o={0.4} />
        <rect x={0} y={1180} width={SW} height={40} fill="#DDE6EE" /><rect x={0} y={1220} width={SW} height={SH} fill="#9AA9B8" />
        <rect x={200} y={1100} width={680} height={90} rx={12} fill="#C9D3DE" />
        {Array.from({ length: 4 }, (_, k) => <g key={k} opacity={n > k ? 1 : 0.35}><Knife x={300 + k * 160} y={1150} r={90} s={1.4} /></g>)}
        {Array.from({ length: 4 }, (_, k) => <g key={k} opacity={on(f, count + k * 6, 4)}><circle cx={300 + k * 160} cy={1000} r={36} fill="#FFFFFF" /><text x={300 + k * 160} y={1016} textAnchor="middle" fill="#2FA38A" style={{ font: '800 44px "Inter"' }}>{k + 1}</text></g>)}
        <BigHand x={lerp(300, 780, clamp01((f - count) / 24))} y={1340} rot={-10} s={1} />
        <Pill f={f} at={knives} text="KNIVES: COUNTED" until={day} /><Pill f={f} at={day} text="SEVERAL TIMES A DAY" />
        <Grade id="apk" tint="#FFCF80" tintO={0.1} />
      </g>
    )
  }
  if (shot === 'inside') {
    // # hands-only: your hands hold the $15 sandwich over the cafe counter; four stickers land on its wrapper,
    // # one per cost — the airport, the building, the badge, the knives
    const spots: [number, number][] = [[300, 900], [780, 900], [380, 1150], [700, 1150]]
    return (
      <g>
        <Soft id="apin-bg" blur={14}><CafeSet id="apin-c" f={f} at={s26} /></Soft>
        <rect width={SW} height={SH} fill="#FFE7A6" opacity={0.2} />
        <path d="M200 1240 L880 1240 L760 760 L320 760 Z" fill="#FFFFFF" stroke="#E2D3BC" strokeWidth={6} />
        <g transform="translate(540 1150) scale(3.4)"><Sandwich x={0} y={0} /></g>
        <BigHand x={260} y={1330} rot={34} s={1.2} grip /><BigHand x={820} y={1330} rot={-34} s={1.2} grip />
        {spots.map(([x, y], k) => {
          const t = easeOut(span(f, inside + k * 5, inside + k * 5 + 10))
          return <g key={k} opacity={t} transform={`translate(${x} ${y - (1 - t) * 120}) rotate(${(k % 2 ? 8 : -8)}) scale(${0.6 + 0.4 * t})`}>
            <circle r={78} fill="#FFFFFF" stroke={['#2B8FE0', '#F2C14E', '#7A4AD8', '#2FA38A'][k]} strokeWidth={10} />
            {k === 0 && <path d="M-36 22 L-36 -18 L0 -44 L36 -18 L36 22 Z" fill="#2B8FE0" />}
            {k === 1 && <g><rect x={-36} y={-40} width={12} height={80} fill="#C98A4A" /><rect x={24} y={-40} width={12} height={80} fill="#C98A4A" /><rect x={-40} y={-10} width={80} height={12} fill="#C98A4A" /></g>}
            {k === 2 && <Badge x={0} y={0} s={0.34} />}
            {k === 3 && <Knife x={0} y={34} r={30} s={0.6} />}
          </g>
        })}
        <Tag f={f} at={s26} x={540} y={620} text="$15" s={1.4} />
        <Pill f={f} at={inside} text="ALL INSIDE YOUR $15" />
        <Grade id="apin" tint="#FFB070" tintO={0.12} />
      </g>
    )
  }
  // # 'bite': back at the gate seat, you take a bite. It's… fine.
  const seat = seatAt(500, GATE_SEAT, HERO_S)
  const pose = act(f, [[s27, POSE_X.sitBiteDown, 'neutral'], [bite - 6, POSE_X.sitBiteUp, 'neutral'], [fine, POSE_X.sitBiteDown, 'neutral']])
  const hp = handOf(pose, seat)
  return <g><GateSet id="apb2" f={f} at={s27} /><SeatRow x0={80} n={6} c="#E5484D" f={f} sitters={[[0, 'buyer'], [4, 'investorF'], [5, 'roomie2']]} /><Cast who="hero" pose={pose} at={{ ...seat, y: seat.y + 30 }} f={f} shadow={false} />
    <Sandwich x={hp.x} y={hp.y + 40} s={0.7} bitten={f >= bite} />
    <Pill f={f} at={fine} text="IT'S… FINE" /><Grade id="apb2" tint="#FFB04A" tintO={0.12} /></g>
}

// ============================================================ 7: the twist (s28–s32)
const ApTwist: React.FC<PieceProps> = ({ f, c }) => {
  const s28 = c('s28'), twist = c('s28:twist'), rules = c('s28:rules'), crazy = c('s28:crazy'), s29 = c('s29'), york = c('s29:york'), foodW = c('s29:food'), n10 = c('s29:10'), outside = c('s29:outside')
  const s30 = c('s30'), laguardia = c('s30:laguardia'), n27 = c('s30:27'), beer = c('s30:beer'), s31 = c('s31'), checked = c('s31:checked'), justified = c('s31:justified'), n25 = c('s31:25'), back = c('s31:back')
  const s32 = c('s32'), exist = c('s32:exist'), know = c('s32:know')
  const shot = cut(f, [[s28, 'book'], [s29, 'cap'], [s30, 'bar'], [s31, 'inspect'], [n25, 'refund'], [s32, 'smile']])
  if (shot === 'book') {
    // # the twist: an open rule book under a spotlight — rules against crazy prices
    return (
      <g>
        <Wall id="apr1" top="#FFD25A" bottom="#FF9E50" stripe="#FFFFFF" h={1300} /><Paper h={1300} c="#FFFFFF" kind="dot" o={0.35} />
        {[0, 1].map((r2) => <g key={r2}><rect x={0} y={420 + r2 * 200} width={SW} height={16} fill="#7A3A22" />{Array.from({ length: 16 }, (_, k) => <rect key={k} x={20 + k * 66} y={300 + r2 * 200} width={50} height={120} rx={4} fill={['#2B8FE0', '#E5484D', '#2FA38A', '#7A4AD8'][(k + r2) % 4]} opacity={0.8} />)}</g>)}
        <Cone id="apr1" x={540} y0={0} y1={1300} w0={200} w1={1000} color="#FFFFFF" o={0.4} />
        <Planks y={1300} />
        <g transform="translate(540 1100)" opacity={on(f, rules, 8)}>
          <path d="M0 0 L-380 -40 L-380 -420 L0 -380 Z" fill="#FFFFFF" /><path d="M0 0 L380 -40 L380 -420 L0 -380 Z" fill="#F4F0E6" />
          {[0, 1, 2, 3, 4].map((l) => <g key={l}><rect x={-330} y={-350 + l * 60} width={280} height={12} rx={6} fill="#C9D3DE" /><rect x={50} y={-350 + l * 60} width={280} height={12} rx={6} fill="#C9D3DE" /></g>)}
          <g opacity={on(f, crazy, 8)}><rect x={60} y={-140} width={260} height={70} rx={10} fill="#FFE1D6" /><text x={190} y={-92} textAnchor="middle" fill="#E5484D" style={{ font: '800 30px "Inter"' }}>PRICE CAP</text></g>
          <rect x={-12} y={-400} width={24} height={400} fill="#E9B871" />
        </g>
        <Pill f={f} at={twist} text="THE TWIST" color="#FFFFFF" bg="#E5484D" />
        <Grade id="apr1" tint="#FF9A4A" tintO={0.1} vig={0.45} />
      </g>
    )
  }
  if (shot === 'cap') {
    // # New York: the street-price tag vs the airport tag, which may only be 10% taller
    const g = on(f, n10, 12)
    return (
      <g>
        <rect width={SW} height={SH} fill="#FFC2A0" />
        {[[60, 600, 140], [220, 420, 120], [360, 700, 160], [540, 300, 130], [690, 520, 150], [860, 380, 160]].map(([x, y, w], k) => <g key={k}><rect x={x} y={y} width={w} height={1330 - y} fill={k % 2 ? '#FF9E7A' : '#E5806A'} />
          {Array.from({ length: Math.floor((1330 - y) / 80) }, (_, r) => <rect key={r} x={x + 20} y={y + 30 + r * 80} width={w - 40} height={30} fill="#FFE7A6" opacity={0.7} />)}</g>)}
        <text x={540} y={250} textAnchor="middle" fill="#7A2A1E" style={{ font: '400 90px "Bebas Neue"', letterSpacing: 8 }} opacity={on(f, york, 8)}>NEW YORK AIRPORTS</text>
        <rect x={0} y={1330} width={SW} height={SH} fill="#FFF4DE" />
        <g opacity={on(f, foodW, 8)}><Sandwich x={360} y={900} s={1.1} /><Sandwich x={720} y={860 - 40 * g} s={1.1} /></g>
        <rect x={280} y={1330 - 400} width={160} height={400} rx={10} fill="#2FA38A" /><rect x={640} y={1330 - 400 - 40 * g} width={160} height={400 + 40 * g} rx={10} fill="#2B8FE0" />
        <text x={360} y={1400} textAnchor="middle" fill="#3A2416" style={{ font: '800 34px "Inter"' }}>STREET</text><text x={720} y={1400} textAnchor="middle" fill="#3A2416" style={{ font: '800 34px "Inter"' }}>AIRPORT</text>
        <Tag f={f} at={n10} x={720} y={840} text="+10% MAX" s={1.1} />
        <Pill f={f} at={outside} text="NO MORE THAN +10%" />
        <Grade id="apc2" tint="#FF9A6A" tintO={0.1} />
      </g>
    )
  }
  if (shot === 'bar') {
    // # one bar at LaGuardia: amber light, a big beer… and a $27 bill. The customer chokes.
    const pose = act(f, [[s30, 'idle', 'smiling'], [n27, 'shock', 'shocked']])
    return (
      <g>
        <Wall id="apbr" top="#C8702A" bottom="#FFC27A" stripe="#FFFFFF" />
        {Array.from({ length: 4 }, (_, r) => <g key={r}><rect x={80} y={420 + r * 170} width={920} height={14} fill="#7A3A22" />{Array.from({ length: 10 }, (_, k) => <rect key={k} x={110 + k * 90} y={330 + r * 170} width={40} height={90} rx={10} fill={['#5DBB4C', '#E5484D', '#F2C14E', '#7FB8E0'][(k + r) % 4]} opacity={0.85} />)}</g>)}
        {[260, 820].map((x) => <Pendant key={x} id="apbr" x={x} y={240} to={1200} spread={420} color="#FFC86B" />)}
        <text x={540} y={210} textAnchor="middle" fill="#FFF3DC" style={{ font: '400 70px "Bebas Neue"', letterSpacing: 8 }} opacity={on(f, laguardia, 8)}>LAGUARDIA · TERMINAL BAR</text>
        <Cast who="buyer" pose={pose} at={HERO(420, FLOOR, 1.25)} f={f} seed={9} />
        <rect x={0} y={1200} width={SW} height={40} fill="#E9B871" /><rect x={0} y={1240} width={SW} height={SH} fill="#7A3A22" />
        <g transform="translate(760 1200)"><rect x={-60} y={-200} width={120} height={200} rx={14} fill="#F2C14E" opacity={0.9} /><rect x={-60} y={-220} width={120} height={40} rx={14} fill="#FFFFFF" /><path d="M60 -160 Q110 -130 60 -60" stroke="#FFFFFF" strokeWidth={14} fill="none" opacity={0.8} /></g>
        <Tag f={f} at={n27} x={760} y={880} text="$27" s={1.6} color="#FFE1D6" />
        <Pill f={f} at={beer} text="$27 FOR A BEER" color="#FFFFFF" bg="#E5484D" />
        <Grade id="apbr" tint="#FFA040" tintO={0.12} />
      </g>
    )
  }
  if (shot === 'inspect') {
    // # the people who run the airport check it, clipboard in hand: NOT JUSTIFIED
    const pose = act(f, [[s31, 'read', 'thinking'], [justified - 4, 'stop', 'angry']])
    return (
      <g>
        <Wall id="apin2" top="#C8702A" bottom="#FFC27A" stripe="#FFFFFF" /><Paper c="#FFE2A8" kind="diamond" o={0.22} />
        {Array.from({ length: 4 }, (_, r2) => <g key={r2}><rect x={80} y={420 + r2 * 170} width={920} height={14} fill="#7A3A22" />{Array.from({ length: 10 }, (_, k) => <rect key={k} x={110 + k * 90} y={330 + r2 * 170} width={40} height={90} rx={10} fill={['#5DBB4C', '#E5484D', '#F2C14E', '#7FB8E0'][(k + r2) % 4]} opacity={0.85} />)}</g>)}
        <rect x={0} y={1200} width={SW} height={40} fill="#E9B871" /><rect x={0} y={1240} width={SW} height={SH} fill="#7A3A22" />
        <Cast who="investorF" pose={pose} at={HERO(420, FLOOR, 1.25)} f={f} seed={6} />
        <rect x={0} y={1240} width={SW} height={SH} fill="#7A3A22" />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={30 + k * 180} y={1290} width={150} height={260} rx={10} fill="#000" opacity={0.12} />)}
        <g transform="translate(800 820) rotate(-8)" opacity={on(f, justified, 6)}><rect x={-230} y={-80} width={460} height={160} rx={16} fill="none" stroke="#E5484D" strokeWidth={14} />
          <text y={28} textAnchor="middle" fill="#E5484D" style={{ font: '400 84px "Bebas Neue"', letterSpacing: 6 }}>NOT JUSTIFIED</text></g>
        <Pill f={f} at={checked} text="THE AIRPORT CHECKED" />
        <Grade id="apin2" tint="#FFA040" tintO={0.12} />
      </g>
    )
  }
  if (shot === 'refund') {
    // # at the airport's service desk the customers come forward one by one and get their money back
    // # (the camera moves along the queue — the line is the point)
    const line: [string, number][] = [['buyer', 9], ['guest', 11], ['roomie', 6], ['coder', 3], ['guest2', 5], ['roomie2', 8]]
    const served = (k: number) => n25 + 4 + k * 9
    const cam = camAt(f, [[n25, 560, 960, 1], [n25 + 16, 1180, 960, 1]], 70)
    const count = Math.round(lerp(1, 25, clamp01((f - n25) / 54)))
    return (
      <g>
        <Shot cam={cam} ww={1900}>
          <Terminal id="aprf" w={1900} f={f} at={n25} crowd={false} />
          <g transform="translate(300 560)"><rect x={-200} y={-70} width={400} height={140} rx={16} fill="#2FA38A" /><text y={26} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 80px "Bebas Neue"', letterSpacing: 6 }}>REFUNDS</text></g>
          <Cast who="investorF" pose={act(f, [[n25, 'offer', 'smiling', 'receive', 9]])} at={{ x: 300, y: 1420, scale: 1.05 }} f={f} seed={6} shadow={false} />
          <rect x={60} y={1180} width={480} height={30} rx={8} fill="#E9B871" /><rect x={74} y={1210} width={452} height={SH} fill="#2F7A6A" />
          {line.map(([who, seed], k) => {
            const got = f >= served(k)
            const at = { x: 680 + k * 200, y: FLOOR, scale: 1.0 }
            const pose = got ? act(f, [[served(k), 'thumbsUp', 'smiling']]) : act(f, [[n25, 'idle', 'neutral']])
            const hp = handOf(pose, at, true)
            return <g key={k}><Cast who={who} pose={pose} at={at} f={f} flip seed={seed} />
              {got && <Money x={hp.x} y={hp.y} s={0.45} r={-10} />}</g>
          })}
        </Shot>
        <Pill f={f} at={n25} text={`${count} REFUNDED`} color="#FFFFFF" bg="#2FA38A" />
        <Pill f={f} at={back} text="MONEY BACK" y={380} />
        <Grade id="aprf" tint="#9FDCFF" tintO={0.1} />
      </g>
    )
  }
  // # 'smile': at the gate, you nod — rules exist, you just have to know them
  const pose = act(f, [[s32, 'nodA', 'smiling', 'nodB', 14], [know, 'pointUp', 'smiling']])
  return <g><GateSet id="apsm" f={f} at={s32} /><Cast who="hero" pose={pose} at={HERO(420)} f={f} />
    <Pill f={f} at={exist} text="RULES EXIST" until={know} /><Pill f={f} at={know} text="KNOW THEM" color="#FFFFFF" bg="#2B8FE0" />
    <Soft id="apsm-fg" blur={14}><SeatRow x0={-60} n={2} top={1900} /></Soft><Grade id="apsm" tint="#FFB04A" tintO={0.12} /></g>
}

// ============================================================ 8: the ending (s33 → cta)
const ApEnd: React.FC<PieceProps> = ({ f, c }) => {
  const s33 = c('s33'), eat = c('s33:eat'), leave = c('s33:leave'), s34 = c('s34'), bottle = c('s34:bottle'), allowed = c('s34:allowed'), fill = c('s34:fill'), side = c('s34:side')
  const s35 = c('s35'), crazy = c('s35:crazy'), ask = c('s35:ask'), s36 = c('s36'), sandwich = c('s36:sandwich')
  const s37 = c('s37'), cutW = c('s37:cut'), building = c('s37:building'), stuck = c('s37:stuck'), s38 = c('s38'), worth = c('s38:worth')
  const cta = c('cta'), gym = c('cta:gym'), money = c('cta:money'), every = c('cta:every'), skip = c('cta:skip'), follow = c('cta:follow')
  // # owner 2026-11-22 CTA: "how your gym makes money" → the gym raking in money; "every time you skip a workout" → you
  // # at home watching TV (face clear); "follow for more" → still on the couch, you point the remote and press FOLLOW on the TV (owner picked over the loop)
  const shot = cut(f, [[s33, 'breakfast'], [s34, 'bottle'], [fill, 'fountain'], [s35, 'ask'], [s36, 'three'], [s38, 'gate'], [cta, 'till'], [every, 'gym']])
  if (shot === 'breakfast') {
    // # next time: breakfast at home in the dawn light before you leave
    const seat = seatAt(440, 1330)
    const pose = act(f, [[s33, POSE_X.sitBiteDown, 'smiling', POSE_X.sitBiteUp, 22]])
    return <g><Wall id="ape1" top="#FFB86B" bottom="#FFE7B8" stripe="#FFFFFF" /><Paper c="#FFFFFF" kind="leaf" o={0.3} />
      <Frame x={180} y={460} w={180} h={220} art="#BDE8FF" /><rect x={60} y={760} width={420} height={16} fill="#C98A4A" />{[0, 1, 2, 3].map((k) => <rect key={k} x={80 + k * 100} y={690} width={70} height={70} rx={10} fill={['#E5484D', '#FFD25A', '#2FA38A', '#FFFFFF'][k]} />)}
      <rect x={600} y={300} width={400} height={500} rx={14} fill="#C98A4A" /><rect x={620} y={320} width={360} height={460} fill="#FFD9A0" /><circle cx={800} cy={700} r={110} fill="#FFF1B0" />
      <Rays id="ape1" x={600} y={340} angle={-30} n={5} color="#FFF4D0" o={0.25} />
      <Tiles a="#FFF4DE" b="#F3D7AC" /><Chair x={440} top={1330} /><Cast who="hero" pose={pose} at={seat} f={f} shadow={false} />
      <DinerTable x={520} top={1330} w={700} cloth="#FFD25A" stripe="#FFFFFF" /><Plate x={560} y={1330} /><Food kind="bread" x={560} y={1326} s={0.9} /><Cup x={760} y={1330} s={0.7} kind="coffee" />
      <Pill f={f} at={eat} text="EAT BEFORE YOU LEAVE" /><Grade id="ape1" tint="#FFB070" tintO={0.12} /></g>
  }
  if (shot === 'bottle') {
    // # an EMPTY bottle rides through the X-ray — allowed
    const xray = <g opacity={on(f, bottle, 6)} stroke="#7FE0FF" strokeWidth={4} fill="none"><rect x={-20} y={-60} width={40} height={110} rx={12} /><rect x={-12} y={-80} width={24} height={20} /></g>
    return <g><SecuritySet id="ape2" f={f} xray={xray} at={s34} /><Cast who="hero" pose={act(f, [[s34, 'offer', 'smiling']])} at={SEC_HERO} f={f} />
      <Bottle x={lerp(handOf(getPose('offer'), SEC_HERO).x, 800, easeInOut(span(f, bottle, allowed + 10)))} y={BELT_TOP - 2} s={0.9} />
      <g opacity={on(f, allowed, 6)}><circle cx={200} cy={705} r={22} fill="#5DBB4C" /></g>
      <Pill f={f} at={bottle} text="EMPTY BOTTLE" until={allowed} /><Pill f={f} at={allowed} text="ALLOWED" color="#FFFFFF" bg="#2FA38A" />
      <Grade id="ape2" tint="#7AE0C8" tintO={0.1} /></g>
  }
  if (shot === 'fountain') {
    // # on the other side: you fill it up at the water fountain
    const pose = act(f, [[fill - 4, 'offer', 'smiling']])
    const at = HERO(380), hp = handOf(pose, at)
    const lvl = easeInOut(span(f, fill + 4, side + 20))
    return <g><Terminal id="ape3" f={f} at={fill} /><g transform={`translate(${hp.x + 150} ${hp.y})`}><rect x={-80} y={-300} width={160} height={560} rx={20} fill="#C9D3DE" /><rect x={-60} y={-280} width={120} height={60} rx={10} fill="#4FB6F0" /><rect x={-20} y={-220} width={20} height={40} fill="#AEB9C6" /></g>
      <Cast who="hero" pose={pose} at={at} f={f} />
      <rect x={hp.x + 128} y={hp.y - 178} width={8} height={150} fill="#4FB6F0" opacity={1 - on(f, side + 20, 6)} />
      <Bottle x={hp.x + 130} y={hp.y + 20} s={0.9} fill={lvl} />
      <Pill f={f} at={fill} text="FILL IT UP AFTER SECURITY" /><Grade id="ape3" tint="#9FDCFF" tintO={0.1} /></g>
  }
  if (shot === 'ask') {
    // # if a price looks crazy, ask
    const pose = act(f, [[s35, 'idle', 'thinking'], [ask - 4, 'explain', 'smiling']])
    return <g><CafeSet id="ape4" f={f} at={s35} barista={false} /><Cast who="guest2" pose={act(f, [[ask, 'idle', 'neutral'], [ask + 10, 'nodA', 'smiling']])} at={{ x: 900, y: CAFE_TOP + 150, scale: 1.05 }} f={f} seed={5} shadow={false} />
      <rect x={720} y={CAFE_TOP} width={360} height={30} fill="#F6CB86" /><rect x={720} y={CAFE_TOP + 30} width={360} height={FLOOR - CAFE_TOP} fill="#E9A45A" />
      <Cast who="hero" pose={pose} at={CAFE_HERO} f={f} />
      <Pill f={f} at={crazy} text="PRICE LOOKS CRAZY?" until={ask} /><Pill f={f} at={ask} text="ASK" color="#FFFFFF" bg="#E5484D" />
      <Grade id="ape4" tint="#FFB070" tintO={0.12} /></g>
  }
  if (shot === 'three') {
    // # you at the gate seat with your sandwich; three thought bubbles open in turn, each a tiny living scene:
    // # the airport boss pocketing coins, a crew building past security, you stuck behind the glass
    const seat = seatAt(560, GATE_SEAT, HERO_S)
    const pose = act(f, [[s36, POSE_X.sitBiteDown, 'thinking'], [cutW, { ...POSE_X.sitBiteDown, head: -14 }, 'thinking']])
    const hp = handOf(pose, seat)
    const bub: [number, number, number][] = [[cutW, 280, 520], [building, 800, 520], [stuck, 540, 860]]
    return (
      <g>
        <GateSet id="ape5" f={f} at={s36} />
        <SeatRow x0={130} n={6} f={f} sitters={[[0, 'guest'], [4, 'coder'], [5, 'roomie']]} />
        <Cast who="hero" pose={pose} at={{ ...seat, y: seat.y + 30 }} f={f} shadow={false} />
        <Sandwich x={hp.x} y={hp.y + 40} s={0.7} bitten />
        {bub.map(([at, x, y], k) => {
          const o = on(f, at, 8), s = 0.7 + 0.3 * easeOut(span(f, at, at + 12))
          return <g key={k} opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
            <ellipse rx={230} ry={180} fill="#FFFFFF" stroke="#C9D3DE" strokeWidth={6} />
            {k === 0 && <g><rect x={-170} y={40} width={340} height={20} rx={8} fill="#E9B871" />
              <Cast who="investor" pose={act(f, [[at, 'receive', 'smug', 'idle', 18]])} at={{ x: 0, y: 150, scale: 0.42 }} f={f} seed={8} shadow={false} />
              {[0, 1, 2].map((i) => <ellipse key={i} cx={-60 + i * 40 + 120 * easeInOut(span(f, at + i * 6, at + i * 6 + 20))} cy={36} rx={18} ry={7} fill="#F2C14E" stroke="#B8862E" strokeWidth={2} />)}</g>}
            {k === 1 && <g>{[-150, -50, 50, 150].map((xx) => <rect key={xx} x={xx} y={-140} width={10} height={290} fill="#C98A4A" />)}<rect x={-160} y={-60} width={330} height={10} fill="#C98A4A" />
              <Cast who="worker" pose={act(f, [[at, 'carryHeavy', 'neutral']])} at={{ x: lerp(-120, 120, easeInOut(span(f, at, at + 60))), y: 150, scale: 0.42 }} f={f} seed={4} shadow={false} /></g>}
            {k === 2 && <g><Cast who="hero" pose={act(f, [[at, 'stop', 'worried']])} at={{ x: -60, y: 150, scale: 0.42 }} f={f} shadow={false} />
              <rect x={20} y={-150} width={14} height={300} fill="#C9D3DE" /><rect x={34} y={-150} width={170} height={300} fill="#BDE8FF" opacity={0.5} /></g>}
          </g>
        })}
        {[0, 1].map((k) => <circle key={k} cx={lerp(640, 600, k)} cy={1040 + k * 40} r={22 - k * 8} fill="#FFFFFF" opacity={on(f, cutW, 8)} />)}
        <Pill f={f} at={cutW} text="THE AIRPORT'S CUT" until={building} />
        <Pill f={f} at={building} text="BUILDING PAST SECURITY" until={stuck} />
        <Pill f={f} at={stuck} text="THE PRICE OF BEING STUCK" />
        <Grade id="ape5" tint="#FFB04A" tintO={0.12} />
      </g>
    )
  }
  if (shot === 'gate') {
    // # at the gate window, you stare at your half-eaten sandwich: worth fifteen dollars?
    const pose = act(f, [[s38, { ...getPose('hold'), head: 14 }, 'thinking']])
    const at = HERO(420), hp = handOf(pose, at)
    return <g><GateSet id="ape6" f={f} at={s38} /><Cast who="hero" pose={pose} at={at} f={f} /><Sandwich x={hp.x} y={hp.y} s={0.8} bitten />
      <Pill f={f} at={worth} text="WORTH $15?" color="#FFFFFF" bg="#E5484D" />
      <Soft id="ape6-fg" blur={14}><SeatRow x0={700} n={3} top={1900} /></Soft><Grade id="ape6" tint="#FFB04A" tintO={0.12} /></g>
  }
  if (shot === 'till') {
    // # "how your gym makes money": the gym front desk — a member taps a card, the clerk grins,
    // # and on "money" bills fly into the open till while its total ticks up month after month
    const fly = (k: number) => easeInOut(span(f, gym + k * 3, gym + k * 3 + 12))
    const ticks = Math.min(5, Math.max(0, Math.floor((f - gym - 12) / 3) + 1))
    const regX = 520, regY = DESK_TOP
    return (
      <g>
        <FrontDesk id="ape7a" f={f} at={cta} crowd={false} banner="JOIN FOR $15/MO" clerk={act(f, [[cta, 'idle', 'smiling'], [gym, 'receive', 'smug']])} />
        {/* # a member at the desk taps their card on the reader */}
        <Cast who="guest" pose={act(f, [[cta, 'offer', 'smiling']])} at={{ x: 230, y: FLOOR, scale: HERO_S }} f={f} seed={6} />
        {/* # the till: open drawer, green display with the running total */}
        <g transform={`translate(${regX} ${regY})`}>
          <rect x={-130} y={-150} width={260} height={150} rx={16} fill="#2F3A4A" /><rect x={-110} y={-134} width={220} height={56} rx={8} fill="#7FE0C8" />
          <text y={-92} textAnchor="middle" fill="#0F3A30" style={{ font: '400 52px "Bebas Neue"', letterSpacing: 2 }}>{`$${15 * (1 + ticks)}`}</text>
          <rect x={-150} y={-10} width={300} height={40} rx={8} fill="#5A6A7A" transform={`translate(0 ${12 * on(f, gym, 6)})`} />
        </g>
        {/* # bills fly in from the right one after another */}
        {[0, 1, 2, 3, 4].map((k) => { const t = fly(k); return f >= gym + k * 3 && t < 1 ? <Money key={k} x={lerp(1100, regX, t)} y={lerp(1060 + k * 30, regY - 60, t) - 50 * Math.sin(t * Math.PI)} s={0.8} r={lerp(-30, 0, t)} label="15" /> : null })}
        <Pill f={f} at={cta} text="NEXT: YOUR GYM" />
        <Grade id="ape7a" tint="#FFC060" tintO={0.1} />
      </g>
    )
  }
  if (shot === 'gym') {
    // # owner 2026-11-22: "every time you skip a workout" → you slacking off on the couch watching TV.
    // # Evening living room: you sit back on the sofa, remote in hand, face clear (owner: don't cover his face with a hand),
    // # looking at the TV at the left with a workout show on (the irony); your gym card pinned on the wall, gym bag by the door.
    const at = sofaAt(660)
    const pose = act(f, [[every - 4, { ...SIT, head: -10, expression: 'smiling' }], [skip, { ...SIT, head: -10, lean: -6, expression: 'smug' }], [follow - 3, { ...SIT, head: -10, r: getPose('point').r, expression: 'smiling' }]])
    const glow = 1                                       // # steady TV light (owner rule: no endless flicker)
    const bounce = 8                                     // # the runner on screen, frozen mid-stride
    const card = easeOut(span(f, skip, skip + 12))
    const toTv = f >= follow - 3                          // # the point pose points right; mirror you so it aims at the TV on the left
    const hp = handOf(pose, at, toTv)                    // # the remote sits in your hand
    const press = span(f, follow + 4, follow + 10)        // # FOLLOW button pressed: dips, then turns to FOLLOWING
    return (
      <g>
        <Wall id="ape7" top="#2E7FC0" bottom="#7CC4F0" stripe="#FFFFFF" /><Paper c="#FFFFFF" kind="dot" o={0.16} />
        {/* # evening window: sunset over the city */}
        <rect x={700} y={300} width={320} height={400} rx={12} fill="#C98A4A" /><rect x={718} y={318} width={284} height={364} fill="#FF9A6A" />
        <rect x={718} y={318} width={284} height={150} fill="#7A5AA8" opacity={0.55} /><circle cx={930} cy={560} r={60} fill="#FFD27A" />
        {[[740, 560, 60, 122], [820, 520, 70, 162], [920, 590, 70, 92]].map(([x, y, w, h], k) => <g key={k}><rect x={x} y={y} width={w} height={h} fill="#4A3A7A" />
          {Array.from({ length: 4 }, (_, j) => <rect key={j} x={x + 10 + (j % 2) * 26} y={y + 16 + Math.floor(j / 2) * 40} width={14} height={18} fill="#FFE07A" opacity={0.85} />)}</g>)}
        <rect x={856} y={318} width={8} height={364} fill="#C98A4A" />
        {/* # cork board with the unused GYM card pinned on it */}
        <rect x={340} y={420} width={300} height={240} rx={12} fill="#C98A4A" /><rect x={356} y={436} width={268} height={208} fill="#E2B27A" />
        {[[380, 460], [560, 470], [400, 600], [590, 610]].map(([x, y], k) => <rect key={k} x={x} y={y} width={36} height={28} fill={['#FFFFFF', '#FFD25A', '#BDE8FF', '#FF9A7A'][k]} transform={`rotate(${k * 9 - 12} ${x} ${y})`} />)}
        <g transform={`translate(490 540) scale(${0.85 + 0.25 * card}) rotate(-6)`}><rect x={-90} y={-56} width={180} height={112} rx={12} fill="#E5484D" />
          <text y={-6} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 40px "Bebas Neue"', letterSpacing: 3 }}>GYM MEMBER</text>
          <rect x={-70} y={18} width={80} height={10} rx={4} fill="#FFFFFF" opacity={0.7} /><circle cx={58} cy={30} r={14} fill="#FFFFFF" opacity={0.8} /><circle cy={-48} r={9} fill="#2F3A4A" /></g>
        {/* # cobweb in the card's corner once you skip */}
        <g opacity={on(f, skip, 10)} stroke="#FFFFFF" strokeWidth={2} fill="none">
          <path d="M586 588 l40 -40 M586 588 l46 -6 M586 588 l8 -46" /><path d="M600 574 q10 -4 14 -16 M612 566 q10 2 18 -6" /></g>
        {/* # floor lamp at the far right, warm cone */}
        <g transform="translate(1030 1330)"><rect x={-6} y={-460} width={12} height={460} fill="#3A2416" /><path d="M-60 -460 L60 -460 L40 -540 L-40 -540 Z" fill="#FFC93C" /></g>
        <Cone id="ape7-l" x={1030} y0={1330 - 460} y1={1600} w0={100} w1={360} color="#FFE7A6" o={0.3} />
        <Planks y={1330} a="#C27A3E" b="#A8622E" />
        <ellipse cx={600} cy={1730} rx={500} ry={100} fill="#FFD25A" opacity={0.6} />
        {/* # TV on a low stand at the left, its blue glow washing over the sofa */}
        <LightPool id="ape7-tv" x={420} y={1250} rx={560} ry={420} color="#9AD8FF" o={0.22 * glow} />
        <g transform="translate(170 1150) scale(1.2)">
          <rect x={-130} y={140} width={260} height={130} rx={10} fill="#5A3A22" /><rect x={-110} y={160} width={100} height={90} rx={6} fill="#7A4A2A" /><rect x={10} y={160} width={100} height={90} rx={6} fill="#7A4A2A" />
          <rect x={-12} y={100} width={24} height={44} fill="#1E2230" />
          <rect x={-150} y={-120} width={300} height={226} rx={12} fill="#1E2230" />
          <rect x={-136} y={-106} width={272} height={198} rx={6} fill="#4FB6F0" opacity={0.75 + 0.25 * glow} />
          {/* # on screen: someone else running on a treadmill */}
          <rect x={-136} y={40} width={272} height={52} fill="#2F7FC0" /><rect x={-70} y={52} width={140} height={14} rx={6} fill="#1E2230" />
          <g transform={`translate(0 ${-bounce})`}><circle cx={0} cy={-40} r={16} fill="#FFD9B0" /><rect x={-14} y={-24} width={28} height={44} rx={10} fill="#E5484D" />
            <path d={`M-6 20 l${-14 + bounce} 30 M6 20 l${14 - bounce} 30`} stroke="#1E2230" strokeWidth={8} strokeLinecap="round" /></g>
          <rect x={60} y={-96} width={60} height={20} rx={6} fill="#E5484D" /><text x={90} y={-81} textAnchor="middle" fill="#FFFFFF" style={{ font: '700 14px "Inter"' }}>LIVE</text>
          {/* # on "follow": the screen becomes a big FOLLOW button that you press with the remote */}
          <g opacity={on(f, follow, 4)}><rect x={-136} y={-106} width={272} height={198} rx={6} fill="#1E2230" />
            <g transform={`scale(${press > 0 && press < 1 ? 0.9 : 1})`}><rect x={-116} y={-40} width={232} height={80} rx={40} fill={press >= 1 ? '#2FA38A' : '#E5484D'} />
              <text y={14} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 40px "Bebas Neue"', letterSpacing: 3 }}>{press >= 1 ? 'FOLLOWING' : 'FOLLOW'}</text></g></g>
        </g>
        {/* # the gym bag by the door, untouched */}
        <g transform="translate(1000 1640)"><rect x={-70} y={-110} width={140} height={110} rx={26} fill="#18A999" /><rect x={-46} y={-138} width={92} height={36} rx={14} fill="none" stroke="#0F7A6E" strokeWidth={8} /></g>
        <Sofa x={660} at={at} w={620} c={['#FFD25A', '#E9B030', '#FFF0A6']} /><Cast who="hero" pose={pose} at={at} f={f} flip={toTv} shadow={false} />
        <rect x={hp.x - 34} y={hp.y - 12} width={68} height={24} rx={8} fill="#2F3A4A" /><circle cx={hp.x + 20} cy={hp.y} r={5} fill="#E5484D" />
        {/* # popcorn bowl on the sofa arm, outside the body */}
        <g transform={`translate(${660 + 620 / 2 - 50} ${hipY(SIT, at) - 170})`}><path d="M-50 0 L50 0 L36 56 L-36 56 Z" fill="#E5484D" /><path d="M-50 0 L50 0 L36 56 L-36 56 Z" fill="none" stroke="#FFFFFF" strokeWidth={6} strokeDasharray="12 12" />
          {[-34, -12, 10, 30, -22, 0, 22].map((x, k) => <circle key={k} cx={x} cy={k < 4 ? -6 : -22} r={14} fill="#FFF6D6" />)}</g>
        <Pill f={f} at={every} text="SKIP A WORKOUT…" />
        <Grade id="ape7" tint="#7AB8FF" tintO={0.1} />
      </g>
    )
  }
  // # 'loop': back to the cafe counter and the $15 — the first frame again
  return <g><CafeSet id="ape8" f={f} at={follow} /><Cast who="hero" pose={act(f, [[follow, POSE_X.belly, 'worried']])} at={CAFE_HERO} f={f} />
    <Soft id="ape8-fg" blur={12}><Palm x={1020} y={1990} s={1.6} /></Soft><Grade id="ape8" tint="#FFB070" tintO={0.12} /></g>
}

export const STORYAIRPORT = [
  makePiece('ap-hook', 'Airport story hook: starving at a coral gate cafe whose board says $15 for a sandwich, a sunny corner deli in town where you would never pay that, your $15 in your hand (WHERE DOES IT GO?), then a map of three stops as the bill hops along (FOLLOW THE $15)', {
    canvas: 'tall', mood: 'light', Component: ApHook,
    beats: [...beat('s1', ['', 'starving', 'fifteen']), ...beat('s2', ['', 'town']), ...beat('s3', ['', 'money']), ...beat('s4', ['', 'follow', 'step', 'step#2', 'last'])],
    scenes: [
      { at: 's1', name: 'gate cafe', drawn: ['menu board with a $15 sandwich', 'glass case of sandwiches', 'pendant lamps', 'counter', 'potted palm'] },
      { at: 's2', name: 'corner deli in town', drawn: ['deli front with striped awning', 'window of sandwiches', 'sun and sky', 'pavement'] },
      { at: 's3', name: 'terminal window', drawn: ['glass wall onto the runway', 'parked plane', 'glossy floor', 'your $15'] },
      { at: 's4', name: 'the route map', drawn: ['dotted route', 'three stop markers with icons', 'flying $15 bill'] },
    ],
    sfx: [['s1:starving', 'softpop', 0.25], ['s1:fifteen', 'ding', 0.35], ['s3:money', 'swish', 0.25], ['s4:step', 'pop', 0.25], ['s4:step#2', 'pop', 0.25], ['s4:last', 'pop', 0.25]] }),
  makePiece('ap-morning', 'Airport story morning: 4 a.m. in a plum bedroom, the phone glows and you sit up; no breakfast, you run out of the kitchen; at the mint security checkpoint your bag goes on the belt, shoes off, shoes back on; the departures board shows an hour to go; a crowded terminal waits about 81 minutes; you slump hungry in a gate seat', {
    canvas: 'tall', mood: 'light', Component: ApMorning,
    beats: [...beat('s5', ['', 'alarm', 'four', 'breakfast', 'time']), ...beat('s6', ['', 'bag', 'shoes', 'back']), ...beat('s7', ['', 'check', 'board', 'hour']), ...beat('s8', ['', '81', 'inside', 'before', 'flight']), ...beat('s9', ['', 'hungry'])],
    scenes: [
      { at: 's5', name: 'bedroom at 4 a.m.', drawn: ['bed and pillow', 'night window with moon', 'glowing phone'] },
      { at: 's5:breakfast', name: 'kitchen', drawn: ['empty plate on the counter', 'wall clock', 'cupboard', 'tiled floor'] },
      { at: 's6', name: 'security checkpoint', drawn: ['X-ray belt with bins', 'metal-detector arch', 'stanchions', 'checkpoint sign', 'monitor'] },
      { at: 's7', name: 'departures board', drawn: ['flight board', 'terminal glass wall', 'runway'] },
      { at: 's8', name: 'busy terminal', drawn: ['big clock', 'crowd of travellers', 'glass wall', 'parked plane'] },
      { at: 's9', name: 'gate seats', drawn: ['rows of gate seats', 'gate sign', 'sunset window', 'plane'] },
    ],
    sfx: [['s5:alarm', 'ding', 0.4], ['s5:time', 'tick', 0.3], ['s6:bag', 'thud', 0.3], ['s6:shoes', 'swish', 0.25], ['s7:board', 'click', 0.25], ['s8:81', 'tick', 0.3]] }),
  makePiece('ap-stuck', 'Airport story stuck: you press up to the terminal window (only runway, no shop down the road), stuck behind the glass wall of security, the airport boss smiles down from the office above the concourse, you walk up to the cafe counter, sigh at $15 and tap your card, then your money flies off along the route', {
    canvas: 'tall', mood: 'light', Component: ApStuck,
    beats: [...beat('s10', ['', 'growls', 'cheap', 'road']), ...beat('s11', ['', 'stuck']), ...beat('s12', ['', 'knows']), ...beat('s13', ['', 'counter', 'fifteen', 'sigh', 'pay']), ...beat('s14', ['', 'follow', 'money'])],
    scenes: [
      { at: 's10', name: 'terminal window', drawn: ['glass wall onto the runway', 'parked plane', 'glossy floor'] },
      { at: 's11', name: 'security glass wall', drawn: ['glass wall', 'EXIT sign on the other side', 'travellers beyond'] },
      { at: 's12', name: 'airport office', drawn: ['office window over the concourse', 'plane outside', 'desk sign', 'airport boss'] },
      { at: 's13', name: 'gate cafe counter', drawn: ['menu board with $15', 'cashier', 'counter', 'pendant lamps'] },
      { at: 's14', name: 'the card reader', drawn: ['card reader showing $15.00', 'your hand and card', 'flying bills', 'airport stop marker'] },
    ],
    sfx: [['s10:growls', 'thump', 0.3], ['s10:road', 'whoosh', 0.25], ['s11:stuck', 'thud', 0.3], ['s12:knows', 'chime', 0.3], ['s13:fifteen', 'ding', 0.3], ['s13:pay', 'click', 0.3], ['s14:money', 'whoosh', 0.3]] }),
  makePiece('ap-cut', "Airport story stop 1: the airport boss presents the cafe lease (+ % OF EVERY SALE), a coin slides from the till down a chute marked AIRPORT, a dollar bill shaded 12¢ then 15¢+ at the biggest airports, and about $2 of your sandwich slides across to the boss", {
    canvas: 'tall', mood: 'light', Component: ApCut,
    beats: [...beat('s15', ['', 'airport', 'shops', 'rent']), ...beat('s16', ['', 'keeps', 'sale']), ...beat('s17', ['', '12', 'dollar', 'biggest', '15']), ...beat('s18', ['', '2', 'straight'])],
    scenes: [
      { at: 's15', name: 'stop 1 sign', drawn: ['STOP 1 banner', 'cafe lease paper', 'airport boss', 'terminal floor'] },
      { at: 's16', name: 'the till and the chute', drawn: ['cash register with bills', 'chute', 'AIRPORT box', 'coin sliding'] },
      { at: 's17', name: 'one dollar bill', drawn: ['big dollar bill', 'shaded airport share', 'dashed cut line', '12¢ tag'] },
      { at: 's18', name: 'cafe counter split', drawn: ['sandwich on the counter', '$2 bill sliding', 'airport boss', 'menu board'] },
    ],
    sfx: [['s15:rent', 'click', 0.3], ['s16:keeps', 'coin', 0.35], ['s17:12', 'ding', 0.3], ['s17:15', 'ding', 0.3], ['s18:straight', 'swish', 0.3]] }),
  makePiece('ap-build', 'Airport story stop 2: STOP 2 THE SHOP as you look around the cafe (camera pans with your eyes), scaffolding and a worker building past security while a price tower rises from $450 to $2,000 per square foot, then the same cafe twice: a short $56 stack in town and a tower up to 36× taller at the airport', {
    canvas: 'tall', mood: 'light', Component: ApBuild,
    beats: [...beat('s19', ['', 'shop', 'look', 'cafe']), ...beat('s20', ['', 'security', '450', '2000']), ...beat('s21', ['', 'town', '56', '36', 'same'])],
    scenes: [
      { at: 's19', name: 'inside the gate cafe', drawn: ['menu board', 'glass case', 'counter', 'pendant lamps'] },
      { at: 's20', name: 'cafe under construction', drawn: ['scaffolding', 'worker carrying a load', 'rising price tower', 'price tags'] },
      { at: 's21', name: 'town vs airport', drawn: ['two little cafes', 'short cost stack', 'tall cost stack', 'split background'] },
    ],
    sfx: [['s19:shop', 'pop', 0.3], ['s20:450', 'tick', 0.25], ['s20:2000', 'riser', 0.3], ['s21:56', 'ding', 0.25], ['s21:36', 'impact', 0.35]] }),
  makePiece('ap-delivery', 'Airport story stop 3: a FRESH BREAD CO. van at the service door, a flash back to your shoes at security, bread, a drinks crate and cheese rolling through the X-ray (JUST LIKE YOU), a cafe worker waiting weeks in the ID badge office, hands counting knives on a tray, every cost folding into your sandwich, then you take a bite at the gate: it is fine', {
    canvas: 'tall', mood: 'light', Component: ApDelivery,
    beats: [...beat('s22', ['', 'delivery', 'shoes']), ...beat('s23', ['', 'bread', 'drinks', 'cheese', 'security', 'you']), ...beat('s24', ['', 'badges', 'weeks']), ...beat('s25', ['', 'count', 'knives', 'day']), ...beat('s26', ['', 'inside']), ...beat('s27', ['', 'bite', 'fine'])],
    scenes: [
      { at: 's22', name: 'service door', drawn: ['delivery van', 'service door', 'sky', 'loading pavement'] },
      { at: 's22:shoes', name: 'security checkpoint', drawn: ['X-ray belt', 'metal-detector arch', 'X-ray monitor', 'stanchions'] },
      { at: 's24', name: 'ID badge office', drawn: ['calendar with weeks', 'waiting seats', 'security badge', 'office sign'] },
      { at: 's25', name: 'cafe kitchen', drawn: ['knife tray', 'four knives', 'counting hand', 'teal tiles'] },
      { at: 's26', name: 'inside your $15', drawn: ['big sandwich', 'airport icon', 'scaffold icon', 'badge and knife icons'] },
      { at: 's27', name: 'gate seats', drawn: ['red gate seats', 'sunset window', 'sandwich with a bite'] },
    ],
    sfx: [['s22:delivery', 'pop', 0.3], ['s23:bread', 'softpop', 0.25], ['s23:drinks', 'softpop', 0.25], ['s23:cheese', 'softpop', 0.25], ['s24:weeks', 'flutter', 0.3], ['s25:count', 'tick', 0.3], ['s26:inside', 'whoosh', 0.3], ['s27:bite', 'crack', 0.25]] }),
  makePiece('ap-twist', 'Airport story twist: an open rule book under a spotlight (PRICE CAP), New York street vs airport price bars (+10% MAX), a LaGuardia terminal bar where a $27 beer makes the customer choke, the airport inspector stamps NOT JUSTIFIED, 25 people get their money back, and you nod at the gate: rules exist, know them', {
    canvas: 'tall', mood: 'light', Component: ApTwist,
    beats: [...beat('s28', ['', 'twist', 'rules', 'crazy']), ...beat('s29', ['', 'york', 'food', '10', 'outside']), ...beat('s30', ['', 'laguardia', '27', 'beer']), ...beat('s31', ['', 'checked', 'justified', '25', 'back']), ...beat('s32', ['', 'exist', 'know'])],
    scenes: [
      { at: 's28', name: 'the rule book', drawn: ['open rule book', 'spotlight', 'PRICE CAP note', 'wooden floor'] },
      { at: 's29', name: 'New York skyline', drawn: ['city buildings with windows', 'street price bar', 'airport price bar', '+10% tag'] },
      { at: 's30', name: 'LaGuardia terminal bar', drawn: ['bottle shelves', 'pendant lamps', 'bar counter', 'beer', 'shocked customer'] },
      { at: 's31', name: 'the inspection', drawn: ['bar counter', 'inspector with clipboard', 'NOT JUSTIFIED stamp'] },
      { at: 's31:25', name: 'refunds', drawn: ['25 people', 'bills floating back', 'spotlight'] },
      { at: 's32', name: 'gate', drawn: ['gate sign', 'glass wall', 'gate seats'] },
    ],
    sfx: [['s28:twist', 'riser', 0.35], ['s29:10', 'ding', 0.3], ['s30:27', 'impact', 0.35], ['s31:justified', 'thud', 0.35], ['s31:25', 'coin', 0.3], ['s32:know', 'chime', 0.3]] }),
  makePiece('ap-end', "Airport story ending: breakfast at home in the dawn light, an empty bottle rides through security (ALLOWED), you fill it at a fountain on the other side, you ask the cashier when a price looks crazy, the sandwich splits into the airport's cut, building past security and being stuck, you stare at your half-eaten sandwich at the gate (WORTH $15?), a gym front desk raking in monthly fees, then you slack off on the sofa watching a workout show on TV while your gym card gathers dust, and press FOLLOW on the TV with the remote", {
    canvas: 'tall', mood: 'light', Component: ApEnd,
    beats: [...beat('s33', ['', 'eat', 'leave']), ...beat('s34', ['', 'bottle', 'allowed', 'fill', 'side']), ...beat('s35', ['', 'crazy', 'ask']), ...beat('s36', ['', 'sandwich']), ...beat('s37', ['', 'cut', 'building', 'stuck']), ...beat('s38', ['', 'worth']), ...beat('cta', ['', 'gym', 'money', 'every', 'skip', 'follow'])],
    scenes: [
      { at: 's33', name: 'home kitchen at dawn', drawn: ['window with rising sun', 'breakfast table', 'bread and coffee', 'chair'] },
      { at: 's34', name: 'security checkpoint', drawn: ['X-ray belt', 'empty bottle', 'metal-detector arch', 'monitor'] },
      { at: 's34:fill', name: 'water fountain', drawn: ['water fountain', 'bottle filling', 'terminal glass wall'] },
      { at: 's35', name: 'gate cafe counter', drawn: ['menu board', 'cashier', 'counter'] },
      { at: 's36', name: 'three costs', drawn: ['sandwich splitting', 'three coloured slices', 'three labels'] },
      { at: 's38', name: 'gate window', drawn: ['gate sign', 'glass wall', 'half-eaten sandwich'] },
      { at: 'cta', name: 'gym front desk', drawn: ['teal front desk', 'till with running total', 'bills flying in', 'member tapping a card', 'JOIN FOR $15/MO banner'] },
      { at: 'cta:every', name: 'living room couch', drawn: ['sofa with you lounging', 'glowing TV with a workout show', 'gym card on a cork board', 'sunset window', 'gym bag', 'popcorn'] },
    ],
    sfx: [['s33:eat', 'softpop', 0.25], ['s34:allowed', 'ding', 0.3], ['s34:fill', 'swish', 0.3], ['s35:ask', 'pop', 0.3], ['s37:cut', 'swish', 0.25], ['s37:building', 'swish', 0.25], ['s37:stuck', 'swish', 0.25], ['s38:worth', 'chime', 0.3], ['cta:gym', 'pop', 0.3], ['cta:money', 'coin', 0.3], ['cta:follow', 'click', 0.3]] }),
]
