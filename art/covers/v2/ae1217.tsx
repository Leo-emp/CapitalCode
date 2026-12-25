// ============================================================
// COVER v2: "Why AI Uses So Much Electricity" (2026-12-17), MIX style — ink AI Short (job 20261216-1720).
// Same rich dense CC MIX treatment as the bank cover (owner 2026-12-16).
// ONE real place with depth: a giant AI data-centre server hall in perspective at night — racks of blinking
// servers on both walls, glowing aisle, overhead cable tray crackling with bolts, heat shimmer, a cooling fan,
// and a back window onto pylons + a city burning power.
// Left foreground: YOU, shocked, with your phone and the tiny question "What's for dinner?".
// Right: a huge electricity meter pinned in the red, bolts feeding it. Fact tag "2030: 945 TWh / = ALL OF JAPAN".
// Bg: deep electric violet #22134F (recent covers were plum / blue / orange / green); palcheck → white-lime (80, not recent).
// ============================================================
import React from 'react'
import { type V2 } from './kit'
import { Head } from './headline'
import { pair3, Person } from './shorts1117'
import { BB } from '../../diorama/goals25/props'
import { INK } from '../../diorama/invest1208/props'

// # hall geometry: front opening fills the frame, back wall sits around the vanishing point
const TOP = 640, BOT = 1720 // # front ceiling / floor lines at the frame edges
const BX0 = 390, BX1 = 690, BY0 = 880, BY1 = 1170 // # back wall rectangle
const LED = ['#3DFFB0', '#3FE0FF', '#C2FF3D', '#FF5A5A', '#FFD45E']

// # y of the ceiling / floor line on the LEFT wall at screen x (linear between front edge and back wall)
const ceilL = (x: number) => TOP + (BY0 - TOP) * (x / BX0)
const floorL = (x: number) => BOT + (BY1 - BOT) * (x / BX0)

// # one wall of server racks (left; the right one is the mirror via scale(-1 1))
const RackWall: React.FC = () => {
  const xs = [0, 140, 235, 300, 343, 372, BX0] // # perspective-shrinking rack edges
  return (
    <g>
      {xs.slice(0, -1).map((x0, i) => {
        const x1 = xs[i + 1]
        const t0 = ceilL(x0), b0 = floorL(x0), t1 = ceilL(x1), b1 = floorL(x1)
        const rows = 9
        return (
          <g key={i}>
            <path d={`M${x0} ${t0} L${x1} ${t1} L${x1} ${b1} L${x0} ${b0}Z`} fill={i % 2 ? '#1B2038' : '#232948'} stroke={INK} strokeWidth={i < 2 ? 7 : 4} />
            {/* # rack shelves + blinking LEDs */}
            {Array.from({ length: rows }, (_, r) => {
              const f = (r + 0.6) / (rows + 0.2)
              const ya = t0 + (b0 - t0) * f, yb = t1 + (b1 - t1) * f
              const w = x1 - x0
              return (
                <g key={r}>
                  <path d={`M${x0 + w * 0.08} ${ya + (yb - ya) * 0.08} L${x1 - w * 0.08} ${yb - (yb - ya) * 0.08}`} stroke="#3A4266" strokeWidth={Math.max(2, w * 0.05)} />
                  {[0.2, 0.38, 0.56].map((g, k) => (
                    <circle key={k} cx={x0 + w * g} cy={ya + (yb - ya) * g - w * 0.06} r={Math.max(2.5, w * 0.035)} fill={LED[(i * 3 + r * 2 + k) % LED.length]} />
                  ))}
                </g>
              )
            })}
          </g>
        )
      })}
      {/* # heat shimmer rising off the front racks */}
      {[60, 170].map((x, k) => [0, 1, 2].map((j) => (
        <path key={`${k}${j}`} d={`M${x + j * 26} ${ceilL(x) + 210 + j * 40} q14 -24 0 -48 q-14 -24 0 -48`} stroke="#FF8A3A" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.85} />
      )))}
    </g>
  )
}

// # a lightning bolt
const Bolt: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <path transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} d="M10 -60 L-26 6 H-2 L-14 60 L26 -10 H2Z" fill="#FFE14D" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
)

// # transmission pylon (for the back window)
const Pylon: React.FC<{ x: number; y: number; h: number }> = ({ x, y, h }) => (
  <g stroke="#0E0A22" strokeWidth={4} fill="none">
    <path d={`M${x - h * 0.22} ${y} L${x} ${y - h} L${x + h * 0.22} ${y}`} />
    <path d={`M${x - h * 0.3} ${y - h * 0.75} H${x + h * 0.3} M${x - h * 0.22} ${y - h * 0.5} H${x + h * 0.22}`} />
    <path d={`M${x - h * 0.15} ${y - h * 0.3} L${x + h * 0.08} ${y - h * 0.6} M${x + h * 0.15} ${y - h * 0.3} L${x - h * 0.08} ${y - h * 0.6}`} />
  </g>
)

