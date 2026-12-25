// # THROWAWAY SPIKE (2026-10-23): Alux dark style, drawn entirely in code.
// # Scene 1: line-art office, character at a laptop, small living motion.
// # Scene 2: infographic slide that builds as the voice would say it.
import React from 'react'
import {
  AbsoluteFill, Audio, Easing, interpolate, Sequence, spring, staticFile,
  useCurrentFrame, useVideoConfig,
} from 'remotion'

const K = {
  bg: '#05070C', line: '#1E6FA8', lineDim: '#123B5C', blue: '#2AA8F2', blueDeep: '#0F5E9C',
  skin: '#0B1624', gold: '#E9B949', green: '#3DDC97', text: '#E8EEF5', dim: '#7C8A9A', red: '#E2575C',
}
const FONTS = `
@font-face{font-family:'Inter';src:url('${staticFile('fonts/Inter-Variable.ttf')}');font-weight:100 900;}
`
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const
const out = Easing.bezier(0.16, 1, 0.3, 1)
const sfx = (n: string) => staticFile(`spike/${n}.wav`)

// ============================================================
// SCENE 1 — office at night
// ============================================================
const Office: React.FC = () => {
  const f = useCurrentFrame()
  const { durationInFrames: d } = useVideoConfig()
  // # Slow camera push + drift; fade in/out
  const cam = interpolate(f, [0, d], [1, 1.08])
  const drift = interpolate(f, [0, d], [0, -30])
  const o = interpolate(f, [0, 14, d - 10, d], [0, 1, 1, 0], clamp)
  // # Living details: lamp flicker, typing hands, screen glow, head nod
  const flick = 0.85 + 0.15 * Math.abs(Math.sin(f * 0.9) * Math.sin(f * 0.37))
  const typeL = Math.sin(f * 1.3) > 0.2 ? -4 : 0
  const typeR = Math.sin(f * 1.3 + 2) > 0.2 ? -4 : 0
  const nod = Math.sin(f / 22) * 2
  const glow = 0.55 + 0.1 * Math.sin(f / 9)
  const L = { stroke: K.line, strokeWidth: 2, fill: 'none' } as const
  const Ld = { stroke: K.lineDim, strokeWidth: 2, fill: 'none' } as const
  return (
    <AbsoluteFill style={{ background: K.bg, opacity: o }}>
      <AbsoluteFill style={{ transform: `scale(${cam}) translateX(${drift}px)` }}>
        <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
          <defs>
            <radialGradient id="lamp" cx="0.5" cy="0" r="1">
              <stop offset="0%" stopColor="#FFE7A8" stopOpacity={0.55 * flick} />
              <stop offset="100%" stopColor="#FFE7A8" stopOpacity={0} />
            </radialGradient>
            <radialGradient id="screen" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0%" stopColor={K.blue} stopOpacity={glow} />
              <stop offset="100%" stopColor={K.blue} stopOpacity={0} />
            </radialGradient>
            <linearGradient id="shirt" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#4CC3FF" />
              <stop offset="55%" stopColor={K.blue} />
              <stop offset="100%" stopColor={K.blueDeep} />
            </linearGradient>
            <linearGradient id="head" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1B2D44" />
              <stop offset="100%" stopColor={K.skin} />
            </linearGradient>
          </defs>

          {/* # Back wall: windows with blinds, shelves, cabinet — thin line art */}
          {[0, 1, 2].map((k) => (
            <g key={k}>
              <rect x={150 + k * 190} y={170} width={170} height={230} {...Ld} />
              {[...Array(9)].map((_, j) => <line key={j} x1={150 + k * 190} x2={320 + k * 190} y1={190 + j * 24} y2={190 + j * 24} stroke={K.lineDim} strokeWidth={1} />)}
            </g>
          ))}
          <rect x={1380} y={430} width={360} height={300} {...Ld} />
          <line x1={1560} x2={1560} y1={430} y2={730} {...Ld} />
          <circle cx={1540} cy={580} r={5} fill={K.lineDim} /><circle cx={1580} cy={580} r={5} fill={K.lineDim} />
          {[0, 1].map((k) => <line key={k} x1={1380} x2={1740} y1={300 + k * 70} y2={300 + k * 70} {...Ld} />)}
          {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={1400 + k * 26} y={248 + (k % 2) * 6} width={18} height={52 - (k % 2) * 6} {...Ld} />)}

          {/* # Brand poster on the wall */}
          <rect x={1140} y={160} width={170} height={220} fill="#0A1220" stroke={K.gold} strokeWidth={3} />
          <text x={1225} y={202} textAnchor="middle" fill={K.text} style={{ fontFamily: 'Inter', fontWeight: 800, fontSize: 26, letterSpacing: 2 }}>CAPITAL</text>
          <text x={1225} y={232} textAnchor="middle" fill={K.gold} style={{ fontFamily: 'Inter', fontWeight: 800, fontSize: 26, letterSpacing: 2 }}>CODE</text>
          <path d="M1175 360 Q1225 270 1275 360 Z" fill="url(#shirt)" />
          <circle cx={1225} cy={290} r={24} fill="url(#head)" stroke={K.blue} strokeWidth={2} />

          {/* # Lamp: line art body + warm light cone */}
          <path d="M600 700 L600 560 L660 500" {...L} />
          <path d="M640 480 L700 480 L690 515 L650 515 Z" fill="#0A1220" stroke={K.line} strokeWidth={2} />
          <path d="M650 515 L560 780 L860 780 L690 515 Z" fill="url(#lamp)" />
          <ellipse cx={600} cy={702} rx={40} ry={8} {...L} />

          {/* # Plant */}
          {[[-40, -110], [-10, -140], [20, -120], [45, -95], [-55, -80]].map(([dx, dy], k) => (
            <path key={k} d={`M1270 700 Q${1270 + dx / 2} ${700 + dy / 2} ${1270 + dx} ${700 + dy}`} stroke="#3BAA6E" strokeWidth={6} fill="none"
              transform={`rotate(${Math.sin(f / 30 + k) * 2} 1270 700)`} />
          ))}
          <path d="M1245 700 L1295 700 L1288 735 L1252 735 Z" fill="#0A1220" stroke={K.line} strokeWidth={2} />

          {/* # Character: body behind the desk, head with glasses, hands typing */}
          <g transform={`translate(0 ${nod * 0.3})`}>
            <path d="M840 740 Q840 600 960 585 Q1080 600 1080 740 Z" fill="url(#shirt)" />
            <path d="M930 590 L960 640 L990 590" fill="none" stroke="#DDEFFF" strokeWidth={4} />
            <g transform={`rotate(${nod} 960 540)`}>
              <ellipse cx={960} cy={525} rx={52} ry={62} fill="url(#head)" stroke={K.blue} strokeWidth={2} />
              <path d="M908 505 Q960 455 1012 505 Q1000 470 960 462 Q920 470 908 505 Z" fill="#0F3A5E" />
              <circle cx={940} cy={530} r={14} fill="none" stroke="#9FD8FF" strokeWidth={3} />
              <circle cx={980} cy={530} r={14} fill="none" stroke="#9FD8FF" strokeWidth={3} />
              <line x1={954} x2={966} y1={530} y2={530} stroke="#9FD8FF" strokeWidth={3} />
            </g>
            <ellipse cx={905 + typeL / 2} cy={742 + typeL} rx={26} ry={12} fill={K.blueDeep} />
            <ellipse cx={1015 + typeR / 2} cy={742 + typeR} rx={26} ry={12} fill={K.blueDeep} />
          </g>

          {/* # Desk + laptop (screen glow lights the character) */}
          <ellipse cx={960} cy={700} rx={150} ry={60} fill="url(#screen)" />
          <path d="M880 660 L1040 660 L1050 745 L870 745 Z" fill="#0A1220" stroke={K.line} strokeWidth={2} />
          <circle cx={960} cy={702} r={8} fill={K.gold} opacity={0.9} />
          <rect x={380} y={750} width={1160} height={22} fill="#0A1220" stroke={K.line} strokeWidth={2} />
          <path d="M420 772 L420 960 M1500 772 L1500 960" {...L} />
          <rect x={1260} y={772} width={240} height={150} {...L} />
          <line x1={1260} x2={1500} y1={847} y2={847} {...L} />
          {/* # Floor line */}
          <line x1={0} x2={1920} y1={960} y2={960} stroke={K.lineDim} strokeWidth={2} />
        </svg>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 55%, transparent 45%, rgba(0,0,0,0.75) 100%)' }} />
    </AbsoluteFill>
  )
}

