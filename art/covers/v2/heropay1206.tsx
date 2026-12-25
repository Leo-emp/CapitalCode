// ============================================================
// COVER — "Never Broke Before Payday" (2026-12-06), the first Hero Explains Short. MIX style, one cover.
// Main idea: the last week before payday, and you still have money. Picture: the video's own morning apartment,
// the wall calendar with the last days glowing and payday ringed, our hero holding his wallet open WITH cash,
// smiling; the three containers (blue bills lockbox, green savings jar, yellow wallet) on the coffee table.
// Headline (owner 2026-12-06): "HOW TO NEVER BE / BROKE AGAIN / BEFORE PAYDAY". Palette: palcheck "#FFDDB0" → white-lilac (76, not RECENT).
// All key art inside y 240–1680 (TikTok / IG crop); pair3 renders -yt / -fb / -tt logo spots.
// ============================================================
import React from 'react'
import { type V2 } from './kit'
import { Head } from './headline'
import { pair3, Person } from './shorts1117'
import { Part } from '../cast'
import { Apartment, Calendar, CoffeeTable, BillsBox, SavingsJar, Wallet, Glow } from '../../diorama/heropay/props'

const PAY = pair3('Never Broke Before Payday', 'hp1', 'Morning apartment: calendar with the last week glowing and payday ringed, our hero smiling with his wallet open and full of cash, the blue lockbox, green jar and yellow wallet on the table. "HOW TO NEVER BE BROKE AGAIN BEFORE PAYDAY"', () => (
  <g>
    {/* # the room sits 80 px lower so the bottom third is full (cover gate); wall colour fills the top */}
    <rect x={0} y={0} width={1080} height={400} fill="#FFE9C8" />
    <g transform="translate(0 80)">
      <Apartment id="hp1-a" t={0} morning={1} />
      {/* # Part boxes (screen space, after the 80 px shift) let the cover gate see the calendar and the table props */}
      <Part name="calendar" kind="object" x={637} y={790} w={306} h={350}><Calendar x={790} y={720} s={0.9} crossed={25} circle={30} glowDays={1} pulse={0.6} /></Part>
      <Part name="table" kind="object" x={520} y={1290} w={420} h={270} touches={['hero']}>
        <CoffeeTable x={740} y={1560} w={420} />
        <BillsBox id="hp1-bb" x={620} y={1352} s={0.7} shut={1} />
        <SavingsJar id="hp1-sj" x={765} y={1352} s={0.7} grow={1} coins={0.8} />
        <Wallet x={885} y={1312} s={0.58} cash={0.9} />
      </Part>
    </g>
    <Glow id="hp1-g" x={330} y={1150} r={420} c="#FFF6C8" o={0.5} />
    <Person pose="hold" face="smiling" x={250} y={1760} head={182}
      hold={(h) => <Wallet x={h.x + 10} y={h.y - 55} s={0.8} open={1} cash={1} tilt={-6} />} />
    <Head p="white-lilac" lines={[{ t: 'HOW TO NEVER BE', size: 120 }, { t: 'BROKE AGAIN', size: 170 }, { t: 'BEFORE PAYDAY', size: 120 }]} x={540} y={290} />
  </g>
))

export const HEROPAY1206: V2[] = [...PAY]
