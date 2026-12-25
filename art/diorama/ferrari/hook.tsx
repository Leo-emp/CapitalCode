// ---------------------------------------------------------------- s1–s4: the hook — money ready, and still told to wait.
// A) the night showroom: you walk in from the left with a money bag; a red sports car under a spotlight; a dealer behind
//    a desk raises a hand (SORRY) and an hourglass turns over (WAIT). B) a counter rolls up to 13,640 CARS · 2025 above a
//    single short row of red mini cars, while a long queue of people stretches past it — FEWER THAN PEOPLE WANTED; an
//    ON PURPOSE stamp lands. C) the queue turns around and walks out of the door (turn customers away?) as you think.
// D) a big red NO sign flips over and becomes a gold coin; three racing tyres roll in, numbered 1, 2, 3.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person, hand, type Beat } from '../aimoney/common'
import { Showroom, Vig, Headline, Tag, Car, Desk, Hourglass, MiniCar, Dot, Coin, Glint, win, CX, FLOOR, WHITE, RED, RED2, YEL, INK, SPOT, GREY, TXT } from './kit'

const Hook: React.FC<PieceProps> = ({ f, c }) => {
  const walk = c('s1:walk'), ferrari = c('s1:ferrari'), dealer = c('s1:dealer'), money = c('s1:money'), ready = c('s1:ready'), tell = c('s1:tell'), sorry = c('s1:sorry'), wait = c('s1:wait')
  const accident = c('s2:accident'), made = c('s2:made'), n13640 = c('s2:13640'), cars = c('s2:cars'), year = c('s2:year'), fewer = c('s2:fewer'), people = c('s2:people'), purpose = c('s2:purpose')
  const thinking = c('s3:thinking'), crazy = c('s3:crazy'), why = c('s3:why'), turn = c('s3:turn'), customers = c('s3:customers'), away = c('s3:away')
  const saying = c('s4:saying'), no = c('s4:no'), makes = c('s4:makes'), money4 = c('s4:money'), works = c('s4:works'), three = c('s4:three'), steps = c('s4:steps')

  const A = win(f, 0, accident - 4), B = win(f, accident - 4, saying - 4), D = on(f, saying - 4, 8)
  const yx = lerp(-80, 220, on(f, walk - 4, 30))
  const you: Beat[] = [[0, 'walkA', 'smiling', 'walkB', 10], [money - 4, 'holdUp', 'smiling'], [sorry, 'shock', 'shocked'], [wait, 'slump', 'worried']]
  const hp = hand(f, you, yx, FLOOR, 0.74)
  const dl: Beat[] = [[dealer - 6, 'idle', 'smiling'], [sorry, 'stop', 'neutral'], [wait, 'explain', 'smiling']]
  const count = Math.round(13640 * span(f, made, n13640 + 14))
  const queueOut = on(f, turn, 30)
  const me: Beat[] = [[thinking - 4, 'think', 'thinking'], [crazy, 'facepalm', 'shocked'], [why, 'shrug', 'thinking']]
  const flip = on(f, makes, 12)
  return (
    <g>
      <Showroom f={f} id="fe-hook" spot={620} />
      {/* # A) money ready — sorry, wait */}
      {A > 0.001 && <g opacity={A}>
        <Car x={620} y={FLOOR - 10} s={0.9 * pop(f, ferrari - 6)} o={on(f, ferrari - 6, 6)} shine={on(f, ferrari, 20)} f={0} />
        <g opacity={on(f, dealer - 6, 6)}><Person f={f} who="owner" beats={dl} x={860} y={FLOOR - 230} s={0.5} /><Desk x={860} y={FLOOR - 200} s={0.55} /></g>
        <Person f={f} who="investorF" beats={you} x={yx} y={FLOOR} s={0.74} />
        <g opacity={on(f, money - 4, 6)} transform={`translate(${hp.x} ${hp.y - 40}) scale(${0.8 * pop(f, money - 4)})`}>
          <path d="M-60 0 Q-80 -90 -26 -116 L26 -116 Q80 -90 60 0 Z" fill={YEL} stroke="#B98A12" strokeWidth={5} /><text y={-38} textAnchor="middle" fill="#7A5A08" style={TXT(56)}>€</text>
        </g>
        <g opacity={on(f, sorry, 6) * (1 - on(f, wait, 6))}><Tag x={860} y={760} t="SORRY" col={RED} size={60} s={pop(f, sorry)} /></g>
        <Hourglass x={860} y={720} s={0.6 * pop(f, wait - 2)} o={on(f, wait - 2, 6)} f={f} t={span(f, wait, wait + 60)} />
        <Glint f={f} at={ready} x={hp.x} y={hp.y - 140} col={YEL} />
        <Glint f={f} at={tell} x={860} y={900} col={SPOT} />
      </g>}
      {/* # B+C) 13,640 cars — fewer than people wanted — and the queue turned away */}
      {B > 0.001 && <g opacity={B}>
        <g opacity={on(f, accident - 4, 6)} transform="translate(500 520)">
          <rect x={-300} y={-70} width={600} height={140} rx={24} fill="#1C1416" stroke={RED} strokeWidth={6} />
          <text y={36} textAnchor="middle" fill={WHITE} style={TXT(104)}>{count.toLocaleString('en-US')}</text>
        </g>
        <g opacity={on(f, cars, 6)}><Tag x={500} y={650} t={f >= year ? 'CARS IN 2025' : 'CARS'} col={RED} size={44} /></g>
        {Array.from({ length: 8 }, (_, i) => <MiniCar key={i} x={180 + i * 90} y={800} s={1.5 * pop(f, n13640 + i * 2)} o={on(f, n13640 + i * 2, 4)} />)}
        {/* # the queue of people who want one */}
        {Array.from({ length: 16 }, (_, i) => { const qx = 120 + (i % 8) * 100 + lerp(0, -1200, queueOut * (0.6 + (i % 5) * 0.1)), qy = FLOOR - (Math.floor(i / 8)) * 0
          return <Dot key={i} x={qx + Math.floor(i / 8) * 50} y={qy - 20 - Math.floor(i / 8) * 150} s={2.2 * pop(f, people + i * 0.6)} o={on(f, people + i * 0.6, 4)} col={i % 3 ? '#C9A28C' : '#E2BFA4'} /> })}
        <g opacity={on(f, fewer, 6) * (1 - on(f, purpose, 6))}><Tag x={500} y={940} t="FEWER THAN PEOPLE WANTED" col="#5A4038" size={42} s={pop(f, fewer)} /></g>
        <g opacity={on(f, purpose, 6) * (1 - on(f, thinking, 8))} transform={`translate(500 940) rotate(-8) scale(${pop(f, purpose)})`}>
          <rect x={-230} y={-56} width={460} height={112} rx={12} fill="none" stroke={YEL} strokeWidth={9} /><text y={26} textAnchor="middle" fill={YEL} style={TXT(80, 4)}>ON PURPOSE</text>
        </g>
        <g opacity={on(f, thinking - 4, 6)}><Person f={f} who="investorF" beats={me} x={860} y={FLOOR} s={0.7} /></g>
        <g opacity={on(f, away, 6)}><Tag x={400} y={940} t="CUSTOMERS TURNED AWAY?" col={RED} size={42} s={pop(f, away)} /></g>
        <Glint f={f} at={customers} x={300} y={FLOOR - 120} col={WHITE} />
      </g>}
      {/* # D) saying no is how it makes money */}
      {D > 0.001 && <g opacity={D}>
        <g opacity={1 - on(f, three - 4, 8)} transform={`translate(${CX} 760) scale(${Math.abs(Math.cos(Math.PI * flip))} 1) scale(${pop(f, no - 4)})`}>
          {flip < 0.5 ? <g><circle r={190} fill={RED} stroke={WHITE} strokeWidth={14} /><text y={60} textAnchor="middle" fill={WHITE} style={TXT(190, 6)}>NO</text></g>
            : <Coin x={0} y={0} s={4.6} />}
        </g>
        <g opacity={on(f, money4, 6) * (1 - on(f, three - 4, 6))}><Tag x={CX} y={1040} t="= MONEY" col={YEL} tc={INK} size={60} s={pop(f, money4)} /></g>
        {[0, 1, 2].map((k) => <g key={k} opacity={on(f, three + k * 4, 6)} transform={`translate(${lerp(-200, 200 + k * 300, on(f, three + k * 4, 18))} 780) rotate(${(f - three) * 6})`}>
          <circle r={120} fill="#1A1A1E" /><circle r={80} fill="#3A3A42" /><circle r={70} fill="none" stroke={YEL} strokeWidth={6} />
          <text y={44} textAnchor="middle" fill={WHITE} style={TXT(120)} transform={`rotate(${-(f - three) * 6})`}>{k + 1}</text>
          <Glint f={f} at={steps + k * 3} x={70} y={-90} />
        </g>)}
        <Glint f={f} at={saying} x={CX + 160} y={600} col={WHITE} />
        <Glint f={f} at={works} x={CX - 160} y={900} col={YEL} />
      </g>}
      <Vig id="fe-hook" k={0.3} />
      <Headline f={f} ink={WHITE} lines={[[sorry, 'SORRY. YOU WAIT.', WHITE, 110], [made, 'FERRARI MADE JUST…', WHITE, 100], [purpose, 'ON PURPOSE', YEL, 120], [crazy, 'THAT\'S CRAZY?', WHITE, 116], [saying, 'SAYING NO = MONEY', YEL, 104], [three, '3 STEPS', WHITE, 120]]} />
    </g>
  )
}

