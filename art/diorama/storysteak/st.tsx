// ============================================================
// STORY SHORT — "The $120 Steak That Nobody Needs to Buy" (owner script 2026-12-05,
// job 20261205-0337_why-restaurants-put-one-very-expensive-dish-on-the-menu). "You" story: mum's birthday dinner,
// the $120 steak you skip, the $38 salmon you feel smart about → price anchoring → the 1992 camera study →
// menus without dollar signs → the takeaway: the dearest dish is there to change what feels cheap.
// Cast: our usual hero as YOU, stMum (your mum), stWaiter, stChef (owner/menu designer), stGuestA + stGuestB (shoppers),
// plResearch (the researcher). Fresh sets in props.tsx. Every shot 1.5–4 s, every set dense, nothing covers a face.
// ============================================================
import React from 'react'
import { on, span, easeInOut, easeOut, lerp, clamp01 } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade, type At } from '../story/kit'
import {
  SW, SH, INK, TERRA, CREAM, LINEN, BRASS, OLIVE, WINE, RED, GREEN, GOLD, TEAL, PINK, LILAC, Glow, BB, IN,
  DiningRoom, Table, Dish, MenuCard, MENU, Kitchen, Till, Anchor, Scale, Tag, CameraShop, CameraStand, Lab, Wallet, DollarBee,
  StreetFront, Cloche, SideTable, Plant, Pendant, TableTop,
} from './props'

const P = (x: number, y: number, s = 1.0): At => ({ x, y, scale: s })
const still = () => ({ x: 540, y: 960, z: 1 })
const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
const S = (at: string, name: string, drawn: string[]) => ({ at, name, drawn })
const pop = (f: number, at: number, d = 10) => easeOut(clamp01((f - at) / d))

// # small sparkle burst
const Sparkle: React.FC<{ x: number; y: number; t: number; c?: string; r?: number }> = ({ x, y, t, c = GOLD, r = 140 }) => (
  <g opacity={t > 0 && t < 1 ? 1 - t : 0}>{Array.from({ length: 10 }, (_, k) => { const a = (k / 10) * Math.PI * 2, d = lerp(r * 0.3, r, t)
    return <path key={k} d={`M${x + Math.cos(a) * d * 0.6} ${y + Math.sin(a) * d * 0.6} L${x + Math.cos(a) * d} ${y + Math.sin(a) * d}`} stroke={c} strokeWidth={10} strokeLinecap="round" /> })}</g>
)
// # a thought cloud
const Thought: React.FC<{ x: number; y: number; s?: number; o?: number; children?: React.ReactNode }> = ({ x, y, s = 1, o = 1, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-220 40 Q-260 -40 -180 -80 Q-170 -170 -60 -160 Q0 -230 90 -170 Q200 -190 210 -90 Q280 -40 220 40 Q200 110 100 100 Q20 150 -60 110 Q-180 130 -220 40 Z" fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <circle cx={-170} cy={170} r={26} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><circle cx={-210} cy={240} r={14} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
    <g transform="translate(0 -30)">{children}</g>
  </g>
)
// # a cartoon brain (pink lobes)
const Brain: React.FC<{ s?: number; glow?: number }> = ({ s = 1, glow = 0 }) => (
  <g transform={`scale(${s})`}>
    {glow > 0 && <circle r={150} fill="#FFE08A" opacity={0.4 * glow} />}
    <path d="M-110 20 Q-140 -40 -90 -80 Q-80 -130 -20 -120 Q20 -150 70 -110 Q130 -110 120 -50 Q150 0 110 40 Q100 90 40 80 Q0 110 -50 80 Q-110 90 -110 20 Z" fill="#FFB0C0" stroke={INK} strokeWidth={6} />
    <path d="M0 -118 Q-10 -40 10 80 M-80 -60 Q-40 -50 -30 -10 M60 -80 Q40 -40 70 0 M-70 30 Q-30 20 -20 60 M40 30 Q70 40 80 20" stroke="#E07A90" strokeWidth={6} fill="none" strokeLinecap="round" />
  </g>
)
// # a signpost arrow
const Arrow: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string; o?: number }> = ({ x, y, s = 1, r = 0, c = GOLD, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <path d="M-150 -40 H80 V-80 L170 0 L80 80 V40 H-150 Z" fill={c} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
  </g>
)
// # the birthday table scene: dining room, you + mum seated behind the table, waiter optional
const Birthday: React.FC<{ f: number; id: string; me: ReturnType<typeof act>; mum: ReturnType<typeof act>; waiter?: ReturnType<typeof act>; cake?: number; plates?: ('salmon' | 'steak' | 'empty')[]; children?: React.ReactNode }> = ({ f, id, me, mum, waiter, cake = 0, plates = [], children }) => (
  <g>
    <DiningRoom id={id} />
    {waiter && <Cast who="stWaiter" pose={waiter} at={P(960, 1600, 1.0)} f={f} flip />}
    <Cast who="hero" pose={me} at={P(330, 1700, 1.12)} f={f} />
    <Cast who="stMum" pose={mum} at={P(720, 1700, 1.12)} f={f} flip />
    <Table x={520} y={1420} w={760} balloons cake={cake} plates={plates} />
    {children}
  </g>
)
// # three shoppers (or more) — small helper for the camera study
const Shoppers: React.FC<{ f: number; xs: number[]; y: number; s?: number; pose?: string; expr?: string; flipAt?: number }> = ({ f, xs, y, s = 0.8, pose = 'idle', expr = 'neutral' }) => (
  <g>{xs.map((x, k) => <Cast key={k} who={['stGuestA', 'stGuestB', 'stMum', 'stWaiter', 'plResearch'][k % 2]} pose={act(f, [[0, pose, expr as 'neutral']])} at={P(x, y, s)} f={f} flip={k % 2 === 1} />)}</g>
)

// ============================================================ HOOK — mum's birthday, the $120 steak, the $38 salmon, the restaurant smiles (s1–s5)
const StHook: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), birthday = c('s1:birthday')
  const s2 = c('s2'), menu = c('s2:menu'), first = c('s2:first'), steak = c('s2:steak'), twenty = c('s2:twenty')
  const s3 = c('s3'), skip = c('s3:skip'), salmon = c('s3:salmon'), thirty = c('s3:thirty'), feel = c('s3:feel'), smarter = c('s3:smarter')
  const s4 = c('s4'), strange = c('s4:strange')
  const s5 = c('s5'), money = c('s5:money'), didnt = c("s5:didn't")
  const shot = cut(f, [[s1, 'table'], [s2, 'menu'], [steak, 'steak'], [s3, 'order'], [feel, 'smug'], [s4, 'strange'], [s5, 'till']])

  if (shot === 'table') {
    // # mum's birthday: the warm bistro, balloons, candles; you and mum at the table, the waiter arrives with menus
    return <Shot cam={{ x: 540, y: 1000, z: lerp(1.08, 1.0, easeInOut(span(f, s1, s2))) }}>
      <Birthday f={f} id="h1" me={act(f, [[s1, 'sit', 'smiling']])} mum={act(f, [[s1, 'sit', 'smiling'], [birthday, 'sit', 'smiling']])} waiter={act(f, [[s1, 'present', 'smiling']])} />
      <Sparkle x={300} y={820} t={span(f, birthday, birthday + 18)} c={PINK} />
      <Grade id="h1-g" tint="#FFD8A8" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'menu') {
    // # you open the menu: the leather-bound card opens in your hands over the table
    const open = easeOut(span(f, s2, menu + 8))
    return <Shot cam={still()}>
      <DiningRoom id="h2" />
      <TableTop y={1440} />
      <Cast who="hero" pose={act(f, [[s2, 'read', 'neutral'], [first, 'point', 'thinking']])} at={P(170, 1840, 1.0)} f={f} />
      <MenuCard x={620} y={lerp(1300, 1000, open)} s={lerp(0.6, 0.85, open)} r={lerp(-8, -2, open)} hi={0} hiO={pop(f, first, 10) * 0.6} />
      <Grade id="h2-g" tint="#FFD8A8" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'steak') {
    // # a steak for $120: the top line blazes; the steak itself sizzles into view on a big plate
    return <Shot cam={{ x: 540, y: 900, z: lerp(1.0, 1.08, easeInOut(span(f, steak, s3))) }}>
      <DiningRoom id="h3" />
      <MenuCard x={540} y={980} s={0.95} r={-2} hi={0} hiO={0.6 + 0.4 * pop(f, twenty, 8)} />
      <g opacity={pop(f, steak + 4, 10)} transform={`translate(800 ${lerp(1500, 1360, pop(f, steak + 4, 12))})`}><Dish kind="steak" x={0} y={0} s={1.3} steam={1} /></g>
      <Tag x={250} y={lerp(1500, 1380, pop(f, twenty, 10))} s={1.1} r={-8} text="$120" c={RED} ink="#FFFFFF" o={pop(f, twenty, 10)} />
      <Sparkle x={780} y={1300} t={span(f, steak + 6, steak + 24)} />
      <Grade id="h3-g" tint="#FFD8A8" tintO={0.06} vig={0.36} />
    </Shot>
  }
  if (shot === 'order') {
    // # you skip it, order the salmon at $38: you point at the line, the waiter writes it down
    return <Shot cam={{ x: 540, y: 1000, z: 1.04 }}>
      <Birthday f={f} id="h4" me={act(f, [[s3, 'sit', 'neutral'], [skip, 'crossNoA', 'neutral', 'crossNoB', 10], [salmon, 'point', 'smiling']])} mum={act(f, [[s3, 'sit', 'smiling']])} waiter={act(f, [[s3, 'idle', 'smiling'], [salmon, 'read', 'smiling']])} />
      <MenuCard x={330} y={1120} s={0.42} r={-6} hi={2} hiO={pop(f, salmon, 10) * 0.8} />
      <Tag x={760} y={lerp(1000, 900, pop(f, thirty, 10))} s={0.9} r={6} text="$38" c={GREEN} ink="#FFFFFF" o={pop(f, thirty, 10)} />
      <Grade id="h4-g" tint="#FFD8A8" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'smug') {
    // # the smarter choice: you tap your temple, pleased; mum gives a thumbs up; the salmon arrives
    return <Shot cam={{ x: 480, y: 1000, z: 1.12 }}>
      <Birthday f={f} id="h5" me={act(f, [[feel, 'sit', 'smug'], [smarter, 'pointUp', 'smug']])} mum={act(f, [[feel, 'thumbsUp', 'smiling']])} plates={['salmon', 'empty']} />
      <Sparkle x={330} y={860} t={span(f, smarter, smarter + 18)} />
      <Grade id="h5-g" tint="#FFD8A8" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'strange') {
    // # but here's the strange part: in the kitchen, the owner leans on the pass, watching your order ticket with a sly smile
    return <Shot cam={{ x: 540, y: 1000, z: lerp(1.0, 1.08, easeInOut(span(f, s4, s5))) }}>
      <Kitchen id="h6" />
      <Cast who="stChef" pose={act(f, [[s4, 'armsCrossed', 'smug'], [strange, 'think', 'smug']])} at={P(540, 1760, 1.15)} f={f} />
      <rect x={0} y={1440} width={SW} height={60} fill="#C8D0D8" stroke={INK} strokeWidth={6} />
      <g transform="translate(820 1440) rotate(4)"><rect x={-70} y={-170} width={140} height={170} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><text y={-120} textAnchor="middle" fill={INK} style={BB(34)}>TABLE 7</text><text y={-74} textAnchor="middle" fill={GREEN} style={BB(34)}>1× SALMON</text><text y={-32} textAnchor="middle" fill={INK} style={BB(28)}>+ DRINKS</text></g>
      <Grade id="h6-g" tint="#FFE2B0" tintO={0.05} vig={0.34} />
    </Shot>
  }
  // # might have made MORE money because you didn't order the steak: the till drawer rings full; the steak waits untouched under the lamp
  return <Shot cam={still()}>
    <Kitchen id="h7" />
    <Cast who="stChef" pose={act(f, [[s5, 'idle', 'smiling'], [money, 'celebrate', 'smiling']])} at={P(280, 1760, 1.05)} f={f} />
    <rect x={0} y={1440} width={SW} height={60} fill="#C8D0D8" stroke={INK} strokeWidth={6} />
    <Till x={760} y={1430} s={1.0} fill={easeInOut(span(f, money - 6, money + 20))} ring={pop(f, money, 8)} amount={`$${Math.round(lerp(1240, 1890, easeInOut(span(f, money - 6, money + 20))))}`} />
    <g opacity={pop(f, didnt - 4, 10)}><Dish kind="steak" x={430} y={1420} s={0.75} /><Glow id="h7-gl" x={430} y={1380} r={180} c="#FF9A5A" o={0.4} /></g>
    <Sparkle x={760} y={1300} t={span(f, money, money + 18)} />
    <Grade id="h7-g" tint="#FFE2B0" tintO={0.05} vig={0.34} />
  </Shot>
}

