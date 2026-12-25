// ---------------------------------------------------------------- s15–s19: step three — why help a rival? — and the payoff.
// A) the keynote stage: a tall blue MICROSOFT tower; a regulator with a US REGULATORS tag sweeps a giant magnifying glass over
//    it (TOO POWERFUL?); then a small candy APPLE building lights up beside it and a pointing hand marks it: A REAL RIVAL.
// B) two bars: $150M paid in 1997 → a bar that grows to ≈ $550M by 2003 (SOLD); a ×3.7 badge. C) Apple's own bar flips:
//    the red −$1B from fiscal 1997 swings up into a green +$309M PROFIT in fiscal 1998.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person, type Beat } from '../aimoney/common'
import { Stage, Vig, Headline, Chip, Glint, win, CX, FLOOR, WHITE, BONDI, TANG, GRAPE, LIME, INK, RED, GREEN, GOLD, MSBLUE, SCREEN, TXT } from './kit'

const Why: React.FC<PieceProps> = ({ f, c }) => {
  const s15 = c('s15'), why = c('s15:why'), help = c('s15:help'), rival = c('s15:rival')
  const watched = c('s16:watched'), closely = c('s16:closely'), regulators = c('s16:regulators'), powerful = c('s16:powerful'), living = c('s16:living'), apple = c('s16:apple'), real = c('s16:real'), point = c('s16:point')
  const shares = c('s17:shares'), paid = c('s17:paid'), off = c('s17:off'), sold = c('s17:sold'), n550 = c('s17:550')
  const more = c('s18:more'), three = c('s18:three'), times = c('s18:times')
  const turned = c('s19:turned'), fast = c('s19:fast'), next = c('s19:next'), profit = c('s19:profit'), n309 = c('s19:309')

  const A = win(f, s15 - 2, c('s17') - 4), B = win(f, c('s17') - 4, c('s19') - 4), Cc = on(f, c('s19') - 4, 8)
  const reg: Beat[] = [[watched - 6, 'hold', 'thinking'], [powerful, 'point', 'angry'], [point, 'idle', 'neutral']]
  const lens = lerp(-60, 60, Math.sin((f - watched) / 18))
  const grow = on(f, sold - 4, 20)
  const flip = on(f, turned, 20)
  return (
    <g>
      <Stage f={f} id="ms-why" screen={0.7} />
      {/* # A) regulators watch Microsoft — a living Apple is a rival to point to */}
      {A > 0.001 && <g opacity={A}>
        <g transform={`translate(640 ${FLOOR}) scale(${pop(f, s15 - 2)})`}>
          <rect x={-140} y={-720} width={280} height={720} rx={14} fill={MSBLUE} />
          {Array.from({ length: 10 }, (_, r) => [0, 1, 2].map((k) => <rect key={`${r}${k}`} x={-104 + k * 76} y={-680 + r * 64} width={52} height={38} rx={6} fill={(r + k + Math.floor(f / 18)) % 4 === 0 ? GOLD : '#9CC0FF'} />))}
          <rect x={-160} y={-790} width={320} height={70} rx={12} fill={WHITE} /><text y={-740} textAnchor="middle" fill={MSBLUE} style={TXT(52, 6)}>MICROSOFT</text>
        </g>
        <Person f={f} who="owner" beats={reg} x={200} y={FLOOR} s={0.72} o={on(f, watched - 6, 6)} />
        <g opacity={on(f, regulators, 6)}><Chip x={200} y={760} t="US REGULATORS" col={RED} size={38} /></g>
        <g opacity={on(f, closely - 4, 6)} transform={`translate(${640 + lens} ${760 + lens * 0.6})`}>
          <circle r={130} fill={WHITE} opacity={0.15} stroke={WHITE} strokeWidth={14} /><rect x={-14} y={124} width={28} height={180} rx={10} fill={GOLD} transform="rotate(30)" />
        </g>
        <g opacity={on(f, powerful, 6) * (1 - on(f, living, 6))}><Chip x={300} y={620} t="TOO POWERFUL?" col={RED} size={52} s={pop(f, powerful)} /></g>
        <g opacity={on(f, living - 4, 6)} transform={`translate(880 ${FLOOR}) scale(${pop(f, apple - 2)})`}>
          <path d="M-90 0 L-90 -150 Q0 -220 90 -150 L90 0 Z" fill={BONDI} opacity={0.9} /><path d="M-70 -20 L-70 -140 Q0 -190 70 -140 L70 -20 Z" fill={WHITE} opacity={0.3} />
          <rect x={-80} y={-260} width={160} height={50} rx={10} fill={INK} /><text y={-224} textAnchor="middle" fill={WHITE} style={TXT(36, 4)}>APPLE</text>
        </g>
        <g opacity={on(f, real, 6)}><Chip x={820} y={820} t="A REAL RIVAL" col={TANG} size={44} s={pop(f, real)} /></g>
        <Glint f={f} at={why} x={CX} y={520} col={SCREEN} />
        <Glint f={f} at={help} x={CX - 200} y={600} col={WHITE} />
        <Glint f={f} at={rival} x={880} y={FLOOR - 200} col={BONDI} />
        <Glint f={f} at={point} x={880} y={FLOOR - 280} col={GOLD} />
      </g>}
      {/* # B) the shares: $150M → ≈ $550M */}
      {B > 0.001 && <g opacity={B}>
        <line x1={120} y1={1160} x2={900} y2={1160} stroke={SCREEN} strokeWidth={6} />
        <rect x={200} y={1160 - lerp(0, 160, on(f, shares - 4, 12))} width={200} height={lerp(0, 160, on(f, shares - 4, 12))} rx={10} fill={MSBLUE} />
        <text x={300} y={1210} textAnchor="middle" fill={WHITE} style={TXT(40)}>1997</text>
        <g opacity={on(f, shares, 6)}><Chip x={300} y={940} t="PAID $150M" col={MSBLUE} size={42} /></g>
        <rect x={600} y={1160 - lerp(0, 590, grow)} width={200} height={lerp(0, 590, grow)} rx={10} fill={GREEN} />
        <text x={700} y={1210} textAnchor="middle" fill={WHITE} style={TXT(40)}>2003</text>
        <g opacity={on(f, n550, 6)}><Chip x={700} y={1160 - 590 - 60} t="SOLD ≈ $550M" col={GREEN} size={46} s={pop(f, n550)} /></g>
        <g opacity={on(f, times - 4, 6)} transform={`translate(450 700) scale(${pop(f, times - 4)})`}>
          <circle r={90} fill={GOLD} /><text y={26} textAnchor="middle" fill={INK} style={TXT(76)}>×3.7</text>
        </g>
        <Glint f={f} at={paid} x={300} y={1000} col={WHITE} />
        <g opacity={on(f, c('s17:by'), 6) * (1 - on(f, n550 - 4, 6))}><Chip x={700} y={520} t="BY 2003" col={TANG} size={44} s={pop(f, c('s17:by'))} /></g>
        <Glint f={f} at={c('s17:microsoft')} x={600} y={900} col={MSBLUE} />
        <Glint f={f} at={off} x={700} y={800} col={GREEN} />
        <Glint f={f} at={more} x={450} y={600} col={GOLD} />
        <Glint f={f} at={three} x={560} y={760} col={WHITE} />
      </g>}
      {/* # C) Apple turns around: -$1B → +$309M */}
      {Cc > 0.001 && <g opacity={Cc}>
        <line x1={120} y1={860} x2={900} y2={860} stroke={SCREEN} strokeWidth={6} />
        <rect x={200} y={860} width={200} height={300} rx={10} fill={RED} opacity={on(f, c('s19') - 4, 6)} />
        <text x={300} y={1210} textAnchor="middle" fill={RED} style={TXT(44)}>1997: −$1B</text>
        <rect x={600} y={860 - lerp(0, 110, flip)} width={200} height={lerp(0, 110, flip)} rx={10} fill={GREEN} />
        <text x={700} y={920} textAnchor="middle" fill={WHITE} style={TXT(44)}>1998</text>
        <g opacity={on(f, n309, 6)}><Chip x={700} y={640} t="+$309M PROFIT" col={GREEN} size={52} s={pop(f, n309)} /></g>
        <g opacity={on(f, fast, 6)}><Chip x={CX} y={500} t="A FAST TURNAROUND" col={TANG} size={46} /></g>
        <Glint f={f} at={next} x={700} y={760} col={WHITE} />
        <Glint f={f} at={profit} x={600} y={720} col={GREEN} />
      </g>}
      <Vig id="ms-why" k={0.3} />
      <Headline f={f} ink={WHITE} lines={[[s15, 'STEP 3: WHY HELP?', SCREEN, 110], [c('s17'), 'IT PAID OFF', GREEN, 120], [c('s19'), 'APPLE TURNED AROUND', WHITE, 100]]} />
    </g>
  )
}

