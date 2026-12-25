// ============================================================
// "Pay Off Credit Card Debt Fast": the sets. Each is layered far / mid / near, with light, shadow and small living
// motion driven by t (frames). Floor line FL = 1440 (feet stand there, above the caption band at y 1450+).
// ============================================================
import React from 'react'
import { lerp } from '../kit'
import { Grad, Glow, BB, IN, rnd, SW, INK, NAVY0, NAVY1, NAVY2, TEAL, TEAL2, CYAN, LILAC, MOON, SKY, SKY2, SUN, SUN2, MINT, MINT2, PEACH, PEACH2, CREAM, CORAL, CORAL2, BLUE0, BLUE1, GOLD, GOLD2, STEEL, STEEL2, WOOD, WOOD2, WOODL, Sparkles } from './kit'

export const FL = 1440

// # night city seen through a window (x,y,w,h); rain streaks optional
const NightCity: React.FC<{ id: string; x: number; y: number; w: number; h: number; t: number; rain?: boolean }> = ({ id, x, y, w, h, t, rain }) => (
  <g>
    <Grad id={`${id}-sky`} top="#0C0D2C" mid="#22265E" bottom="#4A3F8A" x={x} y={y} w={w} h={h} />
    <circle cx={x + w * 0.78} cy={y + h * 0.18} r={42} fill={MOON} />
    <Glow id={`${id}-moon`} x={x + w * 0.78} y={y + h * 0.18} r={170} c={MOON} o={0.35} />
    {Array.from({ length: 14 }, (_, k) => <circle key={k} cx={x + rnd(k, 2) * w} cy={y + rnd(k, 4) * h * 0.4} r={2 + rnd(k, 5) * 2} fill="#FFFFFF" opacity={0.4 + 0.4 * Math.sin(t / 8 + k)} />)}
    {Array.from({ length: Math.ceil(w / 52) }, (_, k) => {
      const bw = 46 + rnd(k, 1) * 20, bh = h * (0.25 + rnd(k, 3) * 0.45), bx = x + k * 52 - 6, by = y + h - bh
      return <g key={k}>
        <rect x={bx} y={by} width={bw} height={bh} fill={['#262A66', '#1C1F52', '#30307A'][k % 3]} />
        {Array.from({ length: Math.floor(bh / 30) }, (_, r) => [0, 1].map((c) => {
          const on = rnd(k * 31 + r * 7 + c, 5) > 0.5
          return on ? <rect key={`${r}${c}`} x={bx + 8 + c * 20} y={by + 10 + r * 30} width={11} height={14} fill={rnd(k + r, 9) > 0.7 ? CYAN : '#FFD98A'} opacity={0.55 + 0.35 * Math.sin(t / 11 + k + r)} /> : null
        }))}
      </g>
    })}
    {rain && Array.from({ length: 24 }, (_, k) => { const rx = x + rnd(k, 6) * w, ry = y + ((t * 14 + rnd(k, 7) * h) % h); return <path key={k} d={`M${rx} ${ry} l-6 26`} stroke="#B9C6FF" strokeWidth={3} opacity={0.45} /> })}
  </g>
)

