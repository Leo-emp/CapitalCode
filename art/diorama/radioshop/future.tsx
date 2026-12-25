// ---------------------------------------------------------------- s121–s129: AGI and the three open questions
// A) s121–s123 a garden path runs to the horizon where a far signpost reads AGI; then four work windows (desk, tools,
//              easel, chart) with the little robot outdoing a person at each; then the path forks into fog with a
//              question mark, two experts disagree (one points ahead, one holds up a hand): NOBODY KNOWS.
// B) s124–s128 three open questions, one big window at a time with a brass number: 1) a coin tower that keeps growing
//              with arrows to 2027 (MORE, SIGNIFICANTLY MORE); 2) the plum made-up block with a question mark;
//              3) a desk shared by a person and the robot with a question mark (how will work change?).
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person } from '../aimoney/common'
import { EXTRA } from './extra'
import { Arrow, Block, Bot, Coins, Garden, Mark, RDefs, RGrain, R, Tag, Workshop, cues, fadeIn, scene } from './kit'

const K = {
  labs121: 's121:labs', openly121: 's121:openly', goal121: 's121:goal', general121: 's121:general', intelligence121: 's121:intelligence',
  openai122: 's122:openai', outperform122: 's122:outperform', people122: 's122:people', work122: 's122:work', paid122: 's122:paid',
  whether123: 's123:whether', nobody123: 's123:nobody', experts123: 's123:experts', disagree123: 's123:disagree', certain123: "s123:certain", guessing123: 's123:guessing',
  know124: 's124:know', questions124: 's124:questions',
  first125: 's125:first', spending125: 's125:spending', pay125: 's125:pay',
  amazon126: 's126:amazon', meaningfully126: 's126:meaningfully', twentyseven126: 's126:twentyseven', alphabet126: 's126:alphabet', significantly126: 's126:significantly', growing126: 's126:growing',
  second127: 's127:second', stop127: 's127:stop', making127: 's127:making', sound127: 's127:sound', wrong127: 's127:wrong', slip127: 's127:slip',
  third128: 's128:third', work128: 's128:work', change128: 's128:change', draft128: 's128:draft', code128: 's128:code', written128: 's128:written',
  together129: 's129:together',
}
const Window: React.FC<{ n: string; o: number; children?: React.ReactNode }> = ({ n, o, children }) => o <= 0.01 ? null : (
  <g opacity={o}>
    <rect x={460} y={290} width={1000} height={620} rx={40} fill="url(#rk-woodH)" stroke={R.woodDD} strokeWidth={6} />
    <rect x={490} y={320} width={940} height={560} rx={28} fill={R.paper} />
    <circle cx={460} cy={300} r={70} fill="url(#rk-brass)" stroke={R.brassD} strokeWidth={5} /><text x={460} y={326} textAnchor="middle" fill={R.woodDD} style={{ font: '400 80px "Bebas Neue"' }}>{n}</text>
    {children}
  </g>
)
const Future: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s122') - 4, BC = c('s123') - 4, CD = c('s124') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = fadeIn(f, CD)
  const q = f >= t.third128 - 6 ? 3 : f >= t.second127 - 6 ? 2 : f >= t.first125 - 6 ? 1 : 0
  const w1 = on(f, t.first125 - 4, 10) * (1 - on(f, t.second127 - 8, 6)), w2 = on(f, t.second127 - 4, 10) * (1 - on(f, t.third128 - 8, 6)), w3 = on(f, t.third128 - 4, 10)
  const tower = Math.round(lerp(4, 12, easeInOut(span(f, t.meaningfully126 - 4, t.growing126 + 10))))
  return (
    <g>
      <RDefs />
      {A > 0 && <g opacity={A}>
        <Garden f={f} />
        <path d="M760 1080 L940 700 L980 700 L1160 1080 Z" fill="#D9C49A" />
        <g opacity={on(f, t.labs121 - 8, 10)} transform="translate(960 620)"><rect x={-6} y={-40} width={12} height={90} fill={R.woodD} /><rect x={-80} y={-100} width={160} height={70} rx={10} fill={R.teal} /><text x={0} y={-50} textAnchor="middle" fill="#fff" style={{ font: '400 54px "Bebas Neue"', letterSpacing: 4 }}>AGI</text></g>
        <Tag x={960} y={340} text="ARTIFICIAL GENERAL INTELLIGENCE" size={52} bg={R.ink} o={on(f, t.general121 - 2, 8)} />
        <Person f={f} who="hero" beats={[[0, 'lookFar', 'thinking'], [t.goal121, 'point', 'thinking']]} x={420} y={1050} s={0.8} />
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <Workshop />
        {['desk', 'tools', 'easel', 'chart'].map((k, i) => { const x = 330 + i * 420, o = on(f, t.outperform122 - 4 + i * 4, 10)
          return <g key={k} opacity={o} transform={`translate(${x} 600)`}>
            <rect x={-180} y={-220} width={360} height={440} rx={24} fill={R.paper} stroke={R.wallD} strokeWidth={4} />
            {k === 'desk' && <g><rect x={-120} y={20} width={240} height={20} fill={R.woodD} /><rect x={-60} y={-60} width={120} height={80} rx={6} fill="#2B2F3A" /></g>}
            {k === 'tools' && <g><path d="M-60 40 L40 -60" stroke={R.steelD} strokeWidth={22} strokeLinecap="round" /><circle cx={50} cy={-70} r={30} fill="none" stroke={R.steelD} strokeWidth={14} /></g>}
            {k === 'easel' && <g><path d="M-60 80 L0 -80 L60 80" stroke={R.woodD} strokeWidth={10} fill="none" /><rect x={-70} y={-70} width={140} height={100} fill="#FFFFFF" stroke={R.woodD} strokeWidth={5} /><circle cx={-20} cy={-20} r={20} fill={R.tomato} /><circle cx={20} cy={0} r={16} fill={R.teal} /></g>}
            {k === 'chart' && <g>{[0, 1, 2, 3].map((j) => <rect key={j} x={-80 + j * 44} y={40 - j * 30} width={30} height={30 + j * 30} fill={R.teal} />)}</g>}
            <Bot x={70} y={200} s={0.28} f={f} /><g transform="translate(-70 200)"><path d="M-22 0 q0 -50 22 -50 q22 0 22 50 Z" fill={R.inkL} /><circle cx={0} cy={-66} r={15} fill="#F1C7A3" /></g>
            <path d="M40 120 l30 -40 l30 40" stroke={R.green} strokeWidth={8} fill="none" opacity={on(f, t.work122 - 2 + i * 3, 8)} />
          </g> })}
        <Tag x={960} y={960} text="OPENAI: OUTPERFORM PEOPLE AT MOST PAID WORK" size={44} bg={R.ink} o={on(f, t.openai122 - 2, 8)} />
      </g>}
      {Cs > 0 && <g opacity={Cs}>
        <Garden f={f} />
        <path d="M960 1080 L960 820 Q900 700 640 640 M960 820 Q1020 700 1280 640" stroke="#D9C49A" strokeWidth={60} fill="none" strokeLinecap="round" />
        <ellipse cx={960} cy={560} rx={620} ry={120} fill="#FFFFFF" opacity={0.65} />
        <text x={960} y={600} textAnchor="middle" fill={R.inkSoft} opacity={on(f, t.nobody123 - 4, 8)} style={{ font: '400 160px "Bebas Neue"' }}>?</text>
        <g opacity={on(f, BC + 2, 10)}>
          <Person f={f} who="investor" beats={[[0, 'idle', 'neutral'], [t.disagree123, 'pointUp', 'smiling']]} x={360} y={1050} s={0.78} />
          <Person f={f} who="owner" beats={[[0, 'idle', 'neutral'], [t.disagree123 + 6, 'stop', 'worried']]} x={1560} y={1050} s={0.78} flip />
        </g>
        <Tag x={960} y={330} text="NOBODY KNOWS" size={64} bg={R.ink} o={on(f, t.nobody123 - 2, 8)} />
      </g>}
      {Ds > 0 && <g opacity={Ds}>
        <Workshop />
        {q === 0 && <g opacity={on(f, CD + 2, 8)}>{['1', '2', '3'].map((n, i) => <g key={n} transform={`translate(${560 + i * 400} 600)`}><circle r={130} fill="url(#rk-brass)" stroke={R.brassD} strokeWidth={6} /><text y={50} textAnchor="middle" fill={R.woodDD} style={{ font: '400 150px "Bebas Neue"' }}>{n}</text></g>)}</g>}
        <Window n="1" o={w1}>
          <Coins x={760} y={840} n={tower} rx={100} />
          <Arrow x1={950} y1={760} x2={1180} y2={560} p={on(f, t.twentyseven126 - 4, 12)} color={R.green} w={14} />
          <Tag x={1190} y={460} text="2027: MORE" size={52} bg={R.green} o={on(f, t.twentyseven126 - 2, 8)} />
          <Tag x={1190} y={820} text="WILL IT PAY OFF?" size={48} bg={R.ink} o={on(f, t.pay125 - 2, 8)} />
        </Window>
        <Window n="2" o={w2}>
          <Block x={900} y={620} text="MOON TOMATO" size={70} color={R.plumL} ink="#3C2346" />
          <text x={1300} y={680} textAnchor="middle" fill={R.plum} style={{ font: '400 200px "Bebas Neue"' }}>?</text>
          <Tag x={960} y={820} text="STOP MAKING THINGS UP?" size={48} bg={R.plum} o={on(f, t.stop127 - 2, 8)} />
        </Window>
        <Window n="3" o={w3}>
          <rect x={620} y={640} width={680} height={24} rx={8} fill={R.woodD} /><rect x={660} y={664} width={20} height={150} fill={R.woodD} /><rect x={1240} y={664} width={20} height={150} fill={R.woodD} />
          <g transform="translate(780 640)"><path d="M-40 0 q0 -100 40 -100 q40 0 40 100 Z" fill={R.teal} /><circle cx={0} cy={-130} r={30} fill="#F1C7A3" /></g>
          <Bot x={1140} y={640} s={0.4} f={f} />
          <rect x={900} y={560} width={120} height={80} rx={8} fill="#2B2F3A" />
          <text x={960} y={480} textAnchor="middle" fill={R.inkSoft} style={{ font: '400 120px "Bebas Neue"' }}>?</text>
          <Tag x={960} y={850} text="HOW WILL WORK CHANGE?" size={48} bg={R.ink} o={on(f, t.work128 - 2, 8)} />
        </Window>
      </g>}
      <Headline f={f} lines={[[t.labs121, 'THE STATED GOAL: AGI', R.ink, 100], [t.openai122, 'WHAT AGI WOULD MEAN', R.ink, 100], [t.whether123, 'WHETHER, AND WHEN?', R.ink, 100], [t.know124, 'THREE OPEN QUESTIONS', R.ink, 100]]} />
      <Mark f={f} at={(EXTRA['rk-future'] ?? []).map(c)} />
      <RGrain />
    </g>
  )
}

export const RK_FUTURE = makePiece('rk-future', 'AGI and the open questions: a garden path runs to a far signpost AGI (artificial general intelligence) as you point; four work windows (desk, tools, easel, chart) each with a little robot edging past a person (OpenAI: outperform people at most paid work); the path forks into fog with a big question mark and two experts disagree (one points up, one holds up a hand): nobody knows; then three brass numbers and one big window at a time: 1) a coin tower that keeps growing with a green arrow to 2027 (will it pay off?), 2) the plum made-up MOON TOMATO block with a question mark (stop making things up?), 3) a desk shared by a person and the robot with a question mark (how will work change?)', {
  mood: 'light', Component: Future, beats: [...Object.values(K), ...(EXTRA['rk-future'] ?? [])],
  sfx: [['s123:nobody', 'thud', 0.06], ['s126:twentyseven', 'pop', 0.06]] })
