// ============================================================
// COVER: "The Stinky Bin Cheat Code" ink Short (owner 2026-12-25: "full detail dense, rich polished cc mix cover",
// "dont put the text at bottom" → the whole headline sits in the sky, nothing written low).
// MIX: golden street, dirty bins at every house. LEFT the filthy bin (slime, flies, stink) and the horrified neighbour; RIGHT you, grinning,
// beside a shining bin that overflows with cash; soft sunburst behind the words, houses, dog, garden, falling notes.
// "HOW STINKY BINS / BRING IN $9,000 / A MONTH" (white-cyan on sunset gold; 300 homes x $30)
// ============================================================
import React from 'react'
import { type V2 } from './kit'
import { Head } from './headline'
import { pair3 } from './shorts1117'
import { Part } from '../cast'
import { InkDefs, INK, C, RED, ink, hash } from '../../ink/kit'
import { POSES } from '../../ink/you'
import { Actor } from '../../ink/cast'
import { Street, Bin, BIN_B, GOLD, Stink, Flies, Puddle, Shine, Twenty, Dog, many } from '../../ink/bins/sets'

const F = 47
// # one bank note
const Note: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-66} y={-34} width={132} height={68} rx={7} fill={C.money} {...ink(5)} /><rect x={-54} y={-23} width={108} height={46} rx={4} fill="none" stroke={C.moneyD} strokeWidth={4} /><circle r={19} fill="#E9F8DC" {...ink(4)} /><path d="M6 -8 q-12 -7 -13 1 q0 6 7 7 q8 1 7 7 q-1 8 -14 1 M0 -13 v26" stroke="#2E7D45" strokeWidth={4} fill="none" strokeLinecap="round" /></g>

const BINS = pair3('The Stinky Bin Cheat Code', 'bins1', 'Golden street: slimy fly-covered bin and the horrified neighbour on the left; you grinning beside a shining bin overflowing with cash on the right; houses, dog, garden. "HOW STINKY BINS BRING IN $9,000 A MONTH"', () => (
  <g>
    <InkDefs />
    <Part name="street" kind="scenery" x={0} y={0} w={1080} h={1920}>
      <Street f={F} mood="gold" bins={0.9} near="lawn" off={1} sun={[540, -900, 1]}>
      </Street>
    </Part>
    {/* # soft sunburst behind the words */}
    <defs><radialGradient id="binsglow" cx="540" cy="480" r="620" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#FFF6CF" /><stop offset="0.45" stopColor="#FFE58F" stopOpacity={0.8} /><stop offset="1" stopColor="#FFE58F" stopOpacity={0} /></radialGradient><linearGradient id="binsfade" x1="0" y1="0" x2="0" y2="760" gradientUnits="userSpaceOnUse"><stop offset="0.72" stopColor="#fff" /><stop offset="0.99" stopColor="#000" /></linearGradient><mask id="binssky" maskUnits="userSpaceOnUse" x={0} y={0} width={1080} height={760}><rect width={1080} height={760} fill="url(#binsfade)" /></mask></defs>
    <g mask="url(#binssky)"><rect width={1080} height={760} fill="url(#binsglow)" opacity={0.6} />{many(16).map((i) => <path key={i} d="M0 0 L-70 -900 H70Z" transform={`translate(540 480) rotate(${i * 22.5 + 6})`} fill="url(#binsray)" />)}</g>
    <defs><radialGradient id="binsray" cx="0" cy="0" r="700" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#FFFFFF" stopOpacity={0.95} /><stop offset="1" stopColor="#FFFFFF" stopOpacity={0.1} /></radialGradient></defs>
    {/* # LEFT: the job nobody wants — he backs away from it */}
    <Actor look="sam" pose={POSES.shock} face="worried" x={118} y={1600} s={0.9} f={F} seed={3} lookDir={1} />
    <Puddle x={325} y={1690} w={170} f={F} dirty /><Stink x={320} y={1330} f={F} n={4} w={230} h={220} />
    <Bin x={325} y={1680} s={1.08} dirty={1} open={0.4} full={1} f={F} /><Flies x={310} y={1200} f={F} n={6} r={150} s={1.5} />
    {/* # RIGHT: the cash bin */}
    <Bin x={890} y={1660} s={1.2} open={0.98} tag f={F} />
    <g>{([[800, 1322, -24], [872, 1290, -6], [950, 1316, 16], [830, 1262, -38], [918, 1244, 12], [872, 1222, -12]] as const).slice().reverse().map(([x, y, r], i) => <Note key={i} x={x} y={y} r={r} s={1.02} />)}</g>
    {/* # rim of the bin redrawn over the notes so they sit inside it */}
    <path d="M772 1340 H1008 L1002 1372 H778Z" fill={'#4C8C5C'} {...ink(5)} /><path d="M782 1350 H990" stroke="#FFFFFF" strokeWidth={6} opacity={0.5} strokeLinecap="round" />
    <Shine x={890} y={1650} f={F} w={330} h={380} n={8} />
    {/* # YOU */}
    <Actor look="hero" pose={POSES.cash} face="grin" x={610} y={1680} s={1.08} f={F} seed={1} lookDir={1} held={(h) => <g><Twenty x={h.r[0] + 4} y={h.r[1] - 40} s={0.9} r={-24} /><Twenty x={h.r[0] + 30} y={h.r[1] - 44} s={0.9} r={0} /><Twenty x={h.r[0] + 56} y={h.r[1] - 30} s={0.9} r={22} /></g>} />
    {/* # garden edge: flowers and tufts, no words down here */}
    <Dog x={560} y={1815} f={F} s={1} />
    {many(26).map((i) => { const x = 20 + i * 42 + hash(i) * 18, y = 1880 + hash(i + 7) * 30, h = 50 + hash(i + 3) * 60, c = ['#FF8FB8', GOLD, '#FFFFFF', '#B79AE8', RED][i % 5]; return <g key={i}><path d={`M${x} ${y + 40} q${hash(i) * 14 - 7} ${-h / 2} 0 ${-h}`} stroke="#2F7D43" strokeWidth={8} fill="none" strokeLinecap="round" /><path d={`M${x} ${y} q-26 -4 -30 -28 q26 0 30 28Z`} fill="#4FAE58" {...ink(3)} />{[0, 72, 144, 216, 288].map((q) => <ellipse key={q} cx={x + Math.cos(q / 57.3) * 15} cy={y + 40 - h + Math.sin(q / 57.3) * 15} rx={13} ry={13} fill={c} {...ink(3)} />)}<circle cx={x} cy={y + 40 - h} r={9} fill={c === GOLD ? '#C96B3C' : GOLD} {...ink(3)} /></g> })}
    {many(9).map((i) => <Note key={i} x={[70, 1010, 420, 980, 60, 560, 1030, 690, 250][i]} y={[760, 830, 900, 1080, 990, 800, 960, 850, 830][i]} r={hash(i) * 90 - 45} s={0.52 + hash(i + 4) * 0.2} />)}
    <Head p="white-cyan" lines={[{ t: 'HOW STINKY BINS', size: 150 }, { t: 'BRING IN', size: 130 }, { t: '$9,000 A MONTH', size: 168 }]} x={550} y={272} />
  </g>
))
export const BINS1225COVER: V2[] = [...BINS]
export { BIN_B }
