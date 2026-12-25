// ============================================================
// STORY SHORT — "Why the Store Pushes the Extended Warranty So Hard"
// (2026-11-21, job 20261121-0547_why-the-store-pushes-the-extended-warranty-so-hard).
// Style: "you" story (owner's 4 styles) — YOU are the hero, our usual cast.
// Own art direction: a bright big electronics store — teal walls, coral
// accents, glowing wall of TVs, cream boxes, polished pale floor; then a
// snowy Canadian big-box store front, a stock room, the staff counter,
// a vault and your cosy living room. Rich, clean, premium; no top labels;
// 1–3 SFX only (owner 2026-11-21).
// Sourced: Boskovic, Kapoor, Markiewicz & Scholnick (2017) — nationwide
// Canadian durables chain: warranties 5% of revenue, 35% of profit;
// commission 15% on the warranty vs 4% on the product. Consumers'
// Checkbook (via BBB): stores keep 50–70% of the warranty price.
// ============================================================
import React from 'react'
import { on, span, easeOut, easeInOut, lerp } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, camAt, Cast, cut, FLOOR, Grade, handOf, HERO_S, LightPool, Rays, Shot, SW, SH, Tag, walking, type At } from '../story/kit'

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
const HERO = (x: number, y = FLOOR, scale = HERO_S): At => ({ x, y, scale })
const SALES = 'guest2' // # the salesperson: teal store shirt (matches the store colours)

// ------------------------------------------------------------ palette
const P = {
  wallTop: '#2A9C9A', wallBot: '#7FD3C8', teal: '#1F7F7D', tealD: '#155E5C', coral: '#F2765A', coralD: '#C9553C', cream: '#FFF6E6',
  box: '#E8C58E', boxD: '#C99E62', ink: '#23313A', floor: '#EAF1EE', floorL: '#F7FBF9', gold: '#F4C24A', goldD: '#C9922A', steel: '#B9C3CB', steelD: '#8A96A0',
}

// ============================================================ shared props
// # a flat TV with a bright landscape on screen (mountains + sun), thin bezel and a stand
const Screen: React.FC<{ x: number; y: number; w: number; tone?: number; stand?: boolean; on?: number }> = ({ x, y, w, tone = 0, stand = true, on: lit = 1 }) => {
  const h = w * 0.58
  const sky = ['#6EC6F2', '#F5A65B', '#9C7BE0', '#59C49A'][tone % 4], hill = ['#3F9C5A', '#C9553C', '#5A3FA0', '#2A7F6A'][tone % 4]
  return (
    <g transform={`translate(${x} ${y})`}>
      {stand && <><rect x={-w * 0.04} y={h / 2} width={w * 0.08} height={w * 0.08} fill="#2A2F36" /><rect x={-w * 0.18} y={h / 2 + w * 0.08} width={w * 0.36} height={w * 0.025} rx={4} fill="#2A2F36" /></>}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.02} fill="#1A1E24" />
      <g opacity={lit}>
        <rect x={-w / 2 + w * 0.025} y={-h / 2 + w * 0.025} width={w * 0.95} height={h - w * 0.05} fill={sky} />
        <circle cx={w * 0.2} cy={-h * 0.15} r={w * 0.07} fill="#FFF1B8" />
        <path d={`M${-w * 0.475} ${h * 0.42} L${-w * 0.2} ${-h * 0.05} L${0} ${h * 0.2} L${w * 0.22} ${-h * 0.1} L${w * 0.475} ${h * 0.42} Z`} fill={hill} />
        <path d={`M${-w * 0.475} ${-h / 2 + w * 0.025} L${-w * 0.1} ${-h / 2 + w * 0.025} L${-w * 0.35} ${h * 0.3} L${-w * 0.475} ${h * 0.3} Z`} fill="#FFFFFF" opacity={0.12} />
      </g>
    </g>
  )
}
// # the TV in its cardboard box: tape, a printed TV picture, handle holes
const TVBox: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-190} y={-130} width={380} height={260} rx={10} fill={P.box} stroke={P.boxD} strokeWidth={6} />
    <rect x={-190} y={-130} width={380} height={40} fill={P.boxD} opacity={0.5} />
    <rect x={-30} y={-130} width={60} height={260} fill="#F2DDB0" opacity={0.7} />
    <Screen x={0} y={20} w={220} stand={false} />
    <ellipse cx={-150} cy={-60} rx={22} ry={10} fill={P.boxD} /><ellipse cx={150} cy={-60} rx={22} ry={10} fill={P.boxD} />
  </g>
)
// # the "protection plan": a glossy folder with a gold shield on the front (a picture, not words)
export const Plan: React.FC<{ x: number; y: number; s?: number; r?: number; glow?: number }> = ({ x, y, s = 1, r = 0, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {glow > 0 && <circle r={190} fill={P.gold} opacity={0.35 * glow} />}
    <rect x={-110} y={-140} width={220} height={280} rx={16} fill="#000" opacity={0.18} transform="translate(8 10)" />
    <rect x={-110} y={-140} width={220} height={280} rx={16} fill={P.teal} stroke={P.tealD} strokeWidth={6} />
    <rect x={-110} y={-140} width={220} height={60} rx={16} fill={P.tealD} />
    <path d="M0 -60 L70 -36 Q70 50 0 92 Q-70 50 -70 -36 Z" fill={P.gold} stroke={P.goldD} strokeWidth={6} />
    <path d="M-30 10 L-8 34 L34 -16" stroke="#FFFFFF" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M-80 -110 L60 -110" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.6} />
  </g>
)
// # a gold coin (stacked from the bottom when part of a pile)
const Coin: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={40} ry={14} fill={P.goldD} /><ellipse cx={0} cy={0} rx={40} ry={14} fill={P.gold} /><ellipse cx={0} cy={0} rx={26} ry={8} fill="none" stroke={P.goldD} strokeWidth={3} />
  </g>
)
const CoinStack: React.FC<{ x: number; y: number; n: number; s?: number }> = ({ x, y, n, s = 1 }) => (
  <g>{Array.from({ length: Math.floor(n) }, (_, k) => <Coin key={k} x={x} y={y - k * 13 * s} s={s} />)}</g>
)
// # a banknote (green, a drawn portrait circle)
const Bill: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-80} y={-40} width={160} height={80} rx={8} fill="#7BC47F" stroke="#3E8A4A" strokeWidth={4} />
    <rect x={-68} y={-28} width={136} height={56} rx={6} fill="none" stroke="#3E8A4A" strokeWidth={2} opacity={0.7} />
    <circle cx={0} cy={0} r={20} fill="#A8DCA8" stroke="#3E8A4A" strokeWidth={3} />
  </g>
)