const AE1 = pair3('Why AI Uses So Much Electricity', 'ae1', 'MIX dense: a giant AI data-centre server hall at night in perspective, racks of blinking servers on both walls, glowing aisle, overhead cable tray crackling with lightning bolts, heat shimmer, cooling fan, back window onto pylons and a power-hungry city; left foreground: you, shocked, holding your phone with the tiny question "What\'s for dinner?"; right: a huge electricity meter pinned in the red. Tag "2030: 945 TWh / = ALL OF JAPAN". Headline "WHY AI USES SO MUCH / ELECTRICITY" white + lime on deep violet.', () => (
  <g>
    <defs>
      <linearGradient id="aebg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#170C38" /><stop offset="0.45" stopColor="#22134F" /><stop offset="1" stopColor="#2E1A66" />
      </linearGradient>
      <linearGradient id="aesky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3A1F7A" /><stop offset="1" stopColor="#FF7A9A" />
      </linearGradient>
      <linearGradient id="aefloor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3A3F66" /><stop offset="1" stopColor="#262A4A" />
      </linearGradient>
      <radialGradient id="aeaisle" cx="0.5" cy="0.1" r="0.9">
        <stop offset="0" stopColor="#9FF6FF" stopOpacity="0.85" /><stop offset="1" stopColor="#3FE0FF" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="aemeter"><stop offset="0" stopColor="#FFE14D" stopOpacity="0.55" /><stop offset="1" stopColor="#FFE14D" stopOpacity="0" /></radialGradient>
    </defs>
    <rect x={0} y={0} width={1080} height={1920} fill="url(#aebg)" />

    {/* # ceiling (dark violet panels with strip lights converging to the back) */}
    <path d={`M0 ${TOP} H1080 L${BX1} ${BY0} H${BX0}Z`} fill="#1A1040" stroke={INK} strokeWidth={6} />
    {[0.25, 0.5, 0.75].map((f) => <path key={f} d={`M${1080 * f} ${TOP} L${BX0 + (BX1 - BX0) * f} ${BY0}`} stroke="#E8F9FF" strokeWidth={10} opacity={0.9} />)}

    {/* # back wall with a big window: dusk sky, pylons, a city glowing with power */}
    <rect x={BX0} y={BY0} width={BX1 - BX0} height={BY1 - BY0} fill="#2A2F52" stroke={INK} strokeWidth={6} />
    <rect x={BX0 + 24} y={BY0 + 70} width={BX1 - BX0 - 48} height={170} fill="url(#aesky)" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 10 }, (_, k) => { const h = 30 + ((k * 37) % 60); return <rect key={k} x={BX0 + 30 + k * 24} y={BY0 + 240 - h} width={20} height={h} fill="#2A1A55" /> })}
    {Array.from({ length: 24 }, (_, k) => <rect key={k} x={BX0 + 36 + (k % 10) * 24} y={BY0 + 200 + Math.floor(k / 10) * 14} width={6} height={6} fill="#FFE14D" />)}
    <Pylon x={BX0 + 80} y={BY0 + 240} h={120} />
    <Pylon x={BX1 - 80} y={BY0 + 240} h={120} />
    <path d={`M${BX0 + 50} ${BY0 + 150} Q${(BX0 + BX1) / 2} ${BY0 + 190} ${BX1 - 50} ${BY0 + 150}`} stroke="#0E0A22" strokeWidth={3} fill="none" />
    {/* # cooling fan above the window */}
    <g transform={`translate(${(BX0 + BX1) / 2} ${BY0 + 36})`}>
      <rect x={-70} y={-26} width={140} height={52} rx={8} fill="#B9BECA" stroke={INK} strokeWidth={4} />
      {[-36, 0, 36].map((dx) => <g key={dx}><circle cx={dx} r={18} fill="#3A3F55" stroke={INK} strokeWidth={3} />{[0, 120, 240].map((a) => <ellipse key={a} cx={dx} cy={-8} rx={5} ry={10} fill="#DDE3EE" transform={`rotate(${a + 20} ${dx} 0)`} />)}</g>)}
    </g>

    {/* # floor with glowing centre aisle */}
    <path d={`M0 ${BOT} L${BX0} ${BY1} H${BX1} L1080 ${BOT} V1920 H0Z`} fill="url(#aefloor)" stroke={INK} strokeWidth={6} />
    <path d={`M330 1920 L${BX0 + 90} ${BY1} H${BX1 - 90} L750 1920Z`} fill="url(#aeaisle)" />
    {[1220, 1300, 1420, 1580, 1780].map((y) => { const f = (y - BY1) / (1920 - BY1); return <path key={y} d={`M${BX0 - BX0 * f} ${y} H${BX1 + (1080 - BX1) * f}`} stroke="#4A5080" strokeWidth={4} /> })}
    {[-3, -2, -1, 1, 2, 3].map((k) => <path key={k} d={`M${540 + k * 50} ${BY1} L${540 + k * 260} 1920`} stroke="#4A5080" strokeWidth={4} />)}

    {/* # both server walls */}
    <RackWall />
    <g transform="translate(1080 0) scale(-1 1)"><RackWall /></g>

    {/* # overhead cable tray running down the hall, crackling with power */}
    <path d={`M380 ${TOP + 30} L${BX0 + 110} ${BY0 - 6} H${BX1 - 110} L700 ${TOP + 30}Z`} fill="#3A3F55" stroke={INK} strokeWidth={5} />
    {[440, 500, 560, 620].map((x, k) => <path key={k} d={`M${x} ${TOP + 30} L${BX0 + 125 + k * 16} ${BY0 - 6}`} stroke={['#FFE14D', '#FF5A5A', '#3FE0FF', '#FFE14D'][k]} strokeWidth={9} />)}
    <Bolt x={420} y={760} s={0.9} r={-18} />
    <Bolt x={668} y={770} s={0.8} r={16} />
    <Bolt x={880} y={1020} s={1.1} r={22} />

    {/* # RIGHT: the giant electricity meter, needle pinned in the red */}
    <circle cx={810} cy={1300} r={260} fill="url(#aemeter)" />
    <rect x={796} y={1430} width={28} height={170} fill="#7A7F8C" stroke={INK} strokeWidth={5} />
    <rect x={720} y={1590} width={180} height={34} rx={8} fill="#7A7F8C" stroke={INK} strokeWidth={5} />
    <g transform="translate(810 1290)">
      <circle r={168} fill="#DDE3EE" stroke={INK} strokeWidth={9} />
      <circle r={140} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
      {/* # dial arc: green → yellow → red */}
      <path d="M-112 40 A120 120 0 0 1 -60 -104" stroke="#4FAE5A" strokeWidth={22} fill="none" />
      <path d="M-60 -104 A120 120 0 0 1 60 -104" stroke="#FFD45E" strokeWidth={22} fill="none" />
      <path d="M60 -104 A120 120 0 0 1 112 40" stroke="#E5484D" strokeWidth={22} fill="none" />
      {Array.from({ length: 9 }, (_, k) => <rect key={k} x={-3} y={-132} width={6} height={18} fill={INK} transform={`rotate(${-110 + k * 27.5})`} />)}
      <path d="M0 0 L104 -30" stroke={INK} strokeWidth={10} strokeLinecap="round" />
      <circle r={16} fill={INK} />
      <rect x={-86} y={38} width={172} height={60} rx={8} fill="#1B2038" stroke={INK} strokeWidth={4} />
      <text x={0} y={84} textAnchor="middle" fill="#3DFFB0" style={BB(48, 1)}>945 TWh</text>
    </g>
    {/* # sparks off the meter */}
    {[[985, 1150, 30], [640, 1150, -30], [1000, 1360, 70]].map(([x, y, a], k) => <path key={k} d="M0 -22 L0 22 M-22 0 L22 0" stroke="#FFF3B5" strokeWidth={7} strokeLinecap="round" transform={`translate(${x} ${y}) rotate(${a})`} />)}

    {/* # LEFT foreground: YOU, shocked, phone in hand */}
    <Person pose="phone" face="shocked" x={270} y={1900} head={124} hold={(h) => (
      <g transform={`translate(${h.x} ${h.y}) rotate(-12)`}>
        <circle r={70} fill="#9FF6FF" opacity={0.35} />
        <rect x={-30} y={-54} width={60} height={108} rx={12} fill="#1B2038" stroke={INK} strokeWidth={5} />
        <rect x={-23} y={-44} width={46} height={86} rx={6} fill="#E8F9FF" />
        <rect x={-18} y={-34} width={30} height={12} rx={5} fill="#3FE0FF" />
        <rect x={-12} y={-14} width={30} height={12} rx={5} fill="#C9CFDB" />
      </g>)} />
    {/* # the tiny question bubble */}
    <g transform="rotate(-4 250 1250)">
      <rect x={70} y={1170} width={380} height={130} rx={34} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
      <path d="M300 1296 L330 1352 L350 1294" fill="#FFFFFF" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <path d="M296 1292 H354" stroke="#FFFFFF" strokeWidth={9} />
      <text x={260} y={1222} textAnchor="middle" fill="#7A8090" style={BB(34, 1)}>ONE TINY QUESTION:</text>
      <text x={260} y={1276} textAnchor="middle" fill={INK} style={BB(50, 1)}>WHAT'S FOR DINNER?</text>
    </g>

    {/* # fact tag: the reveal */}
    <g transform="rotate(-4 790 1800)">
      <rect x={570} y={1708} width={450} height={160} rx={18} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
      <text x={795} y={1782} textAnchor="middle" fill="#E5484D" style={BB(68, 1)}>2030: 945 TWh</text>
      <text x={795} y={1846} textAnchor="middle" fill={INK} style={BB(54, 1)}>= ALL OF JAPAN</text>
    </g>

    {/* # headline */}
    <Head p="white-lime" lines={[{ t: 'WHY AI USES SO MUCH', size: 120 }, { t: 'ELECTRICITY', size: 190 }]} x={540} y={280} />
  </g>
))

export const AE1217COVER: V2[] = [...AE1]
