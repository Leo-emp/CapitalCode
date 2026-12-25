// ---------------------------------------------------------------- s47–s51: what stays (3) — THE PLAN, A BLUEPRINT STUDIO.
// The world is a blueprint: deep cobalt paper with a white grid, chalk-white line drawings, brass desk lamps.
// A) An engineer at a drafting table; a huge blueprint unrolls on the wall with three chip outlines already drawn
//    (designed years ahead).
// B) A road runs across the studio floor with three milestones: VERA RUBIN rolling out on a truck (shipping this
//    summer), RUBIN ULTRA on a 2027 post, FEYNMAN still a blueprint outline on a 2028 post.
// C) The finance chief at her desk with a 2013 desk calendar; beside her a tiny $4B coin stack and a $216B tower that
//    rises to fifty times its height (×50).
// D) The engine: a big engine block with turning gears and a glowing chip heart; a car body draws itself around it,
//    and the driver's seat stays empty under a spotlight.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Label, Person, win, type Beat } from '../aimoney/common'
import { Chip, GOLD, GOLDD, GREEN, INK, RED, WHITE, CREAM, TXT } from './kit'
import { SignPanel } from './props'

const K = {
  third: 's47:third', plan: 's47:plan', new47: 's47:new', years: 's47:years', design: 's47:design', mapped: 's47:mapped',
  newest: 's48:newest', vera: 's48:vera', shipping: 's48:shipping', summer: 's48:summer', ultra: 's48:ultra', twentyseven: 's48:twentyseven', feynman: 's48:feynman', twentyeight: 's48:twentyeight',
  person: 's49:person', charge: 's49:charge', kress: 's49:kress', money: "s49:nvidia's", thirteen: 's49:thirteen',
  time: 's50:time', sales: 's50:sales', four: 's50:four', sixteen: 's50:sixteen', fifty: 's50:fifty', bigger: 's50:bigger',
  engine: 's51:engine', running: 's51:running', car: 's51:car', whole: 's51:whole',
}
type Key = keyof typeof K

const BLUE = '#123A7A', BLUE2 = '#0C2A5C', CHALK = '#E8F1FF', CHALK2 = '#9FC0F0'

// # blueprint room: cobalt paper with a white grid, a brass lamp glow, the floor line
const Studio: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <defs><radialGradient id="jxp-glow" cx="0.5" cy="0.35" r="0.7"><stop offset="0%" stopColor="#2A5AA8" /><stop offset="100%" stopColor={BLUE2} /></radialGradient></defs>
    <rect width={1920} height={1080} fill="url(#jxp-glow)" />
    {Array.from({ length: 33 }, (_, k) => <path key={`v${k}`} d={`M${k * 60} 0 L${k * 60} 1080`} stroke={CHALK2} strokeOpacity={k % 5 ? 0.08 : 0.18} strokeWidth={2} />)}
    {Array.from({ length: 19 }, (_, k) => <path key={`h${k}`} d={`M0 ${k * 60} L1920 ${k * 60}`} stroke={CHALK2} strokeOpacity={k % 5 ? 0.08 : 0.18} strokeWidth={2} />)}
    <path d="M0 860 L1920 860" stroke={CHALK} strokeWidth={4} opacity={0.6} />
    <rect x={0} y={860} width={1920} height={220} fill="#0A2250" opacity={0.7} />
    {[300, 1620].map((x, k) => <g key={x}><path d={`M${x} 0 L${x} 120`} stroke="#C9A13A" strokeWidth={4} /><path d={`M${x - 46} 160 L${x - 26} 120 L${x + 26} 120 L${x + 46} 160 Z`} fill="#C9A13A" stroke={INK} strokeWidth={4} />
      <ellipse cx={x} cy={420} rx={200} ry={300} fill="#FFE9A6" opacity={0.05 + 0.01 * Math.sin(f / 20 + k)} /></g>)}
  </g>
)

// # a chalk-line chip outline (blueprint version); solid 0..1 fills it in as a real chip
const ChipPlan: React.FC<{ x: number; y: number; s?: number; solid: number; draw: number }> = ({ x, y, s = 1, solid, draw }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g opacity={1 - solid}>
      <rect x={-110} y={-110} width={220} height={220} rx={20} fill="none" stroke={CHALK} strokeWidth={5} strokeDasharray={880} strokeDashoffset={880 * (1 - draw)} />
      <rect x={-60} y={-60} width={120} height={120} rx={10} fill="none" stroke={CHALK} strokeWidth={4} strokeDasharray={480} strokeDashoffset={480 * (1 - draw)} />
      {[-70, -35, 0, 35, 70].map((p) => <g key={p} opacity={draw}><path d={`M${p} -110 L${p} -130 M${p} 110 L${p} 130 M-110 ${p} L-130 ${p} M110 ${p} L130 ${p}`} stroke={CHALK} strokeWidth={4} /></g>)}
    </g>
    {solid > 0 && <g opacity={solid}><Chip x={0} y={0} s={1.2} glow={solid} /></g>}
  </g>
)

