// ---------------------------------------------------------------- STEP FIVE + STEP SIX (s48–s60)
// ab-reach  s48–s54
//  A) s49     a busy shopping street: a megaphone billboard swallows a coin for every passer-by it pulls in (expensive);
//             then one happy customer brings a friend by the hand (customers bring customers).
//  B) s50     the painted street at dusk: a guest with a suitcase tells a friend (bubble with a little house), the
//             friend tells the next — a chain of bubbles across the street; the guest walks back to the door again.
//  C) s51–s52 a front door with a 10×10 crowd of tiny people tokens walking in: 91 come straight in (teal), only 9
//             from the billboard (grey); on "single cent" the billboard's coin slot stays empty.
//  D) s53–s54 your options on a table: a share button, a gift, one video card; on "one way" two fade and you water
//             the last one — it grows into a sprouting tree.
// ab-team   s55–s60
//  A) s56     the loft: the founders juggle the laptop, the camera, the mail — task cards spin around them.
//  B) s57     the engineer walks in with his laptop and builds: code cards flow onto his screen.
//  C) s58–s59 desks fill one by one with new hires; each gets a task card from the founders' pinned how-to board
//             (pictures only); a new hire copies it the same way; the team grows bigger than the founders.
//  D) s60     you at a desk lay out your week as task cards, then hand the broom card to a helper first.
import React from 'react'
import { lerp, on, span, easeInOut, easeOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person, type Beat } from '../aimoney/common'
import { B, BDefs, BGrain, Apartment, Bubble, Coin, Cross, FlyCoin, HouseIcon, Laptop, Loft, Megaphone, PaintedStreet, Shade, Suitcase, Tag, Tick, cues, fadeIn, scene, win, FLOOR, Camera } from './kit'
import { Billboard, Can, Desk, Gift, PlayCard, ShareIcon, TaskCard, Token, type TaskGlyph } from './kit2'

