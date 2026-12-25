// ============================================================
// COVER — "Pay Off Credit Card Debt Fast" (2026-12-17), Hero Explains Short. SCENE style, one cover.
// Main idea: you beat your credit cards. Picture: the video's own DEBT FIGHT arena. Our hero cheers with both fists up,
// the 29% coral card is knocked out (KO eyes, flying, PAID OFF!), the 22% purple and 18% teal cards cower, scared.
// Headline: "PAY OFF YOUR / CREDIT CARD / FAST". Palette: palcheck "#1C1F52" → white-redring (76, not RECENT; ink-* banned).
// All key art inside y 240–1680 (TikTok / IG crop); pair3 renders -yt / -fb / -tt logo spots.
// ============================================================
import React from 'react'
import { type V2 } from './kit'
import { Head } from './headline'
import { pair3, Person } from './shorts1117'
import { Part } from '../cast'
import { Arena, ArenaFront } from '../../diorama/ccdebt/sets'
import { Card, Burst, Pill, Coin, Glow, CORAL, CORAL2, GOLD, GREEN, INK, BB } from '../../diorama/ccdebt/kit'

// # the three fighters from the video (rate belt on top of each card)
const Belt: React.FC<{ x: number; y: number; rate: string; hot?: boolean }> = ({ x, y, rate, hot }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-80} y={-34} width={160} height={68} rx={18} fill={GOLD} stroke={INK} strokeWidth={6} />
    <rect x={-66} y={-22} width={132} height={44} rx={12} fill={hot ? '#E8322E' : '#FFFFFF'} stroke={INK} strokeWidth={4} />
    <text y={14} textAnchor="middle" fill={hot ? '#FFFFFF' : INK} style={BB(38, 1)}>{rate}</text>
  </g>
)

const DEBT = pair3('Pay Off Credit Card Debt Fast', 'cd1', 'DEBT FIGHT arena: our hero cheers, fists up; the 29% coral card is knocked out mid-air with PAID OFF!; the purple 22% and teal 18% cards cower. "PAY OFF YOUR CREDIT CARD FAST"', () => (
  <g>
    <g transform="translate(0 110)"><Arena id="cd1-a" t={40} /></g>
    <rect x={0} y={0} width={1080} height={112} fill="#0E0F2C" />
    {/* # hide the arena's own big screen: the headline sits there */}
    <rect x={270} y={200} width={540} height={290} fill="#14163F" />
    <Glow id="cd1-top" x={540} y={420} r={620} c="#3A2F8A" o={0.5} />
    {/* # knocked-out coral card flying up and right, with impact burst and coins */}
    <Part name="ko-card" kind="object" x={420} y={860} w={360} h={420}>
      <Burst x={600} y={1110} r={230} k={1} c={GOLD} n={16} />
      <Card x={600} y={1090} s={0.8} r={-24} mood="ko" col={[CORAL, CORAL2]} t={12} />
      <Pill x={610} y={890} text="PAID OFF!" k={1} bg={GREEN} ink="#FFFFFF" size={64} r={-6} />
      {[[470, 990, 0.8], [740, 960, 0.7], [700, 1240, 0.6], [500, 1220, 0.65]].map(([x, y, s], i) => <Coin key={i} x={x} y={y} s={s} spin={i * 3} />)}
    </Part>
    {/* # the next two cards, scared, waiting their turn */}
    <Part name="cards" kind="object" x={680} y={1120} w={400} h={300}>
      <Belt x={800} y={1190} rate="22%" hot />
      <Card x={800} y={1290} s={0.6} mood="scared" col={['#9A6AE0', '#6A40B0']} t={30} />
      <Belt x={975} y={1215} rate="18%" />
      <Card x={975} y={1310} s={0.55} mood="scared" col={['#2EA0A8', '#1F7078']} t={60} />
    </Part>
    <Glow id="cd1-g" x={230} y={1250} r={380} c="#FFF6C8" o={0.35} />
    <Person pose="celebrate" face="smiling" x={215} y={1700} head={160} />
    <g transform="translate(0 110)"><ArenaFront t={40} /></g>
    <Head p="white-redring" lines={[{ t: 'PAY OFF YOUR', size: 120 }, { t: 'CREDIT CARD', size: 160 }, { t: 'FAST', size: 150 }]} x={540} y={290} />
  </g>
))

export const CCDEBT1217COVER: V2[] = [...DEBT]
