// ============================================================
// STORY SHORT — "Why the Buffet Manager Smiles When You Walk In"
// (2026-11-19, job 20261119-0335). First animated-story Short
// (spec 2026-11-19-capitalcode-story-shorts-design.md): YOU are the
// hero, our HD cast acts every line, ≈17 lit settings, ≈70 shots,
// camera moves only with a story reason, bright warm palettes.
// Sourced: The Hustle (potatoes $0.30, steak $2.25, soda $0.12/$2,
// 25 vs 200 per cook, 1 in 20, 85M rolls, 47M lb chicken), Splendid
// Table + Vienna.at (cheap food first, pricey at the far end).
// ============================================================
import React from 'react'
import { on, span, easeOut, easeInOut, lerp } from '../kit'
import { getPose } from '../../rig/pose'
import { makePiece, type PieceProps } from '../registry'
import {
  Wallpaper, act, BigHand, camAt, Cast, Crowd, Cone, cut, faceOf, FLOOR, Grade, handOf, HERO_S, LightPool, pileN, Pill, Plate, POSE_X, Rays, Shot, Soft, Steam, SW, SH, Tag, walking, type At, type FoodKind,
} from '../story/kit'
// # owner 2026-12-01: polished real-looking buffet food (bfood.tsx) instead of the kit's simple shapes
import { Food, Pile } from './bfood'

// ------------------------------------------------------------ shared sets
export const Wall: React.FC<{ id: string; top: string; bottom: string; stripe?: string; h?: number; w?: number; paper?: 'diamond' | 'dot' | 'leaf' }> = ({ id, top, bottom, stripe = '#000', h = 1330, w = SW, paper }) => (
  <g>
    <defs><linearGradient id={`${id}-wl`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={top} /><stop offset="100%" stopColor={bottom} /></linearGradient></defs>
    <rect x={0} y={0} width={w} height={h} fill={`url(#${id}-wl)`} />
    {Array.from({ length: Math.ceil(w / 70) }, (_, k) => <rect key={k} x={k * 70} y={0} width={26} height={h} fill={stripe} opacity={0.045} />)}
    {paper && <Wallpaper w={w} h={h} kind={paper} />}
  </g>
)
export const Wainscot: React.FC<{ y?: number; w?: number; wood?: string; trim?: string }> = ({ y = 1150, w = SW, wood = '#A85A32', trim = '#E9B871' }) => (
  <g>
    <rect x={0} y={y} width={w} height={1330 - y} fill={wood} />
    {Array.from({ length: Math.ceil(w / 150) }, (_, k) => <rect key={k} x={k * 150 + 16} y={y + 22} width={118} height={1330 - y - 44} rx={8} fill="#000" opacity={0.1} />)}
    <rect x={0} y={y - 10} width={w} height={14} fill={trim} />
  </g>
)
export const Tiles: React.FC<{ w?: number; a?: string; b?: string; y?: number }> = ({ w = SW, a = '#FFE9C9', b = '#F2C9A0', y = 1330 }) => (
  <g>
    <rect x={0} y={y} width={w} height={SH - y} fill={a} />
    {Array.from({ length: 10 }, (_, r) => Array.from({ length: Math.ceil(w / 110) + 1 }, (_, c) => (r + c) % 2 === 0 &&
      <rect key={`${r}-${c}`} x={c * 110 - (r % 2) * 30} y={y + r * 62} width={110} height={62} fill={b} opacity={0.75} />))}
  </g>
)
export const Pendant: React.FC<{ id: string; x: number; y?: number; to?: number; spread?: number; color?: string }> = ({ id, x, y = 520, to = 1500, spread = 520, color = '#FFE2A8' }) => (
  <g>
    <line x1={x} y1={0} x2={x} y2={y} stroke="#3A2416" strokeWidth={5} />
    <Cone id={`${id}-${x}`} x={x} y0={y + 40} y1={to} w0={110} w1={spread} color={color} o={0.3} />
    <path d={`M${x - 64} ${y + 44} L${x - 36} ${y} L${x + 36} ${y} L${x + 64} ${y + 44} Z`} fill="#3A2416" />
    <ellipse cx={x} cy={y + 46} rx={62} ry={10} fill="#FFEFC0" />
  </g>
)
export const Palm: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-60 0 L60 0 L44 -110 L-44 -110 Z" fill="#C2552E" />
    {[-70, -35, 0, 35, 70].map((r) => <path key={r} d="M0 -110 C-40 -260 -10 -360 0 -380 C10 -360 40 -260 0 -110 Z" fill="#3FA06A" transform={`rotate(${r} 0 -110)`} />)}
  </g>
)
export const Money: React.FC<{ x: number; y: number; s?: number; r?: number; label?: string }> = ({ x, y, s = 1, r = 0, label = '20' }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-70} y={-34} width={140} height={68} rx={8} fill="#7CC67A" stroke="#3E8A45" strokeWidth={4} />
    <circle cx={0} cy={0} r={20} fill="#A8E0A0" stroke="#3E8A45" strokeWidth={3} />
    <text x={-46} y={-8} fill="#2F6B37" style={{ font: '800 22px "Inter"' }}>{label}</text>
    <text x={0} y={9} textAnchor="middle" fill="#2F6B37" style={{ font: '800 24px "Inter"' }}>$</text>
  </g>
)

