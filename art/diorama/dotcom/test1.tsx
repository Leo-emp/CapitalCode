// ---------------------------------------------------------------- s93–s103: test one — price per dollar of profit
// A) s93–s98 a question card 1: HOW MANY $ PER $1 OF PROFIT?; then an AI chip (NVIDIA: MOST AI CHIPS); a tall gold price
//            column $3.97 TRILLION (NOV 12, 2026) beside a coin stack $193 BILLION PROFIT (LAST 4 QUARTERS); the column
//            divides by the stack: ≈ $21 PER $1; then the top slice of the coin stack turns lilac: PART = GAINS ON INVESTMENTS.
// B) s99–s103 gold columns drawn to scale (height = dollars per $1 of profit) appear as said: CISCO 2000 208, S&P 500
//            AVERAGE 26, NVIDIA 21 (with a small dashed cap: WITHOUT GAINS, A LITTLE HIGHER), BAKERY 20, BAKERY IN THE
//            BUBBLE 200; tag NOT PRICED LIKE CISCO IN 2000.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { EXTRA } from './extra'
import { AIChip, Coins, D, DDefs, DGrain, Desk, Mark, Tag, cues, fadeIn, scene } from './kit'

const K = {
  one93: 's93:one', paying93: 's93:paying', profit93: 's93:profit',
  nvidia94: 's94:nvidia', chips94: 's94:chips', ai94: 's94:ai',
  november95: 's95:november', worth95: 's95:worth', nine95: 's95:nine', trillion95: 's95:trillion',
  four96: 's96:four', ninetythree96: 's96:ninetythree', profit96: 's96:profit',
  divide97: 's97:divide', twentyone97: 's97:twentyone', yearly97: 's97:yearly',
  catch98: 's98:catch', gains98: 's98:gains', invested98: 's98:invested', chips98: 's98:chips',
  cisco99: 's99:cisco', eight99: 's99:eight', average99: 's99:average', twentysix99: 's99:twentysix',
  first100: 's100:first', cisco100: 's100:cisco',
  gains101: 's101:gains', little101: 's101:little', nowhere101: 's101:nowhere',
  side102: 's102:side', sensible102: 's102:sensible', twenty102: 's102:twenty', nvidia102: 's102:nvidia', twentyone102: 's102:twentyone',
  height103: 's103:height', hundred103: 's103:hundred', cisco103: 's103:cisco', eight103: 's103:eight',
}
const H = 2.5 // # px per dollar of price per $1 of profit
const Test1: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s99') - 4
  const A = scene(f, -20, AB), Bs = fadeIn(f, AB)
  const card = on(f, t.one93 - 4, 8) * (1 - on(f, t.nvidia94 - 6, 8))
  const col = easeInOut(span(f, t.worth95 - 4, t.trillion95 + 12)), div = easeInOut(span(f, t.divide97 - 4, t.twentyone97 + 6))
  const bars: [string, number, number, string][] = [['BAKERY', 20, t.twenty102, D.butterD], ['NVIDIA TODAY', 21, AB + 4, D.green], ['S&P 500 AVERAGE', 26, t.average99, D.teal], ['BAKERY IN THE BUBBLE', 200, t.hundred103, D.pinkD], ['CISCO 2000', 208, t.cisco99, D.red]]
  return (
    <g>
      <DDefs />
      <Desk />
      {A > 0 && <g opacity={A}>
        <g opacity={card} transform="translate(960 560)"><rect x={-420} y={-170} width={840} height={340} rx={30} fill={D.paper} stroke={D.butterD} strokeWidth={6} /><circle cx={-420} cy={-170} r={70} fill="url(#dc-gold)" stroke={D.goldD} strokeWidth={5} /><text x={-420} y={-144} textAnchor="middle" fill={D.ink} style={{ font: '400 80px "Bebas Neue"' }}>1</text>
          <text x={0} y={-20} textAnchor="middle" fill={D.ink} style={{ font: '400 74px "Bebas Neue"', letterSpacing: 2 }}>HOW MANY $ FOR</text><text x={0} y={70} textAnchor="middle" fill={D.red} style={{ font: '400 74px "Bebas Neue"', letterSpacing: 2 }}>EACH $1 OF PROFIT?</text></g>
        <g opacity={on(f, t.nvidia94 - 4, 8)}>
          <AIChip x={360} y={560} s={1.1} f={f} />
          <Tag x={360} y={830} text="NVIDIA: MOST AI CHIPS" size={40} bg={D.ink} o={on(f, t.chips94 - 2, 8)} />
          <rect x={820} y={860 - 520 * col} width={220} height={520 * col} rx={14} fill="url(#dc-gold)" stroke={D.goldD} strokeWidth={4} />
          {div > 0 && Array.from({ length: 21 }, (_, k) => <line key={k} x1={820} x2={1040} y1={860 - k * (520 / 21) * div} y2={860 - k * (520 / 21) * div} stroke={D.goldD} strokeWidth={3} opacity={div} />)}
          <Tag x={930} y={290} text="$3.97 TRILLION · NOV 12, 2026" size={40} bg={D.red} o={on(f, t.trillion95 - 2, 8)} />
          <Coins x={1400} y={860} n={f >= t.ninetythree96 - 2 ? 5 : 0} rx={90} />
          {f >= t.catch98 - 4 && <g opacity={on(f, t.gains98 - 4, 8)}><ellipse cx={1400} cy={860 - 4 * 22 - 18} rx={90} ry={22} fill={D.lilac} /><rect x={1310} y={860 - 4 * 22 - 18} width={180} height={18} fill={D.lilac} /></g>}
          <Tag x={1400} y={640} text="$193 BILLION PROFIT" size={42} bg={D.green} o={on(f, t.ninetythree96 - 2, 8)} />
          <Tag x={1400} y={960} text="LAST 4 QUARTERS" size={34} bg={D.inkSoft} o={on(f, t.four96 - 2, 8)} />
          <Tag x={1400} y={530} text="PART: GAINS ON INVESTMENTS" size={36} bg={D.lilac} ink={D.ink} o={on(f, t.gains98 - 2, 8)} />
          <Tag x={930} y={960} text="≈ $21 PER $1" size={50} bg={D.green} o={on(f, t.twentyone97 - 2, 8)} />
        </g>
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <line x1={200} y1={860} x2={1720} y2={860} stroke={D.woodD} strokeWidth={6} />
        {bars.map(([n, v, a, colr], i) => { const x = 330 + i * 315, h = v * H * easeInOut(span(f, a - 4, a + 16)), o = on(f, a - 4, 8)
          return <g key={n} opacity={o}>
            <rect x={x - 90} y={860 - h} width={180} height={h} rx={10} fill={colr} />
            <rect x={x - 90} y={860 - h} width={180} height={12} rx={6} fill="#FFFFFF" opacity={0.35} />
            <text x={x} y={850 - h - 14} textAnchor="middle" fill={D.ink} style={{ font: '400 64px "Bebas Neue"' }}>{String(v)}</text>
            <text x={x} y={910} textAnchor="middle" fill={D.ink} style={{ font: '400 34px "Bebas Neue"', letterSpacing: 1 }}>{n}</text>
            {n === 'NVIDIA TODAY' && <rect x={x - 90} y={860 - h - 26 * on(f, t.gains101 - 4, 10)} width={180} height={26 * on(f, t.gains101 - 4, 10)} fill="none" stroke={D.green} strokeWidth={4} strokeDasharray="10 8" />}
          </g> })}
        <text x={960} y={980} textAnchor="middle" fill={D.inkSoft} style={{ font: '400 32px "Bebas Neue"', letterSpacing: 2 }}>DOLLARS OF PRICE FOR EACH $1 OF YEARLY PROFIT · BAKERY = MADE-UP EXAMPLE</text>
        <Tag x={645} y={420} text="NOT PRICED LIKE CISCO IN 2000" size={44} bg={D.green} o={on(f, t.first100 - 2, 8) * (1 - on(f, t.gains101 - 6, 8))} />
        <Tag x={645} y={420} text="WITHOUT GAINS: A LITTLE HIGHER, NOT 200" size={40} bg={D.inkSoft} o={on(f, t.little101 - 2, 8) * (1 - on(f, t.side102 - 6, 8))} />
      </g>}
      <Headline f={f} lines={[[t.one93, 'QUESTION ONE', D.ink, 110], [t.cisco99, 'SIDE BY SIDE, TO SCALE', D.ink, 100]]} />
      <Mark f={f} at={(EXTRA['dc-test1'] ?? []).map(c)} />
      <DGrain />
    </g>
  )
}

export const DC_TEST1 = makePiece('dc-test1', 'Question one, on the 1999 desk: a card 1 HOW MANY $ FOR EACH $1 OF PROFIT?; an AI chip (Nvidia: most AI chips); a tall gold price column $3.97 trillion (Nov 12, 2026) beside a $193 billion profit coin stack (last 4 quarters); the column divides into slices (≈ $21 per $1); the top coin turns lilac (part: gains on investments); then gold columns to scale, height = dollars of price per $1 of yearly profit: Cisco 2000 208, S&P 500 average 26, Nvidia today 21 with a small dashed cap (without gains: a little higher, not 200), bakery 20, bakery in the bubble 200; not priced like Cisco in 2000', {
  mood: 'light', Component: Test1, beats: [...Object.values(K), ...(EXTRA['dc-test1'] ?? [])],
  sfx: [['s97:twentyone', 'ding', 0.07], ['s99:eight', 'impact', 0.06]] })
