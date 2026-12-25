// ---------------------------------------------------------------- s77–s83: the famous flaw — hallucination
// A) s77–s78 a fork in a garden path: one signpost SOUNDS RIGHT, the other IS TRUE (with a reference book); the
//            radio-machine's arrow swings to SOUNDS RIGHT; the book path gets a red cross on "not".
// B) s79–s80 wooden blocks: GRANDMA GREW A … and a gap; a plum-coloured made-up block MOON TOMATO glows and drops
//            into the gap: tag HALLUCINATION.
// C) s81–s82 grandma's garden: a plum "moon tomato" sits among the real ones (harmless: you laugh); then two warning
//            windows: a medical cross and a pair of legal scales, with a brass magnifier: CHECK ANYTHING IMPORTANT.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person } from '../aimoney/common'
import { EXTRA } from './extra'
import { Block, Cabinet, Cross, Garden, Mark, RDefs, RGrain, R, Tag, Tomato, Workshop, blockW, cues, fadeIn, scene } from './kit'

const K = {
  explains77: 's77:explains', famous77: 's77:famous', flaw77: 's77:flaw',
  built78: 's78:built', sounds78: 's78:sounds', right78: 's78:right', not78: 's78:not', look78: 's78:look', true78: 's78:true',
  doesnt79: "s79:doesn't", know79: 's79:know', fill79: 's79:fill', gap79: 's79:gap', sound79: 's79:sound', made79: 's79:made',
  call80: 's80:call', hallucination80: 's80:hallucination',
  invents81: 's81:invents', tomato81: 's81:tomato', grew81: 's81:grew', harmless81: "s81:harmless",
  medical82: 's82:medical', legal82: 's82:legal', isnt82: "s82:isn't", check82: 's82:check', important82: 's82:important',
  know83: 's83:know', writes83: 's83:writes', used83: 's83:used',
}
const Sign: React.FC<{ x: number; y: number; text: string; color: string; dir: 1 | -1 }> = ({ x, y, text, color, dir }) => (
  <g><rect x={x - 10} y={y} width={20} height={900 - y} fill={R.woodD} />
    <path d={dir > 0 ? `M${x - 160} ${y - 40} H${x + 140} L${x + 190} ${y + 10} L${x + 140} ${y + 60} H${x - 160} Z` : `M${x + 160} ${y - 40} H${x - 140} L${x - 190} ${y + 10} L${x - 140} ${y + 60} H${x + 160} Z`} fill={color} stroke={R.woodDD} strokeWidth={4} />
    <text x={x} y={y + 30} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 50px "Bebas Neue"', letterSpacing: 3 }}>{text}</text></g>
)
const SENT = ['GRANDMA', 'GREW', 'A']
const Flaw: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s79') - 4, BC = c('s81') - 4, CD = c('s82') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = fadeIn(f, CD)
  const swing = easeInOut(span(f, t.sounds78 - 6, t.right78 + 6))
  const ws = SENT.map((w) => blockW(w, 60) + 24), tot = ws.reduce((a, b) => a + b, 0) + 420
  let x0 = 960 - tot / 2
  const xs = ws.map((w) => { const x = x0 + w / 2; x0 += w; return x }), gapX = x0 + 210
  const drop = easeInOut(span(f, t.made79 - 10, t.made79 + 8))
  return (
    <g>
      <RDefs />
      {A > 0 && <g opacity={A}>
        <Garden f={f} />
        <path d="M960 1080 L940 860 Q900 760 600 700 M940 860 Q1000 760 1320 700" stroke="#D9C49A" strokeWidth={70} fill="none" strokeLinecap="round" />
        <Sign x={560} y={500} text="SOUNDS RIGHT" color={R.brassD} dir={-1} />
        <Sign x={1360} y={500} text="IS TRUE" color={R.teal} dir={1} />
        <g opacity={on(f, t.true78 - 4, 8)} transform="translate(1360 780)"><rect x={-90} y={-60} width={180} height={120} rx={8} fill={R.blue} /><rect x={-80} y={-50} width={160} height={100} rx={6} fill="#FFFDF5" /><line x1={0} y1={-50} x2={0} y2={50} stroke={R.blue} strokeWidth={4} /></g>
        <Cross x={1360} y={780} r={80} p={span(f, t.look78 - 4, t.true78 + 6)} />
        <Cabinet x={960} y={880} s={0.55} knobs={[20, -40, 60, 0, -70, 30, 45, -20]} meter={0.6} />
        <g transform={`translate(960 520) rotate(${lerp(0, -62, swing)})`}><rect x={-12} y={-150} width={24} height={150} rx={10} fill={R.tomato} /><path d="M-40 -150 L0 -210 L40 -150 Z" fill={R.tomato} /></g>
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <Workshop />
        {SENT.map((w, k) => <Block key={w} x={xs[k]} y={720} text={w} size={60} />)}
        <rect x={gapX - 200} y={660} width={400} height={120} rx={12} fill="none" stroke={R.woodD} strokeWidth={6} strokeDasharray="18 12" opacity={1 - drop} />
        <g transform={`translate(${gapX} ${lerp(420, 720, drop)})`} opacity={on(f, t.fill79 - 4, 8)}>
          <ellipse cx={0} cy={0} rx={260} ry={110} fill={R.plumL} opacity={0.35 * (0.6 + 0.4 * Math.sin(f / 5))} />
          <Block x={0} y={0} text="MOON TOMATO" size={60} color={R.plumL} ink="#3C2346" />
        </g>
        <Tag x={gapX} y={930} text="MADE UP" size={50} bg={R.plum} o={on(f, t.made79 - 2, 8)} />
        <Tag x={960} y={360} text="HALLUCINATION" size={80} bg={R.plum} o={on(f, t.hallucination80 - 4, 8)} />
      </g>}
      {Cs > 0 && <g opacity={Cs}>
        <Garden f={f} />
        <rect x={500} y={840} width={920} height={110} rx={20} fill="url(#rk-soil)" />
        <path d="M620 850 V640 M960 850 V600 M1300 850 V640" stroke={R.leafD} strokeWidth={10} />
        <Tomato x={620} y={660} r={56} /><Tomato x={1300} y={660} r={56} kind="yellow" />
        <Tomato x={960} y={620} r={70} kind="moon" o={on(f, t.invents81 - 4, 10)} />
        <Tag x={960} y={470} text="NEVER GREW IT" size={46} bg={R.plum} o={on(f, t.grew81 - 2, 8)} />
        <Person f={f} who="hero" beats={[[0, 'idle', 'smiling'], [t.harmless81, 'shrug', 'smiling']]} x={250} y={1060} s={0.8} />
        <Tag x={1640} y={960} text="HARMLESS" size={50} bg={R.green} o={on(f, t.harmless81 - 2, 8)} />
      </g>}
      {Ds > 0 && <g opacity={Ds}>
        <Workshop />
        <g opacity={on(f, t.medical82 - 4, 10)} transform="translate(640 560)"><circle r={200} fill="url(#rk-brass)" /><circle r={170} fill={R.paper} /><path d="M-40 -110 h80 v70 h70 v80 h-70 v70 h-80 v-70 h-70 v-80 h70 Z" fill={R.tomato} /><Tag x={0} y={270} text="MEDICAL" size={46} bg={R.ink} /></g>
        <g opacity={on(f, t.legal82 - 4, 10)} transform="translate(1280 560)"><circle r={200} fill="url(#rk-brass)" /><circle r={170} fill={R.paper} />
          <path d="M0 -110 V100 M-60 100 h120 M-110 -70 H110" stroke={R.woodD} strokeWidth={12} strokeLinecap="round" /><path d="M-110 -70 l-40 80 h80 Z M110 -70 l-40 80 h80 Z" fill={R.brassD} opacity={0.9} /><Tag x={0} y={270} text="LEGAL" size={46} bg={R.ink} /></g>
        <g opacity={on(f, t.check82 - 4, 8)} transform={`translate(${lerp(1000, 640, easeInOut(span(f, t.check82 - 4, t.important82 + 8)))} 520)`}><circle r={90} fill="#FFFFFF" opacity={0.3} stroke={R.brass} strokeWidth={16} /><line x1={64} y1={64} x2={150} y2={150} stroke={R.brassD} strokeWidth={22} strokeLinecap="round" /></g>
        <Tag x={960} y={960} text="CHECK ANYTHING IMPORTANT" size={52} bg={R.tomato} o={on(f, t.important82 - 2, 8) * (1 - on(f, t.know83 - 4, 8))} />
        <Tag x={960} y={960} text="NEXT: WHAT IS IT USED FOR?" size={52} bg={R.ink} o={on(f, t.used83 - 4, 8)} />
      </g>}
      <Headline f={f} lines={[[t.explains77, "AI'S MOST FAMOUS FLAW", R.ink, 100], [t.doesnt79, 'FILLING THE GAP', R.ink, 100], [t.invents81, 'SOMETIMES HARMLESS', R.ink, 100], [t.medical82, 'SOMETIMES NOT', R.ink, 100]]} />
      <Mark f={f} at={(EXTRA['rk-flaw'] ?? []).map(c)} />
      <RGrain />
    </g>
  )
}

export const RK_FLAW = makePiece('rk-flaw', "The famous flaw: a fork in a garden path with signposts SOUNDS RIGHT and IS TRUE (with a reference book); the little radio-machine's arrow swings to SOUNDS RIGHT and the book path gets a red cross; then blocks GRANDMA GREW A and a gap, a glowing plum made-up block MOON TOMATO drops in: HALLUCINATION; grandma's garden with a plum moon tomato among the real ones (never grew it, harmless, you shrug and smile); then medical cross and legal scales windows and a brass magnifier: check anything important", {
  mood: 'light', Component: Flaw, beats: [...Object.values(K), ...(EXTRA['rk-flaw'] ?? [])],
  sfx: [['s78:true', 'thud', 0.06], ['s80:hallucination', 'glitch', 0.06]] })
