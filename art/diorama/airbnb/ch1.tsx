// ---------------------------------------------------------------- STEP ONE + STEP TWO (s11–s26)
// ab-problem  s11–s19
//  A) s11–s12 the painted street by day: you hold a sparkly bulb (a clever idea) — on "clever" it gets a red cross;
//             on "problem" your flipped umbrella pops up beside you with a green tick.
//  B) s13     the apartment at dusk: the roommates sketch at the table (two designers); on "money" an empty wallet
//             opens with moths; on "month" a calendar page tears off, then another.
//  C) s14–s15 the painted street at night: visitors with suitcases stream in (conference); on "hotel" the hotel
//             glows full and its door turns them away (cross); "two problems": the roommates' empty wallet on the
//             left, a tired visitor with a bed bubble on the right.
//  D) s16–s19 the test, in a park: one person pays coins for a leaky umbrella (a bad fix), another stands in the rain
//             grimacing (putting up with it); on "yes" a tick; on "nobody cares" a lonely stall that everyone walks past.
// ab-prove    s20–s26
//  A) s20–s21 the apartment: a phone (app) crossed, a hired helper crossed; on "air beds" three beds inflate;
//             on "web page" the laptop glows with one listing card.
//  B) s22–s23 the door opens: three designers walk in with suitcases, each drops a coin into the jar on the table.
//  C) s24–s26 you at a market stall with a tiny cardboard-box version; your piggy bank stays safe at home (glow);
//             on "pay" customers drop coins (tick), on "survey" a clipboard "?" gets a cross; on "don't" nobody buys,
//             you shrug — a weekend calendar page tears off but the piggy bank still glows.
import React from 'react'
import { lerp, on, span, easeInOut, easeOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person, hand, type Beat } from '../aimoney/common'
import { B, BDefs, BGrain, Airbed, Apartment, Bubble, Bulb, Coin, Cross, FlyCoin, HouseIcon, Jar, Laptop, ListingCard, MonthPage, PaintedStreet, PhoneB, Shade, Suitcase, Tag, Tick, cues, fadeIn, scene, win, FLOOR } from './kit'
import { Desk, Piggy, Stall, Survey, Wallet } from './kit2'

// # a sunny park for the test scene
const Park: React.FC<{ f: number; rain?: number }> = ({ f, rain = 0 }) => (
  <g>
    <rect width={1920} height={FLOOR} fill="url(#ab-morning)" />
    <path d="M0 640 Q500 560 1000 600 T1920 580 V905 H0 Z" fill="#B5DCA0" />
    {[[200, 640], [760, 610], [1700, 620]].map(([x, y], k) => <g key={k}><rect x={x - 9} y={y} width={18} height={90} fill={B.woodD} /><circle cx={x + Math.sin(f / 50 + k) * 2} cy={y - 50} r={90} fill={B.green} /><circle cx={x - 30} cy={y - 80} r={30} fill="#FFFFFF" opacity={0.12} /></g>)}
    <rect y={FLOOR - 160} width={1920} height={1080 - FLOOR + 160} fill="#8FCB6E" />
    <rect y={FLOOR} width={1920} height={1080 - FLOOR} fill="#7FB86E" />
    {rain > 0 && <g opacity={rain}><ellipse cx={1340} cy={360} rx={220} ry={70} fill="#8E9CB8" /><ellipse cx={1250} cy={330} rx={120} ry={60} fill="#9AA8C2" />{Array.from({ length: 16 }, (_, k) => { const x = 1160 + (k * 23) % 360, y = 420 + ((k * 61 + f * 22) % 520); return <path key={k} d={`M${x} ${y} l-6 26`} stroke="#6E8CC0" strokeWidth={4} /> })}</g>}
  </g>
)
const Leaky: React.FC<{ x: number; y: number; f: number }> = ({ x, y, f }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-4} y={-230} width={8} height={230} fill="#2E2C38" />
    <path d="M-150 -220 Q0 -330 150 -220 Q0 -250 -150 -220 Z" fill="#9AA0AE" /><path d="M-40 -262 l26 18 l-20 6 Z M60 -250 l18 20 l-22 2 Z" fill="#E6F0FF" />
    {[0, 1].map((k) => <circle key={k} cx={-20 + k * 70} cy={-230 + ((f * 4 + k * 40) % 120)} r={7} fill="#6E8CC0" />)}
  </g>
)

