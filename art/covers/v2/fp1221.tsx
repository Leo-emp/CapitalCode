// ============================================================
// COVER — "How to Make a Financial Plan in 7 Steps" (Short, 2026-12-21). MIX style at the index-$100 bar.
// One story at a glance: the video's seven-step staircase climbs from an empty $0 wallet (the "nothing left" month) up to a
// glowing house. Every step carries its own object and name from the video — 1 lens NET WORTH, 2 budget sheet BUDGET,
// 3 umbrella SAFETY NET, 4 snipped card NO DEBT, 5 piggy GOALS, 6 coin sapling INVEST, 7 ticked calendar REVIEW — and our
// hero (small, full body) is halfway up, pointing at the top.
// Headline = the full title so the cover reads alone: "HOW TO MAKE / A FINANCIAL PLAN / IN 7 STEPS" (white-gold on sky).
// All key art inside y 240–1680; pair3 renders -yt / -fb / -tt logo spots.
// ============================================================
import React from 'react'
import { Glow } from '../kit'
import { type V2, Bg, Coin, INK } from './kit'
import { Head } from './headline'
import { pair3, Person } from './shorts1117'

const C = ['#F25F4C', '#FFC93C', '#43AA6B', '#4D8DE8', '#B79CED', '#FF8FA0', '#E09A14']
const NAMES = ['NET WORTH', 'BUDGET', 'SAFETY NET', 'NO DEBT', 'GOALS', 'INVEST', 'REVIEW']
const STEP = (i: number) => ({ x: 90 + i * 150, top: 1580 - i * 118 })
const B = (s: number): React.CSSProperties => ({ font: `400 ${s}px "Bebas Neue"` })

// ------------------------------------------------------------ the seven step objects (each sits on its step)
const Lens = () => <g><rect x={-9} y={-40} width={18} height={70} rx={8} fill="#93603A" stroke={INK} strokeWidth={4} transform="rotate(-35)" /><circle cx={14} cy={-72} r={40} fill="#BFD9FF" stroke={INK} strokeWidth={7} /><path d="M-6 -88 a24 24 0 0 1 24 -10" stroke="#FFF" strokeWidth={6} fill="none" /></g>
const Sheet = () => <g transform="translate(0 -60)"><rect x={-44} y={-56} width={88} height={112} rx={6} fill="#FFFBF2" stroke={INK} strokeWidth={5} />{[-34, -12, 10, 32].map((y, k) => <rect key={y} x={-30} y={y - 5} width={k % 2 ? 40 : 60} height={10} rx={5} fill={['#F25F4C', '#FFC93C', '#4D8DE8', '#43AA6B'][k]} />)}</g>
const Umbrella = () => <g transform="translate(0 -20)"><path d="M-60 -50 Q-60 -110 0 -110 Q60 -110 60 -50 Q45 -62 30 -50 Q15 -62 0 -50 Q-15 -62 -30 -50 Q-45 -62 -60 -50Z" fill="#F25F4C" stroke={INK} strokeWidth={5} /><path d="M0 -50 V10 q0 12 -12 12" stroke={INK} strokeWidth={6} fill="none" /></g>
const CutCard = () => <g transform="translate(0 -50)"><g transform="translate(-14 4) rotate(-14)"><rect x={-40} y={-30} width={40} height={60} rx={6} fill="#4D8DE8" stroke={INK} strokeWidth={4} /><rect x={-40} y={-18} width={40} height={10} fill={INK} /></g><g transform="translate(14 -4) rotate(14)"><rect x={0} y={-30} width={40} height={60} rx={6} fill="#4D8DE8" stroke={INK} strokeWidth={4} /><rect x={0} y={-18} width={40} height={10} fill={INK} /></g><path d="M-30 -60 L30 -30 M30 -60 L-30 -30" stroke="#9AA3B5" strokeWidth={9} strokeLinecap="round" /></g>
const Piggy = () => <g transform="translate(0 -40)"><ellipse rx={50} ry={36} fill="#FFB3A8" stroke={INK} strokeWidth={5} /><ellipse cx={50} cy={0} rx={13} ry={15} fill="#FFB3A8" stroke={INK} strokeWidth={4} /><path d="M14 -34 l8 -16 l8 18Z" fill="#FFB3A8" stroke={INK} strokeWidth={4} /><circle cx={28} cy={-10} r={4} fill={INK} /><rect x={-16} y={-40} width={32} height={7} rx={3} fill={INK} /><rect x={-34} y={28} width={12} height={16} fill="#FFB3A8" stroke={INK} strokeWidth={3} /><rect x={20} y={28} width={12} height={16} fill="#FFB3A8" stroke={INK} strokeWidth={3} /></g>
const Sapling = () => <g><path d="M-30 -40 L30 -40 L24 0 L-24 0Z" fill="#F25F4C" stroke={INK} strokeWidth={5} /><path d="M0 -40 V-100" stroke="#2B7A4B" strokeWidth={7} /><path d="M0 -70 q36 -24 52 0 q-24 16 -52 0Z M0 -80 q-36 -24 -52 0 q24 16 52 0Z" fill="#43AA6B" stroke={INK} strokeWidth={4} /><Coin x={0} y={-122} r={24} /></g>
const Calendar = () => <g transform="translate(0 -56)"><rect x={-48} y={-50} width={96} height={100} rx={8} fill="#FFFBF2" stroke={INK} strokeWidth={5} /><rect x={-48} y={-50} width={96} height={28} rx={8} fill="#2B7A4B" stroke={INK} strokeWidth={5} /><path d="M-22 10 l14 16 l30 -34" stroke="#43AA6B" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
const ICONS = [Lens, Sheet, Umbrella, CutCard, Piggy, Sapling, Calendar]