export const MS_WHY = makePiece('ms-why', 'Step three on the dark violet keynote stage: a tall blue MICROSOFT tower with lit windows as a regulator (US REGULATORS) sweeps a giant magnifying glass over it (TOO POWERFUL?), then a small bondi-blue APPLE building lights up beside it (A REAL RIVAL); two bars on a glowing base line, PAID $150M in 1997 and a green bar growing to SOLD ≈ $550M in 2003 with a gold ×3.7 badge; last Apple\'s red 1997: −$1B bar beside a green 1998 bar rising (+$309M PROFIT, A FAST TURNAROUND).', {
  canvas: 'tall', mood: 'dark', Component: Why,
  beats: ["s15", "s15:why", "s15:help", "s15:rival", "s16:watched", "s16:closely", "s16:regulators", "s16:powerful", "s16:living", "s16:apple", "s16:real", "s16:point", "s17:shares", "s17:paid", "s17:off", "s17:sold", "s17:550", "s18:more", "s18:three", "s18:times", "s19:turned", "s19:fast", "s19:next", "s19:profit", "s19:309", "s17", "s19", "s17:by", "s17:microsoft"],
  sfx: [['s16:powerful', 'thud', 0.2], ['s16:real', 'pop', 0.2], ['s17:550', 'cash', 0.25], ['s18:times', 'pop', 0.2], ['s19:309', 'ding', 0.25]] })
