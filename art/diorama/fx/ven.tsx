// ---------------------------------------------------------------- s122–s131: Venezuela — inflation out of control
// A) s122–s128 a navy night: a bolivar banknote grows longer and longer as prices climb; giant scissors snip
//              three zeros off (2008), then five (2018), then six (2021) — a tally counts 3 + 5 + 6 = 14; still a
//              board reads $1 ≈ 890 bolivars; then the note unrolls into a 17-digit ribbon across the frame.
// B) s129–s131 back on paper: two price tags side by side — Turkey's shrinks (zeros taken off), Venezuela's keeps
//              growing (inflation adds them back); a currency note with a leaking hole drains coins from inside;
//              then a fourth signpost lights: TRUST.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { EXTRA } from './extra'
import { Headline } from '../aimoney/common'
import { Coin, MapWall, Note, PriceTag, Tag, X, XDefs, XGrain, Mark, cues, fadeIn, scene, FONT } from './kit'
import { Signpost } from './hook'

const K = {
  control122: 's122:control', venezuela123: 's123:venezuela',
  inflation124: 's124:inflation', three124: 's124:three', bolivar124: 's124:bolivar', thousand124: 's124:thousand',
  prices125: 's125:prices', five125: 's125:five', eighteen125: 's125:eighteen', six125: 's125:six', twentyone125: 's125:twentyone',
  fourteen126: 's126:fourteen', thirteen126: 's126:thirteen',
  even127: 's127:even', november127: 's127:november', dollar127: 's127:dollar', ninety127: 's127:ninety', bolivars127: 's127:bolivars',
  cuts128: 's128:cuts', seventeen128: 's128:seventeen', digits128: 's128:digits',
  turkey129: 's129:turkey', shorter129: 's129:shorter', inflation129: 's129:inflation', longer129: 's129:longer',
  drains130: 's130:drains', inside130: 's130:inside',
  fourth131: 's131:fourth', underneath131: 's131:underneath', hold131: 's131:hold',
}
// # big scissors
const Scissors: React.FC<{ x: number; y: number; snip: number; o?: number }> = ({ x, y, snip, o = 1 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y})`}>
    <g transform={`rotate(${-12 + snip * 12})`}><path d="M0 0 L260 -16 L250 6 Z" fill="#D7DDE5" stroke="#8D97A8" strokeWidth={3} /><circle cx={-60} cy={-40} r={40} fill="none" stroke={X.red} strokeWidth={16} /></g>
    <g transform={`rotate(${12 - snip * 12})`}><path d="M0 0 L260 16 L250 -6 Z" fill="#C3CAD4" stroke="#8D97A8" strokeWidth={3} /><circle cx={-60} cy={40} r={40} fill="none" stroke={X.red} strokeWidth={16} /></g>
    <circle r={12} fill={X.ink} />
  </g>
)

const Ven: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = t.turkey129 - 4, BC = t.drains130 - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = fadeIn(f, BC)
  // # the note's length grows with prices and jumps back at each cut
  const cutAt = [t.three124, t.five125, t.six125], cutN = [3, 5, 6]
  const cuts = cutAt.filter((a) => f >= a + 6).length
  const grow = (a: number, b: number) => easeInOut(span(f, a, b))
  const len = cuts === 0 ? lerp(420, 1000, grow(t.inflation124 - 10, t.three124)) : cuts === 1 ? lerp(500, 1100, grow(t.three124 + 8, t.five125)) : cuts === 2 ? lerp(460, 1100, grow(t.five125 + 8, t.six125)) : 520
  const snipNow = cutAt.findIndex((a) => f >= a - 4 && f < a + 10)
  const tally = cutN.slice(0, cuts).reduce((s, n) => s + n, 0)
  const ribbon = easeInOut(span(f, t.cuts128 - 4, t.digits128 + 12))
  const digits = '89,388,220,000,000,000'
  const tk = lerp(1, 0.6, easeInOut(span(f, t.shorter129 - 4, t.shorter129 + 10))), vz = lerp(1, 1.6, easeInOut(span(f, t.longer129 - 4, t.longer129 + 14)))
  const leak = (f / 18) % 1
  return (
    <g>
      <XDefs />
      {/* ---------------- A) a note that keeps growing, and three cuts ---------------- */}
      {A > 0 && <g opacity={A}>
        <MapWall dark />
        {/* # the opener: a price thermometer boiling over, until Venezuela is named */}
        <g opacity={1 - on(f, t.venezuela123 - 2, 8)} transform="translate(960 900)">
          <rect x={-50} y={-560} width={100} height={540} rx={50} fill={X.paperL} stroke={X.paperDD} strokeWidth={6} />
          <rect x={-30} y={-540 * Math.min(1, 0.3 + f / 60)} width={60} height={540 * Math.min(1, 0.3 + f / 60) - 20} rx={30} fill={X.red} />
          <circle cy={-10} r={80} fill={X.red} stroke={X.paperDD} strokeWidth={6} />
          <Tag x={0} y={-610} text="PRICES" size={44} bg={X.red} />
        </g>
        {ribbon < 0.05 && <Note x={960} y={560} s={1} w={len} color={X.sea} value={['BOLIVAR', 'BOLIVAR', 'BOLIVAR', 'BOLIVAR'][cuts]} sym="Bs" o={on(f, t.venezuela123 - 4, 8)} />}
        {snipNow >= 0 && <Scissors x={960 + len / 2 - 120} y={560} snip={(Math.sin(f / 2) + 1) / 2} />}
        {cutAt.map((a, k) => { const p = span(f, a, a + 22); return p > 0.01 && p < 0.99 ? <text key={k} x={960 + len / 2 + 60 + p * 200} y={600 + p * p * 360} fill={X.mustardL} opacity={1 - p} style={{ font: `400 70px ${FONT.big}` }}>{'0'.repeat(cutN[k])}</text> : null })}
        <g opacity={on(f, t.three124 - 4, 8)}>
          {[['2008', 3, t.three124], ['2018', 5, t.five125], ['2021', 6, t.six125]].map(([y, n, at], k) => <g key={k} opacity={on(f, (at as number) - 2, 6)}><Tag x={560 + k * 400} y={820} text={`${y}: −${n} ZEROS`} size={44} bg={[X.mustardD, X.red, X.redD][k]} /></g>)}
        </g>
        <Tag x={960} y={940} text={`${tally} ZEROS IN 13 YEARS`} size={56} bg={X.paperL} ink={X.ink} o={on(f, t.fourteen126 - 2, 8)} />
        <g opacity={on(f, t.even127 - 2, 8) * (1 - ribbon)}>
          <rect x={1280} y={260} width={460} height={150} rx={16} fill={X.paperL} /><text x={1510} y={360} textAnchor="middle" fill={X.ink} style={{ font: `400 76px ${FONT.big}` }}>{on(f, t.ninety127 - 2, 6) > 0.5 ? '$1 ≈ 890 Bs' : '$1 = ?'}</text>
          <Tag x={1510} y={450} text="NOVEMBER 2026" size={34} bg={X.inkSoft} />
        </g>
        {ribbon > 0.01 && <g>
          <rect x={960 - 880 * ribbon} y={480} width={1760 * ribbon} height={170} rx={14} fill={X.sea} />
          <text x={960} y={600} textAnchor="middle" fill="#fff" opacity={ribbon} style={{ font: `400 ${100}px ${FONT.big}`, letterSpacing: 4 }}>{digits}</text>
          <Tag x={960} y={720} text="17 DIGITS WITHOUT THE CUTS" size={46} bg={X.mustardD} o={on(f, t.seventeen128, 8)} />
        </g>}
      </g>}

      {/* ---------------- B) Turkey's tag got shorter, Venezuela's kept growing ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <MapWall />
        <g transform={`translate(520 560) scale(${tk})`}><PriceTag x={-160} y={0} text={tk < 0.8 ? '₺1' : '₺1,000,000'} s={1.3} /></g>
        <Tag x={520} y={760} text="TURKEY: ZEROS TAKEN OFF" size={40} bg={X.red} o={on(f, t.turkey129, 8)} />
        <g transform={`translate(1380 560) scale(${vz} 1)`}><PriceTag x={-160} y={0} text="Bs 890" s={1.3} color={X.redL} /></g>
        <Tag x={1380} y={760} text="INFLATION ADDS THEM BACK" size={40} bg={X.redD} o={on(f, t.inflation129, 8)} />
      </g>}
      {/* ---------------- C) draining from the inside, then trust ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <MapWall />
        <g opacity={1 - on(f, t.underneath131 - 2, 8)}>
          <Note x={760} y={520} s={1.1} color={X.sea} value="Bs" sym="Bs" />
          <circle cx={820} cy={580} r={24} fill={X.paper} />
          {[0, 1, 2].map((k) => { const p = (leak + k / 3) % 1; return <Coin key={k} x={820} y={600 + p * 300} r={26} label="Bs" o={1 - p} /> })}
        </g>
        <g opacity={on(f, t.fourth131 - 2, 8)}>{['TRADE', 'RATES', 'PRICES', 'TRUST'].map((w, j) => <Signpost key={w} x={420 + j * 360} y={900} s={1.2} text={w} color={[X.sea, X.jade, X.mustardD, X.red][j]} o={j === 3 ? on(f, t.underneath131, 8) : 0.4} />)}
          <Tag x={1500} y={970} text="FORCE FOUR" size={42} bg={X.red} o={on(f, t.hold131 - 4, 8)} /></g>
      </g>}

      <Headline f={f} lines={[[t.control122, 'OUT OF CONTROL', X.white, 112], [t.turkey129, 'SHORTER, THEN LONGER', X.ink, 108], [t.drains130, 'DRAINED FROM INSIDE', X.ink, 108], [t.fourth131, 'THE FOURTH FORCE', X.ink, 108]]} />
      <Mark f={f} at={(EXTRA['fx-ven'] ?? []).map(c)} />
      <XGrain />
    </g>
  )
}

export const FX_VEN = makePiece('fx-ven', "Venezuela at night: a bolivar note grows longer as prices climb and giant scissors snip zeros off three times — 2008 −3, 2018 −5, 2021 −6, 14 zeros in 13 years; a board $1 ≈ 890 bolivars (November 2026); the note unrolls into a 17-digit ribbon 89,388,220,000,000,000 (without the cuts); Turkey's price tag shrinks while Venezuela's stretches; a bolivar note leaks coins from a hole; four signposts with TRUST lighting up as force four", {
  mood: 'dark', Component: Ven, beats: [...Object.values(K), ...(EXTRA['fx-ven'] ?? [])],
  sfx: [['s124:three', 'crack', 0.08], ['s125:five', 'crack', 0.08], ['s125:six', 'crack', 0.08], ['s128:seventeen', 'riser', 0.08]] })
