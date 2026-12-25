// ---------------------------------------------------------------- s46–s50: why huge numbers make a car cheaper
// One drawing that transforms: a factory on the left with its cost drawn as a long gold bar ($1 BILLION, a made-up
// example). On "thousand" the bar breaks into 10 thick blocks that drop onto 10 cars (1,000 CARS: $1,000,000 EACH).
// On "five hundred thousand" the blocks shatter into 60 thin slivers over a big car park (500,000 CARS: $2,000 EACH).
// On "same" the bar re-forms over the factory with a tick: same factory, same cost, shared by far more cars.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person } from '../aimoney/common'
import { EXTRA } from './extra'
import { Car, Drafting, Factory, Mark, Tag, Tick, TDefs, TGrain, T, cues } from './kit'

const K = {
  why46: 's46:why', huge46: 's46:huge', cheaper46: 's46:cheaper', example46: 's46:example',
  factory47: 's47:factory', billion47: 's47:billion', build47: 's47:build',
  thousand48: 's48:thousand', cars48: 's48:cars', pay48: 's48:pay', million48: 's48:million',
  five49: 's49:five', cars49: 's49:cars', pays49: 's49:pays', two49: 's49:two', thousand49: 's49:thousand',
  same50: 's50:same', cost50: 's50:cost', shared50: 's50:shared', more50: 's50:more',
}
const BAR = { x: 620, y: 300, w: 1180, h: 70 }

const Scale: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const few = on(f, t.thousand48 - 2, 16), many = on(f, t.five49 - 2, 16), back = on(f, t.same50 - 2, 16)
  const fewCars = Array.from({ length: 10 }, (_, k) => ({ x: 700 + (k % 5) * 240, y: 640 + Math.floor(k / 5) * 250 }))
  const manyCars = Array.from({ length: 60 }, (_, k) => ({ x: 670 + (k % 12) * 100, y: 560 + Math.floor(k / 12) * 100 }))
  // # bar pieces: 10 blocks or 60 slivers, each flying from its spot on the bar down onto its car
  const pieces = (n: number, cars: { x: number; y: number }[], drop: number, w: number, h: number) => Array.from({ length: n }, (_, k) => {
    const x0 = BAR.x + (k + 0.5) * (BAR.w / n), y0 = BAR.y + BAR.h / 2, d = easeInOut(clamp(drop * 1.3 - (k / n) * 0.3))
    return { x: lerp(x0, cars[k].x, d), y: lerp(y0, cars[k].y - h - 20, d), w: lerp(BAR.w / n - 6, w, d), h: lerp(BAR.h, h, d) }
  })
  const fewP = pieces(10, fewCars, few, 90, 50), manyP = pieces(60, manyCars, many, 24, 18)
  return (
    <g>
      <TDefs />
      <Drafting />
      <Factory x={330} y={900} s={0.42} sign="FACTORY" o={on(f, t.factory47 - 4, 8)} />
      <Person f={f} who="hero" beats={[[0, 'think', 'thinking'], [t.why46, 'scratchHead', 'thinking'], [t.example46, 'explain', 'smiling'], [t.million48, 'shock', 'shocked'], [t.two49, 'thumbsUp', 'smiling'], [t.shared50, 'present', 'smiling']]} x={240} y={1060} s={0.6} o={1 - on(f, t.factory47 - 6, 8)} />
      {/* the cost bar, whole */}
      <g opacity={on(f, t.billion47 - 2, 8) * (1 - few) + back}>
        <rect x={BAR.x} y={BAR.y} width={BAR.w * on(f, t.billion47 - 2, 14)} height={BAR.h} rx={14} fill="url(#tz-gold)" />
        <text x={BAR.x + BAR.w / 2} y={BAR.y + 54} textAnchor="middle" fill={T.ink} style={{ font: '400 56px "Bebas Neue"', letterSpacing: 3 }}>FACTORY COST: $1 BILLION</text>
      </g>
      <Tag x={1210} y={230} text="MADE-UP EXAMPLE" size={38} bg={T.inkSoft} o={on(f, t.billion47, 8) * (1 - on(f, t.thousand48, 8))} />
      {/* 1,000 cars: big blocks */}
      {few > 0.01 && many < 0.99 && <g opacity={1 - many}>
        {fewCars.map((p, k) => <Car key={k} kind="small" x={p.x} y={p.y} s={0.4} color="url(#tz-white)" o={on(f, t.thousand48 - 4 + k, 6)} />)}
        {fewP.map((p, k) => <rect key={k} x={p.x - p.w / 2} y={p.y} width={p.w} height={p.h} rx={8} fill="url(#tz-gold)" />)}
        <Tag x={1210} y={230} text="1,000 CARS" size={50} bg={T.ink} o={on(f, t.cars48, 8)} />
        <Tag x={1210} y={380} text="$1,000,000 EACH" size={54} bg={T.red} o={on(f, t.million48 - 2, 8)} />
      </g>}
      {/* 500,000 cars: thin slivers */}
      {many > 0.01 && <g opacity={1 - back * 0.1}>
        {manyCars.map((p, k) => <Car key={k} kind="small" x={p.x} y={p.y} s={0.17} color="url(#tz-white)" o={on(f, t.five49 - 4 + k * 0.3, 4)} />)}
        {manyP.map((p, k) => <rect key={k} x={p.x - p.w / 2} y={p.y} width={p.w} height={p.h} rx={4} fill="url(#tz-gold)" />)}
        <Tag x={1210} y={230} text="500,000 CARS" size={50} bg={T.ink} o={on(f, t.cars49, 8) * (1 - back)} />
        <Tag x={1210} y={490} text="$2,000 EACH" size={54} bg={T.green} o={on(f, t.two49 - 2, 8)} />
      </g>}
      <Tick x={1700} y={180} r={50} p={span(f, t.cost50, t.cost50 + 14)} />
      <Tag x={1210} y={230} text="SAME COST, SHARED BY MORE CARS" size={46} bg={T.blue} o={on(f, t.shared50 - 2, 8)} />
      <Headline f={f} lines={[[t.why46, 'WHY BIG NUMBERS = CHEAPER', T.ink, 96]]} />
      <Mark f={f} at={(EXTRA['tz-scale'] ?? []).map(c)} />
      <TGrain />
    </g>
  )
}
const clamp = (x: number) => Math.max(0, Math.min(1, x))

export const TZ_SCALE = makePiece('tz-scale', 'Why huge numbers make a car cheaper (made-up example): a factory on the drafting sheet with its cost as a long gold bar, FACTORY COST $1 BILLION; the bar breaks into 10 thick gold blocks that drop onto 10 cars (1,000 CARS, $1,000,000 EACH), then shatters into 60 thin slivers over a big car park (500,000 CARS, $2,000 EACH); the bar re-forms with a tick: same cost, shared by more cars', {
  mood: 'light', Component: Scale, beats: [...Object.values(K), ...(EXTRA['tz-scale'] ?? [])],
  sfx: [['s47:billion', 'ding', 0.08], ['s48:thousand', 'thud', 0.1], ['s49:five', 'swish', 0.1], ['s50:cost', 'chime', 0.08]] })
