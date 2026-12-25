// ---------------------------------------------------------------- s18–s26: who sets the price
// A) s18–s21 a navy night map of the world: no single office sets it (an office desk is crossed out); four
//            kinds of people appear on the map — a bank, a company, an investor, a traveller — with glowing
//            arcs swapping notes between continents; a big counter rolls up to $9.6 TRILLION A DAY.
// B) s22–s25 the price dial: on the left a queue of buyers holding $ notes, on the right sellers holding ¥;
//            more buyers walk in → the yen price needle climbs; more sellers → it drops.
// C) s26     the riddle: a $1 note on one side, 158 yen coins piling up on the other, and a faded "2?" beside.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { EXTRA } from './extra'
import { Headline, Person } from '../aimoney/common'
import { Arrow, Coin, Cross, FLOOR, Gauge, MapWall, Note, Tag, X, XDefs, XGrain, Mark, cues, fadeIn, scene, FONT } from './kit'

const K = {
  sets18: 's18:sets',
  person19: 's19:person', office19: 's19:office', most19: 's19:most',
  market20: 's20:market', banks20: 's20:banks', companies20: 's20:companies', investors20: 's20:investors', travellers20: 's20:travellers', swap20: 's20:swap',
  biggest21: 's21:biggest', april21: 's21:april', trillion21: 's21:trillion', day21: 's21:day',
  market22: 's22:market', two22: 's22:two',
  one23: 's23:one', buy23: 's23:buy', up23: 's23:up',
  two24: 's24:two', sell24: 's24:sell', down24: 's24:down',
  it25: "s25:that's", movement25: 's25:movement', steps25: 's25:steps',
  question26: 's26:question', supply26: 's26:supply', fiftyeight26: 's26:fiftyeight', two26: 's26:two',
}
// # continents as soft blobs
const World: React.FC<{ o?: number }> = ({ o = 1 }) => (
  <g opacity={o} fill={X.navyL}>
    <path d="M220 330 Q330 260 470 300 Q560 360 520 460 Q470 560 380 600 Q300 560 260 470 Q190 420 220 330 Z" />
    <path d="M420 640 Q500 620 540 700 Q560 820 480 900 Q430 860 420 760 Z" />
    <path d="M820 300 Q900 260 980 300 Q1010 360 960 400 Q880 420 840 380 Z" />
    <path d="M860 450 Q960 430 1010 520 Q1020 640 950 720 Q880 700 860 600 Z" />
    <path d="M1060 290 Q1260 230 1460 300 Q1560 360 1500 440 Q1380 480 1240 450 Q1120 430 1060 360 Z" />
    <path d="M1580 380 Q1630 360 1650 420 Q1630 470 1590 450 Z" />
    <path d="M1420 640 Q1540 610 1610 680 Q1600 760 1500 770 Q1430 740 1420 640 Z" />
  </g>
)
const Dot: React.FC<{ x: number; y: number; o: number; color: string; label: string }> = ({ x, y, o, color, label }) => o <= 0.01 ? null : (
  <g opacity={o}><circle cx={x} cy={y} r={30} fill={color} stroke="#fff" strokeWidth={5} /><Tag x={x} y={y + 74} text={label} size={34} bg={color} /></g>
)

