// ============================================================
// INK REEL — the generic composer for an ink-style video. A video file only declares:
//   words (voice timings), sentences (script with caption markup), shots (frame → component),
//   sfx, and the special transitions; this file does the rest (camera wrapper lives in the shots,
//   frame layer, captions, chapter tags, halftone wipes, cloud flashback frames, voice + SFX + music).
// ============================================================
import React from 'react'
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from 'remotion'
import { InkDefs, C, clamp01 } from './kit'
import { Frame, HalftoneWipe, CloudFrame, type Word } from './Frame'
import { inkPhrases, type InkSentence } from './captions'

export type InkShot = React.FC<{ f: number }>
export type InkReelDef = {
  frames: number
  voice: string                                   // # path under public/
  words: Word[]
  sentences: InkSentence[]
  shots: [from: number, shot: InkShot][]          // # sorted by frame
  sfx: [frame: number, name: string, volume: number][]
  halftone?: number[]                             // # frames where a halftone dot wipe is fully black (cut happens there)
  cloud?: [from: number, to: number][]            // # flashback spans framed by the white cloud border
  music?: { src: string; volume: number }         // # optional quiet bed (owner decides; CapitalCode rule = no music)
}

// # camera: look at world point (x, y) with zoom z, plus a shake offset
export const Cam: React.FC<{ x: number; y: number; z: number; sx?: number; sy?: number; children: React.ReactNode }> = ({ x, y, z, sx = 0, sy = 0, children }) => (
  <g transform={`translate(${540 + sx} ${960 + sy}) scale(${z}) translate(${-x} ${-y})`}>{children}</g>
)

export const makeInkReel = (def: InkReelDef): React.FC => {
  const { phrases, chapters } = inkPhrases(def.sentences, def.words)
  const Reel: React.FC = () => {
    const f = useCurrentFrame()
    let Shot = def.shots[0][1]
    for (const [from, s] of def.shots) if (f >= from) Shot = s
    // # halftone wipe: 9 frames to cover, 9 to reveal, centred on each listed frame
    const ht = Math.max(0, ...(def.halftone ?? []).map((c) => (f < c ? clamp01((f - c + 9) / 9) : 1 - clamp01((f - c) / 9))))
    // # cloud border: grows in over 9 frames at the start of a span, shrinks away over 9 at its end
    const cl = Math.max(0, ...(def.cloud ?? []).map(([a, b]) => (f < a || f > b + 9 ? 0 : f < a + 9 ? (f - a) / 9 : f > b ? 1 - (f - b) / 9 : 1)))
    return <AbsoluteFill style={{ background: C.sky }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <InkDefs />
        <Shot f={f} />
      </svg>
      <CloudFrame k={cl} />
      <HalftoneWipe k={ht} />
      <Frame t={f / 30} phrases={phrases} chapters={chapters} hideBottom />
      <Audio src={staticFile(def.voice)} />
      {def.music && <Audio src={staticFile(def.music.src)} volume={def.music.volume} />}
      {def.sfx.map(([fr, name, v], i) => <Sequence key={i} from={Math.max(0, fr)} durationInFrames={75}><Audio src={staticFile(`sfx/cc/${name}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  }
  // # ink-render reads the sound list from here and builds the soundtrack itself (Remotion's <Audio> left gaps, 2026-12-12)
  ;(Reel as React.FC & { inkDef?: InkReelDef }).inkDef = def
  return Reel
}
