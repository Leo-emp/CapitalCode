// ---------------------------------------------------------------- s20–s21: the lesson — and the loop.
// A) the video store: a STUPID? sticker gets a cross over the store front; a small glowing red envelope (THE IDEA) floats
//    up beside it with an arrow curving onto the store — THE IDEA THAT COULD REPLACE YOU. B) the loop: a giant boss laughs
//    down at a tiny rival holding a red envelope; then the meeting table returns with the envelope lying on it: $50 MILLION
//    ON THE TABLE.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person, type Beat } from '../aimoney/common'
import { Store, Vig, Headline, Sticker, Envelope, StoreFront, Cross, Glint, win, CX, FLOOR, WHITE, ROYAL, TICKET, NRED, NRED2, INK, WOOD, TXT } from './kit'

const End: React.FC<PieceProps> = ({ f, c }) => {
  const s20 = c('s20'), lesson = c('s20:lesson'), stupid = c('s20:stupid'), hardest = c('s20:hardest'), buy = c('s20:buy'), idea = c('s20:idea'), replace = c('s20:replace')
  const next = c('s21:next'), big = c('s21:big'), company = c('s21:company'), laughs = c('s21:laughs'), tiny = c('s21:tiny'), rival = c('s21:rival'), remember = c('s21:remember'), netflix = c('s21:netflix'), table = c('s21:table'), n50 = c('s21:50')

  const A = win(f, s20 - 2, next - 4), B = win(f, next - 4, remember - 4), Cc = on(f, remember - 4, 8)
  const giant: Beat[] = [[next - 4, 'armsCrossed', 'smug'], [laughs, 'celebrate', 'smiling'], [rival, 'point', 'smug']]
  const little: Beat[] = [[next - 4, 'holdUp', 'smiling'], [laughs, 'nervous', 'worried']]
  const arc = on(f, replace - 6, 16)
  return (
    <g>
      <Store f={f} id="bb-end" />
      {A > 0.001 && <g opacity={A}>
        <StoreFront x={660} y={FLOOR} s={0.75 * pop(f, s20 - 2)} />
        <g opacity={on(f, stupid - 4, 6)}><Sticker x={660} y={600} t="STUPID?" col={NRED} tc={WHITE} size={64} s={pop(f, stupid - 4)} /><g opacity={on(f, stupid + 8, 6)}><Cross x={660} y={600} s={0.7} /></g></g>
        <g opacity={on(f, idea - 4, 6)} transform={`translate(220 ${760 + 10 * Math.sin(f / 8)}) scale(${pop(f, idea - 4)})`}>
          <circle r={120} fill={NRED} opacity={0.2} /><Envelope x={0} y={0} s={0.8} label="THE IDEA" />
        </g>
        <path d={`M300 700 Q${lerp(300, 460, arc)} ${lerp(700, 480, arc)} ${lerp(300, 600, arc)} ${lerp(700, 840, arc)}`} fill="none" stroke={NRED} strokeWidth={10} strokeLinecap="round" strokeDasharray="20 14" opacity={on(f, replace - 6, 6)} />
        <g opacity={on(f, replace, 6)}><Sticker x={CX} y={1100} t="COULD REPLACE YOU" col={NRED} tc={WHITE} size={52} s={pop(f, replace)} /></g>
        <Glint f={f} at={lesson} x={660} y={FLOOR - 400} col={TICKET} />
        <Glint f={f} at={hardest} x={300} y={600} col={WHITE} />
        <Glint f={f} at={buy} x={480} y={560} col={TICKET} />
      </g>}
      {B > 0.001 && <g opacity={B}>
        <Person f={f} who="owner" beats={giant} x={660} y={FLOOR} s={1.2 * pop(f, big - 4)} />
        <Person f={f} who="hero" beats={little} x={200} y={FLOOR} s={0.36} o={on(f, tiny - 4, 6)} />
        <g opacity={on(f, tiny, 6)}><Envelope x={200} y={FLOOR - 260} s={0.35} /></g>
        <g opacity={on(f, company, 6)}><Sticker x={660} y={520} t="BIG COMPANY" col={ROYAL} tc={WHITE} size={44} /></g>
        <g opacity={on(f, rival, 6)}><Sticker x={200} y={980} t="TINY RIVAL" col={NRED} tc={WHITE} size={40} s={pop(f, rival)} /></g>
        {f >= laughs - 4 && [0, 1, 2].map((k) => <g key={k} transform={`translate(${560 + k * 80} ${600 - ((f - laughs + k * 8) % 40) * 4})`} opacity={1 - ((f - laughs + k * 8) % 40) / 40}><text textAnchor="middle" fill={TICKET} style={TXT(70)}>HA</text></g>)}
      </g>}
      {Cc > 0.001 && <g opacity={Cc}>
        <rect x={80} y={FLOOR - 140} width={840} height={30} rx={8} fill={WOOD} /><rect x={120} y={FLOOR - 110} width={24} height={110} fill={WOOD} /><rect x={856} y={FLOOR - 110} width={24} height={110} fill={WOOD} />
        <Envelope x={CX} y={FLOOR - 230} s={1.2 * pop(f, netflix - 4)} o={on(f, netflix - 4, 6)} label="NETFLIX" />
        <g opacity={on(f, table, 6)}><Sticker x={CX} y={700} t="ON THE TABLE" col={ROYAL} tc={WHITE} size={52} s={pop(f, table)} /></g>
        <g opacity={on(f, n50, 6)}><Sticker x={CX} y={820} t="$50 MILLION" col={NRED} tc={WHITE} size={72} s={pop(f, n50)} /></g>
        <Glint f={f} at={c('s21:blockbuster')} x={CX - 200} y={FLOOR - 320} col={TICKET} />
      </g>}
      <Vig id="bb-end" k={0.18} />
      <Headline f={f} lines={[[s20, 'THE LESSON', INK, 120], [hardest, 'HARDEST THING TO BUY', NRED2, 100], [next, 'NEXT TIME…', INK, 120], [remember, 'REMEMBER', INK, 120]]} />
    </g>
  )
}

export const BB_END = makePiece('bb-end', 'The ending in the video store: a red STUPID? sticker over the BLOCKBUSTER store front gets a cross, a glowing red envelope THE IDEA floats beside it and a dashed red arrow curves onto the store (COULD REPLACE YOU); then a giant boss laughs down (HA HA, BIG COMPANY) at a tiny rival holding a red envelope (TINY RIVAL); last the meeting table returns with a NETFLIX envelope lying on it (ON THE TABLE, $50 MILLION).', {
  canvas: 'tall', mood: 'light', Component: End,
  beats: ["s20", "s20:lesson", "s20:stupid", "s20:hardest", "s20:buy", "s20:idea", "s20:replace", "s21:next", "s21:big", "s21:company", "s21:laughs", "s21:tiny", "s21:rival", "s21:remember", "s21:netflix", "s21:table", "s21:50", "s21:blockbuster"],
  sfx: [['s20:stupid', 'thud', 0.2], ['s20:replace', 'whoosh', 0.2], ['s21:laughs', 'pop', 0.15], ['s21:50', 'thud', 0.3]] })
