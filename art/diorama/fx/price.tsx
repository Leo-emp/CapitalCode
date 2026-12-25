// ---------------------------------------------------------------- s9–s17: a currency has a price
// A) s9–s12  a jade market stall: apples, an oil can and a pair of shoes each get a price tag as named;
//            then the shoes slide away and a bundle of yen notes takes their place with its own tag — money is
//            sold like anything else; the tag reads "1 OF ONE = ? OF ANOTHER".
// B) s13–s14 two shop scales: a $1 note balanced by a pile of 158 yen coins; a £1 note balanced by $1.34.
// C) s15–s17 the units lined up by size: a tiny ¥1 coin, a $1 note, a bigger £1 note; arrows show which way
//            each price is written; the yen coin shrinks small, the pound grows big.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { EXTRA } from './extra'
import { Headline } from '../aimoney/common'
import { Arrow, Coin, FLOOR, MapWall, Note, PriceTag, Scale, Stall, Tag, X, XDefs, XGrain, Mark, cues, fadeIn, scene, FONT } from './kit'

const K = {
  simplest9: 's9:simplest', whole9: 's9:whole',
  buy10: 's10:buy', apples10: 's10:apples', oil10: 's10:oil', shoes10: 's10:shoes',
  price11: 's11:price',
  rate12: 's12:rate', price12: 's12:price', another12: 's12:another',
  dollar13: 's13:dollar', yen13: 's13:yen', fiftyeight13: 's13:fiftyeight',
  pound14: 's14:pound', dollar14: 's14:dollar', cents14: 's14:cents',
  opposite15: 's15:opposite', directions15: 's15:directions',
  yen16: 's16:yen', pound16: 's16:pound',
  habit17: 's17:habit', bigger17: 's17:bigger', smaller17: 's17:smaller', airport17: 's17:airport',
}
// # an apple, an oil can, a shoe
const Apple: React.FC<{ x: number; y: number; o?: number }> = ({ x, y, o = 1 }) => o <= 0.01 ? null : <g opacity={o} transform={`translate(${x} ${y})`}><circle cx={-22} cy={-48} r={46} fill={X.red} /><circle cx={30} cy={-44} r={42} fill="#E85A4A" /><circle cx={4} cy={-86} r={40} fill={X.redD} /><rect x={2} y={-140} width={8} height={26} rx={4} fill={X.brown} /><ellipse cx={22} cy={-130} rx={18} ry={9} fill={X.jade} /></g>
const OilCan: React.FC<{ x: number; y: number; o?: number }> = ({ x, y, o = 1 }) => o <= 0.01 ? null : <g opacity={o} transform={`translate(${x} ${y})`}><rect x={-60} y={-170} width={120} height={170} rx={12} fill={X.navyL} /><rect x={-60} y={-120} width={120} height={46} fill={X.mustard} /><rect x={-20} y={-196} width={40} height={30} rx={6} fill={X.ink} /><text x={0} y={-86} textAnchor="middle" fill={X.ink} style={{ font: `400 34px ${FONT.big}` }}>OIL</text></g>
const Shoe: React.FC<{ x: number; y: number; o?: number }> = ({ x, y, o = 1 }) => o <= 0.01 ? null : <g opacity={o} transform={`translate(${x} ${y})`}><path d="M-90 0 L-90 -70 Q-90 -100 -60 -100 L-20 -100 Q0 -60 40 -50 L90 -40 Q110 -30 110 0 Z" fill={X.sea} /><rect x={-92} y={-12} width={204} height={14} rx={6} fill="#fff" />{[-50, -30, -10].map((d) => <line key={d} x1={d} y1={-90} x2={d + 14} y2={-70} stroke="#fff" strokeWidth={5} />)}</g>

