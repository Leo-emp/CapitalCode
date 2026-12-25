// ---------------------------------------------------------------- s72–s92: force two — interest rates
// A) s72–s74 two central bank buildings side by side (FED, BANK OF JAPAN), each with a rate dial; a savings jar
//            and a loan paper hang beneath (what you earn, what you pay).
// B) s75–s81 two greenhouses of savings: COUNTRY A 4% grows tall plants with coins, COUNTRY B 1% stays short;
//            an investor wheels a $10M cart from B to A; A's flag rises on a pole, B's sinks (example).
// C) s82–s92 the real yen: a big dial "YEN PER $1" swings from 115 (early 2022) to 162 (July 2024); beside it
//            two rate towers — Fed climbs from ~0 to 5.25–5.5%, BoJ stays at −0.1% — the gap bracket opens; then
//            2026: BoJ climbs to 1.25%, Fed 3.75–4%, the gap shrinks but stays; the dial rests near 158.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { EXTRA } from './extra'
import { Headline, Person } from '../aimoney/common'
import { CentralBank, Coin, FLOOR, Garden, Gauge, Greenhouse, MapWall, Note, Tag, X, XDefs, XGrain, Mark, cues, fadeIn, scene, FONT } from './kit'

const K = {
  central72: 's72:central', rate72: 's72:rate',
  america73: 's73:america', federal73: 's73:federal', japan73: 's73:japan', bank73: 's73:bank',
  earn74: 's74:earn', savings74: 's74:savings', pay74: 's74:pay', loans74: 's74:loans',
  investor75: 's75:investor', ten75: 's75:ten', park75: 's75:park', example75: 's75:example',
  a76: 's76:a', four76: 's76:four', b76: 's76:b', one76: 's76:one',
  four77: 's77:four', hundred77: 's77:hundred', one77: 's77:one', thousand77: 's77:thousand',
  same78: 's78:same', times78: 's78:times',
  one79: 's79:one', sell79: 's79:sell',
  two80: 's80:two', buy80: 's80:buy', savings80: 's80:savings',
  three81: 's81:three', rises81: 's81:rises', falls81: 's81:falls',
  exactly82: 's82:exactly', yen82: 's82:yen',
  early83: 's83:early', fifteen83: 's83:fifteen',
  prices84: "s84:america's", raised84: 's84:raised', zero84: 's84:zero', march84: 's84:march', five84: 's84:five', july84: 's84:july',
  follow85: "s85:didn't", below85: 's85:below', minus85: 's85:minus', march85: 's85:march',
  gap86: 's86:gap', five86: 's86:five',
  investors87: 's87:investors', sold87: 's87:sold', higher87: 's87:higher',
  july88: 's88:july', sixtytwo88: 's88:sixtytwo',
  same89: 's89:same', quarter89: 's89:quarter',
  raising90: 's90:raising', september90: 's90:september', five90: 's90:five', ninetyfive90: 's90:ninetyfive',
  america91: "s91:america's", three91: 's91:three', four91: 's91:four',
  gap92: 's92:gap', still92: 's92:still', weakest92: 's92:weakest', forty92: 's92:forty',
}
// # a flag on a pole that rises or sinks
const Flag: React.FC<{ x: number; y: number; h: number; color: string; text: string; o?: number; left?: boolean }> = ({ x, y, h, color, text, o = 1, left }) => o <= 0.01 ? null : (
  <g opacity={o}><rect x={x - 5} y={y - 420} width={10} height={420} fill={X.inkSoft} /><g transform={`translate(${x} ${y - 80 - h * 300}) scale(${left ? -1 : 1} 1)`}><path d="M5 0 L150 0 L130 40 L150 80 L5 80 Z" fill={color} /></g><g transform={`translate(${x + (left ? -150 : 0)} ${y - 80 - h * 300})`}><text x={left ? 82 : 70} y={56} textAnchor="middle" fill="#fff" style={{ font: `400 44px ${FONT.big}` }}>{text}</text></g></g>
)
// # a rate tower: a tall glass tube filling up to a level (0..6 percent scale)
const Tower: React.FC<{ x: number; y: number; v: number; color: string; name: string; label: string; o?: number }> = ({ x, y, v, color, name, label, o = 1 }) => {
  if (o <= 0.01) return null
  const H = 440, zero = y - 70, px = (p: number) => zero - (p / 6) * H
  return <g opacity={o}>
    <rect x={x - 70} y={px(6) - 10} width={140} height={H + 30} rx={20} fill="#fff" stroke={X.paperDD} strokeWidth={5} />
    {v >= 0 ? <rect x={x - 56} y={px(v)} width={112} height={zero - px(v)} rx={10} fill={color} /> : <rect x={x - 56} y={zero} width={112} height={Math.max(8, (-v / 6) * H)} rx={6} fill={color} />}
    <rect x={x - 90} y={zero - 2} width={180} height={4} fill={X.ink} />
    <text x={x} y={px(Math.max(v, 0)) - 24} textAnchor="middle" fill={X.ink} style={{ font: `400 60px ${FONT.big}` }}>{label}</text>
    <Tag x={x} y={y + 30} text={name} size={40} bg={color} />
  </g>
}

