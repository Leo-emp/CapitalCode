// ============================================================
// AWX part a — "How AI Uses Our Drinking Water" alive redraw, s1–s24.
// awr-hook (s1–s9): you type a question, the answer pops up; far away ~5 drops turn to vapor; "5 drops — nothing,
//   right?" for one question yes; but billions a day — ChatGPT alone ~2.5 billion; at Google's data centers most of it is
//   drinking-clean tap water; in one Oregon city one company's data centers used 29% of the city's water; no engineer
//   needed; road: WHY THIRSTY · WHERE FROM · ONE QUESTION · ADDS UP · WHAT CAN BE DONE.
// awr-heat (s10–s14): step 1: answers made by chips inside huge buildings (data centers); chips run on electricity,
//   nearly all of it ends up as heat; laptop warm on your lap → a building packed wall to wall; heat not carried away →
//   chips slow down, can be damaged; water = one of the most energy-efficient ways to carry heat.
// awr-tower (s15–s20): like sweat cooling skin; warm water sprayed down inside a tall cooling tower, fans pull air up;
//   some evaporates, takes heat, leaves the rest cooler; cooled water flows back to machines, loops; evaporated part is
//   gone into the sky, tower topped up with fresh water all day; difference between water borrowed and water used up.
// awr-gallons (s21–s24): Google 2024: ~99B gallons in; ~21B back as wastewater; other ~78B never came back; ~8 of every
//   10 gallons used up, mostly as vapor; where does it come from?
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, P, pop, on, rr, WGrade, Grad, Flash, Coin, Bill, Sparkle, Confetti,
  Calendar, Board, Lamp, Window, Phone, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, clamp01,
} from '../bbw/kit'
import { Tag } from '../msx/a'

const q_ = (c: (k: string) => number, K: Record<string, string>) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<string, number>