// ============================================================ ANCHOR — the brain trick, the anchor, ordinary night vs after the steak, perception (s6–s13)
const StAnchor: React.FC<PieceProps> = ({ f, c }) => {
  const s6 = c('s6'), trick = c('s6:trick'), brain = c('s6:brain'), noticing = c('s6:noticing')
  const s7 = c('s7'), price7 = c('s7:price'), anchoring = c('s7:anchoring')
  const s8 = c('s8'), number = c('s8:number'), reference = c('s8:reference'), everything = c('s8:everything')
  const s9 = c('s9'), ordinary = c('s10:ordinary'), thirty10 = c('s10:thirty'), expensive = c('s10:expensive')
  const s11 = c('s11'), steak11 = c('s11:steak'), suddenly = c('s11:suddenly'), bad = c('s11:bad')
  const s12 = c('s12'), cheaper = c('s12:cheaper')
  const s13 = c('s13'), perception = c('s13:perception'), changed = c('s13:changed')
  const shot = cut(f, [[s6, 'brain'], [s7, 'anchor'], [s8, 'first'], [reference, 'ropes'], [s9, 'night'], [thirty10, 'pricey'], [s11, 'scale'], [suddenly, 'relief'], [s12, 'same'], [s13, 'glasses']])

  if (shot === 'brain') {
    // # a trick your brain plays: you reading the menu at the table; a thought cloud shows your brain, a magic wand sparkles over it
    return <Shot cam={{ x: 540, y: 980, z: 1.04 }}>
      <Birthday f={f} id="a1" me={act(f, [[s6, 'read', 'thinking'], [noticing, 'read', 'neutral']])} mum={act(f, [[s6, 'sit', 'smiling']])} />
      <Thought x={430} y={620} s={1.0} o={pop(f, s6, 10)}>
        <Brain s={1.0} glow={pop(f, brain, 10)} />
        <g opacity={pop(f, trick, 8)} transform={`translate(130 -90) rotate(${lerp(-30, 10, easeInOut(span(f, trick, trick + 20)))})`}><rect x={-8} y={-120} width={16} height={130} rx={6} fill={INK} /><rect x={-8} y={-120} width={16} height={26} rx={6} fill="#FFFFFF" /></g>
        <Sparkle x={130} y={-200} t={span(f, trick + 4, trick + 22)} r={90} />
      </Thought>
      <Grade id="a1-g" tint="#FFD8A8" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'anchor') {
    // # price anchoring: a ship's anchor stamped $120 plunges down onto the menu, rings of impact
    const d = easeOut(span(f, s7, anchoring + 4))
    return <Shot cam={still()}>
      <DiningRoom id="a2" diners={false} />
      <TableTop y={1300} />
      <MenuCard x={540} y={1260} s={0.78} r={-3} hi={0} hiO={0.4} />
      <path d={`M540 0 V${lerp(-200, 760, d)}`} stroke="#5A6470" strokeWidth={14} strokeDasharray="30 12" />
      <Anchor x={540} y={lerp(-200, 1040, d)} s={1.0} r={lerp(-12, 0, d)} />
      {[0, 1, 2].map((k) => <ellipse key={k} cx={540} cy={1060} rx={lerp(100, 420, clamp01((f - anchoring - k * 5) / 18))} ry={lerp(20, 90, clamp01((f - anchoring - k * 5) / 18))} fill="none" stroke={BRASS} strokeWidth={8} opacity={(1 - clamp01((f - anchoring - k * 5) / 18)) * (f > anchoring + k * 5 ? 1 : 0)} />)}
      <Grade id="a2-g" tint="#FFD8A8" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'first') {
    // # the first big number you see: the anchor rests on the $120 line, chain taut; the line glows
    return <Shot cam={{ x: 540, y: 900, z: 1.08 }}>
      <DiningRoom id="a3" diners={false} />
      <TableTop y={1300} />
      <MenuCard x={540} y={1100} s={1.0} r={-2} hi={0} hiO={0.4 + 0.5 * pop(f, number, 10)} />
      <Anchor x={880} y={760} s={0.55} r={14} />
      <path d="M840 900 Q760 900 700 960" stroke="#5A6470" strokeWidth={10} fill="none" strokeDasharray="18 8" />
      <Sparkle x={300} y={950} t={span(f, number, number + 18)} />
      <Grade id="a3-g" tint="#FFD8A8" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'ropes') {
    // # the reference point for everything after: from the $120 line, ropes run down to every other price
    const r = easeInOut(span(f, everything - 6, everything + 20))
    return <Shot cam={{ x: 540, y: 960, z: 1.04 }}>
      <DiningRoom id="a4" diners={false} />
      <TableTop y={1300} />
      <MenuCard x={540} y={1060} s={1.0} r={0} hi={0} hiO={0.7} />
      {[1, 2, 3, 4].map((k) => <path key={k} d={`M820 ${930} Q${940 + k * 20} ${980 + k * 60} 820 ${930 + k * 116}`} stroke={BRASS} strokeWidth={8} fill="none" strokeDasharray="300" strokeDashoffset={300 * (1 - clamp01(r * 4 - (k - 1)))} />)}
      <g opacity={pop(f, reference, 10)} transform="translate(900 860)"><circle r={40} fill={RED} stroke={INK} strokeWidth={5} /><circle r={14} fill="#FFFFFF" /></g>
      <Cast who="hero" pose={act(f, [[s8, 'think', 'thinking'], [everything, 'point', 'thinking']])} at={P(150, 1800, 0.9)} f={f} />
      <Grade id="a4-g" tint="#FFD8A8" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'night') {
    // # an ordinary night: a quiet weekday, blue windows, a few diners — you alone with a short menu
    return <Shot cam={{ x: 540, y: 1000, z: lerp(1.0, 1.06, easeInOut(span(f, s9, thirty10))) }}>
      <DiningRoom id="a5" tone="quiet" />
      <Cast who="hero" pose={act(f, [[s9, 'think', 'thinking'], [ordinary, 'read', 'neutral']])} at={P(540, 1700, 1.12)} f={f} />
      <Table x={540} y={1420} w={600} />
      <Grade id="a5-g" tint="#A8C0FF" tintO={0.08} vig={0.4} />
    </Shot>
  }
  if (shot === 'pricey') {
    // # $38 for salmon might feel expensive: a short menu with no steak — the salmon at the top; you wince
    const short = MENU.slice(2)
    return <Shot cam={still()}>
      <DiningRoom id="a6" tone="quiet" />
      <TableTop y={1300} />
      <MenuCard x={620} y={1000} s={0.9} r={2} hi={0} hiO={pop(f, thirty10, 10) * 0.7} lines={short} />
      <Cast who="hero" pose={act(f, [[thirty10, 'read', 'neutral'], [expensive, 'nervous', 'worried']])} at={P(190, 1820, 0.95)} f={f} />
      <Tag x={330} y={760} s={0.85} r={-10} text="$38" c={RED} ink="#FFFFFF" o={pop(f, expensive - 4, 10)} />
      <Grade id="a6-g" tint="#A8C0FF" tintO={0.08} vig={0.4} />
    </Shot>
  }
  if (shot === 'scale') {
    // # after seeing a $120 steak: a brass scale on the table; the steak plate lands on the right pan and slams it down
    const t = easeOut(span(f, steak11 - 2, steak11 + 14))
    return <Shot cam={still()}>
      <DiningRoom id="a7" />
      <TableTop y={1300} />
      <Scale x={540} y={1460} s={1.0} tilt={t} left={<g><Dish kind="salmon" x={0} y={-20} s={0.7} /><Tag x={0} y={-150} s={0.6} text="$38" c={GREEN} ink="#FFFFFF" /></g>}
        right={<g opacity={pop(f, steak11 - 4, 6)}><Dish kind="steak" x={0} y={-20} s={0.75} steam={1} /><Tag x={0} y={-150} s={0.6} text="$120" c={RED} ink="#FFFFFF" /></g>} />
      <Grade id="a7-g" tint="#FFD8A8" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'relief') {
    // # suddenly $38 doesn't seem so bad: the salmon floats high and light; you shrug, relaxed
    return <Shot cam={{ x: 540, y: 1000, z: 1.04 }}>
      <DiningRoom id="a8" />
      <TableTop y={1300} />
      <Scale x={620} y={1460} s={0.9} tilt={1} left={<g><Dish kind="salmon" x={0} y={-20} s={0.7} /><Tag x={0} y={-150} s={0.6} text="$38" c={GREEN} ink="#FFFFFF" /><Sparkle x={0} y={-150} t={span(f, bad - 6, bad + 14)} /></g>}
        right={<g><Dish kind="steak" x={0} y={-20} s={0.75} /><Tag x={0} y={-150} s={0.6} text="$120" c={RED} ink="#FFFFFF" /></g>} />
      <Cast who="hero" pose={act(f, [[suddenly, 'shrug', 'smiling'], [bad, 'relax', 'smiling']])} at={P(160, 1840, 0.95)} f={f} />
      <Grade id="a8-g" tint="#FFD8A8" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'same') {
    // # the salmon didn't get cheaper: the same salmon plate, the same $38 tag, under a magnifier
    return <Shot cam={still()}>
      <DiningRoom id="a9" />
      <TableTop y={1300} />
      <Dish kind="salmon" x={540} y={1300} s={1.6} />
      <Tag x={540} y={1000} s={1.2} text="$38" c={GREEN} ink="#FFFFFF" />
      <g opacity={pop(f, cheaper - 4, 8)} transform="translate(540 1000)"><circle r={190} fill="none" stroke={INK} strokeWidth={14} /><circle r={190} fill="#DFF4FF" opacity={0.25} /><path d="M134 134 L260 260" stroke={INK} strokeWidth={30} strokeLinecap="round" /></g>
      <Cast who="hero" pose={act(f, [[s12, 'point', 'thinking']])} at={P(900, 1840, 0.9)} f={f} flip />
      <Grade id="a9-g" tint="#FFD8A8" tintO={0.06} vig={0.34} />
    </Shot>
  }
  // # your perception of value changed: you lift a pair of rose-tinted glasses — through the lenses the $38 tag looks small and green
  const g = easeOut(span(f, perception - 4, perception + 12))
  return <Shot cam={{ x: 540, y: 980, z: 1.05 }}>
    <DiningRoom id="a10" />
    <Cast who="hero" pose={act(f, [[s13, 'holdUp', 'thinking'], [changed, 'holdUp', 'smiling']])} at={P(540, 1800, 1.15)} f={f} />
    <g transform={`translate(540 ${lerp(1200, 880, g)})`} opacity={g}>
      {[-150, 150].map((lx) => <g key={lx}><circle cx={lx} cy={0} r={130} fill="#FFB0C8" opacity={0.45} stroke={INK} strokeWidth={12} /><g opacity={pop(f, changed - 4, 10)}><Tag x={lx} y={0} s={0.5} text="$38" c={GREEN} ink="#FFFFFF" /></g></g>)}
      <path d="M-20 -10 Q0 -40 20 -10" stroke={INK} strokeWidth={12} fill="none" />
    </g>
    <Grade id="a10-g" tint="#FFD8A8" tintO={0.06} vig={0.34} />
  </Shot>
}

