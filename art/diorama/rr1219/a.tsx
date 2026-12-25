// ============================================================
// "Why the Rich Keep Getting Richer" — pieces 1–4.
//  rr-hook   (s1–s4)  dusk city: mansions on the hill grow floors, commuters miss the bus, coins put on hard hats
//  rr-two    (s5–s8)  apartment cutaway: A and B both get $5,000; A's flies to bills/shopping, B's buys assets
//  rr-salary (s9–s11) night office: A's PAYROLL pipe fills his jar; he steps away and the flow stops
//  rr-earn   (s12–s15) sunny street (camera pans): stock tree drops dividends, tenant pays rent, cafe makes profit
// Cast only where a person is the story (owner 2026-12-19: "the cast doesnt necessarily need to be in every scene").
// ============================================================
import React from 'react'
import { lerp, clamp01 } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, Shot, Grade, type At } from '../story/kit'
import { shotOf } from './cuts'
import { BusStop, BUS_FL, PayDesk, PAY_DESK, ShopStreet, SHOP_FL, TradeScreen } from './sets2'
import {
  INK, GOLD, GOLD2, GOLDL, TEAL, ORANGE, RED, GREEN, PAPER, STEEL, CREAM, Glow, BB,
  pop, spring, tw, fade, arc, Shadow, Coin, Worker, Envelope, Certificate, ToyHouse, Shop, MoneyTree, Bill, Jar, Burst, Sparkles, UpBadge, Label,
} from './kit'
import { DuskCity, MANSIONS, Mansion, Apartments, FLAT_FL, Office, DESK_Y, SunnyStreet, ST_W, ST_G, RentalHouse, Cafe } from './sets'

const P = (x: number, y: number, s: number): At => ({ x, y, scale: s })
const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
const S = (at: string, name: string, drawn: string[]) => ({ at, name, drawn })

// # small commuter figure (simple, crowd scale) walking/running with a briefcase
const Commuter: React.FC<{ x: number; y: number; s?: number; t: number; c: string; run?: number; flip?: boolean }> = ({ x, y, s = 1, t, c, run = 0, flip }) => {
  const sp = 3 - run * 1.2, sw = Math.sin(t / sp) * (14 + run * 10)
  return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <Shadow x={0} y={0} rx={34} />
    <path d={`M-6 -60 L${-10 + sw} 0 M6 -60 L${10 - sw} 0`} stroke={INK} strokeWidth={10} strokeLinecap="round" />
    <rect x={-20} y={-130} width={40} height={74} rx={14} fill={c} stroke={INK} strokeWidth={5} transform={`rotate(${run * 12} 0 -60)`} />
    <circle cx={run * 10} cy={-150} r={20} fill="#E8B48C" stroke={INK} strokeWidth={5} />
    <path d={`M${run * 10 - 20} -158 Q${run * 10} -182 ${run * 10 + 20} -158`} fill="#3A2418" />
    <g transform={`translate(${20 + run * 8} ${-70 + Math.sin(t / sp) * 4})`}><rect x={-4} y={0} width={34} height={26} rx={4} fill="#6A4A2A" stroke={INK} strokeWidth={4} /></g>
  </g>
}

