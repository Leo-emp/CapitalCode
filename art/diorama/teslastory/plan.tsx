// ---------------------------------------------------------------- s13–s22: the plan in four lines
// A) s13      a blog page from August 2006 pinned on the drafting sheet: "The Secret Master Plan" writes itself.
// B) s14–s18  a blueprint staircase: on each step a blue-pencil drawing fills with colour on its word — a red sports
//             car, a blue family car, a white small car, a sun over a solar panel; coins hop up step to step on "money";
//             then a red SECRET stamp slams on the sheet ("don't tell anyone").
// C) s19–s22  why start expensive: brand-new parts with big price tags in a tiny row of three; a rich buyer pays a
//             money bag, the coins pour into the next, cheaper car drawing which fills in; then step one cracks.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person } from '../aimoney/common'
import { EXTRA } from './extra'
import { Car, Coin, Drafting, Mark, MoneyBag, PriceTag, Solar, Sun, Tag, TDefs, TGrain, T, cues, fadeIn, scene, draw } from './kit'

const K = {
  august13: 's13:august', posted13: 's13:posted', plan13: 's13:plan', website13: 's13:website',
  step14: 's14:step', sports14: 's14:sports', car14: 's14:car',
  step15: 's15:step', money15: 's15:money', affordable15: 's15:affordable',
  step16: 's16:step', money16: 's16:money', even16: 's16:even', affordable16: 's16:affordable',
  step17: 's17:step', clean17: 's17:clean', power17: 's17:power', solar17: 's17:solar',
  last18: 's18:last', dont18: "s18:don't", anyone18: 's18:anyone',
  why19: 's19:why', expensive19: 's19:expensive', everyone19: 's19:everyone',
  fortune20: 's20:fortune', parts20: 's20:parts', new20: 's20:new', tiny20: 's20:tiny', numbers20: 's20:numbers',
  buyers21: 's21:buyers', lot21: 's21:lot', money21: 's21:money', next21: 's21:next', cheaper21: 's21:cheaper',
  step22: 's22:step', nearly22: 's22:nearly', killed22: 's22:killed',
}
const STEPS = [{ x: 420, top: 820 }, { x: 800, top: 700 }, { x: 1180, top: 580 }, { x: 1560, top: 460 }]