const KR = {
  reach48: 's48:reach', millions48: 's48:millions',
  paying49: 's49:paying', expensive49: 's49:expensive', win49: 's49:win', bring49: 's49:bring', next49: 's49:next',
  airbnb50: 's50:airbnb', happy50: 's50:happy', telling50: 's50:telling', friends50: 's50:friends', coming50: 's50:coming',
  twenty51: 's51:twenty', ninetyone51: 's51:ninetyone', visits51: 's51:visits', straight51: 's51:straight', unpaid51: 's51:unpaid', ads51: 's51:ads',
  most52: 's52:most', single52: 's52:single', cent52: 's52:cent', person52: 's52:person',
  business53: 's53:business', share53: 's53:share', reward53: 's53:reward', video53: 's53:video', sending53: 's53:sending',
  one54: 's54:one', works54: 's54:works', pour54: 's54:pour', everything54: 's54:everything',
}
const ReachPiece: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, KR)
  const AB = t.airbnb50 - 6, BC = t.twenty51 - 6, CD = t.business53 - 6
  const Sa = scene(f, -20, AB), Sb = scene(f, AB, BC), Sc = scene(f, BC, CD), Sd = fadeIn(f, CD)
  const chain = (k: number) => on(f, t.telling50 + k * 10, 8)
  return (
    <g>
      <BDefs />
      {Sa > 0 && <g opacity={Sa}>
        <PaintedStreet f={f} night={false} hotel={false} />
        <Billboard x={1440} y={FLOOR + 30} s={1.1} />
        {[0, 1, 2].map((k) => <g key={k}>
          <Person f={f} who={['guest', 'guest2', 'buyer'][k]} beats={[[0, 'walkA', 'neutral', 'walkB', 10]]} x={lerp(-100, 1180 - k * 250, easeInOut(span(f, t.paying49 + k * 12, t.paying49 + k * 12 + 40)))} y={1010} s={0.66} o={1 - on(f, t.win49, 8)} />
          <FlyCoin a={[1700, 1000]} b={[1440, 560]} t={span(f, t.paying49 + k * 12 + 30, t.paying49 + k * 12 + 48)} r={24} />
        </g>)}
        <Person f={f} who="owner" beats={[[0, 'idle', 'neutral'], [t.expensive49, 'despair', 'worried']]} x={1760} y={1010} s={0.8} flip o={1 - on(f, t.win49, 8)} />
        <g opacity={on(f, t.win49 - 4, 8)}>
          <Person f={f} who="guest" beats={[[0, 'walkA', 'smiling', 'walkB', 10], [t.next49, 'present', 'smiling']]} x={lerp(300, 900, easeOut(span(f, t.win49, t.next49)))} y={1010} s={0.8} />
          <Person f={f} who="guest2" beats={[[0, 'walkA', 'smiling', 'walkB', 10], [t.next49, 'waveA', 'smiling']]} x={lerp(100, 600, easeOut(span(f, t.win49, t.next49)))} y={1010} s={0.8} />
          <Tick x={720} y={520} r={50} p={span(f, t.next49, t.next49 + 12)} />
        </g>
      </g>}
      {Sb > 0 && <g opacity={Sb}>
        <PaintedStreet f={f} hotel={false} />
        {[0, 1, 2, 3].map((k) => <g key={k} opacity={k === 0 ? 1 : chain(k - 1)}>
          <Person f={f} who={['guest', 'guest2', 'roomie2', 'buyer'][k]} beats={[[0, 'idle', 'smiling'], [t.telling50 + k * 10, 'talk', 'smiling'], [t.coming50, 'waveA', 'smiling']]} x={260 + k * 440} y={1010 + (k % 2) * 16} s={0.72} flip={false} />
          {k < 3 && <Bubble x={400 + k * 440} y={560} s={0.7} o={chain(k)}><HouseIcon x={0} y={20} s={1.1} /></Bubble>}
        </g>)}
        <Suitcase x={170} y={1010} s={0.55} />
      </g>}
      {Sc > 0 && <g opacity={Sc}>
        <PaintedStreet f={f} night={false} hotel={false} />
        <rect width={1920} height={1080} fill="#FFF1DE" opacity={0.85} />
        {/* # the big open door on the right; 100 tiny visitors walk in */}
        <g transform="translate(1600 905)"><rect x={-150} y={-560} width={300} height={560} rx={10} fill="#FFFFFF" /><rect x={-130} y={-540} width={260} height={540} fill="#FFE7A1" /><circle cy={-300} r={200} fill="url(#ab-glow)" /></g>
        {Array.from({ length: 91 }, (_, k) => { const col = k % 13, row = Math.floor(k / 13), x0 = 520 + col * 62, y = 600 + row * 44
          const x = x0 + 900 * easeInOut(span(f, t.straight51 + row * 4, t.ads51 + 30 + row * 4)), fade = x > 1460 ? Math.max(0, 1 - (x - 1460) / 60) : 1
          return <Token key={k} x={Math.min(x, 1520)} y={y} s={0.85} hue={B.teal} o={on(f, t.ninetyone51 - 10 + col * 0.6, 6) * fade} /> })}
        {Array.from({ length: 9 }, (_, k) => <Token key={k} x={180 + (k % 5) * 56} y={840 + Math.floor(k / 5) * 44} s={0.85} hue="#A8A2B0" o={on(f, t.ninetyone51 + 6, 8)} />)}
        <Billboard x={300} y={800} s={0.6} />
        <Tag x={1600} y={340} dx={0} dy={-40} text="91% CAME FREE" color={B.teal} ink={B.white} size={52} o={on(f, t.ninetyone51, 8)} />
        <Coin x={300} y={520} r={30} o={win(f, t.single52 - 4, t.person52 + 10)} />
        <Cross x={300} y={520} r={44} p={span(f, t.cent52, t.cent52 + 12)} />
      </g>}
      {Sd > 0 && <g opacity={Sd}>
        <PaintedStreet f={f} night={false} hotel={false} />
        <rect width={1920} height={1080} fill="#FFF1DE" opacity={0.35} />
        <g transform="translate(960 905)"><Shade x={0} y={0} w={1000} /><rect x={-500} y={-200} width={1000} height={26} rx={8} fill={B.woodD} /><rect x={-470} y={-174} width={16} height={174} fill={B.woodD} /><rect x={454} y={-174} width={16} height={174} fill={B.woodD} /></g>
        <ShareIcon x={600} y={590} s={0.9} o={on(f, t.share53 - 4, 8) * (1 - on(f, t.one54, 8) * 0.8)} />
        <Gift x={960} y={620} s={0.9} o={on(f, t.reward53 - 4, 8) * (1 - on(f, t.one54, 8) * 0.8)} />
        <g opacity={on(f, t.video53 - 4, 8)}><PlayCard x={1320} y={610} s={0.9} /><circle cx={1320} cy={610} r={150 * on(f, t.pour54, 10)} fill="url(#ab-glow)" opacity={0.8} /></g>
        {/* # the sprout that grows when you pour everything into the one that works */}
        <g transform="translate(1320 700)" opacity={on(f, t.pour54 + 6, 8)}><path d={`M0 0 V${-200 * span(f, t.pour54 + 6, t.everything54 + 20)}`} stroke={B.green} strokeWidth={16} /><circle cy={-230 * span(f, t.pour54 + 6, t.everything54 + 20)} r={90 * span(f, t.pour54 + 10, t.everything54 + 24)} fill={B.green} /><circle cx={-30} cy={-250 * span(f, t.pour54 + 6, t.everything54 + 20)} r={30 * span(f, t.pour54 + 10, t.everything54 + 24)} fill="#FFFFFF" opacity={0.15} /></g>
        <Can x={1530} y={460} s={0.8} pour={span(f, t.pour54 - 4, t.pour54 + 8)} f={f} o={on(f, t.pour54 - 8, 8)} />
        <Person f={f} who="owner" beats={[[0, 'explain', 'smiling'], [t.share53, 'point', 'smiling'], [t.reward53, 'point', 'smiling'], [t.video53, 'point', 'smiling'], [t.one54, 'countOne', 'thinking'], [t.pour54, 'nozzle', 'smiling']]} x={1760} y={1010} s={0.82} flip />
      </g>}
      <Headline f={f} lines={[[t.reach48, 'REACH MILLIONS, CHEAPLY', B.ink, 108], [t.expensive49, 'ADS GET EXPENSIVE FAST', B.ink, 104], [t.bring49, 'CUSTOMERS BRING CUSTOMERS', B.ink, 100], [t.happy50, 'HAPPY GUESTS TELL FRIENDS', B.white, 100], [t.ninetyone51, '91% OF VISITS: NO ADS', B.ink, 110], [t.business53, 'YOUR WAY TO SPREAD', B.ink, 110], [t.one54, 'FIND ONE. POUR IN EVERYTHING.', B.ink, 96]]} />
      <BGrain />
    </g>
  )
}
export const AB_REACH = makePiece('ab-reach', 'Step five: passers-by are pulled in by a megaphone billboard, a coin flying to it for each one (expensive), then one happy customer brings a friend; at dusk guests tell friends in a chain of bubbles with little houses; a grid of 100 tiny visitors walks through a glowing door, 91 teal ones straight in and only 9 grey from the billboard, its coin crossed out; your options on a table (share button, gift, video card), two fade and you water the video until a sprout grows', {
  mood: 'light', Component: ReachPiece, beats: Object.values(KR),
  sfx: [['s49:expensive', 'cash', 0.05], ['s49:next', 'pop', 0.06], ['s50:telling', 'pop', 0.05], ['s51:ninetyone', 'whoosh', 0.06], ['s52:cent', 'tick', 0.06], ['s54:pour', 'swish', 0.06]] })