// ============================================================ 1. HOOK (s1–s4)
const RrHook: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), rich = c('s1:rich'), richer = c('s1:richer'), everyone = c('s1:everyone'), struggles = c('s1:struggles'), keep = c('s1:keep')
  const s2 = c('s2'), earn = c('s2:earn'), money2 = c('s2:money')
  const s3 = c('s3'), understand = c('s3:understand'), work = c('s3:work'), them = c('s3:them')
  const s4 = c('s4'), works = c('s4:works')
  // # mansions: lights on "rich", grow on "richer", grow again when coins build on "them"
  const floors = (i: number) => 1 + tw(f, richer + i * 4, 16) * (1 + i * 0.5) + tw(f, them + i * 4, 14)
  const lit = pop(f, rich, 8)
  // # the bus leaves on "struggles"; commuters run after it on "keep up"
  const busX = f < struggles ? 640 : lerp(640, 1500, tw(f, struggles, 40))
  const crowdK = pop(f, everyone, 10)
  const runK = pop(f, keep, 8)
  // # s2: a big pay envelope drops in front of the mansions, then shrinks aside on "not just"
  const envK = spring(f, earn, 12) * (1 - pop(f, s3, 10))
  // # s3: coins with hard hats walk up the gold road carrying bricks
  const road = (u: number) => { const pts = [[330, 1100], [480, 900], [640, 780], [860, 680]]; const k = Math.min(2, Math.floor(u * 3)), r = u * 3 - k; return { x: lerp(pts[k][0], pts[k + 1][0], r), y: lerp(pts[k][1], pts[k + 1][1], r) } }
  const workers = f >= work - 6 ? Array.from({ length: 6 }, (_, i) => { const u = clamp01(((f - work) / 70 + i / 6) % 1); return road(u) }) : []
  // # shot per phrase (rule r165): wide city → the mansions grow → bus stop (everyone else) → payday desk (s2)
  // # → the gold road of working coins (s3) → the glowing mansion door (s4)
  const { id: shot, cam } = shotOf(f, [
    [s1, 'wide', 540, 960, 1.0, 560, 920, 1.08],
    [richer, 'mans', 740, 700, 1.55, 760, 650, 1.7],
    [everyone, 'bus', 540, 1000, 1.0, 600, 1000, 1.06],
    [s2, 'pay', 540, 1000, 1.12, 520, 980, 1.25],
    [s3, 'road', 600, 920, 1.35, 700, 820, 1.45],
    [s4, 'door', 860, 640, 1.7, 860, 620, 2.0],
  ])
  if (shot === 'bus') {
    // # everyone else: commuters reach the stop just as the bus pulls away; they run after it on "keep up"
    const bx = f < struggles ? 700 : lerp(700, 1500, tw(f, struggles, 36))
    return <Shot cam={cam}>
      <BusStop id="hb" />
      <g transform={`translate(${bx} ${BUS_FL + 120})`}>
        <rect x={-260} y={-230} width={520} height={200} rx={26} fill={GOLD} stroke={INK} strokeWidth={7} />
        {[-210, -120, -30, 60].map((wx) => <rect key={wx} x={wx} y={-205} width={72} height={72} rx={8} fill="#7AC8F0" stroke={INK} strokeWidth={5} />)}
        <rect x={160} y={-205} width={70} height={160} rx={8} fill="#5AA0C8" stroke={INK} strokeWidth={5} />
        <rect x={-260} y={-110} width={520} height={18} fill={ORANGE} />
        {[-160, 160].map((wx) => <g key={wx}><circle cx={wx} cy={-30} r={40} fill={INK} /><circle cx={wx} cy={-30} r={16} fill={STEEL} /></g>)}
        {f > struggles && <path d="M-280 -80 h-80 M-280 -130 h-50" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={0.7} />}
      </g>
      {[['#5A7AC8', 140], ['#C85A7A', 250], ['#6AA05A', 360], ['#C8905A', 470]].map(([col, x0], i) => {
        const x = (x0 as number) + pop(f, keep, 8) * lerp(0, 300, tw(f, keep, 30))
        return <Commuter key={i} x={x} y={BUS_FL - 6 + (i % 2) * 8} s={1.25} t={f + i * 7} c={col as string} run={clamp01(pop(f, struggles, 8) * 0.5 + pop(f, keep, 8))} />
      })}
      <Grade id="hb-g" tint="#FF9A6A" tintO={0.08} vig={0.4} />
    </Shot>
  }
  if (shot === 'pay') {
    // # "not just because they earn more money": pay envelopes stack up on the desk, then a big question mark
    return <Shot cam={cam}>
      <PayDesk id="hp" />
      {[0, 1, 2].map((k) => { const a = k === 0 ? s2 : k === 1 ? earn : earn + 6; const kk = spring(f, a, 12); return kk > 0 ? <Envelope key={k} x={470 + k * 14} y={PAY_DESK - 70 - k * 46} s={0.9 * kk} r={-4 + k * 4} amt="SALARY" /> : null })}
      {(() => { const k = spring(f, money2, 14); return k > 0 ? <g transform={`translate(560 ${PAY_DESK - 420}) scale(${k})`}><circle r={86} fill={PAPER} stroke={INK} strokeWidth={7} /><text y={42} textAnchor="middle" fill={RED} style={BB(130)}>?</text></g> : null })()}
      <Sparkles x={380} y={PAY_DESK - 300} w={240} h={160} t={f} n={5} c={GOLDL} o={pop(f, earn, 10)} />
      <Grade id="hp-g" tint="#FFB07A" tintO={0.06} vig={0.34} />
    </Shot>
  }
  return <Shot cam={cam}>
    <DuskCity id="hk" />
    {MANSIONS.map((m, i) => <Mansion key={i} x={m.x} y={m.y} s={m.s} floors={floors(i)} lit={lit} id={`hk-m${i}`} />)}
    <Sparkles x={560} y={360} w={420} h={380} t={f} n={8} c={GOLDL} o={pop(f, richer, 10) * 0.9} />
    {/* coin pile on the hilltop grows with "richer" */}
    {Array.from({ length: 9 }, (_, k) => { const kk = pop(f, richer + 6 + k * 2, 6); return kk > 0 ? <Coin key={k} x={960 + (k % 3) * 34 - 34} y={640 - Math.floor(k / 3) * 22} s={0.42 * kk} /> : null })}
    {/* the bus */}
    <g transform={`translate(${busX} 1210)`}>
      <rect x={-200} y={-170} width={400} height={150} rx={22} fill={GOLD} stroke={INK} strokeWidth={6} />
      {[-150, -80, -10, 60].map((wx) => <rect key={wx} x={wx} y={-150} width={56} height={56} rx={6} fill="#7AC8F0" stroke={INK} strokeWidth={4} />)}
      <rect x={130} y={-150} width={52} height={120} rx={6} fill="#5AA0C8" stroke={INK} strokeWidth={4} />
      {[-120, 120].map((wx) => <g key={wx}><circle cx={wx} cy={-20} r={30} fill={INK} /><circle cx={wx} cy={-20} r={12} fill={STEEL} /></g>)}
      {f > struggles && <path d="M-210 -60 h-60 M-210 -90 h-40" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.7} />}
    </g>
    {/* commuters: arrive on "everyone", rush on "struggles", run after the bus on "keep up" */}
    <g opacity={crowdK}>
      {[['#5A7AC8', 160], ['#C85A7A', 260], ['#6AA05A', 360], ['#C8905A', 470], ['#7A5AC8', 570]].map(([col, x0], i) => {
        const x = (x0 as number) + lerp(-200, 0, crowdK) + runK * lerp(0, 260, tw(f, keep, 30))
        return <Commuter key={i} x={x} y={1104 + (i % 2) * 6} s={0.95} t={f + i * 7} c={col as string} run={clamp01(pop(f, struggles, 8) * 0.5 + runK)} />
      })}
    </g>
    {/* s2: the pay envelope (earning more is not the whole story) */}
    {envK > 0 && <Envelope x={lerp(540, 300, pop(f, money2 + 10, 12))} y={lerp(620, 560, pop(f, money2 + 10, 12))} s={1.1 * envK * lerp(1, 0.7, pop(f, money2 + 10, 12))} amt="SALARY" />}
    {/* s3: working coins with bricks up the gold road; a burst where each new floor goes on */}
    {workers.map((p, i) => <Worker key={i} x={p.x} y={p.y - 80} s={0.55} t={f + i * 5} brick o={pop(f, work + i * 3, 8)} />)}
    <Burst x={860} y={420} r={150} k={clamp01((f - them) / 18)} />
    {/* s4: the hilltop mansion's door glows: "here's how it works" */}
    <Glow id="hk-door" x={860} y={620} r={200} c={GOLD} o={0.8 * pop(f, works, 10)} />
    <Label x={540} y={1000} text="MONEY THAT WORKS" k={fade(f, understand, s4, 10)} bg={GOLD} size={46} r={-3} />
    <Grade id="hk-g" tint="#FF9A6A" tintO={0.1} vig={0.42} />
  </Shot>
}

