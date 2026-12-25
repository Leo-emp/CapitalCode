// ---------------------------------------------------------------- s93–s101: a weak yen cuts both ways; the investor's catch
// A) s93–s97 a big two-sided yen coin spins: the bright side shows a car maker (a $ from a sale turns into a
//            taller stack of ¥) and you the tourist (your $ buys a bigger shopping bag); the dark side shows an
//            energy tanker arriving with fuel barrels whose price tag climbs, and a home price tag rising; the
//            Bank of Japan's rate lever nudges up.
// B) s98–s101 the investor's catch on a navy night: the investor holds dollars earning extra interest (a small
//            stack of coins grows); the yen suddenly jumps back up and a wave washes the extra coins away;
//            a bridge of trust under the money; then a dripping tap labelled PRICES leads to the next chapter.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { EXTRA } from './extra'
import { Headline, Person } from '../aimoney/common'
import { Coin, FLOOR, Harbour, MapWall, Note, NoteStack, PriceTag, Ship, Tag, X, XDefs, XGrain, Mark, cues, fadeIn, scene, FONT } from './kit'

const K = {
  weak93: 's93:weak', bad93: 's93:bad', ways93: 's93:ways',
  car94: 's94:car', helps94: 's94:helps', dollar94: 's94:dollar', more94: 's94:more', home94: 's94:home',
  tourists95: 's95:tourists', stretch95: 's95:stretch', tokyo95: 's95:tokyo',
  energy96: 's96:energy', abroad96: 's96:abroad', fuel96: 's96:fuel', prices96: 's96:prices',
  reason97: 's97:reason', raising97: 's97:raising',
  catch98: 's98:catch', investors98: 's98:investors',
  jumps99: 's99:jumps', wiped99: 's99:wiped', back99: 's99:back',
  pull100: 's100:pull', believe100: 's100:believe', value100: 's100:value',
  eats101: 's101:eats', three101: 's101:three',
}
const Barrel: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-46} y={-130} width={92} height={130} rx={12} fill={X.ink} /><rect x={-46} y={-96} width={92} height={10} fill={X.mustard} /><rect x={-46} y={-40} width={92} height={10} fill={X.mustard} /></g>

