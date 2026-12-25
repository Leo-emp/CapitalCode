// ============================================================
// INK SHORT — "The Parking Lot Cheat Code" (owner 2026-12-11, ref5 style, our usual cast).
// Job: temp/jobs/20261211-2337_parking-lot-cheat-code. Voice: Azure Andrew HD, natural pace, −13 LUFS.
// Every shot is cued to the frame its words are spoken (at(i) = word i). Picture changes at least
// every ~1 s (cut or camera step), numbers slam in red, hero is NOT in every shot, opener is wide.
// ============================================================
import React from 'react'
import DATA from './data.json'
import { makeInkReel, Cam, type InkShot } from '../Reel'
import { INK, C, RED, ink, Slam, Pill, Stamp, Burst, Sparkles, SpeedLines, Mark, NoSign, popS, slamS, shake, keyed, prog, lerp, clamp01, hash } from '../kit'
import { poseAt, walkPose, POSES, type Face } from '../you'
// # owner 2026-12-12: our exact usual cast (HD rig) instead of the ink redraws
import { Actor } from '../cast'
import { Sky, Hills, Ground, GROUND, Tree, House, PassingCar, Cloud } from '../props'
import { Phone, AppRow, PhoneHand, Confetti, MoneyRain, IsoGrid, Bunting, PostSign } from '../devices'

const W = DATA.words
const at = (i: number) => Math.round(W[i].s * 30)
export const PARKING_FRAMES = DATA.frames
const FEET = 1585
const NIGHT = '#1D2A55'
const HERO_SKIN = '#2B4470', HERO_SLEEVE = '#2AA8F2'
const CAR_COLS = ['#E5333B', '#5E8BEA', '#F2B33D', '#7FC8A9', '#F29AC2', '#FFFFFF', '#9AA5B2', '#FF8A4C']

// ============================================================ set pieces drawn for this video
// # glass office towers behind the lot (window lights come on at night)
const Towers: React.FC<{ x: number; base: number; night?: number }> = ({ x, base, night = 0 }) => (
  <g transform={`translate(${x} 0)`}>
    {([[0, 210, 860, '#9CCBE0'], [190, 170, 1040, '#B2C5D3'], [350, 240, 780, '#8FB8D6'], [570, 190, 980, '#A9C7DA'], [740, 230, 820, '#9CCBE0'], [950, 180, 920, '#B2C5D3']] as [number, number, number, string][]).map(([tx, w, h, col], i) =>
      <g key={i}>
        <rect x={tx} y={base - h} width={w} height={h} fill={col} {...ink()} />
        <rect x={tx + w * 0.62} y={base - h} width={w * 0.38} height={h} fill="url(#ht)" opacity={0.12} />
        {Array.from({ length: Math.floor(h / 70) }, (_, r) => Array.from({ length: Math.floor((w - 30) / 44) }, (_, c) =>
          <rect key={`${r}-${c}`} x={tx + 22 + c * 44} y={base - h + 30 + r * 70} width={26} height={40} rx={3}
            fill={night > 0.3 && hash(i * 97 + r * 13 + c) > 0.45 ? '#FFE08A' : '#E6F4FB'} opacity={0.9} />))}
        <rect x={tx - 6} y={base - h - 16} width={w + 12} height={18} fill="#6E8098" {...ink(4)} />
      </g>)}
  </g>
)
// # the gravel lot, front view: tan strip with speckles; `paint` 0..1 = how many bay lines are painted
const LotFront: React.FC<{ x1: number; x2: number; paint?: number }> = ({ x1, x2, paint = 1 }) => {
  const n = Math.round((x2 - x1) / 105)
  return <g>
    <path d={`M${x1 + 40} ${GROUND.grass + 40} H${x2 - 40} L${x2} ${GROUND.walk} H${x1}Z`} fill="#CDBB98" {...ink()} />
    {Array.from({ length: 70 }, (_, i) => <circle key={i} cx={x1 + 30 + hash(i) * (x2 - x1 - 60)} cy={GROUND.grass + 60 + hash(i + 40) * 270} r={3 + hash(i + 7) * 4} fill="#A99674" />)}
    {Array.from({ length: n + 1 }, (_, i) => i / n <= paint ? <g key={i}>
      <path d={`M${x1 + 30 + i * 105} ${GROUND.walk - 14} L${x1 + 50 + i * 105} ${GROUND.grass + 220}`} stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" />
      <path d={`M${x1 + 60 + i * 105} ${GROUND.grass + 180} L${x1 + 70 + i * 105} ${GROUND.grass + 60}`} stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" />
    </g> : null)}
    <path d={`M${x1 + 40} ${GROUND.grass + 200} H${x2 - 40}`} stroke="#FFFFFF" strokeWidth={4} opacity={paint >= 1 ? 0.8 : 0} />
  </g>
}
// # cars parked in the lot: back row small, front row bigger (count = how many have arrived)
const LotCars: React.FC<{ x1: number; count: number; f?: number; zzz?: boolean }> = ({ x1, count, f = 0, zzz = false }) => <g>
  {Array.from({ length: Math.min(count, 8) }, (_, i) => <PassingCar key={`b${i}`} x={x1 + 110 + i * 105} y={GROUND.grass + 190} col={CAR_COLS[(i + 3) % 8]} s={0.42} />)}
  {Array.from({ length: Math.max(0, Math.min(count - 8, 6)) }, (_, i) => <PassingCar key={`f${i}`} x={x1 + 120 + i * 138} y={GROUND.walk - 20} col={CAR_COLS[i % 8]} s={0.56} />)}
  {zzz && Array.from({ length: 5 }, (_, i) => { const t = ((f + i * 17) % 60) / 60
    return <text key={i} x={x1 + 140 + i * 160 + t * 30} y={GROUND.grass + 120 - t * 90} opacity={1 - t} fill="#FFFFFF" stroke={INK} strokeWidth={3} style={{ fontFamily: 'Anton', fontSize: 40 + t * 16 }}>Z</text> })}
