// ============================================================
// COVER — "How to Get an 800 Credit Score" (2026-12-19), Hero Explains Short. MIX style, one cover.
// Main idea: four steps climb you to an 800 score. Picture: the video's own sunlit atrium with the 4-step stair.
// The big score dial glows 812 over the open 800 door. Each step holds its own prop from the video:
//   1 = phone with AUTOPAY switched on, 2 = limit jug filled to 7%, 3 = the oldest card (glasses, happy),
//   4 = scissors cutting a new-card application. Our hero stands on step 2, pointing up at the dial.
// Headline: "4 STEPS TO / AN 800 SCORE". Palette: palcheck "#F6E3C8" → white-mint (76, not RECENT; ink-* banned).
// One fact tag on the floor: "ON-TIME PAYMENTS = 35%". All key art inside y 240–1680 (TikTok / IG crop).
// pair3 renders the -yt / -fb / -tt logo spots.
// ============================================================
import React from 'react'
import { type V2 } from './kit'
import { Head } from './headline'
import { pair3, Person } from './shorts1117'
import { Part } from '../cast'
import { Atrium, STAIR } from '../../diorama/cs800/sets'
import { ScoreDial, CCard, Phone, Toggle, LimitJug, Scissors, Cross, Pill, Burst, Sparkles, Confetti, Coin, Glow, Shadow, BB, INK, GOLD, GREEN, RED, PAPER, STEEL, PLUM, PLUM2 } from '../../diorama/cs800/kit'

const T = 30 // # frozen animation time for the set's living details

// # a little numbered tag above each prop, so the four steps read at a glance
const _Tag: React.FC<{ x: number; y: number; n: number }> = ({ x, y, n }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={26} fill={GOLD} stroke={INK} strokeWidth={5} />
    <text y={17} textAnchor="middle" fill={INK} style={BB(44)}>{n}</text>
  </g>
)

const CS = pair3('How to Get an 800 Credit Score', 'cs8', 'Sunlit atrium from the video: 4 numbered stairs, each with its prop (autopay phone, 7% jug, oldest card, scissors on a card application); 812 dial glows over the open 800 door; hero on step 2 points up. "4 STEPS TO AN 800 SCORE"', () => (
  <g>
    <Part name="atrium" kind="scenery" x={0} y={0} w={1080} h={1920}>
      <Atrium id="cs8-a" t={T} lit={[1, 1, 1, 1]} open={0.7} />
    </Part>

    {/* # the goal: score dial glowing 812 above the open door */}
    <Part name="dial" kind="object" x={380} y={630} w={320} h={320}>
      <Burst x={540} y={790} r={240} k={1} c={GOLD} n={18} />
      <ScoreDial x={540} y={790} s={0.85} score={812} id="cs8-d" glow={1} t={T} />
      <Sparkles x={340} y={600} w={400} h={380} t={T} n={12} c={GOLD} />
    </Part>

    {/* # step 1 prop (left, on tread 1): phone, AUTOPAY on */}
    <Part name="p1-phone" kind="object" x={240} y={1120} w={120} h={210}>
      <Shadow x={300} y={1330} rx={70} />
      <Phone x={300} y={1226} s={0.32} r={-5}>
        <text y={-150} textAnchor="middle" fill={INK} style={BB(64, 2)}>AUTOPAY</text>
        <Toggle x={0} y={-20} on={1} s={2.4} />
        <text y={140} textAnchor="middle" fill={GREEN} style={BB(70, 2)}>ON</text>
        <path d="M-60 210 l40 40 l80 -90" stroke={GREEN} strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </Phone>
    </Part>

    {/* # step 2 prop (right, on tread 2): limit jug filled only to 7% */}
    <Part name="p2-jug" kind="object" x={700} y={1000} w={130} h={220}>
      <LimitJug x={765} y={1218} s={0.4} fill={0.07} top="7%" t={T} />
    </Part>

    {/* # step 3 prop (left, on tread 3): the oldest card, wise and happy (glasses) */}
    <Part name="p3-card" kind="object" x={320} y={1010} w={160} h={100}>
      <Shadow x={400} y={1108} rx={80} />
      <CCard x={400} y={1060} s={0.5} r={-4} col={[PLUM, PLUM2]} mood="happy" glasses label="SINCE 2009" t={T} />
    </Part>

    {/* # step 4 prop (right, on tread 4): scissors cutting a new-card application, red X */}
    <Part name="p4-apply" kind="object" x={600} y={900} w={160} h={100}>
      <Shadow x={680} y={998} rx={70} />
      <g transform="translate(680 948) rotate(6) scale(1.15)">
        <rect x={-58} y={-46} width={116} height={92} rx={8} fill={PAPER} stroke={INK} strokeWidth={4} />
        <text y={-18} textAnchor="middle" fill={INK} style={BB(20, 1)}>APPLY NOW</text>
        {[0, 1, 2].map((k) => <rect key={k} x={-40} y={-4 + k * 14} width={80} height={6} rx={3} fill={STEEL} />)}
      </g>
      <Scissors x={640} y={975} s={0.45} r={-30} open={0.5} />
      <Cross x={735} y={905} s={0.5} k={1} />
    </Part>

    {/* # our hero in front on the floor, right side, pointing up at the 812 dial */}
    <Glow id="cs8-h" x={890} y={1450} r={300} c="#FFF6C8" o={0.35} />
    <Person pose="pointUp" face="smiling" x={900} y={1665} head={100} flip />

    {/* # floor: coins and the one fact tag */}
    {[[110, 1530, 0.7], [640, 1640, 0.6], [700, 1600, 0.7]].map(([x, y, s], i) => <Coin key={i} x={x} y={y} s={s} />)}
    <Pill x={360} y={1580} text="ON-TIME PAYMENTS = 35%" k={1} bg={GREEN} ink="#FFFFFF" size={50} r={-2} />

    <Confetti t={T} n={36} o={0.9} />
    <Head p="white-mint" lines={[{ t: '4 STEPS TO', size: 130 }, { t: 'AN 800 SCORE', size: 150 }]} x={540} y={300} />
  </g>
))

export const CS1219COVER: V2[] = [...CS]
