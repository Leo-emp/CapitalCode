// ---------------------------------------------------------------- s68–s74: how a grid battery earns its keep
// A) s68–s72  one valley that changes through the day: a solar farm on the left, a giant battery in the middle, a
//             small town on the right, linked by power lines. Step 1 (noon): the sun is high, panels glint, power is
//             CHEAP. Step 2: glowing power dots run from the panels into the battery, its bar fills. Step 3 (evening):
//             the sky turns to dusk, the town's windows light up, power is WORTH MORE. Step 4: the dots run from the
//             battery out to the town, the bar drains; a small sun/moon wheel turns: DAY AFTER DAY.
// B) s73–s74  a row of battery cabinets counts up: ABOUT 47 GWH INSTALLED IN 2025, +49%; then a roof with solar panels
//             and a SOLARCITY · 2016 sign joins the Tesla tag.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { EXTRA } from './extra'
import { BigBattery, Drafting, Home, Mark, Pylon, PriceTag, Solar, Sun, Tag, TDefs, TGrain, T, cues, fadeIn, scene } from './kit'

const K = {
  battery68: 's68:battery', earns68: 's68:earns', step68: 's68:step',
  one69: 's69:one', sunny69: 's69:sunny', solar69: 's69:solar', power69: 's69:power', cheap69: 's69:cheap',
  two70: 's70:two', battery70: 's70:battery', soaks70: 's70:soaks',
  three71: 's71:three', evening71: 's71:evening', home71: 's71:home', switches71: 's71:switches', short71: 's71:short', worth71: 's71:worth',
  four72: 's72:four', sends72: 's72:sends', grid72: 's72:grid', fill72: 's72:fill', give72: 's72:give', day72: 's72:day',
  installed73: 's73:installed', fortyseven73: 's73:fortyseven', gigawatt73: 's73:gigawatt', half73: 's73:half', before73: 's73:before',
  sixteen74: 's74:sixteen', bought74: 's74:bought', solar74: 's74:solar', solarcity74: 's74:solarcity',
}

