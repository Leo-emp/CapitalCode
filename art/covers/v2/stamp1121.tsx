// ============================================================
// COVER — "Why Your Coffee Shop Gives You a Free Stamp Card" (story Short, owner approved the video 2026-11-21)
// MIX style: the story's own warm café palette (terracotta + brass), the real object (the 12-box card with
// 2 free stamps) hung on a fishing hook like bait, our hero reaching up for it. Main idea: the "gift" is bait.
// All key art sits in y 240–1680 so the TikTok 3:4 crop still works (pair3 renders the 3 logo spots).
// ============================================================
import React from 'react'
import { Glow } from '../kit'
import { Bg, INK, type V2 } from './kit'
import { Head } from './headline'
import { pair3, Person, Ground } from './shorts1117'
import { StampCard } from '../../diorama/storystamp/storystamp'

const STAMP = pair3('Why Your Coffee Shop Gives You a Free Stamp Card', 'stc1', 'A giant café stamp card with 2 free stamps hangs on a brass fishing hook like bait over a warm café floor; our hero reaches up for it, smiling: "FREE? IT\'S BAIT."', () => (
  <g>
    <Bg c="tall" id="stc1" top="#E0744A" bottom="#4A1A0A" rays={{ x: 760, y: 300, color: '#FFE2A8', o: 0.18 }} vig={0.35} />
    <Glow id="stc1g" x={560} y={1000} r={460} color="#FFE2A8" opacity={0.35} />
    <Ground y={1640} c="#3A1408" line="#8A4A2A" />
    <StampCard x={540} y={1010} s={1.3} r={-6} boxes={12} stamps={[0, 0]} f={999} glow={0.8} />
    {/* # the brass fishing line comes down under the headline and the hook bites the card's top edge */}
    <path d="M860 0 L860 700" stroke="#F2D27A" strokeWidth={8} />
    <path d="M860 700 L860 760 Q860 815 815 815 Q778 815 774 780" fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" />
    <path d="M860 700 L860 760 Q860 815 815 815 Q778 815 774 780" fill="none" stroke="#C8CDD2" strokeWidth={12} strokeLinecap="round" />
    <path d="M774 780 L760 806 L790 798 Z" fill="#C8CDD2" stroke={INK} strokeWidth={5} />
    {/* # our hero below, full body, reaching up for the "free" card */}
    <Person pose="reachUp" face="smiling" x={800} y={1680} head={80} />
    <Head p="white-cyan" lines={[{ t: 'FREE?', size: 190 }, { t: "IT'S BAIT.", size: 180 }]} x={540} y={250} />
  </g>
))

export const STAMP1121: V2[] = [...STAMP]
