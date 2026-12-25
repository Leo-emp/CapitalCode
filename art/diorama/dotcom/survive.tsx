// ---------------------------------------------------------------- s79–s92: who survived — and the biggest lesson
// A) s79–s81 a seedling pushes up through cracked pavement and grows into a leafy tree: THE INTERNET WAS REAL; then a
//            delivery truck loaded with brown boxes rolls in: AMAZON, 3 MONTHS TO SEP 2026: ≈ $202 BILLION OF SALES.
// B) s82–s85 the Cisco network box with its sales bar rising: SALES +55% (YEAR TO JULY 2000); then a share-price line that
//            stays under a dashed RECORD line until a DEC 2025 page appears where it finally crosses.
// C) s86–s92 the bakery: its coin stack doubles (PROFIT NOW $100,000 A YEAR) but the $10 MILLION tag still means
//            100 YEARS; then a gold trophy on the bakery (THE BUSINESS WON) beside the frowning top buyer (THE BUYER LOST);
//            a balance tips toward a giant price tag: THE PRICE YOU PAY MATTERS; a small AI bubble floats in at the end.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { EXTRA } from './extra'
import { Bakery, CalPage, Coins, D, DDefs, DGrain, Dot, Mark, PriceTag, Router, SoapBubble, Street, Tag, cues, draw, fadeIn, scene } from './kit'