const KP = {
  problem11: 's11:problem', real11: 's11:real', feel11: 's11:feel',
  clever12: 's12:clever', idea12: 's12:idea', problem12: 's12:problem',
  brian13: 's13:brian', joe13: 's13:joe', designers13: 's13:designers', money13: 's13:money', month13: 's13:month',
  noticed14: 's14:noticed', conference14: 's14:conference', city14: 's14:city', hotel14: 's14:hotel', full14: 's14:full',
  two15: 's15:two', once15: 's15:once', money15: 's15:money', visitors15: 's15:visitors', sleep15: 's15:sleep',
  good16: 's16:good', feel16: 's16:feel', costs16: 's16:costs', searching16: 's16:searching', fix16: 's16:fix',
  test17: 's17:test', ask17: 's17:ask', yourself17: 's17:yourself', paying17: 's17:paying', bad17: 's17:bad', putting17: 's17:putting', hate17: 's17:hate',
  yes18: 's18:yes', real18: 's18:real',
  nobody19: 's19:nobody', look19: 's19:look', fix19: 's19:fix', product19: 's19:product', care19: 's19:care',
}
const ProblemPiece: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, KP)
  const AB = t.joe13, BC = t.noticed14 - 6, CD = t.good16 - 6
  const Sa = scene(f, -20, AB), Sb = scene(f, AB, BC), Sc = scene(f, BC, CD), Sd = fadeIn(f, CD)
  const me: Beat[] = [[0, 'holdUp', 'smiling'], [t.real11, 'holdUp', 'thinking'], [t.feel11, 'think', 'thinking'], [t.clever12, 'holdUp', 'smiling'], [t.idea12, 'crossNoA', 'neutral'], [t.problem12, 'point', 'smiling']]
  const bulbAt = hand(f, me, 760, 1010, 0.95)
  const walk = (k: number) => easeInOut(span(f, t.noticed14 + k * 8, t.hotel14 + k * 6))
  const turn = on(f, t.full14, 10)
  return (
    <g>
      <BDefs />
      {Sa > 0 && <g opacity={Sa}>
        <PaintedStreet f={f} night={false} hotel={false} />
        <Bulb x={bulbAt.x} y={bulbAt.y - 70} s={0.45} lit={1 - on(f, t.idea12, 8) * 0.7} />
        <Cross x={bulbAt.x} y={bulbAt.y - 70} r={60} p={span(f, t.clever12 + 4, t.idea12 + 6)} />
        <Person f={f} who="roomie2" beats={me} x={760} y={1010} s={0.95} />
        <g opacity={on(f, t.problem12 - 4, 8)} transform={`translate(1200 ${FLOOR + 90})`}><path d="M-4 0 V-230" stroke="#2E2C38" strokeWidth={8} /><path d="M-160 -150 Q-70 -230 0 -280 Q70 -230 160 -150 Q0 -230 -160 -150 Z" fill={B.coral} /></g>
        <Tick x={1340} y={600} r={50} p={span(f, t.problem12 + 2, t.problem12 + 14)} />
      </g>}
      {Sb > 0 && <g opacity={Sb}>
        <Apartment f={f} rug={false} />
        <Desk x={700} y={FLOOR + 40}>
          <g transform="translate(-60 -10) rotate(-6)"><rect x={-70} y={-50} width={140} height={100} rx={6} fill="#FFFFFF" /><path d={`M-50 20 Q-20 ${-30 + 20 * Math.sin(f / 6)} 10 10 T50 -10`} fill="none" stroke={B.coral} strokeWidth={6} /></g>
          <g transform="translate(90 -10) rotate(5)"><rect x={-60} y={-46} width={120} height={92} rx={6} fill="#FFFFFF" /><rect x={-40} y={-26} width={44} height={44} fill={B.teal} opacity={0.7} /><circle cx={24} cy={0} r={18} fill={B.gold} opacity={0.8} /></g>
        </Desk>
        <Person f={f} who="roomie" beats={[[0, 'type', 'thinking'], [t.joe13, 'type', 'smiling'], [t.money13, 'emptyPockets', 'worried'], [t.month13, 'facepalm', 'worried']]} x={430} y={1010} s={0.85} />
        <Person f={f} who="roomie2" beats={[[0, 'idle', 'neutral'], [t.joe13, 'waveA', 'smiling'], [t.designers13, 'present', 'smiling'], [t.money13, 'shrug', 'worried'], [t.month13, 'despair', 'worried']]} x={980} y={1010} s={0.85} flip />
        <Wallet x={1300} y={860} s={0.9} o={on(f, t.money13 - 4, 8)} empty={span(f, t.money13, t.money13 + 20)} />
        {[0, 1].map((k) => <MonthPage key={k} x={900} y={400 + (span(f, t.month13 + k * 10, t.month13 + k * 10 + 20) * 300)} s={0.9} n={k + 1} o={on(f, t.month13 - 6, 6) * (1 - span(f, t.month13 + k * 10 + 10, t.month13 + k * 10 + 20))} />)}
        <MonthPage x={900} y={400} s={0.9} n={3} o={on(f, t.month13 + 12, 6)} />
      </g>}
      {Sc > 0 && <g opacity={Sc}>
        <PaintedStreet f={f} />
        {/* # visitors with suitcases stream toward the hotel, then turn away */}
        {[0, 1, 2, 3].map((k) => { const x = lerp(-120 - k * 160, 1300 - k * 250, walk(k)) - turn * 90; return <g key={k}>
          <Person f={f} who={['guest', 'guest2', 'buyer', 'investorF'][k]} beats={[[0, 'walkA', 'smiling', 'walkB', 10], [t.hotel14 + k * 4, 'idle', 'thinking'], [t.full14, 'shrug', 'worried'], [t.sleep15, 'despair', 'worried']]} x={x} y={1010 + (k % 2) * 30} s={0.62} flip={turn > 0.5} />
          <Suitcase x={x + (turn > 0.5 ? -60 : 60)} y={1010 + (k % 2) * 30} s={0.6} hue={[B.teal, B.coral, B.gold, B.blue][k]} />
        </g> })}
        <Cross x={1500} y={760} r={56} p={span(f, t.full14, t.full14 + 14)} />
        <Bubble x={420} y={430} s={0.9} o={on(f, t.money15 - 4, 8)}><g transform="translate(0 -6) scale(0.6)"><Wallet x={0} y={20} empty={1} /></g></Bubble>
        <Bubble x={1040} y={460} s={0.9} o={on(f, t.visitors15, 8)} tail="r"><g transform="translate(0 30) scale(0.42)"><Airbed x={0} y={0} k={1} /></g></Bubble>
      </g>}
      {Sd > 0 && <g opacity={Sd}>
        <Park f={f} rain={on(f, t.putting17 - 4, 10) * (1 - on(f, t.nobody19 - 6, 8))} />
        <g opacity={1 - on(f, t.nobody19 - 6, 8)}>
          {/* # left: paying for a bad fix — a leaky umbrella bought with coins */}
          <g opacity={on(f, t.paying17 - 8, 8)}>
            <Leaky x={620} y={790} f={f} />
            <Person f={f} who="guest" beats={[[0, 'idle', 'neutral'], [t.paying17, 'offer', 'worried'], [t.bad17, 'hold', 'angry']]} x={560} y={1010} s={0.8} />
            {[0, 1, 2].map((k) => <FlyCoin key={k} a={[620, 700]} b={[260, 640]} t={span(f, t.paying17 + k * 5, t.paying17 + k * 5 + 18)} r={22} />)}
            <g transform="translate(260 905)"><Shade x={0} y={0} w={200} /><rect x={-80} y={-180} width={160} height={180} rx={10} fill={B.coral} /><rect x={-80} y={-200} width={160} height={30} rx={8} fill={B.coralD} /></g>
          </g>
          {/* # right: putting up with it — standing in the rain, grimacing */}
          <Person f={f} who="guest2" beats={[[0, 'idle', 'neutral'], [t.putting17, 'armsCrossed', 'angry'], [t.hate17, 'despair', 'angry']]} x={1340} y={1010} s={0.8} o={on(f, t.putting17 - 8, 8)} />
          <Person f={f} who="roomie2" beats={[[0, 'explain', 'smiling'], [t.feel16, 'holdChest', 'thinking'], [t.costs16, 'countA', 'thinking'], [t.searching16, 'lookFar', 'thinking'], [t.test17, 'pointUp', 'smiling'], [t.ask17, 'think', 'thinking'], [t.yourself17, 'holdChest', 'thinking'], [t.paying17, 'point', 'thinking'], [t.putting17, 'point', 'thinking'], [t.yes18, 'thumbsUp', 'smiling']]} x={960} y={1010} s={0.8} />
          <Tick x={960} y={520} r={60} p={span(f, t.yes18, t.yes18 + 12)} />
        </g>
        {/* # nobody cares: a lonely stall, people walk past without looking */}
        <g opacity={on(f, t.nobody19 - 6, 8)}>
          <Stall x={560} y={FLOOR + 60} s={0.9} />
          <Person f={f} who="owner" beats={[[0, 'pitch', 'smiling'], [t.look19, 'present', 'smiling'], [t.fix19, 'pitch', 'worried'], [t.product19, 'shrug', 'worried'], [t.care19, 'slump', 'worried']]} x={860} y={1010} s={0.78} flip />
          {[0, 1].map((k) => <Person key={k} f={f} who={k ? 'guest2' : 'guest'} beats={[[0, 'walkA', 'neutral', 'walkB', 10]]} x={lerp(1080 + k * 220, 2100 + k * 220, span(f, t.nobody19 - 6 + k * 10, t.care19 + 50))} y={1030} s={0.7} />)}
          <Cross x={560} y={560} r={56} p={span(f, t.care19, t.care19 + 14)} />
        </g>
      </g>}
      <Headline f={f} lines={[[t.clever12, 'NOT A CLEVER IDEA…', B.ink, 104], [t.problem12, 'A PROBLEM', B.ink, 120], [t.designers13, 'TWO BROKE DESIGNERS', B.ink, 104], [t.hotel14, 'EVERY HOTEL: FULL', B.white, 110], [t.two15, 'TWO PROBLEMS AT ONCE', B.white, 104], [t.test17, 'THE TEST', B.ink, 120], [t.yes18, 'YES = A REAL PROBLEM', B.ink, 104], [t.nobody19, 'NOBODY CARES = NO BUSINESS', B.ink, 96]]} />
      <BGrain />
    </g>
  )
}
export const AB_PROBLEM = makePiece('ab-problem', 'Step one: you hold a sparkly bulb that gets crossed (not a clever idea), your flipped umbrella pops up with a tick (a problem); the two designers sketch at their table, an empty wallet with moths and calendar pages tearing off; visitors with suitcases stream to the full hotel and are turned away, a wallet bubble and a bed bubble (two problems); in a park one person pays coins for a leaky umbrella and another grimaces in the rain (the test), a tick on yes; a lonely stall everyone walks past gets a cross', {
  mood: 'light', Component: ProblemPiece, beats: Object.values(KP),
  sfx: [['s12:idea', 'tick', 0.06], ['s12:problem', 'pop', 0.06], ['s13:money', 'swish', 0.05], ['s14:full', 'thud', 0.06], ['s18:yes', 'pop', 0.06], ['s19:care', 'tick', 0.06]] })

