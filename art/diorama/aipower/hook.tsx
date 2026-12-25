// ---------------------------------------------------------------- s1–s4: the hook — one question vs a country's power.
// A) the sunny electric town: you type one question on your phone; a tiny bolt pops out of it: COSTS NOTHING? B) night: a
//    huge glowing data-centre hall rises; two power bars grow side by side — DATA CENTRES 2030 and JAPAN TODAY — the first
//    edging past the second. C) you think, phone in hand: ONE LITTLE QUESTION? D) the tiny bolt again with a big NO; three
//    lightning bolts strike in numbered 1, 2, 3.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person, hand, type Beat } from '../aimoney/common'
import { Town, DCNight, Vig, Headline, Tag, Bolt, Hall, Glint, win, CX, FLOOR, WHITE, VOLT, VOLT2, CYAN, CYAN2, CORAL, INK, ROOF, TXT } from './kit'

const Hook: React.FC<PieceProps> = ({ f, c }) => {
  const ask = c('s1:ask'), chatbot = c('s1:chatbot'), question = c('s1:question'), feels = c('s1:feels'), costs = c('s1:costs'), nothing = c('s1:nothing')
  const s2 = c('s2'), worlds = c("s2:world's"), data = c('s2:data'), use = c('s2:use'), more = c('s2:more'), electricity = c('s2:electricity'), whole = c('s2:whole'), japan = c('s2:japan'), today = c('s2:today')
  const thinking = c('s3:thinking'), typing = c('s3:typing'), little = c('s3:little'), much = c('s3:much'), power = c('s3:power')
  const s4 = c('s4'), surprise = c('s4:surprise'), doesnt = c("s4:doesn't"), find = c('s4:find'), goes = c('s4:goes'), three = c('s4:three'), steps = c('s4:steps')

  const A = win(f, 0, s2 - 2), B = win(f, s2 - 2, c('s3') - 4), Cc = win(f, c('s3') - 4, s4 - 2), D = on(f, s4 - 2, 8)
  const you: Beat[] = [[0, 'phone', 'smiling'], [costs, 'shrug', 'smiling']]
  const hp = hand(f, you, 260, FLOOR, 0.8)
  const dcBar = on(f, data - 4, 10) * 0.4 + on(f, more - 2, 20) * 0.62
  const jpBar = on(f, japan - 4, 16)
  const me: Beat[] = [[c('s3') - 4, 'phone', 'thinking'], [little, 'scratchHead', 'thinking'], [power, 'shrug', 'shocked']]
  return (
    <g>
      {(A > 0.001 || Cc > 0.001) && <Town f={f} id="ae-hook" />}
      {(B > 0.001 || D > 0.001) && <g opacity={Math.max(B, D)}><DCNight f={f} id="ae-hook2" /></g>}
      {A > 0.001 && <g opacity={A}>
        <Person f={f} who="investorF" beats={you} x={260} y={FLOOR} s={0.8} />
        <g opacity={on(f, chatbot - 2, 6)} transform={`translate(600 ${lerp(820, 640, on(f, chatbot - 2, 14))}) scale(${pop(f, chatbot - 2)})`}>
          <rect x={-240} y={-70} width={480} height={140} rx={40} fill={WHITE} stroke={INK} strokeWidth={4} /><path d="M-190 60 L-230 110 L-140 66 Z" fill={WHITE} stroke={INK} strokeWidth={4} />
          <text y={16} textAnchor="middle" fill={INK} style={{ font: '600 38px Inter' }}>{f >= question ? 'One quick question…' : '…'}</text>
        </g>
        <Bolt x={hp.x + 30} y={hp.y - 90} s={0.4 * pop(f, feels - 2)} o={on(f, feels - 2, 6)} />
        <g opacity={on(f, costs, 6)}><Tag x={640} y={900} t={f >= nothing ? 'COSTS NOTHING?' : 'COSTS…'} size={52} s={pop(f, costs)} /></g>
        <Glint f={f} at={ask} x={hp.x} y={hp.y - 40} col={VOLT} />
      </g>}
      {B > 0.001 && <g opacity={B}>
        <Hall x={300} y={FLOOR} s={0.62 * pop(f, s2 - 2)} f={f} label="DATA CENTRES" />
        <g transform={`translate(0 ${FLOOR - 20})`}>
          <rect x={600} y={-lerp(0, 620, dcBar)} width={140} height={lerp(0, 620, dcBar)} rx={10} fill={CYAN} />
          <rect x={780} y={-lerp(0, 590, jpBar)} width={140} height={lerp(0, 590, jpBar)} rx={10} fill={CORAL} />
          <text x={670} y={40} textAnchor="middle" fill={CYAN} style={TXT(34, 2)}>2030</text>
          <text x={850} y={40} textAnchor="middle" fill={CORAL} style={TXT(34, 2)}>JAPAN</text>
        </g>
        <g opacity={on(f, electricity, 6)}><Tag x={670} y={FLOOR - 690} t="DATA CENTRES" col={CYAN} size={34} /></g>
        <g opacity={on(f, japan, 6)}><Tag x={850} y={FLOOR - 650} t="ALL OF JAPAN" col={CORAL} tc={WHITE} size={34} s={pop(f, japan)} /></g>
        <Glint f={f} at={worlds} x={300} y={FLOOR - 400} col={CYAN} />
        <Glint f={f} at={use} x={670} y={FLOOR - 400} col={WHITE} />
        <Glint f={f} at={whole} x={850} y={FLOOR - 600} col={CORAL} />
        <Glint f={f} at={today} x={850} y={FLOOR - 300} col={WHITE} />
      </g>}
      {Cc > 0.001 && <g opacity={Cc}>
        <Person f={f} who="investorF" beats={me} x={CX} y={FLOOR} s={0.85} />
        <g opacity={on(f, little, 6)}><Tag x={CX} y={620} t="ONE LITTLE QUESTION?" size={50} s={pop(f, little)} /></g>
        <Bolt x={CX + 220} y={760} s={0.4 + 0.6 * on(f, much, 14)} o={on(f, typing - 4, 6)} />
        <Glint f={f} at={thinking} x={CX - 200} y={700} col={VOLT} />
      </g>}
      {D > 0.001 && <g opacity={D}>
        <g opacity={1 - on(f, three - 4, 8)} transform={`translate(${CX} 760)`}>
          <Bolt x={0} y={0} s={0.5 * pop(f, s4 - 2)} />
          <g opacity={on(f, doesnt - 2, 6)}><circle r={170} fill="none" stroke={CORAL} strokeWidth={16} /><line x1={-120} y1={-120} x2={120} y2={120} stroke={CORAL} strokeWidth={16} /></g>
          <g opacity={on(f, doesnt, 6)}><Tag x={0} y={260} t="ONE QUESTION DOESN'T" col={CYAN} size={44} /></g>
        </g>
        {[0, 1, 2].map((k) => <g key={k} opacity={on(f, three + k * 4, 6)} transform={`translate(${200 + k * 300} 780)`}>
          <Bolt x={0} y={0} s={1.6 * pop(f, three + k * 4)} col={[VOLT, CYAN, CORAL][k]} />
          <text y={150} textAnchor="middle" fill={WHITE} style={TXT(100)}>{k + 1}</text>
          <Glint f={f} at={steps + k * 3} x={60} y={-100} />
        </g>)}
        <Glint f={f} at={surprise} x={CX + 230} y={560} col={VOLT} />
        <Glint f={f} at={find} x={CX - 230} y={900} col={CYAN} />
        <Glint f={f} at={goes} x={CX} y={560} col={WHITE} />
      </g>}
      <Vig id="ae-hook" k={0.25} />
      <Headline f={f} ink={B > 0.5 || D > 0.5 ? WHITE : INK} lines={[[chatbot, 'ONE QUESTION', INK, 120], [s2, 'BY 2030…', WHITE, 120], [japan, 'MORE THAN JAPAN', CORAL, 116], [c('s3'), 'HOW?', INK, 140], [s4, 'THE SURPRISE', VOLT, 120], [three, '3 STEPS', WHITE, 120]]} />
    </g>
  )
}