</g>
// # the pay machine: grey post box, screen, card slot, blue "P" sign
const PayMachine: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-48} y={-210} width={96} height={210} rx={10} fill="#6E7F91" {...ink()} />
    <rect x={-34} y={-190} width={68} height={50} rx={6} fill="#BFF5EE" {...ink(4)} />
    <rect x={-20} y={-120} width={40} height={8} rx={4} fill={INK} />
    {[0, 1, 2].map((i) => <circle key={i} cx={-20 + i * 20} cy={-90} r={7} fill="#F2F1EC" {...ink(3)} />)}
    <rect x={18} y={-210} width={30} height={210} fill="url(#ht)" opacity={0.2} />
    <rect x={-6} y={-290} width={12} height={80} fill={C.grey} {...ink(4)} />
    <circle cx={0} cy={-320} r={40} fill="#2F6FD6" {...ink()} />
    <text x={0} y={-300} textAnchor="middle" fill="#FFFFFF" style={{ fontFamily: 'Anton', fontSize: 56 }}>P</text>
  </g>
)
// # the stadium: a bowl with stripes, light towers (beams at night) and a concert banner
const Stadium: React.FC<{ x: number; base: number; f: number; night?: number; concert?: number }> = ({ x, base, f, night = 0, concert = 0 }) => (
  <g transform={`translate(${x} 0)`}>
    {[-40, 640].map((lx, i) => <g key={i}>
      {night > 0.2 && <path d={`M${lx} ${base - 640} L${lx - 260 + i * 520} ${base - 1200} L${lx + 60 - i * 120 + (i ? -200 : 200)} ${base - 1200}Z`} fill="#FFF3B5" opacity={0.35 * night} />}
      <rect x={lx - 8} y={base - 640} width={16} height={640} fill={C.greyD} {...ink(4)} />
      <rect x={lx - 50} y={base - 690} width={100} height={56} rx={6} fill={night > 0.2 ? '#FFF3B5' : '#E6E3D8'} {...ink(4)} />
    </g>)}
    <path d={`M0 ${base} L40 ${base - 360} Q300 ${base - 440} 600 ${base - 360} L640 ${base}Z`} fill="#D9D4C6" {...ink()} />
    {[0, 1, 2, 3].map((r) => <path key={r} d={`M${18 + r * 6} ${base - 80 - r * 70} Q300 ${base - 150 - r * 74} ${622 - r * 6} ${base - 80 - r * 70}`} fill="none" stroke={r % 2 ? RED : '#5E8BEA'} strokeWidth={14} />)}
    <path d={`M40 ${base - 360} Q300 ${base - 440} 600 ${base - 360} Q300 ${base - 400} 40 ${base - 360}Z`} fill="#8FD06E" {...ink(4)} />
    <rect x={460} y={base - 300} width={180} height={300} fill="url(#ht)" opacity={0.14} />
    {/* # concert banner + floating music notes */}
    {concert > 0 && <g transform={`translate(320 ${base - 210}) scale(${concert})`}>
      <rect x={-190} y={-60} width={380} height={110} rx={12} fill={INK} />
      <text x={0} y={18} textAnchor="middle" fill="#FFD447" style={{ fontFamily: 'Anton', fontSize: 70, letterSpacing: 4 }}>CONCERT</text>
    </g>}
    {concert > 0 && Array.from({ length: 6 }, (_, i) => { const t = ((f + i * 11) % 66) / 66
      return <text key={i} x={120 + i * 85 + Math.sin(t * 6 + i) * 20} y={base - 470 - t * 260} opacity={1 - t} fill={[RED, '#FFD447', '#5E8BEA'][i % 3]} stroke={INK} strokeWidth={3} style={{ fontSize: 70, fontFamily: 'Manrope', fontWeight: 700 }}>♪</text> })}
  </g>
)
// # downtown world (2500 wide): towers + lot on the left, stadium down the street on the right
const Downtown: React.FC<{ f: number; night?: number; paint?: number; cars?: number; concert?: number; zzz?: boolean; traffic?: boolean }> = ({ f, night = 0, paint = 1, cars = 0, concert = 0, zzz = false, traffic = true }) => <g>
  <Sky w={2500} h={1300} f={f} night={night} sunX={1500} sunY={500 + night * 1100} />
  <Towers x={60} base={GROUND.grass + 30} night={night} />
  <Stadium x={1700} base={GROUND.grass + 40} f={f} night={night} concert={concert} />
  <Ground w={2500} f={f} cars={traffic} />
  <LotFront x1={120} x2={1080} paint={paint} />
  <LotCars x1={120} count={cars} f={f} zzz={zzz} />
  <Tree x={1250} y={GROUND.walk + 4} s={0.9} f={f} />
  {night > 0 && <rect x={-300} y={0} width={3200} height={2400} fill={NIGHT} opacity={0.32 * night} />}
</g>
// # bedroom at night: wall, window + moon, bed (blanket hides the legs), nightstand with phone + clock
const Bedroom: React.FC<{ f: number; ring: number; children?: React.ReactNode }> = ({ f, ring, children }) => {
  const sh = ring > 0 ? Math.sin(f * 2.6) * 6 : 0
  return <g>
    <rect x={-300} y={0} width={1700} height={2200} fill="#33457A" />
    <rect x={-300} y={0} width={1700} height={2200} fill="url(#ht)" opacity={0.08} />
    <rect x={-300} y={1500} width={1700} height={700} fill="#5A4A3F" {...ink()} />
    {/* # window with moon + stars */}
    <rect x={90} y={640} width={300} height={360} rx={10} fill="#1B2547" {...ink()} />
    <circle cx={290} cy={730} r={50} fill="#FFF3B5" {...ink(4)} /><circle cx={310} cy={715} r={44} fill="#1B2547" />
    {[[150, 700], [200, 820], [330, 900], [160, 940]].map(([sx, sy], i) => <circle key={i} cx={sx} cy={sy} r={5} fill="#FFFFFF" opacity={0.5 + 0.5 * Math.sin(f / 7 + i)} />)}
    <path d="M240 640 V1000 M90 820 H390" stroke={INK} strokeWidth={8} />
    {/* # headboard behind the sleeper */}
    <rect x={180} y={930} width={560} height={360} rx={40} fill="#B9844F" {...ink()} />
    {children}
    {/* # blanket + pillow edge in front */}
    <path d="M140 1240 Q460 1200 780 1240 L800 1540 H120Z" fill="#E8D6B0" {...ink()} />
    <path d="M160 1300 Q460 1270 770 1300" stroke="#C9B48A" strokeWidth={8} fill="none" />
    <rect x={120} y={1440} width={680} height={100} fill="url(#ht)" opacity={0.15} />
    {/* # nightstand + phone + clock */}
    <rect x={820} y={1200} width={230} height={330} rx={10} fill="#8C5E33" {...ink()} />
    <rect x={840} y={1300} width={190} height={14} fill={INK} opacity={0.3} />
    <g transform={`translate(${880 + sh} 1200)`}>
      <rect x={-32} y={-120} width={64} height={120} rx={12} fill={ring > 0 ? '#BFF5EE' : '#23262E'} {...ink(4)} />
      {ring > 0 && <text x={0} y={-60} textAnchor="middle" fill={INK} style={{ fontFamily: 'Manrope', fontWeight: 700, fontSize: 14 }}>TENANT</text>}
      {ring > 0 && [1, 2].map((r) => <path key={r} d={`M${-40 - r * 16} -100 Q${-56 - r * 16} -60 ${-40 - r * 16} -20 M${40 + r * 16} -100 Q${56 + r * 16} -60 ${40 + r * 16} -20`} fill="none" stroke="#FFD447" strokeWidth={6} strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(f * 1.3 + r)} />)}
    </g>
    <g transform="translate(990 1200)">
      <rect x={-50} y={-70} width={100} height={70} rx={10} fill="#23262E" {...ink(4)} />
      <text x={0} y={-20} textAnchor="middle" fill={RED} style={{ fontFamily: 'Anton', fontSize: 42 }}>2:00</text>
    </g>
  </g>
}
// # a row of houses (the "real estate" opener)
const HouseRow: React.FC<{ f: number; pop: number }> = ({ f, pop }) => <g>
  <House x={210} y={GROUND.walk} col="#F2C9A0" s={0.95} />
  <g transform={`translate(560 ${GROUND.walk}) scale(${pop}) translate(-560 ${-GROUND.walk})`}><House x={560} y={GROUND.walk} col="#BFD9F2" s={1.12} /></g>
  <House x={900} y={GROUND.walk} col="#F5E3A6" s={0.95} />
  <Tree x={-20} y={GROUND.walk + 4} s={0.9} f={f} />
