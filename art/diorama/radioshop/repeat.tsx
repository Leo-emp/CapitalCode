// ---------------------------------------------------------------- s37–s40: repeat millions of times
// A) s37–s39 the machine now stands right; tomato photos fly into it faster and faster from the left while a counter
//            climbs (MILLIONS OF TURNS); s38 a brass magnifier shows one knob turning a hair (+1°: not clever);
//            s39 the knobs settle into one neat pattern; a new striped tomato (NEVER SEEN BEFORE) goes in and the
//            needle swings to 95 with a tick.
// B) s40     a ring of four brass plaques lights in turn around the machine: GUESS → CHECK → NUDGE → REPEAT.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { EXTRA } from './extra'
import { Arrow, Cabinet, Knob, Mark, Photo, RDefs, RGrain, R, Tag, Tick, Tomato, Workshop, cues, fadeIn, scene, type TomKind } from './kit'

const K = {
  same37: 's37:same', next37: 's37:next', millions37: 's37:millions', times37: 's37:times',
  single38: 's38:single', turn38: 's38:turn', clever38: 's38:clever',
  enough39: 's39:enough', settle39: 's39:settle', pattern39: 's39:pattern', spots39: 's39:spots', never39: 's39:never', seen39: 's39:seen',
  trick40: 's40:trick', guess40: 's40:guess', check40: 's40:check', nudge40: 's40:nudge', repeat40: 's40:repeat',
}
const RAND = [140, -100, 85, -140, 150, -20, 105, -115], NEAT = [45, 45, -30, -30, 45, 45, -30, -30]
const Repeat: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s40') - 4
  const A = scene(f, -20, AB), Bs = fadeIn(f, AB)
  const settle = easeInOut(span(f, t.settle39 - 4, t.pattern39 + 10))
  const jitter = f < t.settle39 ? 1 : 1 - settle
  const angles = RAND.map((a, k) => lerp(NEAT[k], a, 1 - settle) + jitter * Math.sin(f / 3 + k) * 6)
  const kinds: TomKind[] = ['red', 'yellow', 'green', 'shade', 'red', 'striped', 'green', 'yellow', 'red', 'shade', 'red', 'green']
  const count = Math.round(lerp(1, 3000000, Math.pow(span(f, t.same37, t.clever38), 2.2)))
  const newIn = easeInOut(span(f, t.never39 - 10, t.seen39 + 4))
  const plates: [string, number, number][] = [['GUESS', 0, t.guess40], ['CHECK', 1, t.check40], ['NUDGE', 2, t.nudge40], ['REPEAT', 3, t.repeat40]]
  return (
    <g>
      <RDefs />
      <Workshop />
      {A > 0 && <g opacity={A}>
        <Cabinet x={1320} y={960} s={1.1} knobs={angles} meter={f >= t.seen39 ? lerp(0.3, 0.95, on(f, t.seen39, 12)) : 0.3 + 0.4 * (Math.sin(f / 4) + 1) / 2} />
        {f < t.single38 && kinds.map((k, i) => { const gap = lerp(16, 5, span(f, t.same37, t.times37)), a = t.same37 + i * gap, p = span(f, a, a + 18)
          if (f < a || p >= 1) return null
          return <Photo key={i} x={lerp(260, 1320, easeInOut(p))} y={lerp(520, 560, p)} s={lerp(0.7, 0.25, p)} r={(i % 3) * 4 - 4}><Tomato x={0} y={-6} r={56} kind={k} /></Photo> })}
        <g opacity={on(f, t.millions37 - 4, 8) * (1 - on(f, t.enough39 - 6, 8))}><rect x={160} y={720} width={560} height={150} rx={18} fill="#2B2420" stroke={R.brass} strokeWidth={5} />
          <text x={440} y={805} textAnchor="middle" fill="#9FF0C4" style={{ font: '400 64px "JetBrains Mono"' }}>{count.toLocaleString('en-US')}</text>
          <text x={440} y={850} textAnchor="middle" fill={R.brassL} style={{ font: '400 32px "Bebas Neue"', letterSpacing: 3 }}>TURNS AND COUNTING</text></g>
        {/* # the magnifier on one knob: a hair of a turn */}
        <g opacity={on(f, t.single38 - 4, 8) * (1 - on(f, t.enough39 - 4, 8))}>
          <line x1={1066} y1={722} x2={860} y2={480} stroke={R.brassD} strokeWidth={16} strokeLinecap="round" />
          <circle cx={760} cy={400} r={150} fill="#FFFFFF" opacity={0.9} stroke={R.brass} strokeWidth={16} />
          <Knob x={760} y={400} r={100} a={lerp(0, 8, on(f, t.turn38, 14))} />
          <Tag x={760} y={620} text="+1°: NOT CLEVER" size={44} bg={R.inkSoft} o={on(f, t.clever38 - 2, 8)} />
        </g>
        {/* # a new tomato it has never seen */}
        <g opacity={on(f, t.never39 - 6, 8)}>
          <Photo x={lerp(500, 1320, newIn)} y={lerp(480, 560, newIn)} s={lerp(1.1, 0.25, newIn)} o={1 - span(f, t.seen39 + 2, t.seen39 + 6)}><Tomato x={0} y={-6} r={60} kind="striped" /></Photo>
          <Tag x={520} y={760} text="NEVER SEEN BEFORE" size={46} bg={R.teal} />
          <Tick x={1660} y={380} r={50} p={span(f, t.seen39 + 6, t.seen39 + 18)} />
        </g>
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <Cabinet x={960} y={760} s={0.6} knobs={NEAT} meter={0.9} />
        {plates.map(([w, k, a]) => { const ang = -Math.PI / 2 + k * Math.PI / 2, x = 960 + Math.cos(ang) * 470, y = 600 + Math.sin(ang) * 270, lit = on(f, a - 4, 8)
          return <g key={w}><rect x={x - 150} y={y - 55} width={300} height={110} rx={18} fill={lit > 0.5 ? 'url(#rk-brass)' : R.paperD} stroke={R.woodD} strokeWidth={4} />
            <text x={x} y={y + 22} textAnchor="middle" fill={R.woodDD} style={{ font: '400 64px "Bebas Neue"', letterSpacing: 4 }}>{w}</text></g> })}
        {plates.map(([, k, a]) => { const a0 = -Math.PI / 2 + k * Math.PI / 2 + 0.42, a1 = a0 + Math.PI / 2 - 0.84
          return <Arrow key={k} x1={960 + Math.cos(a0) * 520} y1={600 + Math.sin(a0) * 300} x2={960 + Math.cos(a1) * 520} y2={600 + Math.sin(a1) * 300} p={on(f, a + 4, 10)} color={R.teal} w={10} /> })}
      </g>}
      <Headline f={f} lines={[[t.same37, 'AGAIN AND AGAIN', R.ink, 100], [t.enough39, 'A PATTERN THAT WORKS', R.ink, 100], [t.trick40, 'THE WHOLE TRICK', R.ink, 100]]} />
      <Mark f={f} at={(EXTRA['rk-repeat'] ?? []).map(c)} />
      <RGrain />
    </g>
  )
}

export const RK_REPEAT = makePiece('rk-repeat', 'Repeat millions of times: tomato photos fly into the radio-machine faster and faster while a counter climbs (turns and counting); a brass magnifier shows one knob turning a hair (+1°: not clever); the knobs settle into one neat pattern; a new striped tomato it has never seen goes in and the needle swings to 95 with a tick; then a ring of four brass plaques lights in turn around a small machine: GUESS → CHECK → NUDGE → REPEAT with arrows circling', {
  mood: 'light', Component: Repeat, beats: [...Object.values(K), ...(EXTRA['rk-repeat'] ?? [])],
  sfx: [['s39:seen', 'ding', 0.08], ['s40:repeat', 'chime', 0.07]] })
