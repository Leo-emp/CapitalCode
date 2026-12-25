// ---------------------------------------------------------------- chapter 2: reaching millions (s28–s43)
import React from 'react'
import { lerp, on, span, easeInOut, easeOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person } from '../aimoney/common'
import { B, BDefs, BGrain, BIG, Box, Business, Camera, Coins, Cross, PlayCard, Razor, Shade, Street, Tag, Tick, cues, fadeIn, pop, scene, win } from './kit'
import { Apartments, Balance, CalPage, Crowd, Folk, FlyCoin, House, Mailbox, Megaphone, Shelves, Studio, TVSet, folkLook } from './kit2'

// # a grand department-store front with seven tall display windows; lit = how many windows show the rose box
const DeptStore: React.FC<{ x: number; y: number; lit: number; f?: number }> = ({ x, y, lit, f = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <Shade x={0} y={0} w={1500} />
    <rect x={-720} y={-560} width={1440} height={560} fill="#F1DCC0" /><rect x={-720} y={-560} width={1440} height={560} fill="url(#bb-bricks)" opacity={0.18} />
    <rect x={-760} y={-600} width={1520} height={50} rx={8} fill={B.ink} /><rect x={-760} y={-560} width={1520} height={14} fill={B.goldD} />
    {Array.from({ length: 7 }, (_, k) => { const wx = -620 + k * 206, on1 = clamp(lit - k)
      return <g key={k}>
        <path d={`M${wx - 80} -440 H${wx + 80} L${wx + 66} -400 H${wx - 66} Z`} fill={k % 2 ? B.sage : B.rose} />
        <rect x={wx - 70} y={-400} width={140} height={300} rx={6} fill={on1 > 0 ? '#FFF3DC' : '#D9C6AA'} />
        {on1 > 0 && <g transform={`translate(${wx} -160) scale(${0.3 + 0.7 * easeOut(on1)})`}><rect x={-46} y={-80} width={92} height={80} rx={8} fill={B.rose} /><rect x={-46} y={-80} width={92} height={20} rx={8} fill={B.roseD} /><path d="M-16 -50 V0 M16 -50 V0" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.85} /></g>}
        <rect x={wx - 70} y={-100} width={140} height={16} fill={B.woodD} />
      </g> })}
    <rect x={-80} y={-90} width={160} height={90} fill={B.woodD} opacity={0.8} />
    <circle cx={0} cy={-500 + 4 * Math.sin(f / 20)} r={0} />
  </g>
)
const clamp = (x: number) => Math.max(0, Math.min(1, x))