// ============================================================ STUDY — the 1992 camera experiment (s14–s24)
const StStudy: React.FC<PieceProps> = ({ f, c }) => {
  const s14 = c('s14'), research = c('s14:research'), powerful = c('s14:powerful')
  const s15 = c('s15'), tested = c('s15:tested'), cameras = c('s15:cameras'), nineteen = c('s15:nineteen')
  const s16 = c('s16'), offered = c('s16:offered'), one16 = c('s16:one'), seventy = c('s16:seventy'), another = c('s16:another'), forty = c('s16:forty')
  const s17 = c('s17'), split = c('s17:split'), evenly = c('s17:evenly')
  const s18 = c('s18'), third = c('s18:third'), four = c('s18:four'), seventy18 = c('s18:seventy')
  const s19 = c('s19'), five = c('s19:five'), chose = c('s19:chose')
  const s20 = c('s20'), unexpected = c('s20:unexpected')
  const s21 = c('s21'), camera21 = c('s21:camera'), popular = c('s21:popular'), fifty = c('s21:fifty'), buyers = c('s21:buyers')
  const s22 = c('s22'), winning = c('s22:winning')
  const s23 = c('s23'), redirecting = c('s23:redirecting')
  const s24 = c('s24'), steak24 = c('s24:steak'), salmon24 = c('s24:salmon')
  const shot = cut(f, [[s14, 'lab'], [s15, 'shop'], [cameras, 'year'], [s16, 'empty'], [one16, 'one'], [another, 'two'], [s17, 'split'], [s18, 'third'], [four, 'gold'],
    [s19, 'five'], [s20, 'shock'], [s21, 'rush'], [popular, 'chart'], [s22, 'lonely'], [s23, 'redirect'], [s24, 'arrow'], [steak24, 'salmon']])
  const stands = (o: [number, number, number], spot = 0, dust = 0) => <g>
    <CameraStand x={200} y={1380} s={0.85} kind={0} price="$170" o={o[0]} />
    <CameraStand x={540} y={1380} s={0.85} kind={1} price="$240" o={o[1]} />
    <CameraStand x={880} y={1380} s={0.85} kind={2} price="$470" o={o[2]} spot={spot} dust={dust} />
  </g>

  if (shot === 'lab') {
    // # research shows how powerful the effect is: a behaviour lab — one-way mirror, tally board, binders; the researcher with a clipboard
    return <Shot cam={{ x: 540, y: 1000, z: lerp(1.0, 1.06, easeInOut(span(f, s14, s15))) }}>
      <Lab id="t1" />
      <Cast who="plResearch" pose={act(f, [[s14, 'idle', 'neutral'], [research, 'present', 'smiling'], [powerful, 'pointUp', 'smiling']])} at={P(540, 1780, 1.1)} f={f} />
      <Grade id="t1-g" tint="#FFE8C8" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'shop') {
    // # researchers tested people's choices: the 1992 camera shop — neon sign, CRT TVs; shoppers walk in, researcher watching
    return <Shot cam={still()}>
      <CameraShop id="t2" />
      <Cast who="stGuestA" pose={act(f, [[s15, 'walkA', 'smiling', 'walkB', 14]])} at={P(lerp(-60, 380, easeInOut(span(f, s15, cameras))), 1720, 0.95)} f={f} />
      <Cast who="stGuestB" pose={act(f, [[s15, 'walkA', 'neutral', 'walkB', 14], [tested, 'idle', 'thinking']])} at={P(lerp(1140, 700, easeInOut(span(f, s15, tested + 20))), 1730, 0.95)} f={f} flip />
      <Cast who="plResearch" pose={act(f, [[s15, 'read', 'neutral']])} at={P(920, 1560, 0.75)} f={f} flip />
      <Grade id="t2-g" tint="#FFE8C8" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'year') {
    // # cameras, back in 1992: the shop shelf of cameras; the wall calendar flips to 1992, film rolls everywhere
    return <Shot cam={{ x: 760, y: 700, z: lerp(1.4, 1.55, easeInOut(span(f, cameras, s16))) }}>
      <CameraShop id="t3" />
      <g opacity={pop(f, nineteen - 4, 10)} transform="translate(940 420)"><circle r={130} fill="none" stroke={RED} strokeWidth={10} /></g>
      <CameraStand x={640} y={1000} s={0.6} kind={0} price="" c="#FFFFFF" />
      <Grade id="t3-g" tint="#FFE8C8" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'empty') {
    // # first they offered two options: two spotlit plinths waiting; the researcher presents them
    return <Shot cam={still()}>
      <CameraShop id="t4" />
      <CameraStand x={330} y={1380} s={0.85} kind={0} price="" o={0.35} />
      <CameraStand x={750} y={1380} s={0.85} kind={1} price="" o={0.35} />
      <Cast who="plResearch" pose={act(f, [[s16, 'idle', 'neutral'], [offered, 'present', 'smiling']])} at={P(540, 1780, 1.0)} f={f} />
      <Grade id="t4-g" tint="#FFE8C8" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'one') {
    // # one for about $170: the compact camera pops onto the left plinth
    return <Shot cam={{ x: 460, y: 1000, z: 1.08 }}>
      <CameraShop id="t5" />
      <CameraStand x={330} y={1380} s={0.95} kind={0} price="$170" o={0.35 + 0.65 * pop(f, seventy - 6, 10)} />
      <CameraStand x={750} y={1380} s={0.85} kind={1} price="" o={0.35} />
      <Sparkle x={330} y={1000} t={span(f, seventy, seventy + 18)} />
      <Cast who="plResearch" pose={act(f, [[one16, 'point', 'smiling']])} at={P(560, 1800, 0.95)} f={f} />
      <Grade id="t5-g" tint="#FFE8C8" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'two') {
    // # and another for $240: the SLR pops onto the right plinth
    return <Shot cam={{ x: 600, y: 1000, z: 1.08 }}>
      <CameraShop id="t6" />
      <CameraStand x={330} y={1380} s={0.95} kind={0} price="$170" />
      <CameraStand x={750} y={1380} s={0.95} kind={1} price="$240" o={0.35 + 0.65 * pop(f, forty - 6, 10)} />
      <Sparkle x={750} y={1000} t={span(f, forty, forty + 18)} />
      <Cast who="plResearch" pose={act(f, [[another, 'point', 'smiling']])} at={P(540, 1800, 0.95)} f={f} flip />
      <Grade id="t6-g" tint="#FFE8C8" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'split') {
    // # people split almost evenly: two equal little queues of shoppers, one in front of each camera, 50/50 flags
    return <Shot cam={still()}>
      <CameraShop id="t7" />
      <CameraStand x={330} y={1300} s={0.85} kind={0} price="$170" />
      <CameraStand x={750} y={1300} s={0.85} kind={1} price="$240" />
      <Shoppers f={f} xs={[250, 410]} y={1740} s={0.82} pose="thumbsUp" expr="smiling" />
      <Shoppers f={f} xs={[670, 830]} y={1740} s={0.82} pose="thumbsUp" expr="smiling" />
      {[330, 750].map((x, k) => <g key={x} opacity={pop(f, evenly - 4 + k * 4, 10)} transform={`translate(${x} 760)`}><rect x={-80} y={-46} width={160} height={92} rx={16} fill={k ? TEAL : GREEN} stroke={INK} strokeWidth={5} /><text y={22} textAnchor="middle" fill="#FFFFFF" style={BB(60)}>HALF</text></g>)}
      <Grade id="t7-g" tint="#FFE8C8" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'third') {
    // # then a third camera: a gold plinth rolls in under its own spotlight beside the other two
    const slide = easeOut(span(f, third - 6, third + 20))
    return <Shot cam={still()}>
      <CameraShop id="t8" />
      <CameraStand x={200} y={1380} s={0.85} kind={0} price="$170" />
      <CameraStand x={540} y={1380} s={0.85} kind={1} price="$240" />
      <CameraStand x={lerp(1300, 880, slide)} y={1380} s={0.85} kind={2} price="" spot={slide} />
      <Cast who="plResearch" pose={act(f, [[s18, 'idle', 'neutral'], [third, 'present', 'smiling']])} at={P(540, 1840, 0.8)} f={f} />
      <Grade id="t8-g" tint="#FFE8C8" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'gold') {
    // # priced at about $470: close on the gold pro camera, its red $470 sign flips up
    return <Shot cam={{ x: 880, y: 1020, z: 1.55 }}>
      <CameraShop id="t9" />
      <CameraStand x={540} y={1380} s={0.85} kind={1} price="$240" />
      <CameraStand x={880} y={1380} s={0.85} kind={2} price="$470" spot={1} />
      <Sparkle x={880} y={1080} t={span(f, seventy18, seventy18 + 18)} />
      <Grade id="t9-g" tint="#FFE8C8" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'five') {
    // # only about one in five chose it: five shoppers in a row — one steps out toward the gold camera
    const step = easeInOut(span(f, chose - 4, chose + 20))
    return <Shot cam={still()}>
      <CameraShop id="t10" />
      {stands([1, 1, 1], 1)}
      {[130, 300, 470, 640].map((x, k) => <Cast key={k} who={k % 2 ? 'stGuestB' : 'stGuestA'} pose={act(f, [[s19, 'idle', 'neutral']])} at={P(x, 1780, 0.72)} f={f} flip={k % 2 === 1} />)}
      <Cast who="stMum" pose={act(f, [[s19, 'idle', 'neutral'], [chose, 'walkA', 'smiling', 'walkB', 12]])} at={P(lerp(810, 900, step), lerp(1780, 1560, step), 0.72)} f={f} />
      <g opacity={pop(f, five - 4, 10)} transform="translate(540 640)"><rect x={-210} y={-56} width={420} height={112} rx={24} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
        {[0, 1, 2, 3, 4].map((k) => <g key={k} transform={`translate(${-160 + k * 80} 0)`}><circle cy={-14} r={14} fill={k === 4 ? RED : '#9AA4AC'} /><path d="M-18 34 Q-18 6 0 4 Q18 6 18 34 Z" fill={k === 4 ? RED : '#9AA4AC'} /></g>)}</g>
      <Grade id="t10-g" tint="#FFE8C8" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'shock') {
    // # something unexpected happened: the researcher gasps, clipboard tumbling, behind him the queues shifting
    return <Shot cam={{ x: 540, y: 1040, z: 1.12 }}>
      <CameraShop id="t11" />
      {stands([1, 1, 1], 1)}
      <Cast who="plResearch" pose={act(f, [[s20, 'shock', 'shocked']])} at={P(540, 1800, 1.1)} f={f} />
      <g transform={`translate(${lerp(700, 820, easeOut(span(f, unexpected, unexpected + 18)))} ${lerp(1300, 1700, easeOut(span(f, unexpected, unexpected + 18)))}) rotate(${lerp(0, 70, span(f, unexpected, unexpected + 18))})`}><rect x={-60} y={-80} width={120} height={160} rx={8} fill="#C8A070" stroke={INK} strokeWidth={5} /><rect x={-46} y={-64} width={92} height={128} fill="#FFFFFF" /></g>
      <Grade id="t11-g" tint="#FFE8C8" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'rush') {
    // # the $240 camera suddenly became the favourite: shoppers rush from both sides to the middle plinth
    const g = easeInOut(span(f, s21, popular))
    return <Shot cam={still()}>
      <CameraShop id="t12" />
      {stands([1, 1, 1], 1)}
      <Glow id="t12-gl" x={540} y={1100} r={300} c="#A8FFE0" o={0.4 * pop(f, camera21, 10)} />
      {[[100, 400], [260, 470], [980, 620], [820, 690]].map(([a, b], k) => <Cast key={k} who={k % 2 ? 'stGuestB' : 'stGuestA'} pose={act(f, [[s21, 'runA', 'smiling', 'runB', 8]])} at={P(lerp(a, b, g), 1790 - (k % 2) * 30, 0.72)} f={f} flip={a > 540} />)}
      <Grade id="t12-g" tint="#FFE8C8" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'chart') {
    // # the most popular — 57% of buyers: above each plinth a stack of little buyer icons; the middle tower shoots up, flag 57%
    const grow = easeOut(span(f, popular, fifty + 14))
    return <Shot cam={still()}>
      <CameraShop id="t13" />
      {stands([1, 1, 1], 1)}
      {[[200, 4, GREEN], [540, 11, TEAL], [880, 4, RED]].map(([x, n, col], k) => <g key={k}>{Array.from({ length: Math.round((n as number) * (k === 1 ? grow : 1)) }, (_, j) => <g key={j} transform={`translate(${x} ${940 - j * 52})`}><circle cy={-18} r={14} fill={col as string} stroke={INK} strokeWidth={3} /><path d="M-20 22 Q-20 -2 0 -4 Q20 -2 20 22 Z" fill={col as string} stroke={INK} strokeWidth={3} /></g>)}</g>)}
      <g opacity={pop(f, fifty - 4, 10)} transform="translate(540 340)"><path d="M0 60 V-60" stroke={INK} strokeWidth={8} /><path d="M0 -60 L170 -20 L0 20 Z" fill={TEAL} stroke={INK} strokeWidth={6} /><text x={70} y={-6} textAnchor="middle" fill="#FFFFFF" style={BB(44)}>57%</text></g>
      <Shoppers f={f} xs={[440, 640]} y={1780} s={0.72} pose="celebrate" expr="smiling" />
      <Grade id="t13-g" tint="#FFE8C8" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'lonely') {
    // # the expensive camera wasn't winning: the gold camera alone in its spotlight, a cobweb, dust drifting
    return <Shot cam={{ x: 820, y: 1000, z: 1.3 }}>
      <CameraShop id="t14" />
      <CameraStand x={540} y={1380} s={0.85} kind={1} price="$240" o={0.6} />
      <CameraStand x={880} y={1380} s={0.85} kind={2} price="$470" spot={1} dust={pop(f, winning - 4, 12)} />
      <Shoppers f={f} xs={[420, 560]} y={1760} s={0.66} pose="read" />
      <Grade id="t14-g" tint="#FFE8C8" tintO={0.05} vig={0.38} />
    </Shot>
  }
  if (shot === 'redirect') {
    // # it was redirecting them: a big arrow pops out of the gold plinth, pointing every shopper to the $240 camera
    return <Shot cam={still()}>
      <CameraShop id="t15" />
      {stands([1, 1, 1], 1)}
      <Arrow x={720} y={880} s={lerp(0.3, 1.0, pop(f, redirecting - 4, 10))} r={180} c={GOLD} o={pop(f, redirecting - 4, 10)} />
      <Cast who="stGuestA" pose={act(f, [[s23, 'walkA', 'smiling', 'walkB', 12]])} at={P(lerp(800, 600, easeInOut(span(f, s23, s24))), 1780, 0.75)} f={f} flip />
      <Cast who="stGuestB" pose={act(f, [[s23, 'point', 'smiling']])} at={P(380, 1780, 0.75)} f={f} />
      <Grade id="t15-g" tint="#FFE8C8" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'arrow') {
    // # exactly what the $120 steak does: back at the bistro, the steak on the pass under a gold signpost
    return <Shot cam={still()}>
      <DiningRoom id="t16" />
      <TableTop y={1300} />
      <Dish kind="steak" x={300} y={1300} s={1.3} steam={1} /><Tag x={300} y={1050} s={0.9} r={-6} text="$120" c={RED} ink="#FFFFFF" />
      <Dish kind="salmon" x={800} y={1320} s={1.2} /><Tag x={800} y={1080} s={0.8} r={6} text="$38" c={GREEN} ink="#FFFFFF" />
      <Arrow x={560} y={800} s={0.9} r={0} c={GOLD} o={pop(f, s24 + 6, 10)} />
      <Grade id="t16-g" tint="#FFD8A8" tintO={0.06} vig={0.34} />
    </Shot>
  }
  // # to your salmon: you happily pull the salmon plate in, the steak sliding away
  return <Shot cam={{ x: 600, y: 1000, z: 1.06 }}>
    <Birthday f={f} id="t17" me={act(f, [[steak24, 'sit', 'smiling'], [salmon24, 'thumbsUp', 'smiling']])} mum={act(f, [[steak24, 'sit', 'smiling']])} plates={['salmon', 'empty']} />
    <Arrow x={420} y={1180} s={0.5} r={180} c={GOLD} o={pop(f, salmon24 - 4, 8)} />
    <Grade id="t17-g" tint="#FFD8A8" tintO={0.06} vig={0.34} />
  </Shot>
}