const KT = {
  team55: 's55:team', everything55: 's55:everything',
  start56: 's56:start', every56: 's56:every', website56: 's56:website', photos56: 's56:photos', emails56: 's56:emails',
  person57: 's57:person', much57: 's57:much', third57: 's57:third', engineer57: 's57:engineer', nathan57: 's57:nathan', technology57: 's57:technology',
  hired58: 's58:hired', job58: 's58:job', time58: 's58:time', wrote58: 's58:wrote', done58: 's58:done', new58: 's58:new', day58: 's58:day',
  grows59: 's59:grows', bigger59: 's59:bigger',
  simple60: 's60:simple', write60: 's60:write', task60: 's60:task', week60: 's60:week', hand60: 's60:hand', worst60: 's60:worst',
}
const G: TaskGlyph[] = ['code', 'camera', 'mail', 'chat', 'broom', 'coin']
const TeamPiece: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, KT)
  const AB = t.hired58 - 6, BC = t.simple60 - 6
  const Sa = scene(f, -20, AB), Sb = scene(f, AB, BC), Sc = fadeIn(f, BC)
  const spin = f / 14
  const nate = easeInOut(span(f, t.third57 - 6, t.engineer57 + 16))
  const hire = (k: number) => on(f, t.hired58 + k * 12, 8)
  return (
    <g>
      <BDefs />
      {(Sa > 0 || Sb > 0) && <Loft f={f} />}
      {Sa > 0 && <g opacity={Sa}>
        {/* # juggling every job: task cards orbit the founders */}
        {[0, 1, 2].map((k) => { const a = spin + k * 2.1, cx = 620, o = on(f, [t.website56, t.photos56, t.emails56][k] - 4, 6) * (1 - on(f, t.engineer57 + 10, 10)); return <TaskCard key={k} x={cx + Math.cos(a) * 260} y={520 + Math.sin(a) * 90} g={G[k]} s={0.9} r={Math.sin(a) * 12} o={o} /> })}
        <Person f={f} who="roomie" beats={[[0, 'idle', 'neutral'], [t.every56, 'carryHeavy', 'worried'], [t.website56, 'type', 'worried'], [t.much57, 'despair', 'worried'], [t.nathan57, 'waveA', 'smiling']]} x={520} y={1010} s={0.85} />
        <Person f={f} who="roomie2" beats={[[0, 'carry', 'worried'], [t.website56, 'reachUp', 'worried'], [t.photos56, 'holdUp', 'worried'], [t.emails56, 'carryHeavy', 'worried'], [t.much57, 'slump', 'worried'], [t.nathan57, 'waveA', 'smiling']]} x={760} y={1010} s={0.85} flip />
        <Camera x={760} y={690} s={0.4} />
        {/* # the engineer walks in and builds */}
        <Person f={f} who="coder" beats={[[0, 'walkA', 'smiling', 'walkB', 10], [t.nathan57, 'waveA', 'smiling'], [t.technology57, 'typeSit', 'smiling']]} x={lerp(2050, 1420, nate)} y={1010} s={0.85} flip o={on(f, t.third57 - 8, 6)} />
        <Desk x={1560} y={FLOOR + 30} o={on(f, t.engineer57, 10)}><Laptop x={0} y={0} s={0.5} glow={on(f, t.technology57, 8) * 0.6}>{Array.from({ length: 5 }, (_, k) => <rect key={k} x={-150 + (k % 2) * 30} y={-90 + k * 36} width={180 - (k % 3) * 40} height={16} rx={8} fill={[B.coral, B.teal, B.blue][k % 3]} opacity={on(f, t.technology57 + k * 4, 4)} />)}</Laptop></Desk>
      </g>}
      {Sb > 0 && <g opacity={Sb}>
        {/* # the how-to board: pinned picture cards */}
        <g transform="translate(960 380)"><rect x={-300} y={-110} width={600} height={220} rx={14} fill="#F6EEE4" />{G.slice(0, 4).map((g, k) => <TaskCard key={k} x={-210 + k * 140} y={0} g={g} s={0.85} o={on(f, t.wrote58 + k * 4, 6)} />)}</g>
        {[0, 1, 2, 3].map((k) => { const x = 260 + k * 470 - (k > 1 ? 0 : 0); return <g key={k} opacity={hire(k)}>
          <Desk x={x} y={FLOOR + 40} s={0.8}><Laptop x={0} y={0} s={0.42} /></Desk>
          <Person f={f} who={['worker', 'guest', 'coder', 'guest2'][k]} beats={[[0, 'waveA', 'smiling'], [t.wrote58, 'typeSit', 'smiling'], [t.new58, k === 3 ? 'read' : 'typeSit', 'smiling'], [t.bigger59, 'celebrate', 'smiling']]} x={x + (k % 2 ? 170 : -170)} y={1010} s={0.72} flip={k % 2 === 1} />
          <TaskCard x={x} y={lerp(380, 700, easeOut(span(f, t.time58 + k * 6, t.time58 + k * 6 + 16)))} g={G[k]} s={0.6} o={on(f, t.time58 + k * 6, 6)} />
        </g> })}
        <Tick x={1670} y={560} r={44} p={span(f, t.day58, t.day58 + 12)} />
      </g>}
      {Sc > 0 && <g opacity={Sc}>
        <Apartment f={f} night={false} rug={false} window={false} />
        <g transform="translate(860 905)"><Shade x={0} y={0} w={900} /><rect x={-440} y={-200} width={880} height={24} rx={8} fill={B.woodD} /><rect x={-420} y={-176} width={16} height={176} fill={B.woodD} /><rect x={404} y={-176} width={16} height={176} fill={B.woodD} /></g>
        {G.map((g, k) => { const handed = k === 4 ? easeInOut(span(f, t.hand60, t.worst60 + 10)) : 0; return <TaskCard key={k} x={lerp(520 + k * 140, 1380, handed)} y={lerp(640, 720, handed)} g={g} s={0.9} r={(k - 2.5) * 4} hue={k === 4 ? B.teal : B.coral} o={on(f, t.write60 + k * 4, 6)} /> })}
        <Person f={f} who="owner" beats={[[0, 'explain', 'smiling'], [t.write60, 'type', 'thinking'], [t.week60, 'countA', 'thinking', 'countB', 10], [t.hand60, 'offer', 'smiling'], [t.worst60, 'relief', 'smiling']]} x={320} y={1010} s={0.85} />
        <Person f={f} who="worker" beats={[[0, 'idle', 'smiling'], [t.hand60, 'receive', 'smiling'], [t.worst60, 'thumbsUp', 'smiling']]} x={1500} y={1010} s={0.85} flip o={on(f, t.hand60 - 10, 8)} />
      </g>}
      <Headline f={f} lines={[[t.team55, 'BUILD A TEAM', B.white, 124], [t.every56, 'DOING EVERY JOB', B.white, 116], [t.third57, 'A THIRD FOUNDER', B.white, 116], [t.hired58, 'HIRE ONE JOB AT A TIME', B.white, 104], [t.wrote58, 'WRITE DOWN HOW IT’S DONE', B.white, 100], [t.grows59, 'BIGGER THAN YOU', B.white, 120], [t.simple60, 'HAND OFF YOUR WORST JOB FIRST', B.ink, 92]]} />
      <BGrain />
    </g>
  )
}
export const AB_TEAM = makePiece('ab-team', 'Step six: in a brick loft the founders juggle every job as picture task cards orbit them (website, photos, mail), the engineer walks in and builds code on his laptop; desks fill one by one with new hires, each getting a task card from a pinned how-to board of picture cards, a tick for the same way from day one; you lay out your week as task cards and hand the broom card to a helper first', {
  mood: 'light', Component: TeamPiece, beats: Object.values(KT),
  sfx: [['s56:website', 'pop', 0.05], ['s56:photos', 'pop', 0.05], ['s56:emails', 'pop', 0.05], ['s57:nathan', 'swish', 0.05], ['s58:hired', 'pop', 0.05], ['s60:hand', 'whoosh', 0.05]] })
