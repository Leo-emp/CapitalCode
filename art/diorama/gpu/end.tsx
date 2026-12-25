// ---------------------------------------------------------------- s90–s96: so, who got rich?
// A) s90–s91  your glowing $7 MILLION jar next to a single shiny chip on a pedestal — "one lucky chip" — a cross on it.
// B) s92      a long lime thread runs from a 1993 diner cup, through a dot-bulb, into today's rack: ONE IDEA, 33 YEARS.
// C) s93      you walk the road holding your jar past three cracks in it: 30 DAYS, −85%, "WASTED?" — each lights as named.
// D) s94      a chip with a FREE CUDA key on a workbench; a crowd of people arrives from the right as the bench glows.
// E) s95–s96  the fund dollar again (100 cent-dots, 8.5 lime); then you stand holding the jar steady as a storm cloud
//             passes and the sun comes out.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { EXTRA } from './extra'
import { Headline, Person } from '../aimoney/common'
import { Mini } from '../../rig/Mini'
import { Cal, Chip, Cross, Jar, Mark, Rack, Road, Room, Tag, X, XDefs, XGrain, BB, G, cues, fadeIn, scene } from './kit'
import { CentGrid, DotBulb } from './hook'

const K = {
  question90: 's90:question', nobody90: 's90:nobody', seven90: 's90:seven', million90: 's90:million',
  lucky91: 's91:lucky', because91: 's91:because', money91: 's91:money', chip91: 's91:chip',
  idea92: 's92:idea', small92: 's92:small', thirty92: 's92:thirty', years92: 's92:years',
  whole93: 's93:whole', thirty93: 's93:thirty', eightyfive93: 's93:eightyfive', crash93: 's93:crash', waste93: 's93:waste',
  predict94: 's94:predict', tool94: 's94:tool', free94: 's94:free', ready94: 's94:ready', needed94: 's94:needed',
  index95: 's95:index', slice95: 's95:slice', bet95: 's95:bet', now95: 's95:now',
  chips96: 's96:chips', holding96: 's96:holding', crash96: 's96:crash', owners96: 's96:owners', rich96: 's96:rich',
}

