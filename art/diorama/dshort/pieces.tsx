// ---------------------------------------------------------------- the scenes of the Short v2 (tall, ds- prefix)
// Every step = the Dropbox scene, then its own "YOUR MOVE" scene that shows the viewer's action being done.
// ds-hook s1–s3 · ds-st1 s4–s6 · ds-st2 s7–s10 · ds-st3 s11–s13 · ds-st4 s14–s16 · ds-st5 s17–s19 · ds-st67 s20–s23
// ds-st8 s25–s27 · ds-end s28–s31 (ds-st67 now s20–s24) (each piece's own description says what is drawn)
import React from 'react'
import { lerp, on, span, easeInOut, easeOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person } from '../aimoney/common'
import { Bedroom, Bulb, Bus, CloudSky, Coin, Cross, CX, D, DDefs, DGrain, Desk, Dorm, FileBox, FileCard, FLOOR, FlyThing, FollowButton, Gift, GoldBar, Ground, Headline, Laptop, MonthPage, Shade, Stones, Tag, Tick, Token, Tower, Usb, Vault, W, cues, fadeIn, scene, win, TXT } from './kit'

const HUE = [D.blueL, D.coral, D.teal, D.gold, D.violet]
// # a notebook with tally marks (n of 0..1 filled)
const Notebook: React.FC<{ x: number; y: number; n: number; s?: number }> = ({ x, y, n, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><Shade x={0} y={140} w={320} /><rect x={-150} y={-120} width={300} height={250} rx={12} fill="#FFFFFF" /><rect x={-150} y={-120} width={22} height={250} fill={D.coral} />
    {[0, 1, 2, 3].map((r) => <path key={r} d={`M-110 ${-70 + r * 55} H130`} stroke="#DCE3F0" strokeWidth={3} />)}
    {Array.from({ length: Math.round(n * 16) }, (_, k) => { const g = Math.floor(k / 5), i = k % 5, row = Math.floor(g / 2), col = g % 2; return i < 4 ? <path key={k} d={`M${-90 + col * 120 + i * 16} ${-96 + row * 55} v40`} stroke={D.ink} strokeWidth={6} strokeLinecap="round" /> : <path key={k} d={`M${-98 + col * 120} ${-62 + row * 55} L${-20 + col * 120} ${-90 + row * 55}`} stroke={D.red} strokeWidth={6} strokeLinecap="round" /> })}
  </g>
)
// # building blocks: boxed (k=0) or stacked into a little product (k>0)
const Blocks: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => (
  <g transform={`translate(${x} ${y})`}><Shade x={0} y={0} w={320} />
    {k <= 0 && <g><rect x={-150} y={-160} width={300} height={160} rx={10} fill="#C9A27A" /><path d="M-150 -160 L-120 -200 H180 L150 -160 Z" fill="#E0BE96" /><path d="M150 -160 L180 -200 V-40 L150 0 Z" fill="#A9825A" /></g>}
    {k > 0 && [[-90, 0, D.coral], [0, 0, D.teal], [90, 0, D.blue], [-45, 1, D.gold], [45, 1, D.violet], [0, 2, D.coral]].map(([bx, row, c], i) => { const p = easeOut(Math.max(0, Math.min(1, k * 7 - i))); return <rect key={i} x={Number(bx) - 42} y={lerp(-300, -84 - Number(row) * 84, p)} width={84} height={80} rx={8} fill={String(c)} opacity={p} /> })}
  </g>
)
const Clock: React.FC<{ x: number; y: number; f: number; speed?: number }> = ({ x, y, f, speed = 1 }) => (
  <g transform={`translate(${x} ${y})`}><circle r={80} fill="#FFFFFF" /><circle r={80} fill="none" stroke={D.ink} strokeWidth={8} />{[0, 90, 180, 270].map((a) => <rect key={a} x={-4} y={-72} width={8} height={16} fill={D.ink} transform={`rotate(${a})`} />)}<rect x={-5} y={-60} width={10} height={64} rx={5} fill={D.coral} transform={`rotate(${f * 6 * speed})`} /><circle r={10} fill={D.ink} /></g>
)
// # a simple sign-up page on a laptop screen with a counter (n)
const SignupScreen: React.FC<{ n: number }> = ({ n }) => (
  <g><rect x={-170} y={-100} width={340} height={200} fill="#F3F7FD" /><rect x={-120} y={-86} width={240} height={80} rx={10} fill="#DCEBFF" /><g transform="translate(0 -14) scale(0.2)"><FileBox x={0} y={0} /></g>
    <rect x={-90} y={8} width={180} height={34} rx={17} fill={D.coral} /><circle cx={0} cy={25} r={8} fill="#FFFFFF" />
    <text y={88} textAnchor="middle" fill={D.ink} style={TXT(44, 1)}>{Math.round(n).toLocaleString('en-US')}</text></g>
)
const Bubble: React.FC<{ x: number; y: number; o: number; children: React.ReactNode }> = ({ x, y, o, children }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${lerp(0.6, 1, easeOut(o))})`} opacity={o}><ellipse rx={56} ry={46} fill="#FFFFFF" /><path d="M-18 38 L-30 66 L4 42 Z" fill="#FFFFFF" />{children}</g>
)
const Bang: React.FC = () => <text y={22} textAnchor="middle" fill={D.red} style={TXT(70, 0)}>!</text>
const Megaphone: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x} ${y})`}><path d="M-60 -24 L60 -80 V80 L-60 24 Z" fill={D.coral} /><rect x={-90} y={-26} width={34} height={52} rx={8} fill="#C23A40" /><ellipse cx={60} rx={16} ry={80} fill="#FFB0B0" /></g>

// ================================================================ ds-hook  s1–s3
const KH = {
  closer1: 's1:closer', billion1: 's1:billiondollar', think1: 's1:think', need1: "s1:don't", millions1: 's1:millions', genius1: 's1:genius', idea1: 's1:idea',
  programmer2: "s2:programmer's", usb2: 's2:usb', became2: 's2:became', dropbox2: 's2:dropbox', worth2: 's2:worth', billions2: 's2:billions',
  eight3: 's3:eight', exactly3: 's3:exactly', each3: 's3:each', took3: 's3:took',
}
const Hook: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, KH)
  const AB = t.programmer2 - 6, BC = t.eight3 - 6
  const Sa = scene(f, -20, AB), Sb = scene(f, AB, BC), Sc = fadeIn(f, BC)
  return (
    <g>
      <DDefs />
      {Sa > 0 && <g opacity={Sa}>
        <Bedroom f={f} />
        <circle cx={860} cy={800} r={340 * on(f, t.billion1 - 2, 14)} fill="url(#ds-glow)" opacity={0.6} />
        <Tower x={860} y={FLOOR} n={11} w={160} grow={easeOut(span(f, t.billion1 - 4, t.think1 + 10))} />
        <Desk x={520} y={FLOOR}><Usb x={0} y={-30} s={0.9} glow={on(f, t.closer1 - 4, 8)} /></Desk>
        <Person f={f} who="hero" beats={[[0, 'think', 'thinking'], [t.closer1, 'point', 'smiling'], [t.billion1, 'shock', 'shocked'], [t.think1, 'pointUp', 'smiling'], [t.need1, 'crossNoA', 'neutral', 'crossNoB', 10], [t.idea1, 'shrug', 'smiling']]} x={190} y={FLOOR} s={0.72} />
        <g opacity={win(f, t.millions1 - 6, AB + 8)}><g transform="translate(470 760)"><Shade x={0} y={80} w={160} /><path d="M-70 80 Q-90 -10 -40 -40 H40 Q90 -10 70 80 Z" fill="#C9A27A" /><path d="M-30 -40 L-46 -76 H46 L30 -40 Z" fill="#B08A62" /><text y={44} textAnchor="middle" fill="#6A4428" style={TXT(90, 0)}>$</text></g><Cross x={470} y={770} r={80} p={span(f, t.millions1, t.millions1 + 12)} /></g>
        <g opacity={win(f, t.genius1 - 6, AB + 8)}><Bulb x={700} y={500} s={0.6} lit={1} /><Cross x={700} y={500} r={60} p={span(f, t.genius1 + 2, t.idea1 + 8)} /></g>
      </g>}
      {Sb > 0 && <g opacity={Sb}>
        <Bus f={f} />
        <Person f={f} who="coder" beats={[[0, 'sit', 'neutral'], [t.usb2, 'emptyPockets', 'worried'], [t.became2, 'pointUp', 'smiling'], [t.billions2, 'celebrate', 'smiling']]} x={250} y={FLOOR} s={0.72} />
        <g opacity={win(f, t.usb2 - 4, t.dropbox2 + 4)} transform="translate(560 640)"><circle cx={-150} cy={140} r={16} fill="#FFFFFF" /><circle cx={-110} cy={100} r={24} fill="#FFFFFF" /><ellipse rx={190} ry={120} fill="#FFFFFF" /><rect x={-120} y={20} width={240} height={30} rx={8} fill="#C9A27A" /><Usb x={0} y={0} s={0.8} /></g>
        <FileBox x={720} y={1180} s={0.95} fill={span(f, t.dropbox2, t.worth2 + 6)} glow={on(f, t.dropbox2, 8)} o={on(f, t.dropbox2 - 4, 8)} />
        {[0, 1, 2, 3].map((k) => <FlyThing key={k} a={[1100, 500 + k * 60]} b={[720, 1010]} t={span(f, t.dropbox2 + k * 4, t.dropbox2 + k * 4 + 18)}><FileCard x={0} y={0} s={0.6} r={k * 12} hue={HUE[k]} /></FlyThing>)}
        <Tower x={950} y={FLOOR} n={7} w={110} grow={easeOut(span(f, t.worth2, t.billions2 + 14))} />
      </g>}
      {Sc > 0 && <g opacity={Sc}>
        <CloudSky f={f} night />
        <Stones lit={Array.from({ length: 8 }, (_, k) => on(f, t.eight3 + k * 4, 6))} />
        <Tick x={180} y={1060} r={44} p={span(f, t.exactly3, t.each3 + 6)} />
        <g transform="translate(720 536)"><circle r={170} fill="url(#ds-glow)" opacity={on(f, t.each3, 8) * (0.5 + 0.3 * Math.sin(f / 4))} /></g>
      </g>}
      <Headline f={f} lines={[[t.closer1, 'CLOSER THAN YOU THINK', D.white, 92], [t.millions1, 'NO MILLIONS NEEDED', D.white, 96], [t.genius1, 'NO GENIUS IDEA', D.white, 100], [t.usb2, 'ONE FORGOTTEN USB STICK', D.white, 86], [t.dropbox2, 'DROPBOX: WORTH BILLIONS', D.gold, 86], [t.eight3, '8 STEPS + YOUR MOVE', D.white, 104], [t.each3, 'FROM IDEA TO BILLIONS', D.gold, 96]]} />
      <DGrain />
    </g>
  )
}
export const DS_HOOK = makePiece('ds-hook', 'Tall: in a navy bedroom your USB stick glows and a gold tower shoots up behind it as you go from pointing to shock; a money sack and a genius bulb get crossed; on a night bus the programmer pats empty pockets (the stick left at home in a thought bubble), then a glowing blue box swallows flying files and gold bars stack; eight stepping stones light up one by one in a night sky', {
  canvas: 'tall', mood: 'light', Component: Hook, beats: Object.values(KH),
  sfx: [['s1:billiondollar', 'whoosh', 0.08], ['s1:millions', 'tick', 0.06], ['s1:genius', 'tick', 0.06], ['s2:dropbox', 'pop', 0.07], ['s3:eight', 'swish', 0.06]] })

