// ---------------------------------------------------------------- s28–s34: the 2008 crisis and Christmas Eve
// A) s28      a stormy sky over a row of small young companies; a big INVESTORS money tap above them slows to a drip,
//             their buckets stay empty.
// B) s29      the dark workshop; Musk steps up to the door as a CEO plate slides onto it: OCTOBER 2008.
// C) s30–s32  snowy night: a DEC 24 calendar and a wall clock racing to 6:00; a FUNDING paper gets its stamp on "came
//             in"; three day-cards (3 days to bankruptcy); Musk turns out his empty pockets, a friend hands him RENT.
// D) s33–s34  the blueprint road forks in two: BORROW (a bank with a cheque) and SELL PIECES (a pie losing slices).
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person } from '../aimoney/common'
import { EXTRA } from './extra'
import { CalPage, Cheque, Clock, Drafting, Mark, SharePie, Tag, TDefs, TGrain, T, WinterNight, cues, fadeIn, scene, FLOOR, draw } from './kit'

const K = {
  crisis28: 's28:crisis', hit28: 's28:hit', cash28: 's28:cash', young28: 's28:young', hard28: 's28:hard', find28: 's28:find',
  october29: 's29:october', musk29: 's29:musk', boss29: 's29:boss', chief29: 's29:chief', executive29: 's29:executive',
  december30: 's30:december', running30: 's30:running', later30: 's30:later', funding30: 's30:funding', six30: 's30:six', evening30: 's30:evening', christmas30: 's30:christmas',
  words31: 's31:words', last31: 's31:last', hour31: 's31:hour', possible31: 's31:possible', three31: 's31:three', bankruptcy31: 's31:bankruptcy',
  put32: 's32:put', all32: 's32:all', borrowed32: 's32:borrowed', friends32: 's32:friends', rent32: 's32:rent',
  loses33: 's33:loses', year33: 's33:year', survive33: 's33:survive', step33: 's33:step',
  borrowed34: 's34:borrowed', sold34: 's34:sold', pieces34: 's34:pieces',
}

