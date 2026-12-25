// # THROWAWAY SPIKE v2 (2026-10-23): premium-style data graphics sample.
// # Learned from top channels: graphics live inside footage, a camera
// # that follows the action then pulls back, weighted motion (overshoot,
// # stagger), a hit on the key number, and sound timed to every move.
import React from 'react'
import {
  AbsoluteFill, Audio, Easing, interpolate, OffthreadVideo, Sequence, spring,
  staticFile, useCurrentFrame, useVideoConfig,
} from 'remotion'

const C = {
  text: '#F4F4F5', dim: '#9097A1', gold: '#E9B949', red: '#F0454B',
}
const FONTS = `
@font-face{font-family:'Bebas Neue';src:url('${staticFile('fonts/BebasNeue-Regular.ttf')}');}
@font-face{font-family:'Inter';src:url('${staticFile('fonts/Inter-Variable.ttf')}');font-weight:100 900;}
@font-face{font-family:'JB';src:url('${staticFile('fonts/JetBrainsMono-Bold.ttf')}');font-weight:700;}
`
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const
const out = Easing.bezier(0.16, 1, 0.3, 1)
const sfx = (name: string) => staticFile(`spike/${name}.wav`)

// ============================================================
// SHARED: footage world, grain, vignette, shake, flash, entry
// ============================================================
const World: React.FC<{
  bg: string; tint: string; shakeAt?: number; flashAt?: number; children: React.ReactNode
}> = ({ bg, tint, shakeAt, flashAt, children }) => {
  const f = useCurrentFrame()
  const { durationInFrames: d } = useVideoConfig()
  // # Entry: zoom-through from 1.15 with blur; exit: fade
  const enter = interpolate(f, [0, 12], [0, 1], { ...clamp, easing: out })
  const exitO = interpolate(f, [d - 8, d], [1, 0], clamp)
  // # Shake: decaying jitter after the key moment
  const s = shakeAt !== undefined && f >= shakeAt ? Math.max(0, 1 - (f - shakeAt) / 12) : 0
  const jx = s * 14 * Math.sin(f * 2.7), jy = s * 10 * Math.cos(f * 3.3)
  const flash = flashAt !== undefined ? interpolate(f, [flashAt, flashAt + 2, flashAt + 10], [0, 0.35, 0], clamp) : 0
  return (
    <AbsoluteFill style={{ background: '#000', opacity: exitO }}>
      <AbsoluteFill style={{ transform: `translate(${jx}px,${jy}px) scale(${1.15 - 0.15 * enter})`, filter: `blur(${(1 - enter) * 12}px)` }}>
        {/* # Footage: dark, soft, slowly drifting — the graphic sits in a real place */}
        <AbsoluteFill style={{ transform: `scale(${1.1 + f * 0.0006})` }}>
          <OffthreadVideo src={staticFile(`spike/${bg}`)} muted
            style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(7px) saturate(0.35) brightness(0.32)' }} />
        </AbsoluteFill>
        <AbsoluteFill style={{ background: tint, mixBlendMode: 'soft-light' }} />
        {children}
      </AbsoluteFill>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.9) 100%)' }} />
      <svg width="100%" height="100%" style={{ position: 'absolute', opacity: 0.1, mixBlendMode: 'screen' }}>
        <filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.85" seed={f % 24} /></filter>
        <rect width="100%" height="100%" filter="url(#g)" />
      </svg>
      <AbsoluteFill style={{ background: '#fff', opacity: flash, mixBlendMode: 'overlay' }} />
    </AbsoluteFill>
  )
}

const Kicker: React.FC<{ text: string; source: string }> = ({ text, source }) => {
  const f = useCurrentFrame()
  const o = interpolate(f, [8, 20], [0, 1], clamp)
  return (
    <>
      <div style={{ position: 'absolute', left: 130, top: 96, opacity: o, transform: `translateX(${(1 - o) * -20}px)`,
        display: 'flex', alignItems: 'center', gap: 18, fontFamily: 'Inter', fontWeight: 700, fontSize: 26, letterSpacing: 7, color: C.text }}>
        <div style={{ width: 6, height: 30, background: C.gold }} />{text}
      </div>
      <div style={{ position: 'absolute', right: 130, bottom: 64, opacity: o * 0.9, fontFamily: 'Inter', fontWeight: 500, fontSize: 24, color: '#B4BAC3' }}>{source}</div>
    </>
  )
}

