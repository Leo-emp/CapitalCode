// ---------------------------------------------------------------- s1–s11: the hook
// A) s1–s2  the street: a big iridescent soap bubble with AI inside floats over your glass savings jar; it wobbles
//           closer as "popped" is said (the worry).
// B) s3–s4  a beige 1999 computer: its teal screen shows a glowing globe (the internet changed the world, tick), then
//           a share-price line that climbs and crashes (the stocks crashed).
// C) s5–s8  a winner's podium: a blinking network box (Cisco) rises onto it with a gold crown MOST VALUABLE, MARCH 2000;
//           then a balance-like pair: a single $1 profit coin beside a towering $208 price column; then tear-off pages
//           flip from 2000 to 2025: 25+ YEARS TO GET BACK.
// D) s9–s11 you, curious; five stepping stones light as each part is named: a bubble, a rising arrow, a pop,
//           a sprouting plant (who survived), a two-box checklist (the test).
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person } from '../aimoney/common'
import { EXTRA } from './extra'
import { CRT, CalPage, Coins, D, DDefs, DGrain, Desk, Mark, Router, SoapBubble, Street, Tag, Tick, cues, fadeIn, scene, draw } from './kit'

const K = {
  heard1: 's1:heard', ai1: 's1:ai', bubble1: 's1:bubble',
  savings2: 's2:savings', popped2: 's2:popped',
  strange3: 's3:strange', internet3: 's3:internet', nineties3: 's3:nineties', twice3: 's3:twice',
  changed4: 's4:change', world4: 's4:world', stocks4: 's4:stocks', crash4: 's4:crash',
  march5: 's5:march', valuable5: 's5:valuable', earth5: 's5:earth', bank5: 's5:bank',
  cisco6: 's6:cisco', boxes6: 's6:boxes', traffic6: 's6:traffic',
  paying7: 's7:paying', hundred7: 's7:hundred', eight7: 's7:eight', single7: 's7:single', dollar7: 's7:dollar', profit7: 's7:profit',
  burst8: 's8:burst', took8: 's8:took', twentyfive8: 's8:twentyfive', years8: 's8:years', level8: 's8:level',
  thinking9: "s9:thinking", ai9: 's9:ai', again9: 's9:again',
  stocks10: 's10:stocks', okay10: 's10:okay',
  bubble11: 's11:bubble', grew11: 's11:grew', popped11: 's11:popped', survived11: 's11:survived', test11: 's11:test', ai11: 's11:ai',
}
// # a glass savings jar with coins inside
const Jar: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g>
    <ellipse cx={x} cy={y + 6} rx={170} ry={20} fill="#000" opacity={0.15} />
    <Coins x={x} y={y - 10} n={6} rx={110} />
    <path d={`M${x - 150} ${y - 300} q-20 0 -20 30 v250 q0 20 20 20 h300 q20 0 20 -20 v-250 q0 -30 -20 -30 Z`} fill="#E4F4F6" opacity={0.45} stroke="#A9CED3" strokeWidth={6} />
    <rect x={x - 130} y={y - 330} width={260} height={36} rx={10} fill={D.tealD} />
    <rect x={x - 120} y={y - 220} width={240} height={60} rx={10} fill={D.paper} /><text x={x} y={y - 178} textAnchor="middle" fill={D.ink} style={{ font: '400 44px "Bebas Neue"', letterSpacing: 3 }}>SAVINGS</text>
  </g>
)
const Hook: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s3') - 4, BC = c('s5') - 4, CD = c('s9') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = fadeIn(f, CD)
  const near = easeInOut(span(f, t.savings2 - 6, t.popped2 + 6))
  const line = span(f, t.stocks4 - 10, t.crash4 + 6)
  const rise = easeInOut(span(f, t.cisco6 - 6, t.cisco6 + 14))
  const col = easeInOut(span(f, t.hundred7 - 6, t.eight7 + 10))
  const year = Math.round(lerp(2000, 2025, easeInOut(span(f, t.took8, t.years8 + 10))))
  const stones: [string, number][] = [['bubble', t.bubble11], ['grew', t.grew11], ['pop', t.popped11], ['survived', t.survived11], ['test', t.test11]]
  return (
    <g>
      <DDefs />
      {A > 0 && <g opacity={A}>
        <Street f={f} />
        <Jar x={1100} y={980} />
        <SoapBubble x={lerp(620, 860, near)} y={lerp(420, 520, near) + Math.sin(f / 14) * 12} r={190} f={f} o={on(f, t.heard1 - 6, 12)}>
          <text x={lerp(620, 860, near)} y={lerp(420, 520, near) + Math.sin(f / 14) * 12 + 40} textAnchor="middle" fill={D.ink} opacity={on(f, t.ai1 - 2, 8)} style={{ font: '400 130px "Bebas Neue"', letterSpacing: 6 }}>AI</text>
        </SoapBubble>
        <Person f={f} who="hero" beats={[[0, 'think', 'thinking'], [t.savings2, 'scratchHead', 'worried'], [t.popped2, 'nervous', 'worried']]} x={1620} y={1060} s={0.8} />
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <Desk />
        <CRT x={960} y={930} s={1.1}>
          {f < t.stocks4 - 10 ? <g opacity={on(f, t.internet3 - 4, 10)}>
            <circle cx={220} cy={160} r={110} fill="#5BB8E8" /><path d="M140 110 q40 -30 70 0 q20 30 -10 50 q-40 10 -60 -10 Z M230 180 q40 -20 60 10 q-10 40 -50 40 q-20 -20 -10 -50 Z" fill="#7FCB7A" />
            <circle cx={220} cy={160} r={130} fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.5 + 0.5 * Math.sin(f / 6)} />
            <Tick x={370} y={60} r={36} p={span(f, t.changed4 - 2, t.world4 + 8)} />
          </g> : <g>
            {[60, 140, 220].map((y) => <line key={y} x1={20} x2={420} y1={y} y2={y} stroke="#FFFFFF" strokeWidth={2} opacity={0.2} />)}
            <path d="M20 280 L80 250 L140 220 L200 150 L250 60 L290 40 L320 140 L360 230 L420 270" stroke={D.led} strokeWidth={10} fill="none" strokeLinejoin="round" style={draw(line, 900)} />
          </g>}
        </CRT>
        <Tag x={960} y={330} text="THE INTERNET CHANGED THE WORLD" size={46} bg={D.teal} o={on(f, t.changed4 - 2, 8) * (1 - on(f, t.stocks4 - 8, 6))} />
        <Tag x={960} y={330} text="AND THE STOCKS CRASHED" size={46} bg={D.red} o={on(f, t.crash4 - 2, 8)} />
      </g>}
      {Cs > 0 && <g opacity={Cs}>
        <Street f={f} />
        <g opacity={1 - on(f, t.paying7 - 6, 8)}>
          <rect x={660} y={760} width={600} height={140} rx={8} fill="url(#dc-gold)" /><rect x={640} y={740} width={640} height={30} rx={8} fill={D.goldD} />
          <text x={960} y={860} textAnchor="middle" fill={D.ink} style={{ font: '400 64px "Bebas Neue"', letterSpacing: 4 }}>NO. 1</text>
          <Router x={960} y={lerp(1100, 740, rise)} s={0.95} f={f} o={on(f, t.cisco6 - 6, 8)} />
          <g opacity={on(f, t.valuable5 - 2, 8)} transform="translate(960 470)"><path d="M-80 0 L-80 -60 L-40 -26 L0 -76 L40 -26 L80 -60 L80 0 Z" fill="url(#dc-gold)" stroke={D.goldD} strokeWidth={4} /></g>
          <Tag x={960} y={330} text="MOST VALUABLE · MARCH 2000" size={48} bg={D.ink} o={on(f, t.march5 - 2, 8)} />
          <Tag x={1480} y={640} text="CISCO: INTERNET BOXES" size={40} bg={D.teal} o={on(f, t.boxes6 - 2, 8)} />
        </g>
        <g opacity={on(f, t.paying7 - 4, 8) * (1 - on(f, t.burst8 - 6, 8))}>
          <Coins x={620} y={880} n={1} rx={80} /><Tag x={620} y={780} text="$1 OF PROFIT" size={44} bg={D.green} o={on(f, t.profit7 - 4, 8)} />
          <rect x={1100} y={880 - 560 * col} width={260} height={560 * col} rx={14} fill="url(#dc-gold)" stroke={D.goldD} strokeWidth={4} />
          <Tag x={1230} y={880 - 560 * col - 50} text="$208 PRICE" size={50} bg={D.red} o={on(f, t.eight7 - 2, 8)} />
        </g>
        <g opacity={on(f, t.burst8 - 4, 8)}>
          <CalPage x={960} y={560} top="CISCO RECORD" big={String(year)} s={1.3} color={D.red} />
          <Tag x={960} y={820} text="25+ YEARS TO GET BACK" size={50} bg={D.ink} o={on(f, t.twentyfive8 - 2, 8)} />
        </g>
      </g>}
      {Ds > 0 && <g opacity={Ds}>
        <Street f={f} />
        <Person f={f} who="hero" beats={[[0, 'think', 'thinking'], [t.okay10, 'thumbsUp', 'smiling'], [t.bubble11, 'explain', 'smiling'], [t.test11, 'point', 'smiling']]} x={240} y={1050} s={0.8} />
        {stones.map(([k, a], i) => { const x = 600 + i * 290, y = 820 - (i % 2) * 40, lit = on(f, a - 4, 10)
          return <g key={k} opacity={0.35 + 0.65 * lit}>
            <ellipse cx={x} cy={y + 60} rx={120} ry={30} fill="#000" opacity={0.12} /><ellipse cx={x} cy={y + 40} rx={120} ry={34} fill={lit > 0.5 ? D.butter : D.creamD} stroke={D.butterD} strokeWidth={4} />
            <g transform={`translate(${x} ${y - 70 - 16 * lit})`}>
              {k === 'bubble' && <SoapBubble x={0} y={0} r={70} f={f} />}
              {k === 'grew' && <path d="M-60 50 L-10 0 L20 20 L70 -50" stroke={D.green} strokeWidth={14} fill="none" strokeLinecap="round" />}
              {k === 'pop' && <SoapBubble x={0} y={0} r={60} f={f} pop={0.5} />}
              {k === 'survived' && <g><path d="M0 60 V-10" stroke={D.green} strokeWidth={10} /><path d="M0 0 q-50 -10 -50 -60 q40 0 50 50 M0 -10 q50 -10 50 -60 q-40 0 -50 50" fill={D.green} /></g>}
              {k === 'test' && <g><rect x={-60} y={-60} width={120} height={130} rx={10} fill={D.paper} stroke={D.inkL} strokeWidth={4} /><rect x={-40} y={-35} width={26} height={26} rx={4} fill={D.green} /><rect x={-40} y={15} width={26} height={26} rx={4} fill={D.green} /><rect x={-4} y={-28} width={50} height={10} rx={5} fill={D.inkL} /><rect x={-4} y={22} width={50} height={10} rx={5} fill={D.inkL} /></g>}
            </g>
          </g> })}
      </g>}
      <Headline f={f} lines={[[t.heard1, 'IS AI A BUBBLE?', D.ink, 110], [t.strange3, 'WE HAVE BEEN HERE BEFORE', D.ink, 96], [t.march5, 'MARCH 2000', D.ink, 110], [t.thinking9, 'IS AI THE SAME THING?', D.ink, 100]]} />
      <Mark f={f} at={(EXTRA['dc-hook'] ?? []).map(c)} />
      <DGrain />
    </g>
  )
}

export const DC_HOOK = makePiece('dc-hook', 'Hook: on a cream street an iridescent soap bubble with AI inside floats toward your glass savings jar; then a beige 1999 computer shows a glowing globe (the internet changed the world, tick) and a share-price line that climbs and crashes; then a network box (Cisco) rises onto a gold NO. 1 podium with a crown (most valuable, March 2000); a single $1 profit coin beside a towering $208 price column; tear-off pages roll from 2000 to 2025 (25+ years to get back); then you and five stepping stones lighting as the parts are named: a bubble, a rising arrow, a pop, a sprouting plant, a two-box checklist', {
  mood: 'light', Component: Hook, beats: [...Object.values(K), ...(EXTRA['dc-hook'] ?? [])],
  sfx: [['s4:crash', 'thud', 0.08], ['s6:cisco', 'pop', 0.07], ['s7:eight', 'impact', 0.07]] })
