// ---------------------------------------------------------------- s5–s8: step one — why most diggers lost.
// A) the canyon stream: a worker kneels and gold flecks glint in the water (1848); then wagons, a sailing ship and people
//    stream in from both sides (FROM ALL OVER THE WORLD). B) a day's pay as a stack of coins: $20 A DAY in 1848 — three
//    calendar pages flip — and the stack shrinks to UNDER $8. C) the stream crowds with diggers shoulder to shoulder, the
//    glints in the water wink out one by one — THE EASY GOLD WENT FAST.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person, type Beat } from '../aimoney/common'
import { Canyon, Vig, Headline, Plank, Wagon, Pan, Coin, Glint, win, CX, FLOOR, WHITE, GOLD, GOLD2, INK, RED, CANVAS, WOOD, WOOD2, RIVER2, TXT } from './kit'

const Lost: React.FC<PieceProps> = ({ f, c }) => {
  const s5 = c('s5'), why = c('s5:why'), diggers = c('s5:diggers'), lost = c('s5:lost')
  const worker = c('s6:worker'), spotted = c('s6:spotted'), flecks = c('s6:flecks'), gold = c('s6:gold'), stream = c('s6:stream'), word = c('s6:word'), people = c('s6:people'), poured = c('s6:poured'), world = c('s6:world')
  const miner = c('s7:miner'), make = c('s7:make'), n20 = c('s7:20'), day = c('s7:day'), three = c('s7:three'), later = c('s7:later'), under = c('s7:under'), n8 = c('s7:8')
  const far = c('s8:far'), more = c('s8:more'), diggers8 = c('s8:diggers'), sharing = c('s8:sharing'), streams = c('s8:streams'), easy = c('s8:easy'), went = c('s8:went'), fast = c('s8:fast')

  const A = win(f, s5 - 2, c('s7') - 4), B = win(f, c('s7') - 4, c('s8') - 4), Cc = on(f, c('s8') - 4, 8)
  const kneel: Beat[] = [[s5 - 2, 'reachDown', 'thinking'], [spotted, 'reachDown', 'shocked'], [gold, 'holdUp', 'smiling']]
  const walk: Beat[] = [[people - 4, 'walkA', 'smiling', 'walkB', 10]]
  const stack = Math.round(lerp(0, 10, on(f, n20 - 6, 10)) - lerp(0, 6, on(f, under - 4, 16)))
  const page = Math.min(3, Math.max(0, Math.floor((f - three + 2) / 6)))
  const crowd = Array.from({ length: 9 }, (_, i) => ({ x: 90 + i * 104, who: ['hero', 'buyer', 'worker', 'investor', 'owner', 'investorF', 'hero', 'worker', 'buyer'][i] }))
  const glints = Array.from({ length: 10 }, (_, i) => ({ x: 120 + i * 85, y: FLOOR + 80 + (i % 3) * 14 }))
  return (
    <g>
      <Canyon f={f} id="gr-lost" />
      {/* # A) gold in the stream — people pour in */}
      {A > 0.001 && <g opacity={A}>
        <Person f={f} who="worker" beats={kneel} x={CX} y={FLOOR} s={0.78 * pop(f, worker - 6)} o={on(f, worker - 6, 6)} />
        {Array.from({ length: 6 }, (_, k) => <circle key={k} cx={CX - 120 + k * 50} cy={FLOOR + 90 + (k % 2) * 12} r={7} fill={GOLD} opacity={on(f, flecks + k * 2, 4) * (0.6 + 0.4 * Math.sin(f / 3 + k))} />)}
        <g opacity={on(f, gold, 6) * (1 - on(f, word, 6))}><Plank x={CX} y={620} t="GOLD! · 1848" col={GOLD} tc={INK} size={60} s={pop(f, gold)} /></g>
        <g opacity={on(f, word - 4, 6)}>
          <Wagon x={lerp(-300, 150, on(f, people - 6, 30))} y={FLOOR} s={0.55} f={f} />
          <g transform={`translate(${lerp(1300, 880, on(f, poured - 6, 30))} ${FLOOR - 20})`}>
            <path d="M-130 0 L130 0 L100 50 L-100 50 Z" fill={WOOD2} /><rect x={-6} y={-260} width={12} height={260} fill={WOOD} />
            <path d="M6 -250 Q100 -170 6 -60 Z" fill={CANVAS} /><path d="M-6 -230 Q-90 -160 -6 -80 Z" fill={CANVAS} />
          </g>
          {[0, 1, 2].map((k) => <Person key={k} f={f} who={['buyer', 'investor', 'owner'][k]} beats={walk} x={lerp(-80 - k * 90, 260 + k * 60, on(f, poured + k * 4, 30))} y={FLOOR} s={0.5} />)}
        </g>
        <g opacity={on(f, world, 6)}><Plank x={CX} y={620} t="FROM ALL OVER THE WORLD" size={44} s={pop(f, world)} /></g>
        <Glint f={f} at={why} x={CX} y={560} col={GOLD} />
        <Glint f={f} at={diggers} x={CX - 200} y={700} col={WHITE} />
        <Glint f={f} at={lost} x={CX + 200} y={700} col={RED} />
        <Glint f={f} at={stream} x={CX + 100} y={FLOOR + 80} col={WHITE} />
        <g opacity={on(f, c('s6'), 6) * (1 - on(f, gold, 6))}><Plank x={CX} y={620} t="1848" col={WOOD} size={80} s={pop(f, c('s6'))} /></g>
      </g>}
      {/* # B) $20 a day → under $8 */}
      {B > 0.001 && <g opacity={B}>
        <g transform={`translate(340 ${FLOOR})`}>{Array.from({ length: Math.max(0, stack) }, (_, k) => <g key={k} transform={`translate(0 ${-24 - k * 34})`}><ellipse cy={6} rx={110} ry={26} fill={GOLD2} /><ellipse rx={110} ry={26} fill={GOLD} /></g>)}</g>
        <g opacity={on(f, n20, 6) * (1 - on(f, under, 6))}><Plank x={340} y={760} t="$20 A DAY" col={GOLD} tc={INK} size={60} s={pop(f, n20)} /></g>
        <g opacity={on(f, n8, 6)}><Plank x={340} y={900} t="UNDER $8" col={RED} tc={WHITE} size={64} s={pop(f, n8)} /></g>
        <g transform="translate(760 760)" opacity={on(f, miner - 4, 6)}>
          <rect x={-130} y={-120} width={260} height={240} rx={16} fill={CANVAS} stroke={WOOD2} strokeWidth={6} />
          <rect x={-130} y={-120} width={260} height={60} rx={16} fill={RED} />
          <text y={80} textAnchor="middle" fill={INK} style={TXT(130)}>{1848 + page}</text>
          <text y={-76} textAnchor="middle" fill={WHITE} style={TXT(40, 3)}>{f >= later ? '3 YEARS LATER' : 'A MINER\'S DAY'}</text>
        </g>
        <Glint f={f} at={make} x={340} y={FLOOR - 200} col={WHITE} />
        <Glint f={f} at={day} x={460} y={FLOOR - 300} col={GOLD} />
      </g>}
      {/* # C) crowded streams, the easy gold gone */}
      {Cc > 0.001 && <g opacity={Cc}>
        {crowd.map((p, i) => <Person key={i} f={f} who={p.who} beats={[[c('s8') - 4, i % 2 ? 'reachDown' : 'hold', 'worried']]} x={p.x} y={FLOOR - (i % 2) * 30} s={0.5} o={on(f, more + i * 1.5, 6)} />)}
        {glints.map((g, i) => <circle key={i} cx={g.x} cy={g.y} r={8} fill={GOLD} opacity={1 - on(f, easy + i * 3, 6)} />)}
        <g opacity={on(f, sharing, 6) * (1 - on(f, easy, 6))}><Plank x={CX} y={620} t="SAME STREAMS, MORE DIGGERS" size={42} s={pop(f, sharing)} /></g>
        <g opacity={on(f, went, 6)}><Plank x={CX} y={620} t="THE EASY GOLD WENT FAST" col={RED} tc={WHITE} size={44} s={pop(f, went)} /></g>
        <Glint f={f} at={far} x={CX} y={760} col={WHITE} />
        <Glint f={f} at={diggers8} x={CX + 300} y={900} col={GOLD} />
        <Glint f={f} at={streams} x={CX - 300} y={FLOOR + 90} col={WHITE} />
        <Glint f={f} at={fast} x={CX + 200} y={FLOOR + 90} col={RIVER2} />
      </g>}
      <Vig id="gr-lost" k={0.2} />
      <Headline f={f} lines={[[s5, 'STEP 1: WHY DIGGERS LOST', GOLD2, 92], [c('s7'), 'A MINER\'S PAY', INK, 116], [c('s8'), 'WHY?', INK, 140]]} />
    </g>
  )
}

