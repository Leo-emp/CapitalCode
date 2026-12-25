// ============================================================
// COVER — "10 Financial Goals to Hit Before You Turn 25" (2026-12-07), Hero Explains Short. SCENE style, one cover.
// Main idea: a checklist of 10 big money goals with a deadline (your 25th birthday).
// Picture: the video's own planning room (goal 10's set); our hero full-body, smiling, holding up the
// BEFORE 25 clipboard with goals ticked; a birthday cake with "25" candles on the floor = the deadline.
// Headline "10 GOALS / BEFORE 25" on a deep-blue top band. Palette: palcheck "#2A4E9A" -> yellow-white (owner 2026-12-07: never dark headline text, bright + eye-catching only).
// All key art inside y 240–1680 (TikTok / IG crop); pair3 renders -yt / -fb / -tt logo spots.
// ============================================================
import React from 'react'
import { type V2 } from './kit'
import { Head } from './headline'
import { pair3, Person } from './shorts1117'
import { Part } from '../cast'
import { PlanRoom } from '../../diorama/goals25/sets'
import { Clipboard, Cake25, Glow } from '../../diorama/goals25/props'

const GOALSC = pair3('10 Financial Goals to Hit Before You Turn 25', 'goals7', 'The planning room from goal 10: our hero smiling and holding up a big BEFORE 25 checklist with goals ticked, a "25" birthday cake beside him. "10 GOALS / BEFORE 25" on a deep-blue band.', () => (
  <g>
    <rect x={0} y={0} width={1080} height={1920} fill="#2A4E9A" />
    {/* # the room sits 250 px lower (floor at y 1690): its whiteboard fills the middle, the top band is free for the headline */}
    <g transform="translate(0 250)"><PlanRoom id="goals7-r" t={0} /></g>
    <rect x={0} y={0} width={1080} height={470} fill="#2A4E9A" />
    <rect x={0} y={462} width={1080} height={12} fill="#1A2F60" />
    <Glow id="goals7-g" x={700} y={1180} r={480} c="#FFE27A" o={0.28} />
    {/* # the checklist is the subject: big, tilted, 7 of 10 boxes ticked so it reads "in progress" */}
    <Part name="checklist" kind="object" x={480} y={740} w={440} h={600}><Clipboard x={700} y={1050} s={1.25} r={6} ticks={7} /></Part>
    <Part name="cake" kind="object" x={780} y={1400} w={290} h={300}><Cake25 x={920} y={1690} s={1.05} t={4} /></Part>
    <Person pose="present" face="smiling" x={270} y={1690} head={190} />
    <Head p="yellow-white" lines={[{ t: '10 GOALS', size: 210 }, { t: 'BEFORE 25', size: 170 }]} x={540} y={280} />
  </g>
))

export const GOALS1207COVER: V2[] = [...GOALSC]
