// ============================================================
// BRRRR ink video — sets + props drawn fresh for this video (v2, owner 2026-12-17: "fresh, rich, details dense
// and polished"). Built to the ref5 bar: every shot is a REAL place full of small consistent details
// (siding, gutters, shutters, mailbox, fences, hydrants, cupboards, posters…), doll-house cutaways for
// "inside" moments, ink outlines + halftone on shaded sides, pastel fills, red only for numbers/stamps.
// ============================================================
import React from 'react'
import { INK, C, RED, ink, clamp01, lerp, hash } from '../kit'
import { Sky, Hills, Ground, GROUND, Tree, Calendar } from '../props'

export const H = (o = 0.14) => ({ fill: 'url(#ht)', opacity: o })
export const GREEN = '#2E9A4E', GREEN_D = '#1F5E31', BANK = '#3E63B5'
export const HOUSE_COLS = ['#F4D9A6', '#BFD9EF', '#F2C3B8', '#CFE3B8', '#F1E2A0']

// ============================================================ THE HOUSE
// fix 0..1: boards off, shutters straight, junk gone · roof 0..1: new roof drops on · paint 0..1: fresh paint wipe
// lit 0..1: warm windows, porch lamp, chimney smoke · cut 0..1: front wall opens (doll-house) to show two rooms
// inside: people/props drawn inside the rooms (room floor y = -24, left room x -270..-6, right room 6..270)
export type HouseProps = { x: number; y: number; s?: number; fix?: number; roof?: number; paint?: number; lit?: number; cut?: number
  col?: string; f?: number; num?: string; empty?: boolean; inside?: React.ReactNode; mailbox?: boolean }
