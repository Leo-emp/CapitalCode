// ============================================================
// COVER — "Where Your Money's Value Really Comes From" (Short), owner 2026-11-16.
// MIX style (like the approved index-$100 cover): a big drawn money-printing press
// tagged "11¢" spits out $100 bills; our hero, shocked, holds one up high next to a
// shopping cart overflowing with groceries it buys. One story at a glance:
// it costs 11 cents to make, yet buys $100 of food. Fact from the video:
// a $100 note costs the Fed about 11.3¢ to print (2025).
// Drawn once on 9:16, art inside y 240–1680; two logo spots like index100.tsx:
//   vl100-fb → logo top-left (YouTube Shorts + FB/IG)   vl100-tt → logo y 270, cropped to y 240–1680 (TikTok)
// ============================================================
import React from 'react'
import { CoverCanvas, Glow } from '../kit'
import { Emblem } from '../../logo/Emblem'
import { Hero } from '../cast'
import { actorHeight } from '../../rig/Actor'
import { getPose } from '../../rig/pose'
import { v2, Bg, Stamp, Bill, P, INK } from './kit'
import { Flying } from './scene'
import { Head } from './headline'

// # a big green $100 bill (centre x,y; w = width)
const Hundred: React.FC<{ x: number; y: number; w: number; r?: number }> = ({ x, y, w, r = 0 }) => {
  const h = w * 0.43
  return <g transform={`rotate(${r} ${x} ${y})`} strokeLinejoin="round">
    <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={w * 0.03} fill="#7CCB7A" stroke={INK} strokeWidth={w * 0.03} />
    <rect x={x - w / 2 + w * 0.05} y={y - h / 2 + h * 0.1} width={w * 0.9} height={h * 0.8} rx={w * 0.02} fill="none" stroke="#2E7A3A" strokeWidth={w * 0.015} />
    <ellipse cx={x} cy={y} rx={w * 0.14} ry={h * 0.32} fill="#B8E6B0" stroke="#2E7A3A" strokeWidth={w * 0.015} />
    <text x={x - w * 0.33} y={y + h * 0.12} textAnchor="middle" style={{ font: `400 ${h * 0.42}px "Bebas Neue"` }} fill="#1E5A2A">100</text>
    <text x={x + w * 0.33} y={y + h * 0.12} textAnchor="middle" style={{ font: `400 ${h * 0.42}px "Bebas Neue"` }} fill="#1E5A2A">100</text>
  </g>
}

// # the money printing press: steel body, two big rollers, output slot, gears, glowing lamp
const Press: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g strokeLinejoin="round" stroke={INK}>
    {/* # body (x,y = bottom-left) */}
    <rect x={x} y={y - 470} width={400} height={470} rx={22} fill="#5A6B7E" strokeWidth={10} />
    <rect x={x + 330} y={y - 466} width={66} height={462} rx={18} fill="#000000" opacity={0.2} stroke="none" />
    {/* # rollers on top */}
    <rect x={x + 30} y={y - 600} width={340} height={150} rx={20} fill="#7A8CA0" strokeWidth={10} />
    {[x + 120, x + 280].map((cx) => <g key={cx}><circle cx={cx} cy={y - 525} r={62} fill="#2E3A48" strokeWidth={10} /><circle cx={cx} cy={y - 525} r={22} fill="#C9D2DC" strokeWidth={6} /></g>)}
    {/* # gear on the side */}
    <g transform={`translate(${x + 80} ${y - 150})`}>{Array.from({ length: 8 }, (_, k) => <rect key={k} x={-14} y={-74} width={28} height={30} fill="#C9A23A" strokeWidth={6} transform={`rotate(${k * 45})`} />)}
      <circle r={54} fill="#E8C04A" strokeWidth={8} /><circle r={18} fill="#8A6A1A" strokeWidth={6} /></g>
    {/* # control panel + red lamp */}
    <rect x={x + 170} y={y - 220} width={190} height={110} rx={14} fill="#2A3442" strokeWidth={8} />
    {[0, 1, 2].map((k) => <circle key={k} cx={x + 210 + k * 55} cy={y - 165} r={18} fill={['#FF3B30', '#FFE04A', '#3DDC84'][k]} strokeWidth={5} />)}
    {/* # output slot where bills come out */}
    <rect x={x + 360} y={y - 400} width={70} height={60} rx={10} fill="#1A2230" strokeWidth={8} />
    {/* # feet */}
    <rect x={x + 20} y={y - 10} width={70} height={24} rx={6} fill="#2E3A48" strokeWidth={6} /><rect x={x + 310} y={y - 10} width={70} height={24} rx={6} fill="#2E3A48" strokeWidth={6} />
  </g>
)

