// ============================================================
// COVER v2: "Your Savings Are Quietly Shrinking" (2026-12-17), MIX style — ink inflation Short (job 20261217-0813).
// Same rich dense CC MIX treatment as the bank / AI covers.
// ONE real place with depth: a bank vault room at night (teal walls, tiled floor, round vault door swung open, shelves
// of deposit boxes, a dim wall clock, a calendar torn from 2015 to 2025, a security light).
// Centre: a masked, striped thief tiptoes out of the vault with a sack "-$2,600" (the video's INFLATION reveal, kept
// as a mystery on the cover). Inside the vault, your little $10,000 stack looks sad and half faded.
// Left foreground: YOU, shocked. Price tags float up the wall ($100 → $130, $1,000 → $1,500).
// Fact tag: "$10,000 IN 2015 / BUYS $7,400 NOW".
// Bg: deep teal #0F4C4A (recent covers: plum, violet); palcheck → white-orange (80, not recent).
// ============================================================
import React from 'react'
import { type V2 } from './kit'
import { Head } from './headline'
import { pair3, Person } from './shorts1117'
import { BB } from '../../diorama/goals25/props'
import { INK } from '../../diorama/invest1208/props'

const FLOOR = 1640

// # one banded cash brick (side-on); ghost = faded outline
const Brick: React.FC<{ x: number; y: number; w?: number; ghost?: boolean }> = ({ x, y, w = 150, ghost = false }) => (
  <g opacity={ghost ? 0.45 : 1}>
    <rect x={x} y={y} width={w} height={30} rx={4} fill={ghost ? '#FFFFFF' : '#8FD49A'} stroke={INK} strokeWidth={4} strokeDasharray={ghost ? '10 7' : undefined} />
    {!ghost && <rect x={x + w / 2 - 14} y={y} width={28} height={30} fill="#F5E6B8" stroke={INK} strokeWidth={3} />}
  </g>
)
// # price tag: old price crossed out, new price in red
const PriceTag: React.FC<{ x: number; y: number; r: number; label: string; old: string; nw: string }> = ({ x, y, r, label, old, nw }) => {
  const e = -104 + old.length * 20 + 14 + nw.length * 27 + 16 // # right end of the new price
  return (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <path d={`M-120 -58 H${e} L${e + 40} 0 L${e} 58 H-120Z`} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <circle cx={e + 6} cy={0} r={10} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
    <text x={-104} y={-18} fill="#6B6A64" style={BB(28, 1)}>{label}</text>
    <text x={-104} y={36} fill="#8A8F98" style={BB(40, 1)}>{old}</text>
    <path d={`M-108 22 H${-108 + old.length * 20}`} stroke="#E5484D" strokeWidth={5} />
    <text x={-104 + old.length * 20 + 14} y={40} fill="#E5484D" style={BB(52, 1)}>{nw}</text>
  </g>
  )
}

