// ---------------------------------------------------------------- s1–s4: the hook — two pizzas, 10,000 bitcoin.
// A) the pizzeria: two pizza boxes slide onto the wood counter and open; a small price tag A FEW DOZEN $. B) a man sets
//    down a heap of orange coins beside them: 10,000 BITCOIN. C) the heap glows and swells into a golden mountain that
//    fills the counter — $1.26 BILLION AT THE PEAK. D) you facepalm (careless?). E) a beige 2010 monitor flickers on: 2010;
//    a tick appears (not careless then); three pizza slices pop in numbered 1, 2, 3.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person, type Beat } from '../aimoney/common'
import { Pizzeria, Vig, Headline, Tag, PizzaBox, CoinPile, BCoin, CRT, Glint, win, CX, FLOOR, WHITE, WOOD, WOOD2, BTC, BTC2, INK, PHOS, CHEESE, CRUST, TOMATO, BASIL, TXT, MONO } from './kit'

const Hook: React.FC<PieceProps> = ({ f, c }) => {
  const pizzas = c('s1:pizzas'), cost = c('s1:cost'), dozen = c('s1:dozen'), right = c('s1:right'), man = c('s1:man'), paid = c('s1:paid'), pizzas2 = c('s1:pizzas#2'), n10k = c('s1:10000'), bitcoin = c('s1:bitcoin')
  const peak = c('s2:peak'), coins = c('s2:coins'), worth = c('s2:worth'), n126 = c('s2:126')
  const thinking = c('s3:thinking'), anyone = c('s3:anyone'), careless = c('s3:careless')
  const s4 = c('s4'), careless4 = c('s4:careless'), all = c('s4:all'), why = c('s4:why'), three = c('s4:three'), steps = c('s4:steps')

  const A = win(f, 0, thinking - 4), Cc = win(f, thinking - 4, s4 - 2), E = on(f, s4 - 2, 8)
  const pileK = lerp(0.22 * on(f, n10k - 4, 14), 1, on(f, peak - 4, 30))
  const guy: Beat[] = [[man - 6, 'idle', 'neutral'], [paid, 'offer', 'smiling'], [peak, 'shock', 'shocked']]
  const you: Beat[] = [[thinking - 4, 'think', 'thinking'], [anyone, 'facepalm', 'shocked'], [careless, 'shrug', 'thinking']]
  return (
    <g>
      <Pizzeria f={f} id="pz-hook" />
      {/* # the counter */}
      <rect x={60} y={FLOOR - 230} width={880} height={40} rx={10} fill={WOOD} opacity={A} /><rect x={80} y={FLOOR - 190} width={840} height={190} fill={WOOD2} opacity={A * 0.9} />
      {A > 0.001 && <g opacity={A}>
        <PizzaBox x={lerp(-200, 260, on(f, pizzas - 6, 16))} y={FLOOR - 230} s={0.8} open={on(f, cost, 12) * (1 - on(f, peak, 10))} />
        <PizzaBox x={lerp(-200, 260, on(f, pizzas - 2, 16))} y={FLOOR - 278} s={0.8} r={-3} open={0} />
        <g opacity={on(f, dozen - 4, 6) * (1 - on(f, man, 6))}><Tag x={260} y={760} t="A FEW DOZEN $" col={BASIL} size={50} s={pop(f, dozen - 4)} /></g>
        <Person f={f} who="hero" beats={guy} x={820} y={FLOOR - 190} s={0.6} o={on(f, man - 6, 6) * (1 - on(f, peak, 10))} />
        <CoinPile x={lerp(620, CX + 80, on(f, peak - 4, 30))} y={FLOOR - 230} k={pileK} o={on(f, n10k - 4, 6)} glow={on(f, peak, 20)} w={lerp(1, 1.3, on(f, peak, 30))} />
        <g opacity={on(f, n10k, 6) * (1 - on(f, peak - 4, 6))}><Tag x={620} y={760} t="10,000 BITCOIN" col={BTC} size={56} s={pop(f, n10k)} /></g>
        <g opacity={on(f, n126 - 2, 6)}><Tag x={CX} y={560} t="$1.26 BILLION" col={BTC} size={80} s={pop(f, n126 - 2)} /></g>
        <g opacity={on(f, n126 + 10, 6)}><Tag x={CX} y={670} t="AT THE PEAK" col={INK} size={44} /></g>
        <Glint f={f} at={right} x={360} y={900} col={CHEESE} />
        <Glint f={f} at={pizzas2} x={180} y={940} col={WHITE} />
        <Glint f={f} at={bitcoin} x={700} y={900} col={BTC} />
        <Glint f={f} at={coins} x={CX + 200} y={700} col={WHITE} />
        <Glint f={f} at={worth} x={CX - 200} y={760} col={BTC} />
      </g>}
      {/* # careless? */}
      {Cc > 0.001 && <g opacity={Cc}>
        <CoinPile x={700} y={FLOOR} k={0.8} glow={1} />
        <Person f={f} who="investorF" beats={you} x={230} y={FLOOR} s={0.8} />
        <g opacity={on(f, careless, 6)}><Tag x={260} y={600} t="CARELESS?" col={TOMATO} size={60} s={pop(f, careless)} /></g>
      </g>}
      {/* # 2010 — not careless at all; three steps */}
      {E > 0.001 && <g opacity={E}>
        <g opacity={1 - on(f, three - 4, 8)}>
          <CRT x={CX} y={FLOOR} s={0.9 * pop(f, s4 - 2)}>
            <text y={20} textAnchor="middle" fill={PHOS} style={MONO(110)}>{f >= c('s4:in') ? '2010' : '_'}</text>
            <text y={110} textAnchor="middle" fill={PHOS} style={MONO(34)} opacity={on(f, careless4, 6)}>{f >= all ? 'not careless.' : 'careless?'}</text>
          </CRT>
        </g>
        {[0, 1, 2].map((k) => <g key={k} opacity={on(f, three + k * 4, 6)} transform={`translate(${200 + k * 300} 800) scale(${pop(f, three + k * 4)}) rotate(${-10 + k * 10})`}>
          <path d="M0 -150 L120 110 Q0 150 -120 110 Z" fill={CHEESE} stroke={CRUST} strokeWidth={10} strokeLinejoin="round" />
          <path d="M-120 110 Q0 150 120 110 L126 124 Q0 166 -126 124 Z" fill={CRUST} />
          {[[-30, 20], [30, 60], [0, -40]].map(([px, py], j) => <circle key={j} cx={px} cy={py} r={14} fill={TOMATO} />)}
          <text y={90} textAnchor="middle" fill={INK} style={TXT(110)}>{k + 1}</text>
          <Glint f={f} at={steps + k * 3} x={60} y={-100} />
        </g>)}
        <Glint f={f} at={why} x={CX + 220} y={600} col={PHOS} />
      </g>}
      <Vig id="pz-hook" k={0.2} />
      <Headline f={f} lines={[[pizzas, 'TWO PIZZAS', INK, 120], [n10k, '= 10,000 BITCOIN', BTC2, 110], [peak, 'LATER WORTH…', INK, 116], [thinking, 'HOW CARELESS?', INK, 116], [s4, 'BUT IN 2010…', INK, 116], [three, '3 STEPS', INK, 120]]} />
    </g>
  )
}

