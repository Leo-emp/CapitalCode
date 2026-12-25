// ============================================================
// THROWAWAY SPIKE (2026-12-10): "Luxury Noir" look test for the
// airline Short. NOT approved, NOT production — three review stills:
//   LuxGate   s1  "Airlines sell seats that don't exist, on purpose."
//   LuxMoney  s13 "…nine extra tickets bring in about $1,800…"
//   LuxCabin  s16 "But sometimes, everyone shows up."
// Look: near-black sets, champagne-gold light, ivory type, a serif
// (Cormorant Garamond) for key words, marble / lacquer / leather.
// Cast: our HD hero restyled in a navy suit + gold tie (test look
// only, added at runtime so the real cast file is untouched).
// ============================================================
import React from 'react'
import { AbsoluteFill, staticFile, continueRender, delayRender } from 'remotion'
import { loadFont } from '@remotion/fonts'
import { Actor, actorHeight, heldPoint } from '../art/rig/Actor'
import { LOOKS_HD } from '../art/rig/hd/CharacterHD'
import { loadBrandFonts } from '../art/fonts'

// # the test look: the hero's own face and hair, navy suit, ivory shirt, gold tie, dress shoes
LOOKS_HD.heroLux = {
  ...LOOKS_HD.hero,
  top: 'blazer',
  jacket: ['#3A4F86', '#22325E', '#141E3C'],
  tee: '#F4EEE2',
  tie: '#D4B878',
  pants: ['#1A2546', '#111933'],
  shoes: 'dress',
}

// ------------------------------------------------------------ fonts (serif loaded once; the render waits for it)
let fontsStarted = false
export const useLuxFonts = () => {
  loadBrandFonts()
  if (fontsStarted) return
  fontsStarted = true
  const h = delayRender('lux serif')
  Promise.all([
    loadFont({ family: 'Cinzel', url: staticFile('fonts/Cinzel-VF.ttf'), weight: '400 900' }),
    loadFont({ family: 'Cormorant', url: staticFile('fonts/CormorantGaramond-VF.ttf'), weight: '300 700' }),
    loadFont({ family: 'Cormorant', url: staticFile('fonts/CormorantGaramond-Italic-VF.ttf'), weight: '300 700', style: 'italic' }),
  ]).then(() => continueRender(h)).catch(() => continueRender(h))
}

// ------------------------------------------------------------ palette
export const L = {
  black: '#070707', char: '#121110', char2: '#1B1A18',
  gold: '#D4B878', goldL: '#F2DFA8', goldD: '#8A6E3A', goldDD: '#4E3D1E',
  ivory: '#EFE9DC', ivory2: '#B8B0A0', leather: '#5A3826', leatherL: '#8A5A3C',
}
const W = 1080, H = 1920
export const SERIF = 'Cinzel'

// # shared gradients (one <defs> per still)
export const Defs: React.FC = () => (
  <defs>
    <linearGradient id="goldBar" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={L.goldL} /><stop offset=".5" stopColor={L.gold} /><stop offset="1" stopColor={L.goldD} />
    </linearGradient>
    <linearGradient id="goldSheen" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#FFF4D2" /><stop offset=".35" stopColor={L.gold} /><stop offset=".7" stopColor={L.goldD} /><stop offset="1" stopColor={L.goldL} />
    </linearGradient>
    <linearGradient id="lacquer" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#26241F" /><stop offset=".12" stopColor="#141312" /><stop offset="1" stopColor="#050505" />
    </linearGradient>
    <linearGradient id="marble" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#1C1B19" /><stop offset="1" stopColor="#070707" />
    </linearGradient>
    <radialGradient id="pool" cx=".5" cy=".5" r=".5">
      <stop offset="0" stopColor={L.goldL} stopOpacity=".55" /><stop offset=".45" stopColor={L.gold} stopOpacity=".18" /><stop offset="1" stopColor={L.gold} stopOpacity="0" />
    </radialGradient>
    <radialGradient id="vig" cx=".5" cy=".45" r=".75">
      <stop offset=".55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".78" />
    </radialGradient>
    <linearGradient id="night" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#05070D" /><stop offset=".7" stopColor="#10131D" /><stop offset="1" stopColor="#2A2318" />
    </linearGradient>
    <linearGradient id="leather" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#3A2418" /><stop offset=".35" stopColor={L.leatherL} /><stop offset=".6" stopColor={L.leather} /><stop offset="1" stopColor="#2A1A10" />
    </linearGradient>
    <filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18" /></filter>
    <filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" /></filter>
  </defs>
)

