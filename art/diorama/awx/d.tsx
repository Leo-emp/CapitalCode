// ============================================================
// AWX part d — AI water redraw, s66–s83.
// awr-loop (s66–s73): last step: can they cool chips without using up drinking water? step 5: they can, but saving
//   water usually costs more electricity; closed loop: liquid flows right over the chips, carries heat to a chiller,
//   cools, comes back — same water round and round, none evaporates; Microsoft designing this way since Aug 2024: each
//   one avoids >125M litres a year ≈ 33M gallons ≈ what 1,100 Americans use at home in a year; catch: chillers need
//   power, Microsoft's yearly energy use goes up a little; more electricity can mean more water at the power plant
//   unless that power comes from wind or solar.
// awr-other (s74–s77): another fix: water nobody drinks — some Google sites run on treated wastewater or non-drinkable
//   water; in 2024 that covered a little over a fifth of what Google's data centers took in; simplest fix: choose the
//   place — where water is plentiful or the air is cool enough to do most of the work; every choice trades water,
//   electricity or money; the company makes the choice, but the town shares the water.
// awr-end (s78–s83): so how does AI use our drinking water? your question makes chips hot, water carries the heat away,
//   much floats off as vapor; often drinking-clean, from a local supply, and a power plant somewhere uses even more; for
//   Lena a whole day is just under two tablespoons; for The Dalles one company's data centers used 29% of the city's
//   water; next time an answer pops up in a few seconds, remember those few drops — they came out of somebody's tap.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, P, pop, on, rr, WGrade, Grad, Flash, Coin, Bill, Sparkle, Confetti,
  Calendar, Board, Lamp, Window, Phone, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, clamp01,
} from '../bbw/kit'
import { Tag } from '../msx/a'
import { Drop, Puff, DC, CoolTower, WAT, WAT2 } from './a'

const q_ = (c: (k: string) => number, K: Record<string, string>) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<string, number>

