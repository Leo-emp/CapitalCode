// ============================================================
// STORY SHORT — "The Man Who Paid 10000 Bitcoin for Two Pizzas"
// (2026-11-22, job 20261121-2332_the-man-who-paid-10000-bitcoin-for-two-pizzas).
// Owner-written script (true story → the REAL mechanism → simple lottery picture → supply → ending
// question). Owner 2026-11-21: explain how bitcoin is really made (block, nonce, SHA-256, hash below
// the target, proof of work, broadcast, reward + fees, chained blocks, halving, 21M), no stand-in fable.
// Own art direction: 2010 Florida — coral sunset, palm greens, pastel stucco; Laszlo's den (warm lamp,
// beige tower PC); a bright California teen bedroom; then Laszlo's GARAGE WORKSHOP where the mechanism
// is built as real machines (pegboard, world map, workbench, cables) in cream + teal + bitcoin orange.
// Own cast drawn here (Florida T-shirts, not winter kids). No top labels; numbers only on objects
// when spoken; 2 SFX. Sources: Fortune/AP, Cointelegraph, Nakamoto (2008), Wikipedia: Bitcoin.
// ============================================================
import React from 'react'
import { on, span, easeOut, easeInOut, lerp } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { camAt, cut, Grade, LightPool, Rays, Shot, SW, SH, Tag, Wallpaper, Planks, Frame } from '../story/kit'

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))

// ------------------------------------------------------------ palette
const P = {
  coral: '#F2765A', coralD: '#C9553C', sun: '#FFC85A', peach: '#FFD9B0', sky1: '#FF9E7A', sky2: '#FFE1A8', palm: '#2E8A5A', palmD: '#1E6A44',
  teal: '#1FA39A', tealD: '#137A74', stucco: '#FFE8D0', stuccoD: '#EBCBA8', mint: '#BFEFE0', cream: '#FFF6E6', creamD: '#EADFC8',
  ink: '#26303A', wood: '#8A5232', woodL: '#B07444', woodD: '#6A3A22', btc: '#F7931A', btcD: '#C46F0A', btcL: '#FFD08A',
  beige: '#E4DCC6', beigeD: '#C4BAA0', screen: '#12302A', green: '#3FC07A', red: '#E0503A', pizza: '#F2B24A', sauce: '#D9473A', box: '#F4EAD8',
  steel: '#9AA8B4', steelD: '#6A7884', concrete: '#CFC8BC', concreteD: '#B4AC9E', peg: '#E8D2A8', blue: '#3A78C0', skin: '#F2D2B4', skin2: '#C98E64',
}
const MONO = '"Courier New", "Inter", monospace'

// ============================================================ cast (drawn for this video: summer clothes)
type Arms = 'stand' | 'hold' | 'cheer' | 'point' | 'work' | 'shrug' | 'offer' | 'think' | 'eat'
type Face = 'happy' | 'calm' | 'worried' | 'smug' | 'surprised' | 'hungry'
const HANDS: Record<Arms, [[number, number], [number, number]]> = {
  stand: [[-62, -140], [62, -140]], hold: [[-34, -200], [34, -200]], cheer: [[-96, -380], [96, -380]], point: [[-60, -140], [140, -270]],
  work: [[-40, -150], [60, -170]], shrug: [[-112, -262], [112, -262]], offer: [[-60, -140], [124, -206]], think: [[-60, -140], [22, -300]], eat: [[-60, -140], [26, -312]],
}
type Who = { shirt: string; shirtD: string; pants: string; hair: string; skin?: string; glasses?: boolean; cap?: string; long?: boolean }
const LASZLO: Who = { shirt: '#3A78C0', shirtD: '#2A5A94', pants: '#5A6470', hair: '#4A3020', glasses: true }
const TEEN: Who = { shirt: '#F2B23A', shirtD: '#C88A1A', pants: '#3A5A8A', hair: '#2A1E16', skin: '#E8B892' }
const DRIVER: Who = { shirt: '#D9473A', shirtD: '#A8352A', pants: '#2A2A34', hair: '#1A1410', skin: '#C98E64', cap: '#D9473A' }
const HACKER: Who = { shirt: '#3A3A4A', shirtD: '#22222E', pants: '#22222E', hair: '#22222E', cap: '#3A3A4A' }
const person = (w: Who, p: { x: number; y: number; s?: number; arms?: Arms; face?: Face; flip?: boolean; o?: number }) => <Person who={w} {...p} />