// ============================================================ SIGNS — menus without dollar signs, the sting of "$" (s25–s30)
const StSigns: React.FC<PieceProps> = ({ f, c }) => {
  const s25 = c('s25'), trick = c('s25:trick')
  const prices = c('s26:prices'), menus = c('s26:menus'), might = c('s26:might'), instead = c('s26:instead')
  const s27 = c('s27'), study = c('s27:study'), people = c('s27:people'), without = c('s27:without'), spent = c('s27:spent'), eight = c('s27:eight')
  const s28 = c('s28'), tiny = c('s29:tiny'), remind = c('s29:remind'), losing = c('s29:losing')
  const s30 = c('s30'), remove = c('s30:remove'), painful = c('s30:painful')
  const shot = cut(f, [[s25, 'designer'], [prices, 'menus'], [might, 'plain'], [s27, 'room'], [people, 'compare'], [spent, 'receipts'], [s28, 'bee'], [remind, 'sting'], [s30, 'calm']])

  if (shot === 'designer') {
    // # restaurants have another trick: the owner at the kitchen desk with menu proofs pinned up, pencil behind the ear
    return <Shot cam={{ x: 540, y: 1000, z: 1.04 }}>
      <Kitchen id="g1" />
      {[0, 1, 2].map((k) => <MenuCard key={k} x={260 + k * 280} y={760} s={0.32} r={(k - 1) * 5} />)}
      <Cast who="stChef" pose={act(f, [[s25, 'idle', 'smug'], [trick, 'pointUp', 'smug']])} at={P(540, 1780, 1.1)} f={f} />
      <Grade id="g1-g" tint="#FFE2B0" tintO={0.05} vig={0.34} />
    </Shot>
  }
  if (shot === 'menus') {
    // # look at the prices on some menus: a fan of menus from different restaurants on a table
    return <Shot cam={still()}>
      <DiningRoom id="g2" diners={false} />
      <TableTop y={1200} />
      {[[-14, 300, 1100], [0, 540, 1060], [14, 780, 1100]].map(([r, x, y], k) => <MenuCard key={k} x={x} y={lerp(1600, y, pop(f, prices - 6 + k * 5, 12))} s={0.55} r={r} dollars={k !== 2} />)}
      <Glow id="g2-gl" x={780} y={1100} r={240} c="#FFF6C8" o={0.4 * pop(f, menus, 10)} />
      <Grade id="g2-g" tint="#FFD8A8" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'plain') {
    // # just "38" instead of "$38": close on a menu line — the dollar sign lifts off the price and floats away
    return <Shot cam={{ x: 540, y: 900, z: 1.05 }}>
      <DiningRoom id="g3" diners={false} />
      <TableTop y={1300} />
      <MenuCard x={540} y={1000} s={1.0} hi={2} hiO={0.6} popOff={easeInOut(span(f, instead - 4, instead + 24))} />
      <Cast who="hero" pose={act(f, [[might, 'read', 'thinking'], [instead, 'point', 'thinking']])} at={P(130, 1820, 0.85)} f={f} />
      <Grade id="g3-g" tint="#FFD8A8" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'room') {
    // # a study of 201 diners: a packed bistro, every table full, the researcher noting orders at the side
    return <Shot cam={{ x: 540, y: 1000, z: lerp(1.04, 1.0, easeInOut(span(f, s27, people))) }}>
      <DiningRoom id="g4" />
      <SideTable x={260} y={1420} s={0.9} a={PINK} b={GOLD} /><SideTable x={800} y={1420} s={0.9} a={LILAC} b={TEAL} />
      <SideTable x={540} y={1700} s={1.05} a={GREEN} b={RED} o={1} />
      <Cast who="plResearch" pose={act(f, [[s27, 'read', 'neutral'], [study, 'read', 'thinking']])} at={P(980, 1760, 0.8)} f={f} flip />
      <Cast who="stWaiter" pose={act(f, [[s27, 'present', 'smiling']])} at={P(110, 1760, 0.8)} f={f} />
      <Grade id="g4-g" tint="#FFD8A8" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'compare') {
    // # menus without dollar signs: two menus side by side — "$38" on the left, plain "38" on the right glowing
    return <Shot cam={still()}>
      <DiningRoom id="g5" diners={false} />
      <TableTop y={1200} />
      <MenuCard x={290} y={1020} s={0.6} r={-4} />
      <MenuCard x={790} y={1020} s={0.6} r={4} dollars={false} />
      <Glow id="g5-gl" x={790} y={1020} r={300} c="#C8FFD0" o={0.4 * pop(f, without, 10)} />
      <Grade id="g5-g" tint="#FFD8A8" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'receipts') {
    // # spent about 8% more: two receipts printing — the no-sign table's receipt rolls out longer, +8% stamp
    const grow = easeOut(span(f, spent - 4, eight + 10))
    return <Shot cam={still()}>
      <DiningRoom id="g6" />
      <TableTop y={1200} />
      {[[300, 0], [780, 1]].map(([x, k]) => { const h = k ? lerp(400, 560, grow) : 400
        return <g key={x} transform={`translate(${x} ${1150 - h})`}><rect x={-150} y={0} width={300} height={h} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
          {Array.from({ length: Math.floor(h / 50) - 1 }, (_, j) => <path key={j} d={`M-110 ${40 + j * 50} H${60 - (j % 3) * 30}`} stroke="#9A9AA0" strokeWidth={8} strokeLinecap="round" />)}
          <path d={`M-150 ${h} l25 20 l25 -20 l25 20 l25 -20 l25 20 l25 -20 l25 20 l25 -20 l25 20 l25 -20 l25 20 l25 -20`} fill="#FFFFFF" stroke={INK} strokeWidth={5} /></g> })}
      <g opacity={pop(f, eight, 8)} transform={`translate(830 ${1150 - lerp(400, 560, grow) - 60}) rotate(-10)`}><rect x={-120} y={-56} width={240} height={112} rx={18} fill={GREEN} stroke={INK} strokeWidth={6} /><text y={26} textAnchor="middle" fill="#FFFFFF" style={BB(80)}>+8%</text></g>
      <Grade id="g6-g" tint="#FFD8A8" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'bee') {
    // # why? a tiny dollar sign on the menu grows wings and buzzes up off the page
    const fly = easeInOut(span(f, tiny - 2, remind))
    return <Shot cam={still()}>
      <DiningRoom id="g7" diners={false} />
      <TableTop y={1300} />
      <MenuCard x={540} y={1150} s={0.85} hi={2} hiO={0.5} />
      <DollarBee x={lerp(560, 640, fly)} y={lerp(1180, 620, fly)} s={lerp(0.2, 1.0, fly)} r={Math.sin(fly * 6) * 10} o={pop(f, s28, 8)} />
      <Grade id="g7-g" tint="#FFD8A8" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'sting') {
    // # it reminds your brain you're losing money: the $ bee stings your wallet — it winces, sweats; you flinch
    const hit = pop(f, losing - 4, 6)
    return <Shot cam={{ x: 540, y: 1000, z: 1.04 }}>
      <DiningRoom id="g8" />
      <Cast who="hero" pose={act(f, [[remind, 'holdUp', 'worried'], [losing, 'shock', 'shocked']])} at={P(300, 1820, 1.0)} f={f} />
      <Wallet x={680} y={1160} s={1.0} hurt={hit} />
      <DollarBee x={lerp(900, 760, hit)} y={lerp(700, 940, hit)} s={0.7} r={lerp(0, 30, hit)} />
      <Grade id="g8-g" tint="#FFC8B0" tintO={0.06} vig={0.36} />
    </Shot>
  }
  // # remove it, spending feels less painful: the bee flies off, the wallet smiles; you hand over the card, relaxed
  const off = easeInOut(span(f, remove - 2, remove + 22))
  return <Shot cam={{ x: 540, y: 1000, z: 1.04 }}>
    <DiningRoom id="g9" />
    <Cast who="hero" pose={act(f, [[s30, 'holdUp', 'neutral'], [painful, 'relax', 'smiling']])} at={P(300, 1820, 1.0)} f={f} />
    <Wallet x={680} y={1160} s={1.0} calm={pop(f, painful - 6, 12)} />
    <DollarBee x={lerp(760, 1300, off)} y={lerp(940, 300, off)} s={0.7} r={-20} o={1 - off} />
    <Cast who="stWaiter" pose={act(f, [[s30, 'idle', 'smiling']])} at={P(960, 1760, 0.85)} f={f} flip />
    <Grade id="g9-g" tint="#FFD8A8" tintO={0.06} vig={0.34} />
  </Shot>
}

