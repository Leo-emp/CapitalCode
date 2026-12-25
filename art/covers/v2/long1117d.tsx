// ============================================================
// COVERS — packaged LONG videos, batch L4 (owner 2026-11-17: "draw new cover for every packaged video").
// Same rules as long1117a.tsx.
// ============================================================
import React from 'react'
import { Glow } from '../kit'
import { Bg, Sign, Stamp, Coin, Bill, P, Crash, INK, type V2 } from './kit'
import { Flying } from './scene'
import { L3, Art, H, Person } from './long1116'

const T = (x: number, y: number, t: string, size: number, fill: string, r = 0, o = 1) =>
  <text x={x} y={y} textAnchor="middle" transform={r ? `rotate(${r} ${x} ${y})` : undefined} style={{ font: `400 ${size}px "Bebas Neue"` }} fill={fill} opacity={o}>{t}</text>
const Floor = ({ y, c }: { y: number; c: string }) => <rect x={-400} y={y} width={2720} height={400} fill={c} stroke={INK} strokeWidth={8} />

// ============================================================ O1 — How the economy actually works
const ECON = L3('How the Economy Actually Works Basic Economics in 9 Minutes', 'ec2', 'A tug of war: a crowd labelled DEMAND pulls one end of a rope, a team labelled SUPPLY the other, and in the middle hangs a giant egg-carton price tag swinging from $2.72 to $6.23: "NOBODY SETS THE PRICE."', ({ c }) => (
  <g>
    <Bg c={c} id="ec2" top="#F0A84A" bottom="#5A2A06" rays={{ x: 1440, y: 500, color: '#FFF4C8', o: 0.18 }} vig={0.3} />
    <Art c={c} box={[960, 150, 1880, 1040]} floor="#4A2006">
      <Floor y={1000} c="#4A2006" />
      <path d="M1000 800 Q1440 760 1880 800" fill="none" stroke={INK} strokeWidth={22} /><path d="M1000 800 Q1440 760 1880 800" fill="none" stroke="#C8955A" strokeWidth={12} />
      {[['buyer', 1020], ['investorF', 1110], ['owner', 1200]].map(([w, x], k) => <Person key={k} who={String(w)} pose="pull" face="angry" x={Number(x)} y={1000} head={56} main={false} flip />)}
      {[['worker', 1680], ['investor', 1770], ['worker', 1860]].map(([w, x], k) => <Person key={k} who={String(w)} pose="pull" face="angry" x={Number(x)} y={1000} head={56} main={false} />)}
      <Sign x={1110} y={880} w={200} h={56} bg="#E0242A" t="DEMAND" fg="#FFFFFF" size={44} />
      <Sign x={1770} y={880} w={200} h={56} bg="#3A86D8" t="SUPPLY" fg="#FFFFFF" size={44} />
      {/* # the egg carton price tag in the middle */}
      <path d="M1440 780 L1440 620" stroke={INK} strokeWidth={6} />
      <g transform="rotate(-8 1440 520)" strokeLinejoin="round" stroke={INK}>
        <rect x={1270} y={430} width={340} height={190} rx={16} fill="#E8D8B8" strokeWidth={9} />
        {Array.from({ length: 6 }, (_, k) => <ellipse key={k} cx={1310 + k * 52} cy={450} rx={22} ry={28} fill="#FFFFFF" strokeWidth={5} />)}
      </g>
      {T(1440, 560, '$2.72 → $6.23', 60, '#B3261E', -8)}{T(1440, 610, 'EGGS, A DOZEN', 34, '#5A3A10', -8)}
    </Art>
    <H c={c} p="white-cyan" lines={[{ t: 'NOBODY SETS', size: 210 }, { t: 'THE PRICE', size: 230 }]} x={500} y={300} />
  </g>
))