// ---------------------------------------------------------------- NIGHT BEDROOM (hook, s3, s5)
export const Bedroom: React.FC<{ id: string; t: number; dim?: number }> = ({ id, t, dim = 0 }) => (
  <g>
    <Grad id={`${id}-wall`} top="#2A2E6E" mid="#353A82" bottom="#262A62" h={1460} />
    {/* wallpaper: tiny diamonds */}
    {Array.from({ length: 22 }, (_, r) => Array.from({ length: 12 }, (_, c) => <path key={`${r}${c}`} d={`M${c * 96 + (r % 2) * 48} ${r * 70} l8 10 l-8 10 l-8 -10z`} fill="#FFFFFF" opacity={0.05} />))}
    {/* window with night city and rain, curtains */}
    <rect x={70} y={210} width={460} height={620} rx={14} fill={INK} />
    <NightCity id={`${id}-c`} x={82} y={222} w={436} h={596} t={t} rain />
    <path d="M300 222 V818 M82 520 H518" stroke={INK} strokeWidth={12} />
    <rect x={50} y={812} width={500} height={34} rx={8} fill={WOODL} stroke={INK} strokeWidth={7} />
    <path d={`M30 180 H150 Q${136 + Math.sin(t / 30) * 6} 520 ${160 + Math.sin(t / 30) * 6} 900 H30Z`} fill={TEAL} stroke={INK} strokeWidth={7} />
    <path d={`M450 180 H570 V900 H${440 - Math.sin(t / 30) * 6} Q${466 - Math.sin(t / 30) * 6} 520 450 180Z`} fill={TEAL} stroke={INK} strokeWidth={7} />
    {[64, 104, 500, 536].map((cx) => <path key={cx} d={`M${cx} 190 Q${cx + 6} 540 ${cx + 8} 890`} stroke={TEAL2} strokeWidth={7} fill="none" />)}
    <rect x={10} y={166} width={580} height={22} rx={11} fill={WOOD2} stroke={INK} strokeWidth={6} />
    {/* moonlight beam on the floor/wall */}
    <path d="M82 818 L518 818 L760 1460 L230 1460Z" fill={MOON} opacity={0.06} />
    {/* fairy lights string across the top */}
    <path d="M590 120 Q830 200 1080 110" stroke={INK} strokeWidth={4} fill="none" />
    {Array.from({ length: 9 }, (_, k) => { const lx = 610 + k * 54, ly = 125 + Math.sin(k / 8 * Math.PI) * 70; return <g key={k}><circle cx={lx} cy={ly + 14} r={10} fill={[GOLD, CYAN, LILAC][k % 3]} opacity={0.7 + 0.3 * Math.sin(t / 6 + k)} /><Glow id={`${id}-fl${k}`} x={lx} y={ly + 14} r={40} c={[GOLD, CYAN, LILAC][k % 3]} o={0.4} /></g> })}
    {/* poster + clock */}
    <g transform="translate(1000 330) rotate(3)"><rect x={-60} y={-90} width={120} height={180} rx={6} fill={LILAC} stroke={INK} strokeWidth={6} /><circle cx={0} cy={-20} r={34} fill={GOLD} stroke={INK} strokeWidth={4} /><path d="M-50 70 L-10 20 L20 50 L50 10 V80 H-50Z" fill={TEAL} stroke={INK} strokeWidth={4} /></g>
    {/* bed (right) with headboard, pillows, duvet */}
    <rect x={640} y={940} width={460} height={240} rx={30} fill="#5B4FA8" stroke={INK} strokeWidth={8} />
    {[700, 800, 900, 1000].map((bx) => <rect key={bx} x={bx} y={970} width={60} height={180} rx={20} fill="#6A5EBA" stroke={INK} strokeWidth={4} />)}
    <rect x={620} y={1140} width={480} height={200} rx={26} fill="#E9E6F7" stroke={INK} strokeWidth={8} />
    <ellipse cx={730} cy={1136} rx={90} ry={44} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <path d="M600 1210 Q760 1170 1100 1200 V1440 H620 Q590 1330 600 1210Z" fill={TEAL} stroke={INK} strokeWidth={8} />
    {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${640 + k * 80} 1220 Q${660 + k * 80} 1330 ${630 + k * 80} 1430`} stroke={TEAL2} strokeWidth={6} fill="none" opacity={0.7} />)}
    <path d="M600 1210 Q760 1170 1100 1200" stroke="#FFFFFF" strokeWidth={6} opacity={0.25} fill="none" />
    {/* nightstand with lamp and alarm clock */}
    <rect x={500} y={1240} width={130} height={200} rx={10} fill={WOOD} stroke={INK} strokeWidth={7} />
    <rect x={514} y={1290} width={102} height={56} rx={6} fill={WOOD2} stroke={INK} strokeWidth={4} /><circle cx={565} cy={1318} r={7} fill={GOLD} />
    <path d="M540 1240 V1170 M590 1240 V1170" stroke={INK} strokeWidth={0} />
    <rect x={548} y={1150} width={14} height={90} fill={STEEL2} stroke={INK} strokeWidth={4} />
    <path d="M510 1150 L530 1070 H580 L600 1150Z" fill="#FFE9B8" stroke={INK} strokeWidth={6} />
    <Glow id={`${id}-lamp`} x={555} y={1110} r={260} c="#FFD98A" o={0.45 - dim * 0.3} />
    {/* floor + rug */}
    <rect x={0} y={1440} width={SW} height={520} fill="#3A2F5E" />
    {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M0 ${1468 + k * 56} H${SW}`} stroke="#2A2248" strokeWidth={4} />)}
    <rect x={0} y={1434} width={SW} height={14} fill={INK} opacity={0.6} />
    <ellipse cx={420} cy={1560} rx={420} ry={90} fill="#4B6FB8" stroke={INK} strokeWidth={7} />
    <ellipse cx={420} cy={1560} rx={350} ry={66} fill="none" stroke={CYAN} strokeWidth={5} strokeDasharray="18 12" opacity={0.6} />
    {/* cool night grade */}
    <Glow id={`${id}-moonfill`} x={300} y={500} r={900} c="#6B7BFF" o={0.12} />
  </g>
)

