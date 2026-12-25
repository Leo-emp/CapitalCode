// ============================================================
// TSX part b — s29–s60.
// tsr-xmas (s29–s34): Oct 2008 Musk takes over as chief executive; Dec: running out of money; funding lands 6 pm on
//   Christmas Eve — "last hour of the last day possible", 3 days from bankruptcy; he put in all his money and borrowed
//   from friends to pay rent; how does a money-losing company survive to step two? it borrowed and sold slices of itself.
// tsr-loan (s35–s43): Jan 2010 US Dept of Energy agrees a $465M loan, mainly for step two: the Model S and a factory;
//   the Fremont plant Toyota + GM ran together, bought for ~$42M; June 2010 shares sold to the public at $17 — a share =
//   a slice of the company; new slices bring cash, old slices own a little less; Toyota buys $50M of shares; June 2012
//   first Model S reaches buyers; May 2013 loan paid back in full, nine years early.
// tsr-scale (s44–s50): a premium family car still isn't for most people → step three: cheaper, in huge numbers; why do
//   huge numbers make a car cheaper? made-up: a $1B factory; 1,000 cars → each pays back $1M; 500,000 cars → $2,000
//   each; same factory, same cost, shared by far more cars.
// tsr-model3 (s51–s60): the Model 3 (smaller, July 2017, designed to be easy to build in big numbers); the Model Y
//   small SUV on the same base Mar 2020; 2020 deliveries ~500k; first full-year profit $721M after >$800M losses each of
//   the two years before; Dec 2020 joins the S&P 500; 2023 1.8M cars; but 2024 dipped, 2025 ~1.64M; by mid-2026 Model S
//   and Model X stopped.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, P, pop, on, rr, WGrade, Grad, Flash, Coin, Bill, Sparkle, Confetti,
  Calendar, Board, Lamp, Window, Phone, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, clamp01,
} from '../bbw/kit'
import { Tag } from '../msx/a'
import { EV, Road } from './a'

const q_ = (c: (k: string) => number, K: Record<string, string>) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<string, number>
// # a company drawn as a round cake cut into share slices
const Cake: React.FC<{ x: number; y: number; r?: number; n: number; hi?: number; f: number }> = ({ x, y, r = 200, n, hi = -1, f }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={30} rx={r} ry={r * 0.4} fill="#C88A4A" stroke={INK} strokeWidth={6} />
    <ellipse cx={0} cy={0} rx={r} ry={r * 0.4} fill="#F4D8A0" stroke={INK} strokeWidth={6} />
    {Array.from({ length: n }, (_, k) => { const a = (k / n) * Math.PI * 2; return <path key={k} d={`M0 0 L${Math.cos(a) * r} ${Math.sin(a) * r * 0.4}`} stroke={INK} strokeWidth={3} /> })}
    {hi >= 0 && <path d={`M0 0 L${Math.cos(0) * r} 0 A${r} ${r * 0.4} 0 0 1 ${Math.cos((2 * Math.PI) / n) * r} ${Math.sin((2 * Math.PI) / n) * r * 0.4} Z`} fill="#E84A3A" opacity={0.6 + 0.2 * Math.sin(f / 6)} />}
  </g>
)