// ------------------------------------------------------------ sets
// # the store floor: teal wall with a glowing wall of TVs, ceiling light strips, shelves of boxed TVs, polished floor
const Store: React.FC<{ id: string; f: number; children?: React.ReactNode }> = ({ id, children }) => (
  <g>
    <defs><linearGradient id={`${id}-w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={P.wallTop} /><stop offset="1" stopColor={P.wallBot} /></linearGradient></defs>
    <rect width={SW} height={SH} fill={`url(#${id}-w)`} />
    {/* # ceiling with light strips */}
    <rect width={SW} height={180} fill="#E7F2EF" />
    {[120, 420, 720].map((x) => <g key={x}><rect x={x} y={110} width={240} height={22} rx={10} fill="#FFFFFF" /><rect x={x} y={132} width={240} height={10} fill="#BFE9E2" opacity={0.6} /></g>)}
    {/* # the TV wall: 3 × 3 screens all showing the same picture */}
    <rect x={60} y={250} width={960} height={620} rx={18} fill={P.tealD} />
    {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <Screen key={`${r}${c}`} x={220 + c * 320} y={350 + r * 200} w={290} tone={(r + c) % 4} stand={false} />))}
    <LightPool id={`${id}-tvg`} x={540} y={900} rx={520} ry={80} color="#BFF5FF" o={0.35} />
    {/* # side shelving with boxed TVs */}
    {[960, 1140].map((y) => <g key={y}><rect x={0} y={y} width={SW} height={16} fill={P.tealD} />
      {[0, 1, 2, 3, 4].map((k) => <g key={k} transform={`translate(${110 + k * 215} ${y - 70})`}><rect x={-90} y={-60} width={180} height={130} rx={6} fill={P.box} stroke={P.boxD} strokeWidth={4} /><Screen x={0} y={4} w={100} stand={false} tone={k} /></g>)}</g>)}
    {/* # polished floor with reflections */}
    <rect y={1240} width={SW} height={SH - 1240} fill={P.floor} />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={0} y={1300 + k * 110} width={SW} height={4} fill="#D3E2DD" />)}
    <LightPool id={`${id}-fl`} x={540} y={1320} rx={560} ry={70} color="#FFFFFF" o={0.5} />
    {children}
  </g>
)
// # the checkout: coral counter with a register, card reader, a bag rack; store wall + TV wall behind (softer)
const COUNTER_TOP = 1260
const Checkout: React.FC<{ id: string; f: number; children?: React.ReactNode; front?: React.ReactNode }> = ({ id, f, children, front }) => (
  <Store id={id} f={f}>
    {children}
    <g>
      {/* # register + card reader on the counter */}
      <g transform={`translate(800 ${COUNTER_TOP})`}>
        <rect x={-110} y={-150} width={220} height={150} rx={14} fill="#3A4450" /><rect x={-90} y={-130} width={180} height={80} rx={8} fill="#7FE0D8" />
        <rect x={-60} y={-30} width={120} height={24} rx={6} fill="#2A323C" />
        <rect x={-250} y={-90} width={80} height={90} rx={10} fill="#2A323C" /><rect x={-238} y={-78} width={56} height={34} rx={4} fill="#9FE8C8" />
      </g>
      <rect x={0} y={COUNTER_TOP} width={SW} height={34} rx={6} fill={P.coralD} />
      <rect x={0} y={COUNTER_TOP + 34} width={SW} height={500} fill={P.coral} />
      {Array.from({ length: 4 }, (_, k) => <rect key={k} x={k * 270 + 30} y={COUNTER_TOP + 80} width={210} height={300} rx={14} fill="#FFFFFF" opacity={0.14} />)}
      <rect x={0} y={COUNTER_TOP + 34} width={SW} height={12} fill="#000" opacity={0.12} />
    </g>
    {front}
  </Store>
)
// # a big-box store chain in Canada in winter: snowy car park, maple-leaf flag, the store with its teal sign band
const StoreFront: React.FC<{ id: string; children?: React.ReactNode }> = ({ id, children }) => (
  <g>
    <defs><linearGradient id={`${id}-s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8FCBEF" /><stop offset="1" stopColor="#E4F4FF" /></linearGradient></defs>
    <rect width={SW} height={SH} fill={`url(#${id}-s)`} />
    {/* # far snowy pines */}
    {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${k * 130 - 20} 760 L${k * 130 + 40} 600 L${k * 130 + 100} 760 Z`} fill="#3E7A68" opacity={0.7} />)}
    {/* # the store: long low building, glass entrance, sign band with a drawn TV + plug icon */}
    <rect x={40} y={700} width={1000} height={520} fill="#E7ECEF" />
    <rect x={40} y={700} width={1000} height={130} fill={P.teal} />
    <g transform="translate(540 765)"><rect x={-70} y={-42} width={140} height={84} rx={8} fill={P.cream} /><rect x={-56} y={-30} width={112} height={60} rx={4} fill={P.coral} /><rect x={-24} y={42} width={48} height={12} fill={P.cream} /></g>
    <rect x={360} y={900} width={360} height={320} fill="#9ED6E8" stroke="#5A8A9A" strokeWidth={8} />
    <rect x={536} y={900} width={8} height={320} fill="#5A8A9A" />
    {[110, 790].map((x) => <rect key={x} x={x} y={900} width={180} height={160} rx={6} fill="#BFE6F2" stroke="#5A8A9A" strokeWidth={6} />)}
    <path d="M40 700 L1040 700" stroke="#FFFFFF" strokeWidth={26} strokeLinecap="round" />
    {/* # maple-leaf flag on a pole */}
    <rect x={960} y={330} width={10} height={420} fill="#9AA4AC" />
    <g transform="translate(970 350)"><rect width={180} height={100} fill="#FFFFFF" /><rect width={45} height={100} fill="#D52B1E" /><rect x={135} width={45} height={100} fill="#D52B1E" />
      <path d="M90 22 L96 40 L110 34 L104 54 L116 58 L100 70 L102 80 L92 76 L92 90 L88 90 L88 76 L78 80 L80 70 L64 58 L76 54 L70 34 L84 40 Z" fill="#D52B1E" /></g>
    {/* # snowy car park with parked cars */}
    <rect y={1220} width={SW} height={SH - 1220} fill="#F4F8FB" />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={k * 190 + 20} y={1500} width={8} height={200} fill="#C9D6DF" />)}
    {[[160, 1460, '#E04A3A'], [900, 1470, '#3A6AD0']].map(([x, y, c], k) => <g key={k} transform={`translate(${x} ${y})`}><rect x={-120} y={-60} width={240} height={70} rx={24} fill={String(c)} /><path d="M-80 -60 L-50 -110 L60 -110 L90 -60 Z" fill={String(c)} /><path d="M-62 -64 L-42 -100 L50 -100 L72 -64 Z" fill="#CFEAF5" />
      <circle cx={-70} cy={12} r={26} fill="#2A2F36" /><circle cx={70} cy={12} r={26} fill="#2A2F36" /><path d="M-110 -112 Q0 -140 110 -112" stroke="#FFFFFF" strokeWidth={14} fill="none" strokeLinecap="round" /></g>)}
    {children}
  </g>
)
// # the stock room behind the shop floor: tall steel racks of boxes, a pallet, warm work light
const StockRoom: React.FC<{ id: string; children?: React.ReactNode }> = ({ id, children }) => (
  <g>
    <rect width={SW} height={SH} fill="#3E5A66" />
    {[0, 1, 2, 3].map((c) => <g key={c}>
      <rect x={30 + c * 270} y={220} width={14} height={1060} fill={P.steelD} /><rect x={240 + c * 270} y={220} width={14} height={1060} fill={P.steelD} />
      {[420, 680, 940, 1200].map((y) => <g key={y}><rect x={30 + c * 270} y={y} width={224} height={14} fill={P.steel} />
        {[0, 1].map((k) => <rect key={k} x={50 + c * 270 + k * 100} y={y - 110 + ((c + k) % 2) * 20} width={88} height={110 - ((c + k) % 2) * 20} rx={4} fill={(c + k + y) % 3 ? P.box : '#D9B27A'} stroke={P.boxD} strokeWidth={3} />)}</g>)}
    </g>)}
    <Rays id={`${id}-r`} x={540} y={0} angle={0} len={1500} n={3} color="#FFF1C8" o={0.08} />
    <rect y={1280} width={SW} height={SH - 1280} fill="#7A8A90" />
    {Array.from({ length: 8 }, (_, k) => <rect key={k} x={k * 150} y={1280} width={4} height={640} fill="#6A7A80" />)}
    <path d="M0 1500 L1080 1500" stroke={P.gold} strokeWidth={10} strokeDasharray="40 30" opacity={0.7} />
    {children}
  </g>
)
// # your living room: warm wall, a sofa, a lamp, a plant, the new TV on the wall, a little drawer unit
const Living: React.FC<{ id: string; children?: React.ReactNode }> = ({ id, children }) => (
  <g>
    <defs><linearGradient id={`${id}-w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F2C79A" /><stop offset="1" stopColor="#F7DDBE" /></linearGradient></defs>
    <rect width={SW} height={SH} fill={`url(#${id}-w)`} />
    {Array.from({ length: 9 }, (_, k) => <rect key={k} x={k * 130} y={0} width={4} height={1280} fill="#FFFFFF" opacity={0.18} />)}
    <rect x={720} y={260} width={300} height={380} rx={10} fill="#8A5232" /><rect x={736} y={276} width={268} height={348} fill="#BFE6F5" /><rect x={866} y={276} width={8} height={348} fill="#8A5232" />
    <Screen x={400} y={560} w={560} stand={false} />
    <rect y={1280} width={SW} height={SH - 1280} fill="#B97A4A" />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={0} y={1320 + k * 100} width={SW} height={5} fill="#A8693E" />)}
    <ellipse cx={540} cy={1560} rx={460} ry={90} fill="#E8A27A" opacity={0.6} />
    {/* # the sofa (drawn whole, behind any sitter) */}
    <g transform="translate(560 1290)"><rect x={-360} y={-180} width={720} height={160} rx={40} fill={P.teal} /><rect x={-400} y={-80} width={800} height={130} rx={40} fill={P.tealD} /><rect x={-420} y={-160} width={90} height={210} rx={40} fill={P.teal} /><rect x={330} y={-160} width={90} height={210} rx={40} fill={P.teal} /></g>
    <g transform="translate(120 1290)"><rect x={-6} y={-420} width={12} height={420} fill="#5A3A2A" /><path d="M-70 -420 L70 -420 L46 -520 L-46 -520 Z" fill="#FFE2A8" /></g>
    <LightPool id={`${id}-lamp`} x={120} y={900} rx={240} ry={360} color="#FFE2A8" o={0.25} />
    <g transform="translate(1000 1300)"><rect x={-40} y={-80} width={80} height={80} rx={12} fill={P.coralD} />{[-24, 0, 24].map((d) => <ellipse key={d} cx={d} cy={-130} rx={20} ry={56} fill="#5A9A6A" transform={`rotate(${d} ${d} -100)`} />)}</g>
    {children}
  </g>
)

// ============================================================ 1: the hook (s1–s3)
const WtHook: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), perfect = c('s1:perfect'), carry = c('s1:carry'), counter = c('s1:counter')
  const s2 = c('s2'), leans = c('s2:leans'), protect = c('s2:protect'), eighty = c('s2:eighty')
  const s3 = c('s3'), smart = c('s3:smart')
  const shot = cut(f, [[s1, 'wall'], [carry, 'counter']])
  if (shot === 'wall') {
    // # you stand in front of the glowing wall of TVs and point at the perfect one — it lights up brighter
    const cam = camAt(f, [[s1, 540, 1000, 1.05], [perfect, 540, 900, 1.12]], 30)
    const pose = act(f, [[s1, 'lookFar', 'smiling'], [perfect, 'point', 'smiling']])
    return (
      <g>
        <Shot cam={cam}>
          <Store id="wth" f={f}>
            <rect x={530} y={430} width={300} height={190} rx={8} fill="#FFFFFF" opacity={0.5 * on(f, perfect, 8)} />
          </Store>
          <Cast who="hero" pose={pose} at={HERO(330, FLOOR + 60, 1.35)} f={f} />
        </Shot>
        <Grade id="wth" tint="#9FF0E6" tintO={0.06} vig={0.4} />
      </g>
    )
  }
  // # 'counter': you carry the boxed TV to the checkout; the salesperson leans in holding out the shiny plan
  const w = walking(f, carry, counter + 10, 120, 330, 'smiling')
  const youPose = f >= smart ? act(f, [[smart, 'think', 'thinking']]) : (w.pose ? { ...w.pose } : act(f, [[counter + 10, 'carry', 'smiling']]))
  const carrying = f < smart
  const salesPose = act(f, [[s1, 'idle', 'smiling'], [leans, 'offer', 'smiling'], [protect, 'present', 'smiling'], [eighty, 'offer', 'smiling'], [s3, 'holdUp', 'smiling']])
  const sAt = { x: 760, y: COUNTER_TOP + 340, scale: HERO_S }
  const sHand = handOf(salesPose, sAt, true)
  const cam = camAt(f, [[carry, 540, 1000, 1], [leans, 600, 1000, 1.12], [s3, 520, 1000, 1.1]], 30)
  const youAt = HERO(w.x, FLOOR + 190, 1.35)
  return (
    <g>
      <Shot cam={cam}>
        <Checkout id="wtc" f={f}>
          <Cast who={SALES} pose={salesPose} at={sAt} f={f} flip shadow={false} />
        </Checkout>
        {/* # the boxed TV rests on the counter once you arrive; while walking it's in your arms */}
        {(f >= counter + 10) && <TVBox x={560} y={COUNTER_TOP - 80} s={0.62} />}
        {f >= leans && <Plan x={sHand.x - 40} y={sHand.y - 120} s={0.5} r={-10} glow={on(f, protect, 10)} />}
        <Cast who="hero" pose={carrying && f < counter + 10 ? act(f, [[carry, 'carry', 'smiling']]) : youPose} at={youAt} f={f} />
        {carrying && f < counter + 10 && (() => { const h = handOf(act(f, [[carry, 'carry', 'smiling']]), youAt); return <TVBox x={h.x + 20} y={h.y - 40} s={0.55} /> })()}
        {f >= eighty && f < smart + 30 && <g opacity={on(f, eighty, 6)}><Bill x={sHand.x - 140} y={sHand.y - 190} s={0.7} r={-8} /><Bill x={sHand.x - 110} y={sHand.y - 210} s={0.7} r={6} /></g>}
      </Shot>
      <Grade id="wtc" tint="#9FF0E6" tintO={0.06} vig={0.45} />
    </g>
  )
}