// ============================================================
// 1. LINE CHART — camera follows the tip, then pulls back
// ============================================================
const BTC = [33, 45, 59, 58, 37, 35, 42, 47, 44, 61, 69, 46, 38, 43, 46, 38, 32, 20, 23, 20, 19, 21, 17, 16.5]
const PEAK = 10
const DRAW_END = 118
const LineChart: React.FC = () => {
  const f = useCurrentFrame()
  const { fps } = useVideoConfig()
  const W = 1600, H = 560, X0 = 160, Y0 = 300
  const pts = BTC.map((v, i) => [X0 + (i / (BTC.length - 1)) * W, Y0 + H - (v / 80) * H])
  const p = interpolate(f, [14, DRAW_END], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) })
  const upto = p * (BTC.length - 1)
  const i = Math.min(Math.floor(upto), BTC.length - 2), t = upto - i
  const shown = pts.slice(0, i + 1)
  shown.push([pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t])
  const tip = shown[shown.length - 1]
  const price = BTC[i] + (BTC[i + 1] - BTC[i]) * t
  const falling = upto > PEAK
  const path = (q: number[][]) => q.map((x, k) => `${k ? 'L' : 'M'}${x[0].toFixed(1)},${x[1].toFixed(1)}`).join(' ')
  const up = path(shown.slice(0, PEAK + 1)), down = falling ? path(shown.slice(PEAK)) : ''

  // # Camera: zoomed in on the tip while drawing, pulls back to the whole crash
  const back = spring({ frame: f - DRAW_END, fps, config: { damping: 200 }, durationInFrames: 30 })
  const zoom = 1.75 - 0.75 * back
  const camX = (960 - tip[0] * zoom) * (1 - back) + (960 - 960) * back
  const camY = (560 - tip[1] * zoom) * (1 - back) + 0 * back
  const tilt = interpolate(f, [0, DRAW_END + 30], [-7, 0], clamp)

  // # Peak annotation: ring draws on, label pops with overshoot
  const peakF = 14 + ((PEAK / (BTC.length - 1)) ** 0.62) * (DRAW_END - 14)
  const ring = interpolate(f, [peakF, peakF + 12], [0, 1], clamp)
  const pop = spring({ frame: f - peakF, fps, config: { damping: 11, stiffness: 160 } })
  // # Final stamp: -77% slams in after the pull-back
  const stampF = DRAW_END + 22
  const stamp = spring({ frame: f - stampF, fps, config: { damping: 12, stiffness: 220 } })

  return (
    <World bg="bg_trading.mp4" tint="rgba(233,185,73,0.25)" shakeAt={stampF + 2} flashAt={stampF + 2}>
      <AbsoluteFill style={{ perspective: 1800 }}>
        <AbsoluteFill style={{ transformOrigin: '0 0', transform: `translate(${camX}px,${camY}px) scale(${zoom}) rotateY(${tilt}deg)` }}>
          <svg width={1920} height={1080} style={{ position: 'absolute', overflow: 'visible' }}>
            <defs>
              <linearGradient id="ar" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={falling ? C.red : C.gold} stopOpacity={0.3} />
                <stop offset="100%" stopColor={falling ? C.red : C.gold} stopOpacity={0} />
              </linearGradient>
              <filter id="gl" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="9" /></filter>
            </defs>
            {[0, 1, 2, 3, 4].map((k) => (
              <g key={k}>
                <line x1={X0} x2={X0 + W} y1={Y0 + (H / 4) * k} y2={Y0 + (H / 4) * k} stroke="rgba(255,255,255,0.07)" strokeWidth={1.5} strokeDasharray="4 10" />
                <text x={X0 - 20} y={Y0 + (H / 4) * k + 8} textAnchor="end" fill={C.dim} style={{ fontFamily: 'JB', fontSize: 20 }}>
                  ${80 - k * 20}K
                </text>
              </g>
            ))}
            <path d={`${path(shown)} L${tip[0]},${Y0 + H} L${X0},${Y0 + H} Z`} fill="url(#ar)" />
            {[[up, C.gold], [down, C.red]].map(([d, c]) => d ? (
              <g key={c}>
                <path d={d} stroke={c} strokeWidth={14} fill="none" filter="url(#gl)" opacity={0.75} />
                <path d={d} stroke={c} strokeWidth={5} fill="none" strokeLinejoin="round" strokeLinecap="round" />
              </g>) : null)}
            {/* # Tip: glowing dot with a pulse ring */}
            <circle cx={tip[0]} cy={tip[1]} r={24 + 10 * Math.sin(f / 3)} fill={falling ? C.red : C.gold} opacity={0.18} />
            <circle cx={tip[0]} cy={tip[1]} r={10} fill="#fff" />
            <g opacity={ring}>
              <circle cx={pts[PEAK][0]} cy={pts[PEAK][1]} r={30} fill="none" stroke={C.gold} strokeWidth={3}
                strokeDasharray={190} strokeDashoffset={190 * (1 - ring)} transform={`rotate(-90 ${pts[PEAK][0]} ${pts[PEAK][1]})`} />
            </g>
            <g transform={`translate(${pts[PEAK][0]} ${pts[PEAK][1] - 62}) scale(${pop})`}>
              <rect x={-118} y={-38} width={236} height={56} rx={6} fill={C.gold} />
              <text x={0} y={6} textAnchor="middle" fill="#111" style={{ fontFamily: 'Bebas Neue', fontSize: 44, letterSpacing: 1 }}>PEAK $69,000</text>
            </g>
          </svg>
          {/* # Live price riding the tip */}
          <div style={{ position: 'absolute', left: tip[0] + 30, top: tip[1] - 64, opacity: 1 - back, fontFamily: 'JB', fontWeight: 700,
            fontSize: 38, color: '#fff', background: falling ? C.red : 'rgba(0,0,0,0.55)', padding: '4px 12px', borderRadius: 4 }}>
            ${Math.round(price * 1000).toLocaleString('en-US')}
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
      <div style={{ position: 'absolute', right: 150, top: 300, transform: `scale(${2.2 - 1.2 * stamp}) rotate(-6deg)`, opacity: Math.min(1, stamp * 2),
        fontFamily: 'Bebas Neue', fontSize: 190, color: C.red, textShadow: '0 0 40px rgba(240,69,75,0.6)', lineHeight: 1 }}>−77%</div>
      <Kicker text="BITCOIN · 2021 – 2022" source="Approximate monthly closes · sample only" />
      {Array.from({ length: 12 }, (_, k) => (
        <Sequence key={k} from={14 + k * 9} durationInFrames={6}><Audio src={sfx('tick')} volume={0.35} /></Sequence>
      ))}
      <Sequence from={Math.round(peakF)}><Audio src={sfx('swish')} volume={0.8} /></Sequence>
      <Sequence from={DRAW_END - 4}><Audio src={sfx('whoosh')} volume={0.7} /></Sequence>
      <Sequence from={stampF}><Audio src={sfx('impact')} volume={0.9} /></Sequence>
    </World>
  )
}

