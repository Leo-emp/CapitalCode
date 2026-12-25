// ============================================================
// COVER — "How to Build a Billion-Dollar Business in 8 Steps" (2026-12-07 story remake, MIX style).
// Main idea: eight steps took one programmer from a forgotten USB stick to a company worth billions.
// Picture: the video's own giant numbered staircase rising from a glowing USB stick (bottom left) to the
// glass HQ tower bursting gold coins (right); Houston halfway up, climbing; our hero at the foot looking up.
// Headline adds the payoff the title only promises: "ONE USB STICK / TO $7 BILLION" (fact: market cap > $7B).
// Palette: palcheck "#FFB88A" → white-mint (76, not RECENT). All key art inside y 240–1680.
// ============================================================
import React from 'react'
import { type V2 } from './kit'
import { Head } from './headline'
import { pair3, Person } from './shorts1117'
import { DaySky, HQ, USB, Tree, PotPlant, Glow, INK, BLUE, CORAL, SUN, MINT, TEAL } from '../../diorama/storybillion/props'

// # the cover's own staircase: 8 numbered steps from (x0, y0) up to the tower's foot
const X0 = 300, Y0 = 1560, W = 82, H = 58
const Stairs: React.FC = () => (
  <g>
    {Array.from({ length: 8 }, (_, i) => { const x = X0 + i * W, top = Y0 - (i + 1) * H
      return <g key={i}>
        <rect x={x} y={top} width={W + 2} height={Y0 - top + 160} fill={['#FFE2A8', '#FFD48A'][i % 2]} stroke={INK} strokeWidth={6} />
        <rect x={x} y={top} width={W + 2} height={16} fill={i === 7 ? SUN : '#FFF2D0'} stroke={INK} strokeWidth={4} />
        <circle cx={x + W / 2} cy={top + 40} r={21} fill={i === 7 ? CORAL : BLUE} stroke={INK} strokeWidth={4} />
        <text x={x + W / 2} y={top + 51} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 32px "Bebas Neue"' }}>{i + 1}</text>
      </g> })}
    <path d={`M${X0 - 10} ${Y0 - 70} L${X0 + 8 * W} ${Y0 - 8 * H - 70}`} stroke="#3A4050" strokeWidth={9} strokeLinecap="round" />
    {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${X0 + k * W + 16} ${Y0 - k * H - 4} V${Y0 - k * H - 74}`} stroke="#3A4050" strokeWidth={5} />)}
  </g>
)

const BL = pair3('How to Build a Billion-Dollar Business in 8 Steps', 'bl8', 'Warm golden sky: a giant 8-step numbered staircase rises from a glowing USB stick to a glass HQ tower bursting gold coins; Houston climbs halfway up, our hero looks up from the foot. "ONE USB STICK / TO $7 BILLION"', () => (
  <g>
    <DaySky id="bl8-sky" h={1700} warm />
    {([[0, 1080, 170, CORAL], [140, 1200, 150, SUN], [930, 1180, 150, MINT]] as [number, number, number, string][]).map(([bx, top, w, c], k) => <g key={k}><rect x={bx} y={top} width={w} height={1700 - top} fill={c} stroke={INK} strokeWidth={6} />
      {Array.from({ length: 6 }, (_, r) => <rect key={r} x={bx + 22} y={top + 26 + r * 74} width={w - 44} height={40} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={4} />)}</g>)}
    <Glow id="bl8-hq" x={900} y={760} r={380} c="#FFE08A" o={0.5} />
    <HQ x={900} y={1110} s={0.42} lit={1} coins={1} />
    <rect x={0} y={1560} width={1080} height={360} fill="#EADCC4" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${k * 130} 1560 L${k * 130 - 80} 1920`} stroke="#D8C8AC" strokeWidth={4} />)}
    <Stairs />
    <PotPlant x={X0 + 2 * W + 50} y={Y0 - 3 * H} s={0.26} pot={TEAL} /><PotPlant x={X0 + 5 * W + 50} y={Y0 - 6 * H} s={0.26} pot={CORAL} />
    <Tree x={70} y={1600} s={0.85} />
    {/* # the glowing USB stick at the foot of the stairs — where it all started */}
    <Glow id="bl8-usb" x={400} y={1640} r={230} c="#8EC8FF" o={0.6} />
    <USB x={380} y={1650} s={1.0} r={-8} glint={1} />
    {/* # Houston halfway up (step 5), our hero at the foot looking up */}
    <Person who="blHouston" pose="pointUp" face="smiling" x={X0 + 4 * W + W / 2} y={Y0 - 5 * H} head={58} />
    <Person pose="lookFar" face="shocked" x={150} y={1700} head={92} />
    <Head p="white-mint" lines={[{ t: 'ONE USB STICK', size: 150 }, { t: 'TO $7 BILLION', size: 140 }]} x={540} y={270} />
  </g>
))

export const BILLION1207: V2[] = [...BL]