// ---------------------------------------------------------------- NIGHT HALLWAY / ENTRY (s4a): console table, mirror, coats, door
export const Hallway: React.FC<{ id: string; t: number }> = ({ id, t }) => (
  <g>
    <Grad id={`${id}-wall`} top="#24508A" mid="#2E62A0" bottom="#1E4478" h={1460} />
    {Array.from({ length: 12 }, (_, k) => <rect key={k} x={k * 96} y={0} width={4} height={1060} fill="#FFFFFF" opacity={0.06} />)}
    <rect x={0} y={1060} width={SW} height={400} fill="#1C3E70" /><rect x={0} y={1052} width={SW} height={16} fill={WOODL} stroke={INK} strokeWidth={4} />
    {Array.from({ length: 10 }, (_, k) => <rect key={k} x={20 + k * 108} y={1100} width={80} height={300} rx={8} fill="none" stroke="#FFFFFF" strokeWidth={3} opacity={0.1} />)}
    {/* front door with frosted glass and street-lamp glow behind it */}
    <rect x={60} y={300} width={330} height={1140} rx={14} fill={WOOD2} stroke={INK} strokeWidth={9} />
    <rect x={100} y={350} width={250} height={420} rx={10} fill="#6E8FD0" stroke={INK} strokeWidth={6} />
    <Glow id={`${id}-door`} x={225} y={540} r={240} c="#FFD98A" o={0.35 + 0.05 * Math.sin(t / 9)} />
    {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${110 + k * 42} 360 l-20 400`} stroke="#FFFFFF" strokeWidth={5} opacity={0.12} />)}
    <rect x={100} y={820} width={250} height={560} rx={10} fill="none" stroke={INK} strokeWidth={5} opacity={0.5} />
    <circle cx={350} cy={900} r={16} fill={GOLD} stroke={INK} strokeWidth={5} />
    {/* coat rack with coat, scarf, umbrella */}
    <rect x={440} y={380} width={14} height={1060} fill={WOOD2} stroke={INK} strokeWidth={4} />
    <path d="M400 400 H500" stroke={INK} strokeWidth={10} strokeLinecap="round" />
    <path d="M420 410 Q380 600 410 820 H500 Q520 600 470 410Z" fill="#C9583E" stroke={INK} strokeWidth={6} />
    <path d="M470 410 Q500 540 480 700" stroke="#9A3E2A" strokeWidth={8} fill="none" />
    <path d="M446 420 Q520 520 510 700" stroke={GOLD} strokeWidth={22} fill="none" strokeLinecap="round" />
    <path d="M446 420 Q520 520 510 700" stroke={INK} strokeWidth={0} />
    {/* mirror */}
    <ellipse cx={810} cy={600} rx={170} ry={230} fill={WOODL} stroke={INK} strokeWidth={9} />
    <ellipse cx={810} cy={600} rx={145} ry={205} fill="#9FC4F0" />
    <path d="M720 480 L800 400 M740 560 L860 440" stroke="#FFFFFF" strokeWidth={12} opacity={0.4} strokeLinecap="round" />
    {/* wall sconce */}
    <path d="M590 520 h40 v60 h-40z" fill={GOLD2} stroke={INK} strokeWidth={5} /><path d="M580 520 L600 450 H620 L640 520Z" fill="#FFE9B8" stroke={INK} strokeWidth={5} />
    <Glow id={`${id}-sc`} x={610} y={490} r={260} c="#FFD98A" o={0.5} />
    {/* key hooks */}
    <rect x={960} y={880} width={100} height={30} rx={6} fill={WOOD} stroke={INK} strokeWidth={4} />
    {[980, 1010, 1040].map((kx, i) => <g key={kx} transform={`rotate(${Math.sin(t / 15 + i) * 6} ${kx} 910)`}><path d={`M${kx} 910 v26`} stroke={STEEL} strokeWidth={5} /><circle cx={kx} cy={946} r={10} fill="none" stroke={GOLD} strokeWidth={5} /></g>)}
    {/* floor: herringbone */}
    <rect x={0} y={1440} width={SW} height={520} fill={WOOD} />
    {Array.from({ length: 30 }, (_, k) => <path key={k} d={`M${(k % 10) * 120 - 40} ${1460 + Math.floor(k / 10) * 90} l60 40 l60 -40`} stroke={WOOD2} strokeWidth={5} fill="none" opacity={0.7} />)}
    <rect x={0} y={1434} width={SW} height={14} fill={INK} opacity={0.6} />
    <rect x={140} y={1480} width={500} height={80} rx={14} fill="#C9583E" stroke={INK} strokeWidth={6} />
    <text x={390} y={1534} textAnchor="middle" fill="#FFE9B8" style={BB(44, 8)}>HOME</text>
  </g>
)
// # the console table (drawn in front of the hero's legs): top at y 1150, drawer
export const Console: React.FC<{ x: number; drawer?: number }> = ({ x, drawer = 0 }) => (
  <g>
    <ellipse cx={x} cy={1444} rx={260} ry={18} fill="#000" opacity={0.25} />
    {[-210, 190].map((lx) => <rect key={lx} x={x + lx} y={1170} width={22} height={272} rx={6} fill={WOOD2} stroke={INK} strokeWidth={5} />)}
    <rect x={x - 240} y={1140} width={480} height={36} rx={10} fill={WOOD} stroke={INK} strokeWidth={7} />
    <rect x={x - 200} y={1176} width={400} height={80} fill={WOOD2} stroke={INK} strokeWidth={6} />
    {/* drawer slides out toward us (drawer 0..1) */}
    <g transform={`translate(0 ${drawer * 26})`}>
      <rect x={x - 150 - drawer * 16} y={1186} width={300 + drawer * 32} height={60 + drawer * 10} rx={6} fill={WOODL} stroke={INK} strokeWidth={5} />
      <rect x={x - 30} y={1208 + drawer * 4} width={60} height={14} rx={7} fill={GOLD} stroke={INK} strokeWidth={3} />
    </g>
    {/* bowl + plant on the table */}
    <path d={`M${x + 120} 1140 q50 -60 100 0z`} fill={TEAL} stroke={INK} strokeWidth={5} />
    <path d={`M${x - 220} 1140 l12 -60 h40 l12 60z`} fill={CORAL} stroke={INK} strokeWidth={5} />
    <path d={`M${x - 196} 1080 q-30 -70 -10 -110 M${x - 190} 1080 q20 -80 40 -100 M${x - 190} 1080 q-5 -60 5 -130`} stroke={MINT2} strokeWidth={10} fill="none" strokeLinecap="round" />
  </g>
)

// ---------------------------------------------------------------- BLANKET close-up (s4b phone): duvet folds at night, phone glow
export const BlanketClose: React.FC<{ id: string; t: number }> = ({ id, t }) => (
  <g>
    <Grad id={`${id}-bg`} top="#1C1F52" mid="#2A2F72" bottom="#1A1B46" />
    {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M-40 ${200 + k * 210} Q${300 + Math.sin(k) * 120} ${120 + k * 210} 600 ${230 + k * 210} T1120 ${190 + k * 210}`} stroke="#3B4290" strokeWidth={60} fill="none" opacity={0.6} />)}
    {Array.from({ length: 9 }, (_, k) => <path key={`h${k}`} d={`M-40 ${180 + k * 210} Q${300 + Math.sin(k) * 120} ${100 + k * 210} 600 ${210 + k * 210} T1120 ${170 + k * 210}`} stroke="#4E57B0" strokeWidth={10} fill="none" opacity={0.5} />)}
    {/* pillow corner + a book + glasses */}
    <g transform="translate(900 300) rotate(18)"><rect x={-120} y={-80} width={240} height={160} rx={10} fill={CORAL} stroke={INK} strokeWidth={7} /><rect x={-110} y={-70} width={30} height={140} fill={CORAL2} /><text x={20} y={14} textAnchor="middle" fill="#FFFFFF" style={BB(40, 2)}>NOVEL</text></g>
    <Sparkles x={60} y={80} w={960} h={1500} t={t} n={6} c={CYAN} o={0.35} seed={2} />
  </g>
)