// ============================================================ 2: the trap (s4–s5)
const WtTrap: React.FC<PieceProps> = ({ f, c }) => {
  const s4 = c('s4'), plan = c('s4:plan'), you = c('s4:you'), store = c('s4:store'), s5 = c('s5'), secret = c('s5:secret')
  // # close-up on the counter: the gold shield hovers over YOUR TV box… then swings round and lands in front of
  // # the store's till drawer, which slides open full of coins — the plan protects the store
  const swing = easeInOut(span(f, store - 14, store + 6))
  const sx = lerp(360, 760, swing), sy = lerp(980, 900, swing) - 120 * Math.sin(swing * Math.PI)
  const drawer = easeOut(span(f, store - 4, store + 14))
  const cam = camAt(f, [[s4, 540, 980, 1], [s5, 680, 1000, 1.18]], 30)
  return (
    <g>
      <Shot cam={cam}>
        <rect width={SW} height={SH} fill={P.coral} />
        {Array.from({ length: 12 }, (_, k) => <rect key={k} x={0} y={k * 170} width={SW} height={6} fill={P.coralD} opacity={0.35} />)}
        <LightPool id="wtt-l" x={540} y={1000} rx={600} ry={520} color="#FFE7C8" o={0.3} />
        {/* # your TV box on the left, the store's till on the right */}
        <TVBox x={330} y={1240} s={1.05} r={-3} />
        <g transform="translate(780 1210)">
          <rect x={-200} y={-180} width={400} height={240} rx={20} fill="#3A4450" /><rect x={-170} y={-150} width={340} height={110} rx={10} fill="#7FE0D8" />
          {/* # the drawer slides out full of coins and notes */}
          <g transform={`translate(0 ${60 + 120 * drawer})`}>
            <rect x={-210} y={0} width={420} height={110} rx={10} fill="#2A323C" />
            {[-140, -60, 20, 100, 170].map((x, k) => <g key={x}>{k % 2 ? <Bill x={x} y={40} s={0.45} r={k * 4} /> : <CoinStack x={x} y={70} n={4} s={0.7} />}</g>)}
          </g>
        </g>
        {f >= plan - 6 && <g opacity={on(f, plan - 6, 8)}>
          {/* # the shield's soft glow over whatever it protects */}
          <Plan x={sx} y={sy} s={1.05} r={lerp(-8, 6, swing)} glow={1} />
        </g>}
        {/* # a little worried "you" reflection: after "store" your box loses its glow */}
        <circle cx={330} cy={1240} r={260} fill="#FFFFFF" opacity={0.12 * (1 - swing) * on(f, you, 8)} />
      </Shot>
      {f >= s5 && <g opacity={on(f, s5, 8)}>
        {/* # "here's the secret": the salesperson behind the counter gives a knowing wink */}
        <rect width={SW} height={SH} fill="#000" opacity={0.0} />
      </g>}
      <Grade id="wtt" tint="#FFC8A8" tintO={0.06} vig={0.5 + 0.1 * on(f, secret, 10)} />
    </g>
  )
}

