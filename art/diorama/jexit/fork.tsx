// ---------------------------------------------------------------- s75–s79: two Apples (3) — NVIDIA AT THE FORK.
// A misty teal mountain pass at dawn: layered blue-green ridges, a road splitting in two at a wooden signpost.
// A) The Nvidia car rolls up to the fork: one sign shows the shrivelled 1985 apple, the other the gold 2011 apple.
// B) Its hood springs open: three glowing parts rise out — the customers, CUDA, the chip plan (the engine is built).
// C) The driver's seat is empty under a spotlight; a temporary driver climbs in and a TEMPORARY plate swings on the
//    bumper, while two board members sweep the hills with binoculars and a flashlight.
// D) From the company garage at the roadside an insider steps out (INSIDER?); the binoculars swing to the far road,
//    where outsider silhouettes appear (OUTSIDER?).
// E) Not the founder: the leather jacket stands in a glass museum case behind a rope. On the seat, a steering wheel
//    glows, waiting for new hands.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Label, Person, win, type Beat } from '../aimoney/common'
import { AppleFruit, Chip, GOLD, GOLDD, GREEN, INK, RED, WHITE, CREAM, TXT } from './kit'
import { JacketStand, SignPanel } from './props'

const K = {
  sits: 's75:sits', between: 's75:between',
  engine: 's76:engine', built: 's76:built', customers: 's76:customers', cuda: 's76:cuda', plan: 's76:plan', ahead: 's76:ahead',
  unlike: 's77:unlike', seat: "s77:driver's", empty: 's77:empty', temporary: 's77:temporary', board: 's77:board', searching: 's77:searching',
  analysts: 's78:analysts', insiders: 's78:insiders', ian: 's78:ian', buck: 's78:buck', centre: 's78:centre', outside: 's78:outside', runs: 's78:runs', business78: 's78:business', board78: 's78:board',
  founder: 's79:founder', plan79: 's79:plan', someone: 's79:someone', new79: 's79:new', wheel: 's79:wheel', time79: 's79:time', bringing: 's79:bringing',
}
type Key = keyof typeof K

// # the pass: dawn gradient, three ridge layers, mist, the forked road
const Pass: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <defs><linearGradient id="jxk-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#7AB8C8" /><stop offset="100%" stopColor="#E8F0E0" /></linearGradient></defs>
    <rect width={1920} height={1080} fill="url(#jxk-sky)" />
    <path d="M0 520 L220 380 L420 470 L700 330 L980 460 L1240 340 L1520 450 L1760 360 L1920 430 L1920 1080 L0 1080 Z" fill="#5A8A98" />
    <path d="M0 600 L300 480 L600 570 L900 470 L1200 580 L1500 490 L1920 580 L1920 1080 L0 1080 Z" fill="#3E6E7C" />
    {[0, 1, 2].map((k) => <ellipse key={k} cx={((f * 0.5 + k * 700) % 2400) - 240} cy={560 + k * 30} rx={420} ry={40} fill={WHITE} opacity={0.35} />)}
    <path d="M0 680 Q960 640 1920 680 L1920 1080 L0 1080 Z" fill="#6A9A5A" />
    {/* # the road: one lane in from the bottom, splitting left and right at the fork */}
    <path d="M760 1080 L900 700 L1020 700 L1160 1080 Z" fill="#5A5A60" />
    <path d="M900 700 L560 640 L520 660 L880 730 Z" fill="#5A5A60" /><path d="M1020 700 L1360 640 L1400 660 L1040 730 Z" fill="#5A5A60" />
    <path d="M960 1080 L960 720" stroke={WHITE} strokeWidth={6} strokeDasharray="30 24" />
  </g>
)