const Plan: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s14') - 4, BC = c('s19') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = fadeIn(f, BC)
  const stepAt = [t.step14, t.step15, t.step16, t.step17], fillAt = [t.sports14, t.affordable15, t.affordable16, t.clean17]
  const hop = (a: number, from: number, to: number) => { const u = easeInOut(span(f, a, a + 20)); const x = lerp(STEPS[from].x, STEPS[to].x, u), y = lerp(STEPS[from].top - 170, STEPS[to].top - 170, u) - Math.sin(u * Math.PI) * 120; return { x, y, o: on(f, a - 2, 4) * (1 - on(f, a + 22, 6)) } }
  const h1 = hop(t.money15, 0, 1), h2 = hop(t.money16, 1, 2)
  const stamp = span(f, t.dont18, t.dont18 + 8)
  const pour = easeInOut(span(f, t.money21, t.next21 + 10))
  return (
    <g>
      <TDefs />
      {/* ---------------- A) the blog post, August 2006 ---------------- */}
      {A > 0 && <g opacity={A}>
        <Drafting />
        <g opacity={on(f, t.august13 - 4, 8)} transform="translate(960 600)">
          <rect x={-560} y={-330} width={1120} height={660} rx={18} fill="#000" opacity={0.12} transform="translate(10 12)" />
          <rect x={-560} y={-330} width={1120} height={660} rx={18} fill="#fff" /><rect x={-560} y={-330} width={1120} height={70} rx={18} fill={T.steelL} /><rect x={-560} y={-290} width={1120} height={30} fill={T.steelL} />
          {[-520, -485, -450].map((cx, k) => <circle key={cx} cx={cx} cy={-295} r={11} fill={[T.red, T.sun, T.green][k]} />)}
          <rect x={-400} y={-312} width={760} height={36} rx={18} fill="#fff" /><text x={-380} y={-284} fill={T.inkSoft} style={{ font: '500 26px Inter' }}>tesla blog · August 2, 2006</text>
          <text x={-480} y={-170} fill={T.ink} style={{ font: '800 58px Inter' }}>{'The Secret Master Plan'.slice(0, Math.ceil(22 * span(f, t.posted13, t.plan13 + 10)))}</text>
          <text x={-480} y={-110} fill={T.inkSoft} opacity={on(f, t.plan13, 8)} style={{ font: '500 34px Inter' }}>(just between you and me)</text>
          {Array.from({ length: 6 }, (_, k) => <rect key={k} x={-480} y={-40 + k * 52} width={(k % 3 === 2 ? 640 : 900) * span(f, t.website13 - 6 + k * 3, t.website13 + 10 + k * 3)} height={18} rx={9} fill={T.paperD} />)}
        </g>
      </g>}

      {/* ---------------- B) the four steps ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <Drafting />
        {STEPS.map((s, k) => { const o = on(f, stepAt[k] - 4, 8), fill = on(f, fillAt[k] - 2, 16); return o > 0.01 && <g key={k} opacity={o}>
          <rect x={s.x - 190} y={s.top} width={380} height={980 - s.top} fill={T.blueLL} opacity={0.6 + 0.4 * fill} />
          <rect x={s.x - 190} y={s.top} width={380} height={980 - s.top} fill="none" stroke={T.blue} strokeWidth={5} style={draw(span(f, stepAt[k] - 4, stepAt[k] + 14), 2 * (380 + 980 - s.top))} />
          <Tag x={s.x} y={s.top + 70} text={'STEP ' + (k + 1)} size={40} bg={T.blueD} />
          {k === 0 && <Car kind="roadster" x={s.x} y={s.top - 6} s={0.82} ghost={1 - fill} />}
          {k === 1 && <Car kind="sedan" x={s.x} y={s.top - 6} s={0.7} ghost={1 - fill} />}
          {k === 2 && <Car kind="small" x={s.x} y={s.top - 6} s={0.74} ghost={1 - fill} color="url(#tz-white)" />}
          {k === 3 && <g><Sun x={s.x + 90} y={s.top - 230} r={52} o={fill} f={f} /><Solar x={s.x - 40} y={s.top - 6} s={0.9} glint={span(f, t.solar17, t.solar17 + 30)} o={0.35 + 0.65 * fill} /></g>}
          <Tag x={s.x} y={s.top + 160} text={['SPORTS CAR', 'AFFORDABLE CAR', 'EVEN CHEAPER', 'CLEAN POWER'][k]} size={38} bg={[T.red, T.blue, T.ink, T.sunD][k]} o={fill} />
        </g> })}
        <Coin x={h1.x} y={h1.y} r={42} o={h1.o} /><Coin x={h2.x} y={h2.y} r={42} o={h2.o} />
        {stamp > 0 && <g transform={`translate(600 340) rotate(-6) scale(${lerp(1.3, 0.78, stamp)})`} opacity={stamp}>
          <rect x={-470} y={-90} width={940} height={180} rx={20} fill="none" stroke={T.red} strokeWidth={14} />
          <text x={0} y={40} textAnchor="middle" fill={T.red} style={{ font: '400 120px "Bebas Neue"', letterSpacing: 8 }}>DON'T TELL ANYONE</text>
        </g>}
      </g>}

      {/* ---------------- C) why start expensive ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <Drafting />
        <Person f={f} who="hero" beats={[[0, 'idle', 'neutral'], [t.why19, 'scratchHead', 'thinking'], [t.fortune20, 'shock', 'shocked'], [t.buyers21, 'explain', 'smiling'], [t.killed22, 'facepalm', 'worried']]} x={230} y={1060} s={0.72} />
        {/* new parts, each with a big price tag, made in tiny numbers */}
        <g opacity={on(f, t.parts20 - 2, 8) * (1 - on(f, t.buyers21 - 6, 8))}>
          {[0, 1, 2].map((k) => <g key={k} opacity={on(f, t.parts20 + k * 5, 8)} transform={`translate(${720 + k * 380} 700)`}>
            {k === 0 && <g><rect x={-120} y={-60} width={240} height={140} rx={14} fill="url(#tz-cell)" /><rect x={-100} y={-40} width={200} height={20} rx={8} fill="#fff" opacity={0.3} /><rect x={110} y={-20} width={24} height={50} rx={6} fill={T.steelD} /></g>}
            {k === 1 && <g><circle r={90} fill="url(#tz-steel)" /><circle r={40} fill={T.steelD} />{Array.from({ length: 8 }, (_, j) => <rect key={j} x={-14} y={-112} width={28} height={30} rx={6} fill={T.steelD} transform={`rotate(${j * 45 + f})`} />)}</g>}
            {k === 2 && <Car kind="roadster" x={0} y={70} s={0.6} />}
            <PriceTag x={-60} y={-160} text="$$$" s={0.8} o={on(f, t.new20 + k * 4, 8)} />
          </g>)}
          <Tag x={1100} y={900} text="NEW PARTS, TINY NUMBERS" size={46} bg={T.ink} o={on(f, t.tiny20, 8)} />
        </g>
        <g opacity={on(f, t.buyers21 - 4, 8)}>
          <Person f={f} who="investorF" beats={[[0, 'idle', 'smiling'], [t.lot21, 'offer', 'smiling'], [t.cheaper21, 'thumbsUp', 'smiling']]} x={700} y={1060} s={0.72} />
          <MoneyBag x={lerp(840, 1400, pour)} y={lerp(860, 760, pour) - Math.sin(pour * Math.PI) * 140} s={0.6} label="$" o={on(f, t.lot21, 8) * (1 - on(f, t.next21 + 10, 6))} />
          <Car kind="sedan" x={1450} y={860} s={0.95} ghost={1 - on(f, t.next21 + 6, 18)} />
          <Tag x={1450} y={560} text="THE NEXT, CHEAPER CAR" size={44} bg={T.blue} o={on(f, t.next21, 8)} />
          {/* step one cracks */}
          <g opacity={on(f, t.step22, 8)}><rect x={560} y={500} width={300} height={70} rx={12} fill={T.red} /><text x={710} y={550} textAnchor="middle" fill="#fff" style={{ font: '400 46px "Bebas Neue"', letterSpacing: 3 }}>STEP ONE</text>
            <path d="M650 500 L670 530 L655 545 L690 570 M760 500 L745 525 L770 545" stroke={T.ink} strokeWidth={6} fill="none" style={draw(span(f, t.killed22, t.killed22 + 12), 400)} /></g>
        </g>
      </g>}

      <Headline f={f} lines={[[t.august13, 'AUGUST 2006', T.ink, 100], [t.step14, 'THE MASTER PLAN', T.ink, 100], [t.why19, 'WHY START EXPENSIVE?', T.ink, 100]]} />
      <Mark f={f} at={(EXTRA['tz-plan'] ?? []).map(c)} />
      <TGrain />
    </g>
  )
}

export const TZ_PLAN = makePiece('tz-plan', 'The 2006 master plan: a blog page "The Secret Master Plan" writes itself on the drafting sheet; a blueprint staircase of four steps whose pencil drawings fill with colour on their words (sports car, affordable car, even cheaper car, sun over a solar panel) while coins hop up the steps; a DON\'T TELL ANYONE stamp; then why start expensive: new parts with $$$ tags in tiny numbers, a rich buyer pays a money bag that pours into the next, cheaper car drawing, and step one cracks', {
  mood: 'light', Component: Plan, beats: [...Object.values(K), ...(EXTRA['tz-plan'] ?? [])],
  sfx: [['s13:posted', 'click', 0.08], ['s15:money', 'coin', 0.1], ['s16:money', 'coin', 0.1], ["s18:don't", 'thump', 0.12], ['s21:money', 'cash', 0.1], ['s22:killed', 'crack', 0.1]] })
