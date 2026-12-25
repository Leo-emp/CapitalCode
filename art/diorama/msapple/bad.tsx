// ---------------------------------------------------------------- s5–s8: step one — how bad things were.
// A) the candy 90s world: a tall money bar labelled FISCAL 1997 drains downward into the red: −$1 BILLION. B) Jobs is back
//    (a figure walks in with a RETURNS TO RUN APPLE tag); a fuel gauge needle drops toward E as a calendar counts 90 DAYS
//    LEFT. C) a store shelf of translucent candy computers: shoppers walk past, a FEW BUYERS sign, and a big question mark
//    floats over the shelf — WILL APPLE SURVIVE?
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person, type Beat } from '../aimoney/common'
import { Candy, Vig, Headline, Chip, Mac90, Glint, win, CX, FLOOR, WHITE, BONDI, BONDI2, TANG, GRAPE, LIME, INK, INK2, RED, GREEN, TXT } from './kit'

const Bad: React.FC<PieceProps> = ({ f, c }) => {
  const s5 = c('s5'), how = c('s5:how'), bad = c('s5:bad'), things = c('s5:things')
  const year = c('s6:year'), september = c('s6:september'), apple = c('s6:apple'), lost = c('s6:lost'), n1 = c('s6:1')
  const steve = c('s7:steve'), back = c('s7:back'), run = c('s7:run'), later = c('s7:later'), said = c('s7:said'), n90 = c('s7:90'), running = c('s7:running'), money = c('s7:money')
  const fewer = c('s8:fewer'), buying = c('s8:buying'), macs = c('s8:macs'), wondered = c('s8:wondered'), survive = c('s8:survive')

  const A = win(f, s5 - 2, steve - 4), B = win(f, steve - 4, fewer - 4), Cc = on(f, fewer - 4, 8)
  const drain = on(f, lost - 4, 24)
  const jx = lerp(-100, 220, on(f, steve - 4, 26))
  const needle = lerp(60, -70, on(f, later, 40))
  const days = Math.max(90, Math.round(lerp(365, 90, span(f, said, n90 + 6))))
  const shop: Beat[] = [[fewer - 4, 'walkA', 'neutral', 'walkB', 10]]
  return (
    <g>
      <Candy f={f} id="ms-bad" />
      {/* # A) the money drains: -$1 billion */}
      {A > 0.001 && <g opacity={A}>
        <g transform={`translate(${CX} 1000)`}>
          <line x1={-300} y1={0} x2={300} y2={0} stroke={INK} strokeWidth={6} />
          <rect x={-90} y={lerp(-300, 0, drain)} width={180} height={lerp(300, 0, drain)} fill={GREEN} opacity={on(f, how - 4, 6)} />
          <rect x={-90} y={0} width={180} height={lerp(0, 200, drain)} fill={RED} />
          <text x={-290} y={-12} fill={INK2} style={TXT(34, 2)}>$0</text>
        </g>
        <g opacity={on(f, year - 4, 6)}><Chip x={CX} y={560} t={f >= september ? 'YEAR TO SEPT 1997' : 'ONE YEAR'} col={BONDI} size={44} /></g>
        <g opacity={on(f, n1, 6)}><Chip x={CX} y={1170} t="−$1 BILLION" col={RED} size={64} s={pop(f, n1)} /></g>
        <Glint f={f} at={bad} x={CX + 200} y={720} col={RED} />
        <Glint f={f} at={things} x={CX - 200} y={760} col={BONDI} />
        <Glint f={f} at={apple} x={CX} y={700} col={WHITE} />
      </g>}
      {/* # B) Jobs back — 90 days from running out of money */}
      {B > 0.001 && <g opacity={B}>
        <Person f={f} who="hero" beats={[[steve - 4, 'walkA', 'neutral', 'walkB', 10], [back + 6, 'confident', 'neutral'], [n90, 'nervous', 'worried'], [money, 'think', 'worried']]} x={jx} y={FLOOR} s={0.8} />
        <g opacity={on(f, back, 6)}><Chip x={220} y={720} t="JOBS IS BACK" col={INK} size={44} s={pop(f, back)} /></g>
        <g transform={`translate(720 640) scale(${pop(f, run)})`} opacity={on(f, run, 6)}>
          <path d="M-180 60 A190 190 0 0 1 180 60" fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" />
          <path d="M-180 60 A190 190 0 0 1 -120 -80" fill="none" stroke={RED} strokeWidth={14} strokeLinecap="round" />
          <text x={-170} y={110} fill={RED} style={TXT(48)}>E</text><text x={150} y={110} fill={INK} style={TXT(48)}>F</text>
          <line x1={0} y1={60} x2={Math.sin((needle * Math.PI) / 180) * 160} y2={60 - Math.cos((needle * Math.PI) / 180) * 160} stroke={TANG} strokeWidth={10} strokeLinecap="round" />
          <circle cx={0} cy={60} r={16} fill={INK} />
        </g>
        <g opacity={on(f, said, 6)} transform="translate(720 950)">
          <rect x={-160} y={-80} width={320} height={160} rx={14} fill={WHITE} stroke={INK} strokeWidth={5} />
          <text y={30} textAnchor="middle" fill={f >= n90 ? RED : INK} style={TXT(100)}>{days}</text>
          <text y={120} textAnchor="middle" fill={RED} style={TXT(44, 3)} opacity={on(f, n90, 6)}>DAYS OF CASH</text>
        </g>
        <Glint f={f} at={running} x={600} y={560} col={TANG} />
      </g>}
      {/* # C) fewer people buying Macs — will Apple survive? */}
      {Cc > 0.001 && <g opacity={Cc}>
        <rect x={80} y={FLOOR - 120} width={840} height={24} rx={8} fill={BONDI2} />
        {[BONDI, TANG, GRAPE, LIME].map((col, k) => <Mac90 key={k} x={190 + k * 210} y={FLOOR - 120} s={0.42} col={col} />)}
        {[0, 1].map((k) => <Person key={k} f={f} who={k ? 'buyer' : 'investorF'} beats={shop} x={lerp(-100, 1200, span(f, fewer - 4 + k * 20, fewer + 90 + k * 20))} y={FLOOR + 40} s={0.5} />)}
        <g opacity={on(f, buying, 6)}><Chip x={CX} y={860} t="FEWER BUYERS" col={RED} size={50} s={pop(f, buying)} /></g>
        <g opacity={on(f, wondered - 4, 6)} transform={`translate(${CX} ${640 + 10 * Math.sin(f / 8)}) scale(${pop(f, wondered - 4)})`}><text textAnchor="middle" y={80} fill={GRAPE} style={TXT(260)}>?</text></g>
        <g opacity={on(f, survive, 6)}><Chip x={CX} y={480} t="WILL APPLE SURVIVE?" col={INK} size={50} s={pop(f, survive)} /></g>
        <Glint f={f} at={macs} x={600} y={FLOOR - 300} col={WHITE} />
      </g>}
      <Vig id="ms-bad" k={0.15} />
      <Headline f={f} lines={[[s5, 'STEP 1: HOW BAD?', BONDI2, 110], [steve, 'JOBS RETURNS', INK, 116], [later, 'NEARLY OUT OF CASH', RED, 104], [fewer, 'FEWER MACS SOLD', INK, 110]]} />
    </g>
  )
}

export const MS_BAD = makePiece('ms-bad', 'Step one in the candy 90s world: a green money bar drains below zero into red (YEAR TO SEPT 1997, −$1 BILLION); a figure walks in (JOBS IS BACK) beside a fuel gauge whose needle drops toward a red E and a counter that falls from 365 to 90 (DAYS OF CASH); last a shelf of translucent bondi, tangerine, grape and lime 90s computers as shoppers walk past (FEWER BUYERS) and a big purple question mark floats above (WILL APPLE SURVIVE?).', {
  canvas: 'tall', mood: 'light', Component: Bad,
  beats: ["s5", "s5:how", "s5:bad", "s5:things", "s6:year", "s6:september", "s6:apple", "s6:lost", "s6:1", "s7:steve", "s7:back", "s7:run", "s7:later", "s7:said", "s7:90", "s7:running", "s7:money", "s8:fewer", "s8:buying", "s8:macs", "s8:wondered", "s8:survive"],
  sfx: [['s6:1', 'thud', 0.25], ['s7:90', 'tick', 0.2], ['s8:survive', 'pop', 0.2]] })
