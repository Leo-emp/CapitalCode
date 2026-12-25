// ---------------------------------------------------------------- s54–s66: big tech money, why they agree, how a valuation works
// A) s54–s55  two giant paper towers AMAZON and GOOGLE; a crate $8B slides from Amazon on "eight", a crate ~$3B from
//             Google on "three", both into the small Anthropic office.
// B) s56–s58  why? 1) a share certificate goes up to each tower on "share"; 2) coins go from Anthropic to the towers'
//             cloud racks on "buys", and the lantern rides out through a paper cloud to customers on "sells" / "clouds".
// C) s59–s63  rising price tags climb a staircase ("paying more each time"); February 2026: a big company pie $380B;
//             investors bring a $30B bag on "thirty"; the 8% slice is marked on "percent" and lifted out on "cents"
//             (8¢ OF EVERY $1).
// D) s64–s66  three months later the pie swells to $965B on "sixtyfive"; on "spending more than it earned" coins pour
//             out of a bucket faster than in; on "who was paying" a row of customers lines up with coins.
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person } from '../aimoney/common'
import { Mini } from '../../rig/Mini'
import { BB, Bag, Building, Cal, Coin, Cut, Day, Defs, G, Grain, K, Lantern, Mark, Pie, Rack, Room, Share, Tag, cues, easeInOut, fadeIn, lerp, on, pop, scene, span, clamp01 } from './kit'

const M = {
  after54: 's54:after', biggest54: 's54:biggest', tech54: 's54:tech', world54: 's54:world',
  amazon55: 's55:amazon', eight55: 's55:eight', google55: 's55:google', three55: 's55:three',
  why56: 's56:why', agree56: 's56:agree', two56: 's56:two', reasons56: 's56:reasons',
  first57: 's57:first', share57: 's57:share', company57: 's57:company',
  second58: 's58:second', buys58: 's58:buys', power58: 's58:power', sells58: 's58:sells', clouds58: 's58:clouds',
  investors59: 's59:investors', paying59: 's59:paying', more59: 's59:more', time59: 's59:time',
  works60: 's60:works', step60: 's60:step',
  february61: 's61:february', thirty61: 's61:thirty', valued61: 's61:valued', whole61: 's61:whole', eighty61: 's61:eighty',
  divided62: 's62:divided', eighty62: 's62:eighty', eight62: 's62:eight', percent62: 's62:percent',
  bought63: 's63:bought', cents63: 's63:cents', dollar63: 's63:dollar', worth63: 's63:worth',
  months64: 's64:months', round64: 's64:round', sixtyfive64: 's64:sixtyfive',
  pay65: 's65:pay', spending65: 's65:spending', more65: 's65:more', earned65: 's65:earned',
  answer66: 's66:answer', paying66: 's66:paying', much66: 's66:much',
}
const EXTRA: string[] = ["s61:twentysix","s61:dollars","s63:billion","s65:why"]

// # a wooden crate with an amount stencilled on it
const Crate: React.FC<{ x: number; y: number; s?: number; o?: number; text: string }> = ({ x, y, s = 1, o = 1, text }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}><Cut d={6}><rect x={-120} y={-170} width={240} height={170} rx={10} fill="#C98E5C" /></Cut>
    {[0, 1, 2].map((k) => <rect key={k} x={-120} y={-160 + k * 56} width={240} height={10} fill="#9B653B" />)}<rect x={-110} y={-110} width={220} height={70} rx={8} fill={K.paperL} /><text y={-58} textAnchor="middle" fill={K.ink} style={BB(60)}>{text}</text></g>
)
// # a paper cloud
const CloudP: React.FC<{ x: number; y: number; s?: number; o?: number; label?: string }> = ({ x, y, s = 1, o = 1, label }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}><Cut d={6}><path d="M-200 60 Q-220 -20 -140 -30 Q-130 -110 -40 -100 Q20 -160 100 -100 Q190 -110 190 -20 Q250 10 200 60 Z" fill={K.skyL} /></Cut>{label && <text y={30} textAnchor="middle" fill={K.skyD} style={BB(46)}>{label}</text>}</g>
)

