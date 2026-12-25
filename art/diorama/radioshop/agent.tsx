// ---------------------------------------------------------------- s116–s120: where it's heading — agents, robots, cars, phones
// A) s116    a phone: you ask, it answers (AI answers when asked).
// B) s117–s119 a little walnut robot with a teal screen-face rolls in: AN AGENT; along a garden path it visits three
//            stops one at a time: a magnifier finds a gardening gift box, two price tags are compared (the lower one
//            ticks; made-up prices), a parcel is sent; an ON switch beside you: IF YOU LET IT; then three plaques
//            circle it: GUESS THE NEXT STEP → CHECK → TRY AGAIN.
// C) s120    a glowing model chip slides into a robot, a car and a phone in turn.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person } from '../aimoney/common'
import { EXTRA } from './extra'
import { Arrow, Bot, Bubble, Garden, Mark, Phone, RDefs, RGrain, R, Tag, Tick, Workshop, cues, fadeIn, scene } from './kit'

const K = {
  today116: 's116:today', answers116: 's116:answers', ask116: 's116:ask',
  next117: 's117:next', pushing117: 's117:pushing', tasks117: 's117:tasks', agent117: 's117:agent',
  instead118: 's118:instead', message118: "s118:message", find118: 's118:find', gift118: 's118:gift', compare118: 's118:compare', prices118: 's118:prices', order118: 's118:order', let118: 's118:let',
  underneath119: 's119:underneath', guess119: 's119:guess', step119: 's119:step', check119: 's119:check', happened119: 's119:happened', try119: 's119:try', again119: 's119:again',
  putting120: 's120:putting', models120: 's120:models', robots120: 's120:robots', cars120: 's120:cars', phones120: 's120:phones',
}
const Agent: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s117') - 4, BC = c('s120') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = fadeIn(f, BC)
  const stops = [t.find118, t.compare118, t.order118]
  const stop = f >= t.order118 - 6 ? 2 : f >= t.compare118 - 6 ? 1 : 0
  const seg = (a: number) => easeInOut(span(f, a - 10, a + 6))
  const botX = lerp(lerp(lerp(lerp(160, 520, easeInOut(span(f, t.next117 - 4, t.tasks117 + 10))), 620, seg(t.find118)), 900, seg(t.compare118)), 1380, seg(t.order118))
  const loop = on(f, t.underneath119 - 4, 10)
  const into = (a: number) => easeInOut(span(f, a - 8, a + 8))
  return (
    <g>
      <RDefs />
      {A > 0 && <g opacity={A}>
        <Workshop />
        <Person f={f} who="hero" beats={[[0, 'phone', 'neutral'], [t.answers116, 'phone', 'smiling']]} x={560} y={1050} s={0.85} />
        <Phone x={1250} y={560} s={0.85}>
          <Bubble x={110} y={170} me text="What's a good gift?" o={on(f, t.ask116 - 4, 6)} w={210} />
          <Bubble x={20} y={300} text="How about new garden gloves?" o={on(f, t.answers116 - 2, 6)} w={250} />
        </Phone>
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <Garden f={f} />
        <path d="M200 960 Q960 900 1720 960" stroke="#D9C49A" strokeWidth={60} fill="none" strokeLinecap="round" />
        <g opacity={1 - loop}>
          {/* # stop 1: the magnifier finds a gift box */}
          {stop === 0 && <g opacity={on(f, t.find118 - 4, 8)}><g transform="translate(860 640)"><rect x={-90} y={-70} width={180} height={140} rx={10} fill={R.leaf} /><rect x={-14} y={-70} width={28} height={140} fill={R.tomato} /><path d="M-40 -100 q40 30 0 30 M40 -100 q-40 30 0 30" stroke={R.tomato} strokeWidth={12} fill="none" /></g>
            <g transform={`translate(${lerp(1100, 900, on(f, t.gift118 - 6, 14))} 600)`}><circle r={70} fill="#FFFFFF" opacity={0.35} stroke={R.brass} strokeWidth={14} /><line x1={50} y1={50} x2={110} y2={110} stroke={R.brassD} strokeWidth={18} strokeLinecap="round" /></g>
            <Tag x={860} y={460} text="A GARDENING GIFT" size={40} bg={R.leafD} o={on(f, t.gift118 - 2, 8)} /></g>}
          {/* # stop 2: two price tags, the lower one ticks */}
          {stop === 1 && <g opacity={on(f, t.compare118 - 4, 8)}>{[['$24', 1150, false], ['$18', 1400, true]].map(([p, x, ok]) => <g key={String(p)} transform={`translate(${x} 600) rotate(${Math.sin(f / 9 + Number(x)) * 5})`}>
            <path d="M-80 -60 L60 -60 L100 0 L60 60 L-80 60 Z" fill={R.mustard} stroke={R.mustardD} strokeWidth={4} /><circle cx={60} cy={0} r={10} fill={R.paper} /><text x={-14} y={22} textAnchor="middle" fill={R.woodDD} style={{ font: '400 64px "Bebas Neue"' }}>{String(p)}</text>
            {ok && <Tick x={0} y={-100} r={34} p={span(f, t.prices118, t.prices118 + 10)} />}</g>)}
            <text x={1280} y={740} textAnchor="middle" fill={R.inkSoft} style={{ font: '400 30px "Bebas Neue"', letterSpacing: 2 }}>MADE-UP PRICES</text></g>}
          {/* # stop 3: a parcel is sent */}
          {stop === 2 && <g opacity={on(f, t.order118 - 4, 8)} transform={`translate(${lerp(1640, 1800, span(f, t.order118 + 6, t.let118))} 640)`}><rect x={-90} y={-80} width={180} height={160} rx={8} fill="#C9A06A" stroke={R.woodD} strokeWidth={4} /><rect x={-90} y={-14} width={180} height={28} fill="#E8D1A8" /><Tick x={0} y={-130} r={34} p={span(f, t.order118, t.order118 + 10)} /></g>}
          <Bot x={botX} y={940} s={0.8} f={f} arm={stop === 0 ? on(f, t.find118, 10) : 0} o={on(f, t.next117 - 4, 8)} />
          <Tag x={lerp(160, 520, easeInOut(span(f, t.next117 - 4, t.tasks117 + 10)))} y={560} text="AN AGENT" size={52} bg={R.teal} o={on(f, t.agent117 - 2, 8) * (1 - on(f, t.find118 - 8, 6))} />
          {/* # the permission switch */}
          <g opacity={on(f, t.let118 - 4, 8)} transform="translate(300 520)"><rect x={-70} y={-120} width={140} height={240} rx={30} fill={R.paper} stroke={R.woodD} strokeWidth={5} /><rect x={-40} y={-90} width={80} height={180} rx={40} fill={R.green} /><circle cx={0} cy={lerp(50, -50, on(f, t.let118, 10))} r={36} fill="#FFFFFF" /><Tag x={0} y={190} text="IF YOU LET IT" size={40} bg={R.ink} /></g>
        </g>
        {loop > 0 && <g opacity={loop}>
          <Bot x={960} y={900} s={0.7} f={f} />
          {([['GUESS THE NEXT STEP', 960, 300, t.guess119], ['CHECK', 1500, 640, t.check119], ['TRY AGAIN', 420, 640, t.try119]] as [string, number, number, number][]).map(([w, x, y, a]) => <g key={w} opacity={0.3 + 0.7 * on(f, a - 4, 8)}><rect x={x - (w.length * 15 + 40)} y={y - 50} width={w.length * 30 + 80} height={100} rx={18} fill={on(f, a - 4, 8) > 0.5 ? 'url(#rk-brass)' : R.paperD} stroke={R.woodD} strokeWidth={4} /><text x={x} y={y + 18} textAnchor="middle" fill={R.woodDD} style={{ font: '400 54px "Bebas Neue"', letterSpacing: 3 }}>{w}</text></g>)}
          <Arrow x1={1200} y1={350} x2={1450} y2={570} p={on(f, t.check119 - 8, 10)} color={R.teal} w={10} />
          <Arrow x1={1350} y1={580} x2={600} y2={580} p={on(f, t.try119 - 8, 10)} color={R.teal} w={10} />
          <Arrow x1={470} y1={570} x2={720} y2={350} p={on(f, t.again119, 10)} color={R.teal} w={10} />
        </g>}
      </g>}
      {Cs > 0 && <g opacity={Cs}>
        <Workshop />
        {([['robot', 520, t.robots120], ['car', 960, t.cars120], ['phone', 1400, t.phones120]] as [string, number, number][]).map(([k, x, a]) => { const p = into(a), o = on(f, a - 10, 8)
          return <g key={k} opacity={o}>
            {k === 'robot' && <Bot x={x} y={880} s={0.95} f={f} />}
            {k === 'car' && <g transform={`translate(${x} 800)`}><ellipse cx={0} cy={110} rx={220} ry={20} fill="#000" opacity={0.15} /><rect x={-210} y={-10} width={420} height={100} rx={40} fill={R.teal} /><path d="M-120 -10 q40 -90 120 -90 q90 0 130 90 Z" fill={R.tealD} /><path d="M-90 -14 q30 -60 90 -60 v60 Z M20 -74 q60 0 90 60 h-90 Z" fill="#CFEAF0" /><circle cx={-120} cy={92} r={40} fill={R.ink} /><circle cx={120} cy={92} r={40} fill={R.ink} /></g>}
            {k === 'phone' && <Phone x={x} y={640} s={0.62}><rect x={60} y={260} width={240} height={160} rx={20} fill={R.tealLL} /></Phone>}
            <g transform={`translate(${x} ${lerp(260, k === 'robot' ? 640 : k === 'car' ? 760 : 640, p)})`} opacity={1 - span(f, a + 8, a + 14)}><rect x={-40} y={-30} width={80} height={60} rx={8} fill="#2E3440" stroke={R.glow} strokeWidth={5} /><circle r={36} fill={R.glow} opacity={0.3} /></g>
            <Tag x={x} y={1010} text={k.toUpperCase() + 'S'} size={46} bg={R.ink} />
          </g> })}
      </g>}
      <Headline f={f} lines={[[t.today116, 'TODAY: IT ANSWERS', R.ink, 100], [t.next117, 'NEXT: IT DOES TASKS', R.ink, 100], [t.underneath119, 'SAME LOOP UNDERNEATH', R.ink, 100], [t.putting120, 'INTO MORE THINGS', R.ink, 100]]} />
      <Mark f={f} at={(EXTRA['rk-agent'] ?? []).map(c)} />
      <RGrain />
    </g>
  )
}

export const RK_AGENT = makePiece('rk-agent', "Where it's heading: you ask on a phone and it answers; then a little walnut robot with a teal screen-face rolls in (an agent) and visits three stops along a garden path one at a time: a magnifier finds a gardening gift box, two made-up price tags are compared and the lower one ticks, a parcel is sent; an ON switch: if you let it; then three brass plaques circle it: guess the next step → check → try again; then a glowing model chip drops into a robot, a car and a phone in turn", {
  mood: 'light', Component: Agent, beats: [...Object.values(K), ...(EXTRA['rk-agent'] ?? [])],
  sfx: [['s117:agent', 'softpop', 0.06], ['s118:order', 'ding', 0.06]] })