const Battery: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s73') - 4, B2 = c('s74') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, B2), B3 = fadeIn(f, B2)
  const dusk = on(f, t.evening71 - 4, 24)
  const charge = lerp(0.15, 0.95, easeInOut(span(f, t.soaks70 - 6, t.three71))) - 0.8 * easeInOut(span(f, t.sends72, t.give72 + 10))
  const inFlow = f > t.two70 - 4 && f < t.three71 + 6, outFlow = f > t.sends72 - 2 && f < t.day72 + 30
  const sunY = lerp(lerp(220, 170, on(f, t.sunny69 - 4, 14)), 760, dusk)
  const lit = on(f, t.switches71 - 2, 12)
  const dots = (x1: number, x2: number, y: number, k0: number) => Array.from({ length: 8 }, (_, k) => { const u = ((f / 50 + k / 8 + k0) % 1); return <circle key={k} cx={lerp(x1, x2, u)} cy={y - Math.sin(u * Math.PI) * 40} r={12} fill={T.sun} stroke="#fff" strokeWidth={3} /> })
  const n47 = Math.round(lerp(0, 47, easeInOut(span(f, t.installed73, t.gigawatt73 + 4))))
  return (
    <g>
      <TDefs />
      {A > 0 && <g opacity={A}>
        <rect width={1920} height={1080} fill="url(#tz-day)" />
        <rect width={1920} height={1080} fill="url(#tz-dusk)" opacity={dusk} />
        <Sun x={360} y={sunY} r={70} f={f} o={1 - dusk * 0.8} />
        {dusk > 0.3 && <circle cx={1660} cy={180} r={50} fill="#F3EED9" opacity={dusk} />}
        <path d="M0 700 Q480 620 960 690 T1920 680 L1920 1080 L0 1080 Z" fill={dusk > 0.5 ? '#5E4566' : '#A9C97E'} opacity={1} />
        <rect y={880} width={1920} height={200} fill={dusk > 0.5 ? '#4A3A55' : 'url(#tz-grass)'} />
        {Array.from({ length: 6 }, (_, k) => <Solar key={k} x={140 + (k % 3) * 170} y={860 + Math.floor(k / 3) * 110} s={0.62} glint={span(f, t.solar69 + k * 3, t.solar69 + 30 + k * 3)} o={on(f, t.solar69 - 8 + k, 6)} />)}
        <BigBattery x={960} y={900} s={1.0} charge={charge} o={on(f, t.battery68 - 4, 8)} />
        {[1380, 1560, 1740].map((x, k) => <Home key={x} x={x} y={900} s={0.95} lit={lit} color={['#E8C9A0', '#D7E4EA', '#F2D9D2'][k]} />)}
        <Pylon x={700} y={880} s={0.55} /><Pylon x={1230} y={880} s={0.55} />
        <path d="M590 690 Q 700 730 810 690 M1120 690 Q1230 730 1340 690" stroke="#6C7787" strokeWidth={4} fill="none" />
        {inFlow && <g opacity={on(f, t.two70 - 4, 6)}>{dots(560, 720, 640, 0)}</g>}
        {outFlow && <g opacity={on(f, t.sends72 - 2, 6)}>{dots(1220, 1560, 640, 0.3)}</g>}
        <PriceTag x={160} y={520} text="CHEAP" s={0.9} color={T.greenL} o={on(f, t.cheap69 - 2, 8) * (1 - dusk)} />
        <PriceTag x={1420} y={520} text="WORTH MORE" s={0.9} color={T.sun} o={on(f, t.worth71 - 2, 8)} />
        {[[t.one69, 'STEP 1: NOON'], [t.two70, 'STEP 2: CHARGE'], [t.three71, 'STEP 3: EVENING'], [t.four72, 'STEP 4: SEND IT BACK']].map(([at, txt], k, arr) => { const nx = k + 1 < arr.length ? (arr[k + 1][0] as number) : 9e9
          return <Tag key={k} x={960} y={330} text={txt as string} size={50} bg={k < 2 ? T.green : T.blueD} o={on(f, (at as number) - 2, 8) * (1 - on(f, nx - 4, 6))} /> })}
        <g opacity={on(f, t.day72 - 2, 10)} transform={`translate(960 470) rotate(${f * 2})`}><circle r={50} fill="none" stroke={T.ink} strokeWidth={4} strokeDasharray="10 10" /><circle cx={0} cy={-50} r={18} fill={T.sun} /><circle cx={0} cy={50} r={14} fill="#F3EED9" stroke={T.ink} strokeWidth={3} /></g>
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <Drafting />
        {Array.from({ length: 10 }, (_, k) => <BigBattery key={k} x={300 + (k % 5) * 330} y={560 + Math.floor(k / 5) * 330} s={0.5} charge={0.9} o={on(f, t.installed73 - 4 + k * 2, 6)} />)}
        <Tag x={960} y={290} text={`ABOUT ${n47} GWH INSTALLED IN 2025`} size={58} bg={T.green} o={on(f, t.installed73 - 2, 8)} />
        <Tag x={960} y={1000} text="+49% ON THE YEAR BEFORE" size={50} bg={T.blue} o={on(f, t.half73 - 2, 8)} />
      </g>}
      {B3 > 0 && <g opacity={B3}>
        <rect width={1920} height={1080} fill="url(#tz-day)" /><rect y={880} width={1920} height={200} fill="url(#tz-grass)" />
        <g transform="translate(960 900) scale(2.2)"><rect x={-130} y={-150} width={260} height={150} fill="#E8C9A0" /><path d="M-160 -146 L0 -270 L160 -146 Z" fill={T.redD} />
          {[-80, 0, 80].map((dx, k) => <g key={dx} opacity={on(f, t.solar74 - 4 + k * 3, 8)} transform={`translate(${dx * 0.8} ${-190 + Math.abs(dx) * 0.35}) skewY(${dx > 0 ? 38 : dx < 0 ? -38 : 0}) scale(0.9)`}><rect x={-30} y={-16} width={60} height={32} fill="#24467A" /><rect x={-28} y={-14} width={26} height={12} fill="#2F5E9E" /><rect x={2} y={-14} width={26} height={12} fill="#2F5E9E" /></g>)}
          <rect x={-30} y={-80} width={60} height={80} fill={T.woodD} /></g>
        <Tag x={960} y={330} text="SOLARCITY · 2016" size={60} bg={T.sunD} o={on(f, t.solarcity74 - 2, 8)} />
        <Tag x={960} y={430} text="BOUGHT BY TESLA" size={46} bg={T.red} o={on(f, t.bought74, 8)} />
      </g>}
      <Headline f={f} lines={[[t.battery68, 'HOW A BIG BATTERY EARNS', T.ink, 96], [t.installed73, '2025', T.ink, 100], [t.sixteen74, 'STEP FOUR: SOLAR', T.ink, 100]]} />
      <Mark f={f} at={(EXTRA['tz-battery'] ?? []).map(c)} />
      <TGrain />
    </g>
  )
}

export const TZ_BATTERY = makePiece('tz-battery', "How a grid battery earns its keep: one valley through the day — a solar farm, a giant battery and a small town linked by power lines; at noon the sun is high and power is CHEAP, glowing dots run from the panels into the battery and its bar fills; at dusk the town's windows light up, power is WORTH MORE, dots run from the battery to the town and the bar drains, a sun/moon wheel turns day after day; then ten battery cabinets count up to about 47 GWh installed in 2025, +49%; a house roof gains solar panels, SolarCity 2016, bought by Tesla", {
  mood: 'light', Component: Battery, beats: [...Object.values(K), ...(EXTRA['tz-battery'] ?? [])],
  sfx: [['s69:cheap', 'pop', 0.08], ['s70:soaks', 'riser', 0.06], ['s71:switches', 'click', 0.1], ['s72:sends', 'swish', 0.08], ['s73:fortyseven', 'ding', 0.08], ['s74:solarcity', 'chime', 0.08]] })