const K = {
  real79: 's79:real', worth79: 's79:worth', prices79: 's79:prices',
  amazon80: 's80:amazon', survived80: 's80:survived', growing80: 's80:growing',
  months81: 's81:months', september81: 's81:september', two81: 's81:two#2', billion81: 's81:billion', goods81: 's81:goods',
  cisco82: 's82:cisco', business82: 's82:business', useful82: 's82:useful',
  sales83: 's83:sales', fiftyfive83: 's83:fiftyfive', percent83: 's83:percent',
  real84: 's84:real', products84: 's84:products', customers84: 's84:customers',
  yet85: 's85:yet', price85: 's85:price', record85: 's85:record', december85: 's85:december', twentyfive85: 's85:twentyfive',
  bakery86: 's86:bakery',
  ten87: 's87:ten', doubled87: 's87:doubled', hundred87: 's87:hundred', thousand87: 's87:thousand',
  great88: 's88:great', still88: 's88:still', hundred88: 's88:hundred', years88: 's88:years',
  business89: 's89:business', won89: 's89:won', buyer89: 's89:buyer', lost89: 's89:lost',
  losses90: 's90:losses', bust90: 's90:bust', people90: 's90:people', top90: 's90:top',
  lesson91: 's91:lesson', great91: 's91:great', terrible91: 's91:terrible', much91: 's91:much',
  ai92: 's92:ai', test92: 's92:test',
}
const Survive: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s82') - 4, BC = c('s86') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = fadeIn(f, BC)
  const tree = easeInOut(span(f, t.real79 - 6, t.prices79 + 10))
  const truck = easeInOut(span(f, t.amazon80 - 6, t.months81 + 10))
  const bar = easeInOut(span(f, t.sales83 - 4, t.percent83 + 6))
  const pl = span(f, t.yet85 - 4, t.twentyfive85 + 8)
  const dbl = f >= t.doubled87 - 2
  const lesson = on(f, t.lesson91 - 6, 10)
  return (
    <g>
      <DDefs />
      <Street f={f} />
      {A > 0 && <g opacity={A}>
        <g opacity={1 - on(f, t.amazon80 - 8, 8) * 0.0}>
          <path d="M380 905 l40 -14 l30 20 l40 -18 l50 16" stroke="#9E927C" strokeWidth={5} fill="none" />
          <path d={`M460 905 V${905 - 380 * tree}`} stroke={D.woodD} strokeWidth={lerp(6, 30, tree)} />
          {tree > 0.3 && [[-90, -330], [60, -360], [-20, -440], [100, -270], [-120, -250]].map(([dx, dy], k) => <circle key={k} cx={460 + dx * tree} cy={905 + dy * tree} r={lerp(10, 90, tree)} fill={k % 2 ? D.green : '#5BB56E'} />)}
          <Tag x={460} y={330} text="THE INTERNET WAS REAL" size={46} bg={D.green} o={on(f, t.real79 - 2, 8)} />
        </g>
        <g transform={`translate(${lerp(2300, 1300, truck)} 900)`}>
          <ellipse cx={0} cy={6} rx={330} ry={24} fill="#000" opacity={0.15} />
          <rect x={-300} y={-300} width={440} height={250} rx={12} fill="#FFFFFF" stroke={D.inkL} strokeWidth={4} />
          {[0, 1, 2].map((k) => <rect key={k} x={-270 + k * 130} y={-270} width={110} height={90} fill="#C9A06A" stroke={D.woodD} strokeWidth={3} />)}
          <path d="M140 -220 h100 l70 90 v80 h-170 Z" fill={D.teal} /><rect x={170} y={-200} width={80} height={60} rx={6} fill="#CFEAF0" />
          <circle cx={-200} cy={-40} r={42} fill={D.ink} /><circle cx={220} cy={-40} r={42} fill={D.ink} />
        </g>
        <Tag x={1300} y={420} text="AMAZON: ≈ $202 BILLION IN 3 MONTHS" size={42} bg={D.butterD} o={on(f, t.billion81 - 2, 8)} />
        <Tag x={1300} y={520} text="JULY–SEPTEMBER 2026" size={34} bg={D.inkSoft} o={on(f, t.september81 - 2, 8)} />
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <g opacity={1 - on(f, t.yet85 - 6, 8)}>
          <Router x={640} y={880} s={0.9} f={f} />
          <rect x={1160} y={880 - 300} width={150} height={300} rx={10} fill={D.inkL} /><rect x={1360} y={880 - 300 * lerp(1, 1.55, bar)} width={150} height={300 * lerp(1, 1.55, bar)} rx={10} fill={D.green} />
          <text x={1235} y={940} textAnchor="middle" fill={D.ink} style={{ font: '400 36px "Bebas Neue"' }}>FY1999</text><text x={1435} y={940} textAnchor="middle" fill={D.ink} style={{ font: '400 36px "Bebas Neue"' }}>FY2000</text>
          <Tag x={1335} y={330} text="CISCO SALES +55%" size={50} bg={D.green} o={on(f, t.fiftyfive83 - 2, 8)} />
          <Tag x={640} y={560} text="REAL PRODUCTS, REAL CUSTOMERS" size={40} bg={D.teal} o={on(f, t.real84 - 2, 8)} />
        </g>
        <g opacity={on(f, t.yet85 - 4, 8)}>
          <rect x={240} y={320} width={1300} height={520} rx={24} fill={D.paper} stroke={D.creamDD} strokeWidth={4} />
          <line x1={280} y1={420} x2={1500} y2={420} stroke={D.red} strokeWidth={5} strokeDasharray="18 12" />
          <Tag x={420} y={380} text="MARCH 2000 RECORD" size={34} bg={D.red} />
          <path d="M300 430 L440 760 L1480 418" stroke={D.teal} strokeWidth={10} fill="none" strokeLinejoin="round" style={draw(pl, 1600)} />
          <text x={890} y={810} textAnchor="middle" fill={D.inkSoft} style={{ font: '400 30px "Bebas Neue"', letterSpacing: 2 }}>CISCO SHARE PRICE (SIMPLIFIED) · BELOW THE RECORD FOR 25+ YEARS</text>
          <CalPage x={1700} y={600} top="DEC 2025" big="10" s={0.8} color={D.green} o={on(f, t.december85 - 2, 8)} />
        </g>
      </g>}
      {Cs > 0 && <g opacity={Cs}>
        <g opacity={1 - lesson}>
          <Bakery x={560} y={900} s={0.8} f={f} busy={1} />
          <PriceTag x={560} y={300} text="$10 MILLION" s={0.75} />
          <Coins x={900} y={960} n={dbl ? 6 : 3} rx={50} />
          <Tag x={1400} y={460} text={dbl ? 'PROFIT DOUBLED: $100,000 A YEAR' : '$50,000 A YEAR'} size={44} bg={D.green} o={on(f, t.ten87 - 4, 8)} />
          <Tag x={1400} y={580} text="STILL 100 YEARS TO EARN IT BACK" size={44} bg={D.red} o={on(f, t.hundred88 - 2, 8)} />
          <g opacity={on(f, t.business89 - 4, 8)} transform="translate(560 420)"><path d="M-50 -60 h100 v40 q0 60 -50 60 q-50 0 -50 -60 Z" fill="url(#dc-gold)" stroke={D.goldD} strokeWidth={4} /><rect x={-10} y={40} width={20} height={30} fill={D.goldD} /><rect x={-40} y={70} width={80} height={16} rx={4} fill={D.goldD} /></g>
          <Tag x={560} y={990} text="THE BUSINESS WON" size={40} bg={D.green} o={on(f, t.won89 - 2, 8)} />
          <g opacity={on(f, t.buyer89 - 4, 8)}><Dot x={1500} y={1000} s={1.6} color={D.inkSoft} mood={-1} /><Tag x={1500} y={760} text="THE TOP BUYER LOST" size={40} bg={D.red} o={on(f, t.lost89 - 2, 8)} /></g>
          <Tag x={1250} y={680} text="LOSSES LANDED ON BUYERS NEAR THE TOP" size={40} bg={D.ink} o={on(f, t.people90 - 2, 8)} />
        </g>
        {lesson > 0 && <g opacity={lesson}>
          <g transform={`rotate(${lerp(0, -10, on(f, t.terrible91 - 4, 16))} 960 520)`}>
            <rect x={940} y={480} width={40} height={420} fill={D.woodD} transform="rotate(10 960 520)" />
            <line x1={560} y1={520} x2={1360} y2={520} stroke={D.woodD} strokeWidth={16} strokeLinecap="round" />
            <g transform="translate(600 520)"><Bakery x={0} y={0} s={0.35} f={f} /></g>
            <g transform="translate(1320 520)"><PriceTag x={0} y={-80} text="$$$" s={0.9} color={D.red} ink="#FFFFFF" /></g>
          </g>
          <Tag x={960} y={960} text="GREAT COMPANY + TOO HIGH A PRICE = BAD INVESTMENT" size={40} bg={D.red} o={on(f, t.terrible91 - 2, 8)} />
          <SoapBubble x={1640} y={300} r={90} f={f} o={on(f, t.ai92 - 4, 10)}><text x={1640} y={322} textAnchor="middle" fill={D.ink} style={{ font: '400 64px "Bebas Neue"' }}>AI</text></SoapBubble>
        </g>}
      </g>}
      <Headline f={f} lines={[[t.real79, 'WHO SURVIVED', D.ink, 110], [t.cisco82, "CISCO'S BUSINESS KEPT GROWING", D.ink, 96], [t.yet85, 'BUT ITS SHARES DIDN’T', D.ink, 100], [t.bakery86, 'THE BAKERY, ONE LAST TIME', D.ink, 100], [t.lesson91, 'THE BIGGEST LESSON', D.ink, 110]]} />
      <Mark f={f} at={(EXTRA['dc-survive'] ?? []).map(c)} />
      <DGrain />
    </g>
  )
}

export const DC_SURVIVE = makePiece('dc-survive', "Who survived: a seedling pushes through cracked pavement into a leafy tree (the internet was real) and a delivery truck loaded with brown boxes rolls in (Amazon: ≈ $202 billion in 3 months, July–September 2026); the Cisco network box beside a sales bar rising +55% (FY1999 → FY2000, real products, real customers); then a Cisco share-price line that drops and stays under a dashed March 2000 record line until a DEC 2025 page; then the bakery again: its coin stack doubles (profit doubled: $100,000 a year) but the $10 million tag still means 100 years; a gold trophy on the bakery (the business won) beside the frowning top buyer (the top buyer lost); a balance tipping toward a big red price tag (great company + too high a price = bad investment) and a small AI bubble floating in", {
  mood: 'light', Component: Survive, beats: [...Object.values(K), ...(EXTRA['dc-survive'] ?? [])],
  sfx: [['s80:amazon', 'whoosh', 0.06], ['s85:december', 'ding', 0.06]] })
