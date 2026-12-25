// ---------------------------------------------------------------- s37–s41: what stays (1) — THE CUSTOMERS, A NIGHT BUILD YARD.
// A vast construction yard at blue hour: far AI data-centre blocks rising under tower cranes with blinking red lights,
// floodlights, a gravel yard. Nvidia's warehouse glows green at left; a queue of buyers (hard hats and suits) waits.
// A) The customers light up. Crates shoot out of the warehouse hatch onto a forklift while the roof counter rolls to
//    $96 BILLION (3 months to July).
// B) The shelves inside go bare, a SOLD OUT sign flips on, and the queue still stretches on — hands raised for more.
// C) The cranes lift chips into the rising data centres, which grow floor by floor (the race). Over the warehouse
//    door the BOSS nameplate swings off and a blank one swings in — the queue doesn't move.
// D) The buyers check their watches and stay; one turns to leave, thinks, and steps back into line.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Label, Person, win, type Beat } from '../aimoney/common'
import { Chip, GOLD, GREEN, GREEND, INK, RED, WHITE, CREAM, TXT } from './kit'
import { SignPanel } from './props'

const K = {
  first37: 's37:first', stays37: 's37:stays', customers: 's37:customers',
  three38: 's38:three', months: 's38:months', july: 's38:july', sold: 's38:sold', ninetysix: 's38:ninetysix', billion: 's38:billion', products: 's38:products',
  short: 's39:short', supply: 's39:supply', buyers39: 's39:buyers', wanted: 's39:wanted', more39: 's39:more', make: 's39:make',
  buyers40: 's40:buyers', racing: 's40:racing', build: 's40:build', data: 's40:data', change40: 's40:change', boss40: 's40:boss', need: 's40:need',
  waiting: 's41:waiting', line: 's41:line', new41: 's41:new', boss41: 's41:boss', little: 's41:little', reason: 's41:reason', walk: 's41:walk',
}
type Key = keyof typeof K

// # the yard: blue-hour sky, far data centres (grow 0..1 adds floors), cranes (lift 0..1 swings a chip up), floodlights
const Yard: React.FC<{ f: number; grow: number; lift: number }> = ({ f, grow, lift }) => (
  <g>
    <defs><linearGradient id="jxy-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0B1A3A" /><stop offset="70%" stopColor="#2A4A7A" /><stop offset="100%" stopColor="#5A7AA0" /></linearGradient></defs>
    <rect width={1920} height={1080} fill="url(#jxy-sky)" />
    {Array.from({ length: 20 }, (_, i) => <circle key={i} cx={(i * 197) % 1920} cy={30 + ((i * 61) % 200)} r={1.8} fill={WHITE} opacity={0.5} />)}
    {/* # data centres: long low blocks with rows of lit server windows; extra floors grow in */}
    {[[880, 3], [1220, 4], [1560, 3]].map(([x, base], k) => { const floors = base + Math.round(3 * grow * (1 + k * 0.2))
      return <g key={k}>{Array.from({ length: floors }, (_, r) => <g key={r} opacity={r < base ? 1 : on(grow * 60, (r - base) * 12, 10)}>
        <rect x={x - 150} y={720 - (r + 1) * 46} width={300} height={44} fill={r % 2 ? '#2A3A5A' : '#24324E'} stroke={INK} strokeWidth={3} />
        {Array.from({ length: 9 }, (_, w) => <rect key={w} x={x - 136 + w * 32} y={720 - (r + 1) * 46 + 14} width={20} height={14} fill={w % 3 ? '#7FD0FF' : GREEN} opacity={0.35 + 0.35 * Math.sin(f / 12 + w + r)} />)}
      </g>)}<rect x={x - 160} y={720 - floors * 46 - 10} width={320} height={10} fill="#1A2440" /></g> })}
    {/* # tower cranes with a hanging chip */}
    {[1050, 1420].map((x, k) => { const sw = Math.sin(f / 40 + k) * 0.03 + lift * 0.1
      return <g key={x}>
        <path d={`M${x} 720 L${x} 170`} stroke="#E8B54A" strokeWidth={14} /><path d={`M${x - 8} 720 L${x + 8} 170 M${x + 8} 720 L${x - 8} 170`} stroke="#B88A2A" strokeWidth={3} />
        <g transform={`rotate(${sw * 57} ${x} 180)`}><path d={`M${x - 120} 180 L${x + 300} 180`} stroke="#E8B54A" strokeWidth={14} /><rect x={x - 150} y={170} width={50} height={40} fill="#4A4A5A" />
          <path d={`M${x + 220} 186 L${x + 220} ${lerp(560, 300, lift)}`} stroke="#C9C9D0" strokeWidth={3} />
          <g transform={`translate(${x + 220} ${lerp(590, 330, lift)}) scale(0.22)`}><Chip x={0} y={0} glow={1} /></g></g>
        <circle cx={x} cy={162} r={9} fill={RED} opacity={0.4 + 0.6 * (Math.floor(f / 15 + k) % 2)} />
      </g> })}
    {/* # gravel yard + floodlight pools */}
    <path d="M0 720 L1920 720 L1920 1080 L0 1080 Z" fill="#3A4250" />
    <rect x={0} y={716} width={1920} height={6} fill="#5A6A80" />
    {Array.from({ length: 60 }, (_, i) => <circle key={i} cx={(i * 131) % 1920} cy={740 + ((i * 47) % 330)} r={3} fill="#5A6270" />)}
    <ellipse cx={1100} cy={1010} rx={620} ry={70} fill={WHITE} opacity={0.06} />
  </g>
)