export const RHouse: React.FC<HouseProps> = ({ x, y, s = 1, fix = 0, roof = 0, paint = 0, lit = 0, cut = 0, col = HOUSE_COLS[0], f = 0, num = '12', empty = false, inside, mailbox = true }) => {
  const old = fix < 0.5
  const wall = paint >= 1 ? col : '#B9AC92'
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cx={0} cy={6} rx={360} ry={22} fill="#00000022" />
    {/* # back roof + chimney (bricks) */}
    <rect x={150} y={-540} width={64} height={150} fill={roof > 0.5 ? C.brick : '#8E7A6A'} {...ink(4)} />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M150 ${-510 + i * 30} H214 M${182 + (i % 2) * 16} ${-540 + i * 30} v30`} stroke={roof > 0.5 ? C.brickD : '#6E5E50'} strokeWidth={3} />)}
    {lit > 0.5 && [0, 1, 2].map((i) => { const t = ((f + i * 20) % 60) / 60
      return <circle key={i} cx={182 + Math.sin(t * 6 + i) * 16} cy={-560 - t * 130} r={16 + t * 16} fill="#FFFFFF" opacity={0.75 * (1 - t)} stroke={INK} strokeWidth={2} /> })}
    {/* # walls: dirty base, fresh paint wipes over left → right, siding lines on top */}
    <rect x={-280} y={-360} width={560} height={360} fill="#B9AC92" {...ink()} />
    {paint > 0 && paint < 1 && <rect x={-280} y={-360} width={560 * paint} height={360} fill={col} />}
    {paint >= 1 && <rect x={-280} y={-360} width={560} height={360} fill={wall} />}
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M-280 ${-332 + i * 28} H280`} stroke={INK} strokeWidth={2} opacity={0.22} />)}
    {old && paint < 1 && [[-220, -300], [-60, -120], [120, -320], [200, -90], [-160, -60], [40, -250]].map(([px, py], i) =>
      <path key={i} d={`M${px} ${py} q16 -10 30 4 q10 16 -6 26 q-20 6 -24 -12Z`} fill="#D8CDB4" stroke={INK} strokeWidth={2.5} opacity={1 - paint} />)}
    {paint > 0 && paint < 1 && <g transform={`translate(${-280 + 560 * paint} 0)`}><rect x={-6} y={-366} width={12} height={372} fill="#FFFFFF" opacity={0.8} /></g>}
    <rect x={-280} y={-360} width={18} height={360} fill="#FFFFFF" {...ink(3)} />
    <rect x={262} y={-360} width={18} height={360} fill="#FFFFFF" {...ink(3)} />
    <rect x={190} y={-360} width={90} height={360} {...H(0.14)} />
    {/* # foundation */}
    <rect x={-292} y={-26} width={584} height={26} fill="#A3A39B" {...ink(4)} />
    {/* # roof: old (holes) → new drops from above; shingle rows, fascia, gutter (hanging when old) */}
    <path d="M-330 -350 L0 -575 L330 -350Z" fill="#7C6A5A" {...ink()} />
    {[[-140, -420], [50, -480], [170, -395], [-40, -380]].map(([hx, hy], i) => <path key={i} d={`M${hx} ${hy} l34 -8 l16 24 l-40 12Z`} fill="#3A2E26" opacity={1 - roof} />)}
    {roof > 0 && <g transform={`translate(0 ${(1 - roof) * -520})`}>
      <path d="M-336 -346 L0 -580 L336 -346Z" fill="#C2523F" {...ink()} />
      {[0, 1, 2, 3, 4, 5].map((i) => { const yy = -370 - i * 34, hw = 336 * (580 + yy) / 234
        return <g key={i}><path d={`M${-hw} ${yy} H${hw}`} stroke="#9E3A2C" strokeWidth={4} />
          {Array.from({ length: Math.max(1, Math.floor(hw / 28)) }, (_, j) => <path key={j} d={`M${-hw + 28 + j * 56 + (i % 2) * 28} ${yy} v-18`} stroke="#9E3A2C" strokeWidth={3} />)}</g> })}
      <path d="M-336 -346 L0 -580 L336 -346" fill="none" stroke="#7A2A1E" strokeWidth={10} strokeLinecap="round" />
    </g>}
    <circle cx={0} cy={-445} r={38} fill={lit > 0 ? '#FFE08A' : C.glass} {...ink(4)} />
    <path d="M0 -483 V-407 M-38 -445 H38" stroke={INK} strokeWidth={4} />
    {old && <path d="M-20 -470 l14 18 l-10 10 l16 14" stroke={INK} strokeWidth={3} fill="none" />}
    <g transform={old ? 'rotate(4 -330 -352)' : undefined}>
      <rect x={-330} y={-358} width={660} height={14} rx={4} fill={old ? '#8F938C' : '#E9ECEF'} {...ink(3)} />
    </g>
    <rect x={292} y={-350} width={12} height={340} fill={old ? '#8F938C' : '#E9ECEF'} {...ink(3)} transform={old ? 'rotate(-6 298 -350)' : undefined} />
    {/* # windows with shutters, sills; boards when run-down; warm light when lit; flower boxes when fixed */}
    {[-230, 130].map((wx, wi) => <g key={wx}>
      <rect x={wx} y={-290} width={100} height={120} fill={lit > 0 ? `rgba(255,214,110,${0.4 + 0.6 * lit})` : C.glass} {...ink(4)} />
      <path d={`M${wx + 50} -290 V-170 M${wx} -230 H${wx + 100}`} stroke={INK} strokeWidth={4} />
      <path d={`M${wx + 12} -280 l26 0 l-30 50`} stroke="#FFFFFF" strokeWidth={8} opacity={lit > 0 ? 0.4 : 0.8} strokeLinecap="round" fill="none" />
      {/* # shutters (left one hangs crooked when old) */}
      <rect x={wx - 30} y={-292} width={26} height={124} fill={old ? '#7D7468' : '#3E63B5'} {...ink(3)} transform={old && wi === 0 ? `rotate(-12 ${wx - 17} -292)` : undefined} />
      <rect x={wx + 104} y={-292} width={26} height={124} fill={old ? '#7D7468' : '#3E63B5'} {...ink(3)} />
      <rect x={wx - 8} y={-172} width={116} height={14} fill="#FFFFFF" {...ink(3)} />
      {fix > 0 && <g opacity={clamp01(fix * 2 - 1)}>
        <rect x={wx - 4} y={-158} width={108} height={28} fill={C.wood} {...ink(3)} />
        {[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={wx + 8 + k * 22} cy={-166} r={10} fill={[RED, C.gold, '#F29AC2', C.gold, RED][k]} stroke={INK} strokeWidth={2} />)}
      </g>}
      {fix < 1 && <g opacity={1 - fix} transform={`translate(0 ${fix * 80}) rotate(${fix * 24} ${wx + 50} -230)`}>
        <rect x={wx - 14} y={-266} width={128} height={24} fill="#A07850" {...ink(3)} transform={`rotate(-14 ${wx + 50} -254)`} />
        <rect x={wx - 14} y={-222} width={128} height={24} fill="#A07850" {...ink(3)} transform={`rotate(11 ${wx + 50} -210)`} />
        <circle cx={wx + 2} cy={-256} r={4} fill={INK} /><circle cx={wx + 98} cy={-212} r={4} fill={INK} />
      </g>}
    </g>)}
    {/* # porch: awning on posts, door with glass + knob, steps, lamp, wreath */}
    <path d="M-120 -250 H120 L96 -290 H-96Z" fill={roof > 0.5 ? '#C2523F' : '#7C6A5A'} {...ink(4)} />
    {[-108, 108].map((px) => <rect key={px} x={px - 8} y={-250} width={16} height={226} fill="#FFFFFF" {...ink(3)} />)}
    <rect x={-52} y={-224} width={104} height={198} fill={fix > 0.5 ? BANK : '#6B5444'} {...ink(4)} />
    <rect x={-32} y={-206} width={64} height={50} rx={6} fill={lit > 0 ? '#FFE08A' : C.glass} {...ink(3)} />
    <rect x={-36} y={-140} width={72} height={90} rx={4} fill="none" stroke={INK} strokeWidth={3} opacity={0.4} />
    <circle cx={34} cy={-110} r={7} fill={C.gold} {...ink(2)} />
    {fix > 0.5 && <circle cx={0} cy={-180} r={0} />}
    <rect x={-74} y={-226} width={14} height={20} rx={4} fill={lit > 0 ? '#FFE08A' : '#E9ECEF'} {...ink(2)} />
    {lit > 0 && <circle cx={-67} cy={-216} r={30} fill="#FFE08A" opacity={0.35 * lit} />}
    <text x={84} y={-200} textAnchor="middle" fill={INK} style={{ fontFamily: 'Anton', fontSize: 26 }}>{num}</text>
    <rect x={-110} y={-26} width={220} height={14} fill="#CFC9B8" {...ink(3)} />
    <rect x={-130} y={-12} width={260} height={14} fill="#DCD6C4" {...ink(3)} />
    {/* # doll-house cutaway: front wall opens to show the rooms */}
    {cut > 0 && <g opacity={cut}>
      <rect x={-270} y={-352} width={540} height={330} fill={old ? '#D9CDB0' : '#FBEFD9'} {...ink(4)} />
      {!old && Array.from({ length: 14 }, (_, i) => <rect key={i} x={-270 + i * 40} y={-352} width={18} height={330} fill="#F3E2C4" />)}
      <rect x={-6} y={-352} width={12} height={330} fill="#C9BFA8" {...ink(3)} />
      <rect x={-270} y={-40} width={540} height={18} fill={C.wood} {...ink(3)} />
      {old || empty ? <g>
        {/* # bare rooms: bulb, cracks, bucket + drip, peeling paper, cobweb */}
        {[-140, 140].map((bx) => <g key={bx}><path d={`M${bx} -352 V-300`} stroke={INK} strokeWidth={3} /><circle cx={bx} cy={-292} r={12} fill={empty ? '#E9ECEF' : '#FFF1A8'} {...ink(2)} /></g>)}
        {!empty && <g><path d="M-200 -330 l20 40 l-16 30 l22 34" stroke={INK} strokeWidth={3} fill="none" />
          <path d="M-150 -40 h60 l-8 -46 h-44Z" fill="#9AA5B2" {...ink(3)} />
          {[0, 1].map((k) => { const t = ((f + k * 15) % 30) / 30; return <ellipse key={k} cx={-120} cy={-300 + t * 210} rx={5} ry={8} fill="#7FB3D5" /> })}
          <path d="M160 -352 q30 40 0 80 q-20 -30 0 -80" fill="#E9DDBF" stroke={INK} strokeWidth={2} /></g>}
        {empty && <g><path d="M-270 -352 l60 0 l-60 50Z M-270 -352 l40 0 M-270 -352 l0 40" stroke="#B0B0A8" strokeWidth={2} fill="none" />
          <path d="M270 -352 l-60 0 l60 50Z" stroke="#B0B0A8" strokeWidth={2} fill="none" /></g>}
      </g> : <g>
        {/* # kitchen (left): upper + lower cabinets, sink window, stove, fridge, kettle */}
        <rect x={-262} y={-330} width={150} height={60} fill="#FFFFFF" {...ink(3)} />
        <path d="M-212 -330 V-270 M-162 -330 V-270" stroke={INK} strokeWidth={2} />
        <rect x={-262} y={-130} width={170} height={90} fill="#FFFFFF" {...ink(3)} />
        <rect x={-268} y={-138} width={182} height={12} fill={C.wood} {...ink(2)} />
        <rect x={-232} y={-152} width={44} height={16} rx={4} fill="#D2D6DC" {...ink(2)} />
        <rect x={-86} y={-220} width={70} height={180} rx={8} fill="#E9ECEF" {...ink(3)} />
        <path d="M-86 -150 H-16 M-26 -200 v30 M-26 -140 v30" stroke={INK} strokeWidth={3} />
        <circle cx={-150} cy={-152} r={14} fill={RED} {...ink(2)} />
        {/* # living room (right): sofa, lamp, picture, TV, rug, plant */}
        <rect x={40} y={-310} width={90} height={64} fill="#FFFFFF" {...ink(3)} /><path d="M50 -256 l20 -30 l16 18 l12 -10 l22 22Z" fill={C.money} />
        <path d="M30 -40 V-110 Q30 -126 46 -126 H196 Q212 -126 212 -110 V-40Z" fill="#E27D5F" {...ink(3)} />
        <rect x={22} y={-96} width={198} height={30} rx={12} fill="#C25E43" {...ink(3)} />
        <path d="M244 -40 V-210 M224 -210 H264 L254 -240 H234Z" stroke={INK} strokeWidth={4} fill={lit > 0 ? '#FFE08A' : '#F3E9D2'} />
        <ellipse cx={120} cy={-30} rx={130} ry={10} fill="#8FB7E8" opacity={0.8} />
        <rect x={150} y={-330} width={26} height={0} />
      </g>}
      {inside}
    </g>}
    {/* # yard: run-down junk (weeds, trash bags, tire) or tidy hedges + path */}
    {old && <g opacity={1 - fix * 2}>
      {Array.from({ length: 12 }, (_, i) => { const wx = -360 + i * 66 + hash(i) * 20
        return <path key={i} d={`M${wx - 18} 0 L${wx - 8} -54 L${wx} 0 L${wx + 8} -70 L${wx + 18} 0`} fill="#6E8F45" stroke={INK} strokeWidth={3} /> })}
      <path d="M-340 0 q-10 -60 30 -70 q50 -6 46 40 q0 30 -6 30Z" fill="#3A3D42" {...ink(3)} />
      <path d="M-300 -70 l10 -16 l10 16" stroke={INK} strokeWidth={3} fill="none" />
      <g transform="translate(-200 -18)"><ellipse rx={40} ry={18} fill="#2B2B2B" {...ink(3)} /><ellipse rx={16} ry={7} fill="#6B6B6B" /></g>
    </g>}
    {fix >= 0.5 && <g>
      {[-240, 240].map((hx) => <g key={hx}><ellipse cx={hx} cy={-30} rx={80} ry={40} fill={C.grass2} {...ink(4)} /><ellipse cx={hx - 20} cy={-44} rx={30} ry={12} fill="#9FD884" /></g>)}
      {[0, 1, 2].map((k) => <ellipse key={k} cx={0} cy={14 + k * 22} rx={56 - k * 4} ry={8} fill="#DCD6C4" stroke={INK} strokeWidth={2} />)}
    </g>}
    {/* # mailbox on a post */}
    {mailbox && <g transform={`translate(360 0) rotate(${old ? 8 : 0})`}>
      <rect x={-6} y={-120} width={12} height={120} fill={C.wood} {...ink(3)} />
      <path d="M-36 -120 V-160 Q-36 -180 -16 -180 H16 Q36 -180 36 -160 V-120Z" fill={old ? '#8F938C' : '#4E8DD6'} {...ink(3)} />
      <rect x={30} y={-178} width={8} height={40} fill={RED} {...ink(2)} transform={old ? 'rotate(60 34 -158)' : undefined} />
    </g>}
  </g>
}

