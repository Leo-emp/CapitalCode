// ---------------------------------------------------------------- s110–s115: electricity, and why spend so much
// A) s110–s112 the night workshop: a big plug and cable; two glowing power gauges, heights to scale: TODAY (2024,
//              about 415 TWh, shown without a number) and 2030 rising to more than twice as tall: ABOUT 945 TWh;
//              then a third gauge ALL OF JAPAN TODAY, a hair shorter than the 2030 one.
// B) s113–s115 you, puzzled beside the radio-machine; on "betting" coins slide onto its side of a table and four prize
//              windows light: a better answer bubble, faster code, a microscope (research), a little robot (work done).
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person } from '../aimoney/common'
import { EXTRA } from './extra'
import { Bot, Cabinet, Coins, Mark, NightShop, RDefs, RGrain, R, Tag, Workshop, cues, fadeIn, scene } from './kit'

const K = {
  chips110: 's110:chips', electricity110: 's110:electricity', lot110: 's110:lot',
  international111: 's111:international', agency111: 's111:agency', centers111: 's111:centers', twice111: 's111:twice', electricity111: 's111:electricity', thirty111: 's111:thirty', fortyfive111: 's111:fortyfive', hours111: 's111:hours',
  slightly112: 's112:slightly', japan112: 's112:japan', today112: 's112:today',
  thinking113: "s113:thinking", spend113: 's113:spend', guessing113: 's113:guessing', machine113: 's113:machine',
  betting114: 's114:betting', worth114: 's114:worth', answers114: 's114:answers', code114: 's114:code', research114: 's114:research', work114: 's114:work',
  brings115: 's115:brings', heading115: "s115:heading",
}
const Gauge: React.FC<{ x: number; h: number; label: string; color: string; o: number; f: number }> = ({ x, h, label, color, o, f }) => o <= 0.01 ? null : (
  <g opacity={o}>
    <rect x={x - 100} y={880 - 600} width={200} height={600} rx={24} fill="#141B33" stroke="#3A4670" strokeWidth={5} />
    <rect x={x - 84} y={866 - h} width={168} height={h} rx={16} fill={color} opacity={0.85 + 0.15 * Math.sin(f / 6 + x)} />
    <rect x={x - 84} y={866 - h} width={168} height={14} rx={7} fill="#FFFFFF" opacity={0.4} />
    <text x={x} y={940} textAnchor="middle" fill="#F7F1E6" style={{ font: '400 40px "Bebas Neue"', letterSpacing: 2 }}>{label}</text>
  </g>
)
const Power: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s113') - 4
  const A = scene(f, -20, AB), Bs = fadeIn(f, AB)
  const H = 560, h24 = H * 415 / 945
  const h30 = lerp(h24, H, easeInOut(span(f, t.twice111 - 4, t.thirty111 + 10)))
  const bet = easeInOut(span(f, t.betting114 - 4, t.betting114 + 16))
  const prizes: [string, number][] = [['answer', t.answers114], ['code', t.code114], ['research', t.research114], ['work', t.work114]]
  return (
    <g>
      <RDefs dark />
      {A > 0 && <g opacity={A}>
        <NightShop f={f} />
        <g opacity={on(f, t.electricity110 - 4, 10)} transform="translate(260 600)">
          <path d="M0 120 C0 300 200 300 240 420" stroke="#11151F" strokeWidth={34} fill="none" />
          <rect x={-90} y={-120} width={180} height={240} rx={30} fill={R.steel} stroke={R.steelD} strokeWidth={6} />
          <rect x={-50} y={-210} width={26} height={100} rx={8} fill={R.brass} /><rect x={24} y={-210} width={26} height={100} rx={8} fill={R.brass} />
          <path d="M-20 -30 L20 -30 L-6 20 L26 20 L-24 90 L-6 34 L-30 34 Z" fill={R.mustard} />
        </g>
        <Gauge x={760} h={h24} label="DATA CENTERS TODAY" color={R.teal} o={on(f, t.centers111 - 4, 10)} f={f} />
        <Gauge x={1160} h={h30} label="2030" color={R.glow} o={on(f, t.twice111 - 6, 10)} f={f} />
        <Tag x={1160} y={240} text="ABOUT 945 TWh" size={52} bg={R.tomato} o={on(f, t.fortyfive111 - 2, 8)} />
        <Tag x={760} y={240} text="MORE THAN 2×" size={48} bg={R.brassD} o={on(f, t.twice111 - 2, 8) * (1 - on(f, t.slightly112 - 6, 8))} />
        <Gauge x={1560} h={H * 0.965} label="ALL OF JAPAN NOW" color={R.blueL} o={on(f, t.japan112 - 4, 10)} f={f} />
        <Tag x={1560} y={240} text="A LITTLE LESS" size={48} bg={R.blue} o={on(f, t.slightly112 - 2, 8)} />
        <text x={960} y={1050} textAnchor="middle" fill="#C9D0E6" opacity={on(f, t.agency111 - 2, 8)} style={{ font: '400 30px "Bebas Neue"', letterSpacing: 2 }}>SOURCE: INTERNATIONAL ENERGY AGENCY, ENERGY AND AI (2025)</text>
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <Workshop />
        <Person f={f} who="hero" beats={[[0, 'scratchHead', 'thinking'], [t.guessing113, 'shrug', 'thinking'], [t.betting114, 'think', 'thinking'], [t.work114, 'nodA', 'smiling', 'nodB', 16]]} x={260} y={1050} s={0.8} />
        <Cabinet x={720} y={900} s={0.6} knobs={[20, -40, 60, 0, -70, 30, 45, -20]} meter={0.6} />
        <g opacity={bet}>{[0, 1, 2].map((k) => <Coins key={k} x={lerp(1200, 900 + k * 90, bet)} y={980} n={4 - k} rx={44} />)}</g>
        {prizes.map(([k, a], i) => { const x = 1100 + (i % 2) * 360, y = 380 + Math.floor(i / 2) * 290, o = on(f, a - 4, 10)
          return <g key={k} opacity={o} transform={`translate(${x} ${y})`}>
            <circle r={120} fill="url(#rk-brass)" /><circle r={100} fill={R.paper} />
            {k === 'answer' && <g><rect x={-60} y={-40} width={120} height={70} rx={18} fill={R.teal} /><path d="M-30 30 l-10 24 l30 -24 Z" fill={R.teal} /><path d="M-26 -6 l14 14 l28 -30" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" /></g>}
            {k === 'code' && <text x={0} y={22} textAnchor="middle" fill={R.teal} style={{ font: '700 70px "JetBrains Mono"' }}>{'</>'}</text>}
            {k === 'research' && <g><rect x={6} y={-60} width={22} height={90} rx={8} fill={R.steelD} transform="rotate(-20 17 -15)" /><rect x={-40} y={40} width={90} height={14} rx={6} fill={R.steelD} /><circle cx={-6} cy={-60} r={14} fill={R.ink} /></g>}
            {k === 'work' && <Bot x={0} y={70} s={0.3} f={f} />}
            <Tag x={0} y={150} text={['BETTER ANSWERS', 'FASTER CODE', 'QUICKER RESEARCH', 'WORK DONE FOR YOU'][i]} size={32} bg={R.ink} />
          </g> })}
      </g>}
      <Headline f={f} lines={[[t.chips110, 'IT ALL NEEDS POWER', '#F7F1E6', 100], [t.thinking113, 'WHY SPEND THAT MUCH?', R.ink, 100], [t.betting114, 'THE BET', R.ink, 100]]} />
      <Mark f={f} at={(EXTRA['rk-power'] ?? []).map(c)} />
      <RGrain />
    </g>
  )
}

export const RK_POWER = makePiece('rk-power', 'Electricity: in the night workshop a big plug with a lightning bolt and cable; two glowing power gauges to scale: data centers today and 2030 rising to more than twice as tall (about 945 TWh); a third gauge, all of Japan now, a little less; then you, puzzled, beside the radio-machine (why spend that much?); coins slide onto the table as the bet, and four prize windows light on their words: better answers (a ticked bubble), faster code, quicker research (a microscope), work done for you (a little robot)', {
  mood: 'dark', Component: Power, beats: [...Object.values(K), ...(EXTRA['rk-power'] ?? [])],
  sfx: [['s110:electricity', 'impact', 0.06], ['s111:fortyfive', 'pop', 0.06], ['s114:betting', 'coin', 0.07]] })