// # the headline: a small Inter kicker, then an ivory line and a gold italic line in the serif
const Headline: React.FC<{ kicker?: string; a: string; b: string; y?: number; size?: number }> = ({ kicker, a, b, y = 300, size = 104 }) => {
  const z = size * 0.66 // # Cinzel capitals run wide: scale the cap size down from the old serif size
  return (
    <g>
      {kicker && <text x={W / 2} y={y - z * 1.25} textAnchor="middle" fill={L.gold} style={{ font: '500 26px Inter', letterSpacing: 9 }}>{kicker}</text>}
      <text x={W / 2} y={y} textAnchor="middle" fill={L.ivory} style={{ font: `500 ${z}px ${SERIF}`, letterSpacing: z * 0.15 }}>{a.toUpperCase()}</text>
      <text x={W / 2} y={y + z * 1.45} textAnchor="middle" fill="url(#goldBar)" style={{ font: `700 ${z}px ${SERIF}`, letterSpacing: z * 0.15 }}>{b.toUpperCase()}</text>
    </g>
  )
}

// # a gold boarding pass (centred on x,y)
export const Pass: React.FC<{ x: number; y: number; s?: number; r?: number; seat?: string; label?: string }> = ({ x, y, s = 1, r = 0, seat = '189', label }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-104} y={-58} width={208} height={116} rx={10} fill="#000" opacity=".45" transform="translate(6 10)" />
    <rect x={-104} y={-58} width={208} height={116} rx={10} fill="url(#goldSheen)" />
    <rect x={-98} y={-52} width={196} height={104} rx={7} fill="none" stroke={L.goldDD} strokeOpacity=".5" strokeWidth={1.5} />
    <text x={-86} y={-24} fill={L.goldDD} style={{ font: '600 13px Inter', letterSpacing: 3 }}>BOARDING PASS</text>
    <text x={-86} y={26} fill="#2A1F0C" style={{ font: `700 34px ${SERIF}`, letterSpacing: 3 }}>{(label ?? `Seat ${seat}`).toUpperCase()}</text>
    <line x1={52} y1={-52} x2={52} y2={52} stroke={L.goldDD} strokeDasharray="4 5" strokeWidth={2} />
    {[0, 1, 2, 3, 4, 5, 6].map((k) => <rect key={k} x={62 + k * 5} y={-30} width={k % 3 ? 2 : 3.5} height={60} fill="#2A1F0C" opacity=".75" />)}
  </g>
)

export const Vignette: React.FC = () => <rect width={W} height={H} fill="url(#vig)" />

// # film grain + a faint warm haze, drawn as a fixed noise pattern (still frames: no flicker needed)
export const Grain: React.FC = () => (
  <g opacity=".07">
    <filter id="noise"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" /><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1.4 -0.2" /></filter>
    <rect width={W} height={H} filter="url(#noise)" />
  </g>
)

