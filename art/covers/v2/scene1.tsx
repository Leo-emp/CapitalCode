// ============================================================
// COVERS v2 SCENE style — 3 samples for owner approval (2026-11-14).
// Saved as new_cover_scene.jpg next to new_cover.jpg (nothing replaced).
// ============================================================
import React from 'react'
import { v2, Bg, Floor, Canvas2, Sign, BrandCard, INK } from './kit'
import { CloseUp, Extra, Flame, Screen, Shock, Flying } from './scene'
import { Glow } from '../kit'

// # 1 — Nvidia's $440B day: our hero, sweating in panic, on a burning trading floor; traders run; red screens; "-$440 BILLION"
export const SC_NVIDIA = { ...v2('long', "Why the Stock Market Just Fell Nvidia's $440 Billion Day", 'sc-nvsell',
  'Our hero sweats in panic in close-up on a burning trading floor: red falling screens, a cracked green NVIDIA sign, traders running, cash flying: "-$440 BILLION".', () => (
  <Canvas2 c="wide">
    <Bg c="wide" id="scnv" top="#3A0C08" bottom="#0A0204" vig={0.55} />
    {/* # back wall: a row of red screens + the NVIDIA sign */}
    {Array.from({ length: 8 }, (_, k) => <Screen key={k} x={60 + k * 235} y={140 + (k % 2) * 30} w={200} h={130} o={0.85} />)}
    <g transform="rotate(-4 1480 380)"><rect x={1260} y={330} width={440} height={120} rx={14} fill="#0B1408" stroke="#76B900" strokeWidth={10} />
      <text x={1480} y={420} textAnchor="middle" style={{ font: '400 100px "Bebas Neue"', letterSpacing: 6 }} fill="#76B900">NVIDIA</text>
      <path d="M1470 330 L1440 390 L1500 410 L1470 450" fill="none" stroke="#FF3B30" strokeWidth={10} /></g>
    <Glow id="scnvf" x={1300} y={760} r={700} color="#FF7A1A" opacity={0.45} />
    {/* # fire along the back of the floor */}
    {[[900, 760, 260], [1080, 740, 200], [1600, 770, 300], [1800, 740, 220], [1350, 720, 160]].map(([x, y, h], k) => <Flame key={k} x={x} y={y} h={h} />)}
    <Floor c="wide" y={760} color="#1A0A06" />
    {/* # traders running and panicking */}
    <Extra who="investor" pose="runA" face="shocked" x={1180} y={1000} s={0.95} />
    <Extra who="investorF" pose="shock" face="shocked" x={1500} y={1010} s={0.9} flip />
    <Extra who="worker" pose="despair" face="worried" x={1760} y={990} s={0.85} />
    <Extra who="owner" pose="runB" face="shocked" x={950} y={960} s={0.75} flip />
    <Flying pts={[[1050, 600, -20], [1300, 520, 15], [1680, 600, -10], [860, 470, 25], [1500, 480, 8]]} s={0.7} />
    {/* # OUR hero, close-up, sweating */}
    <CloseUp pose="shock" face="shocked" cx={500} headY={250} headH={470} />
    <Shock lines={[{ t: '-$440 BILLION', size: 200 }]} x={1180} y={24} r={-2} />
  </Canvas2>
)), }

