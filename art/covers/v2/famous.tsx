// ============================================================
// FAMOUS FACES v2.1 (owner 2026-11-15: "make them more recognizable").
// Caricature rule: EXAGGERATE what makes each person different from an average face,
// in our bold-outline cartoon style. Every person has their own head shape, hair,
// eyes, nose, mouth and outfit — nothing generic is shared except the outline style.
//   Buffett — pear-shaped jowly face, HUGE thick black glasses, giant fluffy white brows,
//             thin combed-back white hair + side puffs, bulb nose, big ears, wide grin, suit + red tie
//   Musk    — head WIDER at the jaw than the forehead, thick dark hair swept up/back with a side part,
//             low straight brows, narrow eyes, closed-lip lopsided smirk, black T-shirt, thick neck
//   Jensen  — round face, big SILVER-WHITE hair swept straight back with lift, black rectangular glasses,
//             huge cheek-pushing grin, black leather jacket with collar + shine
//   Zuck    — tall narrow head, straight short CAESAR fringe low on the forehead, big round staring eyes
//             with small irises, tiny flat mouth, long nose, long neck, grey T-shirt
//   Bezos   — tall shiny BALD egg head, heavy brow ridge, crinkled eyes, HUGE open laugh, thick neck,
//             navy puffer vest over a light-blue shirt
//   Altman  — small narrow face, BIG round eyes, messy brown tousled hair with a forward fringe,
//             small polite smile, thin neck, grey hoodie with drawstrings
//   x = centre, y = chin line; s = scale (1 → head ≈ 480 px tall)
// ============================================================
import React from 'react'
import { INK } from './kit'

export type Who = 'buffett' | 'musk' | 'jensen' | 'zuck' | 'bezos' | 'altman'
export type FMood = 'auto' | 'smiling' | 'laugh' | 'smirk' | 'blank' | 'calm' | 'shocked' | 'worried' | 'angry'
type M = Exclude<FMood, 'auto'>

// # head geometry per person: top y, temple / cheek / jaw half-widths, chin y, neck half-width, eye spacing + height
type Geo = { top: number; wt: number; wc: number; wj: number; chin: number; neck: number; ex: number; ey: number; skin: string; shade: string; sig: M }
const G: Record<Who, Geo> = {
  buffett: { top: -462, wt: 138, wc: 176, wj: 156, chin: 14, neck: 70, ex: 70, ey: -232, skin: '#F4C9AA', shade: '#DE9C7E', sig: 'smiling' },
  musk:    { top: -470, wt: 136, wc: 160, wj: 156, chin: 2, neck: 84, ex: 60, ey: -246, skin: '#EFC4A2', shade: '#CF9C7C', sig: 'smirk' },
  jensen:  { top: -430, wt: 152, wc: 168, wj: 118, chin: 6, neck: 64, ex: 62, ey: -236, skin: '#E6B68C', shade: '#C68E64', sig: 'smiling' },
  zuck:    { top: -500, wt: 124, wc: 128, wj: 90, chin: 16, neck: 56, ex: 56, ey: -258, skin: '#F7D6BE', shade: '#DFAE92', sig: 'blank' },
  bezos:   { top: -520, wt: 132, wc: 150, wj: 124, chin: 0, neck: 92, ex: 58, ey: -246, skin: '#EAB994', shade: '#C88E6A', sig: 'laugh' },
  altman:  { top: -430, wt: 124, wc: 124, wj: 72, chin: 8, neck: 50, ex: 56, ey: -232, skin: '#F3CDB0', shade: '#D8A88A', sig: 'calm' },
}

