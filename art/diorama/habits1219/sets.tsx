// ============================================================
// Sets for "10 Money Habits That Keep You Broke" (2026-12-19), drawn fresh for this video.
// Owner 2026-12-19 on hook v1: "still need to be fully detail dense, rich and polished" → every set here is layered:
// a perspective room (depth), gradients for light, shadows, textures, and many small real-life props.
// Canvas 1080×1920; feet stand at y ≈ 1400; the caption band (y 1450–1650) keeps only floor/rug texture.
// ============================================================
import React from 'react'
import { clamp01, lerp } from '../kit'

const INK = '#22160E'
const pt = (a: [number, number], b: [number, number], t: number): [number, number] => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)]
// # a point on a wall plane given by 4 corners (near-top, far-top, far-bottom, near-bottom); u = depth 0..1, v = height 0..1
const onWall = (nt: [number, number], ft: [number, number], fb: [number, number], nb: [number, number], u: number, v: number): [number, number] => {
  const top = pt(nt, ft, u), bot = pt(nb, fb, u)
  return pt(top, bot, v)
}
const quad = (q: [number, number][]) => `M${q.map((p) => p.map((n) => n.toFixed(1)).join(' ')).join(' L')} Z`
// # a rectangle drawn ON a wall plane (u0..u1 deep, v0..v1 tall)
const wallRect = (w: [[number, number], [number, number], [number, number], [number, number]], u0: number, u1: number, v0: number, v1: number) =>
  quad([onWall(...w, u0, v0), onWall(...w, u1, v0), onWall(...w, u1, v1), onWall(...w, u0, v1)])

// ============================================================ HALLWAY (scene A): one-point perspective toward the WEALTH door
// # back wall (the far end) and the vanishing point
const BW = { x0: 610, x1: 950, y0: 520, y1: 1230 }
const LW: [[number, number], [number, number], [number, number], [number, number]] = [[0, 0], [BW.x0, BW.y0], [BW.x0, BW.y1], [0, 1440]]
const RW: [[number, number], [number, number], [number, number], [number, number]] = [[1080, 0], [BW.x1, BW.y0], [BW.x1, BW.y1], [1080, 1440]]

