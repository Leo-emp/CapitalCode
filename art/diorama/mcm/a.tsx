// ============================================================
// "Who Actually Creates Money?" — piece mc-hook (s1–s6).
// You in your butter-yellow kitchen hold up a banknote, then tap to pay at the café: who makes this money?
// Government plaza (? pops), the central bank (you point), your high-street bank (you drop savings into it),
// then a sunny miniature city where pipes link all three and light up on "banking system"; the central bank's
// bronze doors swing open on "here's how".
// ============================================================
import React from 'react'
import { lerp, easeInOut, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade, type At } from '../story/kit'
import { INK, FL, Glow, BB, GOLD, CORAL, TEAL, MINT, SKY, Banknote, Coin, Phone, Burst, Twinkles, QBubble, Shade, Tree, pop, spring, fly, Digi, CREAM, WOODL } from './kit'
import { Kitchen, CivicPlaza, CBStreet, BranchBuilding, GovBuilding, CBBuilding, DaySky, Plaza, Counter, Shop } from './sets'
import { Piggy, Pipe } from './props'

export const P = (x: number, y: number, s = 1.0): At => ({ x, y, scale: s })
export const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
export const S = (at: string, name: string, drawn: string[]) => ({ at, name, drawn })
const still = () => ({ x: 540, y: 960, z: 1 })

