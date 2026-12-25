// ============================================================
// SHORT — "Why Hotel Minibars Cost So Much" (2026-11-18)
// Own world: a hotel room at night — deep navy walls, warm walnut wood,
// a soft bedside lamp; the hero object is the minibar fridge, glowing
// when its door opens.
// Visual hook (r100/r110): frame 0 = the minibar door swings open and
// light spills out; on "8" a giant $8 tag drops onto one tiny soda can.
// Story (r118): what a minibar needs (a housekeeper with a clipboard
// walks a corridor of doors, one fridge per room, ×hundreds) → $8 soda /
// $9 beer → sensors (lift = charged, even if just moved) → convenience
// (bed ↔ far-away shop; Hong Kong Hilton 1970s: drinks in the room →
// +500%) → twist: barely profitable (Marriott boss quote; −28% 2007–12;
// 0.4% of food & drink in 2017) → chains remove them → payoff.
// Sourced: Tedium 2018 (prices, overhead, sensors, CBRE, PKF, Marriott,
// Hilton HK); Hotel Management Network (removals).
// House rules: no zoom, nothing covering anything, characters ≥ 0.75,
// short labels, safe area x 60–940, y 220–1270.
// ============================================================
import React from 'react'
import { lerp, on, pop, Vignette } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { TallStage, W, H } from '../shorts/tall'
import { Flash, Headline, Person, Sky, win } from '../shorts/hooks1117'
import { Label } from '../charts'

const CX = 500
const N0 = '#1D2A4A', N1 = '#0B1020', WOOD = '#7A4E2D', WOOD2 = '#5A3820', GOLD = '#E8B954', CREAM = '#FFF4DC', WHITE = '#FFFFFF', RED = '#E5484D', BLUE = '#4FA3E0', GREEN = '#3CD68A'

// ------------------------------------------------------------ the world
// # the minibar: a walnut cabinet with a small fridge; door 0..1 open; items = how many bottles shown
const Fridge: React.FC<{ x: number; y: number; s?: number; door: number; f: number; items?: number; sensor?: number; o?: number }> = ({ x, y, s = 1, door, f, items = 6, sensor = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-200} y={-300} width={400} height={340} rx={14} fill={WOOD} stroke={WOOD2} strokeWidth={8} />
    <rect x={-170} y={-270} width={340} height={280} rx={8} fill="#F3F7FA" />
    <circle cx={0} cy={-130} r={220} fill={CREAM} opacity={0.18 * door} />
    {[0, 1].map((r) => <rect key={r} x={-170} y={-150 + r * 120} width={340} height={6} fill="#C8D3DC" />)}
    {Array.from({ length: items }, (_, k) => {
      const row = Math.floor(k / 3), col = k % 3, cx = -110 + col * 110, cy = -165 + row * 120
      const kind = k % 3
      return <g key={k} transform={`translate(${cx} ${cy})`}>
        {kind === 0 && <g><rect x={-22} y={-60} width={44} height={70} rx={8} fill={RED} /><rect x={-22} y={-40} width={44} height={14} fill={WHITE} opacity={0.8} /></g>}
        {kind === 1 && <g><rect x={-14} y={-90} width={28} height={30} fill="#6B4A1A" /><rect x={-22} y={-62} width={44} height={72} rx={10} fill="#8A5A1A" /><rect x={-22} y={-40} width={44} height={18} fill={GOLD} /></g>}
        {kind === 2 && <g><rect x={-20} y={-70} width={40} height={80} rx={12} fill={BLUE} opacity={0.75} /><rect x={-10} y={-82} width={20} height={14} fill={WHITE} /></g>}
        {sensor > 0 && <rect x={-30} y={10} width={60} height={8} rx={3} fill={GREEN} opacity={0.4 + 0.6 * sensor * Math.abs(Math.sin(f / 4 + k))} />}
      </g>
    })}
    {/* # the door swings open to the left */}
    <g transform={`translate(-170 0) scale(${lerp(1, -0.25, door)} 1) translate(170 0)`}><rect x={-170} y={-270} width={340} height={280} rx={8} fill={WOOD2} stroke={GOLD} strokeWidth={4} /><circle cx={140} cy={-130} r={10} fill={GOLD} /></g>
  </g>
)
const PriceTag: React.FC<{ x: number; y: number; t: string; s?: number; col?: string; rot?: number; o?: number }> = ({ x, y, t, s = 1, col = GOLD, rot = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <path d="M-120 -60 H90 L140 0 L90 60 H-120 Z" fill={col} stroke={N1} strokeWidth={5} /><circle cx={96} cy={0} r={10} fill={N1} />
    <text x={-15} y={30} textAnchor="middle" fill={N1} style={{ font: '400 88px "Bebas Neue"' }}>{t}</text>
  </g>
)
const Lamp: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}><circle cy={-140} r={160} fill={GOLD} opacity={0.08} /><path d="M-50 -180 H50 L70 -110 H-70 Z" fill={CREAM} /><path d="M0 -110 V0 M-40 0 H40" stroke={GOLD} strokeWidth={8} /></g>
)

