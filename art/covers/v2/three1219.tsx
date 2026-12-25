// ============================================================
// COVERS — the three 2026-12-19 Shorts (owner 2026-12-21: "package them with detail dense rich polished cc mix cover").
// MIX style: each cover is the richest real scene from its own video (drawn fresh from the piece at one frame, no
// captions), so the cover promises exactly what the video shows, plus one 2–4 word headline that adds to the title.
//  · rich  — dusk hill: mansions linked by a gold coin road, MONEY THAT WORKS sign, commuters trudging below.
//            "WHY THE RICH / KEEP GETTING / RICHER" (owner 12-22)   (palette white-lime on dusk purple)
//  · mc    — the high street bank desk: the loan officer types NEW LOAN +$100,000 into YOU's account.
//            "WHO ACTUALLY / CREATES / MONEY?" (owner 12-23)    (white-pink, ringed, on the pale bank wall)
//  · hb    — the hook: you chained to numbered weights in the hallway in front of the WEALTH door.
//            "10 HABITS / THAT KEEP YOU / BROKE" (owner 12-23)   (white-lilac on dark wood)
// All key art inside y 240–1680; pair3 renders -yt / -fb / -tt logo spots.
// ============================================================
import React from 'react'
import { type V2 } from './kit'
import { Head } from './headline'
import { pair3 } from './shorts1117'
import { Part } from '../cast'
import { getPiece } from '../../diorama/registry'
import '../../diorama/pieces'
import { CUES_RICH, CUES_MC } from './cues1219'
import { HallSet, HallFront } from '../../diorama/habits1219/sets'
import { Weight, Chain, Shackle, EmptyWallet } from '../../diorama/habits1219/hook'
import { act, Cast } from '../../diorama/story/kit'

// # draw one diorama piece exactly as the video shows it at global frame f (cues from the job's own voice timing)
const Frame: React.FC<{ piece: string; f: number; cues: Record<string, number> }> = ({ piece, f, cues }) => {
  const P = getPiece(piece)
  const c = (k: string) => { const v = cues[k]; if (v === undefined) throw new Error(`cover ${piece}: no cue ${k}`); return v }
  return <P.Component f={f} c={c} from={0} to={99999} />
}

// # a flying banknote (our green note, outlined)
const Note: React.FC<{ x: number; y: number; r: number; s: number }> = ({ x, y, r, s }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-80} y={-40} width={160} height={80} rx={8} fill="#7CC98A" stroke="#1A2A20" strokeWidth={5} />
    <rect x={-66} y={-28} width={132} height={56} rx={6} fill="none" stroke="#2E7A44" strokeWidth={3} />
    <circle r={20} fill="#BFE8C4" stroke="#2E7A44" strokeWidth={3} /><text y={8} textAnchor="middle" fontSize={24} fontWeight={800} fill="#2E7A44">$</text>
  </g>
)

