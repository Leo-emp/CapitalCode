// ---------------------------------------------------------------- s69–s74: two Apples (2) — THE ORCHARD, 2011 → 2026.
// A golden-afternoon orchard on rolling hills: warm sky, long shadows, rows of distant trees, one great apple tree.
// A) Under the tree, the founder silhouette hands a golden key to his chosen successor (2011).
// B) Doubters frown with ? bubbles; but the tree already stands tall: $350B, with three baskets around it — the
//    products, the customers and the team, already in place.
// C) Fifteen years later the tree swells into a giant whose apples turn gold: $5 TRILLION (OCT 2026), ×14 — the
//    successor waters it.
// D) What was different: two roads. 1985: a car with an empty seat swerves off the road. 2011: the engine already
//    built and a driver at the wheel, it cruises on.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Label, Person, win, type Beat } from '../aimoney/common'
import { AppleFruit, GOLD, GOLDD, GREEN, INK, RED, WHITE, CREAM, TXT } from './kit'
import { SignPanel } from './props'

const K = {
  eleven: 's69:eleven', stepped: 's69:stepped', health: 's69:health', tim: 's69:tim', took: 's69:took', then69: 's69:then', thousand69: 's69:thousand', people73: 's73:people', charge73: 's73:charge',
  doubts: 's70:doubts', worth: 's70:worth', fifty: 's70:fifty', products: 's70:products', customers: 's70:customers', team: 's70:team', place: 's70:place',
  fifteen: 's71:fifteen', october: 's71:october', closed: 's71:closed', five: 's71:five', trillion: 's71:trillion',
  fourteen: 's72:fourteen', bigger: 's72:bigger', replaced: 's72:replaced', legend: 's72:legend',
  different: 's73:different', eightyfive: 's73:eightyfive', driving: 's73:driving', struggled: 's73:struggled', hit: 's73:hit',
  eleven74: 's74:eleven', engine: 's74:engine', built: 's74:built', chosen: 's74:chosen', drive: 's74:drive',
}
type Key = keyof typeof K

// # the orchard: golden sky, hills, rows of small trees
const Orchard: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <defs><linearGradient id="jxo-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#F6C77A" /><stop offset="100%" stopColor="#FCEBC4" /></linearGradient></defs>
    <rect width={1920} height={1080} fill="url(#jxo-sky)" />
    <circle cx={1580} cy={330} r={90} fill="#FFF1C0" /><circle cx={1580} cy={330} r={170} fill="#FFF1C0" opacity={0.3} />
    <path d="M0 640 Q400 560 900 620 Q1400 560 1920 630 L1920 1080 L0 1080 Z" fill="#B8C878" />
    <path d="M0 700 Q600 640 1100 690 Q1500 650 1920 700 L1920 1080 L0 1080 Z" fill="#9CB860" />
    {Array.from({ length: 16 }, (_, k) => { const x = 40 + k * 125, y = 640 + (k % 3) * 10
      return <g key={k} transform={`translate(${x} ${y}) rotate(${Math.sin(f / 40 + k) * 1.5})`}><rect x={-5} y={-10} width={10} height={36} fill="#7A5A3A" /><circle cy={-30} r={30} fill="#7AA850" /><circle cx={-10} cy={-36} r={5} fill={RED} /><circle cx={12} cy={-24} r={5} fill={RED} /></g> })}
    <path d="M0 860 Q960 820 1920 860 L1920 1080 L0 1080 Z" fill="#88A852" />
  </g>
)

// # the great apple tree: size 0..1 grows it, gold 0..1 turns its apples gold
const Tree: React.FC<{ x: number; y: number; size: number; gold: number; f: number }> = ({ x, y, size, gold, f }) => {
  const s = lerp(0.65, 1.25, size)
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-40 0 Q-30 -160 -10 -260 L10 -260 Q30 -160 40 0 Z" fill="#7A4A2A" stroke={INK} strokeWidth={6} />
      <path d="M-10 -200 Q-90 -260 -150 -270 M10 -220 Q90 -270 150 -290" stroke="#7A4A2A" strokeWidth={22} strokeLinecap="round" fill="none" />
      {[[-150, -330, 120], [0, -400, 150], [150, -340, 120], [-70, -260, 100], [80, -270, 100]].map(([cx, cy, r], k) => <circle key={k} cx={cx} cy={cy} r={r} fill={k % 2 ? '#5FA048' : '#6AB050'} stroke={INK} strokeWidth={5} />)}
      {Array.from({ length: 14 }, (_, k) => { const a = k * 2.4, rr = 60 + (k % 4) * 45, ax = Math.cos(a) * rr * 1.3, ay = -340 + Math.sin(a) * rr * 0.6
        return <circle key={k} cx={ax} cy={ay + Math.sin(f / 20 + k) * 2} r={16} fill={gold > 0.5 ? GOLD : RED} stroke={INK} strokeWidth={3} /> })}
      {gold > 0 && <circle cx={0} cy={-340} r={300} fill={GOLD} opacity={0.12 * gold} />}
    </g>
  )
}

