// ---------------------------------------------------------------- STEP SEVEN + STEP EIGHT (s61–s83)
// ab-wall   s61–s69
//  A) s62     the painted street by day: your stall is busy; a copycat (grey suit) sets up an identical stall next door.
//  B) s63–s65 the loop on a green hill: a ring road with houses (hosts) around it and travellers walking round;
//             on "hosts" new houses pop up, on "guests" more travellers join; on "bigger" the ring widens with more of both.
//  C) s66–s67 the night city: thousands of tiny lit windows fill the hills (5.5M hosts); the copycat leans a short
//             ladder against a tall wall of houses — on "can't" the ladder topples.
//  D) s68–s69 a heart badge (a brand people trust) over the stall, a customer hugs it; then the vault door glows ahead.
// ab-multi  s70–s83
//  A) s71–s73 the vault: one gold bar on a plinth ($2.5B profit); on "hundred billion" a tower of bars rises beside it;
//             two investors stare: why pay that much?
//  B) s74–s75 an investor at a telescope looks down a long road of year-milestones, a gold bar at each; on "growing"
//             the bars get bigger toward the horizon.
//  C) s76–s77 your small business: one bar ($1M a year); a buyer slides a row of 18 bars across the table.
//  D) s78     the big-company skyline (S&P 500) with a 17.7× price tag.
//  E) s79–s82 the $1B tower vs one smaller bar: $56.5M a year; on "fast-growing" the bar shrinks but the tower holds.
//  F) s83     buyers walk away and the tower sinks to half; the investor looks worried.
import React from 'react'
import { lerp, on, span, easeInOut, easeOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person, type Beat } from '../aimoney/common'
import { B, BDefs, BGrain, BarTower, Cross, GoldBar, PaintedStreet, Shade, Skyline, Tag, Tick, Vault, Victorian, cues, fadeIn, scene, sceneDip, win, FLOOR } from './kit'
import { HostHouse, Ladder, Stall, Telescope, Token } from './kit2'