// ---------------------------------------------------------------- DESK at night (s4c laptop): top half wall, desk surface, mug, lamp
export const DeskNight: React.FC<{ id: string; t: number }> = ({ id, t }) => (
  <g>
    <Grad id={`${id}-wall`} top="#232764" bottom="#2E3478" h={1100} />
    {/* pegboard with notes */}
    <rect x={80} y={160} width={920} height={560} rx={16} fill="#C9A77E" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 9 }, (_, r) => Array.from({ length: 22 }, (_, c) => <circle key={`${r}${c}`} cx={110 + c * 40} cy={190 + r * 60} r={5} fill="#8E6E4A" />))}
    {[[220, 300, -6, GOLD], [420, 260, 4, MINT], [760, 300, -3, PEACH], [880, 520, 6, LILAC]].map(([x, y, r, c], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-70} y={-60} width={140} height={120} fill={c as string} stroke={INK} strokeWidth={5} /><path d="M-48 -20 h96 M-48 6 h70 M-48 32 h84" stroke={INK} strokeWidth={5} opacity={0.4} /><circle cx={0} cy={-52} r={9} fill={CORAL} stroke={INK} strokeWidth={3} /></g>)}
    {/* a photo strip */}
    <g transform="translate(600 560) rotate(-5)"><rect x={-60} y={-100} width={120} height={200} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><rect x={-48} y={-88} width={96} height={80} fill={SKY} /><rect x={-48} y={0} width={96} height={80} fill={PEACH} /></g>
    {/* desk lamp (arm) */}
    <path d="M140 1100 L200 820 L360 760" stroke={STEEL2} strokeWidth={16} fill="none" strokeLinecap="round" />
    <path d="M330 720 L440 770 L410 830 L300 780Z" fill={GOLD} stroke={INK} strokeWidth={6} />
    <path d="M410 830 L560 1100 H220Z" fill="#FFE9B8" opacity={0.12} />
    <Glow id={`${id}-lmp`} x={400} y={900} r={340} c="#FFD98A" o={0.35} />
    {/* desk surface */}
    <rect x={0} y={1080} width={SW} height={900} fill={WOOD} />
    {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M0 ${1110 + k * 70} Q540 ${1100 + k * 70 + (k % 2) * 20} ${SW} ${1110 + k * 70}`} stroke={WOOD2} strokeWidth={4} fill="none" opacity={0.6} />)}
    <rect x={0} y={1072} width={SW} height={20} fill={WOODL} stroke={INK} strokeWidth={5} />
    {/* mug with steam */}
    <g transform="translate(940 1250)"><rect x={-60} y={-90} width={120} height={130} rx={18} fill={CORAL} stroke={INK} strokeWidth={6} /><path d="M60 -60 q46 0 46 40 q0 40 -46 40" fill="none" stroke={INK} strokeWidth={10} /><path d="M60 -60 q46 0 46 40 q0 40 -46 40" fill="none" stroke={CORAL} strokeWidth={4} />{[0, 1].map((i) => <path key={i} d={`M${-20 + i * 36} -110 q${-14 + Math.sin(t / 8 + i) * 10} -40 0 -80 q14 -30 0 -60`} stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={0.35} strokeLinecap="round" />)}</g>
    {/* glasses + pen */}
    <g transform="translate(150 1300) rotate(-10)"><circle cx={-36} r={30} fill="none" stroke={INK} strokeWidth={6} /><circle cx={36} r={30} fill="none" stroke={INK} strokeWidth={6} /><path d="M-6 0 H6" stroke={INK} strokeWidth={6} /></g>
    <rect x={120} y={1400} width={180} height={18} rx={9} fill={BLUE0} stroke={INK} strokeWidth={4} transform="rotate(14 210 1409)" />
  </g>
)

// ---------------------------------------------------------------- KITCHEN AT DUSK (step two)
export const KitchenDusk: React.FC<{ id: string; t: number }> = ({ id, t }) => (
  <g>
    <Grad id={`${id}-wall`} top="#4FA3A0" mid="#5DB7AE" bottom="#3E8C8A" h={1460} />
    {/* subway tiles behind the counter */}
    {Array.from({ length: 9 }, (_, r) => Array.from({ length: 13 }, (_, c) => <rect key={`${r}${c}`} x={c * 90 - (r % 2) * 45} y={760 + r * 44} width={86} height={40} rx={6} fill="#E6F6F2" stroke="#BFDCD6" strokeWidth={3} />))}
    {/* window with dusk sky */}
    <rect x={330} y={150} width={420} height={470} rx={12} fill={INK} />
    <Grad id={`${id}-dusk`} top="#2B2E78" mid="#B56AA8" bottom="#FFB27A" x={342} y={162} w={396} h={446} />
    <circle cx={540} cy={560} r={70} fill="#FFD38A" />
    <Glow id={`${id}-sun`} x={540} y={560} r={260} c="#FFB27A" o={0.5} />
    {Array.from({ length: 8 }, (_, k) => <rect key={k} x={342 + k * 50} y={520 - rnd(k, 3) * 120} width={46} height={100 + rnd(k, 3) * 120} fill="#3A3070" opacity={0.8} />)}
    <path d="M540 162 V608 M342 385 H738" stroke={INK} strokeWidth={10} />
    <rect x={310} y={600} width={460} height={30} rx={8} fill={WOODL} stroke={INK} strokeWidth={6} />
    {/* herb pots on the sill */}
    {[380, 470, 700].map((px, i) => <g key={px}><path d={`M${px - 26} 600 l6 -46 h40 l6 46z`} fill={[CORAL, GOLD, LILAC][i]} stroke={INK} strokeWidth={4} /><path d={`M${px} 554 q-20 -40 -6 -70 M${px} 554 q20 -50 30 -60 M${px} 554 q0 -40 6 -80`} stroke={MINT2} strokeWidth={8} fill="none" strokeLinecap="round" /></g>)}
    {/* upper cabinets */}
    {[0, 1].map((i) => <g key={i}><rect x={i ? 790 : 20} y={140} width={270} height={420} rx={10} fill="#F2EEE4" stroke={INK} strokeWidth={7} /><rect x={(i ? 790 : 20) + 22} y={162} width={226} height={376} rx={8} fill="none" stroke="#CFC6B4" strokeWidth={5} /><rect x={(i ? 790 : 20) + (i ? 24 : 226)} y={330} width={14} height={60} rx={7} fill={GOLD2} stroke={INK} strokeWidth={3} /></g>)}
    {/* hanging pendant lamps */}
    {[200, 880].map((lx, i) => <g key={lx} transform={`rotate(${Math.sin(t / 40 + i) * 2} ${lx} 0)`}><path d={`M${lx} 0 V60`} stroke={INK} strokeWidth={5} /><path d={`M${lx - 60} 120 Q${lx} 40 ${lx + 60} 120Z`} fill={CORAL} stroke={INK} strokeWidth={5} /><Glow id={`${id}-p${i}`} x={lx} y={150} r={180} c="#FFE3A8" o={0.45} /></g>)}
    {/* counter */}
    <rect x={0} y={1150} width={SW} height={310} fill="#E9DCC4" stroke={INK} strokeWidth={7} />
    {[20, 290, 560, 830].map((x) => <g key={x}><rect x={x} y={1190} width={230} height={230} rx={10} fill="#3E8C8A" stroke={INK} strokeWidth={6} /><rect x={x + 85} y={1210} width={60} height={12} rx={6} fill={GOLD2} stroke={INK} strokeWidth={3} /></g>)}
    <rect x={-10} y={1120} width={SW + 20} height={40} rx={10} fill="#F7F1E4" stroke={INK} strokeWidth={7} />
    <path d="M0 1132 H1080" stroke="#FFFFFF" strokeWidth={5} opacity={0.7} />
    {/* floor tiles */}
    <rect x={0} y={1440} width={SW} height={520} fill="#E8C6A0" />
    {Array.from({ length: 10 }, (_, k) => <path key={k} d={`M${k * 120} 1440 V1960`} stroke="#C9A27A" strokeWidth={4} />)}
    {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M0 ${1500 + k * 90} H${SW}`} stroke="#C9A27A" strokeWidth={4} />)}
    <rect x={0} y={1434} width={SW} height={14} fill={INK} opacity={0.5} />
    <Glow id={`${id}-warm`} x={540} y={700} r={800} c="#FFB27A" o={0.18} />
  </g>
)

