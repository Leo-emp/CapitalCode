// ============================================================
// "Who Actually Creates Money?" — piece mc-end (s26–s32).
// Sunset: you stand before the three buildings, wondering; the central bank at golden hour pouring notes and
// reserve blocks from its doors; the high-street bank where every customer's phone lights up with new deposits;
// the government's coin river winding through the town; the whole model city glowing, every pipe flowing;
// at a café you sketch it on a napkin and your friends are amazed; you head out into the sunset street, waving.
// ============================================================
import React from 'react'
import { lerp, easeInOut, span, clamp01 } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade } from '../story/kit'
import { INK, FL, Glow, BB, GOLD, CORAL, TEAL, MINT, SKY, CREAM, LILAC, PINK, GREEN, WOODL, Banknote, Coin, Digi, Phone, Burst, Twinkles, QBubble, pop, spring, fly, Tree, FlowArrow } from './kit'
import { GovBuilding, CBBuilding, BranchBuilding, BranchHall, Plaza, Shop, Counter } from './sets'
import { Pipe, Napkin } from './props'
import { P, beat, S } from './a'

// # sunset sky: coral → peach → butter with a low sun
const Sunset: React.FC<{ id: string; h?: number }> = ({ id, h = 1300 }) => (
  <g>
    <defs><linearGradient id={`${id}-sk`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FF8A6A" /><stop offset="55%" stopColor="#FFB48E" /><stop offset="100%" stopColor="#FFE6A8" /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={h} fill={`url(#${id}-sk)`} />
    <Glow id={`${id}-sun`} x={540} y={760} r={420} c="#FFF1B8" o={0.8} />
    <circle cx={540} cy={760} r={100} fill="#FFF1A8" stroke={INK} strokeWidth={4} />
    {[[200, 360, 1], [840, 300, 0.9], [640, 500, 0.7]].map(([cx, cy, s], k) => <path key={k} transform={`translate(${cx} ${cy}) scale(${s})`} d="M-140 0 Q-120 -30 -60 -24 Q-30 -60 20 -40 Q70 -64 110 -26 Q150 -30 160 0 Z" fill="#FFD8C2" stroke={INK} strokeWidth={4} />)}
  </g>
)

const McEnd: React.FC<PieceProps> = ({ f, c }) => {
  const s26 = c('s26'), creates = c('s26:creates')
  const s27 = c('s27'), create27 = c('s27:create'), influence27 = c('s27:influence'), supply = c('s27:supply')
  const s28 = c('s28'), digital = c('s28:digital'), every = c('s28:every')
  const s29 = c('s29'), flows = c('s29:flows'), economy = c('s29:economy')
  const s30 = c('s30'), creation = c('s30:creation'), modern = c('s30:modern'), system = c('s30:system')
  const s31 = c('s31'), know = c('s31:know'), most = c('s31:most'), never = c('s31:never')
  const s32 = c('s32'), follow = c('s32:follow'), insights = c('s32:insights')
  const shot = cut(f, [[s26, 'ask'], [s27, 'cb'], [s28, 'bank'], [s29, 'gov'], [s30, 'city'], [s31, 'cafe'], [s32, 'wave']])

  if (shot === 'ask') {
    // # so, who actually creates money? at sunset you stand before all three buildings, hand on chin
    return <Shot cam={{ x: 540, y: 980, z: lerp(1.08, 1.0, easeInOut(span(f, s26, s27))) }}>
      <Sunset id="e1" />
      <GovBuilding x={190} y={1180} s={0.4} lit={1} />
      <CBBuilding x={540} y={1140} s={0.42} sign={false} />
      <BranchBuilding x={890} y={1180} s={0.48} />
      <Plaza y0={1180} c="#F2D8B8" c2="#DDBE96" />
      <Cast who="hero" pose={act(f, [[s26, 'think', 'thinking'], [creates, 'scratchHead', 'thinking']])} at={P(540, FL, 1.15)} f={f} />
      {[190, 540, 890].map((qx, k) => <QBubble key={k} x={qx} y={620 + (k === 1 ? -40 : 0)} s={spring(f, s26 + 6 + k * 5, 12) * 0.8} o={pop(f, s26 + 6 + k * 5, 8)} />)}
      <Grade id="e1-g" tint="#FFB86B" tintO={0.06} vig={0.3} />
    </Shot>
  }
  if (shot === 'cb') {
    // # central banks create central bank money and influence the overall money supply: the temple at golden hour —
    // notes and reserve blocks pour from its open doors; the MONEY dial on the steps turns
    const out = span(f, create27, supply + 30)
    return <Shot cam={{ x: 540, y: 960, z: 1.02 }}>
      <Sunset id="e2" />
      <CBBuilding x={540} y={1180} s={0.95} doors={1} />
      <Plaza y0={1180} c="#F2D8B8" c2="#DDBE96" />
      <Glow id="e2-d" x={540} y={1000} r={360} c="#FFE9A8" o={0.6} />
      {Array.from({ length: 8 }, (_, k) => { const u = clamp01(out * 1.6 - k * 0.12), sx = k % 2 ? 1 : -1; return u > 0 && u < 1 ? (k % 3 === 0
        ? <Digi key={k} x={540 + sx * u * (220 + k * 30)} y={1020 + u * 400 - Math.sin(u * Math.PI) * 260} s={0.5} />
        : <Banknote key={k} x={540 + sx * u * (220 + k * 30)} y={1020 + u * 400 - Math.sin(u * Math.PI) * 260} s={0.6} r={u * 200 * sx} />) : null })}
      <Cast who="nwA" pose={act(f, [[s27, 'present', 'smiling'], [influence27, 'explain', 'smiling']])} at={P(200, FL, 1.0)} f={f} />
      <Grade id="e2-g" tint="#FFB86B" tintO={0.06} vig={0.3} />
    </Shot>
  }
  if (shot === 'bank') {
    // # commercial banks create much of the digital money we use every day: in the branch every customer's phone lights
    // up with a fresh deposit
    return <Shot cam={{ x: 540, y: 980, z: 1.0 }}>
      <BranchHall id="e3" />
      {[['guest', 180], ['roomie', 420], ['coder', 660], ['roomie2', 900]].map(([w, x], k) => { const at = digital + k * 5; return <g key={k}>
        <Cast who={w as string} pose={act(f, [[s28, 'read', 'neutral'], [at, 'holdUp', 'smiling']])} at={P(x as number, FL, 0.95)} f={f} flip={k % 2 === 1} />
        <Phone x={(x as number) + (k % 2 ? -50 : 50)} y={lerp(1300, 1150, pop(f, at, 10))} s={0.3} amount={['$8,400', '$2,150', '$30,000', '$640'][k]} glow={pop(f, at, 10)} />
        <Burst x={(x as number) + (k % 2 ? -50 : 50)} y={1150} t={span(f, at + 6, at + 20)} c={GOLD} r={90} n={8} /></g> })}
      <Twinkles x={80} y={900} w={920} h={300} t={pop(f, every, 14)} c={GOLD} n={10} seed={15} />
      <Grade id="e3-g" tint="#FFD8A8" tintO={0.05} vig={0.28} />
    </Shot>
  }
  if (shot === 'gov') {
    // # governments influence how money flows through the economy: from the domed building a golden river of coins
    // winds down the hill past shops and homes
    const t = span(f, flows - 6, s30)
    return <Shot cam={{ x: 540, y: lerp(940, 1000, easeInOut(span(f, s29, s30))), z: 1.0 }}>
      <Sunset id="e4" />
      <path d="M0 1000 Q260 900 540 960 Q820 900 1080 990 V1920 H0 Z" fill="#9AD67A" stroke={INK} strokeWidth={5} />
      <GovBuilding x={540} y={1000} s={0.5} lit={1} />
      <Shop x={180} y={1300} s={0.55} name="BAKERY" c="#FFB48E" /><Shop x={900} y={1300} s={0.55} name="CAFE" c={LILAC} />
      <Shop x={260} y={1620} s={0.55} name="GROCER" c={MINT} c2={CREAM} /><Shop x={820} y={1620} s={0.55} name="BOOKS" c={PINK} />
      <FlowArrow d="M540 1010 Q300 1120 420 1260 Q600 1400 380 1520 Q240 1620 560 1760" t={t} c={GOLD} w={44} len={1500} o={0.9} />
      {Array.from({ length: 6 }, (_, k) => { const u = clamp01(t * 1.3 - k * 0.1); return u > 0.05 && u < 0.98 ? <Coin key={k} x={[540, 300, 420, 600, 380, 560][Math.min(5, Math.floor(u * 6))]} y={lerp(1010, 1760, u)} s={0.5} /> : null })}
      {[[100, 1100], [980, 1100], [560, 1560]].map(([tx, ty], k) => <Tree key={k} x={tx} y={ty} s={0.4} />)}
      <Grade id="e4-g" tint="#FFB86B" tintO={0.06} vig={0.3} />
    </Shot>
  }
  if (shot === 'city') {
    // # that's how money creation works in the modern financial system: the whole model city glows at dusk, every pipe
    // flowing — central bank, high-street banks, government, shops, homes
    const t = span(f, s30, s31) * 2
    return <Shot cam={{ x: 540, y: 960, z: lerp(1.0, 1.06, easeInOut(span(f, s30, s31))) }}>
      <Sunset id="e5" h={1100} />
      <path d="M0 980 Q260 860 540 920 Q820 860 1080 960 V1920 H0 Z" fill="#9AD67A" stroke={INK} strokeWidth={6} />
      <path d="M-20 1290 Q540 1230 1100 1290" stroke="#9A98A8" strokeWidth={70} fill="none" />
      <path d="M540 1250 V1920" stroke="#9A98A8" strokeWidth={70} />
      <GovBuilding x={250} y={1170} s={0.5} lit={1} />
      <CBBuilding x={810} y={1110} s={0.5} sign={false} doors={1} />
      <BranchBuilding x={250} y={1560} s={0.5} />
      <BranchBuilding x={830} y={1560} s={0.5} c="#FFD9C2" c2={TEAL} />
      <Pipe x0={810} y0={1080} x1={320} y1={1430} t={t} on={1} />
      <Pipe x0={810} y0={1080} x1={830} y1={1430} t={t + 0.4} on={1} />
      <Pipe x0={380} y0={1470} x1={700} y1={1470} t={t + 0.2} on={1} n={2} />
      <Pipe x0={250} y0={1180} x1={230} y1={1420} t={t + 0.6} on={1} n={2} tile="coin" c={GOLD} />
      {[[90, 1060], [980, 1000], [440, 1720], [660, 1720], [80, 1700], [1000, 1700]].map(([tx, ty], k) => <Tree key={k} x={tx} y={ty} s={0.42} />)}
      <Twinkles x={100} y={900} w={880} h={800} t={pop(f, modern, 16)} c="#FFF1B8" n={14} seed={17} />
      <Burst x={540} y={1260} t={span(f, system, system + 20)} c={GOLD} r={300} n={14} />
      <Grade id="e5-g" tint="#FFB86B" tintO={0.06} vig={0.3} />
    </Shot>
  }
  if (shot === 'cafe') {
    // # now you know something most people never learn: at a café table you sketch the three buildings on a napkin;
    // your two friends lean in, amazed
    return <Shot cam={{ x: 540, y: 1000, z: lerp(1.04, 1.0, easeInOut(span(f, s31, s32))) }}>
      <rect x={0} y={0} width={1080} height={1920} fill="#FFE0C8" />
      {[200, 540, 880].map((wx) => <g key={wx}><rect x={wx - 130} y={280} width={260} height={420} rx={130} fill="#FFB48E" stroke={INK} strokeWidth={7} /><circle cx={wx} cy={560} r={50} fill="#FFF1A8" opacity={0.8} /><path d={`M${wx} 280 V700 M${wx - 130} 480 H${wx + 130}`} stroke={INK} strokeWidth={5} /></g>)}
      {[370, 710].map((px) => <g key={px}><path d={`M${px} 0 V160`} stroke={INK} strokeWidth={4} /><path d={`M${px - 60} 220 Q${px} 150 ${px + 60} 220 Z`} fill={CORAL} stroke={INK} strokeWidth={5} /><Glow id={`e6-p${px}`} x={px} y={230} r={200} c="#FFE6A0" o={0.45} /></g>)}
      <rect x={0} y={1420} width={1080} height={500} fill="#C88A5A" />
      <Cast who="roomie" pose={act(f, [[s31, 'sit', 'neutral'], [most, 'sit', 'shocked']])} at={P(170, 1440, 1.05)} f={f} />
      <Cast who="guest" pose={act(f, [[s31, 'sit', 'neutral'], [never, 'sit', 'shocked']])} at={P(910, 1440, 1.05)} f={f} flip />
      <Cast who="hero" pose={act(f, [[s31, 'explain', 'smiling'], [know, 'point', 'smiling']])} at={P(540, 1500, 1.05)} f={f} />
      <g transform="translate(540 1320)"><rect x={-330} y={-20} width={660} height={36} rx={10} fill={WOODL} stroke={INK} strokeWidth={6} /><rect x={-20} y={16} width={40} height={200} fill="#8A5A3A" stroke={INK} strokeWidth={5} /></g>
      <Napkin x={540} y={1250} s={0.7} r={-4} t={span(f, s31, most)} />
      {[[330, 1270], [760, 1270]].map(([cx, cy], k) => <g key={k} transform={`translate(${cx} ${cy})`}><path d="M-30 0 L-26 -60 H26 L30 0 Z" fill="#FFFFFF" stroke={INK} strokeWidth={4} /><path d="M26 -46 Q48 -40 40 -20" stroke={INK} strokeWidth={4} fill="none" /></g>)}
      <Twinkles x={380} y={1080} w={320} h={180} t={pop(f, never, 14)} c={GOLD} n={6} seed={19} />
      <Grade id="e6-g" tint="#FFD8A8" tintO={0.06} vig={0.3} />
    </Shot>
  }
  // # follow for more: you stroll out onto the sunset street and wave
  return <Shot cam={{ x: 540, y: 980, z: 1.0 }}>
    <Sunset id="e7" />
    <Shop x={170} y={1180} s={0.95} name="CAFE" c={LILAC} />
    <BranchBuilding x={720} y={1180} s={0.8} />
    <Plaza y0={1180} c="#F2D8B8" c2="#DDBE96" />
    <Tree x={1010} y={1300} s={0.6} />
    <Cast who="hero" pose={act(f, [[s32, 'walkA', 'smiling', 'walkB', 10], [follow + 6, 'waveA', 'smiling', 'waveB', 12]])} at={P(lerp(380, 520, span(f, s32, follow + 6)), FL, 1.15)} f={f} />
    <Twinkles x={200} y={500} w={700} h={400} t={pop(f, insights, 14)} c="#FFF1B8" n={8} seed={21} />
    <Grade id="e7-g" tint="#FFB86B" tintO={0.06} vig={0.3} />
  </Shot>
}

export const MCM_E = [
  makePiece('mc-end', 'Story Short (who creates money): at sunset you wonder before the government, the central bank and your bank; the central bank pours notes and reserve blocks from its doors; every customer\'s phone in the branch lights up with a deposit; a golden coin river winds from the government through the town; the whole model city glows with every pipe flowing; you sketch it on a café napkin, friends amazed; you wave on the sunset street',
    { canvas: 'tall', mood: 'light', Component: McEnd,
      beats: [...beat('s26', ['', 'creates']), ...beat('s27', ['', 'create', 'influence', 'supply']), ...beat('s28', ['', 'digital', 'every']),
        ...beat('s29', ['', 'flows', 'economy']), ...beat('s30', ['', 'creation', 'modern', 'system']), ...beat('s31', ['', 'know', 'most', 'never']), ...beat('s32', ['', 'follow', 'insights'])],
      scenes: [S('s26', 'three buildings', ['sunset', 'government', 'central bank', 'bank', 'question marks', 'you']),
        S('s27', 'central bank', ['sunset', 'temple', 'open doors', 'notes', 'reserve blocks', 'governor']),
        S('s28', 'branch', ['windows', 'sign', 'tellers', 'customers', 'phones']),
        S('s29', 'coin river', ['sunset', 'hills', 'government', 'four shops', 'coin river', 'trees']),
        S('s30', 'model city', ['sunset', 'roads', 'government', 'central bank', 'banks', 'pipes', 'trees']),
        S('s31', 'cafe', ['arched windows', 'pendants', 'table', 'napkin', 'cups', 'friends', 'you']),
        S('s32', 'street', ['sunset', 'cafe', 'bank', 'tree', 'you'])],
      sfx: [] }),
]
