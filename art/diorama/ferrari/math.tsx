// ---------------------------------------------------------------- s9–s14: step two — why fewer cars means more money.
// A) the piazza: a red CARS arrow points down and a gold MONEY arrow points up. B) 100 people fill a 10×10 grid
//    (EXAMPLE: 100 BUYERS). C) 110 red mini cars line up below; 100 pair off with buyers and 10 are left over in a SHOWROOM
//    box — a yellow price tag gets slashed (SALE) and buyers sprout DEAL? bubbles. D) a big price tag cracks: WORTH LESS?
// E) reset: only 90 cars; 90 buyers get green SOLD ticks; a FULL PRICE tag swings untouched (NO DISCOUNT). F) the 10 left
//    over line up in a WAITING queue and one buys a used car whose tag climbs (+ EXTRA). G) the used car's value holds
//    (green up arrow) and the next buyer happily pays FULL PRICE for a new red car.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person, type Beat } from '../aimoney/common'
import { Piazza, Vig, Headline, Tag, Car, MiniCar, Dot, Price, Glint, win, CX, FLOOR, WHITE, RED, RED2, YEL, INK, INK2, GREY2, GREEN, STONE2, TERRA2, TXT } from './kit'

const Tick: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><circle r={16} fill={GREEN} /><path d="M-7 0 L-2 6 L8 -6" fill="none" stroke={WHITE} strokeWidth={4} strokeLinecap="round" /></g>
)