// # the bistro chalkboard (owner 2026-12-05: "needs more beautiful detail dense polished work"): oak frame with grain + brass
// # corner screws, hung on two chains; chalk smudges + erased swirls on the slate; "Tonight's Specials" with flourishes;
// # the decoy at the top — a detailed gold-chalk lobster, circled, 250 (no $ sign, as bistros do); dotted divider;
// # three dishes with chalk drawings + names + prices; a wooden chalk ledge with chalk sticks and a felt eraser.
const CH = '#F4F1E6', CH2 = '#CFD8D2'
const chalk = (w: number, c = CH) => ({ stroke: c, strokeWidth: w, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const })
const SERIF = (size: number, italic = true) => ({ fontFamily: 'Georgia, serif', fontSize: size, fontStyle: italic ? 'italic' : 'normal', fontWeight: 700 })
const Lobster: React.FC = () => (
  <g>
    {/* # tail fan + segments */}
    <path d="M-150 0 L-196 -30 L-188 0 L-196 30 Z M-150 0 L-184 -50 M-150 0 L-184 50" {...chalk(5, GOLD)} />
    {[-140, -116, -92, -68].map((x, k) => <path key={x} d={`M${x} ${-20 + k * -2} Q${x + 12} 0 ${x} ${20 + k * 2}`} {...chalk(5, GOLD)} />)}
    <path d="M-150 -18 Q-100 -34 -50 -32 L-50 32 Q-100 34 -150 18" {...chalk(6, GOLD)} />
    {/* # body shell */}
    <path d="M-50 -34 Q20 -52 70 -26 Q96 0 70 26 Q20 52 -50 34 Z" {...chalk(6, GOLD)} />
    <path d="M-20 -30 Q-8 0 -20 30 M18 -38 Q30 0 18 38" {...chalk(4, GOLD)} />
    <circle cx={74} cy={-12} r={4} fill={GOLD} /><circle cx={74} cy={12} r={4} fill={GOLD} />
    {/* # legs */}
    {[-30, -6, 18, 40].map((x) => <path key={x} d={`M${x} -36 l-14 -26 l-10 6 M${x} 36 l-14 26 l-10 -6`} {...chalk(3.5, GOLD)} />)}
    {/* # claws */}
    <path d="M78 -22 Q110 -50 130 -66" {...chalk(5, GOLD)} />
    <path d="M130 -66 Q150 -100 186 -92 Q198 -84 176 -76 Q196 -70 192 -58 Q160 -48 130 -66 Z" {...chalk(5, GOLD)} />
    <path d="M78 22 Q110 50 130 66" {...chalk(5, GOLD)} />
    <path d="M130 66 Q150 100 186 92 Q198 84 176 76 Q196 70 192 58 Q160 48 130 66 Z" {...chalk(5, GOLD)} />
    {/* # antennae */}
    <path d="M86 -8 Q160 -40 220 -110 M86 8 Q170 30 226 110" {...chalk(3, GOLD)} />
  </g>
)
const ChalkBoard: React.FC<{ x: number; y: number; hiO?: number }> = ({ x, y, hiO = 1 }) => (
  <g transform={`translate(${x} ${y})`}>
    {/* # chains + wall hooks */}
    {[-200, 200].map((cx) => <g key={cx}><circle cx={cx * 0.8} cy={-372} r={10} fill={BRASS} stroke={INK} strokeWidth={4} />
      {Array.from({ length: 5 }, (_, k) => <ellipse key={k} cx={cx * 0.8 + (cx - cx * 0.8) * (k + 0.5) / 5} cy={-360 + k * 18} rx={6} ry={10} fill="none" stroke="#B8923A" strokeWidth={4} />)}</g>)}
    {/* # oak frame with grain */}
    <rect x={-322} y={-286} width={644} height={572} rx={16} fill="#8A5A2A" stroke={INK} strokeWidth={7} />
    <rect x={-306} y={-270} width={612} height={540} rx={10} fill="#A8743C" />
    {[-278, -262, 262, 278].map((gy, k) => <path key={k} d={`M-300 ${gy} C-150 ${gy - 4} 150 ${gy + 4} 300 ${gy}`} stroke="#7A4C22" strokeWidth={2.5} fill="none" opacity={0.7} />)}
    {[-290, 290].map((gx) => <path key={gx} d={`M${gx} -260 C${gx - 3} -80 ${gx + 3} 80 ${gx} 260`} stroke="#7A4C22" strokeWidth={2.5} fill="none" opacity={0.7} />)}
    {/* # slate */}
    <rect x={-284} y={-248} width={568} height={496} rx={6} fill="#22322D" stroke="#5A3A1C" strokeWidth={5} />
    <rect x={-284} y={-248} width={568} height={60} rx={6} fill="#FFFFFF" opacity={0.03} />
    {[[-170, -120, 120, 40], [150, 60, 140, 50], [-120, 170, 160, 36], [190, -190, 90, 30]].map(([ex, ey, rx, ry], k) => <ellipse key={k} cx={ex} cy={ey} rx={rx} ry={ry} fill="#FFFFFF" opacity={0.045} />)}
    <path d="M150 140 q40 -30 90 -6 q-30 20 -70 16" stroke="#FFFFFF" strokeWidth={14} fill="none" opacity={0.035} strokeLinecap="round" />
    {[[-284, -248], [284, -248], [-284, 248], [284, 248]].map(([sx, sy], k) => <g key={k} transform={`translate(${sx + (sx < 0 ? -11 : 11)} ${sy + (sy < 0 ? -11 : 11)})`}><circle r={7} fill={BRASS} stroke={INK} strokeWidth={3} /><path d="M-4 -4 L4 4" stroke={INK} strokeWidth={2} /></g>)}
    {/* # header */}
    <text y={-200} textAnchor="middle" fill={CH} style={SERIF(26)}>Tonight's</text>
    <text y={-158} textAnchor="middle" fill={CH} style={BB(50, 6)}>SPECIALS</text>
    <path d="M-200 -170 q30 -14 60 0 q-30 14 -60 0 M200 -170 q-30 -14 -60 0 q30 14 60 0" {...chalk(3, CH2)} />
    <path d="M-110 -140 Q0 -128 110 -140" {...chalk(3.5)} />
    {[[-240, -210], [240, -210], [-250, -130], [250, -130]].map(([sx, sy], k) => <path key={k} d={`M${sx} ${sy - 9} V${sy + 9} M${sx - 9} ${sy} H${sx + 9} M${sx - 6} ${sy - 6} L${sx + 6} ${sy + 6} M${sx + 6} ${sy - 6} L${sx - 6} ${sy + 6}`} {...chalk(2.5, CH2)} />)}
    {/* # the decoy: gold lobster, circled price */}
    <g opacity={0.35 + 0.65 * hiO}>
      <g transform="translate(-50 -66) scale(0.74)"><Lobster /></g>
      <text x={-50} y={40} textAnchor="middle" fill={GOLD} style={SERIF(24)}>Whole Grilled Lobster</text>
      <ellipse cx={196} cy={-56} rx={70} ry={50} {...chalk(4, GOLD)} transform="rotate(-8 196 -56)" />
      <text x={196} y={-32} textAnchor="middle" fill={GOLD} style={BB(70)}>250</text>
    </g>
    {/* # divider */}
    <path d="M-240 66 H-20 M20 66 H240" {...chalk(3, CH2)} strokeDasharray="2 10" />
    <path d="M0 56 L10 66 L0 76 L-10 66 Z" {...chalk(3)} />
    {/* # stew: bowl, steam, spoon */}
    <g transform="translate(-180 112)">
      <path d="M-50 -6 H50 Q48 40 0 42 Q-48 40 -50 -6 Z" {...chalk(4.5)} /><path d="M-56 -6 H56" {...chalk(4.5)} />
      <path d="M-30 6 q8 6 16 0 q8 -6 16 0 q8 6 16 0" {...chalk(3, CH2)} />
      <path d="M-18 -18 q8 -12 0 -24 M4 -18 q8 -12 0 -24 M24 -18 q8 -12 0 -24" {...chalk(3, CH2)} />
      <path d="M40 -10 L68 -40" {...chalk(4)} /><ellipse cx={72} cy={-44} rx={8} ry={5} transform="rotate(-45 72 -44)" {...chalk(3.5)} />
      <text y={74} textAnchor="middle" fill={CH} style={SERIF(20)}>Fish Stew</text>
      <text y={108} textAnchor="middle" fill={CH} style={BB(38)}>34</text>
    </g>
    {/* # pasta: plate, twirl, fork */}
    <g transform="translate(0 112)">
      <ellipse cy={24} rx={58} ry={18} {...chalk(4.5)} /><ellipse cy={24} rx={38} ry={10} {...chalk(2.5, CH2)} />
      <path d="M-26 18 q-6 -30 26 -30 q30 0 26 26 q-4 -18 -26 -18 q-18 0 -18 18 q2 -10 18 -10 q12 0 12 10" {...chalk(3.5)} />
      <circle cx={-12} cy={6} r={4} fill="#E86A5A" /><circle cx={14} cy={10} r={4} fill="#7CC07A" />
      <path d="M44 -30 V14 M36 -30 V-12 M44 -30 V-12 M52 -30 V-12 M36 -12 Q44 -4 52 -12" {...chalk(3)} />
      <text y={74} textAnchor="middle" fill={CH} style={SERIF(20)}>Tagliatelle</text>
      <text y={108} textAnchor="middle" fill={CH} style={BB(38)}>26</text>
    </g>
    {/* # lemon tart slice */}
    <g transform="translate(180 112)">
      <path d="M-50 30 L50 30 L40 -10 Z" {...chalk(4.5)} /><path d="M-50 30 L-50 40 L50 40 L50 30" {...chalk(4)} />
      <path d="M-30 22 q10 -4 20 0 q10 4 20 0" {...chalk(2.5, '#F2E07A')} />
      <circle cx={30} cy={-24} r={16} {...chalk(3.5, '#F2E07A')} /><path d="M30 -40 V-8 M14 -24 H46 M19 -35 L41 -13 M41 -35 L19 -13" {...chalk(2, '#F2E07A')} />
      <text y={74} textAnchor="middle" fill={CH} style={SERIF(20)}>Lemon Tart</text>
      <text y={108} textAnchor="middle" fill={CH} style={BB(38)}>12</text>
    </g>
    {/* # chalk ledge: sticks + felt eraser */}
    <rect x={-300} y={252} width={600} height={26} rx={6} fill="#7A4C22" stroke={INK} strokeWidth={5} />
    <rect x={-190} y={238} width={70} height={14} rx={7} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
    <rect x={-104} y={240} width={52} height={12} rx={6} fill="#F2E07A" stroke={INK} strokeWidth={3} />
    <rect x={206} y={226} width={84} height={28} rx={6} fill="#5A3A22" stroke={INK} strokeWidth={4} /><rect x={206} y={244} width={84} height={10} rx={3} fill="#C9C2B0" stroke={INK} strokeWidth={3} />
  </g>
)