// ============================================================ 1. THE GATE — s1
export const LuxGate: React.FC = () => {
  useLuxFonts()
  const f = 30
  const heroX = 330, heroY = 1360, heroS = 1.12
  const hp = heldPoint('present', { x: heroX, y: heroY, scale: heroS })
  // # the plane's cabin windows: the last one is the seat that doesn't exist (a gold dashed ghost)
  const windows = Array.from({ length: 11 }, (_, k) => 150 + k * 66)
  return (
    <AbsoluteFill style={{ background: L.black }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <Defs />
        {/* # back wall */}
        <rect width={W} height={H} fill={L.char} />
        {/* # the great window onto the apron at night */}
        <rect x={40} y={470} width={1000} height={620} fill="url(#night)" />
        {/* # distant runway lights */}
        {Array.from({ length: 40 }, (_, k) => <circle key={k} cx={50 + k * 25} cy={1040 + (k % 3) * 6} r={k % 4 ? 2 : 3} fill={k % 5 ? L.goldL : '#9FC4FF'} opacity={0.5 + 0.4 * ((k * 37) % 10) / 10} />)}
        <rect x={40} y={1060} width={1000} height={30} fill="#1C160E" />
        {/* # the plane at the jet bridge: champagne fuselage, lit windows */}
        <g>
          <ellipse cx={560} cy={870} rx={620} ry={20} fill="#000" opacity=".5" />
          <path d="M-40 760 H930 C1010 760 1060 800 1070 830 C1060 862 1010 880 930 880 H-40 Z" fill="#D8CFBE" />
          <path d="M-40 760 H930 C1010 760 1060 800 1070 830 L-40 830 Z" fill="#EDE6D8" />
          <path d="M-40 852 H1000 C985 866 960 880 930 880 H-40 Z" fill="#A69C88" />
          <rect x={-40} y={838} width={1000} height={6} fill={L.gold} />
          {windows.map((x, k) => k < 10
            ? <g key={k}><rect x={x} y={790} width={28} height={34} rx={12} fill="#2A2116" /><rect x={x + 3} y={793} width={22} height={28} rx={10} fill={L.goldL} opacity=".9" /></g>
            : <g key={k}>
                <rect x={x - 22} y={768} width={72} height={78} rx={30} fill={L.gold} opacity=".55" filter="url(#glow)" />
                <rect x={x} y={790} width={28} height={34} rx={12} fill="none" stroke={L.goldL} strokeWidth={4} strokeDasharray="6 4" />
                <text x={x + 14} y={760} textAnchor="middle" fill={L.goldL} style={{ font: '600 20px Inter', letterSpacing: 3 }}>189?</text>
              </g>)}
          {/* # the jet bridge reaching the door */}
          <path d="M40 960 L240 900 L240 760 L40 820 Z" fill="#1A1814" />
          <path d="M40 960 L240 900 L240 892 L40 950 Z" fill={L.gold} opacity=".6" />
          {/* # the tail */}
          <path d="M-40 760 L-40 600 L60 600 L120 760 Z" fill="#CFC5B2" />
        </g>
        {/* # glass reflections */}
        <path d="M120 470 L300 470 L80 1090 L-100 1090 Z" fill="#fff" opacity=".035" />
        <path d="M640 470 L700 470 L480 1090 L420 1090 Z" fill="#fff" opacity=".03" />
        {/* # window mullions: black steel with a gold edge */}
        {[40, 290, 540, 790, 1040].map((x) => <g key={x}><rect x={x - 9} y={460} width={18} height={640} fill="#0B0B0B" /><rect x={x - 9} y={460} width={2} height={640} fill={L.gold} opacity=".55" /></g>)}
        <rect x={30} y={455} width={1020} height={16} fill="#0B0B0B" /><rect x={30} y={469} width={1020} height={2} fill={L.gold} opacity=".6" />
        <rect x={30} y={1090} width={1020} height={22} fill="#0B0B0B" /><rect x={30} y={1090} width={1020} height={2} fill={L.gold} opacity=".6" />
        {/* # ceiling light line */}
        <rect x={0} y={420} width={W} height={4} fill={L.goldL} opacity=".7" />
        <rect x={0} y={400} width={W} height={60} fill={L.gold} opacity=".08" filter="url(#soft)" />
        {/* # black marble floor with veins and the window's reflection */}
        <rect x={0} y={1112} width={W} height={H - 1112} fill="url(#marble)" />
        <rect x={40} y={1112} width={1000} height={340} fill={L.goldL} opacity=".07" />
        <path d="M560 1112 L620 1112 L700 1900 L540 1900 Z" fill={L.goldL} opacity=".05" />
        {[[0, 1200, 400, 1260, 1080, 1230], [0, 1420, 300, 1380, 700, 1460], [200, 1700, 600, 1620, 1080, 1680]].map(([a, b, c, d, e, g], k) =>
          <path key={k} d={`M${a} ${b} Q${c} ${d} ${e} ${g}`} stroke="#3A3630" strokeWidth={2} fill="none" opacity=".7" />)}
        {/* # the gate desk: black lacquer, gold trim, the gate number in the serif */}
        <ellipse cx={780} cy={1330} rx={300} ry={40} fill="#000" opacity=".6" />
        <rect x={600} y={1090} width={360} height={240} rx={6} fill="url(#lacquer)" />
        <rect x={590} y={1078} width={380} height={18} rx={4} fill="url(#goldBar)" />
        <rect x={600} y={1300} width={360} height={4} fill={L.gold} opacity=".5" />
        <text x={780} y={1230} textAnchor="middle" fill={L.gold} style={{ font: `600 84px ${SERIF}`, letterSpacing: 6 }}>A9</text>
        <text x={780} y={1272} textAnchor="middle" fill={L.ivory2} style={{ font: '500 18px Inter', letterSpacing: 6 }}>BOARDING</text>
        {/* # a brass lamp glow on the desk */}
        <circle cx={900} cy={1060} r={120} fill="url(#pool)" />
        <rect x={893} y={1000} width={6} height={80} fill={L.goldD} /><path d="M870 1000 H922 L910 975 H882 Z" fill="url(#goldBar)" />
        {/* # warm key light on the hero */}
        <ellipse cx={heroX} cy={1000} rx={300} ry={460} fill={L.gold} opacity=".10" filter="url(#soft)" />
        <ellipse cx={heroX} cy={heroY + 6} rx={150} ry={22} fill="#000" opacity=".7" />
        {/* # the hero: holds the pass up, puzzled */}
        <Actor who="heroLux" pose="present" expression="thinking" x={heroX} y={heroY} scale={heroS} frame={f} />
        <Pass x={hp.x + 70} y={hp.y - 40} s={0.92} r={-8} />
                <Headline kicker="AIRLINES SELL" a="Seats that" b="don't exist." y={250} size={100} />
        <Vignette />
        <Grain />
      </svg>
    </AbsoluteFill>
  )
}

// ============================================================ 2. THE MONEY ROOM — s13
export const LuxMoney: React.FC = () => {
  useLuxFonts()
  const f = 30
  const heroX = 250, heroY = 1395, heroS = 1.08
  const hp = heldPoint('present', { x: heroX, y: heroY, scale: heroS })
  // # nine coin stacks in one clean row, each on its own $200 ticket
  const stacks = Array.from({ length: 9 }, (_, k) => 452 + k * 61)
  return (
    <AbsoluteFill style={{ background: L.black }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <Defs />
        {/* # walnut panelled wall */}
        <rect width={W} height={H} fill="#140E0A" />
        {Array.from({ length: 6 }, (_, k) => (
          <g key={k}>
            <rect x={k * 180 + 14} y={600} width={152} height={560} rx={4} fill="#1E140D" />
            <rect x={k * 180 + 14} y={600} width={152} height={560} rx={4} fill="none" stroke={L.goldD} strokeOpacity=".35" strokeWidth={2} />
            <rect x={k * 180 + 30} y={616} width={120} height={528} rx={2} fill="#22170F" />
          </g>
        ))}
        <rect x={0} y={570} width={W} height={10} fill="url(#goldBar)" opacity=".8" />
        {/* # a tall window, upper right: the plane flying away into the night */}
        <rect x={660} y={640} width={300} height={380} fill="url(#night)" />
        {Array.from({ length: 18 }, (_, k) => <circle key={k} cx={670 + ((k * 53) % 280)} cy={660 + ((k * 97) % 200)} r={1.4} fill="#fff" opacity=".5" />)}
        <path d="M730 900 L820 880 L890 860 L900 866 L830 892 L760 912 Z" fill="#D8CFBE" />
        <circle cx={900} cy={862} r={3} fill="#FF6A5A" />
        <rect x={660} y={640} width={300} height={380} fill="none" stroke="#0A0705" strokeWidth={14} />
        <rect x={805} y={640} width={10} height={380} fill="#0A0705" />
        <rect x={653} y={633} width={314} height={394} fill="none" stroke={L.gold} strokeOpacity=".5" strokeWidth={2} />
        {/* # a brass pendant lamp over the desk and its pool of light */}
        <rect x={668} y={580} width={4} height={200} fill={L.goldD} />
        <path d="M610 830 Q670 760 730 830 Z" fill="url(#goldBar)" />
        <ellipse cx={670} cy={830} rx={60} ry={8} fill={L.goldL} />
        <path d="M610 830 L470 1140 L870 1140 L730 830 Z" fill={L.goldL} opacity=".06" />
        <circle cx={680} cy={1120} r={380} fill="url(#pool)" />
        {/* # the hero behind the desk, holding up one $200 ticket */}
        <ellipse cx={heroX} cy={1000} rx={260} ry={420} fill={L.gold} opacity=".08" filter="url(#soft)" />
        <Actor who="heroLux" pose="present" expression="smug" x={heroX} y={heroY} scale={heroS} frame={f} />
        <Pass x={hp.x + 70} y={hp.y - 40} s={0.8} r={-8} label="$200" />
        {/* # the desk: black lacquer with a gold edge and inlaid panels */}
        <rect x={40} y={1150} width={1000} height={250} rx={6} fill="url(#lacquer)" />
        <rect x={30} y={1136} width={1020} height={20} rx={5} fill="url(#goldBar)" />
        {[90, 420, 750].map((x) => <rect key={x} x={x} y={1200} width={240} height={150} rx={4} fill="none" stroke={L.gold} strokeOpacity=".35" strokeWidth={2} />)}
        {/* # nine tickets on the desk, a gold stack on each */}
        {stacks.map((x, k) => (
          <g key={k}>
            <rect x={x - 26} y={1124} width={52} height={14} rx={3} fill="url(#goldSheen)" />
            {Array.from({ length: 5 }, (_, c) => (
              <g key={c}>
                <ellipse cx={x} cy={1118 - c * 11} rx={22} ry={7} fill={L.goldDD} />
                <ellipse cx={x} cy={1114 - c * 11} rx={22} ry={7} fill="url(#goldBar)" />
              </g>
            ))}
          </g>
        ))}
        <text x={696} y={1186} textAnchor="middle" fill={L.goldL} style={{ font: '500 24px Inter', letterSpacing: 6 }}>9 EXTRA TICKETS × $200</text>
        {/* # the total: big serif gold number with a soft glow */}
        <text x={W / 2} y={420} textAnchor="middle" fill={L.gold} opacity=".35" filter="url(#glow)" style={{ font: `600 168px ${SERIF}`, letterSpacing: 6 }}>$1,800</text>
        <text x={W / 2} y={420} textAnchor="middle" fill="url(#goldBar)" style={{ font: `600 168px ${SERIF}`, letterSpacing: 6 }}>$1,800</text>
        <text x={W / 2} y={500} textAnchor="middle" fill={L.ivory} style={{ font: `500 40px ${SERIF}`, letterSpacing: 10 }}>ON JUST ONE FLIGHT</text>
        <Vignette />
        <Grain />
      </svg>
    </AbsoluteFill>
  )
}

// ============================================================ 3. THE CABIN — s16
// # we look down the cabin from the front bulkhead: every seat holds a passenger facing us,
// # and the hero, last to board, stands in the aisle with nowhere to sit
export const CAST = ['buyer', 'investor', 'owner', 'guest', 'roomie', 'coder', 'fdA', 'fdB', 'fdC', 'fdD', 'fdE', 'fdF', 'tr2', 'tr3', 'nwA', 'nwB']
export const FACES = ['neutral', 'smiling', 'neutral', 'smug', 'smiling', 'neutral', 'thinking', 'smiling'] as const
// # a wingback leather seat seen from the front, sized to a seated actor
export const SeatFront: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => {
  const h = actorHeight('sit', s), w = 250 * s
  return (
    <g>
      <rect x={x - w / 2} y={y - h * 1.08} width={w} height={h * 0.78} rx={40 * s} fill="url(#leather)" />
      <rect x={x - w / 2 + 14 * s} y={y - h * 1.08 + 10 * s} width={w - 28 * s} height={8 * s} rx={4 * s} fill={L.gold} opacity=".6" />
      <rect x={x - w / 2 - 18 * s} y={y - h * 0.5} width={30 * s} height={h * 0.18} rx={10 * s} fill="#3A2418" />
      <rect x={x + w / 2 - 12 * s} y={y - h * 0.5} width={30 * s} height={h * 0.18} rx={10 * s} fill="#3A2418" />
      <rect x={x - w / 2 - 18 * s} y={y - h * 0.5} width={w + 36 * s} height={6 * s} fill={L.gold} opacity=".45" />
      <rect x={x - w / 2} y={y - h * 0.38} width={w} height={h * 0.16} rx={12 * s} fill="#4A2E1E" />
      <rect x={x - w / 2 + 6 * s} y={y - h * 0.24} width={w - 12 * s} height={h * 0.22} rx={8 * s} fill="#24160D" />
      <rect x={x - w / 2 + 6 * s} y={y - h * 0.24} width={w - 12 * s} height={5 * s} fill={L.gold} opacity=".35" />
    </g>
  )
}
export const LuxCabin: React.FC = () => {
  useLuxFonts()
  const f = 30
  const VX = 540, VY = 700 // # vanishing point
  const heroX = 540, heroY = 1470, heroS = 1.1
  // # far → near: feet line and scale of each row
  const rows: [number, number][] = [[860, 0.34], [960, 0.46], [1110, 0.64], [1360, 0.9]]
  return (
    <AbsoluteFill style={{ background: L.black }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <Defs />
        <rect width={W} height={H} fill="#0C0B0A" />
        {/* # the cabin shell: curved ceiling, side walls with lit windows, gold light lines converging */}
        <path d={`M0 420 Q${VX} 300 ${W} 420 L${VX + 120} ${VY - 80} L${VX - 120} ${VY - 80} Z`} fill="#16140F" />
        <path d={`M0 420 L${VX - 120} ${VY - 80} L${VX - 140} ${VY + 160} L0 1500 Z`} fill="#1C1A16" />
        <path d={`M${W} 420 L${VX + 120} ${VY - 80} L${VX + 140} ${VY + 160} L${W} 1500 Z`} fill="#1C1A16" />
        {[0.2, 0.42, 0.62].map((t, k) => [-1, 1].map((side) => {
          const x = VX + side * (140 + 400 * (1 - t)), y = VY + 20 + 200 * (1 - t), sc = 0.4 + 0.9 * (1 - t)
          return <g key={`${k}${side}`}><ellipse cx={x} cy={y} rx={14 * sc} ry={22 * sc} fill={L.goldL} opacity=".55" /><ellipse cx={x} cy={y} rx={22 * sc} ry={32 * sc} fill="none" stroke="#0A0908" strokeWidth={6 * sc} /></g>
        }))}
        {[0, W].map((x, k) => <line key={k} x1={x} y1={470} x2={VX + (x ? 120 : -120)} y2={VY - 76} stroke={L.goldL} strokeWidth={3} opacity=".6" />)}
        <path d={`M${VX - 60} ${VY - 80} L${VX + 60} ${VY - 80} L${VX + 260} 330 L${VX - 260} 330 Z`} fill={L.gold} opacity=".12" filter="url(#soft)" />
        <rect x={VX - 120} y={VY - 80} width={240} height={240} fill="#1A1712" />
        <rect x={VX - 36} y={VY - 60} width={72} height={200} fill={L.gold} opacity=".22" />
        {/* # the aisle carpet */}
        <path d={`M${VX - 40} ${VY + 160} L${VX + 40} ${VY + 160} L${W / 2 + 230} ${H} L${W / 2 - 230} ${H} Z`} fill="#141A2C" />
        <path d={`M${VX - 6} ${VY + 160} L${VX + 6} ${VY + 160} L${W / 2 + 46} ${H} L${W / 2 - 46} ${H} Z`} fill={L.gold} opacity=".3" />
        {/* # rows of seated passengers, all facing us: every seat is taken */}
        {rows.map(([y, s], r) => (
          <g key={r}>
            {[-1, 1].map((side) => [0, 1].map((j) => {
              const x = VX + side * (150 * s + 135 * s + j * 285 * s)
              const i = r * 4 + (side + 1) + j
              return (
                <g key={`${side}${j}`}>
                  <SeatFront x={x} y={y} s={s} />
                  <Actor who={CAST[i % CAST.length]} pose="sit" expression={FACES[i % FACES.length]} x={x} y={y} scale={s} frame={f + i * 7} life={i + 1} />
                </g>
              )
            }))}
          </g>
        ))}
        {/* # the hero, last to board, frozen in the aisle with his pass: nowhere to sit */}
        <ellipse cx={heroX} cy={1100} rx={240} ry={420} fill={L.gold} opacity=".10" filter="url(#soft)" />
        <ellipse cx={heroX} cy={heroY + 6} rx={140} ry={20} fill="#000" opacity=".7" />
        <Actor who="heroLux" pose="shock" expression="shocked" x={heroX} y={heroY} scale={heroS} frame={f} />
        <Headline a="Everyone" b="shows up." y={250} size={110} />
        <Vignette />
        <Grain />
      </svg>
    </AbsoluteFill>
  )
}

// ============================================================ FONT SHEET — 5 luxury type options for the headline
let sheetFonts = false
const useSheetFonts = () => {
  useLuxFonts()
  if (sheetFonts) return
  sheetFonts = true
  const h = delayRender('lux font sheet')
  const F = (family: string, file: string, style?: string) => loadFont({ family, url: staticFile(`fonts/${file}`), weight: '400 900', ...(style ? { style } : {}) })
  Promise.all([
    F('Bodoni Moda', 'BodoniModa-VF.ttf'), F('Bodoni Moda', 'BodoniModa-Italic-VF.ttf', 'italic'),
    F('Playfair Display', 'PlayfairDisplay-VF.ttf'), F('Playfair Display', 'PlayfairDisplay-Italic-VF.ttf', 'italic'),
    F('Cinzel', 'Cinzel-VF.ttf'), F('Italiana', 'Italiana-Regular.ttf'), F('Marcellus', 'Marcellus-Regular.ttf'),
  ]).then(() => continueRender(h)).catch(() => continueRender(h))
}
type Opt = { key: string; name: string; feel: string; a: React.ReactNode; b: React.ReactNode }
export const LuxFonts: React.FC = () => {
  useSheetFonts()
  const opts: Opt[] = [
    { key: 'A', name: 'Bodoni Moda', feel: 'fashion house · Vogue, Dior',
      a: <tspan style={{ font: "500 84px 'Bodoni Moda'" }}>Seats that</tspan>, b: <tspan style={{ font: "italic 500 84px 'Bodoni Moda'" }}>don't exist.</tspan> },
    { key: 'B', name: 'Playfair Display', feel: 'luxury editorial · magazine cover',
      a: <tspan style={{ font: "600 80px 'Playfair Display'" }}>Seats that</tspan>, b: <tspan style={{ font: "italic 500 80px 'Playfair Display'" }}>don't exist.</tspan> },
    { key: 'C', name: 'Cinzel', feel: 'engraved roman capitals · fine jewellery',
      a: <tspan style={{ font: "500 64px Cinzel", letterSpacing: 10 }}>SEATS THAT</tspan>, b: <tspan style={{ font: "700 64px Cinzel", letterSpacing: 10 }}>DON'T EXIST</tspan> },
    { key: 'D', name: 'Italiana', feel: 'thin high-contrast caps · perfume, haute couture',
      a: <tspan style={{ font: "400 74px Italiana", letterSpacing: 14 }}>SEATS THAT</tspan>, b: <tspan style={{ font: "400 74px Italiana", letterSpacing: 14 }}>DON'T EXIST</tspan> },
    { key: 'E', name: 'Marcellus', feel: 'flared roman caps · watchmaker, private bank',
      a: <tspan style={{ font: "400 66px Marcellus", letterSpacing: 9 }}>SEATS THAT</tspan>, b: <tspan style={{ font: "400 66px Marcellus", letterSpacing: 9 }}>DON'T EXIST</tspan> },
  ]
  return (
    <AbsoluteFill style={{ background: L.black }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <Defs />
        <rect width={W} height={H} fill="#0B0A09" />
        <text x={W / 2} y={110} textAnchor="middle" fill={L.ivory2} style={{ font: '500 24px Inter', letterSpacing: 8 }}>PICK A HEADLINE FONT</text>
        {opts.map((o, k) => {
          const y = 170 + k * 345
          return (
            <g key={o.key}>
              <rect x={50} y={y} width={980} height={320} rx={18} fill="#141210" stroke={L.gold} strokeOpacity=".22" strokeWidth={2} />
              <text x={84} y={y + 50} fill={L.gold} style={{ font: '600 26px Inter', letterSpacing: 4 }}>{`${o.key} · ${o.name.toUpperCase()}`}</text>
              <text x={996} y={y + 50} textAnchor="end" fill={L.ivory2} style={{ font: '400 21px Inter' }}>{o.feel}</text>
              <text x={W / 2} y={y + 160} textAnchor="middle" fill={L.ivory}>{o.a}</text>
              <text x={W / 2} y={y + 262} textAnchor="middle" fill="url(#goldBar)">{o.b}</text>
            </g>
          )
        })}
        <Grain />
      </svg>
    </AbsoluteFill>
  )
}
