// ---------------------------------------------------------------- s125–s141: how Microsoft makes money today
// A) s125–s127 the hook's question mark returns over a closed bill; a mountain of cash $331.8 BILLION (YEAR TO JUNE
//              2026) shrinks into one big $100 bill on "one hundred dollars".
// B) s128–s132 the bill splits on the spoken numbers, each part sliding apart with its own picture: $39 CLOUD (a cloud
//              over a server), $31 WORK TOOLS (a page and a sheet), $5 WINDOWS + DEVICES (our window drawing), $25
//              EVERYTHING ELSE (a game pad, a profile card); on "smaller parts" the thin $5 part lifts and glows.
// C) s133–s137 the $100 bill again: on "people", "buildings", "machines" chunks peel off as costs (a figure, a building, a
//              server) and $47 stays (OPERATING PROFIT, BEFORE TAXES AND INVESTMENTS); a bag $133.7 BILLION FINAL PROFIT
//              with a small OPENAI GAINS coin; a cobalt cloud AZURE: $100 BILLION+, FIRST TIME.
// D) s138–s141 JULY 2026: two buildings, AGENTS AND INFRA (cloud + work tools) and DEVICES AND CONSUMER (Windows, Xbox,
//              ads); a tall bar ≈$77 BILLION and a short bar ≈$15.5 BILLION with a small down arrow (LAST 3 MONTHS).
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { Mini } from '../../rig/Mini'
import { Pad } from './hook'
import { BB, Bag, Bar, Block, Cal, Cash, Cloud, Coin, Defs, Desk, Doc, G, Grain, Hall, K, Mark, Shade, Tag, WinGlyph, cues, easeInOut, easeOut, fadeIn, lerp, on, pop, scene, span, clamp01 } from './kit'

const M = {
  answer125: 's125:answer', question125: 's125:question', start125: 's125:start',
  june126: 's126:june', brought126: 's126:brought', twentysix126: 's126:twentysix', three126: 's126:three', eight126: 's126:eight', billion126: 's126:billion',
  imagine127: 's127:imagine', pile127: 's127:pile', hundred127: 's127:hundred', split127: 's127:split', reports127: 's127:reports',
  thirtynine128: 's128:thirtynine', cloud128: 's128:cloud', azure128: 's128:azure', server128: 's128:server',
  thirtyone129: 's129:thirtyone', tools129: 's129:tools', word129: 's129:word', teams129: 's129:teams',
  five130: 's130:five', windows130: 's130:windows', devices130: 's130:devices',
  twentyfive131: 's131:twentyfive', everything131: 's131:everything', xbox131: 's131:xbox', linkedin131: 's131:linkedin', bing131: 's131:bing', home131: 's131:home',
  windows132: 's132:windows', smaller132: 's132:smaller', parts132: 's132:parts',
  keeps133: 's133:keeps', lot133: 's133:lot',
  costs134: 's134:costs', people134: 's134:people', buildings134: 's134:buildings', machines134: 's134:machines', fortyseven134: 's134:fortyseven', hundred134: 's134:hundred',
  operating135: 's135:operating', profit135: 's135:profit', main135: 's135:main', taxes135: 's135:taxes', investments135: 's135:investments',
  final136: 's136:final', higher136: 's136:higher', seven136: 's136:seven', billion136: 's136:billion', gains136: 's136:gains', stake136: 's136:stake',
  azure137: 's137:azure', hundred137: 's137:hundred', billion137: 's137:billion', first137: 's137:first',
  july138: 's138:july', twentysix138: 's138:twentysix', reporting138: 's138:reporting', two138: 's138:two', groups138: 's138:groups',
  agents139: 's139:agents', infra139: 's139:infra', tools139: 's139:tools', devices139: 's139:devices', consumer139: 's139:consumer', ads139: 's139:ads',
  three140: 's140:three', months140: 's140:months', business140: 's140:business', seventyseven140: 's140:seventyseven', billion140: 's140:billion',
  consumer141: 's141:consumer', half141: 's141:half', shrank141: 's141:shrank',
}
const EXTRA: string[] = ["s128:themselves","s129:businesses","s130:plus","s132:know","s134:after","s136:thirtythree"]

const PARTS = [
  { v: 39, label: '$39 CLOUD', color: K.cobalt },
  { v: 31, label: '$31 WORK TOOLS', color: K.tomato },
  { v: 5, label: '$5', color: '#7EA2F0' },
  { v: 25, label: '$25 EVERYTHING ELSE', color: K.sageD },
]

