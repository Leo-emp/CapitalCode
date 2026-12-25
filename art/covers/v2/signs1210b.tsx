// ============================================================
// COVER v2: "5 Signs You're Doing Well Financially" (2026-12-10, 3rd try), MIX style. Replaces sig9 + sig10.
// Owner 2026-12-10: "i hate current covers" -> wants MIX style, full details, the COMPLETE title.
// What was wrong before: sig9 = cut title + floating icon bubbles; sig10 = a flat checklist infographic, no scene.
// Mini-story at a glance (the video's main idea: "you're doing better than it feels"):
//   a sunny city morning; a staircase of 5 coloured steps, each step = one real sign from the video with
//   its real object sitting on it ($400 jar, card stamped PAID, phone with a spending pie, money sapling
//   "$50/MO", summit flag "NET WORTH UP"); our hero celebrates on the TOP step ("YOU'RE HERE"),
//   while a faded dashed ghost of him stands on the ground ("YOU FEEL HERE") = the contrast element.
// Drawn once on 9:16; all key art inside y 240-1680 (TikTok / IG grid crop).
// palcheck "#5FB8EE" (sky) -> white-coral (88, not RECENT).
// ============================================================
import React from 'react'
import { type V2 } from './kit'
import { Head } from './headline'
import { Phone, Stamp } from './kit'
import { pair3, Person } from './shorts1117'
import { Part } from '../cast'
import { BB, MoneyTree, Check } from '../../diorama/goals25/props'
import { Card, Cash, Coin } from '../../diorama/signs1209/signs'
import { INK, GOLD, GREEN, FundJar } from '../../diorama/invest1208/props'

// # staircase geometry: 5 steps, left -> right, each 175 wide and 130 higher than the last
const SX = 100, SW = 175, RISE = 130, FLOOR = 1680
const stepX = (k: number) => SX + k * SW               // # left edge of step k
const stepC = (k: number) => SX + k * SW + SW / 2      // # centre of step k
const stepTop = (k: number) => FLOOR - (k + 1) * RISE  // # 1550, 1420, 1290, 1160, 1030
// # one colour per step (face, darker body, light cap)
const STEP = [
  { face: '#FF8A6B', body: '#E0654A', cap: '#FFC2B0' },
  { face: '#FFC93C', body: '#E09A1A', cap: '#FFE69A' },
  { face: '#33C3A8', body: '#1E9C84', cap: '#9DEBDC' },
  { face: '#8A7CF0', body: '#6656D0', cap: '#CFC8FF' },
  { face: '#4CC06C', body: '#2E9A4E', cap: '#B6EDC4' },
]
// # the real signs from the script (short enough to fit a 175px step face)
const LABEL = ['$400 READY', '$0 INTEREST', 'KNOW SPENDING', 'INVEST $50/MO', 'NET WORTH UP']

// # one stair column: body down to the floor, light cap, number badge, label on the riser
const Stair: React.FC<{ k: number }> = ({ k }) => {
  const x = stepX(k), t = stepTop(k), c = STEP[k]
  return <g strokeLinejoin="round">
    <rect x={x} y={t} width={SW} height={FLOOR - t} fill={c.body} stroke={INK} strokeWidth={7} />
    <rect x={x} y={t} width={SW} height={RISE} fill={c.face} stroke={INK} strokeWidth={7} />
    <rect x={x + 4} y={t + 4} width={SW - 8} height={14} fill={c.cap} />
    {/* # number badge, top-left of the riser */}
    <circle cx={x + 32} cy={t + 46} r={24} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
    <text x={x + 32} y={t + 59} textAnchor="middle" fill={INK} style={BB(36, 0)}>{k + 1}</text>
    {/* # small tick top-right: every sign done */}
    <g transform={`translate(${x + SW - 34} ${t + 46})`}><Check x={0} y={0} s={0.42} k={1} /></g>
    <text x={x + SW / 2} y={t + 112} textAnchor="middle" fill="#FFFFFF" stroke={INK} strokeWidth={7} paintOrder="stroke" style={BB(k >= 2 ? 30 : 38, 1)}>{LABEL[k]}</text>
  </g>
}

