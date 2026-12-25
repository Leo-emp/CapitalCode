// # THROWAWAY SPIKE (2026-10-23): Alux dark style, every animation fired
// # by the word Peter is saying (ElevenLabs word timestamps).
import React from 'react'
import {
  AbsoluteFill, Audio, Easing, interpolate, Sequence, spring, staticFile,
  useCurrentFrame, useVideoConfig,
} from 'remotion'
import { VOICE_FILE, WORDS } from './voiceWords'

export const FPS = 30
export const K = {
  bg: '#05070C', line: '#1E6FA8', lineDim: '#12385A', blue: '#2AA8F2', blueDeep: '#0D5A96',
  gold: '#E9B949', green: '#3DDC97', text: '#E8EEF5', dim: '#7C8A9A', red: '#F0454B', warm: '#FFD58A',
}
export const FONTS = `
@font-face{font-family:'Inter';src:url('${staticFile('fonts/Inter-Variable.ttf')}');font-weight:100 900;}
@font-face{font-family:'Bebas Neue';src:url('${staticFile('fonts/BebasNeue-Regular.ttf')}');}
`
export const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const
export const out = Easing.bezier(0.16, 1, 0.3, 1)
export const sfx = (n: string) => staticFile(`spike/${n}.wav`)

// # --- Cue: frame where the nth occurrence of a word starts ---
const cue = (word: string, nth = 1): number => {
  let n = 0
  for (const x of WORDS) {
    if (x.w.toLowerCase().replace(/[^a-z']/g, '') === word && ++n === nth) return Math.round(x.s * FPS)
  }
  throw new Error(`cue word not found: ${word} #${nth}`)
}
export const C = {
  people: cue('people'), business: cue('business'), earns: cue('earns'),
  buyers: cue('buyers'), dont: cue("don't"), picture: cue('picture'), shop: cue('shop'),
  three: cue('three'), thousand: cue('thousand'), dollars: cue('dollars'), year: cue('year'),
  buyer: cue('buyer'), three2: cue('three', 2), times: cue('times'), one: cue('one'), million: cue('million'),
  but: cue('but'), owner: cue('owner'), disappears: cue('disappears'), deal: cue('deal'), flames: cue('flames'),
}
const THINK = Math.round(WORDS.find((w) => w.w.toLowerCase().startsWith('think'))!.s * FPS)
const MAN_TRACK: [number, string][] = [[0, 'idle'], [THINK, 'think'], [C.earns, 'point'], [C.dont - 2, 'shrug']]
export const END = Math.round((WORDS[WORDS.length - 1] as { e: number }).e * FPS) + 30

// # Spring that starts on a cue frame (0 → 1)
const useHit = (at: number, damping = 13, stiffness = 170) => {
  const f = useCurrentFrame()
  return spring({ frame: f - at, fps: FPS, config: { damping, stiffness } })
}

// ============================================================
// THE THINKING MAN — shaded, glasses, hand on chin
// ============================================================
// # Front-facing jointed version of the owner-approved character: same
// # torso, legs, head and glasses; arms now have shoulders, elbows, hands.
type ArmPose = { sh: number; el: number; up: number; fo: number; hand: 'rest' | 'chin' | 'point' | 'fist' | 'open' }
type ManPose = { r: ArmPose; l: ArmPose; head: number }
const MAN_POSES: Record<string, ManPose> = {
  idle: { head: 0, r: { sh: -6, el: 4, up: 1, fo: 1, hand: 'rest' }, l: { sh: 6, el: -4, up: 1, fo: 1, hand: 'rest' } },
  think: { head: -4, r: { sh: 22.8, el: 147, up: 0.87, fo: 1.22, hand: 'chin' }, l: { sh: 0, el: -93, up: 0.88, fo: 1.08, hand: 'fist' } },
  point: { head: 4, r: { sh: -86, el: -4, up: 1, fo: 1, hand: 'point' }, l: { sh: 6, el: -4, up: 1, fo: 1, hand: 'rest' } },
  shrug: { head: -8, r: { sh: -30, el: -118, up: 0.95, fo: 0.9, hand: 'open' }, l: { sh: 30, el: 118, up: 0.95, fo: 0.9, hand: 'open' } },
}
const mixArm = (a: ArmPose, b: ArmPose, t: number): ArmPose => ({
  sh: a.sh + (b.sh - a.sh) * t, el: a.el + (b.el - a.el) * t, up: a.up + (b.up - a.up) * t, fo: a.fo + (b.fo - a.fo) * t, hand: t < 0.5 ? a.hand : b.hand,
})
const manPoseAt = (frame: number, track: [number, string][]): ManPose => {
  let cur = MAN_POSES[track[0][1]]
  for (let i = 1; i < track.length; i++) {
    const [at, name] = track[i]
    if (frame < at) break
    const t = spring({ frame: frame - at, fps: FPS, config: { damping: 15, stiffness: 130 } })
    const b = MAN_POSES[name]
    cur = { head: cur.head + (b.head - cur.head) * t, r: mixArm(cur.r, b.r, t), l: mixArm(cur.l, b.l, t) }
  }
  return cur
}
// # Tapered capsule along +y
const cap = (L: number, w1: number, w2: number) =>
  `M${-w1 / 2} 0 L${-w2 / 2} ${L} A${w2 / 2} ${w2 / 2} 0 0 0 ${w2 / 2} ${L} L${w1 / 2} 0 A${w1 / 2} ${w1 / 2} 0 0 0 ${-w1 / 2} 0 Z`
const ManArm: React.FC<{ a: ArmPose; side: 1 | -1 }> = ({ a, side }) => {
  const L1 = 125 * a.up, L2 = 150 * a.fo
  return (
    <g transform={`rotate(${a.sh})`}>
      <path d={cap(L1, 46, 40)} fill="#0F67A8" stroke="#07365E" strokeWidth={3} />
      <path d={`M${side * 19} 14 L${side * 16} ${L1 - 6}`} stroke="#7FD6FF" strokeWidth={3} opacity={0.6} strokeLinecap="round" />
      <g transform={`translate(0 ${L1}) rotate(${a.el})`}>
        <path d={cap(L2, 40, 34)} fill="#0C4E86" stroke="#07365E" strokeWidth={3} />
        <path d={`M${side * 16} 10 L${side * 14} ${L2 - 8}`} stroke="#7FD6FF" strokeWidth={3} opacity={0.6} strokeLinecap="round" />
        <rect x={-19} y={L2 - 8} width={38} height={10} rx={5} fill="#E6F4FF" />
        <g transform={`translate(0 ${L2 + 14})`}>
          {a.hand === 'open'
            ? <ellipse rx={22} ry={15} fill="#1B2D44" stroke="#2A5A86" strokeWidth={2} />
            : <ellipse rx={17} ry={18} fill="#1B2D44" stroke="#2A5A86" strokeWidth={2} />}
          {a.hand === 'point' && <path d={cap(30, 11, 9)} transform="translate(-4 10)" fill="#1B2D44" stroke="#2A5A86" strokeWidth={2} />}
          {a.hand === 'chin' && <path d={cap(22, 10, 8)} transform="translate(8 -8) rotate(150)" fill="#1B2D44" stroke="#2A5A86" strokeWidth={2} />}
        </g>
      </g>
    </g>
  )
}
const Man: React.FC<{ x: number; y: number; s?: number; appear: number; pose: ManPose }> = ({ x, y, s = 1, appear, pose }) => {
  const f = useCurrentFrame()
  const breathe = Math.sin(f / 18) * 2
  const a = Math.min(1, appear)
  return (
    <g transform={`translate(${x + (1 - a) * -60} ${y}) scale(${s})`} opacity={a}>
      {/* # Legs + shoes */}
      <path d="M-78 260 L-62 540 L-20 540 L-6 330 L8 540 L52 540 L70 260 Z" fill="url(#pants)" />
      <path d="M-66 540 Q-40 528 -14 540 L-12 556 L-72 556 Z" fill="#05080F" />
      <path d="M4 540 Q30 528 56 540 L58 556 L0 556 Z" fill="#05080F" />
      {/* # Jacket torso (breathing) */}
      <g transform={`translate(0 ${breathe * 0.4})`}>
        <path d="M-100 40 Q0 0 100 40 L92 280 Q0 300 -92 280 Z" fill="url(#shirt)" />
        <path d="M-100 40 Q-108 160 -92 280 L-70 280 Q-82 160 -74 52 Z" fill="#0A4F86" opacity={0.6} />
        <path d="M-22 18 L0 96 L22 18 L12 14 L0 60 L-12 14 Z" fill="#E6F4FF" />
        <path d="M-6 30 L0 92 L6 30 Z" fill={K.gold} />
      </g>
      {/* # Neck + head */}
      <rect x={-17} y={-30} width={34} height={44} fill="#0E1B2C" />
      <g transform={`rotate(${Math.sin(f / 40) * 2 + pose.head} 0 -80)`}>
        <ellipse cx={0} cy={-88} rx={50} ry={60} fill="url(#head)" />
        <path d="M44 -110 Q56 -80 42 -46" stroke={K.blue} strokeWidth={3} fill="none" opacity={0.8} />
        <path d="M-52 -96 Q-48 -156 4 -152 Q52 -150 52 -100 Q36 -128 0 -128 Q-30 -126 -52 -96 Z" fill="#0A2F4E" />
        <ellipse cx={-50} cy={-84} rx={8} ry={14} fill="#0E1B2C" />
        <circle cx={-16} cy={-84} r={15} fill="rgba(160,215,255,0.08)" stroke="#9FD8FF" strokeWidth={3} />
        <circle cx={22} cy={-84} r={15} fill="rgba(160,215,255,0.08)" stroke="#9FD8FF" strokeWidth={3} />
        <line x1={-1} x2={7} y1={-84} y2={-84} stroke="#9FD8FF" strokeWidth={3} />
      </g>
      {/* # Arms on top: left first, right (the chin/point arm) over it */}
      <g transform={`translate(0 ${breathe * 0.4})`}>
        <g transform="translate(-90 52)"><ManArm a={pose.l} side={-1} /></g>
        <g transform="translate(90 52)"><ManArm a={pose.r} side={1} /></g>
      </g>
    </g>
  )
}

// ============================================================
// THE SHOP — brick, awning, lit window, door with owner, street
// ============================================================
export const Flames: React.FC<{ x: number; y: number; w: number; h: number; p: number }> = ({ x, y, w, h, p }) => {
  const f = useCurrentFrame()
  if (p <= 0) return null
  const tongues = 16
  // # Smoke: dark puffs drifting up and growing
  const smoke = Array.from({ length: 10 }, (_, i) => {
    const life = ((f * 0.9 + i * 13) % 110) / 110
    return <circle key={`s${i}`} cx={x + ((i * 157) % w) + Math.sin(f / 20 + i) * 30} cy={y - h * 0.5 - life * 420}
      r={60 + life * 120} fill="#0E0B0C" opacity={p * 0.7 * (1 - life)} />
  })
  return (
    <g>
      <filter id="smokeBlur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="22" /></filter>
      <g filter="url(#smokeBlur)">{smoke}</g>
      <ellipse cx={x + w / 2} cy={y - h * 0.2} rx={w * 0.75} ry={h * 0.7 * p} fill="url(#fireGlow)" />
      {[0, 1, 2].map((layer) =>
        Array.from({ length: tongues }, (_, i) => {
          const seed = Math.sin(i * 12.9898 + layer * 78.233) * 43758.5453
          const rnd = seed - Math.floor(seed)
          const cx = x + (i + 0.5) * (w / tongues) + (rnd - 0.5) * 30
          const ht = h * p * (0.35 + 0.65 * rnd) * (0.75 + 0.25 * Math.sin(f * 0.45 + i * 2.1)) * (1 - layer * 0.3)
          const wd = (w / tongues) * (1.9 - layer * 0.45)
          const sway = Math.sin(f * 0.3 + i * 0.8) * 14
          const col = ['#D9362B', '#FF7A1F', '#FFD86B'][layer]
          return <path key={`${layer}-${i}`} fill={col} opacity={layer === 0 ? 0.92 : 1}
            d={`M${cx - wd / 2} ${y} C${cx - wd / 2} ${y - ht * 0.45}, ${cx - wd * 0.15 + sway} ${y - ht * 0.6}, ${cx + sway * 1.5} ${y - ht}
               C${cx + wd * 0.2 + sway} ${y - ht * 0.62}, ${cx + wd / 2} ${y - ht * 0.4}, ${cx + wd / 2} ${y} Z`} />
        }))}
    </g>
  )
}

const ShopScene: React.FC<{ variant: 'intro' | 'fire' }> = ({ variant }) => {
  const f = useCurrentFrame()
  const t = (at: number) => at - (variant === 'fire' ? C.but - 6 : 0)   // # cue → local frame
  const signOn = variant === 'fire' ? 1 : interpolate(f, [t(C.business), t(C.business) + 2, t(C.business) + 5, t(C.business) + 7, t(C.business) + 10], [0, 1, 0.3, 1, 1], clamp)
  const coins = useHit(t(C.earns), 10, 190)
  const ownerGone = variant === 'fire' ? interpolate(f, [t(C.disappears), t(C.disappears) + 18], [1, 0], clamp) : 1
  const fire = variant === 'fire' ? interpolate(f, [t(C.flames) - 2, t(C.flames) + 14], [0, 1], { ...clamp, easing: out }) : 0
  const flick = 0.85 + 0.15 * Math.abs(Math.sin(f * 0.7) * Math.sin(f * 0.23))
  const bricks: React.ReactNode[] = []
  for (let r = 0; r < 26; r++) {
    const yy = 214 + r * 28
    if (yy > 960) break
    bricks.push(<line key={`h${r}`} x1={620} x2={1760} y1={yy} y2={yy} stroke="rgba(60,10,25,0.35)" strokeWidth={2} />)
    for (let c = 0; c < 20; c++) {
      const xx = 620 + c * 60 + (r % 2) * 30
      if (xx < 1760) bricks.push(<line key={`v${r}-${c}`} x1={xx} x2={xx} y1={yy} y2={yy + 28} stroke="rgba(60,10,25,0.3)" strokeWidth={2} />)
    }
  }
  const stripes = Array.from({ length: 16 }, (_, i) => {
    const x0 = 680 + i * 65
    return <path key={i} fill={i % 2 ? '#F4E9D8' : '#D9434E'}
      d={`M${x0} 548 L${x0 + 65} 548 L${x0 + 65} 600 Q${x0 + 32} 626 ${x0} 600 Z`} />
  })
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <defs>
        <linearGradient id="brick" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#B4626E" /><stop offset="100%" stopColor="#5E2A3A" /></linearGradient>
        <linearGradient id="interior" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFE3A3" /><stop offset="100%" stopColor="#D9913F" /></linearGradient>
        <radialGradient id="lampGlow"><stop offset="0%" stopColor={K.warm} stopOpacity={0.5 * flick} /><stop offset="100%" stopColor={K.warm} stopOpacity={0} /></radialGradient>
        <radialGradient id="spill" cx="0.5" cy="0"><stop offset="0%" stopColor={K.warm} stopOpacity={0.35} /><stop offset="100%" stopColor={K.warm} stopOpacity={0} /></radialGradient>
        <radialGradient id="fireGlow"><stop offset="0%" stopColor="#FF6A2A" stopOpacity={0.55} /><stop offset="100%" stopColor="#FF6A2A" stopOpacity={0} /></radialGradient>
        <linearGradient id="shirt" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#5BCBFF" /><stop offset="55%" stopColor={K.blue} /><stop offset="100%" stopColor={K.blueDeep} /></linearGradient>
        <linearGradient id="pants" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#0B1A2E" /><stop offset="100%" stopColor="#16304F" /></linearGradient>
        <linearGradient id="head" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#20344F" /><stop offset="100%" stopColor="#0A1422" /></linearGradient>
        <linearGradient id="glare" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#fff" stopOpacity={0.22} /><stop offset="100%" stopColor="#fff" stopOpacity={0} /></linearGradient>
      </defs>
      {/* # Night city behind: line-art towers + a few lit windows */}
      {[[40, 120, 160, 900], [210, 60, 130, 900], [1780, 90, 140, 900], [470, 150, 120, 900]].map(([x, y, w, h], i) => (
        <g key={i}>
          <rect x={x} y={y} width={w} height={h} fill="#070B14" stroke={K.lineDim} strokeWidth={2} />
          {Array.from({ length: 8 }, (_, j) => <rect key={j} x={x + 18 + (j % 3) * 36} y={y + 30 + Math.floor(j / 3) * 70} width={20} height={34}
            fill={(i + j) % 4 === 0 ? 'rgba(255,213,138,0.35)' : 'none'} stroke={K.lineDim} strokeWidth={1.5} />)}
        </g>
      ))}
      {/* # Building */}
      <rect x={620} y={200} width={1140} height={760} fill="url(#brick)" />
      {bricks}
      <rect x={600} y={186} width={1180} height={22} fill="#3B1826" />
      {[700, 1050, 1400].map((wx) => (
        <g key={wx}>
          <rect x={wx} y={250} width={260} height={170} fill="#0B1220" stroke="#F4E9D8" strokeWidth={8} />
          <line x1={wx + 130} x2={wx + 130} y1={250} y2={420} stroke="#F4E9D8" strokeWidth={6} />
          <rect x={wx - 10} y={420} width={280} height={14} fill="#F4E9D8" />
          <path d={`M${wx + 10} 262 L${wx + 90} 262 L${wx + 10} 340 Z`} fill="url(#glare)" />
        </g>
      ))}
      {/* # Sign: lights up on "business" */}
      <rect x={690} y={452} width={1000} height={84} rx={6} fill="#0B1220" stroke={K.gold} strokeWidth={3} />
      <text x={1190} y={512} textAnchor="middle" fill={K.warm} opacity={0.25 + 0.75 * signOn}
        style={{ fontFamily: 'Bebas Neue', fontSize: 60, letterSpacing: 10, filter: signOn > 0.9 ? 'drop-shadow(0 0 12px #FFD58A)' : 'none' }}>CORNER  SHOP</text>
      {stripes}
      {/* # Shop window: warm interior with shelves */}
      <rect x={700} y={640} width={600} height={260} fill="url(#interior)" />
      {[700, 790, 870].map((sy, i) => (
        <g key={sy}>
          <rect x={712} y={sy - 6 + 0} width={576} height={8} fill="#8A5A2B" />
          {Array.from({ length: 11 }, (_, j) => <rect key={j} x={724 + j * 51} y={sy - 6 - (24 + ((i * 5 + j * 7) % 18))} width={34} height={24 + ((i * 5 + j * 7) % 18)} rx={3}
            fill={['#D9434E', '#2AA8F2', '#3DDC97', '#F4E9D8', '#E9B949'][(i + j) % 5]} opacity={0.9} />)}
        </g>
      ))}
      <rect x={700} y={640} width={600} height={260} fill="none" stroke="#F4E9D8" strokeWidth={10} />
      <path d="M720 655 L900 655 L740 880 L720 880 Z" fill="url(#glare)" />
      <g opacity={signOn}>
        <rect x={1150} y={670} width={120} height={46} rx={23} fill="none" stroke="#FF5A8A" strokeWidth={4} style={{ filter: 'drop-shadow(0 0 8px #FF5A8A)' }} />
        <text x={1210} y={703} textAnchor="middle" fill="#FF8AB0" style={{ fontFamily: 'Inter', fontWeight: 800, fontSize: 26 }}>OPEN</text>
      </g>
      {/* # Door with the owner (apron) behind the glass */}
      <rect x={1360} y={630} width={220} height={330} fill="#0B1220" stroke="#F4E9D8" strokeWidth={10} />
      <rect x={1384} y={652} width={172} height={170} fill="url(#interior)" />
      <g opacity={ownerGone} transform={`translate(0 ${(1 - ownerGone) * -20})`}>
        <ellipse cx={1470} cy={712} rx={26} ry={30} fill="#13243A" />
        <path d="M1428 822 Q1430 752 1470 744 Q1510 752 1512 822 Z" fill="#2E7D5B" />
        <path d="M1452 760 L1488 760 L1492 822 L1448 822 Z" fill="#F4E9D8" />
      </g>
      {variant === 'fire' && ownerGone < 1 && ownerGone > 0 && Array.from({ length: 14 }, (_, i) => (
        <circle key={i} cx={1440 + (i * 37) % 70} cy={800 - (1 - ownerGone) * (60 + (i * 23) % 90)} r={3 + (i % 3)} fill={K.warm} opacity={ownerGone} />
      ))}
      <circle cx={1540} cy={840} r={7} fill={K.gold} />
      {/* # Plants by the door */}
      {[1320, 1620].map((px) => (
        <g key={px}>
          {[[-30, -70], [-8, -96], [16, -84], [34, -58]].map(([dx, dy], k) => (
            <path key={k} d={`M${px} 930 Q${px + dx / 2} ${930 + dy / 2} ${px + dx} ${930 + dy}`} stroke="#3BAA6E" strokeWidth={8} fill="none"
              transform={`rotate(${Math.sin(f / 26 + k + px) * 3} ${px} 930)`} />
          ))}
          <path d={`M${px - 26} 930 L${px + 26} 930 L${px + 20} 962 L${px - 20} 962 Z`} fill="#F4E9D8" />
        </g>
      ))}
      {/* # Street: sidewalk, curb, light spill, lamp */}
      <rect x={0} y={960} width={1920} height={120} fill="#0A0F18" />
      <line x1={0} x2={1920} y1={1000} y2={1000} stroke={K.lineDim} strokeWidth={3} />
      <ellipse cx={1000} cy={975} rx={420} ry={50} fill="url(#spill)" />
      <path d="M1850 1000 L1850 380 Q1850 340 1810 340 L1770 340" stroke="#1A2A40" strokeWidth={12} fill="none" />
      <path d="M1745 336 L1795 336 L1785 360 L1755 360 Z" fill="#1A2A40" />
      <circle cx={1770} cy={380} r={160} fill="url(#lampGlow)" />
      {/* # Coins pop above the shop on "earns" */}
      {variant === 'intro' && [0, 1, 2].map((i) => {
        const p = Math.max(0, coins - i * 0.15)
        return (
          <g key={i} transform={`translate(${1060 + i * 70} ${150 - p * 40 + i * 6}) scale(${p})`} opacity={Math.min(1, p * 2)}>
            <circle r={30} fill={K.gold} stroke="#A9822A" strokeWidth={4} />
            <text y={11} textAnchor="middle" fill="#6B4E10" style={{ fontFamily: 'Bebas Neue', fontSize: 34 }}>$</text>
          </g>
        )
      })}
      <Flames x={620} y={962} w={1140} h={430} p={fire} />
      {variant === 'intro' && <Man x={420} y={455} appear={useHit(C.people, 16, 120)} pose={manPoseAt(f, MAN_TRACK)} />}
    </svg>
  )
}

// ============================================================
// SCENES
// ============================================================
const SceneShopIntro: React.FC = () => {
  const f = useCurrentFrame()
  const cam = interpolate(f, [0, C.picture], [1.02, 1.1])
  const dim = interpolate(f, [C.buyers - 3, C.buyers + 3], [0, 0.82], clamp)
  const b1 = useHit(C.buyers, 11, 220), b2 = useHit(C.dont, 9, 240)
  const shake = f >= C.dont ? Math.max(0, 1 - (f - C.dont) / 10) : 0
  const exit = interpolate(f, [C.picture - 6, C.picture], [1, 0], clamp)
  return (
    <AbsoluteFill style={{ background: K.bg, opacity: exit }}>
      <AbsoluteFill style={{ filter: `blur(${dim * 10}px)`, transform: `scale(${cam}) translate(${shake * 12 * Math.sin(f * 2.9)}px, ${shake * 8 * Math.cos(f * 3.1)}px)` }}>
        <ShopScene variant="intro" />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: '#000', opacity: dim }} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 40, fontFamily: 'Bebas Neue' }}>
        <div style={{ fontSize: 200, color: K.text, transform: `scale(${2 - b1})`, opacity: Math.min(1, b1 * 2) }}>BUYERS</div>
        <div style={{ fontSize: 200, color: K.red, transform: `scale(${2.2 - 1.2 * b2})`, opacity: Math.min(1, b2 * 2),
          textShadow: '0 0 40px rgba(240,69,75,0.6)' }}>DON'T.</div>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.8) 100%)' }} />
    </AbsoluteFill>
  )
}