// ================================================================ ds-st1  s4–s6
const K1 = {
  one4: 's4:one', problem4: 's4:problem', drew4: 's4:drew', forgetting4: 's4:forgetting', work4: "s4:couldn't", files4: 's4:files',
  move5: 's5:move', week5: 's5:week', write5: 's5:write', annoys5: 's5:annoys', ask5: 's5:ask', five5: 's5:five', too5: 's5:too',
  bugs6: 's6:bugs', thousands6: 's6:thousands', pay6: 's6:pay', fix6: 's6:fix', could6: 's6:could', idea6: 's6:idea',
}
const St1: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K1)
  const AB = t.move5 - 6, BC = t.bugs6 - 6
  const Sa = scene(f, -20, AB), Sb = scene(f, AB, BC), Sc = fadeIn(f, BC)
  return (
    <g>
      <DDefs />
      {Sa > 0 && <g opacity={Sa}>
        <Bus f={f} />
        <Person f={f} who="coder" beats={[[0, 'sit', 'thinking'], [t.drew4, 'sit', 'neutral'], [t.forgetting4, 'emptyPockets', 'worried'], [t.work4, 'typeSit', 'worried'], [t.files4, 'despair', 'worried']]} x={300} y={FLOOR} s={0.72} />
        <Laptop x={700} y={1120} s={0.8} o={on(f, t.forgetting4, 8)} glow={0.4}><rect x={-120} y={-60} width={110} height={80} rx={8} fill="#8EC2FF" /><rect x={-120} y={-74} width={50} height={20} rx={6} fill="#8EC2FF" /><text x={60} y={30} textAnchor="middle" fill={D.inkSoft} style={TXT(90, 0)}>?</text></Laptop>
        <Cross x={700} y={990} r={70} p={span(f, t.work4, t.files4 + 8)} />
      </g>}
      {Sb > 0 && <g opacity={Sb}>
        <Bedroom f={f} />
        <Desk x={560} y={FLOOR}><Notebook x={-40} y={-140} n={span(f, t.write5, t.ask5)} s={0.8} /></Desk>
        {Array.from({ length: 7 }, (_, k) => <MonthPage key={k} x={900} y={560} s={0.7} n={k + 1} o={k < 6 ? win(f, t.week5 + k * 5, t.week5 + k * 5 + 7, 3) : on(f, t.week5 + 30, 3) * (1 - on(f, t.ask5, 6))} />)}
        <Person f={f} who="hero" beats={[[0, 'idle', 'thinking'], [t.week5, 'type', 'thinking'], [t.annoys5, 'type', 'angry'], [t.ask5, 'talk', 'smiling'], [t.too5, 'thumbsUp', 'smiling']]} x={190} y={FLOOR} s={0.72} />
        {Array.from({ length: 5 }, (_, k) => <g key={k} opacity={on(f, t.five5 + k * 3, 6)}><Token x={690 + (k % 3) * 140} y={k < 3 ? 1000 : 760} s={1.5} hue={HUE[k]} /><g transform={`translate(${720 + (k % 3) * 140} ${k < 3 ? 880 : 640}) scale(0.7)`}><Bubble x={0} y={0} o={on(f, t.too5 + k * 2, 6) * 0.95}><Tick x={0} y={0} r={26} p={1} /></Bubble></g></g>)}
      </g>}
      {Sc > 0 && <g opacity={Sc}>
        <CloudSky f={f} night />
        {Array.from({ length: 30 }, (_, k) => { const x = 140 + (k % 6) * 160, y = 640 + Math.floor(k / 6) * 120; return <g key={k} opacity={on(f, t.thousands6 + (k % 6) * 1.2 + Math.floor(k / 6) * 1.6, 6)}><Token x={x} y={y} s={1.3} hue={HUE[k % 5]} /><Coin x={x + 40} y={y - 56} r={16} o={on(f, t.pay6 + (k % 6), 6)} /></g> })}
        <Bulb x={CX} y={480} s={0.75} lit={on(f, t.could6, 8)} o={on(f, t.could6 - 4, 6)} />
      </g>}
      <Headline f={f} lines={[[t.one4, '1. FIND A PROBLEM PEOPLE FEEL', D.white, 76], [t.move5, 'YOUR MOVE: WRITE IT DOWN', D.gold, 84], [t.ask5, 'ASK 5 PEOPLE', D.gold, 108], [t.bugs6, 'THEY FEEL IT TOO?', D.white, 100], [t.could6, 'THAT’S YOUR IDEA', D.gold, 110]]} />
      <DGrain />
    </g>
  )
}
export const DS_ST1 = makePiece('ds-st1', 'Tall: on the night bus the programmer pats empty pockets and his laptop shows an empty folder crossed out; your move: in your bedroom you write tally marks in a notebook while day pages turn for a week, then five people appear and each answers with a tick; a night sky fills with rows of tiny people with coins and a bulb lights (your billion-dollar idea)', {
  canvas: 'tall', mood: 'light', Component: St1, beats: Object.values(K1),
  sfx: [['s4:forgetting', 'swish', 0.05], ['s5:write', 'tick', 0.05], ['s5:five', 'pop', 0.05], ['s6:thousands', 'whoosh', 0.05], ['s6:could', 'ding', 0.06]] })