// # Nvidia's warehouse: green-lit hall, open door with chip shelves (stock 0..1), hatch, roof counter, boss nameplate
const Warehouse: React.FC<{ f: number; stock: number; count: number; soldOut: number; swap: number }> = ({ f, stock, count, soldOut, swap }) => (
  <g>
    <rect x={70} y={380} width={640} height={540} fill="#1E2A26" stroke={INK} strokeWidth={6} />
    <path d="M50 390 L390 280 L730 390 Z" fill="#26352F" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${110 + k * 76} 400 L${110 + k * 76} 900`} stroke="#16201C" strokeWidth={4} />)}
    <rect x={70} y={380} width={640} height={540} fill={GREEN} opacity={0.06} />
    {/* # roof counter */}
    <g transform="translate(390 330)"><rect x={-230} y={-50} width={460} height={100} rx={14} fill="#0A100E" stroke={GREEN} strokeWidth={5} />
      <text x={0} y={22} textAnchor="middle" fill={GREEN} style={TXT(76, 3)}>{`$${Math.round(count)} BILLION`}</text></g>
    <Label x={390} y={420} text="3 MONTHS TO JULY" size={30} font="Bebas Neue" color={CREAM} />
    {/* # the open door: shelves of chips (they empty out as stock drops) */}
    <rect x={200} y={560} width={300} height={360} fill="#0C1412" stroke={INK} strokeWidth={6} />
    <rect x={200} y={560} width={300} height={360} fill={GREEN} opacity={0.12} />
    {[640, 740, 840].map((y, r) => <g key={y}><rect x={214} y={y + 40} width={272} height={10} fill="#5A6A60" />
      {Array.from({ length: 4 }, (_, k) => (r * 4 + k) / 12 < stock ? <g key={k} transform={`translate(${250 + k * 66} ${y + 14}) scale(0.2)`}><Chip x={0} y={0} glow={0.8} /></g> : null)}</g>)}
    {soldOut > 0 && <g opacity={soldOut} transform="translate(350 600) rotate(-6)"><rect x={-120} y={-34} width={240} height={68} rx={10} fill={RED} stroke={INK} strokeWidth={5} /><text y={16} textAnchor="middle" fill={WHITE} style={TXT(50, 3)}>SOLD OUT</text></g>}
    {/* # the hatch where crates come out */}
    <rect x={560} y={640} width={120} height={100} fill="#0C1412" stroke={INK} strokeWidth={5} />
    {/* # the boss nameplate over the door: the old one swings off, a blank one swings in */}
    <g transform={`translate(350 ${520}) rotate(${lerp(0, 70, Math.min(1, swap * 2))} -90 0)`} opacity={1 - Math.min(1, Math.max(0, swap * 2 - 0.6))}>
      <rect x={-90} y={-24} width={180} height={48} rx={6} fill={GOLD} stroke={INK} strokeWidth={4} /><text y={14} textAnchor="middle" fill={INK} style={TXT(34)}>BOSS</text></g>
    {swap > 0.5 && <g transform={`translate(350 520) rotate(${lerp(-60, 0, Math.min(1, (swap - 0.5) * 2))} 90 0)`}><rect x={-90} y={-24} width={180} height={48} rx={6} fill={CREAM} stroke={INK} strokeWidth={4} /><text y={14} textAnchor="middle" fill={RED} style={TXT(38)}>?</text></g>}
  </g>
)

const Yard1: React.FC<PieceProps> = ({ f, c, from }) => {
  const q = Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<Key, number>
  const count = 96 * span(f, q.sold, q.billion + 6)
  const stock = 1 - span(f, q.sold, q.short + 10)
  const soldOut = on(f, q.short, 8)
  const grow = span(f, q.racing, q.need), lift = on(f, q.build, 30)
  const swap = span(f, q.change40, q.boss40 + 16)
  // # the queue: five buyers; hands up on "more", watches on "waiting", one steps away and back on "walk"
  const who = ['worker', 'buyer', 'investor', 'worker', 'buyer']
  const queue = who.map((w, k) => {
    const beats: Beat[] = [[from, 'idle', 'neutral'], [q.customers, 'idle', 'smiling'], [q.more39 + k * 2, 'reachUp', 'smiling'], [q.make + 10, 'idle', 'neutral'],
      [q.boss40, 'idle', 'neutral'], [q.waiting + k * 3, 'armsCrossed', 'neutral'], [q.walk, k === 4 ? 'think' : 'confident', k === 4 ? 'thinking' : 'smiling']]
    const out = k === 4 ? Math.sin(Math.PI * span(f, q.little - 6, q.walk + 20)) : 0
    return { w, beats, x: 860 + k * 125 + 120 * out, flip: k === 4 && out > 0.05 }
  })
  const lit = on(f, q.customers, 10)
  return (
    <g>
      <Yard f={f} grow={grow} lift={lift} />
      <Warehouse f={f} stock={stock} count={count} soldOut={soldOut} swap={swap} />
      {/* # crates flying out of the hatch onto a forklift pile */}
      {[0, 1, 2, 3, 4].map((k) => { const t0 = q.sold + k * 8, t = span(f, t0, t0 + 14)
        return t > 0 && f < q.short + 30 ? <g key={k} opacity={on(f, t0, 4)} transform={`translate(${lerp(620, 760 + (k % 3) * 20, t)} ${lerp(690, 900 - Math.floor(k / 3) * 56, t) - 80 * Math.sin(Math.PI * t)})`}>
          <rect x={-40} y={-50} width={80} height={50} rx={6} fill="#C9A060" stroke={INK} strokeWidth={4} /><g transform="translate(0 -25) scale(0.16)"><Chip x={0} y={0} glow={1} /></g></g> : null })}
      {/* # spotlight on the waiting customers */}
      <ellipse cx={1160} cy={1010} rx={460} ry={60} fill={GOLD} opacity={0.18 * lit} />
      {queue.map((p, k) => <Person key={k} f={f} who={p.w} beats={p.beats} x={p.x} y={1030} s={0.6} flip={p.flip} />)}
      <g opacity={lit}><Label x={1160} y={1066} text="THE CUSTOMERS" size={36} font="Bebas Neue" color={GOLD} /></g>
      <SignPanel o={on(f, from - 6, 8)} />
      <Headline f={f} y={124} lines={[[from, 'WHAT STAYS #1: THE CUSTOMERS', WHITE, 88], [q.sold, '$96 BILLION IN 3 MONTHS', GREEN, 92], [q.short, 'AND STILL SOLD OUT', RED, 96],
        [q.racing, 'EVERYONE’S RACING TO BUILD AI', WHITE, 88], [q.waiting, 'THE LINE DOESN’T LEAVE', GOLD, 92]]} />
    </g>
  )
}

export const JX_YARD = makePiece('jx-yard', 'What stays (1), the customers, in a blue-hour construction yard where far AI data-centre blocks rise floor by floor under tower cranes with blinking red lights: Nvidia\'s green-lit warehouse shoots chip crates out of its hatch onto a pile while its roof counter rolls to $96 BILLION (3 months to July), the chip shelves inside go bare and a red SOLD OUT sign flips on, five buyers in hard hats and suits wait in a spotlit queue labelled THE CUSTOMERS and reach up for more, the cranes lift chips into the growing data centres, the BOSS nameplate over the door swings off and a blank ? plate swings in while the queue stays, the buyers cross their arms and wait, and one starts to step away, thinks, and steps back in.', {
  mood: 'dark', Component: Yard1, beats: Object.values(K),
  sfx: [['s38:sold', 'whoosh', 0.15], ['s38:billion', 'cash', 0.2], ['s39:short', 'thump', 0.2], ['s40:build', 'riser', 0.15], ['s40:boss', 'click', 0.2], ['s41:walk', 'softpop', 0.15]] })
