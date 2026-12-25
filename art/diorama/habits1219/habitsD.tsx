// ============================================================
// "10 Money Habits That Keep You Broke" (2026-12-19) — habit 9 (spending before saving), habit 10 (earning, not
// growing) and the ending. Shot per phrase (owner rule r165): every phrase cuts to its own fully dressed set.
// Backgrounds stay still; motion only from story events on cue words (scene gate).
// ============================================================
import React from 'react'
import { clamp01, easeInOut, lerp } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade, handOf, type At } from '../story/kit'
import { NumberCard, beat, S } from './habitsA'
import { Room, Window, Plant } from './habitsB'
import { INK, GOLD, GOLD_D, RED, GREEN, BB, pop, spring, Shadow, Label, Coin, Cash, Phone, Wallet, Jar, Piggy, BillPaper, ShopBag, Sparkle, arc } from './props'

const P = (x: number, y: number, s = 1.3): At => ({ x, y, scale: s })
const push = (f: number, a: number, b: number, x = 540, y = 960, z0 = 1, z1 = 1.05) => ({ x, y, z: lerp(z0, z1, easeInOut(clamp01((f - a) / Math.max(1, b - a)))) })

// ------------------------------------------------------------ shared pieces
// # the kitchen used by the pizza shots: window, cabinets, fridge, hanging pans
const Kitchen: React.FC<{ id: string }> = ({ id }) => (
  <Room id={id} wall={['#FFE8C8', '#F4CFA0']} floor={['#C89A6A', '#A8754A']}>
    <Window x={620} y={170} w={360} h={340} sky={['#9AD0F0', '#FFE8C0']} id={`${id}-sky`} />
    <rect x={60} y={160} width={480} height={220} rx={8} fill="#7AB8A8" stroke={INK} strokeWidth={5} />
    {[0, 1, 2].map((i) => <g key={i}><rect x={72 + i * 158} y={172} width={146} height={196} rx={6} fill="#8AC8B8" stroke={INK} strokeWidth={3} /><circle cx={200 + i * 158} cy={270} r={7} fill={GOLD_D} /></g>)}
    {[640, 740, 840].map((px, i) => <g key={px}><path d={`M${px} 540 V600`} stroke={INK} strokeWidth={4} /><circle cx={px} cy={630} r={30 + i * 4} fill="#3A3E48" stroke={INK} strokeWidth={4} /></g>)}
    <rect x={60} y={700} width={960} height={24} fill="#E8DCC8" stroke={INK} strokeWidth={4} />
    <rect x={60} y={724} width={960} height={260} fill="#D8B888" stroke={INK} strokeWidth={4} />
    {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={76 + i * 190} y={740} width={176} height={228} rx={6} fill="#E8C898" stroke={INK} strokeWidth={3} />)}
    <g transform="translate(200 700)"><path d="M-40 0 L40 0 L34 -80 L-34 -80 Z" fill="#C8443A" stroke={INK} strokeWidth={4} /><path d="M34 -60 c24 0 24 40 0 40" fill="none" stroke={INK} strokeWidth={5} /></g>
  </Room>
)
// # a whole pizza on the table; `gone` = which of the 8 slices have been taken (bitmask by index list)
const Pizza: React.FC<{ x: number; y: number; s?: number; gone: boolean[]; label?: string }> = ({ x, y, s = 1, gone, label }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={20} rx={240} ry={70} fill="#000" opacity={0.18} />
    <ellipse cx={0} cy={0} rx={250} ry={90} fill="#E8E4DC" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 8 }, (_, k) => {
      if (gone[k]) return null
      const a0 = (k / 8) * Math.PI * 2, a1 = ((k + 1) / 8) * Math.PI * 2
      return <g key={k}><path d={`M0 0 L${Math.cos(a0) * 210} ${Math.sin(a0) * 74} A210 74 0 0 1 ${Math.cos(a1) * 210} ${Math.sin(a1) * 74}Z`} fill="#F2B04A" stroke={INK} strokeWidth={3} />
        {[0.45, 0.7].map((r, j) => <circle key={j} cx={Math.cos((a0 + a1) / 2 + j * 0.2) * 210 * r} cy={Math.sin((a0 + a1) / 2 + j * 0.2) * 74 * r} r={12} fill="#C8443A" />)}</g>
    })}
    {label && <Label x={0} y={-150} text={label} bg={GOLD} s={0.7} />}
  </g>
)
const Tree: React.FC<{ x: number; y: number; s?: number; c?: string; coins?: number }> = ({ x, y, s = 1, c = '#4FA86A', coins = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Shadow x={0} y={4} rx={90} />
    <rect x={-16} y={-200} width={32} height={204} fill="#6A4A2A" stroke={INK} strokeWidth={4} />
    <circle cx={0} cy={-260} r={110} fill={c} stroke={INK} strokeWidth={5} />
    <circle cx={-60} cy={-300} r={64} fill="#5FB87A" stroke={INK} strokeWidth={4} /><circle cx={56} cy={-310} r={56} fill="#5FB87A" stroke={INK} strokeWidth={4} />
    {Array.from({ length: coins }, (_, k) => <Coin key={k} x={-70 + (k % 4) * 46} y={-300 + Math.floor(k / 4) * 60} s={0.7} />)}
  </g>
)
// # the giant hamster wheel (habit 10 "earning only" and "paycheck to paycheck")
const Wheel: React.FC<{ x: number; y: number; turn: number }> = ({ x, y, turn }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-200 0 L-60 -260 M200 0 L60 -260" stroke="#7A8896" strokeWidth={22} />
    <rect x={-240} y={-14} width={480} height={28} rx={10} fill="#5A6470" stroke={INK} strokeWidth={5} />
    <g transform={`translate(0 -300) rotate(${turn})`}>
      <circle r={290} fill="none" stroke="#E8B04A" strokeWidth={30} /><circle r={290} fill="none" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 24 }, (_, k) => { const a = (k / 24) * Math.PI * 2; return <path key={k} d={`M${Math.cos(a) * 262} ${Math.sin(a) * 262} L${Math.cos(a) * 318} ${Math.sin(a) * 318}`} stroke="#C8902A" strokeWidth={10} /> })}
      {Array.from({ length: 6 }, (_, k) => { const a = (k / 6) * Math.PI * 2; return <path key={`s${k}`} d={`M0 0 L${Math.cos(a) * 280} ${Math.sin(a) * 280}`} stroke="#C8902A" strokeWidth={8} /> })}
      <circle r={30} fill="#5A6470" stroke={INK} strokeWidth={5} />
    </g>
  </g>
)
const OfficeBack: React.FC<{ id: string; night?: boolean }> = ({ id, night }) => (
  <Room id={id} wall={night ? ['#2E3A5A', '#4A5A7A'] : ['#DDE8EE', '#B8CCD8']} floor={night ? ['#4A4A5A', '#33333F'] : ['#8A9AA8', '#6A7A88']}>
    <Window x={560} y={150} w={440} h={480} sky={night ? ['#141C34', '#2E3A5E'] : ['#7AB8E0', '#D8ECF8']} id={`${id}-sky`} night={night} />
    <rect x={100} y={220} width={170} height={120} fill="#FFFDF4" stroke="#B8802A" strokeWidth={10} /><rect x={130} y={250} width={110} height={10} fill="#B8B0A0" />
    <rect x={60} y={880} width={150} height={420} rx={8} fill="#7A8896" stroke={INK} strokeWidth={5} />{[950, 1080, 1210].map((y) => <g key={y}><rect x={72} y={y - 40} width={126} height={100} rx={6} fill="#8A98A6" stroke={INK} strokeWidth={3} /><rect x={115} y={y} width={40} height={10} rx={5} fill="#3A4250" /></g>)}
  </Room>
)
// # a wall clock showing a fixed time (hours in 0..12)
const Clock: React.FC<{ x: number; y: number; h: number; m?: number; r?: number }> = ({ x, y, h, m = 0, r = 60 }) => {
  const ah = ((h % 12) + m / 60) / 12 * Math.PI * 2, am = (m / 60) * Math.PI * 2
  return <g transform={`translate(${x} ${y})`}><circle r={r} fill="#FFFFFF" stroke={INK} strokeWidth={6} />{Array.from({ length: 12 }, (_, k) => { const a = (k / 12) * Math.PI * 2; return <circle key={k} cx={Math.sin(a) * r * 0.8} cy={-Math.cos(a) * r * 0.8} r={3} fill={INK} /> })}
    <path d={`M0 0 L${Math.sin(ah) * r * 0.5} ${-Math.cos(ah) * r * 0.5}`} stroke={INK} strokeWidth={7} strokeLinecap="round" /><path d={`M0 0 L${Math.sin(am) * r * 0.75} ${-Math.cos(am) * r * 0.75}`} stroke={INK} strokeWidth={4} strokeLinecap="round" /></g>
}