// ============================================================ 1) HOOK (s1–s4)
const MbHook: React.FC<PieceProps> = ({ f, c }) => {
  const hotel = c('s1:hotel'), grab = c('s1:grab'), soda = c('s1:soda'), minibar = c('s1:minibar'), cost = c('s1:cost'), n8 = c('s1:8')
  const s2 = c('s2'), expensive = c('s2:expensive')
  const soda3 = c('s3:soda'), fridge = c('s3:fridge'), staff = c('s3:staff'), there = c('s3:there')
  const secret = c('s4:secret')
  const door = on(f, 0, 14)
  return (
    <g>
      <TallStage id="mbh" f={f} />
      <Sky id="mbh" top={N0} bottom={N1} />
      <Lamp x={830} y={760} />
      <rect x={40} y={1040} width={920} height={40} fill={WOOD2} />
      <Fridge x={CX + 120} y={1000} s={1} door={door} f={f} items={f >= grab ? 5 : 6} />
      {/* # the one can you grabbed, held up, and the giant $8 tag */}
      <g opacity={on(f, grab, 6)} transform={`translate(${lerp(CX + 10, 300, on(f, grab, 14))} ${lerp(860, 760, on(f, grab, 14))})`}><rect x={-26} y={-70} width={52} height={84} rx={10} fill={RED} /><rect x={-26} y={-46} width={52} height={16} fill={WHITE} opacity={0.8} /></g>
      <g opacity={on(f, n8, 4)} transform={`translate(270 ${lerp(380, 620, on(f, n8, 8))}) rotate(-10) scale(${pop(f, n8)})`}><PriceTag x={0} y={0} t="$8" s={1.2} col={RED} /></g>
      <Flash f={f} at={n8} col={RED} k={0.14} />
      {/* # s3: three things you pay for */}
      {[[fridge, 'THE FRIDGE', 0], [staff, 'THE STAFF', 1], [there, 'RIGHT THERE', 2]].map(([at, t, k]) => (
        <g key={k as number} opacity={on(f, at as number, 6)} transform={`translate(${CX + 120} ${450 + (k as number) * 66}) scale(${pop(f, at as number)})`}><rect x={-160} y={-30} width={320} height={60} rx={30} fill={GOLD} /><text y={18} textAnchor="middle" fill={N1} style={{ font: '400 44px "Bebas Neue"' }}>{'+ ' + (t as string)}</text></g>
      ))}
      <Person f={f} who="buyer" beats={[[0, 'idle', 'smiling'], [grab, 'holdUp', 'smiling'], [n8, 'shock', 'shocked'], [s2, 'think', 'thinking'], [secret, 'lookFar', 'thinking']]} x={150} y={1270} s={0.85} />
      <Headline f={f} y={300} lines={[[hotel, 'ONE SMALL SODA', CREAM, 140], [n8, '$8', RED, 180], [s2, 'WHY SO EXPENSIVE?', CREAM, 120], [soda3, 'NOT JUST THE SODA', GOLD, 120], [secret, 'THE SECRET', CREAM, 140]]} />
      <Vignette id="mbh" w={W} h={H} />
    </g>
  )
}