export const FE_HOOK = makePiece('fe-hook', 'Hook in a night showroom with a polished dark floor, tall glass panels and a warm spotlight: you walk in with a gold € money bag towards a red sports car while a dealer behind a DEALER desk raises a hand (SORRY) and a terracotta hourglass turns over; a red-rimmed counter rolls up to 13,640 (CARS IN 2025) above one short row of eight red mini cars while a long queue of people stands past it (FEWER THAN PEOPLE WANTED) and a yellow ON PURPOSE stamp lands; the queue walks away as you facepalm (CUSTOMERS TURNED AWAY?); a big red NO sign flips into a gold coin (= MONEY) and three racing tyres roll in numbered 1, 2, 3.', {
  canvas: 'tall', mood: 'dark', Component: Hook,
  beats: ["s1:walk", "s1:ferrari", "s1:dealer", "s1:money", "s1:ready", "s1:tell", "s1:sorry", "s1:wait", "s2:accident", "s2:made", "s2:13640", "s2:cars", "s2:year", "s2:fewer", "s2:people", "s2:purpose", "s3:thinking", "s3:crazy", "s3:why", "s3:turn", "s3:customers", "s3:away", "s4:saying", "s4:no", "s4:makes", "s4:money", "s4:works", "s4:three", "s4:steps"],
  sfx: [['s1:sorry', 'thud', 0.2], ['s2:13640', 'tick', 0.2], ['s2:purpose', 'thud', 0.25], ['s4:makes', 'coin', 0.25], ['s4:three', 'whoosh', 0.2]] })
