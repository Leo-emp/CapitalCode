// ---------------------------------------------------------------- s56–s61: what Nvidia sells, and who makes it
// A) s56–s58  a server hall: one chip grows into a whole rack; its 72 lights fill one by one (9 trays × 8) and glow as
//             one; then four racks are joined by lime cables to a switch box (NETWORKING · 2020).
// B) s59–s60  a harbour: on the near desk a chip BLUEPRINT (designed by Nvidia); a boat carries it across the sea to a
//             factory on the far coast (TSMC · TAIWAN); finished chips sail back.
// C) s61      the stack Nvidia owns: the blueprint card and a CUDA software slab lock onto a chip, labelled.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { EXTRA } from './extra'
import { Headline } from '../aimoney/common'
import { Chip, Cross, Hall, Harbour, Mark, Rack, Room, Tag, X, XDefs, XGrain, BB, G, cues, fadeIn, scene } from './kit'

const K = {
  chips56: 's56:chips', whole56: 's56:whole', computers56: 's56:computers',
  rack57: 's57:rack', seventytwo57: 's57:seventytwo', giant57: 's57:giant',
  cables58: 's58:cables', switches58: 's58:switches', racks58: 's58:racks', networking58: 's58:networking', twenty58: 's58:twenty',
  surprise59: 's59:surprise', make59: 's59:make',
  designs60: 's60:designs', factories60: 's60:factories', tsmc60: 's60:tsmc', taiwan60: 's60:taiwan',
  owns61: 's61:owns', design61: 's61:design', software61: 's61:software', cuda61: 's61:cuda',
}
export const Blueprint: React.FC<{ x: number; y: number; s?: number; o?: number; r?: number; draw?: number }> = ({ x, y, s = 1, o = 1, r = 0, draw = 1 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-170} y={-130} width={340} height={260} rx={10} fill="#2D5E8E" />
    {Array.from({ length: 8 }, (_, k) => <line key={k} x1={-170 + k * 42} y1={-130} x2={-170 + k * 42} y2={130} stroke="#fff" strokeWidth={1} opacity={0.2} />)}
    <rect x={-80} y={-80} width={160} height={160} rx={10} fill="none" stroke="#fff" strokeWidth={5} strokeDasharray="640" strokeDashoffset={640 * (1 - draw)} />
    <rect x={-46} y={-46} width={92} height={92} fill="none" stroke={X.glow} strokeWidth={4} opacity={draw} />
    {[-60, -20, 20, 60].map((d) => <g key={d} opacity={draw}><line x1={d} y1={-100} x2={d} y2={-80} stroke="#fff" strokeWidth={4} /><line x1={d} y1={80} x2={d} y2={100} stroke="#fff" strokeWidth={4} /></g>)}
  </g>
)
const Boat: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode }> = ({ x, y, s = 1, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-160 0 L160 0 L120 60 L-120 60 Z" fill={X.coral} /><rect x={-160} y={-8} width={320} height={14} fill={X.coralD} />
    <rect x={-60} y={-70} width={90} height={62} fill="#fff" /><rect x={40} y={-110} width={14} height={102} fill={X.char} />
    <g transform="translate(-10 -110)">{children}</g>
  </g>
)

const Sells: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s59') - 4, BC = c('s61') - 4
  const A = scene(f, -20, AB), B = scene(f, AB, BC), C = fadeIn(f, BC)
  const grow = easeInOut(span(f, t.whole56 - 4, t.computers56 + 8))
  const lights = Math.floor(lerp(0, 72, span(f, t.rack57 - 2, t.seventytwo57 + 10)))
  const one = on(f, t.giant57 - 2, 12)
  const many = on(f, t.cables58 - 6, 12)
  const sail = (f - t.factories60) / 50
  const lock = easeInOut(span(f, t.design61 - 4, t.cuda61 + 8))
  return (
    <g>
      <XDefs />
      {/* ---------------- A) a chip becomes a whole computer, then many ---------------- */}
      {A > 0 && <g opacity={A}>
        <Hall lit={0.5} />
        <g opacity={1 - many}>
          <Chip x={960} y={560} s={lerp(0.8, 0.2, grow)} lit={1} o={1 - grow} />
          {grow > 0.01 && <g>
            <Rack x={960} y={G} s={lerp(0.3, 1.0, grow)} trays={9} lit={9} f={f} glow={one} o={grow} />
            {/* 72 chip lights, counted on the words */}
            <g transform={`translate(960 ${G}) scale(${lerp(0.3, 1.0, grow)})`}>{Array.from({ length: 72 }, (_, k) => { const tr = Math.floor(k / 8), j = k % 8
              return <rect key={k} x={-112 + j * 30} y={-606 + tr * (590 / 9) + 10} width={18} height={590 / 9 - 30} rx={3} fill={k < lights ? X.glow : '#58616F'} /> })}</g>
          </g>}
          <Tag x={1420} y={460} text={`${lights} CHIPS`} size={56} bg={X.limeD} o={on(f, t.rack57, 8)} />
          <Tag x={1420} y={560} text="WORKING AS ONE" size={40} bg={X.ink} o={one} />
        </g>
        <g opacity={many}>
          {[360, 760, 1160, 1560].map((x, k) => <Rack key={k} x={x} y={G} s={0.68} trays={9} lit={9} f={f + k * 7} />)}
          {[360, 760, 1160, 1560].map((x, k) => <path key={k} d={`M${x} ${G - 440} Q${(x + 960) / 2} ${280} 960 330`} stroke={X.lime} strokeWidth={8} fill="none" strokeDasharray="900" strokeDashoffset={900 * (1 - span(f, t.cables58 + k * 3, t.switches58 + 10 + k * 3))} />)}
          <g opacity={on(f, t.switches58 - 2, 8)}><rect x={860} y={270} width={200} height={90} rx={12} fill={X.char} />{[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={890 + k * 35} cy={315} r={9} fill={X.lime} opacity={0.5 + 0.5 * Math.sin(f / 5 + k)} />)}</g>
          <Tag x={960} y={420} text="NETWORKING · BOUGHT 2020" size={38} bg={X.ink} o={on(f, t.networking58, 8)} />
        </g>
      </g>}

      {/* ---------------- B) designed here, made there ---------------- */}
      {B > 0 && <g opacity={B}>
        <Harbour />
        <g opacity={on(f, t.factories60 - 8, 10)}>
          <path d="M1260 620 Q1500 560 1920 590 L1920 640 L1260 640 Z" fill="#9AB58A" />
          <rect x={1500} y={460} width={300} height={170} fill="#E9EEF3" stroke="#AFC0CC" strokeWidth={5} />
          {[1540, 1620, 1700].map((x) => <rect key={x} x={x} y={380} width={30} height={90} fill="#AFC0CC" />)}
          <Tag x={1650} y={410 - 70} text="TSMC · TAIWAN" size={38} bg={X.ink} o={on(f, t.tsmc60, 8)} />
        </g>
        <rect x={120} y={700} width={560} height={30} rx={8} fill="#8A6A44" /><rect x={160} y={730} width={20} height={350} fill="#6E5236" /><rect x={620} y={730} width={20} height={350} fill="#6E5236" />
        <Blueprint x={400} y={560} s={0.9} draw={span(f, t.designs60 - 4, t.designs60 + 20)} o={on(f, t.designs60 - 8, 8) * (1 - on(f, t.factories60 + 4, 6))} />
        <Tag x={400} y={790} text="DESIGNED BY NVIDIA" size={36} bg={X.limeD} o={on(f, t.designs60, 8)} />
        {f > t.factories60 && <Boat x={lerp(700, 1400, (sail % 2) < 1 ? sail % 1 : 1 - (sail % 1))} y={720} s={0.8}>
          {(sail % 2) < 1 ? <Blueprint x={0} y={0} s={0.25} /> : <Chip x={0} y={-10} s={0.25} lit={1} />}
        </Boat>}
        <g opacity={on(f, t.make59 - 2, 8) * (1 - on(f, t.designs60 - 6, 6))}>
          <rect x={1040} y={300} width={220} height={220} rx={16} fill="#8D9AA8" /><path d="M1060 300 L1110 220 L1160 300 Z" fill="#6E7B88" />
          <Cross x={1150} y={410} r={90} p={span(f, t.make59, t.make59 + 12)} />
          <Tag x={1150} y={590} text="NO FACTORY OF ITS OWN" size={36} bg={X.coralD} o={on(f, t.make59, 8)} />
        </g>
      </g>}

      {/* ---------------- C) what Nvidia owns ---------------- */}
      {C > 0 && <g opacity={C}>
        <Room />
        <Chip x={960} y={700} s={0.9} lit={1} />
        <g transform={`translate(${lerp(400, 960, lock)} ${lerp(500, 470, lock)})`}><Blueprint x={0} y={0} s={0.8} /></g>
        <g transform={`translate(${lerp(1520, 960, lock)} ${lerp(500, 300, lock)})`} opacity={on(f, t.software61 - 4, 8)}>
          <rect x={-200} y={-60} width={400} height={120} rx={16} fill={X.limeD} /><text y={20} textAnchor="middle" fill="#fff" style={BB(64, 6)}>CUDA</text></g>
        <Tag x={640} y={560} text="THE DESIGN" size={42} bg={X.skyD} o={on(f, t.design61, 8)} />
        <Tag x={1320} y={300} text="THE SOFTWARE" size={42} bg={X.limeD} o={on(f, t.software61, 8)} />
      </g>}

      <Headline f={f} lines={[[c('s56'), 'WHOLE AI COMPUTERS', X.ink, 110], [t.cables58, 'AND WHAT JOINS THEM', X.ink, 110], [c('s59'), 'A SURPRISE', X.ink, 120], [c('s61'), 'WHAT NVIDIA OWNS', X.ink, 110]]} />
      <Mark f={f} at={(EXTRA['gx-sells'] ?? []).map(c)} />
      <XGrain />
    </g>
  )
}

export const GX_SELLS = makePiece('gx-sells', 'What Nvidia sells: in a server hall one chip grows into a whole rack whose 72 chip lights fill one by one and glow as one (72 CHIPS WORKING AS ONE); four racks are joined by lime cables to a switch box (NETWORKING · BOUGHT 2020); a crossed-out factory (no factory of its own); at a harbour a chip blueprint draws itself on a desk (designed by Nvidia), a boat carries it across the sea to a factory marked TSMC · TAIWAN and sails back with finished chips; the blueprint and a CUDA software slab lock onto a chip: the design and the software', {
  mood: 'light', Component: Sells, beats: [...Object.values(K), ...(EXTRA['gx-sells'] ?? [])],
  sfx: [['s57:giant', 'chime', 0.06]] })