const Plan: React.FC<PieceProps> = ({ f, c, from }) => {
  const q = Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<Key, number>
  const AB = q.newest - 6, BC = q.person - 6, CD = q.engine - 6
  const A = win(f, from - 10, AB), B = win(f, AB - 8, BC), Cc = win(f, BC - 8, CD), D = on(f, CD - 8, 10)
  const eng: Beat[] = [[from, 'measure', 'thinking'], [q.years, 'point', 'smiling'], [q.mapped, 'present', 'smiling']]
  const unroll = span(f, q.plan, q.design + 6)
  // # B: the road
  const truck = span(f, q.shipping, q.summer + 30)
  // # C: Kress + stacks
  const kr: Beat[] = [[BC, 'read', 'smiling'], [q.kress, 'confident', 'smiling'], [q.sales, 'present', 'smiling'], [q.fifty, 'celebrate', 'smiling']]
  const tower = span(f, q.sixteen - 10, q.fifty + 10)
  // # D: the engine + car
  const car = span(f, q.car, q.whole + 10)
  return (
    <g>
      <Studio f={f} />
      {/* # A) the drafting table and the unrolling blueprint */}
      {A > 0.001 && <g opacity={A}>
        <g transform="translate(330 860)"><path d="M-150 -170 L150 -210 L170 -190 L-130 -150 Z" fill="#D8E6FF" stroke={INK} strokeWidth={5} /><path d="M-100 -150 L-120 0 M120 -190 L140 0" stroke="#C9A13A" strokeWidth={10} /></g>
        <Person f={f} who="worker" beats={eng} x={180} y={880} s={0.84} />
        <g transform="translate(560 220)">
          <rect x={0} y={0} width={1220 * unroll} height={520} fill="#1C4A9A" stroke={CHALK} strokeWidth={5} />
          <ellipse cx={1220 * unroll} cy={260} rx={24} ry={270} fill="#D8E6FF" stroke={INK} strokeWidth={5} />
          {[0, 1, 2].map((k) => { const x = 220 + k * 390
            return unroll * 1220 > x + 140 ? <g key={k}><ChipPlan x={x} y={240} s={0.95} solid={0} draw={on(f, q.design + k * 6, 16)} />
              <Label x={x} y={460} text={['NEXT', 'AFTER', 'AND AFTER'][k]} size={36} font="Bebas Neue" color={CHALK} /></g> : null })}
        </g>
      </g>}
      {/* # B) the road with three milestones */}
      {B > 0.001 && <g opacity={B}>
        <path d="M0 900 Q960 840 1920 900 L1920 1000 Q960 940 0 1000 Z" fill="#0A2250" stroke={CHALK} strokeWidth={4} />
        {Array.from({ length: 12 }, (_, k) => <rect key={k} x={60 + k * 160} y={924 - Math.sin((k / 11) * Math.PI) * 40} width={80} height={10} rx={4} fill={CHALK} opacity={0.6} />)}
        {/* # 1: Vera Rubin rolling out on a truck */}
        <g opacity={on(f, q.vera, 8)} transform={`translate(${lerp(380, 560, truck)} 880) scale(1.5)`}>
          <rect x={-150} y={-150} width={240} height={140} rx={10} fill={CREAM} stroke={INK} strokeWidth={5} /><rect x={90} y={-110} width={90} height={100} rx={10} fill="#3A6EA8" stroke={INK} strokeWidth={5} />
          <circle cx={-90} cy={0} r={28} fill={INK} /><circle cx={130} cy={0} r={28} fill={INK} />
          <g transform="translate(-30 -80) scale(0.4)"><Chip x={0} y={0} glow={1} /></g>
          <Label x={-30} y={-176} text="VERA RUBIN · SHIPPING" size={40} font="Bebas Neue" color={GREEN} />
        </g>
        {/* # 2: Rubin Ultra on the 2027 post */}
        <g opacity={on(f, q.ultra, 8)} transform="translate(1120 870) scale(1.35)">
          <rect x={-8} y={-200} width={16} height={200} fill="#C9A13A" />
          <g transform={`translate(0 -300) scale(${pop(f, q.ultra)})`}><ChipPlan x={0} y={0} s={0.7} solid={0.65} draw={1} /></g>
          <rect x={-120} y={-150} width={240} height={104} rx={12} fill={BLUE2} stroke={CHALK} strokeWidth={4} /><text y={-106} textAnchor="middle" fill={GOLD} style={TXT(44)}>2027</text><text y={-62} textAnchor="middle" fill={CHALK} style={TXT(38)}>RUBIN ULTRA</text>
        </g>
        {/* # 3: Feynman, still a blueprint, on the 2028 post */}
        <g opacity={on(f, q.feynman, 8)} transform="translate(1620 870) scale(1.35)">
          <rect x={-8} y={-200} width={16} height={200} fill="#C9A13A" />
          <g transform={`translate(0 -300) scale(${pop(f, q.feynman)})`}><ChipPlan x={0} y={0} s={0.7} solid={0} draw={on(f, q.feynman, 20)} /></g>
          <rect x={-120} y={-150} width={240} height={104} rx={12} fill={BLUE2} stroke={CHALK} strokeWidth={4} /><text y={-106} textAnchor="middle" fill={GOLD} style={TXT(44)}>2028</text><text y={-62} textAnchor="middle" fill={CHALK} style={TXT(38)}>FEYNMAN</text>
        </g>
      </g>}
      {/* # C) the finance chief since 2013, and sales ×50 */}
      {Cc > 0.001 && <g opacity={Cc}>
        <g transform="translate(520 880) scale(1.25)"><rect x={-220} y={-160} width={440} height={30} rx={8} fill="#8A5A3A" stroke={INK} strokeWidth={5} /><rect x={-200} y={-130} width={24} height={130} fill="#6A4A2A" /><rect x={176} y={-130} width={24} height={130} fill="#6A4A2A" />
          <g transform="translate(120 -200)"><rect x={-50} y={-40} width={100} height={80} rx={8} fill={WHITE} stroke={INK} strokeWidth={4} /><rect x={-50} y={-40} width={100} height={24} rx={8} fill={RED} /><text y={30} textAnchor="middle" fill={INK} style={TXT(40)}>2013</text></g>
          <g transform="translate(-80 -186)"><rect x={-60} y={-14} width={120} height={20} fill={CREAM} stroke={INK} strokeWidth={3} /><rect x={-56} y={-26} width={112} height={14} fill={CREAM} stroke={INK} strokeWidth={3} /></g></g>
        <Person f={f} who="investorF" beats={kr} x={320} y={900} s={1.05} />
        <g opacity={on(f, q.kress, 8)}><Label x={420} y={960} text="FINANCE CHIEF SINCE 2013" size={34} font="Bebas Neue" color={GOLD} /></g>
        {/* # $4B: a tiny stack; $216B: a tower ~50× taller */}
        <g opacity={on(f, q.four, 8)} transform="translate(980 860)">
          {[0].map((k) => <g key={k}><ellipse cx={0} cy={-4} rx={60} ry={14} fill={GOLDD} stroke={INK} strokeWidth={3} /><ellipse cx={0} cy={-10} rx={60} ry={14} fill={GOLD} stroke={INK} strokeWidth={3} /></g>)}
          <Label x={0} y={40} text="$4B" size={44} font="Bebas Neue" color={CHALK} />
        </g>
        <g opacity={on(f, q.sixteen - 10, 8)} transform="translate(1380 860)">
          {Array.from({ length: Math.round(46 * tower) }, (_, k) => <g key={k}><ellipse cx={0} cy={-4 - k * 13} rx={90} ry={16} fill={GOLDD} stroke={INK} strokeWidth={3} /><ellipse cx={0} cy={-10 - k * 13} rx={90} ry={16} fill={GOLD} stroke={INK} strokeWidth={3} /></g>)}
          <Label x={0} y={40} text="$216B" size={44} font="Bebas Neue" color={CHALK} />
          <g opacity={on(f, q.fifty, 8)} transform={`translate(190 -400) scale(${pop(f, q.fifty)})`}><circle r={70} fill={GREEN} stroke={INK} strokeWidth={5} /><text y={20} textAnchor="middle" fill={INK} style={TXT(64)}>×50</text></g>
        </g>
      </g>}
      {/* # D) the engine, and the car with the empty seat */}
      {D > 0.001 && <g opacity={D}>
        <g transform="translate(960 600) scale(1.25)">
          {/* # car body drawing itself */}
          <path d="M-640 160 L-600 40 Q-520 -60 -360 -80 L-160 -200 Q40 -240 220 -190 L420 -70 Q600 -40 640 60 L640 160 Z" fill="none" stroke={CHALK} strokeWidth={8} strokeDasharray={3000} strokeDashoffset={3000 * (1 - car)} strokeLinejoin="round" />
          {[-420, 420].map((x) => <g key={x} opacity={car} transform={`rotate(${f * 2} ${x} 160)`}><circle cx={x} cy={160} r={90} fill="#0A2250" stroke={CHALK} strokeWidth={8} /><path d={`M${x - 60} 160 L${x + 60} 160 M${x} 100 L${x} 220`} stroke={CHALK} strokeWidth={6} /></g>)}
          {/* # the empty driver's seat, spotlit */}
          <g opacity={on(f, q.whole, 10)}><path d="M-120 -40 L-110 -170 Q-80 -200 -40 -170 L-40 -40 Z" fill="#3A4A6A" stroke={CHALK} strokeWidth={5} /><rect x={-150} y={-50} width={140} height={34} rx={10} fill="#3A4A6A" stroke={CHALK} strokeWidth={5} />
            <ellipse cx={-80} cy={-20} rx={140} ry={30} fill={GOLD} opacity={0.25} /><text x={-80} y={-220} textAnchor="middle" fill={GOLD} style={TXT(80)}>?</text></g>
          {/* # the engine block with gears and the chip heart */}
          <g transform="translate(260 10)">
            <rect x={-200} y={-150} width={400} height={260} rx={24} fill="#2A3A5A" stroke={INK} strokeWidth={6} />
            {[[-110, -40, 70], [100, 10, 90]].map(([x, y, r], k) => <g key={k} transform={`rotate(${(k ? -1 : 1) * f * 3 * on(f, q.running, 20)} ${x} ${y})`}>
              {Array.from({ length: 10 }, (_, i) => <rect key={i} x={(x as number) - 12} y={(y as number) - (r as number) - 14} width={24} height={28} fill="#C9A13A" transform={`rotate(${i * 36} ${x} ${y})`} />)}
              <circle cx={x} cy={y} r={r} fill="#C9A13A" stroke={INK} strokeWidth={5} /><circle cx={x} cy={y} r={(r as number) * 0.4} fill="#2A3A5A" stroke={INK} strokeWidth={4} /></g>)}
            <g transform="translate(0 -40) scale(0.5)"><Chip x={0} y={0} glow={1} /></g>
          </g>
        </g>
        <g opacity={on(f, q.engine, 8)}><Label x={1220} y={940} text="THE ENGINE" size={40} font="Bebas Neue" color={GREEN} /></g>
        <g opacity={on(f, q.whole, 8)}><Label x={880} y={940} text="THE DRIVER?" size={40} font="Bebas Neue" color={GOLD} /></g>
      </g>}
      <SignPanel o={on(f, from - 6, 8)} />
      <Headline f={f} y={124} lines={[[from, 'WHAT STAYS #3: THE PLAN', WHITE, 96], [q.newest, 'CHIPS PLANNED TO 2028', WHITE, 96], [q.person, 'THE STAND-IN ISN’T NEW', WHITE, 92],
        [q.four, '$4B → $216B A YEAR', GREEN, 96], [q.engine, 'THE ENGINE KEEPS RUNNING', GREEN, 92], [q.car, 'BUT WHO DRIVES?', GOLD, 100]]} />
    </g>
  )
}

export const JX_PLAN = makePiece('jx-plan', 'What stays (3), the plan, in a cobalt blueprint studio with a white grid and brass lamps: an engineer at a drafting table as a huge blueprint unrolls with three chip outlines drawing themselves (NEXT, AFTER, AND AFTER); a road across the floor with VERA RUBIN · SHIPPING on a rolling truck, RUBIN ULTRA on a 2027 post and FEYNMAN still a chalk outline on a 2028 post; the finance chief at her desk with a 2013 calendar (FINANCE CHIEF SINCE 2013) beside a tiny $4B coin stack and a $216B tower rising to ×50; an engine block with turning gold gears and a glowing chip heart as a car body draws itself around it and the driver\'s seat stays empty under a spotlight (THE DRIVER?).', {
  mood: 'dark', Component: Plan, beats: Object.values(K),
  sfx: [['s47:plan', 'swish', 0.18], ['s48:shipping', 'whoosh', 0.15], ['s48:feynman', 'pop', 0.18], ['s50:fifty', 'ding', 0.2], ['s51:running', 'riser', 0.15], ['s51:whole', 'thump', 0.2]] })
