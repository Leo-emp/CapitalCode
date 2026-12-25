// ---------------------------------------------------------------- s39–s45: selling shares, the Model S, the loan repaid
// A) s39–s41  the market hall: Tesla as a red pie on a pedestal; on "shares" two slices slide out to a queue of people,
//             a $17 A SHARE tag; then "what that means": the 8-slice pie is re-cut into 10 slices — the same old slice
//             (gold) visibly thinner — while coins pour into a TESLA jar on "cash"; a TOYOTA buyer adds a $50M bag.
// B) s42–s45  a sunny road: the blue Model S rolls in (JUNE 2012); the loan cheque flies back to the government
//             building with a PAID BACK, 9 YEARS EARLY stamp; a crowd looks at a PREMIUM price tag, most turn away;
//             then a long row of small cars rolls out of a factory: HUGE NUMBERS.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person } from '../aimoney/common'
import { EXTRA } from './extra'
import { Car, Cheque, CoinStack, Drafting, Factory, Mark, MarketHall, Mini, MoneyBag, PriceTag, Road, SharePie, Tag, TDefs, TGrain, T, cues, fadeIn, scene, FLOOR } from './kit'

const K = {
  june39: 's39:june', shares39: 's39:shares', public39: 's39:public', first39: 's39:first', seventeen39: 's39:seventeen',
  means40: 's40:means', share40: 's40:share', slice40: 's40:slice', selling40: 's40:selling', new40: 's40:new', cash40: 's40:cash', old40: 's40:old', less40: 's40:less',
  toyota41: 's41:toyota', fifty41: 's41:fifty', million41: 's41:million',
  money42: 's42:money', june42: 's42:june', model42: 's42:model', buyers42: 's42:buyers',
  year43: 's43:year', may43: 's43:may', paid43: 's43:paid', back43: 's43:back', loan43: 's43:loan', nine43: 's43:nine', early43: 's43:early',
  premium44: 's44:premium', family44: 's44:family', most44: 's44:most', people44: 's44:people',
  step45: 's45:step', three45: 's45:three', cheaper45: 's45:cheaper', building45: 's45:building', huge45: 's45:huge', numbers45: 's45:numbers',
}
// # a pie cut into n equal slices with slice 0 gold
const Cut: React.FC<{ x: number; y: number; r: number; n: number; o?: number }> = ({ x, y, r, n, o = 1 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y})`}><ellipse cx={0} cy={r + 24} rx={r} ry={18} fill="#000" opacity={0.14} />
    {Array.from({ length: n }, (_, k) => { const a0 = (k / n) * Math.PI * 2 - Math.PI / 2, a1 = ((k + 1) / n) * Math.PI * 2 - Math.PI / 2
      return <path key={k} d={`M0 0 L${Math.cos(a0) * r} ${Math.sin(a0) * r} A${r} ${r} 0 0 1 ${Math.cos(a1) * r} ${Math.sin(a1) * r} Z`} fill={k === 0 ? T.sun : k >= 8 ? T.blueL : k % 2 ? T.red : '#E25A52'} stroke={T.paperL} strokeWidth={5} /> })}</g>
)

const Ipo: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const A1 = c('s40') - 4, A1b = c('s41') - 4, A2 = c('s42') - 4, B1 = c('s43') - 4, B2 = c('s44') - 4, B3 = c('s45') - 4
  const Sa = scene(f, -20, A1), Sb = scene(f, A1, A1b), Sc = scene(f, A1b, A2), Sd = scene(f, A2, B1), Se = scene(f, B2, B3), Sf = fadeIn(f, B3)
  const recut = on(f, t.new40 - 2, 14)
  const back = easeInOut(span(f, t.paid43 - 4, t.back43 + 14))
  const roll = easeInOut(span(f, t.model42 - 10, t.buyers42 + 6))
  return (
    <g>
      <TDefs />
      {/* ---------------- A) June 2010: shares for sale ---------------- */}
      {Sa > 0 && <g opacity={Sa}>
        <MarketHall />
        <rect x={500} y={760} width={440} height={140} rx={12} fill={T.paperDD} /><rect x={480} y={740} width={480} height={30} rx={10} fill={T.paperD} />
        <SharePie x={720} y={520} r={190} n={8} sold={2} t={span(f, t.shares39, t.shares39 + 18)} o={on(f, t.june39 - 4, 8)} />
        <Tag x={720} y={830} text="TESLA" size={52} bg={T.red} o={on(f, t.june39, 8)} />
        {Array.from({ length: 6 }, (_, k) => <Mini key={k} x={1200 + k * 110} y={880} s={1.1} color={[T.blue, T.green, T.coral, T.teal, T.sunD, T.blueD][k]} o={on(f, t.public39 - 4 + k * 2, 8)} />)}
        <PriceTag x={1240} y={460} text="$17 A SHARE" s={1} o={on(f, t.seventeen39 - 2, 8)} />
      </g>}
      {/* ---------------- A2) what selling new slices means ---------------- */}
      {Sb > 0 && <g opacity={Sb}>
        <Drafting />
        <Cut x={520} y={560} r={210} n={8} o={on(f, t.share40 - 4, 8)} />
        <Tag x={520} y={860} text="BEFORE: 8 SLICES" size={44} bg={T.ink} o={on(f, t.slice40 - 2, 8)} />
        <Cut x={1180} y={560} r={210} n={10} o={recut} />
        <Tag x={1180} y={860} text="AFTER: 10 SLICES" size={44} bg={T.blue} o={recut} />
        <Tag x={850} y={320} text="SAME OLD SLICE, NOW SMALLER" size={44} bg={T.sunD} o={on(f, t.old40, 8)} />
        <g opacity={on(f, t.cash40 - 4, 8)}><rect x={1490} y={460} width={260} height={340} rx={30} fill="#E9F1F7" stroke={T.steelD} strokeWidth={5} />
          <CoinStack x={1620} y={780} n={Math.round(9 * span(f, t.cash40, t.old40))} rx={100} /><Tag x={1620} y={420} text="CASH IN" size={42} bg={T.green} /></g>
      </g>}
      {/* ---------------- A3) Toyota buys $50M ---------------- */}
      {Sc > 0 && <g opacity={Sc}>
        <MarketHall />
        <SharePie x={1240} y={560} r={190} n={8} sold={1} t={span(f, t.fifty41, t.fifty41 + 16)} />
        <Person f={f} who="owner" beats={[[0, 'idle', 'neutral'], [t.toyota41, 'carry', 'smiling'], [t.million41, 'offer', 'smiling']]} x={560} y={1060} s={0.78} />
        <Tag x={560} y={520} text="TOYOTA" size={50} bg={T.ink} o={on(f, t.toyota41, 8)} />
        <MoneyBag x={lerp(720, 1000, on(f, t.million41, 14))} y={900} s={0.7} label="$50M" o={on(f, t.fifty41 - 2, 8)} />
      </g>}
      {/* ---------------- B) the Model S, June 2012 ---------------- */}
      {Sd > 0 && <g opacity={Sd}>
        <Road f={f} move={1 - roll} />
        <Car kind="sedan" x={lerp(-300, 960, roll)} y={940} s={1.35} spin={f / 12 * (1 - roll * 0.9)} o={on(f, t.money42 - 6, 6)} />
        <Tag x={960} y={540} text="MODEL S · JUNE 2012" size={56} bg={T.blue} o={on(f, t.june42, 8)} />
        <Person f={f} who="buyer" beats={[[0, 'idle', 'neutral'], [t.buyers42, 'celebrate', 'smiling']]} x={1620} y={1060} s={0.74} o={on(f, t.buyers42 - 6, 8)} />
      </g>}
      {/* ---------------- B2) loan paid back ---------------- */}
      {(f >= B1 && f < B2) && <g opacity={scene(f, B1, B2)}>
        <Drafting />
        <g transform="translate(400 880) scale(0.7)"><rect x={-300} y={-360} width={600} height={320} fill="#F3EEE4" />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={-270 + k * 104} y={-340} width={44} height={300} fill="#E3DBCB" />)}<path d="M-340 -360 L0 -470 L340 -360 Z" fill="#E3DBCB" /><rect x={-330} y={-40} width={660} height={40} fill={T.paperDD} /></g>
        <Tag x={400} y={960} text="THE GOVERNMENT" size={42} bg={T.ink} />
        <Cheque x={lerp(1400, 700, back)} y={lerp(560, 520, back) - Math.sin(back * Math.PI) * 120} s={lerp(0.9, 0.55, back)} r={-4} from="TESLA" to="U.S. GOVERNMENT" amount="LOAN REPAID" o={on(f, t.paid43 - 6, 8)} />
        <CalPageTag x={1400} y={300} text="MAY 2013" o={on(f, t.may43 - 2, 8)} />
        <g opacity={on(f, t.nine43 - 2, 8)} transform={`translate(1300 820) rotate(-6) scale(${lerp(1.4, 1, span(f, t.nine43 - 2, t.nine43 + 6))})`}><rect x={-330} y={-70} width={660} height={140} rx={16} fill="none" stroke={T.green} strokeWidth={10} /><text x={0} y={26} textAnchor="middle" fill={T.green} style={{ font: '400 84px "Bebas Neue"', letterSpacing: 4 }}>9 YEARS EARLY</text></g>
      </g>}
      {/* ---------------- B3) premium, not for most people ---------------- */}
      {Se > 0 && <g opacity={Se}>
        <Drafting />
        <Car kind="sedan" x={560} y={760} s={1.25} />
        <PriceTag x={380} y={430} text="PREMIUM" s={0.95} o={on(f, t.premium44 - 2, 8)} />
        {Array.from({ length: 21 }, (_, k) => { const x = 1100 + (k % 7) * 110, y = 560 + Math.floor(k / 7) * 160, keep = k === 3 || k === 15, away = keep ? 0 : on(f, t.most44 + (k % 5) * 2, 12)
          return <g key={k} opacity={1 - away * 0.6}><Mini x={x} y={y} s={1.0} color={keep ? T.blue : '#9AA5B6'} o={on(f, t.premium44 - 8 + k * 0.4, 6)} /></g> })}
        <Tag x={1430} y={1000} text="NOT FOR MOST PEOPLE" size={44} bg={T.red} o={on(f, t.people44 - 2, 8)} />
      </g>}
      {/* ---------------- B4) huge numbers ---------------- */}
      {Sf > 0 && <g opacity={Sf}>
        <Road f={f} />
        <Factory x={420} y={830} s={0.6} sign="STEP THREE" />
        {Array.from({ length: 9 }, (_, k) => { const at = t.huge45 - 4 + k * 3, u = easeInOut(span(f, at, at + 30)); return <Car key={k} kind="small" x={lerp(560, 760 + k * 135, u)} y={980} s={0.5} spin={f / 10} color="url(#tz-white)" o={on(f, at, 4)} /> })}
        <Tag x={1300} y={560} text="CHEAPER = HUGE NUMBERS" size={52} bg={T.blue} o={on(f, t.cheaper45, 8)} />
      </g>}
      <Headline f={f} lines={[[t.june39, 'SELLING SLICES', T.ink, 100], [t.means40, 'WHAT A SHARE IS', T.ink, 100], [t.toyota41, '+$50 MILLION', T.ink, 100], [t.june42, 'STEP TWO', T.ink, 100], [t.year43, 'PAID BACK EARLY', T.ink, 100], [t.premium44, 'STILL TOO PRICEY', T.ink, 100], [t.step45, 'STEP THREE', T.ink, 100]]} />
      <Mark f={f} at={(EXTRA['tz-ipo'] ?? []).map(c)} />
      <TGrain />
    </g>
  )
}
const CalPageTag: React.FC<{ x: number; y: number; text: string; o: number }> = ({ x, y, text, o }) => o <= 0.01 ? null : (
  <g opacity={o}><rect x={x - 140} y={y - 50} width={280} height={100} rx={16} fill={T.red} /><text x={x} y={y + 18} textAnchor="middle" fill="#fff" style={{ font: '400 54px "Bebas Neue"', letterSpacing: 3 }}>{text}</text></g>
)

export const TZ_IPO = makePiece('tz-ipo', 'Selling shares: in a market hall Tesla is a red pie on a pedestal, two slices slide out to a queue of people at $17 A SHARE; an 8-slice pie re-cut into 10 so the same gold slice is thinner while coins stack in a CASH IN jar; a Toyota buyer carries a $50M bag to the pie; the blue Model S rolls in (June 2012) to a cheering buyer; a LOAN REPAID cheque flies back to the government building, 9 YEARS EARLY stamp; a crowd looks at a PREMIUM price tag and most fade away; a STEP THREE factory rolls out a long row of small white cars', {
  mood: 'light', Component: Ipo, beats: [...Object.values(K), ...(EXTRA['tz-ipo'] ?? [])],
  sfx: [['s39:shares', 'pop', 0.08], ['s40:cash', 'coin', 0.1], ['s41:million', 'cash', 0.1], ['s42:model', 'whoosh', 0.1], ['s43:nine', 'thump', 0.1], ['s45:huge', 'swish', 0.08]] })
