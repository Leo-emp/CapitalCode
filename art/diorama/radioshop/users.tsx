// ---------------------------------------------------------------- s84–s87: what it does today — the users and the uses
// A) s84–s86 a tear-off page NOV 30, 2022 beside a phone with a chat open; then two crowds of little figures, each
//            figure = 10 million people: on the left 10 figures (ABOUT 100 MILLION A MONTH, two months later), on the
//            right 90 figures filling in (ABOUT 900 MILLION A WEEK, early 2026).
// B) s87     four brass-rimmed windows light on their words: a pen writing (write), HELLO → HOLA (translate), a long
//            page squeezing into a short one (sum up), and code brackets (write code).
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { EXTRA } from './extra'
import { Bubble, CalPage, Dot, Mark, Phone, RDefs, RGrain, R, Tag, Workshop, cues, fadeIn, scene } from './kit'

const K = {
  chatgpt84: 's84:chatgpt', came84: 's84:came', november84: 's84:november', thirtieth84: 's84:thirtieth', twentytwo84: 's84:twentytwo',
  two85: 's85:two', months85: 's85:months', estimated85: 's85:estimated', million85: 's85:million', month85: 's85:month',
  early86: 's86:early', twentysix86: 's86:twentysix', nine86: 's86:nine', million86: 's86:million', people86: 's86:people', week86: 's86:week',
  use87: 's87:use', write87: 's87:write', translate87: 's87:translate', sum87: 's87:sum', documents87: 's87:documents', computer87: 's87:computer', code87: 's87:code',
}
const COLORS = [R.teal, R.tomato, R.mustard, R.blue, R.leaf, R.plum]
const Users: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s85') - 4, BC = c('s87') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = fadeIn(f, BC)
  const left = Math.round(lerp(0, 10, span(f, t.estimated85 - 4, t.million85 + 4))), right = Math.round(lerp(0, 90, span(f, t.nine86 - 6, t.week86 + 10)))
  return (
    <g>
      <RDefs />
      <Workshop />
      {A > 0 && <g opacity={A}>
        <CalPage x={620} y={560} top="NOV 2022" big="30" s={1.5} color={R.teal} o={on(f, t.november84 - 2, 8)} />
        <Phone x={1300} y={560} s={0.85} o={on(f, t.chatgpt84 - 4, 10)}>
          <Bubble x={120} y={180} me text="Hello!" o={on(f, t.came84 - 2, 6)} w={200} />
          <Bubble x={20} y={290} text="Hi! How can I help you today?" o={on(f, t.came84 + 10, 6)} w={260} />
        </Phone>
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <Tag x={960} y={290} text="EACH FIGURE = 10 MILLION PEOPLE" size={40} bg={R.inkSoft} />
        <g>{Array.from({ length: left }, (_, k) => <Dot key={k} x={260 + (k % 5) * 90} y={600 + Math.floor(k / 5) * 130} s={1.6} color={COLORS[k % 6]} />)}</g>
        <Tag x={440} y={860} text="ABOUT 100 MILLION A MONTH" size={40} bg={R.teal} o={on(f, t.month85 - 2, 8)} />
        <Tag x={440} y={950} text="EARLY 2023" size={40} bg={R.ink} o={on(f, t.two85 - 2, 8)} />
        <g>{Array.from({ length: right }, (_, k) => <Dot key={k} x={850 + (k % 15) * 66} y={470 + Math.floor(k / 15) * 66} s={1.15} color={COLORS[k % 6]} />)}</g>
        <Tag x={1310} y={860} text="ABOUT 900 MILLION A WEEK" size={40} bg={R.tomato} o={on(f, t.week86 - 2, 8)} />
        <Tag x={1310} y={950} text="EARLY 2026" size={40} bg={R.ink} o={on(f, t.twentysix86 - 2, 8)} />
      </g>}
      {Cs > 0 && <g opacity={Cs}>
        {([['WRITE', t.write87], ['TRANSLATE', t.translate87], ['SUM UP', t.sum87], ['CODE', t.code87]] as [string, number][]).map(([k, a], i) => { const x = 330 + i * 420, o = on(f, a - 4, 10)
          return <g key={k} opacity={0.25 + 0.75 * o} transform={`translate(${x} 590)`}>
            <circle r={180} fill="url(#rk-brass)" /><circle r={152} fill={R.paper} />
            {k === 'WRITE' && <g><path d="M-80 60 q30 -40 60 0 t60 0" stroke={R.ink} strokeWidth={8} fill="none" strokeDasharray={300} strokeDashoffset={300 * (1 - span(f, a, a + 30))} /><g transform={`translate(${lerp(-80, 40, span(f, a, a + 30))} 40) rotate(40)`}><rect x={-14} y={-120} width={28} height={110} rx={6} fill={R.teal} /><path d="M-14 -10 L0 20 L14 -10 Z" fill={R.ink} /></g></g>}
            {k === 'TRANSLATE' && <g><text x={0} y={-30} textAnchor="middle" fill={R.ink} style={{ font: '400 60px "Bebas Neue"' }}>HELLO</text><path d="M0 -10 V30" stroke={R.teal} strokeWidth={8} /><path d="M-16 20 L0 40 L16 20" stroke={R.teal} strokeWidth={8} fill="none" /><text x={0} y={100} textAnchor="middle" fill={R.tomatoD} style={{ font: '400 60px "Bebas Neue"' }}>HOLA</text></g>}
            {k === 'SUM UP' && (() => { const q = easeInOut(span(f, a, a + 30)); return <g><rect x={-70} y={lerp(-110, -50, q)} width={140} height={lerp(220, 100, q)} rx={8} fill="#FFFFFF" stroke={R.wallD} strokeWidth={4} />{Array.from({ length: Math.round(lerp(7, 3, q)) }, (_, j) => <rect key={j} x={-50} y={lerp(-90, -30, q) + j * 28} width={100} height={10} rx={5} fill="#CFC6B4" />)}</g> })()}
            {k === 'CODE' && <g><text x={0} y={30} textAnchor="middle" fill={R.teal} style={{ font: '700 120px "JetBrains Mono"' }}>{'{ }'}</text></g>}
            <Tag x={0} y={250} text={k} size={46} bg={R.ink} />
          </g> })}
      </g>}
      <Headline f={f} lines={[[t.chatgpt84, 'CHATGPT ARRIVES', R.ink, 100], [t.two85, 'THEN THE CROWDS', R.ink, 100], [t.use87, 'WHAT PEOPLE USE IT FOR', R.ink, 100]]} />
      <Mark f={f} at={(EXTRA['rk-users'] ?? []).map(c)} />
      <RGrain />
    </g>
  )
}

export const RK_USERS = makePiece('rk-users', 'What it does today: a tear-off page NOV 30, 2022 beside a phone with a chat open; then two crowds of little figures (each = 10 million people): 10 figures on the left (about 100 million a month, early 2023) and 90 filling in on the right (about 900 million a week, early 2026); then four brass-rimmed windows light on their words: a pen writing, HELLO → HOLA, a long page squeezing into a short one, and code brackets', {
  mood: 'light', Component: Users, beats: [...Object.values(K), ...(EXTRA['rk-users'] ?? [])],
  sfx: [['s85:million', 'pop', 0.06], ['s86:week', 'pop', 0.06]] })
