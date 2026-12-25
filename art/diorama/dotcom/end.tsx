// ---------------------------------------------------------------- s115–s123: back to the question
// A) s115–s118 the AI soap bubble over your savings jar again; you step up with a two-box checklist; box 1 lights with the
//              bakery's two price tags side by side (20 YEARS vs 200 YEARS); box 2 lights with a coin stream from a
//              data center (WHO PAYS? CAN THEY KEEP PAYING?).
// B) s119–s121 split street: on the left the leafy internet tree with a gold trophy (THE INTERNET WON); on the right the
//              frowning top buyer with a popped bubble's droplets (THE BUYERS AT THE TOP LOST).
// C) s122–s123 the bakery at sunset-cream light, its $1 MILLION tag swinging gently, the AI bubble floating far behind;
//              the checklist pinned in the window: THE PRICE YOU PAY MATTERS.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person } from '../aimoney/common'
import { EXTRA } from './extra'
import { Bakery, Coins, D, DDefs, DGrain, DataCenter, Dot, Mark, PriceTag, SoapBubble, Street, Tag, Tick, cues, fadeIn, scene } from './kit'

const K = {
  bubble115: 's115:bubble',
  word116: "s116:word", check116: 's116:check', two116: 's116:two',
  one117: 's117:one', dollars117: 's117:dollars', twenty117: 's117:twenty', hundred117: 's117:hundred',
  two118: 's118:two', paying118: 's118:paying', keep118: 's118:keep',
  showed119: 's119:showed', change119: 's119:change', prices119: 's119:prices', apart119: 's119:apart',
  internet120: 's120:internet', won120: 's120:won', buyers120: 's120:buyers', lost120: 's120:lost',
  whether121: 's121:whether', answers121: 's121:answers', headlines121: 's121:headlines',
  next122: 's122:next', bubble122: 's122:bubble', questions122: 's122:questions',
  whatever123: 's123:whatever', bakery123: 's123:bakery', price123: 's123:price', business123: 's123:business', buy123: 's123:buy',
}
const End: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s119') - 4, BC = c('s122') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = fadeIn(f, BC)
  const b1 = on(f, t.one117 - 4, 8), b2 = on(f, t.two118 - 4, 8)
  return (
    <g>
      <DDefs />
      <Street f={f} />
      {A > 0 && <g opacity={A}>
        <SoapBubble x={420} y={420} r={170} f={f}><text x={420} y={458} textAnchor="middle" fill={D.ink} style={{ font: '400 120px "Bebas Neue"', letterSpacing: 6 }}>AI</text></SoapBubble>
        <Person f={f} who="hero" beats={[[0, 'think', 'thinking'], [t.check116, 'explain', 'smiling'], [t.one117, 'countOne', 'smiling'], [t.two118, 'point', 'smiling']]} x={420} y={1060} s={0.8} />
        <g opacity={on(f, t.check116 - 4, 10)}>
          <rect x={760} y={290} width={1060} height={620} rx={24} fill={D.paper} stroke={D.creamDD} strokeWidth={5} />
          {[0, 1].map((k) => { const lit = k ? b2 : b1, y = 450 + k * 280
            return <g key={k}><rect x={800} y={y - 60} width={120} height={120} rx={16} fill={lit > 0.5 ? D.green : D.creamD} stroke={D.green} strokeWidth={5} /><Tick x={860} y={y} r={40} p={lit} /><text x={860} y={y + 130} textAnchor="middle" fill={D.inkSoft} style={{ font: '400 40px "Bebas Neue"' }}>{k + 1}</text></g> })}
          <g opacity={b1}><PriceTag x={1140} y={450} text="20 YRS" s={0.6} color={D.greenL} /><PriceTag x={1520} y={450} text="200 YRS" s={0.6} color={D.pinkL} /><Tag x={1330} y={560} text="$ PER $1 OF PROFIT" size={36} bg={D.ink} /></g>
          <g opacity={b2}><DataCenter x={1170} y={830} s={0.35} f={f} />
            {Array.from({ length: 4 }, (_, k) => { const q = ((f / 40 + k / 4) % 1); return <ellipse key={k} cx={lerp(1260, 1560, q)} cy={760 - Math.sin(q * Math.PI) * 40} rx={18} ry={7} fill={D.gold} /> })}
            <Coins x={1620} y={830} n={3} rx={40} /><Tag x={1420} y={650} text="WHO PAYS? CAN THEY KEEP PAYING?" size={34} bg={D.ink} o={on(f, t.paying118 - 2, 8)} /></g>
        </g>
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <line x1={960} y1={250} x2={960} y2={1000} stroke={D.creamDD} strokeWidth={6} strokeDasharray="20 14" />
        <g opacity={on(f, t.showed119 - 4, 10)}>
          <path d="M480 905 V560" stroke={D.woodD} strokeWidth={30} />
          {[[-90, -330], [60, -360], [-20, -440], [100, -270], [-120, -250]].map(([dx, dy], k) => <circle key={k} cx={480 + dx} cy={905 + dy} r={90} fill={k % 2 ? D.green : '#5BB56E'} />)}
          <g transform="translate(700 760)" opacity={on(f, t.won120 - 4, 8)}><path d="M-50 -60 h100 v40 q0 60 -50 60 q-50 0 -50 -60 Z" fill="url(#dc-gold)" stroke={D.goldD} strokeWidth={4} /><rect x={-10} y={40} width={20} height={30} fill={D.goldD} /><rect x={-40} y={70} width={80} height={16} rx={4} fill={D.goldD} /></g>
          <Tag x={480} y={990} text="THE INTERNET WON" size={46} bg={D.green} o={on(f, t.won120 - 2, 8)} />
        </g>
        <g opacity={on(f, t.prices119 - 4, 10)}>
          <SoapBubble x={1440} y={460} r={160} f={f} pop={span(f, t.apart119 - 4, t.apart119 + 10)} />
          <Dot x={1440} y={1000} s={1.8} color={D.inkSoft} mood={-1} />
          <Tag x={1440} y={760} text="THE BUYERS AT THE TOP LOST" size={42} bg={D.red} o={on(f, t.lost120 - 2, 8)} />
        </g>
        <Tag x={960} y={330} text="TWO ANSWERS, NOT HEADLINES" size={46} bg={D.ink} o={on(f, t.answers121 - 2, 8)} />
      </g>}
      {Cs > 0 && <g opacity={Cs}>
        <SoapBubble x={1600} y={300} r={110} f={f}><text x={1600} y={328} textAnchor="middle" fill={D.ink} style={{ font: '400 80px "Bebas Neue"' }}>AI</text></SoapBubble>
        <Bakery x={760} y={900} s={0.95} f={f} busy={1} />
        <g transform={`rotate(${Math.sin(f / 18) * 4} 760 220)`}><line x1={760} y1={220} x2={760} y2={280} stroke={D.woodD} strokeWidth={4} /><PriceTag x={760} y={330} text="$1 MILLION" s={0.7} /></g>
        <Tag x={1400} y={700} text="THE PRICE YOU PAY MATTERS" size={52} bg={D.red} o={on(f, t.price123 - 2, 8)} />
        <Tag x={1400} y={820} text="AS MUCH AS THE BUSINESS" size={44} bg={D.ink} o={on(f, t.business123 - 2, 8)} />
      </g>}
      <Headline f={f} lines={[[t.bubble115, 'SO, IS AI A BUBBLE?', D.ink, 110], [t.showed119, 'WHAT 2000 TAUGHT US', D.ink, 100], [t.next122, 'YOUR TWO QUESTIONS', D.ink, 110]]} />
      <Mark f={f} at={(EXTRA['dc-end'] ?? []).map(c)} />
      <DGrain />
    </g>
  )
}

export const DC_END = makePiece('dc-end', "Back to the question: the AI soap bubble floats on the street as you step up to a two-box checklist; box 1 ticks with two price tags side by side (20 yrs vs 200 yrs: $ per $1 of profit), box 2 ticks with coins flowing from a data center into a stack (who pays? can they keep paying?); then a split street: the leafy internet tree with a gold trophy (the internet won) and the frowning top buyer under a bubble that pops (the buyers at the top lost), two answers, not headlines; then the bakery with its $1 million tag swinging gently and the AI bubble floating far behind: the price you pay matters as much as the business", {
  mood: 'light', Component: End, beats: [...Object.values(K), ...(EXTRA['dc-end'] ?? [])],
  sfx: [['s117:one', 'tick', 0.06], ['s118:two', 'tick', 0.06], ['s119:apart', 'crack', 0.06]] })