const Crisis: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s29') - 4, BC = c('s30') - 4, CD = c('s33') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = fadeIn(f, CD)
  const flow = 1 - easeInOut(span(f, t.hit28, t.hard28 + 6))
  const clockM = lerp(0, 18 * 60, easeInOut(span(f, t.running30, t.six30 + 4)))
  const stamp = span(f, t.funding30 + 4, t.funding30 + 12)
  const fork = span(f, t.borrowed34 - 20, t.pieces34 + 10)
  return (
    <g>
      <TDefs />
      {/* ---------------- A) the money tap dries up ---------------- */}
      {A > 0 && <g opacity={A}>
        <WinterNight f={f} />
        {[[480, 210], [900, 170], [1380, 220]].map(([x, y], k) => <g key={k} opacity={on(f, t.crisis28 - 4 + k * 4, 10)}><ellipse cx={x} cy={y} rx={240} ry={80} fill="#3A4C6E" /><ellipse cx={x - 110} cy={y + 30} rx={150} ry={60} fill="#2E3E5C" /><ellipse cx={x + 120} cy={y + 24} rx={160} ry={64} fill="#33445F" /></g>)}
        {f > t.hit28 && f < t.hit28 + 8 && <rect width={1920} height={1080} fill="#fff" opacity={0.25} />}
        <g transform="translate(960 330)"><rect x={-260} y={-40} width={520} height={60} rx={20} fill="url(#tz-steel)" /><rect x={-40} y={20} width={80} height={70} rx={10} fill="url(#tz-steel)" />
          <Tag x={0} y={-70} text="INVESTORS' MONEY" size={42} bg={T.sunD} o={on(f, t.cash28 - 4, 8)} />
          {Array.from({ length: 6 }, (_, k) => { const y = ((f * 6 + k * 70) % 420) + 100; return <ellipse key={k} cx={0} cy={y} rx={20 * flow + 6} ry={26 * flow + 6} fill={T.sun} opacity={y < 100 + 420 * flow + 30 ? 0.9 : 0} /> })}</g>
        {[460, 760, 1160, 1460].map((x, k) => <g key={x} opacity={on(f, t.young28 - 4 + k * 3, 8)}>
          <rect x={x - 90} y={FLOOR - 200} width={180} height={200} fill={['#E8D3C9', '#D7E4EA', '#E9D7C0', '#DCE7D9'][k]} /><rect x={x - 30} y={FLOOR - 90} width={60} height={90} fill="#5A473E" />
          <path d={`M${x - 60} ${FLOOR - 320} L${x + 60} ${FLOOR - 320} L${x + 46} ${FLOOR - 230} L${x - 46} ${FLOOR - 230} Z`} fill="url(#tz-steel)" />
          <Tag x={x} y={FLOOR + 60} text="START-UP" size={34} bg={T.ink} /></g>)}
        <Tag x={960} y={500} text="CASH IS HARD TO FIND" size={50} bg={T.red} o={on(f, t.hard28, 8)} />
      </g>}
      {/* ---------------- B) Musk becomes the boss ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <WinterNight f={f} />
        <g transform="translate(1100 0)"><rect x={-360} y={FLOOR - 420} width={720} height={420} fill="#3A2F2A" /><path d={`M-400 ${FLOOR - 420} L0 ${FLOOR - 580} L400 ${FLOOR - 420} Z`} fill="#2A211E" />
          <rect x={-90} y={FLOOR - 260} width={180} height={260} fill="#FFD98A" /><rect x={-280} y={FLOOR - 340} width={140} height={110} rx={6} fill="#FFD98A" opacity={0.7} /><rect x={140} y={FLOOR - 340} width={140} height={110} rx={6} fill="#FFD98A" opacity={0.7} />
          <g transform={`translate(0 ${lerp(-80, 0, on(f, t.chief29 - 2, 10))})`} opacity={on(f, t.chief29 - 2, 8)}><rect x={-120} y={FLOOR - 330} width={240} height={60} rx={10} fill={T.sun} /><text x={0} y={FLOOR - 286} textAnchor="middle" fill={T.ink} style={{ font: '400 46px "Bebas Neue"', letterSpacing: 4 }}>CEO</text></g></g>
        <Person f={f} who="investor" beats={[[0, 'idle', 'neutral'], [t.musk29, 'confident', 'neutral'], [t.boss29, 'pointUp', 'smug']]} x={1100} y={1060} s={0.7} />
        <CalPage x={420} y={560} top="OCTOBER" big="2008" s={0.9} o={on(f, t.october29 - 2, 8)} />
        <Tag x={420} y={820} text="MUSK, CHIEF EXECUTIVE" size={40} bg={T.red} o={on(f, t.executive29 - 4, 8)} />
      </g>}
      {/* ---------------- C) Christmas Eve, 6 pm ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <WinterNight f={f} />
        {f < t.put32 - 4 ? <g>
          <CalPage x={330} y={470} top="DEC 2008" big="24" s={0.9} o={on(f, t.december30 - 2, 8)} />
          <Tag x={330} y={700} text="CHRISTMAS EVE" size={42} bg={T.green} o={on(f, t.christmas30 - 2, 8)} />
          <Clock x={960} y={470} h={Math.floor(clockM / 60)} m={clockM % 60} r={150} o={on(f, t.running30 - 2, 8)} />
          <Tag x={960} y={700} text="6 PM" size={52} bg={T.ink} o={on(f, t.six30, 8)} />
          <g transform="translate(1560 470)" opacity={on(f, t.funding30 - 2, 8)}><rect x={-170} y={-220} width={340} height={440} rx={12} fill={T.paperL} />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={-130} y={-120 + k * 50} width={260 - (k % 2) * 60} height={14} rx={7} fill={T.paperD} />)}
            <text x={0} y={-160} textAnchor="middle" fill={T.ink} style={{ font: '400 56px "Bebas Neue"', letterSpacing: 3 }}>FUNDING</text>
            {stamp > 0 && <g transform={`translate(0 120) rotate(-12) scale(${lerp(1.6, 1, stamp)})`} opacity={stamp}><rect x={-140} y={-50} width={280} height={100} rx={12} fill="none" stroke={T.green} strokeWidth={10} /><text x={0} y={22} textAnchor="middle" fill={T.green} style={{ font: '400 64px "Bebas Neue"' }}>CLOSED</text></g>}</g>
          {[0, 1, 2].map((k) => <g key={k} opacity={on(f, t.three31 + k * 4, 8)} transform={`translate(${760 + k * 200} 900)`}><rect x={-80} y={-70} width={160} height={140} rx={14} fill={T.red} /><text x={0} y={30} textAnchor="middle" fill="#fff" style={{ font: '400 90px "Bebas Neue"' }}>{3 - k}</text></g>)}
          <Tag x={960} y={790} text="DAYS FROM BANKRUPTCY" size={44} bg={T.ink} o={on(f, t.bankruptcy31 - 6, 8)} />
        </g> : <g opacity={on(f, t.put32 - 4, 8)}>
          <Person f={f} who="investor" beats={[[0, 'emptyPockets', 'worried'], [t.friends32, 'receive', 'smiling']]} x={800} y={1060} s={0.8} />
          <Person f={f} who="max" beats={[[0, 'idle', 'neutral'], [t.borrowed32, 'offer', 'smiling']]} x={1260} y={1060} s={0.8} o={on(f, t.borrowed32 - 6, 8)} />
          <Tag x={800} y={470} text="ALL HIS MONEY IN" size={44} bg={T.red} o={on(f, t.all32, 8)} />
          <g opacity={on(f, t.rent32 - 4, 8)} transform={`translate(${lerp(1180, 900, on(f, t.rent32, 16))} 740)`}><rect x={-80} y={-44} width={160} height={88} rx={10} fill="#BFE3C4" stroke={T.greenD} strokeWidth={4} /><text x={0} y={16} textAnchor="middle" fill={T.greenD} style={{ font: '400 50px "Bebas Neue"' }}>RENT</text></g>
        </g>}
      </g>}
      {/* ---------------- D) two ways to survive ---------------- */}
      {Ds > 0 && <g opacity={Ds}>
        <Drafting />
        <Person f={f} who="hero" beats={[[0, 'think', 'thinking'], [t.survive33, 'scratchHead', 'thinking'], [t.borrowed34, 'point', 'smiling']]} x={260} y={1060} s={0.72} />
        <path d="M520 860 L900 860" stroke={T.blue} strokeWidth={14} strokeLinecap="round" style={draw(span(f, t.loses33, t.step33), 400)} />
        <path d="M900 860 Q1080 860 1200 600" stroke={T.blue} strokeWidth={14} fill="none" strokeLinecap="round" style={draw(fork * 2, 500)} />
        <path d="M900 860 Q1080 860 1240 900" stroke={T.blue} strokeWidth={14} fill="none" strokeLinecap="round" style={draw(fork * 2 - 0.6, 500)} />
        <g opacity={on(f, t.borrowed34 - 2, 8)}><Cheque x={1420} y={460} s={0.62} r={-4} from="LENDER" to="TESLA" amount="LOAN" /><Tag x={1420} y={300} text="BORROW" size={50} bg={T.green} /></g>
        <g opacity={on(f, t.sold34 - 2, 8)}><SharePie x={1500} y={840} r={130} n={8} sold={2} t={span(f, t.pieces34, t.pieces34 + 16)} /><Tag x={1500} y={650} text="SELL PIECES" size={50} bg={T.sunD} /></g>
        <Tag x={700} y={790} text="LOSING MONEY EVERY YEAR" size={40} bg={T.red} o={on(f, t.year33 - 2, 8) * (1 - on(f, t.borrowed34 - 6, 8))} />
      </g>}

      <Headline f={f} lines={[[t.crisis28, 'THE 2008 CRISIS', '#fff', 100], [t.october29, 'A NEW BOSS', '#fff', 100], [t.december30, 'CHRISTMAS EVE, 2008', '#fff', 100], [t.loses33, 'HOW TO SURVIVE?', T.ink, 100]]} />
      <Mark f={f} at={(EXTRA['tz-crisis'] ?? []).map(c)} />
      <TGrain />
    </g>
  )
}

export const TZ_CRISIS = makePiece('tz-crisis', 'The 2008 crisis: storm clouds over a row of small start-ups as a big INVESTORS money tap slows to a drip; on a snowy night Musk steps up to the workshop door as a CEO plate slides on (October 2008); a DEC 24 calendar, a wall clock racing to 6 PM, a FUNDING paper stamped CLOSED, three red day cards counting down; Musk turns out empty pockets and a friend hands him RENT; then the blueprint road forks: BORROW (a loan cheque) and SELL PIECES (a pie losing slices)', {
  mood: 'dark', Component: Crisis, beats: [...Object.values(K), ...(EXTRA['tz-crisis'] ?? [])],
  sfx: [['s28:hit', 'thud', 0.12], ['s29:chief', 'click', 0.08], ['s30:six', 'tick', 0.1], ['s30:funding', 'thump', 0.1], ['s31:bankruptcy', 'thud', 0.1], ['s32:rent', 'flutter', 0.08], ['s34:pieces', 'pop', 0.08]] })
