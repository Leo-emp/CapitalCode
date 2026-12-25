// ---------------------------------------------------------------- chapter 5: the answer + CTA (s81–s90)
// The through-line pays off: YOUR BUSINESS lights floor by floor as each step is recapped and, on the multiplier,
// the whole building turns into the gold tower. Then the odds on the dusk street, the scissors-to-tower payoff,
// and a calm CTA: a glowing phone on a pedestal pouring coins (next video, no logos) and you pressing a drawn
// subscribe button with a bell.
import React from 'react'
import { lerp, on, span, easeInOut, easeOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person } from '../aimoney/common'
import { B, BDefs, BGrain, BIG, Business, Coins, GoldTower, PlayCard, Scissors, Shade, Street, Tag, Tick, cues, fadeIn, pop, scene, win } from './kit'
import { FlyCoin, Shop } from './kit2'

const KN = {
  build81: 's81:build', billiondollar81: 's81:billiondollar', business81: 's81:business',
  start82: 's82:start', idea82: 's82:idea', problem82: 's82:problem', feel82: 's82:feel', white82: 's82:white', trousers82: 's82:trousers',
  cheap83: 's83:cheap', millions83: 's83:millions', once83: 's83:once', funny83: 's83:funny', video83: 's83:video',
  paying84: 's84:paying', again84: 's84:again', few84: 's84:few', month84: 's84:month',
  multiplier85: 's85:multiplier', rest85: 's85:rest', profit85: 's85:profit', many85: 's85:many', front85: 's85:front',
  odds86: 's86:odds', half86: 's86:half', new86: 's86:new', five86: 's86:five',
  last87: 's87:last', cleverest87: 's87:cleverest', real87: 's87:real', cheap87: 's87:cheap', customers87: 's87:customers', back87: 's87:back',
  five88: 's88:five', scissors88: 's88:scissors', became88: 's88:became', one88: 's88:one', billion88: 's88:billion',
  next89: 's89:next', company89: 's89:company', phone89: 's89:phone', money89: 's89:money', earth89: 's89:earth', apple89: 's89:apple',
  want90: 's90:want', money90: 's90:money', works90: 's90:works', subscribe90: 's90:subscribe', miss90: 's90:miss',
}
// # a drawn subscribe button: a red rounded button with a bell beside it; press 0..1 sinks it, ring wiggles the bell
const SubButton: React.FC<{ x: number; y: number; s?: number; press: number; ring: number; f: number; o?: number }> = ({ x, y, s = 1, press, ring, f, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-230} y={-56 + 10} width={460} height={112} rx={56} fill="#8E1E1A" />
    <rect x={-230} y={-56 + 10 * press} width={460} height={112} rx={56} fill={press > 0.5 ? '#9A9AA6' : B.red} />
    <text x={0} y={18 + 10 * press} textAnchor="middle" fill="#FFFFFF" style={BIG(64, 4)}>{press > 0.5 ? 'SUBSCRIBED' : 'SUBSCRIBE'}</text>
    <g transform={`translate(320 0) rotate(${ring * 18 * Math.sin(f / 2)})`}>
      <path d="M-40 26 Q-40 -46 0 -46 Q40 -46 40 26 L52 40 H-52 Z" fill={B.gold} stroke={B.goldD} strokeWidth={4} /><circle cx={0} cy={52} r={12} fill={B.goldD} /><circle cx={0} cy={-52} r={8} fill={B.goldD} />
    </g>
  </g>
)
const EndPiece: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, KN)
  const AB = t.odds86 - 6, BC = t.five88 - 6, CD = t.next89 - 6
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = fadeIn(f, CD)
  const gold = easeInOut(span(f, t.rest85, t.many85 + 6))
  const shut = (k: number) => [1, 3, 4, 7, 8].includes(k) ? span(f, t.half86 + k * 2, t.half86 + k * 2 + 12) : 0
  const rise = span(f, t.became88, t.billion88 + 10)
  const press = span(f, t.subscribe90, t.subscribe90 + 8)
  return (
    <g>
      <BDefs dark={Bs > 0.5} />
      {A > 0 && <g opacity={A}>
        <Street f={f} />
        {/* # the building lights up floor by floor as the steps are said, then turns to gold on the multiplier */}
        <g opacity={1 - gold}><Business x={1060} y={905} s={0.88} floors={4} lit={[on(f, t.problem82, 8), on(f, t.cheap83, 8), on(f, t.paying84, 8), on(f, t.multiplier85, 8)]} f={f} /></g>
        <GoldTower x={1060} y={905} s={1.0} h={gold} f={f} o={gold > 0 ? 1 : 0} />
        {/* # each step's own small reminder, beside its floor, only while it is being said */}
        <g opacity={win(f, t.white82 - 2, t.cheap83)}><Scissors x={1520} y={640} s={0.5} r={-20} open={0.6} /></g>
        <g opacity={win(f, t.funny83 - 2, t.paying84)}><PlayCard x={1560} y={560} s={0.7} p={span(f, t.funny83, t.video83 + 20)} /></g>
        <g opacity={win(f, t.paying84, t.multiplier85)}>{[0, 1, 2].map((k) => <FlyCoin key={k} a={[1700, 760]} b={[1220, 560]} t={span(f, t.paying84 + k * 10, t.paying84 + k * 10 + 18)} label="$" />)}</g>
        <Person f={f} who="hero" beats={[[0, 'think', 'thinking'], [t.idea82, 'crossNoA', 'smiling', 'crossNoB', 10], [t.problem82, 'countOne', 'smiling'], [t.cheap83, 'point', 'smiling'], [t.paying84, 'explain', 'smiling'], [t.multiplier85, 'pointUp', 'smiling'], [t.front85, 'celebrate', 'smiling']]} x={420} y={1040} s={0.92} />
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <Street f={f} dark />
        {Array.from({ length: 10 }, (_, k) => <Shop key={k} x={140 + k * 182} y={905} s={0.8} hue={[B.rose, B.sage, B.mustard, B.cobalt, B.brickL, B.sageD, B.roseD, B.apricotD, B.cobaltD, B.mustardD][k]} dark shut={shut(k)} f={f} />)}
        <Tag x={960} y={360} dy={0} text="ABOUT HALF MAKE IT TO YEAR 5" color={B.duskD} ink={B.lamp} size={44} o={on(f, t.half86, 8)} />
        {/* # the survivors glow warmer as their three reasons are named */}
        {[0, 2, 5, 6, 9].map((k) => <circle key={k} cx={140 + k * 182} cy={780} r={120} fill="url(#bb-lampglow)" opacity={on(f, t.real87, 10) * 0.8} />)}
      </g>}
      {Cs > 0 && <g opacity={Cs}>
        <Street f={f} />
        <Coins x={520} y={905} n={4} s={1.0} />
        <Scissors x={660} y={640} s={0.6} r={-35} open={0.3 + 0.5 * Math.abs(Math.sin(span(f, t.scissors88, t.scissors88 + 24) * Math.PI * 2))} />
        <path d="M720 700 Q960 380 1200 360" stroke={B.goldD} strokeWidth={8} strokeDasharray="4 22" strokeLinecap="round" fill="none" opacity={on(f, t.became88, 8)} />
        <GoldTower x={1360} y={905} s={1.05} h={rise} f={f} o={on(f, t.became88 - 2, 8)} />
        <Tag x={1360} y={905 - 590 * rise} dx={0} dy={-70} text="$1.2 BILLION" color={B.ink} ink={B.goldL} size={50} o={on(f, t.billion88, 8)} />
      </g>}
      {Ds > 0 && <g opacity={Ds}>
        <Street f={f} />
        {/* # next video: a glowing phone on a pedestal with gold coins pouring out of it (no brand logo) */}
        <g transform="translate(1300 905)">
          <Shade x={0} y={0} w={420} /><rect x={-170} y={-90} width={340} height={90} rx={12} fill="#F1E2CC" /><rect x={-190} y={-110} width={380} height={30} rx={10} fill="#E3CFB2" />
          <circle cx={0} cy={-370} r={260} fill="url(#bb-glow)" opacity={0.8 * on(f, t.phone89, 10)} />
          <g opacity={on(f, t.company89, 10)} transform={`translate(0 ${-6 * Math.sin(f / 16)})`}><rect x={-110} y={-560} width={220} height={440} rx={36} fill={B.ink} /><rect x={-96} y={-544} width={192} height={408} rx={26} fill="#2B2A3A" /><rect x={-30} y={-552} width={60} height={10} rx={5} fill="#4A4960" /></g>
          {f >= t.money89 && [0, 1, 2, 3, 4].map((k) => { const p = ((f - t.money89) / 24 + k / 5) % 1
            return <g key={k} transform={`translate(${lerp(0, (k - 2) * 120, p)} ${lerp(-300, -40, p) - Math.sin(p * Math.PI) * 120})`} opacity={1 - span(p, 0.85, 1)}><circle r={26} fill="url(#bb-gold)" stroke={B.goldD} strokeWidth={3} /></g> })}
        </g>
        <Tag x={1300} y={300} dx={0} dy={0} text="NEXT: HOW APPLE MAKES ITS BILLIONS" color={B.ink} ink={B.goldL} size={42} o={on(f, t.apple89, 8) * (1 - on(f, t.want90, 8))} />
        <SubButton x={1260} y={360} s={0.8} press={press} ring={on(f, t.miss90, 6)} f={f} o={on(f, t.money90, 8)} />
        <Person f={f} who="hero" beats={[[0, 'present', 'smiling'], [t.phone89, 'point', 'smiling'], [t.want90, 'explain', 'smiling'], [t.subscribe90, 'push', 'smiling'], [t.miss90, 'thumbsUp', 'smiling']]} x={560} y={1040} s={0.92} />
      </g>}
      <Headline f={f} lines={[[t.build81, 'SO, HOW?', B.ink, 120], [t.odds86, 'THE ODDS', B.lamp, 120], [t.five88, 'SCISSORS TO $1.2 BILLION', B.ink, 104], [t.next89, 'NEXT', B.ink, 120]]} until={t.want90} />
      <BGrain />
    </g>
  )
}
export const BB_END = makePiece('bb-end', 'YOUR BUSINESS lights its floors one by one as each step is recapped (with the scissors, the play card and monthly coins appearing beside it), then on the multiplier the whole building turns into a gold tower as you celebrate; a dusk street of ten shops where about half roll their shutters down and the survivors glow warm; the $5,000 coins and snapping scissors link by a dotted path to a $1.2 billion gold tower; then a glowing phone on a pedestal pours gold coins (next: Apple) and you press a big red SUBSCRIBE button whose bell rings', {
  mood: 'light', Component: EndPiece, beats: Object.values(KN), sfx: [['s85:rest', 'riser', 0.06], ['s86:half', 'thud', 0.05], ['s88:billion', 'ding', 0.08], ['s90:subscribe', 'tick', 0.08], ['s90:miss', 'ding', 0.07]] })