// ============================================================ 2) THE LABOUR + SENSORS (s5–s11)
const MbWork: React.FC<PieceProps> = ({ f, c }) => {
  const needs = c('s5:needs')
  const day = c('s6:day'), open = c('s6:open'), fridge = c('s6:fridge'), room = c('s6:room'), check = c('s6:check'), missing = c('s6:missing')
  const restock = c('s7:restock'), write = c('s7:write'), charge = c('s7:charge'), guest = c('s7:guest')
  const multiply = c('s8:multiply'), hundreds = c('s8:hundreds'), workers = c('s8:workers')
  const soda = c('s9:soda'), n8 = c('s9:8'), beer = c('s9:beer'), n9 = c('s9:9')
  const save = c('s10:save'), sensors = c('s10:sensors'), lift = c('s10:lift'), charge10 = c('s10:charge'), automatically = c('s10:automatically')
  const moved = c('s11:moved'), charged = c('s11:charged')
  const P1 = 1 - on(f, soda - 2, 8), P2 = on(f, soda - 2, 8) * (1 - on(f, save - 2, 8)), P3 = on(f, save - 2, 8)
  // # a corridor of doors; the housekeeper walks along
  const walk = on(f, open, 90)
  const nDoors = f >= hundreds ? 15 : 5
  return (
    <g>
      <TallStage id="mbw" f={f} />
      <Sky id="mbw" top={N0} bottom={N1} />
      <g opacity={P1}>
        <rect x={40} y={1000} width={920} height={20} fill={WOOD2} />
        {Array.from({ length: nDoors }, (_, k) => {
          const cols = nDoors > 5 ? 5 : 5, row = Math.floor(k / cols), w = nDoors > 5 ? 0.55 : 1
          const x = 140 + (k % cols) * 180, y = nDoors > 5 ? 560 + row * 170 : 840
          return <g key={k} opacity={on(f, day + k, 3)} transform={`translate(${x} ${y}) scale(${w})`}>
            <rect x={-60} y={-150} width={120} height={300} rx={6} fill={WOOD} stroke={WOOD2} strokeWidth={5} /><circle cx={40} cy={0} r={8} fill={GOLD} />
            <text y={-110} textAnchor="middle" fill={CREAM} style={{ font: '400 34px "Bebas Neue"' }}>{101 + k}</text>
            {k / nDoors < walk && <path d="M-20 60 l14 16 l28 -30" stroke={GREEN} strokeWidth={8} fill="none" strokeLinecap="round" />}
          </g>
        })}
        {/* # a clipboard of jobs */}
        <g opacity={on(f, check, 6) * (1 - on(f, hundreds, 6))} transform="translate(700 520)"><rect x={-130} y={-90} width={260} height={220} rx={12} fill={CREAM} />
          {[['CHECK', check], ['RESTOCK', restock], ['WRITE DOWN', write], ['CHARGE GUEST', charge]].map(([t, at], k) => <g key={k} opacity={on(f, at as number, 4)}><text x={-100} y={-40 + k * 46} fill={N1} style={{ font: '400 38px "Bebas Neue"' }}>{'✓ ' + (t as string)}</text></g>)}</g>
        <g opacity={on(f, workers, 6)}><Label x={CX} y={1110} text="= A LOT OF WORKERS" size={64} font="Bebas Neue" color={GOLD} /></g>
        <Person f={f} who="investorF" beats={[[needs, 'idle', 'neutral'], [open, 'walkA', 'neutral', 'walkB', 10], [check, 'read', 'thinking'], [workers, 'shrug', 'worried']]} x={lerp(140, 300, walk)} y={1270} s={0.8} o={1 - on(f, hundreds, 6)} />
      </g>
      {/* # P2: the price list */}
      <g opacity={P2}>
        <Fridge x={CX + 120} y={1000} s={0.9} door={1} f={f} />
        <g opacity={on(f, n8, 4)}><PriceTag x={260} y={560} t="SODA $8" s={0.75} col={RED} rot={-6} /></g>
        <g opacity={on(f, n9, 4)}><PriceTag x={300} y={720} t="BEER $9" s={0.75} col={GOLD} rot={4} /></g>
      </g>
      {/* # P3: sensors — lift = charged, even just moved */}
      <g opacity={P3}>
        <Fridge x={CX} y={1000} s={0.95} door={1} f={f} items={6} sensor={on(f, sensors, 6)} />
        <g opacity={on(f, lift, 6)} transform={`translate(${CX - 110 * 0.95} ${lerp(1000 - 165 * 0.95, 560, on(f, lift, 12))})`}><rect x={-22} y={-60} width={44} height={70} rx={8} fill={RED} /></g>
        <g opacity={on(f, charge10, 4) * (1 - on(f, automatically, 6))} transform={`translate(${CX + 250} 560) scale(${pop(f, charge10)})`}><circle r={50} fill={RED} /><text y={20} textAnchor="middle" fill={WHITE} style={{ font: '400 60px "Bebas Neue"' }}>$</text></g>
        <g opacity={on(f, automatically, 6)} transform={`translate(${CX + 250} 560) scale(${pop(f, automatically)})`}><rect x={-150} y={-60} width={300} height={120} rx={16} fill={N1} stroke={RED} strokeWidth={5} /><text y={-8} textAnchor="middle" fill={CREAM} style={{ font: '400 36px "Bebas Neue"' }}>ROOM 214</text><text y={40} textAnchor="middle" fill={RED} style={{ font: '400 50px "Bebas Neue"' }}>+ $8 CHARGED</text></g>
        <g opacity={on(f, moved, 6)}><Label x={CX} y={1120} text={f >= charged ? 'MOVED IT? CHARGED.' : 'ONLY MOVED IT…'} size={60} font="Bebas Neue" color={RED} /></g>
      </g>
      <Headline f={f} y={300} lines={[[needs, 'WHAT A MINIBAR NEEDS', CREAM, 110], [day, 'EVERY DAY', GOLD, 150], [room, 'EVERY ROOM', GOLD, 150], [hundreds, '× HUNDREDS OF ROOMS', CREAM, 110], [soda, 'THAT\'S THE PRICE', RED, 130], [save, 'SENSORS', GREEN, 160], [lift, 'LIFT = CHARGED', RED, 140]]} />
      <Vignette id="mbw" w={W} h={H} />
    </g>
  )
}

