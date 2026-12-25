// ============================================================
// INK FRAME — the layer that sits on top of every ink-style shot (ref5 layout,
// measured in research/references/viral_short/owner_refs/ref5/NOTES.md §2):
//   • paper band at the top (0–330 px) fading into the picture by ~470 px
//   • chapter tag  "// 03 — the first payday"  (mono, grey)
//   • headline caption: phrase builds word by word ON the spoken word, normal words in
//     Manrope, key words in red italic serif (Instrument Serif), numbers as digits
//   • paper again under the picture (bottom 280 px stays clean for the Shorts UI)
//   • small CapitalCode watermark
// Plus the two special transitions: cloud-iris flashback frame + halftone dot wipe.
// ============================================================
import React from 'react'
import { INK, PAPER, PAPER2, RED, clamp01, ease } from './kit'

export const BAND = { top: 330, fade: 150, bottom: 1640 }

// ------------------------------------------------------------ caption data
export type Word = { t: string; s: number; e: number }
export type Tok = { text: string; s: number; key: boolean }
export type Phrase = { toks: Tok[]; s: number; end: number }
// # ranges = [first, last] word index per phrase; merges = spoken words shown as one token
// # (e.g. "forty thousand dollars" → "$40,000"); keys = word indices shown in red italic
export const buildPhrases = (w: Word[], ranges: [number, number][], merges: { from: number; to: number; text: string }[], keys: number[]): Phrase[] => {
  const out: Phrase[] = ranges.map(([a, b]) => {
    const toks: Tok[] = []
    for (let i = a; i <= b; i++) {
      const m = merges.find((x) => x.from === i)
      if (m) { toks.push({ text: m.text, s: w[i].s, key: keys.includes(i) }); i = m.to; continue }
      toks.push({ text: w[i].t, s: w[i].s, key: keys.includes(i) })
    }
    return { toks, s: w[a].s, end: w[b].e }
  })
  return out
}

