// ---------------------------------------------------------------- s95–s109: what it spends
// A) s95–s98 blueprint night: a warehouse-sized data center draws itself; rows of racks light up ("run day and night");
//            your question travels from a phone along a glowing line into the building; a bolt and a clock tick on
//            "electricity and computer time".
// B) s99–s101 2025: a $13B IN sack vs a taller $19B RESEARCH stack; for every $100 in, a $147 bar on research alone.
// C) s102–s104 a giant STARGATE frame (data center campus) is drawn across the frame, ~$500B; then a contract scroll unrolls
//            ≈$1.4 TRILLION · ~8 YEARS.
// D) s105–s109 a calendar strip: at $13B a year, 1.4 trillion takes 100+ YEARS (pages flip); a see-saw bet: REVENUE must rise
//            faster than BILLS; a LOSSES UNTIL 2028 (Fortune) sign.
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { BB, Bar, Cal, ChatBox, Coin, Day, Defs, G, Grain, Mark, Night, O, Rack, Sack, Shade, Tag, cues, easeInOut, fadeIn, lerp, on, pop, scene, span, clamp01 } from './kit'

const M = {
  catch95: 's95:catch', computer95: 's95:computer', power95: 's95:power',
  train96: 's96:train', run96: 's96:run', rents96: 's96:rents', enormous96: 's96:enormous', data96: 's96:data', chips96: 's96:chips',
  center97: 's97:center', building97: 's97:building', warehouse97: 's97:warehouse', packed97: 's97:packed', computers97: 's97:computers', night97: 's97:night',
  question98: 's98:question', answered98: 's98:answered', chips98: 's98:chips', buildings98: 's98:buildings', electricity98: 's98:electricity', time98: 's98:time',
  twentyfive99: 's99:twentyfive', thirteen99: 's99:thirteen', billion99: 's99:billion',
  reports100: 's100:reports', nineteen100: 's100:nineteen', research100: 's100:research', alone100: 's100:alone',
  hundred101: 's101:hundred', came101: 's101:came', fortyseven101: 's101:fortyseven', out101: 's101:out',
  plans102: 's102:plans', spend102: 's102:spend', more102: 's102:more',
  january103: 's103:january', partners103: 's103:partners', stargate103: 's103:stargate', giant103: 's103:giant', america103: 's103:america', estimated103: 's103:estimated',
  signed104: 's104:signed', deals104: 's104:deals', trillion104: 's104:trillion', eight104: 's104:eight', years104: 's104:years',
  picture105: 's105:picture', thirteen105: 's105:thirteen', revenue105: 's105:revenue', pay105: 's105:pay', trillion105: 's105:trillion',
  pace106: 's106:pace', hundred106: 's106:hundred', years106: 's106:years',
  raising107: 's107:raising', deals107: 's107:deals', growing107: 's107:growing',
  betting108: 's108:betting', revenue108: 's108:revenue', faster108: 's108:faster', bills108: 's108:bills',
  fortune109: 's109:fortune', losing109: 's109:losing', twentyeight109: 's109:twentyeight',
}
const EXTRA: string[] = ["s101:alone","s103:openai","s103:dollars","s104:power","s105:how","s108:words","s109:expects"]