// # the Nvidia car from behind-three-quarter (simple side view); hood 0..1 opens the bonnet
const NvCar: React.FC<{ x: number; y: number; f: number; hood: number; s?: number }> = ({ x, y, f, hood, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={16} rx={420} ry={26} fill="#000" opacity={0.35} />
    <path d="M-400 0 L-380 -70 Q-280 -110 -150 -110 L-80 -170 L140 -170 L210 -110 Q360 -100 400 -50 L410 0 Z" fill="#14181C" stroke={INK} strokeWidth={6} />
    <path d="M-380 -50 L400 -36" stroke={GREEN} strokeWidth={12} />
    <g transform={`rotate(${-40 * hood} 210 -110)`}><path d="M210 -110 Q360 -100 400 -50 L400 -40 L210 -100 Z" fill="#1E2228" stroke={INK} strokeWidth={5} /></g>
    <path d="M-60 -162 L130 -162 L184 -112 L-100 -112 Z" fill="#3A4A5A" stroke={INK} strokeWidth={4} />
    {[-260, 280].map((wx) => <g key={wx} transform={`rotate(${f * 2} ${wx} 0)`}><circle cx={wx} cy={0} r={66} fill="#0A0A0C" stroke={INK} strokeWidth={6} /><circle cx={wx} cy={0} r={28} fill="#5A606C" /><path d={`M${wx - 26} 0 L${wx + 26} 0`} stroke={GREEN} strokeWidth={6} /></g>)}
    <text x={-240} y={-70} fill={GREEN} style={TXT(40, 4)}>NVIDIA</text>
  </g>
)

const Fork: React.FC<PieceProps> = ({ f, c, from }) => {
  const q = Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<Key, number>
  const AB = q.engine - 6, BC = q.unlike - 6, CD = q.analysts - 6, DE = q.time79 - 2
  const A = win(f, from - 10, AB), B = win(f, AB - 8, BC), Cc = win(f, BC - 8, CD), D = win(f, CD - 8, DE), E = on(f, DE - 8, 10)
  const roll = on(f, from, 40), hood = B > 0.01 ? on(f, q.engine, 12) : 0
  const parts = [q.customers, q.cuda, q.plan].map((a) => on(f, a, 12))
  const kress: Beat[] = [[BC, 'walkA', 'smiling', 'walkB', 10], [q.temporary, 'idle', 'smiling'], [q.searching, 'think', 'thinking']]
  const kIn = span(f, q.empty, q.temporary)
  const seek: Beat[] = [[BC, 'lookFar', 'thinking'], [q.searching, 'reachUp', 'thinking']]
  const insider = on(f, q.insiders, 16), outs = on(f, q.outside, 16)
  const carX = 960, carY = 960, cs = 0.85
  return (
    <g>
      <Pass f={f} />
      {/* # the signpost at the fork with the two apples */}
      <g transform="translate(960 640)">
        <rect x={-8} y={-260} width={16} height={260} fill="#7A5A3A" stroke={INK} strokeWidth={4} />
        <g transform="translate(-20 -230)"><path d="M0 -40 L-230 -40 L-270 0 L-230 40 L0 40 Z" fill="#E8D2A6" stroke={INK} strokeWidth={5} /><AppleFruit x={-200} y={0} s={0.24} rot={1} /><text x={-110} y={16} textAnchor="middle" fill={INK} style={TXT(46)}>1985</text></g>
        <g transform="translate(20 -150)"><path d="M0 -40 L230 -40 L270 0 L230 40 L0 40 Z" fill="#E8D2A6" stroke={INK} strokeWidth={5} /><AppleFruit x={200} y={0} s={0.24} gold={1} /><text x={110} y={16} textAnchor="middle" fill={INK} style={TXT(46)}>2011</text></g>
      </g>
      <NvCar x={lerp(960, carX, roll)} y={lerp(1180, carY, roll)} f={f} hood={hood} s={cs} />
      {/* # B) the engine's three parts rise out of the open hood */}
      {B > 0.001 && <g opacity={B}>
        {[0, 1, 2].map((k) => { const x = carX + 290 * cs + (k - 1) * 170, y = carY - 140 - 150 * parts[k]
          return <g key={k} opacity={parts[k]} transform={`translate(${x} ${y})`}>
            <circle r={70} fill={GREEN} opacity={0.2} /><circle r={56} fill="#1C2420" stroke={GREEN} strokeWidth={5} />
            {k === 0 && [-20, 0, 20].map((d) => <g key={d}><circle cx={d} cy={-14} r={10} fill={WHITE} /><path d={`M${d - 12} 22 L${d - 10} 0 L${d + 10} 0 L${d + 12} 22 Z`} fill={WHITE} /></g>)}
            {k === 1 && <text y={14} textAnchor="middle" fill={GREEN} style={TXT(44)}>{'</>'}</text>}
            {k === 2 && <g transform="scale(0.28)"><Chip x={0} y={0} glow={1} /></g>}
            <Label x={0} y={96} text={['CUSTOMERS', 'CUDA', 'CHIP PLAN'][k]} size={32} font="Bebas Neue" color={WHITE} />
          </g> })}
      </g>}
      {/* # C) the empty seat; a temporary driver; the board searching */}
      {Cc > 0.001 && <g opacity={Cc}>
        <ellipse cx={carX + 30} cy={carY - 140} rx={110} ry={24} fill={GOLD} opacity={0.35 * on(f, q.empty, 8)} />
        {kIn < 1 ? <Person f={f} who="investorF" beats={kress} x={lerp(1500, carX + 40, kIn)} y={1040} s={0.78} flip /> :
          <g><circle cx={carX + 30} cy={carY - 205} r={24} fill="#1F2B4A" stroke={INK} strokeWidth={4} /><path d="M1010 1062 Q1000 1050 990 1062" stroke="none" /></g>}
        <g opacity={on(f, q.temporary, 8)} transform={`translate(${carX - 330} ${carY - 10}) rotate(${4 * Math.sin(f / 8)})`}><rect x={-80} y={-30} width={160} height={60} rx={8} fill={WHITE} stroke={RED} strokeWidth={5} /><text y={14} textAnchor="middle" fill={RED} style={TXT(36)}>TEMPORARY</text></g>
        {[[260, 'buyer'], [1700, 'investor']].map(([x, w], k) => <g key={k}><Person f={f} who={w as string} beats={seek} x={x as number} y={1040} s={0.8} flip={k === 1} />
          <path d={`M${(x as number) + (k ? -40 : 40)} 760 L${(x as number) + (k ? -380 : 380)} ${620 + 40 * Math.sin(f / 20 + k)} L${(x as number) + (k ? -380 : 380)} ${720 + 40 * Math.sin(f / 20 + k)} Z`} fill={GOLD} opacity={0.18 * on(f, q.searching, 8)} /></g>)}
        <g opacity={on(f, q.board, 8)}><Label x={980} y={300} text="THE BOARD IS SEARCHING" size={44} font="Bebas Neue" color={INK} /></g>
      </g>}
      {/* # D) an insider from the garage; outsiders on the far road */}
      {D > 0.001 && <g opacity={D}>
        <g transform="translate(260 760)"><rect x={-140} y={-220} width={280} height={220} fill="#2A3038" stroke={INK} strokeWidth={5} /><path d="M-160 -220 L0 -300 L160 -220 Z" fill="#3A4048" stroke={INK} strokeWidth={5} />
          <rect x={-90} y={-160} width={180} height={160} fill={GREEN} opacity={0.25} /><text x={0} y={-240} textAnchor="middle" fill={GREEN} style={TXT(30)}>NVIDIA</text></g>
        <g opacity={insider} transform={`translate(${lerp(300, 520, insider)} 900)`}><path d="M-24 0 L-20 -120 L20 -120 L24 0 Z" fill="#22306E" /><path d="M-40 -110 Q-44 -210 -24 -226 L24 -226 Q44 -210 40 -110 Z" fill="#22306E" /><circle cy={-256} r={28} fill="#22306E" />
          <g transform="translate(60 -330)" opacity={on(f, q.runs, 8)}><rect x={-190} y={-30} width={380} height={56} rx={10} fill={WHITE} stroke={GREEN} strokeWidth={4} /><text y={10} textAnchor="middle" fill="#2E7D5A" style={TXT(32)}>INSIDER NAMED BY ANALYSTS: IAN BUCK</text></g></g>
        <Person f={f} who="investor" beats={[[CD, 'lookFar', 'thinking'], [q.business78, 'think', 'thinking'], [q.board78, 'lookFar', 'thinking'], [q.outside, 'point', 'smiling']]} x={1700} y={1040} s={0.8} flip />
        {[0, 1, 2].map((k) => <g key={k} opacity={outs} transform={`translate(${1260 + k * 70} ${650 + k * 4})`}><path d="M-10 0 L-8 -46 L8 -46 L10 0 Z" fill="#2A3450" /><circle cy={-58} r={12} fill="#2A3450" /></g>)}
        <g opacity={outs}><Label x={1330} y={560} text="OUTSIDER?" size={40} font="Bebas Neue" color={INK} /></g>
      </g>}
      {/* # E) the jacket in a case; the waiting wheel */}
      {E > 0.001 && <g opacity={E}>
        <g transform="translate(400 1000)">
          <rect x={-150} y={-420} width={300} height={420} rx={8} fill="#BFE3F2" opacity={0.35} stroke={WHITE} strokeWidth={6} />
          <JacketStand x={0} y={-30} leave={0} s={1.2} />
          <rect x={-170} y={0} width={340} height={30} rx={6} fill="#3A3A44" stroke={INK} strokeWidth={4} />
          {[-220, 220].map((x) => <rect key={x} x={x - 8} y={-120} width={16} height={150} fill={GOLDD} />)}
          <path d="M-220 -110 Q0 -60 220 -110" stroke="#9A1B36" strokeWidth={12} fill="none" />
          <g opacity={on(f, q.bringing, 8)}><Label x={0} y={-450} text="THE FOUNDER: NOT COMING BACK" size={36} font="Bebas Neue" color={INK} /></g>
        </g>
        <g opacity={on(f, q.wheel, 10)} transform={`translate(${carX + 30} ${carY - 330 - 8 * Math.sin(f / 10)})`}><circle r={100} fill={GOLD} opacity={0.25} /><circle r={70} fill="none" stroke={GOLD} strokeWidth={16} /><path d="M-70 0 L70 0 M0 0 L0 70" stroke={GOLD} strokeWidth={12} /><text y={-110} textAnchor="middle" fill={GOLDD} style={TXT(50)}>SOMEONE NEW?</text></g>
      </g>}
      <SignPanel o={on(f, from - 6, 8)} />
      <Headline f={f} y={124} lines={[[from, 'NVIDIA SITS IN BETWEEN', WHITE, 96], [q.engine, 'THE ENGINE IS BUILT', GREEN, 96], [q.unlike, 'BUT THE SEAT IS EMPTY', WHITE, 96],
        [q.analysts, 'INSIDE OR OUTSIDE?', GOLD, 100], [q.founder, 'SOMEONE NEW TAKES THE WHEEL', WHITE, 88]]} />
    </g>
  )
}

export const JX_FORK = makePiece('jx-fork', 'Two Apples (3), at a misty teal mountain pass at dawn where the road forks at a wooden signpost, one arm showing a shrivelled 1985 apple and the other a gold 2011 apple: the green-black NVIDIA car rolls up and its hood springs open as three glowing parts rise out (CUSTOMERS, CUDA, CHIP PLAN); a spotlight falls on the empty driver\'s seat, a temporary driver climbs in and a TEMPORARY plate swings on the bumper while two board members sweep the hills with flashlight beams (THE BOARD IS SEARCHING); an insider steps out of the green-lit Nvidia garage (INSIDER? (IAN BUCK)) and far down the road outsider silhouettes appear (OUTSIDER?); the black leather jacket stands in a glass museum case behind a velvet rope (THE FOUNDER: NOT COMING BACK) and a glowing steering wheel floats over the seat (SOMEONE NEW?).', {
  mood: 'light', Component: Fork, beats: Object.values(K),
  sfx: [['s75:between', 'whoosh', 0.15], ['s76:engine', 'click', 0.2], ['s77:empty', 'thump', 0.18], ['s78:insiders', 'softpop', 0.15], ['s79:wheel', 'chime', 0.2]] })
