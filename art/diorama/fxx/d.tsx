// ============================================================
// FXX part d — s131–s161.
// fx-trust (s131–s136): FORCE 4 TRUST sits under all the others — a foundation slab under three pillars; holding a
//   currency = a bet it's worth something tomorrow; people keep savings where they trust the central bank (steady
//   prices) and the government (pays debts, follows rules); strong trust → world happily holds it → steady demand; trust
//   breaks → a rush to swap for something safer, often US dollars; Venezuela: people dumping bolívars → price down more.
// fx-peg (s137–s146): some places promise a fixed price — Hong Kong since 1983 linked to the US dollar; the HKMA keeps
//   7.75–7.85 HK$ per US$; too weak at 7.85 → sells US$ reserves, buys HK$ (extra buyer lifts it); too strong at 7.75 →
//   the opposite; Nov 6 rate ≈ 7.84, inside the band; works only because the reserves are really there → trust again.
// fx-end (s147–s161): back at the Tokyo counter: $100 → almost ¥16,000; the big number = history, a small unit never
//   reset; £75 = just a bigger unit; recap of the four forces (TRADE / INTEREST / INFLATION / TRUST); the yen's recent
//   fall mostly force 2; the one test: look at what they buy — ¥16,000 ÷ ¥500 ≈ 31 Big Macs in Japan vs ≈16 at home for
//   $6.22; weak yen is good news for you there: almost twice as far; a number is a price tag — what it buys is its value.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, P, pop, on, rr, WGrade, Grad, Flash, Coin, Bill, Sparkle, Confetti,
  Calendar, Board, Lamp, Window, Phone, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, clamp01,
} from '../bbw/kit'
import { Tag } from '../msx/a'
import { Note, FX, Counter } from './a'

const q_ = (c: (k: string) => number, K: Record<string, string>) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<string, number>
// # a small burger icon (same look as part c's, scaled for rows)
const MiniBurger: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-40 -6 Q-40 -44 0 -44 Q40 -44 40 -6 Z" fill="#E8A040" stroke={INK} strokeWidth={4} />
    <rect x={-42} y={-6} width={84} height={12} fill="#5AC84A" stroke={INK} strokeWidth={3} />
    <rect x={-42} y={6} width={84} height={12} rx={4} fill="#8A4A2A" stroke={INK} strokeWidth={3} />
    <path d="M-40 18 H40 Q40 34 0 34 Q-40 34 -40 18 Z" fill="#E8A040" stroke={INK} strokeWidth={4} />
  </g>
)