// ============================================================
// 2. ROLLING DIGITS — slot-machine counter that slams into place
// ============================================================
const Digit: React.FC<{ to: number; settle: number }> = ({ to, settle }) => {
  const f = useCurrentFrame()
  const spins = 3
  const pos = interpolate(f, [6, settle], [0, spins * 10 + to], { ...clamp, easing: out })
  const speed = Math.abs(interpolate(f + 1, [6, settle], [0, spins * 10 + to], { ...clamp, easing: out }) - pos)
  const h = 170
  return (
    <div style={{ height: h, overflow: 'hidden', width: 96 }}>
      <div style={{ transform: `translateY(${-(pos % 10) * h}px)`, filter: `blur(${Math.min(8, speed * 6)}px)` }}>
        {[...Array(11)].map((_, k) => <div key={k} style={{ height: h, textAlign: 'center' }}>{k % 10}</div>)}
      </div>
    </div>
  )
}
const Counter: React.FC = () => {
  const f = useCurrentFrame()
  const { fps } = useVideoConfig()
  const chars = '$8,000,000,000'.split('')
  let n = 0
  const landF = 6 + 40 + 9 * 3
  const land = spring({ frame: f - landF, fps, config: { damping: 9, stiffness: 200 } })
  const sub = interpolate(f, [landF + 6, landF + 18], [0, 1], clamp)
  return (
    <World bg="bg_city.mp4" tint="rgba(240,69,75,0.35)" shakeAt={landF} flashAt={landF}>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
        <div style={{ display: 'flex', fontFamily: 'JB', fontWeight: 700, fontSize: 160, lineHeight: '170px', color: '#fff',
          transform: `scale(${1 + 0.06 * Math.sin(Math.min(1, land) * Math.PI)})`,
          textShadow: `0 0 ${50 * Math.min(1, land)}px rgba(240,69,75,0.7)` }}>
          {chars.map((c, k) => /\d/.test(c)
            ? <Digit key={k} to={+c} settle={6 + 40 + (n++) * 3} />
            : <div key={k} style={{ width: c === ',' ? 50 : 96, fontFamily: c === ',' ? 'Inter' : undefined, textAlign: 'center', color: c === '$' ? C.red : '#fff' }}>{c}</div>)}
        </div>
        <div style={{ marginTop: 34, opacity: sub, transform: `translateY(${(1 - sub) * 24}px)`, fontFamily: 'Inter', fontWeight: 600, fontSize: 44, color: C.text }}>
          missing from <span style={{ background: C.red, padding: '2px 14px', color: '#fff' }}>customer accounts</span>
        </div>
      </AbsoluteFill>
      <Kicker text="FTX · NOVEMBER 2022" source="Source: FTX bankruptcy filings (sample)" />
      <Sequence from={4}><Audio src={sfx('drone')} volume={0.6} /></Sequence>
      {Array.from({ length: 14 }, (_, k) => (
        <Sequence key={k} from={8 + k * 4} durationInFrames={5}><Audio src={sfx('tick')} volume={0.25} /></Sequence>
      ))}
      <Sequence from={landF - 1}><Audio src={sfx('impact')} volume={1} /></Sequence>
    </World>
  )
}

