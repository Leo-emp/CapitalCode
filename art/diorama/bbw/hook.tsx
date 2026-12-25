// ============================================================
// BBW — s1–s10: the hook, redrawn alive (16:9).
// bw-morning (s1–s2): YOUR flat at sunrise, one long set (bedroom | bathroom | kitchen) the camera travels through:
//   the alarm rings, the phone lights up, the toothpaste squeezes, the coffee pours — each product gets a gold $1B tag.
// bw-four (s3–s10): the geniuses' marble vault raining cash → Sara's kitchen table ($5,000 jar + snipping scissors) →
//   Dubin's warehouse (tripod REC + razor box) → two gold towers rising → a giant scale (jar vs $1B) → you on a park
//   bench → a 4-step staircase being built in a plaza; three steps light, the fourth hides behind a curtain, then a
//   SALES $200M board gets a SOLD $1B tag slammed on.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, handOf, W, H, INK, C, BB, IN, P, pop, on, win, rr, sway, camAt, WShot, WGrade, Grad, Glow, Flash, Coin, CoinStack, Bill,
  Sparkle, Burst, Confetti, Calendar, Phone, Mailer, PriceTag, Board, Plant, Lamp, Pool, Planks, Window, Mini, MINI_C, MINI_SKIN, MINI_HAIR,
  lerp, span, easeOut, easeInOut, clamp01,
} from './kit'