// ============================================================ 3) CONVENIENCE (s12–s16)
const MbConv: React.FC<PieceProps> = ({ f, c }) => {
  const second = c('s12:second'), convenience = c('s12:convenience'), late = c('s12:late'), tired = c('s12:tired'), shop = c('s12:shop'), away = c('s12:away')
  const bed = c('s13:bed'), worth = c('s13:worth')
  const drink = c('s13b:drink'), having = c('s13b:having'), shoes = c('s13b:shoes')
  const n1970 = c('s14:1970s'), hilton = c('s14:hilton'), hong = c('s14:hong'), drinks = c('s14:drinks'), rooms = c('s14:rooms')
  const sales = c('s15:sales'), jumped = c('s15:jumped'), n500 = c('s15:500')
  const change = c('s15b:change'), closer = c('s15b:closer')
  const learned = c('s16:learned'), pay = c('s16:pay'), leave = c('s16:leave')
  const P1 = 1 - on(f, n1970 - 2, 8), P2 = on(f, n1970 - 2, 8)
  const bar = on(f, jumped, 20)
  return (
    <g>
      <TallStage id="mbc" f={f} />
      <Sky id="mbc" top={N0} bottom={N1} />
      <g opacity={P1}>
        {/* # a clock at 11:45 pm, a bed, and the shop far away down a dark road */}
        <g opacity={on(f, late, 6)} transform="translate(820 520)"><circle r={70} fill={CREAM} /><path d="M0 0 V-50 M0 0 L-24 -40" stroke={N1} strokeWidth={8} strokeLinecap="round" /><text y={110} textAnchor="middle" fill={CREAM} style={{ font: '400 40px "Bebas Neue"' }}>11:45 PM</text></g>
        <g opacity={on(f, shop, 6)} transform={`translate(860 820) scale(${lerp(1, 0.45, on(f, away, 14))})`}><rect x={-90} y={-80} width={180} height={140} rx={8} fill="#2F3E4D" /><rect x={-90} y={-110} width={180} height={40} fill={GREEN} /><text y={-80} textAnchor="middle" fill={WHITE} style={{ font: '400 34px "Bebas Neue"' }}>SHOP</text></g>
        <g opacity={on(f, away, 6)}><path d="M780 900 Q600 960 420 1100" stroke={CREAM} strokeWidth={6} strokeDasharray="16 14" fill="none" /><Label x={680} y={1050} text="FAR AWAY" size={44} font="Bebas Neue" color={CREAM} /></g>
        <g opacity={on(f, bed, 6)}><rect x={240} y={1040} width={360} height={90} rx={20} fill={CREAM} /><rect x={240} y={1000} width={110} height={60} rx={16} fill={WHITE} /><rect x={220} y={1130} width={400} height={30} fill={WOOD2} /><Fridge x={720} y={1150} s={0.45} door={1} f={f} /></g>
        <g opacity={on(f, having, 6)} transform={`translate(400 880) scale(${pop(f, having)})`}><path d="M-60 20 Q-60 -20 -20 -20 L30 0 Q70 6 70 30 H-60 Z" fill="#3A2A1E" /><path d="M-80 -60 L80 60 M80 -60 L-80 60" stroke={RED} strokeWidth={10} opacity={0.8} /></g>
        <Person f={f} who="buyer" beats={[[second, 'think', 'thinking'], [tired, 'slump', 'worried'], [bed, 'relax', 'smiling'], [worth, 'shrug', 'smug']]} x={150} y={1270} s={0.8} />
      </g>
      {/* # P2: Hong Kong Hilton, 1970s — drinks in the room, sales +500% */}
      <g opacity={P2}>
        <g opacity={on(f, hilton, 6)} transform="translate(300 700)"><rect x={-150} y={-200} width={300} height={400} fill="#3A4A6A" stroke={GOLD} strokeWidth={6} />{Array.from({ length: 12 }, (_, k) => <rect key={k} x={-120 + (k % 3) * 90} y={-170 + Math.floor(k / 3) * 90} width={60} height={50} fill={GOLD} opacity={0.6 + 0.3 * Math.sin(f / 7 + k)} />)}<text y={250} textAnchor="middle" fill={CREAM} style={{ font: '400 46px "Bebas Neue"' }}>{f >= hong ? 'HILTON · HONG KONG' : 'HILTON'}</text></g>
        <g opacity={on(f, n1970, 6)}><Label x={300} y={420} text="1970s" size={70} font="Bebas Neue" color={GOLD} /></g>
        <g opacity={on(f, sales, 6)}>
          <path d="M560 1180 H900" stroke={CREAM} strokeWidth={4} />
          <rect x={590} y={1180 - 80} width={110} height={80} rx={6} fill="#7A8AA8" /><text x={645} y={1230} textAnchor="middle" fill={CREAM} style={{ font: '400 34px "Bebas Neue"' }}>BEFORE</text>
          <rect x={760} y={1180 - 80 - 400 * bar} width={110} height={80 + 400 * bar} rx={6} fill={GOLD} /><text x={815} y={1230} textAnchor="middle" fill={CREAM} style={{ font: '400 34px "Bebas Neue"' }}>AFTER</text>
          <g opacity={on(f, n500, 6)}><text x={815} y={1180 - 500} textAnchor="middle" fill={GOLD} style={{ font: '400 80px "Bebas Neue"' }}>+500%</text></g>
        </g>
        <g opacity={on(f, closer, 6)}><Label x={300} y={1080} text="SAME DRINKS · JUST CLOSER" size={44} font="Bebas Neue" color={CREAM} /></g>
        <g opacity={on(f, leave, 6)}><Label x={300} y={1180} text="PAY TO NOT LEAVE" size={56} font="Bebas Neue" color={RED} /></g>
      </g>
      <Headline f={f} y={300} lines={[[second, 'REASON 2: CONVENIENCE', GOLD, 106], [bed, 'RIGHT NEXT TO YOUR BED', CREAM, 100], [drink, 'NOT THE DRINK…', CREAM, 130], [shoes, '…NO SHOES NEEDED', GOLD, 120], [n1970, 'ONE HOTEL TRIED IT', CREAM, 120], [jumped, 'SALES JUMPED', GOLD, 140]]} />
      <Vignette id="mbc" w={W} h={H} />
    </g>
  )
}

