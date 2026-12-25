// ---------------------------------------------------------------- s1–s7: the hook
// A) s1–s2  the workshop bench; a big phone; on each spoken use its screen changes: your face is scanned and ticked,
//           a junk letter flies out of the inbox into a bin, a row of videos with the next one picked.
// B) s3–s5  the same phone as a chat: you type, it writes back; then your grandma request types itself word by word,
//           a framed photo of grandma's tomato garden hangs beside it, and the warm reply appears word by word.
// C) s6–s7  you, puzzled; the AI drawn as a walnut radio with brass knobs; a dashed line to grandma's photo is crossed
//           out (it doesn't know her); then a drawn brain beside it is crossed out (it isn't thinking like you).
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person } from '../aimoney/common'
import { EXTRA } from './extra'
import { Bubble, Cabinet, Cross, Mark, Phone, Photo, RDefs, RGrain, R, Tick, Tomato, Workshop, cues, fadeIn, scene } from './kit'

const K = {
  used1: 's1:used', artificial1: 's1:artificial', chatbot1: 's1:chatbot',
  face2: 's2:face', junk2: 's2:junk', inbox2: 's2:inbox', next2: 's2:next', video2: 's2:video',
  typed3: 's3:typed', apps3: 's3:apps', writes3: 's3:writes', person3: 's3:person',
  imagine4: 's4:imagine', write4: 's4:write', grandma4: 's4:grandma', loves4: 's4:loves', garden4: 's4:garden',
  second5: 's5:second', warm5: 's5:warm', appears5: 's5:appears', word5: 's5:word', word5b: 's5:word#2',
  thinking6: "s6:thinking", machine6: 's6:machine', grandma6: 's6:grandma',
  know7: "s7:know", grandma7: 's7:grandma', all7: 's7:all', thinking7: 's7:thinking', way7: 's7:way',
}
const REQ = 'Write a short birthday message for my grandma, who loves her tomato garden.'
const REPLY = 'Happy birthday, Grandma! May your tomatoes grow as sweet as you are.'
// # a simple drawn brain (two pink lobes with folds)
const Brain: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={6} cy={130} rx={150} ry={18} fill="#000" opacity={0.12} />
    <path d="M0 -110 C-90 -130 -170 -60 -150 10 C-170 70 -90 120 0 100 C90 120 170 70 150 10 C170 -60 90 -130 0 -110 Z" fill="#F4A9B4" stroke="#C9707F" strokeWidth={6} />
    <path d="M0 -105 V95 M-90 -60 q30 30 0 60 q-30 30 10 60 M90 -60 q-30 30 0 60 q30 30 -10 60 M-40 -90 q20 40 -10 70 M40 -90 q-20 40 10 70" stroke="#C9707F" strokeWidth={6} fill="none" strokeLinecap="round" />
  </g>
)