// ============================================================
// SCENE 2 — infographic slide that builds step by step
// ============================================================
const Slide: React.FC = () => {
  const f = useCurrentFrame()
  const { fps, durationInFrames: d } = useVideoConfig()
  const o = interpolate(f, [0, 10, d - 10, d], [0, 1, 1, 0], clamp)
  const step = (at: number) => spring({ frame: f - at, fps, config: { damping: 200 }, durationInFrames: 18 })
  const head = step(6), a = step(30), x = step(75), arrow = interpolate(f, [120, 145], [0, 1], { ...clamp, easing: out }), b = step(140), note = step(200)
  const count = Math.round(interpolate(f, [140, 175], [0, 1.05], { ...clamp, easing: out }) * 100) / 100
  const item = (s: number) => ({ opacity: s, transform: `translateY(${(1 - s) * 18}px)` })
  return (
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, #0A111C 0%, #060A11 100%)', opacity: o, fontFamily: 'Inter' }}>
      <div style={{ position: 'absolute', left: 150, top: 150, ...item(head) }}>
        <div style={{ width: 70, height: 3, background: K.blue, marginBottom: 22 }} />
        <div style={{ fontSize: 44, fontWeight: 700, color: K.text }}>A million-dollar starting point</div>
      </div>
      <div style={{ position: 'absolute', left: 150, top: 470, display: 'flex', alignItems: 'center', gap: 70 }}>
        <div style={item(a)}>
          <div style={{ fontSize: 110, fontWeight: 800, color: K.blue }}>$350k</div>
          <div style={{ fontSize: 22, letterSpacing: 4, color: K.dim, marginTop: 6 }}>YEARLY OWNER EARNINGS</div>
        </div>
        <div style={{ ...item(x), fontSize: 80, fontWeight: 700, color: K.text }}>× 3</div>
        <svg width={220} height={40} style={{ opacity: arrow ? 1 : 0 }}>
          <line x1={0} y1={20} x2={200 * arrow} y2={20} stroke={K.dim} strokeWidth={4} />
          <path d={`M${200 * arrow - 14} 8 L${200 * arrow + 4} 20 L${200 * arrow - 14} 32`} fill="none" stroke={K.dim} strokeWidth={4} opacity={arrow > 0.9 ? 1 : 0} />
        </svg>
        <div style={item(b)}>
          <div style={{ fontSize: 110, fontWeight: 800, color: K.green }}>${count.toFixed(2)}m</div>
          <div style={{ fontSize: 22, letterSpacing: 4, color: K.dim, marginTop: 6 }}>ILLUSTRATIVE SALE PRICE</div>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 150, top: 760, fontSize: 30, color: K.gold, ...item(note) }}>
        The multiple depends on what kind of business it is.
      </div>
      <div style={{ position: 'absolute', left: 150, bottom: 60, fontSize: 18, color: K.dim, opacity: head }}>
        Illustrative example · sample only
      </div>
      {[30, 75, 140].map((t) => <Sequence key={t} from={t - 2}><Audio src={sfx('swish')} volume={0.45} /></Sequence>)}
      <Sequence from={118}><Audio src={sfx('whoosh')} volume={0.35} /></Sequence>
      <Sequence from={172}><Audio src={sfx('tick')} volume={0.6} /></Sequence>
    </AbsoluteFill>
  )
}