// ------------------------------------------------------------ 1–4: the hook
export const HERO = (x: number, y = FLOOR, scale = HERO_S): At => ({ x, y, scale })
const REG_HERO = HERO(400)
const REG_TOP = handOf(POSE_X.rubA, REG_HERO).y + 60 // # podium top at the hero's waist
const SbHook: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), paid = c('s1:paid'), all = c('s1:all'), s2 = c('s2'), plan = c('s2:plan'), eat = c('s2:eat'), loses = c('s2:loses')
  const s3 = c('s3'), smiles = c('s3:smiles'), why = c('s3:why'), s4 = c('s4'), third = c('s4:third'), know = c("s4:you'll")
  const shot = cut(f, [[s1, 'pay'], [all, 'sign'], [s2, 'rub'], [eat, 'dream'], [s3, 'host'], [why, 'puzzle'], [s4, 'enter']])

  if (shot === 'pay' || shot === 'rub' || shot === 'puzzle') {
    // # the cashier podium in a sunny coral entrance; the hero slaps down a twenty
    const pose = shot === 'pay' ? act(f, [[s1 - 10, 'idle', 'smiling'], [paid - 8, 'offer', 'smiling'], [paid + 14, 'idle', 'smug']])
      : shot === 'rub' ? act(f, [[s2, POSE_X.rubA, 'smug', POSE_X.rubB, 12]]) : act(f, [[why - 4, 'idle', 'smug'], [why, 'think', 'thinking']])
    const bill = shot === 'pay' ? (f < paid + 6 ? handOf(pose, REG_HERO) : { x: 760, y: REG_TOP - 14 }) : { x: 760, y: REG_TOP - 14 }
    return (
      <g>
        <Wall id="sbh" top="#FF8E6E" bottom="#FFC7A0" />
        <Rays id="sbh" x={-80} y={600} angle={-32} color="#FFF4D0" o={0.2} />
        {/* # glass doors with daylight */}
        <rect x={40} y={640} width={300} height={690} fill="#5A2A18" /><rect x={62} y={662} width={256} height={668} fill="#FFF1D2" />
        <rect x={186} y={662} width={8} height={668} fill="#5A2A18" />
        <Wainscot y={1160} />
        <Tiles />
        <LightPool id="sbh1" x={460} y={1560} rx={460} ry={120} color="#FFF0C8" o={0.5} />
        {/* # marquee sign */}
        <g transform="translate(540 430)">
          <rect x={-420} y={-150} width={840} height={300} rx={30} fill="#7A1E2A" stroke="#F4C15A" strokeWidth={10} />
          {Array.from({ length: 22 }, (_, k) => <circle key={k} cx={-400 + k * 38} cy={-136} r={9} fill="#FFE7A0" />)}
          {Array.from({ length: 22 }, (_, k) => <circle key={k} cx={-400 + k * 38} cy={136} r={9} fill="#FFE7A0" />)}
          <text y={-14} textAnchor="middle" fill="#FFF3DC" style={{ font: '400 120px "Bebas Neue"', letterSpacing: 6 }}>ALL YOU CAN EAT</text>
          <text y={104} textAnchor="middle" fill="#FFD36B" style={{ font: '400 110px "Bebas Neue"' }}>$20</text>
        </g>
        {/* # cashier podium + till */}
        <g>
          <rect x={620} y={REG_TOP} width={360} height={FLOOR - REG_TOP + 10} rx={10} fill="#E9A45A" />
          <rect x={620} y={REG_TOP} width={360} height={26} rx={8} fill="#F6CB86" />
          <rect x={650} y={REG_TOP + 60} width={300} height={FLOOR - REG_TOP - 100} rx={8} fill="#000" opacity={0.08} />
          <rect x={800} y={REG_TOP - 120} width={150} height={120} rx={10} fill="#3A3F4A" /><rect x={815} y={REG_TOP - 108} width={120} height={40} rx={4} fill="#9FE3B0" />
          <text x={875} y={REG_TOP - 78} textAnchor="middle" fill="#1E4A2A" style={{ font: '800 26px "Inter"' }}>$20.00</text>
        </g>
        <Cast who="hero" pose={pose} at={REG_HERO} f={f} />
        {(shot !== 'pay' || f >= paid - 8) && <Money x={bill.x} y={bill.y} s={0.8} r={shot === 'pay' && f < paid + 6 ? -10 : 4} />}
        {/* # thought bubble: the plan */}
        {shot === 'rub' && <g opacity={on(f, plan, 8)}>
          <ellipse cx={720} cy={860} rx={210} ry={150} fill="#FFFFFF" /><circle cx={560} cy={1010} r={26} fill="#FFFFFF" /><circle cx={520} cy={1060} r={14} fill="#FFFFFF" />
          {Array.from({ length: 5 }, (_, k) => <Plate key={k} x={720} y={920 - k * 30} s={0.9} />)}
          <Food kind="steak" x={720} y={800} s={1.1} />
        </g>}
        <Soft id="sbh-fg" blur={12}><Palm x={1000} y={1980} s={1.5} /></Soft>
        <Grade id="sbh" tint="#FFB070" tintO={0.12} />
      </g>
    )
  }
  if (shot === 'sign') {
    // # low angle on the glowing sign over the hall entrance: the promise
    return (
      <g>
        <Wall id="sbs" top="#5A1E3A" bottom="#C2453E" />
        <Rays id="sbs" x={300} y={200} angle={8} n={6} color="#FFD98A" o={0.18} />
        <g transform="translate(540 760) scale(1.25)">
          <rect x={-400} y={-170} width={800} height={340} rx={34} fill="#7A1E2A" stroke="#F4C15A" strokeWidth={10} />
          {Array.from({ length: 21 }, (_, k) => <circle key={k} cx={-380 + k * 38} cy={-154} r={10} fill="#FFE7A0" opacity={0.6 + 0.4 * on(f, all + k, 4)} />)}
          {Array.from({ length: 21 }, (_, k) => <circle key={k} cx={-380 + k * 38} cy={154} r={10} fill="#FFE7A0" opacity={0.6 + 0.4 * on(f, all + k, 4)} />)}
          <text y={-10} textAnchor="middle" fill="#FFF3DC" style={{ font: '400 128px "Bebas Neue"', letterSpacing: 6 }}>ALL YOU CAN EAT</text>
          <text y={112} textAnchor="middle" fill="#FFD36B" style={{ font: '400 118px "Bebas Neue"' }}>$20</text>
        </g>
        <path d="M0 1240 Q540 1120 1080 1240 L1080 1920 L0 1920 Z" fill="#3A1420" />
        <LightPool id="sbs" x={540} y={1240} rx={600} ry={160} color="#FFC86B" o={0.45} />
        <Crowd n={6} x0={60} x1={1020} y={1700} s={1.15} colors={['#2A0E18', '#3A1424', '#24101A']} />
        <Crowd n={4} x0={200} x1={900} y={1420} s={0.7} colors={['#5A2030', '#6A2A38']} o={0.7} />
        <Grade id="sbs" tint="#FF9A5A" tintO={0.14} />
      </g>
    )
  }
  if (shot === 'dream') {
    // # the daydream: a tower of plates, the buffet's piggy bank cracking
    const n = pileN(f, Array.from({ length: 14 }, (_, k) => eat + k * 3))
    const crack = on(f, loses, 10)
    return (
      <g>
        <Wall id="sbd" top="#FFB8D0" bottom="#FFE3A8" stripe="#FFFFFF" h={SH} />
        {[[200, 420, 1.2], [860, 560, 1], [520, 300, 0.8]].map(([x, y, s], k) => <g key={k} transform={`translate(${x} ${y}) scale(${s})`} opacity={0.85}>
          <ellipse cx={0} cy={0} rx={120} ry={60} fill="#FFFFFF" /><ellipse cx={-70} cy={20} rx={70} ry={44} fill="#FFFFFF" /><ellipse cx={80} cy={18} rx={80} ry={46} fill="#FFFFFF" /></g>)}
        {/* # food pops into the dream one by one on "eat", then stays still (stills gate 2026-11-20: frame was half plain sky) */}
        {([['steak', 170, 760], ['shrimp', 880, 860], ['cake', 140, 1080], ['chicken', 900, 1130], ['fries', 520, 620], ['cake', 760, 360], ['shrimp', 330, 230]] as [FoodKind, number, number][]).map(([k, x, y], i) =>
          <g key={i} transform={`translate(${x} ${y + 40 * (1 - on(f, eat + i * 4, 12))}) scale(${1.5 * on(f, eat + i * 4, 12)})`} opacity={0.9 * on(f, eat + i * 4, 12)}><Food kind={k} x={0} y={0} /></g>)}
        {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={(i * 263) % 1040 + 20} cy={(i * 397) % 1300 + 150} r={6 + (i % 3) * 3} fill="#FFFFFF" opacity={0.35 + (i % 3) * 0.2} />)}
        <ellipse cx={420} cy={1560} rx={420} ry={90} fill="#FFFFFF" opacity={0.7} />
        {Array.from({ length: Math.ceil(n) }, (_, k) => <Plate key={k} x={300} y={1540 - k * 34 - (k + 1 > n ? (1 - (n - k)) * 200 : 0)} s={1.4} />)}
        <Cast who="hero" pose={act(f, [[eat, 'celebrate', 'smiling', 'jump', 20]])} at={HERO(640, 1580, 1.15)} f={f} />
        {/* # the buffet's piggy bank */}
        <g transform="translate(870 1380)">
          <ellipse cx={0} cy={0} rx={110} ry={86} fill="#FF8FB1" /><circle cx={92} cy={-12} r={30} fill="#FF7AA3" /><rect x={-14} y={-90} width={46} height={10} rx={5} fill="#7A2A44" />
          <circle cx={60} cy={-30} r={7} fill="#3A1420" /><rect x={-70} y={70} width={26} height={34} fill="#FF7AA3" /><rect x={40} y={70} width={26} height={34} fill="#FF7AA3" />
          <path d={`M-10 -84 L6 -40 L-12 -10 L10 30`} stroke="#3A1420" strokeWidth={6} fill="none" opacity={crack} />
          <text x={0} y={20} textAnchor="middle" fill="#7A2A44" style={{ font: '800 30px "Inter"' }}>BUFFET</text>
        </g>
        <Pill f={f} at={eat} text="THE PLAN: BEAT THE BUFFET" />
        <Grade id="sbd" tint="#FF9AC0" tintO={0.12} vig={0.35} />
      </g>
    )
  }
  if (shot === 'host') {
    // # low angle: the manager behind the host stand, arms crossed; slow push-in as she smiles
    const pose = act(f, [[s3, 'armsCrossed', 'neutral'], [smiles, 'armsCrossed', 'smug']])
    const at = HERO(560, 1700, 1.35)
    const face = faceOf(pose, at)
    const cam = camAt(f, [[s3, 540, 960, 1], [smiles, face.x, face.y + 420, 1.14]], 40)
    return (
      <g>
        <Shot cam={cam}>
          <Wall id="sbm" top="#C84A3E" bottom="#FF9E6E" />
          {/* # archway into the glowing dining hall */}
          <path d="M140 1330 L140 620 Q540 300 940 620 L940 1330 Z" fill="#FFD9A0" />
          <path d="M200 1330 L200 650 Q540 380 880 650 L880 1330 Z" fill="#FFE9C4" />
          {[300, 540, 780].map((x) => <g key={x}><rect x={x - 70} y={1080} width={140} height={20} rx={6} fill="#C77A44" opacity={0.6} /><circle cx={x} cy={900} r={18} fill="#FFF6D8" /></g>)}
          <Wainscot y={1170} wood="#8E3E26" />
          <Tiles a="#F7D9B6" b="#E7B98C" />
          <Cast who="owner" pose={pose} at={at} f={f} seed={7} />
          {/* # host stand */}
          <path d="M380 1330 L740 1330 L720 1920 L400 1920 Z" fill="#7A3A22" /><rect x={360} y={1310} width={400} height={34} rx={10} fill="#E9B871" />
          <rect x={440} y={1290} width={120} height={20} rx={4} fill="#FFFFFF" />
        </Shot>
        <Grade id="sbm" tint="#FF8A50" tintO={0.12} />
      </g>
    )
  }
  // # 'enter': wide — the hero walks into the hall, framed by the archway; three plates promised
  const w = walking(f, s4, s4 + 70, 120, 520, 'smiling')
  const pose = w.pose ?? act(f, [[s4 + 70, 'idle', 'smug']])
  return (
    <g>
      <Wall id="sbe" top="#FFC25A" bottom="#FFE0A0" />
      <Rays id="sbe" x={700} y={0} angle={20} n={5} color="#FFF8E0" o={0.18} />
      {[280, 640, 1000].map((x) => <Pendant key={x} id="sbe" x={x} y={420} to={1450} />)}
      {/* # the buffet line glowing in the back */}
      <rect x={160} y={1050} width={900} height={200} rx={20} fill="#1FA38A" /><rect x={160} y={1040} width={900} height={24} rx={10} fill="#D7E6EE" />
      {(['bread', 'rice', 'potato', 'pasta', 'chicken'] as FoodKind[]).map((k, i) => <Food key={k} kind={k} x={240 + i * 190} y={1044} s={0.9} />)}
      <Wainscot y={1250} wood="#B5653A" />
      <Tiles a="#FFF1D8" b="#F5D3A8" />
      <Cast who="hero" pose={pose} at={HERO(w.x)} f={f} flip={w.flip} />
      {/* # foreground archway (soft) */}
      <Soft id="sbe-fg" blur={10}><path d="M0 0 L120 0 L120 1920 L0 1920 Z M960 0 L1080 0 L1080 1920 L960 1920 Z" fill="#7A2A1E" /></Soft>
      {[0, 1, 2].map((k) => <g key={k} opacity={on(f, third + k * 5, 6)}><Plate x={360 + k * 140} y={430} s={0.8} /></g>)}
      <Pill f={f} at={third} text="BY PLATE 3…" y={300} until={know + 20} />
      <Grade id="sbe" tint="#FFB04A" tintO={0.1} />
    </g>
  )
}

