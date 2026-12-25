// ---------------------------------------------------------------- s10–s12: step two — you are the factory's last worker.
// A) a little factory line: flat parts ride a conveyor towards a worker at the end; a clock spins (TAKES TIME), coins drop
//    into the worker's hand (PAY SOMEONE) and a price tag grows: PRICE + ASSEMBLY. B) the end of the line slides out of the
//    factory into your living room: the job card (ASSEMBLY) flies to you; the coin you'd have paid returns to your pocket
//    while a SATURDAY calendar page goes in instead: YOU PAY WITH TIME, NOT MONEY.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person, type Beat } from '../aimoney/common'
import { Home, Warehouse, Vig, Headline, Label, FlatBox, Bookcase, Coin, Glint, win, flyTo, CX, FLOOR, WHITE, BLUE, BLUE2, SUN, SUN2, INK, INK2, RED, GREEN, BIRCH, BIRCH2, BOX, STEEL, STEEL2, LAMP, TXT } from './kit'

const Work: React.FC<PieceProps> = ({ f, c }) => {
  const s10 = c('s10'), last = c('s10:last'), worker = c('s10:worker'), factory = c('s10:factory')
  const putting = c('s11:putting'), together = c('s11:together'), takes = c('s11:takes'), time = c('s11:time'), company = c('s11:company'), pay = c('s11:pay'), someone = c('s11:someone'), add = c('s11:add'), price = c('s11:price')
  const ikea = c('s12:ikea'), hands = c('s12:hands'), job = c('s12:job'), you = c('s12:you'), pay12 = c('s12:pay'), saturday = c('s12:saturday'), instead = c('s12:instead'), money = c('s12:money')

  const A = win(f, s10 - 2, c('s12') - 4), B = on(f, c('s12') - 4, 8)
  const belt = (f * 6) % 120
  const w: Beat[] = [[s10 - 2, 'type', 'neutral'], [pay, 'receive', 'smiling'], [price, 'idle', 'neutral']]
  const clock = span(f, takes - 4, time + 30)
  const tag = on(f, add, 14)
  const me: Beat[] = [[c('s12') - 4, 'idle', 'smiling'], [hands, 'receive', 'smiling'], [saturday, 'type', 'thinking'], [money, 'thumbsUp', 'smiling']]
  const [jx, jy, jt] = flyTo(f, hands - 4, [760, 520], [260, FLOOR - 420], 20, 120)
  return (
    <g>
      <Home f={f} id="ik-work2" />
      {A > 0.001 && <g opacity={A}><Warehouse f={f} id="ik-work" /></g>}
      {/* # A) the factory line */}
      {A > 0.001 && <g opacity={A}>
        <rect x={60} y={FLOOR - 160} width={700} height={40} rx={20} fill={STEEL2} />
        {Array.from({ length: 7 }, (_, k) => <rect key={k} x={70 + ((k * 120 + belt) % 700)} y={FLOOR - 152} width={30} height={24} rx={4} fill={STEEL} />)}
        {Array.from({ length: 3 }, (_, k) => <FlatBox key={k} x={120 + ((k * 230 + f * 2) % 560)} y={FLOOR - 190} s={0.4} />)}
        {[80, 720].map((x) => <rect key={x} x={x} y={FLOOR - 120} width={20} height={120} fill={STEEL2} />)}
        <Person f={f} who="worker" beats={w} x={840} y={FLOOR} s={0.66} o={on(f, worker - 4, 6)} />
        <g opacity={on(f, last, 6)}><Label x={840} y={780} t="LAST WORKER" col={SUN} tc={INK} size={40} s={pop(f, last)} /></g>
        <Bookcase x={600} y={FLOOR - 160} s={0.4} k={span(f, together - 6, together + 30)} o={on(f, putting - 4, 6)} />
        <g opacity={on(f, takes - 4, 6)} transform="translate(260 620)">
          <circle r={100} fill={WHITE} stroke={INK} strokeWidth={8} />
          <line x1={0} y1={0} x2={Math.sin(clock * Math.PI * 6) * 70} y2={-Math.cos(clock * Math.PI * 6) * 70} stroke={INK} strokeWidth={8} strokeLinecap="round" />
          <line x1={0} y1={0} x2={Math.sin(clock * Math.PI) * 46} y2={-Math.cos(clock * Math.PI) * 46} stroke={RED} strokeWidth={10} strokeLinecap="round" />
        </g>
        <g opacity={on(f, time, 6) * (1 - on(f, company, 6))}><Label x={260} y={770} t="TAKES TIME" col={INK} size={42} /></g>
        {f >= pay - 4 && f < add && Array.from({ length: 3 }, (_, k) => { const t = ((f - pay + 4) / 14 + k / 3) % 1; return <Coin key={k} x={840} y={lerp(480, FLOOR - 420, t)} s={0.45} /> })}
        <g opacity={on(f, someone, 6)}><Label x={260} y={770} t="PAY SOMEONE" col={GREEN} size={42} s={pop(f, someone)} /></g>
        <g opacity={on(f, add - 4, 6)} transform={`translate(540 520) rotate(${-6 + 4 * Math.sin(f / 10)}) scale(${lerp(0.9, 1.25, tag)})`}>
          <path d="M-150 -60 L120 -60 L170 0 L120 60 L-150 60 Z" fill={SUN} stroke={SUN2} strokeWidth={5} /><circle cx={124} cy={0} r={10} fill={WHITE} />
          <text x={-20} y={-6} textAnchor="middle" fill={INK} style={TXT(44)}>PRICE</text>
          <text x={-20} y={40} textAnchor="middle" fill={RED} style={TXT(34)} opacity={tag}>+ ASSEMBLY</text>
        </g>
        <Glint f={f} at={factory} x={400} y={FLOOR - 260} col={LAMP} />
        <Glint f={f} at={company} x={840} y={FLOOR - 440} col={LAMP} />
        <Glint f={f} at={price} x={640} y={500} col={WHITE} />
      </g>}
      {/* # B) IKEA hands the job to you */}
      {B > 0.001 && <g opacity={B}>
        <Person f={f} who="investorF" beats={me} x={260} y={FLOOR} s={0.78} />
        <Bookcase x={600} y={FLOOR} s={0.7} k={span(f, saturday, money + 20)} />
        {f >= hands - 4 && jt < 1 && <g transform={`translate(${jx} ${jy}) rotate(${(f - hands) * 8})`}><rect x={-90} y={-50} width={180} height={100} rx={10} fill={BLUE} /><text y={14} textAnchor="middle" fill={WHITE} style={TXT(40, 3)}>ASSEMBLY</text></g>}
        <g opacity={on(f, job, 6) * (1 - on(f, pay12, 6))}><Label x={260} y={700} t="THE JOB IS YOURS" col={BLUE} size={44} s={pop(f, job)} /></g>
        <g opacity={on(f, saturday - 4, 6)} transform={`translate(800 560) scale(${pop(f, saturday - 4)})`}>
          <rect x={-110} y={-80} width={220} height={160} rx={12} fill={WHITE} stroke={INK} strokeWidth={4} />
          <rect x={-110} y={-80} width={220} height={46} rx={12} fill={BLUE} /><text y={-48} textAnchor="middle" fill={WHITE} style={TXT(34, 3)}>SATURDAY</text>
          <text y={50} textAnchor="middle" fill={INK} style={TXT(60)}>YOUR TIME</text>
        </g>
        <g opacity={on(f, money - 4, 6)}><Coin x={260} y={lerp(600, 760, on(f, money - 4, 12))} s={0.9} /></g>
        <g opacity={on(f, instead, 6)}><Label x={CX} y={1170} t="PAY WITH TIME, NOT MONEY" col={SUN} tc={INK} size={46} s={pop(f, instead)} /></g>
        <Glint f={f} at={ikea} x={760} y={520} col={SUN} />
        <Glint f={f} at={you} x={260} y={FLOOR - 460} col={WHITE} />
      </g>}
      <Vig id="ik-work" k={0.18} />
      <Headline f={f} ink={A > 0.5 ? WHITE : INK} lines={[[s10, 'STEP 2: YOUR JOB', LAMP, 110], [c('s12'), 'IKEA HANDS IT TO YOU', BLUE2, 100]]} />
    </g>
  )
}

export const IK_WORK = makePiece('ik-work', 'Step two: in the dusk warehouse a steel conveyor carries flat boxes towards a worker at the end of the line (LAST WORKER) who builds a small birch bookcase, a clock spins (TAKES TIME), coins drop into his hand (PAY SOMEONE) and a yellow PRICE tag swells with + ASSEMBLY; then in the Scandi home a blue ASSEMBLY card flies to you (THE JOB IS YOURS), you build the bookcase beside a SATURDAY · YOUR TIME calendar and a gold coin drops back into your hand (PAY WITH TIME, NOT MONEY).', {
  canvas: 'tall', mood: 'dark', Component: Work,
  beats: ["s10", "s10:last", "s10:worker", "s10:factory", "s11:putting", "s11:together", "s11:takes", "s11:time", "s11:company", "s11:pay", "s11:someone", "s11:add", "s11:price", "s12:ikea", "s12:hands", "s12:job", "s12:you", "s12:pay", "s12:saturday", "s12:instead", "s12:money", "s12"],
  sfx: [['s11:pay', 'coin', 0.2], ['s11:add', 'pop', 0.2], ['s12:hands', 'swish', 0.25], ['s12:money', 'coin', 0.2]] })