// ============================================================
// CHAPTER CARD between them ("01 How the price is worked out")
// ============================================================
const Chapter: React.FC = () => {
  const f = useCurrentFrame()
  const { fps, durationInFrames: d } = useVideoConfig()
  const s = spring({ frame: f - 4, fps, config: { damping: 200 }, durationInFrames: 20 })
  const o = interpolate(f, [d - 8, d], [1, 0], clamp)
  return (
    <AbsoluteFill style={{ background: '#060A11', opacity: o, fontFamily: 'Inter', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 60 }}>
        <div style={{ fontSize: 120, fontWeight: 800, color: K.blue, transform: `translateX(${(1 - s) * -40}px)`, opacity: s }}>01</div>
        <div style={{ fontSize: 46, fontWeight: 600, color: K.text, clipPath: `inset(0 ${(1 - s) * 100}% 0 0)` }}>How the price is worked out</div>
      </div>
      <Sequence from={2}><Audio src={sfx('whoosh')} volume={0.4} /></Sequence>
    </AbsoluteFill>
  )
}

export const AluxStyle: React.FC = () => (
  <AbsoluteFill style={{ background: '#000' }}>
    <style>{FONTS}</style>
    <Sequence durationInFrames={240}><Office /></Sequence>
    <Sequence from={240} durationInFrames={75}><Chapter /></Sequence>
    <Sequence from={315} durationInFrames={285}><Slide /></Sequence>
  </AbsoluteFill>
)
