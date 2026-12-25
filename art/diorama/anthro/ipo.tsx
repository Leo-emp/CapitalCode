// ---------------------------------------------------------------- s136–s147: the IPO next week
// A) s136–s138 a big paper sign IPO, then INITIAL PUBLIC OFFERING; a private room behind a velvet rope: founders, staff,
//             investors each holding share papers; on "stock exchange" the rope opens and share papers fly to an exchange
//             board; a crowd on the floor buys and sells, papers passing hand to hand on "sell them to each other".
// B) s139–s141 the plan: a tall stack of share papers ≈825 MILLION SHARES on "twenty-five"; a price tag $70–$78 EACH on
//             "seventy-eight"; the NASDAQ board lights ANT on "ant"; the stack splits, most marked NEW · FROM ANTHROPIC.
// C) s142–s144 a price ruler 70 → 78 with a pointer sliding to the middle $74; a bag ≈$61B OF SHARES on "sixty-one";
//             the GOOGLE tower pushes a crate $10B MORE on "ten"; the money flows on to server racks and staff.
// D) s145–s147 two calendar pages NOV 18 · PRICE SET and NOV 19 · TRADING STARTS; the company pie with ABOUT $916B TO
//             $1.02T on "trillion"; the price tag wobbles under a NOT FINAL stamp on "final" / "change".
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { Mini } from '../../rig/Mini'
import { BB, Bag, Board, Building, Cal, Coin, Cut, Day, Defs, G, Grain, K, Mark, Pie, Rack, Room, Share, Tag, cues, easeInOut, fadeIn, lerp, on, pop, rnd, scene, span, clamp01 } from './kit'

const M = {
  step136: 's136:step', ipo136: 's136:ipo', initial136: 's136:initial', offering136: 's136:offering',
  until137: 's137:until', privately137: 's137:privately', founders137: 's137:founders', staff137: 's137:staff', investors137: 's137:investors', met137: 's137:met',
  ipo138: 's138:ipo', stock138: 's138:stock', sells138: 's138:sells', new138: 's138:new', exchange138: 's138:exchange', anyone138: 's138:anyone', buy138: 's138:buy', sell138: 's138:sell', other138: 's138:other',
  plan139: 's139:plan',
  sell140: 's140:sell', twentyfive140: 's140:twentyfive', shares140: 's140:shares', seventy140: 's140:seventy', seventyeight140: 's140:seventyeight', nasdaq140: 's140:nasdaq', ant140: 's140:ant',
  most141: 's141:most', new141: 's141:new', sold141: 's141:sold', itself141: 's141:itself',
  middle142: 's142:middle', seventyfour142: 's142:seventyfour', sixtyone142: 's142:sixtyone', shares142: 's142:shares',
  top143: 's143:top', google143: 's143:google', ten143: 's143:ten', same143: 's143:same', price143: 's143:price',
  money144: 's144:money', computer144: 's144:computer', staff144: 's144:staff',
  reports145: 's145:reports', final145: 's145:final', november145: 's145:november', eighteenth145: 's145:eighteenth', trading145: 's145:trading', next145: 's145:next', day145: 's145:day',
  seventy146: 's146:seventy', counting146: 's146:counting', sale146: 's146:sale', whole146: 's146:whole', sixteen146: 's146:sixteen', trillion146: 's146:trillion',
  price147: 's147:price', final147: 's147:final', change147: 's147:change',
}
const EXTRA: string[] = ["s137:shares","s143:shares","s146:one"]