// ============================================================
// 3. 3D BARS — perspective floor, overshoot, camera dolly
// ============================================================
const CRASHES = [{ y: '2014', v: 86 }, { y: '2018', v: 84 }, { y: '2022', v: 77 }]
const Bars: React.FC = () => {
  const f = useCurrentFrame()
  const { fps } = useVideoConfig()
  const dolly = interpolate(f, [0, 120], [0, 1], clamp)
  return (
    <World bg="bg_trading.mp4" tint="rgba(240,69,75,0.22)">
      <AbsoluteFill style={{ perspective: 1400, perspectiveOrigin: '50% 30%' }}>
        <div style={{ position: 'absolute', left: 260, right: 260, top: 250, transformStyle: 'preserve-3d',
          transform: `rotateX(${14 - 6 * dolly}deg) rotateY(${-16 + 10 * dolly}deg) translateZ(${-80 + 120 * dolly}px)`,
          display: 'flex', flexDirection: 'column', gap: 64 }}>
          {CRASHES.map((c, k) => {
            const g = spring({ frame: f - 14 - k * 12, fps, config: { damping: 13, stiffness: 120 } })
            return (
              <div key={c.y} style={{ display: 'flex', alignItems: 'center', gap: 36, opacity: Math.min(1, g * 3) }}>
                <div style={{ width: 140, fontFamily: 'Bebas Neue', fontSize: 80, color: C.text }}>{c.y}</div>
                <div style={{ flex: 1, height: 96, position: 'relative' }}>
                  <div style={{ position: 'absolute', inset: 0, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }} />
                  <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${c.v * g}%`,
                    background: `linear-gradient(180deg, #FF6B70 0%, ${C.red} 45%, #A9262B 100%)`,
                    boxShadow: '0 0 40px rgba(240,69,75,0.55), inset 0 2px 0 rgba(255,255,255,0.35)' }} />
                  {/* # Reflection on the floor */}
                  <div style={{ position: 'absolute', left: 0, top: 100, height: 40, width: `${c.v * g}%`,
                    background: 'linear-gradient(180deg, rgba(240,69,75,0.25), transparent)', filter: 'blur(4px)' }} />
                </div>
                <div style={{ width: 210, textAlign: 'right', fontFamily: 'Bebas Neue', fontSize: 96, color: C.red }}>
                  −{Math.round(c.v * Math.min(1, g))}%
                </div>
              </div>
            )
          })}
        </div>
      </AbsoluteFill>
      <Kicker text="EVERY BITCOIN CRASH · PEAK TO BOTTOM" source="Approximate drawdowns · sample only" />
      {CRASHES.map((_, k) => <Sequence key={k} from={12 + k * 12}><Audio src={sfx('swish')} volume={0.7} /></Sequence>)}
      <Sequence from={0}><Audio src={sfx('whoosh')} volume={0.5} /></Sequence>
    </World>
  )
}

export const Sample: React.FC = () => (
  <AbsoluteFill style={{ background: '#000' }}>
    <style>{FONTS}</style>
    <Sequence durationInFrames={180}><LineChart /></Sequence>
    <Sequence from={180} durationInFrames={125}><Counter /></Sequence>
    <Sequence from={305} durationInFrames={125}><Bars /></Sequence>
  </AbsoluteFill>
)
