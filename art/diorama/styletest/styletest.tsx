// ============================================================
// STYLE TEST STILLS (2026-11-20) — owner: "show me a test still frame for
// each visual u proposed". One frame per storytelling style, 1080×1920.
//   fable  — simple symbolic figures, group colours, few props, dusk field
//   con    — cartoon acting: smug trickster vs shocked banker, big faces
//   true   — cinematic real-person scene, period office, dramatic light
// (the "you" story still comes from the finished gym Short.)
// Render: npx remotion still art/index.tsx StyleTest out.png --props='{"style":"fable"}'
// ============================================================
import React from 'react'
import { getPose, type Pose } from '../../rig/pose'
import { Famous } from '../../covers/v2/famous'
import { Cast, FLOOR, Grade, LightPool, Rays, SW, SH, Soft, type At } from '../story/kit'

// # a sticker-label pill that is fully shown (Pill animates in from frame `at`)
const Label: React.FC<{ text: string; x: number; y: number; size?: number; bg?: string; ink?: string }> = ({ text, x, y, size = 46, bg = '#1C1A22', ink = '#FFFFFF' }) => {
  const w = text.length * size * 0.62 + 56
  return (
    <g>
      <rect x={x - w / 2} y={y - size * 0.95} width={w} height={size * 1.5} rx={size * 0.4} fill={bg} opacity={0.92} />
      <text x={x} y={y + size * 0.12} fontSize={size} fontFamily="Bebas Neue, Arial Black" fill={ink} textAnchor="middle" letterSpacing={2}>{text}</text>
    </g>
  )
}

