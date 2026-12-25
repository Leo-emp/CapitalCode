// ---------------------------------------------------------------- s99–s114: where the money goes, and the scary headline
// A) s99–s105 one long paper bar = $100 IN (2026, first nine months); under it the OUT bar is built from three parts, each
//             cut in on its number: COMPUTER POWER $57 (with a rack), PEOPLE $15 (little staff), EVERYTHING ELSE $32 (a shop
//             sign); it pokes past the $100 line by a red $4 on "four" → $104 OUT; LOSING $4 IN EVERY $100.
// B) s106     2023: the same two bars at a new scale: IN $100 shrinks to a stub, OUT grows to $1,440 across the frame.
// C) s107–s109 a newspaper slams down: LOSS: $104 BILLION; on "paper" it turns into a paper stack; a door with coins
//             walking out gets a cross on "walked out the door".
// D) s110–s112 a loan paper (LOAN → SHARES LATER); as the company pie swells ("worth more"), the future share papers swell
//             too; an ACCOUNTING RULES stamp lands COUNTED AS A COST: ≈$94B on "cost"/"ninety-four".
// E) s113–s114 a small red bar FROM RUNNING THE BUSINESS ≈$1.3B; then an empty boss chair with a question on "decides".
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { Mini } from '../../rig/Mini'
import { BB, Cal, Coin, Cross, Cut, Day, Defs, G, Grain, IN, K, Mark, Night, Pie, Rack, Room, Share, Tag, cues, easeInOut, fadeIn, lerp, on, pop, scene, span, clamp01 } from './kit'

const M = {
  follow99: 's99:follow', hundred99: 's99:hundred', door99: 's99:door',
  first100: 's100:first', nine100: 's100:nine', t26: 's100:twentysix',
  hundred101: 's101:hundred', fiftyseven101: 's101:fiftyseven', computer101: 's101:computer',
  fifteen102: 's102:fifteen', people102: 's102:people',
  thirtytwo103: 's103:thirtytwo', everything103: 's103:everything', sales103: 's103:sales', marketing103: 's103:marketing', partners103: 's103:partners', offices103: 's103:offices',
  add104: 's104:add', four104: 's104:four', spent104: 's104:spent', earned104: 's104:earned',
  losing105: 's105:losing', four105: 's105:four', hundred105: 's105:hundred',
  compare106: 's106:compare', t23: 's106:twentythree', thousand106: 's106:thousand', forty106: 's106:forty', earned106: 's106:earned',
  scarier107: 's107:scarier', headline107: 's107:headline', loss107: 's107:loss', four107: 's107:four', billion107: 's107:billion',
  real108: 's108:real', paper108: 's108:paper', most108: 's108:most', walked108: 's108:walked', door108: 's108:door',
  happened109: 's109:happened',
  borrowed110: 's110:borrowed', loans110: 's110:loans', turn110: 's110:turn', shares110: 's110:shares', later110: 's110:later',
  worth111: 's111:worth', future111: 's111:future', shares111: 's111:shares', more111: 's111:more#2',
  accounting112: 's112:accounting', rules112: 's112:rules', cost112: 's112:cost', ninetyfour112: 's112:ninetyfour',
  gap113: 's113:gap', running113: 's113:running', smaller113: 's113:smaller', three113: 's113:three',
  decides114: 's114:decides', spent114: 's114:spent',
}
const EXTRA: string[] = ["s106:one#2","s107:months","s114:who"]

// # a horizontal paper bar with an optional label inside
const Bar: React.FC<{ x: number; y: number; w: number; h?: number; color: string; label?: string; o?: number; lc?: string; ls?: number }> = ({ x, y, w, h = 120, color, label, o = 1, lc = '#fff', ls = 46 }) => o <= 0.01 || w < 1 ? null : (
  <g opacity={o}><Cut d={6}><rect x={x} y={y} width={w} height={h} rx={14} fill={color} /></Cut>{label && w > 120 && <text x={x + w / 2} y={y + h / 2 + ls * 0.34} textAnchor="middle" fill={lc} style={BB(ls)}>{label}</text>}</g>
)