const KV = {
  prove20: 's20:prove', pay20: 's20:pay', build20: 's20:build', big20: 's20:big',
  chesky21: 's21:chesky', app21: 's21:app', hire21: 's21:hire', anyone21: 's21:anyone', had21: 's21:had', beds21: 's21:beds', web21: 's21:web', page21: 's21:page',
  three22: 's22:three', designers22: 's22:designers', took22: 's22:took', first22: 's22:first', guests22: 's22:guests',
  strangers23: 's23:strangers', paid23: 's23:paid', floor23: 's23:floor', worked23: 's23:worked', spent23: 's23:spent',
  same24: 's24:same', savings24: 's24:savings', smallest24: 's24:smallest', fix24: 's24:fix', ask24: 's24:ask', pay24: 's24:pay',
  pay25: 's25:pay', learned25: 's25:learned', survey25: 's25:survey',
  dont26: "s26:don't", weekend26: 's26:weekend', savings26: 's26:savings',
}
const ProvePiece: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, KV)
  const AB = t.three22 - 6, BC = t.same24 - 6
  const Sa = scene(f, -20, AB), Sb = scene(f, AB, BC), Sc = fadeIn(f, BC)
  const bed = (k: number) => span(f, t.beds21 - 10 + k * 8, t.beds21 + 10 + k * 8)
  const enter = (k: number) => easeInOut(span(f, t.three22 + k * 10, t.guests22 + k * 8))
  const sold = on(f, t.pay25 - 4, 8) * (1 - on(f, t.dont26 - 6, 8))
  return (
    <g>
      <BDefs />
      {(Sa > 0 || Sb > 0) && <g opacity={Math.max(Sa, Sb)}>
        <Apartment f={f} night={false} />
        {/* # the door on the left wall */}
        <g transform="translate(150 905)"><rect x={-90} y={-430} width={180} height={430} fill="#F2E2D6" /><rect x={-76} y={-416} width={152} height={416} fill="#2A1E2A" /><g transform={`translate(-76 0) scale(${lerp(1, 0.15, easeOut(span(f, t.three22 - 6, t.three22 + 6)))} 1)`}><rect x={0} y={-416} width={152} height={416} fill="#9A5A44" /><circle cx={130} cy={-210} r={8} fill={B.gold} /></g></g>
        {[0, 1, 2].map((k) => <Airbed key={k} x={460 + k * 360} y={1050} k={Math.max(bed(k), Sb > 0 ? 1 : 0)} s={0.45} />)}
        <Desk x={1730} y={FLOOR + 20} s={0.85}><Laptop x={0} y={0} s={0.55} glow={win(f, t.web21 - 4, t.three22)} o={on(f, t.web21 - 6, 8)}><ListingCard x={0} y={0} s={0.9} /></Laptop>{Sb > 0 && <Jar x={-110} y={0} k={span(f, t.took22, t.spent23) * 0.5} s={0.45} />}</Desk>
      </g>}
      {Sa > 0 && <g opacity={Sa}>
        <PhoneB x={700} y={560} s={0.5} o={win(f, t.app21 - 6, t.anyone21 + 4)}><rect x={-90} y={-180} width={180} height={300} rx={20} fill="#EEF2F7" />{[-120, -40, 40].map((y) => <rect key={y} x={-80} y={y} width={160} height={50} rx={10} fill="#D8D2DC" />)}</PhoneB>
        <Cross x={700} y={560} r={60} p={span(f, t.app21, t.app21 + 12) * (1 - on(f, t.anyone21, 6))} />
        <Person f={f} who="worker" beats={[[0, 'idle', 'smiling']]} x={1060} y={1010} s={0.7} o={win(f, t.hire21 - 6, t.had21)} />
        <Cross x={1060} y={720} r={60} p={span(f, t.hire21, t.hire21 + 12) * (1 - on(f, t.had21 - 4, 6))} />
        <Person f={f} who="roomie" beats={[[0, 'explain', 'smiling'], [t.chesky21, 'present', 'smiling'], [t.app21, 'crossNoA', 'neutral', 'crossNoB', 10], [t.had21, 'present', 'smiling'], [t.beds21, 'reachDown', 'smiling', 'pull', 12], [t.web21, 'point', 'smiling']]} x={290} y={1010} s={0.82} />
      </g>}
      {Sb > 0 && <g opacity={Sb}>
        {[0, 1, 2].map((k) => { const x = lerp(150, 640 + k * 360, enter(k)); return <g key={k} opacity={on(f, t.three22 + k * 10 - 4, 6)}>
          <Person f={f} who={['guest', 'guest2', 'buyer'][k]} beats={[[0, 'walkA', 'smiling', 'walkB', 10], [t.guests22 + k * 8, 'waveA', 'smiling'], [t.paid23 + k * 4, 'offer', 'smiling'], [t.floor23, 'thumbsUp', 'smiling']]} x={x} y={1010 - (k % 2) * 10} s={0.66} />
          <Suitcase x={x + 70} y={1010} s={0.5} hue={[B.teal, B.coral, B.gold][k]} />
          <FlyCoin a={[x + 40, 760]} b={[1640, 840]} t={span(f, t.paid23 + k * 6, t.paid23 + k * 6 + 22)} r={22} />
        </g> })}
        <Person f={f} who="roomie2" beats={[[0, 'waveA', 'smiling', 'waveB', 10], [t.first22, 'celebrate', 'smiling'], [t.worked23, 'fistPump', 'smiling']]} x={300} y={1010} s={0.8} />
        <Tag x={1640} y={790} dx={-60} dy={-180} text="ALMOST $0 SPENT" size={38} o={on(f, t.spent23 - 4, 8)} />
      </g>}
      {Sc > 0 && <g opacity={Sc}>
        <PaintedStreet f={f} night={false} hotel={false} />
        <rect y={0} width={1920} height={1080} fill="#FFF1DE" opacity={0.25} />
        <Stall x={820} y={FLOOR + 60} s={0.95} box={span(f, t.smallest24 - 6, t.smallest24 + 8)} />
        <Person f={f} who="hero" beats={[[0, 'present', 'smiling'], [t.savings24, 'holdChest', 'worried'], [t.smallest24, 'present', 'smiling'], [t.ask24, 'pitch', 'smiling'], [t.learned25, 'thumbsUp', 'smiling'], [t.survey25, 'crossNoA', 'neutral'], [t.dont26, 'shrug', 'neutral'], [t.savings26, 'relief', 'smiling']]} x={1180} y={1010} s={0.85} flip />
        {/* # your piggy bank stays at home, glowing safe */}
        <g transform="translate(1600 660)"><rect x={-150} y={-120} width={300} height={260} rx={20} fill="#FFFFFF" opacity={0.85} /><Piggy x={0} y={110} s={0.9} safe={on(f, t.savings24, 10)} /></g>
        <Cross x={1600} y={650} r={50} p={0} />
        {[0, 1].map((k) => <g key={k} opacity={sold}><Person f={f} who={k ? 'guest2' : 'guest'} beats={[[0, 'offer', 'smiling'], [t.learned25, 'thumbsUp', 'smiling']]} x={460 - k * 220} y={1010 + k * 20} s={0.7} /><FlyCoin a={[520 - k * 220, 760]} b={[820, 690]} t={span(f, t.pay25 + k * 6, t.pay25 + k * 6 + 18)} r={22} /></g>)}
        <Tick x={820} y={520} r={56} p={span(f, t.pay25 + 6, t.pay25 + 18) * (1 - on(f, t.dont26 - 6, 8))} />
        <Survey x={460} y={600} s={0.8} o={win(f, t.survey25 - 6, t.dont26 - 2)} />
        <Cross x={460} y={600} r={70} p={span(f, t.survey25, t.survey25 + 12) * (1 - on(f, t.dont26 - 6, 6))} />
        <MonthPage x={460} y={lerp(560, 960, span(f, t.weekend26, t.weekend26 + 18))} s={1} n={6} o={on(f, t.weekend26 - 6, 6) * (1 - span(f, t.weekend26 + 8, t.weekend26 + 18))} />
      </g>}
      <Headline f={f} lines={[[t.prove20, 'PROVE THEY’LL PAY', B.ink, 116], [t.app21, 'NO APP. NO STAFF.', B.ink, 116], [t.beds21, 'JUST 3 AIR BEDS', B.ink, 116], [t.three22, 'THE FIRST 3 GUESTS', B.ink, 112], [t.same24, 'YOUR VERSION', B.ink, 120], [t.smallest24, 'THE SMALLEST VERSION FIRST', B.ink, 96], [t.dont26, 'LOSE A WEEKEND, NOT YOUR SAVINGS', B.ink, 86]]} />
      <BGrain />
    </g>
  )
}
export const AB_PROVE = makePiece('ab-prove', 'Step two: in the apartment a phone app and a hired helper each get a cross, three air beds inflate and the laptop glows with one listing; the door opens and three designers walk in with suitcases, each coin flying into the jar (almost nothing spent); you at a market stall with a tiny cardboard-box version while your piggy bank glows safe at home, customers pay (tick), a survey clipboard gets a cross, a weekend calendar page tears off', {
  mood: 'light', Component: ProvePiece, beats: Object.values(KV),
  sfx: [['s21:app', 'tick', 0.06], ['s21:hire', 'tick', 0.06], ['s21:beds', 'whoosh', 0.06], ['s22:three', 'swish', 0.05], ['s23:paid', 'cash', 0.07], ['s25:pay', 'cash', 0.06], ['s25:survey', 'tick', 0.06]] })