// ================================================================ ds-st2  s7–s10
const K2 = {
  two7: 's7:two', prove7: 's7:prove', build7: 's7:build', building7: 's7:ready', video7: 's7:threeminute', work7: 's7:work',
  overnight8: 's8:overnight', list8: 's8:list', five8: 's8:five', seventyfive8: 's8:seventyfive',
  move9: 's9:move', spend9: 's9:spend', money9: 's9:money', page9: 's9:page', sign9: 's9:sign', early9: 's9:early', access9: 's9:access',
  lots10: 's10:lots', build10: 's10:build', confidence10: 's10:confidence', dont10: "s10:don't", nothing10: 's10:nothing', wasted10: 's10:wasted',
}
const St2: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K2)
  const AB = t.move9 - 6, BC = t.dont10 - 6
  const Sa = scene(f, -20, AB), Sb = scene(f, AB, BC), Sc = fadeIn(f, BC)
  const queue = Math.round(lerp(3, 12, easeOut(span(f, t.overnight8, t.seventyfive8 + 10))))
  const count = lerp(0, 4800, easeOut(span(f, t.sign9, t.confidence10)))
  return (
    <g>
      <DDefs />
      {Sa > 0 && <g opacity={Sa}>
        <Dorm f={f} />
        <Desk x={600} y={FLOOR}><Laptop x={0} y={0} s={0.85} glow={on(f, t.video7, 8) * 0.6}>
          <rect x={-170} y={-100} width={340} height={200} fill="#EEF3FA" />
          {[-1, 1].map((k) => <g key={k} transform={`translate(${k * 100} 10)`}><rect x={-50} y={-36} width={100} height={64} rx={6} fill="#2A2E44" /><rect x={-44} y={-30} width={88} height={52} fill="#DCEBFF" /><rect x={-60} y={28} width={120} height={8} rx={4} fill="#4A4E64" /></g>)}
          <g transform={`translate(${lerp(-100, 100, easeInOut((((f - t.video7) / 40) % 1) * on(f, t.video7, 4)))} 0)`}><FileCard x={0} y={0} s={0.34} hue={D.coral} /></g>
        </Laptop></Desk>
        <Person f={f} who="coder" beats={[[0, 'think', 'thinking'], [t.build7, 'crossNoA', 'neutral'], [t.building7, 'think', 'thinking'], [t.video7, 'typeSit', 'smiling'], [t.work7, 'present', 'smiling'], [t.overnight8, 'shock', 'shocked'], [t.seventyfive8, 'celebrate', 'smiling']]} x={230} y={FLOOR} s={0.72} />
        {Array.from({ length: 12 }, (_, k) => <Token key={k} x={900 + (k % 2) * 70} y={1200 - Math.floor(k / 2) * 90} s={1.2} hue={HUE[k % 3]} o={k < queue ? on(f, t.list8 - 6, 6) : 0} />)}
        <Tag x={760} y={540} text={on(f, t.seventyfive8, 6) > 0.5 ? '75,000 WAITING' : '5,000 WAITING'} size={50} color={on(f, t.seventyfive8, 6) > 0.5 ? D.gold : D.white} o={on(f, t.five8 - 4, 8)} />
      </g>}
      {Sb > 0 && <g opacity={Sb}>
        <Bedroom f={f} />
        <Desk x={380} y={FLOOR}><Laptop x={0} y={0} s={0.85} glow={on(f, t.sign9, 8) * 0.5}><SignupScreen n={count} /></Laptop></Desk>
        <Blocks x={830} y={FLOOR} k={on(f, t.lots10, 4) > 0.5 ? span(f, t.build10, t.confidence10 + 20) : 0} />
        <g opacity={win(f, t.spend9 - 4, t.sign9 + 4)}><Coin x={800} y={760} r={44} /><Cross x={800} y={760} r={60} p={span(f, t.money9, t.money9 + 10)} /></g>
        {Array.from({ length: 6 }, (_, k) => <FlyThing key={k} a={[1100, 520 + k * 60]} b={[380, 980]} t={span(f, t.sign9 + k * 6, t.sign9 + k * 6 + 16)}><Token x={0} y={0} s={1} hue={HUE[k % 5]} /></FlyThing>)}
        <Tick x={830} y={700} r={52} p={span(f, t.confidence10, t.confidence10 + 12)} />
      </g>}
      {Sc > 0 && <g opacity={Sc}>
        <Bedroom f={f} />
        <Desk x={380} y={FLOOR}><Laptop x={0} y={0} s={0.85}><SignupScreen n={3} /></Laptop></Desk>
        <Blocks x={830} y={FLOOR} k={0} />
        <g transform="translate(830 860)"><circle r={130} fill="url(#ds-glow)" opacity={on(f, t.nothing10, 8)} /><path d="M-90 0 Q-90 -70 0 -70 Q90 -70 90 0 Q90 60 0 60 Q-90 60 -90 0 Z" fill="#F6A8BA" /><circle cx={40} cy={-20} r={7} fill={D.ink} /><rect x={-20} y={-74} width={40} height={8} rx={4} fill="#9A4A5E" /></g>
        <Tick x={830} y={700} r={52} p={span(f, t.wasted10, t.wasted10 + 12)} />
      </g>}
      <Headline f={f} lines={[[t.two7, '2. PROVE THEY’LL PAY FIRST', D.white, 82], [t.video7, 'A 3-MINUTE VIDEO', D.white, 100], [t.overnight8, 'OVERNIGHT: 5,000 → 75,000', D.gold, 84], [t.move9, 'YOUR MOVE: TEST BEFORE YOU BUILD', D.gold, 72], [t.sign9, 'COUNT THE SIGN-UPS', D.gold, 100], [t.lots10, 'LOTS? BUILD IT', D.white, 110], [t.dont10, 'NONE? NOTHING WASTED', D.white, 96]]} />
      <DGrain />
    </g>
  )
}
export const DS_ST2 = makePiece('ds-st2', 'Tall: at a dorm desk the demo video plays (a file hops between two computers) while a queue of people grows up the side (5,000 to 75,000 waiting); your move: a laptop shows a simple sign-up page whose counter ticks up as people fly in, a coin is crossed (no money spent yet), building blocks wait in a box and then stack into a product (lots of sign-ups); otherwise the blocks stay boxed and the piggy bank glows safe with a tick (nothing wasted)', {
  canvas: 'tall', mood: 'light', Component: St2, beats: Object.values(K2),
  sfx: [['s7:threeminute', 'pop', 0.06], ['s8:seventyfive', 'cash', 0.07], ['s9:sign', 'pop', 0.05], ['s10:build', 'whoosh', 0.05], ['s10:wasted', 'ding', 0.05]] })

// ================================================================ ds-st3  s11–s13
const K3 = {
  three11: 's11:three', fans11: 's11:fans', posted11: 's11:posted', himself11: 's11:himself', hung11: 's11:hung',
  move12: 's12:move', ten12: 's12:ten', yourself12: 's12:yourself', watch12: 's12:watch', use12: 's12:use', fix12: 's12:fix#2', fast12: 's12:fast',
  show13: 's13:show', broken13: 's13:broken', happy13: 's13:happy', friends13: 's13:friends', free13: 's13:free',
}
const St3: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K3)
  const AB = t.move12 - 6
  const Sa = scene(f, -20, AB), Sb = fadeIn(f, AB)
  const meet = easeInOut(span(f, t.ten12, t.fast12 + 10))
  return (
    <g>
      <DDefs />
      {Sa > 0 && <g opacity={Sa}>
        <Dorm f={f} />
        <Desk x={600} y={FLOOR}><Laptop x={0} y={0} s={0.85} glow={0.5}><rect x={-170} y={-100} width={340} height={200} fill="#EEF3FA" />{[0, 1, 2].map((k) => <g key={k} transform={`translate(0 ${-60 + k * 60})`}><rect x={-150} y={-22} width={300} height={44} rx={8} fill={k === 0 ? '#FFE7A1' : '#DCE3F0'} /><path d="M-130 8 L-118 -10 L-106 8 Z" fill={k === 0 ? D.coral : '#8E9CC8'} /></g>)}</Laptop></Desk>
        <Person f={f} who="coder" beats={[[0, 'typeSit', 'smiling'], [t.posted11, 'point', 'smiling'], [t.himself11, 'holdChest', 'smiling'], [t.hung11, 'thumbsUp', 'smiling']]} x={230} y={FLOOR} s={0.72} />
        {Array.from({ length: 8 }, (_, k) => { const p = ((f - t.posted11 - k * 6) / 50) % 1; return f > t.posted11 + k * 6 ? <g key={k} transform={`translate(${520 + (k % 4) * 120} ${lerp(900, 480, p)})`} opacity={1 - p}>{k % 2 ? <path d="M0 18 C-30 -4 -24 -30 0 -18 C24 -30 30 -4 0 18 Z" fill={D.coral} transform="scale(1.6)" /> : <path d="M-22 14 L0 -22 L22 14 Z" fill={D.gold} transform="scale(1.4)" />}</g> : null })}
      </g>}
      {Sb > 0 && <g opacity={Sb}>
        <CloudSky f={f} />
        {[0, 1, 2, 3].map((k) => { const x = 400 + k * 175, reached = meet * 4 > k + 0.5, fixed = on(f, t.fix12 + k * 6, 6); return <g key={k}>
          <Person f={f} who={['guest', 'guest2', 'worker', 'coder'][k]} beats={[[0, 'idle', 'worried'], [t.fix12 + k * 6, 'thumbsUp', 'smiling'], [t.happy13, 'waveA', 'smiling']]} x={x} y={FLOOR - 70} s={0.48} />
          <Bubble x={x + 20} y={760} o={(reached ? 1 : on(f, t.ten12 + k * 3, 6)) * (1 - on(f, t.happy13, 8))}>{fixed > 0.5 ? <Tick x={0} y={0} r={28} p={1} /> : <Bang />}</Bubble>
          <Token x={lerp(1150, x + 80, easeOut(span(f, t.friends13 + k * 3, t.free13 + 20)))} y={FLOOR - 70} s={1.5} hue={HUE[k]} o={on(f, t.friends13 + k * 3, 6)} />
        </g> })}
        <Person f={f} who="hero" beats={[[0, 'walkA', 'smiling', 'walkB', 10], [t.watch12, 'measure', 'thinking'], [t.fix12, 'thumbsUp', 'smiling'], [t.show13, 'explain', 'smiling'], [t.happy13, 'celebrate', 'smiling']]} x={lerp(110, 180, meet)} y={FLOOR} s={0.66} />
      </g>}
      <Headline f={f} lines={[[t.three11, '3. WIN FANS BY HAND', D.white, 92], [t.move12, 'YOUR MOVE: TALK TO 10', D.gold, 92], [t.fix12, 'FIX EVERY COMPLAINT', D.gold, 96], [t.happy13, 'HAPPY FANS BRING FRIENDS', D.white, 88]]} />
      <DGrain />
    </g>
  )
}
export const DS_ST3 = makePiece('ds-st3', 'Tall: the programmer posts his video himself and hearts and up-arrows float up from the screen; your move: you walk along a row of customers under a dawn sky, a red "!" bubble over each turns into a tick as you watch them and fix it, then each happy fan waves and a friend walks in beside them', {
  canvas: 'tall', mood: 'light', Component: St3, beats: Object.values(K3),
  sfx: [['s11:posted', 'pop', 0.06], ['s12:ten', 'pop', 0.05], ['s12:fix#2', 'tick', 0.05], ['s13:friends', 'swish', 0.05]] })