// ============================================================ END — back at the birthday dinner, the puppet strings, the question, the street (s31–s40)
const StEnd: React.FC<PieceProps> = ({ f, c }) => {
  const s31 = c('s31'), birthday = c('s31:birthday')
  const s32 = c('s32'), avoided = c('s32:avoided'), steak32 = c('s32:steak'), felt = c('s32:felt'), responsible = c('s32:responsible'), bargain = c('s32:bargain')
  const s33 = c('s33'), designed = c('s33:designed'), menu33 = c('s33:menu'), decision = c('s33:decision'), natural = c('s33:natural')
  const s34 = c('s34'), sold = c('s34:sold'), sometimes = c('s34:sometimes'), spend = c('s34:spend'), everything = c('s34:everything')
  const s35 = c('s35'), absurdly = c('s35:absurdly'), dont = c("s35:don't"), worth = c('s35:worth')
  const s36 = c('s36'), deal = c('s37:deal'), wasnt = c("s37:wasn't")
  const s38 = c('s38'), menu38 = c('s38:menu'), tempt = c('s38:tempt')
  const s39 = c('s39'), change = c('s39:change'), cheap = c('s39:cheap')
  const s40 = c('s40'), psychology = c('s40:psychology')
  const shot = cut(f, [[s31, 'cake'], [s32, 'avoid'], [felt, 'proud'], [s33, 'puppet'], [menu33, 'strings'], [s34, 'unsold'], [sometimes, 'till'], [s35, 'bistro'], [dont, 'ask'],
    [s36, 'cover'], [deal, 'plain'], [s38, 'cloche'], [menu38, 'tempt'], [s39, 'drag'], [s40, 'street'], [psychology, 'wave']])

  if (shot === 'cake') {
    // # that birthday dinner: the cake arrives, candles lit; mum laughs, the waiter sings along
    return <Shot cam={{ x: 540, y: 1000, z: lerp(1.0, 1.06, easeInOut(span(f, s31, s32))) }}>
      <Birthday f={f} id="e1" me={act(f, [[s31, 'clapA', 'smiling', 'clapB', 10]])} mum={act(f, [[s31, 'celebrate', 'smiling']])} waiter={act(f, [[s31, 'present', 'smiling']])} cake={pop(f, s31, 14)} />
      <Sparkle x={520} y={1140} t={span(f, birthday, birthday + 18)} c={PINK} />
      <Grade id="e1-g" tint="#FFD8A8" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'avoid') {
    // # you avoided the $120 steak: you slide the menu away, the steak line glowing red as it goes
    return <Shot cam={{ x: 480, y: 1000, z: 1.08 }}>
      <Birthday f={f} id="e2" me={act(f, [[s32, 'sit', 'neutral'], [avoided, 'push', 'neutral']])} mum={act(f, [[s32, 'sit', 'smiling']])} cake={1} />
      <MenuCard x={lerp(400, 150, easeInOut(span(f, avoided, steak32 + 10)))} y={1430} s={0.36} r={lerp(-6, -22, easeInOut(span(f, avoided, steak32 + 10)))} hi={0} hiO={0.8} />
      <Grade id="e2-g" tint="#FFD8A8" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'proud') {
    // # felt responsible, found a bargain: you sit tall, hand on chest; the salmon gets a gold BARGAIN sparkle
    return <Shot cam={{ x: 480, y: 1000, z: 1.08 }}>
      <Birthday f={f} id="e3" me={act(f, [[felt, 'holdChest', 'smug'], [bargain, 'thumbsUp', 'smug']])} mum={act(f, [[felt, 'sit', 'smiling']])} cake={1} plates={['salmon', 'empty']} />
      <g opacity={pop(f, responsible, 10)} transform="translate(150 1080)"><ellipse rx={70} ry={54} fill={PINK} stroke={INK} strokeWidth={5} /><circle cx={50} cy={-20} r={6} fill={INK} /><rect x={-20} y={-58} width={40} height={10} rx={4} fill={INK} /><path d="M-40 50 v20 M40 50 v20" stroke={INK} strokeWidth={10} /></g>
      <Sparkle x={330} y={1380} t={span(f, bargain, bargain + 18)} />
      <Grade id="e3-g" tint="#FFD8A8" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'puppet') {
    // # the restaurant may have designed the menu: up in the kitchen's service window, the owner holds a puppet control bar
    return <Shot cam={still()}>
      <Kitchen id="e4" />
      <Cast who="stChef" pose={act(f, [[s33, 'idle', 'smug'], [designed, 'holdUp', 'smug']])} at={P(540, 1330, 1.0)} f={f} />
      <rect x={0} y={1180} width={SW} height={740} fill={TERRA} stroke={INK} strokeWidth={6} />
      <rect x={0} y={1180} width={SW} height={40} fill={BRASS} stroke={INK} strokeWidth={6} />
      <g transform="translate(790 1000)" opacity={pop(f, designed - 4, 10)}><rect x={-200} y={-14} width={400} height={28} rx={10} fill="#8A5A2A" stroke={INK} strokeWidth={5} /><rect x={-14} y={-140} width={28} height={280} rx={10} fill="#8A5A2A" stroke={INK} strokeWidth={5} />
        {[-190, -60, 60, 190].map((sx) => <path key={sx} d={`M${sx} 0 L${sx * 0.4 - 250} 520`} stroke="#FFFFFF" strokeWidth={3} opacity={0.8} />)}</g>
      <MenuCard x={540} y={1560} s={0.5} r={0} hi={2} hiO={0.6} />
      <Grade id="e4-g" tint="#FFE2B0" tintO={0.05} vig={0.36} />
    </Shot>
  }
  if (shot === 'strings') {
    // # to make that exact decision feel natural: puppet strings from above reach your hand at the table — it settles on the salmon
    return <Shot cam={{ x: 480, y: 980, z: 1.06 }}>
      <Birthday f={f} id="e5" me={act(f, [[menu33, 'sit', 'neutral'], [decision, 'point', 'smiling']])} mum={act(f, [[menu33, 'sit', 'smiling']])} cake={1} plates={['salmon', 'empty']}>
        {/* # marionette rig (owner 2026-12-05: the old loose white lines "look weird"): a wooden control cross drops in
            above you, then three threads run down to your head, shoulder and pointing hand — clear of the balloons */}
        {(() => {
          const drop = easeOut(clamp01(span(f, menu33 - 6, menu33 + 10))), by = lerp(-160, 470, drop)
          const grow = (k: number) => easeOut(clamp01(span(f, menu33 + 6 + k * 3, menu33 + 20 + k * 3)))
          const ends: [number, number, number, number][] = [[455, by + 92, 372, 1080], [545, by, 420, 1246], [630, by, 674, 1276]]
          return <g>
            {ends.map(([x1, y1, x2, y2], k) => { const t = grow(k), ex = lerp(x1, x2, t), ey = lerp(y1, y2, t)
              return <g key={k}><path d={`M${x1} ${y1} L${ex} ${ey}`} stroke="#3A2A1E" strokeWidth={5} opacity={0.3} strokeLinecap="round" />
                <path d={`M${x1} ${y1} L${ex} ${ey}`} stroke="#F6EBD0" strokeWidth={2.6} strokeLinecap="round" />
                {t > 0.98 && <circle cx={x2} cy={y2} r={5} fill="#F6EBD0" stroke="#3A2A1E" strokeWidth={2} />}</g> })}
            <rect x={360} y={by - 13} width={290} height={26} rx={10} fill="#A8743C" stroke={INK} strokeWidth={5} />
            <rect x={442} y={by - 66} width={26} height={160} rx={10} fill="#A8743C" stroke={INK} strokeWidth={5} />
            <path d={`M374 ${by - 4} H636`} stroke="#C99456" strokeWidth={3} strokeLinecap="round" />
            {[[372, by], [545, by], [630, by], [455, by + 92], [455, by - 66]].map(([kx, ky], k) => <circle key={k} cx={kx} cy={ky} r={6} fill={BRASS} stroke={INK} strokeWidth={3} />)}
          </g>
        })()}
        <Sparkle x={300} y={1380} t={span(f, natural, natural + 18)} />
      </Birthday>
      <Grade id="e5-g" tint="#FFD8A8" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'unsold') {
    // # the dearest dish doesn't always need to be sold: the steak waits under the heat lamp, unsold; the owner shrugs, unbothered
    return <Shot cam={{ x: 540, y: 1040, z: 1.06 }}>
      <Kitchen id="e6" />
      <Cast who="stChef" pose={act(f, [[s34, 'idle', 'smug'], [sold, 'shrug', 'smug']])} at={P(780, 1760, 1.05)} f={f} flip />
      <rect x={0} y={1440} width={SW} height={60} fill="#C8D0D8" stroke={INK} strokeWidth={6} />
      <Dish kind="steak" x={330} y={1420} s={1.1} /><Glow id="e6-gl" x={330} y={1360} r={220} c="#FF9A5A" o={0.45} />
      <Tag x={330} y={1200} s={0.7} r={-6} text="$120" c={RED} ink="#FFFFFF" />
      <Grade id="e6-g" tint="#FFE2B0" tintO={0.05} vig={0.34} />
    </Shot>
  }
  if (shot === 'till') {
    // # its real job: make you spend more on everything else — order tickets for salmon, wine, dessert pile up; the till rings
    return <Shot cam={still()}>
      <Kitchen id="e7" />
      <rect x={0} y={1440} width={SW} height={60} fill="#C8D0D8" stroke={INK} strokeWidth={6} />
      <Till x={300} y={1430} s={0.95} fill={easeInOut(span(f, spend - 6, everything + 20))} ring={pop(f, spend, 8)} amount={`$${Math.round(lerp(1890, 2640, easeInOut(span(f, spend - 6, everything + 20))))}`} />
      {['SALMON', 'WINE', 'DESSERT', 'SIDES', 'SALMON', 'COCKTAIL'].map((t, k) => <g key={k} opacity={pop(f, sometimes + k * 6, 8)} transform={`translate(${640 + (k % 3) * 140} ${1080 + Math.floor(k / 3) * 190}) rotate(${(k % 2 ? 4 : -4)})`}>
        <rect x={-64} y={-80} width={128} height={160} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><text y={-30} textAnchor="middle" fill={INK} style={BB(26)}>{t}</text><path d="M-40 10 H40 M-40 40 H20" stroke="#9A9AA0" strokeWidth={6} /></g>)}
      <Cast who="stChef" pose={act(f, [[sometimes, 'celebrate', 'smiling']])} at={P(540, 1840, 0.8)} f={f} />
      <Grade id="e7-g" tint="#FFE2B0" tintO={0.05} vig={0.34} />
    </Shot>
  }
  if (shot === 'bistro') {
    // # next time you see an absurdly expensive dish: another night, a green-walled bistro, a chalkboard with LOBSTER $250 at the top
    return <Shot cam={{ x: 540, y: 980, z: 1.04 }}>
      <DiningRoom id="e8" tone="bistro" />
      <ChalkBoard x={540} y={760} hiO={pop(f, absurdly - 4, 10)} />
      <Cast who="hero" pose={act(f, [[s35, 'walkA', 'neutral', 'walkB', 14], [absurdly, 'shock', 'shocked']])} at={P(lerp(120, 300, easeInOut(span(f, s35, absurdly))), 1800, 1.0)} f={f} />
      <Grade id="e8-g" tint="#D8FFE8" tintO={0.05} vig={0.34} />
    </Shot>
  }
  if (shot === 'ask') {
    // # don't just ask whether it's worth the price: you rub your chin at the board, a little "?" bobbing
    return <Shot cam={{ x: 420, y: 1000, z: 1.12 }}>
      <DiningRoom id="e9" tone="bistro" />
      <ChalkBoard x={540} y={760} />
      <Cast who="hero" pose={act(f, [[dont, 'think', 'thinking'], [worth, 'scratchHead', 'thinking']])} at={P(300, 1800, 1.05)} f={f} />
      <g opacity={pop(f, worth - 4, 8)} transform="translate(480 1000)"><circle r={50} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text y={24} textAnchor="middle" fill={INK} style={BB(70)}>?</text></g>
      <Grade id="e9-g" tint="#D8FFE8" tintO={0.05} vig={0.34} />
    </Shot>
  }
  if (shot === 'cover') {
    // # ask yourself: back at the birthday menu — your hand slides over the $120 line, hiding it
    return <Shot cam={{ x: 540, y: 960, z: 1.05 }}>
      <DiningRoom id="e10" diners={false} />
      <TableTop y={1300} />
      <MenuCard x={540} y={1020} s={1.0} cover={easeInOut(span(f, s36 + 4, s36 + 30))} />
      <Grade id="e10-g" tint="#FFD8A8" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'plain') {
    // # would the others still feel like a good deal? with the steak hidden, the $38 salmon sits at the top — you think it over
    return <Shot cam={still()}>
      <DiningRoom id="e11" diners={false} />
      <TableTop y={1300} />
      <MenuCard x={620} y={1000} s={0.9} cover={1} hi={2} hiO={pop(f, deal, 10) * 0.7} />
      <Cast who="hero" pose={act(f, [[deal, 'think', 'thinking'], [wasnt, 'shrug', 'thinking']])} at={P(170, 1820, 0.92)} f={f} />
      <Grade id="e11-g" tint="#FFD8A8" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'cloche') {
    // # the most expensive thing on the menu: across the room, the steak sits on a velvet stand under a glass cloche and spotlight
    return <Shot cam={{ x: 540, y: 1000, z: 1.0 }}>
      <DiningRoom id="e12" />
      <Cloche x={540} y={1240} s={1.0}><Dish kind="steak" x={0} y={0} s={1.0} /></Cloche>
      <Glow id="e12-gl" x={540} y={1100} r={320} c="#FFF0B0" o={0.4} />
      <Grade id="e12-g" tint="#FFD8A8" tintO={0.06} vig={0.4} />
    </Shot>
  }
  if (shot === 'tempt') {
    // # isn't there to tempt you: the cloche lifts a crack — and the steak's tag reads like a measuring stick, not an offer
    return <Shot cam={{ x: 540, y: 1000, z: 1.25 }}>
      <DiningRoom id="e13" />
      <Cloche x={540} y={1240} s={1.0} lift={pop(f, tempt - 6, 12) * 0.4}><Dish kind="steak" x={0} y={0} s={1.0} steam={1} /></Cloche>
      <Tag x={760} y={960} s={0.8} r={8} text="$120" c={RED} ink="#FFFFFF" />
      <Grade id="e13-g" tint="#FFD8A8" tintO={0.06} vig={0.4} />
    </Shot>
  }
  if (shot === 'drag') {
    // # it's there to change what you think is cheap: the $120 anchor's chains run to the other price tags — they turn green "cheap"
    const t = easeInOut(span(f, change - 4, cheap + 10))
    return <Shot cam={still()}>
      <DiningRoom id="e14" diners={false} />
      <TableTop y={1300} />
      <Anchor x={540} y={760} s={0.8} />
      {[['$54', 220, 1180], ['$38', 540, 1260], ['$32', 860, 1180]].map(([txt, x, y], k) => <g key={k}>
        <path d={`M540 840 Q${((x as number) + 540) / 2} ${(y as number) - 100} ${x} ${(y as number) - 40}`} stroke="#5A6470" strokeWidth={10} fill="none" strokeDasharray="18 8" />
        <Tag x={x as number} y={y as number} s={0.8} r={(k - 1) * 6} text={txt as string} c={t > 0.5 ? GREEN : GOLD} ink="#FFFFFF" /></g>)}
      <Sparkle x={540} y={1260} t={span(f, cheap, cheap + 18)} />
      <Grade id="e14-g" tint="#FFD8A8" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'street') {
    // # CTA: outside La Brasserie at night, string lights, you and mum step out with balloons
    return <Shot cam={{ x: 540, y: 1100, z: 1.12 }}>
      <StreetFront id="e15" />
      <Cast who="hero" pose={act(f, [[s40, 'walkA', 'smiling', 'walkB', 14]])} at={P(400, 1760, 1.05)} f={f} />
      <Cast who="stMum" pose={act(f, [[s40, 'walkA', 'smiling', 'walkB', 14]])} at={P(660, 1760, 1.05)} f={f} flip />
      <Grade id="e15-g" tint="#FFC8B0" tintO={0.06} vig={0.34} />
    </Shot>
  }
  // # wave: the two of you wave goodnight under the lamp, balloons bobbing
  return <Shot cam={{ x: 540, y: 1040, z: 1.0 }}>
    <StreetFront id="e16" />
    {[[350, PINK], [420, GOLD]].map(([bx, col], k) => <g key={k}><path d={`M${380} 1340 Q${bx} 1000 ${bx} ${880 + k * 40}`} stroke={INK} strokeWidth={3} fill="none" /><ellipse cx={bx as number} cy={820 + k * 40} rx={50} ry={60} fill={col as string} stroke={INK} strokeWidth={5} /></g>)}
    <Cast who="hero" pose={act(f, [[psychology, 'waveA', 'smiling', 'waveB', 12]])} at={P(330, 1760, 1.05)} f={f} />
    <Cast who="stMum" pose={act(f, [[psychology, 'waveB', 'smiling', 'waveA', 12]])} at={P(740, 1760, 1.05)} f={f} flip />
    <Grade id="e16-g" tint="#FFC8B0" tintO={0.06} vig={0.34} />
  </Shot>
}