const Spend: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, M)
  const AB = c('s99') - 4, BC = c('s102') - 4, CD = c('s105') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = fadeIn(f, CD)
  const draw = easeInOut(span(f, t.center97 - 6, t.warehouse97 + 10))
  const racks = Math.floor(lerp(0, 8, span(f, t.packed97 - 4, t.night97 + 6)) + 0.001)
  const trip = span(f, t.question98, t.buildings98 + 6)
  const g19 = easeInOut(span(f, t.nineteen100 - 4, t.alone100 + 8))
  const sg = easeInOut(span(f, t.stargate103 - 6, t.america103 + 10))
  const scroll = easeInOut(span(f, t.signed104 - 4, t.trillion104 + 12))
  const yearsN = Math.floor(lerp(1, 107, easeInOut(span(f, t.pay105, t.years106 + 6))) + 0.001)
  const tilt = lerp(0, -12, on(f, t.faster108 - 2, 16))
  return (
    <g>
      <Defs night />
      {/* ---------------- A) data centers ---------------- */}
      {A > 0 && <g opacity={A}>
        <Night f={f} />
        <path d={`M200 ${G} L200 ${G - 480} L1720 ${G - 480} L1720 ${G}`} stroke={O.mint} strokeWidth={8} fill={O.tealL} fillOpacity={0.4 * draw} strokeDasharray={`${3500 * draw} 3600`} opacity={on(f, t.data96 - 6, 8)} />
        <Tag x={960} y={G - 530} text="A DATA CENTER" size={46} bg={O.mintD} o={on(f, t.center97 - 2, 8)} />
        {Array.from({ length: racks || (f < t.packed97 ? 3 : 0) }, (_, k) => <Rack key={k} x={320 + k * 180} y={G} s={0.7} f={f} seed={k} o={on(f, k < 3 ? t.chips96 - 4 : t.packed97 - 4 + k * 2, 8)} />)}
        <g opacity={on(f, t.question98 - 4, 8) * (1 - on(f, t.time98 + 30, 8))}>
          <rect x={60} y={300} width={110} height={190} rx={18} fill={O.ink} stroke={O.mint} strokeWidth={4} /><rect x={74} y={316} width={82} height={150} rx={8} fill="#fff" />
          <path d="M170 400 Q600 260 900 380" stroke={O.sun} strokeWidth={8} fill="none" strokeDasharray={`${900 * trip} 1000`} />
          <circle cx={lerp(170, 900, trip)} cy={400 - Math.sin(trip * Math.PI) * 90} r={16} fill={O.sun} />
        </g>
        <g opacity={on(f, t.electricity98 - 4, 8)} transform="translate(1600 300)"><path d="M30 -90 L-30 10 L10 10 L-20 90 L60 -20 L20 -20 Z" fill={O.sun} /><circle cx={150} r={60} fill="#fff" /><g transform={`translate(150 0) rotate(${f * 6})`}><rect x={-4} y={-50} width={8} height={50} fill={O.ink} /></g></g>
      </g>}

      {/* ---------------- B) 2025: $13B in, $19B on research ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <Day f={f} arches={false} />
        <Cal x={250} y={300} s={0.7} top="THE YEAR" big="2025" />
        <g opacity={1 - on(f, t.hundred101 - 6, 8)}>
          <rect x={560} y={G - 390} width={300} height={390} rx={20} fill={O.mintD} opacity={on(f, t.thirteen99 - 4, 8)} /><Tag x={710} y={G + 80} text="≈$13B CAME IN" size={46} bg={O.mintD} o={on(f, t.thirteen99 - 2, 8)} />
          <rect x={1060} y={G - 570 * g19} width={300} height={570 * g19} rx={20} fill={O.coral} /><Tag x={1210} y={G + 80} text="≈$19B ON RESEARCH" size={46} bg={O.coral} o={on(f, t.nineteen100 - 2, 8)} />
          <text x={1600} y={500} fill={O.ink2} style={BB(40, 2)} opacity={on(f, t.reports100 - 2, 8)}>AS REPORTED</text>
        </g>
        {f >= t.hundred101 - 8 && <g opacity={on(f, t.hundred101 - 6, 8)}>
          <Bar x={300} y={420} w={1000} h={110} color={O.mintD} label="$100 IN" />
          <Bar x={300} y={600} w={1470 * on(f, t.fortyseven101 - 2, 16)} h={110} color={O.coral} label="$147 ON RESEARCH" />
          <rect x={1297} y={380} width={6} height={380} fill={O.ink} opacity={0.6} />
        </g>}
      </g>}

      {/* ---------------- C) Stargate and $1.4 trillion of deals ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <Night f={f} />
        <g opacity={1 - on(f, t.signed104 - 6, 8)}>
          <Cal x={250} y={300} s={0.7} top="JANUARY" big="2025" color={O.tealL} o={on(f, t.january103 - 4, 8)} />
          {Array.from({ length: 4 }, (_, k) => <g key={k} opacity={clamp01(sg * 4 - k)}><path d={`M${520 + k * 330} ${G} L${520 + k * 330} ${G - 300} L${800 + k * 330} ${G - 300} L${800 + k * 330} ${G}`} stroke={O.mint} strokeWidth={6} fill={O.tealL} fillOpacity={0.5} />{Array.from({ length: 4 }, (_, j) => <rect key={j} x={540 + k * 330 + j * 64} y={G - 260} width={44} height={220} rx={6} fill={O.teal} />)}</g>)}
          <Tag x={1180} y={G - 360} text="STARGATE" size={70} bg={O.mintD} o={on(f, t.stargate103 - 2, 8)} />
          <Tag x={1180} y={G + 80} text="≈$500 BILLION (ESTIMATED)" size={46} bg={O.ink} o={on(f, t.estimated103 - 2, 8)} />
        </g>
        {f >= t.signed104 - 8 && <g opacity={on(f, t.signed104 - 6, 8)}>
          <g transform="translate(960 160)"><rect x={-420} y={0} width={840} height={700 * scroll} fill="#fff" /><rect x={-440} y={-20} width={880} height={40} rx={20} fill={O.stoneD} /><rect x={-440} y={700 * scroll - 20} width={880} height={40} rx={20} fill={O.stoneD} />
            {Array.from({ length: Math.floor(scroll * 8) }, (_, k) => <rect key={k} x={-360} y={60 + k * 70} width={720 - (k % 3) * 120} height={16} rx={8} fill={O.inkL} />)}
            <text y={400} textAnchor="middle" fill={O.coral} style={BB(110)} opacity={on(f, t.trillion104 - 2, 8)}>≈$1.4 TRILLION</text>
            <text y={480} textAnchor="middle" fill={O.ink} style={BB(56)} opacity={on(f, t.eight104 - 2, 8)}>OVER ~8 YEARS</text></g>
        </g>}
      </g>}

      {/* ---------------- D) 100+ years at today's revenue; the bet ---------------- */}
      {Ds > 0 && <g opacity={Ds}>
        <Day f={f} arches={false} />
        <g opacity={1 - on(f, t.raising107 - 6, 8)}>
          <Sack x={420} y={G} s={1} text="$13B" color={O.mintD} o={on(f, t.thirteen105 - 4, 8)} /><Tag x={420} y={G + 80} text="A YEAR" size={42} bg={O.mintD} o={on(f, t.revenue105 - 2, 8)} />
          <g transform="translate(1180 520)" opacity={on(f, t.pay105 - 4, 8)}>{[3, 2, 1, 0].map((k) => <rect key={k} x={-200 + k * 10} y={-200 + k * 10} width={400} height={400} rx={24} fill={k ? O.stone : '#fff'} stroke={O.ink} strokeWidth={4} />)}
            <text y={60} textAnchor="middle" fill={O.ink} style={BB(170)}>{yearsN}</text><text y={150} textAnchor="middle" fill={O.ink2} style={BB(50)}>YEARS</text></g>
          <Tag x={1180} y={G + 80} text="MORE THAN 100 YEARS TO PAY $1.4T" size={44} bg={O.coral} o={on(f, t.hundred106 - 2, 8)} />
        </g>
        {f >= t.raising107 - 8 && <g opacity={on(f, t.raising107 - 6, 8)}>
          <g transform={`translate(960 600) rotate(${tilt})`}><rect x={-600} y={-14} width={1200} height={28} rx={14} fill={O.ink2} />
            <g transform="translate(-480 -14)"><Sack x={0} y={0} s={0.8} text="REVENUE" color={O.mintD} /></g><g transform="translate(480 -14)"><Sack x={0} y={0} s={0.8} text="BILLS" color={O.coral} /></g></g>
          <path d="M920 614 L900 900 L1020 900 Z" fill={O.ink} />
          <Tag x={960} y={330} text="THE BET: REVENUE GROWS FASTER" size={48} bg={O.ink} o={on(f, t.betting108 - 2, 8) * (1 - on(f, t.fortune109 - 4, 8))} />
          <Tag x={960} y={330} text="EXPECTS LOSSES UNTIL 2028" size={50} bg={O.coral} o={on(f, t.losing109 - 2, 8)} />
          <text x={960} y={400} textAnchor="middle" fill={O.ink2} style={BB(36, 2)} opacity={on(f, t.fortune109 - 2, 8)}>ACCORDING TO FORTUNE</text>
        </g>}
      </g>}

      <Headline f={f} lines={[[t.catch95, 'COMPUTER POWER', O.white, 110], [t.twentyfive99, 'MONEY IN vs RESEARCH', O.ink, 104], [t.plans102, 'AND MUCH MORE TO COME', O.white, 100], [t.signed104, 'THE DEALS', O.white, 110], [t.picture105, 'TO PICTURE IT', O.ink, 110], [t.raising107, 'THE BET', O.ink, 110]]} />
      <Mark f={f} at={EXTRA.map(c)} />
      <Grain />
    </g>
  )
}

export const OA_SPEND = makePiece('oa-spend', 'What it spends: on a blueprint night a warehouse-sized DATA CENTER draws itself and fills with glowing racks, a question travels from a phone on a gold line into it, a lightning bolt and a ticking clock; 2025: a ≈$13B CAME IN column beside a taller ≈$19B ON RESEARCH column (AS REPORTED), then bars $100 IN vs $147 ON RESEARCH; January 2025: four mint data-center halls draw across the frame (STARGATE, ≈$500 BILLION ESTIMATED); a contract scroll unrolls ≈$1.4 TRILLION OVER ~8 YEARS; a $13B A YEAR sack and a flipping counter to 107 YEARS (MORE THAN 100 YEARS TO PAY $1.4T); a see-saw REVENUE vs BILLS (THE BET: REVENUE GROWS FASTER, EXPECTS LOSSES UNTIL 2028, according to Fortune)', {
  mood: 'dark', Component: Spend, beats: [...Object.values(M), ...EXTRA],
  sfx: [['s101:fortyseven', 'pop', 0.08], ['s104:trillion', 'thud', 0.1]] })
