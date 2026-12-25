// ---------------------------------------------------------------- s60–s69: how it popped — the loop runs backwards
// A) s60–s62 the night room: a young company's money bag with banknotes flying out of a hole faster than coins drop in
//            (spending far more than it made); a little tap of investor cash refills it every few months.
// B) s63–s64 a big question card WHEN WILL YOU MAKE A PROFIT?; the tap turns off; investors walk away (sell).
// C) s65–s66 the three-step wheel again, now red and spinning backwards: falling price, a SHARES CRASH paper, people selling.
// D) s67–s69 the bakery again: the last buyer holds the $10 MILLION deed; the bubble pops; a tag drops to $1 MILLION;
//            ten coins in his hands — nine fall away, one is left: LOST 9 OF EVERY 10 DOLLARS; the bakery still sells bread.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { EXTRA } from './extra'
import { Bakery, Coins, D, DDefs, DGrain, Deed, Dot, Mark, Night, Paper, PriceTag, SoapBubble, Street, Tag, cues, fadeIn, scene } from './kit'

const K = {
  single60: 's60:single', pin60: 's60:pin', burst60: 's60:burst',
  spending61: 's61:spending', more61: 's61:more', made61: 's61:made',
  fresh62: 's62:fresh', cash62: 's62:cash', months62: 's62:months', lights62: 's62:lights',
  investors63: 's63:investors', question63: 's63:question', profit63: 's63:profit',
  answers64: 's64:answers', stopped64: 's64:stopped', money64: 's64:money', selling64: 's64:selling',
  pushed65: 's65:pushed', falling65: 's65:falling', scary65: 's65:scary', sell65: 's65:sell',
  same66: 's66:same', backwards66: 's66:backwards',
  bakery67: 's67:bakery', ten67: 's67:ten', never67: 's67:never',
  best68: 's68:best', million68: 's68:million', twenty68: 's68:twenty',
  lost69: 's69:lost', nine69: 's69:nine', ten69: 's69:ten', loaf69: 's69:loaf',
}
const Crash: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s63') - 4, BC = c('s65') - 4, CD = c('s67') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = fadeIn(f, CD)
  const tapOn = f < t.stopped64
  const pop = span(f, t.best68 - 4, t.best68 + 10)
  const kept = f >= t.nine69 ? 1 : 10
  return (
    <g>
      <DDefs dark={Ds <= 0} />
      {(A > 0 || Bs > 0 || Cs > 0) && <Night f={f} />}
      {A > 0 && <g opacity={A}>
        <g transform="translate(880 900)" opacity={on(f, t.single60 - 6, 10)}>
          <ellipse cx={0} cy={6} rx={220} ry={22} fill="#000" opacity={0.3} />
          <path d="M-170 0 q-40 -200 60 -280 l-30 -50 h280 l-30 50 q100 80 60 280 Z" fill={D.gold} stroke={D.goldD} strokeWidth={6} />
          <text x={0} y={-110} textAnchor="middle" fill={D.ink} style={{ font: '400 46px "Bebas Neue"', letterSpacing: 3 }}>DOT-COM CO.</text>
          <ellipse cx={150} cy={-90} rx={22} ry={16} fill="#2B2440" />
          {Array.from({ length: 6 }, (_, k) => { const q = ((f / 22 + k / 6) % 1); return <rect key={k} x={160 + q * 420} y={-100 - Math.sin(q * Math.PI) * 120 + q * 160} width={60} height={30} rx={4} fill={D.green} opacity={1 - q} transform={`rotate(${q * 120} ${160 + q * 420} ${-100 + q * 160})`} /> })}
        </g>
        <Tag x={1380} y={420} text="SPENDING FAR MORE THAN IT MADE" size={42} bg={D.red} o={on(f, t.more61 - 2, 8)} />
        <g opacity={on(f, t.fresh62 - 4, 10)} transform="translate(880 280)"><rect x={-30} y={-60} width={60} height={110} fill={D.beigeD} /><rect x={-120} y={-80} width={240} height={40} rx={10} fill={D.beigeDD} /><text x={0} y={-48} textAnchor="middle" fill={D.ink} style={{ font: '400 30px "Bebas Neue"' }}>INVESTORS</text>
          {tapOn && Array.from({ length: 4 }, (_, k) => <ellipse key={k} cx={0} cy={80 + ((f * 6 + k * 40) % 160)} rx={22} ry={8} fill={D.gold} />)}</g>
        <Tag x={1380} y={540} text="FRESH CASH EVERY FEW MONTHS" size={40} bg={D.teal} o={on(f, t.cash62 - 2, 8)} />
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <g transform="translate(700 520)"><rect x={-330} y={-150} width={660} height={300} rx={30} fill={D.paper} stroke={D.butterD} strokeWidth={6} />
          <text x={0} y={-30} textAnchor="middle" fill={D.ink} style={{ font: '400 70px "Bebas Neue"', letterSpacing: 2 }}>WHEN WILL YOU</text><text x={0} y={60} textAnchor="middle" fill={D.red} style={{ font: '400 80px "Bebas Neue"', letterSpacing: 2 }}>MAKE A PROFIT?</text></g>
        {[0, 1, 2].map((k) => <Dot key={k} x={lerp(1300 + k * 140, 2100 + k * 120, easeInOut(span(f, t.selling64 - 10 + k * 4, t.selling64 + 30)))} y={1000} s={1.4} color={[D.teal, D.pinkD, D.lilac][k]} mood={-1} />)}
        <Tag x={1450} y={760} text="NO MORE NEW MONEY" size={46} bg={D.red} o={on(f, t.stopped64 - 2, 8)} />
      </g>}
      {Cs > 0 && <g opacity={Cs}>
        <circle cx={960} cy={620} r={280} fill="none" stroke={D.red} strokeWidth={14} strokeDasharray="30 20" transform={`rotate(${-f * 1.4} 960 620)`} />
        {[0, 1, 2].map((k) => { const a = -Math.PI / 2 + k * (2 * Math.PI / 3), x = 960 + Math.cos(a) * 280, y = 620 + Math.sin(a) * 280, o = on(f, [t.pushed65, t.scary65, t.sell65][k] - 4, 8)
          return <g key={k} opacity={0.3 + 0.7 * o} transform={`translate(${x} ${y})`}><circle r={100} fill={D.paper} stroke={D.red} strokeWidth={8} />
            {k === 0 && <path d="M-60 -40 L-10 10 L20 -10 L60 50 M60 50 h-34 M60 50 v-34" stroke={D.red} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
            {k === 1 && <Paper x={0} y={0} s={0.36} head="SHARES CRASH" color={D.red} />}
            {k === 2 && <g><Dot x={-20} y={50} s={0.9} color={D.inkSoft} mood={-1} /><path d="M20 -10 h50 M50 -30 l20 20 l-20 20" stroke={D.red} strokeWidth={8} fill="none" /></g>}
          </g> })}
        <Tag x={960} y={620} text="BACKWARDS" size={56} bg={D.red} o={on(f, t.backwards66 - 2, 8)} />
      </g>}
      {Ds > 0 && <g opacity={Ds}>
        <Street f={f} />
        <Bakery x={560} y={900} s={0.8} f={f} busy={1} />
        <Tag x={560} y={990} text="STILL BAKING THE SAME BREAD" size={36} bg={D.green} o={on(f, t.loaf69 - 2, 8)} />
        <SoapBubble x={560} y={380} r={160} f={f} pop={pop}><PriceTag x={560} y={380} text={pop > 0.5 ? '$1 MILLION' : '$10 MILLION'} s={0.72} /></SoapBubble>
        {pop >= 0.98 && <PriceTag x={560} y={380} text="$1 MILLION" s={0.72} />}
        <Dot x={1350} y={1000} s={1.7} color={D.inkSoft} mood={f >= t.never67 ? -1 : 1} />
        <Deed x={1450} y={860} s={0.6} r={8} title="$10M BAKERY" />
        {Array.from({ length: 10 }, (_, k) => { const gone = k >= kept, q = gone ? span(f, t.nine69 + k * 2, t.nine69 + k * 2 + 20) : 0
          return <g key={k} opacity={(gone ? 1 - q : 1) * on(f, t.lost69 - 4, 8)}><ellipse cx={1380 + (k % 5) * 70} cy={560 + Math.floor(k / 5) * 60 + q * 300} rx={30} ry={10} fill={D.gold} stroke={D.goldD} strokeWidth={3} /></g> })}
        <Tag x={1500} y={440} text="LOST 9 OF EVERY 10 DOLLARS" size={44} bg={D.red} o={on(f, t.ten69 - 2, 8)} />
      </g>}
      <Headline f={f} lines={[[t.single60, 'NO SINGLE PIN', '#F4EEFF', 110], [t.investors63, 'THE QUESTION', '#F4EEFF', 110], [t.pushed65, 'THE LOOP, BACKWARDS', '#F4EEFF', 100], [t.bakery67, 'THE LAST BUYER', D.ink, 110]]} />
      <Mark f={f} at={(EXTRA['dc-crash'] ?? []).map(c)} />
      <DGrain />
    </g>
  )
}

export const DC_CRASH = makePiece('dc-crash', "How it popped: in a dark trading room a gold DOT-COM CO. money bag leaks green banknotes out of a hole while a little INVESTORS tap drips coins in (spending far more than it made; fresh cash every few months); a big card WHEN WILL YOU MAKE A PROFIT? as the tap stops and frowning investors walk away (no more new money); the three-step wheel again in red spinning backwards (falling price, a SHARES CRASH paper, people selling); then the bakery: the last buyer frowns with his $10M deed, the bubble pops and the tag drops to $1 million, nine of his ten coins fall away (lost 9 of every 10 dollars) while the bakery keeps baking the same bread", {
  mood: 'dark', Component: Crash, beats: [...Object.values(K), ...(EXTRA['dc-crash'] ?? [])],
  sfx: [['s64:stopped', 'thud', 0.07], ['s68:best', 'crack', 0.08], ['s69:nine', 'coin', 0.06]] })