export const STORYSTEAK = [
  makePiece('st-hook', 'Story Short ($120 steak): mum\'s birthday dinner in a warm bistro with balloons and candles; you open the menu; the $120 steak sizzles into view; you skip it and point at the $38 salmon; you tap your temple, mum thumbs up; in the kitchen the owner smiles at your salmon ticket; the till rings full while the steak waits under the heat lamp',
    { canvas: 'tall', mood: 'light', Component: StHook,
      beats: [...beat('s1', ['', 'birthday', 'dinner']), ...beat('s2', ['', 'open', 'menu', 'first', 'steak', 'twenty']), ...beat('s3', ['', 'skip', 'order', 'salmon', 'thirty', 'feel', 'smarter']),
        ...beat('s4', ['', 'strange']), ...beat('s5', ['', 'restaurant', 'money', "didn't", 'steak'])],
      scenes: [S('s1', 'birthday table', ['arched windows', 'street lights', 'wine wall', 'pendants', 'diners', 'balloons', 'table', 'you', 'mum', 'waiter']),
        S('s2', 'menu', ['dining room', 'linen table', 'menu card', 'you']), S('s2:steak', 'steak', ['menu card', 'steak plate', 'price tag', 'dining room']),
        S('s3', 'ordering', ['dining room', 'table', 'menu', 'waiter', 'you', 'mum']), S('s4', 'kitchen', ['tiled wall', 'shelves', 'pans', 'ticket rail', 'heat lamps', 'owner', 'order ticket']),
        S('s5', 'till', ['kitchen', 'till', 'steak under lamp', 'owner'])],
      sfx: [] }),
  makePiece('st-anchor', 'Story Short ($120 steak): a thought cloud with your brain and a magic wand; a ship anchor stamped $120 crashes onto the menu; the anchor rests on the $120 line; ropes run from it to every other price; a quiet blue weekday night, you alone; a short menu where $38 salmon looks expensive; a brass scale where the steak slams down; the salmon floats light, you shrug; the same $38 under a magnifier; rose-tinted glasses making $38 look small',
    { canvas: 'tall', mood: 'light', Component: StAnchor,
      beats: [...beat('s6', ['', 'trick', 'brain', 'noticing']), ...beat('s7', ['', 'price', 'anchoring']), ...beat('s8', ['', 'number', 'reference', 'everything', 'after']), ...beat('s9', ['']),
        ...beat('s10', ['', 'ordinary', 'thirty', 'salmon', 'expensive']), ...beat('s11', ['', 'seeing', 'steak', 'suddenly', 'thirty', 'bad']), ...beat('s12', ['', 'cheaper']), ...beat('s13', ['', 'perception', 'value', 'changed'])],
      scenes: [S('s6', 'brain', ['dining room', 'table', 'you', 'mum', 'thought cloud', 'brain', 'wand']), S('s7', 'anchor', ['dining room', 'table', 'menu', 'anchor', 'chain']),
        S('s8', 'anchored menu', ['dining room', 'menu', 'anchor', 'chain']), S('s8:reference', 'ropes', ['dining room', 'menu', 'ropes', 'you']),
        S('s9', 'quiet night', ['blue windows', 'diners', 'table', 'you']), S('s10:thirty', 'short menu', ['quiet room', 'menu', 'tag', 'you']),
        S('s11', 'scale', ['dining room', 'brass scale', 'steak', 'salmon', 'tags']), S('s11:suddenly', 'light salmon', ['dining room', 'scale', 'tags', 'you']),
        S('s12', 'same price', ['dining room', 'salmon plate', 'tag', 'magnifier', 'you']), S('s13', 'glasses', ['dining room', 'rose glasses', 'tags', 'you'])],
      sfx: [] }),
  makePiece('st-study', 'Story Short ($120 steak): a behaviour lab with a one-way mirror; the 1992 camera shop with neon sign, CRT TVs, calendar; two plinths, a $170 compact and a $240 SLR; shoppers split in half; a gold $470 camera rolls in under a spotlight; one shopper in five walks to it; the researcher drops his clipboard; shoppers rush to the $240; a 57% tower of buyer icons; the gold camera alone with a cobweb; a gold arrow redirecting shoppers; the steak and salmon with an arrow; you pulling the salmon in',
    { canvas: 'tall', mood: 'light', Component: StStudy,
      beats: [...beat('s14', ['', 'research', 'powerful', 'effect']), ...beat('s15', ['', 'tested', 'choices', 'cameras', 'nineteen']), ...beat('s16', ['', 'offered', 'options', 'one', 'seventy', 'another', 'forty']),
        ...beat('s17', ['', 'split', 'evenly']), ...beat('s18', ['', 'introduced', 'third', 'priced', 'four', 'seventy']), ...beat('s19', ['', 'five', 'chose']), ...beat('s20', ['', 'unexpected']),
        ...beat('s21', ['', 'camera', 'suddenly', 'popular', 'fifty', 'percent', 'buyers']), ...beat('s22', ['', 'expensive', 'winning']), ...beat('s23', ['', 'redirecting']), ...beat('s24', ['', 'exactly', 'twenty', 'steak', 'salmon'])],
      scenes: [S('s14', 'lab', ['one-way mirror', 'tally board', 'binders', 'desk', 'clipboards', 'researcher']), S('s15', 'camera shop', ['neon sign', 'CRT TVs', 'poster', 'calendar 1992', 'shelf', 'shoppers', 'researcher']),
        S('s15:cameras', '1992', ['calendar', 'poster', 'shelf', 'camera']), S('s16', 'two plinths', ['shop', 'plinths', 'researcher']), S('s16:one', '$170', ['shop', 'compact camera', 'plinth', 'researcher']),
        S('s16:another', '$240', ['shop', 'SLR', 'plinths', 'researcher']), S('s17', 'split', ['shop', 'two cameras', 'shoppers', 'HALF signs']), S('s18', 'third', ['shop', 'three plinths', 'spotlight', 'researcher']),
        S('s18:four', '$470', ['shop', 'gold camera', 'spotlight', 'sign']), S('s19', 'one in five', ['shop', 'three cameras', 'five shoppers', 'icon card']), S('s20', 'shock', ['shop', 'cameras', 'researcher', 'clipboard']),
        S('s21', 'rush', ['shop', 'cameras', 'running shoppers']), S('s21:popular', '57%', ['shop', 'cameras', 'icon towers', 'flag', 'shoppers']), S('s22', 'lonely', ['shop', 'gold camera', 'cobweb', 'shoppers']),
        S('s23', 'redirect', ['shop', 'cameras', 'arrow', 'shoppers']), S('s24', 'steak arrow', ['dining room', 'steak', 'salmon', 'tags', 'arrow']), S('s24:steak', 'salmon', ['dining room', 'table', 'you', 'mum', 'arrow'])],
      sfx: [] }),
  makePiece('st-signs', 'Story Short ($120 steak): the owner with menu proofs in the kitchen; a fan of menus; a dollar sign lifting off a menu price; a packed bistro with a researcher; two menus — with and without dollar signs; a longer receipt with +8%; a tiny dollar sign growing wings; the $ bee stinging a wallet that winces; the bee flying off as the wallet smiles and you relax',
    { canvas: 'tall', mood: 'light', Component: StSigns,
      beats: [...beat('s25', ['', 'restaurants', 'trick']), ...beat('s26', ['', 'prices', 'menus', 'might', 'thirty', 'instead']), ...beat('s27', ['', 'study', 'diners', 'people', 'without', 'signs', 'spent', 'eight']),
        ...beat('s28', ['']), ...beat('s29', ['', 'tiny', 'remind', 'brain', 'losing']), ...beat('s30', ['', 'remove', 'spending', 'painful'])],
      scenes: [S('s25', 'menu studio', ['kitchen', 'menu proofs', 'shelves', 'owner']), S('s26:prices', 'menus', ['dining room', 'table', 'three menus']), S('s26:might', 'no sign', ['dining room', 'menu', 'floating $', 'you']),
        S('s27', 'packed bistro', ['dining room', 'tables of diners', 'waiter', 'researcher']), S('s27:people', 'two menus', ['dining room', 'table', 'two menus']), S('s27:spent', 'receipts', ['dining room', 'table', 'two receipts', '+8% stamp']),
        S('s28', '$ bee', ['dining room', 'menu', 'dollar bee']), S('s29:remind', 'sting', ['dining room', 'wallet', 'bee', 'you']), S('s30', 'calm', ['dining room', 'wallet', 'bee', 'you', 'waiter'])],
      sfx: [] }),
  makePiece('st-end', 'Story Short ($120 steak): the birthday cake arrives; you slide the steak menu away; proud with a piggy bank, a bargain sparkle on the salmon; the owner with a puppet control bar; strings reaching your hand at the table; the unsold steak under the heat lamp; tickets piling and the till ringing; a green bistro chalkboard with LOBSTER 250; you puzzling at it; your hand covering the $120 line; the plain menu; the steak under a glass cloche; anchor chains turning the other tags green; you and mum leaving La Brasserie at night, waving',
    { canvas: 'tall', mood: 'light', Component: StEnd,
      beats: [...beat('s31', ['', 'happened', 'birthday']), ...beat('s32', ['', 'avoided', 'steak', 'felt', 'responsible', 'thought', 'bargain']), ...beat('s33', ['', 'restaurant', 'designed', 'menu', 'decision', 'natural']),
        ...beat('s34', ['', 'expensive', 'sold', 'sometimes', 'real', 'spend', 'everything']), ...beat('s35', ['', 'absurdly', 'menu', "don't", 'worth']), ...beat('s36', ['']),
        ...beat('s37', ['', 'other', 'deal', 'expensive', "wasn't"]), ...beat('s38', ['', 'expensive', 'menu', 'tempt']), ...beat('s39', ['', 'change', 'cheap']), ...beat('s40', ['', 'follow', 'hidden', 'psychology', 'everyday', 'decisions'])],
      scenes: [S('s31', 'cake', ['dining room', 'table', 'cake', 'balloons', 'you', 'mum', 'waiter']), S('s32', 'avoid', ['dining room', 'table', 'menu', 'you', 'mum']), S('s32:felt', 'proud', ['dining room', 'table', 'piggy bank', 'salmon', 'you', 'mum']),
        S('s33', 'puppeteer', ['kitchen window', 'shelves', 'control bar', 'strings', 'owner', 'menu']), S('s33:menu', 'strings', ['dining room', 'table', 'strings', 'you', 'mum']),
        S('s34', 'unsold steak', ['kitchen', 'heat lamp', 'steak', 'tag', 'owner']), S('s34:sometimes', 'till', ['kitchen', 'till', 'order tickets', 'owner']),
        S('s35', 'bistro', ['green bistro', 'chalkboard', 'windows', 'diners', 'you']), S("s35:don't", 'ask', ['bistro', 'chalkboard', 'question bubble', 'you']),
        S('s36', 'cover', ['dining room', 'table', 'menu', 'hand']), S('s37:deal', 'plain menu', ['dining room', 'menu', 'you']), S('s38', 'cloche', ['dining room', 'velvet stand', 'cloche', 'steak', 'spotlight']),
        S('s38:menu', 'tempt', ['dining room', 'cloche', 'steak', 'tag']), S('s39', 'anchor chains', ['dining room', 'anchor', 'chains', 'three tags']),
        S('s40', 'street', ['restaurant facade', 'awning', 'string lights', 'lamp post', 'cobbles', 'you', 'mum']), S('s40:psychology', 'wave', ['street', 'balloons', 'you', 'mum'])],
      sfx: [] }),
]