const Rates: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = t.investor75 - 6, BC = t.exactly82 - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = fadeIn(f, BC)
  // # B: greenhouses
  const growA = easeInOut(span(f, t.four76, t.hundred77 + 10)), growB = easeInOut(span(f, t.one76, t.thousand77 + 10)) * 0.25
  const cart = easeInOut(span(f, t.sell79, t.savings80 + 10))
  const flagA = easeInOut(span(f, t.rises81 - 2, t.rises81 + 14)), flagB = easeInOut(span(f, t.falls81 - 2, t.falls81 + 14))
  // # C: the dial + towers
  const yen = f < t.july88 ? lerp(115, 115, 0) + (162 - 115) * easeInOut(span(f, t.investors87, t.july88)) : f < t.raising90 ? 162 : lerp(162, 158, easeInOut(span(f, t.still92, t.forty92 + 10)))
  const fed = f < t.raised84 ? 0.1 : f < t.raising90 ? lerp(0.1, 5.375, easeInOut(span(f, t.raised84, t.july84 + 10))) : lerp(5.375, 3.875, easeInOut(span(f, t.america91, t.four91 + 8)))
  const boj = f < t.raising90 ? -0.1 : lerp(-0.1, 1.25, easeInOut(span(f, t.september90, t.five90 + 10)))
  const fedLab = f < t.raised84 + 4 ? '~0%' : f < t.america91 ? '5.25–5.5%' : '3.75–4%'
  const bojLab = f < t.september90 ? '−0.1%' : '1.25%'
  const gapO = on(f, t.gap86 - 2, 8)
  return (
    <g>
      <XDefs />
      {/* ---------------- A) every central bank sets a key rate ---------------- */}
      {A > 0 && <g opacity={A}>
        <MapWall />
        <CentralBank x={560} y={FLOOR - 80} s={0.9} name="FEDERAL RESERVE" rate={on(f, t.federal73, 6) > 0.5 ? 'RATE' : '%'} o={on(f, t.central72 - 4, 8)} />
        <CentralBank x={1360} y={FLOOR - 80} s={0.9} name="BANK OF JAPAN" rate="RATE" color={X.redD} o={on(f, t.japan73 - 2, 8)} />
        <Tag x={560} y={FLOOR + 10} text="AMERICA" size={40} bg={X.navy} o={on(f, t.america73, 8)} />
        <Tag x={1360} y={FLOOR + 10} text="JAPAN" size={40} bg={X.redD} o={on(f, t.japan73, 8)} />
        <Tag x={760} y={FLOOR + 110} text="WHAT YOU EARN ON SAVINGS" size={36} bg={X.jadeD} o={on(f, t.savings74 - 2, 8)} />
        <Tag x={1270} y={FLOOR + 110} text="WHAT YOU PAY ON LOANS" size={36} bg={X.red} o={on(f, t.loans74 - 2, 8)} />
      </g>}

      {/* ---------------- B) country A pays 4%, country B pays 1% (example) ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <Garden />
        <Greenhouse x={380} y={FLOOR - 20} s={0.85} grow={growB} label="COUNTRY B · 1%" color={X.jadeL} o={on(f, t.investor75 - 2, 8)} lo={on(f, t.b76 - 2, 8)} />
        <Greenhouse x={1540} y={FLOOR - 20} s={0.85} grow={growA} label="COUNTRY A · 4%" o={on(f, t.investor75 - 2, 8)} lo={on(f, t.a76 - 2, 8)} />
        <Tag x={1540} y={280} text="+$400,000" size={60} bg={X.jadeD} o={on(f, t.hundred77, 8)} />
        <Tag x={380} y={280} text="+$100,000" size={60} bg={X.inkSoft} o={on(f, t.one77 + 2, 8)} />
        <Tag x={960} y={360} text="4× THE INTEREST" size={56} bg={X.ink} o={on(f, t.times78 - 2, 8) * (1 - on(f, t.one79, 6))} />
        <g transform={`translate(${lerp(840, 1140, cart)} 0)`} opacity={on(f, t.ten75 - 4, 8)}>
          <rect x={-90} y={FLOOR - 170} width={180} height={100} rx={12} fill={X.mustard} stroke={X.mustardD} strokeWidth={5} />
          <text x={0} y={FLOOR - 104} textAnchor="middle" fill={X.ink} style={{ font: `400 50px ${FONT.big}` }}>$10M</text>
          <circle cx={-50} cy={FLOOR - 56} r={20} fill={X.ink} /><circle cx={50} cy={FLOOR - 56} r={20} fill={X.ink} />
        </g>
        <Person f={f} who="investor" beats={[[0, 'idle', 'neutral'], [t.park75, 'think', 'thinking'], [t.sell79, 'push', 'neutral'], [t.savings80 + 8, 'celebrate', 'smiling']]} x={lerp(700, 1000, cart)} y={1060} s={0.6} o={on(f, t.investor75 - 4, 8)} />
        <Flag x={1860} left y={FLOOR - 20} h={flagA} color={X.jade} text="A ↑" o={on(f, t.three81 - 4, 8)} />
        <Flag x={60} y={FLOOR - 20} h={1 - flagB} color={X.inkSoft} text="B ↓" o={on(f, t.three81 - 4, 8)} />
        <Tag x={960} y={380} text="SIMPLE EXAMPLE, ROUND NUMBERS" size={30} bg={X.inkL} o={on(f, t.example75 - 2, 8) * (1 - on(f, t.times78 - 4, 6))} />
      </g>}

      {/* ---------------- C) the real yen: 115 → 162, the rate gap ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <MapWall />
        <Gauge x={520} y={720} s={0.95} v={(yen - 100) / 80} left="100" right="180" text={`¥${Math.round(yen)}`} o={on(f, t.early83 - 4, 8)} />
        <Tag x={520} y={940} text="YEN PER $1" size={44} bg={X.red} o={on(f, t.early83 - 4, 8)} />
        <Tag x={520} y={310} text={f < t.july88 ? 'EARLY 2022' : f < t.raising90 ? 'JULY 2024' : 'NOVEMBER 2026'} size={44} bg={X.ink} o={on(f, t.early83, 8)} />
        <Tower x={1180} y={FLOOR} v={fed} color={X.navy} name="FED" label={fedLab} o={on(f, t.prices84 - 4, 8)} />
        <Tower x={1560} y={FLOOR} v={boj} color={X.redD} name="BANK OF JAPAN" label={bojLab} o={on(f, t.follow85 - 4, 8)} />
        {gapO > 0.01 && <g opacity={gapO}>
          <path d={`M1300 ${FLOOR - 70 - (fed / 6) * 440} L1340 ${FLOOR - 70 - (fed / 6) * 440} L1340 ${FLOOR - 70 - (Math.max(boj, 0) / 6) * 440} L1300 ${FLOOR - 70 - (Math.max(boj, 0) / 6) * 440}`} stroke={X.mustardD} strokeWidth={8} fill="none" />
          <Tag x={1370} y={300} text={f < t.raising90 ? 'GAP: OVER 5 POINTS' : 'GAP: SMALLER, STILL THERE'} size={42} bg={X.mustardD} />
        </g>}
        <Tag x={520} y={440} text="−28.7% IN DOLLARS" size={44} bg={X.redD} o={on(f, t.quarter89 - 2, 8) * (1 - on(f, t.raising90, 8))} />
        <Tag x={520} y={440} text="NEAR A 40-YEAR LOW" size={44} bg={X.redD} o={on(f, t.weakest92, 8)} />
      </g>}

      <Headline f={f} lines={[[t.central72, 'EVERY COUNTRY SETS A RATE', X.ink, 100], [t.investor75, 'MONEY GOES WHERE IT EARNS', X.ink, 100], [t.exactly82, 'WHAT HAPPENED TO THE YEN', X.ink, 100]]} />
      <Mark f={f} at={(EXTRA['fx-rates'] ?? []).map(c)} />
      <XGrain />
    </g>
  )
}

export const FX_RATES = makePiece('fx-rates', "Force two, interest rates: the Federal Reserve and the Bank of Japan as two buildings with rate dials (what you earn on savings, what you pay on loans); two greenhouses in a garden, country A at 4% growing tall plants (+$400,000 on $10M) and country B at 1% short (+$100,000), an investor pushes a $10M cart from B to A, A's flag rises and B's sinks (simple example); the real yen: a dial of yen per dollar swings from 115 in early 2022 to 162 in July 2024 while the Fed tower fills from about 0 to 5.25–5.5% and the Bank of Japan stays at −0.1%, gap over 5 points; then 2026: BoJ 1.25%, Fed 3.75–4%, the gap smaller but there, the yen near a 40-year low", {
  mood: 'light', Component: Rates, beats: [...Object.values(K), ...(EXTRA['fx-rates'] ?? [])],
  sfx: [['s77:hundred', 'coin', 0.08], ['s81:rises', 'swish', 0.08], ['s86:five', 'thud', 0.08], ['s88:sixtytwo', 'tick', 0.08], ['s90:five', 'ding', 0.08]] })
