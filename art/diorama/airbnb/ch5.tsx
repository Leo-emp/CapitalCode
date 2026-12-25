// ---------------------------------------------------------------- THE ANSWER + CTA (s84–s96)
// ab-end  s84–s96
//  A) s84–s92 the hill of eight stones at golden hour: you climb one stone per step as it is named; over each stone
//             a small picture of that step pops up and stays (umbrella, air bed, camera, coin jar, bubble with a house,
//             task card, the loop of houses, a gold bar) — on "eight" the top stone turns gold and the tower rises.
//  B) s93     the apartment at night: three air beds on the rug; through the window the gold tower glows on the hill.
//  C) s94     the rainy bus stop again: your umbrella flips, you smile this time — your bulb lights and drops onto stone one.
//  D) s95–s96 a hand holding a glowing phone (no brand) with coins slowly flowing out of it (next video); then a big
//             subscribe button that you press on "subscribe", the bell rings.
import React from 'react'
import { lerp, on, span, easeInOut, easeOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person, hand, type Beat } from '../aimoney/common'
import { B, BDefs, BGrain, Airbed, Apartment, BarTower, Bubble, Bulb, Camera, FlyCoin, GoldBar, HouseIcon, Jar, PhoneB, Shade, cues, fadeIn, scene, win, FLOOR } from './kit'
import { SubButton, TaskCard, Token } from './kit2'

const K = {
  how84: 's84:how', build84: 's84:build', business84: 's84:business',
  one85: 's85:one', problem85: 's85:problem',
  two86: 's86:two', pay86: "s86:they'll", smallest86: 's86:smallest',
  three87: 's87:three', fans87: 's87:fans',
  four88: 's88:four', paid88: 's88:paid',
  five89: 's89:five', reach89: 's89:reach',
  six90: 's90:six', team90: 's90:team',
  seven91: 's91:seven', wall91: 's91:wall',
  eight92: 's92:eight', multiplier92: 's92:multiplier', price92: 's92:price', times92: 's92:times', bigger92: 's92:bigger',
  airbnb93: 's93:airbnb', beds93: 's93:beds', floor93: 's93:floor', company93: 's93:company',
  next94: 's94:next', hear94: 's94:hear', make94: 's94:make', remember94: 's94:remember', one94: 's94:one', seven94: 's94:seven',
  apple95: 's95:apple', billions95: 's95:billions', phone95: 's95:phone', hand95: 's95:hand',
  subscribe96: 's96:subscribe', miss96: 's96:miss',
}
const STEPS = ['one85', 'two86', 'three87', 'four88', 'five89', 'six90', 'seven91', 'eight92'] as const
const sx = (k: number) => 300 + k * 175, sy = (k: number) => 990 - k * 62

// # the small picture for each step, drawn above its stone
const Icon: React.FC<{ k: number; f: number }> = ({ k, f }) => {
  switch (k) {
    case 0: return <g><path d="M0 0 V-90" stroke="#2E2C38" strokeWidth={6} /><path d="M-70 -50 Q-30 -100 0 -120 Q30 -100 70 -50 Q0 -90 -70 -50 Z" fill={B.coral} /></g>
    case 1: return <Airbed x={0} y={0} k={1} s={0.32} />
    case 2: return <Camera x={0} y={-40} s={0.55} />
    case 3: return <Jar x={0} y={0} k={0.7} s={0.42} />
    case 4: return <Bubble x={0} y={-60} s={0.5}><HouseIcon x={0} y={20} s={1} /></Bubble>
    case 5: return <TaskCard x={0} y={-50} g="code" s={0.7} />
    case 6: return <g transform="translate(0 -50)"><ellipse rx={70} ry={26} fill="none" stroke={B.coral} strokeWidth={10} />{[0, 1, 2, 3].map((j) => { const a = j * 1.57 + f / 30; return <Token key={j} x={Math.cos(a) * 70} y={Math.sin(a) * 26 + 10} s={0.6} hue={[B.teal, B.blue][j % 2]} /> })}</g>
    default: return <GoldBar x={0} y={-10} w={110} />
  }
}

