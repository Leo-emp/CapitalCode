// ---------------------------------------------------------------- s75–s82: where the money really comes from — the $100 split
// A) s75      you hold one small coin; on "surprise" a big glowing city of office towers rises behind; on "doesn't come
//             from people like you" your coin gets a small cross mark and an arrow MOST points to the towers.
// B) s76–s77  a field of paper office blocks (BIG CUSTOMERS) fills in on "eleven thousand nine hundred"; each block gets
//             a $100K+ tag on "least one hundred thousand"; a tall jar fills to 74% on "seventyfour".
// C) s78–s80  one $100 note in the middle on "hundred"; it tears into a big 74 piece that slides to the office blocks
//             on "seventyfour" and a 26 piece that slides to a crowd of tiny people (≈40 MILLION) on "twentysix"/"forty".
// D) s81–s82  one office hands coins to the Anthropic office (BUSINESS TO BUSINESS) on "businesses"; the customers'
//             orders stack taller on "kept buying more"; an arrow climbs on "growth".
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person, hand, type Beat } from '../aimoney/common'
import { Mini } from '../../rig/Mini'
import { BB, Building, Coin, Cross, Cut, Day, Defs, G, Grain, K, Mark, Note, Room, Tag, cues, easeInOut, fadeIn, lerp, on, pop, rnd, scene, span, clamp01 } from './kit'

const M = {
  surprise75: 's75:surprise', most75: 's75:most', money75: 's75:money', people75: 's75:people', you75: 's75:you',
  twelve76: 's76:twelve', september76: 's76:september', eleven76: 's76:eleven', customers76: 's76:customers', paid76: 's76:paid', least76: 's76:least', thousand76: 's76:thousand#2',
  together77: 's77:together', seventyfour77: 's77:seventyfour', revenue77: 's77:revenue',
  picture78: 's78:picture', hundred78: 's78:hundred', anthropic78: 's78:anthropic',
  seventyfour79: 's79:seventyfour', big79: 's79:big', customers79: 's79:customers',
  twentysix80: 's80:twentysix', forty80: 's80:forty', smaller80: 's80:smaller', less80: 's80:less',
  mostly81: 's81:mostly', sells81: 's81:sells', businesses81: 's81:businesses',
  big82: 's82:big', kept82: 's82:kept', buying82: 's82:buying', more82: 's82:more', growth82: 's82:growth',
}
const EXTRA: string[] = ["s79:eleven"]