// ============================================================ 2. TWO PEOPLE (s5–s8)
const RrTwo: React.FC<PieceProps> = ({ f, c }) => {
  const s5 = c('s5'), two = c('s5:two')
  const s6 = c('s6'), aFive = c('s6:five'), month = c('s6:month'), bills = c('s6:bills'), buy = c('s6:buy'), life = c('s6:lifestyle')
  const s7 = c('s7'), bFive = c('s7:five'), spending = c('s7:spending'), part = c('s7:part'), assets = c('s7:assets')
  const s8 = c('s8'), stocks = c('s8:stocks'), biz = c('s8:businesses'), real = c('s8:real')
  const litA = pop(f, s5, 10) * (f < s7 ? 1 : lerp(1, 0.45, pop(f, s7, 10)) ) + (f >= s8 ? 0.4 * pop(f, s8, 10) : 0)
  const litB = pop(f, s5, 10) * (f < s6 ? 1 : f < s7 ? lerp(1, 0.45, pop(f, s6, 10)) : 1)
  const A = P(250, FLAT_FL - 36, 0.82), B = P(750, FLAT_FL - 36, 0.82)
  const poseA = act(f, [[s5, 'idle', 'neutral'], [two, 'waveA', 'smiling'], [aFive, 'receive', 'smiling'], [bills, 'shrug', 'worried'], [buy, 'carry', 'smiling'], [life, 'relax', 'smiling'], [s7, 'idle', 'neutral'], [s8, 'scratchHead', 'thinking']])
  const poseB = act(f, [[s5, 'idle', 'neutral'], [two, 'waveA', 'smiling'], [s6, 'idle', 'neutral'], [bFive, 'receive', 'smiling'], [part, 'think', 'thinking'], [assets, 'present', 'smiling'], [stocks, 'pointUp', 'smiling'], [real, 'confident', 'smug']])
  const inA = pop(f, two, 10), inB = pop(f, two + 4, 10)
  // # A's envelope: lands on "five", money flies out to bills, bags, TV
  const envA = spring(f, aFive, 12)
  const outA = pop(f, bills, 8)
  // # B's envelope: part to a small bills box, part to the glowing ASSETS case
  const envB = spring(f, bFive, 12)
  const uses = c('s6:uses'), instead = c('s7:instead'), use7 = c('s7:use')
  // # shot per phrase: both flats → A's flat (pay lands) → A's bills fly → shopping street (A buys) → B's flat (pay)
  // # → B walks past the shops → B's ASSETS case → trading screen (stocks) → B's shelf (business + real estate)
  const { id: shot, cam } = shotOf(f, [
    [s5, 'flats', 540, 960, 1.0, 540, 930, 1.06],
    [s6, 'aflat', 300, 990, 1.5, 280, 970, 1.6],
    [uses, 'bills', 230, 860, 1.75, 210, 830, 1.9],
    [buy, 'shopA', 540, 1000, 1.05, 500, 990, 1.12],
    [s7, 'bflat', 770, 990, 1.5, 790, 970, 1.6],
    [instead, 'shopB', 560, 1000, 1.08, 640, 1000, 1.12],
    [use7, 'case', 860, 1060, 1.65, 880, 1040, 1.8],
    [s8, 'stock', 540, 900, 1.12, 540, 860, 1.22],
    [biz, 'shelf', 800, 960, 1.6, 820, 940, 1.72],
  ])
  if (shot === 'shopA' || shot === 'shopB') {
    // # A: out on the shopping street, bags in hand, a TV box arrives on "lifestyle"
    // # B: walks past the same windows and shakes his head on "spending everything"
    const isA = shot === 'shopA'
    const t0 = isA ? buy : instead
    const wx = lerp(isA ? 300 : 200, isA ? 420 : 640, tw(f, t0, 70))
    const pose = isA ? act(f, [[buy, 'carry', 'smiling'], [life, 'celebrate', 'smiling']]) : act(f, [[instead, 'walkA', 'neutral', 'walkB', 6], [spending, 'crossNoA', 'smug', 'crossNoB', 8], [c('s7:everything') + 14, 'walkA', 'smiling', 'walkB', 6]])
    return <Shot cam={cam}>
      <ShopStreet id={isA ? 'sa' : 'sb'} />
      {isA && [0, 1, 2].map((i) => { const k = spring(f, buy + i * 5, 10); return k > 0 ? <g key={i} transform={`translate(${wx + 70 + i * 52} ${SHOP_FL - 40}) scale(${k})`}><path d="M-30 0 L-26 -80 H26 L30 0Z" fill={[ORANGE, '#FF8AB0', TEAL][i]} stroke={INK} strokeWidth={4} /><path d="M-12 -80 Q0 -106 12 -80" stroke={INK} strokeWidth={4} fill="none" /></g> : null })}
      {isA && (() => { const k = spring(f, life, 12); return k > 0 ? <g transform={`translate(${wx - 150} ${SHOP_FL - 40}) scale(${k})`}><rect x={-70} y={-130} width={140} height={130} rx={8} fill="#D8B888" stroke={INK} strokeWidth={5} /><rect x={-50} y={-110} width={100} height={60} rx={6} fill="#22202E" /><path d="M-70 -70 H70" stroke={INK} strokeWidth={3} /><text y={-20} textAnchor="middle" fill={INK} style={BB(30, 2)}>TV</text></g> : null })()}
      {!isA && (() => { const k = pop(f, spending, 8); return k > 0 ? <g transform={`translate(${wx + 40} ${SHOP_FL - 380}) scale(${k})`}><circle r={54} fill={PAPER} stroke={INK} strokeWidth={6} /><circle r={34} fill="none" stroke={RED} strokeWidth={9} /><path d="M-24 24 L24 -24" stroke={RED} strokeWidth={9} /><path d="M-14 -6 L-8 -18 H10 L14 -6Z M-16 -6 H16 L12 14 H-12Z" fill={ORANGE} stroke={INK} strokeWidth={3} /></g> : null })()}
      <Cast who={isA ? 'rrA' : 'rrB'} pose={pose} at={P(wx, SHOP_FL + 10, 1.05)} f={f} flip={!isA} />
      <Grade id={isA ? 'sa-g' : 'sb-g'} tint="#FFE0A8" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'stock') {
    // # "things like stocks": a share certificate drops onto the trader's desk and the chart climbs
    return <Shot cam={cam}>
      <TradeScreen id="ts" rise={0.25 + 0.75 * tw(f, stocks, 30)} />
      <Certificate x={300} y={1120} s={0.7 * spring(f, stocks, 12)} rise={pop(f, stocks + 8, 12)} />
      <UpBadge x={820} y={520} k={spring(f, stocks + 14, 10)} />
      <Grade id="ts-g" tint="#7AB0FF" tintO={0.05} vig={0.38} />
    </Shot>
  }
  return <Shot cam={cam}>
    <Apartments id="tw" litA={litA} litB={litB} />
    {/* A's flat: bills on the wall slot, shopping bags, a TV that switches on */}
    <g>
      {['RENT', 'CARD', 'PHONE'].map((lb, i) => { const a = bills + i * 4, p = arc(f, a, 14, 250, 900, 120 + i * 70, 760, 80); return f >= a ? <Bill key={lb} x={p.x} y={p.y} s={0.42} r={-8 + i * 8} label={lb} /> : null })}
      {[0, 1].map((i) => { const k = spring(f, buy + i * 5, 10); return k > 0 ? <g key={i} transform={`translate(${380 + i * 54} ${FLAT_FL - 36}) scale(${k})`}><path d="M-30 0 L-26 -70 H26 L30 0Z" fill={i ? '#FF8AB0' : ORANGE} stroke={INK} strokeWidth={4} /><path d="M-12 -70 Q0 -96 12 -70" stroke={INK} strokeWidth={4} fill="none" /></g> : null })}
      {(() => { const k = pop(f, life, 8); return <g transform={`translate(150 ${FLAT_FL - 36})`}><rect x={-60} y={-60} width={120} height={60} fill="#8A5A3A" stroke={INK} strokeWidth={4} /><rect x={-80} y={-150} width={160} height={92} rx={8} fill="#22202E" stroke={INK} strokeWidth={5} /><rect x={-70} y={-140} width={140} height={72} rx={4} fill={k > 0 ? '#7AD0F8' : '#3A3850'} />{k > 0 && <circle cx={0} cy={-104} r={18} fill="#FFD66A" opacity={k} />}</g> })()}
      {(() => { const k = spring(f, life + 6, 10); return k > 0 ? <g transform={`translate(330 ${FLAT_FL - 40}) scale(${k})`}><path d="M-26 0 L-20 -44 H20 L26 0Z" fill="#FFFFFF" stroke={INK} strokeWidth={4} /><path d="M-20 -44 L-6 -60 M20 -44 L6 -60" stroke={INK} strokeWidth={4} /></g> : null })()}
    </g>
    {inA > 0 && <g opacity={inA}><Cast who="rrA" pose={poseA} at={A} f={f} /></g>}
    {envA > 0 && <Envelope x={360} y={lerp(1060, 1080, outA)} s={0.5 * envA * lerp(1, 0.55, pop(f, life, 10))} open={outA} amt="$5,000" />}
    <Label x={300} y={680} text="EVERY MONTH" k={fade(f, month, bills, 8)} size={34} />
    {/* B's flat: small bills box, glowing ASSETS case, then a shelf with stock / shop / house */}
    {f >= spending && <Bill x={620} y={930} s={0.38} r={-6} label="BILLS" o={pop(f, spending, 8)} />}
    {(() => { const k = spring(f, assets, 12); return k > 0 ? <g transform={`translate(920 ${FLAT_FL - 36}) scale(${k})`}><Glow id="tw-case" x={0} y={-70} r={160} c={GOLD} o={0.5} /><rect x={-70} y={-130} width={140} height={130} rx={12} fill={TEAL} stroke={INK} strokeWidth={5} /><rect x={-56} y={-116} width={112} height={60} rx={6} fill={GOLDL} stroke={INK} strokeWidth={4} /><text y={-30} textAnchor="middle" fill="#FFFFFF" style={BB(34, 2)}>ASSETS</text></g> : null })()}
    {f >= part && (() => { const p = arc(f, part, 16, 750, 900, 920, FLAT_FL - 160, 120); return p.t < 1 ? <g><Coin x={p.x} y={p.y} s={0.5} spin={f / 4} /><Coin x={p.x - 40} y={p.y + 20} s={0.45} spin={f / 4 + 1} /></g> : null })()}
    {/* shelf */}
    <g opacity={pop(f, s8, 8)}><rect x={590} y={1000} width={420} height={18} rx={6} fill={STEEL} stroke={INK} strokeWidth={4} /></g>
    {f >= stocks && <Certificate x={660} y={950} s={0.42 * spring(f, stocks, 10)} rise={pop(f, stocks + 6, 12)} />}
    {f >= biz && <Shop x={800} y={1000} s={0.42 * spring(f, biz, 10)} lit={pop(f, biz + 6, 10)} />}
    {f >= real && <ToyHouse x={940} y={1000} s={0.4 * spring(f, real, 10)} lit={pop(f, real + 6, 10)} />}
    {inB > 0 && <g opacity={inB}><Cast who="rrB" pose={poseB} at={B} f={f} flip /></g>}
    {envB > 0 && <Envelope x={640} y={1070} s={0.5 * envB * lerp(1, 0.6, pop(f, part, 10))} amt="$5,000" open={pop(f, spending, 8)} />}
    <Label x={300} y={560} text="PERSON A" k={pop(f, s6, 8)} bg={ORANGE} ink="#FFFFFF" size={38} />
    <Label x={790} y={560} text="PERSON B" k={pop(f, s7, 8)} bg={TEAL} ink="#FFFFFF" size={38} />
    <Grade id="tw-g" tint="#FFB86B" tintO={0.06} vig={0.4} />
  </Shot>
}