// ------------------------------------------------------------ morning props
const Bed: React.FC<{ x: number; y: number; lump?: number }> = ({ x, y, lump = 1 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-20} y={-300} width={40} height={300} rx={10} fill={C.wood2} stroke={INK} strokeWidth={5} />
    <rect x={0} y={-130} width={560} height={90} rx={20} fill="#F4F0FA" stroke={INK} strokeWidth={5} />
    <path d={`M120 -130 Q${300} ${-190 - 30 * lump} 560 -130 V-40 H120 Z`} fill="#8EC8FF" stroke={INK} strokeWidth={5} />
    {[0, 1, 2, 3].map((k) => <path key={k} d={`M${170 + k * 100} -${120 + 20 * lump} q20 30 0 70`} stroke="#6AA8E8" strokeWidth={4} fill="none" />)}
    <ellipse cx={70} cy={-150} rx={70} ry={34} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
    <rect x={20} y={-40} width={560} height={40} fill={C.wood} stroke={INK} strokeWidth={5} />
    <rect x={560} y={-160} width={30} height={160} rx={8} fill={C.wood2} stroke={INK} strokeWidth={5} />
  </g>
)
const AlarmClock: React.FC<{ x: number; y: number; ring: number }> = ({ x, y, ring }) => (
  <g transform={`translate(${x + ring * Math.sin(ring * 40) * 4} ${y}) rotate(${ring * Math.sin(ring * 53) * 6})`}>
    <circle cx={-30} cy={-78} r={16} fill={C.red} stroke={INK} strokeWidth={4} /><circle cx={30} cy={-78} r={16} fill={C.red} stroke={INK} strokeWidth={4} />
    <circle cx={0} cy={-40} r={44} fill={C.red} stroke={INK} strokeWidth={5} /><circle cx={0} cy={-40} r={33} fill={C.paper} stroke={INK} strokeWidth={3} />
    <path d="M0 -40 V-62 M0 -40 L14 -32" stroke={INK} strokeWidth={4} strokeLinecap="round" />
    {ring > 0.05 && [[-70, -70], [70, -70], [-76, -30], [76, -30]].map(([lx, ly], k) => <path key={k} d={`M${lx} ${ly} l${lx > 0 ? 18 : -18} -8`} stroke={INK} strokeWidth={5} strokeLinecap="round" opacity={ring} />)}
  </g>
)
const Nightstand: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-80} y={-150} width={160} height={150} rx={8} fill={C.wood} stroke={INK} strokeWidth={5} />
    <rect x={-64} y={-120} width={128} height={44} rx={6} fill={C.wood2} stroke={INK} strokeWidth={4} /><circle cx={0} cy={-98} r={6} fill={INK} />
    <rect x={-64} y={-64} width={128} height={44} rx={6} fill={C.wood2} stroke={INK} strokeWidth={4} /><circle cx={0} cy={-42} r={6} fill={INK} />
  </g>
)
const AppScreen: React.FC<{ lit: number }> = ({ lit }) => (
  <g opacity={0.3 + 0.7 * lit}>
    {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={-24 + (k % 3) * 18} y={-44 + Math.floor(k / 3) * 22} width={12} height={12} rx={3} fill={MINI_C[k]} />)}
    <rect x={-26} y={6} width={52} height={30} rx={6} fill={C.blue} />
    <rect x={-18} y={14} width={36} height={4} rx={2} fill="#FFFFFF" /><rect x={-18} y={24} width={24} height={4} rx={2} fill="#FFFFFF" />
  </g>
)
const Sink: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-220} y={-40} width={440} height={240} rx={10} fill="#E8EEF6" stroke={INK} strokeWidth={5} />
    {[-110, 0, 110].map((dx) => <rect key={dx} x={dx - 46} y={10} width={92} height={150} rx={8} fill="#D4DCE8" stroke={INK} strokeWidth={4} />)}
    <rect x={-240} y={-60} width={480} height={30} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
    <ellipse cx={0} cy={-46} rx={110} ry={16} fill="#C8D4E4" stroke={INK} strokeWidth={4} />
    <path d="M60 -60 V-110 H0 V-96" fill="none" stroke="#9AA6BA" strokeWidth={14} strokeLinecap="round" /><path d="M60 -60 V-110 H0 V-96" fill="none" stroke={INK} strokeWidth={3} />
  </g>
)
const Mirror: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-180} y={-200} width={360} height={260} rx={30} fill="#BFE6F2" stroke={INK} strokeWidth={6} />
    <path d="M-140 -150 L-60 -190 M-150 -100 L-20 -170" stroke="#FFFFFF" strokeWidth={10} opacity={0.6} strokeLinecap="round" />
  </g>
)
const Toothpaste: React.FC<{ x: number; y: number; squeeze: number; r?: number }> = ({ x, y, squeeze, r = -20 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <path d={`M-70 -22 Q-70 -${22 - 8 * squeeze} 40 -18 L60 -10 V10 L40 18 Q-70 ${22 - 8 * squeeze} -70 22 Z`} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
    <rect x={-70} y={-24} width={24} height={48} fill={C.blue} stroke={INK} strokeWidth={4} />
    <path d="M-30 -14 Q0 -20 30 -12 M-30 0 H30" stroke={C.red} strokeWidth={6} />
    <rect x={60} y={-10} width={22} height={20} rx={4} fill={C.blue} stroke={INK} strokeWidth={4} />
  </g>
)
const Toothbrush: React.FC<{ x: number; y: number; paste: number }> = ({ x, y, paste }) => (
  <g transform={`translate(${x} ${y}) rotate(-8)`}>
    <rect x={-110} y={-9} width={190} height={18} rx={9} fill={C.mint} stroke={INK} strokeWidth={4} />
    <rect x={40} y={-30} width={50} height={22} rx={4} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
    {paste > 0 && <path d={`M44 -32 q${23 * paste} -${22 * paste} ${46 * paste} 0`} fill="#7FD8F0" stroke={INK} strokeWidth={3} />}
  </g>
)
const CoffeeMachine: React.FC<{ x: number; y: number; pour: number; f: number }> = ({ x, y, pour, f }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-110} y={-300} width={220} height={300} rx={20} fill="#3A3E4C" stroke={INK} strokeWidth={6} />
    <rect x={-90} y={-280} width={180} height={90} rx={10} fill="#5A6070" stroke={INK} strokeWidth={4} />
    <circle cx={-40} cy={-235} r={16} fill={pour > 0 ? C.green : '#8A92A6'} stroke={INK} strokeWidth={3} /><circle cx={20} cy={-235} r={10} fill={C.sun} stroke={INK} strokeWidth={3} />
    <rect x={-40} y={-180} width={80} height={36} rx={6} fill="#22262E" stroke={INK} strokeWidth={4} />
    {pour > 0 && pour < 1 && <rect x={-6} y={-144} width={12} height={84} fill="#6A3A1E" opacity={0.9} />}
    <rect x={-110} y={-20} width={220} height={20} rx={6} fill="#22262E" stroke={INK} strokeWidth={4} />
    <g transform="translate(0 -20)">
      <path d="M-40 -70 H40 L32 0 H-32 Z" fill="#FFFFFF" stroke={INK} strokeWidth={5} />
      <path d="M40 -56 q30 6 26 26 q-4 16 -30 14" fill="none" stroke={INK} strokeWidth={5} />
      <rect x={-34} y={-62 + 60 * (1 - pour)} width={68} height={Math.max(0, 54 * pour)} fill="#7A4A26" opacity={pour > 0 ? 1 : 0} />
      {pour >= 1 && [0, 1, 2].map((k) => { const t = ((f / 40) + k / 3) % 1; return <path key={k} d={`M${-16 + k * 16} ${-80 - t * 70} q10 -14 0 -28`} stroke="#FFFFFF" strokeWidth={5} fill="none" opacity={(1 - t) * 0.8} strokeLinecap="round" /> })}
    </g>
  </g>
)
const Toaster: React.FC<{ x: number; y: number; up: number }> = ({ x, y, up }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-34} y={-90 - 50 * up} width={30} height={60} rx={10} fill="#E8B060" stroke={INK} strokeWidth={4} />
    <rect x={6} y={-90 - 50 * up} width={30} height={60} rx={10} fill="#E8B060" stroke={INK} strokeWidth={4} />
    <rect x={-70} y={-100} width={140} height={100} rx={26} fill="#C8CCD8" stroke={INK} strokeWidth={5} />
    <rect x={56} y={-60} width={20} height={10} rx={4} fill={INK} />
  </g>
)
// # a little gold "billion-dollar company" tag (the in-world fact on each product)
const BTag: React.FC<{ x: number; y: number; o: number; s?: number }> = ({ x, y, o, s = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * (0.6 + 0.4 * o)})`} opacity={clamp01(o)}>
    <path d="M0 0 V-40" stroke={INK} strokeWidth={3} />
    <rect x={-74} y={-96} width={148} height={56} rx={14} fill={C.gold} stroke={INK} strokeWidth={5} />
    <text x={0} y={-56} textAnchor="middle" style={BB(40)} fill={INK}>$1B+ CO.</text>
  </g>
)

const KM = { s1: 's1', paid: 's1:paid', bd: 's1:billiondollar', today: 's1:today', notice: 's1:notice', s2: 's2', tooth: 's2:toothpaste', coffee: 's2:coffee', app: 's2:app', opened: 's2:opened', bed: 's2:bed' }

const Morning: React.FC<PieceProps> = ({ f, c }) => {
  const q = Object.fromEntries(Object.entries(KM).map(([k, v]) => [k, c(v)])) as Record<keyof typeof KM, number>
  // # world: bedroom 0–1300 | bathroom 1300–2500 | kitchen 2500–3900 (y 0–1080)
  const WW = 3900, FL = 900
  const cam = camAt(f, [[0, 3250, 560, 1.0], [q.bd, 3200, 540, 1.08], [q.tooth - 14, 1900, 520, 1.18], [q.coffee - 8, 3150, 540, 1.2], [q.app - 6, 700, 560, 1.12], [q.bed, 650, 600, 1.2]], 22)
  const ring = f > q.opened ? clamp01(1 - (f - q.bed - 30) / 20) : 0
  const pour = span(f, q.coffee, q.coffee + 34)
  const paste = span(f, q.tooth + 4, q.tooth + 24)
  const lit = on(f, q.app, 6)
  const sun = on(f, 0, 90)
  // # you: sipping in the kitchen at the start, then (after "app") the camera finds you in bed reaching for the phone
  const inBed = f >= q.app - 6
  const youK = act(f, [[0, 'hold', 'smiling'], [q.paid, 'holdChest', 'neutral'], [q.bd, 'point', 'smiling'], [q.notice, 'shrug', 'smiling']])
  return (
    <g>
      <WShot cam={cam} ww={WW}>
        <Grad id="mn-sky" top="#FFE2B8" bottom="#FFF4E2" w={WW} h={H} />
        {/* bedroom */}
        <rect x={0} y={0} width={1300} height={FL} fill="#C8E0FF" />
        {Array.from({ length: 13 }, (_, k) => <path key={k} d={`M${k * 100 + 50} 0 V${FL}`} stroke="#B4D2F6" strokeWidth={24} />)}
        <Window id="mn-w1" x={760} y={150} w={380} h={330} />
        <Glow id="mn-sun1" x={950} y={320} r={340} color="#FFE7A8" o={0.5 * sun} />
        <rect x={120} y={160} width={160} height={200} rx={8} fill={C.coral} stroke={INK} strokeWidth={5} /><circle cx={200} cy={240} r={44} fill={C.sun} stroke={INK} strokeWidth={4} />
        <rect x={320} y={200} width={120} height={150} rx={8} fill={C.mint} stroke={INK} strokeWidth={5} /><path d="M340 320 l30 -60 l30 40 l20 -20 l20 40" fill="none" stroke={INK} strokeWidth={4} />
        <Planks y={FL} w={1300} h={H - FL} a="#D9A066" b="#C88E58" />
        <rect x={150} y={FL - 10} width={900} height={60} rx={20} fill="#8EC8FF" opacity={0.5} />
        <Bed x={240} y={FL + 20} lump={inBed ? 0.4 : 1} />
        <Nightstand x={1000} y={FL + 10} />
        <AlarmClock x={940} y={FL - 140} ring={ring} />
        <Phone x={1060} y={FL - 150 - 300 * on(f, q.app + 4, 8)} r={-8} s={0.6} screen={lit > 0.5 ? '#EAF4FF' : '#2A2E3A'}><AppScreen lit={lit} /></Phone>
        <Glow id="mn-ph" x={1060} y={FL - 160} r={120} color="#8ED2FF" o={0.6 * lit} />
        <BTag x={1060} y={FL - 210} o={pop(f, q.app + 4)} />
        {inBed && <g>
          <Cast who="hero" pose={act(f, [[q.app - 6, 'sit', 'neutral'], [q.app + 8, 'sit', 'smiling']])} at={P(480, FL - 40, 0.82)} f={f} shadow={false} />
          <g transform={`translate(${560} ${FL - 330 + 40 * (1 - on(f, q.app + 8, 10))})`} opacity={on(f, q.app + 4, 6)}><Phone x={0} y={0} s={0.55} r={-10}><AppScreen lit={1} /></Phone></g>
          <path d={`M360 ${FL - 100} Q560 ${FL - 170} 800 ${FL - 110} V${FL - 40} H360 Z`} fill="#8EC8FF" stroke={INK} strokeWidth={5} />
        </g>}
        {/* bathroom */}
        <rect x={1300} y={0} width={1200} height={FL} fill="#E6F6F2" />
        {Array.from({ length: 12 }, (_, i) => Array.from({ length: 9 }, (_, j) => <rect key={`${i}-${j}`} x={1300 + i * 100} y={j * 100} width={100} height={100} fill="none" stroke="#C4E4DC" strokeWidth={4} />))}
        <rect x={1300} y={0} width={26} height={FL} fill="#D0D8E4" stroke={INK} strokeWidth={4} />
        <Mirror x={1900} y={360} />
        <Lamp x={1700} y={120} on={1} c={C.mint} len={120} /><Lamp x={2100} y={120} on={1} c={C.mint} len={120} />
        <Sink x={1900} y={FL - 200} />
        <rect x={1300} y={FL} width={1200} height={H - FL} fill="#BFD8E8" />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${1300 + i * 100} ${FL} v${H - FL}`} stroke="#A8C4D8" strokeWidth={4} />)}
        <rect x={2240} y={FL - 330} width={160} height={14} rx={6} fill={C.paper} stroke={INK} strokeWidth={4} />
        <rect x={2260} y={FL - 400} width={40} height={70} rx={8} fill={C.pink} stroke={INK} strokeWidth={4} /><rect x={2320} y={FL - 390} width={50} height={60} rx={10} fill={C.lilac} stroke={INK} strokeWidth={4} />
        <rect x={1420} y={FL - 420} width={110} height={420} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><path d="M1440 0 V60" stroke={INK} strokeWidth={4} />
        <path d="M1420 520 h110" stroke={C.coral} strokeWidth={20} />
        <Plant x={2420} y={FL} s={0.8} pot={C.teal} f={f} at={q.tooth} />
        <Toothpaste x={1800} y={FL - 290} squeeze={paste} />
        <Toothbrush x={1990} y={FL - 300} paste={paste} />
        <BTag x={1790} y={FL - 330} o={pop(f, q.tooth + 14)} />
        {/* kitchen */}
        <rect x={2500} y={0} width={1400} height={FL} fill="#FFF0D8" />
        {Array.from({ length: 14 }, (_, i) => Array.from({ length: 3 }, (_, j) => <rect key={`${i}-${j}`} x={2500 + i * 100 + (j % 2) * 50} y={520 + j * 50} width={100} height={50} fill="none" stroke="#F2D8B0" strokeWidth={4} />))}
        <rect x={2500} y={0} width={26} height={FL} fill="#E8D0B0" stroke={INK} strokeWidth={4} />
        {[2640, 2900].map((x) => <g key={x}><rect x={x} y={120} width={230} height={260} rx={10} fill={C.mint} stroke={INK} strokeWidth={5} /><rect x={x + 16} y={136} width={92} height={228} rx={6} fill="#9AEAD4" stroke={INK} strokeWidth={3} /><rect x={x + 122} y={136} width={92} height={228} rx={6} fill="#9AEAD4" stroke={INK} strokeWidth={3} /><circle cx={x + 104} cy={250} r={6} fill={INK} /><circle cx={x + 126} cy={250} r={6} fill={INK} /></g>)}
        <Window id="mn-w2" x={3220} y={140} w={420} h={330} />
        <Glow id="mn-sun2" x={3430} y={300} r={360} color="#FFE7A8" o={0.45 * sun} />
        <rect x={2500} y={FL - 230} width={1400} height={230} fill={C.wood} stroke={INK} strokeWidth={5} />
        {Array.from({ length: 6 }, (_, k) => <g key={k}><rect x={2530 + k * 228} y={FL - 200} width={200} height={180} rx={8} fill="#E0A868" stroke={INK} strokeWidth={4} /><rect x={2610 + k * 228} y={FL - 120} width={40} height={10} rx={4} fill={INK} /></g>)}
        <rect x={2490} y={FL - 250} width={1420} height={30} rx={6} fill="#F4E8D8" stroke={INK} strokeWidth={5} />
        <Planks y={FL} x={2500} w={1400} h={H - FL} a="#B8865A" b="#A87650" />
        <CoffeeMachine x={2720} y={FL - 250} pour={pour} f={f} />
        <BTag x={2700} y={FL - 560} o={pop(f, q.coffee + 10)} />
        <Toaster x={3000} y={FL - 250} up={on(f, q.paid, 8)} />
        <rect x={3110} y={FL - 330} width={60} height={80} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><rect x={3110} y={FL - 310} width={60} height={20} fill={C.blue} />
        <Plant x={3820} y={FL - 250} s={0.7} f={f} at={q.s1} />
        <ellipse cx={3560} cy={FL - 262} rx={110} ry={20} fill="#F4F4F6" stroke={INK} strokeWidth={4} />
        {[0, 1, 2].map((k) => <circle key={k} cx={3510 + k * 50} cy={FL - 282} r={22} fill={[C.red, C.sun, C.green][k]} stroke={INK} strokeWidth={4} />)}
        {!inBed && <Cast who="hero" pose={youK} at={P(3330, FL + 120, 0.86)} f={f} />}
        {/* gold tags around you as "billion-dollar company" lands (kitchen products) */}
        <BTag x={3000} y={FL - 400} o={pop(f, q.bd + 4) * (1 - on(f, q.tooth - 14, 6))} s={0.8} />
        <BTag x={3140} y={FL - 360} o={pop(f, q.bd + 10) * (1 - on(f, q.tooth - 14, 6))} s={0.8} />
        <BTag x={3560} y={FL - 330} o={pop(f, q.bd + 16) * (1 - on(f, q.tooth - 14, 6))} s={0.8} />
      </WShot>
      <WGrade id="mn" tint="#FFC27A" tintO={0.1} vig={0.38} />
    </g>
  )
}