// ------------------------------------------------------------ awr-loop (s66–s73)
const KL = {
  s66: 's66', leads: 's66:leads', last: 's66:last', step: 's66:step', cool: 's66:cool', chips: 's66:chips', without: 's66:without', drinking: 's66:drinking', water: 's66:water',
  s67: 's67', five: 's67:five', can: 's67:can', catch: 's67:catch', saving: 's67:saving', usually: 's67:usually', costs: 's67:costs', electricity: 's67:electricity',
  s68: 's68', instead: 's68:instead', letting: 's68:letting', evaporate: 's68:evaporate', building: 's68:building', closed: 's68:closed', loop: 's68:loop',
  s69: 's69', liquid: 's69:liquid', over: 's69:over', carries: 's69:carries', chiller: 's69:chiller', cools: 's69:cools', comes: 's69:comes', same: 's69:same', round: 's69:round', none: 's69:none',
  s70: 's70', says70: 's70:says', will70: 's70:will', microsoft: 's70:microsoft', designing: 's70:designing', august: 's70:august', avoid: 's70:avoid', million: 's70:million', liters: 's70:liters', year: 's70:year',
  s71: 's71', million71: 's71:million', gallons: 's71:gallons', roughly: 's71:roughly', americans: 's71:americans', home: 's71:home', whole: 's71:whole',
  s72: 's72', catch72: 's72:catch', chillers: 's72:chillers', power: 's72:power', yearly: 's72:yearly', energy: 's72:energy', goes: 's72:goes', little: 's72:little',
  s73: 's73', more: 's73:more', electricity73: 's73:electricity', mean: 's73:mean', plant: 's73:plant', unless: 's73:unless', wind: 's73:wind', solar: 's73:solar',
}
const Loop: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KL)
  const shot = cut(f, [[0, 'scale'], [q.s68 - 4, 'closed'], [q.s70 - 4, 'msft'], [q.s72 - 4, 'catch'], [q.s73 - 4, 'grid']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'scale' && (() => {
        // # STEP 5: a balance — WATER SAVED on one pan lifts as ELECTRICITY (bolts) piles on the other: THEY CAN — BUT THERE'S A CATCH
        const tip = on(f, q.costs, 20)
        return <g>
          <rect width={W} height={H} fill="#F4F8FC" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8D0D8" />
          <Board x={960} y={90} w={820} h={100} c={C.navy}><text x={0} y={32} textAnchor="middle" style={BB(44)} fill={C.gold}>STEP 5 · WHAT CAN BE DONE</text></Board>
          <g transform="translate(960 560)"><path d="M0 -40 V380 M-160 380 H160" stroke={INK} strokeWidth={12} /><g transform={`rotate(${lerp(0, 10, tip)})`}><path d="M-420 -40 H420" stroke={INK} strokeWidth={10} /><g transform="translate(-420 0)"><path d="M-130 60 H130 L90 120 H-90 Z" fill="#E8F4FF" stroke={INK} strokeWidth={5} />{Array.from({ length: 4 }, (_, k) => <Drop key={k} x={-60 + k * 40} y={40} s={0.7} />)}<Tag x={0} y={190} t="WATER SAVED" s={0.5} fill="#BDE6FF" /></g><g transform="translate(420 0)"><path d="M-130 60 H130 L90 120 H-90 Z" fill="#FFF4C8" stroke={INK} strokeWidth={5} />{Array.from({ length: Math.round(tip * 5) }, (_, k) => <path key={k} d={`M${-70 + k * 35} 10 l-10 24 h16 l-10 24`} stroke="#E8B820" strokeWidth={7} fill="none" />)}<Tag x={0} y={190} t="MORE ELECTRICITY" s={0.5} fill="#FFE88A" /></g></g></g>
          <Tag x={960} y={250} t={f >= q.s67 ? "THEY CAN — BUT THERE'S A CATCH" : 'CAN THEY COOL CHIPS WITHOUT USING UP DRINKING WATER?'} s={0.6} fill={C.paper} o={on(f, f >= q.s67 ? q.can : q.cool, 8)} />
        </g>
      })()}
      {shot === 'closed' && (() => {
        // # a sealed pipe loop: cold plates on chips → chiller → back; dots circle forever; NO VAPOR stamp
        const pts = [[420, 760], [420, 340], [1500, 340], [1500, 760]]
        return <g>
          <rect width={W} height={H} fill="#1E2430" />
          <path d="M420 760 V340 H1500 V760 Z" stroke="#5A6A8A" strokeWidth={46} fill="none" strokeLinejoin="round" />
          {Array.from({ length: 26 }, (_, k) => { const t = ((f / 140) + k / 26) % 1; const seg = Math.floor(t * 4); const u = t * 4 - seg; const a = pts[seg], b = pts[(seg + 1) % 4]; const hot = seg === 1 || (seg === 2 && u < 0.6); return <circle key={k} cx={lerp(a[0], b[0], u)} cy={lerp(a[1], b[1], u)} r={14} fill={hot ? '#E86A4A' : WAT} opacity={0.4 + 0.6 * on(f, q.liquid, 8)} /> })}
          <g transform="translate(420 840)"><rect x={-200} y={-60} width={400} height={180} fill="#2A3444" stroke="#5AE0C8" strokeWidth={5} />{Array.from({ length: 4 }, (_, k) => <rect key={k} x={-170 + k * 90} y={-30} width={70} height={70} rx={6} fill="#4A5468" stroke="#9AF0E0" strokeWidth={3} />)}<text y={100} textAnchor="middle" style={BB(32)} fill="#FFFFFF">CHIPS</text></g>
          <g transform="translate(1500 840)" opacity={0.4 + 0.6 * on(f, q.chiller, 8)}><rect x={-180} y={-60} width={360} height={180} rx={14} fill="#BDE6FF" stroke={INK} strokeWidth={5} />{Array.from({ length: 5 }, (_, k) => <path key={k} d={`M${-140 + k * 70} -40 V100`} stroke="#5AA8E8" strokeWidth={8} />)}<text y={100} textAnchor="middle" style={BB(32)} fill={INK}>CHILLER</text></g>
          <g transform={`translate(960 560) rotate(-8) scale(${pop(f, q.none)})`}><rect x={-260} y={-60} width={520} height={120} rx={12} fill="none" stroke="#5AE08A" strokeWidth={10} /><text y={24} textAnchor="middle" style={BB(60)} fill="#5AE08A">NONE EVAPORATES</text></g>
          <Tag x={960} y={100} t="A CLOSED LOOP — THE SAME WATER, ROUND AND ROUND" s={0.6} fill={C.paper} o={on(f, q.closed, 8)} />
        </g>
      })()}
      {shot === 'msft' && (() => {
        // # Microsoft, Aug 2024: each new data center avoids 125M+ litres a year — tanker trucks that never need to come; ≈ 1,100
        //   Americans' home water for a year (rows of people)
        const s71 = f >= q.s71
        return <g>
          <Grad id="awm-sky" top="#BDE0F8" bottom="#F4FAFF" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8B0A0" />
          <Calendar x={200} y={180} top="AUGUST" big="2024" c={C.red} s={0.7} />
          <DC x={620} y={FL} s={0.7} f={f} label="MICROSOFT · NEW DESIGN" />
          {!s71 && <g><Board x={1360} y={300} w={720} h={200} c="#0A1E2A"><text x={0} y={-30} textAnchor="middle" style={BB(34)} fill="#9AF0E0">EACH ONE AVOIDS MORE THAN</text><text x={0} y={60} textAnchor="middle" style={BB(76)} fill={C.gold}>{Math.round(lerp(40, 125, span(f, q.avoid, q.liters + 10)))}M LITRES / YEAR</text></Board>{Array.from({ length: 3 }, (_, k) => <g key={k} transform={`translate(${1100 + k * 260} 800)`} opacity={0.35 + 0.65 * on(f, q.avoid + k * 6, 8)}><rect x={-110} y={-70} width={220} height={100} rx={40} fill="#E8F4FF" stroke={INK} strokeWidth={5} /><circle cx={-60} cy={40} r={26} fill={INK} /><circle cx={60} cy={40} r={26} fill={INK} /><path d="M-160 -120 L160 120" stroke={C.red} strokeWidth={12} /></g>)}</g>}
          {s71 && <g>{Array.from({ length: 110 }, (_, k) => k < Math.round((0.3 + 0.7 * on(f, q.americans, 30)) * 110) ? <circle key={k} cx={1060 + (k % 11) * 70} cy={260 + Math.floor(k / 11) * 62} r={18} fill={MINI_C[k % 8]} stroke={INK} strokeWidth={2} /> : null)}<Tag x={1410} y={940} t="≈ 33M GALLONS ≈ 1,100 AMERICANS' HOME WATER FOR A YEAR" s={0.45} fill={C.paper} o={on(f, q.roughly, 8)} /></g>}
        </g>
      })()}
      {shot === 'catch' && (() => {
        // # the chiller plugs in; a yearly energy meter ticks up a little
        const t = on(f, q.goes, 20)
        return <g>
          <rect width={W} height={H} fill="#FFF8F0" />
          <g transform="translate(560 560)"><rect x={-240} y={-160} width={480} height={320} rx={20} fill="#BDE6FF" stroke={INK} strokeWidth={6} /><text y={0} textAnchor="middle" style={BB(56)} fill={INK}>CHILLERS</text><path d="M240 60 Q400 60 400 200 H520" stroke={INK} strokeWidth={10} fill="none" /><rect x={520} y={170} width={60} height={60} fill="#9AA4B0" stroke={INK} strokeWidth={5} /></g>
          <g transform="translate(1400 560)"><path d="M-260 0 A260 260 0 0 1 260 0" stroke="#E0E0E8" strokeWidth={50} fill="none" /><path d="M0 0 L0 -220" stroke={C.red} strokeWidth={12} transform={`rotate(${lerp(-10, 12, t)})`} /><circle r={26} fill={INK} /><text y={90} textAnchor="middle" style={BB(40)} fill={INK}>YEARLY ENERGY USE</text></g>
          <Tag x={1400} y={260} t="GOES UP A LITTLE" s={0.65} fill="#FFE88A" o={on(f, q.goes, 8)} />
          <Tag x={960} y={100} t="THE CATCH: CHILLERS NEED POWER" s={0.75} fill={C.paper} o={on(f, q.chillers, 8)} />
        </g>
      })()}
      {shot === 'grid' && (() => {
        // # the power line runs back to a steaming plant (more water) — unless windmills and solar panels take over
        const green = on(f, q.wind, 20)
        return <g>
          <Grad id="awgr-sky" top="#9AC8E8" bottom="#F0F8E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#9AB880" />
          <g opacity={1 - green * 0.7}><CoolTower x={360} y={FL} s={0.7} f={f} /><Tag x={360} y={260} t="MORE WATER AT THE POWER PLANT" s={0.5} fill="#FFD0C8" o={on(f, q.plant, 8)} /></g>
          <g opacity={green}>{[1100, 1340].map((x, k) => <g key={x} transform={`translate(${x} ${FL})`}><path d="M0 0 V-420" stroke="#E8E8F0" strokeWidth={16} /><g transform={`translate(0 -420) rotate(${f * 4 + k * 40})`}>{[0, 120, 240].map((a) => <path key={a} d="M0 0 L0 -160" stroke="#FFFFFF" strokeWidth={16} strokeLinecap="round" transform={`rotate(${a})`} />)}</g></g>)}{Array.from({ length: 3 }, (_, k) => <path key={k} d={`M${1520 + k * 120} ${FL - 20} l40 -80 h100 l-40 80 Z`} fill="#2A4A8A" stroke={INK} strokeWidth={4} opacity={on(f, q.solar, 8)} />)}<Tag x={1400} y={200} t="UNLESS IT'S WIND OR SOLAR" s={0.6} fill="#B8F0A0" /></g>
          <DC x={760} y={FL} s={0.4} f={f} label="" />
          <Tag x={960} y={90} t="MORE ELECTRICITY CAN MEAN MORE WATER" s={0.65} fill={C.paper} o={on(f, q.mean, 8)} />
        </g>
      })()}
      <WGrade id="awlp" tint="#7AC0FF" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s67} /><Flash f={f} at={q.s68 - 4} /><Flash f={f} at={q.s70 - 4} /><Flash f={f} at={q.s71} /><Flash f={f} at={q.s72 - 4} /><Flash f={f} at={q.s73 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ awr-other (s74–s77)
const KO = {
  s74: 's74', another: 's74:another', fix: 's74:fix', nobody: 's74:nobody', drinks: 's74:drinks', sites: 's74:sites', treated: 's74:treated', wastewater: 's74:wastewater', clean: 's74:clean', drink: 's74:drink',
  s75: 's75', covered: 's75:covered', little: 's75:little', fifth: 's75:fifth', took: 's75:took',
  s76: 's76', simplest: 's76:simplest', choosing: 's76:choosing', place: 's76:place', plentiful: 's76:plentiful', air: 's76:air', cool: 's76:cool', work: 's76:work',
  s77: 's77', every: 's77:every', choice: 's77:choice', trades: 's77:trades', water: 's77:water', electricity: 's77:electricity', money: 's77:money', company: 's77:company', town: 's77:town', shares: 's77:shares', water2: 's77:water#2',
}
const Other: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KO)
  const shot = cut(f, [[0, 'waste'], [q.s75 - 4, 'fifth'], [q.s76 - 4, 'place'], [q.s77 - 4, 'trade']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'waste' && (() => {
        // # a treatment plant (round settling tanks) pipes greyish water into the data center; a glass with NOT FOR DRINKING
        return <g>
          <Grad id="awo-sky" top="#BDE0F8" bottom="#F4FAFF" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8B0A0" />
          {[300, 620].map((x, k) => <g key={x} transform={`translate(${x} ${FL - 60})`}><ellipse rx={140} ry={50} fill="#8A9A8A" stroke={INK} strokeWidth={5} /><ellipse rx={110} ry={36} fill="#A8B8A0" /><path d="M-100 0 L100 0" stroke={INK} strokeWidth={4} transform={`rotate(${f * 2 + k * 40})`} /></g>)}
          <Tag x={460} y={700} t="TREATED WASTEWATER" s={0.55} fill={C.paper} o={on(f, q.treated, 8)} />
          <path d="M760 880 H1240" stroke="#8A9A8A" strokeWidth={30} strokeDasharray="30 16" strokeDashoffset={-f * 3} />
          <DC x={1500} y={FL} s={0.6} f={f} label="GOOGLE SITE" />
          <g transform="translate(1000 420)" opacity={on(f, q.clean, 8)}><path d="M-70 -100 L-50 100 H50 L70 -100 Z" fill="#E8ECE0" stroke={INK} strokeWidth={5} /><rect x={-50} y={0} width={100} height={100} fill="#A8B0A0" /><path d="M-90 -120 L90 120" stroke={C.red} strokeWidth={12} /><Tag x={0} y={-170} t="NOT CLEAN ENOUGH TO DRINK" s={0.5} fill="#FFD0C8" /></g>
          <Tag x={960} y={90} t="ANOTHER FIX: USE WATER NOBODY DRINKS" s={0.7} fill={C.paper} o={on(f, q.nobody, 8)} />
        </g>
      })()}
      {shot === 'fifth' && (() => {
        // # 2024: a tank divided in 5; a little over one fifth fills grey-green (non-drinking)
        const t = 0.3 + 0.7 * on(f, q.fifth, 24)
        return <g>
          <rect width={W} height={H} fill="#F4F8FC" />
          <Calendar x={200} y={180} top="IN" big="2024" c={C.red} s={0.7} />
          <g transform="translate(960 560)"><rect x={-700} y={-120} width={1400} height={240} rx={20} fill={WAT} opacity={0.6} stroke={INK} strokeWidth={6} /><rect x={-700} y={-120} width={1400 * 0.22 * t} height={240} rx={20} fill="#8AA890" />{[1, 2, 3, 4].map((k) => <path key={k} d={`M${-700 + k * 280} -120 V120`} stroke={INK} strokeWidth={4} strokeDasharray="12 10" />)}<text x={-700 + 1400 * 0.11} y={20} textAnchor="middle" style={BB(46)} fill="#FFFFFF" opacity={t}>~⅕+</text></g>
          <Tag x={960} y={300} t="A LITTLE OVER A FIFTH OF WHAT GOOGLE'S DATA CENTERS TOOK IN" s={0.5} fill={C.paper} o={on(f, q.covered, 8)} />
        </g>
      })()}
      {shot === 'place' && (() => {
        // # a map pin hovers over a choice: RIVER-RICH north (plentiful) or COOL-AIR mountains (snowflakes) instead of a desert
        return <g>
          <rect width={W} height={H} fill="#EEF4FA" />
          {[['WATER IS PLENTIFUL', 400, '#9AC8E8', q.plentiful], ['THE AIR IS COOL', 960, '#D8E8F4', q.air], ['DRY DESERT', 1520, '#E8C898', q.choosing]].map(([t, x, col, at], k) => <g key={t as string} transform={`translate(${x} 620)`}><rect x={-240} y={-260} width={480} height={520} rx={24} fill={col as string} stroke={INK} strokeWidth={6} />{k === 0 && <path d="M-200 100 Q-100 40 0 100 T200 100" stroke={WAT2} strokeWidth={30} fill="none" />}{k === 1 && Array.from({ length: 6 }, (_, j) => <text key={j} x={-160 + (j % 3) * 160} y={-60 + Math.floor(j / 3) * 160 + ((f + j * 20) % 60)} textAnchor="middle" style={BB(60)} fill="#FFFFFF">✱</text>)}{k === 2 && <circle cx={120} cy={-150} r={60} fill="#FFE14A" />}<text y={220} textAnchor="middle" style={BB(36)} fill={INK}>{t as string}</text>{k < 2 && <g transform={`translate(0 -300) scale(${pop(f, at as number)})`}><path d="M0 0 C-40 -60 -40 -100 0 -120 C40 -100 40 -60 0 0 Z" fill="#5AC88A" stroke={INK} strokeWidth={5} /></g>}{k === 2 && <path d="M-200 -220 L200 220" stroke={C.red} strokeWidth={12} opacity={on(f, q.plentiful, 8)} />}</g>)}
          <Tag x={960} y={100} t="THE SIMPLEST FIX: CHOOSE THE PLACE" s={0.75} fill={C.paper} o={on(f, q.simplest, 8)} />
        </g>
      })()}
      {shot === 'trade' && (() => {
        // # a three-way dial WATER · ELECTRICITY · MONEY; the company turns it — townspeople hold the shared pipe
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B8A0" />
          <g transform="translate(700 520)"><circle r={260} fill="#FFFFFF" stroke={INK} strokeWidth={8} />{[['WATER', -90, WAT], ['ELECTRICITY', 30, '#E8C84A'], ['MONEY', 150, '#9ACF8A']].map(([t, a, col], k) => <g key={t as string} opacity={on(f, [q.water, q.electricity, q.money][k], 8)}><circle cx={200 * Math.cos((a as number) * Math.PI / 180)} cy={200 * Math.sin((a as number) * Math.PI / 180)} r={50} fill={col as string} stroke={INK} strokeWidth={4} /><text x={330 * Math.cos((a as number) * Math.PI / 180)} y={330 * Math.sin((a as number) * Math.PI / 180) + 14} textAnchor="middle" style={BB(36)} fill={INK}>{t as string}</text></g>)}<path d="M0 0 L0 -180" stroke={C.red} strokeWidth={14} transform={`rotate(${Math.sin(f / 20) * 120})`} /><circle r={24} fill={INK} /></g>
          <Cast who="lawyer" pose={act(f, [[q.s77, 'point', 'neutral'], [q.company, 'present', 'neutral']])} at={P(300, FL + 80, 0.6)} f={f} seed={4} />
          <path d="M1200 800 H1900" stroke="#5A6A7A" strokeWidth={36} />
          {Array.from({ length: 5 }, (_, k) => <Mini key={k} x={1260 + k * 130} y={FL + 40} s={3} c={MINI_C[k + 2]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} o={0.4 + 0.6 * on(f, q.town + k * 2, 6)} />)}
          <Tag x={1550} y={600} t="BUT THE TOWN SHARES THE WATER" s={0.6} fill="#BDE6FF" o={on(f, q.town, 8)} />
          <Tag x={960} y={90} t="EVERY CHOICE TRADES SOMETHING" s={0.75} fill={C.paper} o={on(f, q.choice, 8)} />
        </g>
      })()}
      <WGrade id="awot" tint="#7AC0FF" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s75 - 4} /><Flash f={f} at={q.s76 - 4} /><Flash f={f} at={q.s77 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ awr-end (s78–s83)
const KE = {
  s78: 's78', how: 's78:how', ai: 's78:ai', drinking: 's78:drinking', water: 's78:water',
  s79: 's79', question: 's79:question', chips: 's79:chips', hot: 's79:hot', carries: 's79:carries', heat: 's79:heat', floats: 's79:floats', vapor: 's79:vapor',
  s80: 's80', often: 's80:often', clean: 's80:clean', drink: 's80:drink', local: 's80:local', supply: 's80:supply', power: 's80:power', plant: 's80:plant', more: 's80:more', electricity: 's80:electricity',
  s81: 's81', lena: 's81:lena', whole: 's81:whole', questions: 's81:questions', under: 's81:under', tablespoons: 's81:tablespoons',
  s82: 's82', town: 's82:town', dalles: 's82:dalles', company: "s82:company's", used: 's82:used', percent: 's82:percent', water82: 's82:water',
  s83: 's83', next: 's83:next', time: 's83:time', answer: 's83:answer', pops: 's83:pops', remember: 's83:remember', drops: 's83:drops', came: 's83:came', somebody: "s83:somebody's", tap: 's83:tap',
}
const End: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KE)
  const shot = cut(f, [[0, 'chain'], [q.s80 - 4, 'source'], [q.s81 - 4, 'two'], [q.s83 - 4, 'tap']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'chain' && (() => {
        // # a left-to-right chain: phone question → hot chip → water carries heat → vapor cloud
        const items = [['YOUR QUESTION', q.question], ['HOT CHIPS', q.hot], ['WATER CARRIES THE HEAT', q.carries], ['FLOATS OFF AS VAPOR', q.floats]] as [string, number][]
        return <g>
          <rect width={W} height={H} fill="#EEF4FA" />
          {items.map(([t, at], k) => <g key={t} transform={`translate(${260 + k * 470} 560)`} opacity={0.3 + 0.7 * on(f, at, 8)}><circle r={160} fill="#FFFFFF" stroke={INK} strokeWidth={6} />{k === 0 && <rect x={-50} y={-90} width={100} height={180} rx={16} fill="#2A2E3A" />}{k === 1 && <rect x={-70} y={-70} width={140} height={140} rx={10} fill="#E86A4A" stroke={INK} strokeWidth={5} />}{k === 2 && <Drop x={0} y={10} s={2.6} />}{k === 3 && <Puff x={-10} y={0} s={2} />}<text y={220} textAnchor="middle" style={BB(34)} fill={INK}>{t}</text>{k < 3 && <path d="M170 0 H290" stroke={INK} strokeWidth={10} />}</g>)}
          <Tag x={960} y={100} t="SO HOW DOES AI USE OUR DRINKING WATER?" s={0.7} fill={C.paper} o={on(f, q.how, 8)} />
        </g>
      })()}
      {shot === 'source' && (() => {
        // # a clean-water glass from the LOCAL SUPPLY on one side; a power plant using EVEN MORE on the other
        return <g>
          <Grad id="awes-sky" top="#BDE0F8" bottom="#F4FAFF" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#9AB880" />
          <g transform="translate(520 640)"><path d="M-120 -200 L-90 200 H90 L120 -200 Z" fill="#E8F4FF" opacity={0.7} stroke={INK} strokeWidth={6} /><rect x={-92} y={0} width={184} height={200} fill={WAT} opacity={0.8} /><Tag x={0} y={-280} t="CLEAN ENOUGH TO DRINK · LOCAL SUPPLY" s={0.5} fill="#BDE6FF" o={on(f, q.clean, 8)} /></g>
          <g opacity={on(f, q.power, 8)}><CoolTower x={1400} y={FL} s={0.75} f={f} /><Tag x={1400} y={260} t="A POWER PLANT USES EVEN MORE" s={0.55} fill="#FFE8A8" /></g>
        </g>
      })()}
      {shot === 'two' && (() => {
        // # two scales of the same story: LENA'S DAY — under two tablespoons; THE DALLES — 29% of the city's water
        const s82 = f >= q.s82
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B8A0" />
          <g opacity={s82 ? 0.45 : 1}><Cast who="bbSara" pose={act(f, [[q.s81, 'phone', 'smiling']])} at={P(360, FL + 80, 0.7)} f={f} seed={3} /><g transform="translate(560 560)"><ellipse rx={80} ry={52} fill="#E8ECF2" stroke={INK} strokeWidth={5} /><ellipse cx={0} cy={6} rx={68} ry={40} fill={WAT} /><rect x={60} y={-12} width={200} height={24} rx={12} fill="#B8C0CC" stroke={INK} strokeWidth={4} /></g><Tag x={480} y={240} t="LENA: A WHOLE DAY = UNDER 2 TABLESPOONS" s={0.5} fill={C.paper} o={on(f, q.lena, 8)} /></g>
          <g opacity={s82 ? 1 : 0.3}><g transform="translate(1400 560)"><circle r={240} fill="#E8F4FF" stroke={INK} strokeWidth={6} /><path d={`M0 0 L0 -240 A240 240 0 0 1 ${240 * Math.sin(0.29 * Math.PI * 2)} ${-240 * Math.cos(0.29 * Math.PI * 2)} Z`} fill={WAT2} stroke={INK} strokeWidth={5} /><text x={110} y={-70} textAnchor="middle" style={BB(66)} fill="#FFFFFF">29%</text></g><Tag x={1400} y={240} t="THE DALLES: 29% OF THE CITY'S WATER" s={0.5} fill="#FFE8A8" o={on(f, q.dalles, 8)} /></g>
        </g>
      })()}
      {shot === 'tap' && (() => {
        // # finale: you on the sofa, an answer pops on your phone — and the drops trace back along a pipe to a kitchen tap in a
        //   small house
        const t = span(f, q.remember, q.tap + 20)
        return <g>
          <Grad id="awet-sky" top="#FFC89A" bottom="#FFF0DC" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B88A5A" />
          <rect x={160} y={700} width={640} height={200} rx={40} fill="#7A9AC8" stroke={INK} strokeWidth={6} />
          <Cast who="hero" pose={act(f, [[q.s83, 'phone', 'neutral'], [q.pops, 'phone', 'smiling'], [q.remember, 'lookFar', 'neutral']])} at={P(480, FL + 60, 0.8)} f={f} />
          <path d="M620 520 Q960 300 1340 560" stroke="#5A6A7A" strokeWidth={16} fill="none" strokeDasharray="1000" strokeDashoffset={1000 - t * 1000} />
          {Array.from({ length: 5 }, (_, k) => { const u = clamp01(t * 1.2 - k * 0.05); return <Drop key={k} x={lerp(1340, 620, u) + Math.sin(k) * 10} y={lerp(560, 520, u) - Math.sin(u * Math.PI) * 220} s={0.7} o={on(f, q.drops, 8)} /> })}
          <g transform="translate(1500 940)"><rect x={-200} y={-300} width={400} height={300} fill="#F4E0C8" stroke={INK} strokeWidth={6} /><path d="M-230 -300 L0 -440 L230 -300 Z" fill="#C86A4A" stroke={INK} strokeWidth={6} /><g transform="translate(-160 -180)"><path d="M0 0 H60 Q80 0 80 20 V40" stroke="#9AA4B0" strokeWidth={20} fill="none" strokeLinecap="round" /><Drop x={80} y={70 + ((f / 2) % 40)} s={0.5} /></g><rect x={40} y={-200} width={120} height={100} fill="#BDE6FF" stroke={INK} strokeWidth={4} /></g>
          <Tag x={960} y={100} t="REMEMBER THOSE FEW DROPS" s={0.75} fill={C.paper} o={on(f, q.remember, 8)} />
          <Tag x={1500} y={460} t="THEY CAME OUT OF SOMEBODY'S TAP" s={0.55} fill="#BDE6FF" o={on(f, q.somebody, 8)} />
        </g>
      })()}
      <WGrade id="awen" tint="#7AC0FF" tintO={0.05} vig={0.34} />
      <Flash f={f} at={q.s80 - 4} /><Flash f={f} at={q.s81 - 4} /><Flash f={f} at={q.s82} /><Flash f={f} at={q.s83 - 4} />
    </g>
  )
}