// ============================================================ HABIT 9: spending before saving
const H9: React.FC<PieceProps> = ({ f, c }) => {
  const n9 = c('s32'), s33 = c('s33'), before = c('s33:before'), save = c('s33:save'), s34 = c('s34'), whatever = c('s34:whatever'), left = c('s34:left'), after = c('s34:after'), spending = c('s34:spending')
  const s35 = c('s35'), problem = c('s35:problem'), s36 = c('s36'), nothing = c('s36:nothing'), use = c('s36:use'), building = c('s36:building'), wealth = c('s36:wealth')
  const s37 = c('s37'), first = c('s37:first'), s38 = c('s38'), portion = c('s38:portion'), income = c('s38:income'), before38 = c('s38:before'), anything = c('s38:anything'), end = c('s39')
  const shot = cut(f, [[n9, 'card'], [s33, 'mall'], [s34, 'pizza'], [s35, 'empty'], [use, 'plot'], [s37, 'first'], [s38, 'split']] as [number, string][])
  if (shot === 'card') return <Shot cam={{ x: 540, y: 960, z: 1 }}><NumberCard f={f} at={n9} n={9} /><Grade id="h9n" tint="#FFB070" tintO={0.04} vig={0.35} /></Shot>
  if (shot === 'mall') {
    // # payday at the mall: the PAY envelope opens and the cash flies straight into the shop tills; the SAVE jar stays empty
    const hero = P(330, 1440, 1.3)
    const pose = act(f, [[s33, 'holdUp', 'smiling'], [before, 'celebrate', 'smiling'], [save, 'shrug', 'neutral']])
    const hand = handOf(pose, hero)
    return <Shot cam={push(f, s33, s34, 560, 980, 1.0, 1.05)}>
      <Room id="h9a" wall={['#FFE8F0', '#F4C8D8']} floor={['#E8E0EC', '#C8C0D0']}>
        {/* mall: glass balcony, shopfronts with awnings, hanging SALE banners, skylight */}
        <rect x={0} y={80} width={1080} height={120} fill="#BFE4FF" stroke={INK} strokeWidth={5} />{[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M${k * 216} 80 V200`} stroke={INK} strokeWidth={4} />)}
        {[['#E8556A', 'SHOES'], ['#3A8AC0', 'TECH'], ['#E8B04A', 'STYLE']].map(([cc, t], i) => <g key={i}><rect x={40 + i * 340} y={420} width={320} height={520} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><rect x={40 + i * 340} y={420} width={320} height={70} fill={cc} stroke={INK} strokeWidth={5} /><text x={200 + i * 340} y={472} textAnchor="middle" fill="#FFFFFF" style={BB(48)}>{t}</text><rect x={70 + i * 340} y={520} width={260} height={300} fill="#DFF3FF" stroke={INK} strokeWidth={4} /><path d={`M${90 + i * 340} 540 l60 60 M${90 + i * 340} 600 l30 30`} stroke="#FFFFFF" strokeWidth={8} /></g>)}
        {[200, 540, 880].map((bx) => <g key={bx}><path d={`M${bx} 200 V260`} stroke={INK} strokeWidth={3} /><path d={`M${bx - 70} 260 H${bx + 70} L${bx + 50} 340 H${bx - 50}Z`} fill={RED} stroke={INK} strokeWidth={4} /><text x={bx} y={316} textAnchor="middle" fill="#FFFFFF" style={BB(40)}>SALE</text></g>)}
      </Room>
      <Plant x={980} y={1300} s={0.9} />
      <Cast who="hero" pose={pose} at={hero} f={f} />
      {/* PAY envelope in hand; notes fly from it into the shops on "before you save" */}
      <g transform={`translate(${hand.x + 20} ${hand.y - 20})`}><rect x={-70} y={-44} width={140} height={88} rx={6} fill="#F4EEDC" stroke={INK} strokeWidth={4} /><Label x={0} y={-70} text="PAY" bg={GREEN} ink="#FFFFFF" s={0.6} /></g>
      {Array.from({ length: 6 }, (_, k) => { const a = before + k * 5, t = clamp01((f - a) / 18); const p = arc([hand.x + 20, hand.y - 40], [200 + (k % 3) * 340, 720], t, 220); return f >= a && t < 1 ? <Cash key={k} x={p[0]} y={p[1]} s={0.5} n={1} rot={t * 180} /> : null })}
      {[0, 1, 2].map((i) => <ShopBag key={i} x={540 + i * 90} y={1300} s={0.8 * spring(f, before + 10 + i * 6, 10)} c={['#E8556A', '#3A8AC0', '#E8B04A'][i]} />)}
      <Jar x={900} y={1300} s={0.7} label="SAVE" fill={0} />
      <Grade id="h9a-g" tint="#FFE0E8" tintO={0.04} vig={0.28} />
    </Shot>
  }
  if (shot === 'pizza' || shot === 'first') {
    // # the PAYCHECK pizza. "pizza": hands labelled RENT, FOOD, FUN, BILLS grab slices; one crumb is left for SAVE.
    // # "first" (pay yourself first): YOU take the first slice into the SAVE jar, the rest goes after
    const isFirst = shot === 'first'
    const t0 = isFirst ? s37 : s34
    const takers = isFirst ? [{ at: first, lb: 'SAVE', c: GREEN }] : [{ at: whatever, lb: 'RENT', c: RED }, { at: left, lb: 'FOOD', c: '#E8803A' }, { at: after, lb: 'FUN', c: '#8A6AD0' }, { at: spending, lb: 'BILLS', c: '#3A8AC0' }]
    const gone = Array.from({ length: 8 }, (_, k) => { const tk = takers[Math.floor(k / 2)]; return isFirst ? (k < 2 && f >= first + 10) : !!tk && f >= tk.at + 10 })
    return <Shot cam={push(f, t0, isFirst ? s38 : s35, 540, 1020, 1.04, 1.1)}>
      <Kitchen id={isFirst ? 'h9f' : 'h9b'} />
      <rect x={140} y={1080} width={800} height={30} rx={8} fill="#7A4A2A" stroke={INK} strokeWidth={5} />
      <rect x={180} y={1110} width={28} height={190} fill="#5A3420" /><rect x={872} y={1110} width={28} height={190} fill="#5A3420" />
      <Pizza x={540} y={1050} s={1.0} gone={gone} label="PAYCHECK" />
      {/* a hand per taker swoops in, grabs two slices and leaves */}
      {takers.map((tk, i) => { const t = clamp01((f - tk.at) / 16), back = clamp01((f - tk.at - 16) / 12); const ang = (i * 2 + 1) / 8 * Math.PI * 2 + (isFirst ? 0 : 0); const ex = 540 + Math.cos(ang) * 170, ey = 1050 + Math.sin(ang) * 60
        const sx = 540 + Math.cos(ang) * 700, sy = 1050 + Math.sin(ang) * 300 - 300
        const x = lerp(sx, ex, easeInOut(t)) + (back > 0 ? lerp(0, sx - ex, back) : 0), y = lerp(sy, ey, easeInOut(t)) + (back > 0 ? lerp(0, sy - ey, back) : 0)
        return f >= tk.at ? <g key={i}><path d={`M${sx} ${sy} L${x} ${y}`} stroke="#E8B48C" strokeWidth={40} strokeLinecap="round" /><circle cx={x} cy={y} r={34} fill="#E8B48C" stroke={INK} strokeWidth={4} />{back > 0 && <path d={`M${x - 30} ${y} L${x + 40} ${y - 20} L${x + 30} ${y + 30}Z`} fill="#F2B04A" stroke={INK} strokeWidth={3} />}<Label x={x} y={y - 70} text={tk.lb} bg={tk.c} ink="#FFFFFF" s={0.55} /></g> : null })}
      <Jar x={900} y={1080} s={0.65} label="SAVE" fill={isFirst ? pop(f, first + 16, 12) * 0.5 : 0} />
      {!isFirst && f >= spending + 20 && <circle cx={880} cy={1000} r={6} fill="#F2B04A" />}
      {isFirst && <Cast who="hero" pose={act(f, [[s37, 'point', 'smiling'], [first, 'celebrate', 'smiling']])} at={P(250, 1440, 1.25)} f={f} />}
      <Grade id={isFirst ? 'h9f-g' : 'h9b-g'} tint="#FFE0A0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'empty') {
    // # "the problem? nothing left": the empty pizza box, crumbs, and the SAVE jar reads $0; you stare at it
    return <Shot cam={push(f, s35, use, 560, 1040, 1.06, 1.12)}>
      <Kitchen id="h9c" />
      <rect x={140} y={1080} width={800} height={30} rx={8} fill="#7A4A2A" stroke={INK} strokeWidth={5} />
      <g transform="translate(500 1070)"><path d="M-220 0 L-180 -30 H180 L220 0Z" fill="#D8B888" stroke={INK} strokeWidth={5} /><path d="M-220 0 L-200 -250 H200 L180 -30" fill="#E8C898" stroke={INK} strokeWidth={5} />{[-80, 20, 110].map((cx, i) => <circle key={i} cx={cx} cy={-14} r={7} fill="#F2B04A" />)}</g>
      <Jar x={860} y={1080} s={0.75} label="SAVE" fill={0} />
      {f >= nothing && <Label x={860} y={820} text="$0" bg={RED} ink="#FFFFFF" s={1.0 * spring(f, nothing, 10)} />}
      <Cast who="hero" pose={act(f, [[s35, 'think', 'thinking'], [problem, 'shrug', 'worried'], [nothing, 'despair', 'worried']])} at={P(260, 1440, 1.3)} f={f} />
      <Grade id="h9c-g" tint="#FFD8A0" tintO={0.05} vig={0.36} />
    </Shot>
  }
  if (shot === 'plot') {
    // # "nothing to build long-term wealth": an empty building plot, a FUTURE HOME sign, weeds, no bricks
    return <Shot cam={push(f, use, s37, 540, 980, 1.0, 1.06)}>
      <Room id="h9d" wall={['#B8C8D8', '#E8E0D0']} floor={['#A8906A', '#86704E']} floorY={1300}>
        {[[200, 260], [760, 220]].map(([cx, cy], i) => <g key={i} transform={`translate(${cx} ${cy})`}><ellipse rx={130} ry={34} fill="#D8DCE4" /><ellipse cx={50} cy={-22} rx={80} ry={30} fill="#E4E8EE" /></g>)}
        {/* finished houses on both sides, the empty plot in the middle */}
        {[[90, '#F4E2C8', '#C8604A'], [990, '#D8E8FF', '#2E8A7A']].map(([hx, w, r], i) => <g key={i} transform={`translate(${hx} 1300)`}><rect x={-150} y={-300} width={300} height={300} fill={w as string} stroke={INK} strokeWidth={5} /><path d="M-180 -296 L0 -430 L180 -296Z" fill={r as string} stroke={INK} strokeWidth={5} /><rect x={-34} y={-120} width={68} height={120} fill="#7A4A2A" stroke={INK} strokeWidth={4} /></g>)}
      </Room>
      {/* rope fence posts around the plot + weeds + the sign */}
      {[300, 540, 780].map((px) => <rect key={px} x={px - 8} y={1220} width={16} height={90} fill="#8A5A3A" stroke={INK} strokeWidth={3} />)}
      <path d="M300 1240 Q420 1260 540 1240 Q660 1260 780 1240" stroke="#E8D8B8" strokeWidth={6} fill="none" />
      {[340, 420, 600, 700].map((wx, i) => <path key={wx} d={`M${wx} 1300 q-10 -40 -20 -60 M${wx} 1300 q6 -50 20 -70 M${wx} 1300 q0 -30 4 -50`} stroke="#5A8A3A" strokeWidth={5} fill="none" opacity={0.9 - i * 0.1} />)}
      <g transform="translate(540 1300)"><rect x={-8} y={-300} width={16} height={300} fill="#8A5A3A" /><rect x={-170} y={-420} width={340} height={140} rx={10} fill="#FFFDF4" stroke={INK} strokeWidth={5} /><text y={-370} textAnchor="middle" fill={INK} style={BB(46)}>FUTURE HOME</text><text y={-318} textAnchor="middle" fill={RED} style={BB(40)}>NO BRICKS YET</text></g>
      <Cast who="hero" pose={act(f, [[use, 'pockets', 'worried'], [wealth, 'slump', 'worried']])} at={P(760, 1440, 1.25)} f={f} flip />
      <Grade id="h9d-g" tint="#C8D0E0" tintO={0.06} vig={0.34} />
    </Shot>
  }
  // # split ("set aside a portion before spending"): at your desk the pay arrives on the laptop; a gold slice slides into the
  // # SAVINGS piggy bank first, then the rest flows on to the BILLS tray
  const hero = P(260, 1440, 1.3)
  const toSave = pop(f, portion, 14), toBills = pop(f, before38, 14)
  return <Shot cam={push(f, s38, end, 580, 1020, 1.02, 1.08)}>
    <OfficeBack id="h9e" />
    <rect x={380} y={1040} width={700} height={30} rx={8} fill="#7A4A2A" stroke={INK} strokeWidth={5} />
    <rect x={420} y={1070} width={30} height={230} fill="#5A3420" /><rect x={1000} y={1070} width={30} height={230} fill="#5A3420" />
    {/* laptop showing PAY */}
    <g transform="translate(560 1040)"><rect x={-130} y={-190} width={260} height={170} rx={10} fill="#1E2430" stroke={INK} strokeWidth={5} /><rect x={-118} y={-178} width={236} height={146} fill="#F4F8FC" /><text y={-120} textAnchor="middle" fill={GREEN} style={BB(48)}>PAY IN</text><rect x={-100} y={-90} width={200} height={20} rx={10} fill="#DDE4EE" /><rect x={-100} y={-90} width={200 * (1 - 0.2 * toSave)} height={20} rx={10} fill={GREEN} /><path d="M-160 -20 H160 L180 0 H-180Z" fill="#3A4250" stroke={INK} strokeWidth={4} /></g>
    {/* the gold slice to savings first, then the rest to bills */}
    {f >= portion && (() => { const p = arc([560, 920], [800, 960], toSave, 140); return <g><Coin x={p[0]} y={p[1]} s={0.9} spin={toSave * 6} /><Coin x={p[0] + 30} y={p[1] + 10} s={0.8} spin={toSave * 6 + 1} /></g> })()}
    <Piggy x={820} y={1030} s={0.9} />
    <Label x={820} y={860} text="SAVE 20%" bg={GREEN} ink="#FFFFFF" o={pop(f, income, 8)} s={0.7} />
    {f >= before38 && Array.from({ length: 3 }, (_, k) => { const t = clamp01((f - before38 - k * 5) / 16); const p = arc([560, 920], [990, 1010], t, 100); return t > 0 ? <Cash key={k} x={p[0]} y={p[1]} s={0.45} n={1} rot={t * 90} /> : null })}
    <g transform="translate(990 1040)"><rect x={-60} y={-40} width={120} height={40} fill="#C8C4CC" stroke={INK} strokeWidth={4} /><BillPaper x={0} y={-60} s={0.5} title="BILLS" o={pop(f, anything - 6, 8)} /></g>
    <Cast who="hero" pose={act(f, [[s38, 'point', 'smiling'], [portion, 'present', 'smiling'], [before38, 'thumbsUp', 'smiling']])} at={hero} f={f} />
    <Grade id="h9e-g" tint="#FFF0D0" tintO={0.04} vig={0.28} />
  </Shot>
}

// ============================================================ HABIT 10: earning, not growing
const H10: React.FC<PieceProps> = ({ f, c }) => {
  const n10 = c('s39'), s40 = c('s40'), earning = c('s40:earning'), not = c('s40:not'), growing = c('s40:growing')
  const s41 = c('s41'), shifts = c('s41:shifts'), overtime = c('s41:overtime'), increase = c('s41:increase'), income = c('s41:income'), but = c('s41:but'), learning = c('s41:learning'), save = c('s41:save'), invest = c('s41:invest')
  const build = c('s41:build'), passive = c('s41:passive'), and2 = c('s41:and#2'), business = c('s41:business'), what = c('s41:what'), longterm = c('s41:help'), wealth = c('s41:wealth')
  const s42 = c('s42'), living = c('s42:living'), paycheck = c('s42:paycheck'), end = c('s43')
  const shot = cut(f, [[n10, 'card'], [s40, 'wheel'], [s41, 'night'], [increase, 'atm'], [but, 'learn'], [build, 'hammock'], [and2, 'shop'], [what, 'tower'], [s42, 'off']] as [number, string][])
  if (shot === 'card') return <Shot cam={{ x: 540, y: 960, z: 1 }}><NumberCard f={f} at={n10} n={10} /><Grade id="h10n" tint="#FFB070" tintO={0.04} vig={0.35} /></Shot>
  if (shot === 'wheel' || shot === 'off') {
    // # "wheel": you run on a giant hamster wheel in the office, a few coins drop out; on "not growing it" a little
    // # pot plant beside you droops · "off" (paycheck to paycheck): a PAYCHECK dangles on a stick ahead; you step off
    const isOff = shot === 'off'
    const a = isOff ? s42 : s40
    const turn = isOff ? (f - a) * 6 * (1 - clamp01((f - living) / 20)) : (f - a) * 8
    const hero = isOff ? P(lerp(540, 860, clamp01((f - living) / 30)), lerp(1290, 1440, clamp01((f - living) / 30)), 1.15) : P(540, 1290, 1.15)
    const pose = isOff ? act(f, [[s42, 'runA', 'worried', 'runB', 8], [living, 'walkA', 'smiling', 'walkB', 10], [paycheck, 'confident', 'smiling']]) : act(f, [[s40, 'runA', 'neutral', 'runB', 8], [not, 'runA', 'worried', 'runB', 8]])
    return <Shot cam={push(f, a, isOff ? end : s41, 540, 1000, 1.0, 1.06)}>
      <OfficeBack id={isOff ? 'h10h' : 'h10a'} />
      <Wheel x={540} y={1300} turn={turn} />
      {/* the dangling paycheck on a stick */}
      <g transform="translate(540 700)"><path d="M300 -400 L-20 -40" stroke="#8A5A3A" strokeWidth={10} /><path d="M-20 -40 V40" stroke={INK} strokeWidth={3} /><rect x={-90} y={40} width={140} height={80} rx={6} fill="#F4EEDC" stroke={INK} strokeWidth={4} /><text x={-20} y={94} textAnchor="middle" fill={GREEN} style={BB(32)}>PAYCHECK</text></g>
      {!isOff && Array.from({ length: 3 }, (_, k) => { const at = earning + k * 14, t = clamp01((f - at) / 14); return f >= at ? <Coin key={k} x={620 + k * 30} y={lerp(1100, 1300, t * t)} s={0.6} /> : null })}
      {/* the small pot plant: droops on "not growing it" */}
      {!isOff && <g transform={`translate(900 1300)`}><path d="M-40 0 L40 0 L50 -70 L-50 -70Z" fill={RED} stroke={INK} strokeWidth={4} /><path d={`M0 -70 Q${lerp(0, 40, pop(f, not, 14))} -140 ${lerp(0, 70, pop(f, not, 14))} ${lerp(-200, -110, pop(f, not, 14))}`} stroke="#4F9A5A" strokeWidth={8} fill="none" /><ellipse cx={lerp(0, 70, pop(f, not, 14))} cy={lerp(-200, -110, pop(f, not, 14))} rx={30} ry={16} fill={lerp(0, 1, pop(f, not, 14)) > 0.5 ? '#A8A050' : '#4FA86A'} stroke={INK} strokeWidth={3} /></g>}
      {!isOff && <Label x={900} y={1000} text="NOT GROWING" bg={RED} ink="#FFFFFF" o={pop(f, growing, 8)} s={0.6} />}
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <Grade id={isOff ? 'h10h-g' : 'h10a-g'} tint="#FFF0D0" tintO={0.04} vig={0.3} />
    </Shot>
  }
  if (shot === 'night') {
    // # "extra shifts and overtime": the office at night, the clock past eleven, you yawn over the keyboard
    return <Shot cam={push(f, s41, increase, 560, 1000, 1.05, 1.12)}>
      <OfficeBack id="h10b" night />
      <Clock x={380} y={320} h={11} m={lerp(10, 50, clamp01((f - s41) / 54))} />
      {/* stills gate 2026-12-20: dress the night wall — corkboard of sticky notes, a shelf of binders, the desk lamp's pool */}
      <rect x={240} y={440} width={300} height={220} rx={8} fill="#C8925A" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 9 }, (_, k) => <rect key={k} x={258 + (k % 3) * 92} y={456 + Math.floor(k / 3) * 66} width={70} height={52} fill={['#FFE27A', '#FF9AA8', '#9AE0C8'][k % 3]} stroke={INK} strokeWidth={2} transform={`rotate(${(k % 3) - 1} ${290 + (k % 3) * 92} ${480 + Math.floor(k / 3) * 66})`} />)}
      <rect x={240} y={720} width={340} height={14} fill="#6A4A2A" />{Array.from({ length: 8 }, (_, k) => <rect key={k} x={250 + k * 40} y={630 + (k % 2) * 10} width={34} height={90 - (k % 2) * 10} fill={['#3A6A9A', '#C8443A', '#4F9A5A', '#E8B04A'][k % 4]} stroke={INK} strokeWidth={2} />)}
      <circle cx={940} cy={980} r={260} fill="#FFE8A0" opacity={0.16} />
      <g transform="translate(960 1040)"><path d="M0 0 V-120 L-50 -170" stroke="#3A3E48" strokeWidth={8} fill="none" /><path d="M-90 -200 L-20 -160 L-60 -140Z" fill="#E8B04A" stroke={INK} strokeWidth={4} /></g>
      <g transform="translate(760 1300)"><rect x={-60} y={-200} width={120} height={20} rx={8} fill="#3A3E48" /><rect x={-50} y={-330} width={100} height={130} rx={14} fill="#4A5060" stroke={INK} strokeWidth={4} /><path d="M0 -180 V-40 M-50 0 L0 -40 L50 0" stroke="#3A3E48" strokeWidth={8} fill="none" /></g>
      <g transform="translate(1000 1300)"><path d="M-36 0 L36 0 L44 -80 L-44 -80Z" fill="#7A8896" stroke={INK} strokeWidth={4} />{[0, 1, 2].map((k) => <circle key={k} cx={-16 + k * 16} cy={-86} r={14} fill="#FFFDF4" stroke={INK} strokeWidth={2} />)}</g>
      <rect x={300} y={1040} width={720} height={30} rx={8} fill="#7A4A2A" stroke={INK} strokeWidth={5} />
      <g transform="translate(700 1040)"><rect x={-130} y={-200} width={260} height={170} rx={10} fill="#1E2430" stroke={INK} strokeWidth={5} /><rect x={-118} y={-188} width={236} height={146} fill="#5A9AD0" /><rect x={-20} y={-30} width={40} height={30} fill="#3A3E48" /><path d="M-200 0 L200 0" stroke="#FFFFFF" strokeWidth={2} /></g>
      <g transform="translate(470 1040)"><rect x={-30} y={-60} width={60} height={60} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={4} />{[0, 1].map((k) => <path key={k} d={`M${-10 + k * 16} -70 q-8 -20 0 -40`} stroke="#C8C8D0" strokeWidth={4} fill="none" />)}</g>
      {[0, 1, 2].map((k) => <rect key={k} x={880} y={1010 - k * 16} width={110} height={14} fill="#FFFDF4" stroke={INK} strokeWidth={3} />)}
      <Cast who="hero" pose={act(f, [[s41, 'typeSit', 'neutral'], [shifts, 'typeSit', 'worried'], [overtime, 'typeSit', 'worried']])} at={P(420, 1300, 1.2)} f={f} />
      <Label x={540} y={700} text="OVERTIME" bg={GOLD} o={pop(f, overtime, 8)} s={0.8} />
      <Grade id="h10b-g" tint="#8A9AFF" tintO={0.06} vig={0.42} />
    </Shot>
  }
  if (shot === 'atm') {
    // # "can increase your income": at the ATM your balance ticks up a little
    const k = pop(f, income, 14)
    return <Shot cam={push(f, increase, but, 540, 980, 1.05, 1.1)}>
      <Room id="h10c" wall={['#3A4A78', '#5A6A94']} floor={['#5A5A70', '#3E3E52']} floorY={1320}>
        {Array.from({ length: 24 }, (_, i) => <rect key={i} x={(i % 6) * 180 + 20} y={Math.floor(i / 6) * 120 + 140} width={150} height={60} rx={4} fill="#4A5A88" stroke={INK} strokeWidth={2} opacity={0.7} />)}
        <rect x={240} y={520} width={600} height={800} fill="#C8CCD8" stroke={INK} strokeWidth={6} />
        <rect x={260} y={540} width={560} height={90} fill="#2E8A7A" stroke={INK} strokeWidth={4} /><text x={540} y={604} textAnchor="middle" fill="#FFFFFF" style={BB(64)}>ATM</text>
      </Room>
      <g transform="translate(540 900)"><rect x={-200} y={-200} width={400} height={260} rx={14} fill="#1E2430" stroke={INK} strokeWidth={6} /><rect x={-180} y={-180} width={360} height={220} rx={8} fill="#F4F8FC" />
        <text y={-120} textAnchor="middle" fill={INK} style={BB(40)}>BALANCE</text>
        <text y={-30} textAnchor="middle" fill={GREEN} style={BB(80)}>{`$${Math.round(lerp(2100, 2350, k)).toLocaleString('en-US')}`}</text>
        <path d="M120 -60 L140 -90 L160 -60" stroke={GREEN} strokeWidth={8} fill="none" opacity={k} /></g>
      <g transform="translate(540 1120)"><rect x={-160} y={-20} width={320} height={160} rx={10} fill="#A8ACB8" stroke={INK} strokeWidth={5} />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-130 + (i % 4) * 66} y={4 + Math.floor(i / 4) * 44} width={54} height={34} rx={6} fill="#E8ECF4" stroke={INK} strokeWidth={3} />)}</g>
      <Label x={540} y={440} text="A LITTLE MORE" bg={GOLD} o={pop(f, income, 8)} s={0.75} />
      <Grade id="h10c-g" tint="#8AA0FF" tintO={0.05} vig={0.4} />
    </Shot>
  }
  if (shot === 'learn') {
    // # "learning how to save, invest": the library — you read at a desk; a SAVE book, then an INVEST book with a chart
    const hero = P(330, 1440, 1.25)
    const pose = act(f, [[but, 'read', 'thinking'], [save, 'read', 'smiling'], [invest, 'pointUp', 'smiling']])
    return <Shot cam={push(f, but, build, 560, 1000, 1.0, 1.06)}>
      <Room id="h10d" wall={['#8A5A3A', '#6A4228']} floor={['#7A4A2A', '#5A3420']}>
        {[0, 1, 2, 3].map((r) => <g key={r}><rect x={40} y={180 + r * 200} width={1000} height={16} fill="#4A2A18" />{Array.from({ length: 22 }, (_, b) => <rect key={b} x={50 + b * 45} y={180 + r * 200 - 120 - ((b * 7 + r) % 3) * 14} width={38} height={120 + ((b * 7 + r) % 3) * 14} fill={['#3A6A9A', '#C8443A', '#4F9A5A', '#E8B04A', '#6A4A8A', '#2E8A8A'][(b + r) % 6]} stroke={INK} strokeWidth={2} />)}</g>)}
      </Room>
      {/* reading desk with a green lamp */}
      <rect x={420} y={1080} width={600} height={30} rx={8} fill="#A8754A" stroke={INK} strokeWidth={5} />
      <rect x={460} y={1110} width={26} height={190} fill="#6A4228" /><rect x={960} y={1110} width={26} height={190} fill="#6A4228" />
      <g transform="translate(900 1080)"><path d="M-10 0 V-80 L-60 -120" stroke="#C8A040" strokeWidth={8} fill="none" /><path d="M-100 -150 L-20 -110 L-60 -90Z" fill="#2E8A4A" stroke={INK} strokeWidth={4} /><circle cx={-60} cy={-60} r={140} fill="#FFF0B0" opacity={0.18} /></g>
      {/* the books open on the desk */}
      {[{ at: save, t: 'SAVE', x: 600, c: GREEN }, { at: invest, t: 'INVEST', x: 780, c: '#3A8AC0' }].map((b, i) => { const k = spring(f, b.at, 10); return k > 0 ? <g key={i} transform={`translate(${b.x} 1070) scale(${k})`}><path d="M-90 0 L0 -20 L90 0 L90 -110 L0 -130 L-90 -110Z" fill="#FFFDF4" stroke={INK} strokeWidth={4} /><path d="M0 -20 V-130" stroke={INK} strokeWidth={3} /><rect x={-80} y={-170} width={160} height={40} rx={8} fill={b.c} stroke={INK} strokeWidth={3} /><text y={-140} textAnchor="middle" fill="#FFFFFF" style={BB(32)}>{b.t}</text>{i === 1 && <path d="M10 -40 L30 -60 L50 -50 L80 -100" stroke={GREEN} strokeWidth={6} fill="none" />}{i === 0 && <g><Coin x={-50} y={-70} s={0.5} /><Coin x={-30} y={-60} s={0.5} /></g>}</g> : null })}
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <Grade id="h10d-g" tint="#FFD08A" tintO={0.06} vig={0.36} />
    </Shot>
  }
  if (shot === 'hammock') {
    // # "build passive income": you nap in a hammock while your money tree and rental cottage drop coins into a basket
    return <Shot cam={push(f, build, and2, 540, 1000, 1.02, 1.08)}>
      <Room id="h10e" wall={['#8AD0F8', '#FFF4D8']} floor={['#7CC48A', '#5AA46A']} floorY={1320}>
        <circle cx={880} cy={220} r={80} fill="#FFF3B0" />
        <path d="M0 960 Q300 880 640 950 Q880 1000 1080 930 V1320 H0Z" fill="#9FD8A8" />
        <g transform="translate(860 1200)"><rect x={-120} y={-180} width={240} height={180} fill="#F4E2C8" stroke={INK} strokeWidth={5} /><path d="M-150 -176 L0 -290 L150 -176Z" fill="#C8604A" stroke={INK} strokeWidth={5} /><rect x={-26} y={-90} width={52} height={90} fill="#7A4A2A" stroke={INK} strokeWidth={4} /><Label x={0} y={-330} text="RENT" bg={GOLD} s={0.55} /></g>
      </Room>
      <Tree x={160} y={1330} s={1.1} coins={6} />
      <Tree x={620} y={1330} s={1.0} c="#3E8A56" />
      {/* hammock between the two trees */}
      <path d="M180 1020 Q400 1180 600 1030" stroke="#E8556A" strokeWidth={18} fill="none" />
      <path d="M180 1020 Q400 1140 600 1030" stroke="#FFFFFF" strokeWidth={4} fill="none" opacity={0.6} />
      <Cast who="hero" pose={{ ...act(f, [[build, 'relax', 'smiling']]) }} at={P(400, 1180, 0.95)} f={f} />
      {Array.from({ length: 6 }, (_, k) => { const a = passive + k * 5, t = clamp01((f - a) / 14); return f >= a ? <Coin key={k} x={k % 2 ? 160 - 40 + k * 10 : 860 - 60 + k * 14} y={lerp(k % 2 ? 1060 : 1000, 1290, t * t)} s={0.6} spin={t * 6} /> : null })}
      <g transform="translate(340 1320)"><path d="M-80 -60 H80 L64 0 H-64Z" fill="#C8904A" stroke={INK} strokeWidth={5} />{Array.from({ length: Math.min(6, Math.floor(clamp01((f - passive) / 30) * 6)) }, (_, k) => <Coin key={k} x={-40 + (k % 3) * 40} y={-70 - Math.floor(k / 3) * 22} s={0.55} />)}</g>
      <Label x={540} y={560} text="PASSIVE INCOME" bg={GREEN} ink="#FFFFFF" o={pop(f, passive, 8)} s={0.75} />
      <Grade id="h10e-g" tint="#FFE6A8" tintO={0.05} vig={0.26} />
    </Shot>
  }
  if (shot === 'shop') {
    // # "start a business": you roll up the shutter of your own little shop; the OPEN sign flips on
    const up = pop(f, business, 14)
    return <Shot cam={push(f, and2, what, 540, 1000, 1.04, 1.1)}>
      <Room id="h10f" wall={['#9AD0F0', '#FFF0D8']} floor={['#C8C4CC', '#A8A4AC']} floorY={1320}>
        {[[0, '#D8A27A'], [760, '#B8745A']].map(([x, cc], i) => <g key={i}><rect x={x as number} y={300} width={320} height={1020} fill={cc as string} stroke={INK} strokeWidth={4} />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={(x as number) + 40 + (k % 2) * 140} y={360 + Math.floor(k / 2) * 180} width={100} height={120} rx={4} fill="#BFE4FF" stroke={INK} strokeWidth={3} />)}</g>)}
        <rect x={300} y={380} width={480} height={940} fill="#FFF0D8" stroke={INK} strokeWidth={6} />
        <rect x={320} y={420} width={440} height={90} rx={10} fill={GOLD} stroke={INK} strokeWidth={5} /><text x={540} y={482} textAnchor="middle" fill={INK} style={BB(56)}>YOUR SHOP</text>
        {Array.from({ length: 6 }, (_, j) => <path key={j} d={`M${300 + j * 80} 530 h80 l-8 70 h-64Z`} fill={j % 2 ? '#FFFFFF' : '#2E8A7A'} stroke={INK} strokeWidth={4} />)}
      </Room>
      {/* inside: shelves with goods, revealed as the shutter rolls up */}
      <rect x={340} y={640} width={400} height={480} fill="#FFFDF4" stroke={INK} strokeWidth={4} />
      {[0, 1, 2].map((r) => <g key={r}><rect x={350} y={760 + r * 120} width={380} height={12} fill="#8A5A3A" />{[0, 1, 2, 3].map((k) => <rect key={k} x={370 + k * 92} y={700 + r * 120} width={60} height={60} rx={8} fill={['#E8556A', GOLD, '#3A8AC0', GREEN][(k + r) % 4]} stroke={INK} strokeWidth={3} />)}</g>)}
      <rect x={340} y={640} width={400} height={480 * (1 - up)} fill="#8A98A6" stroke={INK} strokeWidth={4} />
      {Array.from({ length: Math.ceil(12 * (1 - up)) }, (_, k) => <path key={k} d={`M340 ${660 + k * 40} H740`} stroke="#6A7886" strokeWidth={4} />)}
      <g transform={`translate(660 1180)`} opacity={pop(f, business + 10, 8)}><rect x={-70} y={-40} width={140} height={60} rx={10} fill={RED} stroke={INK} strokeWidth={4} /><text y={4} textAnchor="middle" fill="#FFFFFF" style={BB(44)}>OPEN</text></g>
      <Cast who="hero" pose={act(f, [[and2, 'reachUp', 'smiling'], [business + 10, 'taDa', 'smiling']])} at={P(240, 1440, 1.25)} f={f} />
      <Grade id="h10f-g" tint="#FFE6A8" tintO={0.05} vig={0.28} />
    </Shot>
  }
  // # tower: "what can help you build long-term wealth": gold coin stacks rise like a city skyline at sunrise; you on top
  const g = clamp01((f - what) / Math.max(1, s42 - what))
  const heights = [3, 5, 8, 12, 9, 6]
  return <Shot cam={push(f, what, s42, 540, 1000, 1.0, 1.06)}>
    <Room id="h10g" wall={['#FFB07A', '#FFF0C8']} floor={['#C8A070', '#A88050']} floorY={1320}>
      <circle cx={540} cy={880} r={220} fill="#FFE8A0" /><circle cx={540} cy={880} r={340} fill="#FFE8A0" opacity={0.3} />
      {Array.from({ length: 10 }, (_, k) => <path key={k} d={`M540 880 L${540 + Math.cos((k / 10) * Math.PI + Math.PI) * 900} ${880 + Math.sin((k / 10) * Math.PI + Math.PI) * 900}`} stroke="#FFF0B0" strokeWidth={20} opacity={0.3} />)}
      <path d="M0 1100 Q300 1020 600 1080 Q860 1130 1080 1060 V1320 H0Z" fill="#E8C890" />
    </Room>
    {heights.map((h, i) => { const n = Math.round(h * clamp01(g * 1.4 - i * 0.08)); return <g key={i} transform={`translate(${120 + i * 168} 1320)`}><Shadow x={0} y={4} rx={70} />{Array.from({ length: n }, (_, k) => <ellipse key={k} cx={(k % 2) * 6 - 3} cy={-14 - k * 26} rx={64} ry={16} fill={k % 2 ? GOLD : GOLD_D} stroke={INK} strokeWidth={3} />)}</g> })}
    {/* you, standing on the tallest stack once it's built */}
    {(() => { const top = 1320 - 14 - Math.round(12 * clamp01(g * 1.4 - 3 * 0.08)) * 26 - 10; return <Cast who="hero" pose={act(f, [[what, 'pointUp', 'smiling'], [longterm, 'celebrate', 'smiling']])} at={P(624, top, 0.9)} f={f} /> })()}
    <Label x={540} y={360} text="LONG-TERM WEALTH" bg={GOLD} o={pop(f, wealth - 6, 8)} s={0.8} />
    <Grade id="h10g-g" tint="#FFD08A" tintO={0.06} vig={0.26} />
  </Shot>
}

// ============================================================ ENDING (s43–s45)
const HEnd: React.FC<PieceProps> = ({ f, c }) => {
  const s43 = c('s43'), smarter = c('s43:smarter'), real = c('s43:real'), s44 = c('s44'), s45 = c('s45'), everything = c('s45:everything'), finance = c('s45:finance'), investing = c('s45:investing'), passive = c('s45:passive'), and3 = c('s45:and'), more = c('s45:more')
  const shot = cut(f, [[s43, 'sunrise'], [s44, 'wave'], [s45, 'class'], [investing, 'board'], [and3, 'final']] as [number, string][])
  if (shot === 'sunrise' || shot === 'final') {
    // # the sunrise wealth room from the hook: you stand by the money tree, free of the chains
    const a = shot === 'final' ? and3 : s43
    return <Shot cam={push(f, a, shot === 'final' ? a + 60 : s44, 540, 980, shot === 'final' ? 1.0 : 1.03, shot === 'final' ? 1.04 : 1.08)}>
      <Room id={shot === 'final' ? 'he5' : 'he1'} wall={['#FFF0D0', '#FFDDA8']} floor={['#E8B880', '#C88A50']}>
        <Window x={560} y={180} w={440} h={560} sky={['#8FC8E8', '#FFB870']} id={shot === 'final' ? 'he5-sky' : 'he1-sky'} />
        {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M780 460 L${200 + k * 60} 1300`} stroke="#FFE8A0" strokeWidth={34} opacity={0.18} />)}
        <rect x={60} y={300} width={200} height={140} fill="#FFFDF4" stroke="#B8802A" strokeWidth={10} /><path d="M90 410 L140 370 L180 390 L230 330" stroke={GREEN} strokeWidth={8} fill="none" />
        <rect x={60} y={560} width={260} height={740} fill="#A8754A" stroke={INK} strokeWidth={5} />
        {[0, 1, 2, 3].map((r) => <g key={r}><rect x={70} y={720 + r * 150} width={240} height={10} fill="#6A4228" />{Array.from({ length: 7 }, (_, b) => <rect key={b} x={80 + b * 32} y={620 + r * 150 + (b % 3) * 8} width={26} height={100 - (b % 3) * 8} fill={['#3A6A9A', '#C8443A', '#4F9A5A', '#E8B04A'][(b + r) % 4]} stroke={INK} strokeWidth={2} />)}</g>)}
      </Room>
      <Plant x={1000} y={1300} s={0.9} />
      <Tree x={820} y={1310} s={1.2} coins={shot === 'final' ? 8 : Math.min(8, Math.floor(clamp01((f - smarter) / 50) * 8))} />
      <Cast who="hero" pose={act(f, shot === 'final' ? [[and3, 'celebrate', 'smiling']] : [[s43, 'think', 'thinking'], [smarter, 'pointUp', 'smiling'], [real, 'confident', 'smug']])} at={P(500, 1440, 1.3)} f={f} />
      {[0, 1, 2].map((i) => <Sparkle key={i} x={700 + i * 120} y={880 - (i % 2) * 60} s={0.8} o={pop(f, (shot === 'final' ? and3 : real) + i * 3, 6)} />)}
      <Grade id={shot === 'final' ? 'he5-g' : 'he1-g'} tint="#FFD38A" tintO={0.05} vig={0.26} />
    </Shot>
  }
  if (shot === 'wave') {
    // # "follow": you wave to the viewer on a sunny balcony over the city (no on-screen CTA text)
    return <Shot cam={push(f, s44, s45, 540, 1000, 1.06, 1.12)}>
      <Room id="he2" wall={['#7CC8F8', '#E8F6FF']} floor={['#E8DCC8', '#C8B898']} floorY={1300}>
        {Array.from({ length: 9 }, (_, k) => { const h = 300 + ((k * 137) % 380); return <g key={k}><rect x={k * 124} y={1100 - h} width={110} height={h + 200} fill={['#8AA8D0', '#A8C0E0', '#7A98C8'][k % 3]} stroke={INK} strokeWidth={3} />{Array.from({ length: 8 }, (_, j) => <rect key={j} x={k * 124 + 16 + (j % 2) * 46} y={1120 - h + Math.floor(j / 2) * 70} width={30} height={40} fill="#E8F4FF" />)}</g> })}
        <circle cx={880} cy={220} r={80} fill="#FFF3B0" />
      </Room>
      {/* balcony railing + plants */}
      <rect x={0} y={1180} width={1080} height={20} fill="#FFFFFF" stroke={INK} strokeWidth={4} />{Array.from({ length: 24 }, (_, k) => <rect key={k} x={k * 46} y={1200} width={10} height={100} fill="#FFFFFF" stroke={INK} strokeWidth={2} />)}
      <Plant x={140} y={1300} s={1.0} /><Plant x={960} y={1300} s={0.9} />
      <Cast who="hero" pose={act(f, [[s44, 'waveA', 'smiling', 'waveB', 10]])} at={P(540, 1440, 1.35)} f={f} />
      <Grade id="he2-g" tint="#FFF0C8" tintO={0.04} vig={0.24} />
    </Shot>
  }
  if (shot === 'class') {
    // # "we'll teach you everything … finance": you at a chalkboard, drawing a coin, a jar and a piggy bank
    return <Shot cam={push(f, s45, investing, 560, 1000, 1.02, 1.08)}>
      <Room id="he3" wall={['#E8DCC0', '#D4C4A0']} floor={['#A8805A', '#86603E']}>
        <rect x={120} y={220} width={840} height={520} rx={10} fill="#2E4A3E" stroke="#8A5A3A" strokeWidth={18} />
        <rect x={120} y={740} width={840} height={20} fill="#8A5A3A" />
        {/* chalk drawings appear on "everything" and "finance" */}
        <g opacity={pop(f, everything, 8)} stroke="#F4F1E6" strokeWidth={6} fill="none"><circle cx={300} cy={430} r={70} /><path d="M300 390 V470 M280 405 Q300 390 320 405 Q300 430 280 445 Q300 470 320 455" /></g>
        <g opacity={pop(f, finance, 8)} stroke="#F4F1E6" strokeWidth={6} fill="none"><path d="M480 360 h120 v160 h-120z M480 400 h120" /><path d="M700 470 q60 -80 140 0 q-10 50 -70 50 q-60 0 -70 -50z M840 470 l20 -10" /></g>
        <Window x={980} y={240} w={80} h={300} sky={['#9AD0F0', '#FFE8C0']} id="he3-sky" />
      </Room>
      {[0, 1, 2].map((k) => <g key={k} transform={`translate(${300 + k * 260} 1300)`}><rect x={-90} y={-110} width={180} height={20} rx={6} fill="#C8904A" stroke={INK} strokeWidth={4} /><rect x={-80} y={-90} width={14} height={90} fill="#8A5A3A" /><rect x={66} y={-90} width={14} height={90} fill="#8A5A3A" /></g>)}
      <Cast who="hero" pose={act(f, [[s45, 'explain', 'smiling'], [finance, 'point', 'smiling']])} at={P(820, 1440, 1.25)} f={f} flip />
      <Grade id="he3-g" tint="#FFE6A8" tintO={0.05} vig={0.3} />
    </Shot>
  }
  // # board: "investing, passive incomes": close on the board, a chart line climbs and a little money tree is chalked
  return <Shot cam={push(f, investing, and3, 540, 760, 1.18, 1.26)}>
    <Room id="he4" wall={['#E8DCC0', '#D4C4A0']} floor={['#A8805A', '#86603E']}>
      <rect x={120} y={220} width={840} height={520} rx={10} fill="#2E4A3E" stroke="#8A5A3A" strokeWidth={18} />
      <g stroke="#F4F1E6" strokeWidth={6} fill="none"><path d="M200 680 V300 M200 680 H600" />
        <path d={`M220 640 ${[[300, 600], [380, 620], [460, 520], [540, 400]].slice(0, 1 + Math.floor(pop(f, investing, 20) * 4)).map(([x, y]) => `L${x} ${y}`).join(' ')}`} stroke={GOLD} strokeWidth={8} /></g>
      <text x={540} y={290} textAnchor="middle" fill="#F4F1E6" style={BB(54)} opacity={0.9}>MONEY 101</text>
      <g stroke="#F4F1E6" strokeWidth={5} fill="none" opacity={0.75}>{[0, 1, 2, 3].map((k) => <ellipse key={k} cx={680} cy={670 - k * 18} rx={40} ry={10} />)}<path d="M640 650 V610 M720 650 V610" /></g>
      {[0, 1, 2].map((k) => <rect key={k} x={300 + k * 200} y={746} width={60} height={10} rx={4} fill={['#FFFFFF', '#FFE27A', '#FF9AA8'][k]} />)}
      <rect x={820} y={736} width={90} height={22} rx={4} fill="#5A3A2A" stroke={INK} strokeWidth={3} />
      {[0, 1].map((k) => <g key={k} transform={`translate(${200 + k * 680} 980)`}><rect x={-80} y={-60} width={160} height={110} fill="#FFFDF4" stroke="#B8802A" strokeWidth={8} /><circle cx={k ? 0 : -20} cy={-10} r={26} fill={k ? GREEN : GOLD} stroke={INK} strokeWidth={3} /></g>)}
      <g opacity={pop(f, passive, 8)} stroke="#F4F1E6" strokeWidth={6} fill="none"><path d="M780 680 V520" /><circle cx={780} cy={470} r={70} /><circle cx={750} cy={460} r={10} /><circle cx={800} cy={490} r={10} /><circle cx={790} cy={440} r={10} /></g>
    </Room>
    {[0, 1, 2].map((k) => <g key={k} transform={`translate(${220 + k * 320} 1300)`}><rect x={-110} y={-130} width={220} height={22} rx={6} fill="#C8904A" stroke={INK} strokeWidth={4} /><rect x={-96} y={-108} width={16} height={108} fill="#8A5A3A" /><rect x={80} y={-108} width={16} height={108} fill="#8A5A3A" /><rect x={-40} y={-160} width={80} height={30} rx={4} fill={['#3A6A9A', '#C8443A', '#4F9A5A'][k]} stroke={INK} strokeWidth={3} /></g>)}
    <Plant x={1000} y={1300} s={0.9} />
    {/* stills gate 2026-12-20: fill the wall — pennant string, a row of posters, and you pointing at the chart */}
    <path d="M0 150 Q540 230 1080 150" stroke={INK} strokeWidth={3} fill="none" />
    {Array.from({ length: 11 }, (_, k) => { const x = 50 + k * 98, y = 150 + 80 * (1 - Math.pow((x - 540) / 540, 2)) * 0.95; return <path key={k} d={`M${x - 26} ${y} L${x + 26} ${y} L${x} ${y + 46}Z`} fill={['#E8556A', GOLD, '#3A8AC0', GREEN][k % 4]} stroke={INK} strokeWidth={2} /> })}
    {[0, 1, 2].map((k) => <g key={k} transform={`translate(${340 + k * 200} 1080)`}><rect x={-70} y={-80} width={140} height={120} rx={6} fill={['#FFE8C0', '#D8F0E0', '#DDE8FF'][k]} stroke={INK} strokeWidth={4} />{k === 0 && <Coin x={0} y={-20} s={0.8} />}{k === 1 && <path d="M-40 10 L-10 -20 L10 0 L40 -50" stroke={GREEN} strokeWidth={8} fill="none" />}{k === 2 && <path d="M-30 20 V-20 L0 -50 L30 -20 V20Z" fill="#E8B04A" stroke={INK} strokeWidth={4} />}</g>)}
    <Cast who="hero" pose={act(f, [[investing, 'point', 'smiling'], [passive, 'pointUp', 'smiling']])} at={P(860, 1440, 1.2)} f={f} flip />
    <Grade id="he4-g" tint="#FFE6A8" tintO={0.05} vig={0.3} />
  </Shot>
}