// # a floor line from the far wall (xf, BW.y1) through (x, 1440), carried on down to the frame bottom (y 1920)
const ext = (xf: number, x: number) => xf + (x - xf) * (1920 - BW.y1) / (1440 - BW.y1)
export const HallSet: React.FC<{ f: number; pulse: number }> = ({ f, pulse }) => {
  const vp: [number, number] = [(BW.x0 + BW.x1) / 2, (BW.y0 + BW.y1) / 2 + 60]
  return <g>
    <defs>
      <linearGradient id="hb-lw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#4A2618" /><stop offset="1" stopColor="#7A4228" /></linearGradient>
      <linearGradient id="hb-rw" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#3E2014" /><stop offset="1" stopColor="#6E3A22" /></linearGradient>
      <linearGradient id="hb-fl" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#5E3218" /><stop offset="1" stopColor="#9A5A30" /></linearGradient>
      <linearGradient id="hb-ceil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A160E" /><stop offset="1" stopColor="#4E2A1A" /></linearGradient>
      <linearGradient id="hb-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE9A8" stopOpacity="0.75" /><stop offset="1" stopColor="#FFE9A8" stopOpacity="0" /></linearGradient>
      <radialGradient id="hb-doorglow" cx="0.5" cy="0.6" r="0.6"><stop offset="0" stopColor="#FFF6D8" /><stop offset="0.5" stopColor="#FFD873" /><stop offset="1" stopColor="#E8A23A" /></radialGradient>
      <pattern id="hb-paper" width="64" height="64" patternUnits="userSpaceOnUse"><path d="M32 6 L40 32 L32 58 L24 32 Z" fill="#FFD9A8" opacity="0.13" /><circle cx="0" cy="0" r="3" fill="#FFD9A8" opacity="0.15" /><circle cx="64" cy="64" r="3" fill="#FFD9A8" opacity="0.15" /></pattern>
    </defs>
    {/* ceiling + crown moulding lines running to the far wall */}
    <path d={quad([[0, 0], [1080, 0], [BW.x1, BW.y0], [BW.x0, BW.y0]])} fill="url(#hb-ceil)" />
    {[0.25, 0.5, 0.75].map((u) => { const a = onWall(...LW, u, 0), b = onWall(...RW, u, 0); return <path key={u} d={`M${a[0]} ${a[1]} L${b[0]} ${b[1]}`} stroke="#1E100A" strokeWidth={6 * (1 - u * 0.6)} opacity={0.6} /> })}
    {/* left wall: wallpaper above, panelled wainscoting below, baseboard */}
    <path d={quad(LW)} fill="url(#hb-lw)" />
    <path d={quad(LW)} fill="url(#hb-paper)" />
    <path d={wallRect(LW, 0, 1, 0.6, 1)} fill="#3E1E12" />
    {[0.06, 0.26, 0.44, 0.6, 0.73, 0.84].map((u, i, a) => i < a.length - 1 && <path key={u} d={wallRect(LW, u + 0.015, a[i + 1] - 0.015, 0.65, 0.93)} fill="none" stroke="#6A3A22" strokeWidth={5 * (1 - u * 0.7)} />)}
    <path d={wallRect(LW, 0, 1, 0.595, 0.615)} fill="#8A5030" />
    <path d={wallRect(LW, 0, 1, 0.965, 1)} fill="#22120A" />
    {/* right wall (same treatment, darker: the lamp is on the left) */}
    <path d={quad(RW)} fill="url(#hb-rw)" />
    <path d={quad(RW)} fill="url(#hb-paper)" />
    <path d={wallRect(RW, 0, 1, 0.6, 1)} fill="#341A10" />
    <path d={wallRect(RW, 0, 1, 0.595, 0.615)} fill="#7A4628" />
    <path d={wallRect(RW, 0, 1, 0.965, 1)} fill="#1E1008" />
    {/* framed pictures on the left wall, in perspective (gold frames, little landscapes) */}
    {[[0.12, 0.27, 0.22, 0.42, '#E8B06A'], [0.36, 0.47, 0.25, 0.4, '#9AC4B8'], [0.62, 0.7, 0.28, 0.4, '#D88A7A']].map(([u0, u1, v0, v1, art], i) => (
      <g key={i}>
        <path d={wallRect(LW, u0 as number, u1 as number, v0 as number, v1 as number)} fill="#C8902A" stroke={INK} strokeWidth={4} />
        <path d={wallRect(LW, (u0 as number) + 0.012, (u1 as number) - 0.012, (v0 as number) + 0.02, (v1 as number) - 0.02)} fill={art as string} />
        <path d={wallRect(LW, (u0 as number) + 0.012, (u1 as number) - 0.012, (v0 as number) + 0.1, (v1 as number) - 0.02)} fill="#5E8A5A" opacity={0.55} />
      </g>
    ))}
    {/* a brass sconce on the left wall with its warm light pool */}
    {(() => { const s = onWall(...LW, 0.5, 0.5); return <g>
      <circle cx={s[0]} cy={s[1]} r={130 + Math.sin(f / 9) * 4} fill="#FFD9A0" opacity={0.16} />
      <rect x={s[0] - 8} y={s[1]} width={16} height={46} fill="#B8802A" stroke={INK} strokeWidth={3} />
      <path d={`M${s[0] - 34} ${s[1]} L${s[0] + 34} ${s[1]} L${s[0] + 22} ${s[1] - 50} L${s[0] - 22} ${s[1] - 50} Z`} fill="#FFE6B0" stroke={INK} strokeWidth={4} />
    </g> })()}
    {/* a mirror + light switch on the right wall */}
    <path d={wallRect(RW, 0.42, 0.62, 0.22, 0.45)} fill="#B8802A" stroke={INK} strokeWidth={4} />
    <path d={wallRect(RW, 0.44, 0.6, 0.24, 0.43)} fill="#9AB4C0" />
    <path d={wallRect(RW, 0.47, 0.52, 0.26, 0.41)} fill="#E6F2F6" opacity={0.5} />
    <path d={wallRect(RW, 0.3, 0.33, 0.5, 0.55)} fill="#F2E6CC" stroke={INK} strokeWidth={2} />
    {/* back wall + the WEALTH doorway, glowing */}
    <rect x={BW.x0} y={BW.y0} width={BW.x1 - BW.x0} height={BW.y1 - BW.y0} fill="#5A2E1C" />
    <rect x={BW.x0} y={BW.y0} width={BW.x1 - BW.x0} height={BW.y1 - BW.y0} fill="url(#hb-paper)" />
    <rect x={BW.x0} y={BW.y1 - 18} width={BW.x1 - BW.x0} height={18} fill="#22120A" />
    <g>
      <rect x={vp[0] - 112} y={BW.y1 - 420} width={224} height={420} fill="#2E180E" stroke={INK} strokeWidth={6} />
      <rect x={vp[0] - 96} y={BW.y1 - 406} width={192} height={406} fill="url(#hb-doorglow)" />
      <rect x={vp[0] - 96} y={BW.y1 - 406} width={192} height={406} fill="#FFFFFF" opacity={0.12 + 0.12 * pulse} />
      {/* skyline silhouette seen through the door at dawn */}
      <path d={`M${vp[0] - 96} ${BW.y1 - 120} l30 0 l0 -70 l26 0 l0 40 l24 0 l0 -110 l30 0 l0 80 l22 0 l0 -50 l28 0 l0 60 l32 0 L${vp[0] + 96} ${BW.y1} L${vp[0] - 96} ${BW.y1} Z`} fill="#E8A23A" opacity={0.55} />
      <path d={`M${vp[0] - 96} ${BW.y1 - 406} L${vp[0] - 150} ${BW.y1 - 384} L${vp[0] - 150} ${BW.y1 + 16} L${vp[0] - 96} ${BW.y1} Z`} fill="#8A5A34" stroke={INK} strokeWidth={5} />
      <circle cx={vp[0] - 138} cy={BW.y1 - 190} r={7} fill="#F2C14E" stroke={INK} strokeWidth={2} />
      <rect x={vp[0] - 112} y={BW.y1 - 504} width={224} height={68} rx={14} fill="#F2C14E" stroke={INK} strokeWidth={6} />
      <rect x={vp[0] - 100} y={BW.y1 - 496} width={200} height={10} rx={5} fill="#FFE39A" opacity={0.7} />
      <text x={vp[0]} y={BW.y1 - 454} textAnchor="middle" fill={INK} style={{ fontFamily: 'Bebas Neue', fontSize: 54 }}>WEALTH</text>
    </g>
    {/* floor: boards running to the vanishing point, a patterned runner rug, the door's light beam */}
    <path d={quad([[ext(BW.x0, 0), 1920], [BW.x0, BW.y1], [BW.x1, BW.y1], [ext(BW.x1, 1080), 1920]])} fill="url(#hb-fl)" />
    <rect x={0} y={1440} width={1080} height={480} fill="#4E2812" opacity={0.35} />
    {Array.from({ length: 15 }, (_, i) => { const x = -260 + i * 115; const xf = lerp(BW.x0, BW.x1, i / 14); return <path key={i} d={`M${ext(xf, x)} 1920 L${xf} ${BW.y1}`} stroke="#4A2410" strokeWidth={3} opacity={0.55} /> })}
    {[0.15, 0.35, 0.6, 0.85, 1.05].map((t) => { const y = lerp(BW.y1, 1440, t * t); return <path key={t} d={`M0 ${y} L1080 ${y}`} stroke="#4A2410" strokeWidth={2} opacity={0.3} /> })}
    <path d={quad([[ext(vp[0] - 70, 260), 1920], [vp[0] - 70, BW.y1], [vp[0] + 70, BW.y1], [ext(vp[0] + 70, 1000), 1920]])} fill="#8E2A26" />
    <path d={quad([[ext(vp[0] - 58, 300), 1920], [vp[0] - 58, BW.y1 + 4], [vp[0] + 58, BW.y1 + 4], [ext(vp[0] + 58, 960), 1920]])} fill="none" stroke="#E8B06A" strokeWidth={5} opacity={0.7} />
    {[0.3, 0.55, 0.78, 1.1, 1.45].map((t) => { const y = lerp(BW.y1, 1440, t), x0 = lerp(vp[0] - 58, 300, t), x1 = lerp(vp[0] + 58, 960, t); return <path key={t} d={`M${x0} ${y} L${x1} ${y}`} stroke="#E8B06A" strokeWidth={3 + t * 3} opacity={0.45} strokeDasharray={`${10 + t * 20} ${10 + t * 14}`} /> })}
    <path d={quad([[vp[0] - 96, BW.y1], [vp[0] + 96, BW.y1], [vp[0] + 360, 1440], [vp[0] - 300, 1440]])} fill="url(#hb-beam)" opacity={0.7 + 0.15 * pulse} />
    {/* dust motes drifting in the door's light */}
    {Array.from({ length: 12 }, (_, i) => { const t = ((f * 0.6 + i * 37) % 200) / 200; return <circle key={i} cx={vp[0] - 120 + ((i * 53) % 260) + Math.sin(f / 20 + i) * 12} cy={lerp(BW.y1 - 60, 1300, t)} r={2 + (i % 3)} fill="#FFF2C8" opacity={0.6 * Math.sin(t * Math.PI)} /> })}
    {/* pendant ceiling lamps in a row toward the door */}
    {[0.18, 0.5].map((u, i) => { const a = onWall(...LW, u, 0), b = onWall(...RW, u, 0), x = (a[0] + b[0]) / 2 + 40 * (1 - u), y = a[1] + 6, s = 1.2 - u * 0.7, sw = Math.sin(f / 30 + i) * 2
      return <g key={u} transform={`translate(${x} ${y}) rotate(${sw}) scale(${s})`}>
        <path d="M0 0 L0 150" stroke="#1E100A" strokeWidth={4} />
        <path d="M-50 210 L50 210 L30 150 L-30 150 Z" fill="#C8902A" stroke={INK} strokeWidth={4} />
        <ellipse cx={0} cy={214} rx={40} ry={10} fill="#FFF0C0" />
        <circle cx={0} cy={230} r={90} fill="#FFE2A0" opacity={0.12} />
      </g> })}
  </g>
}

