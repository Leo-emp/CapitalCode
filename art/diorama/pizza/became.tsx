// ---------------------------------------------------------------- s14–s17: step three — what those coins became.
// The green-black screen world: a big phosphor price chart. On "October" the line climbs from near zero to a glowing peak
// dot: $126,000 PER COIN; a golden coin mountain rises beside it: × 10,000 = $1.26 BILLION. On "November" the line drops
// to a lower dot (≈ $69,000) and the mountain shrinks: $689 MILLION. Then the missing top of the mountain blows away as
// orange dust: −$570 MILLION IN ABOUT A YEAR — with nobody spending a thing (a padlocked wallet sits untouched).
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Screen, Vig, Headline, Tag, CoinPile, BCoin, Glint, win, CX, FLOOR, WHITE, PHOS, PHOS2, BTC, BTC2, INK, TOMATO, BEIGE, TXT, MONO } from './kit'

const Became: React.FC<PieceProps> = ({ f, c }) => {
  const s14 = c('s14'), coins14 = c('s14:coins'), became = c('s14:became')
  const october = c('s15:october'), hit = c('s15:hit'), p126k = c('s15:126000'), times = c('s15:times'), n10k = c('s15:10000'), coins15 = c('s15:coins'), b126 = c('s15:126'), billion = c('s15:billion')
  const november = c('s16:november'), price = c('s16:price'), fallen = c('s16:fallen'), p69 = c('s16:69000'), same = c('s16:same'), worth = c('s16:worth'), m689 = c('s16:689'), million = c('s16:million')
  const half = c('s17:half'), billion17 = c('s17:billion'), gone = c('s17:gone'), year = c('s17:year'), without = c('s17:without'), spending = c('s17:spending'), thing = c('s17:thing')

  // # chart geometry: x 120..900, y 1000 (zero) .. 480 (peak)
  const X0 = 120, X1 = 900, Y0 = 1000, YP = 480
  const pts: [number, number][] = [[X0, Y0 - 2], [300, Y0 - 6], [460, Y0 - 40], [560, Y0 - 120], [640, Y0 - 260], [700, Y0 - 340], [760, YP], [820, Y0 - 330], [880, Y0 - 284]]
  const up = span(f, october - 6, hit + 10), down = span(f, november - 4, p69 + 6)
  const shown = up < 1 ? Math.floor(lerp(1, 7, up)) : lerp(7, 9, down)
  const path = pts.slice(0, Math.max(2, Math.ceil(shown))).map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(' ')
  const pile = lerp(0, 1, on(f, b126 - 10, 20)) * (1 - 0.45 * on(f, m689 - 6, 20))
  const dust = on(f, gone - 4, 30)
  return (
    <g>
      <Screen f={f} id="pz-bec" />
      {/* # the chart */}
      <g opacity={on(f, s14 - 2, 8) * (1 - on(f, half - 4, 10) * 0.65)}>
        <line x1={X0} y1={Y0} x2={X1} y2={Y0} stroke={PHOS2} strokeWidth={4} /><line x1={X0} y1={Y0} x2={X0} y2={440} stroke={PHOS2} strokeWidth={4} />
        {[2010, 2015, 2020, 2025].map((yr, k) => <text key={yr} x={X0 + 40 + k * 205} y={Y0 + 44} textAnchor="middle" fill={PHOS2} style={MONO(24)}>{yr}</text>)}
        <path d={path} fill="none" stroke={PHOS} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" opacity={on(f, october - 6, 6)} />
        <g opacity={on(f, hit, 6)}><circle cx={760} cy={YP} r={18 + 4 * Math.sin(f / 4)} fill={BTC} /><Tag x={620} y={YP - 40} t="$126,000 A COIN" col={BTC} tc={INK} size={44} s={pop(f, p126k)} /></g>
        <g opacity={on(f, p69, 6)}><circle cx={880} cy={Y0 - 284} r={16} fill={TOMATO} /><Tag x={780} y={Y0 - 200} t="≈ $69,000" col={TOMATO} size={44} s={pop(f, p69)} /></g>
        <g opacity={on(f, october - 2, 6)}><Tag x={300} y={520} t={f >= november ? 'NOV 2026' : 'OCT 2025'} col={PHOS2} tc={INK} size={40} /></g>
        <Glint f={f} at={coins14} x={X0 + 40} y={Y0 - 20} col={BTC} />
        <Glint f={f} at={became} x={460} y={Y0 - 60} col={PHOS} />
        <Glint f={f} at={price} x={860} y={Y0 - 300} col={WHITE} />
        <Glint f={f} at={fallen} x={830} y={Y0 - 320} col={TOMATO} />
      </g>
      {/* # the coin mountain at the bottom */}
      <CoinPile x={CX} y={FLOOR} k={pile} glow={on(f, b126, 10)} w={1.2} o={on(f, times - 6, 6)} />
      <g opacity={on(f, times, 6) * (1 - on(f, b126, 6))}><Tag x={CX} y={1120} t="× 10,000 COINS" col={BTC} tc={INK} size={48} s={pop(f, n10k)} /></g>
      <g opacity={on(f, b126, 6) * (1 - on(f, m689 - 4, 6))}><Tag x={CX} y={1120} t="= $1.26 BILLION" col={BTC} tc={INK} size={60} s={pop(f, b126)} /></g>
      <g opacity={on(f, m689, 6)}><Tag x={CX} y={1120} t="= $689 MILLION" col={TOMATO} size={60} s={pop(f, m689)} /></g>
      {/* # the missing top blows away */}
      {f >= gone - 4 && f < gone + 60 && Array.from({ length: 24 }, (_, i) => <circle key={i} cx={CX - 120 + (i % 8) * 34 + dust * (300 + i * 14)} cy={FLOOR - 300 + Math.floor(i / 8) * 26 - dust * (120 + (i % 5) * 30)} r={8 - dust * 5} fill={BTC} opacity={1 - dust} />)}
      <g opacity={on(f, half - 2, 6)}><Tag x={CX} y={560} t="−$570 MILLION" col={TOMATO} size={84} s={pop(f, half - 2)} /></g>
      <g opacity={on(f, year, 6)}><Tag x={CX} y={680} t="IN ABOUT A YEAR" col={PHOS2} tc={INK} size={46} /></g>
      {/* # an untouched wallet: nobody spent a thing */}
      <g opacity={on(f, without - 4, 6)} transform={`translate(820 860) scale(${pop(f, without - 4)})`}>
        <rect x={-90} y={-60} width={180} height={120} rx={18} fill={BEIGE} stroke="#B9AD92" strokeWidth={5} />
        <rect x={30} y={-24} width={60} height={48} rx={10} fill="#B9AD92" /><circle cx={56} cy={0} r={8} fill={INK} />
        <g transform="translate(-20 -100)"><path d="M-30 -10 L-30 -40 Q-30 -70 0 -70 Q30 -70 30 -40 L30 -10" fill="none" stroke={PHOS2} strokeWidth={10} /><rect x={-44} y={-14} width={88} height={64} rx={10} fill={PHOS2} /></g>
      </g>
      <g opacity={on(f, spending, 6)}><Tag x={820} y={1000} t="NOBODY SPENT IT" col={INK} size={38} s={pop(f, spending)} /></g>
      <Glint f={f} at={thing} x={820} y={800} col={PHOS} />
      <Glint f={f} at={billion17} x={CX + 260} y={560} col={WHITE} />
      <Glint f={f} at={same} x={CX + 140} y={FLOOR - 200} col={BTC} />
      <Glint f={f} at={worth} x={CX - 140} y={FLOOR - 200} col={WHITE} />
      <Glint f={f} at={million} x={CX + 200} y={1120} col={TOMATO} />
      <Glint f={f} at={coins15} x={CX - 220} y={1120} col={BTC} />
      <Glint f={f} at={billion} x={CX + 220} y={1080} col={BTC} />
      <Vig id="pz-bec" k={0.3} />
      <Headline f={f} ink={PHOS} lines={[[s14, 'STEP 3: WHAT THEY BECAME', PHOS, 92], [october, 'THE PEAK', BTC, 120], [november, 'THEN THE DROP', TOMATO, 116], [half, 'GONE', WHITE, 130]]} />
    </g>
  )
}