// ---------------------------------------------------------------- BOXING ARENA (step three)
export const Arena: React.FC<{ id: string; t: number; flash?: number }> = ({ id, t, flash = 0 }) => (
  <g>
    <Grad id={`${id}-bg`} top="#0E0F2C" mid="#1C1F52" bottom="#2B2060" />
    {/* crowd silhouettes with camera flashes */}
    {Array.from({ length: 3 }, (_, r) => Array.from({ length: 16 }, (_, c) => {
      const cx = c * 72 + (r % 2) * 36, cy = 640 + r * 70 + Math.sin(t / 5 + c + r) * (r === 2 ? 4 : 2)
      return <g key={`${r}${c}`}><circle cx={cx} cy={cy - 40} r={22} fill={['#2E2A6A', '#3A3480', '#252360'][r]} /><rect x={cx - 30} y={cy - 22} width={60} height={70} rx={26} fill={['#2E2A6A', '#3A3480', '#252360'][r]} /></g>
    }))}
    {Array.from({ length: 6 }, (_, k) => { const on = Math.sin(t / 3 + k * 5.1) > 0.93; return on ? <g key={k}><circle cx={60 + rnd(k, 3) * 960} cy={620 + rnd(k, 4) * 160} r={10} fill="#FFFFFF" /><Glow id={`${id}-fl${k}`} x={60 + rnd(k, 3) * 960} y={620 + rnd(k, 4) * 160} r={70} c="#FFFFFF" o={0.6} /></g> : null })}
    {/* spotlights from the roof */}
    {[200, 540, 880].map((lx, i) => <path key={lx} d={`M${lx} 0 L${lx - 220 + Math.sin(t / 30 + i) * 40} 1500 H${lx + 220 + Math.sin(t / 30 + i) * 40}Z`} fill={[LILAC, '#FFFFFF', CYAN][i]} opacity={0.07} />)}
    {/* big screen */}
    <rect x={290} y={110} width={500} height={250} rx={14} fill="#111" stroke={INK} strokeWidth={8} />
    <rect x={306} y={126} width={468} height={218} rx={8} fill="#1E2A5E" />
    <text x={540} y={210} textAnchor="middle" fill={GOLD} style={BB(70, 6)}>DEBT FIGHT</text>
    <text x={540} y={300} textAnchor="middle" fill="#FFFFFF" style={BB(48, 4)}>HIGHEST RATE FIRST</text>
    {/* ring: posts, ropes, apron, canvas */}
    <path d="M60 1000 H1020 L1080 1420 H0Z" fill="#E8E2F2" stroke={INK} strokeWidth={8} />
    <path d="M60 1000 H1020 L1080 1420 H0Z" fill="#B49CFF" opacity={0.18} />
    <rect x={0} y={1420} width={SW} height={120} fill={CORAL} stroke={INK} strokeWidth={8} />
    <text x={540} y={1505} textAnchor="middle" fill="#FFFFFF" style={BB(64, 12)}>★ RING ★</text>
    {[[40, 840], [1040, 840]].map(([px, py]) => <g key={px}><rect x={px - 16} y={py} width={32} height={600} rx={8} fill={STEEL} stroke={INK} strokeWidth={6} /><rect x={px - 24} y={py - 20} width={48} height={40} rx={10} fill={CORAL} stroke={INK} strokeWidth={5} /></g>)}
    {[900, 960, 1020].map((ry, i) => <path key={ry} d={`M40 ${ry} Q540 ${ry + 18 + Math.sin(t / 14 + i) * 4} 1040 ${ry}`} stroke={[CORAL, '#FFFFFF', BLUE0][i]} strokeWidth={12} fill="none" />)}
    <rect x={0} y={1540} width={SW} height={420} fill="#141433" />
    <Glow id={`${id}-flash`} x={540} y={900} r={900} c="#FFFFFF" o={flash * 0.6} />
  </g>
)
// # front ropes (drawn over the fighters' feet)
export const ArenaFront: React.FC<{ t: number }> = ({ t }) => (
  <g>{[1180, 1260].map((ry, i) => <path key={ry} d={`M0 ${ry} Q540 ${ry + 22 + Math.sin(t / 12 + i) * 4} 1080 ${ry}`} stroke={['#FFFFFF', CORAL][i]} strokeWidth={14} fill="none" opacity={0.92} />)}</g>
)

