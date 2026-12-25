// ============================================================
// "How to Build a Billion-Dollar Business" — second drawing kit (bb- prefix): the places and objects of the
// four steps. Same world as kit.tsx (THE GROWING TOWER): apricot golden hour, sage, cobalt glass, terracotta,
// mustard; navy dusk for risk. Every object is drawn with a ground shadow, a light side and a dark side.
// ============================================================
import React from 'react'
import { clamp01, easeOut, lerp, span } from '../kit'
import { B, BIG, Shade } from './kit'

// ------------------------------------------------------------ the street of small shops (survival odds)
// # one small shop front: brick, awning in its own colour, a lit window with goods; shut = the metal shutter rolls down
export const Shop: React.FC<{ x: number; y: number; s?: number; hue: string; shut?: number; dark?: boolean; empty?: number; f?: number }> = ({ x, y, s = 1, hue, shut = 0, dark, empty = 0, f = 0 }) => {
  const sh = easeOut(shut)
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Shade x={0} y={0} w={220} />
      <rect x={-100} y={-250} width={200} height={250} fill="url(#bb-bricks)" />
      <rect x={-100} y={-250} width={200} height={250} fill="#000" opacity={dark ? 0.35 : 0} />
      <rect x={-108} y={-262} width={216} height={16} rx={4} fill={B.brickD} />
      {/* # the window and its goods */}
      <rect x={-76} y={-170} width={152} height={120} rx={6} fill={dark ? (sh < 0.95 ? B.lamp : '#2A2E52') : '#FFF1D8'} />
      {empty < 1 && <g opacity={1 - empty}>{[-44, 0, 44].map((gx, k) => <g key={k}><rect x={gx - 16} y={-110 - (k % 2) * 16} width={32} height={50 + (k % 2) * 16} rx={6} fill={[B.rose, B.cobalt, B.sage][k]} /><rect x={gx - 16} y={-110 - (k % 2) * 16} width={32} height={10} rx={4} fill="#fff" opacity={0.35} /></g>)}</g>}
      <rect x={-76} y={-62} width={152} height={12} fill={B.woodD} />
      {/* # striped awning */}
      <path d="M-116 -214 H116 L100 -180 H-100 Z" fill={hue} />
      {[0, 1, 2, 3].map((k) => <path key={k} d={`M${-116 + k * 58} -214 h29 L${-100 + k * 50 + 25} -180 h-25 Z`} fill="#FFFFFF" opacity={0.55} />)}
      <rect x={-40} y={-40} width={80} height={40} fill={B.woodD} opacity={0.85} />
      {/* # the shutter rolls down over window and door */}
      {sh > 0 && <g><rect x={-84} y={-178} width={168} height={178 * sh} fill="#8D96A3" />{Array.from({ length: Math.floor(10 * sh) }, (_, k) => <rect key={k} x={-84} y={-170 + k * 17.5} width={168} height={3} fill="#6E7784" />)}<rect x={-84} y={-178 + 178 * sh - 8} width={168} height={8} fill="#5F6773" /></g>}
      {dark && sh < 0.95 && <ellipse cx={0} cy={6} rx={130} ry={16} fill={B.lamp} opacity={0.25 + 0.05 * Math.sin(f / 9 + x)} />}
    </g>
  )
}
// # a little tumbleweed that rolls along y (the "nobody came" shop)
export const Tumble: React.FC<{ x: number; y: number; f: number; o?: number }> = ({ x, y, f, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y - 34}) rotate(${f * 6})`} opacity={o}>{[0, 60, 120].map((r) => <ellipse key={r} rx={34} ry={22} fill="none" stroke="#B88A5A" strokeWidth={5} transform={`rotate(${r})`} />)}</g>
)

// ------------------------------------------------------------ small people (crowds without the full rig)
// # a simple rounded person: head, body, arms; hue = shirt; wave lifts one arm; o fades
export const Folk: React.FC<{ x: number; y: number; s?: number; hue?: string; skin?: string; hair?: string; wave?: number; o?: number; back?: boolean }> = ({ x, y, s = 1, hue = B.cobalt, skin = '#E8B994', hair = '#3B2A22', wave = 0, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={0} rx={40} ry={8} fill="#4A2A14" opacity={0.14} />
    <rect x={-20} y={-60} width={16} height={60} rx={8} fill={B.ink} /><rect x={4} y={-60} width={16} height={60} rx={8} fill={B.ink} />
    <path d="M-34 -60 Q-34 -140 0 -140 Q34 -140 34 -60 Z" fill={hue} />
    <path d={`M30 -124 Q${48 + wave * 10} ${-100 - wave * 50} ${44 + wave * 8} ${-70 - wave * 80}`} stroke={hue} strokeWidth={14} fill="none" strokeLinecap="round" />
    <path d="M-30 -124 Q-48 -100 -44 -70" stroke={hue} strokeWidth={14} fill="none" strokeLinecap="round" />
    <circle cx={0} cy={-166} r={28} fill={skin} />
    <path d="M-28 -170 Q-28 -200 0 -200 Q28 -200 28 -170 Q16 -184 0 -184 Q-16 -184 -28 -170 Z" fill={hair} />
    <circle cx={-9} cy={-166} r={3.5} fill={B.ink} /><circle cx={9} cy={-166} r={3.5} fill={B.ink} /><path d="M-8 -154 q8 6 16 0" stroke={B.ink} strokeWidth={3} fill="none" strokeLinecap="round" />
  </g>
)
const HUES = [B.cobalt, B.rose, B.sage, B.mustard, B.brick, B.cobaltD, B.sageD, B.apricotD, B.roseD, B.mustardD]
const SKINS = ['#E8B994', '#C68B62', '#F1CBAA', '#8D5A3B', '#D9A27A']
const HAIRS = ['#3B2A22', '#1E1A1C', '#8A5A2B', '#C9A14A', '#5A3A2A']
export const folkLook = (k: number) => ({ hue: HUES[k % HUES.length], skin: SKINS[(k * 3) % SKINS.length], hair: HAIRS[(k * 7) % HAIRS.length] })
// # a far crowd: rows of tiny heads and shoulders filling a band (for "millions"); p fills it left to right
export const Crowd: React.FC<{ x: number; y: number; w: number; rows?: number; p?: number; s?: number; dark?: boolean }> = ({ x, y, w, rows = 4, p = 1, s = 1, dark }) => {
  const per = Math.floor(w / (44 * s)), n = rows * per, show = Math.floor(n * clamp01(p))
  return (
    <g>{Array.from({ length: show }, (_, k) => { const r = Math.floor(k / per), cx = x + (k % per) * 44 * s + (r % 2) * 22 * s, cy = y + r * 34 * s, L = folkLook(k * 5 + r)
      return <g key={k} transform={`translate(${cx} ${cy}) scale(${s})`} opacity={dark ? 0.8 : 1}><path d="M-18 30 Q-18 0 0 0 Q18 0 18 30 Z" fill={L.hue} /><circle cy={-10} r={12} fill={L.skin} /><path d="M-12 -12 Q-12 -24 0 -24 Q12 -24 12 -12 Q6 -18 0 -18 Q-6 -18 -12 -12 Z" fill={L.hair} /></g> })}</g>
  )
}

// ------------------------------------------------------------ the TV world (reaching millions)
// # a TV studio stage: a round lit floor, two armchairs, a gift box on a small table, studio lights above
export const Studio: React.FC<{ f?: number; gift?: number; star?: number }> = ({ f = 0, gift = 0, star = 0 }) => (
  <g>
    <rect width={1920} height={1080} fill="#3A2346" />
    <rect width={1920} height={760} fill="url(#bb-studio)" />
    <defs><linearGradient id="bb-studio" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5B2E5E" /><stop offset="1" stopColor="#B4567A" /></linearGradient></defs>
    {Array.from({ length: 9 }, (_, k) => <rect key={k} x={110 + k * 200} y={120} width={120} height={520} rx={60} fill="#FFFFFF" opacity={0.06} />)}
    {[300, 1620].map((x, k) => <g key={k}><path d={`M${x} 40 L${x - 220} 760 H${x + 220} Z`} fill="#FFE9C0" opacity={0.09 + 0.02 * Math.sin(f / 12 + k)} /><rect x={x - 40} y={20} width={80} height={44} rx={10} fill="#2A1A30" /><circle cx={x} cy={64} r={16} fill="#FFF3D6" /></g>)}
    <ellipse cx={960} cy={830} rx={860} ry={130} fill="#E8A3B8" /><ellipse cx={960} cy={810} rx={820} ry={112} fill="#F6C6D2" />
    {[620, 1300].map((x, k) => <g key={k} transform={`translate(${x} 800)`}><Shade x={0} y={0} w={240} /><rect x={-110} y={-170} width={220} height={120} rx={40} fill={k ? B.mustard : B.sage} /><rect x={-130} y={-110} width={260} height={90} rx={30} fill={k ? B.mustardD : B.sageD} /><rect x={-100} y={-30} width={16} height={30} fill={B.woodD} /><rect x={84} y={-30} width={16} height={30} fill={B.woodD} /></g>)}
    <g transform="translate(960 780)"><Shade x={0} y={0} w={200} /><rect x={-80} y={-120} width={160} height={16} rx={6} fill={B.woodD} /><rect x={-10} y={-104} width={20} height={104} fill={B.woodD} />
      {gift > 0 && <g transform={`translate(0 -120) scale(${easeOut(gift)})`}>
        <circle cy={-70} r={140} fill="url(#bb-glow)" opacity={star} />
        <rect x={-70} y={-110} width={140} height={110} rx={8} fill={B.rose} /><rect x={-12} y={-110} width={24} height={110} fill={B.goldL} /><rect x={-76} y={-124} width={152} height={30} rx={8} fill={B.roseD} />
        <path d="M0 -124 q-50 -50 -40 -6 M0 -124 q50 -50 40 -6" stroke={B.goldL} strokeWidth={12} fill="none" strokeLinecap="round" />
        {star > 0 && <path transform={`translate(0 -200) scale(${easeOut(star)}) rotate(${f})`} d="M0 -40 L11 -12 L40 -12 L17 6 L26 36 L0 18 L-26 36 L-17 6 L-40 -12 L-11 -12 Z" fill={B.gold} stroke={B.goldD} strokeWidth={3} />}
      </g>}
    </g>
  </g>
)
// # an old box television on legs with a glowing screen; children are drawn on the screen (centre 0,0, 300×200)
export const TVSet: React.FC<{ x: number; y: number; s?: number; o?: number; glow?: number; children?: React.ReactNode }> = ({ x, y, s = 1, o = 1, glow = 1, children }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <Shade x={0} y={0} w={320} />
    <path d="M-110 -40 L-140 0 M110 -40 L140 0" stroke={B.woodD} strokeWidth={10} strokeLinecap="round" />
    <path d="M-40 -330 L-90 -400 M40 -330 L90 -400" stroke={B.ink} strokeWidth={6} strokeLinecap="round" />
    <rect x={-200} y={-330} width={400} height={290} rx={30} fill="url(#bb-wood)" />
    <rect x={-170} y={-300} width={300} height={230} rx={26} fill="#1A1C30" />
    <svg x={-170} y={-300} width={300} height={230} viewBox="-150 -115 300 230"><rect x={-150} y={-115} width={300} height={230} fill="#FDE2C4" opacity={glow} />{children}</svg>
    <rect x={-170} y={-300} width={300} height={230} rx={26} fill="none" stroke="#000" strokeOpacity={0.25} strokeWidth={8} />
    <circle cx={160} cy={-260} r={14} fill={B.goldD} /><circle cx={160} cy={-215} r={14} fill={B.goldD} /><rect x={150} y={-170} width={20} height={90} rx={6} fill={B.woodD} />
  </g>
)
// # a dusk apartment block whose windows each light up with a blue TV glow (p = share lit)
export const Apartments: React.FC<{ x: number; y: number; w: number; h: number; p: number; f?: number }> = ({ x, y, w, h, p, f = 0 }) => {
  const cols = Math.floor(w / 70), rows = Math.floor(h / 80)
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={0} y={-h} width={w} height={h} fill="#2F3566" /><rect x={-10} y={-h - 16} width={w + 20} height={16} fill="#232850" />
      {Array.from({ length: cols * rows }, (_, k) => { const c = k % cols, r = Math.floor(k / cols), order = ((k * 37) % (cols * rows)) / (cols * rows), on = p > order
        return <g key={k}><rect x={16 + c * 70} y={-h + 20 + r * 80} width={40} height={50} rx={4} fill={on ? '#9FD0FF' : '#1D2147'} />{on && <rect x={16 + c * 70} y={-h + 20 + r * 80} width={40} height={50} rx={4} fill="#DDF0FF" opacity={0.3 + 0.3 * Math.sin(f / 3 + k)} />}</g> })}
    </g>
  )
}

// ------------------------------------------------------------ the money mechanics
// # a glass jar that fills with coins (fill 0..1)
export const Jar: React.FC<{ x: number; y: number; s?: number; fill: number; o?: number }> = ({ x, y, s = 1, fill, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <Shade x={0} y={0} w={220} />
    <path d="M-80 -260 H80 V-230 Q100 -210 100 -180 V-20 Q100 0 80 0 H-80 Q-100 0 -100 -20 V-180 Q-100 -210 -80 -230 Z" fill="#EAF4FF" opacity={0.55} stroke="#B9CFE6" strokeWidth={4} />
    {Array.from({ length: Math.round(18 * clamp01(fill)) }, (_, k) => <g key={k} transform={`translate(${((k * 41) % 120) - 60} ${-22 - Math.floor(k / 4) * 22})`}><ellipse rx={30} ry={11} fill={B.goldD} /><ellipse cy={-4} rx={30} ry={11} fill="url(#bb-gold)" /></g>)}
    <rect x={-86} y={-280} width={172} height={30} rx={8} fill={B.woodL} />
    <path d="M-80 -220 Q-90 -120 -76 -40" stroke="#FFFFFF" strokeWidth={10} fill="none" opacity={0.5} strokeLinecap="round" />
  </g>
)
// # a single coin that travels from a to b along an arc (t 0..1), with a value stamped on it
export const FlyCoin: React.FC<{ a: [number, number]; b: [number, number]; t: number; label?: string; s?: number }> = ({ a, b, t, label = '$', s = 1 }) => {
  if (t <= 0 || t >= 1) return null
  const e = easeOut(t), x = lerp(a[0], b[0], e), y = lerp(a[1], b[1], e) - Math.sin(e * Math.PI) * 120
  return <g transform={`translate(${x} ${y}) scale(${s}) rotate(${t * 360})`}><circle r={30} fill={B.goldD} transform="translate(0 4)" /><circle r={30} fill="url(#bb-gold)" stroke={B.goldD} strokeWidth={3} /><text y={10} textAnchor="middle" fill={B.goldD} style={BIG(label.length > 2 ? 22 : 30)}>{label}</text></g>
}
// # a wooden balance: left and right pans, tilt -1..1 (positive = right pan down)
export const Balance: React.FC<{ x: number; y: number; s?: number; tilt: number; left?: React.ReactNode; right?: React.ReactNode; o?: number }> = ({ x, y, s = 1, tilt, left, right, o = 1 }) => {
  if (o <= 0.01) return null
  const a = tilt * 14, r = (a * Math.PI) / 180, L = 300
  const lp = { x: -L * Math.cos(r), y: -360 - L * Math.sin(r) }, rp = { x: L * Math.cos(r), y: -360 + L * Math.sin(r) }
  const Pan: React.FC<{ p: { x: number; y: number }; children?: React.ReactNode }> = ({ p, children }) => (
    <g transform={`translate(${p.x} ${p.y})`}><path d="M0 0 L-90 150 M0 0 L90 150" stroke={B.goldD} strokeWidth={4} /><path d="M-120 150 H120 Q100 190 0 190 Q-100 190 -120 150 Z" fill="url(#bb-gold)" stroke={B.goldD} strokeWidth={3} /><g transform="translate(0 150)">{children}</g></g>
  )
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <Shade x={0} y={0} w={360} />
      <path d="M-110 0 L110 0 L60 -30 L-60 -30 Z" fill={B.woodD} /><rect x={-16} y={-370} width={32} height={340} rx={10} fill="url(#bb-wood)" />
      <g transform={`translate(0 -360) rotate(${a})`}><rect x={-L - 10} y={-12} width={2 * L + 20} height={24} rx={12} fill="url(#bb-wood)" /></g>
      <circle cx={0} cy={-360} r={22} fill={B.gold} stroke={B.goldD} strokeWidth={4} />
      <Pan p={lp}>{left}</Pan><Pan p={rp}>{right}</Pan>
    </g>
  )
}
// # a red mailbox on a post beside a little house door; flag = raised; box = a parcel sliding in (0..1)
export const Mailbox: React.FC<{ x: number; y: number; s?: number; flag?: number; o?: number }> = ({ x, y, s = 1, flag = 0, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <Shade x={0} y={0} w={160} />
    <rect x={-10} y={-200} width={20} height={200} fill={B.woodD} />
    <path d="M-80 -200 V-290 Q-80 -330 0 -330 Q80 -330 80 -290 V-200 Z" fill={B.red} /><path d="M-80 -290 Q-80 -330 0 -330 Q20 -330 30 -326 Q-40 -320 -50 -290 V-200 H-80 Z" fill="#FFFFFF" opacity={0.15} />
    <ellipse cx={-80} cy={-245} rx={10} ry={44} fill="#A72E28" />
    <g transform={`translate(80 -260) rotate(${-80 * easeOut(flag)})`}><rect x={0} y={-6} width={70} height={12} fill={B.mustardD} /><rect x={50} y={-30} width={30} height={36} fill={B.mustard} /></g>
  </g>
)
// # a cosy house front (for the subscriber at home)
export const House: React.FC<{ x: number; y: number; s?: number; hue?: string; lit?: number }> = ({ x, y, s = 1, hue = B.sage, lit = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Shade x={0} y={0} w={560} />
    <rect x={-250} y={-330} width={500} height={330} fill={hue} /><rect x={-250} y={-330} width={500} height={330} fill="url(#bb-housesh)" />
    <defs><linearGradient id="bb-housesh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.15" /><stop offset="1" stopColor="#000" stopOpacity="0.12" /></linearGradient></defs>
    <path d="M-290 -330 L0 -520 L290 -330 Z" fill={B.brick} /><path d="M-290 -330 L0 -520 L0 -500 L-260 -330 Z" fill={B.brickL} opacity={0.5} />
    <rect x={-60} y={-200} width={120} height={200} rx={8} fill={B.woodD} /><circle cx={36} cy={-100} r={8} fill={B.gold} />
    {[-170, 170].map((wx) => <g key={wx}><rect x={wx - 60} y={-240} width={120} height={100} rx={6} fill={lit ? B.lamp : '#FFF3DC'} /><path d={`M${wx} -240 V-140 M${wx - 60} -190 H${wx + 60}`} stroke="#FFFFFF" strokeWidth={8} /></g>)}
    <rect x={-80} y={-12} width={160} height={12} fill="#D8C2A6" />
  </g>
)
// # a wall calendar page that flips; month index n shows a small month block
const MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']
export const CalPage: React.FC<{ x: number; y: number; s?: number; month: number; flip?: number; o?: number; year?: string }> = ({ x, y, s = 1, month, flip = 0, o = 1, year }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-110} y={-130} width={220} height={250} rx={14} fill="#3A2210" opacity={0.12} transform="translate(6 8)" />
    <rect x={-110} y={-130} width={220} height={250} rx={14} fill="#FFFFFF" />
    <rect x={-110} y={-130} width={220} height={70} rx={14} fill={B.red} /><rect x={-110} y={-80} width={220} height={20} fill={B.red} />
    <text y={-80} textAnchor="middle" fill="#fff" style={BIG(48, 3)}>{year ?? MON[((month % 12) + 12) % 12]}</text>
    {Array.from({ length: 20 }, (_, k) => <rect key={k} x={-90 + (k % 5) * 38} y={-40 + Math.floor(k / 5) * 38} width={26} height={26} rx={5} fill="#EFE6DA" />)}
    {flip > 0 && flip < 1 && <path d={`M-110 -60 H110 V${-60 + 180 * (1 - flip)} Q0 ${-60 + 220 * (1 - flip)} -110 ${-60 + 180 * (1 - flip)} Z`} fill="#F4ECE0" stroke="#E1D4C2" strokeWidth={2} />}
    <circle cx={-60} cy={-130} r={10} fill={B.steelD} /><circle cx={60} cy={-130} r={10} fill={B.steelD} />
  </g>
)

// ------------------------------------------------------------ the profit orchard (step four)
// # a basket of golden fruit = one year of profit; s scales with the profit size
export const Basket: React.FC<{ x: number; y: number; s?: number; o?: number; ghost?: boolean }> = ({ x, y, s = 1, o = 1, ghost }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <Shade x={0} y={0} w={170} />
    {!ghost && [[-36, -96], [0, -110], [36, -96], [-18, -122], [18, -122]].map(([fx, fy], k) => <g key={k}><circle cx={fx} cy={fy} r={24} fill="url(#bb-gold)" stroke={B.goldD} strokeWidth={2} /><path d={`M${fx} ${fy - 24} q4 -10 12 -12`} stroke={B.sageD} strokeWidth={4} fill="none" /></g>)}
    <path d="M-80 -86 H80 L64 0 H-64 Z" fill={ghost ? 'none' : B.woodL} stroke={ghost ? B.inkL : B.woodD} strokeWidth={ghost ? 4 : 3} strokeDasharray={ghost ? '10 10' : undefined} />
    {!ghost && [0, 1, 2].map((k) => <path key={k} d={`M${-76 + k * 4} ${-62 + k * 22} H${76 - k * 4}`} stroke={B.woodD} strokeWidth={3} opacity={0.5} />)}
    {!ghost && <path d="M-60 -86 Q0 -170 60 -86" stroke={B.woodD} strokeWidth={8} fill="none" />}
  </g>
)
// # the profit tree: trunk + round canopy; fruit = how many golden fruit hang (0..12)
export const Tree: React.FC<{ x: number; y: number; s?: number; fruit?: number; f?: number }> = ({ x, y, s = 1, fruit = 0, f = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Shade x={0} y={0} w={420} />
    <path d="M-30 0 Q-20 -160 -40 -260 L40 -260 Q20 -160 30 0 Z" fill={B.woodD} /><path d="M-10 -200 Q-80 -260 -120 -300 M10 -220 Q80 -270 110 -320" stroke={B.woodD} strokeWidth={22} fill="none" strokeLinecap="round" />
    {[[-150, -380, 150], [130, -400, 150], [0, -480, 190], [-60, -320, 130], [80, -320, 130]].map(([cx, cy, r], k) => <circle key={k} cx={cx + Math.sin(f / 40 + k) * 3} cy={cy} r={r} fill={k % 2 ? B.sage : B.sageD} />)}
    {[[-120, -420, 70], [60, -520, 60]].map(([cx, cy, r], k) => <circle key={k} cx={cx} cy={cy} r={r} fill="#FFFFFF" opacity={0.12} />)}
    {Array.from({ length: Math.round(clamp01(fruit / 12) * 12) }, (_, k) => { const fx = [-180, -90, 20, 120, 200, -140, -30, 80, 170, -60, 40, 130][k], fy = [-380, -440, -520, -460, -380, -300, -360, -330, -300, -560, -430, -400][k]
      return <circle key={k} cx={fx} cy={fy} r={22} fill="url(#bb-gold)" stroke={B.goldD} strokeWidth={2} /> })}
  </g>
)
// # the multiplier machine: a brass machine with an input chute (left), a big dial with a needle showing the
// # multiple (dial 0..1 of 0..25), and an output plate (right) where the price comes out
export const Multiplier: React.FC<{ x: number; y: number; s?: number; dial: number; label?: string; o?: number; f?: number; dark?: boolean }> = ({ x, y, s = 1, dial, label, o = 1, f = 0, dark }) => {
  if (o <= 0.01) return null
  const ang = lerp(-120, 120, clamp01(dial))
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <Shade x={0} y={0} w={560} />
      <rect x={-240} y={-360} width={480} height={360} rx={40} fill="url(#bb-gold)" stroke={B.goldD} strokeWidth={5} />
      <rect x={-220} y={-60} width={440} height={40} rx={14} fill={B.goldD} opacity={0.5} />
      <path d="M-240 -260 H-330 L-300 -200 H-240 Z" fill={B.goldD} />
      <path d="M240 -120 H340 V-90 H240 Z" fill={B.goldD} />
      <circle cx={0} cy={-200} r={120} fill={dark ? '#20244A' : '#FFF8EA'} stroke={B.goldD} strokeWidth={10} />
      {Array.from({ length: 11 }, (_, k) => { const a = ((lerp(-120, 120, k / 10) - 90) * Math.PI) / 180; return <line key={k} x1={Math.cos(a) * 92} y1={-200 + Math.sin(a) * 92} x2={Math.cos(a) * 108} y2={-200 + Math.sin(a) * 108} stroke={dark ? B.goldL : B.ink} strokeWidth={k % 5 ? 4 : 8} /> })}
      <g transform={`translate(0 -200) rotate(${ang})`}><path d="M-8 0 L0 -96 L8 0 Z" fill={B.red} /></g>
      <circle cx={0} cy={-200} r={16} fill={B.goldD} />
      {label && <text y={-120} textAnchor="middle" fill={dark ? B.goldL : B.ink} style={BIG(54, 2)}>{label}</text>}
      {[-170, 170].map((gx, k) => <g key={k} transform={`translate(${gx} -300) rotate(${f * (k ? -3 : 3)})`}>{Array.from({ length: 8 }, (_, j) => <rect key={j} x={-8} y={-34} width={16} height={18} fill={B.goldD} transform={`rotate(${j * 45})`} />)}<circle r={24} fill={B.goldD} /><circle r={10} fill={B.goldL} /></g>)}
    </g>
  )
}
// # a giant pair of hands passing a bag of money (the buyer paying up front)
export const MoneySack: React.FC<{ x: number; y: number; s?: number; o?: number; label?: string }> = ({ x, y, s = 1, o = 1, label }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <Shade x={0} y={0} w={240} />
    <path d="M-40 -220 Q0 -250 40 -220 L30 -190 H-30 Z" fill={B.goldD} />
    <path d="M-30 -190 C-160 -150 -150 0 0 0 C150 0 160 -150 30 -190 Z" fill="url(#bb-gold)" stroke={B.goldD} strokeWidth={4} />
    <rect x={-46} y={-204} width={92} height={18} rx={9} fill={B.brick} />
    {label && <text y={-60} textAnchor="middle" fill={B.goldD} style={BIG(label.length > 4 ? 56 : 84)}>{label}</text>}
  </g>
)
// # a magazine cover: generic masthead bar, a crown over a silhouette portrait (never a real likeness)
export const Magazine: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number; crown?: number }> = ({ x, y, s = 1, r = 0, o = 1, crown = 0 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-170} y={-230} width={340} height={460} rx={10} fill="#3A2210" opacity={0.15} transform="translate(8 10)" />
    <rect x={-170} y={-230} width={340} height={460} rx={10} fill={B.mustardL} />
    <rect x={-170} y={-230} width={340} height={80} rx={10} fill={B.ink} /><rect x={-140} y={-206} width={200} height={34} rx={6} fill={B.goldL} />
    <circle cx={0} cy={40} r={150} fill={B.apricot} />
    <circle cx={0} cy={0} r={56} fill="#F1CBAA" /><path d="M-60 0 Q-70 -80 0 -80 Q70 -80 60 0 Q60 60 70 90 L40 70 Q50 -20 0 -30 Q-50 -20 -40 70 L-70 90 Q-60 60 -60 0 Z" fill="#E7C26A" />
    <path d="M-110 190 Q-110 90 0 90 Q110 90 110 190 Z" fill={B.rose} />
    {crown > 0 && <path transform={`translate(0 ${-110 - 20 * (1 - easeOut(crown))}) scale(${easeOut(crown)})`} d="M-60 20 L-70 -40 L-30 -10 L0 -60 L30 -10 L70 -40 L60 20 Z" fill={B.gold} stroke={B.goldD} strokeWidth={4} />}
    {[0, 1].map((k) => <rect key={k} x={-150} y={150 + k * 30} width={110 - k * 30} height={14} rx={6} fill={B.ink} opacity={0.6} />)}
  </g>
)
// # a megaphone held out (step two)
export const Megaphone: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number; blast?: number }> = ({ x, y, s = 1, r = 0, o = 1, blast = 0 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    {blast > 0 && [1, 2, 3].map((k) => <path key={k} d={`M${120 + k * 50} ${-60 - k * 26} q${40 + k * 10} ${60 + k * 26} 0 ${120 + k * 52}`} stroke={B.mustard} strokeWidth={10} fill="none" strokeLinecap="round" opacity={blast * (0.5 + 0.5 * Math.sin(k + blast * 6))} />)}
    <path d="M-60 -30 L120 -100 V100 L-60 30 Z" fill={B.brick} /><path d="M-60 -30 L120 -100 V-60 L-60 0 Z" fill={B.brickL} opacity={0.5} />
    <ellipse cx={120} cy={0} rx={22} ry={100} fill={B.brickD} /><rect x={-100} y={-34} width={44} height={68} rx={10} fill={B.ink} /><rect x={-60} y={20} width={20} height={70} rx={8} fill={B.ink} />
  </g>
)
// # a warehouse wall of shelves that fill with parcels (p 0..1) — one object that fills, never a pile of stickers
export const Shelves: React.FC<{ x: number; y: number; w?: number; p: number; o?: number }> = ({ x, y, w = 900, p, o = 1 }) => {
  if (o <= 0.01) return null
  const cols = Math.floor(w / 90), rows = 4, n = cols * rows, show = Math.floor(n * clamp01(p))
  return (
    <g transform={`translate(${x} ${y})`} opacity={o}>
      {Array.from({ length: rows + 1 }, (_, r) => <rect key={r} x={0} y={-r * 150} width={w} height={14} fill={B.steelD} />)}
      {[0, w / 2, w].map((sx, k) => <rect key={k} x={sx - 7} y={-rows * 150} width={14} height={rows * 150 + 14} fill={B.steelD} />)}
      {Array.from({ length: show }, (_, k) => { const r = Math.floor(k / cols), c = k % cols
        return <g key={k} transform={`translate(${30 + c * 90} ${-r * 150})`}><rect x={-6} y={-90} width={74} height={90} rx={4} fill="#D9A877" /><rect x={-6} y={-90} width={74} height={18} fill="#C8955F" /><rect x={-6} y={-56} width={74} height={14} fill={B.cobalt} /></g> })}
    </g>
  )
}