// ============================================================ O2 — How the Federal Reserve actually works
const FED = L3('How the Federal Reserve Actually Works', 'fd2', 'In front of a columned Federal Reserve building, a giant control dial marked ONE RATE sends glowing pipes out to a credit card, a house loan and a savings piggy bank; our hero watches the dial turn: "ONE DIAL RUNS YOUR MONEY."', ({ c }) => (
  <g>
    <Bg c={c} id="fd2" top="#1E4A4A" bottom="#04140F" spot={{ x: 1440, o: 0.3 }} vig={0.4} />
    <Art c={c} box={[960, 140, 1880, 1040]} floor="#06201A">
      <P id="bank" x={1440} y={330} s={360} />
      {T(1440, 470, 'THE FED', 50, '#FFFFFF')}
      <Floor y={1000} c="#06201A" />
      {/* # pipes from the dial */}
      {[[1080, 820], [1440, 900], [1800, 820]].map(([x, y], k) => <path key={k} d={`M1440 650 Q${(1440 + x) / 2} 620 ${x} ${y - 90}`} fill="none" stroke="#3DFFB0" strokeWidth={14} opacity={0.8} />)}
      {/* # the dial */}
      <g transform="translate(1440 650)" strokeLinejoin="round"><circle r={110} fill="#1A2A2A" stroke={INK} strokeWidth={10} /><circle r={80} fill="#C9CED6" stroke={INK} strokeWidth={6} />
        <path d="M0 0 L50 -50" stroke="#E0242A" strokeWidth={14} strokeLinecap="round" /><circle r={16} fill={INK} /></g>
      {T(1440, 800, 'ONE RATE', 50, '#3DFFB0')}
      <g transform="rotate(-8 1080 860)"><rect x={1000} y={810} width={170} height={104} rx={14} fill="#1B2A44" stroke={INK} strokeWidth={6} /><rect x={1020} y={840} width={36} height={26} rx={4} fill="#E8C04A" /></g>
      <P id="house" x={1440} y={880} s={160} /><P id="piggy-bank" x={1800} y={880} s={160} />
      <Stamp x={1720} y={220} t="8 MEETINGS A YEAR" size={44} fill="#FFFFFF" ring={INK} r={5} />
      </Art>
    <H c={c} p="white-orange" lines={[{ t: 'ONE DIAL', size: 240 }, { t: 'RUNS YOUR MONEY', size: 160 }]} x={500} y={300} />
  </g>
))

// ============================================================ O3 — How the real estate market actually works
const REAL = L3('How the Real Estate Market Actually Works', 're2', 'A street of houses with owners peeking out, each handcuffed to a gold under-4% mortgage and a NOT SELLING sign, while outside a crowd of buyers holds 7% loan papers; a big price sign above holds steady at $417,500: "WHY PRICES WON\'T FALL."', ({ c }) => (
  <g>
    <Bg c={c} id="re2" top="#2E66A8" bottom="#081C38" rays={{ x: 1440, y: 500, color: '#FFE7A0', o: 0.14 }} vig={0.35} />
    <Art c={c} box={[960, 140, 1880, 1040]} floor="#0A1E3A">
      <Floor y={1000} c="#0A1E3A" />
      {[1080, 1310, 1540, 1770].map((x, k) => <g key={x}><P id="house" x={x} y={640} s={220} /><Sign x={x} y={k % 2 ? 400 : 470} w={210} h={50} bg="#E0242A" t="LOCKED <4%" fg="#FFFFFF" size={34} r={k % 2 ? 4 : -4} /></g>)}
      {/* # buyers shut out with 7% papers */}
      {[['buyer', 1100], ['investorF', 1240], ['owner', 1600]].map(([w, x], k) => <Person key={k} who={String(w)} pose="holdUp" face="worried" x={Number(x)} y={1000} head={52} main={false}
        hold={(h) => <g><rect x={h.x - 34} y={h.y - 50} width={68} height={84} rx={4} fill="#FFFFFF" stroke={INK} strokeWidth={4} />{T(h.x, h.y + 8, '7%', 40, '#B3261E')}</g>} />)}
      <Sign x={1440} y={220} w={420} h={90} bg="#FFE04A" t="MEDIAN $417,500" fg="#111111" size={66} />
    </Art>
    <H c={c} p="white-gold" lines={[{ t: 'WHY PRICES', size: 220 }, { t: "WON'T FALL", size: 230 }]} x={500} y={300} />
  </g>
))