// ============================================================ 3: the study (s6)
const WtStudy: React.FC<PieceProps> = ({ f, c }) => {
  const s6 = c('s6'), researchers = c('s6:researchers'), every = c('s6:every'), big = c('s6:big'), canada = c('s6:canada'), tvs = c('s6:tvs'), fridges = c('s6:fridges'), sofas = c('s6:sofas')
  const cam = camAt(f, [[s6, 540, 1100, 1.1], [big, 540, 1000, 1], [tvs, 540, 1150, 1.08]], 40)
  // # a researcher walks in with a clipboard while receipts pile up; shoppers carry out a TV, a fridge, a sofa
  const res = walking(f, researchers - 8, every + 10, -120, 300, 'thinking')
  const resPose = res.pose ?? act(f, [[every + 10, 'read', 'thinking']])
  const out = (at: number, who: string, x0: number, x1: number, item: React.ReactNode) => {
    if (f < at) return null
    const w = walking(f, at, at + 70, x0, x1, 'smiling')
    const at2 = HERO(w.x, 1560, 1.0)
    const pose = w.pose ?? act(f, [[at + 70, 'carry', 'smiling']])
    return <g key={who}><Cast who={who} pose={{ ...pose }} at={at2} f={f} flip={x1 < x0} />
      <g transform={`translate(${w.x + (x1 < x0 ? -10 : 10)} 1330)`}>{item}</g></g>
  }
  return (
    <g>
      <Shot cam={cam}>
        <StoreFront id="wts">
          {/* # receipts: a tall roll of every single sale, unrolling from the researcher's clipboard */}
          {f >= every && <g opacity={on(f, every, 8)}>
            <path d={`M380 ${1120} L380 ${1120 + 300 * easeOut(span(f, every, every + 30))}`} stroke="#FFFFFF" strokeWidth={60} />
            {Array.from({ length: 6 }, (_, k) => <rect key={k} x={360} y={1140 + k * 46} width={40} height={6} fill="#B9C3CB" opacity={span(f, every + k * 4, every + k * 4 + 6)} />)}
          </g>}
          <Cast who="investorF" pose={resPose} at={HERO(res.x, 1600, 1.05)} f={f} />
          {out(tvs, 'roomie', 1200, 760, <TVBox x={0} y={0} s={0.42} />)}
          {out(fridges, 'buyer', 1220, 980, <g><rect x={-60} y={-140} width={120} height={230} rx={10} fill="#F2F4F7" stroke={P.steelD} strokeWidth={4} /><rect x={-60} y={-60} width={120} height={6} fill={P.steelD} /><rect x={40} y={-120} width={8} height={40} rx={4} fill={P.steelD} /></g>)}
          {out(sofas, 'roomie2', -200, 160, <g><rect x={-120} y={-40} width={240} height={70} rx={20} fill={P.coral} /><rect x={-130} y={-80} width={60} height={110} rx={20} fill={P.coralD} /><rect x={70} y={-80} width={60} height={110} rx={20} fill={P.coralD} /></g>)}
        </StoreFront>
      </Shot>
      {f >= canada && f < canada + 40 && <g opacity={0.25 * (1 - span(f, canada, canada + 40))}><rect width={SW} height={SH} fill="#FFFFFF" /></g>}
      <Grade id="wts" tint="#CFEFFF" tintO={0.06} vig={0.4} />
    </g>
  )
}