const Person: React.FC<{ who: Who; x: number; y: number; s?: number; arms?: Arms; face?: Face; flip?: boolean; o?: number }> = ({ who, x, y, s = 1, arms = 'stand', face = 'calm', flip, o = 1 }) => {
  const [l, r] = HANDS[arms]
  const skin = who.skin ?? P.skin
  const arm = (sx: number, [hx, hy]: [number, number]) => `M${sx} -236 Q${(sx + hx) / 2 + (sx < 0 ? -24 : 24)} ${(-236 + hy) / 2 + 12} ${hx} ${hy}`
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={o}>
      <ellipse cx={0} cy={6} rx={86} ry={16} fill="#2A1A10" opacity={0.2} />
      {/* # legs (jeans/shorts) + sneakers */}
      <path d="M-24 -10 L-28 -128 M24 -10 L28 -128" stroke={who.pants} strokeWidth={30} strokeLinecap="round" />
      <path d="M-58 -2 Q-58 -22 -30 -22 L-8 -22 L-8 0 Z" fill="#FFFFFF" stroke="#C8C8C8" strokeWidth={3} /><path d="M58 -2 Q58 -22 30 -22 L8 -22 L8 0 Z" fill="#FFFFFF" stroke="#C8C8C8" strokeWidth={3} />
      {/* # T-shirt body */}
      <path d="M-56 -124 Q-62 -230 -44 -262 L44 -262 Q62 -230 56 -124 Q0 -112 -56 -124 Z" fill={who.shirt} />
      <path d="M-56 -124 Q0 -112 56 -124 L55 -140 Q0 -128 -55 -140 Z" fill={who.shirtD} />
      <path d="M-22 -262 Q0 -244 22 -262" stroke={who.shirtD} strokeWidth={6} fill="none" />
      {/* # arms: short sleeves then skin */}
      <path d={arm(-46, l)} stroke={skin} strokeWidth={20} fill="none" strokeLinecap="round" /><path d={arm(46, r)} stroke={skin} strokeWidth={20} fill="none" strokeLinecap="round" />
      <circle cx={-50} cy={-240} r={22} fill={who.shirt} /><circle cx={50} cy={-240} r={22} fill={who.shirt} />
      <circle cx={l[0]} cy={l[1]} r={15} fill={skin} /><circle cx={r[0]} cy={r[1]} r={15} fill={skin} />
      {/* # neck + head */}
      <rect x={-14} y={-286} width={28} height={30} fill={skin} />
      <circle cx={0} cy={-338} r={58} fill={skin} />
      <ellipse cx={-58} cy={-334} rx={10} ry={14} fill={skin} /><ellipse cx={58} cy={-334} rx={10} ry={14} fill={skin} />
      {/* # hair or cap */}
      {who.cap ? <><path d="M-60 -350 Q-58 -410 0 -412 Q58 -410 60 -350 Z" fill={who.cap} /><path d="M10 -356 L96 -350 Q90 -338 10 -342 Z" fill={who.cap} opacity={0.85} /></>
        : <path d="M-60 -338 Q-66 -404 0 -406 Q60 -404 62 -344 Q40 -372 6 -370 Q-24 -380 -48 -358 Z" fill={who.hair} />}
      {/* # faces */}
      <ellipse cx={-20} cy={-336} rx={6} ry={face === 'surprised' ? 9 : 7} fill={P.ink} /><ellipse cx={20} cy={-336} rx={6} ry={face === 'surprised' ? 9 : 7} fill={P.ink} />
      {who.glasses && <g stroke={P.ink} strokeWidth={4} fill="none"><circle cx={-20} cy={-336} r={16} /><circle cx={20} cy={-336} r={16} /><path d="M-4 -336 L4 -336" /></g>}
      {face === 'happy' && <path d="M-18 -312 Q0 -294 18 -312" stroke={P.ink} strokeWidth={5} fill="none" strokeLinecap="round" />}
      {face === 'smug' && <path d="M-14 -310 Q4 -300 18 -314" stroke={P.ink} strokeWidth={5} fill="none" strokeLinecap="round" />}
      {face === 'calm' && <path d="M-12 -308 L12 -308" stroke={P.ink} strokeWidth={5} strokeLinecap="round" />}
      {face === 'worried' && <><path d="M-16 -302 Q0 -312 16 -302" stroke={P.ink} strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M-32 -362 l16 -6 M32 -362 l-16 -6" stroke={P.ink} strokeWidth={4} strokeLinecap="round" /></>}
      {face === 'surprised' && <ellipse cx={0} cy={-304} rx={9} ry={11} fill={P.ink} />}
      {face === 'hungry' && <><path d="M-16 -306 Q0 -298 16 -306" stroke={P.ink} strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M-6 -302 q6 14 12 0" fill="#E0707A" /></>}
    </g>
  )
}

// ============================================================ props
// # our coin: thick orange disc with an embossed rim and a drawn B with two bars (no font)
const Coin: React.FC<{ x: number; y: number; s?: number; o?: number; rot?: number }> = ({ x, y, s = 1, o = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <ellipse cy={8} rx={50} ry={50} fill={P.btcD} /><circle r={50} fill={P.btc} /><circle r={42} fill="none" stroke={P.btcL} strokeWidth={5} strokeDasharray="6 6" />
    <path d="M-12 -28 L-12 28 M-2 -36 L-2 -28 M10 -36 L10 -28 M-2 28 L-2 36 M10 28 L10 36" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" />
    <path d="M-12 -28 L8 -28 Q24 -28 24 -14 Q24 -2 8 -2 L-12 -2 M-12 -2 L12 -2 Q28 -2 28 13 Q28 28 10 28 L-12 28" stroke="#FFFFFF" strokeWidth={6} fill="none" strokeLinejoin="round" />
  </g>
)
// # a heap of coins: a pyramid, bottom row of 8, up to 36 coins
const Heap: React.FC<{ x: number; y: number; n: number; s?: number }> = ({ x, y, n, s = 1 }) => {
  const out: React.ReactNode[] = []
  let k = 0
  for (let r = 0; r < 8 && k < n; r++) { const w = 8 - r; for (let i = 0; i < w && k < n; i++, k++) out.push(<Coin key={k} x={(i - (w - 1) / 2) * 46} y={-r * 34} s={0.55} rot={(k * 37) % 40 - 20} />) }
  return <g transform={`translate(${x} ${y}) scale(${s})`}>{out}</g>
}
// # a pizza box (open shows the pizza); `n` = slices left
const PizzaBox: React.FC<{ x: number; y: number; s?: number; open?: number; n?: number }> = ({ x, y, s = 1, open = 0, n = 8 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-26} width={300} height={40} rx={6} fill={P.creamD} /><rect x={-150} y={-40} width={300} height={22} rx={4} fill={P.box} stroke={P.creamD} strokeWidth={3} />
    {open > 0 && <g>
      <ellipse cx={0} cy={-40} rx={128 * open + 10} ry={52 * open + 4} fill="#E8A03A" /><ellipse cx={0} cy={-42} rx={116 * open} ry={46 * open} fill={P.pizza} />
      {Array.from({ length: n }, (_, k) => <circle key={k} cx={Math.cos(k * 0.785 + 0.3) * 66 * open} cy={-42 + Math.sin(k * 0.785 + 0.3) * 26 * open} r={12 * open} fill={P.sauce} />)}
    </g>}
    {open < 1 && <path d={`M-150 -40 L150 -40 L150 ${-40 - 40 * (1 - open)} L-150 ${-40 - 40 * (1 - open)} Z`} fill={P.box} stroke={P.creamD} strokeWidth={3} />}
    {open < 0.5 && <g opacity={1 - open * 2}><circle cx={0} cy={-62} r={16} fill={P.sauce} /><path d="M-60 -56 L60 -56" stroke={P.coral} strokeWidth={5} /></g>}
  </g>
)
// # the 2010 beige tower PC with a side window, fans, LEDs and a graphics card
const Tower: React.FC<{ x: number; y: number; s?: number; f: number; from?: number; run?: boolean; glow?: number }> = ({ x, y, s = 1, f, from = 0, run = false, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {glow > 0 && <circle cx={0} cy={-200} r={240} fill={P.btc} opacity={0.25 * glow} />}
    <rect x={-120} y={-420} width={240} height={420} rx={10} fill={P.beige} stroke={P.beigeD} strokeWidth={6} />
    <rect x={-96} y={-390} width={192} height={260} rx={8} fill="#1E2A30" />
    {[[-44, -320], [44, -320]].map(([fx, fy], k) => <g key={k} transform={`translate(${fx} ${fy}) rotate(${run ? (f - from) * 31 : 0})`}><circle r={36} fill="#2E3A40" />{[0, 90, 180, 270].map((a) => <ellipse key={a} rx={9} ry={28} fill={P.steel} transform={`rotate(${a + 45})`} />)}</g>)}
    <rect x={-80} y={-250} width={160} height={40} rx={6} fill={P.green} opacity={0.85} /><rect x={-70} y={-240} width={140} height={6} fill="#1E6A3A" />
    {[0, 1, 2].map((k) => <circle key={k} cx={-60 + k * 30} cy={-90} r={8} fill={run && k <= Math.floor((f - from) / 4) % 3 ? P.green : '#7A7060'} />)}
    <rect x={20} y={-110} width={70} height={14} rx={4} fill={P.beigeD} /><rect x={20} y={-80} width={70} height={14} rx={4} fill={P.beigeD} />
  </g>
)
// # a boxy CRT monitor; children draw on the screen (screen origin = top-left, 300×220)
const Crt: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode }> = ({ x, y, s = 1, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-180 -300 L180 -300 L150 -40 L-150 -40 Z" fill={P.beigeD} /><rect x={-190} y={-330} width={380} height={290} rx={22} fill={P.beige} stroke={P.beigeD} strokeWidth={6} />
    <rect x={-150} y={-305} width={300} height={220} rx={12} fill={P.screen} />
    <g transform="translate(-150 -305)">{children}</g>
    <rect x={-60} y={-40} width={120} height={20} fill={P.beigeD} /><rect x={-110} y={-22} width={220} height={22} rx={6} fill={P.beige} />
  </g>
)
// # a modern flat mining machine (the network's miners)
const Rig: React.FC<{ x: number; y: number; s?: number; f: number; from?: number; run?: boolean; win?: number; c?: string; ok?: number }> = ({ x, y, s = 1, f, from = 0, run = true, win = 0, c = '#3A4A56', ok = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {win > 0 && <circle cy={-110} r={170} fill={P.btc} opacity={0.35 * win} />}
    <rect x={-100} y={-200} width={200} height={200} rx={12} fill={c} /><rect x={-100} y={-200} width={200} height={26} rx={10} fill="#000" opacity={0.2} />
    <g transform={`translate(0 -96) rotate(${run ? (f - from) * 41 : 0})`}><circle r={62} fill="#22303A" />{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} rx={12} ry={50} fill={P.steel} transform={`rotate(${a + 20})`} />)}<circle r={14} fill={P.steelD} /></g>
    {[0, 1, 2, 3].map((k) => <circle key={k} cx={-66 + k * 44} cy={-14} r={7} fill={run && (Math.floor((f - from) / 3) + k) % 4 === 0 ? P.green : '#5A6A76'} />)}
    {ok > 0 && <g transform="translate(70 -190)" opacity={ok}><circle r={34} fill={P.green} /><path d="M-16 0 L-4 12 L18 -12" stroke="#FFFFFF" strokeWidth={8} fill="none" strokeLinecap="round" /></g>}
  </g>
)
// # a block: a sturdy glass crate with a wooden frame; `slips` papers inside; `seal` 0..1 lid + green seal
const Block: React.FC<{ x: number; y: number; s?: number; slips?: number; seal?: number; red?: number; code?: string[]; o?: number }> = ({ x, y, s = 1, slips = 0, seal = 0, red = 0, code, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-130} y={-200} width={260} height={200} rx={10} fill="#DFF4F2" opacity={0.75} stroke={P.wood} strokeWidth={12} />
    {red > 0 && <rect x={-130} y={-200} width={260} height={200} rx={10} fill={P.red} opacity={0.45 * red} />}
    {Array.from({ length: Math.min(10, Math.floor(slips)) }, (_, k) => <g key={k} transform={`translate(${-80 + (k % 4) * 52} ${-40 - Math.floor(k / 4) * 46}) rotate(${(k * 23) % 30 - 15})`}><rect x={-26} y={-16} width={52} height={32} rx={3} fill={P.cream} stroke={P.creamD} strokeWidth={3} /><circle cx={-12} cy={0} r={7} fill={P.btc} /><rect x={0} y={-4} width={18} height={6} fill={P.steelD} /></g>)}
    <rect x={-142} y={-214 - 30 * (1 - seal)} width={284} height={24} rx={6} fill={P.woodL} opacity={seal > 0 ? 1 : 0.0} />
    {code && <g>{code.map((cc, k) => <rect key={k} x={-110 + k * 22} y={-240} width={18} height={26} rx={3} fill={cc} />)}</g>}
  </g>
)
// # a little paper payment slip (a transaction)
const Slip: React.FC<{ x: number; y: number; s?: number; rot?: number; ok?: number }> = ({ x, y, s = 1, rot = 0, ok = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-40} y={-26} width={80} height={52} rx={4} fill={P.cream} stroke={P.creamD} strokeWidth={3} />
    <circle cx={-20} cy={0} r={11} fill={P.btc} /><rect x={-2} y={-10} width={32} height={6} fill={P.steelD} /><rect x={-2} y={4} width={22} height={6} fill={P.steel} />
    {ok > 0 && <path d="M14 14 L22 22 L38 4" stroke={P.green} strokeWidth={6} fill="none" opacity={ok} strokeLinecap="round" />}
  </g>
)
// # deterministic hex string for a hash: `zeros` leading zeros
const HEX = '0123456789abcdef'
const hexStr = (seed: number, zeros = 0, len = 32) => {
  let x = (Math.floor(seed) * 2654435761 + 977) >>> 0, s = '0'.repeat(zeros)
  while (s.length < len) { x = (Math.imul(x, 1103515245) + 12345) >>> 0; s += HEX[(x >>> 16) & 15] }
  return s
}
// # a barcode of colour stripes standing for a block's hash (so "reference" can be shown as a matching code, not text)
const CODE_C = ['#F7931A', '#1FA39A', '#3A78C0', '#E0503A', '#9A6AE8', '#3FC07A', '#F2B23A', '#26303A']
const codeOf = (seed: number) => Array.from({ length: 10 }, (_, k) => CODE_C[(seed * 7 + k * k * 3 + k * seed) % CODE_C.length])

// ============================================================ sets
// # a palm tree
const Palm: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = P.palm }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0 Q-20 -200 24 -420" stroke="#8A6A4A" strokeWidth={26} fill="none" strokeLinecap="round" />
    {[-150, -100, -40, 30, 90, 140].map((a, k) => <path key={k} d="M0 0 Q90 -40 180 30 Q90 -10 0 14 Z" fill={k % 2 ? c : P.palmD} transform={`translate(24 -420) rotate(${a})`} />)}
    <circle cx={30} cy={-410} r={16} fill="#6A4A2A" /><circle cx={12} cy={-404} r={14} fill="#6A4A2A" />
  </g>
)
// # Florida street at sunset: coral sky, sun on the horizon, palms, a pastel stucco house with a lit window, mailbox, car
const Street: React.FC<{ id: string; children?: React.ReactNode }> = ({ id, children }) => (
  <g>
    <defs><linearGradient id={`${id}-s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F2766A" /><stop offset="0.6" stopColor={P.sky1} /><stop offset="1" stopColor={P.sky2} /></linearGradient></defs>
    <rect width={SW} height={SH} fill={`url(#${id}-s)`} />
    <circle cx={260} cy={980} r={150} fill="#FFE7A0" opacity={0.95} />
    {[[700, 300, 1], [300, 460, 0.8], [880, 620, 0.6]].map(([x, y, s], k) => <g key={k} transform={`translate(${x} ${y}) scale(${s})`} opacity={0.7}><ellipse rx={130} ry={30} fill="#FFD0B0" /><ellipse cx={-70} cy={-16} rx={70} ry={26} fill="#FFD0B0" /></g>)}
    {[0, 1, 2, 3, 4, 5].map((k) => <path key={k} d={`M${120 + k * 170} ${260 + (k % 3) * 40} q12 -10 24 0 q12 -10 24 0`} stroke="#6A3A4A" strokeWidth={4} fill="none" opacity={0.5} />)}
    {/* # far rooftops */}
    {[[0, 1020, 220], [200, 1040, 180], [760, 1030, 200], [940, 1010, 160]].map(([x, y, w], k) => <rect key={k} x={x} y={y} width={w} height={200} fill="#C98A7A" opacity={0.6} />)}
    {/* # the house */}
    <rect x={330} y={900} width={560} height={420} fill={P.stucco} />
    <path d="M300 910 L610 740 L920 910 Z" fill={P.coralD} />
    {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${330 + k * 100} ${900 - (k < 3 ? k : 5 - k) * 48} l90 0`} stroke="#A8412E" strokeWidth={5} opacity={0.6} />)}
    <rect x={400} y={1010} width={180} height={150} rx={6} fill="#FFD77A" stroke={P.wood} strokeWidth={8} /><path d="M490 1010 L490 1160 M400 1085 L580 1085" stroke={P.wood} strokeWidth={6} />
    <rect x={680} y={1060} width={130} height={260} rx={6} fill={P.teal} /><circle cx={786} cy={1190} r={8} fill={P.sun} />
    <rect x={640} y={1310} width={210} height={16} fill={P.stuccoD} />
    {/* # lawn, path, street */}
    <rect y={1320} width={SW} height={240} fill="#6ABF6A" /><path d="M700 1320 L820 1320 L900 1560 L640 1560 Z" fill="#E8D8B8" />
    <rect y={1560} width={SW} height={SH - 1560} fill="#5A5A64" />
    {Array.from({ length: 5 }, (_, k) => <rect key={k} x={40 + k * 230} y={1720} width={120} height={14} rx={6} fill="#F2E2A0" />)}
    {/* # flamingo, mailbox, hedges */}
    <g transform="translate(240 1380)"><path d="M0 0 L0 -60 M10 0 L4 -60" stroke="#E86A8A" strokeWidth={6} /><ellipse cx={4} cy={-80} rx={38} ry={24} fill="#F28AA8" /><path d="M30 -90 Q50 -140 30 -150" stroke="#F28AA8" strokeWidth={10} fill="none" /><circle cx={30} cy={-152} r={12} fill="#F28AA8" /></g>
    <g transform="translate(140 1560)"><rect x={-6} y={-130} width={12} height={130} fill={P.wood} /><rect x={-40} y={-180} width={80} height={56} rx={26} fill={P.blue} /><rect x={30} y={-200} width={8} height={36} fill={P.red} /></g>
    {[[360, 1330], [920, 1330]].map(([x, y], k) => <ellipse key={k} cx={x} cy={y} rx={110} ry={50} fill={P.palmD} />)}
    <Palm x={120} y={1330} s={1.25} /><Palm x={980} y={1340} s={1.1} c="#3A9A6A" />
    {children}
  </g>
)
// # Laszlo's den: warm wallpaper, window to the palm-lit dusk, shelves, posters, a desk with the CRT + tower, lamp
const DEN_Y = 1560
const Den: React.FC<{ id: string; children?: React.ReactNode; night?: boolean; desk?: React.ReactNode }> = ({ id, children, night, desk }) => (
  <g>
    <rect width={SW} height={SH} fill={night ? '#3A4A6A' : '#F7D9B8'} />
    <Wallpaper h={DEN_Y} c={night ? '#5A6A8A' : '#E8B890'} o={0.5} step={80} kind="leaf" />
    {/* # window */}
    <g transform="translate(790 520)"><rect x={-190} y={-200} width={380} height={380} rx={8} fill={night ? '#1E2A4A' : '#FFB08A'} stroke={P.wood} strokeWidth={14} />
      {night ? <circle cx={90} cy={-100} r={40} fill="#FFF1C8" /> : <circle cx={60} cy={60} r={70} fill="#FFE7A0" />}
      <g transform="translate(-60 180) scale(0.6)"><Palm x={0} y={0} c={night ? '#16202E' : '#7A4A4A'} /></g>
      <path d="M0 -200 L0 180 M-190 -10 L190 -10" stroke={P.wood} strokeWidth={10} />
      <path d="M-210 -220 L-150 -220 L-150 200 L-230 200 Z" fill={P.teal} opacity={0.9} /><path d="M210 -220 L150 -220 L150 200 L230 200 Z" fill={P.teal} opacity={0.9} /></g>
    {/* # shelf with books + a trophy, posters */}
    <rect x={60} y={480} width={360} height={18} fill={P.woodD} />
    {Array.from({ length: 8 }, (_, k) => <rect key={k} x={70 + k * 40} y={360 + (k % 3) * 12} width={32} height={120 - (k % 3) * 12} fill={['#3A78C0', P.coral, P.teal, '#F2B23A', '#7A5AA8', P.palm, '#C9553C', '#5A6470'][k]} />)}
    <rect x={60} y={720} width={360} height={18} fill={P.woodD} />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={80 + k * 50} y={610 + (k % 2) * 14} width={40} height={110 - (k % 2) * 14} fill={['#5A6470', '#F2B23A', P.teal, P.coral, '#3A78C0', '#8A6A4A'][k]} />)}
    <Frame x={240} y={900} w={220} h={170} c={P.woodD} art="#BFE6F5" />
    {/* # floor + rug */}
    <Planks y={DEN_Y} a={night ? '#7A5A44' : '#C88A5A'} b={night ? '#5A4030' : '#A86A40'} />
    <ellipse cx={540} cy={1760} rx={460} ry={90} fill={night ? '#5A3A5A' : P.coral} opacity={0.7} /><ellipse cx={540} cy={1760} rx={380} ry={64} fill="none" stroke={P.sun} strokeWidth={6} opacity={0.6} />
    {desk}
    {night && <LightPool id={`${id}-lamp`} x={360} y={1200} rx={420} ry={380} color="#FFD98A" o={0.22} />}
    {children}
  </g>
)
// # the desk with the CRT and the beige tower PC; `screen` draws on the CRT
const Desk: React.FC<{ f: number; screen?: React.ReactNode; run?: boolean; from?: number; glow?: number }> = ({ f, screen, run, from = 0, glow = 0 }) => (
  <g>
    <rect x={180} y={1250} width={620} height={30} rx={6} fill={P.woodL} /><rect x={200} y={1280} width={26} height={280} fill={P.wood} /><rect x={754} y={1280} width={26} height={280} fill={P.wood} />
    <Crt x={440} y={1250} s={0.95}>{screen}</Crt>
    <rect x={330} y={1222} width={230} height={26} rx={6} fill={P.beige} stroke={P.beigeD} strokeWidth={3} />
    {/* # lamp + mug + snack wrappers */}
    <g transform="translate(700 1250)"><rect x={-40} y={-10} width={80} height={10} fill={P.ink} /><path d="M0 -10 L-30 -150" stroke={P.ink} strokeWidth={8} /><path d="M-80 -150 L20 -150 L-10 -210 L-50 -210 Z" fill={P.teal} /></g>
    <g transform="translate(610 1250)"><rect x={-24} y={-56} width={48} height={56} rx={6} fill={P.coral} /><path d="M24 -44 q20 6 0 26" stroke={P.coral} strokeWidth={6} fill="none" /></g>
    <Tower x={900} y={1560} s={0.8} f={f} run={run} from={from} glow={glow} />
  </g>
)
// # the forum post on the CRT: a window, a pizza drawing and the offer amount
const Post: React.FC<{ f: number; at: number; amt?: number; pz?: number }> = ({ f, at, amt = 0, pz = 0 }) => (
  <g opacity={on(f, at, 8)}>
    <rect x={14} y={14} width={272} height={192} rx={6} fill="#E8EEF2" /><rect x={14} y={14} width={272} height={26} rx={6} fill="#3A78C0" />
    <circle cx={30} cy={27} r={6} fill="#FFFFFF" /><rect x={44} y={22} width={110} height={10} rx={4} fill="#BFD6F2" />
    <rect x={30} y={56} width={160} height={10} rx={4} fill={P.steel} /><rect x={30} y={76} width={120} height={10} rx={4} fill={P.steel} />
    {pz > 0 && <g transform="translate(230 110)" opacity={pz}><circle r={40} fill="#E8A03A" /><circle r={34} fill={P.pizza} /><circle cx={-12} cy={-8} r={7} fill={P.sauce} /><circle cx={12} cy={10} r={7} fill={P.sauce} /><circle cx={14} cy={-14} r={6} fill={P.sauce} /></g>}
    {amt > 0 && <text x={30} y={180} fill={P.btcD} opacity={amt} style={{ font: '900 54px "Bebas Neue", "Inter"' }}>10,000 BTC</text>}
  </g>
)
// # the California teen's bedroom: sunny window with hills, surfboard, band poster, bed, laptop on a desk
const Bedroom: React.FC<{ id: string; children?: React.ReactNode }> = ({ id, children }) => (
  <g>
    <rect width={SW} height={SH} fill="#BFE8F0" />
    <Wallpaper h={1540} c="#FFFFFF" o={0.35} step={70} kind="dot" />
    <g transform="translate(300 560)"><rect x={-220} y={-220} width={440} height={400} rx={8} fill="#8ED8F8" stroke="#FFFFFF" strokeWidth={16} />
      <circle cx={120} cy={-110} r={56} fill="#FFE7A0" /><path d="M-220 120 Q-100 20 20 100 Q120 40 220 110 L220 180 L-220 180 Z" fill="#E8C070" /><path d="M-220 150 Q-60 90 220 160 L220 180 L-220 180 Z" fill="#C9A050" />
      <path d="M0 -220 L0 180" stroke="#FFFFFF" strokeWidth={10} /></g>
    <g transform="translate(860 700) rotate(12)"><ellipse rx={70} ry={330} fill={P.coral} /><ellipse rx={70} ry={330} fill="none" stroke="#FFFFFF" strokeWidth={8} /><path d="M0 -320 L0 320" stroke="#FFFFFF" strokeWidth={10} /></g>
    <Frame x={600} y={420} w={180} h={240} c="#3A3A4A" art="#F2B23A" />
    <rect y={1540} width={SW} height={SH - 1540} fill="#8A9AB0" /><Wallpaper y={1540} h={SH - 1540} c="#7A8AA0" o={0.6} step={60} kind="diamond" />
    {/* # bed */}
    <rect x={560} y={1180} width={520} height={220} rx={20} fill="#F4F0E6" /><rect x={560} y={1240} width={520} height={200} rx={20} fill={P.teal} /><rect x={580} y={1150} width={160} height={70} rx={30} fill="#FFFFFF" />
    <rect x={560} y={1440} width={520} height={30} fill={P.woodD} />
    {/* # desk + laptop */}
    <rect x={40} y={1260} width={420} height={26} fill={P.woodL} /><rect x={60} y={1286} width={20} height={260} fill={P.wood} /><rect x={420} y={1286} width={20} height={260} fill={P.wood} />
    <path d="M140 1258 L360 1258 L380 1272 L120 1272 Z" fill="#B8C0C8" /><rect x={150} y={1110} width={200} height={146} rx={8} fill="#B8C0C8" /><rect x={162} y={1120} width={176} height={126} rx={4} fill="#E8EEF2" />
    <rect x={172} y={1128} width={156} height={16} rx={3} fill="#3A78C0" /><circle cx={290} cy={1196} r={30} fill={P.pizza} /><circle cx={282} cy={1188} r={6} fill={P.sauce} /><circle cx={300} cy={1204} r={6} fill={P.sauce} />
    {children}
  </g>
)
// # Laszlo's front porch at dusk: teal door, porch light, potted palms
const Porch: React.FC<{ id: string; open: number; children?: React.ReactNode }> = ({ id, open, children }) => (
  <g>
    <rect width={SW} height={SH} fill={P.stucco} />
    <Wallpaper h={1560} c={P.stuccoD} o={0.6} step={64} kind="dot" />
    <rect x={300} y={560} width={480} height={1000} fill="#5A3A2A" />
    <g transform={`translate(300 560) scale(${1 - 0.75 * open} 1)`}><rect width={480} height={1000} fill={P.teal} stroke={P.tealD} strokeWidth={10} />{[0, 1].map((k) => <rect key={k} x={60} y={60 + k * 460} width={360} height={380} rx={10} fill="none" stroke={P.tealD} strokeWidth={10} />)}<circle cx={420} cy={520} r={16} fill={P.sun} /></g>
    <rect x={270} y={530} width={540} height={40} fill={P.stuccoD} />
    <g transform="translate(900 520)"><rect x={-30} y={-60} width={60} height={110} rx={10} fill={P.sun} stroke={P.ink} strokeWidth={6} /><rect x={-6} y={-90} width={12} height={34} fill={P.ink} /></g>
    <LightPool id={`${id}-pl`} x={900} y={600} rx={300} ry={300} color="#FFE7A0" o={0.35} />
    <rect y={1560} width={SW} height={SH - 1560} fill="#C8A888" /><Planks y={1560} a="#C8A888" b="#A88868" />
    <rect x={240} y={1560} width={600} height={50} fill="#A8412E" /><rect x={280} y={1570} width={520} height={30} fill="#C9553C" />
    {[110, 980].map((x, k) => <g key={k} transform={`translate(${x} 1560)`}><path d="M-60 0 L-46 -120 L46 -120 L60 0 Z" fill={P.coralD} /><g transform="translate(0 -120) scale(0.55)"><Palm x={0} y={0} /></g></g>)}
    {children}
  </g>
)
// # the garage workshop: pegboard wall with tools, a big world map, fluorescent tubes, workbench, concrete floor
const LAB_Y = 1560
const Lab: React.FC<{ id: string; children?: React.ReactNode; map?: boolean; bench?: boolean; dim?: number }> = ({ id, children, map = true, bench = true, dim = 0 }) => (
  <g>
    <rect width={SW} height={SH} fill="#F4E6CC" />
    {/* # pegboard */}
    <rect x={0} y={160} width={SW} height={1100} fill={P.peg} />
    {Array.from({ length: 14 }, (_, r) => Array.from({ length: 15 }, (_, k) => <circle key={`${r}-${k}`} cx={30 + k * 72} cy={200 + r * 76} r={6} fill="#C8B080" />))}
    {/* # hanging tools: wrench, hammer, saw, coil of cable */}
    <g transform="translate(90 300)"><rect x={-10} y={0} width={20} height={150} rx={6} fill={P.steelD} /><circle cx={0} cy={0} r={26} fill="none" stroke={P.steelD} strokeWidth={14} /></g>
    <g transform="translate(990 300)"><rect x={-8} y={0} width={16} height={160} rx={4} fill={P.woodL} /><rect x={-40} y={-10} width={80} height={36} rx={6} fill={P.steelD} /></g>
    <g transform="translate(990 900)"><circle r={60} fill="none" stroke={P.coral} strokeWidth={16} /><circle r={36} fill="none" stroke={P.coral} strokeWidth={12} /></g>
    <g transform="translate(90 900)"><path d="M0 0 L0 180 L30 180 L30 0 Z" fill={P.steel} /><path d="M0 0 L-24 -30 L54 -30 L30 0 Z" fill={P.red} /></g>
    {/* # world map */}
    {map && <g transform="translate(540 600)">
      <rect x={-380} y={-260} width={760} height={460} rx={10} fill="#BFE6F0" stroke={P.woodD} strokeWidth={14} />
      <path d="M-330 -170 Q-260 -230 -170 -190 Q-120 -120 -160 -60 Q-190 20 -150 80 Q-170 120 -200 60 Q-260 0 -290 -60 Q-340 -110 -330 -170 Z" fill="#7AC08A" />
      <path d="M-150 80 Q-110 100 -100 150 Q-120 190 -150 170 Q-170 130 -150 80 Z" fill="#7AC08A" />
      <path d="M-20 -200 Q40 -230 80 -190 Q70 -150 20 -140 Q-10 -120 0 -60 Q40 -20 30 60 Q0 130 -30 60 Q-60 -20 -40 -100 Q-50 -160 -20 -200 Z" fill="#7AC08A" />
      <path d="M90 -200 Q200 -240 320 -180 Q340 -120 260 -90 Q220 -40 160 -70 Q100 -110 90 -200 Z" fill="#7AC08A" />
      <path d="M230 60 Q290 40 320 90 Q300 140 250 120 Z" fill="#7AC08A" />
    </g>}
    {/* # fluorescent tubes */}
    {[300, 780].map((x, k) => <g key={k}><rect x={x - 150} y={60} width={300} height={30} rx={14} fill="#FFFFF0" /><rect x={x - 160} y={50} width={320} height={10} fill={P.steelD} /></g>)}
    <Rays id={`${id}-r`} x={540} y={60} angle={0} len={1500} n={3} color="#FFFFF0" o={0.08} />
    {/* # cables along the wall + a power socket */}
    <path d="M0 1240 Q300 1210 540 1250 Q800 1290 1080 1230" stroke={P.ink} strokeWidth={10} fill="none" opacity={0.7} />
    <g transform="translate(980 1180)"><rect x={-40} y={-50} width={80} height={100} rx={10} fill="#FFFFFF" stroke={P.creamD} strokeWidth={4} /><rect x={-14} y={-26} width={8} height={22} fill={P.ink} /><rect x={6} y={-26} width={8} height={22} fill={P.ink} /></g>
    {/* # concrete floor with oil stains */}
    <rect y={LAB_Y} width={SW} height={SH - LAB_Y} fill={P.concrete} />
    {[[200, 1700, 90], [760, 1820, 120], [520, 1640, 60]].map(([x, y, r], k) => <ellipse key={k} cx={x} cy={y} rx={r} ry={r * 0.3} fill={P.concreteD} />)}
    {bench && <g><rect x={20} y={1250} width={1040} height={40} rx={6} fill={P.woodL} /><rect x={20} y={1290} width={1040} height={20} fill={P.wood} />
      <rect x={60} y={1310} width={30} height={250} fill={P.wood} /><rect x={990} y={1310} width={30} height={250} fill={P.wood} /><rect x={60} y={1460} width={960} height={14} fill={P.woodD} /></g>}
    {dim > 0 && <rect width={SW} height={SH} fill="#1E2A3A" opacity={0.5 * dim} />}
    {children}
  </g>
)
// # map pin positions (world map placed at 540,600)
const PINS = [[340, 560], [400, 720], [560, 470], [570, 610], [710, 470], [820, 520], [800, 660], [460, 470]] as const
const FLA = [380, 600] as const

// ============================================================ 1: the deal (s1–s5)
const PzHook: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), y2010 = c('s1:2010'), florida = c('s1:florida')
  const s2 = c('s2'), hungry = c('s2:hungry'), posted = c('s2:posted'), online = c('s2:online'), pay = c('s2:pay'), ten = c('s2:ten'), pizzas = c('s2:pizzas')
  const s3 = c('s3'), took = c('s3:took'), deal = c('s3:deal'), arranged = c('s3:arranged'), delivered = c('s3:delivered')
  const s4 = c('s4'), worth = c('s4:worth'), fortyone = c('s4:fortyone')
  const s5 = c('s5'), today = c('s5:today'), half = c('s5:half'), billion = c('s5:billion'), price = c('s5:price')
  const shot = cut(f, [[s1, 'street'], [s2, 'den'], [s3, 'teen'], [arranged, 'door'], [s4, 'table']])
  if (shot === 'street') {
    // # sunset over a Florida street: the camera drifts toward Laszlo's lit window; the plate says FLORIDA, the calendar sign 2010
    const cam = camAt(f, [[s1, 540, 1000, 1], [florida, 560, 1050, 1.12]], 40)
    return (
      <g>
        <Shot cam={cam}>
          <Street id="pzs">
            {/* # a parked 2000s sedan with a Florida plate */}
            <g transform="translate(560 1680)">
              <path d="M-260 0 L-250 -90 Q-200 -170 -80 -170 L120 -170 Q200 -170 250 -90 L270 0 Z" fill="#E8E0D0" /><path d="M-180 -100 Q-150 -150 -80 -150 L40 -150 L40 -100 Z M60 -150 L120 -150 Q180 -150 210 -100 L60 -100 Z" fill="#8ED8F8" />
              <circle cx={-160} cy={0} r={50} fill={P.ink} /><circle cx={160} cy={0} r={50} fill={P.ink} /><circle cx={-160} cy={0} r={20} fill={P.steel} /><circle cx={160} cy={0} r={20} fill={P.steel} />
              <rect x={-70} y={-60} width={140} height={50} rx={6} fill="#FFFFFF" stroke={P.ink} strokeWidth={3} />
              <text x={0} y={-24} textAnchor="middle" fill={P.teal} opacity={on(f, florida, 8)} style={{ font: '900 30px "Inter"' }}>FLORIDA</text>
            </g>
            {/* # a little yard sign with the year */}
            <g transform="translate(960 1500)" opacity={on(f, y2010, 8)}><rect x={-6} y={0} width={12} height={70} fill={P.wood} /><rect x={-80} y={-60} width={160} height={70} rx={8} fill={P.cream} stroke={P.coralD} strokeWidth={5} />
              <text x={0} y={-10} textAnchor="middle" fill={P.coralD} style={{ font: '900 50px "Bebas Neue", "Inter"' }}>MAY 2010</text></g>
          </Street>
        </Shot>
        <Grade id="pzs" tint="#FF9E7A" tintO={0.08} vig={0.4} />
      </g>
    )
  }
  if (shot === 'den') {
    // # Laszlo at his desk, stomach rumbling; he types a post — a pizza and "10,000 BTC" appear on the CRT
    const cam = camAt(f, [[s2, 540, 1100, 1], [posted, 470, 1050, 1.18], [pizzas, 500, 1080, 1.12]], 30)
    const growl = f >= hungry ? on(f, hungry, 6) * (1 - span(f, posted, posted + 8)) : 0
    return (
      <g>
        <Shot cam={cam}>
          <Den id="pzd" desk={<Desk f={f} screen={f >= posted ? <Post f={f} at={posted} pz={on(f, pizzas, 8)} amt={on(f, ten, 8)} /> : <g>{[0, 1, 2, 3].map((k) => <rect key={k} x={20} y={20 + k * 26} width={120 + k * 20} height={10} fill={P.green} opacity={0.7} />)}</g>} />}>
            {person(LASZLO, { x: 620, y: 1720, s: 1.05, arms: f >= posted ? 'work' : f >= hungry ? 'hold' : 'stand', face: f >= pay ? 'smug' : f >= hungry ? 'hungry' : 'calm', flip: true })}
            {/* # stomach rumble lines */}
            {growl > 0 && <g opacity={growl}>{[0, 1, 2].map((k) => <path key={k} d={`M${680 + k * 20} ${1560 - k * 14} q14 -10 0 -20 q-14 -10 0 -20`} stroke={P.ink} strokeWidth={4} fill="none" />)}</g>}
            {/* # the click of "post": a little send arrow flying off the screen */}
            {f >= online && f < online + 20 && <path d={`M${560 + (f - online) * 10} ${1080 - (f - online) * 8} l30 -10 l-10 30 z`} fill={P.btc} />}
          </Den>
        </Shot>
        <Grade id="pzd" tint="#FFB86B" tintO={0.08} vig={0.45} />
      </g>
    )
  }
  if (shot === 'teen') {
    // # a sunny California bedroom: the 19-year-old sees the post on his laptop and grabs his phone to order
    const cam = camAt(f, [[s3, 540, 1000, 1], [took, 400, 1100, 1.1]], 26)
    return (
      <g>
        <Shot cam={cam}>
          <Bedroom id="pzt">
            {person(TEEN, { x: 470, y: 1780, s: 1.05, arms: f >= deal ? 'cheer' : f >= took ? 'point' : 'stand', face: f >= took ? 'happy' : 'surprised', flip: true })}
          </Bedroom>
        </Shot>
        <Grade id="pzt" tint="#FFE7C0" tintO={0.05} vig={0.35} />
      </g>
    )
  }
  if (shot === 'door') {
    // # Laszlo's porch: the door opens, a delivery driver hands over two pizza boxes
    const open = easeOut(span(f, arranged, arranged + 14))
    const hand = easeInOut(span(f, delivered - 6, delivered + 12))
    return (
      <g>
        <Shot cam={camAt(f, [[arranged, 540, 1100, 1], [delivered, 560, 1150, 1.06]], 24)}>
          <Porch id="pzp" open={open}>
            {person(LASZLO, { x: 470, y: 1720, s: 1.05, arms: hand > 0.5 ? 'hold' : 'stand', face: 'happy', o: open })}
            {person(DRIVER, { x: 820, y: 1740, s: 1.05, arms: 'hold', face: 'happy', flip: true })}
            {[0, 1].map((k) => <PizzaBox key={k} x={lerp(820, 470, hand)} y={1520 - k * 50} s={0.7} />)}
          </Porch>
        </Shot>
        <Grade id="pzp" tint="#FFB86B" tintO={0.08} vig={0.4} />
      </g>
    )
  }
  // # 'table': two open pizzas on the den table, a $41 tag; then "today" — a tower of cash bundles grows behind to the ceiling
  const lid = easeOut(span(f, s4, s4 + 16))
  const grow = easeOut(span(f, today, billion + 12))
  const cam = camAt(f, [[s4, 540, 1300, 1.15], [today, 540, 1000, 1], [price, 540, 1050, 1.02]], 34)
  return (
    <g>
      <Shot cam={cam}>
        <Den id="pzv">
          {/* # the cash tower: pallets of $100 bundles stacking up behind the table */}
          {f >= today && Array.from({ length: Math.floor(16 * grow) }, (_, r) => <g key={r}>{[0, 1, 2, 3].map((k) => <g key={k} transform={`translate(${240 + k * 160} ${1380 - r * 70})`}><rect x={-72} y={-30} width={144} height={60} rx={6} fill="#5AA86A" stroke="#3A7A4A" strokeWidth={4} /><rect x={-20} y={-30} width={40} height={60} fill="#F4F0D0" /><circle cx={0} cy={0} r={12} fill="#3A7A4A" /></g>)}</g>)}
          {f >= half && <Tag f={f} at={half} x={540} y={300} text="$500,000,000+" color="#E8FFE8" ink="#1E6A3A" s={1.3} />}
          {/* # table + pizzas */}
          <rect x={160} y={1420} width={760} height={34} rx={8} fill={P.woodL} /><rect x={200} y={1454} width={30} height={200} fill={P.wood} /><rect x={850} y={1454} width={30} height={200} fill={P.wood} />
          <PizzaBox x={370} y={1420} s={0.95} open={lid} /><PizzaBox x={710} y={1420} s={0.95} open={lid} />
          {f >= fortyone && <Tag f={f} at={fortyone} x={540} y={1250} text="$41" color={P.cream} ink={P.coralD} s={1.3} />}
          {f >= worth && <g opacity={on(f, worth, 8) * (1 - on(f, today, 10))}>{[0, 1, 2, 3, 4].map((k) => <Coin key={k} x={420 + k * 60} y={1200} s={0.5} />)}</g>}
          {/* # the market price: a jagged line on a little monitor */}
          {f >= price && <g transform="translate(860 1180)" opacity={on(f, price, 8)}><rect x={-110} y={-90} width={220} height={150} rx={10} fill={P.screen} stroke={P.beige} strokeWidth={10} />
            <path d={`M-90 30 L-60 10 L-30 20 L0 -20 L30 -10 L60 -60 L90 ${-30 + 40 * span(f, price, price + 20)}`} stroke={P.green} strokeWidth={6} fill="none" strokeLinejoin="round" /></g>}
        </Den>
      </Shot>
      <Grade id="pzv" tint="#FFB86B" tintO={0.06} vig={0.4} />
    </g>
  )
}

// ============================================================ 2: where did he get them? (s6–s8)
const PzHome: React.FC<PieceProps> = ({ f, c }) => {
  const s6 = c('s6'), where = c('s6:where'), first = c('s6:first')
  const s7 = c('s7'), mined = c('s7:mined'), computer = c('s7:computer'), home = c('s7:home')
  const s8 = c('s8'), worked = c('s8:worked')
  // # night in the den: Laszlo stares at a heap of coins with a question bubble; on "mined" the tower PC lights up and
  // # whirs, coins hop out of it one by one into a jar; on "how it worked" the camera pushes into the glowing PC
  const coins = f < mined ? 0 : Math.min(14, Math.floor((f - mined) / 4))
  const cam = camAt(f, [[s6, 540, 1100, 1], [mined, 700, 1200, 1.08], [s8, 860, 1250, 1.3]], 30)
  return (
    <g>
      <Shot cam={cam}>
        <Den id="pzh" night desk={<Desk f={f} run={f >= mined} from={mined} glow={on(f, computer, 10)} screen={<g>{[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={20} y={20 + k * 30} width={90 + ((k * 53) % 140)} height={10} fill={P.green} opacity={f >= mined ? 0.9 : 0.4} />)}</g>} />}>
          <Heap x={560} y={1230} n={f < mined ? 15 : 15} s={0.9} />
          {person(LASZLO, { x: 380, y: 1740, s: 1.05, arms: f >= mined ? 'point' : 'think', face: f >= mined ? 'smug' : 'worried' })}
          {f >= where && f < mined && <g opacity={on(f, where, 8)} transform="translate(470 1260)"><circle r={56} fill={P.cream} /><circle cx={-50} cy={60} r={14} fill={P.cream} /><text x={0} y={30} textAnchor="middle" fill={P.ink} style={{ font: '900 84px "Bebas Neue", "Inter"' }}>?</text></g>}
          {/* # coins hop from the PC into a jar */}
          <g transform="translate(760 1560)"><rect x={-60} y={-130} width={120} height={130} rx={18} fill="#DFF4F2" opacity={0.6} stroke="#FFFFFF" strokeWidth={5} /><rect x={-48} y={-150} width={96} height={22} rx={8} fill={P.steel} />
            {Array.from({ length: coins }, (_, k) => <Coin key={k} x={-30 + (k % 3) * 30} y={-20 - Math.floor(k / 3) * 22} s={0.36} />)}</g>
          {f >= mined && f < home + 60 && (() => { const t = ((f - mined) % 4) / 4; return <Coin x={lerp(880, 760, t)} y={lerp(1280, 1460, t) - 80 * Math.sin(t * 3.14)} s={0.4} /> })()}
          {f >= first && f < first - 1 && null}{f >= worked && f < worked - 1 && null}
        </Den>
      </Shot>
      <Grade id="pzh" tint="#7A9AE0" tintO={0.06} vig={0.5} />
    </g>
  )
}

// ============================================================ 3: no bank — blocks of transactions (s9–s11)
const PzBlock: React.FC<PieceProps> = ({ f, c }) => {
  const s9 = c('s9'), bank = c('s9:bank'), company = c('s9:company'), printing = c('s9:printing'), circulation = c('s9:circulation'), mining = c('s9:mining')
  const s10 = c('s10'), tenm = c('s10:ten'), transactions = c('s10:transactions'), world = c('s10:world'), collected = c('s10:collected'), block = c('s10:block')
  const s11 = c('s11'), miners = c('s11:miners'), verify = c('s11:verify'), compete = c('s11:compete'), permanent = c('s11:permanent'), record = c('s11:record')
  const shot = cut(f, [[s9, 'town'], [mining, 'map'], [s11, 'bench']])
  if (shot === 'town') {
    // # a sunny main street: the bank's shutter rolls down, the money-printing shop next door stops — CLOSED
    const shut = easeOut(span(f, bank, bank + 14)), stop = easeOut(span(f, printing, printing + 12))
    return (
      <g>
        <Shot cam={camAt(f, [[s9, 540, 1000, 1], [company, 560, 1000, 1.04]], 30)}>
          <rect width={SW} height={SH} fill="#9EE0F0" /><circle cx={880} cy={260} r={90} fill="#FFE7A0" />
          {[[160, 320], [620, 380]].map(([x, y], k) => <g key={k}><ellipse cx={x} cy={y} rx={130} ry={40} fill="#FFFFFF" /><ellipse cx={x - 70} cy={y + 12} rx={70} ry={30} fill="#FFFFFF" /></g>)}
          {/* # bank */}
          <g transform="translate(290 1420)"><rect x={-260} y={-760} width={520} height={760} fill="#EDE6D6" /><path d="M-290 -760 L0 -930 L290 -760 Z" fill="#D8CDB4" stroke="#BFB290" strokeWidth={6} />
            {[0, 1, 2, 3].map((k) => <rect key={k} x={-220 + k * 130} y={-700} width={50} height={560} fill="#FFFFFF" />)}
            <rect x={-200} y={-120} width={400} height={120} fill="#5A4A3A" /><rect x={-200} y={-120} width={400} height={120 * shut} fill={P.steel} />
            {Array.from({ length: Math.floor(8 * shut) }, (_, k) => <rect key={k} x={-200} y={-118 + k * 15} width={400} height={4} fill={P.steelD} />)}
            <text x={0} y={-790} textAnchor="middle" fill="#8A7A5A" style={{ font: '900 60px "Bebas Neue", "Inter"' }}>BANK</text></g>
          {/* # print shop with a printing press */}
          <g transform="translate(800 1420)"><rect x={-240} y={-620} width={480} height={620} fill={P.stucco} /><rect x={-260} y={-660} width={520} height={60} fill={P.coral} />
            <rect x={-180} y={-520} width={360} height={300} rx={8} fill="#BFE6F5" stroke={P.wood} strokeWidth={10} />
            <g transform="translate(0 -330)"><rect x={-110} y={-120} width={220} height={120} rx={10} fill="#5A6470" /><g transform={`rotate(${(1 - stop) * (f - s9) * 12})`}><circle r={46} fill={P.steelD} /><path d="M-46 0 L46 0 M0 -46 L0 46" stroke={P.ink} strokeWidth={8} /></g>
              <rect x={-90} y={10} width={180} height={20} fill="#5AA86A" opacity={1 - stop} /></g>
            {f >= printing && <g transform="translate(0 -160)" opacity={on(f, printing, 8)}><rect x={-100} y={-34} width={200} height={68} rx={8} fill={P.red} /><text x={0} y={18} textAnchor="middle" fill="#FFFFFF" style={{ font: '900 50px "Bebas Neue", "Inter"' }}>CLOSED</text></g>}
            <rect x={-60} y={-180} width={120} height={180} fill={P.teal} /></g>
          <rect y={1420} width={SW} height={SH - 1420} fill="#C8C0B4" /><rect y={1420} width={SW} height={30} fill="#E8E0D4" />
          {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={40 + k * 230} y={1700} width={120} height={14} rx={6} fill="#F2E2A0" />)}
          {f >= circulation && f < circulation - 1 && null}
        </Shot>
        <Grade id="pzb1" tint="#FFE7C0" tintO={0.05} vig={0.35} />
      </g>
    )
  }
  if (shot === 'map') {
    // # the workshop wall map: pins light up all over the world; payment slips fly from each pin into a glass block on
    // # the bench; a wall clock sweeps ten minutes; the lid closes on "block"
    const slips = f < transactions ? 0 : Math.min(10, (f - transactions) / 5)
    const lid = easeOut(span(f, block, block + 10))
    return (
      <g>
        <Shot cam={camAt(f, [[mining, 540, 1000, 1], [collected, 540, 1050, 1.04]], 30)}>
          <Lab id="pzm">
            {PINS.map(([x, y], k) => <g key={k} opacity={on(f, mining + k * 3, 6)}><circle cx={x} cy={y} r={16} fill={P.btc} /><circle cx={x} cy={y} r={26} fill="none" stroke={P.btc} strokeWidth={4} opacity={0.6} /></g>)}
            {f >= transactions && PINS.map(([x, y], k) => {
              const t = span(f, transactions + k * 5, transactions + k * 5 + 22)
              return t > 0 && t < 1 ? <Slip key={k} x={lerp(x, 540, t)} y={lerp(y, 1180, easeInOut(t)) - 120 * Math.sin(t * 3.14)} s={0.7} rot={(k * 31) % 50 - 25} /> : null
            })}
            <Block x={540} y={1250} s={1.15} slips={slips} seal={lid} />
            {/* # wall clock: ten minutes */}
            <g transform="translate(160 1120)" opacity={on(f, tenm - 6, 8)}><circle r={80} fill={P.cream} stroke={P.ink} strokeWidth={8} /><path d="M0 0 A60 60 0 0 1 52 -30 L0 0 Z" fill={P.btc} opacity={0.5 * span(f, tenm, block)} transform="rotate(-90)" /><path d="M0 0 L0 -56" stroke={P.ink} strokeWidth={7} strokeLinecap="round" transform={`rotate(${60 * span(f, tenm, block)})`} /><circle r={8} fill={P.ink} /></g>
            {f >= world && f < world - 1 && null}
          </Lab>
        </Shot>
        <Grade id="pzm" tint="#FFE7C0" tintO={0.04} vig={0.35} />
      </g>
    )
  }
  // # 'bench': three miners' computers on the bench; each slip passes under a magnifier and gets a green tick ("verify");
  // # then they race (progress bars) for the one empty slot on the long shelf of past blocks ("permanent record")
  const ticks = (k: number) => on(f, verify + k * 3, 6)
  const race = (k: number) => Math.min(1, Math.max(0, (f - compete) / [60, 52, 70][k]))
  return (
    <g>
      <Shot cam={camAt(f, [[s11, 540, 1100, 1], [permanent, 540, 800, 1.06]], 30)}>
        <Lab id="pzr" map={false}>
          {/* # the long shelf of past blocks with one glowing empty slot */}
          <rect x={20} y={640} width={1040} height={20} fill={P.woodD} />
          {[0, 1, 2, 3].map((k) => <Block key={k} x={130 + k * 230} y={640} s={0.62} slips={8} seal={1} />)}
          <rect x={1000 - 80} y={520} width={150} height={120} rx={8} fill="none" stroke={P.btc} strokeWidth={6} strokeDasharray="14 10" opacity={on(f, permanent, 8)} />
          {f >= record && <circle cx={995} cy={580} r={90} fill={P.btc} opacity={0.2 * on(f, record, 8)} />}
          {/* # slips under the magnifier */}
          {[0, 1, 2, 3, 4, 5].map((k) => <Slip key={k} x={160 + k * 150} y={1000} s={0.9} ok={ticks(k)} />)}
          {f >= verify - 10 && <g transform={`translate(${lerp(160, 910, span(f, verify - 4, verify + 22))} 960)`}><circle r={70} fill="#DFF4F2" opacity={0.5} stroke={P.ink} strokeWidth={10} /><rect x={44} y={44} width={22} height={100} rx={8} fill={P.wood} transform="rotate(-45 55 55)" /></g>}
          {[0, 1, 2].map((k) => <g key={k}><Rig x={210 + k * 330} y={1250} s={0.8} f={f} from={miners} run={f >= miners} c={['#3A4A56', '#4A3A56', '#3A5646'][k]} />
            {f >= compete && <g transform={`translate(${210 + k * 330} 1060)`}><rect x={-90} y={-14} width={180} height={28} rx={14} fill="#FFFFFF" stroke={P.ink} strokeWidth={4} /><rect x={-86} y={-10} width={172 * race(k)} height={20} rx={10} fill={[P.btc, P.teal, P.blue][k]} /></g>}</g>)}
        </Lab>
      </Shot>
      <Grade id="pzr" tint="#FFE7C0" tintO={0.04} vig={0.35} />
    </g>
  )
}

// ============================================================ 4: header + nonce → SHA-256 → hash below the target (s12–s16)
const PzHash: React.FC<PieceProps> = ({ f, c }) => {
  const s12 = c('s12'), header = c('s12:header'), changes = c('s12:changes'), nonce = c('s12:nonce'), runs = c('s12:runs'), sha = c('s12:sha256')
  const s13 = c('s13'), string = c('s13:string'), characters = c('s13:characters'), hash = c('s13:hash')
  const s14 = c('s14'), finding = c('s14:finding'), below = c('s14:below'), target = c('s14:target'), zeros = c('s14:zeros'), beginning = c('s14:beginning')
  const s15 = c('s15'), shortcut = c('s15:shortcut'), trying = c('s15:trying'), billions = c('s15:billions'), network = c('s15:network'), electricity = c('s15:electricity')
  const s16 = c('s16'), proof = c('s16:proof'), work = c('s16:work')
  const shot = cut(f, [[s12, 'machine'], [network, 'farm'], [s16, 'stamp']])
  // # the nonce counter: 0 until "changes", ticks slowly, then races in s15
  const nonceN = f < changes ? 0 : f < s15 ? Math.floor((f - changes) / 6) + 1 : 40 + Math.floor(Math.pow(Math.max(0, f - s15), 3.2) * 40)
  if (shot === 'machine') {
    // # the block's header card slides out of the glass block; its NONCE box ticks; the card is fed into a big
    // # SHA-256 machine (hopper, gears, dials) which prints a long hash strip; a target strip of zeros hangs above;
    // # every try comes out red (not below the target) and the nonce ticks again
    const cardX = f < runs ? lerp(260, 300, on(f, header, 10)) : lerp(300, 520, easeInOut(span(f, runs, runs + 16)))
    const cardO = f < runs + 16 ? 1 : 1 - on(f, runs + 16, 6)
    const printed = f >= s13 ? easeOut(span(f, s13, s13 + 18)) : 0
    const h1 = hexStr(nonceN, 0, 16), h2 = hexStr(nonceN + 999, 0, 16)
    const fail = f >= below
    return (
      <g>
        <Shot cam={camAt(f, [[s12, 500, 1050, 1], [nonce, 330, 1050, 1.15], [sha, 600, 950, 1.04], [s14, 560, 850, 1.02]], 30)}>
          <Lab id="pzx" map={false}>
            <Block x={170} y={1250} s={0.9} slips={8} seal={1} />
            {/* # the header card */}
            <g transform={`translate(${cardX} 1080)`} opacity={cardO * on(f, header, 8)}>
              <rect x={-130} y={-90} width={260} height={180} rx={10} fill={P.cream} stroke={P.ink} strokeWidth={5} />
              <rect x={-110} y={-70} width={150} height={12} rx={5} fill={P.steelD} /><rect x={-110} y={-44} width={110} height={12} rx={5} fill={P.steel} /><rect x={-110} y={-18} width={170} height={12} rx={5} fill={P.steel} />
              <rect x={-110} y={14} width={220} height={58} rx={8} fill={f >= nonce ? '#FFE7C0' : '#F0EAD8'} stroke={P.btc} strokeWidth={f >= nonce ? 5 : 0} />
              <text x={0} y={56} textAnchor="middle" fill={P.btcD} style={{ font: `900 34px ${MONO}` }}>{String(nonceN)}</text>
            </g>
            {/* # the SHA-256 machine */}
            <g transform="translate(640 1250)">
              <path d="M-120 -560 L120 -560 L60 -460 L-60 -460 Z" fill={P.steel} stroke={P.steelD} strokeWidth={6} />
              <rect x={-220} y={-460} width={440} height={460} rx={24} fill={P.teal} stroke={P.tealD} strokeWidth={8} />
              <rect x={-180} y={-430} width={360} height={90} rx={12} fill={P.tealD} />
              <text x={0} y={-366} textAnchor="middle" fill="#FFFFFF" opacity={on(f, sha - 4, 8)} style={{ font: '900 64px "Bebas Neue", "Inter"' }}>SHA-256</text>
              {[[-110, -220, 70], [40, -240, 90], [130, -130, 50]].map(([gx, gy, r], k) => <g key={k} transform={`translate(${gx} ${gy}) rotate(${f >= runs ? (f - runs) * (k % 2 ? -6 : 8) : 0})`}><circle r={r} fill={P.btcL} stroke={P.btcD} strokeWidth={6} />{Array.from({ length: 8 }, (_, j) => <rect key={j} x={-8} y={-r - 14} width={16} height={18} fill={P.btcD} transform={`rotate(${j * 45})`} />)}<circle r={r * 0.3} fill={P.btcD} /></g>)}
              {[[-150, -70], [-80, -70]].map(([dx, dy], k) => <g key={k} transform={`translate(${dx} ${dy})`}><circle r={28} fill="#FFFFFF" stroke={P.ink} strokeWidth={4} /><path d="M0 0 L0 -20" stroke={P.red} strokeWidth={5} transform={`rotate(${f >= runs ? -60 + 120 * span(f, runs, runs + 30) : -60})`} /></g>)}
              <rect x={60} y={-40} width={150} height={30} rx={6} fill={P.ink} />
            </g>
            {/* # the printed hash strip (two rows of the hex string) */}
            {printed > 0 && <g transform={`translate(640 ${1230 + 240 * printed})`}>
              <rect x={-330} y={-70} width={660} height={140} rx={8} fill="#FFFFFF" stroke={fail ? P.red : P.ink} strokeWidth={fail ? 8 : 4} />
              <text x={0} y={-12} textAnchor="middle" fill={P.ink} opacity={on(f, string, 6)} style={{ font: `800 46px ${MONO}`, letterSpacing: 4 }}>{h1}</text>
              <text x={0} y={46} textAnchor="middle" fill={P.ink} opacity={on(f, characters, 6)} style={{ font: `800 46px ${MONO}`, letterSpacing: 4 }}>{h2}</text>
            </g>}
            {/* # the target strip of zeros hangs from the ceiling */}
            {f >= target - 6 && <g transform={`translate(640 ${lerp(180, 300, on(f, target - 6, 14))})`}>
              <rect x={-340} y={-60} width={680} height={110} rx={10} fill="#E8FFE8" stroke={P.green} strokeWidth={8} />
              <text x={0} y={20} textAnchor="middle" fill="#1E6A3A" style={{ font: `900 56px ${MONO}`, letterSpacing: 4 }}>{f >= zeros ? '0000000000' + '······' : 'TARGET'}</text>
            </g>}
            {fail && <g transform="translate(980 1480)" opacity={on(f, below, 6)}><circle r={46} fill={P.red} /><path d="M-18 -18 L18 18 M18 -18 L-18 18" stroke="#FFFFFF" strokeWidth={9} strokeLinecap="round" /></g>}
            {f >= finding && f < finding - 1 && null}{f >= beginning && f < beginning - 1 && null}{f >= hash && f < hash - 1 && null}
            {f >= shortcut && f < shortcut - 1 && null}{f >= trying && f < trying - 1 && null}{f >= billions && f < billions - 1 && null}
          </Lab>
        </Shot>
        <Grade id="pzx" tint="#FFE7C0" tintO={0.04} vig={0.35} />
      </g>
    )
  }
  if (shot === 'farm') {
    // # pull back: rows of mining machines across the world's warehouses, all guessing; a huge electricity meter spins
    // # and power lines hum; the tried-count climbs
    const rows = [[1500, 0.7], [1200, 0.55], [960, 0.42]] as const
    return (
      <g>
        <Shot cam={camAt(f, [[network, 540, 1000, 1.08], [electricity, 540, 900, 1]], 40)}>
          <rect width={SW} height={SH} fill="#3A4A5A" />
          <rect y={0} width={SW} height={700} fill="#4A5A6A" />
          {Array.from({ length: 8 }, (_, k) => <rect key={k} x={k * 140} y={0} width={14} height={900} fill="#2E3A46" />)}
          {[200, 540, 880].map((x, k) => <g key={k}><rect x={x - 100} y={60} width={200} height={20} rx={8} fill="#FFFFF0" opacity={0.8} /></g>)}
          <rect y={1560} width={SW} height={SH - 1560} fill="#5A6470" />
          {rows.map(([y, s], r) => <g key={r}>{Array.from({ length: r === 0 ? 5 : r === 1 ? 7 : 9 }, (_, k) => <Rig key={k} x={(k + 0.5) * (SW / (r === 0 ? 5 : r === 1 ? 7 : 9))} y={y} s={s} f={f} from={network - k * 3} run c={['#3A4A56', '#4A3A56', '#3A5646', '#56463A'][(k + r) % 4]} />)}</g>)}
          {/* # the electricity meter */}
          <g transform="translate(540 420)" opacity={on(f, electricity - 10, 8)}>
            <rect x={-170} y={-170} width={340} height={300} rx={20} fill={P.cream} stroke={P.ink} strokeWidth={8} />
            <path d="M-120 40 A120 120 0 0 1 120 40" stroke={P.creamD} strokeWidth={16} fill="none" /><path d="M-120 40 A120 120 0 0 1 120 40" stroke={P.red} strokeWidth={16} fill="none" strokeDasharray={`${377 * span(f, electricity - 10, electricity + 30)} 999`} />
            <path d="M0 40 L0 -70" stroke={P.ink} strokeWidth={8} strokeLinecap="round" transform={`rotate(${-80 + 150 * span(f, electricity - 10, electricity + 30)} 0 40)`} />
            <path d="M-40 -130 L-10 -130 L-30 -90 L10 -90 L-30 -30 L-14 -80 L-44 -80 Z" fill={P.sun} stroke={P.btcD} strokeWidth={3} />
          </g>
          {/* # tried-count on a big counter */}
          <g transform="translate(540 820)"><rect x={-300} y={-60} width={600} height={110} rx={14} fill="#12202A" stroke={P.btc} strokeWidth={6} /><text x={0} y={22} textAnchor="middle" fill={P.btc} style={{ font: `900 64px ${MONO}`, letterSpacing: 4 }}>{nonceN.toLocaleString('en-US')}</text></g>
        </Shot>
        <Grade id="pzf" tint="#7AB0E0" tintO={0.06} vig={0.5} />
      </g>
    )
  }
  // # 'stamp': back at the machine — one strip finally starts with a long row of zeros: green; a rubber stamp seals the block
  const win = hexStr(77, 10, 16)
  const stamp = easeOut(span(f, work - 2, work + 8))
  return (
    <g>
      <Shot cam={camAt(f, [[s16, 540, 1000, 1.05]], 30)}>
        <Lab id="pzw" map={false}>
          <rect x={210} y={360} width={660} height={140} rx={10} fill="#E8FFE8" stroke={P.green} strokeWidth={10} />
          <text x={540} y={456} textAnchor="middle" fill="#1E6A3A" style={{ font: `900 56px ${MONO}`, letterSpacing: 4 }}>{'0000000000······'}</text>
          <g transform="translate(540 760)"><rect x={-330} y={-80} width={660} height={160} rx={10} fill="#FFFFFF" stroke={P.green} strokeWidth={10} />
            <text x={0} y={20} textAnchor="middle" style={{ font: `900 56px ${MONO}`, letterSpacing: 4 }} fill={P.ink}><tspan fill={P.green}>{win.slice(0, 10)}</tspan>{win.slice(10)}</text></g>
          <Block x={540} y={1250} s={1.2} slips={8} seal={1} />
          {f >= proof - 4 && <g transform={`translate(540 ${lerp(900, 1080, stamp)})`}><rect x={-50} y={-160} width={100} height={110} rx={16} fill={P.woodD} /><rect x={-90} y={-60} width={180} height={50} rx={8} fill={P.ink} /></g>}
          {stamp >= 1 && <g transform="translate(540 1140)" opacity={on(f, work + 8, 6)}><circle r={70} fill="none" stroke={P.green} strokeWidth={12} /><path d="M-30 0 L-8 22 L34 -24" stroke={P.green} strokeWidth={14} fill="none" strokeLinecap="round" /></g>}
          {person(LASZLO, { x: 170, y: 1760, s: 1.0, arms: f >= work ? 'cheer' : 'point', face: 'happy' })}
        </Lab>
      </Shot>
      <Grade id="pzw" tint="#FFE7C0" tintO={0.05} vig={0.35} />
    </g>
  )
}

// ============================================================ 5: broadcast, checks, reward (s17–s18)
const PzBroadcast: React.FC<PieceProps> = ({ f, c }) => {
  const s17 = c('s17'), miner = c('s17:miner'), valid = c('s17:valid'), broadcasts = c('s17:broadcasts'), other = c('s17:other'), verify = c('s17:verify'), instantly = c('s17:instantly')
  const s18 = c('s18'), passes = c('s18:passes'), checks = c('s18:checks'), receives = c('s18:receives'), newly = c('s18:newly'), fees = c('s18:fees')
  const shot = cut(f, [[s17, 'map'], [s18, 'reward']])
  if (shot === 'map') {
    // # the wall map: from Florida a block flies out in rings to every pin; each pin's little computer flashes a green tick
    return (
      <g>
        <Shot cam={camAt(f, [[s17, 540, 900, 1.12], [other, 540, 1000, 1]], 30)}>
          <Lab id="pzbm">
            <circle cx={FLA[0]} cy={FLA[1]} r={22} fill={P.green} opacity={on(f, miner, 6)} />
            {f >= broadcasts && [0, 1, 2].map((k) => { const t = span(f, broadcasts + k * 8, broadcasts + k * 8 + 40); return t > 0 && t < 1 ? <circle key={k} cx={FLA[0]} cy={FLA[1]} r={30 + 420 * t} fill="none" stroke={P.green} strokeWidth={8} opacity={1 - t} /> : null })}
            {PINS.map(([x, y], k) => { const ok = on(f, verify + k * 2, 5); return <g key={k}><circle cx={x} cy={y} r={16} fill={ok > 0.5 ? P.green : P.btc} />{ok > 0 && <path d={`M${x - 10} ${y} l7 8 l14 -16`} stroke="#FFFFFF" strokeWidth={5} fill="none" opacity={ok} />}</g> })}
            {/* # bench row of computers ticking */}
            {[0, 1, 2, 3].map((k) => <Rig key={k} x={160 + k * 253} y={1250} s={0.7} f={f} from={other} run={false} ok={on(f, verify + k * 3, 5)} c={['#3A4A56', '#4A3A56', '#3A5646', '#56463A'][k]} />)}
            <Block x={540} y={1060} s={0.55} slips={8} seal={1} o={on(f, valid, 8)} />
            {f >= instantly && f < instantly - 1 && null}
          </Lab>
        </Shot>
        <Grade id="pzbm" tint="#FFE7C0" tintO={0.04} vig={0.35} />
      </g>
    )
  }
  // # 'reward': the checked block clicks into the shelf; new coins rain into the winner's wallet jar, plus small fee coins
  // # dropping from each slip
  const fresh = f < receives ? 0 : Math.min(6, Math.floor((f - receives) / 5) + 1)
  const feeN = f < fees ? 0 : Math.min(8, Math.floor((f - fees) / 3) + 1)
  return (
    <g>
      <Shot cam={camAt(f, [[s18, 540, 1050, 1], [receives, 540, 1150, 1.08]], 30)}>
        <Lab id="pzbr" map={false}>
          <rect x={20} y={640} width={1040} height={20} fill={P.woodD} />
          {[0, 1, 2, 3].map((k) => <Block key={k} x={130 + k * 230} y={640} s={0.62} slips={8} seal={1} />)}
          <Block x={lerp(540, 1000, easeInOut(span(f, passes, checks + 10)))} y={lerp(1000, 640, easeInOut(span(f, passes, checks + 10)))} s={lerp(1, 0.62, span(f, passes, checks + 10))} slips={8} seal={1} />
          {/* # the winner's wallet jar */}
          <g transform="translate(540 1560)"><rect x={-150} y={-260} width={300} height={260} rx={30} fill="#DFF4F2" opacity={0.6} stroke="#FFFFFF" strokeWidth={8} /><rect x={-120} y={-290} width={240} height={36} rx={12} fill={P.btc} />
            {Array.from({ length: fresh }, (_, k) => <Coin key={k} x={-80 + (k % 3) * 80} y={-50 - Math.floor(k / 3) * 70} s={0.75} />)}
            {Array.from({ length: feeN }, (_, k) => <Coin key={`f${k}`} x={-110 + (k % 6) * 44} y={-200 + Math.floor(k / 6) * 30} s={0.32} />)}</g>
          {f >= receives && fresh < 6 && <Coin x={540} y={lerp(800, 1360, ((f - receives) % 5) / 5)} s={0.75} />}
          {f >= fees && [0, 1, 2, 3].map((k) => <Slip key={k} x={180 + k * 240} y={1080} s={0.8} ok={1} />)}
          {person(LASZLO, { x: 180, y: 1760, s: 1.0, arms: f >= receives ? 'cheer' : 'stand', face: 'happy' })}
          {f >= newly && f < newly - 1 && null}
        </Lab>
      </Shot>
      <Grade id="pzbr" tint="#FFE7C0" tintO={0.05} vig={0.35} />
    </g>
  )
}

// ============================================================ 6: the chain (s19–s21)
const PzChain: React.FC<PieceProps> = ({ f, c }) => {
  const s19 = c('s19'), clever = c('s19:clever'), every = c('s19:every'), reference = c('s19:reference'), before = c('s19:before')
  const s20 = c('s20'), old = c('s20:old'), transaction = c('s20:transaction'), redoing = c('s20:redoing'), after = c('s20:after'), catching = c('s20:catching'), rest = c('s20:rest'), network = c('s20:network')
  const s21 = c('s21'), history = c('s21:history'), difficult = c('s21:difficult'), rewrite = c('s21:rewrite')
  // # five blocks on the bench, linked by chain; each carries (on top) the colour code of the block before it.
  // # A hooded cheater changes block 2: its code changes, and every block after it no longer matches — red.
  // # Meanwhile the network's tower of new blocks keeps growing at the right, far faster than his lone machine.
  const xs = [130, 330, 530, 730, 930]
  const tamper = f >= transaction ? 1 : 0
  const ownCode = (k: number) => codeOf(k === 1 && tamper ? 99 : k + 3)
  const prevCode = (k: number) => (k === 0 ? undefined : codeOf(k + 2))
  const linkOn = (k: number) => on(f, reference + k * 4, 6)
  const redK = (k: number) => (tamper && k >= 1 ? on(f, after + (k - 1) * 4, 6) : 0)
  const tower = f < catching ? 0 : Math.min(9, Math.floor((f - catching) / 6) + 1)
  const mine = f < redoing ? 0 : Math.min(2, Math.floor((f - redoing) / 30) + 1)
  const giveUp = on(f, difficult, 12)
  return (
    <g>
      <Shot cam={camAt(f, [[s19, 540, 1100, 1], [reference, 540, 1150, 1.08], [s20, 540, 1000, 1], [history, 540, 1050, 1.02]], 30)}>
        <Lab id="pzc" map={false} dim={0.25 * on(f, s20, 10) * (1 - on(f, history, 10))}>
          {/* # the network's growing tower of new blocks (top right) */}
          {Array.from({ length: tower }, (_, k) => <Block key={k} x={900} y={1060 - k * 70} s={0.4} slips={6} seal={1} />)}
          {f >= rest && <g opacity={on(f, rest, 8)}>{[0, 1, 2].map((k) => <Rig key={k} x={760 + k * 110} y={1240} s={0.4} f={f} from={rest} run />)}</g>}
          {xs.map((x, k) => <g key={k}>
            {k > 0 && <g opacity={redK(k) > 0.5 ? 0.3 : 1}><ellipse cx={x - 100} cy={1160} rx={34} ry={16} fill="none" stroke={P.steelD} strokeWidth={9} /><ellipse cx={x - 74} cy={1160} rx={34} ry={16} fill="none" stroke={P.steel} strokeWidth={9} /></g>}
            <Block x={x} y={1250} s={0.62} slips={6} seal={1} red={redK(k)} code={f >= every ? ownCode(k) : undefined} o={1} />
            {/* # the reference: the previous block's code copied onto a tag hanging under this block */}
            {k > 0 && linkOn(k) > 0 && <g opacity={linkOn(k)} transform={`translate(${x} 1310)`}>{prevCode(k)!.map((cc, j) => <rect key={j} x={-55 + j * 11} y={0} width={9} height={18} rx={2} fill={cc} />)}<rect x={-60} y={-4} width={120} height={26} rx={4} fill="none" stroke={redK(k) > 0.5 ? P.red : P.ink} strokeWidth={3} /></g>}
          </g>)}
          {/* # the cheater with an eraser at block 2, then his lone machine sweating */}
          {f >= old - 8 && <g opacity={1 - giveUp}>{person(HACKER, { x: 330, y: 1760, s: 0.95, arms: f >= transaction && f < redoing ? 'point' : 'work', face: f >= catching ? 'worried' : 'smug' })}
            <Rig x={130} y={1560} s={0.5} f={f} from={redoing} run={f >= redoing} />
            {Array.from({ length: mine }, (_, k) => <Block key={k} x={130} y={1430 - k * 60} s={0.3} slips={4} seal={1} />)}</g>}
          {f >= history && <g transform="translate(530 940)" opacity={on(f, history, 10)}><path d="M-60 -40 L-60 -110 Q-60 -170 0 -170 Q60 -170 60 -110 L60 -40" stroke={P.steelD} strokeWidth={22} fill="none" /><rect x={-100} y={-50} width={200} height={160} rx={20} fill={P.btc} stroke={P.btcD} strokeWidth={8} /><circle cx={0} cy={20} r={22} fill={P.ink} /><rect x={-8} y={20} width={16} height={50} fill={P.ink} /></g>}
          {f >= rewrite && <g transform="translate(330 1500)" opacity={on(f, rewrite, 8)}><rect x={-60} y={-20} width={50} height={40} rx={6} fill="#F28AA8" transform="rotate(-20)" /><rect x={10} y={-10} width={50} height={40} rx={6} fill="#F28AA8" transform="rotate(25)" /></g>}
          {f >= clever && f < clever - 1 && null}{f >= before && f < before - 1 && null}{f >= network && f < network - 1 && null}
        </Lab>
      </Shot>
      <Grade id="pzc" tint="#FFE7C0" tintO={0.04} vig={0.38} />
    </g>
  )
}

// ============================================================ 7: the simple picture — a lottery bought with electricity (s22)
const PzLottery: React.FC<PieceProps> = ({ f, c }) => {
  const s22 = c('s22'), lottery = c('s22:lottery'), tickets = c('s22:tickets'), electricity = c('s22:electricity'), prize = c('s22:prize'), money = c('s22:money')
  // # a fairground lottery booth in the workshop: the ticket machine is plugged into the wall socket; sparks run down the
  // # cable and tickets stream out into a drum; one ticket glows gold — and a brand-new coin pops out
  const n = f < tickets ? 0 : Math.min(14, Math.floor((f - tickets) / 3))
  const won = on(f, prize, 8)
  return (
    <g>
      <Shot cam={camAt(f, [[s22, 540, 1000, 1], [prize, 600, 1000, 1.08]], 30)}>
        <Lab id="pzl" map={false}>
          {/* # striped booth */}
          <g transform="translate(560 1250)"><path d="M-380 -760 L380 -760 L340 -660 L-340 -660 Z" fill={P.red} />{Array.from({ length: 7 }, (_, k) => <path key={k} d={`M${-340 + k * 97} -660 q48 50 97 0`} fill={k % 2 ? P.cream : P.red} />)}
            <rect x={-360} y={-660} width={20} height={660} fill={P.woodL} /><rect x={340} y={-660} width={20} height={660} fill={P.woodL} /></g>
          {/* # cable from socket to machine with sparks */}
          <path d="M980 1180 Q900 1050 780 1060" stroke={P.ink} strokeWidth={12} fill="none" />
          {f >= electricity - 6 && [0, 1, 2].map((k) => { const t = span(f, electricity - 6 + k * 6, electricity + 14 + k * 6); return t > 0 && t < 1 ? <path key={k} d="M0 -16 L8 -4 L-2 0 L8 16 L-8 2 L2 -2 Z" fill={P.sun} transform={`translate(${lerp(980, 780, t)} ${lerp(1180, 1060, t) - 60 * Math.sin(t * 3.14)}) scale(1.6)`} /> : null })}
          {/* # ticket machine */}
          <g transform="translate(680 1250)"><rect x={-110} y={-300} width={220} height={300} rx={18} fill={P.blue} /><rect x={-80} y={-260} width={160} height={70} rx={8} fill={P.screen} /><circle cx={-40} cy={-120} r={18} fill={P.sun} opacity={on(f, lottery, 8)} /><rect x={-70} y={-40} width={140} height={14} rx={6} fill={P.ink} /></g>
          {/* # tickets */}
          {Array.from({ length: n }, (_, k) => <g key={k} transform={`translate(${300 + (k % 5) * 50} ${1210 - Math.floor(k / 5) * 40}) rotate(${(k * 41) % 60 - 30})`}><rect x={-34} y={-18} width={68} height={36} rx={4} fill={k === 7 && won > 0 ? '#FFE7A0' : P.cream} stroke={k === 7 && won > 0 ? P.btc : P.creamD} strokeWidth={4} /><circle cx={-16} cy={0} r={6} fill={P.coral} /></g>)}
          {won > 0 && <g><circle cx={400} cy={900} r={160 * won} fill={P.sun} opacity={0.25} /><Coin x={400} y={lerp(1150, 880, easeOut(span(f, prize, prize + 14)))} s={1.4 * won} /></g>}
          {person(LASZLO, { x: 180, y: 1760, s: 1.0, arms: f >= money ? 'cheer' : 'point', face: 'happy' })}
        </Lab>
      </Shot>
      <Grade id="pzl" tint="#FFE7C0" tintO={0.05} vig={0.35} />
    </g>
  )
}

// ============================================================ 8: back in 2010 — 50 coins a block on a home PC (s23–s24)
const Pz2010: React.FC<PieceProps> = ({ f, c }) => {
  const s23 = c('s23'), y2010 = c('s23:2010'), block = c('s23:block'), paid = c('s23:paid'), fifty = c('s23:50')
  const s24 = c('s24'), personal = c('s24:personal'), computers = c('s24:computers'), laszlo = c('s24:laszlo'), accumulate = c('s24:accumulate'), thousands = c('s24:thousands')
  // # the den in 2010 again (wall calendar 2010): the beige PC wins a block — a stack of 50 coins pours into a laundry
  // # basket; through the window, other houses' windows glow with home PCs; the basket fills to a heap of thousands
  const pour = f < paid ? 0 : Math.min(18, Math.floor((f - paid) / 2))
  const heap = f < accumulate ? 0 : Math.min(36, Math.floor((f - accumulate) / 2))
  return (
    <g>
      <Shot cam={camAt(f, [[s23, 540, 1100, 1], [fifty, 620, 1200, 1.1], [personal, 540, 1050, 1]], 30)}>
        <Den id="pz10" night desk={<Desk f={f} run from={s23} glow={on(f, block, 8)} screen={<g><rect x={20} y={20} width={260} height={180} rx={6} fill={P.screen} /><text x={150} y={140} textAnchor="middle" fill={P.green} opacity={on(f, fifty - 4, 6)} style={{ font: '900 110px "Bebas Neue", "Inter"' }}>+50</text></g>} />}>
          {/* # wall calendar */}
          <g transform="translate(560 420)" opacity={on(f, y2010 - 6, 8)}><rect x={-90} y={-90} width={180} height={180} rx={8} fill={P.cream} /><rect x={-90} y={-90} width={180} height={46} rx={8} fill={P.coral} /><text x={0} y={60} textAnchor="middle" fill={P.ink} style={{ font: '900 72px "Bebas Neue", "Inter"' }}>2010</text></g>
          {/* # neighbours' home PCs glowing in the window */}
          {f >= personal && <g opacity={on(f, personal, 8)}>{[[700, 600], [860, 640], [760, 460]].map(([x, y], k) => <g key={k}><rect x={x - 40} y={y - 30} width={80} height={60} fill="#FFD77A" /><rect x={x - 24} y={y - 18} width={48} height={30} fill={P.screen} /><rect x={x - 20} y={y - 14} width={40} height={4} fill={P.green} /></g>)}</g>}
          {/* # the laundry basket of coins */}
          <g transform="translate(620 1700)"><path d="M-170 -180 L170 -180 L140 0 L-140 0 Z" fill="#E8D8B8" stroke={P.woodL} strokeWidth={6} />{[0, 1, 2, 3].map((k) => <path key={k} d={`M-160 ${-150 + k * 40} L160 ${-150 + k * 40}`} stroke={P.woodL} strokeWidth={4} />)}
            {Array.from({ length: pour + heap }, (_, k) => { const row = Math.floor(k / 9); return <Coin key={k} x={-130 + (k % 9) * 32 + (row % 2) * 16} y={-170 - row * 22} s={0.38} /> })}</g>
          {f >= paid && pour < 18 && <Coin x={lerp(900, 620, ((f - paid) % 6) / 6)} y={lerp(1280, 1500, ((f - paid) % 6) / 6)} s={0.4} />}
          {person(LASZLO, { x: 330, y: 1740, s: 1.05, arms: f >= thousands ? 'cheer' : f >= laszlo ? 'point' : 'stand', face: 'happy' })}
          {f >= computers && f < computers - 1 && null}
        </Den>
      </Shot>
      <Grade id="pz10" tint="#7A9AE0" tintO={0.05} vig={0.45} />
    </g>
  )
}

// ============================================================ 9: halving every 210,000 blocks + the 21 million cap (s25–s27)
const PzHalving: React.FC<PieceProps> = ({ f, c }) => {
  const s25 = c('s25'), reward = c('s25:reward'), same = c('s25:same')
  const s26 = c('s26'), blocks = c('s26:210000'), four = c('s26:four'), years = c('s26:years'), cuts = c('s26:cuts'), half = c('s26:half')
  const s27 = c('s27'), never = c('s27:never'), m21 = c('s27:21'), million = c('s27:million'), fractions = c('s27:fractions'), y2140 = c('s27:2140')
  const shot = cut(f, [[s25, 'stacks'], [s27, 'tube']])
  if (shot === 'stacks') {
    // # on the workbench: the block reward as a coin stack; a cleaver halves it again and again — five stacks shrinking
    // # left to right; a calendar flips four years between cuts
    const nCut = f < cuts ? 0 : Math.min(4, Math.floor((f - cuts) / 10) + 1)
    const heights = [50, 25, 12.5, 6.25, 3.125]
    return (
      <g>
        <Shot cam={camAt(f, [[s25, 540, 1050, 1.05], [blocks, 540, 1000, 1]], 30)}>
          <Lab id="pzhv" map={false}>
            {heights.map((h, k) => (k === 0 || k <= nCut) && <g key={k} transform={`translate(${150 + k * 195} 1250)`} opacity={on(f, k === 0 ? reward : cuts + (k - 1) * 10, 6)}>
              {Array.from({ length: Math.max(1, Math.round(h / 2.5)) }, (_, j) => <ellipse key={j} cx={0} cy={-10 - j * 22} rx={70} ry={20} fill={j % 2 ? P.btc : P.btcD} stroke={P.btcL} strokeWidth={3} />)}
              {h < 5 && <ellipse cx={0} cy={-10} rx={70 * (h / 5)} ry={20 * (h / 5)} fill={P.btc} />}
            </g>)}
            {f >= cuts - 4 && <g transform={`translate(${150 + Math.min(4, nCut) * 195 - 100} ${lerp(700, 1100, ((f - cuts + 4) % 10) / 10)}) rotate(-20)`}><rect x={-20} y={-220} width={140} height={200} rx={10} fill="#D8DEE4" stroke={P.steelD} strokeWidth={5} /><rect x={30} y={-300} width={40} height={90} rx={10} fill={P.wood} /></g>}
            {/* # calendar with year pages flipping */}
            <g transform="translate(870 420)" opacity={on(f, four - 6, 8)}><rect x={-110} y={-110} width={220} height={220} rx={10} fill={P.cream} /><rect x={-110} y={-110} width={220} height={56} rx={10} fill={P.coral} />
              {[0, 1, 2, 3].map((k) => <rect key={k} x={-80 + k * 44} y={-20} width={34} height={90} rx={6} fill={P.teal} opacity={on(f, years + k * 3, 6)} />)}</g>
            <Tag f={f} at={blocks} x={330} y={480} text="210,000 BLOCKS" color={P.cream} ink={P.ink} s={1.15} />
            {f >= same && f < same - 1 && null}{f >= half && f < half - 1 && null}
          </Lab>
        </Shot>
        <Grade id="pzhv" tint="#FFE7C0" tintO={0.05} vig={0.35} />
      </g>
    )
  }
  // # 'tube': a tall glass tube fills with coins — fast, then slower and slower; it never passes the brass 21M cap;
  // # the last tiny slivers drip in under a sign that reads 2140
  const fillT = easeOut(span(f, s27, y2140 + 20))
  return (
    <g>
      <Shot cam={camAt(f, [[s27, 540, 1000, 1], [m21, 540, 800, 1.08], [y2140, 540, 900, 1.02]], 30)}>
        <Lab id="pztb" map={false}>
          <rect x={390} y={360} width={300} height={1200} rx={34} fill="#FFFFFF" opacity={0.4} stroke="#FFFFFF" strokeWidth={10} />
          <rect x={406} y={1544 - 1120 * 0.97 * fillT} width={268} height={1120 * 0.97 * fillT} rx={24} fill={P.btc} opacity={0.88} />
          {Array.from({ length: Math.floor(24 * fillT) }, (_, k) => <ellipse key={k} cx={440 + ((k * 61) % 200)} cy={1520 - k * 44} rx={26} ry={10} fill={P.btcL} opacity={0.7} />)}
          <rect x={350} y={400} width={380} height={20} rx={8} fill="#B8862A" />
          <Tag f={f} at={m21} x={540} y={300} text="21,000,000" color={P.cream} ink={P.btcD} s={1.25} />
          {f >= fractions && [0, 1, 2].map((k) => { const t = span(f, fractions + k * 10, fractions + k * 10 + 18); return t > 0 && t < 1 ? <ellipse key={k} cx={540} cy={lerp(300, 1544 - 1120 * 0.97 * fillT, t)} rx={8} ry={4} fill={P.btc} /> : null })}
          {f >= y2140 && <g transform="translate(880 900)" opacity={on(f, y2140, 8)}><rect x={-120} y={-80} width={240} height={150} rx={12} fill={P.cream} stroke={P.ink} strokeWidth={6} /><text x={0} y={30} textAnchor="middle" fill={P.ink} style={{ font: '900 84px "Bebas Neue", "Inter"' }}>2140</text><rect x={-6} y={70} width={12} height={200} fill={P.woodD} /></g>}
          {person(LASZLO, { x: 190, y: 1760, s: 1.0, arms: 'point', face: f >= never ? 'surprised' : 'calm' })}
          {f >= million && f < million - 1 && null}
        </Lab>
      </Shot>
      <Grade id="pztb" tint="#FFE7C0" tintO={0.05} vig={0.35} />
    </g>
  )
}

// ============================================================ 10: limited supply, rising demand (s28)
const PzSupply: React.FC<PieceProps> = ({ f, c }) => {
  const s28 = c('s28'), simple = c('s28:simple'), limited = c('s28:limited'), supply = c('s28:supply'), demand = c('s28:demand'), willing = c('s28:willing'), pay = c('s28:pay')
  // # a market square at golden hour: one small glass case holds the few coins (limited supply); a queue of buyers grows
  // # in front of it, and the price sign on the pole climbs higher and higher
  const q = f < demand ? 2 : Math.min(9, 2 + Math.floor((f - demand) / 5))
  const lift = easeOut(span(f, willing - 6, pay + 20))
  const folks: Who[] = [TEEN, DRIVER, { ...TEEN, shirt: '#7A5AA8', shirtD: '#5A3A88' }, { ...DRIVER, shirt: P.palm, shirtD: P.palmD, cap: undefined, hair: '#6A4A2A' }, { ...LASZLO, glasses: false, shirt: P.coral, shirtD: P.coralD }]
  return (
    <g>
      <Shot cam={camAt(f, [[s28, 540, 1000, 1], [demand, 540, 1050, 1]], 30)}>
        <defs><linearGradient id="pzq-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFB07A" /><stop offset="1" stopColor="#FFE7B0" /></linearGradient></defs>
        <rect width={SW} height={SH} fill="url(#pzq-s)" />
        {[[0, 800, 260, 700], [240, 860, 220, 640], [820, 820, 260, 680]].map(([x, y, w, h], k) => <g key={k}><rect x={x} y={y} width={w} height={h} fill={[P.stucco, '#FFD9C0', '#E8F4E0'][k]} />{[0, 1, 2, 3].map((j) => <rect key={j} x={x + 30 + (j % 2) * (w / 2 - 10)} y={y + 60 + Math.floor(j / 2) * 200} width={w / 2 - 50} height={120} rx={6} fill="#BFE6F5" stroke={P.wood} strokeWidth={4} />)}</g>)}
        <Palm x={1000} y={1500} s={1.1} />
        <rect y={1500} width={SW} height={SH - 1500} fill="#E8D8B8" />
        {Array.from({ length: 4 }, (_, r) => Array.from({ length: 9 }, (_, k) => <ellipse key={`${r}-${k}`} cx={k * 130 + (r % 2) * 65} cy={1540 + r * 100} rx={56} ry={22} fill="#D8C49C" />))}
        {/* # the glass case with a few coins */}
        <g transform="translate(200 1500)" opacity={on(f, limited - 6, 8)}><rect x={-120} y={-300} width={240} height={300} rx={14} fill="#DFF4F2" opacity={0.65} stroke="#FFFFFF" strokeWidth={8} /><rect x={-140} y={-20} width={280} height={30} fill={P.woodD} />
          {[0, 1, 2].map((k) => <Coin key={k} x={-60 + k * 60} y={-60} s={0.55} />)}<rect x={-30} y={-340} width={60} height={50} rx={10} fill={P.steelD} /></g>
        {/* # the price sign on a pole */}
        <g transform={`translate(420 ${1480 - 560 * lift})`}><rect x={-80} y={-60} width={160} height={100} rx={12} fill={P.green} /><path d="M-30 10 L0 -30 L30 10 Z" fill="#FFFFFF" /></g>
        <rect x={414} y={900} width={12} height={600} fill={P.steelD} />
        {/* # the queue of buyers */}
        {Array.from({ length: q }, (_, k) => <g key={k}>{person(folks[k % folks.length], { x: 560 + k * 64, y: 1800 - (k % 2) * 30, s: 0.78, arms: k === 0 && f >= pay ? 'offer' : 'stand', face: 'happy', flip: true })}</g>)}
        {f >= simple && f < simple - 1 && null}{f >= supply && f < supply - 1 && null}
      </Shot>
      <Grade id="pzq" tint="#FFB86B" tintO={0.07} vig={0.38} />
    </g>
  )
}

// ============================================================ 11: no regrets — and your answer? (s29–s32)
const PzEnd: React.FC<PieceProps> = ({ f, c }) => {
  const s29 = c('s29'), says = c('s29:says'), regret = c('s29:regret')
  const s30 = c('s30'), fortune = c('s30:fortune'), kind = c('s30:kind'), money = c('s30:money')
  const s31 = c('s31'), someone = c('s31:someone'), first = c('s31:first'), spend = c('s31:spend')
  const s32 = c('s32'), you = c('s32:you'), traded = c('s32:traded'), pizzas = c('s32:pizzas')
  const shot = cut(f, [[s29, 'slice'], [s31, 'first'], [s32, 'choice']])
  if (shot === 'slice') {
    // # Laszlo at the den table, pizza slice in hand, shaking his head with a smile ("no regrets"); on "fortune" a faint
    // # golden mountain of coins appears behind him and fades — then just one small coin glows on the table: new money
    const shake = f >= regret ? 12 * Math.max(0, 1 - (f - regret) / 24) * (Math.floor((f - regret) / 4) % 2 ? 1 : -1) : 0
    const ghost = on(f, fortune - 4, 8) * (1 - on(f, kind, 10))
    return (
      <g>
        <Shot cam={camAt(f, [[s29, 540, 1150, 1.06], [s30, 540, 1050, 1]], 30)}>
          <Den id="pze">
            {ghost > 0 && <g opacity={0.6 * ghost}><Heap x={540} y={1100} n={36} s={1.6} /></g>}
            <rect x={160} y={1420} width={760} height={34} rx={8} fill={P.woodL} /><rect x={200} y={1454} width={30} height={200} fill={P.wood} /><rect x={850} y={1454} width={30} height={200} fill={P.wood} />
            <PizzaBox x={720} y={1420} s={0.9} open={1} n={5} />
            <g transform={`translate(0 0) rotate(${shake} 440 1400)`}>{person(LASZLO, { x: 400, y: 1740, s: 1.05, arms: 'eat', face: 'happy' })}</g>
            <g transform={`translate(${400 + 26 * 1.05} ${1740 - 312 * 1.05})`}><path d="M0 0 L60 -24 L40 30 Z" fill={P.pizza} stroke="#E8A03A" strokeWidth={5} /><circle cx={36} cy={-4} r={6} fill={P.sauce} /></g>
            {f >= kind && <g opacity={on(f, kind, 8)}><circle cx={560} cy={1380} r={90} fill={P.sun} opacity={0.3} /><Coin x={560} y={1380} s={0.7} /></g>}
            {f >= says && f < says - 1 && null}{f >= money && f < money - 1 && null}
          </Den>
        </Shot>
        <Grade id="pze" tint="#FFB86B" tintO={0.08} vig={0.42} />
      </g>
    )
  }
  if (shot === 'first') {
    // # memory tint: back on May 22nd at the porch — coins fly out of the CRT one way, two pizza boxes come the other: the
    // # first time bitcoin bought something real
    const swap = easeInOut(span(f, first - 4, spend + 14))
    return (
      <g>
        <Shot cam={camAt(f, [[s31, 540, 1100, 1.04]], 30)}>
          <Porch id="pzf1" open={1}>
            {person(LASZLO, { x: 430, y: 1720, s: 1.05, arms: 'hold', face: 'happy' })}
            {person(DRIVER, { x: 820, y: 1740, s: 1.05, arms: f >= spend ? 'offer' : 'hold', face: 'happy', flip: true })}
            {[0, 1, 2, 3].map((k) => <Coin key={k} x={lerp(500, 800, swap) + k * 20} y={1400 - k * 40 - 80 * Math.sin(swap * 3.14)} s={0.5} o={1 - on(f, spend + 14, 8)} />)}
            {[0, 1].map((k) => <PizzaBox key={k} x={lerp(800, 430, swap)} y={1520 - k * 50} s={0.7} />)}
            {f >= someone && f < someone - 1 && null}
          </Porch>
        </Shot>
        <Grade id="pzf1" tint="#E8B080" tintO={0.18} vig={0.55} />
      </g>
    )
  }
  // # 'choice': split — two pizza boxes on the left, a mountain of coins on the right; Laszlo in the middle shrugs at you
  const cam = camAt(f, [[s32, 540, 1050, 1], [you, 540, 1100, 1.06], [pizzas, 540, 1050, 1]], 30)
  return (
    <g>
      <Shot cam={cam}>
        <rect width={SW} height={SH} fill={P.coral} /><rect x={540} width={540} height={SH} fill={P.teal} />
        <Wallpaper w={540} h={SH} c="#FFFFFF" o={0.15} step={80} kind="dot" /><Wallpaper x={540} w={540} h={SH} c="#FFFFFF" o={0.15} step={80} kind="diamond" />
        <rect y={1540} width={SW} height={SH - 1540} fill="#00000022" />
        {[0, 1].map((k) => <PizzaBox key={k} x={270} y={1100 - k * 60} s={1.1} open={k === 1 ? 1 : 0} />)}
        <Heap x={810} y={1220} n={30} s={1.0} />
        <rect x={530} y={0} width={20} height={SH} fill="#FFFFFF" opacity={0.85} />
        {person(LASZLO, { x: 540, y: 1780, s: 1.15, arms: f >= traded ? 'shrug' : 'stand', face: f >= you ? 'smug' : 'happy' })}
      </Shot>
      <Grade id="pzch" tint="#FFE7C0" tintO={0.04} vig={0.4} />
    </g>
  )
}

export const STORYPIZZA = [
  makePiece('pz-hook', 'Bitcoin pizza deal: sunset Florida street (FLORIDA plate, MAY 2010 sign); Laszlo hungry at his CRT posts a pizza offer of 10,000 BTC; a California teen takes it in his sunny bedroom; a driver hands two pizza boxes over at the porch; the pizzas on the table with a $41 tag, then a tower of cash bundles grows to the ceiling with $500,000,000+', {
    canvas: 'tall', mood: 'light', Component: PzHook,
    beats: [...beat('s1', ['', '2010', 'florida']), ...beat('s2', ['', 'laszlo', 'hungry', 'posted', 'online', 'pay', 'ten', 'bitcoins', 'pizzas']), ...beat('s3', ['', '19yearold', 'california', 'took', 'deal', 'arranged', 'pizzas', 'delivered']),
      ...beat('s4', ['', 'time', 'bitcoins', 'worth', 'fortyone']), ...beat('s5', ['', 'today', 'coins', 'worth', 'half', 'billion', 'depending', 'price'])],
    scenes: [
      { at: 's1', name: 'Florida street at sunset', drawn: ['coral sky', 'sun', 'palms', 'stucco house', 'lit window', 'flamingo', 'mailbox', 'sedan with Florida plate', 'MAY 2010 sign'] },
      { at: 's2', name: "Laszlo's den", drawn: ['leaf wallpaper', 'window with palm', 'bookshelves', 'desk', 'CRT with forum post', 'beige tower PC', 'lamp', 'mug', 'Laszlo'] },
      { at: 's3', name: 'California bedroom', drawn: ['sunny window with hills', 'surfboard', 'poster', 'bed', 'laptop with pizza post', 'teen'] },
      { at: 's3:arranged', name: 'front porch', drawn: ['teal door opening', 'porch light', 'potted palms', 'doormat', 'driver', 'two pizza boxes', 'Laszlo'] },
      { at: 's4', name: 'den table', drawn: ['two open pizzas', '$41 tag', 'tower of cash bundles', 'price chart monitor'] },
    ],
    sfx: [] }),
  makePiece('pz-home', 'Bitcoin pizza: night in the den, Laszlo puzzles over a heap of coins; the beige tower PC whirs to life and coins hop out of it into a jar; the camera pushes into the glowing PC', {
    canvas: 'tall', mood: 'light', Component: PzHome,
    beats: [...beat('s6', ['', 'where', 'laszlo', 'bitcoins', 'first']), ...beat('s7', ['', 'mined', 'computer', 'home']), ...beat('s8', ['', 'worked'])],
    scenes: [{ at: 's6', name: 'den at night', drawn: ['night window with moon', 'shelves', 'desk lamp glow', 'CRT', 'tower PC with fans', 'coin heap', 'coin jar', 'Laszlo'] }],
    sfx: [] }),
  makePiece('pz-block', 'Bitcoin pizza mechanism: a main street where the bank shutter rolls down and the money printing shop shows CLOSED; then a garage workshop world map where pins light up and payment slips fly into a glass block, a clock sweeps ten minutes; then miners verify each slip under a magnifier and race for the empty slot on the shelf of past blocks', {
    canvas: 'tall', mood: 'light', Component: PzBlock,
    beats: [...beat('s9', ['', 'bank', 'company', 'printing', 'coins', 'circulation', 'mining']), ...beat('s10', ['', 'ten', 'minutes', 'transactions', 'world', 'collected', 'block']), ...beat('s11', ['', 'miners', 'assemble', 'verify', 'compete', 'add', 'permanent', 'record'])],
    scenes: [
      { at: 's9', name: 'main street bank and print shop', drawn: ['bank with columns', 'rolling shutter', 'print shop', 'printing press', 'CLOSED sign', 'clouds', 'street'] },
      { at: 's9:mining', name: 'workshop world map', drawn: ['pegboard with tools', 'world map with pins', 'flying payment slips', 'glass block', 'wall clock', 'workbench', 'fluorescent lights'] },
      { at: 's11', name: 'workbench of miners', drawn: ['shelf of past blocks', 'empty slot', 'payment slips', 'magnifier', 'three mining machines', 'race bars'] },
    ],
    sfx: [] }),
  makePiece('pz-hash', 'Bitcoin pizza proof of work: the block header card with a ticking NONCE box is fed into a big teal SHA-256 machine with gears; it prints a long hash strip; a green target strip of zeros hangs above and each try is red; pull back to rows of mining machines and a spinning electricity meter with a climbing counter; then one hash starts with ten zeros and a stamp seals the block', {
    canvas: 'tall', mood: 'light', Component: PzHash,
    beats: [...beat('s12', ['', 'computer', 'header', 'changes', 'nonce', 'runs', 'mathematical', 'sha256']), ...beat('s13', ['', 'long', 'string', 'characters', 'hash']),
      ...beat('s14', ['', 'challenge', 'finding', 'below', 'target', 'appears', 'zeros', 'beginning']), ...beat('s15', ['', 'shortcut', 'computer', 'changing', 'trying', 'billions', 'network', 'consuming', 'electricity']), ...beat('s16', ['', 'proof', 'work'])],
    scenes: [
      { at: 's12', name: 'SHA-256 machine', drawn: ['glass block', 'header card with nonce', 'SHA-256 machine with gears and dials', 'hash strip', 'target strip', 'red cross', 'workshop'] },
      { at: 's14', name: 'target check at the machine', drawn: ['target strip of zeros', 'red hash strip', 'red cross', 'SHA-256 machine', 'nonce card'] },
      { at: 's15:network', name: 'mining farm', drawn: ['rows of mining machines', 'warehouse beams', 'electricity meter', 'tried-count counter', 'lights'] },
      { at: 's16', name: 'winning hash', drawn: ['target strip', 'winning hash with zeros', 'stamp', 'sealed block', 'Laszlo cheering'] },
    ],
    sfx: [['s16:proof', 'ding', 0.3]] }),
  makePiece('pz-broadcast', 'Bitcoin pizza broadcast: from Florida on the wall map green rings spread to every pin and each computer flashes a green tick; then the checked block slides onto the shelf and new coins plus small fee coins drop into the winner\'s jar', {
    canvas: 'tall', mood: 'light', Component: PzBroadcast,
    beats: [...beat('s17', ['', 'miner', 'valid', 'broadcasts', 'block', 'other', 'verify', 'instantly']), ...beat('s18', ['', 'passes', 'checks', 'receives', 'newly', 'bitcoins', 'fees'])],
    scenes: [
      { at: 's17', name: 'world map broadcast', drawn: ['world map', 'green rings', 'pins with ticks', 'bench of computers', 'block'] },
      { at: 's18', name: 'reward jar', drawn: ['shelf of blocks', 'block sliding in', 'coin jar', 'falling coins', 'fee slips', 'Laszlo'] },
    ],
    sfx: [['s18:receives', 'coin', 0.35]] }),
  makePiece('pz-chain', 'Bitcoin pizza chain: five blocks linked by chain on the bench, each carrying the colour code of the block before; a hooded cheater changes an old block and every block after it turns red, his lone machine can\'t keep up with the network\'s growing tower of blocks; a padlock closes and his eraser breaks', {
    canvas: 'tall', mood: 'light', Component: PzChain,
    beats: [...beat('s19', ['', 'clever', 'every', 'block', 'reference', 'before']), ...beat('s20', ['', 'changing', 'old', 'transaction', 'redoing', 'work', 'every', 'after', 'catching', 'rest', 'network']), ...beat('s21', ['', 'history', 'difficult', 'rewrite'])],
    scenes: [{ at: 's19', name: 'chain of blocks', drawn: ['five linked blocks', 'colour codes', 'reference tags', 'hooded cheater', 'lone machine', 'network tower of blocks', 'padlock', 'broken eraser'] }],
    sfx: [] }),
  makePiece('pz-lottery', 'Bitcoin pizza lottery picture: a striped lottery booth in the workshop; sparks run down the cable from the socket into a ticket machine, tickets pile up, one glows gold and a new coin pops out', {
    canvas: 'tall', mood: 'light', Component: PzLottery,
    beats: [...beat('s22', ['', 'think', 'lottery', 'tickets', 'electricity', 'prize', 'money'])],
    scenes: [{ at: 's22', name: 'lottery booth', drawn: ['striped booth', 'power socket and cable', 'sparks', 'ticket machine', 'tickets', 'golden ticket', 'new coin', 'Laszlo'] }],
    sfx: [] }),
  makePiece('pz-2010', 'Bitcoin pizza 2010: the den at night with a 2010 calendar; the beige PC shows +50 and coins pour into a laundry basket; neighbours\' windows glow with home computers; the basket fills with thousands of coins', {
    canvas: 'tall', mood: 'light', Component: Pz2010,
    beats: [...beat('s23', ['', '2010', 'successfully', 'mined', 'block', 'paid', '50']), ...beat('s24', ['', 'mining', 'possible', 'personal', 'computers', 'laszlo', 'accumulate', 'thousands'])],
    scenes: [{ at: 's23', name: 'den in 2010', drawn: ['2010 calendar', 'CRT showing +50', 'tower PC', 'laundry basket of coins', 'neighbours windows with PCs', 'Laszlo'] }],
    sfx: [] }),
  makePiece('pz-halving', 'Bitcoin pizza halving: coin stacks on the workbench halved again and again by a cleaver, five stacks shrinking, a calendar flipping four years, a 210,000 BLOCKS tag; then a tall glass tube fills slower and slower under a brass 21,000,000 cap, last slivers drip in under a 2140 sign', {
    canvas: 'tall', mood: 'light', Component: PzHalving,
    beats: [...beat('s25', ['', 'reward', 'same']), ...beat('s26', ['', '210000', 'blocks', 'four', 'years', 'cuts', 'half']), ...beat('s27', ['', 'never', '21', 'million', 'final', 'fractions', '2140'])],
    scenes: [
      { at: 's25', name: 'halving stacks', drawn: ['coin stacks', 'cleaver', 'calendar', '210,000 BLOCKS tag', 'workbench', 'pegboard'] },
      { at: 's27', name: 'glass tube cap', drawn: ['glass tube of coins', 'brass cap', '21,000,000 tag', 'dripping slivers', '2140 sign', 'Laszlo'] },
    ],
    sfx: [] }),
  makePiece('pz-supply', 'Bitcoin pizza supply and demand: a golden-hour market square, a small glass case with a few coins, a queue of buyers growing and a green price sign climbing up its pole', {
    canvas: 'tall', mood: 'light', Component: PzSupply,
    beats: [...beat('s28', ['', 'simple', 'limited', 'supply', 'demand', 'willing', 'pay'])],
    scenes: [{ at: 's28', name: 'market square', drawn: ['golden sky', 'pastel buildings', 'palm', 'cobbles', 'glass case with coins', 'price sign on pole', 'queue of buyers'] }],
    sfx: [] }),
  makePiece('pz-end', 'Bitcoin pizza ending: Laszlo eats a slice at the den table and shakes his head smiling, a ghost mountain of coins fades to one small glowing coin; a sepia memory of the porch swap — coins one way, two pizzas the other; then a split screen, pizzas left, coin mountain right, Laszlo shrugging at the viewer', {
    canvas: 'tall', mood: 'light', Component: PzEnd,
    beats: [...beat('s29', ['', 'laszlo', 'says', 'regret']), ...beat('s30', ['', 'because', 'then', 'bitcoins', 'fortune', 'new', 'kind', 'money']), ...beat('s31', ['', 'someone', 'first', 'spend']), ...beat('s32', ['', 'you', 'laszlo', 'traded', 'ten', 'pizzas'])],
    scenes: [
      { at: 's29', name: 'den table with pizza', drawn: ['pizza box', 'slice in hand', 'ghost coin mountain', 'glowing coin', 'den shelves', 'window'] },
      { at: 's31', name: 'porch memory', drawn: ['porch', 'coins flying', 'pizza boxes', 'driver', 'Laszlo', 'sepia tint'] },
      { at: 's32', name: 'the choice', drawn: ['coral half with pizza boxes', 'teal half with coin mountain', 'Laszlo shrugging'] },
    ],
    sfx: [] }),
]
