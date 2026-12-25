// ---------------------------------------------------------------- s5–s8: step one — just how few cars?
// A) the golden-hour piazza: a big magnifying glass sweeps in over one tiny red car. B) a globe turns; a few red dots
//    light on it, and a 12-month calendar fans out: 13,640 CARS · WHOLE WORLD · ALL YEAR. C) a clock face sweeps through
//    half a day (12 hours) while grey mini cars pour out and fill the piazza row after row — TOYOTA + LEXUS: MORE IN HALF A
//    DAY; one short row of red cars beside them. D) a carved stone plaque on the terracotta wall: ONE CAR LESS THAN THE
//    MARKET WANTS — CREDITED TO ENZO FERRARI, with two Ferrari bosses in suits nodding beside it.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person, type Beat } from '../aimoney/common'
import { Piazza, Vig, Headline, Tag, Car, MiniCar, Glint, win, CX, FLOOR, WHITE, RED, RED2, YEL, INK, INK2, GREY, GREY2, STONE, STONE2, TERRA2, TXT } from './kit'

const Few: React.FC<PieceProps> = ({ f, c }) => {
  const s5 = c('s5'), how = c('s5:how'), few = c('s5:few'), cars5 = c('s5:cars'), talking = c('s5:talking')
  const s6 = c('s6'), delivered = c('s6:delivered'), n13640 = c('s6:13640'), whole = c('s6:whole'), world = c('s6:world'), all = c('s6:all'), year = c('s6:year')
  const toyota = c('s7:toyota'), lexus = c('s7:lexus'), sold = c('s7:sold'), more = c('s7:more'), half = c('s7:half'), day = c('s7:day')
  const likes = c('s8:likes'), bosses = c('s8:bosses'), repeat = c('s8:repeat'), line = c('s8:line'), credited = c('s8:credited'), founder = c('s8:founder'), enzo = c('s8:enzo'), always = c('s8:always'), one = c('s8:one'), less = c('s8:less'), market = c('s8:market'), wants = c('s8:wants')

  const A = win(f, s5 - 2, s6 - 2), B = win(f, s6 - 2, toyota - 4), Cc = win(f, toyota - 4, c('s8') - 2), D = on(f, c('s8') - 2, 8)
  const mag = on(f, how - 4, 20)
  const rot = (f - s6) * 1.2
  const sweep = span(f, sold, day + 10)
  const greyN = Math.floor(lerp(0, 120, sweep))
  const boss: Beat[] = [[c('s8') - 2, 'idle', 'smiling'], [repeat, 'nodA', 'smiling', 'nodB', 16], [wants, 'confident', 'smug']]
  return (
    <g>
      <Piazza f={f} id="fe-few" />
      {/* # A) how few? a magnifier over one tiny car */}
      {A > 0.001 && <g opacity={A}>
        <MiniCar x={CX} y={980} s={2.2 * pop(f, s5 - 2)} />
        <g transform={`translate(${lerp(1000, CX + 40, mag)} ${lerp(500, 940, mag)}) rotate(-30)`} opacity={on(f, how - 4, 6)}>
          <circle r={150} fill="#FFFFFF" opacity={0.25} stroke={INK} strokeWidth={16} /><rect x={-16} y={150} width={32} height={180} rx={12} fill={TERRA2} />
        </g>
        <g opacity={on(f, few, 6)}><Tag x={CX} y={660} t="HOW FEW?" col={RED} size={64} s={pop(f, few)} /></g>
        <Glint f={f} at={cars5} x={CX + 60} y={940} col={YEL} />
        <Glint f={f} at={talking} x={CX - 160} y={780} col={WHITE} />
      </g>}
      {/* # B) 13,640 cars in the whole world, all year */}
      {B > 0.001 && <g opacity={B}>
        <g transform={`translate(${CX} 800) scale(${pop(f, s6 - 2)})`}>
          <circle r={260} fill="#7FB7DE" stroke={INK} strokeWidth={6} />
          <clipPath id="fe-globe"><circle r={256} /></clipPath>
          <g clipPath="url(#fe-globe)">{[[-120, -80, 140, 90], [90, 40, 120, 160], [-40, 120, 90, 60], [160, -120, 80, 70]].map(([x, y, w, h], k) => <ellipse key={k} cx={((x + rot * 2 + 600) % 700) - 350} cy={y} rx={w} ry={h} fill="#8CC07A" />)}</g>
          {Array.from({ length: 9 }, (_, k) => <circle key={k} cx={Math.cos(k * 2.1) * 180} cy={Math.sin(k * 1.7) * 160} r={10} fill={RED} opacity={on(f, n13640 + k * 2, 4)} />)}
        </g>
        <g opacity={on(f, n13640, 6)}><Tag x={CX} y={470} t="13,640 CARS" col={RED} size={70} s={pop(f, n13640)} /></g>
        <g opacity={on(f, whole, 6)}><Tag x={260} y={1130} t="WHOLE WORLD" col={INK} size={42} s={pop(f, world)} /></g>
        <g opacity={on(f, all, 6)}><Tag x={760} y={1130} t="ALL YEAR" col={INK} size={42} s={pop(f, year)} /></g>
        <Glint f={f} at={delivered} x={CX + 200} y={600} col={YEL} />
      </g>}
      {/* # C) Toyota and Lexus: more than that in half a day */}
      {Cc > 0.001 && <g opacity={Cc}>
        <g transform={`translate(800 560) scale(${pop(f, toyota - 4)})`}>
          <circle r={120} fill={WHITE} stroke={INK} strokeWidth={8} />
          <path d={`M0 0 L0 -110 A110 110 0 ${sweep > 0.5 ? 1 : 0} 1 ${Math.sin(sweep * Math.PI) * 110} ${-Math.cos(sweep * Math.PI) * 110} Z`} fill={YEL} opacity={0.6} />
          <line x1={0} y1={0} x2={Math.sin(sweep * Math.PI) * 90} y2={-Math.cos(sweep * Math.PI) * 90} stroke={INK} strokeWidth={8} strokeLinecap="round" />
          <circle r={10} fill={INK} />
        </g>
        <g opacity={on(f, half, 6)}><Tag x={800} y={730} t="HALF A DAY" col={INK} size={44} s={pop(f, half)} /></g>
        <g opacity={on(f, toyota, 6)}><Tag x={300} y={520} t={f >= lexus ? 'TOYOTA + LEXUS' : 'TOYOTA'} col={GREY2} size={46} /></g>
        {Array.from({ length: greyN }, (_, i) => <MiniCar key={i} x={110 + (i % 12) * 66} y={1180 - Math.floor(i / 12) * 34} s={0.9} col={GREY} />)}
        <g opacity={on(f, more, 6)}><Tag x={300} y={620} t="MORE CARS" col={GREY2} size={42} s={pop(f, more)} /></g>
        <g opacity={on(f, day, 6)}><Tag x={500} y={800} t="FERRARI: ONE YEAR" col={RED} size={40} s={pop(f, day)} /></g>
        {Array.from({ length: 6 }, (_, i) => <MiniCar key={`r${i}`} x={330 + i * 68} y={870} s={1.0} o={on(f, day, 6)} col={RED} />)}
        <Glint f={f} at={sold} x={700} y={1100} col={WHITE} />
      </g>}
      {/* # D) the line credited to Enzo Ferrari */}
      {D > 0.001 && <g opacity={D}>
        <g opacity={on(f, line - 4, 8)} transform={`translate(${CX} 720) scale(${pop(f, line - 4)})`}>
          <rect x={-380} y={-190} width={760} height={380} rx={16} fill={STONE} stroke={STONE2} strokeWidth={10} />
          <rect x={-350} y={-160} width={700} height={320} rx={10} fill="none" stroke={STONE2} strokeWidth={4} />
          <text y={-60} textAnchor="middle" fill={INK} style={TXT(66, 3)} opacity={on(f, always, 6)}>ALWAYS DELIVER</text>
          <text y={20} textAnchor="middle" fill={RED2} style={TXT(76, 3)} opacity={on(f, one, 6)}>ONE CAR LESS</text>
          <text y={96} textAnchor="middle" fill={INK} style={TXT(58, 3)} opacity={on(f, market, 6)}>THAN THE MARKET WANTS</text>
          <text y={150} textAnchor="middle" fill={INK2} style={TXT(34, 3)} opacity={on(f, credited, 6)}>{f >= enzo ? '— CREDITED TO ENZO FERRARI' : '— CREDITED TO THE FOUNDER'}</text>
        </g>
        <Person f={f} who="owner" beats={boss} x={180} y={FLOOR} s={0.62} o={on(f, bosses - 4, 6)} />
        <Person f={f} who="investor" beats={boss} x={820} y={FLOOR} s={0.62} o={on(f, bosses, 6)} />
        <Car x={CX} y={FLOOR - 10} s={0.55 * pop(f, likes - 4)} o={on(f, likes - 4, 6)} />
        <Glint f={f} at={founder} x={CX + 300} y={560} col={YEL} />
        <Glint f={f} at={less} x={CX + 200} y={720} col={RED} />
      </g>}
      <Vig id="fe-few" k={0.18} />
      <Headline f={f} lines={[[s5, 'STEP 1', RED, 120], [s6, 'IN 2025', INK, 120], [toyota, 'TOYOTA + LEXUS…', INK, 110], [c('s8'), 'AND FERRARI LIKES IT', INK, 100], [line, 'THE FAMOUS LINE', RED, 110]]} />
    </g>
  )
}

