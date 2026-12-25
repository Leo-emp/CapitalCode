// ---------------------------------------------------------------- s45–s50: AI finds the chip
// A) s45–s47  a Toronto lab bench: three researchers; photos on a pin board get named one by one (ticks); two gaming
//             cards on the bench spin up; a 5–6 DAYS page; a trophy rises: IMAGENET.
// B) s48      split board: left, painters colour dots; right, the same grid fills with small × multiplications —
//             both fill at the same moment ("same kind of work").
// C) s49–s50  a CUDA ring lights around one chip; researchers walk in from both sides and gather around it, many of
//             them carrying tool boxes stamped CUDA.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { EXTRA } from './extra'
import { Headline, Person } from '../aimoney/common'
import { Mini } from '../../rig/Mini'
import { Cal, Card, Chip, Lab, Mark, Mosaic, Painter, Room, Tag, Tick, X, XDefs, XGrain, BB, G, cues, fadeIn, scene } from './kit'

const K = {
  three45: 's45:three', toronto45: 's45:toronto', alexnet45: 's45:alexnet', recognise45: 's45:recognise', photos45: 's45:photos',
  trained46: 's46:trained', five46: 's46:five', days46: 's46:days', two46: 's46:two', cards46: 's46:cards',
  won47: 's47:won', imagenet47: 's47:imagenet', contest47: 's47:contest',
  why48: 's48:why', teaching48: 's48:teaching', pixels48: 's48:pixels', multiplications48: 's48:multiplications', same48: 's48:same', happen48: 's48:happen', thanks49: 's49:thanks',
  cuda49: 's49:cuda', researchers49: 's49:researchers', work49: 's49:work',
  build50: 's50:build', tools50: 's50:tools', cuda50: 's50:cuda',
}
const Trophy: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-90} y={-40} width={180} height={40} rx={8} fill="#7A5A3A" /><rect x={-30} y={-110} width={60} height={70} fill="url(#gx-gold)" />
    <path d="M-110 -300 L110 -300 Q110 -130 0 -110 Q-110 -130 -110 -300 Z" fill="url(#gx-gold)" stroke={X.butterD} strokeWidth={6} />
    <path d="M-110 -270 q-70 0 -60 60 q10 40 70 40 M110 -270 q70 0 60 60 q-10 40 -70 40" stroke={X.butterD} strokeWidth={12} fill="none" />
  </g>
)