export const PZ_HOOK = makePiece('pz-hook', 'Hook in a warm pizzeria (butter-cream wall, red and white tiles, a soft green neon PIZZA sign, a wood counter, red-checked floor): two pizza boxes slide onto the counter and one opens on a cheesy pizza (A FEW DOZEN $), a man sets an orange coin heap beside them (10,000 BITCOIN), and the heap glows and swells into a golden mountain ($1.26 BILLION, AT THE PEAK); you facepalm beside the glowing pile (CARELESS?); a beige 2010 CRT monitor flickers on with phosphor-green 2010 and not careless.; three pizza slices pop in numbered 1, 2, 3.', {
  canvas: 'tall', mood: 'light', Component: Hook,
  beats: ["s1:pizzas", "s1:cost", "s1:dozen", "s1:right", "s1:man", "s1:paid", "s1:pizzas#2", "s1:10000", "s1:bitcoin", "s2:peak", "s2:coins", "s2:worth", "s2:126", "s3:thinking", "s3:anyone", "s3:careless", "s4", "s4:careless", "s4:all", "s4:why", "s4:three", "s4:steps", "s4:in"],
  sfx: [['s1:pizzas', 'whoosh', 0.15], ['s1:10000', 'coin', 0.25], ['s2:126', 'cash', 0.25], ['s4:in', 'click', 0.2], ['s4:three', 'pop', 0.25]] })