// ============================================================ O4 — How the US national debt actually works
const NATDEBT = L3('How the US National Debt Actually Works', 'nd2', 'A giant snowball made of Treasury IOU papers rolls downhill, growing, past a small tank silhouette; a glowing meter on it reads INTEREST $1 TRILLION A YEAR; our hero runs ahead: "$1 TRILLION JUST IN INTEREST."', ({ c }) => (
  <g>
    <Bg c={c} id="nd2" top="#6A1420" bottom="#160206" rays={{ x: 1340, y: 400, color: '#FFD0C0', o: 0.14 }} vig={0.4} />
    <Art c={c} box={[960, 140, 1880, 1040]} floor="#200408">
      {/* # the hill */}
      <path d="M960 380 L1880 900 L1880 1100 L960 1100 Z" fill="#3A0A10" stroke={INK} strokeWidth={8} />
      {/* # the IOU snowball */}
      <circle cx={1300} cy={530} r={240} fill="#F4ECD4" stroke={INK} strokeWidth={10} />
      {Array.from({ length: 10 }, (_, k) => <g key={k} transform={`rotate(${k * 36} 1300 530)`}><rect x={1300 - 70} y={530 - 200} width={140} height={60} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={5} />{T(1300, 530 - 158, 'IOU', 40, '#3A0A10')}</g>)}
      <g strokeLinejoin="round" stroke={INK}><rect x={1170} y={480} width={260} height={110} rx={12} fill="#0A0E16" strokeWidth={7} /></g>
      {T(1300, 520, 'INTEREST', 34, '#FFE7A0')}{T(1300, 572, '$1T A YEAR', 54, '#FF3B30')}
      <Flying pts={[[1560, 520, -20], [1620, 620, 16], [1500, 680, -6]]} s={0.45} />
      {/* # the tank silhouette it passes */}
      <g opacity={0.8} strokeLinejoin="round" stroke={INK}><rect x={1640} y={820} width={180} height={60} rx={10} fill="#4A5A3A" strokeWidth={6} /><rect x={1690} y={790} width={80} height={36} rx={8} fill="#4A5A3A" strokeWidth={6} /><path d="M1770 805 L1850 795" strokeWidth={10} /></g>
      <Sign x={1730} y={740} w={220} h={50} bg="#FFFFFF" t="> MILITARY BUDGET" fg="#3A0A10" size={32} r={-4} />
      <Person pose="runA" face="shocked" x={1600} y={1000} head={60} flip />
      <Stamp x={1700} y={220} t="TOTAL DEBT $40.6T" size={52} fill="#FFFFFF" ring={INK} r={5} />
    </Art>
    <H c={c} p="white-mint" lines={[{ t: '$1 TRILLION', size: 220 }, { t: 'JUST IN INTEREST', size: 160 }]} x={500} y={300} />
  </g>
))

