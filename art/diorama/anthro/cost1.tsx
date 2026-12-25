// ---------------------------------------------------------------- s46–s53: the cost of a brain (computer power, 2023, FTX)
// A) s46–s48  a night chip hall: rows of server racks light up on "computer power"; cables run from the lantern to the
//             racks on "training"; more racks slide in on "enormous numbers"; a big chip glows on "chips"; the hall's
//             roof outline (DATA CENTER) on "centers"; three lanterns, each with a bigger rack block, on "smarter"/"more".
// B) s49–s50  2023 on a paper table: a short coin stack $41M EARNED; a tall stack $433M ON COMPUTER POWER grows beside it;
//             then one coin IN against a row of ten coins OUT dropping one by one on "ten".
// C) s51–s53  a cash tank drains into the racks on "raising money"; 2022: a crypto tower FTX hands down a $500M bag;
//             the tower cracks and falls apart on "collapsed".
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person } from '../aimoney/common'
import { BB, Bag, Cal, Chip, Coin, CoinStack, Cut, Day, Defs, G, Grain, K, Lantern, Mark, Night, Rack, Room, Tag, cues, easeInOut, fadeIn, lerp, on, pop, rnd, scene, span, clamp01 } from './kit'

const M = {
  thing46: 's46:thing', computer46: 's46:computer', power46: 's46:power',
  training47: 's47:training', running47: 's47:running', enormous47: 's47:enormous', chips47: 's47:chips', giant47: 's47:giant', centers47: 's47:centers',
  every48: 's48:every', smarter48: 's48:smarter', version48: 's48:version', more48: 's48:more',
  twentythree49: 's49:twentythree', earned49: 's49:earned', fortyone49: 's49:fortyone', spent49: 's49:spent', thirtythree49: 's49:thirtythree', alone49: 's49:alone',
  ten50: 's50:ten', computers50: 's50:computers', one50: 's50:one', came50: 's50:came',
  company51: 's51:company', raising51: 's51:raising', money51: 's51:money',
  twentytwo52: 's52:twentytwo', five52: 's52:five', million52: 's52:million', crypto52: 's52:crypto', ftx52: 's52:ftx',
  later53: 's53:later', year53: 's53:year', collapsed53: 's53:collapsed',
}
const EXTRA: string[] = []

