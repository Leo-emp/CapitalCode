// ============================================================
// COVER — "Why Airlines Sell Seats That Don't Exist" (Short), owner 2026-11-16.
// SCENE style: a plane at sunset so overbooked it's absurd — two faces squeezed in
// every window, people crammed in the door under a red FULL sign, one passenger
// even sitting on the wing, a queue still climbing the stairs — while our hero
// stands on the tarmac, shocked, holding a boarding pass for a seat that's gone.
// Numbers from the video's example: 180 seats, about 189 tickets sold.
// Headline palette from palette.ts: 'white-cyan' (complementary to the sunset orange).
//   al189-fb → logo top-left (YouTube Shorts + FB/IG)   al189-tt → logo y 270, cropped to y 240–1680 (TikTok)
// ============================================================
import React from 'react'
import { CoverCanvas, Glow } from '../kit'
import { Emblem } from '../../logo/Emblem'
import { Hero } from '../cast'
import { actorHeight } from '../../rig/Actor'
import { getPose } from '../../rig/pose'
import { v2, Bg, Sign, INK } from './kit'
import { Extra } from './scene'
import { Head } from './headline'

const SKIN = ['#F2C9A8', '#D9A27C', '#B87A52', '#8A5A3A', '#F6D6BC', '#C98E6A']
const HAIR = ['#2A1E16', '#6E4C30', '#C9A24A', '#1A1A1A', '#8A3A1A', '#D8D4CC']

// # a little face peeking out of a window (x,y = face centre, r = face radius)
const Peek: React.FC<{ x: number; y: number; r: number; k: number }> = ({ x, y, r, k }) => (
  <g stroke={INK} strokeWidth={4}>
    <circle cx={x} cy={y} r={r} fill={SKIN[k % 6]} />
    <path d={`M${x - r} ${y - r * 0.1} Q${x - r} ${y - r * 1.15} ${x} ${y - r * 1.1} Q${x + r} ${y - r * 1.15} ${x + r} ${y - r * 0.1} Q${x} ${y - r * 0.7} ${x - r} ${y - r * 0.1} Z`} fill={HAIR[(k * 5) % 6]} />
    <circle cx={x - r * 0.35} cy={y + r * 0.05} r={r * 0.14} fill={INK} stroke="none" /><circle cx={x + r * 0.35} cy={y + r * 0.05} r={r * 0.14} fill={INK} stroke="none" />
    {/* # squashed, annoyed mouths */}
    <path d={`M${x - r * 0.3} ${y + r * 0.5} Q${x} ${y + r * (k % 2 ? 0.3 : 0.65)} ${x + r * 0.3} ${y + r * 0.5}`} fill="none" strokeWidth={3} />
  </g>
)

// # the airliner, side view, nose off to the right
const Plane: React.FC = () => (
  <g strokeLinejoin="round" stroke={INK}>
    {/* # tail fin */}
    <path d="M-20 900 L40 690 L170 690 L230 900 Z" fill="#2F6FE0" strokeWidth={10} />
    <path d="M50 724 L160 724 L170 774 L40 774 Z" fill="#FFFFFF" strokeWidth={6} />
    {/* # far wing (behind the body) */}
    <path d="M560 960 L760 760 L860 760 L780 960 Z" fill="#9AA6B8" strokeWidth={8} />
    {/* # fuselage */}
    <path d="M-40 880 L1060 860 Q1180 870 1200 1000 Q1180 1120 1060 1130 L-40 1110 Q-80 1000 -40 880 Z" fill="#F4F6FA" strokeWidth={12} />
    <path d="M-40 1050 L1180 1050 L1170 1080 L-40 1080 Z" fill="#2F6FE0" stroke="none" />
    <path d="M-40 1080 L1170 1080 Q1150 1115 1060 1128 L-40 1110 Z" fill="#C9D2E0" stroke="none" />
    {/* # windows, every one with TWO faces squeezed in */}
    {Array.from({ length: 9 }, (_, k) => {
      const x = 470 + k * 68
      return <g key={k}>
        <rect x={x - 26} y={920} width={52} height={66} rx={22} fill="#BFE4FF" strokeWidth={6} />
        <clipPath id={`w${k}`}><rect x={x - 26} y={920} width={52} height={66} rx={22} /></clipPath>
        <g clipPath={`url(#w${k})`}><Peek x={x - 10} y={958} r={17} k={k} /><Peek x={x + 12} y={962} r={17} k={k + 3} /></g>
      </g>
    })}
    {/* # open door, crammed with people */}
    <rect x={290} y={900} width={120} height={200} rx={16} fill="#1A2030" strokeWidth={10} />
    <Peek x={320} y={950} r={26} k={1} /><Peek x={372} y={944} r={26} k={4} /><Peek x={346} y={1004} r={26} k={2} /><Peek x={318} y={1056} r={24} k={5} /><Peek x={378} y={1052} r={24} k={0} />
    {/* # near wing (in front of the body) */}
    <path d="M520 1060 L860 1060 L1000 1270 L820 1270 Z" fill="#B8C2D2" strokeWidth={10} />
    <path d="M760 1190 L900 1190 L900 1250 L760 1250 Z" fill="#6E7A8E" strokeWidth={7} />
  </g>
)