// ============================================================ O5 — How to reach financial freedom, step by step
const FREE25 = L3('How to Reach Financial Freedom, Step by Step', 'ff2', 'A mountain with a summit flag 25x YOUR SPENDING; our hero climbs it pushing a cart of coins, and a big speedometer on the slope marked SAVINGS RATE (not salary) shows how fast he goes: "25x YOUR SPENDING."', ({ c }) => (
  <g>
    <Bg c={c} id="ff2" top="#3A78C0" bottom="#0A2048" rays={{ x: 1640, y: 220, color: '#FFFFFF', o: 0.16 }} vig={0.3} />
    <Art c={c} box={[960, 120, 1880, 1040]} floor="#14305A">
      <path d="M960 1000 L1560 260 L1880 760 L1880 1100 L960 1100 Z" fill="#5A7A9A" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      <path d="M1460 380 L1560 260 L1660 420 L1600 390 L1560 430 L1510 380 Z" fill="#FFFFFF" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M1560 260 L1560 140" stroke={INK} strokeWidth={8} /><path d="M1560 140 L1700 170 L1560 200 Z" fill="#E0242A" stroke={INK} strokeWidth={6} />
      {T(1690, 130, '25x SPENDING', 46, '#FFE04A')}
      {/* # the savings-rate speedometer */}
      <g transform="translate(1720 720)" strokeLinejoin="round"><path d="M-110 0 A110 110 0 0 1 110 0" fill="#1A2A44" stroke={INK} strokeWidth={8} />
        <path d="M0 0 L70 -70" stroke="#3DDC84" strokeWidth={12} strokeLinecap="round" /><circle r={14} fill={INK} /></g>
      {T(1720, 770, 'SAVINGS RATE', 42, '#FFFFFF')}
      <Person pose="push" face="smiling" x={1240} y={720} head={56} />
      <P id="coin-stack" x={1330} y={690} s={110} />
      <Stamp x={1180} y={880} t="$40K/YR → $1M" size={48} fill="#FFFFFF" ring={INK} r={-6} />
    </Art>
    <H c={c} p="white-coral" lines={[{ t: '25x YOUR', size: 240 }, { t: 'SPENDING', size: 240 }]} x={500} y={300} />
  </g>
))

// ============================================================ O6 — How to turn saving into investing (step by step)
const STEPS5 = L3('How to Turn Saving Into Investing (Step by Step)', 'si2', 'A staircase of five steps — CUSHION 4%, KILL 22% DEBT, GET THE MATCH, INDEX FUND, AUTOPILOT — climbs to a treasure chest of $900K, while a tiny cash jar at the bottom holds $184K; our hero climbs: "$375 A MONTH = $900K."', ({ c }) => (
  <g>
    <Bg c={c} id="si2" top="#1E7A52" bottom="#032016" rays={{ x: 1760, y: 260, color: '#FFE7A0', o: 0.16 }} vig={0.35} />
    <Art c={c} box={[960, 140, 1880, 1040]} floor="#06281A">
      <Floor y={1000} c="#06281A" />
      {['CUSHION 4%', 'KILL 22% DEBT', 'GET THE MATCH', 'INDEX FUND', 'AUTOPILOT'].map((t, k) => { const x = 1040 + k * 160, y = 1000 - (k + 1) * 120
        return <g key={t}><rect x={x} y={y} width={170} height={1000 - y} fill={['#2A9A6A', '#3AA878', '#4AB688', '#5AC498', '#6AD2A8'][k]} stroke={INK} strokeWidth={7} />{T(x + 85, y + 48, t, 30, '#06281A')}</g> })}
      <Glow id="si2g" x={1800} y={330} r={180} color="#FFD45A" opacity={0.6} />
      <P id="treasure-chest" x={1800} y={340} s={230} />
      <Stamp x={1780} y={200} t="$900K" size={80} fill="#FFFFFF" ring={INK} r={-5} />
      <g strokeLinejoin="round" stroke={INK}><path d="M990 900 L1050 900 L1046 990 L994 990 Z" fill="#BFE4FF" fillOpacity={0.6} strokeWidth={5} /></g>
      {T(1020, 880, 'CASH: $184K', 30, '#FFE7A0')}
      <Person pose="walkA" face="smiling" x={1440} y={640} head={52} />
    </Art>
    <H c={c} p="white-lilac" lines={[{ t: '$375 A MONTH', size: 200 }, { t: '= $900K', size: 240 }]} x={500} y={300} />
  </g>
))

