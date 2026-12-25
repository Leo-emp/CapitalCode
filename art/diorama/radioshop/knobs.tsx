// ---------------------------------------------------------------- s30–s36: inside the machine — the knobs, then steps 1–4
// the workshop: the walnut radio-machine stands left with eight brass knobs and a dial meter (0–100, "how sure: ripe").
// s30 the knobs ring up as "knobs" is said; s31 two knobs get leader-line labels HOW RED? and HOW SHINY?;
// s32 all knobs spin to random angles, the meter drops to 0; s33 STEP 1: a tomato photo slides in on the right and
// the needle swings to 30 (tag GUESS: 30%); s34 STEP 2: an answer card RIPE = 100% with a tick; s35 STEP 3: a ruler
// from 30 to 100 with a red brace 70 POINTS OFF; s36 STEP 4: every knob turns a tiny bit, little curved arrows by them.
// A small corner note MADE-UP EXAMPLE stays during the worked steps.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { EXTRA } from './extra'
import { Arrow, Cabinet, Mark, Photo, RDefs, RGrain, R, Tag, Tick, Tomato, Workshop, cues } from './kit'

const K = {
  inside30: 's30:inside', huge30: 's30:huge', numbers30: 's30:numbers', knobs30: 's30:knobs', radio30: 's30:radio',
  knob31: 's31:knob', clue31: 's31:clue', red31: 's31:red', shiny31: 's31:shiny',
  start32: 's32:start', random32: 's32:random', nothing32: 's32:nothing',
  one33: 's33:one', photo33: 's33:photo', guess33: 's33:guess', thirty33: 's33:thirty', ripe33: "s33:ripe",
  two34: 's34:two', answer34: 's34:answer', ripe34: 's34:ripe', hundred34: 's34:hundred',
  three35: 's35:three', wrong35: 's35:wrong', thirty35: 's35:thirty', hundred35: 's35:hundred', seventy35: 's35:seventy', off35: 's35:off',
  four36: 's36:four', turns36: 's36:turns', tiny36: 's36:tiny', direction36: 's36:direction', wrong36: 's36:wrong',
}
const BASE = [20, -40, 60, 0, -70, 30, 45, -20], RAND = [130, -110, 75, -150, 160, -30, 95, -125], NUDGE = [10, -8, 7, -9, 8, -6, 9, -7]
const CX = 760, CY = 960, CS = 1.15
// # knob k centre in scene space (matches Cabinet layout: 4 columns, W 560, H 492)
const kp = (k: number) => ({ x: CX + (-200 + (k % 4) * (400 / 3)) * CS, y: CY + (-192 + Math.floor(k / 4) * 96) * CS })
const Knobs: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const spin = easeInOut(span(f, t.random32 - 6, t.random32 + 16)), nudge = easeInOut(span(f, t.turns36 - 2, t.tiny36 + 10))
  const angles = BASE.map((b, k) => lerp(b, RAND[k], spin) + NUDGE[k] * nudge)
  const meter = f < t.random32 ? 0.5 : f < t.thirty33 - 4 ? lerp(0.5, 0, spin) : 0.3
  const rings = BASE.map((_, k) => (f >= t.knobs30 - 2 && f < t.knobs30 + 26) || (f >= t.red31 - 2 && f < t.start32 && k === 0) || (f >= t.shiny31 - 2 && f < t.start32 && k === 4) ? R.tomato : undefined)
  const step = f >= t.four36 - 4 ? 4 : f >= t.three35 - 4 ? 3 : f >= t.two34 - 4 ? 2 : f >= t.one33 - 4 ? 1 : 0
  const k0 = kp(0), k4 = kp(4)
  return (
    <g>
      <RDefs />
      <Workshop />
      <Cabinet x={CX} y={CY} s={CS} knobs={angles} meter={meter} rings={rings} glow={on(f, t.huge30 - 2, 8) * (1 - on(f, t.knobs30, 8))} o={on(f, t.inside30 - 6, 10)} />
      {/* # leader-line labels stuck to the two knobs they name */}
      <g opacity={on(f, t.red31 - 2, 8) * (1 - on(f, t.start32 - 4, 8))}><line x1={k0.x - 44} y1={k0.y} x2={300} y2={k0.y} stroke={R.ink} strokeWidth={4} /><Tag x={200} y={k0.y + 14} text="HOW RED?" size={40} bg={R.tomato} /></g>
      <g opacity={on(f, t.shiny31 - 2, 8) * (1 - on(f, t.start32 - 4, 8))}><line x1={k4.x - 44} y1={k4.y} x2={300} y2={k4.y} stroke={R.ink} strokeWidth={4} /><Tag x={200} y={k4.y + 14} text="HOW SHINY?" size={40} bg={R.teal} /></g>
      <Tag x={760} y={300} text="RANDOM: KNOWS NOTHING" size={44} bg={R.inkSoft} o={on(f, t.random32 - 2, 8) * (1 - on(f, t.one33 - 6, 8))} />
      {/* # the worked example on the right */}
      {step >= 1 && <g>
        <Photo x={lerp(2100, 1560, easeInOut(span(f, t.photo33 - 8, t.photo33 + 10)))} y={430} s={1.05} r={2}><Tomato x={0} y={-6} r={64} /></Photo>
        <Tag x={1240} y={440} text="GUESS: 30%" size={46} bg={R.brassD} o={on(f, t.thirty33 - 2, 8)} />
      </g>}
      {step >= 2 && <g opacity={on(f, t.answer34 - 4, 8)}><rect x={1400} y={650} width={320} height={110} rx={14} fill="#FFFDF5" stroke={R.green} strokeWidth={5} /><text x={1560} y={722} textAnchor="middle" fill={R.green} style={{ font: '400 54px "Bebas Neue"', letterSpacing: 2 }} opacity={on(f, t.ripe34 - 2, 8)}>{f >= t.hundred34 - 2 ? 'RIPE = 100%' : 'RIPE'}</text><Tick x={1760} y={705} r={34} p={span(f, t.ripe34, t.ripe34 + 10)} /></g>}
      {step >= 3 && <g opacity={on(f, t.wrong35 - 4, 8)}>
        <rect x={1180} y={830} width={600} height={26} rx={13} fill={R.paperD} stroke={R.woodD} strokeWidth={3} />
        {[0, 25, 50, 75, 100].map((v) => <g key={v}><line x1={1180 + v * 6} y1={830} x2={1180 + v * 6} y2={812} stroke={R.woodD} strokeWidth={3} /><text x={1180 + v * 6} y={804} textAnchor="middle" fill={R.inkSoft} style={{ font: '600 22px Inter' }}>{v}</text></g>)}
        <circle cx={1180 + 30 * 6} cy={843} r={16} fill={R.brassD} opacity={on(f, t.thirty35 - 2, 6)} /><circle cx={1780} cy={843} r={16} fill={R.green} opacity={on(f, t.hundred35 - 2, 6)} />
        <path d={`M${1360} 880 q0 26 30 26 H${lerp(1390, 1750, on(f, t.seventy35 - 4, 12))}`} stroke={R.tomato} strokeWidth={8} fill="none" strokeLinecap="round" />
        <Tag x={1570} y={960} text="70 POINTS OFF" size={46} bg={R.tomato} o={on(f, t.seventy35 - 2, 8)} />
      </g>}
      {step >= 4 && BASE.map((_, k) => { const p = kp(k), o = on(f, t.turns36 - 2, 8) * (1 - on(f, t.wrong36 + 6, 8))
        return <g key={k} opacity={o}><path d={`M${p.x - 50} ${p.y - 18} A52 52 0 0 1 ${p.x + 18} ${p.y - 50}`} stroke={R.teal} strokeWidth={6} fill="none" strokeLinecap="round" /><Arrow x1={p.x + 4} y1={p.y - 52} x2={p.x + 22} y2={p.y - 48} color={R.teal} w={6} /></g> })}
      {step >= 1 && <text x={1880} y={1060} textAnchor="end" fill="#FFF3DF" opacity={0.95} style={{ font: '400 30px "Bebas Neue"', letterSpacing: 2 }}>MADE-UP EXAMPLE</text>}
      <Headline f={f} lines={[[t.inside30, 'A MACHINE FULL OF KNOBS', R.ink, 100], [t.one33, 'STEP 1: IT GUESSES', R.ink, 100], [t.two34, 'STEP 2: THE RIGHT ANSWER', R.ink, 100], [t.three35, 'STEP 3: HOW WRONG?', R.ink, 100], [t.four36, 'STEP 4: NUDGE EVERY KNOB', R.ink, 100]]} />
      <Mark f={f} at={(EXTRA['rk-knobs'] ?? []).map(c)} />
      <RGrain />
    </g>
  )
}

export const RK_KNOBS = makePiece('rk-knobs', 'Inside the machine: the walnut radio-machine with eight brass knobs and a 0–100 dial meter; knobs ring up on "knobs"; two knobs get leader-line labels HOW RED? and HOW SHINY?; all knobs spin to random and the needle drops (knows nothing); step 1 a tomato photo slides in and the needle swings to 30 (GUESS: 30%); step 2 an answer card RIPE = 100% with a tick; step 3 a ruler from 30 to 100 with a red brace 70 POINTS OFF; step 4 every knob turns a tiny bit with little curved arrows; corner note MADE-UP EXAMPLE', {
  mood: 'light', Component: Knobs, beats: [...Object.values(K), ...(EXTRA['rk-knobs'] ?? [])],
  sfx: [['s32:random', 'click', 0.07], ['s33:thirty', 'tick', 0.07], ['s34:hundred', 'ding', 0.07], ['s36:tiny', 'click', 0.06]] })