// # foreground props on the right of the hall (drawn in front of the room, clear of you): coat stand, umbrella stand,
// # shoes, a side table with a pile of unopened bills stamped PAST DUE, a key bowl
export const HallFront: React.FC<{ f: number }> = ({ f }) => (
  <g>
    {/* coat stand with a coat, scarf and hat */}
    <g transform="translate(1000 1400)">
      <ellipse cx={0} cy={6} rx={90} ry={16} fill="#000" opacity={0.3} />
      <path d="M-60 0 L0 -40 L60 0" fill="none" stroke="#3A2214" strokeWidth={12} strokeLinecap="round" />
      <rect x={-9} y={-640} width={18} height={620} fill="#5A3420" stroke={INK} strokeWidth={4} />
      <path d="M-70 -600 L0 -630 L70 -600" fill="none" stroke="#5A3420" strokeWidth={10} strokeLinecap="round" />
      <path d="M-62 -600 C-110 -520 -100 -360 -70 -300 L-10 -300 C-20 -400 -20 -520 -30 -600 Z" fill="#3A5A7A" stroke={INK} strokeWidth={5} />
      <path d="M-40 -560 L-44 -320" stroke="#2A4560" strokeWidth={4} />
      <path d="M40 -600 C60 -520 70 -460 50 -400 L30 -404 C44 -470 40 -530 24 -596 Z" fill="#C8443A" stroke={INK} strokeWidth={4} />
      <ellipse cx={0} cy={-640} rx={56} ry={14} fill="#2A2A30" stroke={INK} strokeWidth={4} />
      <path d="M-34 -642 C-34 -690 34 -690 34 -642 Z" fill="#2A2A30" stroke={INK} strokeWidth={4} />
    </g>
    {/* side table with a pile of bills (red PAST DUE stamps), a key bowl and a small plant */}
    <g transform="translate(840 1420)">
      <ellipse cx={0} cy={4} rx={120} ry={16} fill="#000" opacity={0.3} />
      <rect x={-100} y={-210} width={200} height={22} rx={6} fill="#7A4A2A" stroke={INK} strokeWidth={5} />
      <path d="M-86 -188 L-80 0 M86 -188 L80 0 M-90 -110 L90 -110" stroke="#5A3420" strokeWidth={10} strokeLinecap="round" />
      {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${-40 + (i % 2) * 8} ${-218 - i * 12}) rotate(${(i % 3 - 1) * 5})`}>
        <rect x={-46} y={-10} width={92} height={12} fill="#F4EEDC" stroke={INK} strokeWidth={3} />
      </g>)}
      <g transform="translate(-36 -290) rotate(-8)"><rect x={-50} y={-30} width={100} height={60} fill="#F4EEDC" stroke={INK} strokeWidth={3} /><rect x={-36} y={-14} width={72} height={26} rx={4} fill="none" stroke="#D0342C" strokeWidth={4} /><text x={0} y={6} textAnchor="middle" fill="#D0342C" style={{ fontFamily: 'Bebas Neue', fontSize: 20 }}>PAST DUE</text></g>
      <ellipse cx={50} cy={-218} rx={34} ry={10} fill="#C8902A" stroke={INK} strokeWidth={3} />
      <path d="M40 -222 l10 -10 l8 6" fill="none" stroke="#B8B8C0" strokeWidth={4} />
      <g transform="translate(76 -214)"><path d="M-14 0 L14 0 L10 -26 L-10 -26 Z" fill="#B85A3A" stroke={INK} strokeWidth={3} />{[-14, 0, 14].map((a) => <ellipse key={a} cx={a * 0.8} cy={-40 - Math.abs(a) * 0.3} rx={9} ry={18} transform={`rotate(${a * 2} ${a * 0.8} ${-40})`} fill="#4F9A5A" stroke={INK} strokeWidth={2} />)}</g>
    </g>
    {/* umbrella stand + a pair of kicked-off shoes */}
    <g transform="translate(700 1430)">
      <rect x={-26} y={-90} width={52} height={90} rx={8} fill="#2E5A6A" stroke={INK} strokeWidth={4} />
      <path d="M-10 -90 L-20 -200 M8 -90 L22 -190" stroke="#2A2A30" strokeWidth={6} strokeLinecap="round" />
      <path d="M-20 -200 c-6 -14 6 -22 12 -12" fill="none" stroke="#2A2A30" strokeWidth={6} strokeLinecap="round" />
    </g>
    <g transform="translate(655 1440)"><path d="M-30 0 L20 0 C30 0 34 -14 22 -16 L-6 -20 C-14 -30 -30 -26 -30 -14 Z" fill="#6A3A22" stroke={INK} strokeWidth={3} /></g>
  </g>
)

// ============================================================ SPLIT (scene B)
// # LEFT: a damp rundown room at night (x 0..540): leak into a bucket, peeling wallpaper, rain + city lights outside,
// # a bare flickering bulb, unopened bills and an instant-noodle cup on the floor
export const BrokeRoom: React.FC<{ f: number; w: number }> = ({ f, w }) => {
  const flick = (Math.sin(f * 1.7) > 0.93 ? 0.4 : 1)
  const drip = (f % 34) / 34
  return <g>
    <defs>
      <linearGradient id="hb-bw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1A2438" /><stop offset="1" stopColor="#2A3A54" /></linearGradient>
      <linearGradient id="hb-bf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A2E3A" /><stop offset="1" stopColor="#151822" /></linearGradient>
    </defs>
    <rect x={0} y={0} width={w} height={1300} fill="url(#hb-bw)" />
    {/* faded striped wallpaper, a strip peeling down, a water stain under the leak, a crack */}
    {Array.from({ length: 10 }, (_, i) => <rect key={i} x={i * 60} y={0} width={26} height={1300} fill="#5A6E8E" opacity={0.12} />)}
    <path d="M300 470 C330 560 310 640 340 720 L372 700 C350 620 360 560 340 470 Z" fill="#6E809E" stroke="#0E1626" strokeWidth={3} />
    <ellipse cx={490} cy={225} rx={60} ry={26} fill="#3A4A30" opacity={0.4} />
    <path d="M60 820 l30 40 l-14 30 l34 50 l-10 40" fill="none" stroke="#0E1626" strokeWidth={4} />
    {/* window: rain streaks over distant city lights */}
    <rect x={50} y={250} width={300} height={380} rx={6} fill="#0E1828" stroke="#3A4A62" strokeWidth={14} />
    {Array.from({ length: 16 }, (_, i) => <rect key={`b${i}`} x={64 + i * 18} y={630 - (40 + (i * 37) % 140)} width={14} height={40 + (i * 37) % 140} fill="#1E2A40" />)}
    {Array.from({ length: 24 }, (_, i) => <rect key={`l${i}`} x={70 + (i * 41) % 270} y={500 + (i * 23) % 110} width={5} height={6} fill="#FFD36B" opacity={0.7} />)}
    {Array.from({ length: 18 }, (_, i) => <path key={`r${i}`} d={`M${66 + (i * 31) % 280} ${262 + ((f * 11 + i * 61) % 360)} l-6 30`} stroke="#9AB8DC" strokeWidth={3} opacity={0.55} />)}
    <path d="M200 250 L200 630 M50 440 L350 440" stroke="#3A4A62" strokeWidth={10} />
    {/* bare bulb (flickers) */}
    <path d="M450 0 L450 330" stroke="#0E1626" strokeWidth={4} />
    <circle cx={450} cy={350} r={24} fill="#FFE9B0" opacity={flick} />
    <circle cx={450} cy={350} r={110} fill="#FFE9B0" opacity={0.1 * flick} />
    {/* old calendar with a red ring on the rent day */}
    <g transform="translate(470 560)"><rect x={-48} y={-60} width={96} height={120} fill="#E6E0D0" stroke={INK} strokeWidth={4} /><rect x={-48} y={-60} width={96} height={26} fill="#C8443A" />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-38 + (i % 4) * 20} y={-24 + Math.floor(i / 4) * 24} width={14} height={14} fill="#B8B0A0" />)}<circle cx={10} cy={20} r={14} fill="none" stroke="#D0342C" strokeWidth={4} /></g>
    {/* floor */}
    <rect x={0} y={1300} width={w} height={620} fill="url(#hb-bf)" />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${i * 80} 1300 L${i * 80 - 60} 1920`} stroke="#0E1018" strokeWidth={3} opacity={0.6} />)}
    {/* leak: drips from the stain into a bucket */}
    <circle cx={490} cy={lerp(240, 1250, drip * drip)} r={7} fill="#9AB8DC" opacity={drip < 0.98 ? 0.9 : 0} />
    <g transform="translate(490 1330)"><path d="M-44 -70 L44 -70 L34 0 L-34 0 Z" fill="#7A8696" stroke={INK} strokeWidth={4} /><ellipse cx={0} cy={-70} rx={44} ry={10} fill="#4A6A8A" stroke={INK} strokeWidth={4} /><ellipse cx={0} cy={-68} rx={36 * (0.5 + 0.5 * clamp01(1 - drip * 6))} ry={6} fill="none" stroke="#9AB8DC" strokeWidth={2} /></g>
    {/* a pile of unopened envelopes + an instant noodle cup */}
    {[0, 1, 2].map((i) => <g key={i} transform={`translate(${236 + i * 24} ${1440 - i * 6}) rotate(${-10 + i * 9})`}><rect x={-40} y={-24} width={80} height={48} fill="#EDE6D2" stroke={INK} strokeWidth={3} /><path d="M-40 -24 L0 4 L40 -24" fill="none" stroke={INK} strokeWidth={2} />{i === 2 && <rect x={6} y={2} width={28} height={14} fill="#D0342C" />}</g>)}
    <g transform="translate(482 1440)"><path d="M-26 -50 L26 -50 L20 0 L-20 0 Z" fill="#F4EEDC" stroke={INK} strokeWidth={3} /><rect x={-24} y={-36} width={48} height={14} fill="#D0342C" /><path d="M-8 -50 L-2 -84 M6 -50 L12 -80" stroke="#C8A070" strokeWidth={3} /></g>
  </g>
}

