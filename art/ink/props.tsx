// ============================================================
// INK PROPS + SETS — drawn in the ink style (outlines, flat pastel fills, halftone
// on the shaded side, light shine strips). Every set keeps something moving:
// clouds drift, sun rays turn, bunting sways, cars pass. All pure functions of f.
// ============================================================
import React from 'react'
import { INK, LW, C, RED, ink, hash, clamp01, lerp } from './kit'

const H = (o = 0.14) => ({ fill: 'url(#ht)', opacity: o })

// ------------------------------------------------------------ sky, sun, clouds, hills
export const Sky: React.FC<{ w: number; h: number; f: number; night?: number; sunX?: number; sunY?: number }> = ({ w, h, f, night = 0, sunX = 860, sunY = 560 }) => (
  <g>
    <defs>
      <linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.sky} /><stop offset="1" stopColor={C.sky2} /></linearGradient>
    </defs>
    <rect x={-200} y={0} width={w + 400} height={h} fill="url(#skyG)" />
    <Sun x={sunX} y={sunY} f={f} />
    {[[200, 600, 1], [700, 470, 0.8], [1250, 640, 1.1], [1750, 520, 0.9], [2300, 610, 1]].map(([x, y, s], i) =>
      <Cloud key={i} x={((x + f * (0.4 + i * 0.1)) % (w + 400)) - 200} y={y} s={s} />)}
    {night > 0 && <rect x={-200} y={0} width={w + 400} height={h} fill="#1D2A55" opacity={0.55 * night} />}
  </g>
)
export const Sun: React.FC<{ x: number; y: number; f: number; s?: number }> = ({ x, y, f, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g transform={`rotate(${f * 0.6})`}>{Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 -78 L10 -104 L-10 -104Z" fill="#F7B733" stroke={INK} strokeWidth={4} strokeLinejoin="round" />)}</g>
    <circle r={62} fill="#FFD447" stroke={INK} strokeWidth={LW} />
    <path d="M-30 -30 A42 42 0 0 1 20 -44" stroke="#FFF3B5" strokeWidth={8} fill="none" strokeLinecap="round" />
    <circle r={62} {...H(0.1)} />
  </g>
)
export const Cloud: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-110 20 Q-120 -20 -76 -22 Q-70 -62 -24 -58 Q0 -92 44 -66 Q90 -70 92 -26 Q130 -20 120 20Z" fill="#FFFFFF" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-104 8 H112 L120 20 H-110Z" {...H(0.12)} />
  </g>
)
export const Hills: React.FC<{ w: number; y: number }> = ({ w, y }) => (
  <g>
    <path d={`M-200 ${y + 40} Q${w * 0.2} ${y - 50} ${w * 0.45} ${y + 10} T${w + 200} ${y} V${y + 400} H-200Z`} fill={C.hill} stroke={INK} strokeWidth={4} />
  </g>
)

// ------------------------------------------------------------ the ground strip (grass, sidewalk, road)
export const GROUND = { grass: 1180, walk: 1500, road: 1610, roadEnd: 1800 }
export const Ground: React.FC<{ w: number; f: number; g?: typeof GROUND; cars?: boolean }> = ({ w, f, g = GROUND, cars = false }) => (
  <g>
    <rect x={-200} y={g.grass} width={w + 400} height={g.walk - g.grass} fill={C.grass} stroke={INK} strokeWidth={4} />
    {/* # wide diagonal light stripes on the grass + tufts */}
    {Array.from({ length: Math.ceil((w + 400) / 260) }, (_, i) => <path key={i} d={`M${-200 + i * 260} ${g.walk} L${-120 + i * 260} ${g.grass} H${-40 + i * 260} L${-120 + i * 260} ${g.walk}Z`} fill={C.grass2} opacity={0.5} />)}
    {Array.from({ length: Math.ceil(w / 120) }, (_, i) => { const x = i * 120 + hash(i) * 60, y = g.grass + 60 + hash(i + 9) * (g.walk - g.grass - 110)
      return <path key={i} d={`M${x - 10} ${y} L${x - 4} ${y - 16} L${x} ${y} L${x + 5} ${y - 20} L${x + 10} ${y}`} stroke={C.grassD} strokeWidth={4} fill="none" strokeLinejoin="round" /> })}
    <rect x={-200} y={g.grass} width={w + 400} height={g.walk - g.grass} {...H(0.06)} />
    {/* # sidewalk slabs */}
    <rect x={-200} y={g.walk} width={w + 400} height={g.road - g.walk} fill={C.walk} stroke={INK} strokeWidth={4} />
    {Array.from({ length: Math.ceil((w + 400) / 190) }, (_, i) => <path key={i} d={`M${-200 + i * 190} ${g.walk} L${-230 + i * 190} ${g.road}`} stroke={C.walk2} strokeWidth={4} />)}
    <rect x={-200} y={g.road - 18} width={w + 400} height={18} fill={C.walk2} stroke={INK} strokeWidth={4} />
    {/* # road with cream dashes + halftone grain */}
    <rect x={-200} y={g.road} width={w + 400} height={g.roadEnd - g.road} fill={C.road} stroke={INK} strokeWidth={4} />
    <rect x={-200} y={g.road} width={w + 400} height={g.roadEnd - g.road} fill="url(#htW)" opacity={0.05} />
    {Array.from({ length: Math.ceil((w + 400) / 220) }, (_, i) => <rect key={i} x={-180 + i * 220} y={(g.road + g.roadEnd) / 2 - 7} width={120} height={14} rx={4} fill={C.roadLine} />)}
    {/* # curb under the road, then the paper the world sits on (ref5: the picture is a strip between paper) */}
    <rect x={-200} y={g.roadEnd} width={w + 400} height={26} fill={C.walk} stroke={INK} strokeWidth={4} />
    <rect x={-200} y={g.roadEnd + 26} width={w + 400} height={900} fill="#EEEBE0" />
    <rect x={-200} y={g.roadEnd + 26} width={w + 400} height={900} fill="url(#paperTex)" />
    {cars && <PassingCar x={((f * 9) % (w + 900)) - 450} y={g.road + 120} col="#7FB3E0" />}
  </g>
)
// # a small car passing in the far lane (background life)
export const PassingCar: React.FC<{ x: number; y: number; col: string; s?: number }> = ({ x, y, col, s = 0.7 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-150 -20 V-70 Q-140 -90 -110 -92 L-70 -140 H60 L104 -92 H140 Q160 -88 160 -60 V-20Z" fill={col} {...ink()} />
    <path d="M-60 -130 H50 L86 -96 H-92Z" fill={C.glass} {...ink(4)} />
    {[-90, 100].map((wx) => <g key={wx}><circle cx={wx} cy={-18} r={30} fill="#2A2D33" {...ink(4)} /><circle cx={wx} cy={-18} r={12} fill="#C9CFD6" /></g>)}
  </g>
)
export const Tree: React.FC<{ x: number; y: number; s?: number; f?: number }> = ({ x, y, s = 1, f = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(f / 30 + x) * 0.8} 0 0)`}>
    <rect x={-14} y={-190} width={28} height={190} fill={C.wood} {...ink(4)} />
    {[[-60, -250, 80], [50, -260, 86], [0, -330, 96], [-10, -220, 70]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={C.grass2} {...ink(4)} />)}
    <path d="M-120 -250 Q-40 -200 60 -230 Q110 -240 130 -270 L140 -180 H-140Z" {...H(0.16)} />
    {[[-70, -290], [20, -360], [60, -280]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={22} fill="#A9DE8A" />)}
  </g>
)

// ------------------------------------------------------------ buildings
// # office block: brick, rows of windows with light strips, awning, double door, sign
export const Office: React.FC<{ x: number; y: number; w?: number; floors?: number; sign?: string; f: number }> = ({ x, y, w = 640, floors = 4, sign = 'MAPLE & CO.', f }) => {
  const fh = 190, h = floors * fh + 120
  return <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-h} width={w} height={h} fill={C.brick} {...ink()} />
    {/* # brick courses */}
    {Array.from({ length: Math.floor(h / 26) }, (_, i) => <path key={i} d={`M${-w / 2} ${-h + i * 26} H${w / 2}`} stroke={C.brickD} strokeWidth={2} opacity={0.5} />)}
    <rect x={w / 2 - 90} y={-h} width={90} height={h} {...H(0.16)} />
    <rect x={-w / 2 - 14} y={-h - 26} width={w + 28} height={30} fill={C.cream} {...ink(4)} />
    {/* # rooftop water tank */}
    <g transform={`translate(${w / 2 - 120} ${-h - 26})`}>
      <rect x={-46} y={-110} width={92} height={90} fill={C.wood} {...ink(4)} /><path d="M-56 -110 L0 -150 L56 -110Z" fill={C.woodD} {...ink(4)} />
      <path d="M-30 -20 V0 M30 -20 V0" stroke={INK} strokeWidth={5} />
    </g>
    {Array.from({ length: floors - 1 }, (_, r) => Array.from({ length: Math.floor(w / 150) }, (_, k) => {
      const n = Math.floor(w / 150), gap = w / n, wx = -w / 2 + gap * k + gap / 2 - 50, wy = -h + 50 + r * fh
      return <g key={`${r}-${k}`}>
        <rect x={wx - 8} y={wy - 8} width={116} height={146} fill={C.cream} {...ink(4)} />
        <rect x={wx} y={wy} width={100} height={130} fill={C.glass} {...ink(4)} />
        <path d={`M${wx + 50} ${wy} V${wy + 130} M${wx} ${wy + 60} H${wx + 100}`} stroke={INK} strokeWidth={4} />
        <path d={`M${wx + 12} ${wy + 46} L${wx + 40} ${wy + 8} M${wx + 60} ${wy + 120} L${wx + 92} ${wy + 76}`} stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.85} />
        <rect x={wx - 12} y={wy + 136} width={124} height={12} fill={C.cream} {...ink(3)} />
      </g>
    }))}
    {/* # ground floor: awning + door + sign */}
    <rect x={-130} y={-250} width={260} height={250} fill="#6E4A36" {...ink()} />
    <rect x={-112} y={-232} width={108} height={232} fill="#8A5E44" {...ink(4)} /><rect x={4} y={-232} width={108} height={232} fill="#8A5E44" {...ink(4)} />
    <circle cx={-16} cy={-116} r={7} fill={C.gold} stroke={INK} strokeWidth={3} /><circle cx={16} cy={-116} r={7} fill={C.gold} stroke={INK} strokeWidth={3} />
    <path d={`M-170 -250 H170 L150 -310 H-150Z`} fill="#2F8F6B" {...ink(4)} />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-150 + i * 50 + 25} -310 L${-170 + i * 57 + 28} -250 H${-170 + i * 57 + 56} L${-150 + i * 50 + 50} -310Z`} fill="#FFFFFF" opacity={0.9} />)}
    <path d={`M-170 -250 ${Array.from({ length: 7 }, (_, i) => `Q${-170 + i * 57 + 28} -226 ${-170 + (i + 1) * 57} -250`).join(' ')}`} fill="#2F8F6B" {...ink(4)} />
    <rect x={-190} y={-380} width={380} height={66} rx={10} fill={C.navy} {...ink(4)} />
    <text x={0} y={-334} textAnchor="middle" fill={C.gold} style={{ fontFamily: 'Anton', fontSize: 40, letterSpacing: 3 }}>{sign}</text>
    {/* # tiny worker crossing a lit window (life) */}
    <circle cx={-w / 2 + 100 + ((f * 1.4) % 90)} cy={-h + 120} r={13} fill="#3A4A6A" opacity={0.5} />
  </g>
}
// # car dealership: glass showroom, sign, bunting that sways, balloons that bob
export const Dealership: React.FC<{ x: number; y: number; f: number }> = ({ x, y, f }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-420} y={-560} width={840} height={560} fill="#E9EEF1" {...ink()} />
    <rect x={-420} y={-560} width={840} height={70} fill={C.navy} {...ink()} />
    <text x={0} y={-508} textAnchor="middle" fill="#FFFFFF" style={{ fontFamily: 'Anton', fontSize: 48, letterSpacing: 6 }}>PREMIER AUTO</text>
    {[-300, -100, 100, 300].map((gx) => <g key={gx}>
      <rect x={gx - 92} y={-470} width={184} height={440} fill={C.glass} {...ink(4)} />
      <path d={`M${gx - 70} -300 L${gx + 10} -440 M${gx - 30} -120 L${gx + 60} -260`} stroke="#FFFFFF" strokeWidth={12} strokeLinecap="round" opacity={0.8} />
    </g>)}
    <rect x={300} y={-560} width={120} height={560} {...H(0.12)} />
    {/* # bunting across the front */}
    <path d={`M-460 -600 Q0 ${-520 + Math.sin(f / 9) * 10} 460 -600`} fill="none" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 13 }, (_, i) => { const t = i / 12, bx = -460 + t * 920, by = -600 + Math.sin(t * Math.PI) * (80 + Math.sin(f / 9) * 10)
      return <path key={i} d={`M${bx - 22} ${by} L${bx + 22} ${by} L${bx} ${by + 46}Z`} fill={[RED, C.gold, '#5E8BEA', C.money][i % 4]} {...ink(3)} transform={`rotate(${Math.sin(f / 7 + i) * 6} ${bx} ${by})`} /> })}
    {/* # balloons */}
    {[[-470, -260, RED], [-430, -330, C.gold], [470, -280, '#5E8BEA'], [440, -350, RED]].map(([bx, by, col], i) => {
      const yy = (by as number) + Math.sin(f / 12 + i) * 10
      return <g key={i}><path d={`M${bx} ${yy + 50} Q${(bx as number) + 14} ${yy + 160} ${bx} 0`} stroke={INK} strokeWidth={3} fill="none" />
        <ellipse cx={bx as number} cy={yy} rx={40} ry={50} fill={col as string} {...ink(4)} /><ellipse cx={(bx as number) - 14} cy={yy - 18} rx={8} ry={14} fill="#FFFFFF" opacity={0.7} /></g>
    })}
  </g>
)
export const House: React.FC<{ x: number; y: number; col?: string; s?: number }> = ({ x, y, col = '#F2C9A0', s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-230} y={-300} width={460} height={300} fill={col} {...ink()} />
    <path d="M-270 -290 L0 -470 L270 -290Z" fill="#B85C4A" {...ink()} />
    <rect x={150} y={-300} width={80} height={300} {...H(0.14)} />
    <rect x={-50} y={-170} width={100} height={170} fill="#7A9CC6" {...ink(4)} /><circle cx={30} cy={-84} r={6} fill={C.gold} />
    {[-160, 100].map((wx) => <g key={wx}><rect x={wx} y={-230} width={90} height={90} fill={C.glass} {...ink(4)} /><path d={`M${wx + 45} -230 V-140 M${wx} -185 H${wx + 90}`} stroke={INK} strokeWidth={4} /></g>)}
    <rect x={-300} y={-60} width={70} height={60} fill="#FFFFFF" {...ink(3)} />{[-292, -276, -260, -244].map((px) => <path key={px} d={`M${px} -60 V-80`} stroke={INK} strokeWidth={4} />)}
  </g>
)