// ============================================================ 4: the split (s7–s9)
const WtSplit: React.FC<PieceProps> = ({ f, c }) => {
  const s7 = c('s7'), only = c('s7:only'), five = c('s7:5'), sold = c('s7:sold')
  const s8 = c('s8'), brought = c('s8:brought'), t35 = c('s8:35'), profit = c('s8:profit')
  const s9 = c('s9'), small = c('s9:small'), third = c('s9:third'), keep = c('s9:keep')
  // # in the stock room: left, a wall of 20 boxes = everything the store sold — 1 of them is a teal plan box (5%)
  // # right, a pile of 20 coin stacks = all its profit — 7 of them pour out of the plan box (35%)
  const BOX = 20
  const boxes = Array.from({ length: BOX }, (_, k) => k)
  const shown = Math.min(BOX, Math.floor((f - s7 + 6) / 1.4))
  const coinsIn = Math.min(BOX, Math.max(0, Math.floor((f - s8) / 1.6)))
  const gold = on(f, t35, 10)
  const cam = camAt(f, [[s7, 300, 1000, 1.05], [s8, 760, 1000, 1.05], [s9, 540, 1000, 1]], 30)
  return (
    <g>
      <Shot cam={cam}>
        <StockRoom id="wtsp">
          {/* # the boxes wall (4 wide × 5 high) */}
          <g transform="translate(70 1480)">
            {boxes.slice(0, Math.max(0, shown)).map((k) => {
              const col = k % 4, row = Math.floor(k / 4), plan = k === 19
              const drop = 1 - easeOut(span(f, s7 + k * 1.4 - 6, s7 + k * 1.4 + 2))
              return <g key={k} transform={`translate(${col * 104} ${-row * 92 - 90 - 200 * drop})`}>
                <rect x={0} y={0} width={96} height={86} rx={6} fill={plan ? P.teal : P.box} stroke={plan ? P.tealD : P.boxD} strokeWidth={4} />
                {plan ? <path d="M48 16 L72 26 Q72 56 48 72 Q24 56 24 26 Z" fill={P.gold} /> : <rect x={22} y={22} width={52} height={34} rx={3} fill="#2A2F36" opacity={0.5} />}
              </g>
            })}
            {f >= only && <circle cx={3 * 104 + 48} cy={-4 * 92 - 47} r={70} fill="none" stroke={P.gold} strokeWidth={8} opacity={on(f, only, 8)} />}
          </g>
          {f >= five && <Tag f={f} at={five} x={300} y={940} text="5%" color={P.gold} ink={P.ink} s={1.3} />}
          {/* # profit coins: 20 stacks, 7 are gold-bright and come from the plan box */}
          <g transform="translate(600 1480)">
            {Array.from({ length: coinsIn }, (_, k) => {
              const col = k % 5, row = Math.floor(k / 5), fromPlan = k < 7
              return <g key={k} opacity={fromPlan ? 1 : 0.55 + 0.45 * (1 - gold)}>
                <CoinStack x={col * 90 + 40} y={-row * 90 - 20} n={4} s={0.8} />
                {fromPlan && gold > 0 && <ellipse cx={col * 90 + 40} cy={-row * 90 - 40} rx={44} ry={34} fill={P.gold} opacity={0.35 * gold} />}
              </g>
            })}
          </g>
          {f >= t35 && <Tag f={f} at={t35} x={780} y={940} text="35%" color={P.gold} ink={P.ink} s={1.3} />}
          {/* # on "small add-on": the little plan box lifts and glows, coins raining from it toward the gold stacks */}
          {f >= small && Array.from({ length: 8 }, (_, k) => {
            const t = ((f - small) / 18 + k / 8) % 1
            return <Coin key={k} x={lerp(380, 640 + (k % 4) * 60, t)} y={lerp(1010, 1400 - Math.floor(k / 4) * 80, t) - 160 * Math.sin(t * Math.PI)} s={0.5} />
          })}
          {f >= third && <LightPool id="wtsp-g" x={760} y={1380} rx={260} ry={140} color={P.gold} o={0.3 * on(f, third, 10)} />}
          {f >= sold && f < s8 && null}
          {f >= profit && f < profit - 1 && null}
          {f >= keep && f < keep - 1 && null}
          {f >= brought && f < brought - 1 && null}
        </StockRoom>
      </Shot>
      <Grade id="wtsp" tint="#FFD9A0" tintO={0.06} vig={0.5} />
    </g>
  )
}