// ------------------------------------------------------------ 5–9: the first plate
const STACK = { x: 760 }
export const LINE_HERO = HERO(420)
export const LINE_TOP = handOf(getPose('offer'), LINE_HERO).y + 18
// # the start of the buffet line: sunny yellow wall, teal steam counter, heat lamps, carbs up front
export const LineSet: React.FC<{ id: string; f: number; steamAt?: number }> = ({ id, f, steamAt }) => (
  <g>
    <Wall id={id} top="#FFC94D" bottom="#FFE7A6" />
    {/* # wall life: a chalk menu board with drawn dishes, framed food pictures, a shelf of plants */}
    <g transform="translate(540 640)">
      <rect x={-300} y={-150} width={600} height={300} rx={18} fill="#3E3226" stroke="#C98A4A" strokeWidth={14} />
      <text y={-90} textAnchor="middle" fill="#FFF3DC" style={{ font: '400 64px "Bebas Neue"', letterSpacing: 4 }}>TODAY'S BUFFET</text>
      <Food kind="pasta" x={-180} y={40} s={1.1} /><Food kind="chicken" x={-40} y={40} s={1.1} /><Food kind="salad" x={100} y={40} s={1.1} /><Food kind="cake" x={220} y={44} s={1} />
      <path d="M-260 90 L260 90" stroke="#FFF3DC" strokeWidth={3} strokeDasharray="10 12" opacity={0.5} />
    </g>
    {[[120, 560], [960, 560]].map(([x, y]) => <g key={x} transform={`translate(${x} ${y})`}><rect x={-80} y={-100} width={160} height={200} rx={8} fill="#FFFFFF" stroke="#C98A4A" strokeWidth={10} /><rect x={-60} y={-80} width={120} height={160} fill="#FFE0B0" /><Food kind={x < 500 ? 'steak' : 'shrimp'} x={0} y={20} s={1.2} /></g>)}
    <rect x={0} y={880} width={SW} height={18} fill="#C98A4A" />
    {[90, 300, 780, 990].map((x) => <g key={x} transform={`translate(${x} 880)`}><path d="M-26 0 L26 0 L20 -50 L-20 -50 Z" fill="#E07A4A" />{[-30, 0, 30].map((r) => <ellipse key={r} cx={0} cy={-80} rx={14} ry={36} fill="#4FAE72" transform={`rotate(${r} 0 -50)`} />)}</g>)}
    {[200, 540, 880].map((x) => <Pendant key={x} id={id} x={x} y={360} to={LINE_TOP + 40} spread={420} color="#FFD27A" />)}
    <Wainscot y={1180} wood="#C27A3E" />
    <Tiles a="#FFF4DE" b="#F3D7AC" />
    {/* # sneeze guard + counter */}
    <rect x={0} y={LINE_TOP - 210} width={SW} height={170} fill="#E6F6FF" opacity={0.18} /><rect x={0} y={LINE_TOP - 216} width={SW} height={8} fill="#FFFFFF" opacity={0.6} />
    {(['bread', 'rice', 'potato'] as FoodKind[]).map((k, i) => <g key={k}>
      <rect x={140 + i * 300} y={LINE_TOP - 24} width={220} height={28} rx={6} fill="#C9D3DE" />
      <Food kind={k} x={200 + i * 300} y={LINE_TOP - 16} s={0.9} /><Food kind={k} x={300 + i * 300} y={LINE_TOP - 12} s={0.9} /><Food kind={k} x={250 + i * 300} y={LINE_TOP - 38} />
      {steamAt !== undefined && <Steam f={f} at={steamAt + i * 8} x={250 + i * 300} y={LINE_TOP - 70} />}
    </g>)}
    <rect x={0} y={LINE_TOP} width={SW} height={34} fill="#D7E6EE" />
    <rect x={0} y={LINE_TOP + 34} width={SW} height={FLOOR - LINE_TOP - 20} fill="#1FA38A" />
    {Array.from({ length: 7 }, (_, k) => <rect key={k} x={20 + k * 160} y={LINE_TOP + 70} width={130} height={FLOOR - LINE_TOP - 120} rx={10} fill="#000" opacity={0.1} />)}
  </g>
)
// # the hands-only close-up of your plate as food lands on it
export const HandsPlate: React.FC<{ id: string; f: number; items: FoodKind[]; n: number; tongs?: boolean }> = ({ id, f, items, n, tongs }) => (
  <g>
    <Soft id={`${id}-bg`} blur={18}><LineSet id={`${id}-l`} f={f} /></Soft>
    <rect width={SW} height={SH} fill="#FFE7A6" opacity={0.25} />
    <g transform="translate(540 1180) scale(2.6)">
      <Pile x={0} y={0} items={items} n={n} />
    </g>
    {/* # your two hands holding the plate from below, thumbs over the rim */}
    <BigHand x={290} y={1270} rot={34} s={1.2} grip /><BigHand x={790} y={1270} rot={-34} s={1.2} grip />
    {tongs && <g transform="translate(700 760) rotate(30)"><rect x={-8} y={-260} width={16} height={260} rx={6} fill="#C9D3DE" /><rect x={14} y={-250} width={16} height={250} rx={6} fill="#AEB9C6" /></g>}
  </g>
)
const SbPlate: React.FC<PieceProps> = ({ f, c }) => {
  const s5 = c('s5'), starving = c("s5:you're"), s6 = c('s6'), biggest = c('s6:biggest'), stack = c('s6:stack')
  const s7 = c('s7'), warm = c('s7:warm'), bread = c('s7:bread'), rice = c('s7:rice'), potatoes = c('s7:potatoes')
  const s8 = c('s8'), little = c('s8:little'), more = c('s8:more'), s9 = c('s9'), fills = c('s9:fills')
  const shot = cut(f, [[s5, 'hungry'], [s6, 'reach'], [biggest, 'lift'], [s7, 'line'], [warm, 'hands'], [s8, 'load'], [s9, 'bite'], [fills, 'full']])
  const carbs: FoodKind[] = ['bread', 'rice', 'potato', 'potato', 'bread', 'rice', 'potato']

  if (shot === 'hands') {
    const n = pileN(f, [bread, rice, potatoes, potatoes + 6])
    return <g><HandsPlate id="sbp-h" f={f} items={carbs} n={n} /><Pill f={f} at={bread} text="BREAD · RICE · POTATOES" /><Grade id="sbp-h" tint="#FFC060" tintO={0.12} /></g>
  }
  if (shot === 'lift') {
    // # close on the plate stack: your hand skips the small ones and lifts the BIGGEST
    const t = easeOut(span(f, stack - 4, stack + 16))
    return (
      <g>
        <Soft id="sbp-l" blur={16}><LineSet id="sbp-ll" f={f} /></Soft>
        <rect width={SW} height={SH} fill="#FFE7A6" opacity={0.2} />
        {[[260, 0.9, 7], [540, 1.5, 6], [820, 2.3, 5]].map(([x, s, n], k) => <g key={k}>
          {Array.from({ length: n as number }, (_, i) => <Plate key={i} x={x as number} y={1250 - i * 22 * (s as number) - (k === 2 && i === (n as number) - 1 ? t * 420 : 0)} s={s as number} />)}
        </g>)}
        <BigHand x={900} y={1140 - t * 420} rot={-18} s={1.1} grip />
        <Pill f={f} at={biggest} text="THE BIGGEST PLATE" />
        <Grade id="sbp-l" tint="#FFC060" tintO={0.12} />
      </g>
    )
  }
  // # medium shots on the line
  const hold = handOf(getPose('hold'), LINE_HERO)
  let pose = act(f, [[s5, 'idle', 'neutral']]), plate = false, n = 0, steam: number | undefined
  if (shot === 'hungry') pose = act(f, [[s5, 'idle', 'neutral'], [starving, POSE_X.belly, 'worried']])
  if (shot === 'reach') pose = act(f, [[s6, 'idle', 'smug'], [s6 + 8, 'offer', 'smug']])
  if (shot === 'line') { pose = act(f, [[s7, 'hold', 'smiling']]); plate = true; steam = s7 }
  if (shot === 'load') { pose = act(f, [[s8, 'hold', 'smiling'], [more, 'hold', 'smug']]); plate = true; n = 4 + pileN(f, [little, more]) }
  if (shot === 'bite') { pose = act(f, [[s9, POSE_X.biteDown, 'smiling', POSE_X.biteUp, 24]]); plate = true; n = 6 }
  if (shot === 'full') { pose = act(f, [[fills, POSE_X.belly, 'smiling']]); n = 6 }
  if (shot === 'line') n = 4
  const at = shot === 'reach' ? HERO(560) : LINE_HERO
  const hp = handOf(pose, at)
  return (
    <g>
      <LineSet id="sbp" f={f} steamAt={steam} />
      {shot === 'reach' && Array.from({ length: 6 }, (_, i) => <Plate key={i} x={hp.x + 40} y={LINE_TOP - 6 - i * 10} s={0.9} />)}
      <Cast who="hero" pose={pose} at={at} f={f} />
      {plate && <Pile x={shot === 'bite' ? hold.x : hp.x} y={shot === 'bite' ? hold.y : hp.y} items={carbs} n={n} s={0.9} />}
      {shot === 'full' && <Pile x={760} y={LINE_TOP - 4} items={carbs} n={n} s={0.9} />}
      {shot === 'hungry' && <g opacity={on(f, starving, 6) * (1 - on(f, starving + 30, 10))}>
        {[0, 1, 2].map((k) => <path key={k} d={`M${560 + k * 18} ${1180 + k * 26} q20 -14 40 0 q20 14 40 0`} stroke="#7A3A22" strokeWidth={6} fill="none" strokeLinecap="round" />)}</g>}
      <Soft id="sbp-fg" blur={12}><rect x={-40} y={1700} width={1160} height={260} rx={40} fill="#1A7F6B" /></Soft>
      {shot === 'full' && <Pill f={f} at={fills} text="FILLS YOU UP FAST" />}
      <Grade id="sbp" tint="#FFB84A" tintO={0.1} />
    </g>
  )
}

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
export const STORYBUFFET = [
  makePiece('sb-hook', 'Story Short hook: you pay $20 at a coral buffet entrance under a glowing ALL YOU CAN EAT $20 marquee, rub your hands (thought bubble of a plate tower), daydream of beating the buffet (plate tower, cracking BUFFET piggy bank), the manager behind the host stand smiles (slow push-in), you look puzzled, then walk into the hall (BY PLATE 3…)', {
    canvas: 'tall', mood: 'light', Component: SbHook,
    beats: [...beat('s1', ['', 'paid', 'all']), ...beat('s2', ['', 'plan', 'eat', 'loses']), ...beat('s3', ['', 'smiles', 'why']), ...beat('s4', ['', 'third', "you'll"])],
    scenes: [
      { at: 's1', name: 'buffet entrance', drawn: ['marquee sign with bulbs', 'cashier podium and till', 'glass doors with daylight', 'wood wainscot', 'tiled floor', 'potted palm'] },
      { at: 's2:eat', name: 'the daydream', drawn: ['tower of plates', 'clouds', 'cracking BUFFET piggy bank', 'hero celebrating'] },
      { at: 's3', name: 'host stand', drawn: ['archway into the dining hall', 'host stand', 'manager', 'wainscot', 'tiled floor'] },
      { at: 's4', name: 'buffet hall', drawn: ['pendant lamps', 'buffet line in the back', 'archway', 'tiled floor'] },
    ],
    sfx: [['s1:paid', 'cash', 0.45], ['s2:eat', 'pop', 0.3], ['s2:loses', 'crack', 0.4], ['s3:smiles', 'chime', 0.3], ['s4:third', 'softpop', 0.3]] }),
  makePiece('sb-plate', 'Story Short plate 1: hungry in the sunny buffet line (stomach growl), you reach for the plate stack and lift the BIGGEST plate, steam rises off bread, rice and potatoes, a hands-only close-up as each lands on your plate, you load up more, take a bite, then hold your full belly (FILLS YOU UP FAST)', {
    canvas: 'tall', mood: 'light', Component: SbPlate,
    beats: [...beat('s5', ['', "you're"]), ...beat('s6', ['', 'biggest', 'stack']), ...beat('s7', ['', 'warm', 'bread', 'rice', 'potatoes']), ...beat('s8', ['', 'little', 'more']), ...beat('s9', ['', 'fills'])],
    scenes: [
      { at: 's5', name: 'start of the buffet line', drawn: ['heat lamps', 'teal steam counter', 'trays of bread, rice and potatoes', 'sneeze guard', 'tiled floor'] },
      { at: 's6:biggest', name: 'plate station', drawn: ['stacks of small, medium and huge plates', 'your hand', 'blurred buffet line'] },
      { at: 's7:warm', name: 'your plate up close', drawn: ['your two hands', 'plate', 'bread, rice and potatoes landing', 'blurred line behind'] },
    ],
    sfx: [['s6:stack', 'click', 0.35], ['s7:bread', 'softpop', 0.3], ['s7:rice', 'softpop', 0.3], ['s7:potatoes', 'softpop', 0.3], ['s8:more', 'softpop', 0.3]] }),
]