const MathP: React.FC<PieceProps> = ({ f, c }) => {
  const s9 = c('s9'), fewer = c('s9:fewer'), cars9 = c('s9:cars'), more = c('s9:more'), money = c('s9:money')
  const simple = c('s10:simple'), example = c('s10:example'), n100 = c('s10:100'), people = c('s10:people'), want = c('s10:want'), year = c('s10:year')
  const builds = c('s11:builds'), n110 = c('s11:110'), ten = c('s11:ten'), sit = c('s11:sit'), showroom = c('s11:showroom'), sell = c('s11:sell'), dealers = c('s11:dealers'), cut = c('s11:cut'), every = c('s11:every'), expects = c('s11:expects'), deal = c('s11:deal')
  const discount = c('s11b:discount'), tells = c('s11b:tells'), world = c('s11b:world'), worth = c('s11b:worth'), less = c('s11b:less'), tag = c('s11b:tag')
  const but = c('s12:but'), only = c('s12:only'), n90 = c('s12:90'), sold = c('s12:sold'), before = c('s12:before'), made = c('s12:made'), nobody = c('s12:nobody'), discount12 = c('s12:discount')
  const ten13 = c('s13:ten'), missed = c('s13:missed'), wait = c('s13:wait'), line = c('s13:line'), pay = c('s13:pay'), extra = c('s13:extra'), used = c('s13:used')
  const used14 = c('s14:used'), hold = c('s14:hold'), value = c('s14:value'), next = c('s14:next'), happy = c('s14:happy'), full = c('s14:full'), price = c('s14:price'), neww = c('s14:new')

  const A = win(f, s9 - 2, simple - 4), G = win(f, simple - 4, discount - 6), Dd = win(f, discount - 6, but - 4), E = win(f, but - 4, ten13 - 4), F = win(f, ten13 - 4, used14 - 4), H = on(f, used14 - 4, 8)
  // # the 10×10 people grid
  const P = (i: number) => ({ x: 190 + (i % 10) * 70, y: 560 + Math.floor(i / 10) * 44 })
  const carsOn = (n: number, a: number) => Math.min(n, Math.max(0, Math.floor((f - a) * 4)))
  const nCars110 = carsOn(110, n110 - 4)
  const nCars90 = carsOn(90, n90 - 4)
  const leftOver = (k: number) => ({ x: 640 + (k % 5) * 60, y: 1110 + Math.floor(k / 5) * 50 })
  const buyer: Beat[] = [[used14 - 4, 'idle', 'smiling'], [happy, 'celebrate', 'smiling'], [full, 'offer', 'smiling']]
  return (
    <g>
      <Piazza f={f} id="fe-math" />
      {/* # A) fewer cars → more money */}
      {A > 0.001 && <g opacity={A}>
        <g opacity={on(f, cars9 - 4, 6)} transform={`translate(300 ${lerp(700, 820, on(f, fewer, 16))})`}>
          <MiniCar x={0} y={-140} s={3} /><path d="M-40 -60 L40 -60 L40 60 L80 60 L0 160 L-80 60 L-40 60 Z" fill={RED} />
          <text y={240} textAnchor="middle" fill={RED2} style={TXT(70, 3)}>FEWER CARS</text>
        </g>
        <g opacity={on(f, more - 4, 6)} transform={`translate(720 ${lerp(860, 740, on(f, money, 16))})`}>
          <path d="M-40 60 L40 60 L40 -60 L80 -60 L0 -160 L-80 -60 L-40 -60 Z" fill={YEL} stroke="#B98A12" strokeWidth={4} />
          <text y={160} textAnchor="middle" fill="#8A6408" style={TXT(70, 3)}>MORE MONEY</text>
        </g>
      </g>}
      {/* # B+C) 100 buyers, 110 cars */}
      {G > 0.001 && <g opacity={G}>
        <rect x={90} y={500} width={880} height={730} rx={30} fill="#FFF8EC" opacity={0.9} />
        <g opacity={on(f, example - 2, 6)}><Tag x={CX} y={470} t={f >= people ? 'EXAMPLE: 100 BUYERS' : 'A SIMPLE EXAMPLE'} col={INK} size={46} /></g>
        {Array.from({ length: 100 }, (_, i) => { const p = P(i), t0 = n100 - 6 + i * 0.25
          return <g key={i}><Dot x={p.x} y={p.y + 18} s={1.2} o={on(f, t0, 4)} col={i % 3 ? '#B07E62' : '#D6A585'} />
            {f >= cut && i % 9 === 0 && <g opacity={on(f, every + (i % 5) * 2, 6)} transform={`translate(${p.x + 20} ${p.y - 34})`}><rect x={-34} y={-18} width={68} height={32} rx={14} fill={WHITE} stroke={INK} strokeWidth={2} /><text y={8} textAnchor="middle" fill={RED} style={TXT(24)}>DEAL?</text></g>}
          </g> })}
        <g opacity={on(f, n110 - 4, 6)}>
          {Array.from({ length: nCars110 }, (_, i) => { const extraCar = i >= 100, lo = leftOver(i - 100)
            return extraCar ? <MiniCar key={i} x={lo.x} y={lo.y} s={1.2} col={RED} /> : <MiniCar key={i} x={110 + (i % 20) * 26} y={1010 + Math.floor(i / 20) * 34} s={0.6} col={RED} /> })}
        </g>
        <g opacity={on(f, n110, 6)}><Tag x={330} y={1240 - 30} t="110 CARS" col={RED} size={40} /></g>
        <g opacity={on(f, ten - 2, 6)}><rect x={600} y={1060} width={340} height={120} rx={14} fill="none" stroke={TERRA2} strokeWidth={6} strokeDasharray="12 10" />
          <text x={770} y={1050} textAnchor="middle" fill={TERRA2} style={TXT(36, 3)}>{f >= showroom ? '10 UNSOLD' : '10 LEFT'}</text></g>
        <Price x={860} y={880} t="PRICE" f={f} s={0.7 * pop(f, sell - 2)} o={on(f, sell - 2, 6)} slash={on(f, cut, 10)} sub={f >= cut + 6 ? 'SALE' : undefined} />
        <Glint f={f} at={want} x={CX} y={540} col={YEL} />
        <Glint f={f} at={year} x={CX + 200} y={700} col={WHITE} />
        <Glint f={f} at={sit} x={770} y={1120} col={YEL} />
        <Glint f={f} at={dealers} x={860} y={900} col={RED} />
        <Glint f={f} at={expects} x={500} y={620} col={WHITE} />
        <Glint f={f} at={deal} x={300} y={700} col={RED} />
      </g>}
      {/* # D) a discount says "worth less" */}
      {Dd > 0.001 && <g opacity={Dd}>
        <Car x={CX} y={FLOOR - 10} s={0.95 * pop(f, discount - 6)} />
        <g transform={`translate(${CX} 470) scale(${pop(f, discount - 4)})`}>
          <path d="M-200 0 L160 0 L230 110 L160 220 L-200 220 Z" fill={YEL} stroke={INK} strokeWidth={6} />
          <circle cx={170} cy={110} r={14} fill={WHITE} />
          <text x={-20} y={140} textAnchor="middle" fill={INK} style={TXT(100)}>{f >= discount ? 'SALE' : '€€€'}</text>
          <path d={`M-60 0 L-20 ${60 * on(f, worth, 8)} L-60 ${120 * on(f, worth, 8)} L-10 ${220 * on(f, worth, 8)}`} fill="none" stroke={INK} strokeWidth={8} opacity={on(f, worth, 6)} />
        </g>
        <g opacity={on(f, less - 2, 6)}><Tag x={CX} y={780} t="WORTH LESS?" col={RED} size={64} s={pop(f, less - 2)} /></g>
        <Glint f={f} at={tells} x={CX + 220} y={500} col={WHITE} />
        <Glint f={f} at={world} x={CX - 220} y={760} col={YEL} />
        <Glint f={f} at={tag} x={CX + 160} y={560} col={RED} />
      </g>}
      {/* # E) only 90 cars — every one sold, no discount */}
      {E > 0.001 && <g opacity={E}>
        <rect x={90} y={500} width={880} height={730} rx={30} fill="#FFF8EC" opacity={0.9} />
        {Array.from({ length: 100 }, (_, i) => { const p = P(i)
          return <g key={i}><Dot x={p.x} y={p.y + 18} s={1.2} col={i < 90 ? '#B07E62' : RED2} />{i < 90 && f >= sold + i * 0.3 && <Tick x={p.x + 14} y={p.y - 8} s={0.7} o={on(f, sold + i * 0.3, 4)} />}</g> })}
        {Array.from({ length: nCars90 }, (_, i) => <MiniCar key={i} x={110 + (i % 20) * 26} y={1010 + Math.floor(i / 20) * 34} s={0.6} col={RED} />)}
        <g opacity={on(f, n90, 6)}><Tag x={330} y={1210} t="ONLY 90 CARS" col={RED} size={40} s={pop(f, n90)} /></g>
        <g opacity={on(f, sold, 6)}><Tag x={CX} y={470} t="ALL SOLD BEFORE THEY'RE MADE" col={GREEN} size={42} s={pop(f, sold)} /></g>
        <Price x={820} y={940} t="FULL" f={f} s={0.8 * pop(f, nobody - 2)} o={on(f, nobody - 2, 6)} />
        <g opacity={on(f, discount12, 6)}><Tag x={820} y={1200} t="NO DISCOUNT" col={INK} size={40} s={pop(f, discount12)} /></g>
        <Glint f={f} at={only} x={330} y={1100} col={YEL} />
        <Glint f={f} at={before} x={CX + 200} y={520} col={GREEN} />
        <Glint f={f} at={made} x={CX - 200} y={520} col={GREEN} />
      </g>}
      {/* # F) the 10 who missed out — wait, or pay extra for a used one */}
      {F > 0.001 && <g opacity={F}>
        {Array.from({ length: 10 }, (_, i) => { const x = lerp(190 + (i % 10) * 70, 120 + i * 46, on(f, wait - 4, 16)), y = lerp(560 + 9 * 44, FLOOR - 10, on(f, wait - 4, 16))
          return <Dot key={i} x={x} y={y} s={1.8} col={RED2} o={on(f, ten13 - 4, 6)} /> })}
        <g opacity={on(f, line, 6)}><Tag x={330} y={1020} t="WAITING LIST" col={RED2} size={44} s={pop(f, line)} /></g>
        <g opacity={on(f, used - 6, 6)}>
          <Car x={760} y={FLOOR - 10} s={0.5 * pop(f, used - 6)} col={RED} />
          <Price x={760} y={lerp(860, 760, on(f, extra, 16))} t="USED" f={f} s={0.7} sub={f >= extra ? '+ EXTRA' : undefined} />
        </g>
        <g opacity={on(f, missed, 6) * (1 - on(f, wait, 6))}><Tag x={CX} y={560} t="10 MISSED OUT" col={INK} size={50} s={pop(f, missed)} /></g>
        <Glint f={f} at={pay} x={760} y={700} col={YEL} />
      </g>}
      {/* # G) used values hold, so the next buyer pays full price */}
      {H > 0.001 && <g opacity={H}>
        <Car x={260} y={FLOOR - 10} s={0.45} col={RED} />
        <g opacity={on(f, hold, 6)} transform={`translate(260 ${lerp(1040, 960, on(f, value, 16))})`}><path d="M-30 30 L30 30 L30 -20 L60 -20 L0 -90 L-60 -20 L-30 -20 Z" fill={GREEN} /></g>
        <g opacity={on(f, value, 6)}><Tag x={260} y={780} t="USED: HOLDS VALUE" col={GREEN} size={40} s={pop(f, value)} /></g>
        <Person f={f} who="hero" beats={buyer} x={560} y={FLOOR} s={0.66} o={on(f, next - 4, 6)} />
        <Car x={800} y={FLOOR - 10} s={0.5 * pop(f, neww - 4)} o={on(f, neww - 4, 6)} shine={1} />
        <Price x={800} y={700} t="FULL PRICE" f={f} s={0.72 * pop(f, full)} o={on(f, full, 6)} />
        <Glint f={f} at={used14} x={260} y={FLOOR - 120} col={WHITE} />
        <Glint f={f} at={price} x={800} y={860} col={YEL} />
      </g>}
      <Vig id="fe-math" k={0.18} />
      <Headline f={f} lines={[[s9, 'STEP 2', RED, 120], [simple, 'SAY 100 BUYERS', INK, 110], [builds, 'BUILD 110 →', INK, 116], [discount, 'A DISCOUNT SAYS…', INK, 110], [but, 'BUILD ONLY 90 →', INK, 116], [ten13, 'THE 10 LEFT OVER', INK, 110], [used14, 'USED STAYS PRICEY', INK, 108]]} />
    </g>
  )
}