const McHook: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), creates = c('s1:creates'), money = c('s1:money'), every = c('s1:every')
  const s2 = c('s2'), government = c('s2:government')
  const s3 = c('s3'), central = c('s3:central')
  const s4 = c('s4'), banks = c('s4:banks'), savings = c('s4:savings')
  const s5 = c('s5'), answer = c('s5:answer'), banking = c('s5:banking'), works = c('s5:works')
  const s6 = c('s6'), how = c('s6:how')
  const shot = cut(f, [[s1, 'kitchen'], [every, 'cafe'], [s2, 'gov'], [s3, 'cb'], [s4, 'branch'], [s5, 'city'], [s6, 'doors']])

  if (shot === 'kitchen') {
    // # your kitchen, morning: you hold a banknote up to the window light, puzzled — who makes this?
    const up = pop(f, creates - 4, 12)
    return <Shot cam={{ x: 540, y: 980, z: lerp(1.0, 1.06, easeInOut(span(f, s1, every))) }}>
      <Kitchen id="a1" />
      <Phone x={760} y={1150} s={0.34} r={-8} amount="$1,240" />
      <Cast who="hero" pose={act(f, [[s1, 'holdUp', 'thinking'], [money, 'holdUp', 'shocked']])} at={P(420, FL, 1.3)} f={f} />
      <Banknote x={560} y={lerp(980, 820, up)} s={lerp(0.8, 1.35, up)} r={lerp(-10, 6, up)} />
      <QBubble x={250} y={760} s={spring(f, money, 14) * 0.9} o={pop(f, money, 8)} />
      <Twinkles x={480} y={700} w={200} h={200} t={span(f, money, money + 20)} c={GOLD} n={6} seed={2} />
      <Grade id="a1-g" tint="#FFE6A8" tintO={0.06} vig={0.3} />
    </Shot>
  }
  if (shot === 'cafe') {
    // # every day: at the café counter you tap your phone on the reader; the coffee is yours
    const tap = pop(f, every + 4, 8)
    return <Shot cam={{ x: 540, y: 1000, z: 1.04 }}>
      <rect x={0} y={0} width={1080} height={1920} fill="#FFE0C8" />
      {/* café back wall: menu board, shelves of cups, pendant lights */}
      <rect x={120} y={300} width={840} height={320} rx={16} fill="#2E4A3E" stroke={INK} strokeWidth={8} />
      {[0, 1, 2, 3].map((k) => <g key={k}><rect x={170} y={350 + k * 62} width={360} height={14} rx={7} fill="#F4F1E6" opacity={0.8} /><rect x={760} y={350 + k * 62} width={140} height={14} rx={7} fill={GOLD} opacity={0.9} /></g>)}
      <rect x={120} y={700} width={840} height={20} fill={WOODL} stroke={INK} strokeWidth={4} />
      {Array.from({ length: 9 }, (_, k) => <g key={k} transform={`translate(${180 + k * 90} 700)`}><path d="M-28 0 L-22 -60 H22 L28 0 Z" fill={[CORAL, TEAL, GOLD, MINT, SKY][k % 5]} stroke={INK} strokeWidth={4} /></g>)}
      {[270, 540, 810].map((px) => <g key={px}><path d={`M${px} 0 V170`} stroke={INK} strokeWidth={4} /><path d={`M${px - 60} 230 Q${px} 160 ${px + 60} 230 Z`} fill={CORAL} stroke={INK} strokeWidth={5} /><Glow id={`a2-p${px}`} x={px} y={240} r={200} c="#FFE6A0" o={0.4} /></g>)}
      <rect x={0} y={1440} width={1080} height={480} fill="#C88A5A" />
      <Cast who="roomie2" pose={act(f, [[every, 'offer', 'smiling']])} at={P(800, 1240, 1.0)} f={f} flip />
      <Counter x={540} y={1250} w={1000} c="#E0805A" />
      {/* card reader + coffee */}
      <g transform="translate(640 1226)"><rect x={-50} y={-110} width={100} height={110} rx={14} fill="#3A3448" stroke={INK} strokeWidth={5} /><rect x={-36} y={-96} width={72} height={46} rx={6} fill={tap > 0.5 ? '#5FE0A8' : '#BFE8FF'} />
        {tap > 0.5 && <path d="M-16 -74 L-4 -62 L18 -86" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />}</g>
      <g transform="translate(830 1226)"><path d="M-40 0 L-34 -90 H34 L40 0 Z" fill="#FFFFFF" stroke={INK} strokeWidth={5} /><rect x={-36} y={-70} width={72} height={26} fill={CORAL} /></g>
      <Cast who="hero" pose={act(f, [[every, 'offer', 'smiling']])} at={P(330, FL + 140, 1.4)} f={f} />
      <Burst x={640} y={1170} t={span(f, every + 4, every + 20)} c={GOLD} r={110} />
      <Grade id="a2-g" tint="#FFD8A8" tintO={0.06} vig={0.3} />
    </Shot>
  }
  if (shot === 'gov') {
    // # is it the government? the domed government building on its plaza; you look up, a ? pops
    return <Shot cam={{ x: 540, y: lerp(900, 960, easeInOut(span(f, s2, s3))), z: 1.0 }}>
      <CivicPlaza id="a3" />
      <Bench x={820} y={1420} />
      <Cast who="investorF" pose={act(f, [[s2, 'read', 'neutral']])} at={P(760, 1430, 0.85)} f={f} flip />
      <Cast who="guest2" pose={act(f, [[s2, 'walkA', 'smiling', 'walkB', 10]])} at={P(lerp(600, 680, span(f, s2, s3)), 1500, 0.9)} f={f} />
      <Cast who="hero" pose={act(f, [[s2, 'lookFar', 'thinking'], [government, 'point', 'thinking']])} at={P(220, FL, 1.05)} f={f} />
      <QBubble x={540} y={300} s={spring(f, government, 14) * 1.1} o={pop(f, government, 8)} />
      <Grade id="a3-g" tint="#FFF2C8" tintO={0.04} vig={0.26} />
    </Shot>
  }
  if (shot === 'cb') {
    // # the central bank? the marble temple with its copper roof; you point at it
    return <Shot cam={{ x: 540, y: 960, z: lerp(1.04, 1.0, easeInOut(span(f, s3, s4))) }}>
      <CBStreet id="a4" />
      <Cast who="nwB" pose={act(f, [[s3, 'walkA', 'neutral', 'walkB', 10]])} at={P(lerp(640, 560, span(f, s3, s4)), 1440, 0.85)} f={f} flip />
      <Cast who="worker" pose={act(f, [[s3, 'idle', 'smiling']])} at={P(880, 1450, 0.8)} f={f} flip />
      <Cast who="hero" pose={act(f, [[s3, 'idle', 'thinking'], [central, 'point', 'shocked']])} at={P(250, FL, 1.05)} f={f} />
      <QBubble x={540} y={330} s={spring(f, central, 14) * 1.1} o={pop(f, central, 8)} />
      <Grade id="a4-g" tint="#FFF2C8" tintO={0.04} vig={0.26} />
    </Shot>
  }
  if (shot === 'branch') {
    // # or the banks where we keep our savings? your high-street branch; you tip coins from your piggy bank
    const tip = pop(f, savings - 6, 10)
    return <Shot cam={still()}>
      <DaySky id="a5" top="#86CDF6" bottom="#EAF8FF" />
      <Shop x={110} y={1120} s={0.9} name="BAKERY" c={PEACH_} />
      <Shop x={980} y={1120} s={0.9} name="BOOKS" c="#C2A8F0" />
      <BranchBuilding x={540} y={1120} s={1.05} />
      <Plaza y0={1120} c="#EFE3CC" c2="#DCCBAA" />
      <Tree x={250} y={1260} s={0.6} /><Tree x={860} y={1260} s={0.55} c="#6ACF78" />
      <Bench x={880} y={1440} />
      <Cast who="roomie" pose={act(f, [[s4, 'sit', 'smiling']])} at={P(860, 1450, 0.85)} f={f} flip />
      <Cast who="coder" pose={act(f, [[s4, 'walkA', 'neutral', 'walkB', 10]])} at={P(lerp(160, 230, span(f, s4, s5)), 1470, 0.85)} f={f} />
      <Cast who="hero" pose={act(f, [[s4, 'carry', 'smiling'], [savings - 6, 'offer', 'smiling']])} at={P(400, FL, 1.1)} f={f} />
      <Piggy x={600} y={lerp(1290, 1260, tip)} s={0.6} r={lerp(0, -30, tip)} />
      {[0, 1, 2].map((k) => { const p = fly(f, savings + k * 4, 14, 640, 1240, 700 + k * 20, 1440, 60); return p.t > 0 && p.t < 1 ? <Coin key={k} x={p.x} y={p.y} s={0.6} spin={1 - p.t * 1.6} /> : null })}
      <QBubble x={790} y={520} s={spring(f, banks, 14) * 1.0} o={pop(f, banks, 8)} />
      <Grade id="a5-g" tint="#FFF2C8" tintO={0.04} vig={0.26} />
    </Shot>
  }
  if (shot === 'city') {
    // # it's all about how the banking system works: a sunny model city; glass pipes link government, central bank
    // and the high-street banks, and digital money starts to flow on "banking system"
    const on = pop(f, banking, 18), t = span(f, banking, banking + 120)
    return <Shot cam={{ x: 540, y: 960, z: lerp(1.08, 1.0, easeInOut(span(f, s5, s6))) }}>
      <DaySky id="a6" top="#7CC8F4" bottom="#F2FBFF" />
      {/* green hills */}
      <path d="M0 980 Q260 860 540 920 Q820 860 1080 960 V1920 H0 Z" fill="#8FD67A" stroke={INK} strokeWidth={6} />
      <path d="M0 1100 Q300 1020 560 1080 Q820 1020 1080 1090 V1920 H0 Z" fill="#76C466" opacity={0.7} />
      {/* roads between the buildings, with little cars */}
      <path d="M-20 1290 Q540 1230 1100 1290" stroke="#9A98A8" strokeWidth={70} fill="none" />
      <path d="M-20 1290 Q540 1230 1100 1290" stroke="#FFFFFF" strokeWidth={5} strokeDasharray="30 30" fill="none" />
      <path d="M540 1250 V1920" stroke="#9A98A8" strokeWidth={70} />
      <path d="M540 1260 V1920" stroke="#FFFFFF" strokeWidth={5} strokeDasharray="30 30" />
      <GovBuilding x={250} y={1170} s={0.5} />
      <CBBuilding x={810} y={1110} s={0.5} sign={false} />
      <BranchBuilding x={250} y={1560} s={0.5} name="BANK" />
      <BranchBuilding x={830} y={1560} s={0.5} name="BANK" c="#FFD9C2" c2={TEAL} />
      {[[lerp(80, 980, span(f, s5, s6)), 1300, CORAL], [lerp(1000, 120, span(f, s5, s6)), 1268, SKY]].map(([cx, cy, cc], k) => <g key={k} transform={`translate(${cx} ${cy}) scale(${k ? -0.5 : 0.5} 0.5)`}><rect x={-70} y={-50} width={140} height={46} rx={14} fill={cc as string} stroke={INK} strokeWidth={6} /><path d="M-40 -50 L-24 -84 H30 L48 -50 Z" fill="#DFF6FF" stroke={INK} strokeWidth={6} /><circle cx={-40} cy={0} r={16} fill={INK} /><circle cx={40} cy={0} r={16} fill={INK} /></g>)}
      <Pipe x0={810} y0={1080} x1={320} y1={1430} t={t} on={on} />
      <Pipe x0={810} y0={1080} x1={830} y1={1430} t={t + 0.4} on={on} />
      <Pipe x0={380} y0={1470} x1={700} y1={1470} t={t + 0.2} on={on} n={2} />
      <Pipe x0={250} y0={1180} x1={230} y1={1420} t={t + 0.6} on={on} n={2} tile="coin" c={GOLD} />
      {[[90, 1060], [980, 1000], [440, 1720], [660, 1720], [80, 1700], [1000, 1700]].map(([tx, ty], k) => <Tree key={k} x={tx} y={ty} s={0.42} c={k % 2 ? '#6ACF78' : '#4FB45E'} />)}
      {[[420, 1360, 'guest'], [680, 1600, 'roomie2'], [960, 1340, 'coder']].map(([px, py, w], k) => <Cast key={k} who={w as string} pose={act(f, [[s5, 'walkA', 'smiling', 'walkB', 10 + k * 2]])} at={P(px as number, py as number, 0.42)} f={f} flip={k === 1} />)}
      <Twinkles x={200} y={900} w={700} h={500} t={on} c={GOLD} n={10} seed={5} />
      <Grade id="a6-g" tint="#FFF2C8" tintO={0.04} vig={0.24} />
    </Shot>
  }
  // # and here's how: the central bank's bronze doors swing open, warm light floods the steps, you step in
  const open = easeInOut(span(f, s6, how + 10))
  return <Shot cam={{ x: 540, y: lerp(960, 900, open), z: lerp(1.0, 1.14, open) }}>
    <CBStreet id="a7" doors={open} />
    <Glow id="a7-door" x={540} y={940} r={lerp(120, 420, open)} c="#FFE9A8" o={0.6 * open} />
    <Cast who="hero" pose={act(f, [[s6, 'walkA', 'smiling', 'walkB', 10]])} at={P(lerp(300, 470, open), FL, 1.05)} f={f} />
    <Grade id="a7-g" tint="#FFE6A8" tintO={0.05} vig={0.28} />
  </Shot>
}
const PEACH_ = '#FFB48E'
// # a park bench
const Bench: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-110} y={-110} width={220} height={22} rx={6} fill="#C07A48" stroke={INK} strokeWidth={4} />
    <rect x={-110} y={-80} width={220} height={22} rx={6} fill="#C07A48" stroke={INK} strokeWidth={4} />
    <rect x={-120} y={-50} width={240} height={22} rx={6} fill="#DDA06C" stroke={INK} strokeWidth={4} />
    {[-96, 90].map((lx) => <rect key={lx} x={lx} y={-30} width={10} height={30} fill="#4A4458" />)}
  </g>
)