// ============================================================ 4) TWIST, PAYOFF, CTA (s17–s23, cta)
const MbEnd: React.FC<PieceProps> = ({ f, c }) => {
  const twist = c('s17:twist'), barely = c('s17:barely'), money = c('s17:money')
  const marriotts = c("s18:marriott's"), boss = c('s18:boss'), dont = c("s18:don't"), minibar18 = c('s18:minibar')
  const sales = c('s19:sales'), fell = c('s19:fell'), n28 = c('s19:28'), between = c('s19:between')
  const s20 = c('s20'), by = c('s20:by'), they20 = c('s20:they'), n04 = c('s20:04'), food = c('s20:food')
  const compared = c('s20b:compared'), restaurant = c('s20b:restaurant'), nothing = c('s20b:nothing')
  const chains = c('s21:chains'), hilton = c('s21:hilton'), marriott = c('s21:marriott'), hyatt = c('s21:hyatt'), removed = c('s21:removed')
  const fewer = c('s22:fewer'), cleaners = c('s22:cleaners'), fights = c('s22:fights'), checkout = c('s22:checkout')
  const n8 = c('s23:8'), ripoff = c('s23:ripoff'), price = c('s23:price'), convenience = c('s23:convenience')
  const cta = c('cta'), next = c('cta:next'), hotels = c('cta:hotels'), surprise = c('cta:surprise'), resort = c('cta:resort'), fees = c('cta:fees'), follow = c('cta:follow')
  const A = win(f, -6, cta), B = on(f, cta, 8)
  const P1 = 1 - on(f, sales - 2, 8), P2 = on(f, sales - 2, 8) * (1 - on(f, chains - 2, 8)), P3 = on(f, chains - 2, 8) * (1 - on(f, n8 - 4, 8)), P4 = on(f, n8 - 4, 8)
  return (
    <g>
      <TallStage id="mbe" f={f} />
      <g opacity={A}>
        <Sky id="mbe" top={N0} bottom={N1} />
        {/* # P1: a tiny coin on a big ledger; the Marriott quote */}
        <g opacity={P1}>
          <g opacity={on(f, barely, 6)} transform="translate(640 700)"><rect x={-220} y={-160} width={440} height={320} rx={16} fill={CREAM} />{[0, 1, 2, 3, 4].map((r) => <path key={r} d={`M-180 ${-110 + r * 50} H180`} stroke={N1} strokeWidth={3} opacity={0.3} />)}<text x={-180} y={-110 + 3 * 50 - 10} fill={N1} style={{ font: '400 40px "Bebas Neue"' }}>MINIBAR PROFIT</text><circle cx={150} cy={-110 + 3 * 50 - 22} r={8} fill={GOLD} /></g>
          <g opacity={on(f, boss, 6)} transform={`translate(640 1010) scale(${pop(f, boss)})`}><rect x={-260} y={-60} width={520} height={120} rx={50} fill={WHITE} /><path d="M-120 60 L-150 100 L-80 60" fill={WHITE} /><text y={-6} textAnchor="middle" fill={N1} style={{ font: '400 38px "Bebas Neue"' }}>"WE ACTUALLY DON'T MAKE</text><text y={38} textAnchor="middle" fill={N1} style={{ font: '400 38px "Bebas Neue"' }}>MONEY IN THE MINIBAR"</text></g>
          <g opacity={on(f, marriotts, 6)}><Label x={640} y={1150} text="— MARRIOTT'S BOSS" size={44} font="Bebas Neue" color={GOLD} /></g>
          <Person f={f} who="investor" beats={[[twist, 'think', 'thinking'], [boss, 'explain', 'neutral']]} x={150} y={1270} s={0.8} />
        </g>
        {/* # P2: falling line −28% and a 0.4% sliver of a food & drink pie */}
        <g opacity={P2}>
          <g opacity={on(f, fell, 6)} transform="translate(0 0)">
            <path d="M140 900 H500" stroke={CREAM} strokeWidth={4} />
            <path d={`M160 620 L${lerp(160, 480, on(f, n28, 16))} ${lerp(620, 780, on(f, n28, 16))}`} stroke={RED} strokeWidth={10} strokeLinecap="round" />
            <text x={160} y={950} fill={CREAM} style={{ font: '400 40px "Bebas Neue"' }}>2007</text><text x={480} y={950} textAnchor="end" fill={CREAM} style={{ font: '400 40px "Bebas Neue"' }}>2012</text>
            <g opacity={on(f, n28, 6)}><text x={420} y={700} textAnchor="middle" fill={RED} style={{ font: '400 80px "Bebas Neue"' }}>−28%</text></g>
          </g>
          <g opacity={on(f, by, 6)} transform="translate(740 760)">
            <circle r={150} fill={BLUE} />
            <path d="M0 0 L0 -150 A150 150 0 0 1 4 -150 Z" fill={GOLD} stroke={GOLD} strokeWidth={6} />
            <text y={-170} textAnchor="middle" fill={CREAM} style={{ font: '400 40px "Bebas Neue"' }}>{f >= they20 ? 'FOOD & DRINK SALES, 2017' : '2017'}</text>
            <g opacity={on(f, n04, 6)}><path d="M4 -150 L80 -230" stroke={GOLD} strokeWidth={4} /><text x={90} y={-236} fill={GOLD} style={{ font: '400 54px "Bebas Neue"' }}>MINIBAR 0.4%</text></g>
            <g opacity={on(f, restaurant, 6)}><text y={20} textAnchor="middle" fill={WHITE} style={{ font: '400 40px "Bebas Neue"' }}>RESTAURANT</text><text y={64} textAnchor="middle" fill={WHITE} style={{ font: '400 40px "Bebas Neue"' }}>+ ROOM SERVICE</text></g>
          </g>
        </g>
        {/* # P3: big chains pull minibars out */}
        <g opacity={P3}>
          {[[hilton, 'HILTON'], [marriott, 'MARRIOTT'], [hyatt, 'HYATT']].map(([at, t], k) => (
            <g key={k} opacity={on(f, at as number, 6)} transform={`translate(${200 + k * 300} 640)`}><rect x={-120} y={-60} width={240} height={120} rx={14} fill={CREAM} /><text y={16} textAnchor="middle" fill={N1} style={{ font: '400 50px "Bebas Neue"' }}>{t as string}</text></g>
          ))}
          <g opacity={on(f, removed, 6)} transform={`translate(${lerp(CX + 60, 1150, on(f, removed + 6, 20))} 960)`}><Fridge x={0} y={0} s={0.6} door={0} f={f} /></g>
          <g opacity={on(f, cleaners, 6)}><Label x={CX + 150} y={1120} text="FEWER JOBS FOR CLEANERS" size={44} font="Bebas Neue" color={CREAM} /></g>
          <g opacity={on(f, fights, 6)}><Label x={CX + 150} y={1190} text="FEWER FIGHTS AT CHECKOUT" size={44} font="Bebas Neue" color={GOLD} /></g>
          <Person f={f} who="investorF" beats={[[chains, 'idle', 'neutral'], [removed, 'point', 'smiling'], [fights, 'relief', 'smiling']]} x={150} y={1270} s={0.78} />
        </g>
        {/* # P4: payoff — the $8 tag reads CONVENIENCE */}
        <g opacity={P4}>
          <Fridge x={CX + 120} y={1000} s={0.9} door={1} f={f} />
          <PriceTag x={330} y={560} t="$8" s={1.1} col={RED} rot={-8} />
          <g opacity={on(f, price, 6)}><Label x={360} y={720} text="= CONVENIENCE" size={64} font="Bebas Neue" color={GOLD} /></g>
          <Person f={f} who="buyer" beats={[[n8, 'holdUp', 'thinking'], [price, 'explain', 'smug']]} x={150} y={1270} s={0.8} />
        </g>
      </g>
      <g opacity={B}>
        {/* # CTA teaser: a hotel bill where a surprise RESORT FEE line pops in */}
        <Sky id="mbe2" top="#F3EEE4" bottom="#E2D6C0" />
        <g transform={`translate(${CX + 120} 800)`} opacity={on(f, hotels, 6)}>
          <rect x={-230} y={-300} width={460} height={560} rx={14} fill={WHITE} stroke="#C9B48A" strokeWidth={6} />
          <text y={-230} textAnchor="middle" fill={N1} style={{ font: '400 56px "Bebas Neue"', letterSpacing: 6 }}>YOUR BILL</text>
          {[['ROOM', '$149'], ['TAX', '$22']].map(([a, b], k) => <g key={k}><text x={-190} y={-140 + k * 70} fill={N1} style={{ font: '400 48px "Bebas Neue"' }}>{a}</text><text x={190} y={-140 + k * 70} textAnchor="end" fill={N1} style={{ font: '400 48px "Bebas Neue"' }}>{b}</text></g>)}
          <g opacity={on(f, resort, 4)} transform={`scale(${pop(f, resort)})`}><rect x={-210} y={-20} width={420} height={70} rx={8} fill={RED} opacity={0.15} /><text x={-190} y={30} fill={RED} style={{ font: '400 48px "Bebas Neue"' }}>RESORT FEE?!</text><text x={190} y={30} textAnchor="end" fill={RED} style={{ font: '400 48px "Bebas Neue"' }}>+$$</text></g>
        </g>
        <Person f={f} who="investorF" beats={[[cta, 'idle', 'thinking'], [resort, 'shock', 'shocked'], [follow, 'waveA', 'smiling', 'waveB', 14]]} x={150} y={1270} s={0.8} />
      </g>
      <Headline f={f} y={300} lines={[[twist, 'THE TWIST', GOLD, 150], [barely, 'BARELY ANY PROFIT', CREAM, 120], [sales, 'SALES FELL', RED, 140], [s20, 'A TINY SLICE', GOLD, 140], [compared, 'ALMOST NOTHING', CREAM, 130], [chains, 'BIG CHAINS PULLED THEM', CREAM, 100], [n8, 'THAT $8 SODA…', RED, 130], [price, '= THE PRICE OF CONVENIENCE', GOLD, 90], [next, 'NEXT VIDEO', N1, 120], [surprise, 'SURPRISE RESORT FEES', RED, 104]]} />
      <Vignette id="mbe" w={W} h={H} />
    </g>
  )
}

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
export const MINIBAR = [
  makePiece('mb-hook', 'Short hook (r100/r110): a navy hotel room at night with a warm lamp; a walnut minibar door swings open and light spills out; you take one small red soda and a giant red $8 tag drops onto it with a flash; three gold chips pop: + THE FRIDGE, + THE STAFF, + RIGHT THERE (NOT JUST THE SODA)', {
    canvas: 'tall', mood: 'dark', Component: MbHook,
    beats: [...beat('s1', ['', 'hotel', 'grab', 'soda', 'minibar', 'cost', '8']), ...beat('s2', ['', 'expensive']), ...beat('s3', ['', 'soda', 'fridge', 'staff', 'there']), ...beat('s4', ['', 'secret'])],
    sfx: [['s1:grab', 'pop', 0.3], ['s1:8', 'impact', 0.5], ['s3:fridge', 'pop', 0.3], ['s3:staff', 'pop', 0.3], ['s3:there', 'pop', 0.3], ['s4:secret', 'chime', 0.4]] }),
  makePiece('mb-work', 'Short: a hotel corridor of numbered doors (EVERY DAY, EVERY ROOM) that a housekeeper walks along ticking each one, a clipboard ✓ CHECK ✓ RESTOCK ✓ WRITE DOWN ✓ CHARGE GUEST; the corridor multiplies into many doors (× HUNDREDS OF ROOMS, = A LOT OF WORKERS); price tags SODA $8, BEER $9; then glowing sensor pads under the bottles — lift a can and a ROOM 214 + $8 CHARGED screen pops (LIFT = CHARGED, MOVED IT? CHARGED.)', {
    canvas: 'tall', mood: 'dark', Component: MbWork,
    beats: [...beat('s5', ['', 'needs']), ...beat('s6', ['', 'day', 'open', 'fridge', 'room', 'check', 'missing']), ...beat('s7', ['', 'restock', 'write', 'charge', 'guest']), ...beat('s8', ['', 'multiply', 'hundreds', 'workers']), ...beat('s9', ['', 'soda', '8', 'beer', '9']), ...beat('s10', ['', 'save', 'sensors', 'lift', 'charge', 'automatically']), ...beat('s11', ['', 'moved', 'charged'])],
    sfx: [['s6:check', 'tick', 0.3], ['s8:hundreds', 'swish', 0.35], ['s9:8', 'thud', 0.4], ['s9:9', 'thud', 0.35], ['s10:sensors', 'ding', 0.35], ['s10:automatically', 'cash', 0.4]] }),
  makePiece('mb-conv', 'Short: REASON 2 — an 11:45 PM clock, the shop shrinking far down a dark road (FAR AWAY), a cosy bed with the minibar right beside it (RIGHT NEXT TO YOUR BED), a crossed-out shoe (…NO SHOES NEEDED); then a glowing HILTON · HONG KONG tower, 1970s, and a BEFORE/AFTER drink sales bar that shoots up +500% (SAME DRINKS · JUST CLOSER, PAY TO NOT LEAVE)', {
    canvas: 'tall', mood: 'dark', Component: MbConv,
    beats: [...beat('s12', ['', 'second', 'convenience', 'late', 'tired', 'shop', 'away']), ...beat('s13', ['', 'bed', 'worth']), ...beat('s13b', ['', 'drink', 'having', 'shoes']), ...beat('s14', ['', '1970s', 'hilton', 'hong', 'drinks', 'rooms']), ...beat('s15', ['', 'sales', 'jumped', '500']), ...beat('s15b', ['', 'change', 'closer']), ...beat('s16', ['', 'learned', 'pay', 'leave'])],
    sfx: [['s12:convenience', 'chime', 0.35], ['s12:away', 'swish', 0.3], ['s13b:shoes', 'pop', 0.3], ['s14:hilton', 'pop', 0.3], ['s15:500', 'thud', 0.45]] }),
  makePiece('mb-end', 'Short twist + payoff + CTA: a ledger where MINIBAR PROFIT is one tiny coin, a speech bubble "WE ACTUALLY DON\'T MAKE MONEY IN THE MINIBAR" — MARRIOTT\'S BOSS; a red line falls 2007→2012 (−28%) and a food & drink pie with a hair-thin MINIBAR 0.4% slice (2017, RESTAURANT + ROOM SERVICE); HILTON, MARRIOTT, HYATT cards and a minibar sliding out of the room (FEWER JOBS FOR CLEANERS, FEWER FIGHTS AT CHECKOUT); the $8 tag flips to CONVENIENCE; teaser — a hotel bill where a red RESORT FEE?! line pops in', {
    canvas: 'tall', mood: 'dark', Component: MbEnd,
    beats: [...beat('s17', ['', 'twist', 'barely', 'money']), ...beat('s18', ['', "marriott's", 'boss', "don't", 'minibar']), ...beat('s19', ['', 'sales', 'fell', '28', 'between']), ...beat('s20', ['', 'by', 'they', '04', 'food']), ...beat('s20b', ['', 'compared', 'restaurant', 'nothing']), ...beat('s21', ['', 'chains', 'hilton', 'marriott', 'hyatt', 'removed']), ...beat('s22', ['', 'fewer', 'cleaners', 'fights', 'checkout']), ...beat('s23', ['', '8', 'ripoff', 'price', 'convenience']), ...beat('cta', ['', 'next', 'hotels', 'surprise', 'resort', 'fees', 'follow'])],
    sfx: [['s17:twist', 'chime', 0.4], ['s18:boss', 'pop', 0.3], ['s19:28', 'thud', 0.45], ['s20:04', 'ding', 0.35], ['s21:removed', 'swish', 0.35], ['s23:price', 'chime', 0.35], ['cta:resort', 'thud', 0.4]] }),
]