// ============================================================ 5: the commission (s10–s12)
const WtCommission: React.FC<PieceProps> = ({ f, c }) => {
  const s10 = c('s10'), salesperson = c('s10:salesperson'), tv = c('s10:tv'), four = c('s10:4')
  const s11 = c('s11'), plan = c('s11:plan'), fifteen = c('s11:15')
  const s12 = c('s12'), times = c('s12:times'), nicely = c('s12:nicely')
  // # on the shop floor by the TV wall: the salesperson stands between two glass jars — the TV jar gets 4 coins,
  // # the plan jar fills with 15; then the salesperson puts on the sweetest smile
  const tvN = f < four ? 0 : Math.min(4, Math.floor((f - four) / 3) + 1)
  const planN = f < fifteen ? 0 : Math.min(15, Math.floor((f - fifteen) / 1.5) + 1)
  const pose = act(f, [[s10, 'idle', 'smiling'], [salesperson, 'waveA', 'smiling'], [tv, 'present', 'neutral'], [plan, 'point', 'smiling'], [fifteen, 'celebrate', 'smiling'], [s12, 'idle', 'smug'], [nicely, 'present', 'smiling', 'nodA', 20]])
  const cam = camAt(f, [[s10, 540, 1000, 1], [s12, 540, 1050, 1.08], [nicely, 540, 900, 1.25]], 30)
  const Jar: React.FC<{ x: number; n: number; icon: 'tv' | 'plan'; big?: number }> = ({ x, n, icon, big = 0 }) => (
    <g transform={`translate(${x} 1530)`}>
      <ellipse cx={0} cy={10} rx={130} ry={20} fill="#000" opacity={0.15} />
      <path d="M-110 -320 L110 -320 L120 -20 Q120 10 90 10 L-90 10 Q-120 10 -120 -20 Z" fill="#DFF5F2" opacity={0.55} stroke="#FFFFFF" strokeWidth={6} />
      {Array.from({ length: n }, (_, k) => <Coin key={k} x={-55 + (k % 3) * 55} y={-12 - Math.floor(k / 3) * 30} s={0.9} />)}
      <rect x={-120} y={-350} width={240} height={36} rx={10} fill={P.steel} />
      <g transform="translate(0 -420)">{icon === 'tv' ? <Screen x={0} y={0} w={150} stand={false} /> : <Plan x={0} y={0} s={0.42} glow={big} />}</g>
    </g>
  )
  return (
    <g>
      <Shot cam={cam}>
        <Store id="wtm" f={f}>
          <Jar x={210} n={tvN} icon="tv" />
          <Jar x={870} n={planN} icon="plan" big={on(f, fifteen, 10)} />
        </Store>
        <Cast who={SALES} pose={pose} at={HERO(540, FLOOR + 120, 1.3)} f={f} />
        {f >= four && <Tag f={f} at={four} x={210} y={980} text="4%" color="#FFFFFF" ink={P.ink} s={1.1} />}
        {f >= fifteen && <Tag f={f} at={fifteen} x={870} y={980} text="15%" color={P.gold} ink={P.ink} s={1.25} />}
        {f >= times && <g opacity={on(f, times, 8)}>{/* # sparkles round the sweet smile */}
          {[[-120, -40], [130, -70], [-90, 90], [150, 60]].map(([dx, dy], k) => <path key={k} transform={`translate(${540 + dx} ${1000 + dy}) scale(${on(f, times + k * 3, 8)})`} d="M0 -26 L7 -7 L26 0 L7 7 L0 26 L-7 7 L-26 0 L-7 -7 Z" fill="#FFF6C8" />)}
        </g>}
      </Shot>
      <Grade id="wtm" tint="#9FF0E6" tintO={0.05} vig={0.45} />
    </g>
  )
}