// ================================================================ ds-st4  s14–s16
const K4 = {
  four14: 's14:four', paid14: 's14:paid', dropbox14: 's14:dropbox', free14: 's14:free', charged14: 's14:charged', monthly14: 's14:monthly', more14: 's14:more',
  today15: 's15:today', eighteen15: 's15:eighteen', pay15: 's15:pay',
  move16: 's16:move', sell16: 's16:sell', every16: 's16:every', month16: 's16:month', keeping16: 's16:keeping', finding16: 's16:finding', new16: 's16:new',
}
const St4: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K4)
  const AB = t.move16 - 6
  const Sa = scene(f, -20, AB), Sb = fadeIn(f, AB)
  const big = on(f, t.charged14, 10)
  const drip = (k: number) => span(f, t.every16 + k * 10, t.every16 + k * 10 + 14)
  const jar = 0.1 + 0.15 * [0, 1, 2, 3, 4].reduce((s, k) => s + drip(k), 0)
  return (
    <g>
      <DDefs />
      {Sa > 0 && <g opacity={Sa}>
        <CloudSky f={f} />
        <FileBox x={lerp(540, 300, big)} y={1160} s={lerp(0.9, 0.6, big)} fill={span(f, t.free14 - 4, t.charged14)} glow={0.3} />
        <Tag x={lerp(540, 300, big)} y={lerp(860, 1000, big)} text="FREE" size={52} o={on(f, t.free14 - 2, 6)} />
        {[0, 1, 2].map((k) => <FlyThing key={k} a={[1100, 520 + k * 80]} b={[540, 1000]} t={span(f, t.dropbox14 + k * 4, t.dropbox14 + k * 4 + 18)}><FileCard x={0} y={0} s={0.55} r={k * 14} hue={HUE[k]} /></FlyThing>)}
        <FileBox x={760} y={1180} s={1.25} fill={span(f, t.more14, t.today15 + 10)} glow={0.5} o={big} />
        {[0, 1, 2].map((k) => <g key={k}><MonthPage x={200 + k * 200} y={560} s={0.8} n={k + 1} o={on(f, t.monthly14 + k * 6, 6)} /><Coin x={200 + k * 200} y={680} r={30} o={on(f, t.monthly14 + k * 6 + 4, 6)} /></g>)}
        <Tag x={CX} y={800} text="18 MILLION PAYING" color={D.gold} size={58} o={on(f, t.eighteen15, 8)} />
      </g>}
      {Sb > 0 && <g opacity={Sb}>
        <Dorm f={f} />
        <Person f={f} who="guest2" beats={[[0, 'offer', 'smiling'], [t.every16, 'walkA', 'neutral', 'walkB', 10]]} x={lerp(240, -160, easeInOut(span(f, t.every16, t.month16 + 20)))} y={FLOOR} s={0.62} />
        <Person f={f} who="guest" beats={[[0, 'idle', 'smiling'], [t.every16, 'offer', 'smiling'], [t.keeping16, 'thumbsUp', 'smiling']]} x={620} y={FLOOR} s={0.62} />
        <g transform="translate(880 1240)"><Shade x={0} y={0} w={200} /><path d="M-80 -10 V-190 Q-80 -210 -60 -214 H60 Q80 -210 80 -190 V-10 Q80 0 70 0 H-70 Q-80 0 -80 -10 Z" fill="#EAF4FF" opacity={0.55} /><rect x={-74} y={-6 - 200 * jar} width={148} height={200 * jar} rx={8} fill="url(#ds-gold)" /></g>
        {[0, 1, 2, 3, 4].map((k) => <FlyThing key={k} a={[690, 1000]} b={[880, 1080]} t={drip(k)} lift={80}><Coin x={0} y={0} r={22} /></FlyThing>)}
        <g opacity={on(f, t.finding16 - 6, 8)}><Megaphone x={300} y={840} /></g>
        {[0, 1, 2].map((k) => <FlyThing key={k} a={[560, 640]} b={[300, 840]} t={span(f, t.finding16 + k * 6, t.finding16 + k * 6 + 16)} lift={60}><Coin x={0} y={0} r={22} /></FlyThing>)}
      </g>}
      <Headline f={f} lines={[[t.four14, '4. GET PAID AGAIN AND AGAIN', D.white, 78], [t.free14, 'FREE FIRST…', D.white, 110], [t.charged14, '…THEN MONTHLY', D.white, 110], [t.move16, 'YOUR MOVE: SELL MONTHLY', D.gold, 88], [t.keeping16, 'KEEPING COSTS LESS', D.gold, 100]]} />
      <DGrain />
    </g>
  )
}
export const DS_ST4 = makePiece('ds-st4', 'Tall: files fly into a small free blue box, then a bigger box arrives as month pages each drop a coin (18 million paying); your move: in the dorm a one-time buyer pays once and walks off while a monthly member keeps dropping coins into a jar that fills, and a megaphone swallows coins (finding new customers costs more)', {
  canvas: 'tall', mood: 'light', Component: St4, beats: Object.values(K4),
  sfx: [['s14:free', 'pop', 0.05], ['s14:charged', 'cash', 0.06], ['s16:every', 'cash', 0.05], ['s16:finding', 'whoosh', 0.05]] })

// ================================================================ ds-st5  s17–s19
const K5 = {
  five17: 's17:five', cheap17: 's17:cheap', reach17: 's17:reach', found17: 's17:found', ads17: 's17:ads', friend17: 's17:friend', invited17: 's17:invited', both17: 's17:both', space17: 's17:space',
  fifteen18: 's18:fifteen', grew18: 's18:grew', hundred18: 's18:hundred', four18: 's18:four', million18: 's18:million',
  move19: 's19:move', reward19: 's19:reward', friend19: 's19:friend', trust19: 's19:trust', friends19: 's19:friends', ads19: 's19:ads',
}
const St5: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K5)
  const AB = t.move19 - 6
  const Sa = scene(f, -20, AB), Sb = fadeIn(f, AB)
  const col = easeOut(span(f, t.grew18, t.million18 + 10))
  return (
    <g>
      <DDefs />
      {Sa > 0 && <g opacity={Sa}>
        <CloudSky f={f} />
        <g opacity={win(f, t.found17 - 4, t.invited17 + 4)}><Megaphone x={760} y={620} /><Cross x={760} y={620} r={80} p={span(f, t.ads17, t.ads17 + 12)} /></g>
        <Person f={f} who="guest" beats={[[0, 'phone', 'smiling'], [t.cheap17, 'think', 'thinking'], [t.reach17, 'pointUp', 'smiling'], [t.found17, 'phone', 'smiling'], [t.invited17, 'offer', 'smiling'], [t.both17, 'celebrate', 'smiling']]} x={200} y={FLOOR} s={0.66} />
        <Person f={f} who="guest2" beats={[[0, 'idle', 'neutral'], [t.invited17 + 8, 'receive', 'smiling'], [t.both17, 'fistPump', 'smiling']]} x={880} y={FLOOR} s={0.66} flip />
        <FlyThing a={[290, 950]} b={[790, 950]} t={span(f, t.invited17, t.both17 + 6)} lift={120}><Gift x={0} y={0} s={0.8} /></FlyThing>
        {[0, 1].map((k) => <FileBox key={k} x={k ? 880 : 200} y={760} s={lerp(0.4, 0.6, on(f, t.space17, 10))} glow={on(f, t.space17, 8) * 0.6} o={on(f, t.both17 - 4, 8)} />)}
        {Array.from({ length: 20 }, (_, k) => <Token key={k} x={460 + (k % 4) * 54} y={1220 - Math.floor(k / 4) * 70} s={1} hue={HUE[k % 4]} o={k < Math.round(lerp(2, 20, col)) ? on(f, t.fifteen18 - 4, 6) : 0} />)}
        <Tag x={CX} y={780} text={col > 0.6 ? '4 MILLION' : '100,000 USERS'} color={col > 0.6 ? D.gold : D.white} size={60} o={on(f, t.hundred18 - 4, 6)} />
      </g>}
      {Sb > 0 && <g opacity={Sb}>
        <Dorm f={f} />
        <Person f={f} who="owner" beats={[[0, 'idle', 'smiling'], [t.reward19, 'offer', 'smiling'], [t.trust19, 'thumbsUp', 'smiling']]} x={560} y={FLOOR - 30} s={0.6} />
        <g transform="translate(560 1240)"><Shade x={0} y={0} w={460} /><rect x={-200} y={-200} width={400} height={200} rx={14} fill={D.teal} /><rect x={-220} y={-220} width={440} height={30} rx={10} fill="#1E8F84" /></g>
        <Person f={f} who="guest" beats={[[0, 'idle', 'smiling'], [t.reward19 + 6, 'receive', 'smiling'], [t.trust19, 'celebrate', 'smiling']]} x={170} y={FLOOR} s={0.62} />
        <FlyThing a={[560, 880]} b={[230, 960]} t={span(f, t.reward19, t.friend19 + 4)} lift={60}><Gift x={0} y={0} s={0.55} /></FlyThing>
        <Person f={f} who="guest2" beats={[[0, 'walkA', 'smiling', 'walkB', 10], [t.trust19, 'waveA', 'smiling']]} x={lerp(1200, 920, easeOut(span(f, t.friend19, t.trust19 + 6)))} y={FLOOR} s={0.62} flip o={on(f, t.friend19 - 4, 6)} />
        <g opacity={on(f, t.friends19, 8)} transform="translate(920 640)"><path d="M0 30 C-60 -10 -46 -64 0 -40 C46 -64 60 -10 0 30 Z" fill={D.coral} transform="scale(1.6)" /></g>
      </g>}
      <Headline f={f} lines={[[t.five17, '5. REACH MILLIONS, CHEAPLY', D.white, 82], [t.found17, 'DROPBOX: NO ADS…', D.white, 100], [t.friend17, 'INVITE A FRIEND = FREE SPACE', D.gold, 80], [t.fifteen18, '100K → 4M IN 15 MONTHS', D.gold, 86], [t.move19, 'YOUR MOVE: REWARD REFERRALS', D.gold, 80], [t.trust19, 'FRIENDS BEAT ADS', D.white, 110]]} />
      <DGrain />
    </g>
  )
}
export const DS_ST5 = makePiece('ds-st5', 'Tall: a megaphone (ads) gets crossed; a Dropbox user on the phone sends a gift to a friend and both their file boxes grow while a column of people rises (100,000 to 4 million in 15 months); your move: at your shop counter a customer who brought a friend gets a gift and the friend walks in, a heart appears (friends beat ads)', {
  canvas: 'tall', mood: 'light', Component: St5, beats: Object.values(K5),
  sfx: [['s17:ads', 'tick', 0.05], ['s17:invited', 'pop', 0.05], ['s18:four', 'whoosh', 0.06], ['s19:reward', 'pop', 0.05]] })