export const AWX_D = [
  makePiece('awr-loop', 'Alive redraw, s66–s73: STEP 5 · WHAT CAN BE DONE — a balance where a WATER SAVED pan of drops lifts as yellow bolts pile on the MORE ELECTRICITY pan, THEY CAN — BUT THERE\'S A CATCH; a dark sealed pipe loop from CHIPS to a CHILLER with dots turning red then blue, NONE EVAPORATES, A CLOSED LOOP; AUGUST 2024 a MICROSOFT · NEW DESIGN data center beside crossed-out water trucks, EACH ONE AVOIDS MORE THAN 125M LITRES / YEAR, then 110 coloured dots ≈ 33M GALLONS ≈ 1,100 AMERICANS\' HOME WATER FOR A YEAR; a CHILLERS box plugged in while a YEARLY ENERGY USE dial ticks up a little; a steaming power-plant tower fades as windmills and solar panels rise, UNLESS IT\'S WIND OR SOLAR', {
    mood: 'light', Component: Loop, beats: Object.values(KL), sfx: [['s69:none', 'pop', 0.05], ['s73:wind', 'pop', 0.04]] }),
  makePiece('awr-other', 'Alive redraw, s74–s77: round settling tanks of TREATED WASTEWATER pipe grey-green water into a GOOGLE SITE beside a crossed-out glass NOT CLEAN ENOUGH TO DRINK, ANOTHER FIX: USE WATER NOBODY DRINKS; IN 2024 a five-part tank where a little over one fifth fills grey-green; three cards WATER IS PLENTIFUL (river) · THE AIR IS COOL (snow) · DRY DESERT (crossed out) with green pins, THE SIMPLEST FIX: CHOOSE THE PLACE; a dial WATER · ELECTRICITY · MONEY swung by a company man while five townspeople stand along a shared pipe, BUT THE TOWN SHARES THE WATER', {
    mood: 'light', Component: Other, beats: Object.values(KO), sfx: [['s75:fifth', 'pop', 0.05], ['s77:shares', 'pop', 0.05]] }),
  makePiece('awr-end', 'Alive redraw, s78–s83: a chain of four circles YOUR QUESTION → HOT CHIPS → WATER CARRIES THE HEAT → FLOATS OFF AS VAPOR; a glass CLEAN ENOUGH TO DRINK · LOCAL SUPPLY beside a steaming A POWER PLANT USES EVEN MORE; Lena with a spoon LENA: A WHOLE DAY = UNDER 2 TABLESPOONS, then a city pie THE DALLES: 29% OF THE CITY\'S WATER; you on the sofa as an answer pops, a pipe draws back across the sunset and five drops travel from a little red-roofed house\'s kitchen tap, REMEMBER THOSE FEW DROPS — THEY CAME OUT OF SOMEBODY\'S TAP', {
    mood: 'light', Component: End, beats: Object.values(KE), sfx: [['s82:percent', 'pop', 0.05], ['s83:tap', 'pop', 0.06]] }),
]
