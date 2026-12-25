// ---------------------------------------------------------------- s60–s66: size, the transformer and attention, GPT
// A) s60–s62 size: one brass knob-cube on the left (GPT-2, 2019: 1.5 BILLION KNOBS); on the right the same cube
//            repeated 117 times in a neat grid (GPT-3, 2020: 175 BILLION) — the real ratio, more than 100×.
// B) s63–s65 a 2017 paper titled ATTENTION IS ALL YOU NEED; then the request as wooden blocks (BIRTHDAY MESSAGE FOR
//            GRANDMA … TOMATO GARDEN); on "attention" glowing threads arc from each block to the others; on "grandma"
//            her threads glow warm and a heart lamp lights (sound warm); on "tomato garden" theirs glow green and a
//            small tomato plant appears (what to mention).
// C) s66     three big blocks G P T; each unfolds into its word: GENERATIVE, PRE-TRAINED, TRANSFORMER.
import React from 'react'
import { lerp, on, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { EXTRA } from './extra'
import { Block, Knob, Mark, RDefs, RGrain, R, Tag, Tomato, Workshop, blockW, cues, fadeIn, scene } from './kit'

const K = {
  size60: 's60:size', gpt261: 's61:gpt2', nineteen61: 's61:nineteen', half61: 's61:half', billion61: 's61:billion', knobs61: 's61:knobs',
  gpt362: 's62:gpt3', later62: 's62:later', seventyfive62: 's62:seventyfive', billion62: 's62:billion', hundred62: 's62:hundred#2', many62: 's62:many',
  design63: 's63:design', transformer63: 's63:transformer', seventeen63: 's63:seventeen', paper63: 's63:paper', google63: 's63:google', attention63: 's63:attention', need63: 's63:need',
  trick64: 's64:trick', attention64: 's64:attention', look64: 's64:look', every64: 's64:every', matter64: 's64:matter',
  request65: 's65:request', grandma65: 's65:grandma', warm65: 's65:warm', tomato65: 's65:tomato', garden65: 's65:garden', mention65: 's65:mention',
  g66: 's66:g', p66: 's66:p', t66: 's66:t', generative66: 's66:generative', pretrained66: 's66:pretrained', transformer66: 's66:transformer',
}
const Cube: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 -40 L40 -20 L40 20 L0 40 L-40 20 L-40 -20 Z" fill={R.woodD} /><path d="M0 -40 L40 -20 L0 0 L-40 -20 Z" fill={R.woodL} /><path d="M0 0 L40 -20 L40 20 L0 40 Z" fill={R.wood} />
    <ellipse cx={0} cy={-20} rx={14} ry={7} fill="url(#rk-brass)" />
  </g>
)
const REQ = ['BIRTHDAY', 'MESSAGE', 'GRANDMA', 'TOMATO', 'GARDEN']
const Size: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s63') - 4, BC = c('s66') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = fadeIn(f, BC)
  const nGrid = Math.round(lerp(0, 117, span(f, t.seventyfive62 - 6, t.billion62 + 16)))
  const ws = REQ.map((w) => blockW(w, 54) + 30), tot = ws.reduce((a, b) => a + b, 0)
  let x0 = 960 - tot / 2
  const xs = ws.map((w) => { const x = x0 + w / 2; x0 += w; return x })
  const BY = 760, thread = on(f, t.attention64 - 4, 12)
  const warm = on(f, t.grandma65 - 2, 8), green = on(f, t.tomato65 - 2, 8)
  const paperOn = on(f, t.design63 - 4, 10) * (1 - on(f, t.trick64 - 6, 8))
  return (
    <g>
      <RDefs />
      <Workshop />
      {A > 0 && <g opacity={A}>
        <g opacity={on(f, t.gpt261 - 4, 8)}>
          <Cube x={380} y={620} s={1.0} />
          <Tag x={380} y={420} text="GPT-2 · 2019" size={50} bg={R.teal} />
          <Tag x={380} y={830} text="1.5 BILLION KNOBS" size={44} bg={R.ink} o={on(f, t.billion61 - 2, 8)} />
        </g>
        <g opacity={on(f, t.gpt362 - 4, 8)}>
          {Array.from({ length: nGrid }, (_, k) => <Cube key={k} x={820 + (k % 13) * 72} y={330 + Math.floor(k / 13) * 62} s={1.0} />)}
          <Tag x={1250} y={940} text="GPT-3 · 2020: 175 BILLION" size={48} bg={R.tomato} o={on(f, t.billion62 - 2, 8)} />
          <Tag x={1250} y={1030} text="MORE THAN 100× AS MANY" size={44} bg={R.ink} o={on(f, t.hundred62 - 2, 8)} />
        </g>
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <g opacity={paperOn} transform="translate(960 600) rotate(-2)">
          <rect x={-330} y={-280} width={660} height={540} rx={8} fill="#000" opacity={0.12} transform="translate(10 12)" />
          <rect x={-330} y={-280} width={660} height={540} rx={8} fill="#FFFDF5" stroke="#D8CDB5" strokeWidth={4} />
          <text x={0} y={-215} textAnchor="middle" fill={R.teal} style={{ font: '400 44px "Bebas Neue"', letterSpacing: 4 }} opacity={on(f, t.transformer63 - 2, 8)}>THE TRANSFORMER</text>
          <text x={0} y={-150} textAnchor="middle" fill={R.ink} style={{ font: '400 66px "Bebas Neue"', letterSpacing: 3 }} opacity={on(f, t.attention63 - 2, 8)}>ATTENTION IS ALL YOU NEED</text>
          {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={-270} y={-90 + k * 40} width={k % 3 === 2 ? 380 : 540} height={14} rx={7} fill="#CFC6B4" />)}
          <Tag x={0} y={210} text="2017 · GOOGLE RESEARCHERS" size={44} bg={R.blue} o={on(f, t.google63 - 2, 8)} />
        </g>
        {f >= t.trick64 - 6 && <g opacity={on(f, t.trick64 - 4, 8)}>
          {REQ.map((_, i) => REQ.map((__, j) => { if (j <= i) return null
            const hot = (i === 2 || j === 2) ? warm : (i >= 3 || j >= 3) ? green * (i >= 3 && j >= 3 ? 1 : 0.6) : 0
            const col = hot > 0.1 ? ((i === 2 || j === 2) && warm > green ? R.tomato : R.leaf) : R.teal
            const x1 = xs[i], x2 = xs[j], h = 90 + (j - i) * 70
            return <path key={`${i}${j}`} d={`M${x1} ${BY - 60} Q${(x1 + x2) / 2} ${BY - 60 - h} ${x2} ${BY - 60}`} stroke={col} strokeWidth={lerp(4, 10, hot)} fill="none" opacity={thread * lerp(0.45, 1, hot)} strokeDasharray={1400} strokeDashoffset={1400 * (1 - span(f, t.look64 - 6 + i * 3, t.every64 + 10 + i * 3))} /> }))}
          {REQ.map((w, i) => <Block key={w} x={xs[i]} y={BY} text={w} size={54} color={i === 2 && warm > 0.5 ? '#F7C6B6' : i >= 3 && green > 0.5 ? R.leafL : R.woodL} />)}
          <g opacity={on(f, t.warm65 - 2, 8)} transform={`translate(${xs[2]} 900)`}><path d="M0 40 c-60 -40 -70 -90 -30 -104 c16 -6 30 4 30 18 c0 -14 14 -24 30 -18 c40 14 30 64 -30 104 Z" fill={R.tomato} /><Tag x={0} y={120} text="SOUND WARM" size={36} bg={R.tomatoD} /></g>
          <g opacity={on(f, t.mention65 - 2, 8)} transform={`translate(${(xs[3] + xs[4]) / 2} 900)`}><path d="M0 50 V-40" stroke={R.leafD} strokeWidth={8} /><Tomato x={-30} y={-30} r={24} /><Tomato x={26} y={-10} r={22} /><Tag x={0} y={120} text="MENTION IT" size={36} bg={R.leafD} /></g>
        </g>}
      </g>}
      {Cs > 0 && <g opacity={Cs}>
        {([['G', 'GENERATIVE', t.generative66, R.tomato], ['P', 'PRE-TRAINED', t.pretrained66, R.teal], ['T', 'TRANSFORMER', t.transformer66, R.brassD]] as [string, string, number, string][]).map(([l, w, a, col], i) => { const open = on(f, a - 4, 10)
          return <g key={l}><Block x={480 + i * 480} y={540} text={l} size={150} color={R.brassL} o={on(f, [t.g66, t.p66, t.t66][i] - 4, 8)} />
            <Tag x={480 + i * 480} y={800} text={w} size={58} bg={col} o={open} /><Knob x={480 + i * 480} y={930} r={30} a={lerp(-60, 60, open)} o={open} /></g> })}
      </g>}
      <Headline f={f} lines={[[t.size60, 'SIZE MATTERS', R.ink, 100], [t.design63, 'THE DESIGN INSIDE', R.ink, 100], [t.trick64, 'ATTENTION: WHICH WORDS MATTER', R.ink, 92], [t.g66, 'WHAT GPT MEANS', R.ink, 100]]} />
      <Mark f={f} at={(EXTRA['rk-size'] ?? []).map(c)} />
      <RGrain />
    </g>
  )
}

export const RK_SIZE = makePiece('rk-size', "Size, attention, GPT: one brass knob-cube for GPT-2 (2019, 1.5 billion knobs) beside the same cube repeated 117 times in a grid for GPT-3 (2020, 175 billion, more than 100× as many); a 2017 paper ATTENTION IS ALL YOU NEED by Google researchers (the transformer); the request as wooden blocks with glowing threads arcing between every pair; grandma's threads glow warm with a heart lamp (sound warm), tomato garden's glow green with a little tomato plant (mention it); three big blocks G P T unfold into GENERATIVE, PRE-TRAINED, TRANSFORMER", {
  mood: 'light', Component: Size, beats: [...Object.values(K), ...(EXTRA['rk-size'] ?? [])],
  sfx: [['s62:billion', 'pop', 0.06], ['s64:attention', 'chime', 0.06]] })
