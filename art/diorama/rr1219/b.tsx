// ============================================================
// "Why the Rich Keep Getting Richer" — pieces 5–8.
//  rr-grow  (s16–s19) golden-hour orchard: B plants his returns, one money tree becomes many; two streams fill his pile
//  rr-bank  (s20–s22) marble private bank: PRIVATE door opens, adviser, handshakes; a loan against a locked case of assets
//  rr-gap   (s23–s24) two kitchens at night: bills eat A's pay; then two houses through generations, one keeps growing
//  rr-end   (s25–s28) rooftop at night: same pay on both sides, B's side owns assets and coins build a tower; city lights up
// ============================================================
import React from 'react'
import { lerp, clamp01 } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, Shot, Grade, cut, type At } from '../story/kit'
import { shotOf } from './cuts'
import {
  INK, GOLD, GOLD2, GOLDL, TEAL, TEAL2, ORANGE, ORANGE2, RED, GREEN, PAPER, STEEL, STEEL2, CREAM, Glow, BB,
  pop, spring, tw, fade, arc, Shadow, Coin, Worker, Envelope, Certificate, ToyHouse, Shop, MoneyTree, Bill, Jar, Burst, Sparkles, UpBadge, Label,
} from './kit'
import { Orchard, ORCH_G, BankHall, BANK_FL, TwoHomes, HOME_FL, GenStreet, Rooftop, ROOF_FL } from './sets'

const P = (x: number, y: number, s: number): At => ({ x, y, scale: s })
const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
const S = (at: string, name: string, drawn: string[]) => ({ at, name, drawn })