export const FE_MATH = makePiece('fe-math', 'Step two in the golden-hour piazza: a red FEWER CARS arrow points down and a gold MORE MONEY arrow up; a 10 by 10 grid of 100 people (EXAMPLE: 100 BUYERS) above 110 red mini cars, 100 in rows and 10 left in a dashed 10 UNSOLD showroom box, a yellow PRICE tag gets slashed (SALE) and buyers sprout DEAL? bubbles; a big yellow SALE tag over a red car cracks (WORTH LESS?); reset with only 90 cars, 90 buyers get green ticks (ALL SOLD BEFORE THEY\'RE MADE) and a FULL tag swings (NO DISCOUNT); the 10 left over walk into a WAITING LIST queue while a used red car\'s tag climbs (+ EXTRA); last the used car holds value with a green arrow (USED: HOLDS VALUE) and the next buyer happily pays FULL PRICE for a shining new red car.', {
  canvas: 'tall', mood: 'light', Component: MathP,
  beats: ["s9", "s9:fewer", "s9:cars", "s9:more", "s9:money", "s10:simple", "s10:example", "s10:100", "s10:people", "s10:want", "s10:year", "s11:builds", "s11:110", "s11:ten", "s11:sit", "s11:showroom", "s11:sell", "s11:dealers", "s11:cut", "s11:every", "s11:expects", "s11:deal", "s11b:discount", "s11b:tells", "s11b:world", "s11b:worth", "s11b:less", "s11b:tag", "s12:but", "s12:only", "s12:90", "s12:sold", "s12:before", "s12:made", "s12:nobody", "s12:discount", "s13:ten", "s13:missed", "s13:wait", "s13:line", "s13:pay", "s13:extra", "s13:used", "s14:used", "s14:hold", "s14:value", "s14:next", "s14:happy", "s14:full", "s14:price", "s14:new"],
  sfx: [['s10:100', 'pop', 0.2], ['s11:110', 'tick', 0.15], ['s11:cut', 'swish', 0.25], ['s11b:worth', 'crack', 0.25], ['s12:90', 'tick', 0.15], ['s12:sold', 'ding', 0.2], ['s13:extra', 'coin', 0.2], ['s14:full', 'pop', 0.25]] })