const Price: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = t.dollar13 - 6, BC = t.opposite15 - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = fadeIn(f, BC)
  const swap = easeInOut(span(f, t.rate12 - 6, t.rate12 + 10))
  const yenPile = Math.round(lerp(0, 9, span(f, t.yen13, t.fiftyeight13 + 6)))
  const poundUp = easeInOut(span(f, t.dollar14, t.cents14 + 6))
  const sizes = easeInOut(span(f, t.bigger17 - 4, t.smaller17 + 8))
  return (
    <g>
      <XDefs />
      {/* ---------------- A) money is sold like apples, oil and shoes ---------------- */}
      {A > 0 && <g opacity={A}>
        <MapWall />
        <Stall x={960} y={FLOOR + 40} s={1} o={on(f, t.whole9 - 4, 8)} />
        <Apple x={560} y={FLOOR - 205} o={on(f, t.apples10 - 3, 6)} />
        <PriceTag x={480} y={FLOOR - 420} text="$2" o={on(f, t.price11 - 4, 6)} />
        <OilCan x={860} y={FLOOR - 205} o={on(f, t.oil10 - 3, 6)} />
        <PriceTag x={790} y={FLOOR - 450} text="$90" o={on(f, t.price11, 6)} />
        <Shoe x={1200} y={FLOOR - 205} o={on(f, t.shoes10 - 3, 6) * (1 - swap)} />
        <PriceTag x={1120} y={FLOOR - 400} text="$60" o={on(f, t.price11 + 4, 6) * (1 - swap)} />
        <g opacity={swap}><Note x={1240} y={FLOOR - 300} s={0.6} color={X.red} value="1,000" sym="¥" r={-4} /><Note x={1250} y={FLOOR - 260} s={0.6} color={X.red} value="1,000" sym="¥" r={3} /></g>
        <PriceTag x={1090} y={FLOOR - 470} text="$1 = ¥158" o={on(f, t.another12 - 2, 6)} color={X.mustardL} />
        <Tag x={960} y={FLOOR + 110} text="EXAMPLE PRICES" size={30} bg={X.inkSoft} o={on(f, t.price11 - 4, 6) * (1 - swap)} />
      </g>}

      {/* ---------------- B) two prices on two scales ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <MapWall />
        <Scale x={560} y={FLOOR} s={0.78} tilt={Math.sin(f / 10) * 1.5}
          left={<Note x={0} y={-80} s={0.55} color={X.jade} value="1" sym="$" />}
          right={<g>{Array.from({ length: yenPile }, (_, k) => <Coin key={k} x={-76 + (k % 3) * 76} y={-38 - Math.floor(k / 3) * 60} r={36} />)}</g>} />
        <Tag x={560} y={FLOOR + 90} text="$1 = ¥158" size={62} bg={X.red} o={on(f, t.fiftyeight13, 8)} />
        <g opacity={on(f, t.pound14 - 4, 8)}>
          <Scale x={1380} y={FLOOR} s={0.78} tilt={Math.sin(f / 11) * 1.5}
            left={<Note x={0} y={-80} s={0.55} color={X.plum} value="1" sym="£" />}
            right={<g opacity={poundUp}><Note x={0} y={-80} s={0.5} color={X.jade} value="1" sym="$" /><Coin x={-40} y={-190} r={40} label="34¢" /></g>} />
          <Tag x={1380} y={FLOOR + 90} text="£1 = $1.34" size={62} bg={X.plum} o={on(f, t.cents14, 8)} />
        </g>
      </g>}

      {/* ---------------- C) the units by size ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <MapWall />
        <rect x={200} y={FLOOR - 20} width={1520} height={20} rx={10} fill={X.paperDD} />
        <Coin x={420} y={FLOOR - 140} r={lerp(80, 46, sizes)} label="¥1" />
        <Note x={960} y={FLOOR - 190} s={lerp(0.8, 0.8, sizes)} color={X.jade} value="1" sym="$" />
        <Note x={1480} y={FLOOR - 190} s={lerp(0.8, 1.05, sizes)} color={X.plum} value="1" sym="£" />
        <Arrow x1={520} y1={480} x2={820} y2={480} p={on(f, t.yen16, 14)} color={X.red} />
        <Tag x={670} y={420} text="¥ PER $1" size={42} bg={X.red} o={on(f, t.yen16 + 4, 8)} />
        <Arrow x1={1400} y1={480} x2={1100} y2={480} p={on(f, t.pound16, 14)} color={X.plum} />
        <Tag x={1250} y={420} text="$ PER £1" size={42} bg={X.plum} o={on(f, t.pound16 + 4, 8)} />
        <Tag x={1480} y={FLOOR + 80} text="BIGGER UNIT" size={40} bg={X.ink} o={on(f, t.bigger17, 8)} />
        <Tag x={420} y={FLOOR + 80} text="MUCH SMALLER" size={40} bg={X.ink} o={on(f, t.smaller17, 8)} />
      </g>}

      <Headline f={f} lines={[[t.simplest9, 'MONEY HAS A PRICE', X.ink, 110], [t.dollar13, '6 NOVEMBER 2026', X.ink, 104], [t.opposite15, 'WRITTEN BOTH WAYS', X.ink, 104]]} />
      <Mark f={f} at={(EXTRA['fx-price'] ?? []).map(c)} />
      <XGrain />
    </g>
  )
}

export const FX_PRICE = makePiece('fx-price', "A currency has a price: a jade market stall sells apples, an oil can and shoes with price tags, then the shoes swap for yen notes with the tag $1 = ¥158; two shop scales: a $1 note balanced by a growing pile of yen coins, a £1 note balanced by $1 and 34¢; the units lined up by size — a small ¥1 coin, a $1 note, a bigger £1 note — with arrows showing which way each price is written", {
  mood: 'light', Component: Price, beats: [...Object.values(K), ...(EXTRA['fx-price'] ?? [])],
  sfx: [['s12:another', 'pop', 0.08], ['s13:fiftyeight', 'coin', 0.1], ['s14:cents', 'coin', 0.08]] })