// ------------------------------------------------------------ the frame layer
export const Frame: React.FC<{
  t: number; phrases: Phrase[]; chapters: [number, string][]; bottom?: number; hideBottom?: boolean
}> = ({ t, phrases, chapters, bottom = BAND.bottom, hideBottom = false }) => {
  // # the phrase on screen: from its first word until the next phrase starts (or 0.5 s after it ends)
  const i = phrases.findIndex((p, k) => t >= p.s - 0.02 && t < Math.min(phrases[k + 1]?.s ?? Infinity, p.end + 0.6))
  const ph = i >= 0 ? phrases[i] : null
  const chap = [...chapters].reverse().find((c) => t >= c[0])?.[1] ?? chapters[0][1]
  // # chapter number = position among the DISTINCT chapter names (chapters has one entry per sentence; counting entries gave 01, 05, 10…)
  const names = chapters.map((c) => c[1]).filter((n, k, all) => all.indexOf(n) === k)
  const num = String(names.indexOf(chap) + 1).padStart(2, '0')
  return (
    <>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id="bandFade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={PAPER} stopOpacity={1} /><stop offset="0.55" stopColor={PAPER} stopOpacity={0.75} /><stop offset="1" stopColor={PAPER} stopOpacity={0} />
          </linearGradient>
          <pattern id="paperTexF" width={14} height={14} patternUnits="userSpaceOnUse">
            <circle cx={3} cy={3} r={1.1} fill="#D6D2C2" opacity={0.6} /><circle cx={10} cy={10} r={0.8} fill="#D6D2C2" opacity={0.45} />
          </pattern>
        </defs>
        <rect x={0} y={0} width={1080} height={BAND.top} fill={PAPER} />
        <rect x={0} y={BAND.top} width={1080} height={BAND.fade} fill="url(#bandFade)" />
        <rect x={0} y={0} width={1080} height={BAND.top} fill="url(#paperTexF)" />
        {!hideBottom && <g>
          <rect x={0} y={bottom} width={1080} height={1920 - bottom} fill={PAPER2} />
          <rect x={0} y={bottom} width={1080} height={1920 - bottom} fill="url(#paperTexF)" />
          <rect x={0} y={bottom} width={1080} height={4} fill={INK} opacity={0.85} />
        </g>}
        <text x={540} y={bottom - 26} textAnchor="middle" fill={INK} opacity={0.3} style={{ fontFamily: 'Manrope', fontWeight: 700, fontSize: 28, letterSpacing: 1 }}>@capitalcode</text>
      </svg>
      {/* # chapter tag */}
      <div style={{ position: 'absolute', left: 132, top: 124, fontFamily: 'JetBrains Mono', fontWeight: 400, fontSize: 25, color: '#8D8A80', letterSpacing: 0.5 }}>
        {`// ${num} — ${chap}`}
      </div>
      {/* # headline caption */}
      {ph && <div style={{ position: 'absolute', left: 132, top: 210, width: 830, lineHeight: 1.08, fontFamily: 'Manrope', fontWeight: 600, fontSize: 68, color: INK, letterSpacing: -0.6 }}>
        {ph.toks.map((tk, k) => {
          // # each word fades in over 0.1 s on the moment it is spoken (light grey → full colour)
          const a = clamp01((t - tk.s + 0.03) / 0.1)
          if (t < tk.s - 0.03) return <span key={k} style={{ opacity: 0 }}>{(k ? ' ' : '') + tk.text}</span>
          const col = tk.key ? RED : INK
          return <span key={k}>
            {k ? ' ' : ''}
            <span style={tk.key
              ? { fontFamily: 'Instrument Serif', fontWeight: 400, fontSize: 84, letterSpacing: -0.5, color: col, opacity: 0.35 + 0.65 * a }
              : { color: col, opacity: 0.35 + 0.65 * a }}>{tk.text}</span>
          </span>
        })}
      </div>}
    </>
  )
}

// ------------------------------------------------------------ transitions
// # cloud-iris: a white puffy cloud frame grows in from the edges (ref5 flashback "if this were an apartment")
export const CloudFrame: React.FC<{ k: number; top?: number; bottom?: number }> = ({ k, top = 300, bottom = BAND.bottom }) => {
  if (k <= 0) return null
  const th = 95 * ease(k)
  const bumps = (x0: number, side: 1 | -1) => {
    let d = `M${side > 0 ? 0 : 1080} ${top} H${x0}`
    const n = 12, h = (bottom - top) / n
    for (let i = 0; i < n; i++) d += ` Q${x0 + side * th * 0.55} ${top + h * (i + 0.5)} ${x0} ${top + h * (i + 1)}`
    return d + ` H${side > 0 ? 0 : 1080} Z`
  }
  return <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
    <path d={bumps(th * 0.6, 1)} fill="#FFFFFF" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d={bumps(1080 - th * 0.6, -1)} fill="#FFFFFF" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  </svg>
}
// # halftone wipe: black dots grow to cover the frame, then shrink to reveal the next shot (ref5 55.5 s)
// # k: 0 → 1 cover (first half), then 1 → 0 reveal; sweep from top-left
export const HalftoneWipe: React.FC<{ k: number }> = ({ k }) => {
  if (k <= 0) return null
  const P = 44
  const dots: React.ReactNode[] = []
  for (let y = 0; y <= 1920 + P; y += P) for (let x = 0; x <= 1080 + P; x += P) {
    const off = ((x / 1080) * 0.35 + (y / 1920) * 0.65) * 0.5
    const r = clamp01((k - off) / 0.5) * P * 0.78
    if (r > 0.5) dots.push(<circle key={`${x}-${y}`} cx={x + ((y / P) % 2 ? P / 2 : 0)} cy={y} r={r} fill={INK} />)
  }
  return <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>{dots}</svg>
}