const Spend: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, M)
  const AB = c('s106') - 4, BC = c('s107') - 4, CD = c('s110') - 4, DE = c('s113') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = scene(f, CD, DE), Es = fadeIn(f, DE)
  const U = 13, X0 = 250 // # 13 px per dollar: $100 = 1300 px
  const g57 = easeInOut(span(f, t.fiftyseven101 - 2, t.fiftyseven101 + 14)), g15 = easeInOut(span(f, t.fifteen102 - 2, t.fifteen102 + 12)), g32 = easeInOut(span(f, t.thirtytwo103 - 2, t.thirtytwo103 + 14))
  // # 2023 rescale: 1 px per dollar
  const re = easeInOut(span(f, t.t23 - 4, t.forty106 + 10))
  const swell = easeInOut(span(f, t.worth111 - 6, t.more111 + 10))
  return (
    <g>
      <Defs />
      {/* ---------------- A) $100 in, $104 out ---------------- */}
      {A > 0 && <g opacity={A}>
        <Room wall="#F2E7D2" window={false} />
        <Cal x={1700} y={300} s={0.7} top="JAN–SEP" big="2026" o={on(f, t.first100 - 4, 8)} />
        <Bar x={X0} y={330} w={100 * U * on(f, t.hundred99 - 4, 14)} color={K.sage} label="$100 IN" ls={60} />
        <rect x={X0 + 100 * U - 3} y={300} width={6} height={560} fill={K.ink} opacity={on(f, t.hundred101 - 4, 8) * 0.6} />
        <Bar x={X0} y={560} w={57 * U * g57} color={K.navyL} label="COMPUTER POWER $57" />
        <Bar x={X0 + 57 * U} y={560} w={15 * U * g15} color={K.terra} label="PEOPLE $15" ls={34} />
        <Bar x={X0 + 72 * U} y={560} w={32 * U * g32} color={K.plum} label="EVERYTHING ELSE $32" ls={34} />
        <Rack x={X0 + 28 * U} y={830} s={0.32} f={f} o={on(f, t.computer101 - 2, 8)} />
        <g opacity={on(f, t.people102 - 2, 8)}>{[0, 1, 2].map((k) => <Mini key={k} look={['zoe', 'max', 'worker'][k]} x={X0 + 60 * U + k * 50} y={850} scale={0.5} frame={f} seed={k + 220} />)}</g>
        <g opacity={on(f, t.sales103 - 2, 8)} transform={`translate(${X0 + 88 * U} 760)`}><path d="M-40 -20 L30 -50 L30 50 L-40 20 Z" fill={K.plum} /><rect x={-70} y={-24} width={34} height={48} rx={8} fill={K.plum} /></g>
        <g opacity={on(f, t.four104 - 2, 8)}><rect x={X0 + 100 * U} y={556} width={4 * U + 4} height={128} rx={10} fill="none" stroke={K.red} strokeWidth={8} /><Tag x={X0 + 102 * U} y={740} text="+$4" size={46} bg={K.red} /></g>
        <Tag x={X0 + 104 * U + 130} y={620} text="$104 OUT" size={56} bg={K.ink} o={on(f, t.spent104 - 2, 8)} />
        <Tag x={X0 + 50 * U} y={950} text="LOSING ABOUT $4 IN EVERY $100" size={48} bg={K.red} o={on(f, t.losing105 - 2, 8)} />
      </g>}

      {/* ---------------- B) 2023: $1,440 out for every $100 in ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <Room wall="#F2E7D2" window={false} />
        <Cal x={1700} y={300} s={0.7} top="THE YEAR" big="2023" o={on(f, t.t23 - 4, 8)} />
        <Bar x={160} y={400} w={lerp(1300, 100, re)} color={K.sage} label="$100 IN" ls={44} />
        <Bar x={160} y={620} w={lerp(1352, 1440, re) * lerp(1, 1.12, re)} color={K.red} label={re > 0.5 ? 'ABOUT $1,440 OUT' : '$104 OUT'} ls={60} />
      </g>}

      {/* ---------------- C) the scary headline, mostly on paper ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <Night f={f} />
        <g transform={`translate(800 560) rotate(${lerp(-30, -4, pop(f, t.headline107 - 4, 14))}) scale(${lerp(1.6, 1, pop(f, t.headline107 - 4, 14))})`} opacity={on(f, t.headline107 - 6, 6)}>
          <Cut d={10}><rect x={-420} y={-260} width={840} height={520} rx={8} fill={K.paperL} /></Cut>
          <text x={0} y={-180} textAnchor="middle" fill={K.ink2} style={BB(40, 10)}>THE DAILY NEWS</text><rect x={-380} y={-160} width={760} height={6} fill={K.ink} />
          <text x={0} y={-50} textAnchor="middle" fill={K.red} style={BB(110)}>LOSS: $104 BILLION</text>
          <text x={0} y={20} textAnchor="middle" fill={K.ink2} style={BB(44)} opacity={on(f, t.billion107, 8)}>IN NINE MONTHS</text>
          {[0, 1, 2, 3].map((k) => <rect key={k} x={-380} y={70 + k * 40} width={k % 2 ? 560 : 760} height={14} rx={7} fill={K.paper3} />)}
          <g opacity={on(f, t.paper108 - 2, 8)} transform="translate(250 150) rotate(-10)"><rect x={-150} y={-50} width={300} height={100} rx={12} fill="none" stroke={K.goldD} strokeWidth={8} /><text y={18} textAnchor="middle" fill={K.goldD} style={BB(56)}>ON PAPER</text></g>
        </g>
        <g opacity={on(f, t.most108 - 4, 8)}>
          <Cut d={8}><rect x={1400} y={420} width={320} height={480} rx={14} fill="#C8A274" /></Cut><rect x={1430} y={450} width={260} height={450} fill="#3A2C22" />
          {[0, 1, 2].map((k) => <Coin key={k} x={1480 + k * 80} y={820 - k * 30} r={30} />)}
          <Cross x={1560} y={660} s={1} p={on(f, t.walked108 - 2, 12)} />
        </g>
      </g>}

      {/* ---------------- D) loans that turn into shares ---------------- */}
      {Ds > 0 && <g opacity={Ds}>
        <Room wall="#EEE6D6" window={false} />
        <g transform="translate(520 560)" opacity={on(f, t.borrowed110 - 4, 8)}>
          <Cut d={8}><rect x={-230} y={-200} width={460} height={400} rx={14} fill={K.paperL} /></Cut>
          <text y={-120} textAnchor="middle" fill={K.ink} style={BB(70)}>A SPECIAL LOAN</text>
          <text y={-40} textAnchor="middle" fill={K.ink2} style={BB(50)} opacity={on(f, t.turn110 - 2, 8)}>TURNS INTO</text>
          <text y={30} textAnchor="middle" fill={K.terra} style={BB(70)} opacity={on(f, t.shares110 - 2, 8)}>SHARES LATER</text>
          <rect x={-160} y={90} width={320} height={10} rx={5} fill={K.paper3} /><rect x={-120} y={130} width={240} height={10} rx={5} fill={K.paper3} />
        </g>
        <Pie x={1260} y={420} r={lerp(150, 230, swell)} slice={0} o={on(f, t.worth111 - 8, 8)} />
        <Tag x={1260} y={720} text="COMPANY WORTH MORE" size={44} bg={K.terra} o={on(f, t.worth111 - 2, 8)} />
        {[0, 1, 2].map((k) => <Share key={k} x={1600 + k * 30} y={800 - k * 26} s={lerp(0.5, 0.85, easeInOut(span(f, t.future111 - 2, t.more111 + 10)))} o={on(f, t.future111 - 4, 8)} text="FUTURE" />)}
        <g transform={`translate(520 870) rotate(-6) scale(${lerp(1.6, 1, pop(f, t.cost112 - 4, 12))})`} opacity={on(f, t.cost112 - 4, 6)}><rect x={-250} y={-80} width={500} height={160} rx={16} fill="none" stroke={K.red} strokeWidth={10} /><text y={-10} textAnchor="middle" fill={K.red} style={BB(54)}>COUNTED AS A COST</text><text y={54} textAnchor="middle" fill={K.red} style={BB(64)} opacity={on(f, t.ninetyfour112 - 2, 6)}>≈$94 BILLION</text></g>
        <Tag x={520} y={300} text="ACCOUNTING RULES" size={44} bg={K.ink} o={on(f, t.accounting112 - 2, 8) * (1 - on(f, t.cost112 - 4, 8))} />
      </g>}

      {/* ---------------- E) the real gap from running the business; who decides? ---------------- */}
      {Es > 0 && <g opacity={Es}>
        <Room wall="#F2E7D2" window={false} />
        <g opacity={1 - on(f, t.decides114 - 6, 8)}>
          <Bar x={260} y={340} w={1400} h={110} color={K.inkL} label="THE $104B HEADLINE LOSS" ls={50} />
          <Bar x={260} y={600} w={1400 * (1.26 / 104) * on(f, t.three113 - 4, 12) + 2} h={110} color={K.red} />
          <Tag x={760} y={655} text="FROM RUNNING THE BUSINESS: ≈$1.3B" size={46} bg={K.red} o={on(f, t.running113 - 2, 8)} />
          <text x={960} y={820} textAnchor="middle" fill={K.ink2} opacity={on(f, t.smaller113, 8)} style={BB(40, 2)}>MUCH SMALLER</text>
        </g>
        {f >= t.decides114 - 10 && <g opacity={on(f, t.decides114 - 6, 8)}>
          <g><Cut d={10}><g><rect x={760} y={380} width={400} height={360} rx={40} fill={K.terraD} /><rect x={720} y={700} width={480} height={90} rx={20} fill={K.terra} /><rect x={760} y={790} width={30} height={115} fill={K.ink} /><rect x={1130} y={790} width={30} height={115} fill={K.ink} /></g></Cut></g>
          <Tag x={960} y={300} text="WHO DECIDES?" size={70} bg={K.ink} />
        </g>}
      </g>}

      <Headline f={f} lines={[[t.follow99, 'FOLLOW $100 OUT', K.ink, 104], [t.compare106, 'BACK IN 2023', K.ink, 104], [t.scarier107, 'A SCARY HEADLINE', K.paperL, 104], [t.happened109, 'WHAT HAPPENED', K.ink, 104], [t.gap113, 'THE REAL GAP', K.ink, 104]]} until={t.decides114 - 6} />
      <Mark f={f} at={EXTRA.map(c)} />
      <Grain />
    </g>
  )
}

export const AN_SPEND = makePiece('an-spend', 'Where the money goes: a sage bar $100 IN (Jan–Sep 2026) and below it an OUT bar built from COMPUTER POWER $57 (navy, with a rack), PEOPLE $15 (terracotta, little staff) and EVERYTHING ELSE $32 (plum, a megaphone), poking past the $100 line by a red +$4 ($104 OUT; LOSING ABOUT $4 IN EVERY $100); 2023 at a new scale: $100 IN shrinks to a stub and ABOUT $1,440 OUT stretches across; a newspaper slams down LOSS: $104 BILLION stamped ON PAPER, a door with coins crossed out; A SPECIAL LOAN TURNS INTO SHARES LATER while the company pie swells and FUTURE share papers grow, stamped COUNTED AS A COST ≈$94 BILLION; a small red bar FROM RUNNING THE BUSINESS ≈$1.3B under the grey headline-loss bar; an empty boss chair WHO DECIDES?', {
  mood: 'light', Component: Spend, beats: [...Object.values(M), ...EXTRA],
  sfx: [['s104:four', 'pop', 0.08], ['s107:headline', 'thud', 0.12], ['s112:cost', 'thump', 0.1]] })