// # a silhouette person (founder: black turtleneck; successor: grey hair + navy)
const Sil: React.FC<{ x: number; y: number; s?: number; col: string; hair: string; arm?: number; flip?: boolean }> = ({ x, y, s = 1, col, hair, arm = 0, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-30 0 L-24 -170 L24 -170 L30 0 L10 0 L4 -110 L-4 -110 L-10 0 Z" fill="#2A3450" />
    <path d="M-50 -160 Q-56 -290 -30 -310 L30 -310 Q56 -290 50 -160 Z" fill={col} />
    <path d={`M44 -290 Q${90 + 30 * arm} ${-250 - 30 * arm} ${100 + 40 * arm} ${-210 - 50 * arm}`} stroke={col} strokeWidth={26} strokeLinecap="round" fill="none" />
    <circle cx={0} cy={-350} r={36} fill={col} /><path d="M-36 -360 Q0 -400 36 -360 Q0 -376 -36 -360 Z" fill={hair} />
  </g>
)

// # a simple car on a road; driver 0..1 seats a driver; wob = swerve
const Car: React.FC<{ x: number; y: number; s?: number; col: string; driver: number; wob: number; f: number }> = ({ x, y, s = 1, col, driver, wob, f }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${wob * Math.sin(f / 5) * 8})`}>
    <path d="M-180 0 L-170 -60 Q-100 -80 -60 -80 L-20 -130 L90 -130 L130 -80 Q170 -76 180 -40 L180 0 Z" fill={col} stroke={INK} strokeWidth={5} />
    <path d="M-10 -122 L84 -122 L116 -84 L-40 -84 Z" fill="#BFE3F2" stroke={INK} strokeWidth={4} />
    {driver > 0 && <g opacity={driver}><circle cx={40} cy={-104} r={16} fill="#2A3450" /></g>}
    {driver === 0 && <text x={40} y={-92} textAnchor="middle" fill={RED} style={TXT(34)}>?</text>}
    {[-110, 120].map((wx) => <circle key={wx} cx={wx} cy={0} r={34} fill={INK} />)}
  </g>
)

const Apple11: React.FC<PieceProps> = ({ f, c, from }) => {
  const q = Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<Key, number>
  const AB = q.doubts - 6, BC = q.fifteen - 6, CD = q.different - 6
  const A = win(f, from - 10, AB), B = win(f, AB - 8, BC), Cc = win(f, BC - 8, CD), D = on(f, CD - 8, 10)
  const give = span(f, q.tim, q.took + 10)
  const grow = span(f, q.fifteen, q.trillion + 10), gold = on(f, q.five, 20)
  const doubt: Beat[] = [[AB, 'think', 'worried'], [q.worth, 'scratchHead', 'thinking'], [q.place, 'shrug', 'thinking']]
  const swerve = span(f, q.people73, q.hit + 30)
  return (
    <g>
      <Orchard f={f} />
      {D < 0.99 && <g opacity={1 - D}><Tree x={1100} y={900} size={Cc > 0.01 ? grow : 0} gold={Cc > 0.01 ? gold : 0} f={f} /></g>}
      {/* # A) the handover */}
      {A > 0.001 && <g opacity={A}>
        <g opacity={on(f, q.then69, 8)}><Sil x={lerp(760, 700, give)} y={960} s={1.05} col="#101014" hair="#101014" arm={1 - give} /></g>
        <Sil x={1440} y={960} s={1.05} col="#22306E" hair="#C9CCD2" arm={give} flip />
        <g transform={`translate(${lerp(880, 1320, give)} ${730 - 80 * Math.sin(Math.PI * give)}) rotate(${give * 360})`}><circle r={26} fill="none" stroke={GOLD} strokeWidth={10} /><rect x={20} y={-8} width={70} height={16} fill={GOLD} /><rect x={70} y={8} width={12} height={20} fill={GOLD} /></g>
        <g opacity={on(f, q.thousand69, 8)}><Label x={1100} y={300} text="2011" size={90} font="Bebas Neue" color={GOLDD} /></g>
        <g opacity={on(f, q.tim, 8)}><Label x={1440} y={1010} text="THE CHOSEN SUCCESSOR" size={36} font="Bebas Neue" color={INK} /></g>
      </g>}
      {/* # B) doubts, but the tree and its three baskets are already there */}
      {B > 0.001 && <g opacity={B}>
        {[0, 1].map((k) => <g key={k}><Person f={f} who={k ? 'investor' : 'buyer'} beats={doubt} x={180 + k * 170} y={1000} s={0.8} />
          <g opacity={on(f, q.doubts + k * 4, 8)} transform={`translate(${210 + k * 170} ${560 - 6 * Math.sin(f / 10 + k)})`}><ellipse rx={50} ry={40} fill={WHITE} stroke={INK} strokeWidth={4} /><text y={22} textAnchor="middle" fill={RED} style={TXT(64)}>?</text></g></g>)}
        <g opacity={on(f, q.fifty, 8)} transform="translate(1100 300)"><rect x={-130} y={-46} width={260} height={84} rx={14} fill={WHITE} stroke={INK} strokeWidth={5} /><text y={16} textAnchor="middle" fill={INK} style={TXT(64)}>$350B</text></g>
        {[['PRODUCTS', 700, q.products], ['CUSTOMERS', 1500, q.customers], ['TEAM', 1780, q.team]].map(([t, x, at], k) => <g key={k} opacity={on(f, at as number, 8)} transform={`translate(${x} ${980 - 10 * pop(f, at as number)})`}>
          <path d="M-90 0 L-110 -90 L110 -90 L90 0 Z" fill="#C9A060" stroke={INK} strokeWidth={5} />{[-60, -20, 20, 60].map((d) => <path key={d} d={`M${d} -90 L${d * 0.8} 0`} stroke="#8A6A3A" strokeWidth={4} />)}
          {k === 0 && <g><rect x={-60} y={-150} width={50} height={80} rx={8} fill="#2A2A30" stroke={INK} strokeWidth={4} /><rect x={0} y={-140} width={80} height={56} rx={6} fill="#C9CCD2" stroke={INK} strokeWidth={4} /></g>}
          {k === 1 && [-50, 0, 50].map((d) => <g key={d}><circle cx={d} cy={-140} r={18} fill={['#3A4E9A', '#8E1B36', '#2E7D5A'][(d + 50) / 50]} /><path d={`M${d - 20} -90 L${d - 16} -122 L${d + 16} -122 L${d + 20} -90 Z`} fill={['#3A4E9A', '#8E1B36', '#2E7D5A'][(d + 50) / 50]} /></g>)}
          {k === 2 && [-36, 36].map((d) => <g key={d}><circle cx={d} cy={-150} r={20} fill="#5A3A8A" /><path d={`M${d - 24} -90 L${d - 18} -128 L${d + 18} -128 L${d + 24} -90 Z`} fill="#5A3A8A" /></g>)}
          <Label x={0} y={44} text={t as string} size={34} font="Bebas Neue" color={INK} />
        </g>)}
      </g>}
      {/* # C) 15 years: $5 trillion, ×14 */}
      {Cc > 0.001 && <g opacity={Cc}>
        <Sil x={1560} y={980} s={0.95} col="#22306E" hair="#C9CCD2" arm={0.6} flip />
        <g transform={`translate(1370 ${790 + 4 * Math.sin(f / 6)}) rotate(-20)`}><path d="M-60 -30 L40 -30 L60 30 L-60 30 Z" fill="#5A8AC8" stroke={INK} strokeWidth={4} /><path d="M40 -20 L120 -60" stroke="#5A8AC8" strokeWidth={14} />
          {[0, 1, 2].map((k) => { const t = ((f + k * 8) % 24) / 24; return <circle key={k} cx={120 + t * 30} cy={-60 + t * 100} r={6} fill="#8FD3FF" opacity={1 - t} /> })}</g>
        <g opacity={on(f, q.five, 8)} transform={`translate(560 300) scale(${pop(f, q.five)})`}><rect x={-220} y={-60} width={440} height={130} rx={16} fill={WHITE} stroke={GOLDD} strokeWidth={6} /><text y={10} textAnchor="middle" fill={GOLDD} style={TXT(70)}>$5 TRILLION</text><text y={52} textAnchor="middle" fill={INK} style={TXT(32)}>OCT 2026</text></g>
        <g opacity={on(f, q.fourteen, 8)} transform={`translate(560 560) scale(${pop(f, q.fourteen)})`}><circle r={100} fill={GREEN} stroke={INK} strokeWidth={6} /><text y={30} textAnchor="middle" fill={INK} style={TXT(96)}>×14</text></g>
        <g opacity={on(f, q.fifteen, 8)}><Label x={1100} y={1050} text="15 YEARS LATER" size={40} font="Bebas Neue" color={INK} /></g>
      </g>}
      {/* # D) two roads */}
      {D > 0.001 && <g opacity={D}>
        {[0, 1].map((k) => { const y = k ? 960 : 720
          return <g key={k}><path d={`M0 ${y} L1920 ${y - 20}`} stroke="#6A6A6A" strokeWidth={90} /><path d={`M0 ${y} L1920 ${y - 20}`} stroke={WHITE} strokeWidth={6} strokeDasharray="40 30" strokeDashoffset={-f * (k ? 6 : 2)} /></g> })}
        <g opacity={on(f, q.eightyfive, 8)}>
          <Car x={lerp(500, 1100, swerve)} y={lerp(720, 600, swerve * swerve)} s={0.9} col="#E8DFC8" driver={0} wob={1} f={f} />
          <Label x={160} y={640} text="1985" size={60} font="Bebas Neue" color={INK} />
          {swerve > 0.5 && <g transform={`translate(1500 470) rotate(-6)`}><rect x={-110} y={-30} width={220} height={60} rx={10} fill={WHITE} stroke={RED} strokeWidth={4} /><text y={14} textAnchor="middle" fill={RED} style={TXT(36)}>NO NEXT HIT</text></g>}
        </g>
        <g opacity={on(f, q.eleven74, 8)}>
          <Car x={lerp(300, 1500, span(f, q.eleven74, q.drive + 30))} y={950} s={1} col="#C9CCD2" driver={on(f, q.chosen, 8) > 0 ? 1 : 0.0001} wob={0} f={f} />
          <Label x={160} y={880} text="2011" size={60} font="Bebas Neue" color={INK} />
          <g opacity={on(f, q.engine, 8)}><Label x={1700} y={880} text="ENGINE BUILT + DRIVER READY" size={34} font="Bebas Neue" color="#2E7D5A" anchor="end" /></g>
        </g>
      </g>}
      <SignPanel o={on(f, from - 6, 8)} />
      <Headline f={f} y={124} lines={[[from, '2011: A CHOSEN SUCCESSOR', WHITE, 96], [q.doubts, 'DOUBTS, BUT ALREADY $350B', WHITE, 92], [q.fifteen, '15 YEARS: $5 TRILLION', GOLD, 96],
        [q.fourteen, '14× BIGGER', GREEN, 104], [q.different, 'WHAT WAS DIFFERENT?', WHITE, 96]]} />
    </g>
  )
}

export const JX_APPLE11 = makePiece('jx-apple11', 'Two Apples (2), in a golden-afternoon orchard on rolling hills: under a great apple tree the founder silhouette tosses a golden key to his chosen successor (2011, THE CHOSEN SUCCESSOR); two doubters frown with ? bubbles while the tree stands with a $350B sign and three baskets pop up around it (PRODUCTS, CUSTOMERS, TEAM); fifteen years later the tree swells into a giant with gold apples ($5 TRILLION, OCT 2026, ×14) as the successor waters it; then two roads: a beige 1985 car with an empty ? seat swerves off (NO NEXT HIT) while a 2011 car with a driver cruises on (ENGINE BUILT + DRIVER READY).', {
  mood: 'light', Component: Apple11, beats: Object.values(K),
  sfx: [['s69:tim', 'swish', 0.18], ['s70:fifty', 'pop', 0.18], ['s71:trillion', 'chime', 0.22], ['s72:fourteen', 'ding', 0.2], ['s73:struggled', 'whoosh', 0.15], ['s74:drive', 'riser', 0.15]] })