</g>
// # little icons for the "no building / no plumbing" beat
const IconHouse: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-60} y={-60} width={120} height={100} fill="#F2C9A0" {...ink()} /><path d="M-80 -56 L0 -120 L80 -56Z" fill={RED} {...ink()} />
    <rect x={-16} y={-10} width={32} height={50} fill={C.wood} {...ink(4)} />
  </g>
)
const IconPipe: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-90 -60 H20 Q50 -60 50 -30 V40" fill="none" stroke={INK} strokeWidth={42} strokeLinecap="round" />
    <path d="M-90 -60 H20 Q50 -60 50 -30 V40" fill="none" stroke="#B9C6D3" strokeWidth={30} strokeLinecap="round" />
    <path d={`M50 ${60 + (f % 20) * 3} q-10 14 0 22 q10 -8 0 -22Z`} fill="#5E8BEA" stroke={INK} strokeWidth={3} />
  </g>
)
// # gravel pile + paint can
const Gravel: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-110 0 Q-60 -110 0 -120 Q70 -110 110 0Z" fill="#B7A47F" {...ink()} />
    {Array.from({ length: 22 }, (_, i) => <circle key={i} cx={-80 + hash(i) * 160} cy={-10 - hash(i + 5) * 90} r={6} fill="#8E7D5E" />)}
  </g>
)
const PaintCan: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-60} y={-130} width={120} height={130} rx={10} fill="#E6E3D8" {...ink()} />
    <path d="M-60 -130 H60 V-96 Q30 -70 10 -100 Q-10 -60 -30 -98 Q-46 -80 -60 -96Z" fill="#FFFFFF" {...ink(4)} />
    <rect x={-40} y={-70} width={80} height={40} fill={RED} />
    <path d="M-60 -130 Q0 -200 60 -130" fill="none" stroke={INK} strokeWidth={5} />
  </g>
)
// # top-down map of the block (scale-up beat): road, towers, three lots
const MapLot: React.FC<{ x: number; y: number; w: number; h: number; k: number; cars: number; seed: number }> = ({ x, y, w, h, k, cars, seed }) => k <= 0 ? null : (
  <g transform={`translate(${x + w / 2} ${y + h / 2}) scale(${k}) translate(${-(x + w / 2)} ${-(y + h / 2)})`}>
    <rect x={x} y={y} width={w} height={h} rx={8} fill="#CDBB98" {...ink()} />
    {Array.from({ length: 2 }, (_, r) => Array.from({ length: 6 }, (_, c) => {
      const bx = x + 20 + c * ((w - 40) / 6), by = y + 20 + r * (h / 2), bw = (w - 40) / 6
      return <g key={`${r}${c}`}>
        <path d={`M${bx} ${by} V${by + h / 2 - 40} M${bx + bw} ${by} V${by + h / 2 - 40}`} stroke="#FFFFFF" strokeWidth={4} />
        {r * 6 + c < cars && <g><rect x={bx + 10} y={by + 12} width={bw - 20} height={h / 2 - 66} rx={14} fill={CAR_COLS[(r * 6 + c + seed) % 8]} {...ink(4)} />
          <rect x={bx + 18} y={by + 26} width={bw - 36} height={22} rx={6} fill={C.glass} /></g>}
      </g>
    }))}
  </g>
)

// ============================================================ the shots
const talking = (f: number, a: number, b: number) => (f >= at(a) && f < at(b) + 6 ? 1 : 0)
void talking

