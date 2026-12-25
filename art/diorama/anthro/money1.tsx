// ---------------------------------------------------------------- s67–s74: how Claude makes money — pay as you go, monthly plans
// A) s67–s68  two paper doors: PAY AS YOU GO (a meter) and A MONTHLY PLAN (a card); the first door opens on "pay".
// B) s69–s71  a business's app (a phone on a shop) is plugged into the lantern by a gold cable on "connects"; a meter
//             counts the text read and written ("how much text"). Then a bank's help chat: a customer asks why a payment
//             failed; the lantern reads it and writes an answer; one small coin goes from the bank to Anthropic on
//             "pays a small amount". On "millions" dozens of chats and coins stream and a coin pile rises ("adds up").
// C) s72–s74  monthly plans: three plan cards FREE, PRO $20/MONTH, ULTRA $200/MONTH, each on its word; on "companies"
//             an office building hands plan cards to a row of staff.
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person } from '../aimoney/common'
import { Mini } from '../../rig/Mini'
import { BB, Bubble, Building, Coin, CoinStack, Cut, Day, Defs, G, Grain, IN, K, Lantern, Mark, PhoneBig, Room, Tag, cues, easeInOut, fadeIn, lerp, on, pop, rnd, scene, span, clamp01 } from './kit'

const M = {
  money67: 's67:money', two67: 's67:two', ways67: 's67:ways',
  first68: 's68:first', pay68: 's68:pay', go68: 's68:go',
  business69: 's69:business', connects69: 's69:connects', app69: 's69:app', pays69: 's69:pays', text69: 's69:text', reads69: 's69:reads', writes69: 's69:writes',
  imagine70: 's70:imagine', bank70: "s70:bank's", customer70: 's70:customer', asks70: 's70:asks', failed70: 's70:failed', reads70: 's70:reads', answer70: 's70:answer', pays70: 's70:pays', small70: 's70:small', one70: 's70:one',
  multiply71: 's71:multiply', millions71: 's71:millions', day71: 's71:day', adds71: 's71:adds',
  second72: 's72:second', monthly72: 's72:monthly', plan72: 's72:plan',
  person73: 's73:person', free73: 's73:free', more73: 's73:more', twenty73: 's73:twenty', pro73: 's73:pro', two73: 's73:two', ultra73: 's73:ultra',
  companies74: 's74:companies', plans74: 's74:plans', staff74: 's74:staff',
}
const EXTRA: string[] = []

// # a paper door with a sign; open 0..1
const Door: React.FC<{ x: number; y: number; open: number; label: string; color: string; o?: number; children?: React.ReactNode }> = ({ x, y, open, label, color, o = 1, children }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y})`}>
    <Cut d={8}><rect x={-200} y={-520} width={400} height={520} rx={16} fill="#C8A274" /></Cut>
    <rect x={-170} y={-490} width={340} height={490} fill="#FFF2D6" /><circle cy={-250} r={180} fill="url(#an-glow)" opacity={open} />
    <g transform={`translate(-170 -490) scale(${1 - 0.8 * open} 1)`}><rect width={340} height={490} fill={color} /><circle cx={300} cy={260} r={14} fill={K.gold} /></g>
    <g transform="translate(0 -250)" opacity={open}>{children}</g>
    <Tag x={0} y={60} text={label} size={46} bg={K.ink} />
  </g>
)
// # a text meter: a dial with a counter window
const Meter: React.FC<{ x: number; y: number; v: number; o?: number; s?: number }> = ({ x, y, v, o = 1, s = 1 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <Cut d={6}><rect x={-130} y={-110} width={260} height={220} rx={26} fill={K.navy} /></Cut>
    <path d="M-90 30 A90 90 0 0 1 90 30" stroke={K.navyL} strokeWidth={18} fill="none" /><path d={`M-90 30 A90 90 0 0 1 ${Math.cos(Math.PI * (1 - v)) * 90} ${30 - Math.sin(Math.PI * v) * 90}`} stroke={K.gold} strokeWidth={18} fill="none" />
    <g transform={`translate(0 30) rotate(${-90 + 180 * v})`}><rect x={-4} y={-80} width={8} height={80} rx={4} fill="#fff" /></g>
    <text y={90} textAnchor="middle" fill={K.goldL} style={BB(40, 4)}>TEXT USED</text>
  </g>
)
// # a plan card
const PlanCard: React.FC<{ x: number; y: number; name: string; price: string; color: string; o?: number; s?: number }> = ({ x, y, name, price, color, o = 1, s = 1 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s * (0.9 + 0.1 * o)})`}>
    <Cut d={8}><rect x={-170} y={-230} width={340} height={460} rx={30} fill={K.paperL} /></Cut>
    <rect x={-170} y={-230} width={340} height={120} rx={30} fill={color} /><rect x={-170} y={-140} width={340} height={30} fill={color} />
    <text y={-152} textAnchor="middle" fill="#fff" style={BB(64, 4)}>{name}</text>
    <text y={40} textAnchor="middle" fill={K.ink} style={BB(110)}>{price}</text>
    <text y={110} textAnchor="middle" fill={K.ink2} style={BB(44, 3)}>{price === '$0' ? 'TO START' : 'A MONTH'}</text>
    {[0, 1].map((k) => <rect key={k} x={-110} y={150 + k * 30} width={220 - k * 60} height={12} rx={6} fill={K.paper3} />)}
  </g>
)