const Money: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, M)
  const AB = c('s128') - 4, BC = c('s133') - 4, CD = c('s138') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = fadeIn(f, CD)
  const shrink = easeInOut(span(f, t.pile127 - 4, t.hundred127 + 8))
  const at = [t.thirtynine128, t.thirtyone129, t.five130, t.twentyfive131]
  const W = 1500, X0 = 210
  const lift = on(f, t.smaller132 - 4, 12)
  const peel = [t.people134, t.buildings134, t.machines134]
  const keep = on(f, t.fortyseven134 - 2, 10)
  const bars = easeOut(span(f, t.seventyseven140 - 4, t.billion140 + 6)), bar2 = easeOut(span(f, t.half141 - 6, t.half141 + 6))
  return (
    <g>
      <Defs />
      {/* ---------------- A) $331.8 billion as one $100 bill ---------------- */}
      {A > 0 && <g opacity={A}>
        <Desk f={f} />
        <g opacity={on(f, t.question125 - 4, 8) * (1 - on(f, t.june126 - 4, 8))} transform={`translate(960 520) scale(${pop(f, t.question125 - 4, 12)})`}><circle r={150} fill={K.ink} /><text y={80} textAnchor="middle" fill="#fff" style={BB(250)}>?</text></g>
        {f >= t.june126 - 6 && <g opacity={on(f, t.june126 - 4, 8)}>
          <Cal x={260} y={380} s={0.6} top="YEAR TO JUNE" big="2026" o={on(f, t.twentysix126 - 2, 8)} />
          <g opacity={1 - shrink}>{Array.from({ length: 5 }, (_, k) => <Cash key={k} x={600 + k * 180} y={G} s={1} n={4 + [2, 5, 7, 4, 1][k]} o={on(f, t.brought126 + k * 3, 8)} />)}</g>
          <Tag x={960} y={330} text="$331.8 BILLION" size={66} bg={K.ink} o={on(f, t.billion126 - 2, 8) * (1 - shrink)} />
          {shrink > 0 && <g opacity={shrink} transform={`translate(960 600) scale(${lerp(0.4, 1, shrink)})`}><rect x={-560} y={-170} width={1120} height={340} rx={20} fill={K.sage} /><rect x={-540} y={-150} width={1080} height={300} rx={14} fill="none" stroke="#fff" strokeWidth={6} opacity={0.6} /><text y={50} textAnchor="middle" fill="#fff" style={BB(160)}>$100</text></g>}
        </g>}
      </g>}

      {/* ---------------- B) split the $100 ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <Desk f={f} window={false} />
        {(() => { let x = X0; return PARTS.map((p, k) => { const w = (W * p.v) / 100, gap = on(f, at[k] - 4, 12), dx = x + k * 26 * gap, up = k === 2 ? -90 * lift : 0; x += w
          const shown = on(f, at[k] - 2, 8)
          return <g key={k} transform={`translate(0 ${up})`}>
            <rect x={dx} y={450} width={w} height={300} rx={14} fill={shown ? p.color : K.sage} opacity={1} />
            <rect x={dx + 8} y={458} width={Math.max(0, w - 16)} height={50} rx={8} fill="#fff" opacity={0.18} />
            {k === 2 && lift > 0 && <rect x={dx - 10} y={440} width={w + 20} height={320} rx={18} fill="none" stroke={K.mustard} strokeWidth={8} opacity={lift} />}
            <g opacity={shown}>
              {k === 0 && <g transform={`translate(${dx + w / 2} 600)`}><Cloud x={0} y={-20} s={0.5} color="#fff" /><rect x={-50} y={40} width={100} height={60} rx={8} fill="#fff" opacity={0.85} /></g>}
              {k === 1 && <g><Doc x={dx + w / 2 - 70} y={600} s={0.5} kind="word" r={-6} /><Doc x={dx + w / 2 + 70} y={600} s={0.5} kind="sheet" r={6} /></g>}
              {k === 2 && <WinGlyph x={dx + w / 2} y={600} s={0.3} />}
              {k === 3 && <g><Pad x={dx + w / 2 - 70} y={620} s={0.65} /><Doc x={dx + w / 2 + 110} y={590} s={0.45} kind="profile" /></g>}
              <Tag x={k === 2 ? dx + w / 2 : dx + w / 2} y={k === 2 ? 360 : 820} text={p.label} size={k === 2 ? 46 : 40} bg={K.ink} />
            </g>
          </g> }) })()}
        <Tag x={960} y={950} text="WINDOWS ON NEW COMPUTERS + DEVICES" size={40} bg={'#4F72C9'} o={on(f, t.windows130 - 2, 8) * (1 - on(f, t.twentyfive131 - 4, 8))} />
        <Tag x={960} y={950} text="XBOX · LINKEDIN · BING ADS · OFFICE AT HOME" size={38} bg={K.sageD} o={on(f, t.xbox131 - 2, 8) * (1 - on(f, t.windows132 - 4, 8))} />
        <Tag x={960} y={950} text="ONE OF THE SMALLER PARTS" size={44} bg={K.mustardD} o={on(f, t.smaller132 - 2, 8)} />
      </g>}

      {/* ---------------- C) what it keeps: about $47 of every $100 ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <Desk f={f} />
        <g opacity={1 - on(f, t.final136 - 6, 8)}>
          <rect x={X0} y={460} width={W * 0.47} height={300} rx={14} fill={K.sage} />
          <rect x={X0 + 8} y={468} width={W * 0.47 - 16} height={50} rx={8} fill="#fff" opacity={0.18} />
          {peel.map((a, k) => { const p = easeInOut(span(f, a - 2, a + 18)), w = W * [0.2, 0.18, 0.15][k], x = X0 + W * 0.47 + W * [0, 0.2, 0.38][k]
            return <g key={k} transform={`translate(${p * 120} ${-p * 260})`} opacity={1 - p * 0.6}><rect x={x} y={460} width={w} height={300} rx={14} fill={K.inkL} />
              <g opacity={on(f, a - 2, 6)}>{k === 0 && <Mini look="worker" x={x + w / 2} y={700} scale={0.8} frame={f} seed={701} />}{k === 1 && <Block x={x + w / 2} y={720} w={140} h={200} color={K.beige} roof={K.ink2} />}{k === 2 && <g transform={`translate(${x + w / 2} 610)`}><rect x={-50} y={-90} width={100} height={180} rx={8} fill="#47507A" />{[0, 1, 2].map((j) => <circle key={j} cy={-50 + j * 50} r={8} fill={K.mustard} />)}</g>}</g></g> })}
          <Tag x={960} y={360} text="DAY-TO-DAY COSTS" size={44} bg={K.ink2} o={on(f, t.costs134 - 2, 8) * (1 - keep)} />
          <g opacity={keep}><text x={X0 + W * 0.235} y={650} textAnchor="middle" fill="#fff" style={BB(150)}>$47</text><Tag x={X0 + W * 0.235} y={360} text="KEPT, OF EVERY $100" size={44} bg={K.sageD} /></g>
          <Tag x={X0 + W * 0.235} y={850} text="OPERATING PROFIT" size={50} bg={K.ink} o={on(f, t.operating135 - 2, 8)} />
          <Tag x={X0 + W * 0.235} y={950} text="BEFORE TAXES AND INVESTMENTS" size={36} bg={K.ink2} o={on(f, t.taxes135 - 2, 8)} />
        </g>
        {f >= t.final136 - 8 && <g opacity={on(f, t.final136 - 6, 8)}>
          <g opacity={1 - on(f, t.azure137 - 6, 8)}>
            <Bag x={900} y={G} s={1.1} text="$133.7 BILLION" />
            <Tag x={900} y={G - 340} text="FINAL PROFIT" size={50} bg={K.ink} o={on(f, t.final136 - 2, 8)} />
            <Coin x={1300} y={G - 70} r={70} label="AI" o={on(f, t.gains136 - 4, 8)} />
            <Tag x={1300} y={G - 190} text="+ OPENAI GAINS" size={38} bg={K.sageD} o={on(f, t.gains136 - 2, 8)} />
          </g>
          {f >= t.azure137 - 8 && <g opacity={on(f, t.azure137 - 6, 8)}><Hall x={960} y={G} s={0.8} f={f} /><Cloud x={960} y={360} s={1} label="AZURE" /><Tag x={960} y={540} text="$100 BILLION+ · FIRST TIME" size={48} bg={K.ink} o={on(f, t.billion137 - 2, 8)} /></g>}
        </g>}
      </g>}

      {/* ---------------- D) the two new groups ---------------- */}
      {Ds > 0 && <g opacity={Ds}>
        <Desk f={f} />
        <Cal x={250} y={360} s={0.6} top="FROM JULY" big="2026" o={on(f, t.twentysix138 - 2, 8)} />
        <Block x={700} y={G} w={420} h={520} color={K.cobaltL} roof={K.cobaltD} lit={0.6} o={on(f, t.agents139 - 4, 8)} />
        <Tag x={700} y={G - 600} text="AGENTS AND INFRA" size={44} bg={K.cobaltD} o={on(f, t.infra139 - 2, 8)} />
        <Tag x={700} y={G + 60} text="CLOUD + WORK TOOLS" size={34} bg={K.ink} o={on(f, t.tools139 - 2, 8) * (1 - bars)} />
        <Block x={1360} y={G} w={360} h={320} color={K.sageL} roof={K.sageD} lit={0.5} o={on(f, t.devices139 - 4, 8)} />
        <Tag x={1360} y={G - 400} text="DEVICES AND CONSUMER" size={42} bg={K.sageD} o={on(f, t.consumer139 - 2, 8)} />
        <Tag x={1360} y={G + 60} text="WINDOWS · XBOX · ADS" size={34} bg={K.ink} o={on(f, t.ads139 - 2, 8) * (1 - bar2)} />
        <Tag x={1660} y={300} text="LAST 3 MONTHS" size={38} bg={K.ink2} o={on(f, t.months140 - 2, 8)} />
        {bars > 0 && <g><rect x={640} y={G - 420 * bars} width={120} height={420 * bars} rx={10} fill={K.cobalt} opacity={0.9} /><Tag x={700} y={G - 420 * bars - 50} text="≈$77 BILLION" size={44} bg={K.cobaltD} /></g>}
        {bar2 > 0 && <g><rect x={1300} y={G - 100 * bar2} width={120} height={100 * bar2} rx={10} fill={K.sageD} /><Tag x={1360} y={G - 100 * bar2 - 50 - 40} text="≈$15.5 BILLION" size={40} bg={K.sageD} /><path d="M1480 700 L1480 780 M1455 755 L1480 785 L1505 755" stroke={K.tomato} strokeWidth={10} fill="none" strokeLinecap="round" opacity={on(f, t.shrank141 - 2, 8)} /></g>}
      </g>}

      <Headline f={f} lines={[[t.answer125, 'BACK TO THE QUESTION', K.ink, 104], [t.split127, 'SPLIT THE $100', K.ink, 110], [t.keeps133, 'WHAT IT KEEPS', K.ink, 110], [t.final136, 'THE FINAL PROFIT', K.ink, 110], [t.azure137, 'AZURE ALONE', K.ink, 110], [t.two138, 'TWO GROUPS', K.ink, 110]]} />
      <Mark f={f} at={EXTRA.map(c)} />
      <Grain />
    </g>
  )
}

