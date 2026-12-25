// ---------------------------------------------------------------- s5–s9: step one — the flat box.
// A) the home: an employee (GILLIS LUNDGREN tag) tries to push a table into a little car's boot; it sticks out (WON'T
//    FIT); the legs come off and the parts slide in. B) a finished table with its empty space filled by a dashed blue haze:
//    MOSTLY EMPTY AIR; it comes apart and the pieces fold into one flat box. C) the dusk warehouse: a truck's trailer side
//    shows 2 bulky tables vs, after "flat", 12 flat boxes stacked; tall racks fill with boxes (FEWER TRUCKS · LESS SPACE ·
//    LOWER COSTS). D) you carry a flat box home on your shoulder; a delivery van gets a cross (NO DELIVERY TO PAY).
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person, hand, type Beat } from '../aimoney/common'
import { Home, Warehouse, Vig, Headline, Label, FlatBox, Table, Cross, Glint, win, CX, FLOOR, WHITE, BLUE, BLUE2, SUN, INK, INK2, RED, GREEN, SAGE, BIRCH, BIRCH2, BOX, BOX2, LAMP, STEEL, STEEL2, TXT } from './kit'

const Car: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={240} ry={18} fill="rgba(0,0,0,0.25)" />
    <path d="M-220 -40 L-210 -110 L-120 -120 L-70 -190 L100 -190 L160 -120 L220 -110 L230 -40 Z" fill={SAGE} stroke="#5E7D5B" strokeWidth={5} strokeLinejoin="round" />
    <path d="M-50 -180 L90 -180 L130 -126 L-90 -126 Z" fill="#CFE7F3" />
    {[-130, 140].map((d) => <g key={d}><circle cx={d} cy={-36} r={40} fill={INK} /><circle cx={d} cy={-36} r={16} fill={STEEL} /></g>)}
  </g>
)