// ================================================================ bb-reach  s28–s31
const KR = {
  word28: 's28:word', huge28: 's28:huge', numbers28: 's28:numbers', fortune28: 's28:fortune', each28: 's28:each',
  seven29: 's29:seven', stores29: 's29:stores', sent29: 's29:sent', show29: 's29:show',
  november30: 's30:november', named30: 's30:named', favorite30: 's30:favorite', things30: 's30:things',
  suddenly31: 's31:suddenly', millions31: 's31:millions', viewers31: 's31:viewers', barely31: 's31:barely', heard31: 's31:heard', product31: 's31:product', started31: 's31:started',
}
const ReachPiece: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, KR)
  const AB = t.seven29 - 6, BC = t.november30 - 6, CD = t.suddenly31 - 6
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = fadeIn(f, CD)
  const parcel = span(f, t.sent29, t.show29 + 14)
  return (
    <g>
      <BDefs dark={Ds > 0.5} />
      {A > 0 && <g opacity={A}>
        <Street f={f} />
        <Business x={700} y={905} s={1.0} floors={1 + on(f, t.word28, 16)} lit={[0, on(f, t.huge28, 8)]} f={f} />
        <Megaphone x={980} y={420} s={0.9} r={-8} blast={span(f, t.huge28, t.huge28 + 30) > 0 ? 0.6 + 0.4 * Math.sin(f / 4) : 0} o={on(f, t.word28 + 4, 8)} />
        <Crowd x={1220} y={640} w={640} rows={6} p={span(f, t.huge28, t.numbers28 + 16)} s={1.0} />
        <g opacity={on(f, t.fortune28, 8)}>
          <Coins x={1540} y={905} n={8} s={0.8} />
          <Cross x={1540} y={780} r={64} p={span(f, t.each28 - 4, t.each28 + 10)} />
        </g>
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <Street f={f} />
        <g transform="translate(130 181) scale(0.8)"><DeptStore x={760} y={905} lit={lerp(0, 7, span(f, t.seven29, t.stores29 + 14))} f={f} /></g>
        <TVSet x={1730} y={905} s={0.6} o={on(f, t.sent29 - 4, 8)}><rect x={-150} y={-115} width={300} height={230} fill="#F6C6D2" /><path d="M-120 60 Q0 -60 120 60" fill="#E8A3B8" /></TVSet>
        {parcel > 0 && parcel < 1 && <g transform={`translate(${lerp(1460, 1730, easeOut(parcel))} ${lerp(820, 560, easeOut(parcel)) - Math.sin(parcel * Math.PI) * 140}) rotate(${parcel * 30}) scale(0.5)`}><rect x={-46} y={-80} width={92} height={80} rx={8} fill={B.rose} /><rect x={-46} y={-80} width={92} height={20} rx={8} fill={B.roseD} /></g>}
        <Person f={f} who="investorF" beats={[[0, 'present', 'smiling'], [t.stores29, 'celebrate', 'smiling'], [t.sent29, 'offer', 'smiling']]} x={1440} y={1040} s={0.8} />
      </g>}
      {Cs > 0 && <g opacity={Cs}>
        <Studio f={f} gift={on(f, t.named30 - 4, 12)} star={on(f, t.favorite30, 12)} />
        <Tag x={960} y={420} dy={-140} text="FAVORITE THINGS" color={B.ink} ink={B.goldL} size={50} o={on(f, t.things30, 8)} />
      </g>}
      {Ds > 0 && <g opacity={Ds}>
        <Street f={f} dark />
        <Apartments x={80} y={905} w={520} h={620} p={span(f, t.millions31 - 6, t.viewers31 + 20)} f={f} />
        <circle cx={960} cy={500} r={lerp(60, 520, span(f, t.heard31, t.heard31 + 30))} fill="none" stroke="#9FD0FF" strokeWidth={8} opacity={win(f, t.heard31, t.heard31 + 30)} />
        <Apartments x={680} y={905} w={560} h={700} p={span(f, t.millions31, t.viewers31 + 26)} f={f} />
        <Apartments x={1320} y={905} w={520} h={580} p={span(f, t.millions31 + 6, t.viewers31 + 32)} f={f} />
        <g transform={`translate(960 905) scale(${pop(f, t.product31, 12)})`} opacity={on(f, t.product31, 8)}>
          <circle cy={-60} r={110} fill="url(#bb-glow)" /><rect x={-46} y={-80} width={92} height={80} rx={8} fill={B.rose} /><rect x={-46} y={-80} width={92} height={20} rx={8} fill={B.roseD} />
        </g>
      </g>}
      <Headline f={f} lines={[[t.word28, 'STEP 2: REACH MILLIONS', B.ink, 100], [t.seven29, 'SEVEN STORE WINDOWS', B.ink, 100], [t.november30, 'ONE TV MOMENT', '#FFF3D6', 104], [t.suddenly31, 'MILLIONS WATCHING', B.lamp, 104]]} />
      <BGrain />
    </g>
  )
}
export const BB_REACH = makePiece('bb-reach', 'YOUR BUSINESS grows its second floor and a megaphone on top blasts sound rings to a crowd that fills in, while a stack of ad coins gets a cross; then a grand department store whose seven display windows each light up with the rose box, Sara celebrates and throws a parcel that flies into a TV; a pink TV studio where the gift box appears on the table and a gold star pops above it on "favorite things"; then a navy dusk city whose apartment windows light up one by one with blue TV glow and the little rose box glows in the middle', {
  mood: 'light', Component: ReachPiece, beats: Object.values(KR), sfx: [['s28:huge', 'whoosh', 0.07], ['s30:favorite', 'ding', 0.08], ['s31:millions', 'riser', 0.06]] })