export const HABITS_D = [
  makePiece('hb-h9', 'Habit 9 (spending before saving): NUMBER 9; mall on payday — PAY cash flies into the shops, bags pile up, the SAVE jar stays empty; kitchen — hands labelled RENT, FOOD, FUN, BILLS grab the PAYCHECK pizza slices; the empty box and the SAVE jar at $0; an empty FUTURE HOME plot with NO BRICKS YET; pay yourself first — you take the first slice into the SAVE jar; at your desk the pay arrives and SAVE 20% slides into the piggy bank before the bills',
    { canvas: 'tall', mood: 'light', Component: H9,
      beats: [...beat('s32', ['']), ...beat('s33', ['', 'before', 'save']), ...beat('s34', ['', 'whatever', 'left', 'after', 'spending']), ...beat('s35', ['', 'problem']), ...beat('s36', ['', 'nothing', 'use', 'wealth']), ...beat('s37', ['', 'first']), ...beat('s38', ['', 'portion', 'income', 'before', 'anything'])],
      scenes: [S('s32', 'number nine', ['hallway', 'chain', 'weight nine']), S('s33', 'shopping mall', ['skylight', 'shopfronts', 'sale banners', 'plant', 'pay envelope', 'shopping bags', 'save jar']),
        S('s34', 'kitchen table', ['window', 'cabinets', 'hanging pans', 'counter', 'kettle', 'table', 'pizza', 'hands', 'save jar']),
        S('s35', 'empty pizza box', ['window', 'cabinets', 'table', 'pizza box', 'crumbs', 'save jar']),
        S('s36:use', 'empty building plot', ['clouds', 'houses either side', 'fence posts', 'rope', 'weeds', 'future home sign']),
        S('s37', 'kitchen table', ['window', 'cabinets', 'hanging pans', 'table', 'pizza', 'save jar']),
        S('s38', 'home office desk', ['window', 'certificate', 'filing cabinet', 'desk', 'laptop', 'piggy bank', 'bills tray'])],
      sfx: [] }),
  makePiece('hb-h10', 'Habit 10 (earning, not growing): NUMBER 10; office — you run on a giant hamster wheel, a few coins drop, a pot plant droops (NOT GROWING); the office at night — clock past eleven, OVERTIME; at the ATM the balance ticks up a little; the library — SAVE and INVEST books; hammock nap while a money tree and a RENT cottage drop coins (PASSIVE INCOME); you roll up the shutter of YOUR SHOP, OPEN; gold coin stacks rise at sunrise, you on top (LONG-TERM WEALTH); back on the wheel you step off, leaving the dangling PAYCHECK',
    { canvas: 'tall', mood: 'light', Component: H10,
      beats: [...beat('s39', ['']), ...beat('s40', ['', 'earning', 'not', 'growing']), ...beat('s41', ['', 'shifts', 'overtime', 'increase', 'income', 'but', 'save', 'invest', 'build', 'passive', 'and#2', 'business', 'what', 'help', 'wealth']), ...beat('s42', ['', 'living', 'paycheck'])],
      scenes: [S('s39', 'number ten', ['hallway', 'chain', 'weight ten']), S('s40', 'office hamster wheel', ['window', 'certificate', 'filing cabinet', 'hamster wheel', 'paycheck on a stick', 'pot plant', 'coins']),
        S('s41', 'office at night', ['night window', 'clock', 'desk', 'monitor', 'mug', 'papers']),
        S('s41:increase', 'ATM', ['building windows', 'ATM', 'screen', 'keypad']),
        S('s41:but', 'library', ['bookshelves', 'reading desk', 'green lamp', 'save book', 'invest book']),
        S('s41:build', 'hammock garden', ['sun', 'hills', 'money tree', 'tree', 'hammock', 'rent cottage', 'coin basket']),
        S('s41:and#2', 'your shop', ['buildings', 'shop sign', 'awning', 'shelves', 'goods', 'shutter', 'open sign']),
        S('s41:what', 'coin skyline at sunrise', ['sun', 'rays', 'hills', 'coin stacks']),
        S('s42', 'office hamster wheel', ['window', 'certificate', 'filing cabinet', 'hamster wheel', 'paycheck on a stick'])],
      sfx: [] }),
  makePiece('hb-end', 'Ending: the sunrise wealth room — you by the money tree; a sunny balcony over the city, you wave; a classroom chalkboard with a coin, a jar and a piggy bank; close on the board — a gold chart line climbs and a money tree is chalked; back to the wealth room, you celebrate',
    { canvas: 'tall', mood: 'light', Component: HEnd,
      beats: [...beat('s43', ['', 'smarter', 'real']), ...beat('s44', ['']), ...beat('s45', ['', 'everything', 'finance', 'investing', 'passive', 'and'])],
      scenes: [S('s43', 'sunrise wealth room', ['sunrise window', 'rays', 'plants', 'money tree', 'coins']), S('s44', 'balcony over the city', ['sky', 'sun', 'city towers', 'railing', 'plants']),
        S('s45', 'classroom', ['chalkboard', 'chalk drawings', 'desks', 'window']), S('s45:investing', 'chalkboard close-up', ['chalkboard', 'chart', 'chalk money tree', 'frame']),
        S('s45:and', 'sunrise wealth room', ['sunrise window', 'rays', 'plants', 'money tree', 'coins'])],
      sfx: [] }),
]