// # smooth head outline through top → temple → cheek → jaw → chin, mirrored
const head = (g: Geo) => {
  const R = `C${g.wt * 0.62} ${g.top} ${g.wt} ${g.top + 50} ${g.wt} -330 ` +
    `C${g.wt} -270 ${g.wc} -250 ${g.wc} -180 ` +
    `C${g.wc} -110 ${g.wj + 6} -70 ${g.wj} -40 ` +
    `C${g.wj * 0.7} ${g.chin - 4} 30 ${g.chin} 0 ${g.chin}`
  const L = `C-30 ${g.chin} ${-g.wj * 0.7} ${g.chin - 4} ${-g.wj} -40 ` +
    `C${-g.wj - 6} -70 ${-g.wc} -110 ${-g.wc} -180 ` +
    `C${-g.wc} -250 ${-g.wt} -270 ${-g.wt} -330 ` +
    `C${-g.wt} ${g.top + 50} ${-g.wt * 0.62} ${g.top} 0 ${g.top} Z`
  return `M0 ${g.top} ${R} ${L}`
}

// ------------------------------------------------------------ outfits
const body = (w = 340) => `M${-w} 380 Q${-w + 10} 90 -130 38 L130 38 Q${w - 10} 90 ${w} 380 Z`
const Outfit: React.FC<{ who: Who }> = ({ who }) => {
  const sw = { stroke: INK, strokeLinejoin: 'round' as const }
  if (who === 'buffett') return <g {...sw}>
    <path d={body()} fill="#1C2742" strokeWidth={10} />
    <path d="M-80 38 L0 180 L80 38 Z" fill="#FFFFFF" strokeWidth={7} />
    <path d="M-22 60 L22 60 L34 240 L0 282 L-34 240 Z" fill="#C4283A" strokeWidth={6} /><path d="M-22 60 L22 60 L13 92 L-13 92 Z" fill="#961A2A" strokeWidth={5} />
    <path d="M-130 38 L-30 240 L-160 160 Z M130 38 L30 240 L160 160 Z" fill="#283660" strokeWidth={7} />
  </g>
  if (who === 'musk') return <g {...sw}>
    <path d={body(360)} fill="#141619" strokeWidth={10} /><path d="M-88 38 Q0 110 88 38" fill="none" stroke="#2C3036" strokeWidth={18} />
    <path d="M-220 200 Q-196 300 -206 380 M220 200 Q196 300 206 380" fill="none" stroke="#2A2E34" strokeWidth={7} />
  </g>
  if (who === 'jensen') return <g {...sw}>
    <path d={body()} fill="#0C0C0E" strokeWidth={10} />
    <path d="M-72 38 Q0 100 72 38 L58 380 L-58 380 Z" fill="#1C1E22" strokeWidth={6} />
    {/* # big leather collar points + lapels */}
    <path d="M-130 30 L-62 92 L-160 250 L-250 120 Z M130 30 L62 92 L160 250 L250 120 Z" fill="#18181B" strokeWidth={8} />
    <path d="M44 120 L44 380" stroke="#9A9EA6" strokeWidth={7} />
    {/* # leather shine */}
    <path d="M-290 190 Q-262 126 -206 114 M270 210 Q250 146 206 132 M-160 320 Q-130 256 -104 244 M150 330 Q170 280 200 270" fill="none" stroke="#5E626C" strokeWidth={9} strokeLinecap="round" />
    <path d="M-300 270 Q-280 206 -248 194 M-210 150 Q-190 130 -170 126" fill="none" stroke="#B0B4BC" strokeWidth={5} strokeLinecap="round" />
  </g>
  if (who === 'zuck') return <g {...sw}>
    <path d={body(320)} fill="#8C929B" strokeWidth={10} /><path d="M-70 38 Q0 96 70 38" fill="none" stroke="#6E747E" strokeWidth={14} />
  </g>
  if (who === 'bezos') return <g {...sw}>
    <path d={body(370)} fill="#9CC4EC" strokeWidth={10} />
    <path d="M-80 38 L-22 128 L-66 150 Z M80 38 L22 128 L66 150 Z" fill="#BCD8F4" strokeWidth={6} />
    <path d="M-370 380 Q-360 90 -156 52 L-74 156 L-62 380 Z" fill="#1C2844" strokeWidth={9} />
    <path d="M370 380 Q360 90 156 52 L74 156 L62 380 Z" fill="#1C2844" strokeWidth={9} />
    {[150, 210, 270, 330].map((y) => <g key={y}><path d={`M-330 ${y + 12} Q-190 ${y - 12} -68 ${y}`} fill="none" stroke="#33426A" strokeWidth={7} /><path d={`M330 ${y + 12} Q190 ${y - 12} 68 ${y}`} fill="none" stroke="#33426A" strokeWidth={7} /></g>)}
  </g>
  return <g {...sw}>
    <path d={body(310)} fill="#7A808A" strokeWidth={10} />
    <path d="M-150 44 Q0 160 150 44 Q120 108 0 118 Q-120 108 -150 44 Z" fill="#5E646E" strokeWidth={7} />
    <path d="M-34 108 L-42 240 M34 108 L42 240" stroke="#ECECF0" strokeWidth={8} strokeLinecap="round" />
  </g>
}

