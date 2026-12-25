// ---------------------------------------------------------------- s1–s4: the hook — you did IKEA's job, for free.
// A) the Scandi home: a flat box slides onto the birch floor and opens; a bag of tiny screws tips out; a calendar SATURDAY;
//    you kneel with a hex key and a birch bookcase builds itself plank by plank. B) a price tag swings on you: YOUR WORK: €0
//    (FOR FREE); then a heart grows over the bookcase: +63% (VALUED MORE). C) you think: SAVE MONEY? — a coin pops up, and
//    a half-filled circle: ONLY HALF THE STORY. D) the flat box lid opens and three birch planks slide out numbered 1, 2, 3.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person, hand, type Beat } from '../aimoney/common'
import { Home, Vig, Headline, Label, FlatBox, Bookcase, HexKey, Screw, Coin, Heart, Glint, win, CX, FLOOR, WHITE, BLUE, BLUE2, SUN, INK, RED, GREEN, SAGE, BIRCH, BIRCH2, BOX, TXT } from './kit'

const Hook: React.FC<PieceProps> = ({ f, c }) => {
  const open = c('s1:open'), flat = c('s1:flat'), tip = c('s1:tip'), bag = c('s1:bag'), screws = c('s1:screws'), spend = c('s1:spend'), saturday = c('s1:saturday'), building = c('s1:building'), bookcase = c('s1:bookcase')
  const part = c('s2:part'), job = c('s2:job'), free = c('s2:free'), study = c('s2:study'), valued = c('s2:valued'), built = c('s2:built'), n63 = c('s2:63')
  const thinking = c('s3:thinking'), save = c('s3:save'), money = c('s3:money'), truee = c('s3:true'), half = c('s3:half'), story = c('s3:story')
  const s4 = c('s4'), openb = c('s4:open'), three = c('s4:three'), steps = c('s4:steps')

  const A = win(f, 0, c('s3') - 4), Cc = win(f, c('s3') - 4, s4 - 2), D = on(f, s4 - 2, 8)
  const you: Beat[] = [[0, 'idle', 'smiling'], [tip, 'reachDown', 'thinking'], [building, 'type', 'thinking'], [free, 'shrug', 'smiling'], [n63, 'celebrate', 'smiling']]
  const hp = hand(f, you, 220, FLOOR, 0.74)
  const built0 = span(f, building - 4, part + 10)
  const me: Beat[] = [[c('s3') - 4, 'think', 'thinking'], [truee, 'nodA', 'smiling', 'nodB', 14], [half, 'explain', 'neutral']]
  return (
    <g>
      <Home f={f} id="ik-hook" />
      {A > 0.001 && <g opacity={A}>
        <FlatBox x={lerp(1200, 560, on(f, open - 4, 14))} y={FLOOR - 50} s={1.0} open={on(f, flat, 12)} label="FLAT BOX" o={1 - on(f, building, 10)} />
        {Array.from({ length: 9 }, (_, k) => <Screw key={k} x={440 + (k % 5) * 40 + (k > 4 ? 20 : 0)} y={lerp(FLOOR - 120, FLOOR - 10 - (k % 2) * 8, on(f, screws - 4 + k, 8))} s={1.3} r={k * 35} o={on(f, tip + k, 4)} />)}
        <g opacity={on(f, bag - 2, 6) * (1 - on(f, building, 6))}><Label x={540} y={1060} t="A BAG OF TINY SCREWS" col={INK} size={40} /></g>
        <Person f={f} who="investorF" beats={you} x={220} y={FLOOR} s={0.74} />
        <HexKey x={hp.x} y={hp.y + 10} s={0.5} r={-20 + 20 * Math.sin(f / 4)} o={on(f, building - 6, 6)} />
        <Bookcase x={580} y={FLOOR} s={0.8} k={built0} o={on(f, building - 4, 6)} books={on(f, n63, 20)} />
        <g opacity={on(f, saturday - 2, 6) * (1 - on(f, free, 6))} transform={`translate(780 600) scale(${pop(f, saturday - 2)})`}>
          <rect x={-110} y={-80} width={220} height={160} rx={12} fill={WHITE} stroke={INK} strokeWidth={4} />
          <rect x={-110} y={-80} width={220} height={46} rx={12} fill={BLUE} /><text y={-48} textAnchor="middle" fill={WHITE} style={TXT(34, 3)}>SATURDAY</text>
          <text y={50} textAnchor="middle" fill={INK} style={TXT(60)}>DAY OFF</text>
        </g>
        <g opacity={on(f, job, 6) * (1 - on(f, study, 6))}><Label x={300} y={620} t={f >= free ? 'YOUR WORK: €0' : "IKEA'S JOB"} col={SUN} tc={INK} size={52} s={pop(f, job)} /></g>
        <g opacity={on(f, valued - 4, 6)}><Heart x={580} y={720} s={1.8 * pop(f, valued - 4) * (1 + 0.05 * Math.sin(f / 4))} /></g>
        <g opacity={on(f, n63, 6)}><Label x={580} y={560} t="+63% VALUE" col={RED} size={56} s={pop(f, n63)} /></g>
        <Glint f={f} at={spend} x={780} y={500} col={SUN} />
        <Glint f={f} at={bookcase} x={580} y={FLOOR - 460} col={WHITE} />
        <Glint f={f} at={built} x={700} y={800} col={RED} />
      </g>}
      {Cc > 0.001 && <g opacity={Cc}>
        <Person f={f} who="investorF" beats={me} x={240} y={FLOOR} s={0.8} />
        <g opacity={on(f, save - 2, 6)}><Coin x={640} y={760} s={1.8 * pop(f, save - 2)} /></g>
        <g opacity={on(f, money, 6) * (1 - on(f, half, 6))}><Label x={640} y={1000} t="SAVE MONEY?" col={SUN} tc={INK} size={50} /></g>
        <g opacity={on(f, half - 4, 6)} transform="translate(640 760)">
          <circle r={140} fill="none" stroke={SAGE} strokeWidth={20} opacity={0.5} />
          <path d="M0 -140 A140 140 0 0 1 0 140" fill="none" stroke={BLUE} strokeWidth={20} />
        </g>
        <g opacity={on(f, half, 6)}><Label x={640} y={1000} t="ONLY HALF THE STORY" col={BLUE} size={46} s={pop(f, half)} /></g>
        <Glint f={f} at={truee} x={640} y={600} col={SUN} />
        <Glint f={f} at={story} x={760} y={660} col={WHITE} />
      </g>}
      {D > 0.001 && <g opacity={D}>
        <FlatBox x={CX} y={1000} s={1.4} open={on(f, openb, 12)} />
        {[0, 1, 2].map((k) => <g key={k} opacity={on(f, three + k * 4, 6)} transform={`translate(${200 + k * 300} ${lerp(1000, 720, on(f, three + k * 4, 14))}) rotate(${-8 + k * 8})`}>
          <rect x={-90} y={-160} width={180} height={320} rx={10} fill={BIRCH} stroke={BIRCH2} strokeWidth={6} />
          <circle cx={0} cy={-110} r={10} fill={BIRCH2} /><circle cx={0} cy={110} r={10} fill={BIRCH2} />
          <text y={44} textAnchor="middle" fill={INK} style={TXT(130)}>{k + 1}</text>
          <Glint f={f} at={steps + k * 3} x={70} y={-140} />
        </g>)}
      </g>}
      <Vig id="ik-hook" k={0.15} />
      <Headline f={f} lines={[[open, 'A FLAT BOX', BLUE2, 120], [building, 'YOUR SATURDAY', INK, 116], [part, "YOU DID IKEA'S JOB", INK, 100], [study, 'AND LOVED IT MORE', RED, 104], [c('s3'), 'JUST TO SAVE MONEY?', INK, 100], [s4, 'OPEN THE BOX', BLUE2, 116]]} />
    </g>
  )
}

