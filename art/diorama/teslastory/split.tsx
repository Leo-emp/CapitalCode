// ---------------------------------------------------------------- s62–s67: every $100 Tesla took in during 2025
// One drawing: a long green $100 note across the sheet. On "seventy-three" it splits (73.3 / 13.5 / 13.2, to scale);
// the big part slides down onto a red car, the energy part onto a battery + solar panel, the services part onto a
// charging plug, a wrench and a used car. On "step four" the energy part glows, an arrow climbs: FASTEST GROWING IN
// 2025. Then the energy part opens into a house with a Powerwall on its wall and a giant grid battery for power firms.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { EXTRA } from './extra'
import { Arrow, BigBattery, Car, Drafting, Home, Mark, Pylon, Solar, Tag, TDefs, TGrain, T, cues, fadeIn, scene } from './kit'

const K = {
  hundred62: 's62:hundred', took62: 's62:took',
  seventythree63: 's63:seventythree', dollars63: 's63:dollars', selling63: 's63:selling', leasing63: 's63:leasing', cars63: 's63:cars',
  thirteen64: 's64:thirteen', energy64: 's64:energy', batteries64: 's64:batteries', solar64: 's64:solar',
  thirteen65: 's65:thirteen', services65: 's65:services', charging65: 's65:charging', repairs65: 's65:repairs', insurance65: 's65:insurance', used65: 's65:used',
  energy66: 's66:energy', step66: 's66:step', four66: 's66:four', fastest66: 's66:fastest', growing66: 's66:growing',
  home67: 's67:home', powerwall67: 's67:powerwall', giant67: 's67:giant', megapack67: 's67:megapack', companies67: 's67:companies', businesses67: 's67:businesses', store67: 's67:store', later67: 's67:later',
}
const N = { x: 260, y: 300, w: 1400, h: 200 }
const PARTS = [{ v: 73.3, lab: '$73 · CARS', col: T.red }, { v: 13.5, lab: '$13 · ENERGY', col: T.green }, { v: 13.2, lab: '$13 · SERVICES', col: T.blue }]