const EndPiece: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = t.airbnb93 - 6, BC = t.next94 - 6, CD = t.apple95 - 6
  const Sa = scene(f, -20, AB), Sb = scene(f, AB, BC), Sc = scene(f, BC, CD), Sd = fadeIn(f, CD)
  const at = (k: number) => t[STEPS[k]]
  // # where you stand: hop from stone to stone as each step is named
  const idx = STEPS.reduce((n, s, k) => (f >= t[s] - 6 ? k : n), -1)
  const hop = idx < 0 ? 0 : span(f, at(idx) - 6, at(idx) + 6)
  const px = idx < 0 ? 140 : lerp(idx === 0 ? 140 : sx(idx - 1), sx(idx), easeInOut(hop)), py = idx < 0 ? 1010 : lerp(idx === 0 ? 1010 : sy(idx - 1), sy(idx), easeInOut(hop)) - Math.sin(Math.PI * hop) * 40
  const me: Beat[] = [[0, 'idle', 'smiling'], [t.how84, 'think', 'thinking'], ...STEPS.map((s, k) => [t[s], k === 7 ? 'celebrate' : (k % 2 ? 'pointUp' : 'point'), 'smiling'] as Beat), [t.price92, 'pointUp', 'smiling'], [t.times92, 'fistPump', 'smiling']]
  const rain: Beat[] = [[0, 'idle', 'neutral'], [t.hear94, 'oops', 'shocked'], [t.make94, 'pointUp', 'smiling'], [t.remember94, 'thumbsUp', 'smiling'], [t.seven94, 'celebrate', 'smiling']]
  const umb = hand(f, rain, 860, 1000, 0.95)
  const press = span(f, t.subscribe96 - 2, t.subscribe96 + 8)
  return (
    <g>
      <BDefs />
      {Sa > 0 && <g opacity={Sa}>
        <rect width={1920} height={FLOOR} fill="url(#ab-gold-sky)" />
        <circle cx={1560} cy={380} r={120} fill="#FFF0C8" opacity={0.8} />
        <path d="M0 700 Q500 560 1000 520 T1920 430 V1080 H0 Z" fill="#E8A486" />
        <path d="M0 820 Q600 690 1200 640 T1920 560 V1080 H0 Z" fill="#9FCB8A" />
        <path d="M0 900 Q700 820 1300 780 T1920 720 V1080 H0 Z" fill="#7FB86E" />
        <circle cx={1760} cy={460} r={200 * on(f, t.multiplier92, 14)} fill="url(#ab-glow)" opacity={0.8} />
        <BarTower x={1760} y={600} n={8} w={110} grow={easeOut(span(f, t.multiplier92 - 4, t.bigger92 + 14))} />
        {Array.from({ length: 8 }, (_, k) => { const x = sx(k), y = sy(k), l = on(f, at(k) - 4, 8), g = k === 7 ? on(f, at(7), 8) : 0; return <g key={k}>
          {l > 0 && <ellipse cx={x} cy={y - 6} rx={140} ry={56} fill="url(#ab-glow)" opacity={l} />}
          <ellipse cx={x} cy={y + 16} rx={90} ry={28} fill="#4E7A42" opacity={0.6} />
          <path d={`M${x - 84} ${y} V${y + 14} A84 28 0 0 0 ${x + 84} ${y + 14} V${y} Z`} fill={g > 0 ? B.goldD : '#A89C90'} />
          <ellipse cx={x} cy={y} rx={84} ry={28} fill={g > 0 ? B.gold : l > 0 ? '#FFF6E2' : '#CFC4B8'} />
          {/* # the step's picture floats above its stone, alternating heights so none overlap */}
          <g transform={`translate(${x} ${y - (k === 7 ? 120 : 200 + (k % 2) * 120)}) scale(${(0.6 + 0.4 * easeOut(l)) * 1.5})`} opacity={l}><Icon k={k} f={f} /></g>
        </g> })}
        <Person f={f} who="hero" beats={me} x={100} y={1010} s={0.7} />
      </g>}
      {Sb > 0 && <g opacity={Sb}>
        <Apartment f={f} />
        <circle cx={1500} cy={520} r={160} fill="url(#ab-glow)" opacity={on(f, t.company93, 10)} />
        <g transform="translate(1500 600)"><BarTower x={0} y={0} n={6} w={70} grow={easeOut(span(f, t.company93 - 6, t.company93 + 16))} /></g>
        {[0, 1, 2].map((k) => <Airbed key={k} x={560 + k * 320} y={1040 - (k % 2) * 26} k={1} s={0.62} o={on(f, t.beds93 - 10 + k * 6, 6)} />)}
        <Person f={f} who="roomie" beats={[[0, 'idle', 'smiling'], [t.beds93, 'present', 'smiling'], [t.company93, 'celebrate', 'smiling']]} x={280} y={1010} s={0.82} />
        <Person f={f} who="roomie2" beats={[[0, 'idle', 'smiling'], [t.floor93, 'point', 'smiling'], [t.company93, 'fistPump', 'smiling']]} x={1720} y={1010} s={0.82} flip />
      </g>}
      {Sc > 0 && <g opacity={Sc}>
        {/* # the bus stop from the hook, in warmer light */}
        <rect width={1920} height={FLOOR} fill="#8E9CB8" /><rect width={1920} height={FLOOR} fill="url(#ab-gold-sky)" opacity={0.35} />
        {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={60 + k * 320} y={420 - (k % 2) * 80} width={260} height={FLOOR - 420 + (k % 2) * 80} fill={['#6E7A96', '#7A86A0', '#66728E'][k % 3]} />)}
        <rect x={1180} y={420} width={560} height={26} rx={8} fill="#3A3448" /><rect x={1200} y={446} width={12} height={460} fill="#3A3448" /><rect x={1710} y={446} width={12} height={460} fill="#3A3448" />
        <rect y={FLOOR} width={1920} height={60} fill="url(#ab-walk)" /><rect y={FLOOR + 60} width={1920} height={115} fill="url(#ab-street)" />
        {Array.from({ length: 40 }, (_, k) => { const x = (k * 137 + f * 9) % 1980 - 30, y = ((k * 263 + f * 28) % 900) + 240; return <path key={k} d={`M${x} ${y} l-10 34`} stroke="#E6F0FF" strokeWidth={3} opacity={0.4} /> })}
        <g transform={`translate(${umb.x} ${umb.y}) rotate(${lerp(0, 14, span(f, t.hear94 - 6, t.hear94 + 6))})`}><rect x={-4} y={-250} width={8} height={250} fill="#2E2C38" /><path d={`M-170 -240 Q-85 ${-240 + lerp(-120, 90, easeOut(span(f, t.hear94 - 6, t.hear94 + 6)))} 0 ${-240 + lerp(-120, 90, easeOut(span(f, t.hear94 - 6, t.hear94 + 6))) * 1.25} Q85 ${-240 + lerp(-120, 90, easeOut(span(f, t.hear94 - 6, t.hear94 + 6)))} 170 -240 Q0 -240 -170 -240 Z`} fill={B.coral} /></g>
        <Person f={f} who="hero" beats={rain} x={860} y={1000} s={0.95} />
        <Bulb x={640} y={lerp(420, 880, easeOut(span(f, t.one94, t.one94 + 18)))} s={0.8} lit={on(f, t.make94, 6)} o={on(f, t.make94 - 4, 6)} />
        <g opacity={on(f, t.one94 + 10, 8)}><ellipse cx={640} cy={980} rx={120} ry={34} fill="url(#ab-glow)" /><ellipse cx={640} cy={975} rx={92} ry={30} fill="#FFF6E2" /></g>
      </g>}
      {Sd > 0 && <g opacity={Sd}>
        <rect width={1920} height={1080} fill="url(#ab-dusk)" />
        <circle cx={760} cy={600} r={380} fill="url(#ab-glow)" opacity={0.35} />
        {/* # a phone in a hand, coins drifting out of it — the next video */}
        <g opacity={1 - on(f, t.subscribe96 - 10, 8) * 0.6}>
          <PhoneB x={760} y={620} s={0.9} r={-6}><circle r={80} fill={B.gold} opacity={0.25} /><rect x={-90} y={-200} width={180} height={60} rx={14} fill="#D8D2DC" /><rect x={-90} y={140} width={180} height={60} rx={14} fill="#D8D2DC" /></PhoneB>
          {Array.from({ length: 8 }, (_, k) => <FlyCoin key={k} a={[760, 560]} b={[760 + 320 + (k % 4) * 80, 300 + (k % 3) * 120]} t={((f - t.apple95 + k * 8) % 48) / 48} r={24} lift={60} />)}
        </g>
        <SubButton x={1150} y={760} s={1.05} o={on(f, t.subscribe96 - 12, 8)} press={press} bell={span(f, t.subscribe96 + 6, t.miss96 + 20)} />
        <Person f={f} who="hero" beats={[[0, 'present', 'smiling'], [t.phone95, 'point', 'smiling'], [t.subscribe96, 'point', 'smiling'], [t.miss96, 'thumbsUp', 'smiling']]} x={1720} y={1030} s={0.62} flip />
      </g>}
      <Headline f={f} lines={[[t.how84, 'HOW TO BUILD A BILLION-DOLLAR BUSINESS', B.ink, 84], [t.airbnb93, '3 AIR BEDS → $100B+', B.white, 120], [t.next94, '“SOMEONE SHOULD MAKE THAT”', B.ink, 96], [t.one94, 'THAT’S YOUR STEP ONE', B.ink, 110], [t.apple95, 'NEXT: HOW APPLE MAKES BILLIONS', B.white, 100], [t.subscribe96, 'SUBSCRIBE SO YOU DON’T MISS IT', B.white, 96]]} />
      <BGrain />
    </g>
  )
}
export const AB_END = makePiece('ab-end', 'The answer: you hop up the eight glowing stones on the golden hill, one per step, and a small picture pops up over each (flipped umbrella, air bed, camera, coin jar, house bubble, task card, the loop, a gold bar), the top stone turns gold and the tower rises; the apartment with the three air beds and the gold tower glowing through the window; the rainy bus stop again, your umbrella flips, you smile, your bulb lights and drops onto a glowing stone; a phone with coins drifting out of it (next: Apple) and a subscribe button you point at, pressed with a ringing bell', {
  mood: 'light', Component: EndPiece, beats: Object.values(K),
  sfx: [['s85:one', 'tick', 0.05], ['s86:two', 'tick', 0.05], ['s87:three', 'tick', 0.05], ['s88:four', 'tick', 0.05], ['s89:five', 'tick', 0.05], ['s90:six', 'tick', 0.05], ['s91:seven', 'tick', 0.05], ['s92:eight', 'cash', 0.06], ['s96:subscribe', 'pop', 0.07]] })