// ============================================================ 5. COMPOUND GROWTH (s16–s19)
// # tree spots on the terraces (ground y of each terrace)
const TREES = [
  { x: 360, y: ORCH_G, s: 0.8 }, { x: 600, y: ORCH_G - 170, s: 0.62 }, { x: 860, y: ORCH_G - 170, s: 0.62 },
  { x: 760, y: ORCH_G - 340, s: 0.5 }, { x: 980, y: ORCH_G - 340, s: 0.5 }, { x: 860, y: ORCH_G - 510, s: 0.42 }, { x: 1020, y: ORCH_G - 510, s: 0.42 },
]
const RrGrow: React.FC<PieceProps> = ({ f, c }) => {
  const s16 = c('s16'), returns16 = c('s16:returns'), reinvests = c('s16:reinvests')
  const s17 = c('s17'), compound = c('s17:compound'), growth = c('s17:growth')
  const s18 = c('s18'), ret1 = c('s18:returns'), those = c('s18:those'), even = c('s18:even'), more = c('s18:more')
  const s19 = c('s19'), over = c('s19:over'), wealth = c('s19:wealth'), faster = c('s19:faster'), work = c('s19:work'), assets = c('s19:assets')
  const sun = tw(f, over, 60)
  // # when each tree sprouts: tree 0 from the planted coin, 1–2 on "those returns", 3–6 on "even more returns"
  const sproutAt = [reinvests + 14, those, those + 6, even, even + 4, more, more + 4]
  const grow = (i: number) => (i === 0 ? tw(f, compound, 24) * 0.9 + 0.1 * pop(f, sproutAt[0], 10) : tw(f, sproutAt[i], 22)) * (1 + 0.15 * sun)
  const pose = act(f, [[s16, 'carry', 'smiling'], [reinvests, 'reachDown', 'smiling'], [compound, 'idle', 'neutral'], [growth, 'pointUp', 'smiling'], [even, 'celebrate', 'smiling'], [over, 'confident', 'smug'], [assets, 'fistPump', 'smiling']])
  // # the two streams pour into his pile in s19: work (left, pay envelopes) and assets (right, coins from the trees)
  const pile = 0.15 + 0.35 * tw(f, work, 30) + 0.5 * tw(f, assets, 30)
  const rolling = (k: number) => { const a = ret1 + k * 6; const p = arc(f, a, 18, 360 + k * 20, ORCH_G - 260, TREES[1 + (k % 2)].x, TREES[1 + (k % 2)].y - 20, 120); return { ...p, on: f >= a && p.t < 1 } }
  const because = c('s19:because')
  // # shot per phrase: the basket of returns (s16) → B plants a coin ("reinvests") → the first tree grows (s17)
  // # → it rolls coins downhill (s18) → the whole hill fills with trees ("even more returns") → sunset wide (s19)
  // # → the two streams into his pile ("work and assets")
  const { cam } = shotOf(f, [
    [s16, 'basket', 330, ORCH_G - 170, 1.6, 340, ORCH_G - 190, 1.7],
    [reinvests, 'plant', 380, ORCH_G - 200, 1.4, 390, ORCH_G - 220, 1.5],
    [s17, 'tree1', 400, ORCH_G - 330, 1.3, 420, ORCH_G - 360, 1.38],
    [s18, 'roll', 620, ORCH_G - 340, 1.15, 680, ORCH_G - 380, 1.2],
    [those, 'hill', 640, 900, 1.0, 640, 880, 1.06],
    [s19, 'sunset', 540, 960, 1.0, 540, 940, 1.08],
    [because, 'streams', 300, ORCH_G - 260, 1.5, 320, ORCH_G - 260, 1.6],
  ])
  return <Shot cam={cam}>
    <Orchard id="gr" sun={sun} />
    {TREES.map((t, i) => <MoneyTree key={i} x={t.x} y={t.y} s={t.s} grow={grow(i)} ripe={i === 0 ? pop(f, growth, 12) : pop(f, sproutAt[i] + 20, 10)} t={f} id={`gr-t${i}`} />)}
    {/* s16: the basket of returns, the planted coin and its sprout */}
    {(() => { const k = f < reinvests ? spring(f, returns16, 10) : 1; return <g transform={`translate(200 ${ORCH_G}) scale(${k})`}><path d="M-70 -50 H70 L56 0 H-56Z" fill="#C8904A" stroke={INK} strokeWidth={5} />{[0, 1, 2].map((j) => <Coin key={j} x={-34 + j * 34} y={-58} s={0.36} />)}</g> })()}
    {(() => { const p = arc(f, reinvests, 14, 260, ORCH_G - 120, 360, ORCH_G - 4, 60); return f >= reinvests && f < reinvests + 16 ? <Coin x={p.x} y={p.y} s={0.38} spin={f / 3} /> : null })()}
    <Burst x={360} y={ORCH_G - 30} r={110} k={clamp01((f - reinvests - 14) / 16)} c={GOLDL} />
    {/* s18: returns roll off tree 0 and plant new trees */}
    {Array.from({ length: 4 }, (_, k) => { const p = rolling(k); return p.on ? <Coin key={k} x={p.x} y={p.y} s={0.32} spin={f / 3 + k} /> : null })}
    <Label x={420} y={ORCH_G - 560} text="RETURNS" k={fade(f, ret1, s19, 8)} bg={GOLD} size={40} />
    {/* s19: two streams — WORK (pay envelopes from the left) and ASSETS (coins from the trees) — into his pile */}
    {f >= work && Array.from({ length: 3 }, (_, k) => { const ph = ((f - work + k * 12) % 36) / 36; return <Envelope key={k} x={lerp(-60, 150, ph)} y={lerp(ORCH_G - 300, ORCH_G - 90, ph)} s={0.24} amt="PAY" o={pop(f, work, 8)} /> })}
    {f >= assets && Array.from({ length: 5 }, (_, k) => { const ph = ((f - assets + k * 7) % 35) / 35; return <Coin key={k} x={lerp(600, 220, ph)} y={lerp(ORCH_G - 360, ORCH_G - 90, ph) - Math.sin(ph * Math.PI) * 120} s={0.3} spin={f / 4 + k} /> })}
    <g transform={`translate(190 ${ORCH_G + 4})`}>{Array.from({ length: Math.round(pile * 14) }, (_, k) => <ellipse key={k} cx={(k % 2) * 10 - 5} cy={-k * 14} rx={46} ry={12} fill={k % 2 ? GOLD : GOLD2} stroke={INK} strokeWidth={3} />)}</g>
    <Glow id="gr-pile" x={190} y={ORCH_G - 100} r={200} c={GOLDL} o={0.6 * pop(f, wealth, 10)} />
    <Sparkles x={110} y={ORCH_G - 260} w={160} h={200} t={f} n={6} c={GOLDL} o={pop(f, wealth, 10)} />
    <Label x={150} y={ORCH_G - 380} text="WORK" k={pop(f, work, 8)} bg={ORANGE} ink="#FFFFFF" size={36} />
    <Label x={520} y={ORCH_G - 460} text="ASSETS" k={pop(f, assets, 8)} bg={TEAL} ink="#FFFFFF" size={36} />
    <UpBadge x={300} y={ORCH_G - 300} k={spring(f, faster, 10)} />
    <Cast who="rrB" pose={pose} at={P(f < work ? 250 : 330, ORCH_G + 10, 0.8)} f={f} flip={f >= work} />
    <Grade id="gr-g" tint="#FFB46A" tintO={0.1} vig={0.34} />
  </Shot>
}

