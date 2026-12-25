// ============================================================
// BITCOIN PIZZA — TRUE STORY STYLE (2026-11-22, v5)
// Owner rejected the 3D toy-diorama version. This is our TRUE STORY style:
// the real person BIG and close in bold outlines (like the Buffett-1965 test
// still), tight rich period sets behind him, dramatic motivated light, one hero
// drawing per line, cuts on the words. Owner bar: "rich and detailed beautiful
// scenes, no piles up, nothing covering anything, synced with voiceover".
// Completely new art: nothing from pizzafilm/ (3D) or storypizza/ is reused.
// Test frames: npx remotion still art/index.tsx PizzaTrue out.png --props='{"shot":"den"}'
// ============================================================
import React from 'react'
import { SW, SH, LightPool, Grade, Soft } from '../story/kit'

// ------------------------------------------------------------ line + palette
const INK = '#16110F'                         // # bold outline colour (the Buffett still's black line)
const O = { stroke: INK, strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const }
const T = { stroke: INK, strokeWidth: 4, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const } // # thin line for small features
const P = {
  skin: '#F4C7A1', skinS: '#E0A47E', skinD: '#C98A66', blush: '#F08C78',
  hair: '#3A2418', hairH: '#5E3C28',
  hood: '#4E6B4A', hoodS: '#3C5639', hoodH: '#6A8A62', tee: '#E8E2D2',
  wood: '#7A4A2E', woodD: '#5A3420', woodL: '#9A6238',
  beige: '#E6DCC2', beigeS: '#C8BB9C', beigeD: '#A89A7A',
  crt: '#8CFFC4', crtBg: '#0F3A2C',
}

// ------------------------------------------------------------ shared texture helpers (rich surfaces, never flat)
// # vertical wood panelling with grain lines
const Panels: React.FC<{ x: number; y: number; w: number; h: number; c?: string; d?: string; n?: number }> = ({ x, y, w, h, c = '#4A2E20', d = '#3A2218', n = 6 }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill={c} />
    {Array.from({ length: n }, (_, k) => {
      const px = x + (k * w) / n
      return <g key={k}>
        <rect x={px + 10} y={y + 14} width={w / n - 20} height={h - 28} rx={6} fill={d} opacity={0.55} />
        {[0.2, 0.45, 0.7].map((t) => <path key={t} d={`M${px + 24} ${y + h * t} q${w / n / 3} 18 ${w / n - 48} 0`} stroke="#2A160E" strokeWidth={2} fill="none" opacity={0.35} />)}
      </g>
    })}
  </g>
)
// # film grain + vignette on top of every frame
const Film: React.FC<{ id: string; tint?: string }> = ({ id, tint = '#FFB86B' }) => (
  <g pointerEvents="none">
    <defs><filter id={`${id}-gr`}><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={4} /><feColorMatrix type="saturate" values="0" /></filter></defs>
    <Grade id={id} tint={tint} tintO={0.1} vig={0.6} />
    <rect width={SW} height={SH} filter={`url(#${id}-gr)`} opacity={0.06} style={{ mixBlendMode: 'overlay' }} />
  </g>
)

// ============================================================ LASZLO — big, bold, three-quarter view
// # drawn around his chin at (0,0); head ~520 px tall at s=1. Glasses, dark wavy hair, olive hoodie over a tee.
// # Face moods for the story beats. Nothing ever covers his face.
export type LMood = 'focus' | 'hopeful' | 'sad' | 'grin' | 'wow' | 'smile'
const Brows: React.FC<{ m: LMood }> = ({ m }) => {
  const L = m === 'sad' ? 'M-150 -300 Q-100 -330 -40 -312' : m === 'wow' ? 'M-150 -340 Q-95 -372 -40 -346' : m === 'focus' ? 'M-150 -306 Q-95 -318 -40 -300' : 'M-150 -318 Q-95 -346 -40 -322'
  const R = m === 'sad' ? 'M40 -312 Q100 -330 150 -300' : m === 'wow' ? 'M40 -346 Q95 -372 150 -340' : m === 'focus' ? 'M40 -300 Q95 -318 150 -306' : 'M40 -322 Q95 -346 150 -318'
  return <g fill="none" stroke={P.hair} strokeWidth={18} strokeLinecap="round"><path d={L} /><path d={R} /></g>
}
const Eyes: React.FC<{ m: LMood; look?: number }> = ({ m, look = 0 }) => m === 'grin'
  ? <g fill="none" {...O}><path d="M-140 -250 Q-95 -290 -50 -250" /><path d="M50 -250 Q95 -290 140 -250" /></g>
  : <g>
      {[-95, 95].map((cx) => <g key={cx}>
        <ellipse cx={cx} cy={-250} rx={42} ry={m === 'wow' ? 50 : m === 'focus' ? 34 : 44} fill="#FFFFFF" {...T} />
        <circle cx={cx + 10 + look * 14} cy={-246} r={20} fill="#3A2A20" /><circle cx={cx + 16 + look * 14} cy={-254} r={7} fill="#FFFFFF" />
        {m === 'sad' && <path d={`M${cx - 44} -268 Q${cx} -252 ${cx + 44} -268 L${cx + 44} -296 L${cx - 44} -296 Z`} fill={P.skin} />}
      </g>)}
    </g>