const Ai: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s48') - 4, BC = c('s49') - 4
  const A = scene(f, -20, AB), B = scene(f, AB, BC), C = fadeIn(f, BC)
  const named = (k: number) => on(f, t.recognise45 + k * 8, 8)
  const spin = f >= t.cards46 ? (f - t.cards46) / 6 : 0
  const trophy = easeInOut(span(f, t.won47 - 2, t.imagenet47 + 10))
  const fill = span(f, t.multiplications48 - 6, t.same48 + 8)
  const walk = (k: number) => easeInOut(span(f, t.researchers49 + k * 4, t.build50 + 10 + k * 4))
  const photos: ['cat' | 'sun' | 'storm', string][] = [['cat', 'CAT'], ['sun', 'FIELD'], ['storm', 'STORM']]
  return (
    <g>
      <XDefs />
      {/* ---------------- A) AlexNet on two gaming cards ---------------- */}
      {A > 0 && <g opacity={A}>
        <Lab />
        {(() => { const win = on(f, t.won47 - 6, 10); return <>
          <g opacity={1 - win * 0.0}>
            {photos.map(([pic, name], k) => <g key={k} opacity={on(f, t.photos45 - 4 + k * 3, 8)}>
              <rect x={240 + k * 300} y={300} width={240} height={200} rx={6} fill="#fff" />
              <Mosaic x={255 + k * 300} y={315} w={210} h={150} cols={14} rows={10} paint={1} pic={pic} frame={false} />
              <Tag x={360 + k * 300} y={548} text={name} size={34} bg={X.ink} o={named(k)} />
              <Tick x={460 + k * 300} y={310} r={28} p={named(k)} />
            </g>)}
            {[0, 1, 2].map((k) => <Mini key={k} look={['worker', 'buyer', 'owner'][k]} x={330 + k * 260} y={G - 150} scale={1.1} frame={f} seed={k + 40} mood={f > t.won47 ? 'happy' : 'neutral'} />)}
            <Card x={1260} y={G - 240} s={0.62} spin={spin} lit={on(f, t.cards46, 10)} o={on(f, t.two46 - 4, 8)} />
            <Card x={1260} y={G - 380} s={0.62} spin={spin * 1.1} lit={on(f, t.cards46, 10)} o={on(f, t.two46, 8)} />
            <Tag x={1260} y={G - 100} text="2 GAMING CARDS" size={36} bg={X.limeD} o={on(f, t.cards46, 8)} />
            <Cal x={1690} y={420} top="TRAINING" big="5–6 DAYS" color={X.skyD} s={0.62} o={on(f, t.five46 - 2, 8)} />
            <Trophy x={1690} y={lerp(G + 300, G - 150, trophy)} s={0.75} o={trophy} />
            <Tag x={1690} y={lerp(G + 300, G - 100, trophy)} text="IMAGENET" size={40} bg={X.butterD} o={on(f, t.imagenet47, 8)} />
          </g>
        </> })()}
      </g>}

      {/* ---------------- B) same kind of work ---------------- */}
      {B > 0 && <g opacity={B}>
        <Room />
        <Mosaic x={180} y={320} w={700} h={420} cols={14} rows={8} paint={fill} pic="sun" />
        {Array.from({ length: 8 }, (_, k) => <Painter key={k} x={180 + ((k % 4) + 0.5) * 175} y={320 + (Math.floor(k / 4) + 0.9) * 210} s={0.85} f={f} seed={k} />)}
        <g>
          <rect x={1018} y={298} width={744} height={464} rx={18} fill={X.char} />
          {Array.from({ length: 14 * 8 }, (_, k) => { const i = k % 14, j = Math.floor(k / 14), lit = k < fill * 112
            return <g key={k}><rect x={1040 + i * 50} y={320 + j * 52} width={46} height={48} rx={6} fill={lit ? X.butter : '#4A5361'} />
              <text x={1063 + i * 50} y={354 + j * 52} textAnchor="middle" fill={lit ? X.charD : '#5E6878'} style={BB(30)}>×</text></g> })}
        </g>
        <Tag x={530} y={860} text="COLOURING PIXELS" size={44} bg={X.limeD} o={on(f, t.pixels48, 8)} />
        <Tag x={1390} y={860} text="TEACHING AN AI" size={44} bg={X.butterD} o={on(f, t.teaching48, 8)} />
        <Tag x={960} y={970} text="ALL AT THE SAME TIME" size={44} bg={X.ink} o={on(f, t.happen48, 8)} />
      </g>}

      {/* ---------------- C) everyone builds on CUDA ---------------- */}
      {C > 0 && <g opacity={C}>
        <Lab />
        <circle cx={960} cy={540} r={lerp(120, 240, on(f, t.cuda49, 14))} fill="none" stroke={X.lime} strokeWidth={18} opacity={on(f, t.cuda49 - 2, 8)} />
        <Chip x={960} y={540} s={0.7} lit={1} label="CUDA" o={on(f, t.thanks49 - 2, 8)} />
        {Array.from({ length: 10 }, (_, k) => { const side = k % 2 ? 1 : -1, p = walk(k), x = 960 + side * lerp(1100, 330 + (k >> 1) * 70, p)
          return <g key={k}><Mini look={['worker', 'buyer', 'owner', 'hero', 'investor'][k % 5]} x={x} y={G + 40 - (k >> 1) * 14} scale={0.95} frame={f} seed={k + 60} mood="happy" />
            {k % 2 === 0 && <g transform={`translate(${x + 40 * side} ${G - 40 - (k >> 1) * 14})`} opacity={on(f, t.tools50 + k * 2, 8)}><rect x={-40} y={-28} width={80} height={56} rx={8} fill={X.limeD} /><text y={10} textAnchor="middle" fill="#fff" style={BB(24)}>CUDA</text></g>}</g> })}
        <Tag x={960} y={240 + 60} text="BUILT ON NVIDIA" size={46} bg={X.ink} o={on(f, t.build50, 8)} />
      </g>}

      <Headline f={f} lines={[[t.toronto45, '2012, TORONTO', X.ink, 110], [c('s48'), 'WHY NVIDIA?', X.ink, 120], [c('s49'), 'AND CUDA WAS READY', X.ink, 110]]} />
      <Mark f={f} at={(EXTRA['gx-ai'] ?? []).map(c)} />
      <XGrain />
    </g>
  )
}

export const GX_AI = makePiece('gx-ai', 'AI finds the chip: a Toronto lab bench with three researchers, photos on the wall named one by one with ticks (CAT, FIELD, STORM), two gaming cards spinning up on the bench, a TRAINING 5–6 DAYS page, a golden IMAGENET trophy rising; a split board where painters colour dots on the left while the same grid of × multiplications fills on the right at the same moment; a lime CUDA ring lights around one chip and researchers walk in from both sides carrying CUDA tool boxes — built on Nvidia', {
  mood: 'light', Component: Ai, beats: [...Object.values(K), ...(EXTRA['gx-ai'] ?? [])],
  sfx: [['s47:won', 'ding', 0.08]] })