// ---------------------------------------------------------------- HOME OFFICE, MORNING (step four)
export const OfficeMorning: React.FC<{ id: string; t: number }> = ({ id, t }) => (
  <g>
    <Grad id={`${id}-wall`} top="#FFF1D6" mid="#FFE2B8" bottom="#F7CFA0" h={1460} />
    {/* big window with morning sky + sun rays */}
    <rect x={60} y={180} width={520} height={700} rx={14} fill={INK} />
    <Grad id={`${id}-sky`} top="#7CC4F4" mid="#B8E2FF" bottom="#FFF0C8" x={72} y={192} w={496} h={676} />
    <circle cx={460} cy={320} r={60} fill={SUN} /><Glow id={`${id}-sun`} x={460} y={320} r={300} c={SUN} o={0.55} />
    {[0, 1, 2].map((i) => <ellipse key={i} cx={(150 + i * 170 + t * 0.6) % 560 + 40} cy={300 + i * 90} rx={70} ry={26} fill="#FFFFFF" opacity={0.9} />)}
    {Array.from({ length: 9 }, (_, k) => <rect key={k} x={72 + k * 56} y={700 - rnd(k, 4) * 160} width={52} height={170 + rnd(k, 4) * 160} fill={['#9FC0E8', '#B9D2F0', '#8EB0DC'][k % 3]} />)}
    <path d="M320 192 V868 M72 530 H568" stroke={INK} strokeWidth={12} />
    <path d="M568 220 L1080 520 V1100 L568 868Z" fill="#FFF6C8" opacity={0.25} />
    {/* shelf with plants, books, trophy */}
    <rect x={640} y={470} width={420} height={22} rx={6} fill={WOOD} stroke={INK} strokeWidth={6} />
    {[[660, CORAL], [700, BLUE0], [736, GOLD], [774, MINT2]].map(([bx, c], i) => <rect key={i} x={bx as number} y={470 - 100 - (i % 2) * 14} width={32} height={100 + (i % 2) * 14} rx={4} fill={c as string} stroke={INK} strokeWidth={4} />)}
    <g transform="translate(900 470)"><path d="M-30 0 l6 -60 h48 l6 60z" fill={PEACH2} stroke={INK} strokeWidth={4} /><path d="M0 -60 q-40 -70 -10 -120 M0 -60 q30 -80 60 -90 M0 -60 q0 -60 10 -130" stroke={MINT2} strokeWidth={12} fill="none" strokeLinecap="round" /></g>
    {/* hanging plant */}
    <g transform={`rotate(${Math.sin(t / 30) * 2} 1000 0)`}><path d="M1000 0 V160" stroke={INK} strokeWidth={4} /><path d="M960 160 h80 l-10 50 h-60z" fill={CORAL} stroke={INK} strokeWidth={5} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${975 + i * 16} 200 q${-10 + i * 6} 80 ${-20 + i * 10} 160`} stroke={MINT2} strokeWidth={9} fill="none" strokeLinecap="round" />)}</g>
    {/* floor */}
    <rect x={0} y={1440} width={SW} height={520} fill={WOODL} />
    {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M0 ${1470 + k * 56} H${SW}`} stroke={WOOD} strokeWidth={4} />)}
    <rect x={0} y={1434} width={SW} height={14} fill={INK} opacity={0.5} />
    <ellipse cx={540} cy={1560} rx={460} ry={80} fill={MINT} stroke={INK} strokeWidth={6} />
    <ellipse cx={540} cy={1560} rx={390} ry={56} fill="none" stroke="#FFFFFF" strokeWidth={5} strokeDasharray="16 12" />
  </g>
)