const Mouth: React.FC<{ m: LMood }> = ({ m }) => {
  if (m === 'grin') return <g><path d="M-80 -110 Q0 -20 80 -110 Q0 -84 -80 -110 Z" fill="#7A2A22" {...T} /><path d="M-62 -102 Q0 -86 62 -102 L58 -92 Q0 -78 -58 -92 Z" fill="#FFFFFF" /></g>
  if (m === 'wow') return <ellipse cx={0} cy={-96} rx={30} ry={38} fill="#7A2A22" {...T} />
  if (m === 'sad') return <path d="M-50 -88 Q0 -116 50 -88" fill="none" {...T} strokeWidth={6} />
  if (m === 'focus') return <path d="M-36 -100 L40 -102" fill="none" {...T} strokeWidth={6} />
  return <path d="M-60 -108 Q0 -70 60 -108" fill="none" {...T} strokeWidth={6} />
}
export type Look = { skin: [string, string, string]; hair: [string, string]; top: [string, string, string]; glasses?: boolean; cap?: [string, string]; beard?: boolean; collar?: boolean }
export const LASZLO: Look = { skin: [P.skin, P.skinS, P.skinD], hair: [P.hair, P.hairH], top: [P.hood, P.hoodS, P.hoodH], glasses: true }
export const DRIVER: Look = { skin: ['#C98E64', '#A8704A', '#8A5634'], hair: ['#1E1612', '#3A2A20'], top: ['#D9473A', '#A8352A', '#E8685A'], cap: ['#D9473A', '#A8352A'], beard: true, collar: true }
export const TEEN: Look = { skin: ['#E8B892', '#C99470', '#A87650'], hair: ['#1E1612', '#3A2A20'], top: ['#F2B23A', '#C88A1A', '#FFD06A'] }
export const LaszloHead: React.FC<{ m: LMood; glow?: string; look?: number; lk?: Look }> = ({ m, glow, look, lk = LASZLO }) => (
  <g>
    {/* # neck */}
    <path d="M-62 -40 L-58 60 L58 60 L62 -40 Z" fill={lk.skin[1]} {...O} />
    {/* # back hair mass */}
    {!lk.cap && <path d="M-240 -260 Q-260 -470 -40 -510 Q200 -530 250 -330 Q262 -250 236 -190 L-236 -190 Z" fill={lk.hair[0]} {...O} />}
    {/* # face: broad cartoon head with soft jaw */}
    <path d="M-200 -300 Q-206 -460 0 -466 Q206 -460 204 -300 Q206 -160 160 -80 Q100 -10 0 -6 Q-100 -10 -160 -80 Q-206 -160 -200 -300 Z" fill={lk.skin[0]} {...O} />
    <path d="M-200 -300 Q-206 -160 -160 -80 Q-100 -10 0 -6 Q-90 -40 -130 -120 Q-170 -210 -166 -330 Z" fill={lk.skin[1]} opacity={0.5} />
    {/* # ears */}
    {[-1, 1].map((sd) => <g key={sd}><path d={`M${sd * 196} -300 Q${sd * 250} -310 ${sd * 248} -250 Q${sd * 244} -196 ${sd * 192} -200`} fill={lk.skin[0]} {...O} /><path d={`M${sd * 206} -280 Q${sd * 228} -262 ${sd * 210} -232`} fill="none" {...T} /></g>)}
    {/* # wavy fringe on top (never over the eyes) */}
    {!lk.cap && <path d="M-214 -330 Q-226 -470 -40 -490 Q170 -506 218 -360 Q180 -410 120 -392 Q130 -440 60 -430 Q30 -380 -30 -404 Q-60 -368 -120 -392 Q-150 -350 -214 -330 Z" fill={lk.hair[0]} {...O} />}
    {!lk.cap && <path d="M-120 -470 Q0 -500 120 -470 M-160 -430 Q-120 -456 -70 -460" stroke={lk.hair[1]} strokeWidth={10} fill="none" strokeLinecap="round" />}
    {lk.cap && <g><path d="M-214 -330 Q-220 -500 0 -510 Q220 -500 214 -330 Z" fill={lk.cap[0]} {...O} /><path d="M-214 -330 Q0 -370 214 -330" fill="none" {...O} />
      <path d="M120 -350 Q260 -366 310 -320 Q250 -296 120 -318 Z" fill={lk.cap[1]} {...O} /><circle cx={0} cy={-504} r={14} fill={lk.cap[1]} {...T} /></g>}
    <Brows m={m} />
    <Eyes m={m} look={look} />
    {/* # nose (soft, no heavy outline) + blush */}
    <path d="M0 -230 Q-26 -170 -6 -150 Q14 -142 30 -156" fill="none" stroke={lk.skin[2]} strokeWidth={9} strokeLinecap="round" />
    {lk.beard && <path d="M-170 -120 Q-120 10 0 14 Q120 10 170 -120 Q130 -40 60 -60 Q0 -40 -60 -60 Q-130 -40 -170 -120 Z" fill={lk.hair[0]} {...T} />}
    <ellipse cx={-130} cy={-160} rx={38} ry={22} fill={P.blush} opacity={0.4} /><ellipse cx={130} cy={-160} rx={38} ry={22} fill={P.blush} opacity={0.4} />
    <Mouth m={m} />
    {/* # glasses: thick dark frames */}
    {lk.glasses && <g fill="none" stroke="#221A16" strokeWidth={12}><rect x={-160} y={-312} width={130} height={110} rx={28} /><rect x={30} y={-312} width={130} height={110} rx={28} /><path d="M-30 -262 L30 -262 M-160 -262 L-200 -276 M160 -262 L200 -276" /></g>}
    {lk.glasses && <path d="M-138 -296 L-112 -296 M52 -296 L78 -296" stroke="#FFFFFF" strokeWidth={8} opacity={0.6} strokeLinecap="round" />}
    {/* # coloured rim light from the scene's key light (screen, lamp, porch bulb) */}
    {glow && <path d="M200 -380 Q228 -280 196 -150 Q170 -90 120 -50" stroke={glow} strokeWidth={10} fill="none" opacity={0.7} strokeLinecap="round" />}
    {glow && lk.glasses && <path d="M36 -306 L150 -306 L150 -296" stroke={glow} strokeWidth={6} fill="none" opacity={0.6} />}
  </g>
)
// # shoulders + hoodie (bust); arms are drawn by each shot so hands never cover the face
export const LaszloBust: React.FC<{ m: LMood; glow?: string; look?: number; lk?: Look }> = ({ m, glow, look, lk = LASZLO }) => (
  <g>
    <path d="M-350 1000 L-336 300 Q-330 120 -150 60 Q0 20 150 60 Q330 120 336 300 L350 1000 Z" fill={lk.top[0]} {...O} />
    <path d="M-350 1000 L-336 300 Q-330 120 -150 60 Q-210 220 -206 1000 Z" fill={lk.top[1]} />
    <path d="M350 1000 L336 300 Q330 120 150 60 Q230 200 246 1000 Z" fill={lk.top[2]} opacity={0.5} />
    {lk.collar
      ? <g><path d="M-120 60 L0 170 L120 60 L60 50 L0 120 L-60 50 Z" fill="#F4E6D0" {...O} /><path d="M0 170 L0 330" stroke={lk.top[1]} strokeWidth={8} /></g>
      : <g><path d="M-150 64 Q0 140 150 64 Q90 36 0 40 Q-90 36 -150 64 Z" fill={lk.top[1]} {...O} />
          <path d="M-60 90 L-50 110 L50 110 L60 90 Q0 120 -60 90 Z" fill={P.tee} {...T} />
          <path d="M-36 120 L-44 250 M36 120 L44 250" stroke="#EDE6D4" strokeWidth={10} strokeLinecap="round" />
          <circle cx={-44} cy={256} r={9} fill="#EDE6D4" {...T} /><circle cx={44} cy={256} r={9} fill="#EDE6D4" {...T} /></g>}
    <LaszloHead m={m} glow={glow} look={look} lk={lk} />
  </g>
)
// # a big cartoon hand (back of hand toward camera), rotated as needed
const BigHand: React.FC<{ x: number; y: number; r?: number; s?: number; sleeve?: string; flip?: boolean; skin?: string }> = ({ x, y, r = 0, s = 1, sleeve = P.hood, flip, skin = P.skin }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-130 -60 L-40 -54 L-40 54 L-130 60 Z" fill={sleeve} {...O} />
    <path d="M-44 -50 Q20 -62 60 -48 L112 -40 Q130 -32 112 -22 L70 -24 L118 -10 Q134 0 116 10 L70 6 L110 22 Q122 34 104 40 L62 32 Q66 52 40 56 Q-10 62 -44 50 Z" fill={skin} {...O} />
    <path d="M-20 -50 Q-4 -86 30 -82 Q44 -74 26 -52" fill={skin} {...O} />
  </g>
)