export const WAT = '#3AA8E8', WAT2 = '#1E7AC0', STEAM = '#E8F0F8'
// # a water drop
export const Drop: React.FC<{ x: number; y: number; s?: number; o?: number; col?: string }> = ({ x, y, s = 1, o = 1, col = WAT }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><path d="M0 -40 C14 -18 26 -2 26 14 A26 26 0 0 1 -26 14 C-26 -2 -14 -18 0 -40 Z" fill={col} stroke={INK} strokeWidth={4} /><ellipse cx={-9} cy={8} rx={5} ry={9} fill="#FFFFFF" opacity={0.6} /></g>
)
// # a puff of vapor drifting up
export const Puff: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><circle cx={-20} cy={0} r={26} fill={STEAM} /><circle cx={14} cy={-10} r={32} fill={STEAM} /><circle cx={40} cy={6} r={22} fill={STEAM} /></g>
)
// # a data-center building: long low box with vents and blinking LED rows
export const DC: React.FC<{ x: number; y: number; s?: number; f: number; label?: string; col?: string }> = ({ x, y, s = 1, f, label = 'DATA CENTER', col = '#D8DEE8' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-360} y={-260} width={720} height={260} fill={col} stroke={INK} strokeWidth={7} />
    {Array.from({ length: 6 }, (_, k) => <g key={k}><rect x={-320 + k * 110} y={-220} width={80} height={130} fill="#2A3444" stroke={INK} strokeWidth={3} />{Array.from({ length: 4 }, (_, j) => <circle key={j} cx={-300 + k * 110 + (j % 2) * 40} cy={-196 + Math.floor(j / 2) * 40} r={7} fill={(f / 6 + k + j) % 3 < 1 ? '#5AE08A' : '#3A6A5A'} />)}</g>)}
    {Array.from({ length: 4 }, (_, k) => <g key={k} transform={`translate(${-270 + k * 180} -290)`}><rect x={-40} y={-10} width={80} height={40} fill="#9AA4B0" stroke={INK} strokeWidth={4} /><path d={`M-20 10 L20 10`} stroke={INK} strokeWidth={4} transform={`rotate(${f * 12})`} /></g>)}
    <text y={-40} textAnchor="middle" style={BB(36)} fill={INK}>{label}</text>
  </g>
)
// # a cooling tower (hyperboloid-ish) with fans on top
export const CoolTower: React.FC<{ x: number; y: number; s?: number; f: number; steam?: number }> = ({ x, y, s = 1, f, steam = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-200 0 Q-150 -260 -170 -520 H170 Q150 -260 200 0 Z" fill="#C8CED8" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 4 }, (_, k) => <path key={k} d={`M${-180 + k * 6} ${-100 - k * 110} H${180 - k * 6}`} stroke="#A8B0BC" strokeWidth={4} />)}
    {Array.from({ length: 5 }, (_, k) => { const t = ((f / 50 + k / 5) % 1); return <Puff key={k} x={(k % 3 - 1) * 60 + Math.sin(t * 6 + k) * 30} y={-540 - t * 320} s={0.8 + t * 1.2} o={steam * (1 - t) * 0.9} /> })}
  </g>
)

// ------------------------------------------------------------ awr-hook (s1–s9)
const KH = {
  s1: 's1', type: 's1:type', question: 's1:question', chatbot: 's1:chatbot', seconds: 's1:seconds', answer: 's1:answer', pops: 's1:pops', screen: 's1:screen',
  s2: 's2', building: 's2:building', far: 's2:far', away: 's2:away', drops: 's2:drops', water: 's2:water', turned: 's2:turned', vapor: 's2:vapor', happen: 's2:happen',
  s3: 's3', thinking: "s3:you're", five: 's3:five', drops3: 's3:drops', nothing: 's3:nothing', right: 's3:right',
  s4: 's4', one: 's4:one', question4: 's4:question', right4: 's4:right',
  s5: 's5', answers: 's5:answers', billions: 's5:billions', day: 's5:day', chatgpt: 's5:chatgpt', alone: 's5:alone', gets: 's5:gets', billion: 's5:billion',
  s6: 's6', seawater: 's6:seawater', google: "s6:google's", most: 's6:most', clean: 's6:clean', drink: 's6:drink', tap: 's6:tap',
  s7: 's7', small: 's7:small', city: 's7:city', oregon: 's7:oregon', single: 's7:single', used: 's7:used', percent: 's7:percent', water7: 's7:water',
  s8: 's8', engineer: 's8:engineer', understand: 's8:understand', works: 's8:works', okay: 's8:okay',
  s9: 's9', why9: 's9:why', computer9: 's9:computer', really9: 's9:really', how9: 's9:how', step: 's9:step', thirsty: 's9:thirsty', comes: 's9:comes', much: 's9:much', adds: 's9:adds', done: 's9:done',
}
const Hook: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KH)
  const shot = cut(f, [[0, 'phone'], [q.s2 - 4, 'far'], [q.s3 - 4, 'shrug'], [q.s5 - 4, 'billions'], [q.s6 - 4, 'tap'], [q.s7 - 4, 'city'], [q.s8 - 4, 'road']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'phone' && (() => {
        // # you on a sofa typing on a phone; a typed question, then an answer bubble pops
        return <g>
          <rect width={W} height={H} fill="#F4ECE0" />
          <Window id="awh-w" x={1460} y={140} w={340} h={300} />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B88A5A" />
          <rect x={260} y={680} width={760} height={200} rx={40} fill="#7A9AC8" stroke={INK} strokeWidth={6} />
          <Cast who="hero" pose={act(f, [[0, 'phone', 'neutral'], [q.pops, 'phone', 'smiling']])} at={P(620, FL + 60, 0.82)} f={f} />
          <g transform="translate(1260 500)"><rect x={-200} y={-340} width={400} height={680} rx={40} fill="#2A2E3A" stroke={INK} strokeWidth={6} /><rect x={-176} y={-300} width={352} height={600} fill="#FFFFFF" />
            <g><rect x={-30} y={-260} width={190} height={80} rx={18} fill="#BDE6FF" /><text x={65} y={-210} textAnchor="middle" style={BB(28)} fill={INK}>{'WHY IS THE SKY BLUE?'.slice(0, Math.round(span(f, q.type, q.question + 10) * 20))}</text></g>
            <g transform={`scale(${pop(f, q.pops)})`}><rect x={-160} y={-150} width={260} height={220} rx={18} fill="#E8F4E8" />{Array.from({ length: 4 }, (_, k) => <rect key={k} x={-140} y={-120 + k * 46} width={220 - (k % 2) * 60} height={18} rx={9} fill="#9ACF8A" />)}</g></g>
          <Tag x={960} y={90} t="A FEW SECONDS LATER — THE ANSWER POPS UP" s={0.65} fill={C.paper} o={on(f, q.seconds, 8)} />
        </g>
      })()}
      {shot === 'far' && (() => {
        // # far away, a data center at dusk; five blue drops rise from its roof and puff into vapor one by one
        return <g>
          <Grad id="awf-sky" top="#F4A878" bottom="#FFE8C8" />
          <path d="M0 760 Q480 700 960 740 T1920 720 V1080 H0 Z" fill="#9AB880" />
          <DC x={960} y={900} s={1.1} f={f} />
          {Array.from({ length: 5 }, (_, k) => { const t = clamp01((f - q.drops - k * 6) / 50); return <g key={k}><Drop x={700 + k * 130} y={lerp(560, 260, t)} s={1.1} o={t < 0.7 ? 1 : 1 - (t - 0.7) / 0.3} /><Puff x={700 + k * 130} y={240 - (t - 0.7) * 120} s={1} o={t > 0.7 ? 1 : 0} /></g> })}
          <Tag x={960} y={90} t="FAR AWAY — ABOUT 5 DROPS OF WATER TURN TO VAPOR" s={0.6} fill={C.paper} o={on(f, q.far, 8)} />
        </g>
      })()}
      {shot === 'shrug' && (() => {
        // # you shrug at five tiny drops on your palm-sized card: "5 DROPS. THAT'S NOTHING, RIGHT?" → "FOR ONE QUESTION — RIGHT"
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B8A0" />
          <Cast who="hero" pose={act(f, [[q.s3, 'think', 'neutral'], [q.nothing, 'shrug', 'smiling'], [q.s4, 'thumbsUp', 'smiling']])} at={P(560, FL + 80, 0.85)} f={f} />
          <g transform="translate(1260 520)"><rect x={-340} y={-200} width={680} height={400} rx={24} fill="#FFFFFF" stroke={INK} strokeWidth={6} />{Array.from({ length: 5 }, (_, k) => <Drop key={k} x={-200 + k * 100} y={-10} s={1.3} o={on(f, q.five + k * 3, 6)} />)}<text y={140} textAnchor="middle" style={BB(56)} fill={INK}>5 DROPS</text></g>
          <Tag x={1260} y={140} t={f >= q.s4 ? 'FOR ONE QUESTION — YOU\'D BE RIGHT' : "THAT'S NOTHING… RIGHT?"} s={0.7} fill={f >= q.s4 ? '#B8F0A0' : C.paper} />
        </g>
      })()}
      {shot === 'billions' && (() => {
        // # zoom out: question bubbles swarm into a single data center like bees; counter ~2.5 BILLION A DAY (one chatbot)
        const n = span(f, q.billions, q.billion + 10)
        return <g>
          <rect width={W} height={H} fill="#1E2430" />
          <DC x={960} y={1000} s={1.1} f={f} col="#B8C0CC" />
          {Array.from({ length: 60 }, (_, k) => { const t = ((f / 60) + k / 60) % 1; const a = k * 2.4; return <rect key={k} x={960 + Math.cos(a) * 900 * (1 - t) - 20} y={700 + Math.sin(a) * 600 * (1 - t) - 300 * (1 - t) - 14} width={40} height={28} rx={8} fill="#BDE6FF" opacity={0.3 + 0.7 * n} /> })}
          <Board x={960} y={200} w={760} h={220} c="#0A1E2A"><text x={0} y={-50} textAnchor="middle" style={BB(38)} fill="#9AF0E0">CHATGPT ALONE · QUESTIONS A DAY</text><text x={0} y={70} textAnchor="middle" style={BB(110)} fill={C.gold}>≈ {(n * 2.5).toFixed(1)} BILLION</text></Board>
        </g>
      })()}
      {shot === 'tap' && (() => {
        // # not seawater (a wave crossed out) — a kitchen tap pours clean drinking water into a glass, which flows into a pipe
        //   toward the data center
        return <g>
          <rect width={W} height={H} fill="#EEF4FA" />
          <g transform="translate(420 520)" opacity={on(f, q.seawater, 8)}><path d="M-200 40 Q-100 -40 0 40 T200 40 V140 H-200 Z" fill={WAT2} stroke={INK} strokeWidth={5} /><text y={-80} textAnchor="middle" style={BB(46)} fill={INK}>SEAWATER?</text><path d="M-220 -120 L220 180" stroke={C.red} strokeWidth={16} /></g>
          <g transform="translate(1240 380)"><path d="M-160 0 H40 Q80 0 80 40 V80" stroke="#9AA4B0" strokeWidth={40} fill="none" strokeLinecap="round" /><rect x={-40} y={-60} width={40} height={60} fill="#9AA4B0" stroke={INK} strokeWidth={4} /><rect x={66} y={90 - 20} width={28} height={420 * on(f, q.clean, 16)} fill={WAT} opacity={0.8} /><path d="M-30 520 L10 820 H150 L190 520 Z" fill="#E8F4FF" opacity={0.7} stroke={INK} strokeWidth={6} /><rect x={14} y={820 - 260 * on(f, q.drink, 30)} width={132} height={260 * on(f, q.drink, 30)} fill={WAT} opacity={0.7} /></g>
          <Tag x={1240} y={140} t="MOSTLY CLEAN ENOUGH TO DRINK — STRAIGHT FROM THE TAP" s={0.55} fill="#BDE6FF" o={on(f, q.clean, 8)} />
          <Tag x={420} y={900} t="AT GOOGLE'S DATA CENTERS" s={0.55} fill={C.paper} o={on(f, q.google, 8)} />
        </g>
      })()}
      {shot === 'city' && (() => {
        // # a small river city in Oregon; its water tower drains: 29% of the tank pipes off to one company's data centers
        const p = on(f, q.used, 24)
        return <g>
          <Grad id="awc-sky" top="#9AC8E8" bottom="#E8F4FA" />
          <path d="M0 820 Q500 780 960 820 T1920 800 V880 H0 Z" fill="#4A8AC0" />
          <rect x={0} y={880} width={W} height={200} fill="#9AB880" />
          {Array.from({ length: 8 }, (_, k) => <g key={k} transform={`translate(${120 + k * 120} 880)`}><rect x={-44} y={-90} width={88} height={90} fill={['#F4E0C8', '#E8D0B0', '#F0E8D8'][k % 3]} stroke={INK} strokeWidth={4} /><path d="M-54 -90 L0 -140 L54 -90 Z" fill={['#C86A4A', '#8A5A4A'][k % 2]} stroke={INK} strokeWidth={4} /></g>)}
          <g transform="translate(560 520)"><rect x={-130} y={-140} width={260} height={220} rx={30} fill="#E8F4FF" stroke={INK} strokeWidth={6} /><rect x={-120} y={70 - 200 * (1 - 0.29 * p)} width={240} height={200 * (1 - 0.29 * p)} fill={WAT} opacity={0.8} /><path d="M-100 80 L-120 360 M100 80 L120 360" stroke={INK} strokeWidth={8} /><text y={-170} textAnchor="middle" style={BB(40)} fill={INK}>THE CITY'S WATER</text></g>
          <path d="M690 520 H1200" stroke={WAT} strokeWidth={24} strokeDasharray="30 18" strokeDashoffset={-f * 3} opacity={p} />
          <DC x={1500} y={880} s={0.7} f={f} label="ONE COMPANY" />
          <g transform={`translate(1500 360) scale(${pop(f, q.percent)})`}><circle r={110} fill={C.gold} stroke={INK} strokeWidth={6} /><text y={34} textAnchor="middle" style={BB(100)} fill={INK}>29%</text></g>
          <Tag x={960} y={80} t="ONE SMALL CITY IN OREGON" s={0.7} fill={C.paper} o={on(f, q.small, 8)} />
        </g>
      })()}
      {shot === 'road' && (() => {
        // # NO ENGINEER NEEDED then a riverside path of 5 stepping stones: WHY THIRSTY · WHERE FROM · ONE QUESTION · ADDS UP · WHAT CAN BE DONE
        const s9 = f >= q.s9
        const stops = [['WHY IT GETS THIRSTY', q.thirsty], ['WHERE THE WATER COMES FROM', q.comes], ['ONE QUESTION', q.much], ['HOW IT ADDS UP', q.adds], ['WHAT CAN BE DONE', q.done]] as [string, number][]
        return <g>
          <Grad id="awr-sky" top="#BDE0F8" bottom="#F4FAFF" />
          <rect x={0} y={640} width={W} height={440} fill={WAT} opacity={0.8} />
          {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${(k * 260 + f * 2) % 2100 - 100} ${700 + (k % 3) * 120} q40 -14 80 0`} stroke="#FFFFFF" strokeWidth={5} fill="none" opacity={0.6} />)}
          {s9 && stops.map(([t, at], k) => <g key={t} transform={`translate(${240 + k * 360} ${820 - (k % 2) * 60})`} opacity={0.55 + 0.45 * on(f, at, 8)}><ellipse rx={120} ry={40} fill="#9A9AA4" stroke={INK} strokeWidth={5} /><g transform={`translate(0 ${-150 - (k % 2) * 60}) scale(${0.85 + 0.15 * pop(f, at)})`}><rect x={-165} y={-34} width={330} height={68} rx={10} fill={C.paper} stroke={INK} strokeWidth={4} /><text y={12} textAnchor="middle" style={BB(26)} fill={INK}>{t}</text></g></g>)}
          {s9 && <Drop x={240 + clamp01(span(f, q.thirsty, q.done + 20)) * 1440} y={760 - Math.abs(Math.sin(f / 6)) * 60} s={1.2} />}
          {!s9 && <g><Cast who="hero" pose={act(f, [[q.s8, 'thumbsUp', 'smiling']])} at={P(960, 900, 0.8)} f={f} /><Tag x={960} y={160} t="NO ENGINEERING DEGREE NEEDED" s={0.8} fill="#B8F0A0" o={on(f, q.engineer, 8)} /></g>}
          {s9 && <Tag x={960} y={100} t="STEP BY STEP" s={0.8} fill={C.paper} o={on(f, q.step, 8)} />}
        </g>
      })()}
      <WGrade id="awh" tint="#7AC0FF" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s2 - 4} /><Flash f={f} at={q.s3 - 4} /><Flash f={f} at={q.s5 - 4} /><Flash f={f} at={q.s6 - 4} /><Flash f={f} at={q.s7 - 4} /><Flash f={f} at={q.s8 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ awr-heat (s10–s14)
const KHE = {
  s10: 's10', step: 's10:step', every: 's10:every', answer: 's10:answer', chips: 's10:chips', huge: 's10:huge', buildings: 's10:buildings', data: 's10:data', centers: 's10:centers',
  s11: 's11', run: 's11:run', electricity: 's11:electricity', almost: 's11:almost', ends: 's11:ends', heat: 's11:heat',
  s12: 's12', laptop: 's12:laptop', warm: 's12:warm', lap: 's12:lap', picture: 's12:picture', packed: 's12:packed', wall: 's12:wall', powerful: 's12:powerful', machines: 's12:machines',
  s13: 's13', carried: 's13:carried', chips13: 's13:chips', slow: 's13:slow', time: 's13:time', damaged: 's13:damaged',
  s14: 's14', energyefficient: 's14:energyefficient', ways: 's14:ways', carry: 's14:carry', heat14: 's14:heat', water: 's14:water',
}
const Heat: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KHE)
  const shot = cut(f, [[0, 'inside'], [q.s11 - 4, 'bolt'], [q.s12 - 4, 'laptop'], [q.s13 - 4, 'melt'], [q.s14 - 4, 'water']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'inside' && (() => {
        // # STEP 1: cutaway of a data center hall — long aisles of racks, chips blinking
        return <g>
          <rect width={W} height={H} fill="#141A26" />
          <path d="M0 360 L960 300 L1920 360 V1080 H0 Z" fill="#1E2638" />
          {Array.from({ length: 5 }, (_, r) => Array.from({ length: 7 }, (_, k) => <g key={`${r}${k}`} transform={`translate(${200 + k * 250} ${460 + r * 110}) scale(${0.6 + r * 0.12})`}><rect x={-80} y={-90} width={160} height={90} fill="#2A3444" stroke="#0A0C18" strokeWidth={3} />{Array.from({ length: 6 }, (_, j) => <circle key={j} cx={-56 + j * 22} cy={-50} r={6} fill={(f / 5 + j + k + r) % 4 < 1 ? '#5AE08A' : '#2A5A4A'} />)}</g>))}
          <Board x={960} y={100} w={900} h={110} c={C.navy}><text x={0} y={36} textAnchor="middle" style={BB(44)} fill={C.gold}>STEP 1 · CHIPS INSIDE HUGE BUILDINGS</text></Board>
          <Tag x={960} y={260} t="CALLED DATA CENTERS" s={0.65} fill={C.paper} o={on(f, q.data, 8)} />
        </g>
      })()}
      {shot === 'bolt' && (() => {
        // # a lightning bolt flows into a chip; heat waves pour out of it — "ALMOST ALL OF IT → HEAT"
        return <g>
          <rect width={W} height={H} fill="#2A1A1A" />
          <path d={`M300 300 L420 520 L360 520 L480 760`} stroke="#FFE14A" strokeWidth={24} fill="none" strokeLinejoin="round" opacity={on(f, q.electricity, 8)} />
          <g transform="translate(960 560)"><rect x={-180} y={-180} width={360} height={360} rx={20} fill="#2A3444" stroke={INK} strokeWidth={8} /><rect x={-100} y={-100} width={200} height={200} rx={10} fill={`rgb(${lerp(90, 255, on(f, q.heat, 20))},${lerp(200, 90, on(f, q.heat, 20))},120)`} />{Array.from({ length: 8 }, (_, k) => <g key={k}><rect x={-160 + k * 44} y={-220} width={16} height={40} fill="#B8B8C0" /><rect x={-160 + k * 44} y={180} width={16} height={40} fill="#B8B8C0" /></g>)}</g>
          {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${1200 + k * 100} ${700 - ((f * 3 + k * 40) % 400)} q20 -30 0 -60 q-20 -30 0 -60`} stroke="#FF7A4A" strokeWidth={8} fill="none" opacity={on(f, q.ends, 8) * 0.8} />)}
          <Tag x={960} y={100} t="ALMOST ALL THAT ELECTRICITY ENDS UP AS HEAT" s={0.65} fill="#FFD0C8" o={on(f, q.almost, 8)} />
        </g>
      })()}
      {shot === 'laptop' && (() => {
        // # you with a warm laptop on your lap (heat lines) — then the camera pulls out to a building packed wall to wall
        const big = f >= q.picture
        return <g>
          <rect width={W} height={H} fill={big ? '#1E2430' : '#F4ECE0'} />
          {!big && <g><rect x={0} y={FL} width={W} height={H - FL} fill="#B88A5A" /><rect x={500} y={700} width={720} height={180} rx={40} fill="#C87A5A" stroke={INK} strokeWidth={6} /><Cast who="hero" pose={act(f, [[q.s12, 'typeSit', 'neutral'], [q.warm, 'typeSit', 'worried']])} at={P(860, FL + 40, 0.85)} f={f} />{Array.from({ length: 4 }, (_, k) => <path key={k} d={`M${760 + k * 50} ${560 - ((f * 2 + k * 30) % 120)} q14 -20 0 -40 q-14 -20 0 -40`} stroke="#FF7A4A" strokeWidth={6} fill="none" opacity={on(f, q.warm, 8)} />)}<Tag x={960} y={120} t="A LAPTOP GETTING WARM ON YOUR LAP" s={0.7} fill={C.paper} o={on(f, q.laptop, 8)} /></g>}
          {big && <g>{Array.from({ length: 6 }, (_, r) => Array.from({ length: 12 }, (_, k) => <rect key={`${r}${k}`} x={40 + k * 156} y={120 + r * 150} width={140} height={130} fill="#2A3444" stroke="#FF7A4A" strokeWidth={2 + 3 * on(f, q.powerful, 20)} />))}{Array.from({ length: 10 }, (_, k) => <path key={k} d={`M${100 + k * 180} ${1060 - ((f * 3 + k * 50) % 300)} q20 -30 0 -60 q-20 -30 0 -60`} stroke="#FF7A4A" strokeWidth={8} fill="none" opacity={0.7} />)}<Tag x={960} y={60} t="NOW: A BUILDING PACKED WALL TO WALL" s={0.7} fill="#FFD0C8" o={on(f, q.packed, 8)} /></g>}
        </g>
      })()}
      {shot === 'melt' && (() => {
        // # a thermometer climbs into the red; a chip's speed dial drops to SLOW; then a crack: DAMAGED
        const t = span(f, q.s13, q.damaged + 10)
        return <g>
          <rect width={W} height={H} fill="#FFF0E8" />
          <g transform="translate(400 560)"><rect x={-40} y={-360} width={80} height={600} rx={40} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><circle cy={260} r={80} fill={C.red} stroke={INK} strokeWidth={6} /><rect x={-24} y={240 - 560 * t} width={48} height={560 * t} fill={C.red} /></g>
          <g transform="translate(1000 560)"><rect x={-200} y={-200} width={400} height={400} rx={20} fill="#2A3444" stroke={INK} strokeWidth={8} /><rect x={-120} y={-120} width={240} height={240} rx={10} fill="#E86A4A" />{f >= q.damaged && <path d="M-110 -100 L-20 0 L-60 40 L60 120" stroke={INK} strokeWidth={10} fill="none" />}</g>
          <g transform="translate(1560 560)"><path d="M-200 0 A200 200 0 0 1 200 0" stroke="#D8D8E0" strokeWidth={40} fill="none" /><path d="M0 0 L0 -170" stroke={INK} strokeWidth={12} transform={`rotate(${lerp(70, -70, on(f, q.slow, 20))})`} /><text y={80} textAnchor="middle" style={BB(50)} fill={INK}>SPEED</text></g>
          <Tag x={1560} y={260} t="CHIPS SLOW DOWN" s={0.6} fill="#FFD0C8" o={on(f, q.slow, 8)} />
          <Tag x={1000} y={900} t="…AND CAN BE DAMAGED" s={0.7} fill="#FFD0C8" o={on(f, q.damaged, 8)} />
          <Tag x={760} y={100} t="IF THAT HEAT ISN'T CARRIED AWAY" s={0.7} fill={C.paper} o={on(f, q.carried, 8)} />
        </g>
      })()}
      {shot === 'water' && (() => {
        // # a medal podium: WATER wins gold for carrying heat away efficiently (vs AIR / FANS)
        return <g>
          <rect width={W} height={H} fill="#EEF6FF" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8C8D8" />
          {[['AIR', 1, 260], ['WATER', 0, 420], ['FANS ONLY', 2, 180]].map(([t, rank, h], k) => <g key={t as string} transform={`translate(${560 + k * 400} ${FL})`}><rect x={-160} y={-(h as number)} width={320} height={h as number} fill={['#C8C8D0', C.gold, '#D8A880'][rank as number]} stroke={INK} strokeWidth={6} /><text y={-(h as number) + 70} textAnchor="middle" style={BB(70)} fill={INK}>{(rank as number) + 1}</text>{rank === 0 ? <g transform={`translate(0 ${-(h as number) - 120}) scale(${pop(f, q.water)})`}><Drop x={0} y={0} s={3} /></g> : null}<text y={-(h as number) - 20 - (rank === 0 ? 200 : 0)} textAnchor="middle" style={BB(46)} fill={INK} opacity={rank === 0 ? on(f, q.water, 8) : 0.6}>{t as string}</text></g>)}
          <Tag x={960} y={100} t="ONE OF THE MOST ENERGY-EFFICIENT WAYS TO CARRY HEAT AWAY" s={0.55} fill={C.paper} o={on(f, q.energyefficient, 8)} />
        </g>
      })()}
      <WGrade id="awhe" tint="#7AC0FF" tintO={0.03} vig={0.34} />
      <Flash f={f} at={q.s11 - 4} /><Flash f={f} at={q.s12 - 4} /><Flash f={f} at={q.picture} /><Flash f={f} at={q.s13 - 4} /><Flash f={f} at={q.s14 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ awr-tower (s15–s20)
const KT = {
  s15: 's15', works: 's15:works', sweat: 's15:sweat', cools: 's15:cools', skin: 's15:skin',
  s16: 's16', warm: 's16:warm', carrying: 's16:carrying', sprayed: 's16:sprayed', inside: 's16:inside', tall: 's16:tall', cooling: 's16:cooling', tower: 's16:tower', big: 's16:big', fans: 's16:fans', pull: 's16:pull', air: 's16:air',
  s17: 's17', evaporates: 's17:evaporates', turns: 's17:turns', vapor: 's17:vapor', takes: 's17:takes', leaves: 's17:leaves', rest: 's17:rest', cooler: 's17:cooler',
  s18: 's18', cooled: 's18:cooled', flows: 's18:flows', back: 's18:back', machines: 's18:machines', picks: 's18:picks', comes: 's18:comes', again: 's18:again',
  s19: 's19', evaporated: 's19:evaporated', gone: 's19:gone', drifts: 's19:drifts', sky: 's19:sky', topped: 's19:topped', fresh: 's19:fresh', day: 's19:day', long: 's19:long',
  s20: 's20', difference: 's20:difference', borrows: 's20:borrows', uses: 's20:uses', up: 's20:up',
}
const TowerP: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KT)
  const shot = cut(f, [[0, 'sweat'], [q.s16 - 4, 'tower'], [q.s18 - 4, 'loop'], [q.s19 - 4, 'gone'], [q.s20 - 4, 'borrow']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'sweat' && (() => {
        // # a jogger in the sun, sweat drops on the arm evaporate in little puffs — "THE SAME WAY SWEAT COOLS YOUR SKIN"
        return <g>
          <Grad id="aws-sky" top="#FFD088" bottom="#FFF4E0" />
          <circle cx={1600} cy={200} r={110} fill="#FFE14A" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B890" />
          <Cast who="hero" pose={act(f, [[q.s15, 'runA', 'smiling', 'runB', 8]])} at={P(760, FL + 80, 0.9)} f={f} />
          {Array.from({ length: 6 }, (_, k) => { const t = ((f / 30) + k / 6) % 1; return <g key={k}><Drop x={700 + (k % 3) * 70} y={460 + Math.floor(k / 3) * 120} s={0.6} o={t < 0.5 ? 1 : 0} /><Puff x={700 + (k % 3) * 70} y={440 + Math.floor(k / 3) * 120 - t * 100} s={0.5} o={t >= 0.5 ? (1 - t) * 2 : 0} /></g> })}
          <Tag x={1300} y={500} t="SWEAT COOLS YOUR SKIN" s={0.7} fill="#BDE6FF" o={on(f, q.sweat, 8)} />
          <Tag x={960} y={100} t="IT WORKS THE SAME WAY" s={0.75} fill={C.paper} o={on(f, q.works, 8)} />
        </g>
      })()}
      {shot === 'tower' && (() => {
        // # cutaway cooling tower: warm red water sprays down through slats, fans on top pull air up; puffs of vapor rise and
        //   the water collecting at the bottom turns from red to blue
        const cool = on(f, q.cooler, 20)
        return <g>
          <Grad id="awt-sky" top="#BDE0F8" bottom="#F4FAFF" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8B0A0" />
          <g transform="translate(960 940)"><path d="M-340 0 Q-280 -320 -300 -640 H300 Q280 -320 340 0 Z" fill="#E8ECF2" stroke={INK} strokeWidth={8} />
            {Array.from({ length: 5 }, (_, k) => <path key={k} d={`M-260 ${-120 - k * 90} H260`} stroke="#A8B0BC" strokeWidth={8} strokeDasharray="40 20" />)}
            {Array.from({ length: 24 }, (_, k) => { const t = ((f / 24) + k / 24) % 1; return <circle key={k} cx={-220 + (k % 8) * 62} cy={-560 + t * 520} r={8} fill={`rgb(${lerp(232, 58, t * cool)},${lerp(106, 168, t * cool)},${lerp(74, 232, t * cool)})`} opacity={on(f, q.sprayed, 8)} /> })}
            <rect x={-300} y={-60} width={600} height={60} fill={`rgb(${lerp(232, 58, cool)},${lerp(106, 168, cool)},${lerp(74, 232, cool)})`} opacity={0.85} />
            <g transform="translate(0 -680)"><rect x={-120} y={-30} width={240} height={60} fill="#9AA4B0" stroke={INK} strokeWidth={5} /><path d="M-80 0 H80" stroke={INK} strokeWidth={8} transform={`rotate(${f * 16})`} /></g>
            {Array.from({ length: 4 }, (_, k) => { const t = ((f / 36) + k / 4) % 1; return <path key={k} d={`M${-200 + k * 130} ${-40 - t * 560} v-40 m-12 12 l12 -12 l12 12`} stroke="#5A6A8A" strokeWidth={6} fill="none" opacity={on(f, q.air, 8) * (1 - t)} /> })}
            {Array.from({ length: 5 }, (_, k) => { const t = ((f / 50) + k / 5) % 1; return <Puff key={k} x={(k % 3 - 1) * 80} y={-720 - t * 260} s={0.9 + t} o={on(f, q.evaporates, 8) * (1 - t)} /> })}</g>
          <Tag x={1560} y={300} t="WARM WATER SPRAYED DOWN" s={0.55} fill="#FFD0C8" o={on(f, q.sprayed, 8)} />
          <Tag x={1560} y={420} t="FANS PULL AIR UP" s={0.55} fill={C.paper} o={on(f, q.fans, 8)} />
          <Tag x={1560} y={540} t="SOME EVAPORATES — TAKING HEAT" s={0.55} fill="#E8F0F8" o={on(f, q.evaporates, 8)} />
          <Tag x={1560} y={660} t="THE REST LEFT COOLER" s={0.55} fill="#BDE6FF" o={on(f, q.cooler, 8)} />
          <Tag x={360} y={120} t="A TALL COOLING TOWER" s={0.6} fill={C.paper} o={on(f, q.tower, 8)} />
        </g>
      })()}
      {shot === 'loop' && (() => {
        // # a pipe loop: blue water flows to the racks, turns red, back to the tower, turns blue again
        const pts = [[400, 700], [400, 300], [1500, 300], [1500, 700]]
        return <g>
          <rect width={W} height={H} fill="#EEF4FA" />
          <path d="M400 700 V300 H1500 V700 Z" stroke="#9AA4B0" strokeWidth={50} fill="none" strokeLinejoin="round" />
          {Array.from({ length: 24 }, (_, k) => { const t = ((f / 120) + k / 24) % 1; const seg = Math.floor(t * 4); const u = t * 4 - seg; const a = pts[seg], b = pts[(seg + 1) % 4]; const hot = seg === 1 || (seg === 2 && u < 0.5); return <circle key={k} cx={lerp(a[0], b[0], u)} cy={lerp(a[1], b[1], u)} r={16} fill={hot ? '#E86A4A' : WAT} /> })}
          <g transform="translate(400 860)"><CoolTower x={0} y={0} s={0.45} f={f} /></g>
          <g transform="translate(1500 760)"><rect x={-180} y={-80} width={360} height={240} fill="#2A3444" stroke={INK} strokeWidth={6} />{Array.from({ length: 6 }, (_, k) => <circle key={k} cx={-120 + (k % 3) * 120} cy={-20 + Math.floor(k / 3) * 70} r={12} fill={(f / 5 + k) % 3 < 1 ? '#5AE08A' : '#2A5A4A'} />)}<text y={200} textAnchor="middle" style={BB(40)} fill={INK}>MACHINES</text></g>
          <Tag x={960} y={200} t="PICKS UP MORE HEAT — AND COMES AROUND AGAIN" s={0.6} fill={C.paper} o={on(f, q.picks, 8)} />
          <Tag x={960} y={100} t="COOLED WATER FLOWS BACK TO THE MACHINES" s={0.6} fill="#BDE6FF" o={on(f, q.cooled, 8)} />
        </g>
      })()}
      {shot === 'gone' && (() => {
        // # the vapor drifts off into clouds across the sky; a fresh-water pipe tops the tower up as a day clock spins
        return <g>
          <Grad id="awg-sky" top="#8AB8E0" bottom="#E8F4FA" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8B0A0" />
          <CoolTower x={560} y={FL} s={0.8} f={f} />
          {Array.from({ length: 4 }, (_, k) => <g key={k} transform={`translate(${(800 + k * 300 + f * 2) % 2100 - 100} ${160 + (k % 2) * 80})`}><Puff x={0} y={0} s={2} /></g>)}
          <path d={`M1920 820 H${lerp(1920, 760, on(f, q.topped, 20))}`} stroke={WAT} strokeWidth={30} />
          <g transform="translate(1500 600)" opacity={on(f, q.day, 8)}><circle r={110} fill="#FFFDF0" stroke={INK} strokeWidth={6} /><path d="M0 0 L0 -80" stroke={INK} strokeWidth={10} transform={`rotate(${f * 6})`} /><path d="M0 0 L60 0" stroke={INK} strokeWidth={10} transform={`rotate(${f / 2})`} /></g>
          <Tag x={1100} y={100} t="THE EVAPORATED PART IS GONE — INTO THE SKY" s={0.6} fill="#E8F0F8" o={on(f, q.gone, 8)} />
          <Tag x={1400} y={880} t="TOPPED UP WITH FRESH WATER ALL DAY" s={0.55} fill="#BDE6FF" o={on(f, q.fresh, 8)} />
        </g>
      })()}
      {shot === 'borrow' && (() => {
        // # two buckets: BORROWED (water goes out and returns — round arrow) vs USED UP (water leaves as vapor, no return)
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B8A0" />
          {[['BORROWS', q.borrows, true], ['USES UP', q.up, false]].map(([t, at, ret], k) => <g key={t as string} transform={`translate(${560 + k * 800} 640)`} opacity={0.3 + 0.7 * on(f, at as number, 8)}><path d="M-160 -120 H160 L130 200 H-130 Z" fill="#E8F4FF" stroke={INK} strokeWidth={6} /><rect x={-140} y={40} width={280} height={150} fill={WAT} opacity={0.8} />{ret ? <path d="M-200 -60 A220 220 0 1 1 -160 120" stroke="#2A8A4A" strokeWidth={12} fill="none" strokeDasharray="30 16" strokeDashoffset={-f * 3} /> : Array.from({ length: 3 }, (_, j) => { const u = ((f / 40) + j / 3) % 1; return <Puff key={j} x={(j - 1) * 80} y={-160 - u * 260} s={1 + u} o={1 - u} /> })}<text y={300} textAnchor="middle" style={BB(60)} fill={INK}>{t as string}</text></g>)}
          <Tag x={960} y={100} t="WATER A DATA CENTER BORROWS — VS WATER IT USES UP" s={0.6} fill={C.paper} o={on(f, q.difference, 8)} />
        </g>
      })()}
      <WGrade id="awt" tint="#7AC0FF" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s16 - 4} /><Flash f={f} at={q.s18 - 4} /><Flash f={f} at={q.s19 - 4} /><Flash f={f} at={q.s20 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ awr-gallons (s21–s24)
const KG = {
  s21: 's21', centers21: 's21:centers', took21: 's21:took', take: 's21:take', google: "s21:google's", numbers: 's21:numbers', took: 's21:took', billion: 's21:billion', gallons: 's21:gallons', water: 's21:water',
  s22: 's22', went: 's22:went', back: 's22:back', wastewater: 's22:wastewater', other: 's22:other', never: 's22:never', came: 's22:came', back22: 's22:back#2',
  s23: 's23', roughly: 's23:roughly', every: 's23:every', used: 's23:used', good: 's23:good', floating: 's23:floating', vapor: 's23:vapor',
  s24: 's24', raises: 's24:raises', obvious: 's24:obvious', question: 's24:question', come: 's24:come', from: 's24:from',
}
const Gallons: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KG)
  const shot = cut(f, [[0, 'tanks'], [q.s23 - 4, 'ten'], [q.s24 - 4, 'where']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'tanks' && (() => {
        // # Google 2024: a giant tank IN 99B splits into a pipe BACK OUT 21B (wastewater) and a vapor column NEVER CAME BACK 78B
        const s22 = f >= q.s22
        return <g>
          <rect width={W} height={H} fill="#EEF4FA" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8C0CC" />
          <Calendar x={200} y={180} top="GOOGLE" big="2024" c={C.red} s={0.7} />
          <g transform="translate(700 600)"><rect x={-260} y={-320} width={520} height={640} rx={30} fill="#E8F4FF" stroke={INK} strokeWidth={8} /><rect x={-240} y={300 - 600 * (0.3 + 0.7 * on(f, q.took, 30))} width={480} height={600 * (0.3 + 0.7 * on(f, q.took, 30))} fill={WAT} opacity={0.85} /><text y={-360} textAnchor="middle" style={BB(56)} fill={INK}>TOOK IN ≈ 99B GALLONS</text></g>
          {s22 && <g><path d="M960 820 H1500" stroke="#8A7A5A" strokeWidth={40} opacity={on(f, q.wastewater, 8)} /><Tag x={1300} y={900} t="≈ 21B BACK OUT AS WASTEWATER" s={0.55} fill={C.paper} o={on(f, q.wastewater, 8)} />
            {Array.from({ length: 6 }, (_, k) => { const t = ((f / 40) + k / 6) % 1; return <Puff key={k} x={1200 + (k % 3) * 120} y={500 - t * 400} s={1.2 + t} o={on(f, q.other, 8) * (1 - t)} /> })}
            <Tag x={1400} y={540} t="≈ 78B NEVER CAME BACK" s={0.7} fill="#FFD0C8" o={on(f, q.never, 8)} /></g>}
          <Tag x={960} y={80} t="GOOGLE'S OWN NUMBERS" s={0.7} fill={C.paper} o={on(f, q.numbers, 8)} />
        </g>
      })()}
      {shot === 'ten' && (() => {
        // # ten gallon jugs; 8 lift off as vapor, 2 stay
        return <g>
          <rect width={W} height={H} fill="#F4F8FC" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8D0D8" />
          {Array.from({ length: 10 }, (_, k) => { const gone = k < 8 && f >= q.used + k * 3; const t = gone ? clamp01((f - q.used - k * 3) / 40) : 0; return <g key={k} transform={`translate(${200 + k * 170} ${FL - 20 - t * 500})`} opacity={1 - t * 0.85}><path d="M-50 0 V-150 Q-50 -180 -20 -190 V-220 H20 V-190 Q50 -180 50 -150 V0 Z" fill={k < 8 ? WAT : '#9ACF8A'} stroke={INK} strokeWidth={5} />{gone && <Puff x={0} y={-240} s={1} o={t} />}</g> })}
          <Tag x={960} y={100} t="ROUGHLY 8 OF EVERY 10 GALLONS — USED UP FOR GOOD" s={0.6} fill={C.paper} o={on(f, q.roughly, 8)} />
          <Tag x={960} y={220} t="MOSTLY FLOATING AWAY AS VAPOR" s={0.55} fill="#E8F0F8" o={on(f, q.floating, 8)} />
        </g>
      })()}
      {shot === 'where' && (() => {
        // # a big question mark made of water drops over a map of pipes
        return <g>
          <rect width={W} height={H} fill="#1E2A3A" />
          {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${k * 360} 1080 V${700 - (k % 3) * 100} H${k * 360 + 300}`} stroke="#2E4A6A" strokeWidth={20} fill="none" />)}
          {Array.from({ length: 16 }, (_, k) => { const a = -Math.PI * 1.1 + (k / 11) * Math.PI * 1.6; const isDot = k >= 14; const x = isDot ? 960 : k < 11 ? 960 + Math.cos(a) * 160 : 960; const y = isDot ? 820 + (k - 14) * 0 : k < 11 ? 360 + Math.sin(a) * 160 : 520 + (k - 11) * 60; return k === 15 ? null : <Drop key={k} x={x} y={y} s={0.9} o={0.35 + 0.65 * on(f, q.question + k * 2, 6)} /> })}
          <Tag x={960} y={980} t="WHERE DOES ALL THAT WATER COME FROM?" s={0.75} fill={C.paper} o={0.4 + 0.6 * on(f, q.come, 8)} />
        </g>
      })()}
      <WGrade id="awg" tint="#7AC0FF" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s22} /><Flash f={f} at={q.s23 - 4} /><Flash f={f} at={q.s24 - 4} />
    </g>
  )
}

export const AWX_A = [
  makePiece('awr-hook', 'Alive redraw, s1–s9: you on a sofa typing WHY IS THE SKY BLUE? as a green answer bubble pops; a data center at dusk with five blue drops rising off its roof and puffing into vapor, ABOUT 5 DROPS OF WATER TURN TO VAPOR; you shrug at a card of 5 DROPS, THAT\'S NOTHING… RIGHT? → FOR ONE QUESTION — YOU\'D BE RIGHT; question bubbles swarm into a data center at night, CHATGPT ALONE ≈ 2.5 BILLION A DAY; a crossed-out SEAWATER? wave beside a kitchen tap filling a glass, MOSTLY CLEAN ENOUGH TO DRINK; a small Oregon river town whose water tower drains into a pipe to ONE COMPANY with a gold 29% badge; NO ENGINEERING DEGREE NEEDED, then a river of stepping stones WHY IT GETS THIRSTY · WHERE THE WATER COMES FROM · ONE QUESTION · HOW IT ADDS UP · WHAT CAN BE DONE with a hopping drop', {
    mood: 'light', Component: Hook, beats: Object.values(KH), sfx: [['s1:pops', 'pop', 0.05], ['s7:percent', 'pop', 0.05]] }),
  makePiece('awr-heat', 'Alive redraw, s10–s14: STEP 1 · CHIPS INSIDE HUGE BUILDINGS — a dark hall of blinking rack rows, CALLED DATA CENTERS; a yellow bolt into a chip whose core turns red as heat waves pour out, ALMOST ALL THAT ELECTRICITY ENDS UP AS HEAT; you wince at a warm laptop on your lap, then a dark wall-to-wall grid of glowing machines, A BUILDING PACKED WALL TO WALL; a thermometer climbs, a speed dial drops CHIPS SLOW DOWN, a crack …AND CAN BE DAMAGED; a podium where WATER takes gold over AIR and FANS ONLY', {
    mood: 'light', Component: Heat, beats: Object.values(KHE), sfx: [['s13:damaged', 'tick', 0.05], ['s14:water', 'pop', 0.05]] }),
  makePiece('awr-tower', 'Alive redraw, s15–s20: you jog under a hot sun as sweat drops puff away, SWEAT COOLS YOUR SKIN; a cutaway cooling tower where red droplets rain down through slats and turn blue, a fan spins, air arrows rise and vapor puffs out the top — WARM WATER SPRAYED DOWN · FANS PULL AIR UP · SOME EVAPORATES · THE REST LEFT COOLER; a pipe loop between tower and MACHINES with dots turning blue → red → blue; vapor drifts away as clouds while a fresh-water pipe tops the tower up and a clock spins, THE EVAPORATED PART IS GONE; two buckets BORROWS (green return arrow) vs USES UP (vapor rising)', {
    mood: 'light', Component: TowerP, beats: Object.values(KT), sfx: [['s17:evaporates', 'pop', 0.04], ['s20:up', 'tick', 0.05]] }),
  makePiece('awr-gallons', 'Alive redraw, s21–s24: GOOGLE 2024 a giant tank TOOK IN ≈ 99B GALLONS, a brown pipe ≈ 21B BACK OUT AS WASTEWATER and a column of vapor ≈ 78B NEVER CAME BACK; ten blue jugs where eight float up into vapor and two green stay, ROUGHLY 8 OF EVERY 10 GALLONS — USED UP FOR GOOD; a question mark built from water drops over a dark map of pipes, WHERE DOES ALL THAT WATER COME FROM?', {
    mood: 'light', Component: Gallons, beats: Object.values(KG), sfx: [['s22:never', 'pop', 0.05], ['s23:used', 'tick', 0.05]] }),
]