// # 2 — Costco: our hero grins hugging a giant Costco card in a busy warehouse, shoppers with overflowing carts behind; "$65 A YEAR"
export const SC_COSTCO = { ...v2('long', 'Costco Barely Profits From What You Buy', 'sc-costco',
  'Our hero grins, sweating, hugging a giant Costco membership card in a packed warehouse; shoppers push overflowing carts behind: "$65 A YEAR".', () => (
  <Canvas2 c="wide">
    <Bg c="wide" id="sccc" top="#3A4A6A" bottom="#141A28" vig={0.45} />
    {/* # warehouse racks full of boxes */}
    {Array.from({ length: 7 }, (_, k) => <g key={k}><rect x={k * 290 - 20} y={120} width={14} height={640} fill="#E85A1A" />
      {[260, 460, 660].map((yy) => <g key={yy}><rect x={k * 290 - 20} y={yy} width={290} height={12} fill="#E85A1A" />
        {[0, 1, 2].map((b) => <rect key={b} x={k * 290 + b * 88} y={yy - 90} width={80} height={90} fill={['#B8834A', '#C9A06A', '#9A6A3A'][(b + k) % 3]} stroke={INK} strokeWidth={4} />)}</g>)}</g>)}
    <Glow id="sccl" x={1300} y={500} r={700} color="#FFE7A8" opacity={0.25} />
    <Floor c="wide" y={760} color="#5A6270" />
    <Extra who="buyer" pose="push" face="smiling" x={1250} y={1010} s={0.9} />
    <Extra who="investorF" pose="carry" face="smiling" x={1560} y={1000} s={0.85} flip />
    <Extra who="max" pose="holdUp" face="shocked" x={1800} y={990} s={0.8} flip />
    <Extra who="zoe" pose="walkA" face="smiling" x={1020} y={960} s={0.7} />
    
    <CloseUp pose="holdChest" face="smiling" cx={400} headY={250} headH={460} />
    <BrandCard x={1000} y={760} r={-10} s={0.6} a="#E31837" b="#005DAA" name="COSTCO" sub="MEMBER" />
    <Shock lines={[{ t: '$65 A YEAR', size: 210 }]} x={1180} y={24} r={-2} />
  </Canvas2>
)), }

// # 3 — gym 22 per spot (Short): our hero squeezed in a packed gym, 21 people queuing for ONE treadmill; "22 PEOPLE. 1 TREADMILL."
export const SC_GYM22 = { ...v2('shorts', 'Your Gym Sells 22 Memberships Per Spot', 'sc-gym22',
  'Our hero, sweating, squeezed at the front of a huge queue of gym-goers all waiting for ONE treadmill: "22 PEOPLE. 1 SPOT."', () => (
  <Canvas2 c="tall">
    <Bg c="tall" id="scg" top="#FF7A2A" bottom="#5A1206" vig={0.45} />
    {/* # mirrors on the back wall */}
    {[0, 1, 2].map((k) => <rect key={k} x={40 + k * 350} y={560} width={300} height={600} fill="#FFD0A8" opacity={0.25} stroke={INK} strokeWidth={6} />)}
    <Floor c="tall" y={1180} color="#3A0E06" />
    {/* # the crowd queueing behind */}
    {[['investor', 180, 1260, 0.75], ['worker', 330, 1240, 0.72], ['zoe', 480, 1250, 0.7], ['max', 630, 1240, 0.72], ['investorF', 780, 1250, 0.7], ['owner', 930, 1240, 0.72],
      ['buyer', 260, 1160, 0.55], ['zoe', 420, 1150, 0.55], ['max', 580, 1160, 0.55], ['worker', 740, 1150, 0.55], ['investor', 900, 1160, 0.55]].map(([w, x, y, s], k) =>
      <Extra key={k} who={String(w)} pose={k % 3 ? 'armsCrossed' : 'nervous'} face={k % 2 ? 'worried' : 'angry'} x={Number(x)} y={Number(y)} s={Number(s)} flip={k % 2 === 1} />)}
    {/* # the ONE treadmill, glowing */}
    <g transform="translate(760 1520) scale(0.62)" strokeLinejoin="round" strokeLinecap="round">
      <path d="M-420 120 L360 120 L420 40 L-360 40 Z" fill="#2A2F3A" stroke={INK} strokeWidth={14} />
      <path d="M-420 120 L360 120 L360 170 L-420 170 Z" fill="#171B22" stroke={INK} strokeWidth={14} />
      <path d="M300 60 L250 -420 M380 60 L330 -420" stroke="#3A404D" strokeWidth={30} />
      <rect x={120} y={-520} width={340} height={150} rx={22} fill="#1F2430" stroke={INK} strokeWidth={14} />
    </g>
        <CloseUp pose="nervous" face="worried" cx={280} headY={980} headH={360} />
    <Shock lines={[{ t: '22 PEOPLE.', size: 210 }, { t: '1 SPOT.', size: 250, color: '#FFE04A' }]} x={540} y={170} r={-2} />
  </Canvas2>
)), }

export const SCENE1 = [SC_NVIDIA, SC_COSTCO, SC_GYM22]