export const AE_HOOK = makePiece('ae-hook', 'Hook: in a sunny lemon-sky town with charcoal pylons and a pulse running along the cables, you type One quick question… into a chat bubble and a tiny yellow lightning bolt pops out (COSTS NOTHING?); then a navy night where a cyan-lit DATA CENTRES hall rises and two power bars grow, 2030 data centres in cyan edging past ALL OF JAPAN in coral; back in the town you scratch your head (ONE LITTLE QUESTION?) as the bolt grows; then the tiny bolt is crossed by a coral no-sign (ONE QUESTION DOESN\'T) and three big bolts strike in numbered 1, 2, 3.', {
  canvas: 'tall', mood: 'light', Component: Hook,
  beats: ["s1:ask", "s1:chatbot", "s1:question", "s1:feels", "s1:costs", "s1:nothing", "s2", "s2:world's", "s2:data", "s2:use", "s2:more", "s2:electricity", "s2:whole", "s2:japan", "s2:today", "s3:thinking", "s3:typing", "s3:little", "s3:much", "s3:power", "s4", "s4:surprise", "s4:doesn't", "s4:find", "s4:goes", "s4:three", "s4:steps", "s3"],
  sfx: [['s1:question', 'click', 0.2], ['s2:japan', 'thud', 0.25], ['s4:doesn\'t', 'pop', 0.2], ['s4:three', 'glitch', 0.2]] })