const KW = {
  wall61: 's61:wall', copycats61: 's61:copycats', climb61: 's61:climb',
  making62: 's62:making', need62: 's62:need', something62: 's62:something', copy62: 's62:copy', simply62: 's62:simply', copy62b: 's62:copy#2',
  wall63: 's63:wall', loop63: 's63:loop', hosts63: 's63:hosts', choice63: 's63:choice', guests63: 's63:guests', come63: 's63:come',
  guests64: 's64:guests', bookings64: 's64:bookings', people64: 's64:people', hosts64: 's64:hosts',
  turn65: 's65:turn', loop65: 's65:loop', bigger65: 's65:bigger',
  today66: 's66:today', million66: 's66:million', hosts66: 's66:hosts', billion66: 's66:billion', arrivals66: 's66:arrivals',
  copy67: 's67:copy', website67: 's67:website', month67: 's67:month', cant67: "s67:can't", hosts67: 's67:hosts',
  brand68: 's68:brand', trust68: 's68:trust', switch68: 's68:switch',
  step69: 's69:step', good69: 's69:good', billion69: 's69:billiondollar',
}
const HUES = ['#7FC8C0', '#F6A5A0', '#FFD37A', '#A9B8F0', '#C9A4FF', '#9FDB8A']
const WallPiece: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, KW)
  const AB = t.loop63 - 6, BC = t.today66 - 6, CD = t.brand68 - 6
  const Sa = scene(f, -20, AB), Sb = scene(f, AB, BC), Sc = sceneDip(f, BC, CD), Sd = fadeIn(f, CD)
  const grow = 1 + 0.25 * easeOut(span(f, t.bigger65 - 6, t.bigger65 + 20))
  const hostN = Math.round(4 + 4 * on(f, t.hosts63, 16) + 4 * on(f, t.hosts64, 16))
  const guestN = Math.round(3 + 4 * on(f, t.guests63, 16) + 5 * on(f, t.guests64, 16))
  const fall = easeOut(span(f, t.cant67, t.cant67 + 18))
  return (
    <g>
      <BDefs />
      {(Sa > 0 || Sd > 0) && <g opacity={Math.max(Sa, Sd)}>
        <PaintedStreet f={f} night={false} hotel={false} />
        <rect width={1920} height={1080} fill="#FFF1DE" opacity={0.3} />
        <Stall x={620} y={FLOOR + 60} s={0.9} />
        <Person f={f} who="owner" beats={[[0, 'pitch', 'smiling'], [t.copy62, 'shock', 'shocked'], [t.need62, 'think', 'thinking'], [t.something62, 'pointUp', 'thinking'], [t.simply62, 'armsCrossed', 'thinking'], [t.brand68, 'holdChest', 'smiling'], [t.switch68, 'hug', 'smiling'], [t.step69, 'pointUp', 'smiling']]} x={340} y={1010} s={0.82} />
        <g opacity={Sa > 0 ? on(f, t.copy62 - 6, 8) : 0}><Stall x={1340} y={FLOOR + 60} s={0.9} /><Person f={f} who="buyer" beats={[[0, 'walkA', 'smug', 'walkB', 10], [t.copy62 + 10, 'pitch', 'smug'], [t.copy62b, 'confident', 'smug']]} x={lerp(2000, 1640, easeOut(span(f, t.copy62 - 6, t.copy62 + 14)))} y={1010} s={0.82} flip /></g>
        {Sd > 0 && <g>
          <g transform="translate(620 470)" opacity={on(f, t.brand68 - 2, 8)}><circle r={90 * easeOut(on(f, t.brand68, 10))} fill="url(#ab-glow)" /><path d="M0 40 C-80 -10 -60 -80 0 -50 C60 -80 80 -10 0 40 Z" fill={B.coral} transform="scale(1.3)" /></g>
          <Person f={f} who="guest" beats={[[0, 'idle', 'smiling'], [t.trust68, 'holdChest', 'smiling'], [t.switch68, 'crossNoA', 'smiling', 'crossNoB', 10]]} x={980} y={1010} s={0.82} flip />
          <Cross x={1300} y={720} r={0} p={0} />
        </g>}
      </g>}
      {Sb > 0 && <g opacity={Sb}>
        <rect width={1920} height={FLOOR} fill="url(#ab-gold-sky)" />
        <path d="M0 520 Q600 440 1200 480 T1920 460 V1080 H0 Z" fill="#9FCB8A" />
        {/* # the loop: an elliptical road; hosts around the outside, guests walk along it */}
        <g transform={`translate(960 700) scale(${grow})`}>
          <ellipse rx={560} ry={200} fill="none" stroke="#E8DCC4" strokeWidth={56} />
          <ellipse rx={560} ry={200} fill="none" stroke="#FFFFFF" strokeWidth={4} strokeDasharray="20 24" opacity={0.7} />
          {Array.from({ length: 12 }, (_, k) => { const a = (k / 12) * Math.PI * 2 + 0.3, x = Math.cos(a) * 660, y = Math.sin(a) * 270; return <HostHouse key={k} x={x} y={y + 40} s={0.55} hue={HUES[k % 6]} o={k < hostN ? 1 : 0} lit={0} /> })}
          {Array.from({ length: 12 }, (_, k) => { const a = (k / 12) * Math.PI * 2 + f / 90, x = Math.cos(a) * 560, y = Math.sin(a) * 200; return <Token key={k} x={x} y={y + 10} s={1.1} hue={[B.coral, B.teal, B.blue][k % 3]} o={k < guestN ? 1 : 0} /> })}
          {[0, 1].map((k) => <path key={k} d={k ? 'M-80 -232 L-40 -200 L-80 -168' : 'M80 168 L40 200 L80 232'} fill="none" stroke={B.coral} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" transform={`rotate(${f * 0.6})`} />)}
        </g>
        <Person f={f} who="roomie" beats={[[0, 'present', 'smiling'], [t.wall63, 'pointUp', 'smiling'], [t.loop63, 'explain', 'smiling'], [t.hosts63, 'point', 'smiling'], [t.guests63, 'point', 'smiling'], [t.turn65, 'celebrate', 'smiling']]} x={960} y={760} s={0.6} />
      </g>}
      {Sc > 0 && <g opacity={Sc}>
        <Skyline night f={f} />
        {Array.from({ length: 160 }, (_, k) => { const x = 40 + (k % 32) * 58, y = 470 + Math.floor(k / 32) * 40 + Math.sin(k * 1.7) * 10; return <rect key={k} x={x} y={y} width={16} height={14} rx={2} fill={B.lamp} opacity={on(f, t.million66 - 10 + (k % 32) * 0.8 + Math.floor(k / 32) * 2, 6)} /> })}
        {/* # a tall wall of houses; the copycat's short ladder topples */}
        {[0, 1, 2, 3, 4].map((k) => <Victorian key={k} x={760 + k * 230} y={FLOOR} color={HUES[k]} lit={1} s={0.95} />)}
        <rect y={FLOOR} width={1920} height={175} fill="url(#ab-street)" />
        <Ladder x={lerp(620, 500, fall)} y={FLOOR + 40} h={420} r={lerp(14, -70, fall)} o={on(f, t.copy67 - 4, 8)} />
        <Person f={f} who="buyer" beats={[[0, 'idle', 'smug'], [t.copy67, 'reachUp', 'smug'], [t.cant67, 'oops', 'shocked'], [t.hosts67, 'despair', 'worried']]} x={420} y={1010} s={0.82} o={on(f, t.copy67 - 6, 8)} />
        <Tag x={1340} y={380} dx={0} dy={0} text="5.5 MILLION HOSTS" size={56} o={on(f, t.hosts66, 8)} />
      </g>}
      <Headline f={f} lines={[[t.wall61, 'BUILD A WALL', B.ink, 124], [t.copy62, 'PEOPLE WILL COPY YOU', B.ink, 110], [t.loop63, 'AIRBNB’S WALL IS A LOOP', B.ink, 104], [t.hosts64, 'MORE GUESTS → MORE HOSTS', B.ink, 104], [t.bigger65, 'EVERY TURN: BIGGER', B.ink, 112], [t.today66, '2.5 BILLION GUEST ARRIVALS', B.white, 100], [t.cant67, 'YOU CAN’T COPY THAT', B.white, 116], [t.brand68, 'A BRAND PEOPLE TRUST', B.ink, 108]]} />
      <BGrain />
    </g>
  )
}
export const AB_WALL = makePiece('ab-wall', 'Step seven: your busy stall and a copycat in a grey suit setting up an identical one next door; the loop on a green hill, a ring road with host houses popping up around it and travellers walking round, arrows spinning, the ring widening; the night city filling with thousands of lit windows (5.5 million hosts), the copycat’s short ladder toppling off a tall wall of houses; a heart badge glows over your stall and a customer hugs it', {
  mood: 'light', Component: WallPiece, beats: Object.values(KW),
  sfx: [['s62:copy', 'whoosh', 0.05], ['s63:hosts', 'pop', 0.05], ['s64:hosts', 'pop', 0.05], ['s65:bigger', 'swish', 0.05], ["s67:can't", 'thud', 0.06], ['s68:brand', 'pop', 0.05]] })

const KX = {
  multiplier70: 's70:multiplier',
  five71: 's71:twentyfive', airbnb71: 's71:airbnb', half71: 's71:half', profit71: 's71:profit',
  today72: 's72:today', whole72: 's72:whole', hundred72: 's72:hundred', billion72: 's72:billion',
  forty73: 's73:forty', year73: 's73:year', why73: 's73:why', much73: 's73:much',
  buy74: 's74:buy', year74: "s74:year's", buying74: "s74:they're", many74: 's74:many', years74: 's74:years',
  think75: 's75:think', growing75: 's75:growing', more75: 's75:more', front75: 's75:front',
  small76: 's76:small', version76: 's76:version', say76: 's76:say', business76: 's76:business', million76: 's76:million', year76: 's76:year',
  buyer77: 's77:buyer', eighteen77: 's77:eighteen', eighteen77b: 's77:eighteen#2', go77: 's77:go',
  normal78: "s78:that's", normal78b: 's78:normal', now78: 's78:now', biggest78: "s78:america's", sp78: 's78:sp', seventeen78: 's78:seventeen', seven78: 's78:seven', year78: 's78:year',
  surprise79: 's79:surprise', price79: 's79:price', need79: "s79:doesn't", profit79: 's79:profit',
  fiftysix80: 's80:fiftysix', half80: 's80:half', year80: 's80:year',
  fast81: 's81:fastgrowing', less81: 's81:less', growth81: 's81:growth',
  turns82: 's82:turns', good82: 's82:good', billion82: 's82:billiondollar',
  both83: 's83:both', stop83: 's83:stop', fewer83: 's83:fewer', fall83: 's83:fall', fast83: 's83:fast',
}
const MultiPiece: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, KX)
  const AB = t.buy74 - 6, BC = t.small76 - 6, CD = t.normal78 - 6, DE = t.surprise79 - 6, EF = t.both83 - 6
  const Sa = scene(f, -20, AB), Sb = sceneDip(f, AB, BC), Sc = scene(f, BC, CD), Sd = sceneDip(f, CD, DE), Se = scene(f, DE, EF), Sf = fadeIn(f, EF)
  const rows = Math.round(18 * easeOut(span(f, t.eighteen77 - 4, t.eighteen77b + 6)))
  return (
    <g>
      <BDefs />
      {(Sa > 0 || Se > 0 || Sf > 0 || Sc > 0) && <Vault f={f} />}
      {Sa > 0 && <g opacity={Sa}>
        <g transform="translate(700 905)"><Shade x={0} y={0} w={300} /><rect x={-110} y={-120} width={220} height={120} rx={8} fill="#3A3E60" /><rect x={-110} y={-120} width={220} height={14} fill="#5A5E80" /></g>
        <circle cx={700} cy={730} r={130} fill="url(#ab-glow)" opacity={on(f, t.half71, 8)} /><GoldBar x={700} y={785} w={150} o={on(f, t.half71 - 4, 8)} />
        <Tag x={700} y={720} dx={0} dy={-80} text="$2.5B PROFIT" color={B.gold} size={44} o={on(f, t.profit71, 8)} />
        <circle cx={1180} cy={560} r={300 * on(f, t.hundred72, 14)} fill="url(#ab-glow)" opacity={0.6} />
        <BarTower x={1180} y={905} n={12} w={150} grow={easeOut(span(f, t.whole72, t.billion72 + 18))} />
        <Tag x={1180} y={300} dx={0} dy={0} text="$100B+ VALUE" color={B.gold} size={50} o={on(f, t.billion72, 8)} />
        {[0, 1].map((k) => <Person key={k} f={f} who={k ? 'investorF' : 'investor'} beats={[[0, 'idle', 'neutral'], [t.hundred72, 'shock', 'shocked'], [t.forty73, 'scratchHead', 'thinking'], [t.why73, 'shrug', 'thinking']]} x={k ? 1640 : 330} y={1010} s={0.82} flip={k === 1} />)}
      </g>}
      {Sb > 0 && <g opacity={Sb}>
        <Skyline f={f} />
        {/* # the road of future years: a bar at each milestone, bigger toward the horizon when growing */}
        <path d="M200 1080 L900 560 L1020 560 L1720 1080 Z" fill="#E8DCC4" />
        {Array.from({ length: 7 }, (_, k) => { const p = 1 - k / 7, x = lerp(960, 1260, p), y = lerp(560, 1000, p), g = 1 + on(f, t.growing75, 14) * k * 0.12; return <GoldBar key={k} x={x + 40} y={y} w={lerp(30, 160, p) * g} o={on(f, t.many74 + k * 4, 6)} /> })}
        <Telescope x={420} y={760} s={1.1} />
        <Person f={f} who="investor" beats={[[0, 'lookFar', 'thinking'], [t.many74, 'lookFar', 'smiling'], [t.think75, 'think', 'thinking'], [t.growing75, 'pointUp', 'smiling'], [t.front75, 'offer', 'smiling']]} x={300} y={1010} s={0.85} />
      </g>}
      {Sc > 0 && <g opacity={Sc}>
        <g transform="translate(960 905)"><Shade x={0} y={0} w={1300} /><rect x={-640} y={-200} width={1280} height={26} rx={8} fill="#5A5E80" /><rect x={-610} y={-174} width={16} height={174} fill="#5A5E80" /><rect x={594} y={-174} width={16} height={174} fill="#5A5E80" /></g>
        <GoldBar x={480} y={705} w={120} o={on(f, t.million76 - 4, 8)} />
        <Tag x={480} y={650} dx={0} dy={-90} text="$1M A YEAR" color={B.gold} size={44} o={on(f, t.year76, 8)} />
        {Array.from({ length: 18 }, (_, k) => <GoldBar key={k} x={720 + (k % 9) * 92} y={705 - Math.floor(k / 9) * 46} w={80} o={k < rows ? 1 : 0} />)}
        <Tag x={1090} y={600} dx={0} dy={-110} text="18 YEARS OF PROFIT" color={B.gold} size={44} o={on(f, t.eighteen77b, 8)} />
        <Person f={f} who="hero" beats={[[0, 'present', 'smiling'], [t.version76, 'explain', 'smiling'], [t.say76, 'pointUp', 'thinking'], [t.business76, 'holdChest', 'smiling'], [t.million76, 'point', 'smiling'], [t.eighteen77, 'shock', 'shocked'], [t.go77, 'celebrate', 'smiling']]} x={260} y={1010} s={0.82} />
        <Person f={f} who="buyer" beats={[[0, 'idle', 'neutral'], [t.buyer77, 'push', 'smiling'], [t.go77, 'handshake', 'smiling']]} x={1680} y={1010} s={0.82} flip />
      </g>}
      {Sd > 0 && <g opacity={Sd}>
        <Skyline f={f} />
        {[0, 1, 2, 3, 4, 5].map((k) => <g key={k}><rect x={300 + k * 230} y={905 - (380 + (k % 3) * 90)} width={180} height={380 + (k % 3) * 90} fill={['#5A6AA8', '#7B5E9A', '#3D7BD9'][k % 3]} />{Array.from({ length: 6 }, (_, r) => <rect key={r} x={320 + k * 230} y={905 - (360 + (k % 3) * 90) + r * 56} width={140} height={22} rx={4} fill="#FFE7C6" opacity={0.6} />)}</g>)}
        <Tag x={960} y={285} dx={0} dy={0} text="PRICE = 17.7 × NEXT YEAR’S PROFIT" color={B.gold} size={56} o={on(f, t.seventeen78, 8)} />
        <Person f={f} who="investor" beats={[[0, 'present', 'smiling'], [t.normal78b, 'shrug', 'smiling'], [t.now78, 'point', 'smiling'], [t.sp78, 'point', 'smiling'], [t.seventeen78, 'countA', 'thinking', 'countB', 10]]} x={200} y={1010} s={0.82} />
      </g>}
      {Se > 0 && <g opacity={Se}>
        <circle cx={1200} cy={560} r={330} fill="url(#ab-glow)" opacity={0.5} />
        <BarTower x={1200} y={905} n={12} w={150} />
        <Tag x={1200} y={300} dx={0} dy={0} text="$1 BILLION" color={B.gold} size={54} o={1} />
        <g transform="translate(560 905)"><Shade x={0} y={0} w={300} /><rect x={-110} y={-120} width={220} height={120} rx={8} fill="#3A3E60" /></g>
        <GoldBar x={560} y={785} w={lerp(170, 120, on(f, t.less81, 12))} o={on(f, t.fiftysix80 - 6, 8)} />
        <Tag x={560} y={720} dx={0} dy={-90} text={on(f, t.less81, 6) > 0.5 ? 'EVEN LESS IF GROWING' : '$56.5M PROFIT A YEAR'} color={B.gold} size={42} o={on(f, t.fiftysix80, 8)} />
        <Cross x={1200} y={600} r={70} p={span(f, t.need79, t.need79 + 12) * (1 - on(f, t.fiftysix80 - 4, 6))} />
        <Person f={f} who="hero" beats={[[0, 'think', 'thinking'], [t.surprise79, 'shock', 'shocked'], [t.fiftysix80, 'point', 'smiling'], [t.fast81, 'explain', 'smiling'], [t.turns82, 'celebrate', 'smiling']]} x={240} y={1010} s={0.82} />
      </g>}
      {Sf > 0 && <g opacity={Sf}>
        <BarTower x={1200} y={905} n={Math.round(lerp(12, 6, easeOut(span(f, t.fewer83 - 4, t.fall83 + 12))))} w={150} />
        <Person f={f} who="investor" beats={[[0, 'idle', 'neutral'], [t.stop83, 'despair', 'worried'], [t.fall83, 'shock', 'shocked']]} x={700} y={1010} s={0.82} />
        {[0, 1].map((k) => <Person key={k} f={f} who={k ? 'buyer' : 'investorF'} beats={[[0, 'walkA', 'neutral', 'walkB', 10]]} x={lerp(1500 + k * 120, 2100 + k * 120, easeInOut(span(f, t.stop83, t.fast83 + 10)))} y={1010} s={0.82} />)}
      </g>}
      <Headline f={f} lines={[[t.multiplier70, 'THE MULTIPLIER', B.white, 130], [t.forty73, '40×+ ONE YEAR OF PROFIT', B.white, 108], [t.why73, 'WHY PAY THAT MUCH?', B.white, 116], [t.buy74, 'THEY BUY FUTURE PROFIT', B.ink, 108], [t.small76, 'YOUR SMALL VERSION', B.white, 116], [t.normal78, 'THAT’S NORMAL', B.ink, 120], [t.surprise79, 'A $1B BUSINESS…', B.white, 116], [t.fiftysix80, '…NEEDS ~$56.5M PROFIT', B.white, 110], [t.both83, 'IT WORKS BOTH WAYS', B.white, 116]]} />
      <BGrain />
    </g>
  )
}
export const AB_MULTI = makePiece('ab-multi', 'Step eight: in a gold-lit vault one gold bar on a plinth ($2.5B profit) and a tower of bars rising beside it ($100B+ value) while two investors stare; an investor at a telescope looks down a road of future years with a gold bar at each, growing toward the horizon; your $1M bar and a buyer sliding 18 bars across the table; a skyline of big companies with a 17.7× price tag; the $1 billion tower beside one bar of $56.5M profit a year that shrinks for fast growth; buyers walk away and the tower sinks to half', {
  mood: 'light', Component: MultiPiece, beats: Object.values(KX),
  sfx: [['s71:half', 'pop', 0.05], ['s72:billion', 'cash', 0.07], ['s77:eighteen#2', 'cash', 0.06], ['s78:seventeen', 'tick', 0.05], ['s80:fiftysix', 'pop', 0.06], ['s83:fall', 'thud', 0.06]] })