// ============================================================ 6: your eighty dollars (s13–s14)
const WtMoney: React.FC<PieceProps> = ({ f, c }) => {
  const s13 = c('s13'), eighty = c('s13:eighty'), checkbook = c('s13:checkbook'), keep = c('s13:keep'), fifty = c('s13:50'), plans = c('s13:plans')
  const s14 = c('s14'), waiting = c('s14:waiting'), brk = c('s14:break'), most = c('s14:most'), stores = c("s14:store's")
  const shot = cut(f, [[s13, 'vault'], [s14, 'home']])
  if (shot === 'vault') {
    // # your 4 twenty-dollar notes float into the store's vault; a consumer-group inspector with a magnifier checks;
    // # 2–3 of the 4 notes (50–70%) drop into the store's own safe, the rest into a small repair box
    const notes = [0, 1, 2, 3]
    const cam = camAt(f, [[s13, 540, 1000, 1], [keep, 540, 1060, 1.06]], 30)
    const inspector = walking(f, checkbook - 10, checkbook + 16, 1200, 860, 'thinking')
    return (
      <g>
        <Shot cam={cam}>
          {/* # the vault room: steel walls, the round vault door open, a shelf of gold bars */}
          <rect width={SW} height={SH} fill="#5C6E78" />
          {Array.from({ length: 10 }, (_, k) => <rect key={k} x={k * 110} y={0} width={6} height={1300} fill="#4E5E68" />)}
          <circle cx={540} cy={760} r={330} fill={P.steelD} /><circle cx={540} cy={760} r={290} fill="#2A323C" />
          <rect x={300} y={560} width={480} height={18} fill={P.steel} /><rect x={300} y={760} width={480} height={18} fill={P.steel} />
          {[340, 440, 540, 640].map((x) => <g key={x}><path d={`M${x} 560 L${x + 20} 520 L${x + 80} 520 L${x + 100} 560 Z`} fill={P.gold} stroke={P.goldD} strokeWidth={3} /></g>)}
          {[360, 520].map((x) => <CoinStack key={x} x={x + 40} y={760} n={7} s={0.8} />)}
          <g transform="translate(980 760)"><circle r={300} fill={P.steel} stroke={P.steelD} strokeWidth={14} opacity={0.96} />{[0, 60, 120].map((a) => <rect key={a} x={-8} y={-160} width={16} height={320} fill={P.steelD} transform={`rotate(${a})`} />)}<circle r={60} fill={P.steelD} /></g>
          <rect y={1300} width={SW} height={SH - 1300} fill="#8A9AA2" />
          {/* # the store's safe (left) and a small repair box (right) */}
          <g transform="translate(300 1560)"><rect x={-170} y={-260} width={340} height={260} rx={18} fill="#3A4450" /><circle cx={0} cy={-130} r={54} fill={P.steel} /><circle cx={0} cy={-130} r={16} fill={P.steelD} /></g>
          <g transform="translate(800 1560)"><rect x={-110} y={-120} width={220} height={120} rx={12} fill={P.coral} /><rect x={-40} y={-150} width={80} height={36} rx={10} fill="none" stroke={P.coralD} strokeWidth={10} />
            <path d="M-50 -60 L50 -60 M-30 -80 L-30 -40" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" /></g>
          {notes.map((k) => {
            const arrive = eighty + k * 4
            if (f < arrive) return null
            const fly = easeInOut(span(f, arrive, arrive + 16))
            // # after "keep": notes 0–2 drop into the safe; note 3 (and a bit) to the repair box
            const fall = easeInOut(span(f, keep + k * 5, keep + k * 5 + 18))
            const toSafe = k < 3
            const x0 = 140 + k * 60, y0 = 1100
            const hx = lerp(x0, 380 + k * 110, fly), hy = lerp(y0, 1080, fly) - 80 * Math.sin(fly * Math.PI)
            const tx = toSafe ? 230 + k * 60 : 800, ty = toSafe ? 1290 : 1440
            return <Bill key={k} x={lerp(hx, tx, fall)} y={lerp(hy, ty, fall)} s={0.85 * (1 - 0.3 * fall)} r={(k - 1.5) * 8 * (1 - fall)} />
          })}
          <Cast who="investorF" pose={inspector.pose ?? act(f, [[checkbook + 16, 'read', 'thinking'], [fifty, 'point', 'neutral']])} at={HERO(inspector.x, FLOOR + 260, 1.0)} f={f} flip />
        </Shot>
        {f >= fifty && <Tag f={f} at={fifty} x={300} y={1000} text="50–70%" color={P.gold} ink={P.ink} s={1.2} />}
        {f >= plans && f < plans - 1 && null}
        <Grade id="wtv" tint="#FFE7B0" tintO={0.06} vig={0.5} />
      </g>
    )
  }
  // # 'home': your TV on the wall works perfectly; the plan folder sits forgotten in a drawer gathering dust;
  // # meanwhile, across town, the store's safe is already full (a small window cut-in top right)
  const pose = act(f, [[s14, 'relax', 'smiling'], [most, 'leanBack', 'smiling']])
  const cam = camAt(f, [[s14, 540, 1000, 1], [waiting, 500, 1100, 1.08]], 34)
  const drawer = easeOut(span(f, brk, brk + 16))
  return (
    <g>
      <Shot cam={cam}>
        <Living id="wth2">
          <g transform="translate(860 1520)">
            <rect x={-150} y={-230} width={300} height={230} rx={10} fill="#8A5232" />
            <rect x={-136} y={-210} width={272} height={90} rx={6} fill="#A8693E" transform={`translate(${-60 * drawer} 0)`} />
            {drawer > 0 && <g transform={`translate(${-60 * drawer - 20} -230)`} opacity={drawer}><Plan x={0} y={0} s={0.34} r={-80} /></g>}
            <rect x={-136} y={-110} width={272} height={90} rx={6} fill="#A8693E" />
          </g>
          {drawer > 0 && Array.from({ length: 6 }, (_, k) => <circle key={k} cx={780 + k * 22} cy={1250 - ((f + k * 9) % 40)} r={4} fill="#FFFFFF" opacity={0.5 * drawer} />)}
        </Living>
        <Cast who="hero" pose={pose} at={HERO(430, 1400, 1.25)} f={f} />
      </Shot>
      {f >= stores - 8 && <g opacity={on(f, stores - 8, 10)}>
        {/* # cut-in: the store's safe, full, glowing — the money was theirs from day one */}
        <rect x={640} y={300} width={360} height={300} rx={24} fill="#3A4450" stroke="#FFFFFF" strokeWidth={8} />
        <circle cx={820} cy={450} r={60} fill={P.steel} /><circle cx={820} cy={450} r={18} fill={P.steelD} />
        {[690, 760, 880, 950].map((x, k) => <CoinStack key={x} x={x} y={580} n={3 + (k % 2)} s={0.5} />)}
        <LightPool id="wth2-g" x={820} y={450} rx={200} ry={170} color={P.gold} o={0.3} />
      </g>}
      <Grade id="wth2" tint="#FFB86B" tintO={0.08} vig={0.45} />
    </g>
  )
}

// ============================================================ 7: the twist (s15–s16)
const WtEnd: React.FC<PieceProps> = ({ f, c }) => {
  const s15 = c('s15'), twist = c('s15:twist'), s16 = c('s16'), came = c('s16:came'), plan = c('s16:plan'), waiting = c('s16:waiting')
  // # outside the store at dusk: you walk out hugging your TV box, happy; behind the glass doors the salesperson
  // # hugs the plan folder, glowing gold — what they were waiting for
  const w = walking(f, s15, came + 6, 460, 260, 'smiling')
  const pose = w.pose ?? act(f, [[came + 6, 'hug', 'smiling']])
  const cam = camAt(f, [[s15, 540, 1060, 1], [plan, 620, 1000, 1.22]], 30)
  const sPose = act(f, [[s15, 'idle', 'smiling'], [plan, 'hug', 'smug']])
  return (
    <g>
      <Shot cam={cam}>
        <StoreFront id="wte">
          <defs><clipPath id="wte-door"><rect x={360} y={900} width={360} height={320} /></clipPath></defs>
          <g clipPath="url(#wte-door)">
            <rect x={360} y={900} width={360} height={320} fill="#BFF0EA" />
            <Cast who={SALES} pose={sPose} at={{ x: 620, y: 1330, scale: 0.85 }} f={f} shadow={false} />
            {f >= plan && <Plan x={600} y={1095} s={0.3} glow={on(f, plan, 10)} />}
            <rect x={536} y={900} width={8} height={320} fill="#5A8A9A" />
          </g>
        </StoreFront>
        {/* # dusk tint over the street */}
        <rect width={SW} height={SH} fill="#FF9A6A" opacity={0.12} />
        <Cast who="hero" pose={{ ...pose }} at={HERO(w.x, FLOOR + 40, 1.25)} f={f} flip />
        {(() => { const h = handOf(pose, HERO(w.x, FLOOR + 40, 1.25), true); return <TVBox x={h.x} y={h.y - 30} s={0.5} /> })()}
        {f >= twist && f < s16 && <circle cx={540} cy={960} r={40 + 900 * easeOut(span(f, twist, twist + 20))} fill="none" stroke="#FFFFFF" strokeWidth={10} opacity={0.4 * (1 - span(f, twist, twist + 20))} />}
        {f >= waiting && null}
      </Shot>
      <Grade id="wte" tint="#FF9A6A" tintO={0.1} vig={0.5} />
    </g>
  )
}

