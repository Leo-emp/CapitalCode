// ---------------------------------------------------------------- s142–s157: the biggest bet yet (night)
// A) s143–s144 a glowing AI orb pulls a thick power cable; cranes swing as three data-center halls rise on "building".
// B) s145–s149 two stacks of equipment boxes: FY2025 $64.6B and FY2026 $115.9B (ALMOST DOUBLE); a $100 bill with a $35
//              part sliding onto a server (ON NEW BUILDINGS AND MACHINES); last 3 months: $19.4B → $39.4B (ABOUT 2×).
// C) s150–s153 a queue of customers at a hall door, the line longer than the door (AZURE +48%, DEMAND > SUPPLY); a row of
//              workers (≈223,000, ≈5,000 FEWER) where a few figures fade out while racks multiply beside them.
// D) s154–s157 a fork in the road: left, busy glowing halls with coins (IF AI KEEPS GROWING); right, dark empty halls (IF
//              DEMAND SLOWS); a big question mark between them on "nobody knows".
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { Mini } from '../../rig/Mini'
import { BB, Bar, Block, Coin, Crane, Defs, G, Grain, Hall, K, Mark, Night, Shade, Tag, cues, easeInOut, easeOut, fadeIn, lerp, on, pop, scene, span, clamp01 } from './kit'

const M = {
  risky142: 's142:risky',
  ai143: 's143:ai', power143: 's143:power', before143: 's143:before',
  building144: 's144:building', data144: 's144:data', fast144: 's144:fast',
  june145: 's145:june', spent145: 's145:spent', fifteen145: 's145:fifteen', nine145: 's145:nine', billion145: 's145:billion', equipment145: 's145:equipment',
  year146: 's146:year', sixtyfour146: 's146:sixtyfour', six146: 's146:six',
  doubled147: 's147:doubled',
  hundred148: 's148:hundred', thirtyfive148: 's148:thirtyfive', machines148: 's148:machines',
  speeding149: 's149:speeding', three149: 's149:three', thirtynine149: 's149:thirtynine', four149: 's149:four', twice149: 's149:twice', earlier149: 's149:earlier',
  customers150: 's150:customers',
  azure151: 's151:azure', grew151: 's151:grew', fortyeight151: 's151:fortyeight', chief151: 's151:chief', demand151: 's151:demand', supply151: 's151:supply',
  meanwhile152: 's152:meanwhile', twentythree152: 's152:twentythree', workers152: 's152:workers', five152: 's152:five', fewer152: 's152:fewer',
  machines153: 's153:machines', shrinks153: 's153:shrinks',
  risk154: 's154:risk',
  growing155: 's155:growing', busy155: 's155:busy', paid155: 's155:paid',
  slows156: 's156:slows', fortune156: 's156:fortune', buildings156: 's156:buildings', need156: 's156:need',
  nobody157: 's157:nobody', which157: 's157:which',
}
const EXTRA: string[] = ["s145:buildings","s147:year","s148:brought","s151:microsoft's","s152:twentysix","s153:company","s152:before","s155:if","s156:microsoft"]

// # a stack of equipment crates, n of them, labelled
const Stack: React.FC<{ x: number; n: number; p: number; label: string; top: string; color: string }> = ({ x, n, p, label, top, color }) => (
  <g transform={`translate(${x} ${G})`}><Shade x={0} y={0} w={320} night />
    {Array.from({ length: n }, (_, k) => { const q = clamp01(p * n - k); return q > 0 && <g key={k} transform={`translate(${(k % 2) * 10 - 5} ${-k * 52 - 52 - (1 - q) * 60})`} opacity={q}><rect x={-120} y={0} width={240} height={50} rx={6} fill={color} /><rect x={-120} y={0} width={240} height={10} rx={4} fill="#fff" opacity={0.2} />{[0, 1, 2].map((j) => <circle key={j} cx={-80 + j * 30} cy={28} r={6} fill={K.mustard} opacity={0.8} />)}</g> })}
    <Tag x={0} y={-n * 52 - 110} text={top} size={50} bg={color} o={p > 0.98 ? 1 : 0} />
    <Tag x={0} y={70} text={label} size={36} bg={K.ink2} o={clamp01(p * 6)} />
  </g>
)