export const PZ_BECAME = makePiece('pz-became', 'Step three in the green-black screen world: a big phosphor price chart from 2010 to 2025 whose line climbs from near zero to a glowing orange peak dot ($126,000 A COIN, OCT 2025), while a golden coin mountain rises at the bottom (× 10,000 COINS = $1.26 BILLION); then the line drops to a red dot (≈ $69,000, NOV 2026) and the mountain shrinks (= $689 MILLION); its missing top blows away as orange dust (−$570 MILLION, IN ABOUT A YEAR) beside an untouched padlocked beige wallet (NOBODY SPENT IT).', {
  canvas: 'tall', mood: 'dark', Component: Became,
  beats: ["s14", "s14:coins", "s14:became", "s15:october", "s15:hit", "s15:126000", "s15:times", "s15:10000", "s15:coins", "s15:126", "s15:billion", "s16:november", "s16:price", "s16:fallen", "s16:69000", "s16:same", "s16:worth", "s16:689", "s16:million", "s17:half", "s17:billion", "s17:gone", "s17:year", "s17:without", "s17:spending", "s17:thing"],
  sfx: [['s15:126000', 'riser', 0.15], ['s15:126', 'cash', 0.2], ['s16:69000', 'thud', 0.25], ['s17:gone', 'whoosh', 0.25]] })