export const FE_FEW = makePiece('fe-few', 'Step one in a golden-hour Italian piazza with terracotta houses, arched windows, cypress trees and cream paving: a big magnifying glass sweeps over one tiny red car (HOW FEW?); a turning globe with a few red dots (13,640 CARS, WHOLE WORLD, ALL YEAR); a clock sweeps half a day while grey mini cars pour in row after row (TOYOTA + LEXUS, MORE CARS, HALF A DAY) beside one short row of red cars (FERRARI: ONE YEAR); a carved cream stone plaque ALWAYS DELIVER / ONE CAR LESS / THAN THE MARKET WANTS — CREDITED TO ENZO FERRARI with two suited bosses nodding and a red car below.', {
  canvas: 'tall', mood: 'light', Component: Few,
  beats: ["s5", "s5:how", "s5:few", "s5:cars", "s5:talking", "s6", "s6:delivered", "s6:13640", "s6:whole", "s6:world", "s6:all", "s6:year", "s7:toyota", "s7:lexus", "s7:sold", "s7:more", "s7:half", "s7:day", "s8:likes", "s8:bosses", "s8:repeat", "s8:line", "s8:credited", "s8:founder", "s8:enzo", "s8:always", "s8:one", "s8:less", "s8:market", "s8:wants", "s8"],
  sfx: [['s6:13640', 'pop', 0.25], ['s7:sold', 'whoosh', 0.15], ['s7:day', 'ding', 0.2], ['s8:line', 'thud', 0.2]] })