// ------------------------------------------------------------ tsr-xmas (s29–s34)
const KX = {
  s29: 's29', october: 's29:october', musk: 's29:musk', took: 's29:took', boss: 's29:boss', chief: 's29:chief',
  s30: 's30', december: 's30:december', running: 's30:running', money: 's30:money', later: 's30:later', funding: 's30:funding', six: 's30:six', evening: 's30:evening', christmas: 's30:christmas', eve: 's30:eve',
  s31: 's31', words: 's31:words', last: 's31:last', hour: 's31:hour', day: 's31:day', possible: 's31:possible', three: 's31:three', bankruptcy: 's31:bankruptcy',
  s32: 's32', said: 's32:said', all: 's32:all', borrowed: 's32:borrowed', friends: 's32:friends', rent: 's32:rent',
  s33: 's33', company: 's33:company', loses: 's33:loses', every: 's33:every', survive: 's33:survive', enough: 's33:enough', step: 's33:step', two: 's33:two',
  s34: 's34', borrowed34: 's34:borrowed', sold: 's34:sold', pieces: 's34:pieces', itself: 's34:itself',
}
const Xmas: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KX)
  const shot = cut(f, [[0, 'office'], [q.s30 - 4, 'eve'], [q.s32 - 4, 'pockets'], [q.s33 - 4, 'bridge']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'office' && (() => {
        // # Oct 2008: a door nameplate changes from another name to CHIEF EXECUTIVE · MUSK; he steps in
        return <g>
          <rect width={W} height={H} fill="#E8E0D0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#8A7A60" />
          <Calendar x={240} y={200} top="OCTOBER" big="2008" c={C.red} s={0.8} />
          <g transform="translate(1100 940)"><rect x={-200} y={-600} width={400} height={600} fill="#7A5A3A" stroke={INK} strokeWidth={8} /><circle cx={140} cy={-300} r={14} fill={C.gold} /><g transform={`translate(0 -460) scale(${pop(f, q.chief)})`}><rect x={-170} y={-44} width={340} height={88} rx={8} fill="#3A2A1A" stroke={C.gold} strokeWidth={4} /><text y={-6} textAnchor="middle" style={BB(28)} fill={C.gold}>CHIEF EXECUTIVE</text><text y={28} textAnchor="middle" style={BB(28)} fill="#FFFFFF">MUSK</text></g></g>
          <Cast who="bbDubin" pose={act(f, [[q.s29, 'walkA', 'neutral', 'walkB', 10], [q.took, 'present', 'neutral']])} at={P(lerp(300, 800, span(f, q.s29, q.took)), FL + 80, 0.8)} f={f} seed={4} />
          <Tag x={960} y={110} t="MUSK TOOK OVER AS THE BOSS" s={0.8} fill={C.paper} o={on(f, q.took, 8)} />
        </g>
      })()}
      {shot === 'eve' && (() => {
        // # Christmas Eve, snowy night: a lit office window, a wall clock creeping to 6:00, a wreath; a cheque lands on the
        //   desk exactly as the clock hits six; a card LAST HOUR OF THE LAST DAY POSSIBLE; 3 DAYS FROM BANKRUPTCY
        const cl = span(f, q.s30, q.six)
        const landed = f >= q.six
        return <g>
          <rect width={W} height={H} fill="#141C30" />
          {Array.from({ length: 40 }, (_, k) => <circle key={k} cx={(k * 97 + Math.sin(f / 20 + k) * 30) % 1920} cy={((k * 61 + f * 2) % 1080)} r={4 + (k % 3)} fill="#FFFFFF" opacity={0.7} />)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#E8EEF4" />
          <g transform="translate(960 560)"><rect x={-560} y={-380} width={1120} height={760} fill="#FFE8B8" stroke={INK} strokeWidth={10} /><rect x={-560} y={180} width={1120} height={40} fill={C.wood} stroke={INK} strokeWidth={5} />
            <g transform="translate(-360 -200)"><circle r={110} fill="#FFFDF0" stroke={INK} strokeWidth={8} />{Array.from({ length: 12 }, (_, k) => <path key={k} d={`M0 -96 V-84`} stroke={INK} strokeWidth={4} transform={`rotate(${k * 30})`} />)}<path d="M0 0 V-60" stroke={INK} strokeWidth={10} transform={`rotate(${lerp(150, 180, cl)})`} /><path d="M0 0 V-86" stroke={C.red} strokeWidth={6} transform={`rotate(${lerp(0, 360 * 3, cl)})`} /><text y={160} textAnchor="middle" style={BB(46)} fill={INK}>{landed ? '6:00 PM' : '5:59 PM'}</text></g>
            <g transform="translate(380 -220)"><circle r={90} fill="none" stroke="#3A8A4A" strokeWidth={40} /><circle cx={0} cy={-90} r={16} fill={C.red} /></g>
            <g transform={`translate(${landed ? 0 : 0} ${landed ? 150 : lerp(-500, 150, on(f, q.funding, 12))})`} opacity={on(f, q.funding, 6)}><rect x={-240} y={-60} width={480} height={120} rx={8} fill="#B8F0A0" stroke={INK} strokeWidth={5} /><text y={16} textAnchor="middle" style={BB(46)} fill={INK}>NEW FUNDING</text></g>
            {landed && <Sparkle x={240} y={100} s={1.4} o={0.6 + 0.4 * Math.sin(f / 4)} />}</g>
          <Calendar x={220} y={200} top="DEC 24" big="2008" c={C.red} s={0.75} />
          {f >= q.s31 && <g><Tag x={960} y={90} t="“THE LAST HOUR OF THE LAST DAY POSSIBLE”" s={0.7} fill={C.paper} o={on(f, q.hour, 8)} /><g transform={`translate(1640 200) scale(${pop(f, q.three)})`}><rect x={-180} y={-80} width={360} height={160} rx={16} fill="#FFD0C8" stroke={INK} strokeWidth={6} /><text y={-6} textAnchor="middle" style={BB(70)} fill={C.red}>3 DAYS</text><text y={50} textAnchor="middle" style={BB(30)} fill={INK}>FROM BANKRUPTCY</text></g></g>}
          {f < q.s31 && <Tag x={960} y={90} t="TESLA RUNNING OUT OF MONEY" s={0.75} fill="#FFD0C8" o={on(f, q.running, 8)} />}
        </g>
      })()}
      {shot === 'pockets' && (() => {
        // # a man turns out empty pockets; every coin went into a TESLA jar; friends hand him a rent envelope
        return <g>
          <rect width={W} height={H} fill="#F4ECE0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#9A7A5A" />
          <g transform="translate(560 940)"><path d="M-160 -400 H160 V-40 Q160 0 120 0 H-120 Q-160 0 -160 -40 Z" fill="#EEF8FF" opacity={0.7} stroke={INK} strokeWidth={6} /><rect x={-150} y={-380 * (0.45 + 0.55 * on(f, q.all, 30))} width={300} height={380 * (0.45 + 0.55 * on(f, q.all, 30))} fill={C.gold} opacity={0.8} /><text y={-430} textAnchor="middle" style={BB(46)} fill={INK}>TESLA</text></g>
          <Cast who="bbDubin" pose={act(f, [[q.s32, 'offer', 'neutral'], [q.borrowed, 'shrug', 'worried'], [q.rent, 'receive', 'smiling']])} at={P(960, FL + 80, 0.8)} f={f} seed={4} />
          <Cast who="plDad" pose={act(f, [[q.friends, 'offer', 'smiling']])} at={P(1460, FL + 80, 0.75)} f={f} flip seed={6} />
          <g transform={`translate(${lerp(1360, 1080, on(f, q.rent, 14))} 640)`} opacity={on(f, q.friends, 8)}><rect x={-80} y={-50} width={160} height={100} fill="#FFFDF0" stroke={INK} strokeWidth={5} /><path d="M-80 -50 L0 10 L80 -50" stroke={INK} strokeWidth={4} fill="none" /><text y={40} textAnchor="middle" style={BB(28)} fill={INK}>RENT</text></g>
          <Tag x={960} y={110} t="ALL HIS MONEY IN — AND BORROWED FROM FRIENDS FOR RENT" s={0.6} fill={C.paper} o={on(f, q.all, 8)} />
        </g>
      })()}
      {shot === 'bridge' && (() => {
        // # a broken rope bridge from STEP 1 cliff to STEP 2 cliff; two planks slide in to complete it: BORROW and SELL
        //   SLICES OF ITSELF; a little car crawls across
        const b1 = on(f, q.borrowed34, 14), b2 = on(f, q.pieces, 14)
        return <g>
          <Grad id="tbx-sky" top="#9AC8F0" bottom="#EEF6FF" />
          <rect x={0} y={760} width={W} height={H - 760} fill="#5A8AC0" />
          <path d="M0 560 H520 L560 1080 H0 Z" fill="#9A8A6A" stroke={INK} strokeWidth={6} /><path d="M1400 560 H1920 V1080 H1360 Z" fill="#9A8A6A" stroke={INK} strokeWidth={6} />
          <Tag x={260} y={480} t="STEP 1" s={0.7} fill={C.paper} /><Tag x={1660} y={480} t="STEP 2" s={0.7} fill={C.paper} />
          <path d="M520 560 Q960 640 1400 560" stroke={C.wood2} strokeWidth={6} fill="none" />
          <g transform={`translate(${lerp(-400, 740, b1)} 576)`}><rect x={-220} y={-20} width={440} height={40} fill="#C8A060" stroke={INK} strokeWidth={5} /><text y={-40} textAnchor="middle" style={BB(40)} fill={INK}>BORROW</text></g>
          <g transform={`translate(${lerp(2300, 1180, b2)} 576)`}><rect x={-220} y={-20} width={440} height={40} fill="#C8A060" stroke={INK} strokeWidth={5} /><text y={-40} textAnchor="middle" style={BB(40)} fill={INK}>SELL SLICES OF ITSELF</text></g>
          <EV x={lerp(300, 1600, b1 * b2 * span(f, q.pieces + 10, q.itself + 60))} y={530} s={0.4} col="#E84A3A" kind="sport" />
          <Tag x={960} y={150} t="HOW DOES A MONEY-LOSER SURVIVE TO STEP TWO?" s={0.7} fill={C.paper} o={on(f, q.survive, 8)} />
        </g>
      })()}
      <WGrade id="tsx1" tint="#FFB86A" tintO={0.05} vig={0.38} />
      <Flash f={f} at={q.s30 - 4} /><Flash f={f} at={q.six} /><Flash f={f} at={q.s32 - 4} /><Flash f={f} at={q.s33 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ tsr-loan (s35–s43)
const KL = {
  s35: 's35', january: 's35:january', department: 's35:department', energy: 's35:energy', agreed: 's35:agreed', lend: 's35:lend', hundred: 's35:hundred', sixtyfive: 's35:sixtyfive', dollars: 's35:dollars',
  s36: 's36', mainly: 's36:mainly', step: 's36:step', family: 's36:family', model: 's36:model', factory: 's36:factory',
  s37: 's37', found: 's37:found', cheap: 's37:cheap', fremont: 's37:fremont', plant: 's37:plant', toyota: 's37:toyota', general: 's37:general', together: 's37:together',
  s38: 's38', land: 's38:land', buildings: 's38:buildings', fortytwo: 's38:fortytwo', million: 's38:million',
  s39: 's39', june: 's39:june', sold: 's39:sold', shares: 's39:shares', public: 's39:public', first: 's39:first', seventeen: 's39:seventeen', each: 's39:each',
  s40: 's40', means: 's40:means', share: 's40:share', tiny: 's40:tiny', slice: 's40:slice', selling: 's40:selling', slices: 's40:slices', cash: 's40:cash', old: 's40:old', owns: 's40:owns', less: 's40:less',
  s41: 's41', toyota41: 's41:toyota', bought: 's41:bought', fifty: 's41:fifty', shares41: 's41:shares',
  s42: 's42', money: 's42:money', step42: 's42:step', june42: 's42:june', twelve: 's42:twelve', reached: 's42:reached', buyers: 's42:buyers',
  s43: 's43', year: 's43:year', may: 's43:may', paid: 's43:paid', back: 's43:back', whole: 's43:whole', loan: 's43:loan', nine: 's43:nine', early: 's43:early',
}
const Loan: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KL)
  const shot = cut(f, [[0, 'gov'], [q.s37 - 4, 'fremont'], [q.s39 - 4, 'ipo'], [q.s40 - 4, 'cake'], [q.s41 - 4, 'toyota'], [q.s42 - 4, 'models'], [q.s43 - 4, 'payback']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'gov' && (() => {
        // # a columned government building, DEPARTMENT OF ENERGY; a giant cheque $465,000,000 slides across to a blueprint
        //   of STEP 2: MODEL S + A FACTORY
        const n = Math.round(lerp(0, 465, span(f, q.lend, q.dollars)))
        return <g>
          <Grad id="tlg-sky" top="#9AB8E0" bottom="#EEF4FA" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8A8B0" />
          <g transform="translate(480 940)"><path d="M-360 -520 L0 -640 L360 -520 Z" fill="#E8E0D0" stroke={INK} strokeWidth={6} /><rect x={-340} y={-520} width={680} height={520} fill="#F4EEE4" stroke={INK} strokeWidth={6} />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={-300 + k * 112} y={-480} width={40} height={480} fill="#E0D8C8" stroke={INK} strokeWidth={3} />)}<text y={-560} textAnchor="middle" style={BB(30)} fill={INK}>U.S. DEPARTMENT OF ENERGY</text></g>
          <Calendar x={180} y={180} top="JANUARY" big="2010" c={C.red} s={0.7} />
          <g transform={`translate(${lerp(560, 1300, on(f, q.lend, 20))} 360) rotate(-3)`} opacity={on(f, q.agreed, 8)}><rect x={-340} y={-120} width={680} height={240} rx={12} fill="#E8F8E0" stroke={INK} strokeWidth={6} /><text x={-300} y={-60} style={BB(30)} fill={INK}>LOAN TO TESLA</text><text y={50} textAnchor="middle" style={BB(100)} fill={C.green2}>${n}M</text></g>
          {f >= q.s36 && <g transform="translate(1320 760)"><rect x={-380} y={-150} width={760} height={300} fill="#2A5A9A" stroke={INK} strokeWidth={6} /><text x={-350} y={-100} style={BB(32)} fill="#FFFFFF">MAINLY FOR STEP 2</text><g opacity={on(f, q.model, 8)}><EV x={-160} y={60} s={0.5} col="#FFFFFF" /><text x={-160} y={130} textAnchor="middle" style={BB(30)} fill="#FFFFFF">MODEL S</text></g><g opacity={on(f, q.factory, 8)} transform="translate(200 60)"><rect x={-120} y={-80} width={240} height={100} fill="none" stroke="#FFFFFF" strokeWidth={4} /><path d="M-120 -80 L-60 -120 L0 -80 L60 -120 L120 -80" stroke="#FFFFFF" strokeWidth={4} fill="none" /><text y={70} textAnchor="middle" style={BB(30)} fill="#FFFFFF">+ A FACTORY</text></g></g>}
        </g>
      })()}
      {shot === 'fremont' && (() => {
        // # a giant empty car plant in Fremont with faded TOYOTA + GM signs (plain text); a SOLD sign slaps on: ~$42M
        return <g>
          <Grad id="tlf-sky" top="#FFD8A0" bottom="#FFF4E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8A090" />
          <g transform="translate(960 940)"><rect x={-820} y={-420} width={1640} height={420} fill="#E8E4DC" stroke={INK} strokeWidth={8} />{Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${-820 + k * 205} -420 L${-718 + k * 205} -500 L${-615 + k * 205} -420`} fill="#C8C4BC" stroke={INK} strokeWidth={5} />)}{Array.from({ length: 10 }, (_, k) => <rect key={k} x={-760 + k * 160} y={-300} width={100} height={70} fill="#9AB0C8" stroke={INK} strokeWidth={3} />)}<text y={-120} textAnchor="middle" style={BB(56)} fill={INK} opacity={0.5}>FREMONT CAR PLANT</text></g>
          <g opacity={on(f, q.toyota, 8) * (1 - on(f, q.s38, 10) * 0.6)}><Tag x={560} y={380} t="RUN BY TOYOTA" s={0.6} fill={C.paper} /><Tag x={1360} y={380} t="+ GENERAL MOTORS" s={0.6} fill={C.paper} /></g>
          {f >= q.s38 && <g transform={`translate(960 320) rotate(-6) scale(${pop(f, q.land)})`}><rect x={-300} y={-100} width={600} height={200} rx={16} fill={C.red} stroke={INK} strokeWidth={8} /><text y={-10} textAnchor="middle" style={BB(80)} fill="#FFFFFF">SOLD</text><text y={64} textAnchor="middle" style={BB(46)} fill="#FFFFFF" opacity={on(f, q.fortytwo, 8)}>≈ $42M</text></g>}
          <Tag x={960} y={110} t="A FACTORY GOING CHEAP" s={0.85} fill="#FFF0D8" o={on(f, q.cheap, 8) * (1 - on(f, q.s38, 8))} />
        </g>
      })()}
      {shot === 'ipo' && (() => {
        // # June 2010 a stock exchange board: TSLA opens at $17; confetti; a crowd of buyers
        return <g>
          <rect width={W} height={H} fill="#1E2A3A" />
          <Board x={960} y={380} w={1000} h={360} c="#0A1408"><text x={0} y={-90} textAnchor="middle" style={BB(46)} fill="#9AF0E0">SHARES SOLD TO THE PUBLIC · FIRST TIME</text><text x={0} y={70} textAnchor="middle" style={BB(170)} fill="#5AE08A" opacity={on(f, q.seventeen, 8)}>$17</text><text x={0} y={140} textAnchor="middle" style={BB(36)} fill="#9AF0E0" opacity={on(f, q.each, 8)}>EACH</text></Board>
          {Array.from({ length: 14 }, (_, k) => <Mini key={k} x={140 + k * 128} y={1010} s={2.6} c={MINI_C[k % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} bob={-Math.abs(Math.sin(f / 4 + k)) * 10} />)}
          <Calendar x={220} y={180} top="JUNE" big="2010" c={C.red} s={0.7} />
          <Confetti f={f} at={q.public} />
        </g>
      })()}
      {shot === 'cake' && (() => {
        // # the company as a cake: 8 slices, one owned by you (red); new slices get cut (16) → cash flows out of the knife;
        //   your red slice visibly shrinks to half
        const n = f >= q.selling ? 16 : 8
        return <g>
          <rect width={W} height={H} fill="#FFF6EC" />
          <rect x={0} y={760} width={W} height={320} fill="#C8A87A" />
          <path d="M260 760 H1660" stroke={C.wood2} strokeWidth={20} />
          <Cake x={760} y={600} r={320} n={n} hi={0} f={f} />
          <Tag x={760} y={300} t="A SHARE = A TINY SLICE OF THE COMPANY" s={0.7} fill={C.paper} o={on(f, q.share, 8)} />
          {f >= q.selling && <g>{Array.from({ length: 6 }, (_, k) => { const t = ((f - q.cash) / 30 + k / 6) % 1; return <Bill key={k} x={lerp(1100, 1600, t)} y={500 - Math.sin(t * Math.PI) * 120} s={0.6} r={t * 40} o={on(f, q.cash, 8)} /> })}<Tag x={1460} y={300} t="NEW SLICES → CASH IN" s={0.65} fill="#B8F0A0" o={on(f, q.cash, 8)} /><Tag x={760} y={960} t="EACH OLD SLICE OWNS A LITTLE LESS" s={0.65} fill="#FFD0C8" o={on(f, q.less, 8)} /></g>}
        </g>
      })()}
      {shot === 'toyota' && (() => {
        // # a Japanese car-maker exec (plain) hands over a $50M cheque for shares; handshake
        return <g>
          <rect width={W} height={H} fill="#EEF2F8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8B4C4" />
          <Cast who="msFounderA" pose={act(f, [[q.s41, 'offer', 'smiling']])} at={P(720, FL + 80, 0.8)} f={f} seed={5} />
          <Cast who="bbDubin" pose={act(f, [[q.s41, 'receive', 'smiling']])} at={P(1200, FL + 80, 0.8)} f={f} flip seed={4} />
          <Tag x={720} y={300} t="TOYOTA" s={0.7} fill={C.paper} o={on(f, q.toyota41, 8)} />
          <g transform={`translate(960 560) scale(${pop(f, q.fifty)})`}><rect x={-240} y={-70} width={480} height={140} rx={12} fill="#E8F8E0" stroke={INK} strokeWidth={6} /><text y={20} textAnchor="middle" style={BB(70)} fill={C.green2}>$50M OF SHARES</text></g>
        </g>
      })()}
      {shot === 'models' && (() => {
        // # June 2012: a delivery lot, the first Model S rolls off a truck to a family; key handover
        return <g>
          <Grad id="tlm-sky" top="#9AD4FF" bottom="#FFF4E0" />
          <Road y={FL} />
          <EV x={lerp(400, 1000, on(f, q.reached, 30))} y={FL + 70} s={1.2} col="#2A3444" />
          <Tag x={lerp(400, 1000, on(f, q.reached, 30))} y={640} t="MODEL S" s={0.7} fill={C.paper} o={on(f, q.reached, 8)} />
          {['plMum', 'arTeen'].map((w, k) => <Cast key={w} who={w} pose={act(f, [[q.s42, 'idle', 'smiling'], [q.buyers, 'celebrate', 'smiling']])} at={P(1460 + k * 180, FL + 20, k ? 0.55 : 0.68)} f={f} flip seed={k + 4} />)}
          <Calendar x={220} y={180} top="JUNE" big="2012" c={C.red} s={0.7} />
          <Tag x={960} y={110} t="NOW TESLA HAD THE MONEY FOR STEP TWO" s={0.75} fill={C.paper} o={on(f, q.money, 8) * (1 - on(f, q.reached, 8))} />
        </g>
      })()}
      {shot === 'payback' && (() => {
        // # May 2013: the loan cheque is handed back with a PAID IN FULL stamp; a calendar strip shows nine years skipped
        return <g>
          <Grad id="tlp-sky" top="#9AB8E0" bottom="#EEF4FA" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8A8B0" />
          <Calendar x={220} y={180} top="MAY" big="2013" c={C.red} s={0.7} />
          <g transform={`translate(${lerp(1300, 620, on(f, q.paid, 20))} 420) rotate(3)`}><rect x={-340} y={-120} width={680} height={240} rx={12} fill="#E8F8E0" stroke={INK} strokeWidth={6} /><text y={30} textAnchor="middle" style={BB(80)} fill={C.green2}>GOVERNMENT LOAN</text>{f >= q.whole && <g transform={`rotate(-12) scale(${pop(f, q.whole)})`}><rect x={-260} y={-60} width={520} height={120} rx={10} fill="none" stroke={C.red} strokeWidth={10} /><text y={22} textAnchor="middle" style={BB(64)} fill={C.red}>PAID IN FULL</text></g>}</g>
          <g transform="translate(960 800)" opacity={on(f, q.nine, 8)}>{Array.from({ length: 10 }, (_, k) => <g key={k} transform={`translate(${(k - 4.5) * 150} 0)`}><rect x={-62} y={-50} width={124} height={100} rx={8} fill={k === 0 ? '#B8F0A0' : '#FFFFFF'} stroke={INK} strokeWidth={4} /><text y={14} textAnchor="middle" style={BB(32)} fill={INK}>{2013 + k}</text>{k > 0 && <path d="M-50 -40 L50 40" stroke={C.red} strokeWidth={6} opacity={on(f, q.early, 8)} />}</g>)}</g>
          <Tag x={960} y={960} t="NINE YEARS EARLY" s={0.85} fill={C.gold} o={on(f, q.early, 8)} />
        </g>
      })()}
      <WGrade id="tsl" tint="#FFB86A" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s37 - 4} /><Flash f={f} at={q.s38} /><Flash f={f} at={q.s39 - 4} /><Flash f={f} at={q.s40 - 4} /><Flash f={f} at={q.s41 - 4} /><Flash f={f} at={q.s42 - 4} /><Flash f={f} at={q.s43 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ tsr-scale (s44–s50)
const KS = {
  s44: 's44', premium: 's44:premium', family: 's44:family', still: 's44:still', most: 's44:most', people: 's44:people',
  s45: 's45', step: 's45:step', three: 's45:three', cheaper: 's45:cheaper', building: 's45:building', huge: 's45:huge', numbers: 's45:numbers',
  s46: 's46', why: 's46:why', make: 's46:make', example: 's46:example',
  s47: 's47', factory: 's47:factory', costs: 's47:costs', billion: 's47:billion', build: 's47:build',
  s48: 's48', only: 's48:only', thousand: 's48:thousand', cars: 's48:cars', pay: 's48:pay', million: 's48:million',
  s49: 's49', five: 's49:five', hundred: 's49:hundred', cars49: 's49:cars', pays: 's49:pays', two: 's49:two', dollars: 's49:dollars',
  s50: 's50', same: 's50:same', cost: 's50:cost', shared: 's50:shared', far: 's50:far', more: 's50:more',
}
const Scale: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KS)
  const shot = cut(f, [[0, 'gap'], [q.s46 - 4, 'factory'], [q.s48 - 4, 'few'], [q.s49 - 4, 'many'], [q.s50 - 4, 'share']] as [number, string][])
  const FL = 940
  // # a factory price tag shared by N cars, drawn as a $1B tag with strings to N cars
  return (
    <g>
      {shot === 'gap' && (() => {
        // # a showroom Model S with a high price tag; a long queue of ordinary families stands outside, then a STEP 3 arrow
        //   points to a factory line pumping out many small cars
        return <g>
          <Grad id="tsg2-sky" top="#BDE0F8" bottom="#FFF4E0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B890" />
          <g transform="translate(560 940)"><rect x={-420} y={-460} width={840} height={460} fill="#FFFFFF" opacity={0.7} stroke={INK} strokeWidth={6} /><EV x={0} y={-60} s={1} col="#2A3444" /><g transform="translate(200 -320)"><rect x={-110} y={-44} width={220} height={88} rx={10} fill="#FFE08A" stroke={INK} strokeWidth={4} /><text y={16} textAnchor="middle" style={BB(46)} fill={C.red}>$$$$</text></g></g>
          {Array.from({ length: 9 }, (_, k) => <Mini key={k} x={1120 + k * 80} y={FL + 40} s={2.6} c={MINI_C[k % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} bob={-Math.abs(Math.sin(f / 6 + k)) * 4} />)}
          <Tag x={1440} y={720} t="MOST PEOPLE" s={0.6} fill={C.paper} o={on(f, q.most, 8)} />
          <Tag x={960} y={110} t="A PREMIUM FAMILY CAR STILL ISN'T FOR MOST PEOPLE" s={0.65} fill={C.paper} o={on(f, q.premium, 8) * (1 - on(f, q.s45, 8))} />
          <Tag x={960} y={110} t="STEP 3: CHEAPER — BUILT IN HUGE NUMBERS" s={0.75} fill="#B8F0A0" o={on(f, q.huge, 8)} />
        </g>
      })()}
      {shot === 'factory' && (() => {
        // # A MADE-UP EXAMPLE: a factory is built brick by brick while a cost counter climbs to $1,000,000,000
        const b = span(f, q.s47, q.build + 10)
        return <g>
          <Grad id="tsf-sky" top="#9AD4FF" bottom="#FFF4E0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8A090" />
          <g transform="translate(760 940)">{Array.from({ length: Math.round(Math.max(0.15, b) * 48) }, (_, k) => <rect key={k} x={-480 + (k % 8) * 120} y={-60 - Math.floor(k / 8) * 60} width={116} height={56} fill="#C86A4A" stroke={INK} strokeWidth={3} />)}{b > 0.95 && <path d="M-500 -380 L-380 -440 L-260 -380 L-140 -440 L-20 -380 L100 -440 L220 -380 L340 -440 L460 -380" stroke={INK} strokeWidth={6} fill="#8A8A90" />}</g>
          <Board x={1500} y={420} w={640} h={220} c="#0A1E2A"><text x={0} y={-50} textAnchor="middle" style={BB(40)} fill="#9AF0E0">FACTORY COSTS</text><text x={0} y={70} textAnchor="middle" style={BB(100)} fill={C.gold}>${Math.max(0.15, b).toFixed(2)}B</text></Board>
          <Tag x={960} y={110} t="A MADE-UP EXAMPLE" s={0.8} fill={C.paper} o={on(f, q.example, 8)} />
          <Tag x={960} y={220} t="WHY DO HUGE NUMBERS MAKE A CAR CHEAPER?" s={0.6} fill="#FFF0D8" o={on(f, q.why, 8) * (1 - on(f, q.s47, 8))} />
        </g>
      })()}
      {shot === 'few' && (() => {
        // # 1,000 cars: a small row of 10 cars (each = 100), each carrying a huge $1,000,000 backpack of the factory cost
        return <g>
          <rect width={W} height={H} fill="#FFF4E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8A87A" />
          <g transform="translate(960 300)"><rect x={-260} y={-100} width={520} height={200} fill="#C86A4A" stroke={INK} strokeWidth={6} /><text y={20} textAnchor="middle" style={BB(70)} fill="#FFFFFF">$1B FACTORY</text></g>
          {Array.from({ length: 10 }, (_, k) => <g key={k} opacity={on(f, q.thousand + k * 2, 6)}><path d={`M960 400 L${180 + k * 175} 740`} stroke={INK} strokeWidth={3} opacity={0.4} /><EV x={180 + k * 175} y={FL - 20} s={0.3} col="#F4F4F8" /><g transform={`translate(${180 + k * 175} 760)`}><rect x={-70} y={-40} width={140} height={60} rx={10} fill="#FFD0C8" stroke={INK} strokeWidth={3} /><text y={0} textAnchor="middle" style={BB(30)} fill={C.red}>$1M</text></g></g>)}
          <Board x={960} y={560} w={860} h={120} c={C.navy} o={on(f, q.million, 8)}><text x={0} y={40} textAnchor="middle" style={BB(56)} fill={C.gold}>1,000 CARS → $1,000,000 EACH</text></Board>
        </g>
      })()}
      {shot === 'many' && (() => {
        // # 500,000 cars: an endless parking sea of small cars streaming in; each carries only a tiny $2,000 tag
        const n = Math.round(lerp(10, 120, span(f, q.five, q.cars49 + 20)))
        return <g>
          <rect width={W} height={H} fill="#FFF4E8" />
          <g transform="translate(960 160)"><rect x={-260} y={-80} width={520} height={160} fill="#C86A4A" stroke={INK} strokeWidth={6} /><text y={20} textAnchor="middle" style={BB(60)} fill="#FFFFFF">$1B FACTORY</text></g>
          {Array.from({ length: n }, (_, k) => <EV key={k} x={80 + (k % 15) * 126} y={360 + Math.floor(k / 15) * 86} s={0.16} col={['#F4F4F8', '#E84A3A', '#2A3444', '#5AA8E8'][k % 4]} />)}
          <Board x={960} y={980} w={900} h={120} c={C.navy} o={on(f, q.pays, 8)}><text x={0} y={40} textAnchor="middle" style={BB(56)} fill={C.gold}>500,000 CARS → ONLY $2,000 EACH</text></Board>
        </g>
      })()}
      {shot === 'share' && (() => {
        // # one pizza-like factory pie: cut into 2 huge slices vs cut into hundreds of thin slices; SAME FACTORY · SAME COST
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          {[[2, 520, 'FEW CARS'], [60, 1400, 'FAR MORE CARS']].map(([n, x, t], k) => <g key={t as string} transform={`translate(${x} 540)`} opacity={on(f, k ? q.shared : q.s50, 8)}><circle r={300} fill="#C86A4A" stroke={INK} strokeWidth={8} />{Array.from({ length: n as number }, (_, j) => <path key={j} d={`M0 0 L${Math.cos((j / (n as number)) * Math.PI * 2) * 300} ${Math.sin((j / (n as number)) * Math.PI * 2) * 300}`} stroke="#FFF4E0" strokeWidth={k ? 2 : 8} />)}<text y={380} textAnchor="middle" style={BB(46)} fill={INK}>{t as string}</text></g>)}
          <Tag x={960} y={110} t="SAME FACTORY · SAME COST" s={0.85} fill={C.paper} o={on(f, q.same, 8)} />
          <Tag x={960} y={1000} t="JUST SHARED BY FAR MORE CARS" s={0.75} fill="#B8F0A0" o={on(f, q.far, 8)} />
        </g>
      })()}
      <WGrade id="tss2" tint="#FFB86A" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s45} /><Flash f={f} at={q.s46 - 4} /><Flash f={f} at={q.s48 - 4} /><Flash f={f} at={q.s49 - 4} /><Flash f={f} at={q.s50 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ tsr-model3 (s51–s60)
const KM = {
  s51: 's51', step51: 's51:step', model51: 's51:model', idea: 's51:idea', behind: 's51:behind', smaller: 's51:smaller', reached: 's51:reached', july: 's51:july', seventeen: 's51:seventeen', designed: 's51:designed', easy: 's51:easy', big: 's51:big',
  s52: 's52', sister: 's52:sister', small: 's52:small', suv: 's52:suv', same: 's52:same', base: 's52:base', followed: 's52:followed', march: 's52:march',
  s53: 's53', worked: 's53:worked', delivered: 's53:delivered', almost: 's53:almost', five: 's53:five', cars: 's53:cars',
  s54: 's54', year: 's54:year', first: 's54:first', profit: 's54:profit', whole: 's54:whole', seven: 's54:seven', twentyone: 's54:twentyone', million: 's54:million',
  s55: 's55', each: 's55:each', before: 's55:before', lost: 's55:lost', eight: 's55:eight', dollars: 's55:dollars',
  s56: 's56', december: 's56:december', joined: 's56:joined', list: 's56:list', biggest: 's56:biggest', companies: 's56:companies', retirement: 's56:retirement', funds: 's56:funds',
  s57: 's57', kept: 's57:kept', growing: 's57:growing', twentythree: 's57:twentythree', delivered57: 's57:delivered', point: 's57:point', million57: 's57:million',
  s58: 's58', step: 's58:step', plan: 's58:plan', played: 's58:played', happened: 's58:happened', next: 's58:next',
  s59: 's59', twentyfour: 's59:twentyfour', deliveries: 's59:deliveries', dipped: 's59:dipped', twentyfive: 's59:twentyfive', fell: 's59:fell', six: 's59:six',
  s60: 's60', middle: 's60:middle', twentysix: 's60:twentysix', stopped: 's60:stopped', making: 's60:making', bigger: 's60:bigger', altogether: 's60:altogether',
}
const Model3: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KM)
  const shot = cut(f, [[0, 'line'], [q.s52 - 4, 'suv'], [q.s53 - 4, 'boom'], [q.s56 - 4, 'list'], [q.s57 - 4, 'chart']] as [number, string][])
  const FL = 940
  const del = [[2018, 0.25], [2019, 0.37], [2020, 0.5], [2021, 0.94], [2022, 1.31], [2023, 1.81], [2024, 1.79], [2025, 1.64]] as [number, number][]
  return (
    <g>
      {shot === 'line' && (() => {
        // # an assembly line: simple boxes become small white sedans rolling off fast (MODEL 3, July 2017); EASY TO BUILD
        return <g>
          <rect width={W} height={H} fill="#EEF2F6" />
          <rect x={0} y={760} width={W} height={60} fill="#5A6070" stroke={INK} strokeWidth={4} />
          {Array.from({ length: 8 }, (_, k) => <circle key={k} cx={80 + k * 260} cy={790} r={20} fill="#9AA4B0" stroke={INK} strokeWidth={3} />)}
          {Array.from({ length: 6 }, (_, k) => { const t = ((f - q.s51) / 80 + k / 6) % 1; return t < 0.45 ? <rect key={k} x={lerp(-100, 1900, t) - 90} y={660} width={180} height={100} fill="#C8C8D0" stroke={INK} strokeWidth={4} /> : <EV key={k} x={lerp(-100, 1900, t)} y={740} s={0.4} col="#F4F4F8" /> })}
          {Array.from({ length: 3 }, (_, k) => <g key={k} transform={`translate(${600 + k * 300} 520) rotate(${Math.sin(f / 5 + k) * 20})`}><path d="M0 -200 V0 L40 60" stroke="#F2A03A" strokeWidth={24} fill="none" /><circle r={20} fill={INK} /></g>)}
          <Tag x={960} y={150} t="MODEL 3 · SMALLER · EASY TO BUILD IN BIG NUMBERS" s={0.65} fill={C.paper} o={on(f, q.smaller, 8)} />
          <Calendar x={220} y={200} top="JULY" big="2017" c={C.red} s={0.7} />
        </g>
      })()}
      {shot === 'suv' && (() => {
        // # two cars share one skeleton chassis: the sedan lifts off, a small SUV body drops on the same base — MODEL Y
        const sw = on(f, q.followed, 20)
        return <g>
          <Grad id="tms-sky" top="#BDE0F8" bottom="#FFF4E0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B890" />
          <g transform="translate(960 880)"><rect x={-280} y={-20} width={560} height={30} fill="#5A6070" stroke={INK} strokeWidth={5} /><text y={90} textAnchor="middle" style={BB(40)} fill={INK} opacity={on(f, q.base, 8)}>SAME BASE</text></g>
          <g transform={`translate(${960 - sw * 700} ${830 - sw * 100})`} opacity={1 - sw * 0.4}><EV x={0} y={0} s={1} col="#F4F4F8" /><Tag x={0} y={-220} t="MODEL 3" s={0.5} fill={C.paper} /></g>
          <g transform={`translate(${960 + (1 - sw) * 700} ${830 - (1 - sw) * 100})`} opacity={0.4 + sw * 0.6}><EV x={0} y={0} s={1} col="#5AA8E8" kind="suv" /><Tag x={0} y={-240} t="MODEL Y · SMALL SUV" s={0.5} fill="#B8F0A0" /></g>
          <Calendar x={1700} y={200} top="MARCH" big="2020" c={C.red} s={0.7} />
        </g>
      })()}
      {shot === 'boom' && (() => {
        // # 2020: a delivery counter to ~500,000 cars; then a profit bar finally green +$721M beside two red −$800M+ bars
        const prof = f >= q.s54
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          {!prof && <g><Board x={960} y={360} w={900} h={280} c="#0A1E2A"><text x={0} y={-60} textAnchor="middle" style={BB(46)} fill="#9AF0E0">2020 · CARS DELIVERED</text><text x={0} y={90} textAnchor="middle" style={BB(150)} fill={C.gold}>{Math.round(lerp(0, 499, span(f, q.delivered, q.cars + 10)))},000</text></Board>{Array.from({ length: 30 }, (_, k) => <EV key={k} x={100 + (k % 10) * 190} y={720 + Math.floor(k / 10) * 110} s={0.24} col={['#F4F4F8', '#E84A3A', '#2A3444', '#5AA8E8'][k % 4]} />)}<Tag x={960} y={110} t="AND IT WORKED" s={0.9} fill="#B8F0A0" o={on(f, q.worked, 8)} /></g>}
          {prof && <g transform="translate(0 600)"><path d="M300 0 H1620" stroke={INK} strokeWidth={6} />
            {[['2018', -0.98, q.s54], ['2019', -0.86, q.s54 + 10], ['2020', 0.72, q.profit]].map(([y, v, at], k) => <g key={y as string} transform={`translate(${560 + k * 400} 0)`} opacity={on(f, at as number, 8)}><rect x={-120} y={(v as number) > 0 ? -(v as number) * 400 : 0} width={240} height={Math.abs(v as number) * 400} fill={(v as number) > 0 ? '#5AC88A' : '#E85A5A'} stroke={INK} strokeWidth={6} /><text y={(v as number) > 0 ? -(v as number) * 400 - 30 : Math.abs(v as number) * 400 + 60} textAnchor="middle" style={BB(56)} fill={INK}>{(v as number) > 0 ? '+$721M' : '−$800M+'}</text><text y={(v as number) > 0 ? 60 : -30} textAnchor="middle" style={BB(40)} fill={INK}>{y as string}</text></g>)}
            <Tag x={960} y={-500} t="FIRST FULL-YEAR PROFIT EVER" s={0.85} fill={C.gold} o={on(f, q.first, 8)} /></g>}
        </g>
      })()}
      {shot === 'list' && (() => {
        // # Dec 2020: a tall club list S&P 500 · 500 BIGGEST U.S. COMPANIES; a TESLA card slides into the list; a piggy bank
        //   labelled RETIREMENT FUNDS starts following it with a dotted line
        return <g>
          <rect width={W} height={H} fill="#1E2A3A" />
          <g transform="translate(760 560)"><rect x={-340} y={-460} width={680} height={920} rx={16} fill="#FFFDF0" stroke={INK} strokeWidth={8} /><text y={-380} textAnchor="middle" style={BB(56)} fill={INK}>S&amp;P 500</text><text y={-330} textAnchor="middle" style={BB(28)} fill={C.grey}>500 OF THE BIGGEST U.S. COMPANIES</text>{Array.from({ length: 12 }, (_, k) => <rect key={k} x={-280} y={-290 + k * 60} width={560} height={44} rx={6} fill="#E8E8EE" />)}<g transform={`translate(${lerp(900, 0, on(f, q.joined, 20))} 70)`}><rect x={-280} y={-26} width={560} height={52} rx={6} fill="#E84A3A" stroke={INK} strokeWidth={4} /><text y={14} textAnchor="middle" style={BB(36)} fill="#FFFFFF">TESLA</text></g></g>
          <g transform="translate(1500 640)" opacity={on(f, q.retirement, 8)}><ellipse rx={180} ry={130} fill="#F4A8B8" stroke={INK} strokeWidth={6} /><circle cx={150} cy={-30} r={50} fill="#F4A8B8" stroke={INK} strokeWidth={6} /><rect x={-40} y={-140} width={80} height={14} fill={INK} /><text y={20} textAnchor="middle" style={BB(36)} fill={INK}>RETIREMENT</text><text y={60} textAnchor="middle" style={BB(36)} fill={INK}>FUNDS</text><path d="M-200 0 Q-500 -200 -700 -60" stroke="#FFFFFF" strokeWidth={4} strokeDasharray="12 10" fill="none" /></g>
          <Calendar x={1600} y={200} top="DECEMBER" big="2020" c={C.red} s={0.75} />
        </g>
      })()}
      {shot === 'chart' && (() => {
        // # a deliveries bar chart 2018–2025 grows; 2023 peaks 1.8M with a crown; 2024 dips; 2025 falls to 1.64M; then a
        //   MODEL S + MODEL X pair gets a STOPPED stamp (mid-2026)
        const g = span(f, q.s57, q.s59 + 60)
        const stop = f >= q.s60
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          {!stop && <g transform="translate(0 860)"><path d="M200 0 H1720" stroke={INK} strokeWidth={6} />{del.map(([y, v], k) => { const vis = k < 6 ? clamp01(g * 2 - k * 0.2) : on(f, k === 6 ? q.dipped : q.fell, 12); return <g key={y} transform={`translate(${300 + k * 190} 0)`} opacity={vis > 0 ? 1 : 0.2}><rect x={-70} y={-v * 380 * vis} width={140} height={v * 380 * vis} fill={k >= 6 ? '#E8A05A' : '#5AA8E8'} stroke={INK} strokeWidth={4} /><text y={50} textAnchor="middle" style={BB(32)} fill={INK}>{y}</text><text y={-v * 380 * vis - 20} textAnchor="middle" style={BB(32)} fill={INK} opacity={vis}>{v.toFixed(2)}M</text></g> })}
            <Tag x={960} y={-760} t={f < q.s58 ? 'KEPT GROWING · 2023: 1.8M CARS' : f < q.s59 ? 'STEP BY STEP, THE PLAN PLAYED OUT…' : '…THEN DELIVERIES DIPPED AND FELL'} s={0.7} fill={f < q.s59 ? C.paper : '#FFD0C8'} /></g>}
          {stop && <g><EV x={620} y={700} s={1} col="#2A3444" /><EV x={1300} y={700} s={1} col="#9AA4B0" kind="suv" /><Tag x={620} y={480} t="MODEL S" s={0.6} fill={C.paper} /><Tag x={1300} y={480} t="MODEL X" s={0.6} fill={C.paper} /><g transform={`translate(960 600) rotate(-10) scale(${pop(f, q.stopped)})`}><rect x={-380} y={-80} width={760} height={160} rx={16} fill="none" stroke={C.red} strokeWidth={12} /><text y={30} textAnchor="middle" style={BB(90)} fill={C.red}>PRODUCTION STOPPED</text></g><Calendar x={240} y={200} top="MID" big="2026" c={C.red} s={0.75} /></g>}
        </g>
      })()}
      <WGrade id="tsm" tint="#FFB86A" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s52 - 4} /><Flash f={f} at={q.s53 - 4} /><Flash f={f} at={q.s54} /><Flash f={f} at={q.s56 - 4} /><Flash f={f} at={q.s57 - 4} /><Flash f={f} at={q.s60} />
    </g>
  )
}

export const TSX_B = [
  makePiece('tsr-xmas', 'Alive redraw, s29–s34: OCTOBER 2008 a suited Musk walks to a door whose nameplate pops CHIEF EXECUTIVE · MUSK; a snowy DEC 24 2008 night, a lit office with a wreath and a racing wall clock 5:59 → 6:00 PM as a green NEW FUNDING cheque drops onto the desk, “THE LAST HOUR OF THE LAST DAY POSSIBLE”, 3 DAYS FROM BANKRUPTCY; he pours everything into a TESLA jar and shrugs as a friend hands over a RENT envelope; a rope bridge between STEP 1 and STEP 2 cliffs completed by two planks BORROW and SELL SLICES OF ITSELF as a little red car crosses', {
    mood: 'light', Component: Xmas, beats: Object.values(KX), sfx: [['s30:six', 'pop', 0.05], ['s31:three', 'tick', 0.05]] }),
  makePiece('tsr-loan', 'Alive redraw, s35–s43: JANUARY 2010 a columned U.S. DEPARTMENT OF ENERGY building and a cheque LOAN TO TESLA counting to $465M, MAINLY FOR STEP 2 — MODEL S + A FACTORY; the huge FREMONT CAR PLANT (RUN BY TOYOTA + GENERAL MOTORS) gets a red SOLD ≈ $42M sign; a June 2010 green ticker board SHARES SOLD TO THE PUBLIC · FIRST TIME $17 EACH with confetti and a cheering crowd; the company as a cake with your red slice — new slices cut, cash flies out, EACH OLD SLICE OWNS A LITTLE LESS; a TOYOTA handshake over $50M OF SHARES; JUNE 2012 a dark MODEL S rolls up to a cheering family; MAY 2013 the GOVERNMENT LOAN cheque stamped PAID IN FULL and a strip of years 2014–2022 crossed out, NINE YEARS EARLY', {
    mood: 'light', Component: Loan, beats: Object.values(KL), sfx: [['s39:seventeen', 'pop', 0.05], ['s43:whole', 'pop', 0.05]] }),
  makePiece('tsr-scale', 'Alive redraw, s44–s50: a dark Model S with a $$$$ tag in a glass showroom while a queue of ordinary people waits outside, STEP 3: CHEAPER — BUILT IN HUGE NUMBERS; A MADE-UP EXAMPLE — a brick factory builds itself as a counter climbs to $1.00B; ten cars tied to the $1B FACTORY each carrying a red $1M tag, 1,000 CARS → $1,000,000 EACH; a sea of cars streams in, 500,000 CARS → ONLY $2,000 EACH; the same brick-red pie cut into 2 fat slices (FEW CARS) vs 60 thin ones (FAR MORE CARS), SAME FACTORY · SAME COST', {
    mood: 'light', Component: Scale, beats: Object.values(KS), sfx: [['s48:million', 'tick', 0.05], ['s49:dollars', 'pop', 0.05]] }),
  makePiece('tsr-model3', 'Alive redraw, s51–s60: robot arms swing over an assembly line turning grey boxes into small white sedans, MODEL 3 · SMALLER · EASY TO BUILD IN BIG NUMBERS, JULY 2017; the sedan lifts off a shared chassis as a blue MODEL Y · SMALL SUV drops onto the SAME BASE, MARCH 2020; 2020 · CARS DELIVERED counting to 499,000 above rows of cars, AND IT WORKED; bars 2018 −$800M+, 2019 −$800M+, 2020 +$721M, FIRST FULL-YEAR PROFIT EVER; a TESLA card slides into an S&P 500 list followed by a RETIREMENT FUNDS piggy bank, DECEMBER 2020; a deliveries chart 2018–2025 peaking 1.81M in 2023 then dipping to 1.64M; MODEL S and MODEL X stamped PRODUCTION STOPPED, MID 2026', {
    mood: 'light', Component: Model3, beats: Object.values(KM), sfx: [['s54:profit', 'pop', 0.05], ['s60:stopped', 'tick', 0.05]] }),
]
