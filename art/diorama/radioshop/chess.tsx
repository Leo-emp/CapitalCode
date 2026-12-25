// ---------------------------------------------------------------- s21–s25: rules win at chess, not in the real world
// A) s21–s23 the night workshop: a chessboard on the bench; a MAY 1997 calendar page; a tall black computer
//            cabinet DEEP BLUE on the left and a player (WORLD CHAMPION) on the right; on "beat" a gold crown lands
//            on the cabinet; a counter rolls to 200,000,000 POSITIONS A SECOND; a rule sheet RULES BY PEOPLE.
// B) s24–s25 the board's squares fly apart; in their place three messy real-world windows on their words:
//            a face, a voice wave, a tomato; a hand-written rule card hovers and gets a red cross ("nobody can").
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person } from '../aimoney/common'
import { EXTRA } from './extra'
import { CalPage, Cross, Mark, NightShop, RDefs, RGrain, R, Tag, Tomato, Workshop, cues, fadeIn, scene } from './kit'

const K = {
  neat21: 's21:neat', chess21: 's21:chess',
  may22: 's22:may', computer22: "s22:computer", deep22: 's22:deep', beat22: 's22:beat', champion22: 's22:champion', kasparov22: 's22:kasparov',
  checking23: 's23:checking', million23: 's23:million', second23: 's23:second', scoring23: 's23:scoring', rules23: 's23:rules', people23: 's23:people',
  real24: 's24:real', chessboard24: 's24:chessboard',
  nobody25: 's25:nobody', face25: 's25:face', voice25: 's25:voice', tomato25: 's25:tomato',
}
const Board: React.FC<{ x: number; y: number; s?: number; burst?: number; f?: number }> = ({ x, y, s = 1, burst = 0, f = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: 64 }, (_, k) => { const i = k % 8, j = Math.floor(k / 8), dx = (i - 3.5) * 52, dy = (j - 3.5) * 52
      const fx = dx * (1 + burst * (2 + ((k * 37) % 7) * 0.4)), fy = dy * (1 + burst * (2 + ((k * 53) % 5) * 0.5)) - burst * 120, rot = burst * ((k * 29) % 90 - 45)
      return <rect key={k} x={fx - 26} y={fy - 26} width={52} height={52} fill={(i + j) % 2 ? '#5E3A24' : '#F3DFBF'} opacity={1 - burst} transform={`rotate(${rot} ${fx} ${fy})`} /> })}
    {burst < 0.05 && <g>
      {[[-1, -2, R.ink], [1, 1, R.ink], [2, -1, '#F7F1E6'], [-2, 2, '#F7F1E6']].map(([i, j, col], k) => { const px = Number(i) * 52 - 26, py = Number(j) * 52 - 26
        return <g key={k}><ellipse cx={px} cy={py + 18} rx={18} ry={6} fill="#000" opacity={0.25} /><path d={`M${px - 16} ${py + 18} h32 l-8 -26 q10 -14 -8 -26 q-14 0 -8 26 Z`} fill={String(col)} stroke="#3F2717" strokeWidth={2} /><circle cx={px} cy={py - 34} r={10} fill={String(col)} stroke="#3F2717" strokeWidth={2} /></g> })}
    </g>}
  </g>
)
const Chess: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s24') - 4
  const A = scene(f, -20, AB), Bs = fadeIn(f, AB)
  const n = Math.round(lerp(0, 200000000, easeInOut(span(f, t.checking23, t.million23 + 4))))
  const burst = easeInOut(span(f, t.chessboard24 - 4, t.chessboard24 + 18))
  return (
    <g>
      <RDefs dark />
      {A > 0 && <g opacity={A}>
        <NightShop f={f} />
        <g opacity={on(f, t.computer22 - 4, 10)}>
          <ellipse cx={400} cy={905} rx={170} ry={20} fill="#000" opacity={0.3} />
          <rect x={260} y={380} width={280} height={520} rx={18} fill="#1B1E26" stroke="#3E4558" strokeWidth={6} />
          {Array.from({ length: 8 }, (_, k) => <rect key={k} x={290} y={420 + k * 52} width={220} height={30} rx={6} fill="#2A2F3B" />)}
          {Array.from({ length: 8 }, (_, k) => <circle key={k} cx={300 + (k % 4) * 60} cy={436 + Math.floor(k / 4) * 260} r={6} fill={Math.sin(f / 4 + k) > 0 ? '#5CE0A0' : '#2E6E58'} />)}
          <rect x={300} y={830} width={200} height={50} rx={8} fill={R.blue} /><text x={400} y={868} textAnchor="middle" fill="#fff" style={{ font: '400 40px "Bebas Neue"', letterSpacing: 3 }}>DEEP BLUE</text>
          <g opacity={on(f, t.beat22 - 2, 8)} transform={`translate(400 ${lerp(250, 360, on(f, t.beat22 - 2, 12))})`}><path d="M-60 0 L-60 -50 L-30 -20 L0 -60 L30 -20 L60 -50 L60 0 Z" fill="url(#rk-gold)" stroke={R.brassD} strokeWidth={4} /></g>
        </g>
        <Board x={960} y={640} s={0.95} f={f} />
        <rect x={720} y={860} width={480} height={30} rx={8} fill={R.woodD} />
        <g opacity={on(f, t.champion22 - 4, 10)}>
          <Person f={f} who="max" beats={[[0, 'think', 'thinking'], [t.beat22 + 6, 'despair', 'shocked'], [t.checking23, 'armsCrossed', 'worried']]} x={1540} y={1050} s={0.85} />
          <Tag x={1540} y={560} text="WORLD CHAMPION" size={44} bg={R.tomato} />
        </g>
        <CalPage x={960} y={330} top="MAY" big="1997" s={0.7} color={R.blue} o={on(f, t.may22 - 2, 8) * (1 - on(f, t.checking23 - 6, 8))} />
        <g opacity={on(f, t.checking23 - 2, 8)}><rect x={650} y={250} width={620} height={150} rx={18} fill="#0F1424" stroke={R.brass} strokeWidth={5} />
          <text x={960} y={340} textAnchor="middle" fill="#9FF0C4" style={{ font: '400 80px "JetBrains Mono"' }}>{n.toLocaleString('en-US')}</text>
          <text x={960} y={385} textAnchor="middle" fill={R.brassL} opacity={on(f, t.second23 - 2, 8)} style={{ font: '400 34px "Bebas Neue"', letterSpacing: 3 }}>POSITIONS A SECOND (UP TO)</text></g>
        <Tag x={960} y={980} text="SCORED WITH RULES BY PEOPLE" size={46} bg={R.brassD} o={on(f, t.rules23 - 2, 8)} />
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <Workshop />
        {burst < 1 && <Board x={960} y={600} s={1.1} burst={burst} />}
        {([['face', 520, t.face25], ['voice', 960, t.voice25], ['tomato', 1400, t.tomato25]] as [string, number, number][]).map(([k, x, a]) => { const o = on(f, a - 4, 10)
          return <g key={k} opacity={o} transform={`translate(${x} 620) rotate(${k === 'voice' ? 2 : k === 'face' ? -3 : 4})`}>
            <rect x={-170} y={-150} width={340} height={300} rx={14} fill="#000" opacity={0.12} transform="translate(8 10)" />
            <rect x={-170} y={-150} width={340} height={300} rx={14} fill="#FFFFFF" stroke={R.wallD} strokeWidth={3} />
            {k === 'face' && <g>{[[-70, '#F1C7A3', '#6B4A2E'], [0, '#C68B5E', '#2B2420'], [70, '#8D5B3E', '#1A1412']].map(([dx, sk, hr], q) => <g key={q} transform={`translate(${dx} ${q % 2 ? 10 : -10})`}><circle cx={0} cy={0} r={46} fill={String(sk)} /><path d="M-46 -6 q46 -70 92 0 q-20 -26 -46 -28 q-26 2 -46 28" fill={String(hr)} /><circle cx={-15} cy={4} r={5} fill={R.ink} /><circle cx={15} cy={4} r={5} fill={R.ink} /></g>)}</g>}
            {k === 'voice' && <path d={`M-140 0 ${Array.from({ length: 28 }, (_, q) => `L${-140 + q * 10.4} ${Math.sin(q * 1.3 + f / 3) * (20 + (q * 37) % 70)}`).join(' ')}`} stroke={R.teal} strokeWidth={8} fill="none" strokeLinejoin="round" />}
            {k === 'tomato' && <g><Tomato x={-80} y={-20} r={44} kind="striped" /><Tomato x={10} y={30} r={40} kind="yellow" /><Tomato x={90} y={-30} r={42} kind="shade" /></g>}
          </g> })}
        <g opacity={on(f, t.nobody25 - 4, 8)} transform="translate(960 900)"><rect x={-190} y={-50} width={380} height={100} rx={10} fill="#FFFDF5" stroke="#D8CDB5" strokeWidth={3} /><text x={0} y={16} textAnchor="middle" fill={R.ink} style={{ font: '400 46px "Bebas Neue"', letterSpacing: 2 }}>A RULE FOR EVERY…</text><Cross x={0} y={0} r={60} p={span(f, t.tomato25 + 4, t.tomato25 + 16)} /></g>
      </g>}
      <Headline f={f} lines={[[t.neat21, 'RULES WORK IN A NEAT WORLD', '#F7F1E6', 96], [t.real24, 'THE REAL WORLD IS MESSY', R.ink, 100]]} />
      <Mark f={f} at={(EXTRA['rk-chess'] ?? []).map(c)} />
      <RGrain />
    </g>
  )
}

export const RK_CHESS = makePiece('rk-chess', 'Rules win at chess: in the night workshop a chessboard sits between a tall black computer cabinet DEEP BLUE and a world champion player; a MAY 1997 page; on "beat" a gold crown lands on the cabinet and the player despairs; a counter rolls to 200,000,000 positions a second, scored with rules by people; then the board bursts apart into three messy real-world windows (faces, a voice wave, odd tomatoes) and a card "a rule for every…" gets a red cross', {
  mood: 'dark', Component: Chess, beats: [...Object.values(K), ...(EXTRA['rk-chess'] ?? [])],
  sfx: [['s22:beat', 'impact', 0.08], ['s24:chessboard', 'crack', 0.07]] })