const Cost1: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, M)
  const AB = c('s49') - 4, BC = c('s51') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = fadeIn(f, BC)
  const racks = Math.floor(lerp(3, 9, easeInOut(span(f, t.enormous47 - 4, t.chips47))) + 0.001)
  const fam = on(f, t.smarter48 - 6, 10)
  const tall = easeInOut(span(f, t.spent49, t.alone49 + 6))
  const drain = span(f, t.raising51 - 10, t.money51 + 30)
  const fall = easeInOut(span(f, t.collapsed53 - 4, t.collapsed53 + 24))
  return (
    <g>
      <Defs />
      {/* ---------------- A) computer power ---------------- */}
      {A > 0 && <g opacity={A}>
        <Night f={f} skyline={false} />
        <g opacity={1 - fam}>
          <path d={`M120 ${G - 560} L960 ${G - 700} L1800 ${G - 560}`} stroke={K.navyL} strokeWidth={14} fill="none" opacity={on(f, t.centers47 - 4, 10)} />
          <Tag x={960} y={G - 640} text="A DATA CENTER" size={44} bg={K.navyL} o={on(f, t.centers47 - 2, 8)} />
          {Array.from({ length: racks }, (_, k) => <Rack key={k} x={300 + k * 165} y={G} s={0.85} f={f} seed={k} lit={on(f, t.computer46 - 4 + k * 2, 8)} o={on(f, k < 3 ? t.thing46 - 4 : t.enormous47 - 6 + (k - 3) * 3, 8)} />)}
          <g opacity={on(f, t.training47 - 4, 8)}>
            <Lantern x={160} y={480} s={0.42} f={f} />
            {[0, 1, 2].map((k) => <path key={k} d={`M210 ${520 + k * 20} Q${250 + k * 40} ${700} ${300 + k * 165} ${G - 520}`} stroke={K.gold} strokeWidth={6} fill="none" strokeDasharray={`${900 * span(f, t.training47, t.running47 + 20)} 900`} opacity={0.8} />)}
          </g>
          <Chip x={960} y={380} s={1.1} glow={on(f, t.chips47 - 2, 10)} o={on(f, t.chips47 - 4, 8) * (1 - on(f, t.giant47 + 4, 8))} />
        </g>
        {fam > 0.01 && <g opacity={fam}>
          {[[420, 0.35, 2], [960, 0.5, 4], [1500, 0.7, 7]].map(([x, s, n], k) => <g key={k} opacity={on(f, t.smarter48 - 6 + k * 6, 8)}>
            {Array.from({ length: n as number }, (_, j) => <Rack key={j} x={(x as number) - ((n as number) - 1) * 32 + j * 64} y={G} s={0.42} f={f} seed={j + k * 7} />)}
            <Lantern x={x as number} y={G - 340 - (s as number) * 120} s={s as number} f={f + k * 30} />
          </g>)}
          <Tag x={1500} y={G + 70} text="MORE POWER EACH TIME" size={44} bg={K.terra} o={on(f, t.more48 - 2, 8)} />
        </g>}
      </g>}

      {/* ---------------- B) 2023: $41M in, $433M on computers ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <Room wall="#F0E4CF" window={false} />
        <Cal x={250} y={330} s={0.85} top="THE YEAR" big="2023" o={on(f, t.twentythree49 - 4, 10)} />
        <g opacity={1 - on(f, t.ten50 - 6, 10)}>
          <Cut d={8}><rect x={480} y={G - 30} width={1200} height={30} rx={10} fill="#A9744A" /></Cut>
          <CoinStack x={760} y={G - 60} n={on(f, t.fortyone49 - 2, 8) * 2} r={70} />
          <Tag x={760} y={G + 80} text="$41M EARNED" size={52} bg={K.sageD} o={on(f, t.fortyone49, 8)} />
          <CoinStack x={1300} y={G - 60} n={tall * 21} r={70} />
          <Rack x={1560} y={G - 30} s={0.6} f={f} o={on(f, t.computer46 > 0 ? t.spent49 : 0, 8)} />
          <Tag x={1300} y={G + 80} text="$433M ON COMPUTER POWER" size={52} bg={K.terra} o={on(f, t.thirtythree49, 8)} />
        </g>
        {f >= t.ten50 - 10 && <g opacity={on(f, t.ten50 - 6, 10)}>
          <Coin x={420} y={560} r={80} />
          <Tag x={420} y={720} text="$1 IN" size={56} bg={K.sageD} o={on(f, t.one50 - 2, 8)} />
          {Array.from({ length: 10 }, (_, k) => { const a = t.ten50 + k * 2; return <Coin key={k} x={760 + (k % 5) * 200} y={lerp(200, 480 + Math.floor(k / 5) * 190, easeInOut(span(f, a, a + 10)))} r={80} o={on(f, a, 4)} /> })}
          <Tag x={1160} y={900} text="MORE THAN $10 OUT" size={56} bg={K.terra} o={on(f, t.computers50 - 2, 8)} />
        </g>}
      </g>}

      {/* ---------------- C) raising money: FTX, then the fall ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <Night f={f} />
        <g opacity={1 - on(f, t.twentytwo52 - 6, 8)}>
          <Cut d={8}><rect x={620} y={260} width={300} height={440} rx={30} fill={K.skyL} opacity={0.25} /></Cut>
          <rect x={640} y={280 + 400 * drain} width={260} height={400 * (1 - drain)} rx={20} fill={K.gold} />
          <text x={770} y={240} textAnchor="middle" fill={K.paperL} style={BB(54)}>CASH</text>
          <path d="M920 640 Q1060 640 1100 760" stroke={K.gold} strokeWidth={22} fill="none" opacity={drain < 1 ? 0.9 : 0.3} />
          {[0, 1, 2].map((k) => <Rack key={k} x={1200 + k * 170} y={G} s={0.7} f={f} seed={k + 30} />)}
          <Person f={f} who="investor" beats={[[0, 'idle', 'worried'], [t.raising51, 'nervous', 'worried']]} x={360} y={1045} s={0.7} />
          <Tag x={770} y={780} text="KEEP RAISING MONEY" size={44} bg={K.terra} o={on(f, t.raising51 - 2, 8)} />
        </g>
        {f >= t.twentytwo52 - 10 && <g opacity={on(f, t.twentytwo52 - 6, 8)}>
          <Cal x={280} y={340} s={0.85} top="THE YEAR" big="2022" color={K.navyL} />
          {/* # the FTX tower: blocks that fall apart on "collapsed" */}
          {Array.from({ length: 7 }, (_, k) => { const dx = (rnd(k) - 0.5) * 700 * fall, dy = fall * (G - (G - 90 - k * 90)) * (0.6 + rnd(k + 5) * 0.4), r = (rnd(k + 9) - 0.5) * 120 * fall
            return <g key={k} transform={`translate(${1300 + dx} ${G - 45 - k * 90 + dy}) rotate(${r})`} opacity={on(f, t.crypto52 - 6, 8)}><Cut d={6}><rect x={-140} y={-44} width={280} height={88} rx={8} fill={k % 2 ? K.plum : K.plumL} /></Cut>{k === 6 && <text y={20} textAnchor="middle" fill="#fff" style={BB(64, 6)}>FTX</text>}</g> })}
          <g transform={`translate(${lerp(1300, 760, easeInOut(span(f, t.five52 - 4, t.million52 + 14)))} ${lerp(320, G + 20, easeInOut(span(f, t.five52 - 4, t.million52 + 14)))})`} opacity={on(f, t.five52 - 4, 8)}><Bag x={0} y={0} s={0.8} text="$500M" /></g>
          <g opacity={on(f, t.collapsed53 + 4, 8)}>{[0, 1, 2].map((k) => <path key={k} d={`M${1200 + k * 90} ${G - 20} q20 -60 0 -120`} stroke={K.paperL} strokeWidth={10} fill="none" opacity={0.5} />)}</g>
          <Tag x={1300} y={G + 80} text="COLLAPSED" size={56} bg={K.red} o={on(f, t.collapsed53, 8)} />
        </g>}
      </g>}

      <Headline f={f} lines={[[t.computer46, 'COMPUTER POWER', K.paperL, 108], [t.twentythree49, 'THE MONEY IN 2023', K.ink, 100], [t.company51, 'MORE MONEY, PLEASE', K.paperL, 100], [t.crypto52, 'A CRYPTO EXCHANGE', K.paperL, 100]]} />
      <Mark f={f} at={EXTRA.map(c)} />
      <Grain />
    </g>
  )
}

export const AN_COST1 = makePiece('an-cost1', 'The cost of a brain: a navy night chip hall where rows of server racks light up, gold cables run from the lantern to the racks, more racks slide in, a big chip glows and a DATA CENTER roof outline appears; three lanterns each with a bigger block of racks (MORE POWER EACH TIME); 2023: a short coin stack $41M EARNED beside a tall stack $433M ON COMPUTER POWER, then one coin $1 IN against ten coins dropping (MORE THAN $10 OUT); a cash tank drains into the racks (KEEP RAISING MONEY); 2022: a plum crypto tower FTX lowers a $500M bag, then its blocks fall apart (COLLAPSED)', {
  mood: 'dark', Component: Cost1, beats: [...Object.values(M), ...EXTRA],
  sfx: [['s50:ten', 'coin', 0.08], ['s53:collapsed', 'crack', 0.1]] })