// ---------------------------------------------------------------- v3 helpers (expand + systems)
const cl = (v: number) => Math.max(0, Math.min(1, v))
// # a daytime business district: three office towers; windows light up blue one by one (businesses already on Dropbox)
const Offices: React.FC<{ f: number; lit: number }> = ({ f, lit }) => (
  <g>
    <rect width={W} height={FLOOR} fill="url(#ds-dawn)" />
    {[[180, 1, 620], [860, 1.2, 560]].map(([x, s, y], k) => <g key={k} transform={`translate(${x + Math.sin(f / 60 + k) * 10} ${y}) scale(${s})`} opacity={0.85}><ellipse rx={130} ry={40} fill="#FFFFFF" /><ellipse cx={-50} cy={-26} rx={70} ry={40} fill="#FFFFFF" /></g>)}
    {[[190, 640, 270, '#3A4E9A'], [540, 560, 300, '#2E3F82'], [890, 700, 260, '#45599F']].map(([x, top, w, c], b) => {
      const X = Number(x), T = Number(top), Wd = Number(w), rows = Math.floor((FLOOR - T - 80) / 74), ww = (Wd - 60) / 3
      return <g key={b}>
        <rect x={X - Wd / 2} y={T} width={Wd} height={FLOOR - T} fill={String(c)} />
        <rect x={X - Wd / 2 - 10} y={T - 18} width={Wd + 20} height={22} rx={4} fill="#5D72B8" />
        {Array.from({ length: rows * 3 }, (_, k) => {
          const col = k % 3, row = Math.floor(k / 3), order = ((k * 7 + b * 11) % 31) / 31, l = cl((lit * 1.4 - order) * 6)
          return <g key={k}><rect x={X - Wd / 2 + 20 + col * (ww + 10)} y={T + 40 + row * 74} width={ww} height={46} rx={5} fill="#1C2860" /><rect x={X - Wd / 2 + 20 + col * (ww + 10)} y={T + 40 + row * 74} width={ww} height={46} rx={5} fill={D.blueL} opacity={l} /></g>
        })}
      </g>
    })}
    <rect y={FLOOR - 20} width={W} height={20} fill="#2A3460" />
    <Ground fill="#4A5578" />
  </g>
)
// # a boardroom: panelled wall, a wide window on the city, pendant lamps
const Boardroom: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <rect width={W} height={FLOOR} fill="#33406F" />
    <rect x={120} y={480} width={840} height={360} rx={14} fill="#E9F3FF" />
    <rect x={136} y={496} width={808} height={328} fill="url(#ds-dawn)" />
    {[[200, 640], [300, 590], [420, 660], [560, 560], [700, 620], [820, 580]].map(([x, y], k) => <rect key={k} x={x} y={y} width={90} height={824 - y} fill="#7E93CC" opacity={0.7} />)}
    <rect x={536} y={496} width={8} height={328} fill="#E9F3FF" />
    {[330, 750].map((x) => <g key={x}><rect x={x - 2} y={0} width={4} height={420} fill="#1A2756" /><path d={`M${x - 60} 460 Q${x} 400 ${x + 60} 460 Z`} fill={D.lamp} /><ellipse cx={x} cy={470} rx={90} ry={22} fill={D.lamp} opacity={0.25 + 0.05 * Math.sin(f / 20)} /></g>)}
    <rect y={900} width={W} height={FLOOR - 900} fill="#2A3563" />
    <rect y={FLOOR - 20} width={W} height={20} fill="#1F2A55" />
    <Ground />
  </g>
)
const Table: React.FC = () => <g><rect x={60} y={1040} width={960} height={36} rx={10} fill={D.wood} /><rect x={60} y={1070} width={960} height={14} fill={D.woodD} /><rect x={120} y={1084} width={24} height={156} fill={D.woodD} /><rect x={936} y={1084} width={24} height={156} fill={D.woodD} /></g>
const PersonIcon: React.FC<{ c?: string }> = ({ c = D.blue }) => <g><circle cy={-14} r={9} fill={c} /><path d="M-14 16 Q-14 -2 0 -2 Q14 -2 14 16 Z" fill={c} /></g>
const Heart: React.FC = () => <path d="M0 22 C-40 -4 -26 -34 0 -16 C26 -34 40 -4 0 22 Z" fill={D.coral} />
// # a plan card: n little people on it (1 = a single user, many = a team plan)
const PlanCard: React.FC<{ x: number; y: number; n: number; s?: number; o?: number; hue?: string }> = ({ x, y, n, s = 1, o = 1, hue = D.blue }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><Shade x={0} y={150} w={240} />
    <rect x={-110} y={-140} width={220} height={280} rx={22} fill="#FFFFFF" /><rect x={-110} y={-140} width={220} height={60} rx={22} fill={hue} /><rect x={-110} y={-100} width={220} height={20} fill={hue} />
    <g transform="translate(0 -110) scale(0.16)"><FileBox x={0} y={0} /></g>
    {Array.from({ length: n }, (_, k) => {
      const one = n === 1, cx = one ? 0 : -66 + (k % 4) * 44, cy = one ? 20 : -40 + Math.floor(k / 4) * 54
      return <g key={k} transform={`translate(${cx} ${cy}) scale(${one ? 2.2 : 1})`}><PersonIcon c={HUE[k % 5]} /></g>
    })}
  </g>
)
// # a gear (r = radius, a = angle)
const Gear: React.FC<{ x: number; y: number; r: number; a: number; c?: string }> = ({ x, y, r, a, c = D.gold }) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>{Array.from({ length: 8 }, (_, k) => <rect key={k} x={-r * 0.2} y={-r * 1.22} width={r * 0.4} height={r * 0.44} rx={4} fill={c} transform={`rotate(${k * 45})`} />)}<circle r={r} fill={c} /><circle r={r * 0.36} fill="#0B1330" opacity={0.3} /></g>
)
// # a how-to manual: three picture steps (number, icon, arrow) appear as n goes 0..1
const Manual: React.FC<{ x: number; y: number; n: number; s?: number; r?: number }> = ({ x, y, n, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${r})`}><Shade x={0} y={250} w={380} />
    <rect x={-180} y={-230} width={360} height={460} rx={18} fill="#FFFFFF" /><rect x={-180} y={-230} width={30} height={460} rx={12} fill={D.blue} />
    {[0, 1, 2].map((k) => <g key={k} opacity={cl(n * 3 - k)} transform={`translate(0 ${-140 + k * 140})`}>
      <circle cx={-90} r={34} fill={D.blue} /><text x={-90} y={16} textAnchor="middle" fill="#fff" style={TXT(48, 0)}>{k + 1}</text>
      <g transform="translate(40 0)">{k === 0 && <g stroke={D.blue} strokeWidth={8} fill="none"><rect x={-42} y={-28} width={84} height={56} rx={8} /><path d="M-42 -26 L0 6 L42 -26" /></g>}{k === 1 && <FileCard x={0} y={0} s={0.7} hue={D.teal} />}{k === 2 && <Coin x={0} y={0} r={34} />}</g>
      {k < 2 && <path d="M40 46 v34 m-12 -12 l12 12 l12 -12" stroke={D.inkSoft} strokeWidth={6} fill="none" strokeLinecap="round" />}
    </g>)}
  </g>
)
// # a money machine: gears turn and coins drop out while it runs (a = gear angle, run = 0..1)
const Machine: React.FC<{ f: number; a: number; run: number }> = ({ f, a, run }) => (
  <g><Shade x={560} y={FLOOR} w={520} />
    <rect x={330} y={720} width={460} height={520} rx={30} fill="#3B4C8C" /><rect x={330} y={720} width={460} height={40} rx={20} fill="#5D72B8" />
    <rect x={370} y={790} width={380} height={300} rx={20} fill="#1C2860" />
    <Gear x={470} y={900} r={70} a={a} /><Gear x={600} y={980} r={52} a={-a * 1.35 + 20} c={D.teal} /><Gear x={680} y={860} r={40} a={a * 1.7} c={D.coral} />
    <circle cx={720} cy={1150} r={20} fill={run > 0.5 ? D.green : D.red} />
    <rect x={790} y={1100} width={120} height={36} rx={10} fill="#5D72B8" />
    {run > 0.05 && Array.from({ length: 4 }, (_, k) => { const p = ((f + k * 9) % 36) / 36; return <Coin key={k} x={900 + p * 30} y={1120 + p * 100} r={22} o={run * (1 - p * 0.6)} /> })}
    <rect x={296} y={940} width={40} height={20} rx={8} fill="#8E9CC8" /><circle cx={300} cy={950} r={22} fill="#C9D2E6" />
  </g>
)

// ================================================================ ds-st67  s20–s24 (team + expand)
const K6 = {
  six20: 's20:six', team20: 's20:team', teamed20: 's20:teamed', cofounder20: 's20:cofounder', arash20: 's20:arash', hired20: 's20:hired', job20: 's20:job',
  move21: 's21:move', hand21: 's21:hand', task21: 's21:task', worst21: 's21:worst', first21: 's21:first', otherwise21: 's21:otherwise', grows21: 's21:grows', hours21: 's21:hours',
  seven22: 's22:seven', expand22: 's22:expand', bigger22: 's22:bigger', million22: 's22:million', businesses22: 's22:businesses', used22: 's22:used', launched22: 's22:launched', teams22: 's22:teams', company22: 's22:company', pays22: 's22:pays', worker22: 's22:worker',
  move23: 's23:move', customers23: 's23:customers', love23: 's23:love', offer23: 's23:offer', plan23: 's23:plan', buyers23: 's23:buyers', same23: 's23:same', problem23: 's23:problem',
  business24: 's24:business', pay24: 's24:pay', hundreds24: 's24:hundreds', people24: 's24:people', beats24: 's24:beats', winning24: 's24:winning', one24: 's24:one#2', by24: 's24:by',
}
const St67: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K6)
  const AB = t.move21 - 6, BC = t.seven22 - 6, CD = t.move23 - 6, DE = t.business24 - 6
  const Sa = scene(f, -20, AB), Sb = scene(f, AB, BC), Sc = scene(f, BC, CD), Sd = scene(f, CD, DE), Se = fadeIn(f, DE)
  const cardGo = easeInOut(span(f, t.offer23, t.buyers23 + 4))
  const shake = on(f, t.problem23 + 4, 8)
  return (
    <g>
      <DDefs />
      {Sa > 0 && <g opacity={Sa}>
        <Dorm f={f} />
        {[0, 1].map((k) => <Desk key={k} x={k ? 820 : 260} y={FLOOR} s={0.7} o={on(f, t.hired20 + k * 8, 8)}><Laptop x={0} y={0} s={0.55} /></Desk>)}
        <Person f={f} who="coder" beats={[[0, 'waveA', 'smiling'], [t.cofounder20, 'handshake', 'smiling'], [t.hired20, 'present', 'smiling'], [t.job20, 'thumbsUp', 'smiling']]} x={430} y={FLOOR} s={0.72} />
        <Person f={f} who="guest2" beats={[[0, 'walkA', 'smiling', 'walkB', 10], [t.cofounder20, 'handshake', 'smiling'], [t.hired20, 'clapA', 'smiling', 'clapB', 8]]} x={lerp(1150, 650, easeOut(span(f, t.team20, t.cofounder20)))} y={FLOOR} s={0.72} flip />
        {[0, 1].map((k) => <Person key={k} f={f} who={k ? 'worker' : 'guest'} beats={[[0, 'typeSit', 'smiling']]} x={k ? 980 : 110} y={FLOOR} s={0.6} flip={k === 1} o={on(f, t.hired20 + 6 + k * 8, 8)} />)}
      </g>}
      {Sb > 0 && <g opacity={Sb}>
        <Bedroom f={f} />
        <g transform="translate(620 540) scale(0.8)"><Clock x={0} y={0} f={f} speed={1 + 3 * (1 - on(f, t.first21, 10))} /></g>
        <g transform="translate(480 1240)"><Shade x={0} y={0} w={760} /><rect x={-380} y={-200} width={760} height={22} rx={8} fill={D.woodD} /><rect x={-360} y={-178} width={16} height={178} fill={D.woodD} /><rect x={344} y={-178} width={16} height={178} fill={D.woodD} /></g>
        {[0, 1, 2, 3].map((k) => { const handed = k === 1 ? easeInOut(span(f, t.hand21, t.first21 + 8)) : 0; return <g key={k} transform={`translate(${lerp(220 + k * 170, 900, handed)} ${lerp(980, 900, handed)}) rotate(${(k - 1.5) * 5})`} opacity={on(f, t.move21 + k * 3, 6)}><rect x={-62} y={-62} width={124} height={124} rx={20} fill="#FFFFFF" /><rect x={-62} y={-62} width={124} height={124} rx={20} fill="none" stroke={k === 1 ? D.gold : D.blue} strokeWidth={6} />{k === 0 && <g stroke={D.blue} strokeWidth={7} fill="none"><rect x={-32} y={-20} width={64} height={42} rx={6} /><path d="M-32 -18 L0 6 L32 -18" /></g>}{k === 1 && <Coin x={0} y={0} r={32} />}{k === 2 && <path d="M-32 -22 H32 V16 H-6 L-20 30 V16 H-32 Z" fill="none" stroke={D.blue} strokeWidth={7} />}{k === 3 && <FileCard x={0} y={0} s={0.6} />}</g> })}
        <Person f={f} who="worker" beats={[[0, 'idle', 'smiling'], [t.hand21, 'receive', 'smiling'], [t.worst21, 'nodA', 'smiling', 'nodB', 10], [t.otherwise21, 'thumbsUp', 'smiling'], [t.grows21, 'pointUp', 'smiling'], [t.hours21, 'celebrate', 'smiling']]} x={960} y={FLOOR} s={0.6} flip o={on(f, t.hand21 - 8, 6)} />
      </g>}
      {Sc > 0 && <g opacity={Sc}>
        <Offices f={f} lit={span(f, t.million22 - 2, t.used22 + 10)} />
        <circle cx={520} cy={1080} r={260 * on(f, t.teams22, 12)} fill="url(#ds-glow)" opacity={0.55} />
        <FileBox x={520} y={FLOOR} s={1.05} fill={span(f, t.teams22, t.worker22 + 10)} glow={on(f, t.teams22, 8) * 0.6} o={on(f, t.launched22 - 2, 8)} />
        {[0, 1, 2, 3].map((k) => <FlyThing key={k} a={[540, 700 + k * 74]} b={[520, 1010]} t={span(f, t.teams22 + k * 4, t.teams22 + k * 4 + 16)}><FileCard x={0} y={0} s={0.5} hue={HUE[k]} /></FlyThing>)}
        <FlyThing a={[860, 1000]} b={[540, 1020]} t={span(f, t.pays22, t.pays22 + 14)}><Coin x={0} y={0} r={30} /></FlyThing>
        <Person f={f} who="buyer" beats={[[0, 'idle', 'neutral'], [t.launched22, 'think', 'thinking'], [t.company22, 'offer', 'smiling'], [t.worker22, 'thumbsUp', 'smiling']]} x={890} y={FLOOR} s={0.62} flip o={on(f, t.launched22 - 6, 8)} />
        {[0, 1].map((k) => <Person key={k} f={f} who={k ? 'guest2' : 'guest'} beats={[[0, 'idle', 'smiling'], [t.worker22 + k * 3, 'celebrate', 'smiling']]} x={k ? 300 : 140} y={FLOOR} s={0.56} o={on(f, t.pays22 + 6 + k * 4, 8)} />)}
      </g>}
      {Sd > 0 && <g opacity={Sd}>
        <Boardroom f={f} />
        <Person f={f} who="roomie2" beats={[[0, 'present', 'smiling'], [t.offer23, 'offer', 'smiling'], [t.same23, 'explain', 'smiling'], [t.problem23 + 4, 'handshake', 'smiling']]} x={lerp(190, 300, shake)} y={FLOOR} s={0.66} />
        <Person f={f} who="guest" beats={[[0, 'idle', 'smiling'], [t.love23, 'celebrate', 'smiling']]} x={880} y={FLOOR} s={0.6} flip o={1 - on(f, t.offer23 - 4, 8)} />
        <Person f={f} who="buyer" beats={[[0, 'walkA', 'neutral', 'walkB', 10], [t.buyers23 + 4, 'think', 'thinking'], [t.same23, 'nodA', 'smiling', 'nodB', 10], [t.problem23 + 4, 'handshake', 'smiling']]} x={lerp(lerp(1160, 880, easeOut(span(f, t.offer23 - 4, t.buyers23 + 2))), 780, shake)} y={FLOOR} s={0.66} flip o={on(f, t.offer23 - 4, 8)} />
        <Table />
        <g opacity={1 - on(f, t.offer23, 6)}><PlanCard x={520} y={890} n={1} s={0.7} hue={D.teal} /></g>
        <PlanCard x={lerp(330, 540, cardGo)} y={lerp(900, 880, cardGo)} n={12} s={lerp(0.6, 0.95, cardGo)} o={on(f, t.offer23 - 2, 6)} />
        <Bubble x={880} y={620} o={win(f, t.love23 - 2, t.offer23, 6)}><Heart /></Bubble>
      </g>}
      {Se > 0 && <g opacity={Se}>
        <CloudSky f={f} />
        <rect y={FLOOR - 20} width={W} height={20} fill="#2A3460" /><Ground fill="#4A5578" />
        <g transform="translate(300 0)"><rect x={-170} y={640} width={340} height={FLOOR - 640} fill="#2E3F82" /><rect x={-180} y={622} width={360} height={22} rx={4} fill="#5D72B8" />
          {Array.from({ length: 24 }, (_, k) => { const col = k % 4, row = Math.floor(k / 4), l = on(f, t.hundreds24 + (k % 7) * 2 + row, 4); return <g key={k} transform={`translate(${-126 + col * 84} ${700 + row * 88})`}><rect x={-34} y={-30} width={68} height={60} rx={6} fill="#1C2860" /><g opacity={l}><g transform="translate(-14 12) scale(0.9)"><PersonIcon c={HUE[k % 5]} /></g><g transform="translate(14 12) scale(0.9)"><PersonIcon c={HUE[(k + 2) % 5]} /></g></g></g> })}
        </g>
        <FlyThing a={[300, 640]} b={[300, 520]} t={span(f, t.pay24 - 2, t.pay24 + 10)}><Coin x={0} y={0} r={40} /></FlyThing>
        <Tick x={300} y={540} r={60} p={span(f, t.beats24, t.beats24 + 10)} />
        <g opacity={on(f, t.winning24 - 4, 8)}>
          <Person f={f} who="roomie2" beats={[[0, 'idle', 'neutral'], [t.winning24, 'handshake', 'neutral'], [t.by24, 'shrug', 'worried']]} x={720} y={FLOOR} s={0.56} />
          <Person f={f} who="guest2" beats={[[0, 'walkA', 'smiling', 'walkB', 10], [t.winning24, 'handshake', 'smiling']]} x={lerp(1140, 900, easeOut(span(f, t.winning24 - 6, t.winning24)))} y={FLOOR} s={0.52} flip />
          <g transform="translate(860 700)"><Clock x={0} y={0} f={f} speed={0.4} /></g>
        </g>
      </g>}
      <Headline f={f} lines={[[t.six20, '6. BUILD A TEAM', D.white, 104], [t.move21, 'YOUR MOVE: HAND OFF YOUR WORST TASK', D.gold, 66], [t.otherwise21, 'OR YOUR HOURS CAP YOU', D.white, 90], [t.seven22, '7. EXPAND TO BIGGER CUSTOMERS', D.white, 76], [t.million22, '1M+ BUSINESSES ALREADY USED IT', D.white, 74], [t.teams22, 'DROPBOX FOR TEAMS', D.gold, 100], [t.move23, 'YOUR MOVE: OFFER A BIGGER PLAN', D.gold, 76], [t.hundreds24, 'ONE BUSINESS = HUNDREDS OF USERS', D.white, 70], [t.beats24, 'BEATS ONE BY ONE', D.gold, 100]]} />
      <DGrain />
    </g>
  )
}
export const DS_ST67 = makePiece('ds-st67', 'Tall: two co-founders shake hands in the dorm as desks fill with new hires; your move: your week laid out as picture cards, you hand the coins card (your worst task) to a helper while a clock slows; a business district whose office windows light up blue (a million businesses already used Dropbox), a glowing team box swallows files and a manager pays one coin for every worker; your move: in a boardroom a happy customer cheers, then you slide a big 12-person plan card across the table to a business buyer who nods and shakes your hand; one office building fills with people in every window after one coin, ticked, beside you shaking hands with a single customer under a slow clock', {
  canvas: 'tall', mood: 'light', Component: St67, beats: Object.values(K6),
  sfx: [['s20:arash', 'swish', 0.05], ['s21:hand', 'whoosh', 0.05], ['s22:teams', 'pop', 0.06], ['s22:pays', 'cash', 0.06], ['s23:offer', 'whoosh', 0.05], ['s24:hundreds', 'riser', 0.05], ['s24:beats', 'ding', 0.05]] })

// ================================================================ ds-st8  s25–s27 (build systems)
const KM = {
  eight25: 's25:eight', systems25: 's25:systems', houston25: 's25:houston', everything25: 's25:everything', alone25: 's25:alone', hired25: 's25:hired', google25: 's25:google', dennis25: 's25:dennis', woodside25: 's25:woodside', sales25: 's25:sales', operations25: 's25:operations',
  move26: 's26:move', write26: 's26:write', every26: 's26:every', task26: 's26:task', done26: 's26:done', step26: 's26:step', team26: 's26:team', without26: 's26:without',
  only27: 's27:only', works27: 's27:works', there27: "s27:you're", stops27: 's27:stops', stop27: 's27:stop', systems27: 's27:systems', keep27: 's27:keep', growing27: 's27:growing', without27: 's27:without',
}
const St8: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, KM)
  const AB = t.move26 - 6, BC = t.only27 - 6
  const Sa = scene(f, -20, AB), Sb = scene(f, AB, BC), Sc = fadeIn(f, BC)
  const busy = on(f, t.everything25 - 4, 8) * (1 - on(f, t.woodside25 + 4, 10))
  const sort = easeInOut(span(f, t.sales25 - 2, t.operations25 + 10))
  const stopA = t.stops27, sysA = t.systems27
  const run = f < stopA ? 1 : f < sysA ? 1 - on(f, stopA, 8) : on(f, sysA, 8)
  const ang = (f < stopA ? f : f < sysA ? stopA : stopA + (f - sysA)) * 6
  const handOff = easeInOut(span(f, t.team26 - 2, t.team26 + 10))
  return (
    <g>
      <DDefs />
      {Sa > 0 && <g opacity={Sa}>
        <Dorm f={f} />
        <Desk x={820} y={FLOOR} s={0.8} o={on(f, t.hired25, 8)}><Laptop x={0} y={0} s={0.6} /></Desk>
        {[0, 1, 2, 3, 4, 5].map((k) => {
          const a = f / 8 + k * (Math.PI / 3), ox = 380 + Math.cos(a) * 230, oy = 700 + Math.sin(a) * 110, tx = 720 + (k % 3) * 100, ty = 620 + Math.floor(k / 3) * 120
          return <g key={k} transform={`translate(${lerp(ox, tx, sort)} ${lerp(oy, ty, sort)})`} opacity={on(f, t.systems25 + k * 2, 6)}><rect x={-46} y={-46} width={92} height={92} rx={16} fill="#FFFFFF" />{k % 3 === 0 && <Coin x={0} y={0} r={26} />}{k % 3 === 1 && <FileCard x={0} y={0} s={0.42} hue={HUE[k]} />}{k % 3 === 2 && <Gear x={0} y={0} r={20} a={f * 4} c={D.teal} />}</g>
        })}
        <Person f={f} who="coder" beats={[[0, 'think', 'thinking'], [t.everything25, 'nervous', 'worried'], [t.alone25, 'despair', 'worried'], [t.hired25, 'waveA', 'smiling'], [t.woodside25, 'handshake', 'smiling'], [t.sales25, 'thumbsUp', 'smiling']]} x={lerp(380, 260, sort)} y={FLOOR} s={0.72} />
        <Person f={f} who="investor" beats={[[0, 'walkA', 'smiling', 'walkB', 10], [t.woodside25, 'handshake', 'smiling'], [t.sales25, 'explain', 'smiling'], [t.operations25, 'thumbsUp', 'smiling']]} x={lerp(lerp(1160, 600, easeOut(span(f, t.hired25, t.dennis25 + 4))), 560, sort)} y={FLOOR} s={0.72} flip o={on(f, t.hired25 - 4, 8)} />
        <circle cx={380} cy={760} r={300} fill={D.red} opacity={0.08 * busy} />
      </g>}
      {Sb > 0 && <g opacity={Sb}>
        <Bedroom f={f} />
        <Desk x={330} y={FLOOR} s={0.9} />
        <Manual x={lerp(560, 760, handOff)} y={820} s={0.72} n={span(f, t.write26, t.step26 + 14)} r={lerp(-4, 4, handOff)} />
        <Person f={f} who="roomie2" beats={[[0, 'idle', 'neutral'], [t.write26, 'type', 'thinking'], [t.done26, 'read', 'thinking'], [t.team26, 'offer', 'smiling'], [t.without26, 'leanBack', 'smiling']]} x={170} y={FLOOR} s={0.66} />
        <Person f={f} who="guest2" beats={[[0, 'idle', 'smiling'], [t.team26 + 6, 'read', 'smiling'], [t.without26, 'thumbsUp', 'smiling']]} x={950} y={FLOOR} s={0.62} flip o={on(f, t.team26 - 4, 8)} />
      </g>}
      {Sc > 0 && <g opacity={Sc}>
        <Bedroom f={f} />
        <Machine f={f} a={ang} run={run} />
        <rect width={W} height={FLOOR} fill={D.red} opacity={0.1 * on(f, stopA, 8) * (1 - on(f, sysA, 8))} />
        <Person f={f} who="roomie2" beats={[[0, 'push', 'neutral', 'pull', 12], [t.stops27, 'slump', 'worried']]} x={170} y={FLOOR} s={0.64} o={1 - on(f, sysA, 8)} />
        <g opacity={on(f, sysA - 2, 8)}>
          <Manual x={560} y={640} n={1} s={0.3} r={-4} />
          <Person f={f} who="guest2" beats={[[0, 'push', 'smiling', 'pull', 12]]} x={170} y={FLOOR} s={0.64} />
          <Tower x={980} y={FLOOR} n={Math.round(lerp(2, 8, span(f, t.keep27, t.without27 + 20)))} w={100} />
        </g>
      </g>}
      <Headline f={f} lines={[[t.eight25, '8. BUILD SYSTEMS', D.white, 110], [t.alone25, 'HE COULDN’T DO IT ALONE', D.white, 84], [t.hired25, 'HIRED A TOP GOOGLE EXEC', D.gold, 84], [t.move26, 'YOUR MOVE: WRITE IT DOWN', D.gold, 84], [t.team26, 'SO YOUR TEAM CAN DO IT', D.white, 90], [t.stops27, 'YOU STOP, IT STOPS', D.white, 104], [t.systems27, 'SYSTEMS KEEP IT GROWING', D.gold, 88]]} />
      <DGrain />
    </g>
  )
}
export const DS_ST8 = makePiece('ds-st8', 'Tall: in the Dropbox office task cards whirl around the founder who despairs, then a new executive walks in, shakes his hand, and the cards settle into neat rows; your move: at your desk you write a picture manual (1 envelope, 2 file, 3 coin) and hand it to a helper who reads it while you lean back; a money machine runs while you turn its crank, stops dead (red) when you slump, then runs again with a helper turning it and a tower rising', {
  canvas: 'tall', mood: 'light', Component: St8, beats: Object.values(KM),
  sfx: [['s25:everything', 'whoosh', 0.05], ['s25:woodside', 'swish', 0.05], ['s26:write', 'pop', 0.05], ['s26:team', 'whoosh', 0.05], ['s27:stops', 'thud', 0.06], ['s27:systems', 'ding', 0.06]] })

// ================================================================ ds-end  s28–s31
const KE = {
  forgotten28: 's28:forgotten', usb28: 's28:usb', became28: 's28:became', worth28: 's28:worth', seven28: 's28:seven', billion28: 's28:billion',
  problem29: 's29:problem', running29: 's29:running', might29: 's29:might', step29: 's29:step', one29: 's29:one',
  gave30: 's30:gave', idea30: 's30:idea', follow30: 's30:follow', more30: 's30:more',
  next31: 's31:next', apple31: 's31:apple', billions31: 's31:billions', phone31: 's31:phone', hand31: 's31:hand',
}
const End: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, KE)
  const AB = t.problem29 - 6, BC = t.gave30 - 6
  const Sa = scene(f, -20, AB), Sb = scene(f, AB, BC), Sc = fadeIn(f, BC)
  const press = span(f, t.follow30 - 2, t.follow30 + 8)
  return (
    <g>
      <DDefs />
      {Sa > 0 && <g opacity={Sa}>
        <Vault f={f} />
        <circle cx={760} cy={880} r={300 * on(f, t.worth28, 12)} fill="url(#ds-glow)" opacity={0.5} />
        <Tower x={760} y={FLOOR} n={13} w={180} grow={easeOut(span(f, t.became28 - 4, t.billion28 + 12))} />
        <g transform="translate(300 1240)"><Shade x={0} y={0} w={300} /><rect x={-120} y={-200} width={240} height={200} rx={10} fill="#2E3460" /><rect x={-120} y={-200} width={240} height={18} fill="#4A5088" /></g>
        <Usb x={300} y={1000} s={1.3} glow={on(f, t.forgotten28, 10)} r={-8} />
      </g>}
      {Sb > 0 && <g opacity={Sb}>
        <CloudSky f={f} night />
        <Stones lit={[on(f, t.step29, 8)]} />
        <Person f={f} who="hero" beats={[[0, 'think', 'thinking'], [t.running29, 'scratchHead', 'thinking'], [t.might29, 'pointUp', 'smiling'], [t.one29, 'point', 'smiling']]} x={170} y={FLOOR} s={0.66} />
        <Bulb x={lerp(260, 360, easeOut(span(f, t.step29, t.one29 + 10)))} y={lerp(640, 1120, easeOut(span(f, t.step29, t.one29 + 10)))} s={0.6} lit={1} o={on(f, t.problem29, 8)} />
      </g>}
      {Sc > 0 && <g opacity={Sc}>
        <Bedroom f={f} />
        <g opacity={on(f, t.next31 - 4, 8)}>
          <g transform="translate(760 820) rotate(-6)"><rect x={-120} y={-230} width={240} height={460} rx={40} fill="#2A2E44" /><rect x={-104} y={-208} width={208} height={416} rx={28} fill="#DCEBFF" /><circle r={60} fill={D.gold} opacity={0.35} /></g>
          {Array.from({ length: 6 }, (_, k) => { const p = ((f - t.next31 + k * 8) % 48) / 48; return f > t.next31 ? <Coin key={k} x={760 + 120 + (k % 3) * 60 * p} y={760 - p * 220 - (k % 2) * 40} r={24} o={1 - p} /> : null })}
        </g>
        <Bulb x={760} y={760} s={0.7} lit={1} o={win(f, t.idea30 - 4, t.next31 - 2, 8)} />
        <Person f={f} who="hero" beats={[[0, 'present', 'smiling'], [t.idea30, 'pointUp', 'smiling'], [t.follow30, 'point', 'smiling'], [t.more30, 'thumbsUp', 'smiling'], [t.phone31, 'phone', 'smiling']]} x={200} y={FLOOR} s={0.66} />
        <FollowButton x={540} y={1120} press={press} ring={span(f, t.follow30 + 4, t.more30 + 24)} f={f} o={on(f, t.gave30, 8) * (1 - on(f, t.next31, 8))} />
      </g>}
      <Headline f={f} lines={[[t.forgotten28, 'ONE FORGOTTEN USB STICK', D.white, 86], [t.worth28, 'WORTH $7 BILLION+', D.gold, 104], [t.problem29, 'YOUR PROBLEM =', D.white, 110], [t.step29, 'YOUR STEP ONE', D.gold, 120], [t.follow30, 'FOLLOW FOR MORE', D.gold, 104], [t.next31, 'NEXT: HOW APPLE MAKES BILLIONS', D.white, 76]]} />
      <DGrain />
    </g>
  )
}
export const DS_END = makePiece('ds-end', 'Tall: the forgotten USB stick glows on a plinth in the gold vault as a tall tower rises (worth $7 billion+); you, under a night sky, scratch your head, point up, and your bulb floats down onto the first glowing stone; in your bedroom an idea bulb glows as you press a big FOLLOW button (the bell rings); then a phone with coins drifting out of it (next: how Apple makes billions)', {
  canvas: 'tall', mood: 'light', Component: End, beats: Object.values(KE),
  sfx: [['s28:forgotten', 'pop', 0.06], ['s28:billion', 'cash', 0.06], ['s29:step', 'tick', 0.05], ['s30:follow', 'pop', 0.07], ['s31:apple', 'whoosh', 0.05]] })

export const DSHORT = [DS_HOOK, DS_ST1, DS_ST2, DS_ST3, DS_ST4, DS_ST5, DS_ST67, DS_ST8, DS_END]