// ------------------------------------------------------------ bw-four (s3–s10)
const KF = {
  s3: 's3', thinking: 's3:thinking', geniuses: 's3:geniuses', millions: 's3:millions', behind: 's3:behind',
  s4: 's4', bd4: 's4:billiondollar', biz4: 's4:business', five: 's4:five', savings: 's4:savings', pair: 's4:pair', scissors: 's4:scissors',
  s5: 's5', funny: 's5:funny', video: 's5:video', box: 's5:box', razors: 's5:razors',
  s6: 's6', both: 's6:both', worth: 's6:worth', billion: 's6:billion',
  s7: 's7', how: 's7:how', five7: 's7:five', turn: 's7:turn', billion7: 's7:billion',
  s8: 's8', genius: 's8:genius', rich: 's8:rich', understand: 's8:understand', okay: 's8:okay',
  s9: 's9', same: 's9:same', four: 's9:four', steps: 's9:steps', first: 's9:first', sale: 's9:sale', billion9: 's9:billion',
  s10: 's10', three: 's10:three', expect: 's10:expect', fourth: 's10:fourth', nobody: 's10:nobody', explains: 's10:explains',
  company: 's10:company', two: 's10:two', million: 's10:million', sold: 's10:sold', billion10: 's10:billion',
}

export const Scissors: React.FC<{ x: number; y: number; s?: number; open: number; r?: number }> = ({ x, y, s = 1, open, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g transform={`rotate(${-open * 16})`}><path d="M0 0 L150 -10 L150 4 Z" fill="#D8DEE8" stroke={INK} strokeWidth={4} /><circle cx={-50} cy={-24} r={26} fill="none" stroke={C.red} strokeWidth={12} /><path d="M0 0 L-34 -16" stroke={C.red} strokeWidth={12} /></g>
    <g transform={`rotate(${open * 16})`}><path d="M0 0 L150 10 L150 -4 Z" fill="#C8D0DC" stroke={INK} strokeWidth={4} /><circle cx={-50} cy={24} r={26} fill="none" stroke={C.red} strokeWidth={12} /><path d="M0 0 L-34 16" stroke={C.red} strokeWidth={12} /></g>
    <circle cx={0} cy={0} r={7} fill={INK} />
  </g>
)
const Jar: React.FC<{ x: number; y: number; s?: number; fill?: number; label?: string }> = ({ x, y, s = 1, fill = 1, label = '$5,000' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-70 -170 H70 V-150 Q90 -140 90 -110 V-20 Q90 0 70 0 H-70 Q-90 0 -90 -20 V-110 Q-90 -140 -70 -150 Z" fill="#DFF4FF" fillOpacity={0.6} stroke={INK} strokeWidth={5} />
    {Array.from({ length: Math.round(9 * fill) }, (_, k) => <Bill key={k} x={-40 + (k % 3) * 40} y={-30 - Math.floor(k / 3) * 34} s={0.6} r={(rr(k) - 0.5) * 40} />)}
    <rect x={-76} y={-196} width={152} height={30} rx={8} fill={C.gold} stroke={INK} strokeWidth={5} />
    <rect x={-60} y={-110} width={120} height={46} rx={8} fill={C.paper} stroke={INK} strokeWidth={4} />
    <text x={0} y={-76} textAnchor="middle" style={BB(36)} fill={INK}>{label}</text>
  </g>
)
const RazorBox: React.FC<{ x: number; y: number; s?: number; open: number }> = ({ x, y, s = 1, open }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-110} y={-110} width={220} height={110} fill="#2E3A54" stroke={INK} strokeWidth={5} />
    <path d={`M-110 -110 L${-110 - 40 * open} ${-170 + 20 * open} L${-20} ${-170 + 10 * open} L-10 -110 Z`} fill="#3A4A6A" stroke={INK} strokeWidth={5} />
    <path d={`M110 -110 L${110 + 40 * open} ${-170 + 20 * open} L20 ${-170 + 10 * open} L10 -110 Z`} fill="#3A4A6A" stroke={INK} strokeWidth={5} />
    {open > 0.5 && [-60, 0, 60].map((dx, k) => <g key={k} transform={`translate(${dx} ${-120 - 30 * open}) rotate(${(k - 1) * 14})`}><rect x={-8} y={0} width={16} height={70} rx={6} fill="#E8EEF6" stroke={INK} strokeWidth={4} /><rect x={-26} y={-16} width={52} height={20} rx={4} fill="#5AA0E8" stroke={INK} strokeWidth={4} /></g>)}
    <rect x={-80} y={-70} width={160} height={36} rx={6} fill={C.paper} stroke={INK} strokeWidth={4} />
    <text x={0} y={-43} textAnchor="middle" style={BB(30)} fill={INK}>RAZORS</text>
  </g>
)
const Tripod: React.FC<{ x: number; y: number; s?: number; rec: number; f: number }> = ({ x, y, s = 1, rec, f }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 -260 L-90 0 M0 -260 L90 0 M0 -260 L0 0" stroke={INK} strokeWidth={8} strokeLinecap="round" />
    <rect x={-80} y={-340} width={160} height={90} rx={12} fill="#3A3E4C" stroke={INK} strokeWidth={5} />
    <rect x={80} y={-320} width={50} height={50} rx={6} fill="#22262E" stroke={INK} strokeWidth={5} />
    <circle cx={-40} cy={-370} r={30} fill="#3A3E4C" stroke={INK} strokeWidth={5} /><circle cx={30} cy={-370} r={30} fill="#3A3E4C" stroke={INK} strokeWidth={5} />
    <circle cx={-50} cy={-326} r={12} fill={C.red} opacity={rec * (Math.floor(f / 12) % 2 ? 1 : 0.35)} stroke={INK} strokeWidth={3} />
  </g>
)
const Tower: React.FC<{ x: number; y: number; h: number; c: string; w?: number; topper?: React.ReactNode }> = ({ x, y, h, c, w = 260, topper }) => h <= 2 ? null : (
  <g>
    <rect x={x - w / 2} y={y - h} width={w} height={h} fill={c} stroke={INK} strokeWidth={6} />
    {Array.from({ length: Math.floor(h / 70) }, (_, j) => [0, 1, 2].map((i) => <rect key={`${j}-${i}`} x={x - w / 2 + 24 + i * (w - 48) / 3} y={y - h + 30 + j * 70} width={(w - 48) / 3 - 18} height={36} rx={4} fill="#FFF6C8" stroke={INK} strokeWidth={3} />))}
    <rect x={x - w / 2 - 14} y={y - h - 20} width={w + 28} height={24} rx={6} fill={C.gold} stroke={INK} strokeWidth={5} />
    <g transform={`translate(${x} ${y - h - 20})`}>{topper}</g>
  </g>
)
const Curtain: React.FC<{ x: number; y: number; w: number; h: number; open: number }> = ({ x, y, w, h, open }) => (
  <g>
    {[0, 1].map((side) => {
      const cw = (w / 2) * (1 - 0.85 * open)
      const x0 = side === 0 ? x : x + w - cw
      return <g key={side}><rect x={x0} y={y} width={cw} height={h} fill="#C0283E" stroke={INK} strokeWidth={5} />
        {Array.from({ length: 5 }, (_, k) => <path key={k} d={`M${x0 + (k + 0.5) * cw / 5} ${y} V${y + h}`} stroke="#8E1B2E" strokeWidth={6} />)}</g>
    })}
    <rect x={x - 20} y={y - 30} width={w + 40} height={40} rx={8} fill={C.gold} stroke={INK} strokeWidth={5} />
  </g>
)
// # the 4-step staircase in a plaza (steps light one by one; the 4th is behind a curtain)
const Stairs: React.FC<{ f: number; build: number; lit: number[]; curtain: number }> = ({ f, build, lit, curtain }) => (
  <g>
    {[0, 1, 2, 3].map((k) => {
      const x = 620 + k * 230, top = 900 - (k + 1) * 120, b = clamp01(build * 4 - k)
      if (b <= 0) return null
      const L = lit[k] ?? 0
      return <g key={k} transform={`translate(0 ${(1 - easeOut(b)) * 300})`} opacity={b}>
        <rect x={x} y={top} width={232} height={900 - top} fill={L > 0.5 ? '#FFE08A' : '#E8D4B0'} stroke={INK} strokeWidth={6} />
        <rect x={x} y={top} width={232} height={22} fill={L > 0.5 ? C.gold : '#F4E8D0'} stroke={INK} strokeWidth={5} />
        <circle cx={x + 116} cy={top + 80} r={40} fill={k === 3 ? C.coral : C.blue} stroke={INK} strokeWidth={5} />
        <text x={x + 116} y={top + 98} textAnchor="middle" style={BB(56)} fill="#FFFFFF">{k + 1}</text>
        {L > 0 && <Glow id={`st-g${k}`} x={x + 116} y={top} r={160} color="#FFE8A0" o={0.6 * L} />}
      </g>
    })}
    {build > 0.9 && <Curtain x={1310} y={360} w={260} h={540} open={curtain} />}
  </g>
)

const Four: React.FC<PieceProps> = ({ f, c }) => {
  const q = Object.fromEntries(Object.entries(KF).map(([k, v]) => [k, c(v)])) as Record<keyof typeof KF, number>
  const shot = cut(f, [[0, 'vault'], [q.s4 - 4, 'jar'], [q.s5 - 4, 'warehouse'], [q.s6 - 4, 'towers'], [q.s7 - 4, 'scale'], [q.s8 - 4, 'park'], [q.s9 - 4, 'plaza']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'vault' && (() => {
        // # a grand marble hall of "geniuses": blackboard of equations, a giant open vault spilling cash on "millions"
        const cam = camAt(f, [[q.s3 - 10, 960, 560, 1.15], [q.geniuses, 960, 540, 1.0], [q.millions, 1180, 520, 1.12]], 30)
        const rain = span(f, q.millions, q.millions + 70)
        return <WShot cam={cam}>
          <Grad id="vt-bg" top="#F4EEE4" bottom="#E4D8C4" />
          {[160, 560, 1360, 1760].map((x) => <g key={x}><rect x={x - 50} y={80} width={100} height={FL - 80} fill="#FAF6EE" stroke={INK} strokeWidth={5} />{[0, 1, 2, 3].map((k) => <path key={k} d={`M${x - 30 + k * 20} 100 V${FL - 20}`} stroke="#E4DACA" strokeWidth={5} />)}<rect x={x - 66} y={60} width={132} height={34} fill="#EDE4D4" stroke={INK} strokeWidth={5} /><rect x={x - 66} y={FL - 34} width={132} height={34} fill="#EDE4D4" stroke={INK} strokeWidth={5} /></g>)}
          <rect x={0} y={40} width={W} height={26} fill="#D8C8AE" stroke={INK} strokeWidth={5} />
          {/* blackboard of equations */}
          <rect x={250} y={180} width={240} height={180} rx={8} fill="#2E4A3E" stroke={C.wood2} strokeWidth={12} />
          <text x={370} y={240} textAnchor="middle" style={IN(26, 600)} fill="#EAF4EA">E = mc²</text><text x={370} y={286} textAnchor="middle" style={IN(22, 600)} fill="#EAF4EA">∫ x dx = x²/2</text><text x={370} y={330} textAnchor="middle" style={IN(22, 600)} fill="#EAF4EA">π r² · √2</text>
          {/* the vault */}
          <circle cx={960} cy={480} r={300} fill="#A8B0C0" stroke={INK} strokeWidth={8} />
          <circle cx={960} cy={480} r={250} fill="#3A2A20" stroke={INK} strokeWidth={6} />
          {Array.from({ length: 30 }, (_, k) => <Bill key={k} x={800 + (k % 6) * 64} y={620 - Math.floor(k / 6) * 40} s={0.9} r={(rr(k) - 0.5) * 30} />)}
          <g transform={`translate(${1260 + 60 * on(f, q.geniuses, 20)} 480) rotate(${-60 * on(f, q.geniuses, 20)})`}><circle cx={180} cy={0} r={260} fill="#C0C8D6" stroke={INK} strokeWidth={8} /><circle cx={180} cy={0} r={90} fill="#8A92A6" stroke={INK} strokeWidth={6} />{[0, 60, 120].map((a) => <rect key={a} x={170} y={-130} width={20} height={260} fill="#6A7286" transform={`rotate(${a + f * 0} 180 0)`} />)}</g>
          {Array.from({ length: 22 }, (_, k) => { const t = clamp01(rain * 1.6 - rr(k) * 0.6); return t > 0 && <Bill key={k} x={700 + rr(k + 3) * 560 + Math.sin(t * 8 + k) * 30} y={160 + t * 760} s={0.8} r={t * 300 * (rr(k) - 0.5)} o={1 - clamp01((t - 0.85) * 6)} /> })}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#D8CCB8" />
          {Array.from({ length: 10 }, (_, k) => <path key={k} d={`M${k * 200} ${FL} L${k * 200 - 80} ${H}`} stroke="#C4B8A0" strokeWidth={4} />)}
          {/* the geniuses with their money */}
          <Cast who="blInvA" pose={act(f, [[q.s3, 'confident', 'smiling'], [q.millions, 'present', 'smiling']])} at={P(1500, FL + 40, 0.82)} f={f} flip />
          <Cast who="blInvB" pose={act(f, [[q.s3, 'armsCrossed', 'smiling'], [q.millions, 'celebrate', 'smiling']])} at={P(1720, FL + 50, 0.82)} f={f} flip seed={5} />
          <Cast who="investor" pose={act(f, [[q.s3, 'idle', 'smiling'], [q.geniuses, 'pointUp', 'smiling']])} at={P(1280, FL + 30, 0.8)} f={f} flip seed={7} />
          {/* a genius light bulb over them */}
          <g transform={`translate(1490 ${260 - 20 * pop(f, q.geniuses)}) scale(${pop(f, q.geniuses)})`}><circle cx={0} cy={0} r={46} fill="#FFF0A0" stroke={INK} strokeWidth={5} /><rect x={-18} y={40} width={36} height={30} fill="#A8B0C0" stroke={INK} strokeWidth={4} /><Glow id="vt-bulb" x={0} y={0} r={120} o={0.6} /></g>
          <Cast who="hero" pose={act(f, [[q.s3, 'think', 'thinking'], [q.geniuses, 'scratchHead', 'worried'], [q.millions, 'shock', 'shocked'], [q.behind, 'despair', 'worried']])} at={P(330, FL + 60, 0.9)} f={f} />
        </WShot>
      })()}
      {shot === 'jar' && (() => {
        // # Sara's small kitchen table: a $5,000 savings jar and scissors snipping fabric
        const cam = camAt(f, [[q.s4 - 4, 960, 560, 1.0], [q.five, 760, 560, 1.25], [q.scissors - 8, 1180, 600, 1.3]], 24)
        const snip = Math.max(0, Math.sin(Math.max(0, f - q.scissors) / 4)) * on(f, q.scissors, 4)
        return <WShot cam={cam}>
          <rect width={W} height={H} fill="#FFE6D0" />
          {Array.from({ length: 20 }, (_, k) => <path key={k} d={`M${k * 100} 0 V${H}`} stroke="#FFD8BC" strokeWidth={30} />)}
          <Window id="jr-w" x={1300} y={120} w={460} h={360} />
          <Glow id="jr-sun" x={1530} y={300} r={420} o={0.4} />
          <Calendar x={260} y={260} top="1998" big="$5K" c={C.coral} />
          <rect x={430} y={170} width={300} height={200} rx={8} fill={C.paper} stroke={INK} strokeWidth={5} /><text x={580} y={230} textAnchor="middle" style={BB(32)} fill={INK}>FAX MACHINES</text><text x={580} y={272} textAnchor="middle" style={IN(22, 600)} fill={C.navy}>sales route: door to door</text><path d="M470 300 h220 M470 330 h160" stroke={C.grey} strokeWidth={6} />
          <Lamp x={960} y={80} on={1} len={80} /><Pool id="jr-p" x={960} y={760} rx={600} ry={140} o={0.35} />
          <rect x={300} y={720} width={1320} height={40} rx={10} fill={C.wood} stroke={INK} strokeWidth={6} />
          <rect x={360} y={760} width={30} height={320} fill={C.wood2} stroke={INK} strokeWidth={5} /><rect x={1530} y={760} width={30} height={320} fill={C.wood2} stroke={INK} strokeWidth={5} />
          <Jar x={760} y={720} s={1.2} fill={pop(f, q.five, 16)} />
          <g transform={`translate(${760} ${520 - 40 * pop(f, q.savings)})`} opacity={pop(f, q.savings)}><PriceTag x={0} y={0} text="SAVINGS" c={C.mint} s={0.8} /></g>
          {/* fabric on the table, being cut */}
          <path d="M1000 720 Q1080 660 1200 690 Q1320 650 1420 700 V720 Z" fill="#F4E8F0" stroke={INK} strokeWidth={5} />
          <path d={`M1060 700 L${1060 + 300 * span(f, q.scissors, q.scissors + 50)} 700`} stroke={INK} strokeWidth={4} strokeDasharray="12 10" />
          <Scissors x={1080 + 300 * span(f, q.scissors, q.scissors + 50)} y={640} s={1.1} open={snip} r={-10} />
          <Burst f={f} at={q.scissors + 6} x={1160} y={640} />
          <Plant x={1700} y={720} s={0.8} f={f} at={q.s4} />
          <rect x={0} y={1000} width={W} height={80} fill="#D9A066" />
        </WShot>
      })()}
      {shot === 'warehouse' && (() => {
        // # Dubin's small warehouse: shelves of boxes, a tripod camera recording (REC), a razor box flipping open
        const cam = camAt(f, [[q.s5 - 4, 960, 560, 1.0], [q.video - 6, 700, 520, 1.22], [q.box - 6, 1220, 620, 1.25]], 22)
        return <WShot cam={cam}>
          <rect width={W} height={H} fill="#DDE4EE" />
          {Array.from({ length: 8 }, (_, k) => <rect key={k} x={k * 260} y={0} width={20} height={H} fill="#C4CCDA" />)}
          {[0, 1, 2].map((r) => <g key={r}><rect x={60} y={170 + r * 220} width={1800} height={18} fill="#4A6A9A" stroke={INK} strokeWidth={4} />
            {Array.from({ length: 18 }, (_, k) => <Mailer key={k} x={130 + k * 100} y={146 + r * 220} s={0.72} c={['#3A6EC8', '#E8443A', '#3EB86A'][(k + r) % 3]} />)}</g>)}
          {[80, 1840].map((x) => <rect key={x} x={x - 10} y={150} width={20} height={800} fill="#3A4A6A" stroke={INK} strokeWidth={4} />)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8C0CC" />
          <path d={`M0 ${FL + 60} H${W}`} stroke={C.sun} strokeWidth={10} strokeDasharray="60 40" />
          <Tripod x={520} y={FL + 40} s={1.05} rec={on(f, q.funny, 6)} f={f} />
          <Cast who="bbDubin" pose={act(f, [[q.s5, 'talk', 'smiling', 'explain', 22], [q.funny, 'taDa', 'smiling'], [q.razors, 'present', 'smiling']])} at={P(980, FL + 50, 0.95)} f={f} flip />
          <RazorBox x={1300} y={FL - 30} s={1.1} open={on(f, q.box, 14)} />
          <rect x={1180} y={FL - 30} width={240} height={60} fill="#C49A62" stroke={INK} strokeWidth={5} />
          <Burst f={f} at={q.razors} x={1300} y={FL - 220} c={C.mint} />
          <rect x={1560} y={FL - 220} width={200} height={240} fill="#D9B07A" stroke={INK} strokeWidth={5} /><rect x={1600} y={FL - 360} width={160} height={140} fill="#E8C898" stroke={INK} strokeWidth={5} />
        </WShot>
      })()}
      {shot === 'towers' && (() => {
        // # golden-hour skyline: two gold towers shoot up from the scissors and the razor box, confetti on "billion"
        const rise = easeInOut(span(f, q.both, q.billion + 10))
        return <g>
          <Grad id="tw-sky" top="#FFB27A" bottom="#FFE6B8" />
          <Glow id="tw-sun" x={960} y={760} r={520} color="#FFF0B0" o={0.7} />
          {Array.from({ length: 14 }, (_, k) => <rect key={k} x={k * 140} y={FL - 200 - rr(k) * 260} width={120} height={400} fill={k % 2 ? '#F0B488' : '#E8A07A'} stroke={INK} strokeOpacity={0.3} strokeWidth={3} />)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#D88A5A" />
          <Tower x={620} y={FL} h={rise * 720} c={C.coral} topper={<g transform="translate(0 -50)"><Scissors x={-60} y={0} s={0.7} open={0.4} /></g>} />
          <Tower x={1300} y={FL} h={rise * 780} c={C.blue} topper={<g transform="translate(0 -10)"><RazorBox x={0} y={0} s={0.45} open={0} /></g>} />
          <g opacity={on(f, q.worth, 10)}>
            <PriceTag x={620} y={FL - rise * 720 - 190} text="$1.2B" c={C.gold} s={0.9} r={-4} />
            <PriceTag x={1300} y={FL - rise * 780 - 190} text="$1B" c={C.gold} s={0.9} r={4} />
          </g>
          <Confetti f={f} at={q.billion} />
          {Array.from({ length: 16 }, (_, k) => <Mini key={k} x={100 + k * 115} y={FL + 70} s={0.9} c={MINI_C[k % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} bob={-Math.abs(Math.sin((f - q.billion) / 5 + k)) * 14 * on(f, q.billion, 6)} />)}
        </g>
      })()}
      {shot === 'scale' && (() => {
        // # a giant brass scale in a sunny square: your $5,000 jar on one pan, a $1B gold tower on the other
        const tilt = lerp(14, -14, on(f, q.turn, 30))
        return <g>
          <Grad id="sc-sky" top="#9AD8FF" bottom="#E4F4FF" />
          {Array.from({ length: 4 }, (_, k) => <ellipse key={k} cx={200 + k * 480 + (f % 600) * 0.1} cy={130 + (k % 2) * 50} rx={110} ry={40} fill="#FFFFFF" opacity={0.9} />)}
          {Array.from({ length: 12 }, (_, k) => <rect key={k} x={k * 170} y={520 - rr(k + 4) * 180} width={150} height={460} fill={k % 2 ? '#C8D8F0' : '#B4C8E8'} stroke={INK} strokeOpacity={0.3} strokeWidth={3} />)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#E4D4B4" />
          <g transform="translate(960 300)">
            <rect x={-20} y={0} width={40} height={FL - 300} fill={C.gold2} stroke={INK} strokeWidth={5} />
            <g transform={`rotate(${tilt})`}>
              <rect x={-460} y={-14} width={920} height={28} rx={14} fill={C.gold} stroke={INK} strokeWidth={6} />
              {[-1, 1].map((sd) => <g key={sd} transform={`translate(${sd * 430} 0) rotate(${-tilt})`}>
                <path d="M0 0 L-120 220 M0 0 L120 220" stroke={INK} strokeWidth={4} />
                <path d="M-150 220 H150 Q130 270 0 270 Q-130 270 -150 220 Z" fill={C.gold} stroke={INK} strokeWidth={5} />
                {sd < 0 ? <Jar x={0} y={220} s={0.8} /> : <g><rect x={-90} y={-120} width={180} height={340} fill={C.gold} stroke={INK} strokeWidth={5} />{[0, 1, 2, 3].map((k) => <rect key={k} x={-60} y={-90 + k * 70} width={120} height={36} fill="#FFF6C8" stroke={INK} strokeWidth={3} />)}<PriceTag x={0} y={-170} text="$1B" s={0.8} /></g>}
              </g>)}
            </g>
            <circle cx={0} cy={0} r={26} fill={C.gold2} stroke={INK} strokeWidth={5} />
          </g>
          <Cast who="hero" pose={act(f, [[q.s7, 'scratchHead', 'thinking'], [q.five7, 'point', 'thinking'], [q.billion7, 'shrug', 'worried']])} at={P(1640, FL + 60, 0.9)} f={f} flip />
          <Plant x={140} y={FL + 10} s={1} f={f} at={q.s7} />
        </g>
      })()}
      {shot === 'park' && (() => {
        // # you relax on a park bench: "genius" and "rich" cards pop above and get crossed out; thumbs up on "okay"
        return <g>
          <Grad id="pk-sky" top="#86CCFF" bottom="#D8F2FF" />
          {Array.from({ length: 8 }, (_, k) => <g key={k}><rect x={60 + k * 250} y={560} width={26} height={260} fill="#8A5A3A" stroke={INK} strokeWidth={4} /><circle cx={73 + k * 250} cy={520} r={110} fill={k % 2 ? '#4CB86A' : '#3EA25A'} stroke={INK} strokeWidth={5} /></g>)}
          <rect x={0} y={780} width={W} height={H - 780} fill="#8ED27A" />
          <path d={`M0 ${FL} Q960 ${FL - 60} ${W} ${FL} V${H} H0 Z`} fill="#E8D8B0" />
          {Array.from({ length: 6 }, (_, k) => <Mini key={k} x={(200 + k * 340 + (f - q.s8) * (k % 2 ? 1.4 : -1.2)) % 2100 - 90} y={900} s={0.75} c={MINI_C[(k + 3) % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[(k + 2) % 5]} />)}
          <g transform="translate(960 970)"><rect x={-260} y={-120} width={520} height={30} rx={8} fill={C.wood} stroke={INK} strokeWidth={5} /><rect x={-260} y={-200} width={520} height={30} rx={8} fill={C.wood} stroke={INK} strokeWidth={5} /><rect x={-230} y={-90} width={20} height={90} fill={INK} /><rect x={210} y={-90} width={20} height={90} fill={INK} /></g>
          <Cast who="hero" pose={act(f, [[q.s8, 'sit', 'smiling'], [q.genius, 'sit', 'neutral'], [q.understand, 'sit', 'smiling'], [q.okay, 'thumbsUp', 'smiling']])} at={P(960, 900, 0.9)} f={f} />
          {[['GENIUS', q.genius, 640], ['RICH', q.rich, 1280]].map(([t, at, x], k) => {
            const o = pop(f, at as number), x2 = on(f, (at as number) + 14, 8)
            return <g key={k} transform={`translate(${x} ${300 - 30 * o})`} opacity={o}>
              <rect x={-150} y={-60} width={300} height={110} rx={20} fill={C.paper} stroke={INK} strokeWidth={6} />
              <text x={0} y={22} textAnchor="middle" style={BB(70)} fill={INK}>{t as string}</text>
              <path d={`M-130 -40 L${-130 + 260 * x2} ${-40 + 80 * x2}`} stroke={C.red} strokeWidth={14} strokeLinecap="round" />
              <path d={`M130 -40 L${130 - 260 * x2} ${-40 + 80 * x2}`} stroke={C.red} strokeWidth={14} strokeLinecap="round" />
            </g>
          })}
          <Burst f={f} at={q.okay} x={1060} y={560} c={C.sun} />
        </g>
      })()}
      {shot === 'plaza' && (() => {
        // # a city plaza: the 4-step staircase is built ("same four steps"), a tiny first-sale stall at the bottom,
        // # a $1B trophy at the top; three steps light; the 4th hides behind a curtain; a SALES board gets SOLD $1B
        const build = span(f, q.four - 10, q.steps + 30)
        const lit = [on(f, q.three, 8), on(f, q.three + 8, 8), on(f, q.three + 16, 8), on(f, q.sold + 6, 8)]
        const cam = camAt(f, [[q.s9 - 4, 960, 540, 1.0], [q.fourth, 1330, 520, 1.25], [q.company - 6, 1100, 540, 1.05]], 26)
        return <WShot cam={cam}>
          <Grad id="pz-sky" top="#7AC4FF" bottom="#D4EEFF" />
          {Array.from({ length: 13 }, (_, k) => <g key={k}><rect x={k * 150} y={420 - rr(k + 7) * 220} width={140} height={600} fill={['#E8C8A8', '#D8B8E8', '#B8D8E8'][k % 3]} stroke={INK} strokeOpacity={0.35} strokeWidth={3} />{Array.from({ length: 7 }, (_, j) => <rect key={j} x={k * 150 + 20} y={450 - rr(k + 7) * 220 + j * 70} width={100} height={30} fill="#FFFFFF" opacity={0.6} />)}</g>)}
          <rect x={0} y={900} width={W} height={H - 900} fill="#E8DCC4" />
          {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M${k * 170} 900 L${k * 170 - 60} ${H}`} stroke="#D4C4A8" strokeWidth={4} />)}
          <Stairs f={f} build={build} lit={lit} curtain={on(f, q.sold, 14)} />
          {/* first-sale stall at the foot */}
          <g transform="translate(380 900)" opacity={on(f, q.first, 10)}>
            <rect x={-120} y={-150} width={240} height={150} fill={C.paper} stroke={INK} strokeWidth={5} />
            <path d="M-140 -150 L-120 -210 H120 L140 -150 Z" fill={C.coral} stroke={INK} strokeWidth={5} />
            {[-80, -26, 28, 82].map((x) => <path key={x} d={`M${x - 26} -150 V-210`} stroke="#FFFFFF" strokeWidth={14} opacity={0.6} />)}
            <Coin x={0} y={-160 - 40 * pop(f, q.sale)} s={pop(f, q.sale)} />
          </g>
          {/* gold trophy at the top step */}
          <g transform={`translate(1440 ${380 - 30 * pop(f, q.billion9)}) scale(${pop(f, q.billion9)})`}>
            <path d="M-60 -120 H60 Q60 -20 0 -10 Q-60 -20 -60 -120 Z" fill={C.gold} stroke={INK} strokeWidth={6} /><rect x={-14} y={-10} width={28} height={40} fill={C.gold2} stroke={INK} strokeWidth={5} /><rect x={-50} y={28} width={100} height={22} rx={6} fill={C.gold2} stroke={INK} strokeWidth={5} />
            <text x={0} y={-66} textAnchor="middle" style={BB(44)} fill={INK}>$1B</text>
          </g>
          {/* "?" on the curtain (the fourth step nobody explains) */}
          <g transform={`translate(1440 620) scale(${pop(f, q.fourth) * (1 - on(f, q.sold, 10))})`}><circle r={70} fill={C.paper} stroke={INK} strokeWidth={6} /><text y={36} textAnchor="middle" style={BB(110)} fill={C.coral}>?</text></g>
          {/* SALES board → SOLD tag */}
          <g opacity={on(f, q.company, 10)}>
            <Board x={1720} y={560} w={300} h={220} c="#2A3240">
              <text x={0} y={-50} textAnchor="middle" style={BB(40)} fill="#9AEAD4">SALES / YEAR</text>
              <text x={0} y={40} textAnchor="middle" style={BB(96)} fill="#FFFFFF">$200M</text>
            </Board>
            <rect x={1710} y={680} width={20} height={220} fill={INK} />
          </g>
          <g transform={`translate(1720 ${560 - 200 * (1 - easeOut(span(f, q.sold, q.sold + 10)))}) rotate(-12)`} opacity={on(f, q.sold, 4)}>
            <rect x={-170} y={-60} width={340} height={120} rx={14} fill={C.red} stroke={INK} strokeWidth={6} />
            <text x={0} y={30} textAnchor="middle" style={BB(84)} fill="#FFFFFF">SOLD: $1B</text>
          </g>
          <Burst f={f} at={q.billion10} x={1720} y={560} r={180} n={8} />
          <Cast who="hero" pose={act(f, [[q.s9, 'present', 'smiling'], [q.four, 'countA', 'smiling'], [q.three, 'point', 'smiling'], [q.fourth, 'shrug', 'thinking'], [q.company, 'point', 'thinking'], [q.sold, 'shock', 'shocked']])} at={P(250, 1010, 0.86)} f={f} />
          <Plant x={1880} y={905} s={0.9} f={f} at={q.s9} />
        </WShot>
      })()}
      <WGrade id="fr" tint="#FFC27A" tintO={0.07} vig={0.35} />
      <Flash f={f} at={q.s4 - 4} /><Flash f={f} at={q.s5 - 4} /><Flash f={f} at={q.s6 - 4} /><Flash f={f} at={q.s7 - 4} /><Flash f={f} at={q.s8 - 4} /><Flash f={f} at={q.s9 - 4} />
    </g>
  )
}

export const BW_HOOK = [
  makePiece('bw-morning', 'Alive redraw, s1–s2: your flat at sunrise (bedroom | bathroom | kitchen) — you sip coffee in the kitchen while gold $1B+ tags pop on the products; the toothpaste squeezes onto a brush (tag); the coffee machine pours a steaming cup (tag); you in bed grab your lit-up phone as the alarm rings (tag)', {
    mood: 'light', Component: Morning, beats: Object.values(KM), sfx: [['s2:toothpaste', 'pop', 0.05], ['s2:coffee', 'pop', 0.05], ['s2:app', 'pop', 0.05]] }),
  makePiece('bw-four', 'Alive redraw, s3–s10: a marble hall of geniuses with an open vault raining cash; Sara\'s kitchen table with a $5,000 savings jar and scissors snipping fabric; Dubin in his warehouse with a REC tripod and a razor box popping open; two gold towers shooting up from the scissors and razors with confetti; a giant brass scale (your $5,000 jar vs a $1B tower); you on a park bench crossing out GENIUS and RICH, thumbs up; a plaza where a 4-step staircase is built from a first-sale stall to a $1B trophy, three steps light, the fourth hides behind a curtain, then a SALES $200M board gets a SOLD: $1B tag', {
    mood: 'light', Component: Four, beats: Object.values(KF), sfx: [['s4:scissors', 'tick', 0.06], ['s6:billion', 'swish', 0.07], ['s10:sold', 'pop', 0.07]] }),
]