// ============================================================ SHOT: the night den — Laszlo at his CRT, big and close
const MonitorSide: React.FC<{ x: number; y: number; screen: React.ReactNode }> = ({ x, y, screen }) => (
  // # a chunky beige CRT turned three-quarter toward Laszlo; the glowing screen faces left, toward him
  <g transform={`translate(${x} ${y})`}>
    <path d="M60 -300 L330 -260 L330 160 L60 220 Z" fill={P.beigeS} {...O} />
    <path d="M-220 -330 L60 -300 L60 220 L-220 250 Z" fill={P.beige} {...O} />
    <path d="M-196 -290 L36 -270 L36 186 L-196 206 Z" fill="#2A2A24" {...O} />
    <clipPath id="crt-clip"><path d="M-180 -270 L20 -252 L20 168 L-180 186 Z" /></clipPath>
    <g clipPath="url(#crt-clip)"><rect x={-200} y={-290} width={240} height={500} fill={P.crtBg} />{screen}</g>
    <path d="M-176 -262 Q-80 -270 10 -246 L10 -200 Q-80 -226 -176 -214 Z" fill="#FFFFFF" opacity={0.08} />
    <path d="M-120 250 L-60 330 L120 330 L120 230" fill={P.beigeS} {...O} />
    <circle cx={-170} cy={228} r={9} fill="#7DFFB8" />
  </g>
)
const DenBack: React.FC<{ sky?: 'night' | 'morning' | 'evening' }> = ({ sky = 'night' }) => {
  const SK: Record<string, [string, string]> = { night: ['#1C2456', '#5A4A86'], morning: ['#8CCEF2', '#FFE6B4'], evening: ['#4A3A7A', '#F2906A'] }
  return (
    <g>
      <defs><linearGradient id="den-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={SK[sky][0]} /><stop offset="100%" stopColor={SK[sky][1]} /></linearGradient></defs>
      {/* # warm wallpaper with a small leaf pattern */}
      <rect width={SW} height={SH} fill="#7A4A3A" />
      {Array.from({ length: 12 * 22 }, (_, k) => { const cx = (k % 12) * 96 + ((Math.floor(k / 12) % 2) * 48), cy = Math.floor(k / 12) * 96
        return <path key={k} d={`M${cx} ${cy} q10 -16 0 -32 q-10 16 0 32`} fill="#8A5A48" /> })}
      {/* # window: Florida night street, palm, moon, a neighbour's lit window */}
      <rect x={560} y={170} width={460} height={560} fill="url(#den-sky)" {...O} />
      {sky === 'night' ? <g><circle cx={900} cy={280} r={44} fill="#FFF3D0" {...T} /><LightPool id="den-moon" x={900} y={280} rx={130} ry={130} color="#FFF3D0" o={0.3} /></g>
        : <g><circle cx={900} cy={sky === 'morning' ? 290 : 560} r={54} fill="#FFE07A" {...T} /><LightPool id="den-sun" x={900} y={sky === 'morning' ? 290 : 560} rx={180} ry={180} color="#FFF0B0" o={0.45} /></g>}
      <path d="M560 600 L640 560 L720 580 L800 540 L900 570 L1020 540 L1020 730 L560 730 Z" fill={sky === 'night' ? '#1A1636' : '#5A6A8A'} />
      <rect x={640} y={610} width={30} height={30} fill="#FFC86A" opacity={sky === 'night' ? 1 : 0.3} />
      <path d="M720 730 Q726 520 760 400" stroke={sky === 'night' ? '#120F24' : '#2E5A34'} strokeWidth={16} fill="none" />
      {[-70, -30, 10, 50, 90, 130].map((a) => <path key={a} d={`M760 400 q${Math.cos((a * Math.PI) / 180) * 80} ${-30 + Math.abs(a - 30) * 0.7} ${Math.cos((a * Math.PI) / 180) * 150} 40`} stroke={sky === 'night' ? '#120F24' : '#2E5A34'} strokeWidth={13} fill="none" strokeLinecap="round" />)}
      <path d="M790 170 L790 730 M560 450 L1020 450" stroke="#E8DAC0" strokeWidth={14} />
      <rect x={540} y={724} width={500} height={30} fill="#D8C8A8" {...O} />
      {/* # curtain */}
      <path d="M500 140 L600 140 Q580 420 610 770 L500 770 Z" fill="#B0403A" {...O} />
      <path d="M530 150 L540 760 M570 150 L578 760" stroke="#8A2E28" strokeWidth={8} />
      {/* # shelf with books + a modem, a rocket poster, a wall calendar MAY 2010 */}
      <rect x={30} y={300} width={300} height={22} fill={P.woodL} {...O} />
      {[[44, 196, 34, '#D9573F'], [80, 210, 28, '#4A7AB0'], [110, 186, 40, '#E8B84A'], [152, 214, 26, '#6A9A5A'], [180, 200, 34, '#9A6AB8']].map(([bx, by, bw, bc], k) =>
        <rect key={k} x={bx as number} y={by as number} width={bw as number} height={300 - (by as number)} fill={bc as string} {...T} />)}
      <rect x={232} y={262} width={86} height={38} rx={6} fill="#2A2A2E" {...T} /><circle cx={252} cy={281} r={5} fill="#7DFFB8" /><circle cx={270} cy={281} r={5} fill="#FFB04A" />
      <g transform="rotate(-3 180 520)"><rect x={60} y={400} width={230} height={300} fill="#EEE0C0" {...O} /><rect x={80} y={420} width={190} height={220} fill="#22305A" />
        <path d="M175 450 L192 540 L184 610 L166 610 L158 540 Z" fill="#EDEDED" {...T} /><path d="M166 610 L175 640 L184 610 Z" fill="#FFB04A" /></g>
      <g transform="rotate(2 400 300)"><rect x={350} y={200} width={150} height={180} fill="#FFF6E6" {...O} /><rect x={350} y={200} width={150} height={44} fill="#D9473A" {...O} />
        <text x={425} y={232} fontSize={30} fontWeight={900} fontFamily="Bebas Neue, Arial Black" textAnchor="middle" fill="#FFFFFF">MAY</text>
        <text x={425} y={320} fontSize={64} fontWeight={900} fontFamily="Bebas Neue, Arial Black" textAnchor="middle" fill={INK}>2010</text></g>
    </g>
  )
}
// # the forum page on the CRT: the offer, then "10,000 BTC" and a pizza drawing
const Forum: React.FC<{ post?: number; amt?: number; pz?: number; replies?: number }> = ({ post = 1, amt = 1, pz = 1, replies = -1 }) => (
  <g transform="translate(-180 -250) scale(0.5 0.42)">
    <rect x={0} y={0} width={400} height={1000} fill={P.crtBg} />
    <rect x={10} y={20} width={380} height={50} fill="#3FAE80" />
    {post > 0 && <g opacity={post}>
      <rect x={14} y={100} width={372} height={700} rx={12} fill="#1E5A44" stroke={P.crt} strokeWidth={5} />
      <circle cx={70} cy={180} r={40} fill="#3FAE80" /><rect x={130} y={150} width={200} height={20} rx={8} fill={P.crt} /><rect x={130} y={190} width={140} height={16} rx={8} fill={P.crt} opacity={0.5} />
      {amt > 0 && <text x={200} y={400} fontSize={70} fontWeight={900} fontFamily="Courier New, monospace" textAnchor="middle" fill={P.crt} opacity={amt}>10,000</text>}
      {amt > 0 && <text x={200} y={480} fontSize={70} fontWeight={900} fontFamily="Courier New, monospace" textAnchor="middle" fill={P.crt} opacity={amt}>BTC</text>}
      {pz > 0 && <g transform={`translate(200 640) scale(${pz})`}><path d="M0 -100 L80 70 Q0 100 -80 70 Z" fill="#F2B24A" stroke={P.crt} strokeWidth={6} />{[[-20, 0], [24, 30], [-30, 50], [8, -36]].map(([px, py], k) => <circle key={k} cx={px} cy={py} r={13} fill="#D9473A" />)}</g>}
      {replies >= 0 && <text x={200} y={760} fontSize={44} fontFamily="Courier New, monospace" textAnchor="middle" fill={P.crt}>{`${replies} replies`}</text>}
    </g>}
  </g>
)
export const DenShot: React.FC<{ m?: LMood; sky?: 'night' | 'morning' | 'evening'; post?: number; amt?: number; pz?: number; replies?: number; typing?: number }> = ({ m = 'focus', sky = 'night', post = 1, amt = 1, pz = 1, replies = -1, typing = 0 }) => (
  <svg width={SW} height={SH} viewBox={`0 0 ${SW} ${SH}`}>
    <DenBack sky={sky} />
    {/* # warm lamp pool (left) and cool screen light (right) */}
    <LightPool id="den-lamp" x={180} y={760} rx={520} ry={460} color="#FFB867" o={0.4} />
    {/* # Laszlo: big, center-left, turned toward the screen; the desk edge stops below his chest */}
    <g transform="translate(330 1330) scale(1.08)"><LaszloBust m={m} glow={sky === 'night' ? P.crt : '#FFE6A8'} look={1} /></g>
    {/* # the desk: thick wooden top with grain, a mug and a sticky note — placed beside, never over, his hands */}
    <rect x={0} y={1480} width={SW} height={70} fill={P.woodL} {...O} /><rect x={0} y={1550} width={SW} height={370} fill={P.wood} {...O} />
    {[1600, 1690, 1790, 1880].map((gy) => <path key={gy} d={`M0 ${gy} Q270 ${gy - 14} 540 ${gy} T1080 ${gy}`} stroke={P.woodD} strokeWidth={4} fill="none" opacity={0.6} />)}
    {/* # the desk's front: two drawers with brass pulls */}
    {[120, 640].map((dx) => <g key={dx}><rect x={dx} y={1590} width={320} height={150} rx={10} fill={P.woodL} {...O} /><rect x={dx + 130} y={1652} width={60} height={16} rx={8} fill="#E8C070" {...T} /></g>)}
    {/* # keyboard on the desk with his hands on it (hands kept apart from the face) */}
    <path d="M150 1450 L600 1450 L636 1500 L118 1500 Z" fill={P.beige} {...O} />
    {Array.from({ length: 3 }, (_, r) => Array.from({ length: 11 }, (_, k) => <rect key={`${r}-${k}`} x={160 + k * 38 + r * 6} y={1456 + r * 13} width={30} height={9} rx={2} fill={P.beigeS} />))}
    <BigHand x={240} y={1450 - typing * 10} r={-8} s={0.85} />
    <BigHand x={540} y={1446 + typing * 10} r={-172} s={0.85} flip />
    {/* # a neat row of floppy disks on the desk's right, a mouse on its pad */}
    {[0, 1, 2].map((k) => <g key={k} transform={`translate(${700 + k * 26} 1394)`}><rect x={0} y={0} width={70} height={86} rx={4} fill={['#2A4A8A', '#C8352B', '#2A2A30'][k]} {...T} /><rect x={14} y={6} width={42} height={24} fill="#C8CCD4" /></g>)}
    <ellipse cx={940} cy={1470} rx={90} ry={22} fill="#2A3A5A" {...T} /><ellipse cx={930} cy={1458} rx={30} ry={18} fill={P.beige} {...T} />
    {/* # the CRT, right of him, its screen facing him — kept fully clear of his face */}
    <MonitorSide x={930} y={1120} screen={<Forum post={post} amt={amt} pz={pz} replies={replies} />} />
    {sky === 'night' && <LightPool id="den-crt" x={720} y={900} rx={420} ry={360} color="#8CFFC4" o={0.22} />}
    {/* # mug with steam at the far left of the desk */}
    <path d="M20 1390 L100 1390 L95 1480 L25 1480 Z" fill="#C8352B" {...O} />
    <path d="M40 1370 q-14 -40 6 -70 q18 -30 4 -60 M74 1370 q14 -36 -4 -66" stroke="#FFFFFF" strokeWidth={8} fill="none" opacity={0.35} strokeLinecap="round" />
    <Film id="den-film" tint={sky === 'morning' ? '#FFE0A0' : '#FF9E5A'} />
  </svg>
)

