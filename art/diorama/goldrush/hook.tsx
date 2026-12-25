// ---------------------------------------------------------------- s1–s4: the hook — diggers vs the shovel seller.
// A) the sunrise canyon: a covered wagon rolls in (1849); you hop down with a gold pan and shovel and kneel at the stream,
//    dreaming of a fortune (a thought bubble with nuggets). B) your pan comes up empty — NEVER GOT RICH; beside you a wooden
//    general store fills its till with coins as the keeper sells tools: FIRST MILLIONAIRE. C) you lean on your shovel,
//    thinking; the shovel's blade turns into a glowing chip — AI? D) three gold nuggets drop in numbered 1, 2, 3.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person, hand, type Beat } from '../aimoney/common'
import { Canyon, Vig, Headline, Plank, Wagon, Pan, Shovel, Store, Nugget, Coin, Cross, Glint, win, CX, FLOOR, WHITE, GOLD, GOLD2, INK, RED, GREEN, CANVAS, WOOD, NV, TXT } from './kit'

const Hook: React.FC<PieceProps> = ({ f, c }) => {
  const rush = c('s1:rush'), california = c('s1:california'), hoping = c('s1:hoping'), dig = c('s1:dig'), fortune = c('s1:fortune')
  const most = c('s2:most'), never = c('s2:never'), rich = c('s2:rich'), but = c('s2:but'), man = c('s2:man'), sold = c('s2:sold'), tools = c('s2:tools'), first = c('s2:first'), millionaire = c('s2:millionaire')
  const thinking = c('s3:thinking'), shovel = c('s3:shovel'), won = c('s3:won'), yes = c('s3:yes'), happening = c('s3:happening'), ai = c('s3:ai')
  const s4 = c('s4'), digin = c('s4:dig'), three = c('s4:three'), steps = c('s4:steps')

  const A = win(f, 0, c('s3') - 4), Cc = win(f, c('s3') - 4, s4 - 2), D = on(f, s4 - 2, 8)
  const wx = lerp(-260, 220, on(f, rush - 6, 30))
  const you: Beat[] = [[0, 'idle', 'smiling'], [hoping, 'reachDown', 'smiling'], [never, 'emptyPockets', 'worried'], [but, 'shrug', 'worried']]
  const keeper: Beat[] = [[but - 6, 'idle', 'smiling'], [sold, 'offer', 'smiling'], [millionaire, 'celebrate', 'smiling']]
  const till = Math.round(lerp(0, 12, span(f, sold, millionaire + 10)))
  const me: Beat[] = [[c('s3') - 4, 'hold', 'thinking'], [won, 'think', 'thinking'], [ai, 'point', 'shocked']]
  const hp = hand(f, me, 300, FLOOR, 0.8)
  return (
    <g>
      <Canyon f={f} id="gr-hook" />
      {/* # A+B) 1849: dig for a fortune — or sell the tools */}
      {A > 0.001 && <g opacity={A}>
        <Wagon x={wx} y={FLOOR} s={0.85} f={f < rush + 24 ? f : rush + 24} o={1 - on(f, hoping - 6, 10) * 0.85} />
        <g opacity={on(f, california, 6) * (1 - on(f, hoping, 6))}><Plank x={260} y={620} t="CALIFORNIA · 1849" size={50} s={pop(f, california)} /></g>
        <g opacity={on(f, hoping - 6, 6)}>
          <Person f={f} who="hero" beats={you} x={230} y={FLOOR} s={0.78} />
          <Pan x={360} y={FLOOR + 10} s={0.8} gold={0} />
        </g>
        <g opacity={on(f, dig, 6) * (1 - on(f, never, 8))} transform={`translate(330 640) scale(${pop(f, dig)})`}>
          {[[-90, 40, 50], [0, 0, 80], [100, 30, 60]].map(([x, y, r], k) => <circle key={k} cx={x} cy={y} r={r} fill={WHITE} />)}
          <circle cx={-80} cy={150} r={18} fill={WHITE} /><circle cx={-110} cy={200} r={10} fill={WHITE} />
          <Nugget x={-50} y={20} s={0.6} /><Nugget x={40} y={10} s={0.8} /><Nugget x={110} y={40} s={0.5} />
        </g>
        <g opacity={on(f, never, 6)}><Plank x={260} y={620} t="NEVER GOT RICH" col={RED} tc={WHITE} size={48} s={pop(f, never)} /></g>
        <g opacity={on(f, but - 6, 6)}>
          <Store x={780} y={FLOOR} s={0.55 * pop(f, but - 6)} />
          <Person f={f} who="owner" beats={keeper} x={560} y={FLOOR} s={0.5} />
          {Array.from({ length: till }, (_, k) => <Coin key={k} x={690 + (k % 4) * 60} y={820 - Math.floor(k / 4) * 50} s={0.55} />)}
        </g>
        <g opacity={on(f, first - 2, 6)}><Plank x={740} y={620} t="FIRST MILLIONAIRE" col={GOLD} tc={INK} size={48} s={pop(f, first - 2)} /></g>
        <Glint f={f} at={fortune} x={330} y={560} col={GOLD} />
        <Glint f={f} at={most} x={360} y={FLOOR - 40} col={WHITE} />
        <Glint f={f} at={rich} x={200} y={700} col={RED} />
        <Glint f={f} at={man} x={740} y={FLOOR - 200} col={GOLD} />
        <Glint f={f} at={tools} x={640} y={FLOOR - 80} col={WHITE} />
      </g>}
      {/* # C) the shovel sellers won — and AI */}
      {Cc > 0.001 && <g opacity={Cc}>
        <Person f={f} who="hero" beats={me} x={300} y={FLOOR} s={0.8} />
        <Shovel x={hp.x + 20} y={hp.y + 200} s={1.1 * pop(f, shovel - 4)} r={10} o={on(f, shovel - 4, 6) * (1 - on(f, ai - 4, 8))} />
        <Shovel x={700} y={900} s={1.6 * pop(f, ai - 4)} r={-12} chip o={on(f, ai - 4, 6)} />
        <g opacity={on(f, yes, 6) * (1 - on(f, ai - 4, 6))}><Plank x={700} y={620} t="MOSTLY, YES" col={GREEN} tc={WHITE} size={56} s={pop(f, yes)} /></g>
        <g opacity={on(f, ai, 6)}><Plank x={700} y={560} t="AND NOW: AI?" col={NV} tc={INK} size={56} s={pop(f, ai)} /></g>
        <Glint f={f} at={happening} x={700} y={780} col={GOLD} />
      </g>}
      {/* # D) three steps */}
      {D > 0.001 && <g opacity={D}>
        {[0, 1, 2].map((k) => <g key={k} opacity={on(f, three + k * 4, 6)} transform={`translate(${200 + k * 300} ${lerp(500, 800, on(f, three + k * 4, 12))}) scale(${pop(f, three + k * 4) * 2.4})`}>
          <Nugget x={0} y={0} />
          <text y={18} textAnchor="middle" fill={INK} style={TXT(48)}>{k + 1}</text>
          <Glint f={f} at={steps + k * 3} x={30} y={-40} />
        </g>)}
        <Glint f={f} at={digin} x={CX} y={560} col={GOLD} />
      </g>}
      <Vig id="gr-hook" k={0.2} />
      <Headline f={f} lines={[[rush, 'THE GOLD RUSH', GOLD2, 120], [most, 'MOST DIGGERS LOST', INK, 104], [but, 'THE SELLER WON', INK, 112], [c('s3'), 'SHOVEL SELLERS WIN?', INK, 104], [s4, "LET'S DIG IN", GOLD2, 120]]} />
    </g>
  )
}