// ============================================================ 3. A's SALARY (s9–s11)
const RrSalary: React.FC<PieceProps> = ({ f, c }) => {
  const s9 = c('s9'), financial = c('s9:financial'), different = c('s9:different')
  const s10 = c('s10'), salary = c('s10:salary')
  const s11 = c('s11'), stop = c('s11:stop'), income = c('s11:income'), too = c('s11:too')
  // # flow of coins from the pipe mouth (x 624, y 1120) into the jar on the desk (x 640)
  const flowOn = f < income ? 1 : 1 - pop(f, income, 10)
  const level = clamp01(0.2 + (Math.min(f, income) - s9) / 400)
  const seated = f < stop
  const pose = act(f, [[s9, 'typeSit', 'neutral'], [salary, 'typeSit', 'smiling'], [stop, 'walkA', 'neutral', 'walkB', 6], [income, 'shock', 'shocked'], [too, 'despair', 'worried']])
  const ax = seated ? 400 : lerp(400, 250, tw(f, stop, 20))
  // # shot per phrase: whole office as the lights come on (s9) → A at the desk with the PAYROLL pipe (s10)
  // # → A gets up and walks away (s11 "stop working") → close on the valve shutting and the jar (s11 "income")
  const { cam } = shotOf(f, [
    [s9, 'office', 540, 960, 1.0, 540, 940, 1.06],
    [s10, 'pipe', 560, 1060, 1.5, 600, 1060, 1.62],
    [s11, 'walk', 420, 1080, 1.3, 380, 1080, 1.36],
    [income, 'valve', 640, 1110, 2.0, 640, 1110, 2.2],
  ])
  return <Shot cam={cam}>
    <Office id="of" t={f} />
    {/* "financial lives": the office ceiling lights flick on, one by one */}
    {[220, 540, 860].map((lx, i) => { const k = pop(f, financial + i * 3, 6); return <g key={lx}><rect x={lx - 90} y={200} width={180} height={18} rx={9} fill={k > 0.5 ? '#FFF6D0' : '#5A5290'} stroke={INK} strokeWidth={4} /><Glow id={`of-cl${i}`} x={lx} y={240} r={220} c="#FFF2C0" o={0.35 * k} /></g> })}
    {/* the pipe glows on "salary" */}
    <Glow id="of-pipe" x={700} y={1080} r={200} c={GOLD} o={0.55 * pop(f, salary, 8) * flowOn} />
    <Label x={840} y={880} text="SALARY" k={fade(f, salary, too, 8)} bg={GOLD} size={42} />
    {/* coins dropping */}
    {Array.from({ length: 5 }, (_, k) => { const ph = ((f + k * 6) % 30) / 30; return flowOn > 0.05 ? <Coin key={k} x={624} y={lerp(1124, DESK_Y - 60, ph)} s={0.28} o={flowOn} spin={f / 5 + k} /> : null })}
    {/* last drop hangs and falls once the flow stops */}
    {f > income && f < income + 30 && <Coin x={624} y={lerp(1124, DESK_Y - 60, clamp01((f - income - 10) / 20))} s={0.28} />}
    <Jar x={640} y={DESK_Y} s={0.5} level={level} />
    {/* valve wheel turns shut on "income" */}
    <g transform={`translate(624 1094) rotate(${pop(f, income, 12) * 180})`}><circle r={26} fill="none" stroke={RED} strokeWidth={8} /><path d="M-26 0 H26 M0 -26 V26" stroke={RED} strokeWidth={6} /></g>
    <Cast who="rrA" pose={pose} at={P(ax, seated ? DESK_Y + 120 : 1300, 0.95)} f={f} flip={!seated} />
    {/* "different": a soft teal glow passes over, A alone tonight */}
    <Glow id="of-diff" x={540} y={800} r={600} c={TEAL} o={0.25 * fade(f, different, s10, 10)} />
    <Grade id="of-g" tint="#6A8AFF" tintO={0.08} vig={0.5} />
  </Shot>
}

