// ---------------------------------------------------------------- s102–s109: our own sum — $560 billion, $1.5 billion a day
// the workshop bench; gold coin towers, one coin = $20 billion (shown as a small key).
// s103 AMAZON tower rises to 11 coins (≈ $220B); s104 ALPHABET rises to 10 coins with a range bracket 195–205;
// s105 META rises to 7 coins with a range bracket 135–145; s106 "middle": brackets become 200 and 140, then the three
// towers slide together and stack into one 28-coin tower with the sum 220 + 200 + 140 = $560B;
// s107 a tag on the tower: AI = MAIN REASON IT'S GROWING (Amazon, Alphabet); s108 the tower splits into a strip of 365
// little day-slots and one day's stack: ÷ 365 = ABOUT $1.5B A DAY; s109 a dashed outline tower MICROSOFT + MORE.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { EXTRA } from './extra'
import { Coins, Mark, RDefs, RGrain, R, Tag, Workshop, cues, fadeIn, scene } from './kit'

const K = {
  how102: 's102:how', forecast102: 's102:forecast', twentysix102: 's102:twentysix',
  amazon103: 's103:amazon', twenty103: 's103:twenty', billion103: 's103:billion', centers103: 's103:centers',
  alphabet104: 's104:alphabet', ninetyfive104: 's104:ninetyfive', five104: 's104:five', billion104: 's104:billion',
  meta105: 's105:meta', thirtyfive105: 's105:thirtyfive', fortyfive105: 's105:fortyfive', billion105: 's105:billion',
  middle106: 's106:middle', range106: 's106:range', add106: 's106:add', sixty106: 's106:sixty', billion106: 's106:billion',
  every107: 's107:every', ai107: 's107:ai', amazon107: 's107:amazon', alphabet107: 's107:alphabet', reason107: 's107:reason', growing107: 's107:growing',
  divide108: 's108:divide', sixtyfive108: 's108:sixtyfive', days108: 's108:days', half108: 's108:half', billion108: 's108:billion', day108: 's108:day',
  before109: 's109:before', microsoft109: 's109:microsoft', heavily109: 's109:heavily',
}
const Capex: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s108') - 4
  const A = scene(f, -20, AB), Bs = fadeIn(f, AB)
  const mid = on(f, t.middle106 - 2, 10), merge = easeInOut(span(f, t.add106 - 4, t.add106 + 20))
  const towers: [string, number, number, number, string, string][] = [
    ['AMAZON', 520, 11, t.amazon103, '≈ $220B', '≈ $220B'], ['ALPHABET', 960, 10, t.alphabet104, '$195–205B', '$200B'], ['META', 1400, 7, t.meta105, '$135–145B', '$140B']]
  const valAt = [t.billion103, t.five104, t.fortyfive105]
  const day = on(f, t.half108 - 4, 10)
  return (
    <g>
      <RDefs />
      <Workshop />
      {A > 0 && <g opacity={A}>
        <g opacity={on(f, t.forecast102 - 2, 8) * (1 - merge)}><Coins x={1720} y={330} n={1} rx={44} /><text x={1720} y={380} textAnchor="middle" fill={R.ink} style={{ font: '400 34px "Bebas Neue"', letterSpacing: 2 }}>= $20 BILLION</text></g>
        <Tag x={300} y={330} text="2026 FORECASTS" size={46} bg={R.ink} o={on(f, t.twentysix102 - 2, 8)} />
        {towers.map(([name, x, n, a, lab, labM], i) => { const grown = Math.round(lerp(0, n, span(f, a - 2, a + 24)))
          const below = towers.slice(0, i).reduce((s, q) => s + q[2], 0), tx = lerp(x, 960, merge), ty = lerp(960, 960 - below * 24, merge)
          return <g key={name}><Coins x={tx} y={ty} n={grown} rx={90} />
            <g opacity={1 - merge}><rect x={x - 130} y={985} width={260} height={56} rx={10} fill={R.ink} opacity={on(f, a - 2, 8)} /><text x={x} y={1026} textAnchor="middle" fill="#fff" opacity={on(f, a - 2, 8)} style={{ font: '400 42px "Bebas Neue"', letterSpacing: 3 }}>{name}</text>
              <Tag x={x} y={960 - n * 24 - 70} text={mid > 0.5 && i > 0 ? labM : lab} size={48} bg={[R.tomato, R.teal, R.brassD][i]} o={on(f, valAt[i] - 2, 8)} /></g></g> })}
        <Tag x={1460} y={420} text="220 + 200 + 140 = $560 BILLION" size={50} bg={R.tomato} o={on(f, t.sixty106 - 2, 8)} />
        <Tag x={1450} y={560} text="NOT ALL AI…" size={44} bg={R.inkSoft} o={on(f, t.every107 - 2, 8)} />
        <Tag x={1450} y={680} text="BUT AI = MAIN REASON IT'S GROWING" size={40} bg={R.teal} o={on(f, t.reason107 - 2, 8)} />
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        {/* # a strip of 365 day-slots (one year), one of them lifted out as today's stack */}
        <g opacity={on(f, t.sixtyfive108 - 4, 10)}>{Array.from({ length: 365 }, (_, k) => { const col = k % 73, row = Math.floor(k / 73)
          return <rect key={k} x={230 + col * 20} y={330 + row * 26} width={16} height={20} rx={3} fill={k === 0 ? R.tomato : R.brass} opacity={k === 0 ? 1 : 0.75} /> })}
          <Tag x={960} y={500} text="÷ 365 DAYS" size={52} bg={R.ink} /></g>
        <g opacity={day}>
          <path d={`M240 ${340} C 300 600 600 700 ${lerp(240, 760, day)} 820`} stroke={R.tomato} strokeWidth={6} fill="none" strokeDasharray="14 10" />
          <Coins x={760} y={960} n={Math.round(lerp(0, 4, span(f, t.half108, t.billion108 + 6)))} rx={90} />
          <Tag x={1180} y={760} text="ABOUT $1.5 BILLION A DAY" size={58} bg={R.tomato} o={on(f, t.billion108 - 2, 8)} />
        </g>
        <g opacity={on(f, t.microsoft109 - 4, 10)}>
          <rect x={1620} y={620} width={200} height={330} rx={16} fill="none" stroke={R.inkSoft} strokeWidth={6} strokeDasharray="20 14" />
          <Tag x={1720} y={1010} text="MICROSOFT + MORE" size={40} bg={R.inkSoft} />
        </g>
      </g>}
      <Headline f={f} lines={[[t.how102, 'HOW WE GOT $560 BILLION', R.ink, 100], [t.divide108, 'PER DAY', R.ink, 100]]} />
      <Mark f={f} at={(EXTRA['rk-capex'] ?? []).map(c)} />
      <RGrain />
    </g>
  )
}

export const RK_CAPEX = makePiece('rk-capex', "Our own sum on the bench, one gold coin = $20 billion: an Amazon tower rises to 11 coins (≈ $220B), Alphabet to 10 with a $195–205B range, Meta to 7 with $135–145B; the ranges become their middles ($200B, $140B), the three towers slide together into one 28-coin tower: 220 + 200 + 140 = $560 billion; not all AI, but AI = main reason it's growing; then a strip of 365 day-slots (÷ 365 days) with one lifted out as one day's stack: about $1.5 billion a day; a dashed outline tower: Microsoft + more", {
  mood: 'light', Component: Capex, beats: [...Object.values(K), ...(EXTRA['rk-capex'] ?? [])],
  sfx: [['s106:billion', 'cash', 0.07], ['s108:billion', 'coin', 0.07]] })