const Market: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = t.market22 - 6, BC = t.question26 - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = fadeIn(f, BC)
  const count = lerp(0, 9.6, easeInOut(span(f, t.april21, t.trillion21 + 6)))
  const arcs: [number, number, number, number][] = [[400, 420, 1300, 360], [920, 340, 1500, 690], [480, 760, 920, 560], [1280, 380, 400, 420]]
  const flow = (f / 40) % 1
  // # needle: up on buyers, down on sellers, settles after
  const v = 0.5 + 0.3 * easeInOut(span(f, t.buy23, t.up23 + 8)) - 0.6 * easeInOut(span(f, t.sell24, t.down24 + 8)) + 0.3 * easeInOut(span(f, t.movement25, t.steps25 + 10))
  const buyers = Math.round(lerp(2, 5, span(f, t.buy23, t.up23)) - lerp(0, 3, span(f, t.sell24, t.down24)) + lerp(0, 1, span(f, t.movement25, t.steps25)))
  const sellers = Math.round(lerp(2, 2, 0) + lerp(0, 3, span(f, t.sell24, t.down24)) - lerp(0, 2, span(f, t.movement25, t.steps25)))
  const pile = Math.round(lerp(0, 12, span(f, t.supply26, t.fiftyeight26 + 4)))
  return (
    <g>
      <XDefs />
      {/* ---------------- A) the world swaps money ---------------- */}
      {A > 0 && <g opacity={A}>
        <MapWall dark />
        <World o={on(f, t.market20 - 6, 10)} />
        <g opacity={on(f, t.office19 - 4, 6) * (1 - on(f, t.market20 - 4, 8))}>
          <rect x={760} y={520} width={400} height={170} rx={14} fill={X.paperD} /><rect x={800} y={690} width={30} height={140} fill={X.paperDD} /><rect x={1090} y={690} width={30} height={140} fill={X.paperDD} />
          <text x={960} y={630} textAnchor="middle" fill={X.ink} style={{ font: `400 60px ${FONT.big}`, letterSpacing: 4 }}>ONE OFFICE</text>
          <Cross x={960} y={620} r={110} p={on(f, t.office19 + 4, 12)} />
        </g>
        <Dot x={400} y={420} o={on(f, t.banks20 - 2, 6)} color={X.sea} label="BANKS" />
        <Dot x={1300} y={360} o={on(f, t.companies20 - 2, 6)} color={X.mustardD} label="COMPANIES" />
        <Dot x={920} y={340} o={on(f, t.investors20 - 2, 6)} color={X.jade} label="INVESTORS" />
        <Dot x={1500} y={690} o={on(f, t.travellers20 - 2, 6)} color={X.red} label="TRAVELLERS" />
        {arcs.map(([x1, y1, x2, y2], k) => { const o = on(f, t.swap20 + k * 4, 8); if (o <= 0.01) return null
          const mx = (x1 + x2) / 2, my = Math.min(y1, y2) - 160, p = (flow + k * 0.25) % 1
          const bx = (1 - p) ** 2 * x1 + 2 * (1 - p) * p * mx + p * p * x2, by = (1 - p) ** 2 * y1 + 2 * (1 - p) * p * my + p * p * y2
          return <g key={k} opacity={o}><path d={`M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`} stroke={X.mustardL} strokeWidth={5} fill="none" strokeDasharray="14 12" opacity={0.7} /><Note x={bx} y={by} s={0.22} color={k % 2 ? X.red : X.jade} value="" sym={k % 2 ? '¥' : '$'} /></g> })}
        <g opacity={on(f, t.april21 - 2, 8)}>
          <rect x={560} y={820} width={800} height={150} rx={20} fill={X.paperL} />
          <text x={960} y={928} textAnchor="middle" fill={X.ink} style={{ font: `400 100px ${FONT.big}`, letterSpacing: 3 }}>${count.toFixed(1)} TRILLION</text>
          <Tag x={960} y={1010} text="TRADED EVERY DAY · APRIL 2025 · BIS" size={30} bg={X.inkSoft} o={on(f, t.day21, 8)} />
        </g>
      </g>}

      {/* ---------------- B) buyers vs sellers move the price ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <MapWall />
        <Gauge x={960} y={760} s={0.9} v={v} left="CHEAPER" right="PRICIER" text="PRICE OF THE YEN" />
        {Array.from({ length: Math.max(0, buyers) }, (_, k) => <g key={'b' + k} opacity={on(f, t.one23 + k * 3, 6)}><Person f={f} who={k % 2 ? 'investorF' : 'investor'} beats={[[0, 'hold', 'smiling']]} x={110 + k * 85} y={1060} s={0.56} /><Note x={130 + k * 85} y={740} s={0.16} color={X.jade} value="" sym="$" /></g>)}
        <Tag x={300} y={560} text="WANT TO BUY ¥" size={42} bg={X.jade} o={on(f, t.buy23, 6)} />
        {Array.from({ length: Math.max(0, sellers) }, (_, k) => <g key={'s' + k} opacity={on(f, t.two24 + k * 3, 6)}><Person f={f} who={k % 2 ? 'buyer' : 'owner'} beats={[[0, 'hold', 'worried']]} x={1810 - k * 85} y={1060} s={0.56} /><Note x={1790 - k * 85} y={740} s={0.16} color={X.red} value="" sym="¥" /></g>)}
        <Tag x={1620} y={560} text="WANT TO SELL ¥" size={42} bg={X.red} o={on(f, t.sell24, 6)} />
        <Arrow x1={960} y1={420} x2={960} y2={300} p={on(f, t.up23, 10) * (1 - on(f, t.two24, 6))} color={X.jade} w={14} />
        <Arrow x1={960} y1={300} x2={960} y2={420} p={on(f, t.down24, 10) * (1 - on(f, t.it25, 6))} color={X.red} w={14} />
      </g>}

      {/* ---------------- C) why 158 and not 2? ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <MapWall />
        <Note x={520} y={600} s={0.9} color={X.jade} value="1" sym="$" />
        <Big2 f={f} at={t.two26} />
        {Array.from({ length: pile }, (_, k) => <Coin key={k} x={1120 + (k % 4) * 90} y={820 - Math.floor(k / 4) * 70} r={42} />)}
        <Tag x={1255} y={480} text="¥158" size={80} bg={X.red} o={on(f, t.fiftyeight26, 8)} />
      </g>}

      <Headline f={f} lines={[[t.sets18, 'WHO SETS THE PRICE?', X.white, 108], [t.market22, 'TWO STEPS', X.ink, 112], [t.question26, 'WHY 158, NOT 2?', X.ink, 112]]} />
      <Mark f={f} at={(EXTRA['fx-market'] ?? []).map(c)} />
      <XGrain />
    </g>
  )
}
// # the faded "2?" that appears on the word two
const Big2: React.FC<{ f: number; at: number }> = ({ f, at }) => { const o = on(f, at - 2, 8); return o <= 0.01 ? null : <g opacity={o * 0.85}><circle cx={820} cy={610} r={70} fill={X.paperD} stroke={X.paperDD} strokeWidth={5} strokeDasharray="12 10" /><text x={820} y={640} textAnchor="middle" fill={X.inkSoft} style={{ font: `400 90px ${FONT.big}` }}>2?</text></g> }

export const FX_MARKET = makePiece('fx-market', "Who sets the price: on a navy world map one office desk is crossed out; banks, companies, investors and travellers light up across the continents and notes fly along glowing arcs between them while a counter rolls to $9.6 trillion a day (BIS, April 2025); then a price dial for the yen with a queue of buyers holding dollars on the left and sellers holding yen on the right — more buyers push the needle up, more sellers push it down; the riddle: one $1 note against a growing pile of yen coins (¥158) and a faded 2?", {
  mood: 'light', Component: Market, beats: [...Object.values(K), ...(EXTRA['fx-market'] ?? [])],
  sfx: [['s19:office', 'thud', 0.08], ['s21:trillion', 'riser', 0.08], ['s23:up', 'tick', 0.08], ['s24:down', 'tick', 0.08], ['s26:fiftyeight', 'coin', 0.08]] })
