// ---------------------------------------------------------------- s8–s13: the risk — partners are on the hook.
// A) a brown dusk with an amber spotlight: a crate marked THE BUSINESS with an OWES $ tag; a lender in a long coat walks
//    in, finds it empty, and turns to one partner; a dotted line runs to the partner's own things, which pop up on each word:
//    a house, a car, a piggy bank. B) the warm workshop: a COMPUTER SHOP sends an ORDER sheet flying to Jobs; he gets a
//    mustard money bag LOAN $15,000 and a box of PARTS. Then the shop's window goes dark and a pile of red UNPAID BILLS
//    grows on its step. C) three dominoes fall one into the next: SHOP DOESN'T PAY → APPLE CAN'T PAY $15,000 → LENDERS →
//    PARTNERS. D) the three partners: Jobs and Wozniak turn out empty pockets (LITTLE TO TAKE); Wayne stands with a house,
//    a car and a piggy bank behind him — AGE 41 — MOST TO LOSE.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person, type Beat } from '../aimoney/common'
import { Shop, Dusk, Vig, Headline, Tag, House, Car, Piggy, ShopFront, Coin, Cross, Glint, win, flyTo, CX, FLOOR, WHITE, MUSTARD, MUSTARD2, RUST, TEAL, INK, CREAM, WALNUT, WALNUT2, RED, AMBER, TXT } from './kit'