const Ipo: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, M)
  const AB = c('s139') - 4, BC = c('s142') - 4, CD = c('s145') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = fadeIn(f, CD)
  const rope = easeInOut(span(f, t.exchange138 - 6, t.exchange138 + 12))
  const stack = easeInOut(span(f, t.sell140 - 2, t.shares140 + 10))
  const split = easeInOut(span(f, t.new141 - 4, t.sold141 + 10))
  const ptr = easeInOut(span(f, t.middle142 - 6, t.seventyfour142 + 4))
  const flow = span(f, t.computer144 - 6, t.staff144 + 26)
  return (
    <g>
      <Defs />
      {/* ---------------- A) what an IPO is ---------------- */}
      {A > 0 && <g opacity={A}>
        <Room wall="#EFE4CF" window={false} />
        <g opacity={1 - on(f, t.until137 - 6, 8)}>
          <Tag x={960} y={480} text="IPO" size={220} bg={K.terra} o={on(f, t.ipo136 - 4, 8)} />
          <Tag x={960} y={720} text="INITIAL PUBLIC OFFERING" size={70} bg={K.ink} o={on(f, t.initial136 - 2, 8)} />
        </g>
        {f >= t.until137 - 10 && <g opacity={on(f, t.until137 - 6, 8)}>
          {/* # the private room */}
          <Cut d={8}><rect x={120} y={300} width={760} height={G - 300} rx={20} fill="#E3D2B5" /></Cut>
          <text x={500} y={360} textAnchor="middle" fill={K.ink2} style={BB(44, 6)} opacity={on(f, t.privately137 - 2, 8)}>PRIVATE</text>
          {[['FOUNDERS', t.founders137, 'investor'], ['STAFF', t.staff137, 'zoe'], ['INVESTORS', t.investors137, 'buyer']].map(([name, at, look], k) => <g key={k} opacity={on(f, (at as number) - 4, 8)}>
            {[0, 1].map((j) => <Mini key={j} look={j ? 'max' : (look as string)} x={230 + k * 230 + j * 70} y={G + 100} scale={0.9} frame={f} seed={k * 3 + j + 300} />)}
            <Share x={260 + k * 230} y={G - 150} s={0.38} />
            <Tag x={265 + k * 230} y={480} text={name as string} size={36} bg={K.ink} />
          </g>)}
          {/* # the velvet rope opens to the exchange */}
          {[0, 1].map((k) => <rect key={k} x={880 - 10} y={G - 220 + k * 0} width={20} height={220} rx={8} fill={K.goldD} />)}
          <path d={`M880 ${G - 200} Q${880 + 80 * (1 - rope)} ${G - 120 - 60 * rope} ${880 + 160 * (1 - rope)} ${G - 200 - 120 * rope}`} stroke={K.red} strokeWidth={14} fill="none" />
          <Board x={1420} y={420} w={700} h={260} o={on(f, t.stock138 - 4, 8)}><text x={0} y={34} textAnchor="middle" fill={K.gold} style={BB(84, 6)}>STOCK EXCHANGE</text></Board>
          {Array.from({ length: 5 }, (_, k) => { const p = span(f, t.exchange138 + k * 4, t.exchange138 + 24 + k * 4); return p > 0 && p < 1 && <Share key={k} x={lerp(700, 1300 + k * 40, p)} y={lerp(G - 150, 640, p) - Math.sin(p * Math.PI) * 200} s={0.32} /> })}
          {Array.from({ length: 6 }, (_, k) => <Mini key={k} look={['zoe', 'max', 'worker', 'owner', 'buyer', 'investorF'][k]} x={1080 + k * 140} y={G + 120} scale={0.95} frame={f} seed={k + 320} mood="happy" />).filter((_, k) => f >= t.anyone138 - 6 + k * 2)}
          {f >= t.sell138 - 4 && [0, 1, 2].map((k) => { const p = ((f - t.sell138) / 20 + k / 3) % 1; return <Share key={k} x={lerp(1080 + k * 280, 1220 + k * 280, p)} y={G - 120 - Math.sin(p * Math.PI) * 80} s={0.24} /> })}
        </g>}
      </g>}

      {/* ---------------- B) the plan: 825M shares, $70–78, ANT ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <Room wall="#EFE4CF" window={false} />
        {Array.from({ length: 14 }, (_, k) => { const isNew = k < 13; const dx = split * (isNew ? -60 : 160); return <g key={k} transform={`translate(${460 + dx} ${G - 40 - k * 40 * stack})`} opacity={clamp01(stack * 14 - k)}><Cut d={3}><rect x={-160} y={-18} width={320} height={36} rx={6} fill={isNew && split > 0.5 ? K.terraL : K.paperL} /></Cut></g> })}
        <Tag x={460} y={G + 80} text="≈825 MILLION SHARES" size={46} bg={K.ink} o={on(f, t.twentyfive140 - 2, 8)} />
        <Tag x={460} y={280} text="MOSTLY NEW · FROM ANTHROPIC" size={40} bg={K.terra} o={on(f, t.new141 - 2, 8)} />
        <g transform={`translate(1000 560) rotate(${-8 + 4 * Math.sin(f / 12)})`} opacity={on(f, t.seventy140 - 4, 8)}><Cut d={5}><path d="M-170 -80 L150 -80 L220 0 L150 80 L-170 80 Z" fill={K.gold} /></Cut><circle cx={160} r={16} fill={K.paperL} /><text x={-10} y={28} textAnchor="middle" fill={K.ink} style={BB(80)}>{f >= t.seventyeight140 - 2 ? '$70–$78' : '$70'}</text></g>
        <Board x={1500} y={480} w={560} h={300} o={on(f, t.nasdaq140 - 4, 8)}><text x={0} y={-60} textAnchor="middle" fill={K.inkL} style={BB(50, 10)}>NASDAQ</text><text x={0} y={90} textAnchor="middle" fill={on(f, t.ant140 - 2, 6) > 0.5 ? K.gold : '#3A4A6A'} style={BB(170, 24)}>ANT</text></Board>
      </g>}

      {/* ---------------- C) about $61B, Google's $10B more, where it goes ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <Day f={f} />
        <g opacity={1 - on(f, t.top143 - 6, 8)}>
          <g transform="translate(960 380)"><Cut d={6}><rect x={-520} y={-40} width={1040} height={80} rx={20} fill={K.paperL} /></Cut>{Array.from({ length: 9 }, (_, k) => <g key={k}><rect x={-480 + k * 120 - 3} y={-30} width={6} height={k % 2 ? 26 : 44} fill={K.ink} /><text x={-480 + k * 120} y={90} textAnchor="middle" fill={K.ink} style={BB(44)}>{`$${70 + k}`}</text></g>)}
            <g transform={`translate(${lerp(-480, 0, ptr)} -80)`}><path d="M-30 -40 L30 -40 L0 10 Z" fill={K.terra} /></g></g>
          <Tag x={960} y={240} text="THE MIDDLE: $74" size={50} bg={K.terra} o={on(f, t.seventyfour142 - 2, 8)} />
          <Bag x={960} y={G + 20} s={1.3} text="≈$61B" color={K.sage} o={on(f, t.sixtyone142 - 4, 8)} />
          <Tag x={960} y={G + 80} text="OF SHARES" size={40} bg={K.sageD} o={on(f, t.shares142 - 2, 8)} />
        </g>
        {f >= t.top143 - 10 && <g opacity={on(f, t.top143 - 6, 8)}>
          <g opacity={1 - on(f, t.money144 - 6, 8)}>
            <Building x={1500} y={G} w={420} h={640} sign="GOOGLE" roof={K.sky} color="#DDE6EA" />
            <Bag x={560} y={G + 20} s={1} text="≈$61B" color={K.sage} />
            <g transform={`translate(${lerp(1500, 900, easeInOut(span(f, t.ten143 - 4, t.ten143 + 18)))} ${G})`} opacity={on(f, t.ten143 - 4, 8)}><Cut d={6}><rect x={-130} y={-180} width={260} height={180} rx={10} fill="#C98E5C" /></Cut><rect x={-110} y={-120} width={220} height={70} rx={8} fill={K.paperL} /><text y={-68} textAnchor="middle" fill={K.ink} style={BB(54)}>$10B MORE</text></g>
            <Tag x={1200} y={340} text="SAME PRICE" size={46} bg={K.skyD} o={on(f, t.same143 - 2, 8)} />
          </g>
          {f >= t.money144 - 10 && <g opacity={on(f, t.money144 - 6, 8)}>
            <Bag x={360} y={G + 20} s={1.1} text="IPO CASH" color={K.sage} />
            {[0, 1, 2].map((k) => <Rack key={k} x={1000 + k * 150} y={G} s={0.6} f={f} seed={k + 330} o={on(f, t.computer144 - 4, 8)} />)}
            {[0, 1, 2].map((k) => <Mini key={k} look={['zoe', 'max', 'worker'][k]} x={1520 + k * 110} y={G + 120} scale={1} frame={f} seed={k + 340} mood="happy" />).filter((_, k) => f >= t.staff144 - 6 + k * 2)}
            {Array.from({ length: 6 }, (_, k) => { const p = (flow * 2 + k / 6) % 1; return flow > 0 && <Coin key={k} x={lerp(480, k % 2 ? 1150 : 1630, p)} y={lerp(700, 600, p) - Math.sin(p * Math.PI) * 140} r={26} o={1 - span(f, t.staff144 + 20, t.staff144 + 26)} /> })}
          </g>}
        </g>}
      </g>}

      {/* ---------------- D) the dates, the value, not final ---------------- */}
      {Ds > 0 && <g opacity={Ds}>
        <Room wall="#EFE4CF" window={false} />
        <g opacity={1 - on(f, t.seventy146 - 6, 8)}>
          <Cal x={660} y={540} s={1.1} top="NOV 18" big="PRICE" color={K.navyL} o={on(f, t.eighteenth145 - 4, 8)} />
          <Cal x={1260} y={540} s={1.1} top="NOV 19" big="TRADE" o={on(f, t.trading145 - 4, 8)} />
          <Tag x={960} y={860} text="AS REPORTED" size={40} bg={K.ink2} o={on(f, t.reports145 - 2, 8)} />
        </g>
        {f >= t.seventy146 - 10 && <g opacity={on(f, t.seventy146 - 6, 8)}>
          <Pie x={760} y={560} r={lerp(220, 320, easeInOut(span(f, t.whole146 - 4, t.trillion146 + 10)))} slice={0} o={1} />
          {Array.from({ length: 8 }, (_, k) => <Share key={k} x={1460 + (k % 4) * 60} y={460 + Math.floor(k / 4) * 90} s={0.32} o={on(f, t.counting146 - 2 + k * 2, 6)} />)}
          <Tag x={1550} y={700} text="ALL SHARES AFTER THE SALE" size={36} bg={K.ink} o={on(f, t.sale146 - 2, 8)} />
          <Tag x={760} y={960} text="ABOUT $916B TO $1.02T" size={60} bg={K.terra} o={on(f, t.sixteen146 - 2, 8)} />
          <g transform={`translate(1550 300) rotate(${-12 + 8 * Math.sin(f / 6) * on(f, t.change147, 10)}) scale(${lerp(1.5, 1, pop(f, t.final147 - 4, 12))})`} opacity={on(f, t.final147 - 4, 6)}><rect x={-200} y={-60} width={400} height={120} rx={14} fill="none" stroke={K.red} strokeWidth={10} /><text y={26} textAnchor="middle" fill={K.red} style={BB(76)}>NOT FINAL</text></g>
        </g>}
      </g>}

      <Headline f={f} lines={[[t.step136, 'THE BIGGEST STEP', K.ink, 104], [t.until137, 'UNTIL NOW: PRIVATE', K.ink, 100], [t.ipo138, 'THEN: ANYONE', K.ink, 104], [t.plan139, "ANTHROPIC'S PLAN", K.ink, 104], [t.middle142, 'HOW MUCH IT RAISES', K.ink, 100], [t.top143, 'PLUS GOOGLE', K.ink, 104], [t.money144, 'WHERE THE MONEY GOES', K.ink, 100], [t.reports145, 'WHEN', K.ink, 110], [t.seventy146, 'WHAT THE PRICE MEANS', K.ink, 100]]} />
      <Mark f={f} at={EXTRA.map(c)} />
      <Grain />
    </g>
  )
}

export const AN_IPO = makePiece('an-ipo', "The IPO: a big terracotta IPO sign and INITIAL PUBLIC OFFERING; a private paper room where FOUNDERS, STAFF and INVESTORS hold share papers behind a red velvet rope; the rope opens and share papers fly to a STOCK EXCHANGE board where a crowd buys and passes papers to each other; a tall stack ≈825 MILLION SHARES, most turning terracotta (MOSTLY NEW · FROM ANTHROPIC), a gold price tag $70–$78, a NASDAQ board lighting ANT; a $70-$78 price ruler with the pointer sliding to THE MIDDLE: $74, a ≈$61B bag OF SHARES; the GOOGLE tower slides a crate $10B MORE (SAME PRICE); IPO cash flows on to server racks and staff; calendar pages NOV 18 PRICE and NOV 19 TRADE (AS REPORTED); the company pie swells beside share papers (ALL SHARES AFTER THE SALE): ABOUT $916B TO $1.02T; a wobbling NOT FINAL stamp", {
  mood: 'light', Component: Ipo, beats: [...Object.values(M), ...EXTRA],
  sfx: [['s140:ant', 'chime', 0.08], ['s147:final', 'thump', 0.08]] })