// # RIGHT: a sunlit apartment at dawn (x 540..1080): skyline window with curtains, bookshelf, framed growth chart,
// # a big plant, a warm floor with reflections; the coin stairs + money tree are drawn by the hook on top
export const WealthRoom: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <defs>
      <linearGradient id="hb-ww" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF0D0" /><stop offset="1" stopColor="#FFDDA8" /></linearGradient>
      <linearGradient id="hb-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8FC8E8" /><stop offset="0.6" stopColor="#FFD9A0" /><stop offset="1" stopColor="#FFB870" /></linearGradient>
      <linearGradient id="hb-wf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E8B880" /><stop offset="1" stopColor="#C88A50" /></linearGradient>
    </defs>
    <rect x={540} y={0} width={540} height={1300} fill="url(#hb-ww)" />
    {/* big window: sunrise sky, sun, skyline */}
    <rect x={700} y={220} width={340} height={520} fill="url(#hb-sky)" stroke="#FFFFFF" strokeWidth={16} />
    <circle cx={880} cy={560} r={90} fill="#FFE27A" />
    <circle cx={880} cy={560} r={150} fill="#FFE27A" opacity={0.3} />
    <path d="M708 740 l0 -90 l40 0 l0 -60 l36 0 l0 110 l30 0 l0 -150 l44 0 l0 120 l34 0 l0 -80 l40 0 l0 60 l36 0 l0 -40 l64 0 L1032 740 Z" fill="#E8A860" opacity={0.8} />
    <path d="M870 220 L870 740 M700 480 L1040 480" stroke="#FFFFFF" strokeWidth={10} />
    {/* curtains with folds */}
    <path d="M690 200 C670 400 700 600 680 780 L740 780 C730 600 740 400 730 200 Z" fill="#E8805A" stroke={INK} strokeWidth={4} />
    <path d="M1050 200 C1070 400 1040 600 1060 780 L1080 780 L1080 200 Z" fill="#E8805A" stroke={INK} strokeWidth={4} />
    <rect x={670} y={190} width={410} height={16} rx={8} fill="#B8802A" />
    {/* sun rays across the room */}
    <path d="M700 300 L540 1300 L640 1300 L1040 300 Z" fill="#FFF4D0" opacity={0.22} />
    {/* bookshelf on the left wall of the room */}
    <g transform="translate(560 1300)">
      <rect x={0} y={-640} width={120} height={640} fill="#9A6A40" stroke={INK} strokeWidth={5} />
      {[0, 1, 2, 3].map((r) => <g key={r}>
        <rect x={6} y={-640 + 20 + r * 150 + 130} width={108} height={12} fill="#7A4A2A" />
        {[0, 1, 2, 3, 4].map((b) => <rect key={b} x={10 + b * 20} y={-640 + 20 + r * 150 + 130 - (70 + ((r * 5 + b) * 17) % 50)} width={16} height={70 + ((r * 5 + b) * 17) % 50} fill={['#3A6A9A', '#C8443A', '#4F9A5A', '#E8B04A', '#6A4A8A'][(r + b) % 5]} stroke={INK} strokeWidth={2} />)}
      </g>)}
    </g>
    {/* framed growth chart above the bookshelf line */}
    <g transform="translate(620 470)"><rect x={-50} y={-80} width={100} height={130} fill="#C8902A" stroke={INK} strokeWidth={4} /><rect x={-40} y={-70} width={80} height={110} fill="#FFFDF4" /><path d="M-30 30 L-12 6 L4 14 L30 -50" fill="none" stroke="#3D9058" strokeWidth={6} strokeLinecap="round" /><path d="M30 -50 l-14 2 M30 -50 l2 14" stroke="#3D9058" strokeWidth={5} strokeLinecap="round" /></g>
    {/* floor with warm reflection of the window */}
    <rect x={540} y={1300} width={540} height={620} fill="url(#hb-wf)" />
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${540 + i * 90} 1300 L${540 + i * 90 + 40} 1920`} stroke="#B87A48" strokeWidth={3} opacity={0.5} />)}
    <path d="M720 1310 L1030 1310 L1080 1520 L760 1520 Z" fill="#FFF0C8" opacity={0.25} />
    {/* sparkles drifting in the sunlight */}
    {Array.from({ length: 8 }, (_, i) => { const t = ((f + i * 25) % 90) / 90; return <path key={i} d={`M${700 + (i * 47) % 340} ${900 + (i * 61) % 300 - t * 40} l0 -12 m-6 6 l12 0`} stroke="#FFFFFF" strokeWidth={3} opacity={Math.sin(t * Math.PI) * 0.9} /> })}
  </g>
)