// ------------------------------------------------------------ FABLE
// # simple bean figure: round head, capsule body, stick limbs, coloured scarf = group
const Bean: React.FC<{ x: number; y: number; c: string; s?: number; arm?: 'down' | 'up' | 'hold'; face?: 'happy' | 'sad' | 'calm' }> = ({ x, y, c, s = 1, arm = 'down', face = 'calm' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={70} ry={14} fill="#000" opacity={0.25} />
    <path d="M-22 0 L-26 -120 M22 0 L26 -120" stroke="#F4EEE2" strokeWidth={16} strokeLinecap="round" />
    <rect x={-44} y={-280} width={88} height={175} rx={44} fill="#F4EEE2" />
    <rect x={-46} y={-268} width={92} height={30} rx={12} fill={c} />
    <path d="M30 -255 l26 70" stroke={c} strokeWidth={18} strokeLinecap="round" />
    {arm === 'down' && <path d="M-44 -230 Q-70 -180 -66 -130 M44 -230 Q70 -180 66 -130" stroke="#F4EEE2" strokeWidth={15} fill="none" strokeLinecap="round" />}
    {arm === 'up' && <path d="M-44 -230 Q-90 -290 -80 -350 M44 -230 Q90 -290 80 -350" stroke="#F4EEE2" strokeWidth={15} fill="none" strokeLinecap="round" />}
    {arm === 'hold' && <path d="M-44 -230 Q-80 -190 -40 -160 M44 -230 Q80 -190 40 -160" stroke="#F4EEE2" strokeWidth={15} fill="none" strokeLinecap="round" />}
    <circle cx={0} cy={-340} r={58} fill="#F4EEE2" />
    <circle cx={-18} cy={-345} r={6} fill="#2A2230" /><circle cx={18} cy={-345} r={6} fill="#2A2230" />
    {face === 'happy' && <path d="M-18 -322 Q0 -305 18 -322" stroke="#2A2230" strokeWidth={5} fill="none" strokeLinecap="round" />}
    {face === 'sad' && <path d="M-16 -312 Q0 -326 16 -312" stroke="#2A2230" strokeWidth={5} fill="none" strokeLinecap="round" />}
    {face === 'calm' && <path d="M-12 -318 L12 -318" stroke="#2A2230" strokeWidth={5} strokeLinecap="round" />}
  </g>
)
const Sack: React.FC<{ x: number; y: number; s?: number; open?: boolean }> = ({ x, y, s = 1, open }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-60 0 Q-75 -80 -40 -120 L40 -120 Q75 -80 60 0 Z" fill="#C9A06A" stroke="#8A6A3E" strokeWidth={5} />
    <path d="M-40 -120 Q0 -140 40 -120" stroke="#8A6A3E" strokeWidth={8} fill="none" />
    {open && [[-20, -132], [0, -140], [18, -130], [-8, -150]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={9} ry={6} fill="#F2D27A" />)}
  </g>
)
const Sprout: React.FC<{ x: number; y: number; h: number }> = ({ x, y, h }) => (
  <g>
    <path d={`M${x} ${y} L${x} ${y - h}`} stroke="#4E9A3A" strokeWidth={6} />
    <path d={`M${x} ${y - h * 0.6} q-30 -18 -40 -2 q20 14 40 2 M${x} ${y - h * 0.85} q30 -18 40 -2 q-20 14 -40 2`} fill="#6CC04A" />
  </g>
)
const Fable: React.FC = () => (
  <svg viewBox={`0 0 ${SW} ${SH}`} width={SW} height={SH}>
    <defs>
      <linearGradient id="fsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2E2650" /><stop offset="0.55" stopColor="#C8607A" /><stop offset="1" stopColor="#F7B267" /></linearGradient>
      <linearGradient id="fgr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7A4E3A" /><stop offset="1" stopColor="#2E1E1A" /></linearGradient>
    </defs>
    <rect width={SW} height={SH} fill="url(#fsky)" />
    <circle cx={780} cy={1020} r={130} fill="#FFD9A0" opacity={0.85} />
    {[[150, 380], [620, 300], [900, 460]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={110} ry={22} fill="#FFFFFF" opacity={0.12} />)}
    <path d="M0 1130 Q270 1080 540 1120 T1080 1110 L1080 1200 L0 1200 Z" fill="#5A3A4A" opacity={0.7} />
    <rect y={1150} width={SW} height={SH - 1150} fill="url(#fgr)" />
    {/* # furrows: three plots, one per group */}
    {[0, 1, 2].map((k) => <path key={k} d={`M${60 + k * 340} ${1260 + k * 4} L${360 + k * 340} ${1260 + k * 4}`} stroke="#5A3A2A" strokeWidth={10} strokeLinecap="round" opacity={0.6} />)}
    {/* # group 1 (red) ate the seed: empty sack */}
    <Sack x={130} y={1510} s={0.8} />
    <Bean x={250} y={1560} c="#E0503A" face="sad" arm="down" />
    {/* # group 2 (blue) keeps a small row */}
    {[460, 520, 580].map((x) => <Sprout key={x} x={x} y={1290} h={60} />)}
    <Bean x={540} y={1560} c="#3A8AE0" face="calm" arm="hold" />
    {/* # group 3 (green) planted it all: tall field */}
    {[760, 810, 860, 910, 960, 1010].map((x, i) => <Sprout key={x} x={x} y={1290 + (i % 2) * 20} h={130 + (i % 3) * 30} />)}
    <Sack x={1000} y={1520} s={0.7} open />
    <Bean x={860} y={1560} c="#4CB050" face="happy" arm="up" />
    <Label text="1 SACK EACH" x={540} y={640} />
    <Grade id="fg" tint="#FF9A6A" tintO={0.06} vig={0.6} />
    <rect x={180} y={1720} width={720} height={84} rx={10} fill="#111" opacity={0.85} />
    <text x={540} y={1777} fontSize={46} fontFamily="Arial" fontWeight={700} fill="#FFF" textAnchor="middle">The third group planted it all.</text>
  </svg>
)

// ------------------------------------------------------------ CON (cartoon acting)
const Con: React.FC = () => {
  const smug: Pose = { ...getPose('armsCrossed'), expression: 'smug' }
  const shocked: Pose = { ...getPose('shock'), expression: 'shocked' }
  const hero: At = { x: 300, y: FLOOR + 120, scale: 1.75 }
  const banker: At = { x: 800, y: FLOOR + 120, scale: 1.75 }
  return (
    <svg viewBox={`0 0 ${SW} ${SH}`} width={SW} height={SH}>
      <defs>
        <linearGradient id="cwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1E6E6A" /><stop offset="1" stopColor="#14504E" /></linearGradient>
      </defs>
      <rect width={SW} height={SH} fill="url(#cwall)" />
      {/* # marble columns + vault door: a bank lobby */}
      {[60, 940].map((x) => <g key={x}><rect x={x} y={200} width={90} height={1360} fill="#E9DFC8" /><rect x={x - 20} y={180} width={130} height={40} fill="#D8CBB0" /><rect x={x - 20} y={1540} width={130} height={40} fill="#D8CBB0" /></g>)}
      <circle cx={540} cy={720} r={300} fill="#B8A06A" stroke="#7A6630" strokeWidth={22} />
      <circle cx={540} cy={720} r={210} fill="none" stroke="#7A6630" strokeWidth={10} />
      {[0, 60, 120, 180, 240, 300].map((a) => <rect key={a} x={530} y={430} width={20} height={80} fill="#7A6630" transform={`rotate(${a} 540 720)`} />)}
      <circle cx={540} cy={720} r={50} fill="#7A6630" />
      <text x={540} y={300} fontSize={70} fontFamily="Bebas Neue, Arial Black" fill="#FFE9A8" textAnchor="middle" letterSpacing={6}>FIRST CITY BANK</text>
      <rect y={1480} width={SW} height={SH - 1480} fill="#C9B48A" />
      {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={k * 180} y={1480} width={180} height={440} fill={k % 2 ? '#BCA67A' : '#D4C094'} />)}
      <LightPool id="cl" x={540} y={1650} rx={520} ry={90} o={0.35} />
      {/* # the trick: car keys on the counter, a tiny $15 bill */}
      <Cast who="investor" pose={smug} at={hero} f={40} />
      <Cast who="buyer" pose={shocked} at={banker} f={40} flip />
      {/* # sweat drops + a shock burst over the banker */}
      {[[905, 700], [700, 690]].map(([x, y], i) => <path key={i} d={`M${x} ${y} q-14 26 0 34 q14 -8 0 -34`} fill="#9AD8FF" />)}
      {[0, 1, 2, 3, 4].map((k) => <path key={k} d="M0 -40 L0 -90" stroke="#FFE14A" strokeWidth={10} strokeLinecap="round" transform={`translate(820 640) rotate(${-60 + k * 30})`} />)}
      <g transform="translate(540 1110) rotate(-8)"><rect x={-90} y={-46} width={180} height={92} rx={8} fill="#7CC08A" stroke="#3E7A4A" strokeWidth={5} /><text x={0} y={18} fontSize={58} fontFamily="Bebas Neue, Arial Black" fill="#24502E" textAnchor="middle">$15</text></g>
      <Label text="FOR A WHOLE MONTH?!" x={540} y={1840} bg="#E0402A" />
      <Grade id="cg" tint="#FFD27A" tintO={0.06} vig={0.5} />
    </svg>
  )
}