// # boarding stairs truck from the door down to the tarmac
const Stairs: React.FC = () => (
  <g stroke={INK} strokeLinejoin="round">
    <path d="M290 1100 L410 1100 L250 1520 L110 1520 Z" fill="#E8E8EC" strokeWidth={9} />
    {Array.from({ length: 8 }, (_, k) => { const t = (k + 1) / 9; return <path key={k} d={`M${290 - 180 * t} ${1100 + 420 * t} L${410 - 160 * t} ${1100 + 420 * t}`} strokeWidth={6} /> })}
    <path d="M290 1100 L100 1500 M290 1040 L100 1440" fill="none" strokeWidth={8} />
    <rect x={60} y={1500} width={240} height={60} rx={10} fill="#FFC23A" strokeWidth={8} />
  </g>
)

// # boarding pass in the hero's hand
const Pass: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`rotate(-14 ${x} ${y})`} strokeLinejoin="round">
    <rect x={x - 110} y={y - 52} width={220} height={104} rx={12} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
    <rect x={x - 110} y={y - 52} width={56} height={104} rx={12} fill="#2F6FE0" stroke={INK} strokeWidth={8} />
    <text x={x + 26} y={y + 26} textAnchor="middle" style={{ font: '400 78px "Bebas Neue"' }} fill="#1E2A44">12A</text>
  </g>
)

const Scene: React.FC<{ logoY: number }> = ({ logoY }) => {
  const pose = getPose('present'), scale = 112 / (0.22 * actorHeight(pose, 1))
  return <CoverCanvas canvas="tall" emblem="none">
    {/* # sunset airport sky */}
    <Bg c="tall" id="al1" top="#FF9A4A" bottom="#7A2A5A" rays={{ x: 760, y: 820, color: '#FFE7A0', o: 0.16 }} vig={0.3} />
    <Glow id="al1s" x={820} y={820} r={300} color="#FFE7A0" opacity={0.75} />
    {/* # far runway lights + terminal silhouette */}
    <path d="M0 1260 L0 1180 L160 1180 L160 1140 L420 1140 L420 1200 L1080 1200 L1080 1260 Z" fill="#4A1A3A" opacity={0.6} />
    {/* # tarmac */}
    <rect x={0} y={1500} width={1080} height={420} fill="#3A3442" stroke={INK} strokeWidth={8} />
    {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={60 + k * 230} y={1700} width={130} height={18} rx={9} fill="#FFE04A" opacity={0.7} />)}

    <Plane />
    <Stairs />
    {/* # a red FULL sign on the door */}
    <Sign x={350} y={850} w={170} h={74} bg="#E0242A" t="FULL" fg="#FFFFFF" size={60} r={-6} />
    {/* # queue still climbing the stairs, and one guy sitting on the wing */}
    <Extra who="buyer" pose="walkA" face="worried" x={220} y={1360} s={0.38} flip />
    <Extra who="investorF" pose="walkB" face="angry" x={160} y={1490} s={0.4} flip />
    <Extra who="zoe" pose="sit" face="angry" x={900} y={1168} s={0.34} />

    {/* # our hero, shocked on the tarmac, holding his useless boarding pass */}
    <Hero pose="present" expression="shocked" x={640} y={1660} scale={scale} flip
      hold={(h) => <Pass x={h.x - 40} y={h.y - 40} />} />

    {/* # headline (palette: white-cyan) */}
    <Head p="white-cyan" lines={[{ t: '180 SEATS.', size: 190 }, { t: '189 PEOPLE.', size: 200 }]} x={540} y={270} />
    <g transform={`translate(30 ${logoY})`}><rect width={86} height={86} rx={16} fill="rgba(5,7,12,0.82)" /><g transform="translate(6 7)"><Emblem size={74} /></g></g>
  </CoverCanvas>
}
const T = "Why Airlines Sell Seats That Don't Exist"
const CONCEPT = 'A comically overbooked plane at sunset — two faces per window, people crammed in the door under a red FULL sign, one on the wing — while our shocked hero holds his 12A boarding pass on the tarmac: "180 SEATS. 189 PEOPLE."'
export const AL189_FB = { ...v2('shorts', T, 'al189-fb', CONCEPT, () => <Scene logoY={30} />) }
export const AL189_TT = { ...v2('shorts', T, 'al189-tt', CONCEPT, () => <Scene logoY={270} />) }