// ============================================================ 6. THE ADVANTAGE (s20–s22) — private bank hall
const RrBank: React.FC<PieceProps> = ({ f, c }) => {
  const s20 = c('s20'), advantage = c('s20:advantage')
  const s21 = c('s21'), access = c('s21:access'), investment = c('s21:investment'), financing = c('s21:financing'), advice = c('s21:advice'), networks = c('s21:networks')
  const s22 = c('s22'), strategies = c('s22:strategies'), borrowing = c('s22:borrowing'), capital = c('s22:capital'), selling = c('s22:selling'), those = c('s22:those')
  const door = tw(f, advantage, 20)
  const richX = f < s21 ? -120 : lerp(-120, 330, tw(f, s21, 30))
  const pose = act(f, [[s21, 'walkA', 'smiling', 'walkB', 6], [s21 + 30, 'idle', 'smiling'], [investment, 'pointUp', 'smiling'], [financing, 'receive', 'smiling'], [advice, 'think', 'thinking'], [networks, 'handshake', 'smiling'], [s22, 'idle', 'neutral'], [borrowing, 'present', 'smug'], [capital, 'receive', 'smiling'], [selling, 'crossNoA', 'smug', 'crossNoB', 8], [those, 'confident', 'smug']])
  const banker = act(f, [[s21, 'idle', 'smiling'], [financing, 'offer', 'smiling'], [networks, 'handshake', 'smiling'], [capital, 'offer', 'smiling'], [those, 'nodA', 'smiling', 'nodB', 10]])
  // # cut: s20–s21 wide hall; s22 closer on the glass case of assets
  const business = c('s21:business'), certain = c('s22:certain'), without = c('s22:without')
  const shot = cut(f, [[s20, 'hall'], [certain, 'case']] as [number, 'hall' | 'case'][])
  // # shot per phrase: the PRIVATE door opens (s20) → he walks in to the deals (s21) → banker's card + adviser chart
  // # ("financing, advice") → guests toasting ("networks") → the glass case of assets ("strategies")
  // # → padlock + cash bag ("borrowing against assets to access capital") → the SOLD sign falls away ("without selling")
  const { cam } = shotOf(f, [
    [s20, 'door', 540, 760, 1.6, 540, 740, 1.8],
    [s21, 'walkin', 540, 980, 1.0, 540, 960, 1.06],
    [financing, 'card', 600, 1040, 1.5, 620, 1020, 1.6],
    [business, 'guests', 260, 1120, 1.6, 280, 1100, 1.7],
    [certain, 'case', 760, 1100, 1.3, 780, 1080, 1.38],
    [borrowing, 'lock', 720, BANK_FL - 240, 1.45, 700, BANK_FL - 250, 1.55],
    [without, 'sold', 860, BANK_FL - 300, 1.5, 860, BANK_FL - 320, 1.6],
  ])
  return <Shot cam={cam}>
    <BankHall id="bk" doorOpen={door} />
    {/* investment opportunities: through the PRIVATE door, glowing deal folders */}
    {f >= investment && [0, 1, 2].map((i) => { const k = spring(f, investment + i * 4, 10); return <g key={i} transform={`translate(${470 + i * 70} ${780 - i * 20}) scale(${k}) rotate(${-8 + i * 8})`}><rect x={-34} y={-44} width={68} height={88} rx={6} fill={GOLDL} stroke={INK} strokeWidth={4} /><rect x={-34} y={-44} width={68} height={20} fill={GOLD2} /><path d="M-20 0 H20 M-20 16 H12" stroke={INK} strokeWidth={4} /></g> })}
    <Label x={540} y={430} text="DEALS" k={fade(f, investment, financing + 10, 8)} bg={GOLD} size={40} />
    {/* adviser's chart board on an easel (right) */}
    {(() => { const k = spring(f, advice, 12); return k > 0 ? <g transform={`translate(860 ${BANK_FL}) scale(${k})`}><path d="M-80 0 L-50 -300 M80 0 L50 -300 M0 0 V-300" stroke={INK} strokeWidth={8} /><rect x={-110} y={-420} width={220} height={170} rx={10} fill={PAPER} stroke={INK} strokeWidth={6} /><path d="M-80 -290 L-30 -320 L10 -305 L70 -390" stroke={GREEN} strokeWidth={10} fill="none" strokeLinecap="round" /><circle cx={70} cy={-390} r={10} fill={GREEN} /></g> : null })()}
    {/* networks: two guests toast beside the column */}
    {f >= networks - 4 && [0, 1].map((i) => <Cast key={i} who={i ? 'blInvA' : 'stGuestA'} pose={act(f, [[networks, i ? 'hold' : 'waveA', 'smiling']])} at={P(140 + i * 120, BANK_FL + 20, 0.62)} f={f + i * 11} flip={i === 1} o={pop(f, networks - 4, 10)} />)}
    {/* s22: the glass case holding his assets — stays locked; a cash bag comes to him instead */}
    {f >= certain && <g opacity={pop(f, certain, 8)} transform={`translate(${lerp(300, 0, tw(f, certain, 14))} 0)`}>
      <rect x={640} y={BANK_FL - 360} width={300} height={360} rx={12} fill="#DFF3FF" opacity={0.5} stroke={INK} strokeWidth={6} />
      <rect x={630} y={BANK_FL - 20} width={320} height={24} rx={6} fill={GOLD2} stroke={INK} strokeWidth={5} />
      <Certificate x={720} y={BANK_FL - 250} s={0.4} />
      <ToyHouse x={860} y={BANK_FL - 140} s={0.36} />
      <Shop x={720} y={BANK_FL - 40} s={0.34} />
      <Glow id="bk-case" x={790} y={BANK_FL - 200} r={260} c={GOLD} o={0.35 * pop(f, borrowing, 10)} />
      {/* padlock on the case on "borrowing" */}
      <g transform={`translate(940 ${BANK_FL - 190}) scale(${spring(f, borrowing, 10)})`}><path d="M-22 -10 V-34 Q0 -60 22 -34 V-10" stroke={STEEL2} strokeWidth={10} fill="none" /><rect x={-32} y={-12} width={64} height={52} rx={8} fill={GOLD} stroke={INK} strokeWidth={5} /><circle cx={0} cy={12} r={7} fill={INK} /></g>
    </g>}
    <Label x={790} y={BANK_FL - 420} text="KEEP" k={pop(f, selling, 8)} bg={TEAL} ink="#FFFFFF" size={44} />
    {/* the SOLD sign drifts in and drops away on "without necessarily selling" */}
    {f >= selling - 10 && (() => { const k = pop(f, selling - 10, 8), drop = tw(f, selling + 8, 16); return <g transform={`translate(${lerp(1000, 960, k)} ${lerp(BANK_FL - 520, BANK_FL + 200, drop)}) rotate(${drop * 50})`} opacity={k * (1 - drop)}><rect x={-80} y={-40} width={160} height={80} rx={8} fill={RED} stroke={INK} strokeWidth={5} /><text y={22} textAnchor="middle" fill="#FFFFFF" style={BB(56, 4)}>SOLD</text></g> })()}
    {/* cash bag from the banker on "capital" */}
    {(() => { const p = arc(f, capital, 16, 560, BANK_FL - 260, 420, BANK_FL - 280, 60); return f >= capital ? <g transform={`translate(${p.x} ${p.y}) scale(0.9)`}><path d="M-50 0 Q-60 -70 -20 -80 H20 Q60 -70 50 0Z" fill="#E8D8A8" stroke={INK} strokeWidth={5} /><text y={-20} textAnchor="middle" fill={GREEN} style={BB(52)}>$</text></g> : null })()}
    {/* gold card / loan on "financing" */}
    {(() => { const p = arc(f, financing, 14, 560, BANK_FL - 300, 400, BANK_FL - 330, 50); return f >= financing && f < advice ? <g transform={`translate(${p.x} ${p.y}) rotate(-10)`}><rect x={-46} y={-30} width={92} height={60} rx={8} fill={GOLD} stroke={INK} strokeWidth={4} /><rect x={-34} y={-6} width={22} height={16} rx={3} fill={GOLD2} /></g> : null })()}
    {f >= s21 && <Cast who="rrBanker" pose={banker} at={P(shot === 'hall' ? 620 : 540, BANK_FL + 20, 0.8)} f={f} flip />}
    {f >= s21 && <Cast who="rrRich" pose={pose} at={P(shot === 'hall' ? richX : 330, BANK_FL + 20, 0.84)} f={f} />}
    <Grade id="bk-g" tint="#FFD08A" tintO={0.08} vig={0.46} />
  </Shot>
}