export const MW_MONEY = makePiece('mw-money', 'How Microsoft makes money today: a big question mark; YEAR TO JUNE 2026 cash piles ($331.8 BILLION) shrink into one $100 bill; the bill splits on the spoken numbers into $39 CLOUD (cloud over a server), $31 WORK TOOLS (a page and a sheet), a thin $5 with our window drawing (WINDOWS ON NEW COMPUTERS + DEVICES) and $25 EVERYTHING ELSE (a game pad and profile card; XBOX · LINKEDIN · BING ADS · OFFICE AT HOME); the $5 part lifts with a gold ring (ONE OF THE SMALLER PARTS); DAY-TO-DAY COSTS peel off the bill as a figure, a building and a server, leaving $47 (KEPT, OF EVERY $100; OPERATING PROFIT; BEFORE TAXES AND INVESTMENTS); a bag $133.7 BILLION FINAL PROFIT with an AI coin (+ OPENAI GAINS); an AZURE cloud over a data-center hall ($100 BILLION+ · FIRST TIME); FROM JULY 2026 two buildings AGENTS AND INFRA (CLOUD + WORK TOOLS) and DEVICES AND CONSUMER (WINDOWS · XBOX · ADS), a tall bar ≈$77 BILLION and a short bar ≈$15.5 BILLION with a small down arrow (LAST 3 MONTHS)', {
  mood: 'light', Component: Money, beats: [...Object.values(M), ...EXTRA],
  sfx: [['s128:thirtynine', 'pop', 0.06], ['s134:fortyseven', 'ding', 0.08]] })