const Bet: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, M)
  const AB = c('s145') - 4, BC = c('s150') - 4, CD = c('s154') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = fadeIn(f, CD)
  const rise = easeOut(span(f, t.building144 - 4, t.fast144 + 20))
  const s25 = easeOut(span(f, t.sixtyfour146 - 6, t.six146 + 6)), s26 = easeOut(span(f, t.fifteen145 - 4, t.billion145 + 8))
  const slide = easeInOut(span(f, t.thirtyfive148 - 4, t.machines148 + 6))
  const q1 = easeOut(span(f, t.thirtynine149 - 4, t.four149 + 6))
  const queue = easeOut(span(f, t.customers150 - 4, t.supply151 + 10))
  const leave = easeInOut(span(f, t.fewer152 - 6, t.fewer152 + 16))
  const racks = easeOut(span(f, t.machines153 - 4, t.shrinks153 + 10))
  return (
    <g>
      <Defs night />
      {/* ---------------- A) AI needs power; data centers rise ---------------- */}
      {A > 0 && <g opacity={A}>
        <Night f={f} lamp={960} />
        <g opacity={1 - on(f, t.building144 - 6, 8)}>
          <g transform="translate(760 520)" opacity={on(f, t.ai143 - 4, 8)}><circle r={220} fill="url(#mw-glow)" opacity={0.7} /><circle r={110} fill={K.cobalt} /><circle r={110} fill="none" stroke="#fff" strokeWidth={6} opacity={0.5} />{Array.from({ length: 6 }, (_, k) => { const a = k / 6 * Math.PI * 2 + f / 40; return <circle key={k} cx={Math.cos(a) * 60} cy={Math.sin(a) * 60} r={12} fill="#fff" opacity={0.8} /> })}<text y={24} textAnchor="middle" fill="#fff" style={BB(70)}>AI</text></g>
          <path d={`M870 560 Q1100 ${700 + 20 * Math.sin(f / 10)} 1400 ${G - 80}`} stroke={K.mustard} strokeWidth={22} fill="none" strokeDasharray={900} strokeDashoffset={900 * (1 - on(f, t.power143 - 2, 16))} />
          <g transform={`translate(1460 ${G})`} opacity={on(f, t.power143 - 2, 8)}><rect x={-60} y={-160} width={120} height={160} rx={12} fill="#47507A" /><path d="M-20 -120 L10 -120 L-6 -80 L20 -80 L-16 -20 L-4 -66 L-26 -66 Z" fill={K.mustard} /></g>
          <Tag x={1100} y={330} text="FAR MORE COMPUTER POWER" size={44} bg={K.ink} o={on(f, t.power143, 8)} />
        </g>
        {f >= t.building144 - 8 && <g opacity={on(f, t.building144 - 6, 8)}>
          {[0, 1, 2].map((k) => <Hall key={k} x={420 + k * 540} y={G} s={0.62} f={f} night build={clamp01(rise * 1.5 - k * 0.25)} />)}
          <Crane x={700} y={G} s={0.9} f={f} /><Crane x={1260} y={G} s={0.75} f={f + 40} />
          <Tag x={960} y={330} text="DATA CENTERS, AS FAST AS IT CAN" size={44} bg={K.ink} o={on(f, t.data144 - 2, 8)} />
        </g>}
      </g>}

      {/* ---------------- B) spending almost doubled ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <Night f={f} />
        <g opacity={1 - on(f, t.hundred148 - 6, 8)}>
          <Stack x={1240} n={10} p={s26} label="YEAR TO JUNE 2026" top="$115.9B" color={K.cobalt} />
          <Stack x={680} n={6} p={s25} label="THE YEAR BEFORE" top="$64.6B" color={K.plumL} />
          <Tag x={1640} y={360} text="ON BUILDINGS + MACHINES" size={34} bg={K.ink2} o={on(f, t.equipment145 - 2, 8) * (1 - on(f, t.doubled147 - 4, 8))} />
          <g opacity={on(f, t.doubled147 - 2, 8)} transform={`translate(1640 420) scale(${pop(f, t.doubled147 - 2, 12)})`}><circle r={110} fill={K.tomato} /><text y={-6} textAnchor="middle" fill="#fff" style={BB(64)}>ALMOST</text><text y={54} textAnchor="middle" fill="#fff" style={BB(64)}>DOUBLE</text></g>
        </g>
        {f >= t.hundred148 - 8 && <g opacity={on(f, t.hundred148 - 6, 8) * (1 - on(f, t.speeding149 - 6, 8))}>
          <rect x={360} y={400} width={1000 * 0.65} height={300} rx={14} fill={K.sageD} /><text x={360 + 325} y={600} textAnchor="middle" fill="#fff" style={BB(120)}>$100</text>
          <g transform={`translate(${lerp(0, 200, slide)} ${lerp(0, 120, slide)})`}><rect x={360 + 650 + 10} y={400} width={350} height={300} rx={14} fill={K.mustard} /><text x={360 + 650 + 185} y={600} textAnchor="middle" fill={K.ink} style={BB(120)}>$35</text></g>
          <g transform="translate(1740 900)" opacity={on(f, t.machines148 - 4, 8)}><rect x={-80} y={-260} width={160} height={260} rx={10} fill="#47507A" />{[0, 1, 2, 3].map((j) => <circle key={j} cy={-220 + j * 60} r={10} fill={K.sage} />)}</g>
          <Tag x={960} y={820} text="ON NEW BUILDINGS AND MACHINES" size={42} bg={K.ink} o={on(f, t.machines148 - 2, 8)} />
        </g>}
        {f >= t.speeding149 - 8 && <g opacity={on(f, t.speeding149 - 6, 8)}>
          <Tag x={960} y={330} text="LAST 3 MONTHS VS A YEAR EARLIER" size={40} bg={K.ink2} o={on(f, t.three149 - 2, 8)} />
          <Bar x={420} y={500} w={540 * clamp01(q1 * 3)} h={110} color={K.plumL} label="$19.4B" />
          <Bar x={420} y={660} w={1080 * q1} h={110} color={K.cobalt} label="$39.4B" />
          <Tag x={1660} y={560} text="ABOUT 2×" size={56} bg={K.tomato} o={on(f, t.twice149 - 2, 8)} />
        </g>}
      </g>}

      {/* ---------------- C) demand is there; fewer people ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <Night f={f} />
        <g opacity={1 - on(f, t.meanwhile152 - 6, 8)}>
          <Hall x={1360} y={G} s={0.85} f={f} night />
          <g transform={`translate(1060 ${G})`}><rect x={-50} y={-140} width={100} height={140} fill="#FFE7A8" opacity={0.6} /></g>
          {Array.from({ length: 10 }, (_, k) => { const q = clamp01(queue * 10 - k); return q > 0 && <Mini key={k} look={['buyer', 'worker', 'investor', 'owner', 'max'][k % 5]} x={980 - k * 90} y={G + 130} scale={0.8} frame={f} seed={800 + k} /> })}
          <Tag x={1360} y={330} text="AZURE +48%" size={60} bg={K.cobalt} o={on(f, t.fortyeight151 - 2, 8)} />
          <Tag x={560} y={500} text="DEMAND > SUPPLY" size={52} bg={K.tomatoD} o={on(f, t.supply151 - 2, 8)} />
        </g>
        {f >= t.meanwhile152 - 8 && <g opacity={on(f, t.meanwhile152 - 6, 8)}>
          {Array.from({ length: 12 }, (_, k) => { const gone = k >= 10 ? leave : 0; return <g key={k} opacity={1 - gone}><Mini look={['worker', 'buyer', 'investor', 'owner'][k % 4]} x={200 + k * 82} y={G + 130} scale={0.85} frame={f} seed={820 + k} /></g> })}
          <Tag x={640} y={480} text="≈223,000 WORKERS" size={50} bg={K.ink} o={on(f, t.workers152 - 2, 8)} />
          <Tag x={640} y={580} text="≈5,000 FEWER" size={44} bg={K.tomatoD} o={on(f, t.fewer152 - 2, 8)} />
          {Array.from({ length: 6 }, (_, k) => { const q = clamp01(racks * 6 - k); return q > 0 && <g key={k} transform={`translate(${1300 + (k % 3) * 150} ${G - Math.floor(k / 3) * 250 - (1 - q) * 80})`} opacity={q}><rect x={-60} y={-230} width={120} height={230} rx={8} fill="#47507A" />{[0, 1, 2, 3].map((j) => <circle key={j} cx={-20 + (j % 2) * 40} cy={-190 + Math.floor(j / 2) * 70} r={9} fill={j % 2 ? K.sage : K.mustard} opacity={0.5 + 0.5 * Math.sin(f / 5 + k + j)} />)}</g> })}
          <Tag x={1450} y={300} text="MORE MACHINES, FEWER PEOPLE" size={40} bg={K.ink2} o={on(f, t.shrinks153 - 2, 8)} />
        </g>}
      </g>}

      {/* ---------------- D) two possible endings ---------------- */}
      {Ds > 0 && <g opacity={Ds}>
        <Night f={f} />
        <path d="M960 1080 L960 900 Q960 780 560 700 M960 900 Q960 780 1360 700" stroke={K.oakL} strokeWidth={40} fill="none" opacity={0.35} />
        <g opacity={on(f, t.growing155 - 4, 8)}>
          <Hall x={480} y={680} s={0.55} f={f} night lit={1} />
          {Array.from({ length: 4 }, (_, k) => { const q = ((f - t.paid155 + k * 10) % 40) / 40; return f >= t.paid155 - 2 && <Coin key={k} x={480 - 120 + k * 80} y={460 - q * 120} r={26} o={1 - q} /> })}
          <Tag x={480} y={780} text="IF AI KEEPS GROWING" size={40} bg={K.sageD} />
        </g>
        <g opacity={on(f, t.slows156 - 4, 8)}>
          <Hall x={1440} y={680} s={0.55} f={f} night lit={0.05} />
          <Tag x={1440} y={780} text="IF DEMAND SLOWS" size={40} bg={K.tomatoD} />
          <Tag x={1440} y={860} text="BUILDINGS NOT NEEDED YET" size={32} bg={K.ink2} o={on(f, t.need156 - 2, 8)} />
        </g>
        <g opacity={on(f, t.nobody157 - 2, 8)} transform={`translate(960 560) scale(${pop(f, t.nobody157 - 2, 12)})`}><circle r={120} fill={K.mustard} /><text y={64} textAnchor="middle" fill={K.ink} style={BB(200)}>?</text></g>
      </g>}

      <Headline f={f} lines={[[t.risky142, 'THE RISKY PART', K.cream, 110], [t.spent145, 'THE SPENDING', K.cream, 110], [t.customers150, 'THE CUSTOMERS', K.cream, 110], [t.meanwhile152, 'THE PEOPLE', K.cream, 110], [t.risk154, 'THE RISK', K.cream, 110]]} />
      <Mark f={f} at={EXTRA.map(c)} color={K.mustard} />
      <Grain />
    </g>
  )
}

