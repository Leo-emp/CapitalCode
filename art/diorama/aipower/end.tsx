// ---------------------------------------------------------------- s20–s21: one question vs billions — and the loop.
// A) the sunny town: one tiny bolt in the middle (ALMOST NOTHING); then thousands of tiny bolts rain in and pile together with
//    glowing data-centre halls behind them into the outline of a whole country lit up: A COUNTRY'S WORTH OF POWER. B) the loop:
//    you with your phone again; the TV counting 9 seconds; then the TV multiplies into a wall of TVs: × A FEW BILLION, EVERY DAY.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person, hand, type Beat } from '../aimoney/common'
import { Town, DCNight, Vig, Headline, Tag, Bolt, TV, Hall, Glint, win, CX, FLOOR, WHITE, VOLT, CYAN, CORAL, INK, CHAR, GREEN, TXT } from './kit'

const End: React.FC<PieceProps> = ({ f, c }) => {
  const s20 = c('s20'), question = c('s20:question'), cost = c('s20:cost'), almost = c('s20:almost'), nothing = c('s20:nothing'), billions = c('s20:billions'), plus = c('s20:plus'), everything = c('s20:everything'), centers = c('s20:centers'), add = c('s20:add'), country = c("s20:country's"), power = c('s20:power')
  const next = c('s21:next'), ask = c('s21:ask'), chatbot = c('s21:chatbot'), remember = c('s21:remember'), nine = c('s21:nine'), seconds = c('s21:seconds'), tv = c('s21:tv'), times = c('s21:times'), billion = c('s21:billion'), every = c('s21:every'), day = c('s21:day')

  const A = win(f, s20 - 2, next - 4), B = on(f, next - 4, 8)
  const rain = Math.min(80, Math.max(0, Math.floor((f - billions) * 2)))
  const you: Beat[] = [[next - 4, 'phone', 'smiling'], [remember, 'think', 'thinking'], [times, 'shock', 'shocked']]
  const wall = Math.min(24, Math.max(0, Math.floor((f - times + 2) * 1.2)))
  return (
    <g>
      <Town f={f} id="ae-end" />
      {A > 0.001 && <g opacity={A}>
        <g opacity={on(f, everything - 4, 10)}><rect x={-40} y={-40} width={1160} height={2000} fill="#06121C" opacity={0.75} /></g>
        <g opacity={on(f, centers - 4, 8)}><Hall x={260} y={FLOOR} s={0.5} f={f} /><Hall x={740} y={FLOOR} s={0.5} f={f} /></g>
        <Bolt x={CX} y={760} s={0.6 * pop(f, s20 - 2)} o={1 - on(f, billions, 10) * 0.3} />
        <g opacity={on(f, almost, 6) * (1 - on(f, billions, 6))}><Tag x={CX} y={980} t="ALMOST NOTHING" size={52} s={pop(f, nothing)} /></g>
        {Array.from({ length: rain }, (_, i) => { const x = 110 + ((i * 97) % 780), y0 = 420 + ((i * 53) % 120), t = span(f, billions + i / 2, billions + i / 2 + 14)
          return <Bolt key={i} x={x} y={lerp(y0, 700 + ((i * 31) % 300), t)} s={0.22} col={i % 4 ? VOLT : CYAN} /> })}
        <g opacity={on(f, add, 6)} transform={`translate(${CX} 760) scale(${pop(f, add)})`}>
          <path d="M-260 -60 Q-200 -200 -40 -180 Q60 -260 180 -170 Q300 -120 260 10 Q300 140 140 170 Q20 230 -100 160 Q-280 140 -260 -60 Z" fill="none" stroke={VOLT} strokeWidth={10} strokeDasharray="20 12" />
        </g>
        <g opacity={on(f, country, 6)}><Tag x={CX} y={1080} t="A COUNTRY'S WORTH OF POWER" col={CORAL} tc={WHITE} size={46} s={pop(f, power)} /></g>
        <Glint f={f} at={question} x={CX + 140} y={680} col={WHITE} />
        <Glint f={f} at={cost} x={CX - 140} y={840} col={VOLT} />
        <Glint f={f} at={plus} x={260} y={FLOOR - 260} col={CYAN} />
      </g>}
      {B > 0.001 && <g opacity={B}>
        <Person f={f} who="investorF" beats={you} x={220} y={FLOOR} s={0.78} />
        <g opacity={1 - on(f, times, 8)}><TV x={640} y={860} s={1.1 * pop(f, nine - 4)} o={on(f, nine - 4, 6)} t={span(f, nine - 2, tv + 10)} /></g>
        <g opacity={on(f, chatbot, 6) * (1 - on(f, nine - 4, 6))} transform="translate(640 700)">
          <rect x={-240} y={-60} width={480} height={120} rx={40} fill={WHITE} stroke={INK} strokeWidth={4} /><text y={14} textAnchor="middle" fill={INK} style={{ font: '600 36px Inter' }}>One quick question…</text>
        </g>
        {Array.from({ length: wall }, (_, i) => <TV key={i} x={150 + (i % 6) * 150} y={520 + Math.floor(i / 6) * 150} s={0.3} label="9s" />)}
        <g opacity={on(f, billion, 6)}><Tag x={CX} y={1140} t="× A FEW BILLION, EVERY DAY" size={48} s={pop(f, billion)} /></g>
        <Glint f={f} at={ask} x={300} y={700} col={VOLT} />
        <Glint f={f} at={seconds} x={640} y={760} col={WHITE} />
        <Glint f={f} at={every} x={CX + 260} y={1060} col={VOLT} />
        <Glint f={f} at={day} x={CX - 260} y={1060} col={CYAN} />
      </g>}
      <Vig id="ae-end" k={0.2} />
      <Headline f={f} ink={A > 0.5 && f >= everything ? WHITE : INK} lines={[[s20, 'ONE QUESTION?', INK, 120], [billions, 'BILLIONS OF THEM', CORAL, 116], [next, 'NEXT TIME…', INK, 120]]} />
    </g>
  )
}

export const AE_END = makePiece('ae-end', 'The ending: in the sunny town one tiny yellow bolt (ALMOST NOTHING), then the scene darkens as cyan data-centre halls light up behind and thousands of tiny bolts rain in and gather inside a dashed yellow outline of a whole country (A COUNTRY\'S WORTH OF POWER); then the loop, you with your phone, the One quick question… bubble, a TV counting to 9 seconds that multiplies into a wall of small TVs each showing 9s (× A FEW BILLION, EVERY DAY).', {
  canvas: 'tall', mood: 'light', Component: End,
  beats: ["s20", "s20:question", "s20:cost", "s20:almost", "s20:nothing", "s20:billions", "s20:plus", "s20:everything", "s20:centers", "s20:add", "s20:country's", "s20:power", "s21:next", "s21:ask", "s21:chatbot", "s21:remember", "s21:nine", "s21:seconds", "s21:tv", "s21:times", "s21:billion", "s21:every", "s21:day"],
  sfx: [['s20:billions', 'whoosh', 0.2], ['s20:power', 'thud', 0.25], ['s21:times', 'pop', 0.2], ['s21:day', 'ding', 0.25]] })