// ============================================================ O7 — If I had $1 million to invest today
const MILL = L3('If I Had $1 Million to Invest Today', 'mn2', 'Our hero holds a giant $1 MILLION money bag that opens like a tap, dripping one $40K envelope a year down a long line of 30 calendar years: "$1 MILLION = $40K A YEAR."', ({ c }) => (
  <g>
    <Bg c={c} id="mn2" top="#0E5A6A" bottom="#021A20" rays={{ x: 1200, y: 400, color: '#FFE7A0', o: 0.16 }} vig={0.35} />
    <Art c={c} box={[960, 130, 1880, 1040]} floor="#04262C">
      <Floor y={1000} c="#04262C" />
      <Glow id="mn2g" x={1180} y={460} r={300} color="#FFD45A" opacity={0.5} />
      <P id="money-bag" x={1180} y={460} s={460} />
      <Stamp x={1180} y={520} t="$1 MILLION" size={74} fill="#FFFFFF" ring={INK} r={-5} />
      {/* # the line of yearly envelopes */}
      {Array.from({ length: 9 }, (_, k) => { const x = 1380 + k * 56, y = 640 + k * 34
        return <g key={k} transform={`rotate(${k * 3 - 6} ${x} ${y})`}><rect x={x - 40} y={y - 26} width={80} height={52} rx={5} fill="#FFF8E6" stroke={INK} strokeWidth={5} />{T(x, y + 10, '$40K', 26, '#1E5A2A')}</g> })}
      <Sign x={1700} y={960} w={260} h={56} bg="#FFE04A" t="FOR 30 YEARS" fg="#04262C" size={42} />
      <Person pose="holdChest" face="thinking" x={1000} y={1000} head={58} />
    </Art>
    <H c={c} p="yellow-white" lines={[{ t: '$1 MILLION', size: 230 }, { t: '= $40K A YEAR', size: 190 }]} x={500} y={300} />
  </g>
))

// ============================================================ O8 — Index funds vs mutual funds vs ETFs vs hedge funds
const box4 = (x: number, y: number, label: string, fee: string, col: string, feeCol: string) => <g strokeLinejoin="round" stroke={INK}>
  <rect x={x - 105} y={y - 260} width={210} height={260} rx={12} fill={col} strokeWidth={8} />
  <rect x={x - 116} y={y - 300} width={232} height={50} rx={8} fill={col} strokeWidth={8} />
  {[0, 1, 2].map((k) => <path key={k} d={`M${x - 75 + k * 52} ${y - 60} l14 -70 l14 40 l14 -90`} fill="none" stroke="#3DDC84" strokeWidth={8} />)}
  {T(x, y - 318, label, 40, '#FFFFFF')}
  <g transform={`rotate(-8 ${x} ${y + 40})`}><rect x={x - 80} y={y + 10} width={160} height={58} rx={8} fill="#FFFFFF" strokeWidth={6} />{T(x, y + 52, fee, 40, feeCol)}</g></g>
const FUNDS = L3('Index Funds vs Mutual Funds vs ETFs vs Hedge Funds, Explaine', 'fu2', 'Four gift boxes labelled MUTUAL FUND, ETF, INDEX FUND and HEDGE FUND hold the same green stock charts inside, but their price tags differ wildly: 0.57%, 0.14%, 0.09% and 2% + 20%: "THE LABEL DOESN\'T MATTER."', ({ c }) => (
  <g>
    <Bg c={c} id="fu2" top="#4A3A8A" bottom="#100A28" rays={{ x: 1440, y: 500, color: '#FFE7A0', o: 0.14 }} vig={0.35} />
    <Art c={c} box={[960, 200, 1880, 1040]} floor="#140E34">
      <Floor y={1000} c="#140E34" />
      {box4(1080, 820, 'MUTUAL FUND', '0.57%', '#E8642A', '#B3261E')}
      {box4(1320, 820, 'ETF', '0.14%', '#3A86D8', '#1E5A2A')}
      {box4(1560, 820, 'INDEX FUND', '0.09%', '#2A9A6A', '#1E5A2A')}
      {box4(1800, 820, 'HEDGE FUND', '2% + 20%', '#1A1A1A', '#B3261E')}
      <Stamp x={1440} y={360} t="WHAT'S INSIDE + THE FEE" size={56} fill="#FFFFFF" ring={INK} r={-3} />
    </Art>
    <H c={c} p="cream-red" lines={[{ t: 'THE LABEL', size: 210 }, { t: "DOESN'T MATTER", size: 150 }]} x={500} y={300} />
  </g>
))

export const LONG1117D: V2[] = [...ECON, ...FED, ...REAL, ...NATDEBT, ...FREE25, ...STEPS5, ...MILL, ...FUNDS]