const Cost2: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, M)
  const AB = c('s56') - 4, BC = c('s59') - 4, CD = c('s64') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = fadeIn(f, CD)
  const amz = easeInOut(span(f, t.eight55 - 4, t.eight55 + 22)), goo = easeInOut(span(f, t.three55 - 4, t.three55 + 22))
  const ride = easeInOut(span(f, t.sells58 - 4, t.clouds58 + 16))
  const pull = easeInOut(span(f, t.cents63 - 6, t.dollar63 + 10))
  const swell = easeInOut(span(f, t.round64, t.sixtyfive64 + 10))
  return (
    <g>
      <Defs />
      {/* ---------------- A) Amazon and Google put money in ---------------- */}
      {A > 0 && <g opacity={A}>
        <Day f={f} />
        <Building x={300} y={G} w={420} h={680} sign="AMAZON" roof={K.gold} color="#E8DCC6" o={on(f, t.biggest54 - 6, 10)} />
        <Building x={1620} y={G} w={420} h={640} sign="GOOGLE" roof={K.sky} color="#DDE6EA" o={on(f, t.tech54 - 4, 10)} />
        <Building x={960} y={G} w={360} h={300} sign="ANTHROPIC" roof={K.terra} o={on(f, t.after54 - 4, 10)} />
        <Crate x={lerp(330, 760, amz)} y={lerp(420, G, amz)} text="$8B" o={on(f, t.eight55 - 4, 8)} />
        <Crate x={lerp(1590, 1160, goo)} y={lerp(420, G, goo)} text="~$3B" o={on(f, t.three55 - 4, 8)} />
      </g>}

      {/* ---------------- B) why they agree: a share + buying their computer power ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <Day f={f} />
        <Building x={300} y={G} w={420} h={680} sign="AMAZON" roof={K.gold} color="#E8DCC6" />
        <Building x={1620} y={G} w={420} h={640} sign="GOOGLE" roof={K.sky} color="#DDE6EA" />
        <Building x={960} y={G} w={360} h={300} sign="ANTHROPIC" roof={K.terra} />
        {[0, 1].map((k) => { const p = easeInOut(span(f, t.share57 - 4 + k * 4, t.company57 + 14 + k * 4)); return <Share key={k} x={lerp(960, k ? 1620 : 300, p)} y={lerp(540, 300, p)} s={0.7} text="SHARE" o={on(f, t.share57 - 4 + k * 4, 6) * (1 - on(f, t.second58, 8))} /> })}
        <g opacity={on(f, t.second58 - 2, 8)}>
          {[0, 1].map((k) => <g key={k}><Rack x={k ? 1500 : 180} y={G} s={0.5} f={f} seed={k + 50} /><Rack x={k ? 1740 : 420} y={G} s={0.5} f={f} seed={k + 52} /></g>)}
          {Array.from({ length: 6 }, (_, k) => { const p = span(f, t.buys58 + (k % 3) * 6, t.buys58 + (k % 3) * 6 + 24); const to = k < 3 ? 300 : 1620; return p > 0 && p < 1 && <Coin key={k} x={lerp(960, to, p)} y={lerp(700, 620, p) - Math.sin(p * Math.PI) * 160} r={34} spin={f / 5} /> })}
          <Tag x={960} y={G + 80} text="BUYS THEIR COMPUTER POWER" size={44} bg={K.ink} o={on(f, t.buys58 - 2, 8) * (1 - on(f, t.sells58 - 4, 8))} />
        </g>
        <g opacity={on(f, t.sells58 - 4, 8)}>
          <CloudP x={960} y={330} s={1.1} label="THE CLOUD" />
          <Lantern x={lerp(960, 1170, ride)} y={lerp(640, 330, ride)} s={0.3} f={f} />
          {[0, 1, 2, 3].map((k) => <Mini key={k} look={['zoe', 'max', 'worker', 'owner'][k]} x={720 + k * 160} y={G + 140} scale={0.7} frame={f} seed={k + 140} mood="happy" />).filter((_, k) => f >= t.clouds58 - 4 + k * 3)}
          <Tag x={960} y={G + 80} text="SOLD THROUGH THEIR CLOUDS" size={44} bg={K.skyD} o={on(f, t.clouds58 - 2, 8)} />
        </g>
      </g>}

      {/* ---------------- C) how a valuation works ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <Room wall="#F2E6D2" window={false} />
        <g opacity={1 - on(f, t.february61 - 6, 8)}>
          {Array.from({ length: 4 }, (_, k) => <g key={k} opacity={on(f, t.investors59 + k * 6, 8)}><Cut d={6}><rect x={420 + k * 300} y={G - (k + 1) * 140} width={300} height={(k + 1) * 140} fill={K.paper3} /></Cut>
            <g transform={`translate(${570 + k * 300} ${G - (k + 1) * 140 - 70}) rotate(${-8 + 4 * Math.sin(f / 10 + k)})`}><Cut d={4}><path d="M-70 -40 L60 -40 L90 0 L60 40 L-70 40 Z" fill={K.gold} /></Cut><circle cx={60} r={8} fill={K.paperL} /><text x={-10} y={16} textAnchor="middle" fill={K.ink} style={BB(46)}>{'$'.repeat(k + 1)}</text></g></g>)}
          <Tag x={960} y={G + 80} text="A HIGHER PRICE EACH TIME" size={46} bg={K.ink} o={on(f, t.more59 - 2, 8)} />
        </g>
        {f >= t.february61 - 10 && <g opacity={on(f, t.february61 - 6, 8)}>
          <Cal x={250} y={330} s={0.8} top="FEBRUARY" big="2026" />
          <Pie x={1100} y={560} r={300} slice={on(f, t.percent62 - 6, 10) * 0.079} pull={pull * 110} o={on(f, t.valued61 - 6, 10)} />
          <Tag x={1100} y={940} text="WHOLE COMPANY: $380B" size={54} bg={K.terra} o={on(f, t.eighty61 - 2, 8)} />
          <g transform={`translate(${lerp(300, 520, on(f, t.thirty61, 14))} 760)`} opacity={on(f, t.thirty61 - 4, 8) * (1 - on(f, t.divided62 - 6, 8))}><Bag x={0} y={120} s={0.7} text="$30B" /></g>
          <Tag x={420} y={720} text="30 ÷ 380 ≈ 8%" size={60} bg={K.ink} o={on(f, t.divided62 - 2, 8) * (1 - on(f, t.cents63 - 6, 8))} />
          <g opacity={on(f, t.cents63 - 4, 8)}><Coin x={420} y={640} r={90} label="$1" /><Tag x={420} y={800} text="8¢ OF EVERY $1" size={54} bg={K.goldD} /></g>
        </g>}
      </g>}

      {/* ---------------- D) $965B three months later — but spending more than it earned ---------------- */}
      {Ds > 0 && <g opacity={Ds}>
        <Room wall="#F2E6D2" window={false} />
        <g opacity={1 - on(f, t.pay65 - 6, 8)}>
          <Cal x={250} y={330} s={0.8} top="MAY" big="2026" />
          <Pie x={1100} y={560} r={lerp(300, 380, swell)} slice={0} o={1} />
          <Tag x={1100} y={980} text="$965B" size={70} bg={K.terra} o={on(f, t.sixtyfive64 - 2, 8)} />
        </g>
        {f >= t.pay65 - 10 && <g opacity={on(f, t.pay65 - 6, 8) * (1 - on(f, t.answer66 - 6, 8))}>
          <Person f={f} who="investor" beats={[[0, 'think', 'thinking'], [t.spending65, 'scratchHead', 'worried']]} x={380} y={1045} s={0.72} />
          <g transform="translate(1120 0)">
            <Cut d={8}><path d="M-200 420 L200 420 L170 820 L-170 820 Z" fill={K.paper3} /></Cut>
            <rect x={-150} y={lerp(470, 720, span(f, t.spending65, t.earned65 + 20))} width={300} height={lerp(330, 80, span(f, t.spending65, t.earned65 + 20))} fill={K.gold} />
            {[0, 1].map((k) => { const p = (f / 26 + k * 0.5) % 1; return <Coin key={k} x={-60 + 120 * k} y={lerp(220, 460, p)} r={32} o={1 - p} /> })}
            {[0, 1, 2, 3].map((k) => { const p = (f / 14 + k * 0.25) % 1; return <Coin key={k} x={200 + p * 260} y={760 + p * 120} r={32} o={on(f, t.spending65 - 4, 6) * (1 - p)} /> })}
            <Tag x={-300} y={300} text="IN" size={50} bg={K.sageD} /><Tag x={330} y={980} text="OUT: MORE" size={50} bg={K.red} o={on(f, t.more65 - 2, 8)} />
          </g>
        </g>}
        {f >= t.answer66 - 10 && <g opacity={on(f, t.answer66 - 6, 8)}>
          <Building x={1500} y={G} w={340} h={300} sign="ANTHROPIC" roof={K.terra} />
          {Array.from({ length: 6 }, (_, k) => <g key={k} opacity={on(f, t.paying66 - 6 + k * 3, 6)}><Mini look={['buyer', 'owner', 'zoe', 'worker', 'max', 'investorF'][k]} x={260 + k * 170} y={G + 120} scale={1} frame={f} seed={k + 160} /><Coin x={300 + k * 170} y={G - 60} r={28} /></g>)}
          <Tag x={760} y={G - 200} text="WHO PAYS, AND HOW MUCH?" size={50} bg={K.ink} o={on(f, t.much66 - 2, 8)} />
        </g>}
      </g>}

      <Headline f={f} lines={[[t.biggest54, 'THE GIANTS PAY IN', K.ink, 104], [t.why56, 'WHY WOULD THEY AGREE?', K.ink, 100], [t.investors59, 'HOW A PRICE IS SET', K.ink, 100], [t.months64, 'THREE MONTHS LATER', K.ink, 100], [t.pay65, 'WHY PAY THAT MUCH?', K.ink, 100]]} until={t.answer66 - 6} />
      <Mark f={f} at={EXTRA.map(c)} />
      <Grain />
    </g>
  )
}

export const AN_COST2 = makePiece('an-cost2', 'Big tech pays in: two giant paper towers AMAZON and GOOGLE slide crates $8B and ~$3B into a small ANTHROPIC office; why they agree: share certificates rise to each tower, coins fly from Anthropic to the towers server racks (BUYS THEIR COMPUTER POWER), the lantern rides up into a paper cloud to a row of customers (SOLD THROUGH THEIR CLOUDS); price tags climb a staircase ($ to $$$$); February 2026: a terracotta company pie WHOLE COMPANY: $380B, a $30B bag, 30 ÷ 380 ≈ 8%, the gold 8% slice lifts out, 8¢ OF EVERY $1; May 2026: the pie swells to $965B; a bucket with coins draining out faster than in (OUT: MORE); a row of customers holding coins lines up at the office (WHO PAYS, AND HOW MUCH?)', {
  mood: 'light', Component: Cost2, beats: [...Object.values(M), ...EXTRA],
  sfx: [['s55:eight', 'thud', 0.08], ['s55:three', 'thud', 0.08], ['s63:cents', 'coin', 0.08]] })