// ------------------------------------------------------------ fx-trust (s131–s136)
const KT = {
  s131: 's131', currency131: 's131:currency', all131: 's131:all', fourth: 's131:fourth', force: 's131:force', sits: 's131:sits', underneath: 's131:underneath', decides: 's131:decides', hold: 's131:hold',
  s132: 's132', holding: 's132:holding', bet: 's132:bet', worth: 's132:worth', tomorrow: 's132:tomorrow',
  s133: 's133', people: 's133:people', savings: 's133:savings', trust: 's133:trust', central: 's133:central', steady: 's133:steady', government: 's133:government', debts: 's133:debts', rules: 's133:rules',
  s134: 's134', strong: 's134:strong', world: 's134:world', happy: 's134:happy', demand: 's134:demand', supports: 's134:supports',
  s135: 's135', breaks: 's135:breaks', rush: 's135:rush', swap: 's135:swap', safer: 's135:safer', dollars: 's135:dollars',
  s136: 's136', venezuela: 's136:venezuela', soared: 's136:soared', rid: 's136:rid', bolivars: 's136:bolivars', fast: 's136:fast', pushed: 's136:pushed', further: 's136:further',
}
const Trust: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KT)
  const shot = cut(f, [[0, 'base'], [q.s132 - 4, 'bet'], [q.s133 - 4, 'pillars'], [q.s135 - 4, 'rush'], [q.s136 - 4, 'dump']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'base' && (() => {
        // # three pillars TRADE / INTEREST / INFLATION hold up a big ¥ coin; the ground under them glows and rises: TRUST
        const lift = on(f, q.underneath, 20)
        return <g>
          <rect width={W} height={H} fill="#2A2440" />
          <Board x={960} y={100} w={720} h={100} c={C.navy} o={on(f, q.fourth, 8)}><text x={0} y={36} textAnchor="middle" style={BB(46)} fill={C.gold}>FORCE 4 · TRUST</text></Board>
          <g transform={`translate(960 ${lerp(1100, 900, lift)})`}><rect x={-760} y={0} width={1520} height={140} rx={16} fill="#5AC88A" stroke={INK} strokeWidth={8} /><text y={96} textAnchor="middle" style={BB(80)} fill={INK}>TRUST</text></g>
          {['TRADE', 'INTEREST', 'INFLATION'].map((t, k) => <g key={t} transform={`translate(${520 + k * 440} ${lerp(1100, 900, lift)})`}><rect x={-70} y={-400} width={140} height={400} fill={['#E8C84A', '#5AA8E8', '#E85A5A'][k]} stroke={INK} strokeWidth={6} /><text transform="rotate(-90)" x={200} y={16} textAnchor="middle" style={BB(46)} fill={INK}>{t}</text></g>)}
          <g transform={`translate(960 ${lerp(1100, 900, lift) - 470})`}><rect x={-560} y={-30} width={1120} height={60} rx={10} fill="#C8B8A0" stroke={INK} strokeWidth={6} /><circle cy={-120} r={90} fill={FX.jpy} stroke={INK} strokeWidth={6} /><text y={-86} textAnchor="middle" style={BB(100)} fill={INK}>¥</text></g>
          <Tag x={960} y={1010} t="DECIDES WHETHER PEOPLE WANT TO HOLD IT AT ALL" s={0.6} fill={C.paper} o={on(f, q.decides, 8)} />
        </g>
      })()}
      {shot === 'bet' && (() => {
        // # you place a ¥ note on a roulette-style "TOMORROW" square; a clock spins to morning
        return <g>
          <rect width={W} height={H} fill="#1E3A2A" />
          <rect x={260} y={420} width={1400} height={520} rx={30} fill="#2A7A4A" stroke={INK} strokeWidth={8} />
          {['TODAY', 'TOMORROW'].map((t, k) => <g key={t} transform={`translate(${620 + k * 680} 680)`}><rect x={-280} y={-160} width={560} height={320} rx={16} fill="none" stroke="#FFFFFF" strokeWidth={6} /><text y={20} textAnchor="middle" style={BB(70)} fill="#FFFFFF" opacity={k === 1 ? 1 : 0.5}>{t}</text></g>)}
          <Note x={lerp(620, 1300, on(f, q.bet, 16))} y={lerp(680, 620, on(f, q.bet, 16))} s={0.9} sym="¥" col={FX.jpy} r={-8} />
          <g transform="translate(1600 220)"><circle r={110} fill="#FFFDF0" stroke={INK} strokeWidth={8} /><path d="M0 0 L0 -80" stroke={INK} strokeWidth={10} transform={`rotate(${f * 4})`} /><path d="M0 0 L50 0" stroke={INK} strokeWidth={12} transform={`rotate(${f * 0.4})`} /></g>
          <Tag x={760} y={200} t="HOLDING A CURRENCY IS A BET" s={0.85} fill={C.paper} o={on(f, q.holding, 8)} />
          <Tag x={760} y={320} t="…THAT IT'S STILL WORTH SOMETHING TOMORROW" s={0.6} fill="#FFF0D8" o={on(f, q.worth, 8)} />
        </g>
      })()}
      {shot === 'pillars' && (() => {
        // # a family and a shop owner place savings into a vault guarded by two promises: CENTRAL BANK — STEADY PRICES and
        //   GOVERNMENT — PAYS DEBTS · FOLLOWS RULES; then the world queue happily lines up; DEMAND arrow under the price
        const strong = f >= q.s134
        return <g>
          <Grad id="ftp-sky" top="#9AD4FF" bottom="#FFF4E0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B890" />
          <g transform="translate(960 960)"><rect x={-260} y={-460} width={520} height={460} rx={20} fill="#9AA4B0" stroke={INK} strokeWidth={8} /><circle cy={-230} r={150} fill="#C8C8D0" stroke={INK} strokeWidth={8} /><g transform={`rotate(${f * 2} 0 -230)`}><path d="M0 -330 V-130 M-100 -230 H100" stroke={INK} strokeWidth={14} /></g><text y={-490} textAnchor="middle" style={BB(46)} fill={INK}>SAVINGS</text></g>
          {[['CENTRAL BANK', 'KEEPS PRICES STEADY', q.central, 420], ['GOVERNMENT', 'PAYS DEBTS · FOLLOWS RULES', q.government, 1500]].map(([t, s, at, x]) => <g key={t as string} transform={`translate(${x} 380)`} opacity={on(f, at as number, 8)}><rect x={-260} y={-100} width={520} height={200} rx={16} fill="#FFFDF0" stroke={INK} strokeWidth={6} /><text y={-20} textAnchor="middle" style={BB(46)} fill={INK}>{t as string}</text><text y={50} textAnchor="middle" style={BB(32)} fill={C.green2}>✓ {s as string}</text></g>)}
          {!strong && ['plMum', 'ikWorker'].map((w, k) => <Cast key={w} who={w} pose={act(f, [[q.s133, 'carry', 'smiling'], [q.savings, 'offer', 'smiling']])} at={P(lerp(k ? 1700 : 220, k ? 1340 : 580, span(f, q.s133, q.savings)), FL + 80, 0.6)} f={f} flip={k === 1} seed={k + 3} />)}
          {strong && Array.from({ length: 10 }, (_, k) => <Mini key={k} x={lerp(-200, 700, clamp01((f - q.s134) / 90 - k * 0.05)) + k * 40 - 200} y={FL + 40} s={2.4} c={MINI_C[k % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} bob={-Math.abs(Math.sin(f / 4 + k)) * 6} />)}
          {strong && <Tag x={960} y={150} t="STRONG TRUST → THE WORLD HAPPILY HOLDS IT" s={0.7} fill="#B8F0A0" o={on(f, q.strong, 8)} />}
          {strong && <Tag x={1500} y={640} t="STEADY DEMAND SUPPORTS THE PRICE" s={0.55} fill={C.paper} o={on(f, q.demand, 8)} />}
        </g>
      })()}
      {shot === 'rush' && (() => {
        // # a crack splits the TRUST slab; people rush to a SAFER booth swapping notes for green US dollars
        return <g>
          <rect width={W} height={H} fill="#3A2A2A" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#6A5A4A" />
          <path d={`M300 ${FL} L520 ${FL - 60} L700 ${FL + 20} L900 ${FL - 80}`} stroke={C.red} strokeWidth={12} fill="none" opacity={on(f, q.breaks, 8)} />
          <g transform="translate(1520 960)"><rect x={-220} y={-440} width={440} height={440} fill="#1E3A2A" stroke={INK} strokeWidth={6} /><text y={-360} textAnchor="middle" style={BB(56)} fill={C.gold}>SAFER</text><Note x={0} y={-220} s={1} sym="$" col={FX.usd} /></g>
          {Array.from({ length: 8 }, (_, k) => { const t = clamp01((f - q.rush) / 60 - k * 0.06); return <g key={k}><Mini x={lerp(120 + k * 70, 1260, t)} y={FL + 40 - (k % 2) * 30} s={2.6} c={MINI_C[k % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} bob={-Math.abs(Math.sin(f / 2 + k)) * 12} /><Note x={lerp(120 + k * 70, 1260, t)} y={FL - 140 - (k % 2) * 30} s={0.3} sym={t > 0.9 ? '$' : '?'} col={t > 0.9 ? FX.usd : '#D8D8D8'} /></g> })}
          <Tag x={960} y={150} t="WHEN TRUST BREAKS: A RUSH FOR SOMETHING SAFER" s={0.7} fill="#FFD0C8" o={on(f, q.breaks, 8)} />
          <Tag x={1520} y={420} t="OFTEN U.S. DOLLARS" s={0.6} fill="#B8F0A0" o={on(f, q.dollars, 8)} />
        </g>
      })()}
      {shot === 'dump' && (() => {
        // # Venezuela street: people throw bolívars into a pile like hot potatoes; a Bs price arrow drops off a cliff
        const drop = span(f, q.pushed, q.further + 20)
        return <g>
          <Grad id="ftd-sky" top="#FFB88A" bottom="#FFF0D8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B89A7A" />
          {Array.from({ length: 6 }, (_, k) => <Mini key={k} x={260 + k * 150} y={FL + 40} s={2.8} c={MINI_C[(k + 3) % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} bob={-Math.abs(Math.sin(f / 3 + k)) * 10} />)}
          {Array.from({ length: 10 }, (_, k) => { const t = ((f - q.s136) / 24 + k / 10) % 1; return <Note key={k} x={300 + (k % 6) * 150 + t * 80} y={FL - 160 - Math.sin(t * Math.PI) * 220} s={0.35} sym="Bs" col={FX.ves} r={t * 400} /> })}
          <g transform="translate(1500 300)"><path d={`M-200 0 H40 L${40 + 60} ${drop * 520}`} stroke={C.red} strokeWidth={16} fill="none" /><g transform={`translate(${40 + 60 * drop} ${drop * 520})`}><rect x={-80} y={-40} width={160} height={80} rx={12} fill={FX.ves} stroke={INK} strokeWidth={5} /><text y={16} textAnchor="middle" style={BB(40)} fill={INK}>Bs ↓</text></g></g>
          <Tag x={760} y={150} t="VENEZUELA: GET RID OF BOLÍVARS — FAST" s={0.7} fill={C.paper} o={on(f, q.rid, 8)} />
          <Tag x={1400} y={960} t="PUSHING THE PRICE DOWN EVEN FURTHER" s={0.55} fill="#FFD0C8" o={on(f, q.pushed, 8)} />
        </g>
      })()}
      <WGrade id="fxt4" tint="#FFB86A" tintO={0.04} vig={0.38} />
      <Flash f={f} at={q.s132 - 4} /><Flash f={f} at={q.s133 - 4} /><Flash f={f} at={q.s134} /><Flash f={f} at={q.s135 - 4} /><Flash f={f} at={q.s136 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ fx-peg (s137–s146)
const KG = {
  s137: 's137', places: 's137:places', further: 's137:further', market: 's137:market', decide: 's137:decide', promise: 's137:promise', fixed: 's137:fixed',
  s138: 's138', hong: 's138:hong', example: 's138:example',
  s139: 's139', since: 's139:since', eightythree: 's139:eightythree', linked: 's139:linked', dollar: 's139:dollar',
  s140: 's140', today: 's140:today', monetary: 's140:monetary', authority: 's140:authority', promises: 's140:promises', rate: 's140:rate', between: 's140:between', five: 's140:five', eight: 's140:eight', per: 's140:per',
  s141: 's141', keeps: 's141:keeps', step: 's141:step',
  s142: 's142', eight142: 's142:eight', authority142: 's142:authority', weak: 's142:weak', hits: 's142:hits', sells: 's142:sells', reserves: 's142:reserves', buys: 's142:buys', extra: 's142:extra', lifts: 's142:lifts',
  s143: 's143', hits143: 's143:hits', seven143: 's143:seven', strong: 's143:strong', opposite: 's143:opposite', sells143: 's143:sells', buys143: 's143:buys',
  s144: 's144', sixth: 's144:sixth', november: 's144:november', four: 's144:four', inside: 's144:inside', band: 's144:band',
  s145: 's145', works: 's145:works', holds: 's145:holds', enough: 's145:enough', back: 's145:back',
  s146: 's146', trust: 's146:trust', believe: 's146:believe', reserves146: 's146:reserves', really: 's146:really',
}
const Peg: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KG)
  const shot = cut(f, [[0, 'chain'], [q.s140 - 4, 'band'], [q.s144 - 4, 'today'], [q.s145 - 4, 'vault']] as [number, string][])
  const FL = 960
  // # the band gauge used in 'band' and 'today': 7.75 (top/strong) … 7.85 (bottom/weak)
  const Gauge = ({ v, x = 760 }: { v: number; x?: number }) => { const y = lerp(260, 820, (v - 7.75) / 0.1); return <g><rect x={x - 70} y={220} width={140} height={640} rx={20} fill="#FFFDF0" stroke={INK} strokeWidth={6} /><rect x={x - 70} y={260} width={140} height={560} fill="#B8F0A0" opacity={0.6} /><path d={`M${x - 100} 260 H${x + 100} M${x - 100} 820 H${x + 100}`} stroke={C.red} strokeWidth={8} /><text x={x - 120} y={272} textAnchor="end" style={BB(40)} fill={INK}>7.75</text><text x={x - 120} y={832} textAnchor="end" style={BB(40)} fill={INK}>7.85</text><g transform={`translate(${x} ${y})`}><circle r={44} fill={FX.hkd} stroke={INK} strokeWidth={6} /><text y={14} textAnchor="middle" style={BB(32)} fill={INK}>HK$</text></g></g> }
  return (
    <g>
      {shot === 'chain' && (() => {
        // # Hong Kong harbour skyline at dusk; a HK$ note is chained to a US$ note; SINCE 1983
        return <g>
          <Grad id="fpc-sky" top="#5A4A8A" bottom="#FFB88A" />
          {Array.from({ length: 14 }, (_, k) => <rect key={k} x={k * 140} y={500 - rr(k + 3) * 300} width={120} height={700} fill={['#2A2440', '#3A3460', '#1E1A30'][k % 3]} stroke={INK} strokeWidth={3} />)}
          {Array.from({ length: 40 }, (_, k) => <rect key={k} x={(k * 47) % 1900 + 20} y={520 - (k * 31) % 260} width={14} height={18} fill="#FFE08A" opacity={0.6 + 0.4 * Math.sin(f / 8 + k)} />)}
          <rect x={0} y={760} width={W} height={H - 760} fill="#2A4A7A" />
          <g opacity={on(f, q.hong, 8)}><Note x={680} y={420} s={1.2} sym="HK$" col={FX.hkd} /><Note x={1240} y={420} s={1.2} sym="$" col={FX.usd} />{Array.from({ length: 6 }, (_, k) => <ellipse key={k} cx={850 + k * 44} cy={420} rx={26} ry={16} fill="none" stroke="#C8C8D0" strokeWidth={8} opacity={on(f, q.linked + k * 2, 4)} />)}</g>
          <Tag x={960} y={110} t="SOME PLACES PROMISE A FIXED PRICE" s={0.8} fill={C.paper} o={on(f, q.promise, 8) * (1 - on(f, q.s139, 8))} />
          <Calendar x={220} y={200} top="SINCE" big="1983" c={C.red} s={0.7} />
          <Tag x={960} y={640} t="HONG KONG · LINKED TO THE U.S. DOLLAR" s={0.7} fill={C.paper} o={on(f, q.linked, 8)} />
        </g>
      })()}
      {shot === 'band' && (() => {
        // # the HKMA guard rail: a gauge 7.75–7.85; when the coin sinks to 7.85 a crane dumps US$ from reserves and scoops
        //   HK$ up (extra buyer lifts it); at 7.75 the reverse
        const ph = f < q.s142 ? 0 : f < q.s143 ? 1 : 2
        const v = ph === 0 ? 7.8 + Math.sin(f / 16) * 0.03 : ph === 1 ? lerp(7.8, 7.85, on(f, q.hits, 14)) - on(f, q.lifts, 20) * 0.04 : lerp(7.81, 7.75, on(f, q.s143 + 20, 14)) + on(f, q.buys143, 20) * 0.04
        return <g>
          <rect width={W} height={H} fill="#EEF2F8" />
          <Gauge v={v} />
          <g transform="translate(1400 600)"><rect x={-300} y={-260} width={600} height={520} rx={20} fill="#1E3448" stroke={INK} strokeWidth={6} /><text y={-200} textAnchor="middle" style={BB(40)} fill="#9AF0E0">MONETARY AUTHORITY</text>
            {ph === 1 && <g>{Array.from({ length: 4 }, (_, k) => <Note key={k} x={lerp(-120, -500, on(f, q.sells + k * 4, 16))} y={-40 + k * 30} s={0.45} sym="$" col={FX.usd} />)}{Array.from({ length: 4 }, (_, k) => <Note key={`h${k}`} x={lerp(-500, 120, on(f, q.buys + k * 4, 16))} y={80 + k * 20} s={0.45} sym="HK$" col={FX.hkd} />)}</g>}
            {ph === 2 && <g>{Array.from({ length: 4 }, (_, k) => <Note key={k} x={lerp(-120, -500, on(f, q.sells143 + k * 4, 16))} y={-40 + k * 30} s={0.45} sym="HK$" col={FX.hkd} />)}{Array.from({ length: 4 }, (_, k) => <Note key={`u${k}`} x={lerp(-500, 120, on(f, q.buys143 + k * 4, 16))} y={80 + k * 20} s={0.45} sym="$" col={FX.usd} />)}</g>}
          </g>
          <Board x={1400} y={110} w={760} h={110} c={C.navy}><text x={0} y={36} textAnchor="middle" style={BB(40)} fill={C.gold}>{['KEEPS IT BETWEEN 7.75 AND 7.85', 'TOO WEAK (7.85) → SELL US$, BUY HK$', 'TOO STRONG (7.75) → THE OPPOSITE'][ph]}</text></Board>
          {ph === 1 && <Tag x={1400} y={960} t="THAT EXTRA BUYER LIFTS THE PRICE" s={0.6} fill="#B8F0A0" o={on(f, q.extra, 8)} />}
        </g>
      })()}
      {shot === 'today' && (() => {
        // # Nov 6: the coin rests at 7.84 inside the green band, a check mark
        return <g>
          <rect width={W} height={H} fill="#EEF2F8" />
          <Gauge v={7.84} x={960} />
          <Calendar x={300} y={240} top="NOV 6" big="2026" c={C.red} s={0.75} />
          <g transform={`translate(1460 500) scale(${pop(f, q.inside)})`}><rect x={-240} y={-90} width={480} height={180} rx={20} fill="#B8F0A0" stroke={INK} strokeWidth={6} /><text y={-10} textAnchor="middle" style={BB(70)} fill={INK}>≈ 7.84</text><text y={60} textAnchor="middle" style={BB(36)} fill={INK}>INSIDE THE BAND ✓</text></g>
        </g>
      })()}
      {shot === 'vault' && (() => {
        // # the promise sign stands on a huge stack of US$ reserves in a glass vault; people peek in and nod; TRUST again
        const ph = f >= q.s146
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8A890" />
          <g transform="translate(960 960)"><rect x={-420} y={-560} width={840} height={560} fill="#BDE6FF" opacity={0.4} stroke={INK} strokeWidth={8} />{Array.from({ length: 30 }, (_, k) => <Note key={k} x={-300 + (k % 6) * 120} y={-60 - Math.floor(k / 6) * 70 * on(f, q.holds, 30)} s={0.45} sym="$" col={FX.usd} />)}<text y={-600} textAnchor="middle" style={BB(46)} fill={INK}>RESERVES · U.S. DOLLARS</text></g>
          <g transform="translate(960 220)"><rect x={-300} y={-60} width={600} height={120} rx={14} fill="#FFFDF0" stroke={INK} strokeWidth={6} /><text y={20} textAnchor="middle" style={BB(46)} fill={INK}>THE PROMISE: 7.75–7.85</text></g>
          {ph && ['bbSara', 'plDad'].map((w, k) => <Cast key={w} who={w} pose={act(f, [[q.s146, 'think', 'neutral'], [q.believe, 'thumbsUp', 'smiling']])} at={P(k ? 1640 : 280, FL + 80, 0.62)} f={f} flip={k === 1} seed={k + 2} />)}
          <Tag x={960} y={1010} t={ph ? 'EVEN A FIXED PRICE COMES DOWN TO TRUST' : 'WORKS BECAUSE THE DOLLARS ARE REALLY THERE'} s={0.7} fill={ph ? '#FFF0D8' : C.paper} o={on(f, ph ? q.trust : q.enough, 8)} />
        </g>
      })()}
      <WGrade id="fxk" tint="#FFB86A" tintO={0.04} vig={0.36} />
      <Flash f={f} at={q.s140 - 4} /><Flash f={f} at={q.s142} /><Flash f={f} at={q.s143} /><Flash f={f} at={q.s144 - 4} /><Flash f={f} at={q.s145 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ fx-end (s147–s161)
const KE = {
  s147: 's147', back: 's147:back', money: 's147:money', counter: 's147:counter', tokyo: 's147:tokyo',
  s148: 's148', handed: 's148:handed', hundred: 's148:hundred', got: 's148:got', sixteen: 's148:sixteen', yen: 's148:yen',
  s149: 's149', big: 's149:big', number: 's149:number', weak: 's149:weak', history: 's149:history', small: 's149:small', reset: 's149:reset',
  s150: 's150', seventyfive: 's150:seventyfive', pounds: 's150:pounds', london: 's150:london', better: 's150:better', bigger: 's150:bigger',
  s151: 's151', moves: 's151:moves', four: 's151:four', forces: 's151:forces',
  s152: 's152', trade: 's152:trade', world: 's152:world', wants: 's152:wants',
  s153: 's153', interest: 's153:interest', earn: 's153:earn',
  s154: 's154', inflation: 's154:inflation', rising: 's154:rising',
  s155: 's155', trust: 's155:trust', believe: 's155:believe', value: 's155:value',
  s156: 's156', last: 's156:last', fall: 's156:fall', force: 's156:force', two: 's156:two', gap: 's156:gap',
  s157: 's157', one: 's157:one', test: 's157:test', worth: 's157:worth', abroad: 's157:abroad', look: "s157:don't", units: 's157:units', buy: 's157:buy',
  s158: 's158', almost158: 's158:almost', sixteen158: 's158:sixteen', july: "s158:july's", burger: 's158:burger', thirtyone: 's158:thirtyone', macs: 's158:macs', japan: 's158:japan',
  s159: 's159', cents159: 's159:cents', same159: 's159:same', home: 's159:home', six: 's159:six', buys: 's159:buys', sixteen159: 's159:sixteen',
  s160: 's160', good: 's160:good', news: 's160:news', goes: 's160:goes', twice: 's160:twice', far: 's160:far',
  s161: 's161', price: 's161:price', tag: 's161:tag', real: 's161:real', value161: 's161:value',
}
const End: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KE)
  const shot = cut(f, [[0, 'counter'], [q.s149 - 4, 'units'], [q.s151 - 4, 'forces'], [q.s156 - 4, 'gap'], [q.s157 - 4, 'test'], [q.s160 - 4, 'win'], [q.s161 - 4, 'tag']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'counter' && (() => {
        // # callback: the same Tokyo counter, you hand $100 and the pink stack slides back, ¥15,800
        return <g>
          <rect width={W} height={H} fill="#EEF2F8" />
          <rect x={0} y={80} width={W} height={420} fill="#BDE6FF" stroke={INK} strokeWidth={4} />
          {Array.from({ length: 5 }, (_, k) => <g key={k} transform={`translate(${200 + k * 90} 150)`}><path d="M0 -30 V-10" stroke={INK} strokeWidth={3} /><ellipse cx={0} cy={20} rx={30} ry={40} fill={C.red} stroke={INK} strokeWidth={4} /></g>)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8C0B0" />
          <Counter x={1240} y={FL} rows={[['USD → JPY', '158.00'], ['USD → GBP', '0.75']]} />
          <Cast who="hero" pose={act(f, [[q.s147, 'walkA', 'smiling', 'walkB', 10], [q.handed, 'offer', 'smiling'], [q.got, 'receive', 'smiling']])} at={P(lerp(300, 760, span(f, q.back, q.handed)), FL + 80, 0.82)} f={f} />
          <Note x={lerp(860, 1180, on(f, q.handed, 14))} y={720} s={0.6} sym="$" col={FX.usd} amt="100" o={on(f, q.hundred, 6) * (1 - on(f, q.got, 8))} />
          {f > q.got && Array.from({ length: 8 }, (_, k) => <Note key={k} x={lerp(1180, 900, on(f, q.got + k * 2, 10))} y={730 - k * 10} s={0.55} sym="¥" col={FX.jpy} r={(k % 3) - 1} />)}
          <Tag x={760} y={300} t="BACK TO THAT MONEY COUNTER IN TOKYO" s={0.7} fill={C.paper} o={on(f, q.back, 8) * (1 - on(f, q.got, 8))} />
          <Board x={760} y={300} w={520} h={140} c="#0A1E2A" o={on(f, q.sixteen, 8)}><text x={0} y={46} textAnchor="middle" style={BB(90)} fill={C.gold}>≈ ¥16,000</text></Board>
        </g>
      })()}
      {shot === 'units' && (() => {
        // # the tall ¥ stack gets a label HISTORY · A SMALL UNIT NEVER RESET (the 1949 board ghosted behind); the short £ pile
        //   gets JUST A BIGGER UNIT (big £ coin)
        const gb = f >= q.s150
        return <g>
          <rect width={W} height={H} fill="#F4ECE0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#8A6A4A" />
          <rect x={300} y={720} width={1320} height={30} fill={C.wood} stroke={INK} strokeWidth={5} />
          <g opacity={0.25}><rect x={240} y={140} width={560} height={200} rx={14} fill="#FFFDF0" stroke={INK} strokeWidth={6} /><text x={520} y={270} textAnchor="middle" style={BB(90)} fill={C.red}>¥360 = $1</text></g>
          {Array.from({ length: 12 }, (_, k) => <Note key={k} x={560} y={690 - k * 16} s={0.7} sym="¥" col={FX.jpy} />)}
          <g transform={`translate(1340 ${690 - 30})`}><circle r={gb ? 90 * pop(f, q.bigger) + 40 : 60} fill={FX.gbp} stroke={INK} strokeWidth={6} /><text y={30} textAnchor="middle" style={BB(80)} fill={INK}>£</text></g>
          <Tag x={560} y={430} t="NOT WEAK — HISTORY: A SMALL UNIT NEVER RESET" s={0.55} fill={C.paper} o={on(f, q.history, 8)} />
          {gb && <Tag x={1340} y={430} t="£75: NOT BETTER — A BIGGER UNIT" s={0.6} fill="#FFF0D8" o={on(f, q.better, 8)} />}
        </g>
      })()}
      {shot === 'forces' && (() => {
        // # four big doors open in turn as the voice names them, each with its icon (ship / % dial / shrinking basket / handshake)
        const ats = [q.trade, q.interest, q.inflation, q.trust]
        const labels = [['TRADE', 'WHAT THE WORLD WANTS TO BUY'], ['INTEREST RATES', 'WHAT MONEY CAN EARN THERE'], ['INFLATION', 'HOW FAST PRICES RISE'], ['TRUST', 'WILL IT HOLD ITS VALUE?']]
        return <g>
          <rect width={W} height={H} fill="#2A2440" />
          {labels.map(([t, s], k) => { const o = on(f, ats[k], 10); return <g key={t} transform={`translate(${260 + k * 466} 560)`} opacity={0.3 + 0.7 * o}><rect x={-210} y={-380} width={420} height={760} rx={20} fill={['#E8C84A', '#5AA8E8', '#E85A5A', '#5AC88A'][k]} stroke={INK} strokeWidth={8} /><text y={-300} textAnchor="middle" style={BB(40)} fill={INK}>{k + 1}</text><text y={-230} textAnchor="middle" style={BB(t.length > 10 ? 40 : 52)} fill={INK}>{t}</text>
            <g transform={`translate(0 20) scale(${0.8 + 0.2 * pop(f, ats[k])})`}>
              {k === 0 && <g><path d="M-140 20 H140 L100 90 H-100 Z" fill="#3A3A44" stroke={INK} strokeWidth={5} />{[-80, 0, 80].map((x) => <rect key={x} x={x - 34} y={-50} width={68} height={70} fill={MINI_C[(x + 80) / 80]} stroke={INK} strokeWidth={4} />)}</g>}
              {k === 1 && <g><circle r={110} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><path d="M0 0 L0 -80" stroke={C.red} strokeWidth={10} transform={`rotate(${Math.sin(f / 12) * 60})`} /><text y={70} textAnchor="middle" style={BB(46)} fill={INK}>%</text></g>}
              {k === 2 && <g><path d="M-120 -40 H120 L100 100 H-100 Z" fill="#E8C84A" stroke={INK} strokeWidth={5} />{Array.from({ length: Math.max(1, 4 - Math.floor(((f - ats[2]) / 20) % 4)) }, (_, j) => <circle key={j} cx={-80 + j * 54} cy={-70} r={26} fill={['#E84A3A', '#5AC88A', '#F2C84A', '#F28A3A'][j]} stroke={INK} strokeWidth={4} />)}</g>}
              {k === 3 && <g><path d="M-140 20 Q-60 -60 0 0 Q60 -60 140 20" stroke={INK} strokeWidth={30} fill="none" strokeLinecap="round" /><circle cx={0} cy={0} r={40} fill={MINI_SKIN[1]} stroke={INK} strokeWidth={5} /></g>}
            </g>
            <text y={260} textAnchor="middle" style={BB(30)} fill={INK}>{s}</text></g> })}
          <Tag x={960} y={70} t="WHAT REALLY MOVES A CURRENCY: FOUR FORCES" s={0.75} fill={C.paper} o={on(f, q.moves, 8)} />
        </g>
      })()}
      {shot === 'gap' && (() => {
        // # the four doors shrink to a row; door 2 lights up and a falling ¥ coin slides down a ramp labelled RATE GAP
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          {['TRADE', 'INTEREST', 'INFLATION', 'TRUST'].map((t, k) => <g key={t} transform={`translate(${420 + k * 360} 200)`} opacity={k === 1 ? 1 : 0.35}><rect x={-150} y={-70} width={300} height={140} rx={16} fill={['#E8C84A', '#5AA8E8', '#E85A5A', '#5AC88A'][k]} stroke={k === 1 ? C.gold : INK} strokeWidth={k === 1 ? 14 : 6} /><text y={16} textAnchor="middle" style={BB(46)} fill={INK}>{t}</text></g>)}
          <path d="M300 460 L1620 900" stroke={C.wood2} strokeWidth={30} />
          <text x={960} y={620} textAnchor="middle" style={BB(56)} fill={INK} transform="rotate(18 960 620)">RATE GAP</text>
          <g transform={`translate(${lerp(360, 1540, span(f, q.s156, q.gap + 30))} ${lerp(400, 800, span(f, q.s156, q.gap + 30))}) rotate(${f * 6})`}><circle r={70} fill={FX.jpy} stroke={INK} strokeWidth={6} /><text y={26} textAnchor="middle" style={BB(80)} fill={INK}>¥</text></g>
          <Tag x={960} y={1000} t="THE YEN'S BIG FALL: MOSTLY FORCE 2" s={0.75} fill="#FFF0D8" o={on(f, q.force, 8)} />
        </g>
      })()}
      {shot === 'test' && (() => {
        // # the ONE TEST: a scale where units are crossed out and burgers stand in — ¥16,000 ÷ ¥500 = 31 burgers in Japan vs
        //   $100 ÷ $6.22 = 16 burgers at home; two burger rows build up live
        const jp = Math.round(31 * span(f, q.s158, q.thirtyone + 20))
        const us = Math.round(16 * span(f, q.s159, q.sixteen159 + 10))
        const rows = f >= q.s158
        return <g>
          <rect width={W} height={H} fill="#FFF4E8" />
          {!rows && <g><g transform={`translate(560 520) scale(${0.8 + 0.2 * pop(f, q.look)})`}><rect x={-300} y={-120} width={600} height={240} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><text y={20} textAnchor="middle" style={BB(56)} fill={C.grey}>HOW MANY UNITS?</text><path d="M-280 -100 L280 100" stroke={C.red} strokeWidth={14} opacity={on(f, q.units, 8)} /></g><g transform={`translate(1360 520) scale(${0.8 + 0.2 * pop(f, q.buy)})`} opacity={0.4 + 0.6 * on(f, q.buy, 8)}><rect x={-300} y={-120} width={600} height={240} rx={20} fill="#B8F0A0" stroke={INK} strokeWidth={6} /><text y={20} textAnchor="middle" style={BB(56)} fill={INK}>WHAT DO THEY BUY?</text></g><Tag x={960} y={150} t="THE ONE TEST: WHAT YOUR MONEY IS REALLY WORTH ABROAD" s={0.6} fill={C.paper} o={on(f, q.test, 8)} /></g>}
          {rows && <g>
            <g transform="translate(0 320)"><rect x={60} y={-140} width={1800} height={280} rx={20} fill={FX.jpy} opacity={0.4} stroke={INK} strokeWidth={5} /><text x={100} y={-90} style={BB(40)} fill={INK}>JAPAN · ¥16,000 ÷ ¥500</text>{Array.from({ length: jp }, (_, k) => <MiniBurger key={k} x={140 + (k % 16) * 104} y={-10 + Math.floor(k / 16) * 80} s={0.9} />)}<text x={1820} y={-90} textAnchor="end" style={BB(56)} fill={INK}>≈ {jp}</text></g>
            <g transform="translate(0 760)" opacity={on(f, q.s159, 8)}><rect x={60} y={-140} width={1800} height={280} rx={20} fill={FX.usd} opacity={0.4} stroke={INK} strokeWidth={5} /><text x={100} y={-90} style={BB(40)} fill={INK}>BACK HOME · $100 ÷ $6.22</text>{Array.from({ length: us }, (_, k) => <MiniBurger key={k} x={140 + (k % 16) * 104} y={-10} s={0.9} />)}<text x={1820} y={-90} textAnchor="end" style={BB(56)} fill={INK}>≈ {us}</text></g>
            <Tag x={960} y={70} t="AT JULY'S PRICE OF ¥500 A BURGER" s={0.65} fill={C.paper} o={on(f, q.july, 8)} />
          </g>}
        </g>
      })()}
      {shot === 'win' && (() => {
        // # you in Tokyo at night with a tray piled with burgers, grinning: ALMOST TWICE AS FAR
        return <g>
          <Grad id="fwn-sky" top="#2A1E4A" bottom="#8A4A8A" />
          {Array.from({ length: 12 }, (_, k) => <rect key={k} x={k * 170} y={360 - rr(k + 7) * 200} width={150} height={700} fill="#1E1A30" stroke={INK} strokeWidth={3} />)}
          {Array.from({ length: 10 }, (_, k) => <g key={k} transform={`translate(${120 + k * 190} 300)`}><rect x={-30} y={-80} width={60} height={160} rx={8} fill={MINI_C[k % 8]} opacity={0.8 + 0.2 * Math.sin(f / 6 + k)} /></g>)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#3A3448" />
          <Cast who="hero" pose={act(f, [[q.s160, 'carry', 'smiling'], [q.good, 'celebrate', 'smiling'], [q.twice, 'thumbsUp', 'smiling']])} at={P(760, FL + 80, 0.85)} f={f} />
          {Array.from({ length: 8 }, (_, k) => <MiniBurger key={k} x={1200 + (k % 4) * 100} y={720 - Math.floor(k / 4) * 70} s={1.1} o={on(f, q.goes + k * 2, 6)} />)}
          <Sparkle x={1350} y={560} s={1.2} o={0.6 + 0.4 * Math.sin(f / 5)} />
          <Tag x={960} y={150} t="WEAK YEN = GOOD NEWS FOR YOU IN JAPAN" s={0.75} fill="#B8F0A0" o={on(f, q.good, 8)} />
          <Tag x={1350} y={900} t="$100 GOES ALMOST TWICE AS FAR" s={0.65} fill={C.paper} o={on(f, q.twice, 8)} />
        </g>
      })()}
      {shot === 'tag' && (() => {
        // # a swinging price tag reading ¥15,800 flips over: the back shows a basket of things → REAL VALUE
        const flip = on(f, q.real, 16)
        return <g>
          <rect width={W} height={H} fill="#FFF6EC" />
          <path d="M960 80 V260" stroke={INK} strokeWidth={6} />
          <g transform={`translate(960 520) rotate(${Math.sin(f / 16) * 4}) scale(${Math.abs(1 - 2 * flip)} 1)`}><path d="M-420 -240 H420 V240 H-420 Z" fill={flip < 0.5 ? '#FFE08A' : '#B8F0A0'} stroke={INK} strokeWidth={8} /><circle cy={-190} r={24} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
            {flip < 0.5 ? <g><text y={-60} textAnchor="middle" style={BB(46)} fill={INK}>A CURRENCY'S NUMBER</text><text y={80} textAnchor="middle" style={BB(150)} fill={INK}>¥15,800</text><text y={170} textAnchor="middle" style={BB(40)} fill={C.grey}>JUST A PRICE TAG</text></g>
              : <g>{Array.from({ length: 6 }, (_, k) => <MiniBurger key={k} x={-250 + k * 100} y={-40} s={1} />)}<text y={110} textAnchor="middle" style={BB(70)} fill={INK}>WHAT IT BUYS</text><text y={190} textAnchor="middle" style={BB(50)} fill={C.green2}>= ITS REAL VALUE</text></g>}
          </g>
          {flip > 0.9 && <Confetti f={f} at={q.real} />}
        </g>
      })()}
      <WGrade id="fxe" tint="#FFB86A" tintO={0.05} vig={0.34} />
      <Flash f={f} at={q.s149 - 4} /><Flash f={f} at={q.s151 - 4} /><Flash f={f} at={q.s156 - 4} /><Flash f={f} at={q.s157 - 4} /><Flash f={f} at={q.s158} /><Flash f={f} at={q.s160 - 4} /><Flash f={f} at={q.s161 - 4} />
    </g>
  )
}

export const FXX_D = [
  makePiece('fxr-trust', 'Alive redraw, s131–s136: FORCE 4 · TRUST — a green TRUST slab rises under three pillars TRADE / INTEREST / INFLATION holding a ¥ coin; a ¥ note slid from TODAY to TOMORROW on a green betting table as a clock spins, HOLDING A CURRENCY IS A BET; a mum and a shopkeeper carry savings to a vault between CENTRAL BANK ✓ KEEPS PRICES STEADY and GOVERNMENT ✓ PAYS DEBTS · FOLLOWS RULES, then a world queue walks in, STRONG TRUST → THE WORLD HAPPILY HOLDS IT; a red crack and a crowd running to a SAFER booth with a $ note, OFTEN U.S. DOLLARS; a Venezuelan street tossing Bs notes like hot potatoes as a Bs ↓ arrow falls off a cliff', {
    mood: 'light', Component: Trust, beats: Object.values(KT), sfx: [['s135:breaks', 'tick', 0.05]] }),
  makePiece('fxr-peg', 'Alive redraw, s137–s146: a dusk Hong Kong harbour skyline with lit windows, a HK$ note chained to a $ note, SINCE 1983, HONG KONG · LINKED TO THE U.S. DOLLAR; a band gauge 7.75–7.85 with a HK$ bead beside the MONETARY AUTHORITY booth — the bead sinks to 7.85 and US$ fly out while HK$ fly in (TOO WEAK → SELL US$, BUY HK$, THAT EXTRA BUYER LIFTS THE PRICE), then the opposite at 7.75; NOV 6 2026 the bead at ≈ 7.84 INSIDE THE BAND ✓; a glass vault stacked with RESERVES · U.S. DOLLARS under THE PROMISE: 7.75–7.85 while two people give a thumbs-up, EVEN A FIXED PRICE COMES DOWN TO TRUST', {
    mood: 'light', Component: Peg, beats: Object.values(KG), sfx: [['s144:inside', 'pop', 0.05]] }),
  makePiece('fxr-end', 'Alive redraw, s147–s161: back at the Tokyo lantern counter you hand over $100 and get ≈ ¥16,000; the tall ¥ stack (a ghost ¥360 = $1 board behind) labelled NOT WEAK — HISTORY: A SMALL UNIT NEVER RESET and a swelling £ coin, £75: NOT BETTER — A BIGGER UNIT; four coloured doors light one by one — 1 TRADE (a cargo ship), 2 INTEREST RATES (a % dial), 3 INFLATION (an emptying basket), 4 TRUST (a handshake); a ¥ coin rolls down a RATE GAP ramp, THE YEN\'S BIG FALL: MOSTLY FORCE 2; HOW MANY UNITS? struck out vs WHAT DO THEY BUY?, then burger rows build live — JAPAN · ¥16,000 ÷ ¥500 ≈ 31 vs BACK HOME · $100 ÷ $6.22 ≈ 16; you cheering on a neon Tokyo night street with a tray of burgers, $100 GOES ALMOST TWICE AS FAR; a swinging ¥15,800 JUST A PRICE TAG tag flips to a row of burgers, WHAT IT BUYS = ITS REAL VALUE, confetti', {
    mood: 'light', Component: End, beats: Object.values(KE), sfx: [['s158:thirtyone', 'pop', 0.05], ['s161:real', 'pop', 0.05]] }),
]