// ------------------------------------------------------------ hair
const Hair: React.FC<{ who: Who }> = ({ who }) => {
  const st = { stroke: INK, strokeWidth: 8, strokeLinejoin: 'round' as const }
  if (who === 'buffett') return <g {...st}>
    {/* # big fluffy white puffs over the ears */}
    <path d="M-150 -270 Q-184 -300 -170 -350 Q-160 -396 -120 -410 Q-110 -370 -124 -340 Q-120 -300 -134 -268 Z" fill="#F6F4EE" />
    <path d="M150 -270 Q184 -300 170 -350 Q160 -396 120 -410 Q110 -370 124 -340 Q120 -300 134 -268 Z" fill="#F6F4EE" />
    {/* # thin white hair combed straight back over a mostly bare top */}
    <path d="M-124 -408 Q-70 -474 0 -478 Q74 -474 124 -408 Q70 -440 0 -442 Q-70 -440 -124 -408 Z" fill="#F6F4EE" />
    <path d="M-90 -436 Q0 -466 90 -436 M-60 -450 Q0 -470 60 -450" fill="none" stroke="#C4C0B6" strokeWidth={4} />
  </g>
  if (who === 'musk') return <g {...st}>
    {/* # thick dark hair, side part, swept up + back with volume */}
    <path d="M-150 -290 Q-176 -470 -60 -530 Q60 -580 156 -500 Q184 -440 150 -290 Q140 -360 110 -388 Q40 -420 -30 -416 Q-36 -440 -70 -444 Q-110 -420 -126 -380 Q-140 -340 -150 -290 Z" fill="#33231A" />
    <path d="M-70 -444 Q-40 -500 40 -530 M-30 -416 Q30 -480 120 -490 M20 -414 Q80 -450 150 -430" fill="none" stroke="#1E140E" strokeWidth={8} strokeLinecap="round" />
    <path d="M0 -500 Q60 -530 110 -510" fill="none" stroke="#6E503A" strokeWidth={7} strokeLinecap="round" />
  </g>
  if (who === 'jensen') return <g {...st}>
    {/* # silver-white hair with lift at the front, swept straight back */}
    <path d="M-158 -250 Q-190 -420 -110 -500 Q-10 -570 110 -520 Q190 -470 162 -250 Q150 -330 120 -372 Q70 -400 40 -388 Q0 -430 -50 -420 Q-110 -400 -132 -350 Q-148 -300 -158 -250 Z" fill="#D6D9DE" />
    <path d="M-50 -420 Q-20 -500 60 -530 M0 -404 Q50 -470 140 -470 M-120 -380 Q-110 -460 -40 -510 M60 -392 Q110 -420 160 -380" fill="none" stroke="#8C9098" strokeWidth={7} strokeLinecap="round" />
    <path d="M-20 -480 Q40 -520 100 -500" fill="none" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" />
  </g>
  if (who === 'zuck') return <g {...st}>
    {/* # tight short crop + straight Caesar fringe low across the forehead */}
    <path d="M-132 -300 C-140 -420 -90 -512 0 -514 C90 -512 140 -420 132 -300 Q128 -350 116 -370 L-116 -370 Q-128 -350 -132 -300 Z" fill="#6E4C32" />
    <path d="M-118 -380 L118 -380 L114 -346 Q90 -334 70 -342 Q40 -330 10 -340 Q-20 -330 -50 -342 Q-80 -332 -114 -346 Z" fill="#6E4C32" />
    {Array.from({ length: 11 }, (_, k) => <path key={k} d={`M${-100 + k * 20} -400 L${-104 + k * 20} -344`} stroke="#4A3220" strokeWidth={5} strokeLinecap="round" />)}
  </g>
  if (who === 'bezos') return <g>
    {/* # shiny bald egg: two highlights + faint side stubble */}
    <ellipse cx={-46} cy={-450} rx={74} ry={28} fill="#FFFFFF" opacity={0.6} transform="rotate(-20 -46 -450)" />
    <ellipse cx={40} cy={-482} rx={24} ry={10} fill="#FFFFFF" opacity={0.55} />
    <path d="M-128 -310 Q-130 -240 -132 -200 M128 -310 Q130 -240 132 -200" stroke="#9A7A62" strokeWidth={16} opacity={0.45} strokeLinecap="round" />
  </g>
  return <g {...st} fill="#6E4C30">
    {/* # Altman: messy tousled hair, soft tufts, forward fringe */}
    <path d="M-132 -270 Q-160 -450 -20 -480 Q140 -480 134 -270 Q120 -340 90 -360 Q60 -330 20 -350 Q-20 -320 -60 -350 Q-100 -330 -132 -270 Z" />
    <path d="M-130 -380 Q-150 -470 -60 -500 Q-30 -520 10 -500 Q60 -520 100 -490 Q160 -450 138 -380 Q100 -440 20 -460 Q-60 -460 -130 -380 Z" />
    <path d="M-80 -470 Q-40 -490 0 -470 M20 -480 Q60 -494 96 -470 M-110 -430 Q-80 -450 -50 -440" fill="none" stroke="#4A3220" strokeWidth={6} strokeLinecap="round" />
    <path d="M-60 -350 Q-90 -300 -120 -316 Q-96 -340 -96 -366 Z" /><path d="M20 -350 Q40 -300 80 -306 Q60 -330 64 -360 Z" />
  </g>
}