// ============================================================ 7. THE GAP (s23–s24)
const RrGap: React.FC<PieceProps> = ({ f, c }) => {
  const s23 = c('s23'), salaries = c('s23:salaries'), less = c('s23:less'), invest = c('s23:invest'), everyday = c('s23:everyday')
  const s24 = c('s24'), gap = c('s24:gap'), generations = c('s24:generations')
  const after = c('s23:after')
  const shot = cut(f, [[s23, 'kitchens'], [s24, 'street']] as [number, 'kitchens' | 'street'][])
  // # shot per phrase: both kitchens (s23) → close on the pay eaten by bills ("less money left to invest")
  // # → the pile of everyday bills and the near-empty jar ("after paying everyday expenses") → the two homes and the GAP (s24)
  // # → the family portraits stacking up the tall home ("generations")
  const { cam: gcam } = shotOf(f, [
    [s23, 'kitchens', 540, 960, 1.0, 540, 940, 1.05],
    [less, 'bills', 250, 1030, 1.65, 270, 1020, 1.78],
    [after, 'pile', 340, 980, 1.3, 330, 960, 1.4],
    [s24, 'gap', 540, 1060, 1.22, 540, 1000, 1.12],
    [generations, 'portraits', 900, 1020, 1.55, 900, 960, 1.62],
  ])
  if (shot === 'street') {
    // # two homes over three generations: left gains half a floor, right stacks floors; family portraits per generation
    const g = tw(f, generations - 20, 60)
    const fl = 1 + 0.3 * g, fr = 1 + 3 * g
    return <Shot cam={gcam}>
      <GenStreet id="gs" floorsL={fl} floorsR={fr} />
      {/* gap bracket between the roofs */}
      {(() => { const k = pop(f, gap, 10), yL = 1290 - 160 - (fl - 1) * 150 - 110, yR = 1290 - 160 - (fr - 1) * 150 - 110; return k > 0 ? <g opacity={k}><path d={`M500 ${yL} H560 M500 ${yR} H560 M530 ${yL} V${yR}`} stroke={GOLD} strokeWidth={10} strokeLinecap="round" /><Label x={540} y={(yL + yR) / 2} text="GAP" bg={GOLD} size={48} /></g> : null })()}
      {/* portraits: grandparent, parent, child appear on the right tower as floors go up */}
      {[0, 1, 2].map((i) => { const k = pop(f, generations - 20 + i * 20, 10); return k > 0 ? <g key={i} transform={`translate(${980} ${1180 - i * 150}) scale(${k})`}><rect x={-40} y={-50} width={80} height={100} rx={8} fill={GOLD} stroke={INK} strokeWidth={5} /><circle cx={0} cy={-10} r={20} fill={['#BCA48C', '#9A6440', '#9A6440'][i]} stroke={INK} strokeWidth={4} /><path d="M-26 40 Q0 10 26 40" fill={TEAL} stroke={INK} strokeWidth={4} />{i === 0 && <path d="M-20 -24 Q0 -40 20 -24" stroke="#FFFFFF" strokeWidth={6} fill="none" />}</g> : null })}
      <Grade id="gs-g" tint="#C878A0" tintO={0.1} vig={0.45} />
    </Shot>
  }
  // # kitchens: left = salary-only home (bills eat the pay, one lonely coin to the jar); right = asset home (jar full)
  const env = spring(f, salaries, 12)
  const billsIn = (i: number) => f >= less + i * 5
  return <Shot cam={gcam}>
    <TwoHomes id="gp" />
    {env > 0 && <Envelope x={240} y={1060} s={0.5 * env * lerp(1, 0.4, pop(f, everyday, 10))} amt="PAY" open={pop(f, less, 8)} />}
    {['RENT', 'FOOD', 'POWER', 'CAR', 'CARD'].map((lb, i) => { const p = arc(f, less + i * 5, 14, 240, 1000, 110 + i * 64, 1060 - (i % 2) * 40, 90); return billsIn(i) ? <Bill key={lb} x={p.x} y={p.y} s={0.38} r={-10 + i * 5} label={lb} /> : null })}
    {[0, 1, 2].map((i) => f >= everyday + i * 4 ? <Bill key={i} x={150 + i * 90} y={940 - i * 20} s={0.34} r={12 - i * 10} label={['WATER', 'FUEL', 'RENT'][i]} /> : null)}
    <Jar x={420} y={1100} s={0.4} level={0.05} label="INVEST" />
    {(() => { const p = arc(f, invest, 14, 240, 1000, 420, 1040, 70); return f >= invest && p.t < 1 ? <Coin x={p.x} y={p.y} s={0.28} spin={f / 3} /> : null })()}
    {/* the asset home: jar full and glowing, toy house + certificate on the table */}
    <Jar x={720} y={1100} s={0.42} level={0.85} label="INVEST" />
    <Certificate x={880} y={1060} s={0.32} rise={1} />
    <Glow id="gp-r" x={800} y={1000} r={280} c={GOLD} o={0.3 * pop(f, invest, 10)} />
    <Grade id="gp-g" tint="#8A9AFF" tintO={0.06} vig={0.45} />
  </Shot>
}