// s1 a — wide street of houses: "You want to own real estate"
const S1a: InkShot = ({ f }) => (
  <Cam x={540} y={keyed(f, [[0, 1170], [43, 1150]])} z={keyed(f, [[0, 0.98], [43, 1.04]])}>
    <Sky w={1080} h={1300} f={f} sunX={880} sunY={560} />
    <Hills w={1080} y={1120} />
    <Ground w={1080} f={f} cars />
    <HouseRow f={f} pop={popS(f, at(4))} />
    <Sparkles x={560} y={980} f={f} at={at(4)} spread={200} n={5} />
    <Actor look="hero" pose={poseAt(f, [[0, 'idle'], [at(3), 'present']])} face="smile" x={300} y={FEET} s={0.9} f={f} seed={1} lookDir={1} />
  </Cam>
)
// s1 b — 2 a.m., the tenant calls: hero asleep → phone rings → shock; push to the clock on "two"
const S1b: InkShot = ({ f }) => {
  const ring = f >= at(11) ? 1 : 0
  const face: Face = f < at(11) + 4 ? 'sleep' : 'shock'
  return <Cam x={keyed(f, [[at(6), 520], [at(14), 560], [at(15), 860]])} y={keyed(f, [[at(6), 1150], [at(15), 1120]])} z={keyed(f, [[at(6), 1.0], [at(14), 1.06], [at(15), 1.5]], (t) => t)} sx={shake(f, at(11), 8).x} sy={shake(f, at(11), 8).y}>
    <Bedroom f={f} ring={ring}>
      <Actor look="hero" pose={poseAt(f, [[0, 'relax'], [at(11) + 4, 'shock']])} face={face} x={460} y={1500} s={1} f={f} seed={2} />
      {f < at(11) && Array.from({ length: 3 }, (_, i) => { const t = ((f + i * 14) % 42) / 42
        return <text key={i} x={560 + t * 60} y={880 - t * 120} opacity={1 - t} fill="#FFFFFF" style={{ fontFamily: 'Anton', fontSize: 50 + t * 20 }}>Z</text> })}
    </Bedroom>
    <Mark x={600} y={800} k={popS(f, at(11) + 4)} />
  </Cam>
}
// s2 — a house in cutaway: heater smokes, pipe leaks, tenant rings at night
const S2: InkShot = ({ f }) => {
  const cx = keyed(f, [[at(19), 800], [at(21), 800], [at(21) + 7, 330], [at(23), 330], [at(23) + 7, 820], [at(25), 820], [at(25) + 7, 1240]])
  const z = keyed(f, [[at(19), 0.82], [at(21), 0.86], [at(21) + 7, 1.3], [at(25), 1.3], [at(25) + 7, 1.2]])
  const smoke = f >= at(21), leak = f >= at(23), call = f >= at(25)
  return <Cam x={cx} y={1150} z={z}>
    <rect x={-400} y={0} width={2400} height={2200} fill="#33457A" />
    {/* # roof + walls (cutaway) */}
    <path d="M60 760 L800 360 L1540 760Z" fill="#C47A63" {...ink()} />
    <rect x={100} y={760} width={1400} height={800} fill="#F3E9D2" {...ink()} />
    <path d="M800 760 V1560" stroke={INK} strokeWidth={8} />
    <rect x={100} y={1500} width={1400} height={60} fill={C.wood} {...ink()} />
    <rect x={-400} y={1560} width={2400} height={700} fill="#EEEBE0" />
    {/* # heater (radiator) with black smoke + a spark */}
    <g transform="translate(330 1500)">
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-120 + i * 40} y={-200} width={34} height={200} rx={14} fill="#E6E3D8" {...ink(4)} />)}
      {smoke && Array.from({ length: 5 }, (_, i) => { const t = ((f - at(21) + i * 9) % 45) / 45
        return <circle key={i} cx={Math.sin(t * 5 + i) * 30} cy={-220 - t * 260} r={30 + t * 40} fill="#4A4A50" opacity={0.75 * (1 - t)} {...ink(3)} /> })}
      {smoke && <Burst x={110} y={-250} w={120} text="!" k={popS(f, at(21))} size={60} />}
    </g>
    {/* # pipe along the ceiling, leaking into a puddle */}
    <path d="M800 840 H1480" stroke={INK} strokeWidth={46} /><path d="M800 840 H1480" stroke="#B9C6D3" strokeWidth={34} />
    <path d="M100 840 H800" stroke={INK} strokeWidth={46} /><path d="M100 840 H800" stroke="#B9C6D3" strokeWidth={34} />
    {leak && <g>
      {Array.from({ length: 4 }, (_, i) => { const t = ((f - at(23) + i * 6) % 24) / 24
        return <path key={i} d={`M820 ${880 + t * 600} q-14 20 0 32 q14 -12 0 -32Z`} fill="#5E8BEA" stroke={INK} strokeWidth={3} /> })}
      <ellipse cx={820} cy={1496} rx={40 + clamp01((f - at(23)) / 40) * 120} ry={16} fill="#8FB7E8" {...ink(4)} />
      <Sparkles x={820} y={900} f={f} at={at(23)} spread={60} n={3} />
    </g>}
    {/* # the tenant, calling, upset */}
    <Actor look="roomie" pose={call ? POSES.holdUp : POSES.idle} face={call ? 'worried' : 'neutral'} x={1240} y={1500} s={0.95} f={f} seed={3} talk={call ? 1 : 0}
      held={call ? (h) => <g transform={`translate(${h.r[0]} ${h.r[1] - 30})`}><rect x={-26} y={-50} width={52} height={96} rx={10} fill="#23262E" {...ink(4)} /><rect x={-18} y={-40} width={36} height={70} rx={4} fill="#BFF5EE" /></g> : undefined} />
    {call && <Mark x={1360} y={880} k={popS(f, at(25))} ch="!" />}
  </Cam>
}
// s3 — "So you do something boring": dull grey street, shrug, BORING stamp
const S3: InkShot = ({ f }) => (
  <Cam x={540} y={1150} z={keyed(f, [[at(34), 1.02], [at(38), 1.1]])}>
    <Sky w={1080} h={1300} f={f} sunX={900} sunY={520} />
    <Ground w={1080} f={f} />
    <rect x={-200} y={0} width={1480} height={2200} fill="#9AA0A6" opacity={0.45} />
    <Actor look="hero" pose={poseAt(f, [[0, 'idle'], [at(36), 'shrug']])} face={f >= at(38) ? 'smug' : 'neutral'} x={540} y={FEET} s={1} f={f} seed={4} />
    <Stamp x={800} y={860} text="BORING" k={popS(f, at(38))} r={-8} size={92} col="#6B6A64" />
  </Cam>
)
// s4 — downtown: walk onto the empty lot, SOLD; tilt to the office towers
const S4: InkShot = ({ f }) => {
  const hx = keyed(f, [[at(39), -100], [at(42), 520]])
  const walking = f < at(42)
  return <Cam x={keyed(f, [[at(39), 600], [at(45), 600], [at(49), 640]])} y={keyed(f, [[at(39), 1180], [at(45), 1180], [at(49), 980]])} z={keyed(f, [[at(39), 0.9], [at(45), 0.92], [at(49), 0.86]])}>
    <Downtown f={f} paint={0} />
    <PostSign x={880} y={1460} k={popS(f, at(43))} lines={['SOLD']} w={260} />
    <Sparkles x={880} y={1000} f={f} at={at(43)} spread={150} />
    <Actor look="hero" pose={walking ? walkPose(f) : poseAt(f, [[at(42), 'idle'], [at(43), 'cheer']])} face={walking ? 'smile' : 'grin'} x={hx} y={FEET} s={0.85} f={f} seed={5} />
    {walking && <SpeedLines x={hx - 140} y={1250} h={260} o={1} f={f} />}
  </Cam>
}
// s5 — "No building. No plumbing. Just gravel and paint." — stepped zooms on the bare lot
const S5: InkShot = ({ f }) => {
  const z = keyed(f, [[at(51), 1.0], [at(51) + 5, 1.12], [at(53), 1.12], [at(53) + 5, 1.24], [at(55), 1.24], [at(55) + 6, 1.1]], (t) => easeStep(t))
  return <Cam x={600} y={1260} z={z}>
    <Downtown f={f} paint={0} traffic={false} />
    <g opacity={1 - clamp01((f - at(55)) / 6)}>
    <IconHouse x={360} y={1100} s={popS(f, at(51))} />
    <NoSign x={360} y={1060} r={120} k={popS(f, at(52))} />
    <IconPipe x={820} y={1080} s={popS(f, at(53))} f={f} />
    <NoSign x={810} y={1060} r={120} k={popS(f, at(54))} />
    </g>
    {f >= at(55) && <rect x={-300} y={0} width={3000} height={1200} fill="#F4F2EA" opacity={0} />}
    <Gravel x={430} y={1420} s={popS(f, at(56))} />
    <PaintCan x={780} y={1440} s={popS(f, at(58))} />
  </Cam>
}
const easeStep = (t: number) => 1 - (1 - clamp01(t)) ** 4
// # isometric lot used by s6 and s13 (bays painted / cars arriving)
const ISO = { x: 70, y: 1470, cols: 8, rows: 5, dx: 112, dy: 92, skew: 34 }
const IsoLot: React.FC<{ f: number; night?: number; paintAt: number; carAt?: number; carEvery?: number }> = ({ f, night = 0, paintAt, carAt, carEvery = 1 }) => {
  const { x, y, cols, rows, dx, dy, skew } = ISO
  const x0 = x - 70, x1 = x + cols * dx - 50, top = y - rows * dy
  return <g>
    <rect x={-300} y={0} width={1700} height={2200} fill={C.grass} />
    {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={hash(i) * 1080} cy={500 + hash(i + 2) * 1300} r={20} fill={C.grass2} />)}
    <path d={`M${x0} ${y + 40} H${x1} L${x1 + rows * skew} ${top - 10} H${x0 + rows * skew} Z`} fill="#CDBB98" {...ink()} />
    {Array.from({ length: 60 }, (_, i) => <circle key={i} cx={x0 + 40 + hash(i + 9) * (x1 - x0)} cy={top + hash(i + 31) * (y - top + 30)} r={4} fill="#A99674" />)}
    <path d={`M${x0} ${y + 40} H${x1} V${y + 70} H${x0}Z`} fill="#A99674" {...ink(4)} />
    <IsoGrid {...{ x, y, cols, rows, dx, dy, skew }} count={40} f={f} at={paintAt} every={1} cell={(i, ux, uy) =>
      <path d={`M${ux - 52} ${uy + 26} L${ux - 52 + skew * 0.6} ${uy - dy * 0.6 + 26}`} stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" />} />
    {carAt !== undefined && <IsoGrid {...{ x, y, cols, rows, dx, dy, skew }} count={40} f={f} at={carAt} every={carEvery} cell={(i, ux, uy) =>
      <g transform={`translate(${ux + 20} ${uy - 18}) skewX(-20)`}>
        <ellipse cx={4} cy={30} rx={40} ry={10} fill={INK} opacity={0.2} />
        <rect x={-34} y={-30} width={68} height={60} rx={16} fill={CAR_COLS[i % 8]} {...ink(4)} />
        <rect x={-24} y={-20} width={48} height={22} rx={6} fill={C.glass} stroke={INK} strokeWidth={3} />
        {night > 0 && <circle cx={0} cy={36} r={8} fill="#FFF3B5" />}
      </g>} />}
    {night > 0 && <rect x={-300} y={0} width={1700} height={2200} fill={NIGHT} opacity={0.4 * night} />}
  </g>
}
// s6 — 40 bays painted in a sweep, one pay machine pops up
const S6: InkShot = ({ f }) => (
  <Cam x={keyed(f, [[at(59), 600], [at(67), 600], [at(68), 330]])} y={keyed(f, [[at(59), 1290], [at(67), 1300], [at(68), 1290]])} z={keyed(f, [[at(59), 1.2], [at(66), 1.26], [at(68), 1.5]])}>
    <IsoLot f={f} paintAt={at(60)} />
    <Slam x={600} y={1020} text="40" k={f < at(67) ? slamS(f, at(61)) : 1 - clamp01((f - at(67)) / 5)} size={200} />
    <Pill x={600} y={1110} text="SPACES" k={f < at(67) ? popS(f, at(62)) : 0} cal={false} />
    <PayMachine x={190} y={1500} s={0.9 * popS(f, at(68))} />
    <Sparkles x={190} y={1150} f={f} at={at(68)} spread={110} />
    <Actor look="hero" pose={poseAt(f, [[0, 'idle'], [at(68), 'thumbs']])} face="grin" x={420} y={1590} s={0.62 * popS(f, at(65))} f={f} seed={6} />
  </Cam>
)
// s7 — office workers park and walk to the towers; $150 a month
const S7: InkShot = ({ f }) => {
  const a0 = at(70)
  const bays = [340, 620, 900]
  return <Cam x={keyed(f, [[a0, 640], [at(80), 640], [at(81), 600]])} y={keyed(f, [[a0, 1170], [at(81), 1150]])} z={keyed(f, [[a0, 0.92], [at(80), 0.96], [at(81), 1.02]])}>
    <Downtown f={f} paint={1} traffic={false} />
    {bays.map((bx, i) => <PassingCar key={i} x={keyed(f, [[a0 + i * 8, 1500], [a0 + i * 8 + 22, bx]], easeStep)} y={GROUND.walk - 20} col={CAR_COLS[i * 2]} s={0.62} />)}
    {(['buyer', 'worker', 'guest2'] as const).map((lk, i) => {
      const t0 = at(72) + i * 6
      if (f < t0) return null
      return <Actor key={lk} look={lk} pose={f < at(78) ? walkPose(f + i * 5) : POSES.cash} face={f < at(78) ? 'neutral' : 'smile'} x={keyed(f, [[t0, bays[i]], [at(78), bays[i] - 120]])} y={FEET} s={0.68} f={f} seed={10 + i} flip />
    })}
    <Actor look="hero" pose={poseAt(f, [[0, 'idle'], [at(77), 'holdUp']])} face="grin" x={keyed(f, [[at(76), 1400], [at(78), 1060]])} y={FEET} s={0.8} f={f} seed={7} />
    <MoneyRain f={f} at={at(78)} x={1060} w={260} top={760} bottom={1300} n={8} s={0.55} />
    <Slam x={680} y={840} text="$150" k={slamS(f, at(81))} size={190} />
    <Pill x={680} y={930} text="A MONTH" k={popS(f, at(86))} />
  </Cam>
}
// s8 a — POV phone: the lot app adds it up → $6,000 a month
const S8a: InkShot = ({ f }) => (
  <Cam x={540} y={1100} z={keyed(f, [[at(90), 1.0], [at(95), 1.08]])}>
    <g opacity={0.9}><Downtown f={f} cars={14} traffic={false} /></g>
    <rect x={-300} y={0} width={2000} height={2200} fill="#F4F2EA" opacity={0.25} />
    <PhoneHand x={540} y={1060} sleeve={HERO_SLEEVE} skin={HERO_SKIN} />
      <Phone x={540} y={1250} s={1.4} title="My Lot">
      <AppRow y={-150} label="Spaces" value="40" k={1} />
      <AppRow y={-70} label="Per spot" value="$150" k={1} />
      <AppRow y={10} label="Monthly" value="$6,000" k={popS(f, at(91))} col={RED} />
      <AppRow y={90} label="Repairs" value="$0" k={popS(f, at(97))} col="#3E9A55" />
    </Phone>
    <Slam x={540} y={790} text="$6,000" k={slamS(f, at(91))} size={170} />
  </Cam>
)
// s8 b — "with nothing to fix": hero lounging in a camp chair by the full lot, toolbox untouched
const S8b: InkShot = ({ f }) => (
  <Cam x={600} y={1170} z={keyed(f, [[at(96), 1.06], [at(100), 1.0]])}>
    <Downtown f={f} cars={14} />
    <g transform="translate(560 1600)">
      <path d="M-120 -230 L-100 0 M120 -230 L100 0 M-110 -120 H110" stroke={INK} strokeWidth={10} />
      <path d="M-120 -330 H120 V-200 H-120Z" fill="#3E9A55" {...ink()} />
    </g>
    <Actor look="hero" pose={POSES.relax} face="cool" x={560} y={FEET} s={0.9} f={f} seed={8} />
    <g transform="translate(860 1560)">
      <rect x={-80} y={-70} width={160} height={70} rx={8} fill={RED} {...ink()} /><path d="M-30 -70 V-96 H30 V-70" fill="none" stroke={INK} strokeWidth={8} />
      {[0, 1].map((i) => <path key={i} d={`M${-70 + i * 100} -110 q20 -30 40 0`} stroke="#E6E3D8" strokeWidth={3} fill="none" opacity={0.8} />)}
    </g>
    <NoSign x={860} y={1520} r={110} k={popS(f, at(97))} />
  </Cam>
)
// s9 — FRIDAY calendar, then pan down the street to the stadium as night falls; concert
const S9: InkShot = ({ f }) => {
  const night = clamp01((f - at(103)) / 40)
  return <Cam x={keyed(f, [[at(100), 600], [at(103), 600], [at(104) + 10, 2020]])} y={keyed(f, [[at(100), 1160], [at(104), 1160], [at(110), 1080]])} z={keyed(f, [[at(100), 0.96], [at(103), 1.0], [at(104) + 10, 0.92], [at(110), 0.9]])}>
    <Downtown f={f} cars={14} night={night} concert={popS(f, at(110))} />
    <g transform={`translate(600 1000) scale(${popS(f, at(101))}) rotate(-4)`}>
      <rect x={-130} y={-130} width={260} height={260} rx={18} fill="#FFFFFF" {...ink()} />
      <rect x={-130} y={-130} width={260} height={80} rx={18} fill={RED} {...ink()} />
      <text x={0} y={-74} textAnchor="middle" fill="#FFFFFF" style={{ fontFamily: 'Anton', fontSize: 48, letterSpacing: 3 }}>FRIDAY</text>
      <path d="M-60 30 L-10 80 L70 -20" fill="none" stroke={RED} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" opacity={popS(f, at(102))} />
    </g>
    <Bunting x1={1700} x2={2340} y={980} f={f} sag={40} />
    <Sparkles x={2020} y={800} f={f} at={at(110)} spread={260} n={6} />
  </Cam>
}
// s10 — night street: every curb spot taken, FULL
const S10: InkShot = ({ f }) => (
  <Cam x={keyed(f, [[at(111), 700], [at(115), 900]])} y={1160} z={keyed(f, [[at(111), 1.0], [at(115), 1.08]])}>
    <Downtown f={f} cars={14} night={1} concert={1} traffic={false} />
    {Array.from({ length: 9 }, (_, i) => <PassingCar key={i} x={140 + i * 250} y={GROUND.road + 150} col={CAR_COLS[(i + 2) % 8]} s={0.78} />)}
    <rect x={-300} y={GROUND.road} width={3000} height={260} fill={NIGHT} opacity={0.25} />
    <Stamp x={900} y={1000} text="FULL" k={popS(f, at(115))} r={-10} size={110} />
  </Cam>
)
// s11 — drivers circling: close on one car going round, background streaming, sweat + "?"
const S11: InkShot = ({ f }) => {
  const scroll = (f * 22) % 220
  const bob = Math.sin(f / 3) * 4
  return <Cam x={540} y={1200} z={1}>
    <g transform={`translate(${-scroll} 0)`}><Downtown f={f} night={1} traffic={false} /></g>
    <SpeedLines x={140} y={1330} h={260} o={1} f={f} />
    <PassingCar x={240 + Math.sin(f / 10) * 30} y={1640} col={CAR_COLS[4]} s={1.05} />
    <g transform={`translate(0 ${bob})`}>
      <defs><clipPath id="winS11"><path d="M440 1400 H660 L732 1468 H376Z" /></clipPath></defs>
      <PassingCar x={560} y={1660} col={CAR_COLS[1]} s={2.0} />
      <g clipPath="url(#winS11)">
        <rect x={360} y={1396} width={400} height={80} fill={C.glass} />
        <Actor look="buyer" pose={POSES.idle} face="worried" x={560} y={1720} s={0.5} f={f} seed={12} lookDir={keyed(f, [[at(116), -1], [at(118), 1], [at(119), -1]])} />
      </g>
      <path d="M440 1400 H660 L732 1468 H376Z" fill="none" stroke={INK} strokeWidth={8} />
      <path d={`M640 ${1396 + ((f % 24) * 1.5)} q-8 12 0 18 q8 -6 0 -18Z`} fill="#8FD0F2" stroke={INK} strokeWidth={3} />
    </g>
    <Mark x={760} y={1250} k={popS(f, at(118))} ch="?" r={14} />
    <Mark x={330} y={1230} k={popS(f, at(119))} ch="?" r={-10} />
  </Cam>
}
// s12 — you plant one sign at the lot entrance: EVENT PARKING $40
const S12: InkShot = ({ f }) => (
  <Cam x={keyed(f, [[at(120), 560], [at(126), 640]])} y={keyed(f, [[at(120), 1180], [at(128), 1140]])} z={keyed(f, [[at(120), 0.94], [at(126), 1.0], [at(128), 1.1]])} sx={shake(f, at(125), 9).x} sy={shake(f, at(125), 9).y}>
    <Downtown f={f} night={1} concert={1} traffic={false} />
    <PostSign x={760} y={1560} k={popS(f, at(125))} lines={['EVENT PARKING', '$40']} w={520} />
    <Actor look="hero" pose={poseAt(f, [[0, 'idle'], [at(122), 'holdUp'], [at(125), 'present']])} face="smug" x={keyed(f, [[at(120), 220], [at(122), 380]])} y={FEET} s={0.9} f={f} seed={13} />
    {/* # headlights of the first drivers turning in */}
    {f >= at(126) && <g><path d={`M${1500 - (f - at(126)) * 6} 1660 L${1100 - (f - at(126)) * 6} 1600 L${1100 - (f - at(126)) * 6} 1720Z`} fill="#FFF3B5" opacity={0.5} />
      <PassingCar x={1580 - (f - at(126)) * 6} y={1730} col={CAR_COLS[2]} s={0.8} /></g>}
    <Slam x={640} y={890} text="$40" k={slamS(f, at(128))} size={220} />
  </Cam>
)
// s13 — the lot fills in an hour (iso, night): 40 cars drop in, FULL
const S13: InkShot = ({ f }) => (
  <Cam x={600} y={keyed(f, [[at(130), 1280], [at(137), 1290]])} z={keyed(f, [[at(130), 1.2], [at(136), 1.25], [at(137), 1.36]])} sx={shake(f, at(137), 8).x} sy={shake(f, at(137), 8).y}>
    <IsoLot f={f} night={1} paintAt={-999} carAt={at(132)} carEvery={0.75} />
    <g transform={`translate(880 1070) scale(${popS(f, at(135))})`}>
      <circle r={90} fill="#FFFFFF" {...ink()} />
      <path d={`M0 0 L0 -64`} stroke={INK} strokeWidth={8} strokeLinecap="round" transform={`rotate(${(f - at(135)) * 12})`} />
      <path d="M0 0 L40 0" stroke={RED} strokeWidth={8} strokeLinecap="round" />
    </g>
    <Pill x={880} y={1195} text="1 HOUR" k={popS(f, at(136))} cal={false} />
    <Stamp x={420} y={1060} text="FULL" k={popS(f, at(137))} r={-10} size={110} />
  </Cam>
)
// s14 — $1,600 from one night, on top of the monthly rent
const S14: InkShot = ({ f }) => (
  <Cam x={600} y={keyed(f, [[at(138), 1180], [at(149), 1150]])} z={keyed(f, [[at(138), 0.96], [at(143), 1.0], [at(149), 1.06]])}>
    <Downtown f={f} night={1} cars={14} concert={1} traffic={false} />
    <MoneyRain f={f} at={at(139)} x={600} w={900} top={700} bottom={1650} n={18} s={0.6} />
    <Actor look="hero" pose={poseAt(f, [[0, 'cheer'], [at(145), 'present']])} face="grin" x={560} y={FEET} s={0.9} f={f} seed={14} />
    <Slam x={600} y={830} text="$1,600" k={slamS(f, at(139))} size={180} />
    <Pill x={600} y={920} text="ONE NIGHT" k={popS(f, at(143))} cal={false} />
    <g transform={`translate(900 1180) scale(${popS(f, at(149))}) rotate(5)`}>
      <rect x={-110} y={-70} width={220} height={140} rx={14} fill="#FFFFFF" {...ink()} />
      <text x={0} y={-12} textAnchor="middle" fill="#3E9A55" style={{ fontFamily: 'Anton', fontSize: 52 }}>+$6,000</text>
      <text x={0} y={42} textAnchor="middle" fill={INK} style={{ fontFamily: 'Manrope', fontWeight: 700, fontSize: 26 }}>monthly rent</text>
    </g>
  </Cam>
)
// s15 — the stadium hosts 80 events a year: a year calendar fills with 80 stars
const S15: InkShot = ({ f }) => (
  <Cam x={2020} y={keyed(f, [[at(151), 1120], [at(158), 1140]])} z={keyed(f, [[at(151), 0.9], [at(155), 0.98]])}>
    <Downtown f={f} cars={14} concert={0} />
    <g transform={`translate(2020 1240) scale(${popS(f, at(153), 8)})`}>
      <rect x={-330} y={-250} width={660} height={500} rx={20} fill="#FFFFFF" {...ink()} />
      <rect x={-330} y={-250} width={660} height={70} rx={20} fill={INK} />
      <text x={0} y={-200} textAnchor="middle" fill="#FFFFFF" style={{ fontFamily: 'Anton', fontSize: 40, letterSpacing: 4 }}>THIS YEAR</text>
      {Array.from({ length: 80 }, (_, i) => { const c = i % 10, r = Math.floor(i / 10), k = popS(f, at(154) + i * 0.4, 6)
        return <g key={i} transform={`translate(${-290 + c * 64 + 26} ${-150 + r * 50 + 20})`}>
          <rect x={-26} y={-20} width={52} height={40} rx={6} fill="#F2F1EC" stroke={INK} strokeWidth={2} />
          {k > 0 && <path transform={`scale(${k})`} d="M0 -14 L4 -4 L15 -4 L6 3 L9 14 L0 7 L-9 14 L-6 3 L-15 -4 L-4 -4Z" fill={RED} stroke={INK} strokeWidth={2} />}
        </g> })}
    </g>
    <Slam x={2020} y={850} text="80" k={slamS(f, at(155))} size={210} />
    <Pill x={2020} y={950} text="EVENTS A YEAR" k={popS(f, at(156))} />
  </Cam>
)
// s16 — "You've found a legal cheat code"
const S16: InkShot = ({ f }) => (
  <Cam x={560} y={1160} z={keyed(f, [[at(159), 1.12], [at(163), 1.0]])}>
    <Downtown f={f} cars={14} />
    <Actor look="hero" pose={poseAt(f, [[0, 'idle'], [at(160), 'thumbs']])} face="cool" x={540} y={FEET} s={0.95} f={f} seed={15} />
    <Stamp x={300} y={980} text="100% LEGAL" k={popS(f, at(162))} r={-10} size={60} col="#3E9A55" />
    <Burst x={780} y={900} w={320} text="CHEAT CODE" k={popS(f, at(163))} r={6} size={50} />
    <Sparkles x={540} y={950} f={f} at={at(163)} spread={260} n={6} />
  </Cam>
)
// s17 — top-down map: the lot next door drops in (SOLD), then one across the street; pull out
const S17: InkShot = ({ f }) => (
  <Cam x={keyed(f, [[at(165), 340], [at(168), 340], [at(169) + 6, 540], [at(172), 540]])} y={keyed(f, [[at(165), 1060], [at(172), 1060], [at(174), 1220]])} z={keyed(f, [[at(165), 1.45], [at(168), 1.45], [at(169) + 6, 1.15], [at(172), 1.15], [at(174), 0.92]])}>
    <rect x={-600} y={0} width={2300} height={2400} fill={C.grass} />
    {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={-400 + hash(i) * 1900} cy={300 + hash(i + 1) * 1800} r={26} fill={C.grass2} {...ink(3)} />)}
    {/* # towers seen from above (left/top) + the road */}
    {[[-380, 560, 300, 260], [-40, 520, 260, 300], [960, 560, 300, 240]].map(([x, y, w, h], i) => <g key={i}><rect x={x} y={y} width={w} height={h} fill="#9CCBE0" {...ink()} /><rect x={x + 20} y={y + 20} width={w - 40} height={h - 40} fill="#B2C5D3" {...ink(3)} /></g>)}
    <rect x={-600} y={1200} width={2300} height={130} fill={C.road} {...ink()} />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-560 + i * 200} y={1258} width={110} height={14} rx={4} fill={C.roadLine} />)}
    <MapLot x={160} y={900} w={360} h={280} k={1} cars={12} seed={0} />
    <MapLot x={560} y={900} w={360} h={280} k={popS(f, at(168), 10)} cars={12} seed={3} />
    <Stamp x={740} y={1040} text="SOLD" k={f < at(172) ? popS(f, at(170)) : 0} r={-8} size={70} />
    <MapLot x={300} y={1360} w={500} h={300} k={popS(f, at(174), 10)} cars={12} seed={5} />
    <Stamp x={550} y={1510} text="SOLD" k={popS(f, at(176))} r={8} size={80} />
  </Cam>
)
// s18 — Congrats: confetti, 120 spaces, over $25,000 a month
const S18: InkShot = ({ f }) => {
  const swap = at(186)
  return <Cam x={600} y={keyed(f, [[at(177), 1160], [at(193), 1140]])} z={keyed(f, [[at(177), 0.94], [at(184), 1.0], [at(189), 1.04]])} sx={shake(f, at(177), 8).x} sy={shake(f, at(177), 8).y}>
    <Downtown f={f} cars={14} concert={0} />
    <Confetti f={f} at={at(177)} x={600} w={1300} top={500} n={70} />
    <Actor look="hero" pose={poseAt(f, [[0, 'cheer'], [at(186), 'present'], [at(189), 'cheer']])} face="grin" x={560} y={FEET} s={0.85} f={f} seed={16} />
    <Slam x={600} y={830} text="120" k={f < swap ? slamS(f, at(182)) : 1 - clamp01((f - swap) / 5)} size={200} />
    <Pill x={600} y={930} text="SPACES" k={f < swap ? popS(f, at(185)) : 0} cal={false} />
    <Slam x={600} y={830} text="$25,000+" k={slamS(f, at(189))} size={170} col="#3E9A55" colD="#1F5E31" />
    <Pill x={600} y={920} text="A MONTH" k={popS(f, at(193))} />
  </Cam>
}
// s19 a — night: the lot full of cars, all asleep (Zzz), not one phone call
const S19a: InkShot = ({ f }) => (
  <Cam x={keyed(f, [[at(194), 520], [at(199), 620]])} y={1180} z={keyed(f, [[at(194), 1.08], [at(199), 0.98]])}>
    <Downtown f={f} night={1} cars={14} zzz traffic={false} />
    <Cloud x={300} y={760} s={0.8} />
  </Cam>
)
// s19 b — callback: you, asleep at 2 a.m., phone silent
const S19b: InkShot = ({ f }) => (
  <Cam x={keyed(f, [[at(203), 560], [at(209) + 20, 640]])} y={1150} z={keyed(f, [[at(203), 1.0], [at(209) + 20, 1.1]])}>
    <Bedroom f={f} ring={0}>
      <Actor look="hero" pose={POSES.relax} face="sleep" x={460} y={1500} s={1} f={f} seed={17} />
      {Array.from({ length: 3 }, (_, i) => { const t = ((f + i * 14) % 42) / 42
        return <text key={i} x={560 + t * 60} y={880 - t * 120} opacity={1 - t} fill="#FFFFFF" style={{ fontFamily: 'Anton', fontSize: 50 + t * 20 }}>Z</text> })}
    </Bedroom>
  </Cam>
)