// ------------------------------------------------------------ face features
const Brows: React.FC<{ who: Who; g: Geo; m: M }> = ({ who, g, m }) => {
  const [inn, out] = { smiling: [-4, -8], laugh: [-12, -6], smirk: [6, -12], blank: [0, 0], calm: [-2, -4], shocked: [-30, -24], worried: [-24, 10], angry: [22, -12] }[m]
  const by = g.ey - (who === 'buffett' ? 92 : 64)
  return <g>{[-1, 1].map((sd) => {
    const lift = who === 'musk' && sd === 1 && m === 'smirk' ? -14 : 0
    const d = `M${sd * (g.ex - 42)} ${by + inn + lift} Q${sd * g.ex} ${by - 12 + lift} ${sd * (g.ex + 48)} ${by + out + lift}`
    if (who === 'buffett') // # giant fluffy white brows above the glasses
      return <g key={sd}><path d={`M${sd * 20} ${by - 20 + inn} Q${sd * 70} ${by - 60 + out} ${sd * 130} ${by - 28 + out} Q${sd * 120} ${by - 4} ${sd * 70} ${by - 14} Q${sd * 40} ${by - 4} ${sd * 20} ${by - 20 + inn} Z`} fill="#5E5A54" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <path d={`M${sd * 50} ${by - 30} l${sd * 20} -14 M${sd * 86} ${by - 36} l${sd * 22} -12 M${sd * 110} ${by - 30} l${sd * 22} -6`} stroke="#9A968E" strokeWidth={5} strokeLinecap="round" /></g>
    const c = { musk: '#2A1C12', jensen: '#3A3A40', zuck: '#6E4C32', bezos: '#3E2A1C', altman: '#6E4C30' }[who as Exclude<Who, 'buffett'>]
    const w = { musk: 22, jensen: 14, zuck: 11, bezos: 22, altman: 12 }[who as Exclude<Who, 'buffett'>]
    return <path key={sd} d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" />
  })}</g>
}
const Eyes: React.FC<{ who: Who; g: Geo; m: M }> = ({ who, g, m }) => {
  const shocked = m === 'shocked', squint = (m === 'laugh' || m === 'smiling') && who !== 'zuck' && who !== 'altman'
  const big = who === 'zuck' || who === 'altman'
  return <g>{[-1, 1].map((sd) => {
    const cx = sd * g.ex, cy = g.ey
    if (squint) return <g key={sd}><path d={`M${cx - 32} ${cy + 4} Q${cx} ${cy - 30} ${cx + 32} ${cy + 4}`} fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />
      {/* # laugh crinkles */}<path d={`M${cx + sd * 40} ${cy - 8} l${sd * 18} -8 M${cx + sd * 42} ${cy + 6} l${sd * 20} 2`} stroke={g.shade} strokeWidth={6} strokeLinecap="round" /></g>
    const rx = big ? 38 : who === 'musk' ? 28 : 30, ry = shocked ? 36 : big ? 36 : who === 'musk' ? 14 : who === 'jensen' ? 16 : 20
    const ir = big ? (who === 'zuck' ? 12 : 17) : 12
    return <g key={sd}>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
      <circle cx={cx + (m === 'smirk' ? 8 : 0)} cy={cy + 1} r={Math.min(ir, ry - 2)} fill={who === 'zuck' ? '#3A72A8' : who === 'altman' ? '#5A7A4A' : INK} />
      {big && <circle cx={cx + (m === 'smirk' ? 8 : 0)} cy={cy + 1} r={Math.min(ir, ry - 2) * 0.45} fill={INK} />}
      <circle cx={cx + 5} cy={cy - 5} r={4} fill="#FFFFFF" />
      {/* # Musk: heavy upper lid = narrow, intense look */}
      {who === 'musk' && <path d={`M${cx - 32} ${cy - 6} Q${cx} ${cy - 22} ${cx + 32} ${cy - 6}`} fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />}
      {/* # Zuck: lower lid line under the stare */}
      {who === 'zuck' && <path d={`M${cx - 26} ${cy + 44} Q${cx} ${cy + 52} ${cx + 26} ${cy + 44}`} fill="none" stroke={g.shade} strokeWidth={5} strokeLinecap="round" />}
    </g>
  })}</g>
}
const Glasses: React.FC<{ who: Who; g: Geo }> = ({ who, g }) => {
  if (who === 'buffett') return <g fill="none" stroke="#0E0E0E" strokeLinejoin="round">
    {/* # HUGE heavy black frames down to the cheeks */}
    {[-1, 1].map((sd) => <path key={sd} d={`M${sd * g.ex - 72} -296 L${sd * g.ex + 72} -296 Q${sd * g.ex + 80} -186 ${sd * g.ex + 44} -172 L${sd * g.ex - 44} -172 Q${sd * g.ex - 80} -186 ${sd * g.ex - 72} -296 Z`} strokeWidth={24} />)}
    <path d="M-14 -270 Q0 -282 14 -270" strokeWidth={18} /><path d={`M${-g.ex - 72} -288 L-186 -272 M${g.ex + 72} -288 L186 -272`} strokeWidth={16} />
    <path d={`M${-g.ex - 44} -276 L${-g.ex - 10} -238 M${g.ex - 34} -276 L${g.ex} -238`} stroke="#FFFFFF" strokeWidth={7} opacity={0.55} />
  </g>
  if (who === 'jensen') return <g fill="none" stroke="#111114" strokeLinejoin="round">
    {[-1, 1].map((sd) => <path key={sd} d={`M${sd * g.ex - 58} -272 L${sd * g.ex + 58} -272 L${sd * g.ex + 54} -214 Q${sd * g.ex + 50} -202 ${sd * g.ex + 36} -202 L${sd * g.ex - 36} -202 Q${sd * g.ex - 50} -202 ${sd * g.ex - 54} -214 Z`} strokeWidth={10} />)}
    {/* # thicker top bar of the frames */}
    {[-1, 1].map((sd) => <path key={'t' + sd} d={`M${sd * g.ex - 58} -270 L${sd * g.ex + 58} -270`} strokeWidth={18} />)}
    <path d="M-6 -262 L6 -262" strokeWidth={10} /><path d={`M${-g.ex - 58} -266 L-168 -262 M${g.ex + 58} -266 L168 -262`} strokeWidth={10} />
  </g>
  return null
}
const Nose: React.FC<{ who: Who }> = ({ who }) => {
  const st = { fill: 'none', stroke: INK, strokeWidth: 8, strokeLinecap: 'round' as const }
  if (who === 'buffett') return <path d="M-4 -226 Q-14 -180 -34 -156 Q-40 -126 -6 -124 Q20 -116 38 -140 Q44 -160 22 -168" {...st} fill="#EBAE90" />
  if (who === 'zuck') return <path d="M2 -240 L-12 -164 Q0 -152 20 -160" {...st} />
  if (who === 'musk') return <path d="M4 -234 L-16 -158 Q0 -146 24 -156" {...st} />
  if (who === 'bezos') return <path d="M0 -226 Q-28 -162 -10 -150 Q12 -144 26 -156" {...st} />
  return <path d="M0 -214 Q-22 -160 -8 -150 Q10 -146 22 -156" {...st} />
}
const Mouth: React.FC<{ who: Who; m: M }> = ({ who, m }) => {
  if (m === 'smiling') {
    const w = who === 'jensen' ? 92 : who === 'buffett' ? 84 : 72
    return <g><path d={`M${-w} -118 Q0 -14 ${w} -118 Q0 -94 ${-w} -118 Z`} fill="#FFFFFF" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <path d={`M${-w + 14} -104 Q0 -84 ${w - 14} -104`} fill="none" stroke="#C9C2B8" strokeWidth={4} />
      {/* # cheeks pushed up by the grin */}<path d={`M${-w - 6} -128 q-14 -6 -18 -24 M${w + 6} -128 q14 -6 18 -24`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" /></g>
  }
  if (m === 'laugh') return <g><path d="M-96 -128 Q0 10 96 -128 Q0 -110 -96 -128 Z" fill="#5A1420" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-88 -124 Q0 -108 88 -124 L80 -100 Q0 -88 -80 -100 Z" fill="#FFFFFF" stroke={INK} strokeWidth={5} /><ellipse cx={0} cy={-42} rx={42} ry={20} fill="#E8606E" />
    <path d="M-104 -136 q-16 -8 -20 -28 M104 -136 q16 -8 20 -28" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" /></g>
  if (m === 'smirk') return <g><path d="M-62 -94 Q10 -84 72 -124" fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round" /><path d="M80 -130 q8 8 4 18" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" /></g>
  if (m === 'blank') return <path d="M-34 -96 Q0 -92 34 -96" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
  if (m === 'calm') return <path d="M-38 -104 Q0 -84 38 -104" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
  if (m === 'shocked') return <ellipse cx={0} cy={-90} rx={36} ry={48} fill="#3A0E14" stroke={INK} strokeWidth={8} />
  if (m === 'worried') return <path d="M-52 -86 Q-26 -108 0 -92 Q26 -76 52 -98" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />
  return <path d="M-58 -82 Q0 -122 58 -82" fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round" />
}
// # lines that age / shape the face
const Marks: React.FC<{ who: Who; g: Geo }> = ({ who, g }) => {
  const st = { fill: 'none', stroke: g.shade, strokeWidth: 6, strokeLinecap: 'round' as const }
  if (who === 'buffett') return <g>
    {/* # jowls, forehead lines, rosy cheeks, age spots */}
    <path d="M-118 -100 Q-140 -50 -112 -10 M118 -100 Q140 -50 112 -10" {...st} strokeWidth={7} />
    <path d="M-100 -370 Q0 -390 100 -370 M-76 -394 Q0 -410 76 -394" {...st} strokeWidth={5} />
    <circle cx={-124} cy={-140} r={32} fill="#F08A8A" opacity={0.35} /><circle cx={124} cy={-140} r={32} fill="#F08A8A" opacity={0.35} />
    <circle cx={-60} cy={-424} r={7} fill={g.shade} opacity={0.6} /><circle cx={50} cy={-416} r={5} fill={g.shade} opacity={0.6} />
  </g>
  if (who === 'musk') return <g>
    {/* # wide jaw stubble shadow + chin dimple */}
    <path d={`M${-g.wj + 6} -120 Q${-g.wj} -40 -60 -6 Q0 6 60 -6 Q${g.wj} -40 ${g.wj - 6} -120 Q70 -60 0 -58 Q-70 -60 ${-g.wj + 6} -120 Z`} fill="#7A5A46" opacity={0.2} />
    <path d="M0 -34 L0 -12" {...st} />
  </g>
  if (who === 'jensen') return <g><circle cx={-116} cy={-150} r={26} fill="#E88A70" opacity={0.3} /><circle cx={116} cy={-150} r={26} fill="#E88A70" opacity={0.3} /></g>
  if (who === 'bezos') return <g>
    {/* # heavy brow ridge shadow + deep laugh lines */}
    <path d="M-120 -314 Q0 -350 120 -314 Q0 -330 -120 -314 Z" fill={g.shade} opacity={0.6} />
    <path d="M-112 -170 Q-136 -110 -108 -60 M112 -170 Q136 -110 108 -60" {...st} strokeWidth={7} />
  </g>
  return null
}


// ------------------------------------------------------------ signature cues
// # owner 2026-11-15: only Jensen read without a name, because of his OUTFIT (jacket + hair + glasses),
// # not his face. So every famous person carries one signature item people tie to them:
//   Buffett — a red Coca-Cola can raised in his hand   Musk — big white X on his black tee
//   Zuck — blue Meta infinity on his grey tee            Bezos — an Amazon smile box in his hand
//   Altman — the ChatGPT knot badge on his hoodie         Jensen — already reads (jacket)
const Hand: React.FC<{ x: number; y: number; skin: string }> = ({ x, y, skin }) =>
  <g stroke={INK} strokeWidth={7} strokeLinejoin="round"><path d={`M${x - 50} ${y - 10} Q${x - 56} ${y + 40} ${x - 20} ${y + 56} L${x + 40} ${y + 56} Q${x + 60} ${y + 30} ${x + 50} ${y - 10} Z`} fill={skin} />
    {[0, 1, 2].map((k) => <path key={k} d={`M${x - 40} ${y + 6 + k * 16} L${x + 30} ${y + 6 + k * 16}`} stroke={INK} strokeWidth={4} opacity={0.5} />)}</g>
const Cue: React.FC<{ who: Who; g: Geo }> = ({ who, g }) => {
  if (who === 'buffett') return <g strokeLinejoin="round">
    {/* # sleeve + Coke can held up at shoulder height */}
    <path d="M190 380 Q210 200 250 110 L330 130 Q320 260 300 380 Z" fill="#1C2742" stroke={INK} strokeWidth={9} />
    <g transform="rotate(8 290 0)">
      <rect x={240} y={-120} width={100} height={170} rx={16} fill="#E41E2B" stroke={INK} strokeWidth={8} />
      <rect x={246} y={-130} width={88} height={18} rx={6} fill="#C9CDD4" stroke={INK} strokeWidth={6} />
      <path d="M242 -40 Q290 -80 338 -50 L338 -26 Q290 -60 242 -16 Z" fill="#FFFFFF" />
      <path d="M262 -100 L262 30" stroke="#FFFFFF" strokeWidth={8} opacity={0.35} strokeLinecap="round" />
    </g>
    <Hand x={292} y={30} skin={g.skin} />
  </g>
  if (who === 'musk') return <g stroke="#FFFFFF" strokeWidth={30} strokeLinecap="square">
    <path d="M-60 150 L60 290 M60 150 L-60 290" /><path d="M60 150 L-60 290" stroke="#141619" strokeWidth={10} />
  </g>
  if (who === 'zuck') return <path d="M0 220 C-40 160 -110 160 -110 220 C-110 280 -40 280 0 220 C40 160 110 160 110 220 C110 280 40 280 0 220 Z" fill="none" stroke="#0866FF" strokeWidth={24} strokeLinejoin="round" />
  if (who === 'bezos') return <g strokeLinejoin="round">
    {/* # Amazon box held up beside him */}
    <path d="M-200 380 Q-220 220 -260 120 L-340 140 Q-330 260 -310 380 Z" fill="#1C2844" stroke={INK} strokeWidth={9} />
    <path d="M-400 -60 L-220 -60 L-220 90 L-400 90 Z" fill="#C8955A" stroke={INK} strokeWidth={8} />
    <path d="M-400 -60 L-370 -96 L-190 -96 L-220 -60 Z" fill="#E0B27A" stroke={INK} strokeWidth={8} /><path d="M-220 -60 L-190 -96 L-190 54 L-220 90 Z" fill="#A87A44" stroke={INK} strokeWidth={8} />
    <path d="M-372 30 Q-310 70 -248 30" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" /><path d="M-262 22 L-246 30 L-258 46" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
    <Hand x={-300} y={80} skin={g.skin} />
  </g>
  if (who === 'altman') return <g transform="translate(-150 210)">
    <circle r={70} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
    {[0, 60, 120, 180, 240, 300].map((a) => <rect key={a} x={-12} y={-46} width={24} height={52} rx={12} fill="none" stroke={INK} strokeWidth={8} transform={`rotate(${a}) translate(0 4)`} />)}
  </g>
  return null
}

export const Famous: React.FC<{ who: Who; mood?: FMood; x: number; y: number; s?: number; flip?: boolean; sweat?: boolean; cue?: boolean }> =
  ({ who, mood = 'auto', x, y, s = 1, flip, sweat, cue = true }) => {
    const g = G[who], m: M = mood === 'auto' ? g.sig : mood
    const ear = who === 'zuck' || who === 'buffett' ? [40, 60] : who === 'altman' ? [32, 46] : [30, 48]
    const earX = Math.max(g.wt, g.wc - 10) + 2
    return <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`} strokeLinejoin="round">
      <Outfit who={who} />
      {cue && (who === 'musk' || who === 'zuck' || who === 'altman') && <Cue who={who} g={g} />}
      {/* # neck (thick for Musk/Bezos, long + thin for Zuck/Altman) */}
      <path d={`M${-g.neck} -60 L${-g.neck} 44 Q0 74 ${g.neck} 44 L${g.neck} -60 Z`} fill={g.skin} stroke={INK} strokeWidth={8} />
      <path d={`M${-g.neck} -10 Q0 30 ${g.neck} -10 L${g.neck} -50 L${-g.neck} -50 Z`} fill={g.shade} opacity={0.55} />
      {[-1, 1].map((sd) => <g key={sd}><ellipse cx={sd * earX} cy={-212} rx={ear[0]} ry={ear[1]} fill={g.skin} stroke={INK} strokeWidth={8} />
        <path d={`M${sd * (earX + 4)} -236 q${sd * 12} 22 0 46`} fill="none" stroke={g.shade} strokeWidth={6} /></g>)}
      <path d={head(g)} fill={g.skin} stroke={INK} strokeWidth={9} />
      {/* # soft side shadow for depth */}
      <path d={`M${g.wc - 34} -330 Q${g.wc + 4} -190 ${g.wj * 0.5} -30 Q${g.wc * 0.92} -150 ${g.wc - 34} -330 Z`} fill={g.shade} opacity={0.45} />
      <Marks who={who} g={g} />
      <Hair who={who} />
      <Eyes who={who} g={g} m={m} />
      <Glasses who={who} g={g} />
      <Brows who={who} g={g} m={m} />
      <Nose who={who} />
      <Mouth who={who} m={m} />
      {cue && (who === 'buffett' || who === 'bezos') && <Cue who={who} g={g} />}
      {(sweat || m === 'worried' || m === 'shocked') && <path d={`M${g.wc - 20} -330 q16 30 0 46 q-16 -16 0 -46 Z`} fill="#8FD3FF" stroke={INK} strokeWidth={5} />}
    </g>
  }