// # a soft dark band behind the headline so it reads over a busy scene
const Band: React.FC<{ y: number; h: number; o?: number }> = ({ y, h, o = 0.45 }) => (
  <g>
    <defs><linearGradient id={`band${y}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity={0} /><stop offset="0.25" stopColor="#000" stopOpacity={o} /><stop offset="0.75" stopColor="#000" stopOpacity={o} /><stop offset="1" stopColor="#000" stopOpacity={0} /></linearGradient></defs>
    <rect x={0} y={y} width={1080} height={h} fill={`url(#band${y})`} />
  </g>
)

const RICH = pair3('Why the Rich Keep Getting Richer', 'rr1', 'Dusk hill from the video: mansions joined by a glowing coin road, MONEY THAT WORKS sign, commuters below. "THEIR MONEY HAS A JOB"', () => (
  <g>
    {/* # the scene sits 360 px lower so the commuters fill the bottom of the crop; dusk sky + skyline fill the top */}
    <defs><linearGradient id="rr1-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3A2E6E" /><stop offset="1" stopColor="#8A6AB0" /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={700} fill="url(#rr1-sky)" />
    {Array.from({ length: 30 }, (_, k) => <circle key={k} cx={(k * 197) % 1080} cy={40 + ((k * 83) % 420)} r={k % 4 ? 2 : 3.5} fill="#FFF4D8" opacity={0.75} />)}
    <circle cx={900} cy={170} r={56} fill="#FFF0C8" /><circle cx={900} cy={170} r={100} fill="#FFF0C8" opacity={0.18} />
    <Part name="rich-hill" kind="scenery" x={0} y={360} w={1080} h={1560}><g transform="translate(0 360)"><Frame piece="rr-hook" f={270} cues={CUES_RICH} /></g></Part>
    <Band y={180} h={420} o={0.3} />
    <Head p="white-lime" lines={[{ t: 'WHY THE RICH', size: 120 }, { t: 'KEEP GETTING', size: 112 }, { t: 'RICHER', size: 168 }]} x={540} y={230} />
  </g>
))

const MC = pair3('Who Actually Creates Money?', 'mc1', 'High street bank desk from the video: the loan officer types NEW LOAN +$100,000 into YOU\'s account. "YOUR LOAN CREATED IT"', () => (
  <g>
    <Part name="bank-desk" kind="scenery" x={0} y={0} w={1080} h={1920}><Frame piece="mc-lend" f={1448} cues={CUES_MC} /></Part>
    {/* # new money bursting out of the screen: notes fly up out of the +$100,000 */}
    {[[560, 1000, -20, 0.9], [470, 880, 15, 0.8], [660, 860, -35, 0.85], [400, 760, 25, 0.7], [740, 740, -10, 0.75], [560, 680, 8, 0.65]].map(([x, y, r, sc], k) => <Note key={k} x={x} y={y} r={r} s={sc} />)}
    <Band y={1180} h={480} o={0.5} />
    <Head p="white-pink" lines={[{ t: 'WHO ACTUALLY', size: 124 }, { t: 'CREATES', size: 124 }, { t: 'MONEY?', size: 160 }]} x={540} y={1265} />
  </g>
))

// # owner 2026-12-23: "not angry face ever" + headline "10 habits that keep you broke". Redrawn: worried hero reaching for
// # the WEALTH door, all TEN weights visible (gold #10 on top), nothing over the reaching arm, wallet + unpaid bills in front.
const HB_W: [number, number][] = [[62, 1610], [164, 1610], [266, 1610], [368, 1610], [113, 1512], [215, 1512], [317, 1512], [164, 1414], [266, 1414]]
const Bill: React.FC<{ x: number; y: number; r: number; s?: number }> = ({ x, y, r, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-92} y={-56} width={190} height={124} rx={6} fill="#000" opacity={0.25} /><rect x={-95} y={-62} width={190} height={124} rx={6} fill="#FFF6E4" stroke="#22160E" strokeWidth={5} />
    {[-40, -24].map((d) => <rect key={d} x={-76} y={d} width={d === -40 ? 110 : 80} height={8} rx={4} fill="#CDBFA4" />)}
    <g transform="rotate(-6)"><rect x={-70} y={-2} width={140} height={46} rx={6} fill="none" stroke="#C8352B" strokeWidth={5} /><text y={34} textAnchor="middle" fill="#C8352B" style={{ font: '400 38px "Bebas Neue"' }}>PAST DUE</text></g>
  </g>
)
const HB = pair3('10 Money Habits That Keep You Broke', 'hb1', 'You, worried, chained to ten numbered iron weights (gold #10 on top), reaching for the glowing WEALTH door. "10 HABITS THAT KEEP YOU BROKE"', () => (
  <g>
    <Part name="weights-hall" kind="scenery" x={0} y={0} w={1080} h={1920}>
      <HallSet f={60} pulse={1} />
      <defs><radialGradient id="hb1-warm" cx="0.72" cy="0.55" r="0.75"><stop offset="0" stopColor="#FFD98A" stopOpacity={0.42} /><stop offset="0.5" stopColor="#FFB45E" stopOpacity={0.16} /><stop offset="1" stopColor="#FFB45E" stopOpacity={0} /></radialGradient></defs>
      <rect x={0} y={0} width={1080} height={1920} fill="url(#hb1-warm)" />
      <g transform="translate(190 0)"><HallFront f={60} /></g>
      <Weight n={10} x={215} y={1318} s={1.02} glow={1} />
      {HB_W.map(([x, y], i) => <Weight key={i} n={i + 1} x={x} y={y} s={0.72} />)}
      <Chain x0={418} y0={1590} x1={556} y1={1545} sag={34} taut={0} />
      <Cast who="hero" pose={act(200, [[0, 'pull', 'worried']])} at={{ x: 600, y: 1570, scale: 1.36 }} f={200} />
      <Shackle x={555} y={1540} s={0.9} />
      <Bill x={250} y={1790} r={-9} /><Bill x={870} y={1785} r={8} s={0.95} />
      <EmptyWallet x={560} y={1790} s={1.05} tilt={-8} />
    </Part>
    <Band y={180} h={545} o={0.34} />
    <Head p="white-lilac" lines={[{ t: '10 HABITS', size: 168 }, { t: 'THAT KEEP YOU', size: 112 }, { t: 'BROKE', size: 190 }]} x={560} y={262} />
  </g>
))

export const THREE1219COVER: V2[] = [...RICH, ...MC, ...HB]