// ------------------------------------------------------------ vehicles (side view, facing right)
export const Truck: React.FC<{ x: number; y: number; s?: number; shine?: number; f?: number; spin?: number }> = ({ x, y, s = 1, shine = 0, spin = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={330} ry={22} fill={INK} opacity={0.15} />
    {/* # bed + cab + hood */}
    <path d="M-330 -60 V-200 H-40 V-300 Q-36 -320 -10 -320 H120 Q150 -320 170 -290 L220 -205 H300 Q330 -200 334 -160 V-60Z" fill="#D7383E" {...ink()} />
    <path d="M-330 -200 H-40" stroke={INK} strokeWidth={4} />
    <path d="M-10 -300 H118 Q136 -300 150 -280 L190 -210 H-10Z" fill={C.glass} {...ink(4)} />
    <path d="M30 -290 L-6 -220 M90 -292 L50 -214" stroke="#FFFFFF" strokeWidth={10} opacity={0.8} strokeLinecap="round" />
    <path d="M-330 -120 H334" stroke="#9E1C22" strokeWidth={10} opacity={0.6} />
    <rect x={-330} y={-130} width={664} height={70} {...H(0.16)} />
    <rect x={290} y={-180} width={40} height={30} rx={6} fill="#FFF1A8" {...ink(3)} />
    <rect x={-344} y={-100} width={30} height={36} fill={C.grey} {...ink(3)} />
    <rect x={310} y={-90} width={40} height={30} fill={C.grey} {...ink(3)} />
    {[-210, 200].map((wx) => <g key={wx} transform={`translate(${wx} -50) rotate(${spin})`}>
      <circle r={70} fill="#24262B" {...ink()} /><circle r={36} fill="#C9CFD6" {...ink(4)} />
      {[0, 72, 144, 216, 288].map((a) => <rect key={a} x={-4} y={-34} width={8} height={22} fill={INK} transform={`rotate(${a})`} />)}
    </g>)}
    {shine > 0 && <path d={`M${-330 + shine * 700} -300 l60 0 l-120 240 l-60 0Z`} fill="#FFFFFF" opacity={0.55} />}
  </g>
)
// # a beat-up used sedan: dents, a mismatched blue door, tape on a cracked window, rust spots
export const OldCar: React.FC<{ x: number; y: number; s?: number; spin?: number }> = ({ x, y, s = 1, spin = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={290} ry={20} fill={INK} opacity={0.15} />
    <path d="M-290 -50 V-130 Q-280 -160 -230 -162 L-150 -250 Q-140 -262 -110 -262 H90 Q120 -262 140 -240 L200 -165 H250 Q290 -160 292 -120 V-50Z" fill="#E3CFA2" {...ink()} />
    <path d="M-20 -250 H88 Q110 -250 126 -232 L172 -170 H-20Z" fill="#8DB5DB" {...ink(4)} />
    <path d="M-138 -240 Q-130 -250 -112 -250 H-36 V-170 H-196Z" fill={C.glass} {...ink(4)} />
    <path d="M-150 -232 L-90 -188 M-120 -240 L-60 -200" stroke="#F3F0E5" strokeWidth={10} opacity={0.9} />
    <rect x={-112} y={-236} width={50} height={16} fill="#E9E4D0" {...ink(2)} transform="rotate(32 -87 -228)" />
    {/* # the blue replacement door */}
    <path d="M-20 -170 H160 V-60 H-20Z" fill="#7FA7D6" {...ink(4)} />
    <path d="M-290 -110 H292" stroke="#BFA675" strokeWidth={6} />
    {/* # dents + rust */}
    <path d="M-230 -120 q20 -14 40 0" stroke={INK} strokeWidth={4} fill="none" />
    <path d="M190 -120 q16 10 30 -4" stroke={INK} strokeWidth={4} fill="none" />
    {[[-250, -80, 14], [210, -86, 10], [-200, -70, 8]].map(([rx, ry, r], i) => <circle key={i} cx={rx} cy={ry} r={r} fill="#B46A3A" opacity={0.8} />)}
    <rect x={-290} y={-110} width={580} height={60} {...H(0.16)} />
    {[-180, 170].map((wx) => <g key={wx} transform={`translate(${wx} -46) rotate(${spin})`}>
      <circle r={58} fill="#24262B" {...ink()} /><circle r={28} fill={wx > 0 ? '#9BA3AC' : '#C9CFD6'} {...ink(4)} />
    </g>)}
    <rect x={262} y={-140} width={28} height={22} rx={5} fill="#FFF1A8" {...ink(3)} />
  </g>
)

// ------------------------------------------------------------ paper props
export const Calendar: React.FC<{ x: number; y: number; s?: number; top: string; big: string; r?: number; topCol?: string }> = ({ x, y, s = 1, top, big, r = 0, topCol = RED }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-120} y={-140} width={240} height={250} rx={14} fill="#FFFFFF" {...ink()} />
    <rect x={-120} y={-140} width={240} height={70} rx={14} fill={topCol} {...ink()} />
    <text x={0} y={-90} textAnchor="middle" fill="#FFFFFF" style={{ fontFamily: 'Anton', fontSize: 38, letterSpacing: 3 }}>{top}</text>
    <text x={0} y={58} textAnchor="middle" fill={INK} style={{ fontFamily: 'Anton', fontSize: big.length > 3 ? 70 : 120 }}>{big}</text>
    {[-70, 70].map((rx) => <rect key={rx} x={rx - 8} y={-158} width={16} height={40} rx={6} fill={C.grey} {...ink(3)} />)}
    <rect x={60} y={-70} width={60} height={180} {...H(0.1)} />
  </g>
)
// # a calendar page that has torn off and flutters away (ref5 "months" pages flying)
export const FlyPage: React.FC<{ x: number; y: number; r: number; s?: number }> = ({ x, y, r, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-80} y={-90} width={160} height={170} rx={8} fill="#FFFFFF" {...ink(4)} />
    <rect x={-80} y={-90} width={160} height={40} rx={8} fill={RED} {...ink(4)} />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-62 + (i % 4) * 32} y={-36 + Math.floor(i / 4) * 34} width={22} height={20} fill="#E3E1D8" />)}
  </g>
)
export const Envelope: React.FC<{ x: number; y: number; s?: number; r?: number; open?: number }> = ({ x, y, s = 1, r = 0, open = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {open > 0 && <g transform={`translate(0 ${-open * 70})`}>{[-30, 0, 30].map((bx, i) => <g key={i} transform={`rotate(${bx / 4})`}><rect x={-90 + bx * 0.3} y={-60} width={180} height={90} rx={6} fill={C.money} {...ink(4)} /><circle cx={bx * 0.3} cy={-15} r={22} fill="none" stroke={C.moneyD} strokeWidth={4} /><text x={bx * 0.3} y={-4} textAnchor="middle" fill={C.moneyD} style={{ fontFamily: 'Anton', fontSize: 30 }}>$</text></g>)}</g>}
    <rect x={-130} y={-80} width={260} height={160} rx={10} fill="#FFF4DA" {...ink()} />
    <path d="M-130 -80 L0 10 L130 -80" fill="none" {...ink()} />
    <rect x={30} y={30} width={80} height={34} rx={5} fill={C.money} {...ink(3)} />
    <text x={70} y={57} textAnchor="middle" fill={INK} style={{ fontFamily: 'Anton', fontSize: 24 }}>PAY</text>
    <rect x={60} y={-80} width={70} height={160} {...H(0.1)} />
  </g>
)
// # loan contract with 84 payment boxes that fill up red (`filled` 0..1)
export const Contract: React.FC<{ x: number; y: number; s?: number; r?: number; filled?: number; title?: string }> = ({ x, y, s = 1, r = 0, filled = 0, title = 'TRUCK LOAN' }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-210} y={-280} width={420} height={560} rx={10} fill="#FFFFFF" {...ink()} />
    <text x={0} y={-220} textAnchor="middle" fill={INK} style={{ fontFamily: 'Anton', fontSize: 52, letterSpacing: 3 }}>{title}</text>
    {[-180, -160, -140].map((ly, i) => <rect key={ly} x={-170} y={ly} width={i === 2 ? 220 : 340} height={9} rx={4} fill="#D9D6CC" />)}
    {Array.from({ length: 84 }, (_, i) => {
      const cx = -170 + (i % 12) * 29, cy = -110 + Math.floor(i / 12) * 29, on = i < filled * 84
      return <rect key={i} x={cx} y={cy} width={23} height={23} rx={3} fill={on ? RED : '#FFFFFF'} stroke={INK} strokeWidth={2.5} />
    })}
    <text x={0} y={130} textAnchor="middle" fill={INK} style={{ fontFamily: 'Anton', fontSize: 34, letterSpacing: 2 }}>84 PAYMENTS</text>
    <path d="M60 220 q20 -30 40 0 q20 30 40 -10" stroke="#3E5BB8" strokeWidth={4} fill="none" />
    <rect x={-170} y={226} width={180} height={6} fill="#D9D6CC" />
    <rect x={150} y={-280} width={60} height={560} {...H(0.08)} />
  </g>
)
export const Bill: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-80} y={-40} width={160} height={80} rx={6} fill={C.money} {...ink(4)} />
    <rect x={-66} y={-28} width={132} height={56} rx={4} fill="none" stroke={C.moneyD} strokeWidth={3} />
    <circle r={20} fill="#C8E8B4" stroke={C.moneyD} strokeWidth={3} />
    <text x={0} y={10} textAnchor="middle" fill={C.moneyD} style={{ fontFamily: 'Anton', fontSize: 28 }}>$</text>
  </g>
)
// # an empty wallet with a moth flying out
export const Wallet: React.FC<{ x: number; y: number; s?: number; f: number; at: number }> = ({ x, y, s = 1, f, at }) => {
  const t = clamp01((f - at) / 40)
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-90 -50 H90 Q100 -50 100 -40 V50 Q100 60 90 60 H-90 Q-100 60 -100 50 V-40 Q-100 -50 -90 -50Z" fill="#8A5A3A" {...ink()} />
    <path d="M-100 -50 L-60 -86 H70 L100 -50" fill="#6B4329" {...ink(4)} />
    <rect x={30} y={-10} width={70} height={36} rx={8} fill="#6B4329" {...ink(4)} /><circle cx={50} cy={8} r={6} fill={C.gold} />
    {t > 0 && t < 1 && <g transform={`translate(${lerp(-20, 60, t)} ${lerp(-80, -260, t)})`}>
      <path d={`M0 0 L${-24} ${Math.sin(f) * 14 - 10} L-6 6Z M0 0 L24 ${Math.sin(f) * 14 - 10} L6 6Z`} fill="#D8CFC0" {...ink(3)} /><ellipse rx={5} ry={10} fill="#8C7B66" />
    </g>}
  </g>
}
// # a small grey rain cloud that hangs over one person
export const RainCloud: React.FC<{ x: number; y: number; f: number; k: number }> = ({ x, y, f, k }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    {Array.from({ length: 7 }, (_, i) => { const dy = (f * 14 + i * 37) % 150; return <path key={i} d={`M${-70 + i * 22} ${30 + dy} l-6 20`} stroke="#6E8FB8" strokeWidth={5} strokeLinecap="round" /> })}
    <path d="M-110 30 Q-120 -10 -76 -12 Q-70 -52 -24 -48 Q0 -82 44 -56 Q90 -60 92 -16 Q130 -10 120 30Z" fill="#9AA3AE" {...ink(4)} />
    <path d="M-104 18 H112 L120 30 H-110Z" {...H(0.18)} />
  </g>
)
// # first-person ("your") arms reaching up from the bottom edge, hands at hx±spread
export const PovHands: React.FC<{ hx: number; hy: number; spread?: number; sleeve?: string; skin?: string; children?: React.ReactNode }> = ({ hx, hy, spread = 170, sleeve = C.gold, skin = '#F6D3B3', children }) => (
  <g>
    {children}
    {[-1, 1].map((sd) => {
      const hxs = hx + sd * spread, bx = hx + sd * (spread + 220)
      return <g key={sd}>
        <path d={`M${bx} 2000 L${hxs} ${hy + 40}`} stroke={INK} strokeWidth={84} strokeLinecap="round" />
        <path d={`M${bx} 2000 L${hxs} ${hy + 40}`} stroke={skin} strokeWidth={74} strokeLinecap="round" />
        <path d={`M${bx + sd * 30} 2000 L${lerp(bx, hxs, 0.45)} ${lerp(2000, hy, 0.45)}`} stroke={INK} strokeWidth={104} strokeLinecap="round" />
        <path d={`M${bx + sd * 30} 2000 L${lerp(bx, hxs, 0.45)} ${lerp(2000, hy, 0.45)}`} stroke={sleeve} strokeWidth={94} strokeLinecap="round" />
        {/* # hand gripping the edge: palm + 4 finger bumps */}
        <g transform={`translate(${hxs} ${hy})`}>
          <ellipse cx={0} cy={30} rx={46} ry={40} fill={skin} {...ink()} />
          {[-27, -9, 9, 27].map((fx) => <ellipse key={fx} cx={fx} cy={-6} rx={11} ry={20} fill={skin} {...ink(4)} />)}
        </g>
      </g>
    })}
  </g>
)
// # simple wall interior (lobby) for close-up shots: wallpaper, window, clock, plant
export const Lobby: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <rect x={-200} y={0} width={1480} height={2000} fill="#F1E3C8" />
    {Array.from({ length: 16 }, (_, i) => <rect key={i} x={-200 + i * 100} y={0} width={46} height={2000} fill="#EBD9B9" />)}
    <rect x={-200} y={1380} width={1480} height={620} fill="#C98B5A" {...ink()} />
    <rect x={-200} y={1380} width={1480} height={30} fill="#A86E43" {...ink(4)} />
    <rect x={120} y={480} width={360} height={420} fill={C.glass} {...ink()} />
    <path d="M300 480 V900 M120 690 H480" stroke={INK} strokeWidth={5} />
    <Cloud x={230 + ((f * 0.5) % 120)} y={600} s={0.6} />
    <rect x={100} y={460} width={400} height={30} fill="#FFFFFF" {...ink(4)} />
    <g transform="translate(800 600)">
      <circle r={110} fill="#FFFFFF" {...ink()} />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-4} y={-96} width={8} height={18} fill={INK} transform={`rotate(${i * 30})`} />)}
      <path d={`M0 0 L0 -70`} stroke={INK} strokeWidth={8} strokeLinecap="round" transform={`rotate(${f * 6})`} />
      <path d={`M0 0 L0 -46`} stroke={INK} strokeWidth={10} strokeLinecap="round" transform={`rotate(${f * 0.5 + 90})`} />
    </g>
    <g transform="translate(900 1380)">
      <path d="M-60 0 L-46 -120 H46 L60 0Z" fill="#C46E4F" {...ink()} />
      {[-40, 0, 40].map((lx, i) => <ellipse key={i} cx={lx} cy={-200 - (i % 2) * 40} rx={34} ry={80} fill={C.grass2} {...ink(4)} transform={`rotate(${lx / 2 + Math.sin(f / 25 + i) * 3} ${lx} -120)`} />)}
    </g>
  </g>
)