export const GR_LOST = makePiece('gr-lost', 'Step one in the sunrise canyon: a worker kneels at the stream and gold flecks glint in the water (GOLD! · 1848), then a covered wagon, a sailing ship and walking people stream in from both sides (FROM ALL OVER THE WORLD); a tall gold coin stack ($20 A DAY) shrinks as a red calendar flips 1848 to 1851 (3 YEARS LATER, UNDER $8); last nine diggers crowd the same stream shoulder to shoulder while the gold glints in the water wink out one by one (SAME STREAMS, MORE DIGGERS, THE EASY GOLD WENT FAST).', {
  canvas: 'tall', mood: 'light', Component: Lost,
  beats: ["s5", "s5:why", "s5:diggers", "s5:lost", "s6:worker", "s6:spotted", "s6:flecks", "s6:gold", "s6:stream", "s6:word", "s6:people", "s6:poured", "s6:world", "s7:miner", "s7:make", "s7:20", "s7:day", "s7:three", "s7:later", "s7:under", "s7:8", "s8:far", "s8:more", "s8:diggers", "s8:sharing", "s8:streams", "s8:easy", "s8:went", "s8:fast", "s7", "s8", "s6"],
  sfx: [['s6:gold', 'ding', 0.25], ['s6:poured', 'whoosh', 0.15], ['s7:20', 'coin', 0.2], ['s7:8', 'thud', 0.25], ['s8:fast', 'swish', 0.2]] })