export const SceneNumbers: React.FC = () => {
  // # Local frames: this Sequence starts at C.picture
  const f = useCurrentFrame() + C.picture
  const s = (at: number) => spring({ frame: f - at, fps: FPS, config: { damping: 200 }, durationInFrames: 14 })
  const pop = (at: number) => spring({ frame: f - at, fps: FPS, config: { damping: 11, stiffness: 200 } })
  const head = s(C.picture + 3), shop = pop(C.shop), a = pop(C.three), yr = s(C.year), x = pop(C.three2), arrow = interpolate(f, [C.one, C.one + 14], [0, 1], { ...clamp, easing: out }), b = pop(C.million)
  const k350 = Math.round(interpolate(f, [C.three, C.dollars], [0, 350], { ...clamp, easing: out }))
  const m = interpolate(f, [C.one, C.million + 4], [0, 1.05], { ...clamp, easing: out })
  const exit = interpolate(f, [C.but - 6, C.but], [1, 0], clamp)
  const item = (v: number) => ({ opacity: Math.min(1, v * 1.5), transform: `translateY(${(1 - Math.min(1, v)) * 24}px) scale(${0.85 + 0.15 * v})` })
  return (
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, #0A111C 0%, #060A11 100%)', fontFamily: 'Inter', opacity: exit }}>
      <div style={{ position: 'absolute', left: 150, top: 150, opacity: head, transform: `translateX(${(1 - head) * -30}px)` }}>
        <div style={{ width: 70, height: 3, background: K.blue, marginBottom: 22 }} />
        <div style={{ fontSize: 44, fontWeight: 700, color: K.text }}>What a small business is worth</div>
      </div>
      {/* # Little shop icon pops on "shop" */}
      <svg width={120} height={110} style={{ position: 'absolute', left: 150, top: 330, ...item(shop) }} viewBox="0 0 120 110">
        <rect x={10} y={40} width={100} height={66} fill="#B4626E" />
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${10 + i * 17} 30 L${27 + i * 17} 30 L${27 + i * 17} 46 Q${18 + i * 17} 54 ${10 + i * 17} 46 Z`} fill={i % 2 ? '#F4E9D8' : '#D9434E'} />)}
        <rect x={22} y={62} width={44} height={30} fill="url(#none)" style={{ fill: '#FFD58A' }} />
        <rect x={74} y={62} width={24} height={44} fill="#0B1220" />
      </svg>
      <div style={{ position: 'absolute', left: 150, top: 500, display: 'flex', alignItems: 'center', gap: 64 }}>
        <div style={item(a)}>
          <div style={{ fontSize: 120, fontWeight: 800, color: K.blue }}>${k350}k</div>
          <div style={{ fontSize: 24, letterSpacing: 5, color: K.dim, marginTop: 4, opacity: yr }}>PROFIT PER YEAR</div>
        </div>
        <div style={{ ...item(x), fontSize: 90, fontWeight: 700, color: K.text }}>× 3</div>
        <svg width={220} height={40} style={{ opacity: arrow > 0 ? 1 : 0 }}>
          <line x1={0} y1={20} x2={196 * arrow} y2={20} stroke={K.dim} strokeWidth={4} />
          <path d={`M${196 * arrow - 14} 8 L${196 * arrow + 4} 20 L${196 * arrow - 14} 32`} fill="none" stroke={K.dim} strokeWidth={4} opacity={arrow > 0.9 ? 1 : 0} />
        </svg>
        <div style={{ ...item(b), textShadow: `0 0 ${30 * Math.min(1, b)}px rgba(61,220,151,0.45)` }}>
          <div style={{ fontSize: 120, fontWeight: 800, color: K.green }}>${m.toFixed(2)}m</div>
          <div style={{ fontSize: 24, letterSpacing: 5, color: K.dim, marginTop: 4 }}>SALE PRICE</div>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 150, bottom: 60, fontSize: 18, color: K.dim, opacity: head }}>Illustrative example · sample only</div>
    </AbsoluteFill>
  )
}

const SceneShopFire: React.FC = () => {
  const f = useCurrentFrame()            // # local: starts at C.but - 6
  const g = f + C.but - 6
  const enter = interpolate(f, [0, 8], [0, 1], clamp)
  // # Push in toward the door, then pull back a touch when the fire hits
  const zoom = interpolate(g, [C.but, C.disappears + 10, C.flames, C.flames + 20], [1.05, 1.45, 1.45, 1.25], { ...clamp, easing: Easing.inOut(Easing.cubic) })
  const card = spring({ frame: g - C.deal, fps: FPS, config: { damping: 12, stiffness: 180 } })
  const burn = interpolate(g, [C.flames, C.flames + 30], [0, 1], clamp)
  const shake = g >= C.flames ? Math.max(0, 1 - (g - C.flames) / 14) : 0
  const flash = interpolate(g, [C.flames, C.flames + 2, C.flames + 12], [0, 0.4, 0], clamp)
  return (
    <AbsoluteFill style={{ background: K.bg, opacity: enter }}>
      <AbsoluteFill style={{ transformOrigin: '1470px 760px', transform: `scale(${zoom}) translate(${shake * 14 * Math.sin(g * 2.7)}px, ${shake * 10 * Math.cos(g * 3.3)}px)` }}>
        <ShopScene variant="fire" />
      </AbsoluteFill>
      {/* # Deal card slides in on "deal", burns from the bottom on "flames" */}
      <div style={{ position: 'absolute', left: 760, top: 300, width: 400, padding: '28px 34px', background: '#F4E9D8', borderRadius: 8,
        transform: `translateY(${(1 - card) * 120}px) rotate(${-4 + (1 - card) * 10}deg)`, opacity: Math.min(1, card * 2) * (1 - burn * 0.9),
        clipPath: `inset(0 0 ${burn * 100}% 0)`, boxShadow: '0 20px 60px rgba(0,0,0,0.6)', fontFamily: 'Inter' }}>
        <div style={{ fontSize: 22, letterSpacing: 5, color: '#6B5A45', fontWeight: 700 }}>SALE AGREEMENT</div>
        <div style={{ fontSize: 76, fontWeight: 800, color: '#14202E', marginTop: 6 }}>$1.05m</div>
        <div style={{ height: 2, background: '#C9B89A', margin: '14px 0' }} />
        <div style={{ fontSize: 20, color: '#6B5A45' }}>Buyer ___________   Owner ___________</div>
      </div>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.8) 100%)' }} />
      <AbsoluteFill style={{ background: '#FF8A3A', opacity: flash, mixBlendMode: 'screen' }} />
    </AbsoluteFill>
  )
}

export const AluxSync: React.FC = () => (
  <AbsoluteFill style={{ background: '#000' }}>
    <style>{FONTS}</style>
    <Audio src={staticFile(VOICE_FILE)} />
    <Sequence durationInFrames={C.picture}><SceneShopIntro /></Sequence>
    <Sequence from={C.picture} durationInFrames={C.but - C.picture}><SceneNumbers /></Sequence>
    <Sequence from={C.but - 6}><SceneShopFire /></Sequence>
    {/* # Sound effects on the same cues */}
    {[[C.people, 'swish', 0.35], [C.earns, 'tick', 0.6], [C.buyers, 'whoosh', 0.35], [C.dont, 'impact', 0.55],
      [C.picture - 4, 'whoosh', 0.4], [C.shop, 'swish', 0.35], [C.three, 'swish', 0.4], [C.three2, 'swish', 0.4],
      [C.one, 'whoosh', 0.3], [C.million, 'tick', 0.6], [C.but - 6, 'whoosh', 0.4], [C.deal, 'swish', 0.45],
      [C.flames - 2, 'impact', 0.6]].map(([at, n, v], i) => (
      <Sequence key={i} from={at as number}><Audio src={sfx(n as string)} volume={v as number} /></Sequence>
    ))}
  </AbsoluteFill>
)
export const AluxSyncFrames = END