// ============================================================ 8. ENDING (s25–s28) — rooftop at night
const RrEnd: React.FC<PieceProps> = ({ f, c }) => {
  const s25 = c('s25'), difference = c('s25:difference'), earn = c('s25:earn')
  const s26 = c('s26'), own = c('s26:own'), use = c('s26:use'), working = c('s26:working')
  const s27 = c('s27'), money27 = c('s27:money'), wealth = c('s27:wealth'), investing = c('s27:investing'), really = c('s27:really')
  const s28 = c('s28'), follow = c('s28:follow'), lessons = c('s28:lessons'), change = c('s28:change'), think = c('s28:think')
  // # two pedestals on the roof: same pay stack on each ("how much money you earn")
  const payK = (i: number) => spring(f, earn + i * 4, 10)
  // # B's side grows: assets on "own", planted coin on "use", worker coins build a tower on "working"
  const tower = tw(f, working, 70)
  const cityGlow = pop(f, s27, 20)
  const how = c('s26:how'), whether = c('s26:whether')
  // # shot per phrase: the two pedestals with the same pay (s25) → B's assets ("what you own") → the sapling
  // # ("how you use your money") → worker coins build the gold tower ("working for you") → the city lights up (s27)
  // # → the gold coin rises over the city (s28)
  const { cam } = shotOf(f, [
    [s25, 'pedestals', 540, 1010, 1.12, 540, 990, 1.2],
    [own, 'own', 860, ROOF_FL - 300, 1.6, 860, ROOF_FL - 320, 1.72],
    [how, 'sapling', 960, ROOF_FL - 180, 1.8, 960, ROOF_FL - 190, 1.95],
    [whether, 'tower', 620, ROOF_FL - 300, 1.4, 620, ROOF_FL - 360, 1.32],
    [s27, 'city', 540, 900, 1.0, 540, 880, 1.06],
    [s28, 'coin', 540, 760, 1.35, 540, 820, 1.15],
  ])
  return <Shot cam={cam}>
    <Rooftop id="en" t={f} />
    {/* the city wakes up on s27: more windows glow, three beams for money / wealth / investing */}
    <Glow id="en-city" x={540} y={1050} r={700} c="#FFD98A" o={0.35 * cityGlow} />
    {[money27, wealth, investing].map((a, i) => { const k = pop(f, a, 12); return k > 0 ? <path key={i} d={`M${260 + i * 280} 1100 L${200 + i * 280} 300 H${320 + i * 280}Z`} fill={[GOLD, TEAL, GREEN][i]} opacity={0.18 * k} /> : null })}
    {/* pedestals (left = A, right = B) */}
    {[0, 1].map((i) => { const x = i ? 760 : 300, rise = tw(f, difference + i * 3, 14); return <g key={i} transform={`translate(0 ${lerp(260, 0, rise)})`} opacity={pop(f, difference + i * 3, 6)}>
      <rect x={x - 120} y={ROOF_FL - 220} width={240} height={150} rx={10} fill={i ? TEAL : ORANGE} stroke={INK} strokeWidth={6} />
      <rect x={x - 136} y={ROOF_FL - 236} width={272} height={26} rx={8} fill={i ? TEAL2 : ORANGE2} stroke={INK} strokeWidth={5} />
      {payK(i) > 0 && <g transform={`translate(${x - 70} ${ROOF_FL - 236}) scale(${payK(i)})`}>{[0, 1, 2].map((k) => <Envelope key={k} x={0} y={-30 - k * 34} s={0.34} amt="PAY" />)}</g>}
    </g> })}
    <Label x={300} y={ROOF_FL - 470} text="SAME PAY" k={fade(f, earn, s26 + 10, 8)} bg={PAPER} size={38} />
    {/* B's side: assets appear on "own" */}
    {f >= own && <g>
      <Certificate x={840} y={ROOF_FL - 330} s={0.36 * spring(f, own, 10)} rise={1} />
      <ToyHouse x={880} y={ROOF_FL - 236} s={0.34 * spring(f, own + 5, 10)} lit={1} />
    </g>}
    {/* "how you use your money": a coin planted, a sapling */}
    <MoneyTree x={980} y={ROOF_FL - 84} s={0.36} grow={tw(f, use, 20)} ripe={pop(f, use + 20, 10)} t={f} id="en-tree" />
    {/* "money is working for you": worker coins carry bricks and a gold tower rises behind B's pedestal */}
    {(() => { const h = tower * 360; return h > 2 ? <g><rect x={560} y={ROOF_FL - 84 - h} width={90} height={h} fill={GOLD} stroke={INK} strokeWidth={5} />{Array.from({ length: Math.floor(h / 30) }, (_, k) => <path key={k} d={`M560 ${ROOF_FL - 84 - k * 30} H650`} stroke={GOLD2} strokeWidth={4} />)}<Glow id="en-tw" x={605} y={ROOF_FL - 84 - h} r={140} c={GOLDL} o={0.6} /></g> : null })()}
    {f >= working && Array.from({ length: 4 }, (_, k) => { const u = clamp01(((f - working) / 50 + k / 4) % 1); return <Worker key={k} x={lerp(470, 560, u)} y={ROOF_FL - 160 - u * 30} s={0.5} t={f + k * 5} brick o={pop(f, working + k * 4, 8)} /> })}
    {/* s28: a gold coin rises over the city and shines (no on-screen CTA text) */}
    {f >= follow && <g><Coin x={540} y={lerp(700, 520, tw(f, follow, 30))} s={1.5} spin={(f - follow) / 6} /><Sparkles x={380} y={360} w={320} h={320} t={f} n={10} c={GOLDL} o={pop(f, follow + 10, 10)} /></g>}
    <Burst x={540} y={520} r={180} k={clamp01((f - lessons) / 18)} c={TEAL} />
    <Glow id="en-change" x={540} y={1060} r={800} c="#FFE8A0" o={0.4 * pop(f, change, 10)} />
    <Burst x={540} y={520} r={220} k={clamp01((f - think) / 20)} c={GOLDL} />
    <Grade id="en-g" tint="#8A7AFF" tintO={0.08} vig={0.5} />
  </Shot>
}