// # a little paper office block
const Block: React.FC<{ x: number; y: number; s?: number; o?: number; color?: string; tag?: number }> = ({ x, y, s = 1, o = 1, color = '#E6DAC4', tag = 0 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <Cut d={3}><rect x={-40} y={-90} width={80} height={90} fill={color} /></Cut><rect x={-44} y={-98} width={88} height={12} rx={3} fill={K.navyL} />
    {[0, 1].map((r) => [0, 1].map((cc) => <rect key={`${r}${cc}`} x={-28 + cc * 32} y={-76 + r * 32} width={22} height={20} rx={3} fill="#FFF3D2" />))}
    {tag > 0.01 && <g opacity={tag} transform="translate(0 -122)"><rect x={-42} y={-18} width={84} height={32} rx={8} fill={K.goldD} /><text y={8} textAnchor="middle" fill="#fff" style={BB(26)}>$100K+</text></g>}
  </g>
)

const Money2: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, M)
  const AB = c('s76') - 4, BC = c('s78') - 4, CD = c('s81') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = fadeIn(f, CD)
  const nBlocks = Math.floor(lerp(0, 40, easeInOut(span(f, t.eleven76 - 4, t.customers76 + 10))) + 0.001)
  const jar = easeInOut(span(f, t.seventyfour77 - 4, t.revenue77 + 10)) * 0.74
  const tear = easeInOut(span(f, t.seventyfour79 - 6, t.seventyfour79 + 10))
  const go74 = easeInOut(span(f, t.seventyfour79 + 4, t.customers79 + 10)), go26 = easeInOut(span(f, t.twentysix80 - 2, t.forty80 + 16))
  const heroB: Beat[] = [[0, 'holdUp', 'neutral'], [t.surprise75, 'holdUp', 'shocked'], [t.you75, 'holdUp', 'smiling']]
  const stack = easeInOut(span(f, t.kept82 - 4, t.more82 + 14))
  return (
    <g>
      <Defs />
      {/* ---------------- A) not mostly from people like you ---------------- */}
      {A > 0 && <g opacity={A}>
        <Day f={f} />
        <g opacity={on(f, t.surprise75 - 4, 10)}>{Array.from({ length: 7 }, (_, k) => <g key={k} transform={`translate(0 ${(1 - pop(f, t.surprise75 - 4 + k * 3, 14)) * 400})`}><Building x={900 + k * 150} y={G} w={140} h={260 + rnd(k) * 300} roof={K.navyL} color={k % 2 ? '#E6DAC4' : '#DDE5E8'} lit={0.9} /></g>)}</g>
        <Person f={f} who="hero" beats={heroB} x={420} y={1045} s={0.8} />
        <Coin x={hand(f, heroB, 420, 1045, 0.8).x} y={hand(f, heroB, 420, 1045, 0.8).y - 30} r={44} o={1} />
        <g opacity={on(f, t.most75 - 2, 8)}><path d={`M640 460 Q900 ${300} ${lerp(700, 1150, on(f, t.most75, 14))} 360`} stroke={K.terra} strokeWidth={18} fill="none" strokeLinecap="round" /><Tag x={880} y={300} text="MOST OF THE MONEY" size={44} bg={K.terra} /></g>
        <Tag x={430} y={G + 80} text="PEOPLE LIKE YOU" size={42} bg={K.skyD} o={on(f, t.people75 - 2, 8)} />
      </g>}

      {/* ---------------- B) 11,900 big customers, 74% of revenue ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <Day f={f} hills={false} tint={K.paper2} />
        {Array.from({ length: nBlocks }, (_, k) => <Block key={k} x={170 + (k % 10) * 120} y={460 + Math.floor(k / 10) * 150} s={0.9} o={1} tag={on(f, t.least76 + (k % 10) * 2, 8)} color={k % 3 ? '#E6DAC4' : '#DCE6E2'} />)}
        <Tag x={720} y={G + 80} text="ABOUT 11,900 BIG CUSTOMERS" size={48} bg={K.navyL} o={on(f, t.customers76 - 2, 8)} />
        <g transform="translate(1630 0)" opacity={on(f, t.together77 - 6, 10)}>
          <Cut d={8}><rect x={-140} y={280} width={280} height={560} rx={40} fill={K.skyL} opacity={0.6} /></Cut>
          <rect x={-120} y={820 - 520 * jar / 0.74 * 0.74} width={240} height={520 * jar} rx={20} fill={K.gold} />
          <rect x={-140} y={280} width={280} height={560} rx={40} fill="none" stroke={K.ink} strokeWidth={8} />
          <rect x={-150} y={820 - 520 * 0.74} width={300} height={6} fill={K.terra} opacity={on(f, t.seventyfour77, 8)} />
          <Tag x={0} y={G + 80} text="74% OF REVENUE" size={46} bg={K.goldD} o={on(f, t.seventyfour77 - 2, 8)} />
        </g>
      </g>}

      {/* ---------------- C) the $100 split ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <Room wall="#F2E7D3" window={false} />
        {Array.from({ length: 12 }, (_, k) => <Block key={k} x={180 + (k % 4) * 110} y={560 + Math.floor(k / 4) * 130} s={0.85} o={on(f, t.big79 - 6, 10)} />)}
        <g opacity={on(f, t.forty80 - 6, 10)}>{Array.from({ length: 30 }, (_, k) => <Mini key={k} look={['zoe', 'max', 'worker', 'owner', 'buyer', 'investorF'][k % 6]} x={1370 + (k % 6) * 80} y={600 + Math.floor(k / 6) * 90} scale={0.42} frame={f} seed={k + 200} />)}</g>
        <Tag x={340} y={G + 80} text="11,900 BIG CUSTOMERS" size={40} bg={K.navyL} o={on(f, t.big79 - 2, 8)} />
        <Tag x={1570} y={G + 80} text="≈40 MILLION SMALLER" size={40} bg={K.plum} o={on(f, t.forty80, 8)} />
        {/* # the note: whole, then torn into a 74 piece (left) and a 26 piece (right) */}
        <g opacity={on(f, t.picture78 - 4, 10)}>
          <defs><clipPath id="an-n74"><rect x={-260} y={-140} width={260 + (0.74 - 0.5) * 520} height={280} /></clipPath><clipPath id="an-n26"><rect x={(0.74 - 0.5) * 520} y={-140} width={300} height={280} /></clipPath></defs>
          <g transform={`translate(${lerp(960 - 20 * tear, 340, go74)} ${lerp(420, 290, go74)}) scale(${lerp(1, 0.75, go74)}) rotate(${-4 * tear})`}><g clipPath="url(#an-n74)"><Note x={0} y={0} s={1.2} text="$100" /></g>
            <text x={-60} y={175} textAnchor="middle" fill={K.ink} opacity={on(f, t.seventyfour79 - 2, 8)} style={BB(80)}>$74</text></g>
          <g transform={`translate(${lerp(960 + 30 * tear, 1570, go26)} ${lerp(420, 290, go26)}) scale(${lerp(1, 0.75, go26)}) rotate(${6 * tear})`}><g clipPath="url(#an-n26)"><Note x={0} y={0} s={1.2} text="$100" /></g>
            <text x={200} y={175} textAnchor="middle" fill={K.ink} opacity={on(f, t.twentysix80 - 2, 8)} style={BB(80)}>$26</text></g>
        </g>
      </g>}

      {/* ---------------- D) business to business, and they kept buying more ---------------- */}
      {Ds > 0 && <g opacity={Ds}>
        <Day f={f} />
        <Building x={480} y={G} w={420} h={420} sign="A BIG CUSTOMER" roof={K.navyL} color="#DDE5E8" />
        <Building x={1440} y={G} w={420} h={360} sign="ANTHROPIC" roof={K.terra} />
        {Array.from({ length: 5 }, (_, k) => { const p = ((f - t.sells81) / 30 + k * 0.2) % 1; return f > t.sells81 - 4 && <Coin key={k} x={lerp(700, 1220, p)} y={560 - Math.sin(p * Math.PI) * 140} r={30} spin={f / 5 + k} o={on(f, t.sells81 - 4, 8)} /> })}
        <Tag x={960} y={360} text="BUSINESS TO BUSINESS" size={50} bg={K.ink} o={on(f, t.businesses81 - 2, 8) * (1 - on(f, t.kept82 - 4, 8))} />
        <g opacity={on(f, t.kept82 - 4, 8)}>{[0, 1, 2, 3].map((k) => <g key={k} opacity={clamp01(stack * 4 - k)}><Cut d={5}><rect x={880} y={G - 90 - k * 100} width={160} height={90} rx={10} fill={[K.gold, K.terraL, K.sage, K.goldL][k]} /></Cut><text x={960} y={G - 32 - k * 100} textAnchor="middle" fill={K.ink} style={BB(40)}>MORE</text></g>)}</g>
        <path d={`M1080 ${G - 60} L1080 ${lerp(G - 60, 420, on(f, t.growth82 - 2, 14))}`} stroke={K.green} strokeWidth={22} strokeLinecap="round" opacity={on(f, t.growth82 - 4, 6)} />
      </g>}

      <Headline f={f} lines={[[t.surprise75, 'THE SURPRISE', K.ink, 110], [t.twelve76, 'THE BIG CUSTOMERS', K.ink, 104], [t.picture78, 'FOLLOW $100', K.ink, 110], [t.mostly81, 'BUSINESSES BUY CLAUDE', K.ink, 100]]} />
      <Mark f={f} at={EXTRA.map(c)} />
      <Grain />
    </g>
  )
}

export const AN_MONEY2 = makePiece('an-money2', 'You hold up one small coin while a city of office towers rises behind and an arrow MOST OF THE MONEY points to it; a field of little paper office blocks fills in (ABOUT 11,900 BIG CUSTOMERS), each gets a $100K+ tag, and a tall jar fills to 74% OF REVENUE; a $100 note tears into a $74 piece that slides to the office blocks and a $26 piece that slides to a crowd of tiny people (≈40 MILLION SMALLER); a big customer office sends coins to the Anthropic office (BUSINESS TO BUSINESS), MORE orders stack up and a green arrow climbs', {
  mood: 'light', Component: Money2, beats: [...Object.values(M), ...EXTRA],
  sfx: [['s79:seventyfour', 'swish', 0.08], ['s77:seventyfour', 'ding', 0.08]] })