export const MCM_A = [
  makePiece('mc-hook', 'Story Short (who creates money): you hold a banknote up in your butter-yellow kitchen; you tap to pay at a café; the domed government plaza with a ?; the central bank temple, you point; your high-street bank, you tip coins from a piggy bank; a sunny model city where glass pipes of digital money link government, central bank and banks; the central bank doors swing open',
    { canvas: 'tall', mood: 'light', Component: McHook,
      beats: [...beat('s1', ['', 'creates', 'money', 'every']), ...beat('s2', ['', 'government']), ...beat('s3', ['', 'central']), ...beat('s4', ['', 'banks', 'savings']),
        ...beat('s5', ['', 'answer', 'banking', 'works']), ...beat('s6', ['', 'how'])],
      scenes: [S('s1', 'kitchen', ['window', 'cabinets', 'jars', 'clock', 'calendar', 'kettle', 'toaster', 'fruit bowl', 'banknote', 'phone', 'you']),
        S('s1:every', 'cafe pay', ['menu board', 'cups', 'pendants', 'counter', 'card reader', 'coffee', 'barista', 'you']),
        S('s2', 'government', ['dome', 'columns', 'flags', 'fountain', 'trees', 'city', 'pigeons', 'you']),
        S('s3', 'central bank', ['temple', 'copper roof', 'lions', 'lamp posts', 'guard booth', 'planters', 'you']),
        S('s4', 'branch', ['bank branch', 'awning', 'bakery', 'bookshop', 'trees', 'piggy bank', 'coins', 'you']),
        S('s5', 'model city', ['hills', 'government', 'central bank', 'two banks', 'pipes', 'digital money', 'trees']),
        S('s6', 'doors open', ['central bank', 'bronze doors', 'light', 'lamp posts', 'you'])],
      sfx: [] }),
]