// # a soft cartoon cloud
const Cloud: React.FC<{ x: number; y: number; s: number; o?: number }> = ({ x, y, s, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-120 30 Q-130 -20 -80 -24 Q-70 -80 -10 -70 Q30 -110 80 -60 Q140 -60 130 0 Q150 30 110 30 Z" fill="#FFFFFF" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  </g>
)

// # far city skyline, pale blue, behind the stairs
const Skyline: React.FC = () => {
  const b: [number, number, number][] = [[0, 90, 260], [95, 70, 340], [170, 110, 220], [290, 80, 400], [375, 100, 300], [480, 70, 250], [555, 120, 360], [680, 90, 280], [775, 80, 420], [860, 110, 300], [975, 105, 360]]
  return <g>
    {b.map(([x, w, h], k) => <g key={k}>
      <rect x={x} y={1500 - h} width={w} height={h + 200} fill={k % 2 ? '#A9D6F5' : '#9ACDF0'} stroke="#6FA9D6" strokeWidth={4} />
      {Array.from({ length: Math.floor(h / 60) * 2 }, (_, i) => <rect key={i} x={x + 14 + (i % 2) * (w / 2 - 6)} y={1500 - h + 24 + Math.floor(i / 2) * 60} width={w / 2 - 30} height={26} rx={4} fill="#FFFFFF" opacity={0.55} />)}
    </g>)}
  </g>
}

// # the summit flag: pole + green flag with a gold up arrow
const Flag: React.FC<{ x: number; base: number }> = ({ x, base }) => (
  <g strokeLinejoin="round">
    <rect x={x - 6} y={base - 250} width={12} height={250} rx={5} fill="#7A5A3A" stroke={INK} strokeWidth={5} />
    <circle cx={x} cy={base - 256} r={12} fill={GOLD} stroke={INK} strokeWidth={5} />
    <path d={`M${x + 6} ${base - 240} Q${x + 60} ${base - 256} ${x + 104} ${base - 236} L${x + 98} ${base - 160} Q${x + 56} ${base - 178} ${x + 6} ${base - 164} Z`} fill={GREEN} stroke={INK} strokeWidth={6} />
    <path d={`M${x + 55} ${base - 228} L${x + 80} ${base - 200} H${x + 66} V${base - 176} H${x + 44} V${base - 200} H${x + 30} Z`} fill={GOLD} stroke={INK} strokeWidth={4} />
  </g>
)

// # a white pointer tag with a small tail pointing down
const Tag: React.FC<{ x: number; y: number; w: number; t: string; fg: string; tail: number; side?: boolean; r?: number }> = ({ x, y, w, t, fg, tail, side, r = 0 }) => (
  <g transform={`rotate(${r} ${x} ${y})`}>
    <path d={side
      ? `M${x - w / 2} ${y - 36} H${x + w / 2} V${y - 18} L${tail} ${y} L${x + w / 2} ${y + 18} V${y + 36} H${x - w / 2} Z`
      : `M${x - w / 2} ${y - 36} H${x + w / 2} V${y + 36} H${tail + 22} L${tail} ${y + 66} L${tail - 22} ${y + 36} H${x - w / 2} Z`} fill="#FFFFFF" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <text x={x} y={y + 19} textAnchor="middle" fill={fg} style={BB(t.length > 11 ? 46 : 54, 1)}>{t}</text>
  </g>
)

const SIG11 = pair3("5 Signs You're Doing Well Financially", 'sig11', 'MIX: sunny city morning, a staircase of 5 coloured steps, each step one real sign from the video with its object ($400 cash jar, card stamped PAID, phone with spending pie, $50/mo money sapling, summit flag NET WORTH UP); our hero celebrates on the top step "YOU\'RE HERE" while a faded dashed ghost of him stands on the ground "YOU FEEL HERE". Full title "5 SIGNS YOU\'RE DOING WELL FINANCIALLY" white + coral on sky.', () => (
  <g>
    {/* # sky: clear blue at the top melting into a warm morning peach at the horizon */}
    <defs>
      <linearGradient id="s11sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#4FAEEA" /><stop offset="0.5" stopColor="#7CC6F2" /><stop offset="0.78" stopColor="#FFD9B0" /><stop offset="1" stopColor="#FFC894" />
      </linearGradient>
      <radialGradient id="s11sun"><stop offset="0" stopColor="#FFF6C8" /><stop offset="0.5" stopColor="#FFE07A" stopOpacity={0.6} /><stop offset="1" stopColor="#FFE07A" stopOpacity={0} /></radialGradient>
    </defs>
    <rect x={0} y={0} width={1080} height={1920} fill="url(#s11sky)" />
    {/* # morning sun rising behind the top step, soft rays */}
    {Array.from({ length: 16 }, (_, k) => {
      const a = (k / 16) * Math.PI * 2, b = a + Math.PI / 32
      return <path key={k} d={`M890 900 L${890 + 1500 * Math.cos(a)} ${900 + 1500 * Math.sin(a)} L${890 + 1500 * Math.cos(b)} ${900 + 1500 * Math.sin(b)} Z`} fill="#FFFFFF" opacity={0.1} />
    })}
    <circle cx={890} cy={900} r={330} fill="url(#s11sun)" />
    <circle cx={890} cy={900} r={120} fill="#FFE27A" stroke="#F5B53C" strokeWidth={8} />

    {/* # clouds + birds in the open sky on the left */}
    <Cloud x={170} y={820} s={0.9} />
    <Cloud x={430} y={1010} s={0.6} o={0.9} />
    <Cloud x={980} y={720} s={0.55} o={0.9} />
    {[[300, 760], [350, 740], [560, 1000]].map(([x, y], k) => <path key={k} d={`M${x - 18} ${y} q9 -12 18 0 q9 -12 18 0`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />)}

    {/* # far city */}
    <Skyline />
    {/* # ground: warm sand pavement with a kerb line */}
    <rect x={0} y={FLOOR} width={1080} height={1920 - FLOOR} fill="#E8B07A" stroke={INK} strokeWidth={8} />
    {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={40 + k * 230} y={FLOOR + 70} width={130} height={14} rx={7} fill="#FFFFFF" opacity={0.4} />)}

    <rect x={0} y={FLOOR + 8} width={1080} height={70} fill="#D39A62" opacity={0.6} />
    {/* # the staircase (back to front so caps overlap cleanly) */}
    <Part name="staircase of 5 signs" kind="object" x={stepX(0)} y={stepTop(4)} w={SW * 5} h={FLOOR - stepTop(4)}>
      {[0, 1, 2, 3, 4].map((k) => <Stair key={k} k={k} />)}
    </Part>

    {/* # 1: the $400 emergency jar full of cash */}
    <Part name="$400 jar" kind="object" x={stepC(0) - 60} y={stepTop(0) - 150} w={120} h={150}>
      <FundJar x={stepC(0)} y={stepTop(0)} s={0.36} label="$400" col="#FF8A6B">
        <Cash x={0} y={-10} n={9} w={240} />
      </FundJar>
    </Part>

    {/* # 2: the credit card, stamped PAID (paid in full = $0 interest) */}
    <Part name="card paid" kind="object" x={stepC(1) - 75} y={stepTop(1) - 110} w={150} h={110}>
      <Card x={stepC(1)} y={stepTop(1) - 50} s={0.33} r={-4} />
      <Stamp x={stepC(1) + 4} y={stepTop(1) - 32} t="PAID" size={58} fill={GREEN} ring="#FFFFFF" r={-14} />
    </Part>

    {/* # 3: a phone showing last month's spending pie (you know where it went) */}
    <Part name="phone pie" kind="object" x={stepC(2) - 45} y={stepTop(2) - 175} w={90} h={175}>
      <Phone x={stepC(2)} y={stepTop(2) - 88} s={0.26} r={6} screen="#FFFFFF">
        <circle cx={0} cy={-40} r={110} fill="#FFC93C" stroke={INK} strokeWidth={8} />
        <path d="M0 -40 L0 -150 A110 110 0 0 1 104 -4 Z" fill="#FF8A6B" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        <path d="M0 -40 L104 -4 A110 110 0 0 1 -60 52 Z" fill="#33C3A8" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        {[0, 1, 2].map((i) => <rect key={i} x={-110} y={110 + i * 50} width={i === 1 ? 160 : 220} height={26} rx={13} fill={['#FF8A6B', '#33C3A8', '#FFC93C'][i]} />)}
      </Phone>
    </Part>

    {/* # 4: the money sapling growing coins ($50 a month invested) */}
    <Part name="money tree" kind="object" x={stepC(3) - 70} y={stepTop(3) - 150} w={140} h={150}>
      <MoneyTree x={stepC(3)} y={stepTop(3) - 4} s={0.32} k={1} t={0} />
    </Part>

    {/* # 5: summit flag + our hero celebrating on the top step */}
    <Flag x={stepX(4) + SW - 26} base={stepTop(4)} />
    <Person pose="celebrate" face="smiling" x={stepC(4) - 22} y={stepTop(4)} head={76} />
    {/* # coins + sparkles bursting round the hero */}
    {[[stepC(4) - 150, 735, 24], [stepC(4) + 110, 740, 22], [stepC(3) + 20, 960, 18], [stepC(2) + 10, 1080, 16]].map(([x, y, r], k) => <Coin key={k} x={x} y={y} r={r} t="$" />)}

    {/* # contrast: the faded dashed ghost of the hero on the ground = where it FEELS like you are */}
    <g opacity={0.6}><Person pose="slump" face="worried" x={50} y={FLOOR} head={46} main={false} /></g>
    <Tag x={152} y={1385} w={236} t="YOU FEEL HERE" fg="#5A6A80" tail={52} r={-2} />
    <Tag x={470} y={880} w={240} t="YOU'RE HERE" fg="#E0503A" tail={700} side r={-2} />

    {/* # headline: the complete title */}
    <Head p="white-coral" lines={[{ t: "5 SIGNS YOU'RE", size: 124 }, { t: 'DOING WELL', size: 150 }, { t: 'FINANCIALLY', size: 150 }]} x={540} y={290} />
  </g>
))

export const SIGNS1210BCOVER: V2[] = [...SIG11]