// ============================================================ SHOT: the porch hand-over, close on the boxes
export const PorchShot: React.FC<{ give?: number }> = ({ give = 0.5 }) => (
  <svg width={SW} height={SH} viewBox={`0 0 ${SW} ${SH}`}>
    <defs><linearGradient id="po-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2E2862" /><stop offset="55%" stopColor="#A24E86" /><stop offset="100%" stopColor="#FFB070" /></linearGradient>
      <linearGradient id="po-hall" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFE2AE" /><stop offset="100%" stopColor="#F0A060" /></linearGradient></defs>
    <rect width={SW} height={SH} fill="url(#po-sky)" />
    {/* # sunset street behind: palms, rooftops, a power line */}
    <path d="M0 980 L120 900 L260 940 L380 880 L520 930 L520 1120 L0 1120 Z" fill="#4A2E5A" />
    {[[140, 1120], [420, 1100]].map(([px, py], k) => <g key={k}><path d={`M${px} ${py} Q${px - 10} ${py - 300} ${px + 30} ${py - 560}`} stroke="#2A1838" strokeWidth={20} fill="none" />
      {[-70, -30, 10, 50, 90, 130].map((a) => <path key={a} d={`M${px + 30} ${py - 560} q${Math.cos((a * Math.PI) / 180) * 120} ${-40 + Math.abs(a - 30)} ${Math.cos((a * Math.PI) / 180) * 220} 60`} stroke="#2A1838" strokeWidth={16} fill="none" strokeLinecap="round" />)}</g>)}
    <path d="M0 360 Q300 420 560 380" stroke="#1A1226" strokeWidth={4} fill="none" />
    {/* # the house front: stucco, door frame, warm hall, porch light with moths */}
    <rect x={520} y={0} width={560} height={1920} fill="#E8B08A" {...O} />
    {Array.from({ length: 40 }, (_, k) => <circle key={k} cx={540 + ((k * 137) % 520)} cy={((k * 211) % 1700) + 60} r={3} fill="#C8906E" opacity={0.6} />)}
    <rect x={600} y={420} width={440} height={1180} fill="#F6EAD6" {...O} />
    <rect x={630} y={450} width={380} height={1150} fill="url(#po-hall)" {...O} />
    <rect x={720} y={560} width={150} height={190} fill="#B0703A" {...T} /><rect x={734} y={574} width={122} height={162} fill="#6A8AB0" />
    <LightPool id="po-hall" x={900} y={700} rx={260} ry={300} color="#FFF4D0" o={0.6} />
    <rect x={560} y={380} width={40} height={64} rx={8} fill="#2A1E1A" {...T} /><rect x={566} y={390} width={28} height={44} rx={6} fill="#FFF1C0" />
    <LightPool id="po-bulb" x={580} y={420} rx={420} ry={420} color="#FFD58A" o={0.5} />
    {[[610, 330], [540, 300], [640, 400]].map(([mx, my], k) => <path key={k} d={`M${mx} ${my} l-8 -6 M${mx} ${my} l8 -6`} stroke={INK} strokeWidth={3} />)}
    {/* # Laszlo in the doorway (right), big, grinning; the driver on the step (left), smiling, facing him */}
    <g transform="translate(820 1150) scale(0.9)"><LaszloBust m="grin" glow="#FFE0A0" look={-1} /></g>
    <g transform="translate(250 1230) scale(-0.86 0.86)"><LaszloBust m="smile" glow="#FFD08A" look={-1} lk={DRIVER} /></g>
    {/* # the driver's arms come in from the left (his red sleeves), holding the two boxes out */}
    {(() => {
      const bx = 520 + give * 60
      return <g>
        <BigHand x={bx - 210} y={1480} r={-6} s={1.0} sleeve="#C8352B" skin={DRIVER.skin[0]} />
        {/* # two stacked pizza boxes with a red stripe, steam rising */}
        {[0, 1].map((k) => <g key={k} transform={`translate(${bx} ${1430 - k * 70})`}>
          <path d="M-230 40 L230 40 L250 100 L-210 100 Z" fill="#D4C3A2" {...O} />
          <path d="M-230 40 L230 40 L200 -10 L-200 -10 Z" fill="#F4EAD6" {...O} />
          <path d="M-90 16 L90 16" stroke="#C8352B" strokeWidth={12} strokeLinecap="round" />
        </g>)}
        <path d={`M${bx - 60} 1340 q-18 -60 8 -110 q22 -40 4 -86 M${bx + 40} 1340 q18 -54 -6 -100`} stroke="#FFFFFF" strokeWidth={10} fill="none" opacity={0.5} strokeLinecap="round" />
        {/* # Laszlo's hands meet the boxes from the right */}
        <BigHand x={bx + 330} y={1500} r={-170} s={1.0} flip />
      </g>
    })()}
    <Soft id="po-fg" blur={16}><path d="M-60 1960 Q-40 1700 120 1680 Q260 1670 300 1840 Q310 1920 280 1960 Z" fill="#2E5434" />{[[40, 1760], [170, 1720], [230, 1830]].map(([fx, fy], k) => <circle key={k} cx={fx} cy={fy} r={36} fill="#EC4A64" />)}</Soft>
    <Film id="po-film" tint="#FF8A5A" />
  </svg>
)