export const STORYWARRANTY = [
  makePiece('wt-hook', 'Warranty hook: in a bright electronics store you point at the perfect TV on a glowing wall of screens, carry the box to the coral checkout, and the teal-shirt salesperson leans in holding out a glossy plan folder with a gold shield — eighty dollars; you stop and think', {
    canvas: 'tall', mood: 'light', Component: WtHook,
    beats: [...beat('s1', ['', 'perfect', 'carry', 'counter']), ...beat('s2', ['', 'leans', 'protect', 'eighty']), ...beat('s3', ['', 'smart'])],
    scenes: [
      { at: 's1', name: 'electronics store TV wall', drawn: ['wall of 9 TVs', 'ceiling light strips', 'shelves of boxed TVs', 'polished floor'] },
      { at: 's1:carry', name: 'store checkout', drawn: ['coral checkout counter', 'register', 'card reader', 'TV wall behind', 'salesperson', 'boxed TV', 'plan folder with gold shield'] },
    ],
    sfx: [] }),
  makePiece('wt-trap', 'Warranty trap: close on the counter — the gold shield hovers over your TV box, then swings round to the store\'s till, whose drawer slides open full of coins and notes: the plan protects the store', {
    canvas: 'tall', mood: 'light', Component: WtTrap,
    beats: [...beat('s4', ['', 'plan', 'you', 'store']), ...beat('s5', ['', 'secret'])],
    scenes: [{ at: 's4', name: 'checkout counter close-up', drawn: ['boxed TV', 'till with drawer of coins and notes', 'gold shield plan', 'coral counter'] }],
    sfx: [] }),
  makePiece('wt-study', 'Warranty study: a big-box store chain in snowy Canada (maple-leaf flag, car park, pines); a researcher walks up with a clipboard as a long receipt roll of every single sale unrolls; shoppers carry out a TV, a fridge and a sofa', {
    canvas: 'tall', mood: 'light', Component: WtStudy,
    beats: beat('s6', ['', 'researchers', 'every', 'big', 'canada', 'tvs', 'fridges', 'sofas']),
    scenes: [{ at: 's6', name: 'big-box store in snowy Canada', drawn: ['store with teal sign band', 'glass entrance', 'maple-leaf flag', 'snowy car park', 'parked cars', 'pines', 'researcher', 'receipt roll', 'shoppers with TV, fridge, sofa'] }],
    sfx: [] }),
  makePiece('wt-split', 'Warranty split: in the stock room, a wall of 20 boxes = everything sold, one teal plan box (5%); beside it 20 coin stacks = all the profit, 7 of them glow gold (35%) as coins rain out of the little plan box — more than a third', {
    canvas: 'tall', mood: 'light', Component: WtSplit,
    beats: [...beat('s7', ['', 'only', '5', 'sold']), ...beat('s8', ['', 'brought', '35', 'profit']), ...beat('s9', ['', 'small', 'third', 'keep'])],
    scenes: [{ at: 's7', name: 'store stock room', drawn: ['steel racks of boxes', 'wall of 20 boxes', 'teal plan box', '20 coin stacks', 'floor safety line'] }],
    sfx: [] }),
  makePiece('wt-commission', 'Warranty commission: on the shop floor by the TV wall the salesperson stands between two glass jars — the TV jar gets 4 coins (4%), the plan jar fills with 15 (15%); then the sweetest smile with sparkles', {
    canvas: 'tall', mood: 'light', Component: WtCommission,
    beats: [...beat('s10', ['', 'salesperson', 'tv', '4']), ...beat('s11', ['', 'plan', '15']), ...beat('s12', ['', 'times', 'nicely'])],
    scenes: [{ at: 's10', name: 'shop floor by the TV wall', drawn: ['wall of TVs', 'two glass coin jars', 'TV icon', 'plan folder icon', 'salesperson', 'boxed TV shelves'] }],
    sfx: [['s11:15', 'ding', 0.3]] }),
  makePiece('wt-money', 'Warranty money: your four twenty-dollar notes float into the store vault; a consumer-group inspector checks, and most of them (50–70%) drop into the store\'s own safe, the rest into a small repair box; then at home your TV works fine, the plan sits in a drawer, and the store\'s safe is already full', {
    canvas: 'tall', mood: 'light', Component: WtMoney,
    beats: [...beat('s13', ['', 'eighty', 'checkbook', 'keep', '50', 'plans']), ...beat('s14', ['', 'waiting', 'break', 'most', "store's"])],
    scenes: [
      { at: 's13', name: 'store vault', drawn: ['round vault door', 'gold bars', 'coin stacks', 'store safe', 'repair toolbox', 'banknotes', 'inspector'] },
      { at: 's14', name: 'your living room', drawn: ['TV on the wall', 'sofa', 'floor lamp', 'window', 'plant', 'drawer unit with the plan', 'cut-in of the full store safe'] },
    ],
    sfx: [] }),
  makePiece('wt-end', 'Warranty twist: at dusk you walk out of the store hugging your TV box; behind the glass door the salesperson hugs the glowing plan folder — what they were waiting for', {
    canvas: 'tall', mood: 'light', Component: WtEnd,
    beats: [...beat('s15', ['', 'twist']), ...beat('s16', ['', 'came', 'plan', 'waiting'])],
    scenes: [{ at: 's15', name: 'store front at dusk', drawn: ['store front', 'glass door with the salesperson', 'glowing plan folder', 'snowy car park', 'maple-leaf flag', 'you with the TV box'] }],
    sfx: [] }),
]