// # one step: coloured block with its number + name, its object standing on top
const Step: React.FC<{ i: number }> = ({ i }) => {
  const { x, top } = STEP(i), Ic = ICONS[i]
  return <g>
    <rect x={x - 75} y={top} width={150} height={1920 - top} fill={C[i]} stroke={INK} strokeWidth={7} />
    <rect x={x - 75} y={top} width={150} height={22} fill="#FFFFFF" opacity={0.5} />
    <rect x={x + 40} y={top + 4} width={35} height={1916 - top} fill="#000" opacity={0.12} />
    <circle cx={x} cy={top + 74} r={34} fill="#FFFBF2" stroke={INK} strokeWidth={5} />
    <text x={x} y={top + 94} textAnchor="middle" fill={INK} style={B(54)}>{i + 1}</text>
    <text x={x} y={top + 152} textAnchor="middle" fill="#FFFFFF" stroke={INK} strokeWidth={5} paintOrder="stroke" style={B(NAMES[i].length > 7 ? 30 : 36)}>{NAMES[i]}</text>
    <g transform={i === 6 ? `translate(${x} ${top + 290})` : i === 2 ? `translate(${x - 44} ${top}) scale(0.85)` : `translate(${x} ${top})`}><Ic /></g>
  </g>
}

const Scene: React.FC = () => (
  <g>
    {/* # bright morning sky, sun glow behind the house at the top */}
    <Bg c="tall" id="fp2" top="#3E7FD8" bottom="#BFE0FF" rays={{ x: 960, y: 640, color: '#FFF2A0', o: 0.2 }} vig={0.25} />
    <Glow id="fp2g" x={960} y={700} r={420} color="#FFE27A" opacity={0.55} />
    <circle cx={960} cy={660} r={110} fill="#FFF3A0" />
    {[[150, 700, 120], [520, 760, 90], [300, 980, 80], [700, 980, 70]].map(([cx, cy, w], k) => <g key={k} fill="#FFFFFF" opacity={0.9}><ellipse cx={cx} cy={cy} rx={w} ry={w * 0.32} /><ellipse cx={Number(cx) + w * 0.4} cy={Number(cy) - w * 0.22} rx={w * 0.6} ry={w * 0.3} /></g>)}
    {[[250, 860], [420, 900], [600, 830]].map(([x, y], k) => <path key={`b${k}`} d={`M${x} ${y} q12 -14 24 0 q12 -14 24 0`} stroke="#2A3A6A" strokeWidth={5} fill="none" />)}
    {/* # far hills and a little town */}
    <path d="M0 1300 Q260 1200 520 1270 T1080 1230 V1920 H0Z" fill="#9BD3A0" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 8 }, (_, k) => <g key={`h${k}`} transform={`translate(${40 + k * 70} ${1290 - (k % 3) * 14})`}><rect x={-22} y={-40} width={44} height={40} fill={['#FFE9A6', '#FFFBF2', '#FFD8C8'][k % 3]} stroke={INK} strokeWidth={3} /><path d="M-28 -38 L0 -62 L28 -38Z" fill={['#F25F4C', '#4D8DE8', '#43AA6B'][k % 3]} stroke={INK} strokeWidth={3} /></g>)}
    {/* # the glowing house at the top of the stairs */}
    <g transform="translate(990 874) scale(0.8)">
      <rect x={-110} y={-170} width={220} height={170} fill="#FFFBF2" stroke={INK} strokeWidth={7} />
      <path d="M-136 -166 L0 -280 L136 -166Z" fill="#43AA6B" stroke={INK} strokeWidth={7} />
      <rect x={-26} y={-96} width={52} height={96} fill="#4D8DE8" stroke={INK} strokeWidth={5} />
      {[-74, 74].map((x) => <rect key={x} x={x - 22} y={-140} width={44} height={44} fill="#FFC93C" stroke={INK} strokeWidth={4} />)}
    </g>
    {Array.from({ length: 7 }, (_, i) => <Step key={i} i={i} />)}
    {/* # the starting point: an empty wallet with a $0 receipt at the foot of step 1 */}
    <g transform="translate(110 1250) rotate(-8) scale(0.8)">
      <rect x={-70} y={-48} width={140} height={96} rx={14} fill="#93603A" stroke={INK} strokeWidth={6} />
      <rect x={-70} y={-48} width={140} height={34} rx={14} fill="#B07A4C" stroke={INK} strokeWidth={5} />
      <g transform="translate(40 -70) rotate(14)"><rect x={-34} y={-34} width={68} height={60} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><text y={14} textAnchor="middle" fill="#C23E30" style={B(40)}>$0</text></g>
      {[[-90, -60], [-100, -20], [-80, 20]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r={10 + k * 3} fill="#C8B8A8" opacity={0.7} />)}
    </g>
    {/* # our hero halfway up, on step 3, pointing at the house */}
    <Person pose="pointUp" face="smiling" x={STEP(2).x + 34} y={STEP(2).top + 4} head={64} />
    {/* # a dotted gold route from the wallet up the steps to the door */}
    <path d={`M150 1210 ${Array.from({ length: 7 }, (_, i) => `L${STEP(i).x} ${STEP(i).top - 150}`).join(' ')} L975 820`} stroke="#FFE04A" strokeWidth={8} fill="none" strokeDasharray="6 20" strokeLinecap="round" opacity={0.85} />
    {/* # headline = the full title, so the cover reads alone */}
    <Head p="white-gold" lines={[{ t: 'HOW TO MAKE', size: 118 }, { t: 'A FINANCIAL PLAN', size: 112 }, { t: 'IN 7 STEPS', size: 150 }]} x={500} y={270} />
  </g>
)

const FP = pair3('How to Make a Financial Plan in 7 Steps', 'fp1', 'The video staircase: seven coloured steps climb from an empty $0 wallet to a glowing house, each carrying its object and name (NET WORTH, BUDGET, SAFETY NET, NO DEBT, GOALS, INVEST, REVIEW); our hero halfway up points at the top. "HOW TO MAKE / A FINANCIAL PLAN / IN 7 STEPS"', () => <Scene />)

export const FP1221COVER: V2[] = [...FP]