export const IK_HOOK = makePiece('ik-hook', 'Hook in a bright Scandi home (soft white walls, a big pale-blue window, birch floorboards): a FLAT BOX slides in and opens, tiny screws tip out (A BAG OF TINY SCREWS), a blue SATURDAY calendar, you kneel with a hex key as a birch bookcase builds itself plank by plank and fills with colourful books, a yellow YOUR WORK: €0 tag and a big red heart grows over the bookcase (+63% VALUE); then you think beside a gold € coin (SAVE MONEY?) and a half-filled blue circle (ONLY HALF THE STORY); last the flat box opens and three birch planks slide out numbered 1, 2, 3.', {
  canvas: 'tall', mood: 'light', Component: Hook,
  beats: ["s1:open", "s1:flat", "s1:tip", "s1:bag", "s1:screws", "s1:spend", "s1:saturday", "s1:building", "s1:bookcase", "s2:part", "s2:job", "s2:free", "s2:study", "s2:valued", "s2:built", "s2:63", "s3:thinking", "s3:save", "s3:money", "s3:true", "s3:half", "s3:story", "s4", "s4:open", "s4:three", "s4:steps", "s3"],
  sfx: [['s1:flat', 'swish', 0.2], ['s1:screws', 'tick', 0.2], ['s2:free', 'pop', 0.2], ['s2:63', 'ding', 0.25], ['s4:three', 'pop', 0.25]] })
