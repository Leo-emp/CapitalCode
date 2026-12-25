// ---------------------------------------------------------------- s115–s123: who's in charge
// A) s115     a normal company: share owners on the left hold share papers; a board table with five seats in the middle
//             fills on "board"; a big boss chair on the right lights on "boss"; gold arrows link them.
// B) s116–s119 an extra layer: a paper pedestal LONG-TERM BENEFIT TRUST rises above the table with three trustees on
//             "trust"; they turn out empty pockets on "no money"; three badges (AI SAFETY, NATIONAL SECURITY, PUBLIC
//             POLICY) on their words; on "choose" / "most" ropes run from the trust to three of the five seats.
// C) s120–s121 a share-price line jumps up and down; a coin falls past the trustees and they shrug (CAN'T GET RICHER);
//             a MISSION chair slides up to the table on "seat at the table".
// D) s122     October 2026: a 5% slice lifts out of the company pie into a vault MISSION FUND.
// E) s123     the MISSION gets a price tag on "costs"; two fight cards on "two big fights": a stack of books and a
//             Pentagon outline.
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person } from '../aimoney/common'
import { Mini } from '../../rig/Mini'
import { BB, Book, Cal, Coin, Cross, Cut, Day, Defs, G, Grain, K, Mark, Pie, Room, Share, Tag, cues, easeInOut, fadeIn, lerp, on, pop, scene, span, clamp01 } from './kit'

const M = {
  most115: 's115:most', owners115: 's115:owners', shares115: 's115:shares', board115: 's115:board', chooses115: 's115:chooses', boss115: 's115:boss',
  added116: 's116:added', extra116: 's116:extra', layer116: 's116:layer',
  t23: 's117:twentythree', set117: 's117:set', trust117: 's117:trust',
  small118: 's118:small', trustees118: 's118:trustees', money118: 's118:money', experience118: 's118:experience', safety118: 's118:safety', security118: 's118:security', policy118: 's118:policy',
  choose119: 's119:choose', remove119: 's119:remove', most119: 's119:most', board119: 's119:board',
  people120: 's120:people', pick120: 's120:pick', richer120: 's120:richer', share120: 's120:share', price120: 's120:price',
  idea121: 's121:idea', mission121: 's121:mission', seat121: 's121:seat', table121: 's121:table', money121: 's121:money', line121: 's121:line',
  october122: 's122:october', five122: 's122:five', percent122: 's122:percent', fund122: 's122:fund', owns122: 's122:owns', mission122: 's122:mission',
  mission123: 's123:mission', matters123: 's123:matters', costs123: 's123:costs', two123: 's123:two', fights123: 's123:fights',
}
const EXTRA: string[] = ["s123:anthropic"]