const Box: React.FC<PieceProps> = ({ f, c }) => {
  const s5 = c('s5'), flat5 = c('s5:flat')
  const ikea = c('s6:ikea'), idea = c('s6:idea'), employee = c('s6:employee'), gillis = c('s6:gillis'), couldnt = c("s6:couldn't"), fit = c('s6:fit'), table = c('s6:table'), car = c('s6:car'), asked = c('s6:asked'), take = c('s6:take'), legs = c('s6:legs')
  const think = c('s7:think'), finished = c('s7:finished'), empty = c('s7:empty'), air = c('s7:air'), apart = c('s7:apart'), packs = c('s7:packs'), flat7 = c('s7:flat'), box7 = c('s7:box')
  const flat8 = c('s8:flat'), stack = c('s8:stack'), tightly = c('s8:tightly'), more = c('s8:more'), truck = c('s8:truck'), warehouse = c('s8:warehouse'), fewer = c('s8:fewer'), less = c('s8:less'), lower = c('s8:lower'), costs = c('s8:costs')
  const carry = c('s9:carry'), home = c('s9:home'), pay = c('s9:pay'), deliver = c('s9:deliver'), either = c('s9:either')

  const A = win(f, s5 - 2, think - 4), B = win(f, think - 4, flat8 - 4), Cc = win(f, flat8 - 4, c('s9') - 4), D = on(f, c('s9') - 4, 8)
  const pushB: Beat[] = [[s5 - 2, 'idle', 'neutral'], [fit - 4, 'push', 'worried'], [asked, 'think', 'thinking'], [legs, 'thumbsUp', 'smiling']]
  const legsOff = on(f, take, 14)
  const slideIn = on(f, legs + 6, 16)
  const fold = on(f, apart - 4, 18)
  const pack = on(f, packs - 4, 16)
  const boxes = Math.min(12, Math.max(0, Math.floor((f - stack) / 2)))
  const rack = Math.min(16, Math.max(0, Math.floor((f - warehouse + 4) / 2)))
  const carrier: Beat[] = [[c('s9') - 4, 'carry', 'smiling', 'walkB', 12]]
  const hp = hand(f, carrier, lerp(-80, 300, on(f, carry - 4, 40)), FLOOR, 0.74)
  return (
    <g>
      <Home f={f} id="ik-box2" />
      {Cc > 0.001 && <g opacity={Cc}><Warehouse f={f} id="ik-box" /></g>}
      {/* # A) the table that wouldn't fit */}
      {A > 0.001 && <g opacity={A}>
        <Car x={640} y={FLOOR} s={0.85 * pop(f, c('s6') - 4)} />
        <g opacity={on(f, s5 - 2, 6) * (1 - on(f, c('s6'), 6))}><FlatBox x={CX} y={FLOOR - 50} s={1.4 * pop(f, s5 - 2)} label="FLAT BOX" /></g>
        <g transform={`translate(${lerp(420, 620, slideIn)} ${lerp(FLOOR - 120, FLOOR - 140, slideIn)}) rotate(${lerp(-14, 0, slideIn)}) scale(${lerp(0.75, 0.4, slideIn)})`} opacity={on(f, c('s6'), 6) * (1 - slideIn * 0.7)}>
          <Table x={0} y={0} legs={1 - legsOff} />
        </g>
        <Person f={f} who="worker" beats={pushB} x={200} y={FLOOR} s={0.72} o={on(f, c('s6') - 4, 6)} />
        <g opacity={on(f, gillis, 6)}><Label x={200} y={760} t="GILLIS LUNDGREN" col={BLUE} size={36} s={pop(f, gillis)} /></g>
        <g opacity={on(f, couldnt, 6) * (1 - on(f, asked, 6))}><Label x={640} y={680} t="WON'T FIT" col={RED} size={52} s={pop(f, couldnt)} /></g>
        <g opacity={on(f, asked, 6)}><Label x={640} y={680} t="TAKE OFF THE LEGS?" col={SUN} tc={INK} size={46} s={pop(f, asked)} /></g>
        <Glint f={f} at={flat5} x={CX} y={560} col={BOX} />
        <Glint f={f} at={ikea} x={CX + 250} y={560} col={BLUE} />
        <Glint f={f} at={idea} x={300} y={600} col={SUN} />
      </g>}
      {/* # B) mostly empty air → one flat box */}
      {B > 0.001 && <g opacity={B}>
        <g opacity={1 - pack}>
          <g transform={`translate(${CX} ${FLOOR}) scale(1.6)`}><Table x={0} y={0} legs={1 - fold} /></g>
          <rect x={CX - 210} y={FLOOR - 270} width={420} height={270} fill={BLUE} opacity={0.15 * on(f, empty - 4, 8) * (1 - fold)} stroke={BLUE} strokeWidth={4} strokeDasharray="12 10" />
          <g opacity={on(f, air, 6) * (1 - fold)}><Label x={CX} y={860} t="MOSTLY EMPTY AIR" col={BLUE} size={52} s={pop(f, air)} /></g>
        </g>
        <FlatBox x={CX} y={FLOOR - 50} s={1.4 * pop(f, packs - 4)} o={pack} label="ONE FLAT BOX" />
        <g opacity={on(f, box7, 6)}><Label x={CX} y={860} t="SAME TABLE, FLAT" col={GREEN} size={50} s={pop(f, box7)} /></g>
        <Glint f={f} at={finished} x={CX + 200} y={FLOOR - 320} col={SUN} />
        <Glint f={f} at={flat7} x={CX} y={FLOOR - 120} col={WHITE} />
      </g>}
      {/* # C) far more in every truck and warehouse */}
      {Cc > 0.001 && <g opacity={Cc}>
        <g transform={`translate(380 ${FLOOR})`}>
          <rect x={-320} y={-360} width={560} height={320} rx={10} fill="#E9EEF4" stroke={STEEL2} strokeWidth={6} />
          <path d="M240 -280 L330 -280 L360 -200 L360 -40 L240 -40 Z" fill={BLUE} stroke={BLUE2} strokeWidth={5} />
          {[-220, 120, 300].map((d) => <g key={d}><circle cx={d} cy={-30} r={34} fill={INK} /><circle cx={d} cy={-30} r={14} fill={STEEL} /></g>)}
          {f < stack - 2 && <g><g transform="translate(-170 -60) scale(0.55)"><Table x={0} y={0} /></g><g transform="translate(70 -60) scale(0.55)"><Table x={0} y={0} /></g></g>}
          {Array.from({ length: boxes }, (_, k) => <rect key={k} x={-300 + (k % 3) * 176} y={-80 - Math.floor(k / 3) * 66} width={168} height={58} rx={4} fill={BOX} stroke={BOX2} strokeWidth={3} />)}
        </g>
        <g opacity={on(f, truck, 6)}><Label x={300} y={700} t={f >= stack ? 'FAR MORE PER TRUCK' : '2 TABLES PER TRUCK'} col={SUN} tc={INK} size={44} s={pop(f, truck)} /></g>
        <g opacity={on(f, warehouse - 4, 6)} transform={`translate(830 ${FLOOR})`}>
          {[0, 1, 2, 3].map((r) => <rect key={r} x={-110} y={-120 - r * 150} width={220} height={12} fill={STEEL} />)}
          <rect x={-120} y={-600} width={14} height={600} fill={STEEL2} /><rect x={106} y={-600} width={14} height={600} fill={STEEL2} />
          {Array.from({ length: rack }, (_, k) => <rect key={k} x={-100 + (k % 4) * 52} y={-170 - Math.floor(k / 4) * 150} width={46} height={48} fill={BOX} stroke={BOX2} strokeWidth={2} />)}
        </g>
        {[[fewer, 'FEWER TRUCKS', 200], [less, 'LESS SPACE', 500], [lower, 'LOWER COSTS', 800]].map(([at, t, x], k) => <g key={k} opacity={on(f, at as number, 6)}><Label x={x as number} y={560} t={t as string} col={[BLUE, SAGE, GREEN][k]} size={38} s={pop(f, at as number)} /></g>)}
        <Glint f={f} at={tightly} x={300} y={FLOOR - 260} col={LAMP} />
        <Glint f={f} at={more} x={420} y={FLOOR - 200} col={WHITE} />
        <Glint f={f} at={costs} x={800} y={500} col={LAMP} />
      </g>}
      {/* # D) you carry it home — no delivery to pay */}
      {D > 0.001 && <g opacity={D}>
        <Person f={f} who="investorF" beats={carrier} x={lerp(-80, 300, on(f, carry - 4, 40))} y={FLOOR} s={0.74} />
        <FlatBox x={hp.x + 40} y={hp.y - 30} s={0.55} r={-10} />
        <g opacity={on(f, deliver - 6, 6)} transform={`translate(760 ${FLOOR})`}>
          <path d="M-180 -40 L-180 -240 L80 -240 L80 -170 L170 -170 L190 -100 L190 -40 Z" fill={WHITE} stroke={STEEL2} strokeWidth={5} />
          <text x={-50} y={-130} textAnchor="middle" fill={INK2} style={TXT(40, 3)}>DELIVERY</text>
          {[-120, 120].map((d) => <g key={d}><circle cx={d} cy={-36} r={34} fill={INK} /><circle cx={d} cy={-36} r={14} fill={STEEL} /></g>)}
          <g opacity={on(f, deliver, 6)}><Cross x={0} y={-140} s={1.0} /></g>
        </g>
        <g opacity={on(f, either, 6)}><Label x={760} y={820} t="NO DELIVERY TO PAY" col={GREEN} size={44} s={pop(f, either)} /></g>
        <Glint f={f} at={home} x={300} y={600} col={SUN} />
        <Glint f={f} at={pay} x={760} y={900} col={RED} />
      </g>}
      <Vig id="ik-box" k={0.18} />
      <Headline f={f} ink={Cc > 0.5 ? WHITE : INK} lines={[[s5, 'STEP 1: THE FLAT BOX', BLUE2, 104], [think, 'THINK ABOUT IT', INK, 116], [flat8, 'FLAT BOXES STACK', LAMP, 110], [c('s9'), 'AND YOU CARRY IT', INK, 112]]} />
    </g>
  )
}