// ---------------------------------------------------------------- THEATRE STAGE (s18 "most important part")
export const Stage: React.FC<{ id: string; t: number; open: number }> = ({ id, t, open }) => (
  <g>
    <Grad id={`${id}-bg`} top="#120E2A" bottom="#2A1440" />
    <path d="M540 -40 L260 1460 H820Z" fill="#FFF3C2" opacity={0.15 + 0.1 * open} />
    <Glow id={`${id}-spot`} x={540} y={1360} r={380} c="#FFF3C2" o={0.55 * open} />
    {/* stage floor */}
    <path d="M0 1340 H1080 V1960 H0Z" fill="#6A3A2A" />
    {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M${k * 100 - 40} 1340 L${k * 140 - 280} 1960`} stroke="#4E2A1E" strokeWidth={5} />)}
    <rect x={0} y={1330} width={SW} height={20} fill={GOLD2} stroke={INK} strokeWidth={5} />
    <ellipse cx={540} cy={1440} rx={300} ry={50} fill="#FFF3C2" opacity={0.3 * open} />
    {/* curtains opening */}
    {[-1, 1].map((d) => <g key={d} transform={`translate(${d * open * 360} 0)`}>
      <path d={d < 0 ? 'M-20 0 H560 Q520 700 560 1340 H-20Z' : 'M520 0 H1100 V1340 H520 Q560 700 520 0Z'} fill="#B0243A" stroke={INK} strokeWidth={8} />
      {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${d < 0 ? 40 + k * 90 : 580 + k * 90} 0 Q${(d < 0 ? 40 + k * 90 : 580 + k * 90) + Math.sin(t / 20 + k) * 8} 700 ${d < 0 ? 40 + k * 90 : 580 + k * 90} 1340`} stroke="#7E1428" strokeWidth={14} fill="none" />)}
    </g>)}
    {/* valance */}
    <path d="M-20 0 H1100 V150 Q1000 210 900 150 Q800 210 700 150 Q600 210 540 150 Q460 210 380 150 Q280 210 180 150 Q80 210 -20 150Z" fill="#8E1A2E" stroke={INK} strokeWidth={8} />
    <path d="M-20 120 H1100" stroke={GOLD} strokeWidth={10} />
    <Sparkles x={200} y={300} w={680} h={900} t={t} n={10} c="#FFF3C2" o={0.6 * open} seed={5} />
  </g>
)

// ---------------------------------------------------------------- RACE TRACK at sunset (s19): two lanes seen from the side
export const Track: React.FC<{ id: string; t: number }> = ({ id, t }) => (
  <g>
    <Grad id={`${id}-sky`} top="#5A4AA0" mid="#E58AA0" bottom="#FFC98A" h={900} />
    <circle cx={820} cy={720} r={110} fill="#FFE3A0" /><Glow id={`${id}-sun`} x={820} y={720} r={360} c="#FFD38A" o={0.5} />
    {[0, 1, 2].map((i) => <ellipse key={i} cx={(160 + i * 340 + t * 0.4) % 1200 - 60} cy={200 + i * 120} rx={110} ry={30} fill="#FFFFFF" opacity={0.5} />)}
    {/* stands with crowd */}
    <path d="M0 660 H1080 V900 H0Z" fill="#3A3070" />
    {Array.from({ length: 3 }, (_, r) => Array.from({ length: 22 }, (_, c) => <circle key={`${r}${c}`} cx={c * 50 + (r % 2) * 25} cy={700 + r * 60 + Math.sin(t / 6 + c) * 2} r={16} fill={[CORAL, GOLD, SKY, MINT, LILAC][(r * 7 + c) % 5]} opacity={0.75} />))}
    <rect x={0} y={890} width={SW} height={20} fill={INK} />
    {/* grass */}
    <rect x={0} y={900} width={SW} height={1060} fill="#5FBF6A" />
    {Array.from({ length: 30 }, (_, k) => <path key={k} d={`M${rnd(k, 3) * SW} ${920 + rnd(k, 4) * 1000} l6 -18 l6 18`} stroke="#3E9A4A" strokeWidth={4} fill="none" />)}
    {/* two lanes */}
    <rect x={0} y={950} width={SW} height={220} fill="#D9664A" stroke={INK} strokeWidth={6} />
    <rect x={0} y={1230} width={SW} height={220} fill="#D9664A" stroke={INK} strokeWidth={6} />
    {[1060, 1340].map((ly) => <path key={ly} d={`M0 ${ly} H${SW}`} stroke="#FFFFFF" strokeWidth={6} strokeDasharray="40 30" opacity={0.7} />)}
  </g>
)