const Split: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s67') - 4
  const A = scene(f, -20, AB), Bs = fadeIn(f, AB)
  const cut = [t.seventythree63, t.thirteen64, t.thirteen65].map((a) => easeInOut(span(f, a - 2, a + 18)))
  let x0 = N.x
  const parts = PARTS.map((p, k) => { const w = N.w * p.v / 100, gx = x0; x0 += w; return { ...p, x: gx + k * 24 * on(f, t.seventythree63 - 2, 10), w, drop: cut[k] } })
  const glow = on(f, t.step66 - 2, 10)
  return (
    <g>
      <TDefs />
      {A > 0 && <g opacity={A}>
        <Drafting />
        {parts.map((p, k) => { const y = lerp(N.y, 560, p.drop), dim = k !== 1 ? glow * 0.55 : 0
          return <g key={k} opacity={on(f, t.hundred62 - 6, 8) * (1 - dim)}>
            <rect x={p.x} y={y} width={p.w} height={N.h} rx={k === 0 ? 18 : 10} fill="#BFE3C4" stroke={T.greenD} strokeWidth={5} />
            {k === 0 && <text x={p.x + 60} y={y + 130} fill={T.greenD} opacity={1 - on(f, t.seventythree63 - 2, 8)} style={{ font: '400 110px "Bebas Neue"' }}>$100 TAKEN IN, 2025</text>}
            <rect x={p.x} y={y} width={p.w} height={N.h} rx={k === 0 ? 18 : 10} fill={p.col} opacity={0.85 * p.drop} />
            <text x={p.x + p.w / 2} y={y + 124} textAnchor="middle" fill="#fff" opacity={p.drop} style={{ font: `400 ${k === 0 ? 96 : 56}px "Bebas Neue"` }}>{k === 0 ? '$73' : '$13'}</text>
            {k === 1 && glow > 0.01 && <rect x={p.x - 10} y={y - 10} width={p.w + 20} height={N.h + 20} rx={16} fill="none" stroke={T.sun} strokeWidth={8} opacity={glow} />}
          </g> })}
        {/* what each part pays for, below it */}
        <g opacity={cut[0] * (1 - glow * 0.55)}><Car kind="small" x={parts[0].x + parts[0].w / 2} y={980} s={0.9} color="url(#tz-red)" /><Tag x={parts[0].x + parts[0].w / 2} y={830} text="SELLING + LEASING CARS" size={42} bg={T.red} o={on(f, t.selling63, 8)} /></g>
        <g opacity={cut[1]}><g transform={`translate(${parts[1].x + parts[1].w / 2 - 40} 990)`}><rect x={-60} y={-110} width={120} height={110} rx={10} fill="url(#tz-cell)" /></g><Solar x={parts[1].x + parts[1].w / 2 + 70} y={990} s={0.42} /></g>
        <g opacity={cut[2] * (1 - glow * 0.55)} transform={`translate(${parts[2].x + parts[2].w / 2} 960)`}>
          <g opacity={on(f, t.charging65 - 2, 8)} transform="translate(-60 0)"><rect x={-24} y={-90} width={48} height={90} rx={10} fill={T.ink} /><path d="M0 -90 Q0 -140 40 -140" stroke={T.ink} strokeWidth={8} fill="none" /></g>
          <g opacity={on(f, t.repairs65 - 2, 8)} transform="translate(30 -20) rotate(-35)"><rect x={-10} y={-60} width={20} height={100} rx={8} fill={T.steelD} /><circle cx={0} cy={-64} r={24} fill="none" stroke={T.steelD} strokeWidth={14} /></g>
          <Tag x={0} y={-130} text="CHARGING · REPAIRS · USED CARS" size={30} bg={T.blue} o={on(f, t.services65, 8)} />
        </g>
        <g opacity={glow}>
          <Arrow x1={parts[1].x + parts[1].w / 2} y1={540} x2={parts[1].x + parts[1].w / 2} y2={300} p={on(f, t.fastest66 - 2, 12)} color={T.green} w={16} />
          <Tag x={parts[1].x + parts[1].w / 2} y={250} text="STEP 4 · FASTEST GROWING IN 2025" size={44} bg={T.green} o={on(f, t.fastest66, 8)} />
        </g>
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <rect width={1920} height={1080} fill="url(#tz-day)" /><rect y={880} width={1920} height={200} fill="url(#tz-grass)" />
        <Home x={420} y={900} s={1.6} o={on(f, t.home67 - 4, 8)} />
        <g opacity={on(f, t.powerwall67 - 2, 8)}><rect x={540} y={700} width={90} height={150} rx={18} fill="url(#tz-white)" stroke={T.steelD} strokeWidth={4} /><Tag x={585} y={640} text="POWERWALL" size={40} bg={T.ink} /></g>
        <BigBattery x={1320} y={900} s={1.25} charge={0.4 + 0.5 * on(f, t.store67, 30)} o={on(f, t.giant67 - 4, 8)} />
        <Tag x={1320} y={520} text="MEGAPACK" size={52} bg={T.green} o={on(f, t.megapack67 - 2, 8)} />
        <Pylon x={1760} y={900} s={0.9} o={on(f, t.companies67 - 2, 8)} />
        <Tag x={1320} y={620} text="FOR POWER COMPANIES + BUSINESSES" size={38} bg={T.blue} o={on(f, t.companies67, 8)} />
      </g>}
      <Headline f={f} lines={[[t.hundred62, 'EVERY $100, 2025', T.ink, 100], [t.home67, 'BATTERIES, BIG AND SMALL', T.ink, 96]]} />
      <Mark f={f} at={(EXTRA['tz-split'] ?? []).map(c)} />
      <TGrain />
    </g>
  )
}

export const TZ_SPLIT = makePiece('tz-split', "Every $100 Tesla took in during 2025: a long green $100 note on the drafting sheet splits to scale into $73 (red, drops onto a car: selling + leasing cars), $13 (green, onto a battery and a solar panel: energy) and $13 (blue, onto a charger plug and a wrench: services); the energy part glows with a climbing arrow, step 4, fastest growing in 2025; then a house with a Powerwall on its wall and a giant Megapack grid battery beside a power line tower", {
  mood: 'light', Component: Split, beats: [...Object.values(K), ...(EXTRA['tz-split'] ?? [])],
  sfx: [['s63:seventythree', 'swish', 0.1], ['s64:thirteen', 'swish', 0.08], ['s65:thirteen', 'swish', 0.08], ['s66:fastest', 'chime', 0.08], ['s67:megapack', 'thump', 0.08]] })