// ============================================================ the cut list + sound
const SHOTS: [number, InkShot][] = [
  [0, S1a], [at(6), S1b], [at(19), S2], [at(34), S3], [at(39), S4], [at(51), S5], [at(59), S6], [at(70), S7],
  [at(90), S8a], [at(96), S8b], [at(100), S9], [at(111), S10], [at(116), S11], [at(120), S12], [at(130), S13],
  [at(138), S14], [at(151), S15], [at(159), S16], [at(165), S17], [at(177), S18], [at(194), S19a], [at(203), S19b],
]
type Sfx = [number, string, number]
export const SFX: Sfx[] = [
  [0, 'whoosh', 0.3], [at(4), 'pop', 0.4], [at(6), 'swish', 0.35], [at(11), 'ding', 0.45], [at(11) + 6, 'ding', 0.4], [at(11) + 12, 'ding', 0.35], [at(15), 'impact', 0.45],
  [at(19), 'whoosh', 0.35], [at(21), 'crack', 0.4], [at(23), 'tick', 0.35], [at(23) + 8, 'tick', 0.3], [at(25), 'ding', 0.4],
  [at(34), 'swish', 0.3], [at(38), 'thud', 0.5],
  [at(39), 'whoosh', 0.4], [at(43), 'pop', 0.45], [at(43) + 2, 'chime', 0.4], [at(49), 'swish', 0.3],
  [at(51), 'pop', 0.4], [at(52), 'thud', 0.45], [at(53), 'pop', 0.4], [at(54), 'thud', 0.45], [at(56), 'softpop', 0.4], [at(58), 'softpop', 0.4],
  [at(59), 'whoosh', 0.35], ...Array.from({ length: 8 }, (_, i): Sfx => [at(60) + i * 5, 'tick', 0.22]), [at(61), 'impact', 0.55], [at(68), 'pop', 0.45], [at(68) + 3, 'click', 0.4],
  [at(70), 'whoosh', 0.35], [at(70) + 22, 'thump', 0.35], [at(70) + 30, 'thump', 0.3], [at(78), 'cash', 0.5], [at(81), 'impact', 0.55], [at(86), 'softpop', 0.4],
  [at(90), 'swish', 0.35], [at(91), 'cash', 0.55], [at(96), 'whoosh', 0.3], [at(97), 'thud', 0.45],
  [at(100), 'whoosh', 0.35], [at(101), 'pop', 0.45], [at(102), 'tick', 0.35], [at(104), 'swish', 0.4], [at(110), 'chime', 0.45], [at(110) + 2, 'impact', 0.4],
  [at(111), 'whoosh', 0.35], [at(115), 'thud', 0.55],
  [at(116), 'whoosh', 0.45], [at(118), 'pop', 0.35], [at(119), 'pop', 0.35],
  [at(120), 'swish', 0.35], [at(125), 'thump', 0.55], [at(125) + 2, 'pop', 0.4], [at(128), 'impact', 0.6], [at(128) + 2, 'cash', 0.45],
  [at(130), 'whoosh', 0.35], ...Array.from({ length: 10 }, (_, i): Sfx => [at(132) + i * 3, 'click', 0.2]), [at(135), 'tick', 0.35], [at(137), 'thud', 0.55],
  [at(138), 'swish', 0.35], [at(139), 'impact', 0.6], [at(139) + 3, 'cash', 0.55], [at(143), 'softpop', 0.4], [at(149), 'pop', 0.45], [at(149) + 2, 'coin', 0.45],
  [at(151), 'whoosh', 0.35], [at(153), 'pop', 0.4], ...Array.from({ length: 6 }, (_, i): Sfx => [at(154) + i * 5, 'tick', 0.2]), [at(155), 'impact', 0.55], [at(156), 'softpop', 0.4],
  [at(159), 'swish', 0.35], [at(162), 'thud', 0.45], [at(163), 'chime', 0.5],
  [at(165), 'whoosh', 0.35], [at(168), 'thump', 0.5], [at(170), 'thud', 0.45], [at(174), 'thump', 0.5], [at(176), 'thud', 0.45],
  [at(177), 'impact', 0.5], [at(177) + 2, 'chime', 0.5], [at(182), 'impact', 0.55], [at(185), 'softpop', 0.4], [at(189), 'impact', 0.6], [at(189) + 3, 'cash', 0.55], [at(193), 'softpop', 0.4],
  [at(194), 'whoosh', 0.3], [at(203), 'swish', 0.3],
]

export const InkParking = makeInkReel({
  frames: DATA.frames, voice: DATA.voice, words: W, sentences: DATA.sentences,
  shots: SHOTS, sfx: SFX, halftone: [at(39), at(130)],
})
void prog; void lerp; void Hills; void Phone