// # shopping cart overflowing with groceries (x = left wheel, y = floor)
const Cart: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    {/* # food piled high, drawn behind the basket front */}
    <P id="grocery-basket" x={x + 100} y={y - 300} s={170} r={-8} />
    <P id="shopping-bag" x={x + 210} y={y - 320} s={170} r={8} />
    <P id="pizza" x={x + 140} y={y - 400} s={130} r={-14} />
    <P id="coffee-cup" x={x + 250} y={y - 430} s={100} r={12} />
    <P id="wheat" x={x + 30} y={y - 390} s={150} r={-20} />
    <P id="shopping-bag" x={x + 60} y={y - 330} s={140} r={-14} />
    <P id="grocery-basket" x={x + 300} y={y - 350} s={120} r={16} />
    {/* # basket */}
    <path d={`M${x - 30} ${y - 300} L${x + 320} ${y - 300} L${x + 280} ${y - 120} L${x + 20} ${y - 120} Z`} fill="#C9D2DC" fillOpacity={0.55} stroke={INK} strokeWidth={10} />
    {[1, 2, 3, 4, 5].map((k) => <path key={k} d={`M${x - 30 + k * 58} ${y - 300} L${x + 20 + k * 44} ${y - 120}`} stroke={INK} strokeWidth={5} />)}
    <path d={`M${x - 16} ${y - 240} L${x + 304} ${y - 240} M${x + 2} ${y - 180} L${x + 290} ${y - 180}`} stroke={INK} strokeWidth={5} />
    {/* # handle + frame + wheels */}
    <path d={`M${x + 320} ${y - 300} L${x + 370} ${y - 360} L${x + 410} ${y - 360}`} fill="none" stroke={INK} strokeWidth={12} />
    <path d={`M${x + 20} ${y - 120} L${x + 10} ${y - 40} L${x + 290} ${y - 40}`} fill="none" stroke={INK} strokeWidth={10} />
    <circle cx={x + 40} cy={y - 20} r={22} fill="#2A2F3A" stroke={INK} strokeWidth={6} /><circle cx={x + 260} cy={y - 20} r={22} fill="#2A2F3A" stroke={INK} strokeWidth={6} />
  </g>
)

const Scene: React.FC<{ logoY: number }> = ({ logoY }) => {
  // # hero size: full body, small (owner: not too big / not close-up) — head ≈ 105 px
  const pose = getPose('holdUp'), scale = 105 / (0.22 * actorHeight(pose, 1))
  return <CoverCanvas canvas="tall" emblem="none">
    {/* # rich emerald money-green with a gold glow behind the bill */}
    <Bg c="tall" id="vl1" top="#14805A" bottom="#04251A" rays={{ x: 700, y: 900, color: '#FFE7A0', o: 0.14 }} vig={0.35} />
    <Glow id="vl1g" x={760} y={900} r={480} color="#FFD45A" opacity={0.45} />
    <g transform="translate(0 110)">
    {/* # floor */}
    <rect x={0} y={1440} width={1080} height={480} fill="#0A3A28" stroke={INK} strokeWidth={8} />
    {[0, 1, 2, 3, 4, 5, 6].map((k) => <path key={k} d={`M${k * 180 - 60} 1920 L${k * 180 + 40} 1440`} stroke="#14563C" strokeWidth={6} />)}

    {/* # the printing press with its tiny cost */}
    <Press x={40} y={1440} />
    <g transform="rotate(-12 240 1080)" strokeLinejoin="round">
      <path d="M150 1150 L60 1080 L150 1010 L380 1010 L380 1150 Z" fill="#FFFFFF" stroke={INK} strokeWidth={10} />
      <circle cx={112} cy={1080} r={14} fill="#5A6B7E" stroke={INK} strokeWidth={6} />
      <text x={268} y={1124} textAnchor="middle" style={{ font: '400 132px "Bebas Neue"' }} fill="#E0242A">11¢</text>
    </g>
    {/* # fresh $100s pouring out of the slot and flying up to the hero */}
    <Flying pts={[[520, 1000, -10], [600, 900, 8], [500, 860, -22], [360, 760, 14], [560, 720, -8], [720, 780, 20], [220, 700, -18], [430, 640, 6]]} s={0.6} />

    {/* # what that "11¢" bill buys: a cart overflowing with food */}
    <Cart x={470} y={1440} />

    {/* # our hero, shocked, holding the $100 up high */}
    <Hero pose="holdUp" expression="shocked" x={940} y={1440} scale={scale} flip
      hold={(h) => <Hundred x={h.x - 10} y={h.y - 60} w={300} r={-10} />} />

    </g>
    {/* # headline */}
    {/* # headline palette chosen by palette.ts for the emerald background (complementary pink) */}
    <Head p="white-pink" lines={[{ t: 'COSTS 11¢.', size: 185 }, { t: 'BUYS $100?', size: 200 }]} x={540} y={270} />
    <g transform={`translate(30 ${logoY})`}><rect width={86} height={86} rx={16} fill="rgba(5,7,12,0.82)" /><g transform="translate(6 7)"><Emblem size={74} /></g></g>
  </CoverCanvas>
}
const T = "Where Your Money's Value Really Comes From"
const CONCEPT = 'A money-printing press tagged "11¢" spits out $100 bills; our shocked hero holds one up next to a cart overflowing with groceries: "COSTS 11¢. BUYS $100?"'
export const VL100_FB = { ...v2('shorts', T, 'vl100-fb', CONCEPT, () => <Scene logoY={30} />) }
export const VL100_TT = { ...v2('shorts', T, 'vl100-tt', CONCEPT, () => <Scene logoY={270} />) }