export const MW_BET = makePiece('mw-bet', 'The biggest bet yet (night): a glowing AI orb pulls a thick power cable to a socket (FAR MORE COMPUTER POWER); cranes swing as three data-center halls rise (DATA CENTERS, AS FAST AS IT CAN); two stacks of equipment crates THE YEAR BEFORE $64.6B and YEAR TO JUNE 2026 $115.9B (ON BUILDINGS + MACHINES, ALMOST DOUBLE); a $100 bill with a $35 part sliding to a server (ON NEW BUILDINGS AND MACHINES); bars $19.4B and $39.4B (LAST 3 MONTHS VS A YEAR EARLIER, ABOUT 2×); a queue of customers at a glowing hall door (AZURE +48%, DEMAND > SUPPLY); a row of workers where two fade out (≈223,000 WORKERS, ≈5,000 FEWER) while server racks multiply (MORE MACHINES, FEWER PEOPLE); a fork in the road: busy glowing halls with coins (IF AI KEEPS GROWING) and dark empty halls (IF DEMAND SLOWS, BUILDINGS NOT NEEDED YET), a big question mark', {
  mood: 'dark', Component: Bet, beats: [...Object.values(M), ...EXTRA],
  sfx: [['s147:doubled', 'thud', 0.08], ['s157:nobody', 'pop', 0.06]] })