const End: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s92') - 4, BC = c('s93') - 4, CD = c('s94') - 4, DE = c('s95') - 4, EF = c('s96') - 4
  const A = scene(f, -20, AB), B = scene(f, AB, BC), C = scene(f, BC, CD), D = scene(f, CD, DE), E = scene(f, DE, EF), F = fadeIn(f, EF)
  const thread = span(f, t.idea92 - 4, t.years92 + 8)
  const walk = easeInOut(span(f, t.whole93 - 4, t.waste93 + 20))
  const crowd = easeInOut(span(f, t.ready94 - 6, t.needed94 + 14))
  const storm = 1 - on(f, t.owners96 - 6, 24)
  return (
    <g>
      <XDefs />
      {/* ---------------- A) not one lucky chip ---------------- */}
      {A > 0 && <g opacity={A}>
        <Room />
        <Jar x={560} y={G} s={1.1} fill={1} glow={0.6} label="≈ $7 MILLION" o={on(f, t.seven90 - 4, 8)} />
        <g opacity={on(f, t.because91 - 2, 8)}><rect x={1240} y={700} width={280} height={200} rx={10} fill={X.paperD} stroke={X.paperDD} strokeWidth={5} /><Chip x={1380} y={560} s={0.5} lit={1} o={on(f, t.money91 - 2, 8)} />
          <Tag x={1380} y={860 - 0} text="ONE LUCKY CHIP?" size={36} bg={X.ink} /></g>
        <Cross x={1380} y={560} r={110} p={span(f, t.chip91, t.chip91 + 12)} />
      </g>}

      {/* ---------------- B) one idea, 33 years ---------------- */}
      {B > 0 && <g opacity={B}>
        <Room />
        <g transform="translate(300 620)"><path d="M-60 -90 L60 -90 L50 0 L-50 0 Z" fill="#fff" stroke={X.coralD} strokeWidth={6} /><path d="M60 -70 q40 0 40 30 q0 30 -40 30" stroke={X.coralD} strokeWidth={8} fill="none" /></g>
        <text x={300} y={720} textAnchor="middle" fill={X.ink2} style={BB(44)}>1993</text>
        <DotBulb x={960} y={660} s={0.7} lit={on(f, t.small92, 10)} o={on(f, t.idea92 - 2, 8)} />
        <Rack x={1620} y={G} s={0.62} lit={thread > 0.9 ? 9 : 0} f={f} o={on(f, t.thirty92 - 4, 8)} />
        <text x={1620} y={G + 70} textAnchor="middle" fill={X.ink2} style={BB(44)} opacity={on(f, t.years92 - 4, 8)}>2026</text>
        <path d="M380 560 C 600 460 760 520 860 520 M1060 520 C 1200 520 1360 440 1480 480" stroke={X.lime} strokeWidth={14} fill="none" strokeLinecap="round" strokeDasharray="1300" strokeDashoffset={1300 * (1 - thread)} />
        <Tag x={960} y={340} text="ONE IDEA · 33 YEARS" size={50} bg={X.limeD} o={on(f, t.years92 - 2, 8)} />
      </g>}

      {/* ---------------- C) the road with three cracks ---------------- */}
      {C > 0 && <g opacity={C}>
        <Road />
        {[[620, 1000, '30 DAYS', t.thirty93], [960, 820, '−85%', t.eightyfive93], [1180, 690, 'WASTED?', t.waste93]].map(([x, y, txt, at], k) => <g key={k} opacity={on(f, (at as number) - 4, 8)}>
          <path d={`M${(x as number) - 110} ${y} l50 -16 l30 20 l40 -18 l40 22 l40 -14`} stroke={X.charD} strokeWidth={10} fill="none" />
          <Tag x={(x as number) + (k === 0 ? -260 : 260)} y={(y as number) - 20} text={txt as string} size={44} bg={X.red} /></g>)}
        <Person f={f} who="investor" beats={[[0, 'hold', 'worried'], [t.eightyfive93, 'nervous', 'worried'], [t.waste93 + 10, 'confident', 'smiling']]} x={lerp(380, 820, walk)} y={lerp(1180, 1000, walk)} s={lerp(0.85, 0.6, walk)} />
      </g>}

      {/* ---------------- D) built the tool, made it free, was ready ---------------- */}
      {D > 0 && <g opacity={D}>
        <Room />
        <rect x={300} y={720} width={760} height={30} rx={8} fill="#8A6A44" />
        <Chip x={560} y={600} s={0.6} lit={on(f, t.tool94 - 2, 10)} o={on(f, t.tool94 - 6, 8)} />
        <g opacity={on(f, t.free94 - 2, 8)}><rect x={760} y={560} width={220} height={90} rx={14} fill={X.limeD} /><text x={870} y={622} textAnchor="middle" fill="#fff" style={BB(46)}>CUDA · FREE</text></g>
        <circle cx={680} cy={640} r={lerp(0, 420, on(f, t.ready94, 16))} fill="url(#gx-halo)" opacity={0.6} />
        {Array.from({ length: 8 }, (_, k) => <Mini key={k} look={['worker', 'buyer', 'owner', 'hero', 'investor'][k % 5]} x={lerp(2100 + k * 60, 1180 + (k % 4) * 150, crowd)} y={G - (k >> 2) * 40} scale={1} frame={f} seed={k + 120} mood="happy" />)}
        <Tag x={1500} y={360} text="THE WORLD NEEDED IT" size={44} bg={X.ink} o={on(f, t.needed94, 8)} />
      </g>}

      {/* ---------------- E) your slice ---------------- */}
      {E > 0 && <g opacity={E}>
        <Room />
        <CentGrid x={440} y={300} cell={52} lit={lerp(0, 8.5, span(f, t.slice95 - 4, t.bet95 + 6))} />
        <Tag x={1420} y={500} text="YOUR SLICE OF THE BET" size={48} bg={X.limeD} o={on(f, t.slice95, 8)} />
      </g>}

      {/* ---------------- F) holding on ---------------- */}
      {F > 0 && <g opacity={F}>
        <Room />
        <g opacity={storm}>
          {[[700, 260, 150], [880, 220, 190], [1080, 260, 150]].map(([x, y, r], k) => <circle key={k} cx={x} cy={y + 60} r={r} fill="#8E96A6" />)}
          {Array.from({ length: 14 }, (_, k) => { const p = ((f / 14) + k / 14) % 1; return <line key={k} x1={620 + k * 40} y1={360 + p * 440} x2={600 + k * 40} y2={400 + p * 440} stroke={X.skyD} strokeWidth={5} opacity={0.6} /> })}
        </g>
        <circle cx={1560} cy={320} r={lerp(40, 130, 1 - storm)} fill={X.butter} opacity={1 - storm} />
        <Person f={f} who="investor" beats={[[0, 'hold', 'worried'], [t.holding96, 'hold', 'worried'], [t.owners96, 'confident', 'smiling'], [t.rich96, 'celebrate', 'smiling']]} x={880} y={1060} s={0.85} />
        <Jar x={1200} y={G} s={0.9} fill={1} glow={1 - storm} label="HELD ON" />
        <Tag x={480} y={420} text="THE CHIPS MADE NVIDIA RICH" size={38} bg={X.ink} o={on(f, t.chips96, 8) * (1 - on(f, t.holding96, 8))} />
        <Tag x={480} y={420} text="HOLDING ON MADE OWNERS RICH" size={38} bg={X.limeD} o={on(f, t.holding96 + 2, 8)} />
      </g>}

      <Headline f={f} lines={[[c('s90'), 'SO, WHO GOT RICH?', X.ink, 110], [c('s92'), 'ONE IDEA', X.ink, 120], [c('s93'), 'TO OWN IT THE WHOLE WAY', X.ink, 104], [c('s94'), 'READY WHEN IT MATTERED', X.ink, 104], [c('s95'), 'AND YOU', X.ink, 120], [c('s96'), 'THE REAL ANSWER', X.ink, 120]]} />
      <Mark f={f} at={(EXTRA['gx-end'] ?? []).map(c)} />
      <XGrain />
    </g>
  )
}

export const GX_END = makePiece('gx-end', 'Payoff: your glowing ≈ $7 MILLION jar beside one shiny chip on a pedestal (one lucky chip?) that gets crossed out; a lime thread from a 1993 diner cup through a dot-bulb to a 2026 rack: one idea, 33 years; you walk a road past three cracks — 30 DAYS, −85%, WASTED?; a chip with a CUDA · FREE key on a workbench glows as a crowd arrives (the world needed it); the fund dollar of 100 cent-dots with 8.5 lime: your slice of the bet; you hold your jar (HELD ON) steady as a storm cloud passes and the sun comes out — the chips made Nvidia rich, holding on made owners rich', {
  mood: 'light', Component: End, beats: [...Object.values(K), ...(EXTRA['gx-end'] ?? [])],
  sfx: [['s96:rich', 'chime', 0.06]] })