// ============================================================ street furniture
export const LampPost: React.FC<{ x: number; y: number; lit?: number }> = ({ x, y, lit = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    {lit > 0 && <circle cx={30} cy={-400} r={80} fill="#FFE08A" opacity={0.35 * lit} />}
    <rect x={-8} y={-400} width={16} height={400} fill="#4A4F57" {...ink(3)} />
    <path d="M0 -400 Q0 -430 30 -430" stroke={INK} strokeWidth={10} fill="none" />
    <path d="M10 -430 H50 L44 -404 H16Z" fill={lit > 0 ? '#FFE08A' : '#E9ECEF'} {...ink(3)} />
    <rect x={-16} y={-14} width={32} height={14} fill="#4A4F57" {...ink(2)} />
  </g>
)
export const Hydrant: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-22} y={-70} width={44} height={70} rx={10} fill={RED} {...ink(3)} />
    <rect x={-32} y={-52} width={64} height={14} rx={6} fill={RED} {...ink(3)} />
    <path d="M-22 -70 Q0 -96 22 -70Z" fill={RED} {...ink(3)} />
    <rect x={8} y={-70} width={14} height={70} {...H(0.2)} />
  </g>
)
export const Fence: React.FC<{ x1: number; x2: number; y: number; h?: number; col?: string }> = ({ x1, x2, y, h = 90, col = '#FFFFFF' }) => (
  <g>
    <rect x={x1} y={y - h * 0.7} width={x2 - x1} height={10} fill={col} {...ink(2)} />
    <rect x={x1} y={y - h * 0.3} width={x2 - x1} height={10} fill={col} {...ink(2)} />
    {Array.from({ length: Math.floor((x2 - x1) / 34) }, (_, i) => <path key={i} d={`M${x1 + 6 + i * 34} ${y} V${y - h + 12} L${x1 + 17 + i * 34} ${y - h} L${x1 + 28 + i * 34} ${y - h + 12} V${y}Z`} fill={col} {...ink(2)} />)}
  </g>
)
export const Bush: React.FC<{ x: number; y: number; s?: number; flowers?: boolean }> = ({ x, y, s = 1, flowers }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-80 0 Q-96 -50 -50 -60 Q-40 -100 0 -90 Q40 -104 56 -62 Q100 -54 84 0Z" fill={C.grass2} {...ink(3)} />
    <path d="M-60 -30 q20 -16 40 -4 M10 -60 q20 -10 30 6" stroke={C.grassD} strokeWidth={3} fill="none" />
    {flowers && [[-40, -50], [10, -70], [50, -40], [-10, -30]].map(([fx, fy], i) => <circle key={i} cx={fx} cy={fy} r={8} fill={i % 2 ? '#F29AC2' : '#FFFFFF'} stroke={INK} strokeWidth={2} />)}
  </g>
)
export const ParkedCar: React.FC<{ x: number; y: number; col?: string; s?: number; flip?: boolean }> = ({ x, y, col = '#5E8BEA', s = 1, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <ellipse cx={0} cy={4} rx={200} ry={14} fill="#00000022" />
    <path d="M-200 -40 V-90 Q-196 -110 -160 -112 L-110 -170 Q-100 -180 -80 -180 H60 Q84 -180 100 -164 L140 -112 H180 Q204 -108 204 -80 V-40Z" fill={col} {...ink(4)} />
    <path d="M-96 -164 H-10 V-114 H-140Z" fill={C.glass} {...ink(3)} /><path d="M2 -164 H58 Q76 -164 88 -150 L118 -114 H2Z" fill={C.glass} {...ink(3)} />
    <rect x={-200} y={-80} width={404} height={40} {...H(0.16)} />
    {[-120, 120].map((wx) => <g key={wx} transform={`translate(${wx} -36)`}><circle r={40} fill="#24262B" {...ink(3)} /><circle r={18} fill="#C9CFD6" {...ink(2)} /></g>)}
    <rect x={182} y={-100} width={20} height={14} rx={4} fill="#FFF1A8" {...ink(2)} />
  </g>
)
export const Bird: React.FC<{ x: number; y: number; f: number; s?: number }> = ({ x, y, f, s = 1 }) => (
  <path transform={`translate(${x + (f * 2) % 400} ${y + Math.sin(f / 6) * 10}) scale(${s})`} d={`M-20 0 Q-10 ${Math.sin(f / 3) * 10 - 10} 0 0 Q10 ${Math.sin(f / 3) * 10 - 10} 20 0`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
)

// ============================================================ MAPLE STREET (the one running world)
// # houses = list of lots drawn on the grass; foreground below the road fills the bottom of the 9:16 frame
export const Street: React.FC<{ f: number; w?: number; night?: number; snow?: number; children?: React.ReactNode; front?: React.ReactNode }> = ({ f, w = 1600, night = 0, children, front }) => <g>
  <Sky w={w} h={1300} f={f} night={night} sunX={w - 260} sunY={500} />
  {/* # far tree line on the hills */}
  <Hills w={w} y={1110} />
  {Array.from({ length: Math.ceil(w / 90) + 4 }, (_, i) => <circle key={i} cx={-200 + i * 90 + hash(i) * 30} cy={1135 - hash(i + 4) * 30} r={44 + hash(i + 7) * 20} fill="#86C46B" stroke={INK} strokeWidth={3} />)}
  {night > 0 && <rect x={-400} y={0} width={w + 800} height={1200} fill="#1D2A55" opacity={0.45 * night} />}
  <Bird x={200} y={620} f={f} /><Bird x={320} y={680} f={f + 10} s={0.8} />
  <Ground w={w} f={f} cars />
  {children}
  {/* # foreground: curb, far sidewalk, front lawns with a picket fence, bushes, hydrant */}
  <rect x={-400} y={GROUND.roadEnd} width={w + 800} height={24} fill={C.walk2} {...ink(4)} />
  <rect x={-400} y={GROUND.roadEnd + 24} width={w + 800} height={100} fill={C.walk} {...ink(4)} />
  {Array.from({ length: Math.ceil((w + 800) / 190) }, (_, i) => <path key={i} d={`M${-400 + i * 190} ${GROUND.roadEnd + 24} l-30 100`} stroke={C.walk2} strokeWidth={4} />)}
  <rect x={-400} y={GROUND.roadEnd + 124} width={w + 800} height={700} fill={C.grass} {...ink(4)} />
  <rect x={-400} y={GROUND.roadEnd + 124} width={w + 800} height={700} {...H(0.06)} />
  <Fence x1={-400} x2={w + 400} y={GROUND.roadEnd + 250} h={110} />
  {Array.from({ length: Math.ceil(w / 360) + 2 }, (_, i) => <Bush key={i} x={-200 + i * 360} y={GROUND.roadEnd + 300} s={1.1} flowers={i % 2 === 0} />)}
  <Hydrant x={w * 0.62} y={GROUND.roadEnd + 110} />
  {night > 0 && <rect x={-400} y={1100} width={w + 800} height={1600} fill="#1D2A55" opacity={0.3 * night} />}
  {front}
</g>

// ============================================================ HOME (your apartment kitchen-diner)
// season 0..1 through the window: summer → autumn → winter → spring (calendar shot)
export const Home: React.FC<{ f: number; night?: boolean; season?: number; children?: React.ReactNode }> = ({ f, night, season = 0, children }) => {
  const sky = night ? '#22305C' : season < 0.5 ? '#CFE8F2' : '#DDE6EE'
  const leaf = season < 0.25 ? '#7BC45C' : season < 0.5 ? '#E8A33D' : season < 0.75 ? '#FFFFFF' : '#9FD884'
  return <g>
    <rect x={-400} y={0} width={2000} height={2200} fill={night ? '#B9AFA0' : '#F1E3C8'} />
    {Array.from({ length: 20 }, (_, i) => <rect key={i} x={-400 + i * 100} y={0} width={46} height={1500} fill={night ? '#AFA595' : '#EBD9B9'} />)}
    {/* # ceiling lamp */}
    <path d="M540 0 V300" stroke={INK} strokeWidth={4} />
    <path d="M470 360 Q540 280 610 360Z" fill="#E8BE4E" {...ink(4)} />
    {night && <path d="M470 360 L380 900 H700 L610 360Z" fill="#FFE08A" opacity={0.25} />}
    {/* # window with the season outside */}
    <g transform="translate(820 560)">
      <rect x={-200} y={-170} width={400} height={360} fill={sky} {...ink()} />
      {!night && <g><circle cx={-110} cy={60} r={90} fill={leaf} stroke={INK} strokeWidth={3} /><rect x={-118} y={110} width={16} height={80} fill={C.wood} {...ink(2)} />
        <path d="M-200 150 Q0 110 200 150 V190 H-200Z" fill={season >= 0.5 && season < 0.75 ? '#FFFFFF' : C.grass} stroke={INK} strokeWidth={3} />
        {season >= 0.5 && season < 0.75 && Array.from({ length: 8 }, (_, i) => <circle key={i} cx={-180 + i * 50} cy={-140 + ((f * 3 + i * 40) % 300)} r={6} fill="#FFFFFF" stroke={INK} strokeWidth={1.5} />)}</g>}
      {night && <g><circle cx={100} cy={-80} r={40} fill="#FFF3B5" {...ink(3)} /><circle cx={118} cy={-92} r={34} fill={sky} />
        {[[-150, -120], [-60, -40], [40, 40], [-120, 80]].map(([sx, sy], i) => <circle key={i} cx={sx} cy={sy} r={5} fill="#FFFFFF" opacity={0.5 + 0.5 * Math.sin(f / 6 + i)} />)}</g>}
      <path d="M0 -170 V190 M-200 10 H200" stroke={INK} strokeWidth={8} />
      <rect x={-220} y={186} width={440} height={22} fill="#FFFFFF" {...ink(3)} />
      <path d="M-240 -190 Q-200 0 -240 200 L-200 200 Q-180 0 -200 -190Z" fill="#E27D5F" {...ink(3)} />
      <path d="M240 -190 Q200 0 240 200 L200 200 Q180 0 200 -190Z" fill="#E27D5F" {...ink(3)} />
      <rect x={-250} y={-200} width={500} height={14} rx={6} fill={C.woodD} {...ink(2)} />
    </g>
    {/* # kitchen counter + cabinets on the left */}
    <rect x={-300} y={420} width={480} height={200} fill="#FFFFFF" {...ink()} />
    {[-220, -60, 100].map((cx) => <path key={cx} d={`M${cx} 420 V620`} stroke={INK} strokeWidth={3} />)}
    {[-260, -100, 60].map((cx) => <rect key={cx} x={cx + 50} y={510} width={8} height={30} rx={3} fill={C.grey} />)}
    <rect x={-300} y={1040} width={480} height={460} fill="#FFFFFF" {...ink()} />
    <rect x={-310} y={1020} width={500} height={30} fill={C.wood} {...ink(3)} />
    {[-140, 20].map((cx) => <path key={cx} d={`M${cx} 1050 V1500`} stroke={INK} strokeWidth={3} />)}
    <g transform="translate(-60 1020)"><path d="M-40 0 V-60 Q-40 -80 -20 -80 H20 Q40 -80 40 -60 V0Z" fill={RED} {...ink(3)} /><path d="M40 -60 Q70 -60 60 -30" stroke={INK} strokeWidth={5} fill="none" /></g>
    <g transform="translate(110 1020)"><rect x={-30} y={-90} width={60} height={90} rx={6} fill="#9CCBE0" {...ink(3)} /><path d="M-20 -90 q20 -40 40 0" fill={C.money} stroke={INK} strokeWidth={2} /></g>
    {/* # wall shelf with books + a plant */}
    <rect x={260} y={800} width={260} height={16} fill={C.wood} {...ink(2)} />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={272 + i * 30} y={720} width={24} height={80} fill={['#5E8BEA', RED, C.gold, C.money][i]} {...ink(2)} />)}
    <g transform="translate(450 800)"><path d="M-26 0 L-20 -44 H20 L26 0Z" fill={C.brick} {...ink(2)} /><path d="M0 -44 q-30 -40 -10 -70 M0 -44 q30 -50 14 -80 M0 -44 q0 -60 0 -70" stroke={C.grassD} strokeWidth={8} fill="none" strokeLinecap="round" /></g>
    {/* # floor planks + rug */}
    <rect x={-400} y={1500} width={2000} height={700} fill={C.wood} {...ink()} />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M-400 ${1560 + i * 70} H1600`} stroke={C.woodD} strokeWidth={4} />)}
    <ellipse cx={600} cy={1640} rx={420} ry={60} fill="#8FB7E8" {...ink(3)} />
    <ellipse cx={600} cy={1640} rx={360} ry={44} fill="none" stroke="#6C95C8" strokeWidth={6} />
    {/* # table */}
    <rect x={260} y={1260} width={640} height={34} rx={8} fill={C.wood} {...ink()} />
    <path d="M300 1294 V1560 M860 1294 V1560" stroke={INK} strokeWidth={16} strokeLinecap="round" />
    <path d="M300 1294 V1560 M860 1294 V1560" stroke={C.woodD} strokeWidth={9} strokeLinecap="round" />
    {night && <rect x={-400} y={0} width={2000} height={2200} fill="#1D2A55" opacity={0.18} />}
    {children}
  </g>
}

// ============================================================ THE BANK (loan office)
export const Bank: React.FC<{ f: number; rate?: string; rateUp?: number; children?: React.ReactNode; board?: React.ReactNode }> = ({ f, rate = '7.9%', rateUp = 0, children, board }) => <g>
  <rect x={-400} y={0} width={2200} height={2200} fill="#E7ECF4" />
  {/* # tall windows with city outside, columns between */}
  {[-120, 380, 880].map((wx) => <g key={wx} transform={`translate(${wx} 380)`}>
    <rect x={-150} y={0} width={300} height={600} rx={140} fill="#CFE8F2" {...ink()} />
    {[[-110, 260, 80, 340], [-10, 200, 70, 400], [70, 300, 70, 300]].map(([bx, by, bw, bh], i) => <rect key={i} x={bx} y={by} width={bw} height={bh} fill="#A9C7DB" stroke={INK} strokeWidth={2} />)}
    <path d="M0 0 V600 M-150 300 H150" stroke={INK} strokeWidth={6} />
  </g>)}
  {[130, 630].map((cx) => <g key={cx}><rect x={cx - 40} y={300} width={80} height={1200} fill="#F7F9FC" {...ink()} /><rect x={cx + 14} y={300} width={26} height={1200} {...H(0.14)} />
    <rect x={cx - 56} y={290} width={112} height={30} fill="#F7F9FC" {...ink(3)} /></g>)}
  {/* # BANK sign + clock */}
  <g transform="translate(380 250)">
    <rect x={-280} y={-70} width={560} height={110} rx={14} fill={BANK} {...ink()} />
    <text x={0} y={16} textAnchor="middle" fill="#FFFFFF" style={{ fontFamily: 'Anton', fontSize: 70, letterSpacing: 10 }}>MAPLE BANK</text>
  </g>
  <g transform="translate(900 250)"><circle r={56} fill="#FFFFFF" {...ink()} /><path transform={`rotate(${f * 3})`} d="M0 0 V-40" stroke={INK} strokeWidth={5} strokeLinecap="round" /><path d="M0 0 H28" stroke={INK} strokeWidth={5} strokeLinecap="round" /></g>
  {/* # rate board */}
  <g transform="translate(-160 1080)">
    <rect x={-120} y={-110} width={240} height={200} rx={12} fill="#2B3440" {...ink()} />
    <text x={0} y={-62} textAnchor="middle" fill="#BFF5EE" style={{ fontFamily: 'Manrope', fontWeight: 800, fontSize: 28 }}>HOME LOANS</text>
    <text x={0} y={20} textAnchor="middle" fill={rateUp > 0 ? '#FF8A8A' : '#FFD447'} style={{ fontFamily: 'Anton', fontSize: 70 }}>{rate}</text>
    {rateUp > 0 && <path d={`M80 ${60 - rateUp * 50} l20 30 h-40Z`} fill="#FF8A8A" />}
  </g>
  {board}
  {/* # floor tiles */}
  <rect x={-400} y={1500} width={2200} height={700} fill="#D8DDE6" {...ink()} />
  {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M${-400 + i * 110} 1500 L${-560 + i * 130} 2200`} stroke="#C2C9D4" strokeWidth={4} />)}
  {[1580, 1690, 1820].map((ly) => <path key={ly} d={`M-400 ${ly} H1800`} stroke="#C2C9D4" strokeWidth={4} />)}
  {/* # loan officer's desk with computer, nameplate, plant */}
  <g transform="translate(560 1500)">
    <rect x={-330} y={-240} width={660} height={240} fill="#8C5E33" {...ink()} />
    <rect x={-350} y={-260} width={700} height={30} fill={C.wood} {...ink()} />
    <rect x={-310} y={-220} width={620} height={200} {...H(0.1)} />
    <g transform="translate(180 -260)"><rect x={-90} y={-150} width={180} height={120} rx={10} fill="#2F3B46" {...ink(3)} /><rect x={-78} y={-138} width={156} height={92} rx={6} fill="#BFF5EE" /><path d="M0 -30 V0 M-40 0 H40" stroke={INK} strokeWidth={8} /></g>
    <g transform="translate(-200 -260)"><rect x={-90} y={-40} width={180} height={40} fill="#F3E9D2" {...ink(3)} /><text x={0} y={-12} textAnchor="middle" fill={INK} style={{ fontFamily: 'Anton', fontSize: 24 }}>LOAN OFFICER</text></g>
    <g transform="translate(-20 -260)"><path d="M-22 0 L-16 -36 H16 L22 0Z" fill={C.brick} {...ink(2)} /><path d="M0 -36 q-24 -30 -8 -56 M0 -36 q24 -40 10 -64" stroke={C.grassD} strokeWidth={7} fill="none" strokeLinecap="round" /></g>
  </g>
  {/* # rope barrier + tall plant */}
  {[1000, 1200].map((px) => <g key={px}><rect x={px - 6} y={1360} width={12} height={140} fill={C.gold} {...ink(2)} /><circle cx={px} cy={1356} r={12} fill={C.gold} {...ink(2)} /></g>)}
  <path d="M1000 1376 Q1100 1430 1200 1376" stroke="#C2523F" strokeWidth={12} fill="none" />
  <g transform="translate(-280 1500)"><path d="M-50 0 L-40 -100 H40 L50 0Z" fill="#E8E2D2" {...ink(3)} />
    {[-60, -20, 20, 60].map((a, i) => <path key={i} d={`M0 -100 Q${a} -220 ${a * 1.8} -300`} stroke={C.grassD} strokeWidth={14} fill="none" strokeLinecap="round" />)}</g>
  {children}