export const GR_HOOK = makePiece('gr-hook', 'Hook in a sunrise Old West canyon (ochre walls, pines, a blue stream): a covered wagon rolls in (CALIFORNIA · 1849), you kneel with a gold pan dreaming of nuggets in a thought cloud, then turn out empty pockets (NEVER GOT RICH) while beside you a wooden GENERAL STORE keeper sells shovels and pans and coins stack up (FIRST MILLIONAIRE); you hold a shovel thinking (MOSTLY, YES) and a big shovel whose blade is a glowing chip appears (AND NOW: AI?); three gold nuggets drop in numbered 1, 2, 3.', {
  canvas: 'tall', mood: 'light', Component: Hook,
  beats: ["s1:rush", "s1:california", "s1:hoping", "s1:dig", "s1:fortune", "s2:most", "s2:never", "s2:rich", "s2:but", "s2:man", "s2:sold", "s2:tools", "s2:first", "s2:millionaire", "s3:thinking", "s3:shovel", "s3:won", "s3:yes", "s3:happening", "s3:ai", "s4", "s4:dig", "s4:three", "s4:steps", "s3"],
  sfx: [['s1:rush', 'whoosh', 0.2], ['s2:never', 'thud', 0.2], ['s2:millionaire', 'cash', 0.25], ['s3:ai', 'glitch', 0.2], ['s4:three', 'pop', 0.25]] })