const Hook: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s3') - 4, BC = c('s6') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = fadeIn(f, BC)
  // # phone screen mode in A: 0 home, 1 face scan, 2 inbox, 3 videos
  const mode = f >= t.next2 - 4 ? 3 : f >= t.junk2 - 4 ? 2 : f >= t.face2 - 4 ? 1 : 0
  const fly = easeInOut(span(f, t.inbox2 - 6, t.inbox2 + 16))
  // # word-by-word reveals tied to the voice: the request from "write" to "garden", the reply over s5
  const reqN = f < t.write4 ? 0 : Math.ceil(lerp(1, 13, span(f, t.write4, t.garden4)))
  const repN = f < t.warm5 ? 0 : Math.ceil(lerp(1, 13, span(f, t.warm5, t.word5b + 8)))
  return (
    <g>
      <RDefs />
      <Workshop />
      {A > 0 && <g opacity={A}>
        <Person f={f} who="hero" beats={[[0, 'idle', 'smiling'], [t.used1, 'point', 'smiling'], [t.face2, 'phone', 'smiling'], [t.junk2, 'thumbsUp', 'smiling'], [t.video2, 'point', 'thinking']]} x={420} y={1040} s={0.9} />
        <Phone x={1100} y={540} s={0.95}>
          {mode === 0 && <g opacity={on(f, t.artificial1 - 4, 8)}><circle cx={180} cy={300} r={90} fill={R.tealLL} /><path d="M180 240 l18 44 l46 4 l-36 30 l12 46 l-40 -26 l-40 26 l12 -46 l-36 -30 l46 -4 Z" fill={R.teal} /><text x={180} y={470} textAnchor="middle" fill={R.ink} style={{ font: '400 44px "Bebas Neue"', letterSpacing: 2 }}>AI INSIDE</text></g>}
          {mode === 1 && <g opacity={on(f, t.face2 - 4, 8)}>
            <circle cx={180} cy={300} r={110} fill="#F1C7A3" /><circle cx={140} cy={280} r={12} fill={R.ink} /><circle cx={220} cy={280} r={12} fill={R.ink} /><path d="M140 340 q40 30 80 0" stroke={R.ink} strokeWidth={8} fill="none" strokeLinecap="round" />
            {[[50, 170, 1, 1], [310, 170, -1, 1], [50, 430, 1, -1], [310, 430, -1, -1]].map(([x, y, a, b], k) => <path key={k} d={`M${x} ${y + 50 * b} V${y} H${x + 50 * a}`} stroke={R.teal} strokeWidth={10} fill="none" strokeLinecap="round" />)}
            <line x1={50} x2={310} y1={lerp(170, 430, (Math.sin(f / 6) + 1) / 2)} y2={lerp(170, 430, (Math.sin(f / 6) + 1) / 2)} stroke={R.teal} strokeWidth={4} opacity={0.6} />
            <Tick x={180} y={540} r={46} p={span(f, t.face2 + 6, t.face2 + 18)} /></g>}
          {mode === 2 && <g opacity={on(f, t.junk2 - 4, 8)}>
            {[0, 1, 2, 3].map((k) => { const junk = k === 1, dx = junk ? lerp(0, 330, fly) : 0, dy = junk ? lerp(0, -40, fly) : (k > 1 ? -96 * fly : 0)
              return <g key={k} transform={`translate(${dx} ${dy})`} opacity={junk ? 1 - span(f, t.inbox2 + 10, t.inbox2 + 16) : 1}><rect x={30} y={140 + k * 110} width={300} height={90} rx={14} fill={junk ? '#FCE3DD' : '#FFFFFF'} stroke="#E3DBCB" strokeWidth={2} />
                <rect x={50} y={160 + k * 110} width={70} height={50} rx={6} fill={junk ? R.tomato : R.tealL} /><path d={`M50 ${160 + k * 110} l35 26 l35 -26`} stroke="#fff" strokeWidth={4} fill="none" />
                <rect x={140} y={170 + k * 110} width={160} height={12} rx={6} fill="#D8CFBE" /><rect x={140} y={194 + k * 110} width={110} height={12} rx={6} fill="#E6DFD2" />
                {junk && <text x={240} y={222 + k * 110} textAnchor="middle" fill={R.tomatoD} style={{ font: '400 30px "Bebas Neue"' }}>JUNK</text>}</g> })}
          </g>}
          {mode === 3 && <g opacity={on(f, t.next2 - 4, 8)}>
            {[0, 1, 2].map((k) => { const pick = k === 1 && f >= t.video2
              return <g key={k}><rect x={30} y={130 + k * 160} width={300} height={140} rx={16} fill={['#BFE3EE', '#F6C9A8', '#CDE8C0'][k]} stroke={pick ? R.tomato : 'none'} strokeWidth={8} />
                <path d={`M160 ${170 + k * 160} l44 30 l-44 30 Z`} fill="#FFFFFF" /></g> })}
          </g>}
        </Phone>
        {mode === 2 && <g opacity={on(f, t.junk2, 8)}><rect x={1440} y={760} width={130} height={150} rx={12} fill={R.steelD} /><rect x={1426} y={742} width={158} height={26} rx={8} fill={R.steel} /></g>}
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <Phone x={760} y={540} s={0.95}>
          {f < t.imagine4 - 4 && <g opacity={1 - span(f, t.imagine4 - 10, t.imagine4 - 4)}>
            <Bubble x={120} y={150} me text="Can you help me?" o={on(f, t.typed3 - 2, 6)} w={210} />
            <Bubble x={20} y={250} text="Of course! What do you need?" n={f < t.writes3 ? 0 : Math.ceil(lerp(1, 5, span(f, t.writes3, t.person3 + 4)))} o={on(f, t.writes3 - 2, 6)} w={250} />
          </g>}
          {f >= t.imagine4 - 4 && <g>
            <Bubble x={50} y={110} me text={REQ} n={reqN} o={on(f, t.write4 - 2, 6)} w={280} />
            <Bubble x={10} y={400} text={REPLY} n={repN} o={on(f, t.warm5 - 2, 6)} w={290} />
          </g>}
        </Phone>
        <Photo x={1420} y={500} s={1.25} r={3} o={on(f, t.grandma4 - 2, 10)} caption="GRANDMA'S GARDEN">
          <rect x={-112} y={20} width={224} height={68} fill={R.soil} />
          <path d="M-60 40 V-60 M40 40 V-50" stroke={R.leafD} strokeWidth={6} />
          <Tomato x={-60} y={-40} r={26} o={on(f, t.garden4 - 2, 8)} /><Tomato x={-34} y={0} r={20} o={on(f, t.garden4, 8)} /><Tomato x={40} y={-30} r={24} o={on(f, t.garden4 + 2, 8)} />
          <circle cx={78} cy={-70} r={18} fill="#FFE9A8" />
        </Photo>
      </g>}
      {Cs > 0 && <g opacity={Cs}>
        <Person f={f} who="hero" beats={[[0, 'scratchHead', 'thinking'], [t.know7, 'shrug', 'thinking'], [t.way7, 'idle', 'neutral']]} x={300} y={1040} s={0.85} />
        <Cabinet x={820} y={880} s={0.85} knobs={[20, -40, 60, 0, -70, 30, 45, -20]} meter={0.5} o={on(f, BC + 2, 10)} />
        <g opacity={1 - span(f, t.thinking7 - 6, t.thinking7)}>
          <Photo x={1480} y={480} s={1.05} r={-3} o={on(f, t.grandma6 - 2, 10)} caption="GRANDMA">
            <circle cx={0} cy={-20} r={44} fill="#F1C7A3" /><path d="M-44 -30 q44 -70 88 0 q-10 -30 -44 -34 q-34 4 -44 34" fill="#E6E2DC" /><circle cx={-15} cy={-24} r={5} fill={R.ink} /><circle cx={15} cy={-24} r={5} fill={R.ink} /><path d="M-14 0 q14 10 28 0" stroke={R.ink} strokeWidth={4} fill="none" /><path d="M-70 88 q70 -90 140 0" fill={R.teal} />
          </Photo>
          <path d={`M1080 520 L${lerp(1080, 1340, on(f, t.know7 - 2, 12))} 500`} stroke={R.inkSoft} strokeWidth={8} strokeDasharray="20 16" fill="none" />
          <Cross x={1210} y={510} r={56} p={span(f, t.all7 - 4, t.all7 + 8)} />
        </g>
        <Brain x={1450} y={520} s={1.1} o={on(f, t.thinking7 - 2, 10)} />
        <Cross x={1450} y={520} r={110} p={span(f, t.way7 - 4, t.way7 + 8)} />
      </g>}
      <Headline f={f} lines={[[t.used1, 'AI IS ALREADY IN YOUR DAY', R.ink, 96], [t.typed3, 'IT WRITES BACK', R.ink, 100], [t.thinking6, 'HOW DOES IT KNOW?', R.ink, 100]]} />
      <Mark f={f} at={(EXTRA['rk-hook'] ?? []).map(c)} />
      <RGrain />
    </g>
  )
}

export const RK_HOOK = makePiece('rk-hook', "Hook: a big phone on the workshop bench changes on each spoken use (face scanned and ticked, a junk letter flies out of the inbox into a bin, the next video picked); then a chat: you type, it writes back; your grandma birthday request types itself word by word beside a framed photo of grandma's tomato garden and the warm reply appears word by word; then the AI drawn as a walnut radio covered in brass knobs: a dashed line to grandma's photo is crossed out (it doesn't know her) and a drawn brain is crossed out (it isn't thinking like you)", {
  mood: 'light', Component: Hook, beats: [...Object.values(K), ...(EXTRA['rk-hook'] ?? [])],
  sfx: [['s2:face', 'click', 0.08], ['s2:inbox', 'swish', 0.08], ['s5:warm', 'softpop', 0.08], ['s7:all', 'thud', 0.08]] })