</g>

// ============================================================ small props
export const Cash: React.FC<{ x: number; y: number; s?: number; r?: number; band?: string }> = ({ x, y, s = 1, r = 0, band }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {[3, 2, 1, 0].map((i) => <rect key={i} x={-120 + i * 4} y={-56 - i * 10} width={240} height={112} rx={8} fill={i ? '#86C46B' : C.money} {...ink(4)} />)}
    <rect x={-28} y={-60} width={56} height={112} fill="#F3E9D2" {...ink(3)} />
    {band && <text x={0} y={-4} textAnchor="middle" fill={INK} style={{ fontFamily: 'Anton', fontSize: 18 }} transform="rotate(-90)">{band}</text>}
    <circle cx={-76} cy={-4} r={22} fill="none" stroke={C.moneyD} strokeWidth={4} /><circle cx={76} cy={-4} r={22} fill="none" stroke={C.moneyD} strokeWidth={4} />
  </g>
)
export const Jar: React.FC<{ x: number; y: number; s?: number; label: string; fill?: number }> = ({ x, y, s = 1, label, fill = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-90 -230 H90 V-12 Q90 0 78 0 H-78 Q-90 0 -90 -12Z" fill="#E6F4FB" {...ink()} />
    {fill > 0 && <rect x={-84} y={-6 - 210 * fill} width={168} height={210 * fill} rx={6} fill={C.money} />}
    {fill > 0 && Array.from({ length: Math.round(8 * fill) }, (_, i) => <path key={i} d={`M-70 ${-20 - i * 24} H70`} stroke={C.moneyD} strokeWidth={4} />)}
    <path d="M-70 -210 V-30" stroke="#FFFFFF" strokeWidth={10} opacity={0.7} strokeLinecap="round" />
    <rect x={-100} y={-256} width={200} height={32} rx={8} fill="#B4BFCC" {...ink(4)} />
    <rect x={-74} y={-150} width={148} height={60} rx={8} fill="#FFFFFF" {...ink(4)} />
    <text x={0} y={-108} textAnchor="middle" fill={INK} style={{ fontFamily: 'Anton', fontSize: 34 }}>{label}</text>
  </g>
)
export const Coin: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 36 }) => (
  <g transform={`translate(${x} ${y})`}><circle r={r} fill={C.gold} {...ink(4)} /><circle r={r * 0.7} fill="none" stroke={C.goldD} strokeWidth={4} />
    <text x={0} y={r * 0.32} textAnchor="middle" fill={C.goldD} style={{ fontFamily: 'Anton', fontSize: r * 0.9 }}>$</text></g>
)
export const LoanDoc: React.FC<{ x: number; y: number; s?: number; r?: number; title: string; amount: string; col?: string; torn?: number }> = ({ x, y, s = 1, r = 0, title, amount, col = '#FFFFFF', torn = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {torn > 0 ? [-1, 1].map((sd) => <g key={sd} transform={`translate(${sd * torn * 120} ${torn * 60}) rotate(${sd * torn * 18})`}>
      <path d={sd < 0 ? 'M-170 -230 H6 L-8 -120 L10 0 L-6 120 L8 230 H-170Z' : 'M6 -230 H170 V230 H8 L-6 120 L10 0 L-8 -120Z'} fill={col} {...ink()} />
      <text x={sd * 90} y={-150} textAnchor="middle" fill={INK} style={{ fontFamily: 'Anton', fontSize: 40 }}>{sd < 0 ? title.split(' ')[0] : title.split(' ')[1] ?? ''}</text>
    </g>) : <g>
      <rect x={-170} y={-230} width={340} height={460} rx={8} fill={col} {...ink()} />
      <text x={0} y={-160} textAnchor="middle" fill={INK} style={{ fontFamily: 'Anton', fontSize: 46, letterSpacing: 2 }}>{title}</text>
      {[-110, -84, -58].map((ly, i) => <rect key={ly} x={-130} y={ly} width={i === 2 ? 160 : 260} height={9} rx={4} fill="#D9D6CC" />)}
      <text x={0} y={40} textAnchor="middle" fill={RED} style={{ fontFamily: 'Anton', fontSize: 70 }}>{amount}</text>
      <path d="M30 150 q20 -30 40 0 q20 30 40 -10" stroke="#3E5BB8" strokeWidth={4} fill="none" />
      <rect x={-130} y={156} width={150} height={6} fill="#D9D6CC" />
      <rect x={120} y={-230} width={50} height={460} {...H(0.08)} />
    </g>}
  </g>
)
export const YardSign: React.FC<{ x: number; y: number; k: number; top: string; sub?: string; col?: string }> = ({ x, y, k, top, sub, col = '#FFFFFF' }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-8} y={-260} width={16} height={260} fill={C.wood} {...ink(4)} />
    <rect x={-150} y={-300} width={300} height={sub ? 160 : 110} rx={10} fill={col} {...ink()} />
    <text x={0} y={-238} textAnchor="middle" fill={INK} style={{ fontFamily: 'Anton', fontSize: 52, letterSpacing: 2 }}>{top}</text>
    {sub && <text x={0} y={-168} textAnchor="middle" fill={RED} style={{ fontFamily: 'Anton', fontSize: 56 }}>{sub}</text>}
  </g>
)
export const Hammer: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-12} y={-40} width={24} height={150} rx={10} fill={C.wood} {...ink(4)} />
    <path d="M-70 -80 H50 Q70 -80 70 -60 V-40 H-70Z" fill={C.grey} {...ink(4)} />
  </g>
)
export const Roller: React.FC<{ x: number; y: number; s?: number; r?: number; col?: string }> = ({ x, y, s = 1, r = 0, col = HOUSE_COLS[0] }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-70} y={-150} width={140} height={46} rx={20} fill={col} {...ink(4)} />
    <path d="M0 -104 V40" stroke={INK} strokeWidth={10} strokeLinecap="round" />
    <rect x={-12} y={0} width={24} height={70} rx={10} fill={RED} {...ink(3)} />
  </g>
)
export const Ladder: React.FC<{ x: number; y: number; h: number }> = ({ x, y, h }) => (
  <g transform={`translate(${x} ${y}) rotate(-12)`}>
    <path d={`M-40 0 V${-h} M40 0 V${-h}`} stroke={C.woodD} strokeWidth={12} strokeLinecap="round" />
    {Array.from({ length: Math.floor(h / 60) }, (_, i) => <path key={i} d={`M-40 ${-40 - i * 60} H40`} stroke={C.woodD} strokeWidth={9} />)}
  </g>
)
export const MovingTruck: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={300} ry={16} fill="#00000022" />
    <rect x={-300} y={-320} width={400} height={270} rx={10} fill="#FFFFFF" {...ink()} />
    <text x={-100} y={-170} textAnchor="middle" fill={BANK} style={{ fontFamily: 'Anton', fontSize: 56 }}>MOVING</text>
    <rect x={-300} y={-120} width={400} height={70} {...H(0.12)} />
    <path d="M100 -220 H200 Q230 -220 246 -190 L290 -120 V-50 H100Z" fill={C.gold} {...ink()} />
    <path d="M120 -200 H196 L236 -130 H120Z" fill={C.glass} {...ink(3)} />
    {[-200, 200].map((wx) => <g key={wx} transform={`translate(${wx} -40)`}><circle r={46} fill="#24262B" {...ink(3)} /><circle r={20} fill="#C9CFD6" {...ink(2)} /></g>)}
  </g>
)
export const Box: React.FC<{ x: number; y: number; s?: number; label?: string }> = ({ x, y, s = 1, label }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-60} y={-90} width={120} height={90} fill={C.sand} {...ink(3)} />
    <path d="M-60 -90 H60 M0 -90 V-60" stroke={INK} strokeWidth={3} />
    <rect x={-60} y={-60} width={120} height={8} fill="#C8B78E" />
    {label && <text x={0} y={-22} textAnchor="middle" fill={INK} style={{ fontFamily: 'Anton', fontSize: 22 }}>{label}</text>}
  </g>
)
export const Snow: React.FC<{ f: number; k: number }> = ({ f, k }) => k <= 0 ? null : <g opacity={k}>
  {Array.from({ length: 34 }, (_, i) => { const t = ((f * 1.6 + i * 53) % 900) / 900
    return <circle key={i} cx={hash(i) * 1400 - 160 + Math.sin(f / 15 + i) * 30} cy={300 + t * 1700} r={7 + hash(i + 3) * 8} fill="#FFFFFF" stroke={INK} strokeWidth={2} /> })}
</g>
export { lerp, Tree, Calendar }