const Weak: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const A1 = t.energy96 - 6, AB = t.catch98 - 4, BC = t.eats101 - 4
  const A = scene(f, -20, A1), A2 = scene(f, A1, AB), Bs = scene(f, AB, BC), Cs = fadeIn(f, BC)
  const stack = Math.round(lerp(6, 12, easeInOut(span(f, t.more94, t.home94 + 6))))
  const bag = lerp(0.7, 1.1, easeInOut(span(f, t.stretch95, t.tokyo95 + 8)))
  const tanker = easeInOut(span(f, t.energy96, t.abroad96 + 12))
  const fuel = Math.round(lerp(100, 140, easeInOut(span(f, t.fuel96, t.prices96 + 8))))
  const lever = easeInOut(span(f, t.raising97 - 4, t.raising97 + 12))
  const earn = Math.round(lerp(0, 5, easeInOut(span(f, t.investors98, t.jumps99))))
  const wave = easeInOut(span(f, t.jumps99, t.wiped99 + 10))
  return (
    <g>
      <XDefs />
      {/* ---------------- A) the bright side: car makers and tourists ---------------- */}
      {A > 0 && <g opacity={A}>
        <MapWall />
        <g transform="translate(960 560)" opacity={on(f, t.weak93 - 4, 8) * (1 - on(f, t.car94 - 6, 8))}>
          <ellipse rx={lerp(220, 20, (Math.sin(f / 6) + 1) / 2) + 40} ry={260} fill={X.mustard} stroke={X.mustardD} strokeWidth={12} />
          <text y={60} textAnchor="middle" fill={X.mustardD} style={{ font: `400 180px ${FONT.big}` }}>¥</text>
          <Tag x={0} y={340} text="CUTS BOTH WAYS" size={50} bg={X.ink} o={on(f, t.ways93 - 2, 8)} />
        </g>
        <g opacity={on(f, t.car94 - 4, 8)}>
          <Person f={f} who="owner" beats={[[0, 'idle', 'neutral'], [t.helps94, 'thumbsUp', 'smiling'], [t.more94, 'celebrate', 'smiling']]} x={330} y={1060} s={0.74} />
          <Note x={640} y={560} s={0.65} color={X.jade} value="1" sym="$" />
          <text x={790} y={585} fill={X.ink} style={{ font: `400 80px ${FONT.big}` }}>→</text>
          <NoteStack x={980} y={FLOOR - 20} n={stack * 2} color={X.red} w={220} />
          <Tag x={600} y={FLOOR + 80} text="CAR MAKERS: MORE YEN" size={40} bg={X.jadeD} o={on(f, t.helps94, 8)} />
        </g>
        <g opacity={on(f, t.tourists95 - 4, 8)}>
          <Person f={f} who="hero" beats={[[0, 'idle', 'smiling'], [t.stretch95, 'celebrate', 'smiling']]} x={1420} y={1060} s={0.74} />
          <g transform={`translate(1680 ${FLOOR - 10}) scale(${bag})`}><path d="M-90 0 L-110 -220 L110 -220 L90 0 Z" fill={X.red} /><path d="M-50 -220 Q0 -300 50 -220" stroke={X.redD} strokeWidth={10} fill="none" /><text y={-80} textAnchor="middle" fill="#fff" style={{ font: `400 60px ${FONT.big}` }}>TOKYO</text></g>
          <Tag x={1550} y={FLOOR + 80} text="TOURISTS: MORE FOR $" size={40} bg={X.jadeD} o={on(f, t.stretch95, 8)} />
        </g>
      </g>}
      {/* ---------------- A2) the dark side: imported energy costs more ---------------- */}
      {A2 > 0 && <g opacity={A2}>
        <Harbour />
        <Ship x={lerp(1800, 1120, tanker)} y={760} s={0.6} cars={0} flag={X.sea} />
        <g transform={`translate(${lerp(1800, 1120, tanker)} 0)`}>{[-220, -90, 40].map((d) => <Barrel key={d} x={d} y={680} s={0.9} />)}</g>
        <PriceTag x={lerp(1650, 970, tanker)} y={420} text={`FUEL ¥${fuel}`} o={on(f, t.fuel96 - 2, 8)} color={X.redL} />
        <Tag x={960} y={330} text="JAPAN IMPORTS MOST OF ITS ENERGY" size={44} bg={X.ink} o={on(f, t.abroad96 - 2, 8)} />
        <PriceTag x={300} y={560} text="PRICES ↑" o={on(f, t.prices96, 8)} color={X.redL} />
        <g opacity={on(f, t.reason97 - 4, 8)} transform="translate(560 900)">
          <rect x={-80} y={-60} width={160} height={60} rx={14} fill={X.redD} />
          <g transform={`rotate(${lerp(30, -30, lever)})`}><rect x={-12} y={-300} width={24} height={250} rx={10} fill={X.paperDD} /><circle cy={-300} r={36} fill={X.red} stroke={X.redD} strokeWidth={5} /></g>
          <Tag x={0} y={60} text="BANK OF JAPAN RATE ↑" size={36} bg={X.redD} />
        </g>
        <Tag x={1300} y={1000} text="FUEL PRICE: ILLUSTRATION" size={28} bg={X.inkL} o={on(f, t.fuel96, 8)} />
      </g>}

      {/* ---------------- B) the investor's catch ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <MapWall dark />
        <Person f={f} who="investor" beats={[[0, 'hold', 'smiling'], [t.jumps99, 'shock', 'shocked'], [t.wiped99, 'despair', 'worried'], [t.pull100, 'think', 'thinking']]} x={420} y={1060} s={0.82} />
        <Note x={860} y={600} s={0.7} color={X.jade} value="$" sym="$" />
        {Array.from({ length: earn }, (_, k) => <Coin key={k} x={1120 + k * 70 + wave * 500} y={720 - wave * 160 + Math.sin(k + f / 6) * wave * 30} r={34} label="%" o={1 - wave} />)}
        <Tag x={1270} y={520} text="EXTRA INTEREST" size={44} bg={X.jadeD} o={on(f, t.investors98, 8) * (1 - wave)} />
        <path d={`M700 ${1080 - wave * 260} Q960 ${980 - wave * 360} 1200 ${1080 - wave * 260} T1920 ${1080 - wave * 240} L1920 1080 L700 1080 Z`} fill={X.sea} opacity={wave > 0.01 ? 0.85 : 0} />
        <Tag x={1300} y={380} text="YEN JUMPS BACK UP" size={52} bg={X.red} o={on(f, t.jumps99, 8)} />
        <Tag x={960} y={240 + 60} text="ONLY IF IT HOLDS ITS VALUE" size={44} bg={X.ink} o={on(f, t.believe100, 8)} />
      </g>}
      {/* ---------------- C) bridge: what eats a currency's value ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <MapWall />
        <Note x={960} y={600} s={1.1} color={X.red} value="1,000" sym="¥" />
        {[0, 1, 2].map((k) => <circle key={k} cx={760 + k * 140} cy={560 + (k % 2) * 60} r={lerp(0, 40, on(f, t.eats101 + k * 6, 10))} fill={X.paper} />)}
        <Tag x={960} y={820} text="FORCE THREE" size={50} bg={X.mustardD} o={on(f, t.three101 - 2, 8)} />
      </g>}

      <Headline f={f} lines={[[t.weak93, 'GOOD OR BAD?', X.ink, 112], [t.energy96, 'THE OTHER SIDE', X.ink, 112], [t.catch98, 'THE CATCH', X.white, 112], [t.eats101, 'WHAT EATS VALUE', X.ink, 112]]} />
      <Mark f={f} at={(EXTRA['fx-weak'] ?? []).map(c)} />
      <XGrain />
    </g>
  )
}

export const FX_WEAK = makePiece('fx-weak', "A weak yen cuts both ways: a spinning yen coin; a car maker cheers as one dollar from a sale turns into a taller stack of yen; you the tourist cheer as your shopping bag grows in Tokyo; the other side: a tanker of fuel barrels sails into a Japanese harbour, its price tag climbs (illustration), prices rise and the Bank of Japan's red rate lever moves up; the catch, at night: an investor earning extra interest coins is shocked when the yen jumps back up and a wave washes the coins away; a yen note with holes eaten into it — force three", {
  mood: 'light', Component: Weak, beats: [...Object.values(K), ...(EXTRA['fx-weak'] ?? [])],
  sfx: [['s94:more', 'cash', 0.08], ['s96:prices', 'tick', 0.08], ['s99:jumps', 'whoosh', 0.1], ['s99:wiped', 'swish', 0.08]] })