// ---------------------------------------------------------------- SUNNY LIVING ROOM (the ending)
export const LivingSun: React.FC<{ id: string; t: number }> = ({ id, t }) => (
  <g>
    <Grad id={`${id}-wall`} top="#FFE9D2" mid="#FFD9BC" bottom="#F9C8A4" h={1460} />
    {Array.from({ length: 12 }, (_, k) => <rect key={k} x={k * 96 + 20} y={0} width={40} height={1460} fill="#FFFFFF" opacity={0.12} />)}
    {/* tall window with garden + sun */}
    <rect x={560} y={160} width={460} height={820} rx={16} fill={INK} />
    <Grad id={`${id}-sky`} top="#6EC0F6" bottom="#CFEFFF" x={572} y={172} w={436} h={796} />
    <circle cx={920} cy={300} r={64} fill={SUN} /><Glow id={`${id}-sun`} x={920} y={300} r={320} c={SUN} o={0.6} />
    {[0, 1].map((i) => <ellipse key={i} cx={(640 + i * 220 + t * 0.5) % 480 + 560} cy={420 + i * 80} rx={70} ry={24} fill="#FFFFFF" opacity={0.95} />)}
    <path d="M572 760 Q700 700 820 760 T1008 740 V968 H572Z" fill={MINT2} />
    {[620, 760, 900].map((tx, i) => <g key={tx}><rect x={tx - 8} y={700 - i * 20} width={16} height={80} fill={WOOD2} /><circle cx={tx} cy={680 - i * 20} r={50 + i * 6} fill={['#3FAA5E', '#56C070', '#3FAA5E'][i]} stroke={INK} strokeWidth={4} /></g>)}
    <path d="M790 172 V968 M572 560 H1008" stroke={INK} strokeWidth={12} />
    <path d="M572 968 L300 1460 H900 L1008 968Z" fill="#FFF6C8" opacity={0.28} />
    {/* sofa (left) */}
    <rect x={-20} y={1040} width={520} height={200} rx={40} fill={BLUE0} stroke={INK} strokeWidth={8} />
    <rect x={-20} y={1200} width={540} height={170} rx={30} fill={BLUE1} stroke={INK} strokeWidth={8} />
    {[70, 280].map((px) => <rect key={px} x={px} y={1150} width={190} height={90} rx={26} fill={SKY2} stroke={INK} strokeWidth={6} />)}
    <rect x={360} y={1080} width={110} height={110} rx={20} fill={SUN2} stroke={INK} strokeWidth={6} transform="rotate(10 415 1135)" />
    {[20, 470].map((lx) => <rect key={lx} x={lx} y={1370} width={22} height={70} fill={WOOD2} stroke={INK} strokeWidth={4} />)}
    {/* frames on the wall above the sofa */}
    {[[100, 560, PEACH2], [290, 520, MINT], [430, 620, SKY]].map(([fx, fy, c], i) => <g key={i}><rect x={(fx as number) - 70} y={(fy as number) - 90} width={140} height={180} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><rect x={(fx as number) - 54} y={(fy as number) - 74} width={108} height={148} fill={c as string} /></g>)}
    {/* floor + rug */}
    <rect x={0} y={1440} width={SW} height={520} fill="#D9A878" />
    {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M0 ${1470 + k * 56} H${SW}`} stroke="#B98858" strokeWidth={4} />)}
    <rect x={0} y={1434} width={SW} height={14} fill={INK} opacity={0.45} />
    <ellipse cx={600} cy={1560} rx={460} ry={84} fill={PEACH} stroke={INK} strokeWidth={6} />
    <ellipse cx={600} cy={1560} rx={380} ry={60} fill="none" stroke={CORAL} strokeWidth={6} strokeDasharray="20 12" />
    <Glow id={`${id}-warm`} x={800} y={700} r={900} c="#FFF2C8" o={0.25} />
  </g>
)
// # low wooden side table (top at y 1250)
export const SideTable: React.FC<{ x: number; w?: number }> = ({ x, w = 360 }) => (
  <g>
    <ellipse cx={x} cy={1444} rx={w / 2 + 20} ry={16} fill="#000" opacity={0.22} />
    {[-w / 2 + 24, w / 2 - 40].map((lx) => <rect key={lx} x={x + lx} y={1262} width={16} height={180} rx={6} fill={WOOD2} stroke={INK} strokeWidth={5} />)}
    <rect x={x - w / 2} y={1236} width={w} height={32} rx={12} fill={WOOD} stroke={INK} strokeWidth={7} />
    <path d={`M${x - w / 2 + 16} 1246 H${x + w / 2 - 16}`} stroke={WOODL} strokeWidth={5} />
  </g>
)
