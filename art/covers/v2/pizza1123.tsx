// ============================================================
// COVER — "The Man Who Paid 10000 Bitcoin for Two Pizzas" (story Short, owner 2026-11-23: "package it with cc new
// cover system. mix style. and 3 sizes covers").
// MIX style (index $100 / milk bar). Main idea: two pizzas cost 10,000 bitcoins — $41 then, about $590M today.
// Picture: Florida at dusk, a porch; our new story character Laszlo (rig look "laszlo") full-body on the left holding
// the two pizza boxes with a $41 tag, looking up in shock; on the right a towering column of gold bitcoins glowing in a
// spotlight, "10,000 BTC" on its base. Facts: f_41 ($41 then), c_now ($590M at ~$59k, Nov 2026), f_deal (10,000 BTC).
// Palette: palcheck "#2E4A7A" → ink-yellow (88, complementary, not RECENT).
// All key art inside y 240–1680 (TikTok / IG crop); pair3 renders -yt / -fb / -tt logo spots.
// ============================================================
import React from 'react'
import { Bg, INK, type V2 } from './kit'
import { Head } from './headline'
import { pair3, Person } from './shorts1117'

// # a pizza box (front-top view, closed) with a red stripe
const Box: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <path d="M-120 0 L120 0 L132 34 L-108 34 Z" fill="#D4C3A2" />
    <path d="M-120 0 L120 0 L102 -26 L-102 -26 Z" fill="#F4EAD6" />
    <path d="M-40 -13 L40 -13" stroke="#C8352B" strokeWidth={9} />
  </g>
)
// # one gold coin seen from the side, part of the column
const Disc: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => (
  <g stroke={INK} strokeWidth={5}>
    <ellipse cx={x} cy={y + 8} rx={w / 2} ry={18} fill="#C8861E" />
    <ellipse cx={x} cy={y} rx={w / 2} ry={18} fill="#F7B53A" />
  </g>
)

const PIZZA = pair3('The Man Who Paid 10000 Bitcoin for Two Pizzas', 'pz1', 'Florida dusk on a porch: Laszlo full-body on the left holding two pizza boxes with a $41 tag, looking up in shock; on the right a towering glowing column of gold bitcoins marked 10,000 BTC: "$41 THEN. $590M TODAY."', () => {
  const TX = 790, BASE = 1540, N = 29
  return (
    <g>
      <Bg c="tall" id="pz1" top="#2E4A7A" bottom="#F2A066" spot={{ x: 790, color: '#FFE6A0', o: 0.4 }} vig={0.35} />
      {/* # sunset horizon: sun, low hills, palm silhouettes */}
      <circle cx={260} cy={1180} r={120} fill="#FFE07A" opacity={0.9} />
      <path d="M0 1240 Q200 1180 420 1220 Q640 1170 860 1215 Q980 1195 1080 1220 L1080 1360 L0 1360 Z" fill="#7A4A6A" stroke={INK} strokeWidth={6} />
      {[[90, 1360, 0.95], [1010, 1360, 0.8]].map(([px, py, s], k) => <g key={k} transform={`translate(${px} ${py}) scale(${s})`}>
        <path d="M0 0 Q-10 -380 30 -700" stroke="#2A1838" strokeWidth={26} fill="none" />
        {[-70, -30, 10, 50, 90, 130].map((a) => <path key={a} d={`M30 -700 q${Math.cos((a * Math.PI) / 180) * 130} ${-40 + Math.abs(a - 30)} ${Math.cos((a * Math.PI) / 180) * 240} 70`} stroke="#2A1838" strokeWidth={20} fill="none" strokeLinecap="round" />)}
      </g>)}
      {/* # porch floor */}
      <rect x={0} y={1360} width={1080} height={560} fill="#D9B48E" stroke={INK} strokeWidth={8} />
      {[0, 1, 2, 3, 4].map((r) => <path key={r} d={`M0 ${1420 + r * 80} L1080 ${1420 + r * 80}`} stroke="#B8906A" strokeWidth={5} />)}
      {/* # the coin column: a neat stack of gold bitcoins rising into the spotlight, a ₿ face on top */}
      <ellipse cx={TX} cy={BASE + 40} rx={190} ry={36} fill="#000" opacity={0.25} />
      {Array.from({ length: N }, (_, k) => <Disc key={k} x={TX} y={BASE - k * 22} w={250} />)}
      <circle cx={TX} cy={BASE - N * 22 - 60} r={95} fill="#F7B53A" stroke={INK} strokeWidth={7} />
      <circle cx={TX} cy={BASE - N * 22 - 60} r={72} fill="none" stroke="#C8861E" strokeWidth={6} />
      <text x={TX} y={BASE - N * 22 - 26} textAnchor="middle" style={{ font: '900 100px "Inter"' }} fill="#8A5A10">₿</text>
      {/* # sparkles around the tower */}
      {[[640, 760], [950, 820], [660, 1080], [960, 1180], [700, 600]].map(([sx, sy], k) => <path key={k} d={`M${sx} ${sy - 24} L${sx + 7} ${sy - 7} L${sx + 24} ${sy} L${sx + 7} ${sy + 7} L${sx} ${sy + 24} L${sx - 7} ${sy + 7} L${sx - 24} ${sy} L${sx - 7} ${sy - 7} Z`} fill="#FFF6C0" stroke={INK} strokeWidth={3} />)}
      {/* # the base label: 10,000 BTC */}
      <g transform={`rotate(-3 ${TX} ${BASE + 120})`}><rect x={TX - 170} y={BASE + 70} width={340} height={100} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
        <text x={TX} y={BASE + 142} textAnchor="middle" style={{ font: '400 76px "Bebas Neue"' }} fill="#1E2A44">10,000 BTC</text></g>
      {/* # Laszlo: full-body, mid-size, holding the two pizzas, looking up at the tower in shock */}
      <Person who="laszlo" pose="carry" face="shocked" x={320} y={1620} head={140}
        hold={(h) => <g transform="translate(0 -14)"><Box x={h.x} y={h.y} s={0.95} /><Box x={h.x} y={h.y - 36} s={0.95} />
          <path d={`M${h.x - 30} ${h.y - 70} q-10 -30 4 -54 M${h.x + 30} ${h.y - 70} q10 -28 -3 -50`} stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={0.7} strokeLinecap="round" />
          {/* # the $41 price tag hanging off the boxes */}
          <g transform={`translate(${h.x + 90} ${h.y + 30}) rotate(8)`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
            <path d="M60 -50 L60 -20" fill="none" strokeWidth={4} />
            <path d="M0 -20 L120 -20 L140 20 L120 60 L0 60 Z" fill="#FFF2C8" />
            <text x={62} y={38} textAnchor="middle" stroke="none" style={{ font: '400 64px "Bebas Neue"' }} fill="#1E2A44">$41</text>
          </g></g>} />
      <Head p="ink-yellow" lines={[{ t: '$41 THEN.', size: 190 }, { t: '$590M TODAY.', size: 170 }]} x={540} y={300} />
    </g>
  )
})

export const PIZZA1123: V2[] = [...PIZZA]