// # a domino (bottom-left pivot) that tips over by `fall` 0..1
const Domino: React.FC<{ x: number; y: number; fall: number; t: string; sub?: string; col: string; o?: number }> = ({ x, y, fall, t, sub, col, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${lerp(0, 72, fall * fall)} 110 0)`} opacity={o}>
    <rect x={-10} y={-470} width={130} height={470} rx={14} fill="rgba(0,0,0,0.35)" transform="translate(8 6)" />
    <rect x={-10} y={-470} width={130} height={470} rx={14} fill={col} stroke={CREAM} strokeWidth={5} />
    <text transform="translate(68 -235) rotate(-90)" textAnchor="middle" y={14} fill={CREAM} style={TXT(44, 3)}>{t}</text>
    {sub && <text transform="translate(100 -235) rotate(-90)" textAnchor="middle" y={14} fill="#FFE7B0" style={TXT(36, 2)}>{sub}</text>}
  </g>
)

const Risk: React.FC<PieceProps> = ({ f, c }) => {
  const s8 = c('s8'), business = c('s8:business'), pay = c('s8:pay'), owes = c('s8:owes'), people = c('s8:people'), come = c('s8:come'), after = c('s8:after'), own = c('s8:own'), things = c('s8:things'), house = c('s8:house'), car = c('s8:car'), savings = c('s8:savings')
  const debt = c('s9:debt'), fast = c('s9:fast'), shop = c('s9:shop'), ordered = c('s9:ordered'), computers = c('s9:computers'), borrowed = c('s9:borrowed'), k15 = c('s9:15000'), parts = c('s9:parts')
  const problem = c('s10:problem'), reputation = c('s10:reputation'), paying = c('s10:paying'), bills = c('s10:bills')
  const picture = c('s11:picture'), doesnt = c("s11:doesn't"), step = c('s11:step'), apple = c('s11:apple'), back = c('s11:back'), k15b = c('s11:15000'), lenders = c('s11:lenders'), partners = c('s11:partners')
  const jobs = c('s12:jobs'), young = c('s12:young'), little = c('s12:little'), take = c('s12:take')
  const wayne = c('s13:wayne'), n41 = c('s13:41'), house13 = c('s13:house'), car13 = c('s13:car'), bank = c('s13:bank'), most = c('s13:most'), lose = c('s13:lose')

  const A = win(f, s8 - 2, debt - 4), B = win(f, debt - 4, picture - 2), Cc = win(f, picture - 2, jobs - 4), D = on(f, jobs - 4, 8)
  const lx = lerp(-150, 300, on(f, people - 6, 30))
  const lender: Beat[] = [[s8 - 2, 'walkA', 'angry', 'walkB', 10], [people + 24, 'point', 'angry'], [things, 'hold', 'angry']]
  const partner: Beat[] = [[s8 - 2, 'idle', 'neutral'], [come, 'nervous', 'worried'], [savings, 'despair', 'worried']]
  const jobsB: Beat[] = [[debt - 4, 'idle', 'smiling'], [ordered + 14, 'receive', 'smiling'], [borrowed, 'carry', 'smiling'], [problem, 'scratchHead', 'worried']]
  const [ox, oy, ot] = flyTo(f, ordered - 4, [260, FLOOR - 300], [700, FLOOR - 440], 20, 120)
  const dark = on(f, reputation, 12)
  const fall = (a: number) => on(f, a, 12)
  const emptyP: Beat[] = [[jobs - 4, 'idle', 'neutral'], [little, 'emptyPockets', 'smiling']]
  const wayneB: Beat[] = [[jobs - 4, 'idle', 'neutral'], [n41, 'present', 'neutral'], [most, 'nervous', 'worried']]
  return (
    <g>
      <Dusk f={f} id="rw-risk" spot={CX} />
      {(B > 0.001 || D > 0.001) && <g opacity={Math.max(B, D)}><Shop f={f} id="rw-risk2" /></g>}
      {/* # A) creditors can come after each partner's own things */}
      {A > 0.001 && <g opacity={A}>
        <g transform={`translate(560 ${FLOOR}) scale(${pop(f, business - 6)})`} opacity={on(f, business - 6, 6)}>
          <ellipse cx={0} cy={6} rx={150} ry={16} fill="rgba(0,0,0,0.4)" />
          <rect x={-130} y={-200} width={260} height={200} rx={10} fill={WALNUT} stroke={WALNUT2} strokeWidth={6} />
          <path d="M-130 -200 L130 0 M130 -200 L-130 0" stroke={WALNUT2} strokeWidth={6} />
          <rect x={-120} y={-150} width={240} height={60} rx={8} fill={CREAM} /><text y={-106} textAnchor="middle" fill={INK} style={TXT(42, 3)}>THE BUSINESS</text>
        </g>
        <g opacity={on(f, owes - 4, 6) * (1 - on(f, own, 8))}><Tag x={560} y={940} t={f >= pay ? "CAN'T PAY" : 'OWES $'} col={RED} size={50} s={pop(f, owes - 4)} /></g>
        <Person f={f} who="investor" beats={lender} x={lx} y={FLOOR} s={0.72} o={on(f, people - 6, 6)} />
        <g opacity={on(f, people, 6) * (1 - on(f, own, 6))}><Tag x={lx} y={760} t="LENDER" col={WALNUT} size={40} /></g>
        <g opacity={on(f, after - 6, 8)}>
          <Person f={f} who="owner" beats={partner} x={820} y={FLOOR} s={0.66} />
          <Tag x={820} y={760} t="PARTNER" col={MUSTARD} tc={INK} size={40} s={pop(f, after - 6)} />
        </g>
        <g opacity={on(f, own, 6)}>
          <path d={`M${lx + 60} 900 Q560 600 820 830`} fill="none" stroke={AMBER} strokeWidth={6} strokeDasharray="4 16" strokeLinecap="round" />
          <rect x={170} y={620} width={760} height={18} rx={6} fill={WALNUT} /><rect x={200} y={638} width={14} height={60} fill={WALNUT2} /><rect x={886} y={638} width={14} height={60} fill={WALNUT2} />
          <House x={300} y={620} s={0.7 * pop(f, house)} o={on(f, house, 6)} />
          <Car x={560} y={560} s={0.7 * pop(f, car)} o={on(f, car, 6)} />
          <Piggy x={800} y={560} s={0.7 * pop(f, savings)} o={on(f, savings, 6)} />
        </g>
        <Glint f={f} at={s8} x={560} y={FLOOR - 220} col={AMBER} />
      </g>}
      {/* # B) the shop order, the $15,000 loan — and a shop that doesn't pay its bills */}
      {B > 0.001 && <g opacity={B}>
        <ShopFront x={260} y={FLOOR} s={0.9 * pop(f, shop - 4)} o={on(f, shop - 6, 6)} dark={dark} />
        {f >= ordered - 4 && ot < 1 && <g transform={`translate(${ox} ${oy}) rotate(${(f - ordered) * 6})`}><rect x={-60} y={-76} width={120} height={152} rx={8} fill={CREAM} stroke={WALNUT} strokeWidth={4} /><text y={-40} textAnchor="middle" fill={INK} style={TXT(32, 2)}>ORDER</text></g>}
        <g opacity={on(f, ordered + 16, 6) * (1 - on(f, borrowed, 6))}><Tag x={700} y={620} t="ORDER: COMPUTERS" col={TEAL} size={44} s={pop(f, ordered + 16)} /></g>
        <Person f={f} who="hero" beats={jobsB} x={720} y={FLOOR} s={0.78} o={on(f, debt - 4, 6)} />
        <g opacity={on(f, k15 - 2, 6)} transform={`translate(860 ${FLOOR - 150}) scale(${pop(f, k15 - 2)})`}>
          <path d="M-70 0 Q-90 -100 -30 -130 L30 -130 Q90 -100 70 0 Z" fill={MUSTARD} stroke={MUSTARD2} strokeWidth={5} />
          <path d="M-30 -130 L-44 -160 L44 -160 L30 -130 Z" fill={MUSTARD2} />
          <text y={-46} textAnchor="middle" fill={INK} style={TXT(54)}>$</text>
        </g>
        <g opacity={on(f, k15, 6) * (1 - on(f, problem, 6))}><Tag x={720} y={620} t="LOAN: $15,000" col={MUSTARD} tc={INK} size={52} s={pop(f, k15)} /></g>
        <g opacity={on(f, parts - 4, 6)} transform={`translate(560 ${FLOOR}) scale(${pop(f, parts - 4)})`}>
          <rect x={-70} y={-110} width={140} height={110} rx={8} fill="#C99A5B" stroke={WALNUT} strokeWidth={4} /><text y={-44} textAnchor="middle" fill={INK} style={TXT(40, 3)}>PARTS</text>
        </g>
        {/* # unpaid bills pile on the shop step */}
        {Array.from({ length: 7 }, (_, k) => <g key={k} opacity={on(f, paying - 10 + k * 4, 5)} transform={`translate(${200 + (k % 3) * 50} ${FLOOR - 30 - k * 22}) rotate(${(k % 2 ? 1 : -1) * (6 + k * 2)})`}>
          <rect x={-60} y={-24} width={120} height={48} rx={4} fill={CREAM} stroke={RED} strokeWidth={4} /><text y={10} textAnchor="middle" fill={RED} style={TXT(26, 2)}>UNPAID</text>
        </g>)}
        <g opacity={on(f, bills, 6)}><Tag x={260} y={760} t="BAD AT PAYING BILLS" col={RED} size={44} s={pop(f, bills)} /></g>
        <Glint f={f} at={fast} x={760} y={500} col={MUSTARD} />
        <Glint f={f} at={computers} x={260} y={FLOOR - 300} col={TEAL} />
      </g>}
      {/* # C) step by step: three dominoes */}
      {Cc > 0.001 && <g opacity={Cc}>
        <Domino x={110} y={FLOOR} fall={fall(apple - 6)} t="SHOP" sub="DOESN'T PAY" col={TEAL} o={on(f, doesnt - 6, 6)} />
        <Domino x={400} y={FLOOR} fall={fall(lenders - 6)} t="APPLE" sub="CAN'T PAY $15K" col={RUST} o={on(f, apple - 8, 6)} />
        <Domino x={690} y={FLOOR} fall={fall(partners + 4)} t="LENDERS" sub="→ PARTNERS" col={WALNUT} o={on(f, lenders - 8, 6)} />
        <g opacity={on(f, k15b, 6)}><Coin x={470} y={560} s={1.1 * pop(f, k15b)} t="$15K" /><g opacity={on(f, back, 6)}><Cross x={470} y={560} s={0.6} /></g></g>
        <Glint f={f} at={picture} x={300} y={520} col={AMBER} />
        <g opacity={on(f, step, 6) * (1 - on(f, doesnt + 10, 6))}><Tag x={CX} y={560} t="1 → 2 → 3" col={WALNUT} size={64} s={pop(f, step)} /></g>
        <Glint f={f} at={partners} x={820} y={700} col={AMBER} />
      </g>}
      {/* # D) who had something to lose */}
      {D > 0.001 && <g opacity={D}>
        <Person f={f} who="hero" beats={emptyP} x={160} y={FLOOR} s={0.66} />
        <Person f={f} who="buyer" beats={emptyP} x={360} y={FLOOR} s={0.66} />
        <g opacity={on(f, young, 6) * (1 - on(f, wayne, 8))}><Tag x={260} y={720} t="YOUNG" col={TEAL} size={44} s={pop(f, young)} /></g>
        <g opacity={on(f, little, 6)}><Tag x={260} y={810} t="LITTLE TO TAKE" col={WALNUT} size={40} s={pop(f, little)} /></g>
        <g opacity={on(f, wayne - 4, 6)}>
          <House x={760} y={760} s={0.62 * pop(f, house13)} o={on(f, house13, 6)} />
          <Car x={600} y={1000} s={0.55 * pop(f, car13)} o={on(f, car13, 6)} />
          <Piggy x={900} y={1000} s={0.5 * pop(f, bank)} o={on(f, bank, 6)} />
          <Person f={f} who="owner" beats={wayneB} x={760} y={FLOOR} s={0.72} />
          <g opacity={on(f, n41, 6) * (1 - on(f, most, 6))}><Tag x={760} y={480} t="AGE 41" col={MUSTARD} tc={INK} size={52} s={pop(f, n41)} /></g>
          <g opacity={on(f, most, 6)}><Tag x={720} y={480} t="MOST TO LOSE" col={RED} size={56} s={pop(f, most)} /></g>
        </g>
        <Glint f={f} at={take} x={260} y={1000} col={WHITE} />
        <Glint f={f} at={lose} x={760} y={600} col={RED} />
      </g>}
      <Vig id="rw-risk" k={0.28} />
      <Headline f={f} ink={Cc > 0.5 || A > 0.5 ? CREAM : INK} lines={[[s8, 'PARTNERS ARE ON THE HOOK', CREAM, 88], [debt, 'DEBT WAS COMING', INK, 110], [problem, 'THE PROBLEM?', RED, 116], [picture, 'STEP BY STEP', CREAM, 116], [jobs, 'WHO HAD MORE TO LOSE?', INK, 96]]} />
    </g>
  )
}

export const RW_RISK = makePiece('rw-risk', 'The risk: a brown dusk with an amber spotlight, a walnut crate THE BUSINESS with a red OWES $ / CAN\'T PAY tag, a lender in a long coat walks in and points, a worried PARTNER on the right, and a dotted amber line to his own things popping up — a house, a teal car, a pink piggy bank; then the warm workshop: a teal COMPUTER SHOP sends an ORDER sheet flying to Jobs, a mustard money bag LOAN $15,000 and a box of PARTS, then the shop window dims and red UNPAID bills pile on its step (BAD AT PAYING BILLS); three dominoes in the dusk fall one into the next, SHOP DOESN\'T PAY, APPLE CAN\'T PAY $15K, LENDERS → PARTNERS, with a crossed $15K coin; last Jobs and Wozniak turn out empty pockets (YOUNG, LITTLE TO TAKE) while Wayne stands before a house, a car and a piggy bank (AGE 41, MOST TO LOSE).', {
  canvas: 'tall', mood: 'dark', Component: Risk,
  beats: ["s8", "s8:business", "s8:pay", "s8:owes", "s8:people", "s8:come", "s8:after", "s8:own", "s8:things", "s8:house", "s8:car", "s8:savings", "s9:debt", "s9:fast", "s9:shop", "s9:ordered", "s9:computers", "s9:borrowed", "s9:15000", "s9:parts", "s10:problem", "s10:reputation", "s10:paying", "s10:bills", "s11:picture", "s11:doesn't", "s11:step", "s11:apple", "s11:back", "s11:15000", "s11:lenders", "s11:partners", "s12:jobs", "s12:young", "s12:little", "s12:take", "s13:wayne", "s13:41", "s13:house", "s13:car", "s13:bank", "s13:most", "s13:lose"],
  sfx: [['s8:house', 'pop', 0.2], ['s8:car', 'pop', 0.2], ['s8:savings', 'pop', 0.2], ['s9:15000', 'coin', 0.25], ['s11:apple', 'thud', 0.2], ['s11:lenders', 'thud', 0.2], ['s11:partners', 'thud', 0.25], ['s13:most', 'pop', 0.25]] })