const Money1: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, M)
  const AB = c('s69') - 4, BC = c('s72') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = fadeIn(f, BC)
  const bankOn = on(f, t.imagine70 - 6, 10)
  const coin70 = easeInOut(span(f, t.pays70 - 2, t.one70 + 10))
  const swarm = span(f, t.millions71 - 4, t.adds71 + 20)
  return (
    <g>
      <Defs />
      {/* ---------------- A) two ways ---------------- */}
      {A > 0 && <g opacity={A}>
        <Room wall="#EFE3CD" window={false} />
        <Door x={620} y={G} open={easeInOut(span(f, t.pay68 - 2, t.go68 + 10))} label="PAY AS YOU GO" color={K.terra} o={on(f, t.two67 - 4, 10)}><Meter x={0} y={0} v={0.6 + 0.2 * Math.sin(f / 10)} s={0.9} /></Door>
        <Door x={1300} y={G} open={0} label="A MONTHLY PLAN" color={K.sageD} o={on(f, t.ways67 - 2, 10)} />
        <Tag x={960} y={320} text="TWO WAYS" size={60} bg={K.gold} color={K.ink} o={on(f, t.two67, 8) * (1 - on(f, t.first68, 8))} />
      </g>}

      {/* ---------------- B) pay as you go: the bank's help chat ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <Day f={f} city />
        <g opacity={1 - bankOn}>
          <Building x={420} y={G} w={420} h={340} sign="A BUSINESS" roof={K.sageD} />
          <PhoneBig x={720} y={640} s={0.4} o={on(f, t.app69 - 4, 8)}><Bubble x={0} y={-60} w={260} text="App" size={44} fill={K.sageL} /></PhoneBig>
          <path d={`M760 600 Q980 ${380} 1220 480`} stroke={K.gold} strokeWidth={12} fill="none" strokeDasharray={`${900 * span(f, t.connects69 - 2, t.connects69 + 14)} 900`} />
          <Lantern x={1300} y={480} s={0.55} f={f} o={on(f, t.connects69 - 4, 8)} />
          <Meter x={1300} y={820} v={span(f, t.text69, t.writes69 + 20) * 0.9} o={on(f, t.pays69 - 4, 8)} />
        </g>
        {bankOn > 0.01 && <g opacity={bankOn}>
          <Building x={360} y={G} w={460} h={420} sign="A BANK" roof={K.navyL} color="#E4E2DA" />
          <Mini look="owner" x={700} y={G + 120} scale={1.1} frame={f} seed={171} mood={f > t.answer70 ? 'happy' : 'sad'} />
          <Bubble x={830} y={540} w={480} text="Why did my payment fail?" size={36} fill={K.skyL} o={on(f, t.asks70 - 2, 8)} />
          <Lantern x={1420} y={460} s={0.55} f={f} glow={on(f, t.reads70 - 2, 10)} />
          <Bubble x={1360} y={760} w={520} text="Your card had expired." size={36} side="r" fill={K.terraL} o={on(f, t.answer70 - 4, 8) * (1 - on(f, t.multiply71 - 4, 8))} />
          <Coin x={lerp(480, 1640, coin70)} y={lerp(420, 300, coin70) - Math.sin(coin70 * Math.PI) * 120} r={30} o={on(f, t.pays70 - 2, 6) * (1 - on(f, t.multiply71, 6))} spin={f / 5} />
          <Tag x={1640} y={250} text="A SMALL AMOUNT" size={40} bg={K.goldD} o={on(f, t.small70 - 2, 8) * (1 - on(f, t.multiply71, 8))} />
          {swarm > 0 && Array.from({ length: 24 }, (_, k) => { const p = ((swarm * 3 + rnd(k)) % 1); return <g key={k} opacity={on(f, t.millions71 - 4, 8) * (1 - span(f, t.adds71 + 14, t.adds71 + 20))}>
            <Coin x={lerp(500, 1640, p)} y={lerp(380 + rnd(k + 3) * 200, 300, p) - Math.sin(p * Math.PI) * (60 + rnd(k + 7) * 120)} r={18} spin={f / 4 + k} />
          </g> })}
          <CoinStack x={1640} y={G + 40} n={lerp(1, 12, swarm)} r={60} o={on(f, t.millions71, 8)} />
          <Tag x={1640} y={G + 100} text="IT ADDS UP" size={44} bg={K.terra} o={on(f, t.adds71 - 2, 8)} />
        </g>}
      </g>}

      {/* ---------------- C) monthly plans ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <Room wall="#EEF0E8" window={false} />
        <g opacity={1 - on(f, t.companies74 - 6, 8)}>
          <PlanCard x={480} y={540} name="FREE" price="$0" color={K.skyD} o={on(f, t.free73 - 2, 8)} />
          <PlanCard x={960} y={540} name="PRO" price="$20" color={K.terra} o={on(f, t.twenty73 - 2, 8)} />
          <PlanCard x={1440} y={540} name="ULTRA" price="$200" color={K.plum} o={on(f, t.two73 - 2, 8)} s={1.06} />
          <Person f={f} who="hero" beats={[[0, 'idle', 'neutral'], [t.free73, 'point', 'smiling'], [t.ultra73, 'shock', 'shocked']]} x={170} y={1045} s={0.6} o={on(f, t.person73 - 4, 8)} />
          <Tag x={960} y={250} text="A MONTHLY PLAN" size={52} bg={K.sageD} o={on(f, t.monthly72 - 2, 8) * (1 - on(f, t.free73 - 2, 8))} />
        </g>
        {f >= t.companies74 - 10 && <g opacity={on(f, t.companies74 - 6, 8)}>
          <Building x={480} y={G} w={520} h={460} sign="A COMPANY" roof={K.navyL} />
          {Array.from({ length: 6 }, (_, k) => { const p = easeInOut(span(f, t.plans74 - 4 + k * 3, t.staff74 + 10 + k * 3)); return <g key={k}>
            <Mini look={['zoe', 'max', 'worker', 'owner', 'buyer', 'investorF'][k]} x={900 + k * 160} y={G + 120} scale={1} frame={f} seed={k + 180} mood="happy" />
            <g transform={`translate(${lerp(480, 930 + k * 160, p)} ${lerp(560, G - 90, p)}) scale(0.22)`} opacity={on(f, t.plans74 - 4 + k * 3, 6)}><PlanCard x={0} y={0} name="PRO" price="$" color={K.terra} /></g>
          </g> })}
        </g>}
      </g>}

      <Headline f={f} lines={[[t.money67, 'HOW CLAUDE MAKES MONEY', K.ink, 100], [t.business69, 'WAY 1: PAY AS YOU GO', K.ink, 100], [t.second72, 'WAY 2: A MONTHLY PLAN', K.ink, 100]]} />
      <Mark f={f} at={EXTRA.map(c)} />
      <Grain />
    </g>
  )
}

export const AN_MONEY1 = makePiece('an-money1', "How Claude makes money: two paper doors PAY AS YOU GO (a TEXT USED meter glows inside) and A MONTHLY PLAN; a business's phone app is plugged into the lantern by a gold cable and the meter counts the text; a bank's help chat: a customer asks Why did my payment fail?, the lantern reads it and answers Your card had expired., one small coin flies from the bank to Anthropic (A SMALL AMOUNT), then dozens of coins stream and a pile grows (IT ADDS UP); monthly plan cards FREE $0, PRO $20, ULTRA $200; a company building hands plan cards to six staff", {
  mood: 'light', Component: Money1, beats: [...Object.values(M), ...EXTRA],
  sfx: [['s70:pays', 'coin', 0.1], ['s71:adds', 'cash', 0.08]] })