export const IK_BOX = makePiece('ik-box', 'Step one: in the Scandi home a worker (GILLIS LUNDGREN) pushes a birch table at a little sage car\'s boot (WON\'T FIT), its legs come off (TAKE OFF THE LEGS?) and the parts slide in; a big birch table with a dashed blue box of MOSTLY EMPTY AIR under it comes apart and folds into ONE FLAT BOX (SAME TABLE, FLAT); in a dusk warehouse a truck trailer holding two bulky tables fills instead with a dozen stacked flat boxes (FAR MORE PER TRUCK) and tall steel racks fill with boxes (FEWER TRUCKS, LESS SPACE, LOWER COSTS); back home you carry a flat box on your shoulder past a white DELIVERY van that gets a cross (NO DELIVERY TO PAY).', {
  canvas: 'tall', mood: 'light', Component: Box,
  beats: ["s5", "s5:flat", "s6:ikea", "s6:idea", "s6:employee", "s6:gillis", "s6:couldn't", "s6:fit", "s6:table", "s6:car", "s6:asked", "s6:take", "s6:legs", "s7:think", "s7:finished", "s7:empty", "s7:air", "s7:apart", "s7:packs", "s7:flat", "s7:box", "s8:flat", "s8:stack", "s8:tightly", "s8:more", "s8:truck", "s8:warehouse", "s8:fewer", "s8:less", "s8:lower", "s8:costs", "s9:carry", "s9:home", "s9:pay", "s9:deliver", "s9:either", "s9", "s6"],
  sfx: [['s6:couldn\'t', 'thud', 0.2], ['s6:legs', 'pop', 0.2], ['s7:packs', 'swish', 0.2], ['s8:stack', 'tick', 0.15], ['s8:costs', 'ding', 0.2], ['s9:deliver', 'thud', 0.2]] })