// ================================================================ bb-video  s32–s35
const KV = {
  twelve32: 's32:twelve', later32: 's32:later', dubin32: 's32:dubin', camera32: 's32:camera',
  club33: 's33:club', mailed33: 's33:mailed', door33: 's33:door', month33: 's33:month',
  march34: 's34:march', twelve34: 's34:twelve', funny34: 's34:funny', video34: 's34:video', youtube34: 's34:youtube', himself34: 's34:himself', fun34: 's34:fun', overpriced34: 's34:overpriced', razors34: 's34:razors',
  first35: 's35:first', two35: 's35:two', days35: 's35:days', twelve35: 's35:twelve', orders35: 's35:orders',
}
const VideoPiece: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, KV)
  const AB = t.club33 - 6, BC = t.march34 - 6, CD = t.first35 - 6
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = fadeIn(f, CD)
  const yr = Math.round(lerp(2000, 2012, easeInOut(span(f, t.twelve32, t.later32 + 12))))
  const slide = easeInOut(span(f, t.mailed33, t.door33 + 6))
  return (
    <g>
      <BDefs />
      {A > 0 && <g opacity={A}>
        <Street f={f} />
        <CalPage x={1500} y={430} s={1.1} month={0} year={String(yr)} o={on(f, -4, 8) * (1 - on(f, t.camera32, 10))} />
        <Camera x={1260} y={640} s={1.1} rec={on(f, t.camera32, 4)} f={f} o={on(f, t.camera32 - 4, 8)} />
        <Person f={f} who="buyer" beats={[[0, 'idle', 'smiling'], [t.dubin32, 'waveA', 'smiling', 'waveB', 14], [t.camera32, 'confident', 'smug']]} x={640} y={1040} s={0.95} />
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <Street f={f} />
        <House x={1100} y={905} s={1.0} hue={B.sage} />
        <Mailbox x={1580} y={905} s={1.0} flag={on(f, t.door33, 10)} />
        <g transform={`translate(${lerp(300, 1580, slide)} ${lerp(700, 640, slide)}) scale(${lerp(0.55, 0.35, slide)})`} opacity={1 - span(f, t.door33 + 4, t.door33 + 10)}><Box x={0} y={0} label="BLADES" /></g>
        <CalPage x={420} y={430} s={0.9} month={Math.floor(span(f, t.door33, t.month33 + 20) * 3)} flip={(span(f, t.door33, t.month33 + 20) * 3) % 1} o={on(f, t.month33 - 8, 8)} />
      </g>}
      {Cs > 0 && <g opacity={Cs}>
        <Street f={f} />
        <CalPage x={1700} y={760} s={0.6} month={2} year="2012" o={win(f, t.twelve34 - 2, t.overpriced34 - 4)} />
        <PlayCard x={1380} y={470} s={1.5} p={span(f, t.video34, t.razors34 + 20)} o={on(f, t.video34 - 2, 8)} />
        <Camera x={980} y={700} s={0.8} rec={1} f={f} o={on(f, BC + 2, 8)} />
        <Person f={f} who="buyer" beats={[[0, 'pitch', 'smiling'], [t.funny34, 'explain', 'smug'], [t.himself34, 'holdChest', 'smug'], [t.fun34, 'crossNoA', 'smug', 'crossNoB', 10], [t.razors34, 'facepalm', 'smug']]} x={520} y={1040} s={0.95} />
        <g opacity={on(f, t.overpriced34 - 2, 8)}>
          <Razor x={1380} y={760} s={0.9} r={-20} />
          <Tag x={1470} y={800} dx={230} dy={-40} text="$$" color={B.white} ink={B.red} size={44} />
          <Cross x={1400} y={840} r={80} p={span(f, t.razors34 - 2, t.razors34 + 12)} />
        </g>
      </g>}
      {Ds > 0 && <g opacity={Ds}>
        <rect width={1920} height={1080} fill="#EFE2CF" /><rect y={905} width={1920} height={175} fill="#CDB194" />
        <Shelves x={160} y={860} w={1180} p={span(f, t.two35, t.orders35 + 26)} />
        <CalPage x={1560} y={420} s={0.8} month={0} year={f < t.days35 ? 'DAY 1' : 'DAY 2'} o={on(f, t.two35 - 4, 8)} />
        <Tag x={1340} y={330} dx={0} dy={-60} text="ABOUT 12,000 ORDERS" color={B.ink} ink={B.goldL} size={46} o={on(f, t.twelve35, 8)} />
        <Person f={f} who="buyer" beats={[[0, 'carry', 'shocked'], [t.twelve35, 'celebrate', 'smiling'], [t.orders35, 'jump', 'smiling']]} x={1720} y={1040} s={0.85} />
      </g>}
      <Headline f={f} lines={[[t.twelve32, 'TWELVE YEARS LATER', B.ink, 100], [t.club33, 'RAZORS BY MAIL', B.ink, 104], [t.march34, 'ONE FUNNY VIDEO', B.ink, 104], [t.first35, 'TWO DAYS', B.ink, 110]]} />
      <BGrain />
    </g>
  )
}
export const BB_VIDEO = makePiece('bb-video', 'A wall calendar counts 2000 up to 2012 as a new founder waves and sets up a video camera with a red REC light; a parcel of BLADES slides along the street into a red mailbox beside a sage house, the flag rises and a calendar flips month by month; he performs in front of the camera, a huge play card fills its progress bar while he mocks an overpriced razor that gets crossed out; then a warehouse wall of shelves fills with parcels over day 1 and day 2 as he celebrates about 12,000 orders', {
  mood: 'light', Component: VideoPiece, beats: Object.values(KV), sfx: [['s32:camera', 'tick', 0.08], ['s33:door', 'pop', 0.07], ['s34:razors', 'thud', 0.07], ['s35:twelve', 'cash', 0.07]] })