// # a board table seen from the front with five seats (lit = how many are picked by the trust)
const BoardTable: React.FC<{ x: number; y: number; seats: number; lit?: number; o?: number; extra?: number; f: number }> = ({ x, y, seats, lit = 0, o = 1, extra = 0, f }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y})`}>
    {Array.from({ length: 5 }, (_, k) => { const sx = -240 + k * 120, on1 = clamp01(seats * 5 - k); return <g key={k} opacity={on1}>
      <Cut d={5}><rect x={sx - 44} y={-200} width={88} height={130} rx={18} fill={k < 3 && lit > k ? K.sageD : K.navyL} /></Cut>
      <Mini look={['investor', 'investorF', 'buyer', 'owner', 'max'][k]} x={sx} y={-40} scale={0.62} frame={f} seed={k + 240} />
    </g> })}
    {extra > 0.01 && <g transform={`translate(${380 - 60 * (1 - extra)} 0)`} opacity={extra}><Cut d={5}><rect x={-50} y={-210} width={100} height={140} rx={18} fill={K.terra} /></Cut><text y={-130} textAnchor="middle" fill="#fff" style={BB(28)}>MISSION</text></g>}
    <Cut d={8}><rect x={-320} y={-70} width={760} height={50} rx={16} fill="#8E5F37" /></Cut>
    <rect x={-290} y={-20} width={26} height={120} fill="#6E4628" /><rect x={380} y={-20} width={26} height={120} fill="#6E4628" />
  </g>
)

const Charge: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, M)
  const AB = c('s120') - 4, BC = c('s122') - 4, CD = c('s123') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = fadeIn(f, CD)
  const trust = on(f, t.extra116 - 4, 12)
  const ropes = easeInOut(span(f, t.choose119 - 2, t.most119 + 10))
  const lift = easeInOut(span(f, t.five122 - 4, t.fund122 + 10))
  const beatsT = (k: number) => [[0, 'idle', 'neutral'], [t.money118, 'emptyPockets', 'smiling'], [t.experience118, 'confident', 'smiling'], [t.choose119 + k * 3, 'point', 'smiling']] as [number, any, any][]
  return (
    <g>
      <Defs />
      {/* ---------------- A + B) owners → board → boss, then the trust on top ---------------- */}
      {A > 0 && <g opacity={A}>
        <Room wall="#EFE6D6" />
        {/* # owners */}
        <g opacity={on(f, t.owners115 - 4, 8)}>{[0, 1, 2].map((k) => <g key={k}><Mini look={['zoe', 'worker', 'owner'][k]} x={130 + k * 110} y={G + 120} scale={1} frame={f} seed={k + 250} /><Share x={130 + k * 110} y={G - 90} s={0.32} o={on(f, t.shares115 - 2 + k * 2, 6)} /></g>)}</g>
        <Tag x={240} y={G + 80} text="SHARE OWNERS" size={40} bg={K.ink} o={on(f, t.owners115, 8)} />
        <path d={`M370 ${G - 120} L${lerp(370, 620, on(f, t.board115 - 4, 12))} ${G - 160}`} stroke={K.gold} strokeWidth={10} strokeLinecap="round" opacity={on(f, t.board115 - 4, 6)} />
        <BoardTable x={960} y={G - 40} seats={on(f, t.board115 - 4, 14)} lit={trust > 0.5 ? ropes * 3 : 0} extra={0} f={f} />
        <Tag x={960} y={G + 100} text="THE BOARD" size={40} bg={K.navyL} o={on(f, t.board115, 8)} />
        <path d={`M1420 ${G - 160} L${lerp(1420, 1560, on(f, t.chooses115 - 2, 12))} ${G - 160}`} stroke={K.gold} strokeWidth={10} strokeLinecap="round" opacity={on(f, t.chooses115 - 2, 6)} />
        <g opacity={on(f, t.boss115 - 4, 8)} transform={`translate(1710 ${G}) scale(${0.9 + 0.1 * pop(f, t.boss115 - 4, 12)})`}><Cut d={8}><g><rect x={-90} y={-330} width={180} height={220} rx={30} fill={K.terraD} /><rect x={-110} y={-130} width={220} height={50} rx={14} fill={K.terra} /><rect x={-14} y={-80} width={28} height={80} fill={K.ink} /></g></Cut><Tag x={0} y={80} text="THE BOSS" size={40} bg={K.terraD} /></g>
        {/* # the trust, an extra layer above the table */}
        {trust > 0.01 && <g opacity={trust}>
          <g transform={`translate(960 ${lerp(-200, 0, trust)})`}>
            <Cut d={8}><path d="M-330 420 L330 420 L290 480 L-290 480 Z" fill={K.gold} /></Cut>
            <text y={466} textAnchor="middle" fill={K.ink} style={BB(40, 3)}>LONG-TERM BENEFIT TRUST</text>
            {[0, 1, 2].map((k) => <Person key={k} f={f} who={['worker', 'investorF', 'owner'][k]} beats={beatsT(k)} x={-200 + k * 200} y={420} s={0.36} o={on(f, t.trust117 - 4 + k * 3, 8)} />)}
          </g>
          {[[K.sageD, 'AI SAFETY', t.safety118], [K.navyL, 'NATIONAL SECURITY', t.security118], [K.plum, 'PUBLIC POLICY', t.policy118]].map(([col, name, at], k) => <Tag key={k} x={[330, 330, 1590][k]} y={[300, 390, 300][k]} text={name as string} size={40} bg={col as string} o={on(f, (at as number) - 2, 8) * (1 - on(f, t.choose119 - 4, 8))} />)}
          {[0, 1, 2].map((k) => <path key={k} d={`M${760 + k * 200} 490 Q${740 + k * 140} 600 ${720 + k * 120} ${lerp(500, G - 250, ropes)}`} stroke={K.sageD} strokeWidth={8} fill="none" strokeDasharray="20 12" opacity={on(f, t.choose119 - 4, 8)} />)}
          <Tag x={1350} y={560} text="PICKS MOST OF THE BOARD" size={42} bg={K.sageD} o={on(f, t.most119 - 2, 8)} />
        </g>}
      </g>}

      {/* ---------------- C) they can't get richer; the mission keeps a seat ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <Room wall="#EFE6D6" />
        <g opacity={1 - on(f, t.idea121 - 6, 8)}>
          <g transform="translate(1250 330)"><Cut d={6}><rect x={-380} y={-150} width={760} height={300} rx={24} fill={K.navy} /></Cut>
            <path d={'M-340 80 ' + Array.from({ length: 30 }, (_, k) => `L${-340 + k * 23} ${80 - k * 6 + 40 * Math.sin(k * 1.3 + f / 12)}`).join(' ')} stroke={K.gold} strokeWidth={8} fill="none" />
            <text x={-340} y={-100} fill={K.goldL} style={BB(40, 3)}>SHARE PRICE</text></g>
          {[0, 1, 2].map((k) => <Person key={k} f={f} who={['worker', 'investorF', 'owner'][k]} beats={[[0, 'emptyPockets', 'smiling'], [t.richer120 + k * 3, 'shrug', 'smiling']]} x={300 + k * 230} y={1045} s={0.58} />)}
          <Coin x={1250} y={lerp(500, G + 40, easeInOut(span(f, t.richer120 - 4, t.richer120 + 18)))} r={36} spin={f / 4} />
          <Tag x={530} y={340} text="CAN'T GET RICHER FROM IT" size={46} bg={K.ink} o={on(f, t.richer120 - 2, 8)} />
        </g>
        {f >= t.idea121 - 10 && <g opacity={on(f, t.idea121 - 6, 8)}>
          <BoardTable x={900} y={G - 40} seats={1} lit={3} extra={easeInOut(span(f, t.seat121 - 4, t.table121 + 10))} f={f} />
          <Tag x={1280} y={G - 330} text="THE MISSION'S SEAT" size={44} bg={K.terra} o={on(f, t.table121 - 2, 8)} />
          <Coin x={1600} y={G - 30} r={50} o={on(f, t.money121 - 2, 8)} /><Coin x={1700} y={G - 30} r={50} o={on(f, t.line121 - 2, 8)} />
        </g>}
      </g>}

      {/* ---------------- D) 5% into a mission fund ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <Day f={f} hills={false} tint={K.paper2} />
        <Cal x={260} y={330} s={0.8} top="OCTOBER" big="2026" o={on(f, t.october122 - 4, 8)} />
        <Pie x={760} y={560} r={280} slice={0.05} pull={0} sliceColor={K.paper} o={1} />
        {(() => { const a = 0.05 * Math.PI * 2, r = 280, px = lerp(760, 1460, lift), py = lerp(560, 600, lift) - Math.sin(lift * Math.PI) * 200
          return <g transform={`translate(${px} ${py})`} opacity={on(f, t.five122 - 4, 8)}><Cut d={6}><path d={`M0 0 L0 ${-r} A${r} ${r} 0 0 1 ${Math.sin(a) * r} ${-Math.cos(a) * r} Z`} fill={K.gold} /></Cut></g> })()}
        <Tag x={960} y={300} text="5% OF ITS SHARES" size={52} bg={K.goldD} o={on(f, t.percent122 - 2, 8)} />
        <g transform="translate(1500 760)" opacity={on(f, t.fund122 - 6, 8)}><Cut d={10}><rect x={-240} y={-260} width={480} height={360} rx={30} fill={K.navyL} /></Cut><circle cx={150} cy={-80} r={50} fill={K.navy} stroke={K.gold} strokeWidth={10} /><Tag x={0} y={160} text="MISSION FUND" size={48} bg={K.terra} /></g>
      </g>}

      {/* ---------------- E) a mission only matters when it costs something: two big fights ---------------- */}
      {Ds > 0 && <g opacity={Ds}>
        <Day f={f} />
        <g opacity={1 - on(f, t.two123 - 4, 8)}><Tag x={960} y={540} text="THE MISSION" size={80} bg={K.terra} /><g transform={`translate(1240 470) rotate(${10 + 6 * Math.sin(f / 8)})`} opacity={on(f, t.costs123 - 2, 8)}><Cut d={4}><path d="M-60 -40 L80 -40 L120 0 L80 40 L-60 40 Z" fill={K.gold} /></Cut><circle cx={84} r={10} fill={K.paperL} /><text x={0} y={16} textAnchor="middle" fill={K.ink} style={BB(46)}>COST</text></g></g>
        {f >= t.two123 - 8 && <g opacity={on(f, t.two123 - 4, 8)}>
          {[0, 1].map((k) => <g key={k} transform={`translate(${[620, 1300][k]} 560) scale(${pop(f, t.two123 - 4 + k * 6, 12)})`}>
            <Cut d={8}><rect x={-240} y={-260} width={480} height={520} rx={30} fill={K.paperL} /></Cut>
            <text y={-190} textAnchor="middle" fill={K.ink} style={BB(60)}>{`FIGHT ${k + 1}`}</text>
            {k === 0 ? <g transform="translate(0 150)">{[-80, -20, 40, 100].map((d, j) => <Book key={d} x={d - 10} y={0} w={56} h={200 + j * 10} color={[K.terra, K.sage, K.navyL, K.gold][j]} />)}</g>
              : <g transform="translate(0 40)"><path d="M0 -150 L143 -46 L88 121 L-88 121 L-143 -46 Z" fill={K.paper3} stroke={K.ink2} strokeWidth={8} /><path d="M0 -80 L76 -25 L47 65 L-47 65 L-76 -25 Z" fill={K.paper2} stroke={K.ink2} strokeWidth={6} /></g>}
          </g>)}
        </g>}
      </g>}

      <Headline f={f} lines={[[t.most115, 'WHO CHOOSES THE BOSS', K.ink, 100], [t.added116, 'AN EXTRA LAYER', K.ink, 104], [t.people120, 'NO MONEY IN IT', K.ink, 104], [t.idea121, 'A SEAT FOR THE MISSION', K.ink, 100], [t.october122, 'SET ASIDE FOR THE MISSION', K.ink, 96], [t.mission123, 'TWO BIG FIGHTS', K.ink, 104]]} />
      <Mark f={f} at={EXTRA.map(c)} />
      <Grain />
    </g>
  )
}

export const AN_CHARGE = makePiece('an-charge', "Who's in charge: share owners holding share papers, a gold arrow to a five-seat board table, another to a big boss chair; a gold pedestal LONG-TERM BENEFIT TRUST lowers above the table with three trustees who turn out empty pockets; badges AI SAFETY, NATIONAL SECURITY, PUBLIC POLICY; dashed ropes run from the trust to three of the five seats (PICKS MOST OF THE BOARD); a jumping SHARE PRICE line while a coin drops past shrugging trustees (CAN'T GET RICHER FROM IT); a MISSION chair slides up to the table; October 2026: a gold 5% slice lifts out of the company pie into a navy vault MISSION FUND; THE MISSION gets a COST price tag; two fight cards: a stack of books and a Pentagon outline", {
  mood: 'light', Component: Charge, beats: [...Object.values(M), ...EXTRA],
  sfx: [['s117:trust', 'chime', 0.08], ['s122:fund', 'thud', 0.08]] })