// ------------------------------------------------------------ TRUE STORY (cinematic)
const True: React.FC = () => (
  <svg viewBox={`0 0 ${SW} ${SH}`} width={SW} height={SH}>
    <defs>
      <linearGradient id="twall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A1C16" /><stop offset="1" stopColor="#140D0A" /></linearGradient>
      <linearGradient id="tdesk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6A3E22" /><stop offset="1" stopColor="#3A2010" /></linearGradient>
      <linearGradient id="twin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1A2A48" /><stop offset="1" stopColor="#3A4A6A" /></linearGradient>
    </defs>
    <rect width={SW} height={SH} fill="url(#twall)" />
    {/* # wood panelling */}
    {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={k * 180 + 10} y={180} width={160} height={1000} fill="#3A271C" stroke="#4A3224" strokeWidth={6} />)}
    {/* # night window, 1960s Omaha street lights */}
    <rect x={620} y={300} width={380} height={520} fill="url(#twin)" stroke="#5A3E2A" strokeWidth={18} />
    <path d="M810 300 L810 820 M620 560 L1000 560" stroke="#5A3E2A" strokeWidth={12} />
    {[[680, 760], [740, 740], [900, 770], [960, 750]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={6} fill="#FFD27A" />)}
    {/* # framed newspaper + calendar 1965 */}
    <rect x={110} y={330} width={300} height={380} fill="#E8E0C8" stroke="#7A5A3A" strokeWidth={14} />
    {[0, 1, 2, 3, 4, 5, 6].map((k) => <rect key={k} x={140} y={420 + k * 38} width={240 - (k % 3) * 40} height={14} fill="#9A9078" />)}
    <text x={260} y={395} fontSize={44} fontFamily="Georgia" fontWeight={700} fill="#2A2018" textAnchor="middle">THE HERALD</text>
    {/* # desk, lamp cone, papers */}
    <Rays id="tr" x={780} y={900} angle={-20} len={900} n={3} color="#FFE2A8" o={0.08} />
    <Soft id="tlamp" blur={30} o={0.5}><ellipse cx={540} cy={1330} rx={460} ry={120} fill="#FFC66A" /></Soft>
    <Famous who="buffett" mood="calm" x={540} y={1180} s={1.25} />
    <rect x={0} y={1300} width={SW} height={620} fill="url(#tdesk)" />
    <rect x={0} y={1300} width={SW} height={18} fill="#8A5A34" />
    <path d="M820 1300 L860 1080 L800 1080 Z M790 1080 L880 1080 L900 1040 L770 1040 Z" fill="#2E4A3A" />
    <Soft id="tlg" blur={20} o={0.7}><circle cx={835} cy={1090} r={46} fill="#FFE2A8" /></Soft>
    {[[240, 1360, -6], [330, 1380, 4]].map(([x, y, r], i) => <rect key={i} x={x} y={y} width={260} height={170} fill="#EFE6CE" transform={`rotate(${r} ${x} ${y})`} />)}
    {[0, 1, 2, 3].map((k) => <rect key={k} x={270} y={1400 + k * 30} width={180} height={10} fill="#A89A7A" transform="rotate(-6 240 1360)" />)}
    <Label text="OMAHA, 1965" x={540} y={200} bg="#000000" ink="#F2D9A0" />
    <Grade id="tg" tint="#FF9A4A" tintO={0.1} vig={0.75} />
    <rect x={120} y={1720} width={840} height={84} rx={10} fill="#111" opacity={0.85} />
    <text x={540} y={1777} fontSize={44} fontFamily="Arial" fontWeight={700} fill="#FFF" textAnchor="middle">He bought a dying textile mill.</text>
  </svg>
)

export const StyleTest: React.FC<{ style: string }> = ({ style }) =>
  style === 'con' ? <Con /> : style === 'true' ? <True /> : <Fable />