// ============================================================ SHOT: the SHA-256 machine (hero object)
export const MachineShot: React.FC<{ crate?: number; digits?: string; card?: number; zeros?: boolean }> = ({ crate = 1, digits = '4183920', card = 1, zeros = false }) => (
  <svg width={SW} height={SH} viewBox={`0 0 ${SW} ${SH}`}>
    {/* # a workshop wall: pegboard with neatly hung tools, a lamp, cables — tidy, nothing piled */}
    <rect width={SW} height={SH} fill="#2A3A3A" />
    <rect x={0} y={0} width={SW} height={1300} fill="#C8A878" />
    {Array.from({ length: 22 * 26 }, (_, k) => <circle key={k} cx={20 + (k % 22) * 50} cy={20 + Math.floor(k / 22) * 50} r={5} fill="#9A7A50" />)}
    {[[120, 260, 'wrench'], [240, 230, 'screwdriver'], [880, 250, 'pliers'], [980, 230, 'screwdriver']].map(([tx, ty, t], k) => <g key={k} transform={`translate(${tx} ${ty})`}>
      {t === 'wrench' && <path d="M0 0 L0 180 M-20 -10 Q0 -40 20 -10 L10 10 L-10 10 Z" stroke="#7A8A96" strokeWidth={18} fill="#7A8A96" {...{ strokeLinecap: 'round' }} />}
      {t === 'screwdriver' && <g><rect x={-12} y={0} width={24} height={70} rx={8} fill="#D9473A" {...T} /><path d="M0 70 L0 190" stroke="#9AA8B4" strokeWidth={8} /></g>}
      {t === 'pliers' && <path d="M-14 0 L-4 120 M14 0 L4 120 M-4 120 L-20 200 M4 120 L20 200" stroke="#3A5A8A" strokeWidth={14} strokeLinecap="round" />}
    </g>)}
    <rect x={0} y={1300} width={SW} height={620} fill="#3A2A22" {...O} />
    {[1380, 1500, 1640, 1800].map((gy) => <path key={gy} d={`M0 ${gy} Q270 ${gy - 12} 540 ${gy} T1080 ${gy}`} stroke="#2A1C14" strokeWidth={4} fill="none" />)}
    <LightPool id="mc-lamp" x={540} y={500} rx={640} ry={560} color="#FFE0A0" o={0.45} />
    {/* # the crate of payment slips dropping into the brass hopper */}
    <g transform={`translate(540 ${250 + (1 - crate) * -300}) scale(1.18)`}>
      <path d="M-170 -60 L170 -60 L156 110 L-156 110 Z" fill="#B9763F" {...O} />
      <path d="M-170 -60 L170 -60 L160 -20 L-160 -20 Z" fill="#D18D52" {...O} />
      {[-90, 0, 90].map((sx) => <path key={sx} d={`M${sx} -20 L${sx * 0.95} 110`} stroke="#7A4A2C" strokeWidth={6} />)}
      {[-100, -34, 34, 100].map((sx, k) => <g key={sx} transform={`translate(${sx} -86) rotate(${[-8, 4, -3, 7][k]})`}><rect x={-28} y={-38} width={56} height={70} fill="#FBF6E8" {...T} /><path d="M-16 -18 L16 -18 M-16 -4 L12 -4 M-16 10 L14 10" stroke="#9A9280" strokeWidth={4} /></g>)}
    </g>
    <g transform="translate(540 760) scale(1.18) translate(-540 -760)">
    <path d="M330 470 L750 470 L660 620 L420 620 Z" fill="#D9A04A" {...O} />
    <path d="M330 470 L750 470 L736 494 L344 494 Z" fill="#F4C870" />
    {/* # the machine body: steel, rivets, brass nameplate SHA-256, the number counter, gears, the output slot */}
    <rect x={220} y={620} width={640} height={640} rx={30} fill="#9AAEB8" {...O} />
    <rect x={220} y={620} width={90} height={640} rx={20} fill="#7A8E98" />
    {Array.from({ length: 12 }, (_, k) => <circle key={k} cx={270 + k * 50} cy={650} r={7} fill="#D8E4EA" {...T} />)}
    <rect x={380} y={680} width={320} height={70} rx={12} fill="#F4C870" {...O} />
    <text x={540} y={732} fontSize={52} fontWeight={900} fontFamily="Courier New, monospace" textAnchor="middle" fill="#3A2408">SHA-256</text>
    <LightPool id="mc-plate" x={540} y={715} rx={240} ry={70} color="#FFE6A0" o={0.4} />
    <rect x={300} y={790} width={480} height={130} rx={16} fill="#1A2228" {...O} />
    {digits.split('').map((d, k) => <g key={k}><rect x={318 + k * 64} y={804} width={56} height={102} rx={6} fill="#F2EAD4" {...T} />
      <text x={346 + k * 64} y={878} fontSize={64} fontWeight={700} fontFamily="Courier New, monospace" textAnchor="middle" fill={INK}>{d}</text></g>)}
    {[[380, 1040, 70, 10], [540, 1010, 50, 8], [700, 1050, 76, 12]].map(([gx, gy, r, n], k) => <g key={k} transform={`translate(${gx} ${gy}) rotate(${k * 15})`}>
      {Array.from({ length: n }, (_, j) => <rect key={j} x={-r * 0.16} y={-r - 16} width={r * 0.32} height={30} fill="#D9A04A" {...T} transform={`rotate(${(360 / n) * j})`} />)}
      <circle r={r} fill="#D9A04A" {...O} /><circle r={r * 0.4} fill="#A87432" {...T} /></g>)}
    <rect x={360} y={1170} width={360} height={44} rx={10} fill="#1A0E06" {...O} /><rect x={376} y={1182} width={328} height={20} rx={6} fill="#FFB43A" />
    </g>
    {/* # one code card coming out of the slot — a single clean object, nothing piled */}
    {card > 0 && <g transform={`translate(540 ${1380 + card * 120}) rotate(-3)`}>
      <LightPool id="mc-card" x={0} y={0} rx={400} ry={180} color={zeros ? '#FFE6A0' : '#FFFFFF'} o={0.35} />
      <rect x={-330} y={-70} width={660} height={140} rx={18} fill={zeros ? '#FFD45A' : '#F4EEDC'} {...O} />
      <text x={0} y={22} fontSize={66} fontWeight={700} fontFamily="Courier New, monospace" textAnchor="middle" fill={zeros ? '#3A2408' : '#5A4A3A'}>
        {zeros ? <><tspan fill="#B4280E">0000000</tspan>a3f9</> : '8f3a91c7e2b4'}</text>
    </g>}
    <Film id="mc-film" tint="#FFC877" />
  </svg>
)

export const PizzaTrue: React.FC<{ shot: string }> = ({ shot }) =>
  shot === 'porch' ? <PorchShot give={0.5} /> : shot === 'machine' ? <MachineShot card={1} /> : <DenShot m="focus" />