const QS1 = pair3('Your Savings Are Quietly Shrinking', 'qs1', 'MIX dense: a bank vault room at night (teal walls, deposit-box wall, round vault door swung open, clock, torn calendar 2015→2025, security lamp); a masked striped thief tiptoes out with a sack "-$2,600"; inside the vault your small $10,000 cash stack is half faded and sad; you in the foreground shocked; price tags float up the wall (GROCERIES $100→$130, RENT $1,000→$1,500). Tag "$10,000 IN 2015 / BUYS $7,400 NOW". Headline "YOUR SAVINGS ARE / QUIETLY SHRINKING" white + orange on deep teal.', () => (
  <g>
    <defs>
      <linearGradient id="qswall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#0A3836" /><stop offset="0.5" stopColor="#0F4C4A" /><stop offset="1" stopColor="#14605C" />
      </linearGradient>
      <radialGradient id="qsglow"><stop offset="0" stopColor="#FFE9A8" stopOpacity="0.75" /><stop offset="1" stopColor="#FFE9A8" stopOpacity="0" /></radialGradient>
      <radialGradient id="qslamp"><stop offset="0" stopColor="#FFF3C2" stopOpacity="0.55" /><stop offset="1" stopColor="#FFF3C2" stopOpacity="0" /></radialGradient>
    </defs>
    <rect x={0} y={0} width={1080} height={1920} fill="url(#qswall)" />
    {/* # wall panels */}
    {Array.from({ length: 8 }, (_, k) => <rect key={k} x={k * 140 + 20} y={640} width={60} height={FLOOR - 640} fill="#0D4442" opacity={0.7} />)}
    <rect x={0} y={612} width={1080} height={24} fill="#C9A24A" stroke={INK} strokeWidth={5} />

    {/* # wall of deposit boxes (right) */}
    <rect x={720} y={680} width={340} height={420} fill="#8C939E" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 5 }, (_, r) => Array.from({ length: 4 }, (_, c) => (
      <g key={`${r}${c}`}><rect x={734 + c * 80} y={694 + r * 80} width={68} height={68} rx={4} fill="#B9BECA" stroke={INK} strokeWidth={3} /><circle cx={768 + c * 80} cy={728 + r * 80} r={6} fill="#C9A24A" stroke={INK} strokeWidth={2} /></g>
    )))}

    {/* # wall clock + torn calendar (left) */}
    <g transform="translate(130 740)">
      <circle r={66} fill="#F4EBDD" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 12 }, (_, k) => <rect key={k} x={-2} y={-56} width={4} height={10} fill={INK} transform={`rotate(${k * 30})`} />)}
      <path d="M0 0 L0 -40 M0 0 L28 14" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    </g>
    <g transform="translate(330 760) rotate(-4)">
      <rect x={-90} y={-80} width={180} height={190} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
      <rect x={-90} y={-80} width={180} height={52} rx={10} fill="#E5484D" stroke={INK} strokeWidth={6} />
      <text x={0} y={-42} textAnchor="middle" fill="#FFFFFF" style={BB(32, 1)}>JAN</text>
      <text x={0} y={72} textAnchor="middle" fill={INK} style={BB(78, 1)}>2025</text>
    </g>
    {/* # torn 2015 page flying off */}
    <g transform="translate(470 690) rotate(24)">
      <rect x={-70} y={-60} width={140} height={130} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
      <rect x={-70} y={-60} width={140} height={34} rx={8} fill="#E5484D" stroke={INK} strokeWidth={5} />
      <text x={0} y={46} textAnchor="middle" fill="#8A8F98" style={BB(54, 1)}>2015</text>
    </g>

    {/* # security lamp + glow over the vault */}
    <circle cx={540} cy={1180} r={380} fill="url(#qsglow)" />
    <path d="M540 640 V700" stroke={INK} strokeWidth={6} />
    <path d="M490 700 H590 L570 740 H510Z" fill="#3A3F4A" stroke={INK} strokeWidth={5} />
    <path d="M510 740 L380 1100 H700 L570 740Z" fill="url(#qslamp)" />

    {/* # the round vault (centre back), door swung open to the right */}
    <circle cx={540} cy={1170} r={250} fill="#6F7682" stroke={INK} strokeWidth={8} />
    <circle cx={540} cy={1170} r={215} fill="#3A3F4A" stroke={INK} strokeWidth={6} />
    <circle cx={540} cy={1170} r={200} fill="#FFE9A8" />
    {[1120, 1210].map((sy) => <rect key={sy} x={360} y={sy} width={360} height={12} fill="#8A5A3B" stroke={INK} strokeWidth={3} />)}
    {/* # your $10,000 inside: half faded, sad face */}
    <g>
      {[0, 1, 2, 3].map((k) => <Brick key={k} x={470} y={1300 - (k + 1) * 30} />)}
      {[4, 5].map((k) => <Brick key={k} x={470} y={1300 - (k + 1) * 30} ghost />)}
      <rect x={498} y={1200} width={94} height={50} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
      <circle cx={528} cy={1220} r={6} fill={INK} /><circle cx={562} cy={1220} r={6} fill={INK} />
      <path d="M532 1242 q13 -10 26 0" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
      <rect x={480} y={1086} width={130} height={40} rx={8} fill={INK} />
      <text x={545} y={1116} textAnchor="middle" fill="#FFFFFF" style={BB(30, 1)}>$10,000</text>
    </g>
    {/* # the swung-open door */}
    <path d="M778 1000 L880 1040 L880 1300 L778 1340Z" fill="#9AA0AE" stroke={INK} strokeWidth={8} />
    <ellipse cx={830} cy={1170} rx={36} ry={110} fill="#B9BECA" stroke={INK} strokeWidth={6} />
    <circle cx={830} cy={1170} r={14} fill="#C9A24A" stroke={INK} strokeWidth={4} />

    {/* # floor tiles */}
    <rect x={0} y={FLOOR} width={1080} height={1920 - FLOOR} fill="#D8D2C2" stroke={INK} strokeWidth={7} />
    {Array.from({ length: 11 }, (_, k) => <path key={k} d={`M${540 + (k - 5) * 70} ${FLOOR} L${540 + (k - 5) * 260} 1920`} stroke="#BDB6A2" strokeWidth={4} />)}
    {[1720, 1820].map((y) => <path key={y} d={`M0 ${y} H1080`} stroke="#BDB6A2" strokeWidth={4} />)}

    {/* # price tags floating up the wall */}
    <PriceTag x={170} y={1000} r={-8} label="GROCERIES" old="$100" nw="$130" />
    <PriceTag x={170} y={1190} r={-3} label="RENT" old="$1,000" nw="$1,500" />

    {/* # the thief tiptoeing out of the vault with the sack */}
    <g transform="translate(690 1600)">
      <path d="M-36 40 L-24 -120 M44 30 L22 -120" stroke={INK} strokeWidth={30} strokeLinecap="round" />
      <ellipse cx={-40} cy={44} rx={30} ry={14} fill={INK} /><ellipse cx={50} cy={34} rx={30} ry={14} fill={INK} />
      <path d="M-70 -120 Q-80 -340 0 -350 Q80 -340 70 -120Z" fill="#FFFFFF" stroke={INK} strokeWidth={6} />
      {[-300, -260, -220, -180, -140].map((sy) => <path key={sy} d={`M-74 ${sy} H74`} stroke={INK} strokeWidth={14} />)}
      <circle cx={0} cy={-410} r={58} fill="#2A2A2A" stroke={INK} strokeWidth={6} />
      <rect x={-52} y={-432} width={104} height={28} rx={12} fill={INK} />
      <circle cx={-20} cy={-418} r={9} fill="#FFFFFF" /><circle cx={20} cy={-418} r={9} fill="#FFFFFF" />
      <path d="M-14 -380 h28" stroke="#FFFFFF" strokeWidth={4} />
      <path d="M-70 -260 Q-120 -280 -130 -330 M70 -250 L130 -300" stroke={INK} strokeWidth={24} strokeLinecap="round" />
      <path d="M-70 -260 Q-120 -280 -130 -330" stroke="#FFFFFF" strokeWidth={14} strokeLinecap="round" fill="none" />
      <g transform="translate(160 -300) rotate(14)">
        <path d="M-90 -20 Q-120 150 0 160 Q120 150 90 -20 Q0 -66 -90 -20Z" fill="#C9A26A" stroke={INK} strokeWidth={6} />
        <path d="M-44 -44 Q0 -86 44 -44" stroke={INK} strokeWidth={8} fill="none" />
        <text x={0} y={88} textAnchor="middle" fill="#E5484D" style={BB(52, 1)}>-$2,600</text>
      </g>
      {/* # tiptoe marks */}
      <text x={-170} y={20} fill="#FFFFFF" opacity={0.8} style={BB(34, 1)}>tip</text>
      <text x={-240} y={-20} fill="#FFFFFF" opacity={0.6} style={BB(30, 1)}>toe</text>
    </g>

    {/* # YOU in the foreground, shocked */}
    <Person pose="shock" face="shocked" x={240} y={FLOOR + 250} head={118} />

    {/* # fact tag */}
    <g transform="rotate(-4 800 1820)">
      <rect x={560} y={1730} width={480} height={156} rx={18} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
      <text x={800} y={1796} textAnchor="middle" fill={INK} style={BB(54, 1)}>$10,000 IN 2015</text>
      <text x={800} y={1860} textAnchor="middle" fill="#E5484D" style={BB(58, 1)}>BUYS $7,400 NOW</text>
    </g>

    {/* # headline */}
    <Head p="white-orange" lines={[{ t: 'YOUR SAVINGS ARE', size: 132 }, { t: 'QUIETLY SHRINKING', size: 150 }]} x={540} y={280} />
  </g>
))

export const QS1217COVER: V2[] = [...QS1]