// ============================================================ 4. ASSETS EARN (s12–s15) — wide street, camera pans
const TREE_X = 420, HOUSE_X = 1200, CAFE_X = 1980
const RrEarn: React.FC<PieceProps> = ({ f, c }) => {
  const s12 = c('s12'), owns = c('s12:owns'), generate = c('s12:generate'), income = c('s12:income'), value = c('s12:value')
  const s13 = c('s13'), dividends = c('s13:dividends'), grow = c('s13:grow')
  const s14 = c('s14'), rental = c('s14:rental'), rentInc = c('s14:income')
  const s15 = c('s15'), profits = c('s15:profits')
  const increase = c('s12:increase')
  // # shot per phrase along the street: B's assets glow (s12) → coins rise off the house roof ("generate income")
  // # → the house's value badge ("increase in value") → stock tree drops dividends (s13) → tenant pays rent (s14)
  // # → the cafe's profit bag (s15)
  const { cam } = shotOf(f, [
    [s12, 'street', TREE_X + 300, 960, 1.0, HOUSE_X, 960, 1.0],
    [generate, 'roof', HOUSE_X - 40, 860, 1.5, HOUSE_X, 820, 1.62],
    [increase, 'value', HOUSE_X + 140, 880, 1.35, HOUSE_X + 180, 860, 1.45],
    [s13, 'tree', TREE_X + 360, 1000, 1.08, TREE_X + 320, 980, 1.14],
    [s14, 'tenant', HOUSE_X + 220, ST_G - 280, 1.55, HOUSE_X + 260, ST_G - 280, 1.65],
    [s15, 'cafe', CAFE_X - 80, ST_G - 340, 1.4, CAFE_X - 40, ST_G - 340, 1.5],
  ])
  // # glow outlines on each asset as the line names "assets"
  const g1 = fade(f, s12, owns + 20, 8), g2 = fade(f, owns, income + 10, 8), g3 = fade(f, value - 4, s13, 8)
  const treeGrow = 0.8 + 0.25 * tw(f, grow, 20)
  // # dividend coins fall from the tree into a basket
  const fall = (k: number) => { const a = dividends + k * 5; const t = clamp01((f - a) / 16); return { x: TREE_X - 60 + k * 30, y: lerp(ST_G - 380, ST_G - 40, t * t), on: f >= a } }
  // # tenant walks to the mailbox with the RENT envelope
  const tenantX = lerp(HOUSE_X + 380, HOUSE_X + 300, tw(f, rental, 18))
  const tPose = act(f, [[s14, 'walkA', 'smiling', 'walkB', 6], [rental + 18, 'offer', 'smiling'], [rentInc, 'waveA', 'smiling']])
  const rentP = arc(f, rentInc - 6, 12, HOUSE_X + 270, ST_G - 160, HOUSE_X + 340, ST_G - 140, 40)
  // # cafe: customers in a queue, the till rings, a cash bag carried out on "profits"
  const custPose = (i: number) => act(f, [[s15, i ? 'hold' : 'phone', 'smiling'], [profits, 'thumbsUp', 'smiling']])
  return <Shot cam={cam} ww={ST_W}>
    <SunnyStreet id="er" />
    {/* the stock tree in the park */}
    <MoneyTree x={TREE_X} y={ST_G - 60} s={1.3 * treeGrow} grow={1} ripe={pop(f, s13, 10)} t={f} id="er-tree" />
    <Glow id="er-g1" x={TREE_X} y={ST_G - 400} r={360} c={GOLD} o={0.5 * g1} />
    <Label x={TREE_X} y={ST_G - 760} text="STOCKS" k={pop(f, s13, 8)} bg={GREEN} ink="#FFFFFF" size={44} />
    {/* dividend basket */}
    <g transform={`translate(${TREE_X - 10} ${ST_G - 40})`}><path d="M-90 -60 H90 L70 0 H-70Z" fill="#C8904A" stroke={INK} strokeWidth={5} />{Array.from({ length: 5 }, (_, k) => <path key={k} d={`M${-80 + k * 40} -56 L${-64 + k * 34} -2`} stroke="#9A6A30" strokeWidth={3} />)}</g>
    {Array.from({ length: 6 }, (_, k) => { const p = fall(k); return p.on ? <Coin key={k} x={p.x} y={p.y} s={0.4} spin={f / 4 + k} /> : null })}
    <UpBadge x={TREE_X + 260} y={ST_G - 620} k={spring(f, grow, 10)} />
    {/* the rental house */}
    <RentalHouse x={HOUSE_X} y={ST_G - 60} />
    <Glow id="er-g2" x={HOUSE_X} y={ST_G - 360} r={420} c={GOLD} o={0.45 * g2} />
    <UpBadge x={HOUSE_X + 250} y={ST_G - 640} k={spring(f, value, 10)} />
    {/* mailbox */}
    <g transform={`translate(${HOUSE_X + 340} ${ST_G - 60})`}><rect x={-8} y={-120} width={16} height={120} fill={INK} /><rect x={-50} y={-180} width={100} height={64} rx={20} fill={RED} stroke={INK} strokeWidth={5} /><rect x={44} y={-178 - 50 * pop(f, rentInc, 8)} width={10} height={50} fill={GOLD} stroke={INK} strokeWidth={3} /></g>
    {f >= s14 && f < rentInc + 6 && <Envelope x={rentP.t > 0 ? rentP.x : HOUSE_X + 270} y={rentP.t > 0 ? rentP.y : ST_G - 160} s={0.3} amt="RENT" />}
    {f >= rentInc && <Sparkles x={HOUSE_X + 280} y={ST_G - 300} w={140} h={140} t={f} n={6} c={GOLD} o={fade(f, rentInc, s15, 8)} />}
    {f >= s14 - 10 && <Cast who="pubA" pose={tPose} at={P(tenantX, ST_G + 40, 0.72)} f={f} flip />}
    <Label x={HOUSE_X} y={ST_G - 740} text="RENT" k={pop(f, rentInc, 8)} bg={GOLD} size={44} />
    {/* the cafe */}
    <Cafe x={CAFE_X} y={ST_G - 60} lit={pop(f, s15, 10)} />
    <Glow id="er-g3" x={CAFE_X} y={ST_G - 360} r={420} c={GOLD} o={0.45 * g3} />
    {[0, 1].map((i) => <Cast key={i} who={i ? 'stGuestA' : 'stGuestB'} pose={custPose(i)} at={P(CAFE_X - 220 + i * 120, ST_G + 40, 0.66)} f={f + i * 9} />)}
    {(() => { const p = arc(f, profits, 20, CAFE_X + 160, ST_G - 160, CAFE_X + 300, ST_G - 40, 60); return f >= profits ? <g transform={`translate(${p.x} ${p.y}) scale(${spring(f, profits, 10)})`}><path d="M-50 0 Q-60 -70 -20 -80 H20 Q60 -70 50 0Z" fill="#E8D8A8" stroke={INK} strokeWidth={5} /><text y={-20} textAnchor="middle" fill={GREEN} style={BB(52)}>$</text></g> : null })()}
    {/* "generate additional income": coins pop out of the house roof and float up */}
    {f >= generate && Array.from({ length: 5 }, (_, k) => { const a = generate + k * 3, t = clamp01((f - a) / 24); return f >= a && t < 1 ? <Coin key={k} x={HOUSE_X - 160 + k * 80} y={ST_G - 520 - t * 220} s={0.4} o={1 - t} spin={f / 4 + k} /> : null })}
    <Label x={CAFE_X} y={ST_G - 740} text="PROFIT" k={pop(f, profits, 8)} bg={GREEN} ink="#FFFFFF" size={44} />
    <Grade id="er-g" tint="#FFD08A" tintO={0.06} vig={0.3} />
  </Shot>
}

