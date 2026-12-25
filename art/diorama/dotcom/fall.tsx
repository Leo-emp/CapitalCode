// ---------------------------------------------------------------- s70–s78: the fall in numbers
// A) s70     the Pets.com box with the sock puppet slumped, a CLOSED sign hung on it; a counter 268 DAYS AFTER ITS IPO.
// B) s71–s73 the LED scoreboard falls from 5,049 to 1,114 (OCTOBER 2002); then 100 coins in a 10×10 tray, 78 of them
//            fade away leaving 22 (FOR EVERY $100 AT THE TOP: ABOUT $22 LEFT); then ≈ $5 TRILLION OF SHARE VALUE GONE.
// C) s74–s76 an Amazon-style brown shipping box with a price tag that slides from $106 down to UNDER $6:
//            MORE THAN 9 OF EVERY 10 DOLLARS GONE.
// D) s77–s78 a long timeline ribbon 2000 → 2015 with the Nasdaq line dipping and climbing back: 15 YEARS.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { EXTRA } from './extra'
import { Board, D, DDefs, DGrain, Mark, Night, PriceTag, Tag, cues, draw, fadeIn, scene } from './kit'

const K = {
  pets70: 's70:petscom', shut70: 's70:shut', november70: 's70:november', sixtyeight70: 's70:sixtyeight', days70: 's70:days', sale70: 's70:sale',
  october71: 's71:october', two71: 's71:two', nasdaq71: 's71:nasdaq', fallen71: 's71:fallen', fourteen71: 's71:fourteen',
  drop72: 's72:drop', seventyeight72: 's72:seventyeight', hundred72: 's72:hundred', twentytwo72: 's72:twentytwo', left72: 's72:left',
  five73: 's73:five', trillion73: 's73:trillion', disappeared73: 's73:disappeared',
  silly74: 's74:silly', fell74: 's74:fell',
  amazon75: "s75:amazon's", dropped75: 's75:dropped', six75: 's75:six', under75: 's75:under',
  nine76: 's76:nine', gone76: 's76:gone', shopping76: 's76:shopping',
  nasdaq77: 's77:nasdaq', back77: 's77:back', april77: 's77:april', fifteen77: 's77:fifteen#2',
  fad78: 's78:fad', right78: 's78:right',
}
const Fall: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s71') - 4, BC = c('s74') - 4, CD = c('s77') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = fadeIn(f, CD)
  const nq = Math.round(lerp(5049, 1114, easeInOut(span(f, t.october71, t.fourteen71 + 4))))
  const tray = on(f, t.hundred72 - 6, 8) * (1 - on(f, t.five73 - 6, 8))
  const fade78 = span(f, t.twentytwo72 - 20, t.left72 + 4)
  const amzn = easeInOut(span(f, t.dropped75, t.six75 + 6))
  const line = span(f, t.nasdaq77 - 4, t.fifteen77 + 10)
  return (
    <g>
      <DDefs dark />
      <Night f={f} />
      {A > 0 && <g opacity={A}>
        <g transform="translate(760 900)">
          <ellipse cx={0} cy={6} rx={220} ry={20} fill="#000" opacity={0.3} />
          <rect x={-200} y={-200} width={400} height={200} fill="#9E7E55" stroke={D.woodD} strokeWidth={5} />
          <path d="M-60 -200 q-40 -120 40 -160 q40 0 60 60 Z" fill="#8E8E98" />
          <circle cx={-10} cy={-290} r={12} fill="#FFFFFF" /><circle cx={24} cy={-280} r={12} fill="#FFFFFF" />
          <g opacity={on(f, t.shut70 - 2, 8)} transform="translate(0 -90) rotate(-6)"><line x1={-80} y1={-60} x2={0} y2={-110} stroke="#AAA" strokeWidth={4} /><line x1={80} y1={-60} x2={0} y2={-110} stroke="#AAA" strokeWidth={4} /><rect x={-130} y={-60} width={260} height={100} rx={10} fill={D.red} /><text x={0} y={12} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 64px "Bebas Neue"', letterSpacing: 6 }}>CLOSED</text></g>
        </g>
        <Board x={1420} y={560} w={560} text={String(Math.round(lerp(0, 268, span(f, t.november70, t.sixtyeight70 + 4))))} label="DAYS AFTER ITS IPO" labelColor="#E8E4F4" o={on(f, t.november70 - 4, 8)} />
        <Tag x={760} y={330} text="PETS.COM: NOV 2000" size={50} bg={D.pinkD} o={on(f, t.pets70 - 2, 8)} />
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <g opacity={1 - tray * 0.999 - on(f, t.five73 - 6, 8) * 0}>
          {tray < 0.05 && f < t.five73 - 6 && <><Board x={960} y={560} w={760} text={nq.toLocaleString('en-US')} label="" /><Tag x={960} y={760} text="NASDAQ · OCTOBER 2002" size={46} bg={D.inkSoft} /><Tag x={960} y={360} text="ABOUT −78%" size={56} bg={D.red} o={on(f, t.seventyeight72 - 2, 8)} /></>}
        </g>
        {tray > 0 && <g opacity={tray}>
          {Array.from({ length: 100 }, (_, k) => { const i = k % 10, j = Math.floor(k / 10), dead = k >= 22
            return <ellipse key={k} cx={640 + i * 66} cy={330 + j * 56 + (dead ? fade78 * 40 : 0)} rx={26} ry={10} fill={D.gold} stroke={D.goldD} strokeWidth={3} opacity={dead ? 1 - fade78 : 1} /> })}
          <Tag x={960} y={950} text="FOR EVERY $100 AT THE TOP: ABOUT $22 LEFT" size={44} bg={D.red} o={on(f, t.twentytwo72 - 2, 8)} />
        </g>}
        <g opacity={on(f, t.five73 - 4, 8)}>
          {Array.from({ length: 5 }, (_, k) => <g key={k} opacity={1 - span(f, t.disappeared73 - 4 + k * 3, t.disappeared73 + 14 + k * 3)} transform={`translate(${560 + k * 200} ${700 - span(f, t.disappeared73 - 4 + k * 3, t.disappeared73 + 14 + k * 3) * 120})`}><rect x={-80} y={-160} width={160} height={160} rx={10} fill="url(#dc-gold)" stroke={D.goldD} strokeWidth={4} /><text x={0} y={-60} textAnchor="middle" fill={D.ink} style={{ font: '400 60px "Bebas Neue"' }}>$1T</text></g>)}
          <Tag x={960} y={360} text="≈ $5 TRILLION OF SHARE VALUE GONE" size={50} bg={D.red} o={on(f, t.trillion73 - 2, 8)} />
        </g>
      </g>}
      {Cs > 0 && <g opacity={Cs}>
        <g transform="translate(760 900)" opacity={on(f, t.amazon75 - 4, 10)}>
          <ellipse cx={0} cy={6} rx={260} ry={22} fill="#000" opacity={0.3} />
          <rect x={-240} y={-320} width={480} height={320} fill="#C9A06A" stroke={D.woodD} strokeWidth={6} /><path d="M-240 -320 L-180 -380 H300 L240 -320 Z" fill="#DDBB86" /><path d="M240 -320 L300 -380 V-60 L240 0 Z" fill="#AE8656" />
          <rect x={-40} y={-320} width={80} height={320} fill="#E8D1A8" opacity={0.6} />
        </g>
        <Tag x={760} y={330} text="AMAZON" size={56} bg={D.butterD} o={on(f, t.amazon75 - 2, 8)} />
        <PriceTag x={1420} y={lerp(380, 780, amzn)} text={amzn > 0.9 ? 'UNDER $6' : `$${Math.round(lerp(106, 6, amzn))}`} color={amzn > 0.9 ? D.red : D.butter} ink={amzn > 0.9 ? '#FFFFFF' : D.ink} o={on(f, t.dropped75 - 4, 8)} />
        <Tag x={1420} y={960} text="MORE THAN 9 OF EVERY 10 DOLLARS GONE" size={40} bg={D.red} o={on(f, t.nine76 - 2, 8)} />
      </g>}
      {Ds > 0 && <g opacity={Ds}>
        <rect x={200} y={300} width={1520} height={520} rx={24} fill="#2A2F55" />
        <path d="M260 380 L521 692 L1660 379" stroke={D.led} strokeWidth={12} fill="none" strokeLinejoin="round" style={draw(line, 1800)} />{[[260, 380, '5,049'], [521, 692, '1,114'], [1660, 379, 'NEW RECORD']].map(([x, y, v], k) => <g key={k} opacity={on(f, t.nasdaq77 + k * 14, 8)}><circle cx={Number(x)} cy={Number(y)} r={14} fill={D.led} /><text x={Number(x) + (k === 2 ? -20 : 20)} y={Number(y) + (k === 1 ? 50 : -24)} textAnchor={k === 2 ? 'end' : 'start'} fill="#FFFFFF" style={{ font: '400 40px "Bebas Neue"' }}>{String(v)}</text></g>)}
        <line x1={260} y1={380} x2={1660} y2={380} stroke="#FFFFFF" strokeWidth={3} strokeDasharray="14 10" opacity={0.5} />
        {['2000', '2005', '2010', '2015'].map((y, k) => <text key={y} x={260 + k * 466} y={790} textAnchor="middle" fill="#C9CEE6" style={{ font: '400 40px "Bebas Neue"' }}>{y}</text>)}
        <Tag x={1420} y={260} text="BACK TO THE RECORD: APRIL 2015" size={40} bg={D.green} o={on(f, t.april77 - 2, 8)} />
        <Tag x={960} y={930} text="15 YEARS" size={60} bg={D.red} o={on(f, t.fifteen77 - 2, 8)} />
        <text x={960} y={1050} textAnchor="middle" fill="#A9AFCB" style={{ font: '400 28px "Bebas Neue"', letterSpacing: 2 }}>3 SOURCED POINTS: RECORD MARCH 2000 · LOW OCTOBER 2002 · NEW RECORD APRIL 2015</text>
      </g>}
      <Headline f={f} lines={[[t.pets70, '268 DAYS', '#F4EEFF', 110], [t.october71, 'THE BOTTOM', '#F4EEFF', 110], [t.silly74, 'NOT ONLY THE SILLY ONES', '#F4EEFF', 100], [t.nasdaq77, 'THE LONG WAY BACK', '#F4EEFF', 100]]} />
      <Mark f={f} at={(EXTRA['dc-fall'] ?? []).map(c)} />
      <DGrain />
    </g>
  )
}

export const DC_FALL = makePiece('dc-fall', 'The fall in numbers, in a dark trading room: the Pets.com box with a slumped sock puppet and a red CLOSED sign, an LED counter to 268 days after its IPO; the LED scoreboard falls from 5,049 to 1,114 (Nasdaq, October 2002, about −78%); a tray of 100 gold coins loses 78 and keeps 22 (for every $100 at the top: about $22 left); five $1T gold blocks float away (≈ $5 trillion of share value gone); a brown shipping box (Amazon) with a price tag sliding from $106 to under $6 (more than 9 of every 10 dollars gone); a timeline 2000 → 2015 joining three sourced points (5,049 record, 1,114 low, 5,056 new record) (15 years)', {
  mood: 'dark', Component: Fall, beats: [...Object.values(K), ...(EXTRA['dc-fall'] ?? [])],
  sfx: [['s70:shut', 'thud', 0.07], ['s71:fourteen', 'impact', 0.06], ['s75:six', 'thud', 0.06]] })