// ================================================================ bb-cost  s36–s43
const KC = {
  notice36: 's36:notice', pay36: 's36:pay', one36: 's36:one', time36: 's36:time', moment36: 's36:moment', millions36: 's36:millions', once36: 's36:once',
  matters37: 's37:matters', something37: 's37:something', customer37: 's37:customer', costs37: 's37:costs',
  idea38: 's38:idea', ten38: 's38:ten', ads38: 's38:ads', new38: 's38:new',
  once39: 's39:once', leaves39: 's39:leaves', spent39: 's39:spent', five39: 's39:five', down39: 's39:down',
  faster40: 's40:faster', grow40: 's40:grow', lose40: 's40:lose',
  stays41: 's41:stays', first41: 's41:first', two41: 's41:two', cover41: 's41:cover', three41: 's41:three', every41: 's41:every', coming41: 's41:coming', product41: 's41:product',
  same42: 's42:same', customer42: 's42:customer', ten42: 's42:ten', win42: 's42:win', difference42: 's42:difference', back42: 's42:back',
  step43: 's43:step', three43: 's43:three',
}
const CostPiece: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, KC)
  const AB = t.matters37 - 6, BC = t.stays41 - 6, CD = t.step43 - 6
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = fadeIn(f, CD)
  // # B: one-time customers. left pan = money spent to win them, right pan = money they paid
  const won = f < t.faster40 ? (f >= t.ten38 ? 1 : 0) : 1 + Math.floor(lerp(0, 4, span(f, t.faster40, t.lose40 + 10)))
  const spentN = won * 2, paidN = f >= t.once39 ? won : 0
  const tiltB = Math.max(-1, Math.min(1, (paidN - spentN) / 4))
  // # C: one customer who stays — the payments climb month by month
  const months = Math.floor(lerp(0, 6, span(f, t.first41, t.product41 + 10)))
  const tiltC = Math.max(-1, Math.min(1, (months - 2) / 3))
  return (
    <g>
      <BDefs />
      {A > 0 && <g opacity={A}>
        <Street f={f} />
        {/* # left: handing out flyers one person at a time (crossed); right: one bright moment reaching a whole crowd (ticked) */}
        <g opacity={on(f, t.pay36 - 4, 8)}>
          <Person f={f} who="hero" beats={[[0, 'offer', 'thinking'], [t.time36, 'offer', 'worried']]} x={300} y={1040} s={0.8} />
          <Folk x={520} y={960} s={0.9} {...folkLook(3)} />
          <Cross x={420} y={560} r={70} p={span(f, t.time36 - 2, t.time36 + 12)} />
        </g>
        <g opacity={on(f, t.moment36 - 4, 8)}>
          <path d="M1060 260 L800 905 H1860 L1600 260 Z" fill="#FFF3C9" opacity={0.5} />
          <circle cx={1330} cy={250} r={60} fill={B.mustardL} /><circle cx={1330} cy={250} r={110} fill="url(#bb-glow)" />
          <Crowd x={880} y={720} w={920} rows={5} p={span(f, t.millions36 - 4, t.once36 + 10)} s={1.0} />
          <Tick x={1330} y={420} r={50} p={span(f, t.once36, t.once36 + 12)} />
        </g>
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <Street f={f} />
        <Balance x={1150} y={905} s={1.05} o={on(f, t.something37 - 2, 10)} tilt={-tiltB}
          left={<g opacity={on(f, t.ten38, 8)}><Coins x={0} y={0} n={Math.min(8, spentN)} s={0.7} /></g>}
          right={<g opacity={on(f, t.once39, 8)}><Coins x={0} y={0} n={paidN} s={0.7} /></g>} />
        <Tag x={790} y={560} dx={-60} dy={-120} text="SPENT TO WIN THEM" color={B.white} ink={B.red} size={36} o={on(f, t.ten38 + 4, 8)} />
        <Tag x={1510} y={560} dx={60} dy={-120} text="THEY PAID" color={B.white} ink={B.green} size={36} o={on(f, t.once39 + 4, 8)} />
        <Person f={f} who="hero" beats={[[0, 'think', 'thinking'], [t.idea38, 'point', 'smiling'], [t.ten38, 'offer', 'smiling'], [t.leaves39, 'shrug', 'worried'], [t.down39, 'facepalm', 'worried'], [t.lose40, 'despair', 'worried']]} x={300} y={1040} s={0.88} />
        {Array.from({ length: 5 }, (_, k) => { const a = k === 0 ? span(f, t.ten38 + 6, t.once39) : span(f, t.faster40 + (k - 1) * 8, t.faster40 + (k - 1) * 8 + 30)
          const x = a < 0.5 ? lerp(1960, 1700, a * 2) : lerp(1700, 1960, (a - 0.5) * 2)
          return a > 0 && a < 1 ? <Folk key={k} x={x} y={960} s={0.85} {...folkLook(k * 4 + 2)} /> : null })}
        <Tag x={1150} y={250} dy={0} text="-$5 EACH" color={B.red} ink={B.white} size={48} o={on(f, t.down39, 8)} />
      </g>}
      {Cs > 0 && <g opacity={Cs}>
        <Street f={f} />
        <Balance x={1150} y={905} s={1.05} tilt={tiltC}
          left={<g><circle cy={-40} r={110} fill="url(#bb-glow)" opacity={win(f, t.ten42 - 2, t.win42 + 10)} /><Coins x={0} y={0} n={2} s={0.7} /></g>}
          right={<Coins x={0} y={0} n={months} s={0.7} />} />
        <CalPage x={300} y={430} s={0.9} month={Math.max(0, months - 1)} o={on(f, t.first41 - 4, 8)} />
        <circle cx={1700} cy={860} r={130} fill="url(#bb-glow)" opacity={win(f, t.customer42 - 2, t.difference42 + 6)} />
        <Folk x={1700} y={960} s={1.0} {...folkLook(7)} wave={0.5 + 0.5 * Math.sin(f / 8)} />
        <Tick x={1150} y={300} r={46} p={span(f, t.cover41, t.cover41 + 12) * (1 - on(f, t.three41, 8))} />
        <Tag x={1510} y={560} dx={60} dy={-120} text="MONTH 3: MONEY IN" color={B.white} ink={B.green} size={36} o={on(f, t.coming41, 8)} />
        <Person f={f} who="hero" beats={[[0, 'idle', 'smiling'], [t.cover41, 'thumbsUp', 'smiling'], [t.coming41, 'celebrate', 'smiling'], [t.same42, 'explain', 'smiling'], [t.back42, 'point', 'smiling']]} x={640} y={1040} s={0.88} />
      </g>}
      {Ds > 0 && <g opacity={Ds}>
        <Street f={f} />
        <Business x={1100} y={905} s={1.05} floors={2 + on(f, t.step43, 16)} lit={[0, 0, on(f, t.three43, 8)]} f={f} />
        <Person f={f} who="hero" beats={[[0, 'present', 'smiling'], [t.three43, 'countOne', 'smiling']]} x={500} y={1040} s={0.9} />
      </g>}
      <Headline f={f} lines={[[t.notice36, 'ONE MOMENT, MILLIONS', B.ink, 104], [t.matters37, 'EVERY CUSTOMER COSTS', B.ink, 104], [t.faster40, 'GROW FASTER, LOSE FASTER', B.red, 100], [t.stays41, 'IF THEY STAY', B.ink, 110], [t.step43, 'STEP 3', B.ink, 120]]} />
      <BGrain />
    </g>
  )
}
export const BB_COST = makePiece('bb-cost', 'Left: you hand a flyer to one person at a time and it gets a cross; right: one bright spotlight fills with a whole crowd and gets a tick; then a big wooden balance: ten dollars of coins go on the SPENT pan as a customer walks in, five dollars land on THEY PAID as they walk out, the scale tips the wrong way (-$5 each) and as more customers stream through it sinks further while you despair; then one customer stays and waves: month by month a coin lands on the paid side, at month two the scale levels (tick) and from month three it tips the good way while you celebrate; then YOUR BUSINESS grows its third floor', {
  mood: 'light', Component: CostPiece, beats: Object.values(KC), sfx: [['s36:once', 'ding', 0.07], ['s39:down', 'thud', 0.07], ['s41:cover', 'tick', 0.08], ['s41:coming', 'cash', 0.07], ['s43:step', 'swish', 0.07]] })