export const RR1219_B = [
  makePiece('rr-grow', 'Compound growth: golden-hour orchard on terraces; Person B plants his returns, the first money tree rolls coins that plant more trees up the hill, then WORK and ASSETS streams pour into his growing coin pile',
    { canvas: 'tall', mood: 'light', Component: RrGrow,
      beats: [...beat('s16', ['', 'returns', 'reinvests']), ...beat('s17', ['', 'compound', 'growth']), ...beat('s18', ['', 'returns', 'those', 'even', 'more']), ...beat('s19', ['', 'over', 'wealth', 'faster', 'because', 'work', 'assets'])],
      scenes: [S('s16', 'golden-hour orchard terraces', ['sunset sky', 'terraces', 'stone steps', 'barn', 'soil rows', 'money trees', 'coin basket', 'coin pile', 'pay envelopes', 'Person B'])],
      sfx: [['s16:reinvests', 'softpop', 0.35], ['s17:growth', 'chime', 0.35], ['s18:more', 'pop', 0.3], ['s19:assets', 'coin', 0.35]] }),
  makePiece('rr-bank', 'The advantage: marble private bank; the PRIVATE door opens on deals, a banker hands over financing, an adviser chart, handshakes; then a loan against his locked case of assets, the SOLD sign falls away',
    { canvas: 'tall', mood: 'dark', Component: RrBank,
      beats: [...beat('s20', ['', 'advantage']), ...beat('s21', ['', 'investment', 'financing', 'advice', 'business', 'networks']), ...beat('s22', ['', 'certain', 'strategies', 'borrowing', 'capital', 'without', 'selling', 'those'])],
      scenes: [S('s20', 'marble private bank hall', ['coffered ceiling', 'chandelier', 'marble columns', 'PRIVATE door', 'red carpet', 'deal folders', 'adviser easel', 'guests']), S('s22', 'the locked case of assets', ['glass case', 'stock certificate', 'toy house', 'shop', 'padlock', 'cash bag', 'SOLD sign', 'banker'])],
      sfx: [['s20:advantage', 'riser', 0.3], ['s21:financing', 'ding', 0.3], ['s22:borrowing', 'click', 0.4], ['s22:capital', 'cash', 0.4]] }),
  makePiece('rr-gap', 'The gap: two kitchens at night, bills eat the salary-only pay and one coin reaches the jar while the asset home\'s jar is full; then two houses over three generations, one stays small, the other keeps stacking floors',
    { canvas: 'tall', mood: 'dark', Component: RrGap,
      beats: [...beat('s23', ['', 'salaries', 'less', 'invest', 'after', 'everyday']), ...beat('s24', ['', 'gap', 'generations'])],
      scenes: [S('s23', 'two kitchens at night', ['night sky', 'skyline', 'two kitchens', 'cabinets', 'tables', 'pay envelope', 'bills', 'jars', 'certificate']), S('s24', 'two homes through generations', ['dusk sky', 'skyline', 'small home', 'tall home', 'gap bracket', 'family portraits', 'street'])],
      sfx: [['s23:less', 'flutter', 0.4], ['s24:gap', 'thud', 0.35]] }),
  makePiece('rr-end', 'Ending: rooftop at night; the same PAY stack on both pedestals, then B\'s side gains assets, a sapling and worker coins building a gold tower; the city lights up and a gold coin rises over it',
    { canvas: 'tall', mood: 'dark', Component: RrEnd,
      beats: [...beat('s25', ['', 'difference', 'earn']), ...beat('s26', ['', 'own', 'how', 'use', 'whether', 'working']), ...beat('s27', ['', 'money', 'wealth', 'investing']), ...beat('s28', ['', 'follow', 'lessons', 'change', 'think'])],
      scenes: [S('s25', 'rooftop over the night city', ['starry sky', 'moon', 'skyline', 'water tower', 'string lights', 'parapet', 'two pedestals', 'pay stacks', 'gold tower', 'worker coins'])],
      sfx: [['s26:own', 'pop', 0.3], ['s26:working', 'chime', 0.3], ['s28:follow', 'riser', 0.3]] }),
]