export const RR1219_A = [
  makePiece('rr-hook', 'Rich get richer hook: dusk city, mansions on a hill light up and grow floors, commuters miss the bus, a salary envelope, then coins in hard hats carry bricks up the gold road and build more floors',
    { canvas: 'tall', mood: 'dark', Component: RrHook,
      beats: [...beat('s1', ['', 'rich', 'richer', 'everyone', 'struggles', 'keep']), ...beat('s2', ['', 'earn', 'money']), ...beat('s3', ['understand', 'work', 'them']), ...beat('s4', ['works'])],
      scenes: [S('s1', 'dusk city and the hill of mansions', ['peach dusk sky', 'skyline', 'hill', 'mansions', 'gold road', 'street lamps', 'coin pile']),
        S('s1:everyone', 'bus stop at dusk', ['bus shelter', 'timetable', 'shops with shutters', 'stop sign', 'street lamp', 'bin', 'bus', 'commuters']),
        S('s2', 'payday desk by the window', ['window to the dusk city', 'curtains', 'bookshelf', 'desk lamp', 'calculator', 'mug', 'plant', 'salary envelopes']),
        S('s3', 'dusk city and the hill of mansions', ['peach dusk sky', 'skyline', 'hill', 'mansions', 'gold road', 'worker coins'])],
      sfx: [['s1:richer', 'chime', 0.35], ['s1:struggles', 'whoosh', 0.4], ['s3:them', 'pop', 0.35]] }),
  makePiece('rr-two', 'Two people, same $5,000: apartment cutaway; Person A\'s pay flies to rent/card/phone bills, shopping bags and a TV; Person B pays a small bill and moves part into a glowing ASSETS case, then a shelf of stock, shop and house',
    { canvas: 'tall', mood: 'dark', Component: RrTwo,
      beats: [...beat('s5', ['', 'two']), ...beat('s6', ['', 'five', 'month', 'bills', 'buy', 'lifestyle']), ...beat('s7', ['', 'five', 'instead', 'spending', 'part', 'assets']), ...beat('s8', ['', 'stocks', 'businesses', 'real'])],
      scenes: [S('s5', 'two flats side by side', ['brick building', 'two rooms', 'night windows', 'lamps', 'floorboards', 'Person A', 'Person B', 'pay envelopes', 'bills', 'assets case', 'shelf of assets']),
        S('s6:buy', 'shopping street', ['boutique', 'tech shop', 'shoe shop', 'striped awnings', 'window displays', 'planters', 'pavement', 'shopping bags', 'TV box', 'Person A']),
        S('s7', 'two flats side by side', ['brick building', 'two rooms', 'night windows', 'lamps', 'floorboards', 'Person A', 'Person B', 'pay envelopes', 'bills', 'assets case', 'shelf of assets']),
        S('s7:instead', 'shopping street', ['boutique', 'tech shop', 'shoe shop', 'striped awnings', 'window displays', 'planters', 'pavement', 'Person B']),
        S('s7:use', 'two flats side by side', ['brick building', 'two rooms', 'night windows', 'lamps', 'floorboards', 'Person A', 'Person B', 'pay envelopes', 'bills', 'assets case', 'shelf of assets']),
        S('s8', 'trading desk', ['big chart monitor', 'side screens', 'keyboard', 'mug', 'notebook', 'share certificate']),
        S('s8:businesses', 'two flats side by side', ['brick building', 'two rooms', 'night windows', 'lamps', 'floorboards', 'Person A', 'Person B', 'pay envelopes', 'bills', 'assets case', 'shelf of assets'])],
      sfx: [['s6:five', 'cash', 0.4], ['s6:bills', 'flutter', 0.4], ['s7:assets', 'chime', 0.35], ['s8:real', 'pop', 0.3]] }),
  makePiece('rr-salary', 'Person A relies on salary: night office, a PAYROLL pipe drips coins into his jar while he types; he steps away, the valve shuts and the flow stops',
    { canvas: 'tall', mood: 'dark', Component: RrSalary,
      beats: [...beat('s9', ['', 'financial', 'different']), ...beat('s10', ['', 'salary']), ...beat('s11', ['', 'stop', 'income', 'too'])],
      scenes: [S('s9', 'night office with the payroll pipe', ['office windows', 'city at night', 'wall clock', 'payroll box', 'brass pipe', 'desk', 'monitor', 'savings jar', 'coins'])],
      sfx: [['s11:income', 'thud', 0.4]] }),
  makePiece('rr-earn', 'Assets earn: a sunny street the camera pans along; the stock tree drops dividend coins and grows, the tenant posts RENT into the mailbox, the cafe fills and a cash bag of profit comes out',
    { canvas: 'tall', mood: 'light', Component: RrEarn,
      beats: [...beat('s12', ['', 'owns', 'generate', 'income', 'increase', 'value']), ...beat('s13', ['', 'dividends', 'grow']), ...beat('s14', ['', 'rental', 'income']), ...beat('s15', ['', 'profits'])],
      scenes: [S('s12', 'sunny street of assets', ['blue sky', 'clouds', 'green hills', 'park fence', 'money tree', 'rental house', 'mailbox', 'cafe', 'customers', 'sidewalk', 'road'])],
      sfx: [['s13:dividends', 'coin', 0.4], ['s14:income', 'ding', 0.35], ['s15:profits', 'cash', 0.4]] }),
]
