// ============================================================
// STORY SHORT REDO — "Why Microsoft Saved Apple in 1997" (2026-11-24, job 20261124-0605). True-story style.
// New characters: jobs97, gates97, fanA, fanB, shop97, reg97. ~33 shots, a new set every 2–4 s, still camera except
// the opening push and the giant-screen reveal. 2 SFX. Lines: Boston, the boo → Gates on the screen → $150M → looked
// like surrender / kept Apple alive → deep trouble, -$1B → Jobs back, 90 days → fewer Macs, doubts → money helped, not
// it → the promise: Office for Mac, 5 years → would you buy one? → answered → IE default → no votes → why help? →
// regulators, a rival to point to → paid off, $550M, 3.5x → $309M profit → worth trillions → booing the deal that saved it.
// ============================================================
import React from 'react'
import { on, span, easeInOut, lerp } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, camAt, Shot, walking, LightPool, Rays, Grade, Tag, type At } from '../story/kit'
import { getPose } from '../../rig/pose'
import { INK, BB, IN, rnd, Sky, City, AppleLogo, MsLogo, CRT, SoftBox, Plant, Floor, Cal, Stamp, Cash, Hall, Store, People } from './sets'

const SW = 1080, SH = 1920
const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
const P = (x: number, y: number, s = 1.0): At => ({ x, y, scale: s })
const still = (x = 540, y = 960) => ({ x, y, z: 1 })
const sit = (id: string, extra: object = {}) => ({ ...getPose(id), rl: getPose('sit').rl, ll: getPose('sit').ll, ...extra })

// ============================================================ M1 — Boston, the boo, the screen, the check (s1–s4)
const MaOpen: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), steve = c('s1:steve'), ann = c('s1:announcement'), boo = c('s1:boo')
  const s2 = c('s2'), screen = c('s2:screen'), face = c('s2:face'), gates = c('s2:gates')
  const s3 = c('s3'), putting = c('s3:putting'), apple3 = c('s3:apple')
  const s4 = c('s4'), surrender = c('s4:surrender'), it = c('s4:it'), alive = c('s4:alive')
  const shot = cut(f, [[s1, 'expo'], [steve, 'stage'], [ann, 'boo'], [s2, 'screen'], [face, 'gates'], [s3, 'check'], [s4, 'surrender'], [it, 'alive']])
  if (shot === 'expo') {
    // # Boston, August 1997, night: the convention centre with a MACWORLD EXPO banner, crowds and 90s cars outside; camera pushes in
    const cam = camAt(f, [[s1, 540, 1020, 1], [s1 + 4, 540, 960, 1.1]], 54)
    return <Shot cam={cam}>
      <Sky id="m1e" top="#141A3A" bottom="#E8826A" stars={18} />
      <City y={900} c={['#2A2A4A', '#24243E']} lit={0.5} h={1.2} seed={4} />
      <rect x={60} y={480} width={960} height={620} fill="#D8CCB8" /><rect x={40} y={440} width={1000} height={60} fill="#B8AC98" />
      {Array.from({ length: 8 }, (_, k) => <rect key={k} x={90 + k * 120} y={540} width={90} height={300} rx={6} fill="#9ACDE8" opacity={0.85} />)}
      <g transform="translate(540 660)"><rect x={-380} y={-90} width={760} height={180} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><AppleLogo x={-280} y={0} s={0.7} />
        <text x={60} y={-10} textAnchor="middle" fill={INK} style={BB(92, 6)}>MACWORLD EXPO</text><text x={60} y={60} textAnchor="middle" fill="#E03A3E" style={BB(56, 10)}>BOSTON · 1997</text></g>
      {Array.from({ length: 6 }, (_, k) => <rect key={k} x={60 - k * 10} y={1100 + k * 30} width={960 + k * 20} height={30} fill={k % 2 ? '#B8AC98' : '#C8BCA8'} />)}
      <rect x={0} y={1280} width={SW} height={SH - 1280} fill="#4A4A54" />
      <People n={14} x0={20} x1={1060} y={1330} s={0.5} o={0.9} />
      {/* # two boxy 90s cars at the kerb */}
      {[[200, 1600, '#C8352B'], [820, 1620, '#2E6AB8']].map(([cx, cy, cc], k) => <g key={k} transform={`translate(${cx} ${cy})`}><path d="M-170 0 L-160 -70 L-100 -80 L-60 -130 L80 -130 L120 -80 L170 -70 L180 0 Z" fill={cc as string} stroke={INK} strokeWidth={5} />
        <path d="M-50 -120 L-20 -86 L60 -86 L70 -120 Z" fill="#9ACDE8" /><circle cx={-110} cy={0} r={34} fill="#2A2A30" /><circle cx={120} cy={0} r={34} fill="#2A2A30" /></g>)}
      <Cast who="fanA" pose={act(f, [[s1, 'walkA', 'smiling', 'walkB', 14]])} at={P(540, 1700, 0.9)} f={f} />
      <Grade id="m1e-g" tint="#E8826A" tintO={0.12} vig={0.5} />
    </Shot>
  }
  if (shot === 'stage') {
    // # the keynote: Jobs alone on the big stage in front of rows of fans, a spotlight on him
    return <Shot cam={still()}>
      <Hall id="m1s" screen={<g><AppleLogo x={0} y={-30} s={1.6} /><text y={190} textAnchor="middle" fill="#FFFFFF" style={BB(60, 10)}>MACWORLD BOSTON</text></g>} />
      <path d="M720 0 L920 0 L980 940 L660 940 Z" fill="#FFF6D8" opacity={0.08} />
      <LightPool id="m1s-sp" x={820} y={900} rx={200} ry={60} color="#FFF6D8" o={0.6} />
      <Cast who="jobs97" pose={act(f, [[steve, 'present', 'smiling'], [steve + 30, 'explain', 'neutral', 'talk', 22]])} at={P(820, 920, 0.62)} f={f} shadow={false} />
      <Tag f={f} at={steve + 4} x={800} y={1010} text="STEVE JOBS" />
      <Grade id="m1s-g" tint="#3A4A8A" tintO={0.12} vig={0.6} />
    </Shot>
  }
  if (shot === 'boo') {
    // # the fans in the front rows: thumbs down, BOO! bubbles, angry faces
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#141420" />
      <rect x={0} y={0} width={SW} height={700} fill="#1E1A2A" /><LightPool id="m1b-l" x={540} y={300} rx={600} ry={360} color="#BFE4FF" o={0.2} />
      <People n={10} x0={-20} x1={1100} y={900} s={0.6} o={0.9} />
      {[0, 1, 2].map((r) => <rect key={r} x={0} y={1060 + r * 260} width={SW} height={50} fill="#2A2232" />)}
      {(['fanA', 'fanB', 'shop97', 'trB'] as const).map((who, k) => <Cast key={who} who={who} pose={act(f, [[ann, 'lookFar', 'thinking'], [boo - 6 + k * 3, k % 2 ? 'angry' : 'crossNoA', 'angry']])} at={P(140 + k * 270, 1720 - (k % 2) * 60, 0.9)} f={f} flip={k > 1} seed={k + 1} />)}
      {[[230, 980], [520, 900], [810, 960]].map(([bx, by], k) => <g key={k} opacity={on(f, boo - 4 + k * 4, 5)} transform={`translate(${bx} ${by - 20 * span(f, boo + k * 4, boo + 30)})`}><path d="M-110 -50 Q-110 -90 -60 -90 L60 -90 Q110 -90 110 -50 L110 10 Q110 50 60 50 L-10 50 L-40 80 L-40 50 L-60 50 Q-110 50 -110 10 Z" fill="#FFFFFF" stroke={INK} strokeWidth={4} />
        <text y={-6} textAnchor="middle" fill="#C8202E" style={BB(64, 4)}>BOO!</text></g>)}
      <Grade id="m1b-g" tint="#3A4A8A" tintO={0.12} vig={0.6} />
    </Shot>
  }
  if (shot === 'screen') {
    // # behind Jobs the giant screen flickers on: a video call is starting
    return <Shot cam={still()}>
      <Hall id="m1c" screenGlow="#E8F4FF" screen={<g opacity={on(f, screen - 6, 10)}><rect x={-430} y={-260} width={860} height={520} fill="#2A3A5A" />
        {Array.from({ length: 6 }, (_, k) => <rect key={k} x={-430} y={-260 + k * 90} width={860} height={6} fill="#3A4A6A" />)}<text y={20} textAnchor="middle" fill="#9ACDE8" style={BB(70, 12)}>INCOMING · LIVE</text></g>} />
      <Cast who="jobs97" pose={act(f, [[s2, 'point', 'neutral'], [screen, 'present', 'neutral']])} at={P(800, 920, 0.62)} f={f} shadow={false} />
      <Grade id="m1c-g" tint="#3A4A8A" tintO={0.12} vig={0.6} />
    </Shot>
  }
  if (shot === 'gates') {
    // # the reveal: Bill Gates' huge face on the giant screen, Jobs tiny below; camera rises to the screen
    const cam = camAt(f, [[face, 540, 1000, 1], [gates, 540, 700, 1.15]], 40)
    return <Shot cam={cam}>
      <Hall id="m1g" screenGlow="#BFE4FF" screen={<g><defs><clipPath id="m1g-cl"><rect x={-430} y={-260} width={860} height={520} /></clipPath></defs>
        <g clipPath="url(#m1g-cl)"><rect x={-430} y={-260} width={860} height={520} fill="#4A6A8A" /><Cast who="gates97" pose={act(f, [[face, 'talk', 'smiling', 'explain', 24]])} at={{ x: 0, y: 1040, scale: 2.6 }} f={f} shadow={false} /></g>
        <rect x={-430} y={190} width={860} height={70} fill="#000" opacity={0.6} /><text y={238} textAnchor="middle" fill="#FFFFFF" style={BB(50, 8)}>BILL GATES · MICROSOFT</text></g>} />
      <Cast who="jobs97" pose={act(f, [[face, 'lookFar', 'neutral']])} at={P(860, 920, 0.55)} f={f} shadow={false} />
      <Grade id="m1g-g" tint="#3A4A8A" tintO={0.1} vig={0.55} />
    </Shot>
  }
  if (shot === 'check') {
    // # a giant cheque on an easel: PAY TO APPLE COMPUTER $150,000,000 — signed MICROSOFT on "putting"
    const sign = easeInOut(span(f, putting, apple3 + 10))
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#2A3040" /><rect x={0} y={200} width={SW} height={1140} fill="#3A4258" />
      {Array.from({ length: 7 }, (_, k) => <rect key={k} x={k * 160} y={200} width={8} height={1140} fill="#343C52" />)}
      <LightPool id="m1k-l" x={540} y={760} rx={560} ry={460} color="#FFF4D8" o={0.5} />
      <path d="M300 1340 L360 640 M780 1340 L720 640 M540 1340 L540 700" stroke="#8A6A4A" strokeWidth={14} />
      <g transform="translate(540 820) rotate(-3)"><rect x={-460} y={-220} width={920} height={440} rx={14} fill="#F4FAF0" stroke="#2E7A4A" strokeWidth={10} />
        <rect x={-440} y={-200} width={880} height={50} fill="#DFF2E4" /><MsLogo x={-380} y={-130} s={0.6} />
        <text x={-320} y={-110} fill={INK} style={BB(40, 4)}>MICROSOFT CORPORATION</text><text x={380} y={-110} textAnchor="end" fill={INK} style={IN(26, 700)}>Aug 6, 1997</text>
        <text x={-410} y={-20} fill="#6A7280" style={IN(26, 700)}>PAY TO THE ORDER OF</text><text x={-410} y={36} fill={INK} style={BB(66, 4)}>APPLE COMPUTER, INC.</text>
        <rect x={140} y={-60} width={300} height={90} rx={8} fill="#FFFFFF" stroke="#2E7A4A" strokeWidth={4} /><text x={290} y={6} textAnchor="middle" fill={INK} style={BB(56)}>$150,000,000</text>
        <path d="M120 150 H420" stroke={INK} strokeWidth={3} />
        <path d={`M130 140 ${Array.from({ length: 12 }, (_, k) => `L${130 + k * 24 * sign} ${140 - (k % 2 ? 26 : 0) * sign}`).join(' ')}`} stroke="#1E3A8A" strokeWidth={5} fill="none" opacity={sign > 0 ? 1 : 0} /></g>
      <rect x={0} y={1340} width={SW} height={SH - 1340} fill="#4A3A30" />
      <Cast who="jobs97" pose={act(f, [[s3, 'present', 'smiling']])} at={P(180, 1700, 0.95)} f={f} />
      <Cast who="reg97" pose={act(f, [[s3, 'phone', 'neutral'], [apple3, 'nodA', 'smiling']])} at={P(900, 1700, 0.9)} f={f} flip />
      <Grade id="m1k-g" tint="#FFE2B0" tintO={0.08} vig={0.5} />
    </Shot>
  }
  if (shot === 'surrender') {
    // # the next morning: a newsstand, the papers say APPLE SURRENDERS? — a fan reads it, shaking his head
    return <Shot cam={still()}>
      <Sky id="m1r" top="#9ACDE8" bottom="#FFF0D8" />
      <City y={880} c={['#C8B8A8', '#B8A898']} win="#FFFFFF" lit={0} seed={7} h={1.1} />
      <g transform="translate(540 1300)"><rect x={-420} y={-700} width={840} height={700} fill="#2E6A4A" /><rect x={-440} y={-740} width={880} height={60} rx={10} fill="#1E4A34" />
        <text y={-698} textAnchor="middle" fill="#FFFFFF" style={BB(46, 10)}>NEWS · BOSTON</text>
        {[0, 1].map((r) => Array.from({ length: 4 }, (_, k) => <g key={`${r}-${k}`} transform={`translate(${-315 + k * 210} ${-500 + r * 260})`}>
          <rect x={-90} y={-110} width={180} height={220} fill="#FFFDF8" /><path d="M-90 110 H90" stroke="#C8C0B0" strokeWidth={4} /><rect x={-80} y={-100} width={160} height={46} fill={(k + r) % 2 ? '#2A2E36' : '#C8202E'} />
          <text y={-66} textAnchor="middle" fill="#FFFFFF" style={BB(26, 2)}>{(k + r) % 2 ? 'APPLE SURRENDERS?' : 'GATES TO THE RESCUE'}</text>
          <rect x={-80} y={-44} width={160} height={70} fill={['#9ACDE8', '#C8B8A8', '#A8C8A0'][(k + r) % 3]} />{[0, 1, 2].map((l) => <rect key={l} x={-80} y={40 + l * 18} width={150 - l * 30} height={8} rx={4} fill="#C8CED8" />)}</g>))}</g>
      <rect x={0} y={1300} width={SW} height={SH - 1300} fill="#B8B0A0" />
      <Cast who="fanA" pose={act(f, [[s4, 'read', 'worried'], [surrender, 'facepalm', 'worried']])} at={P(300, 1700, 0.95)} f={f} />
      <Cast who="fanB" pose={act(f, [[s4, 'read', 'thinking'], [surrender + 6, 'shrug', 'worried']])} at={P(800, 1700, 0.92)} f={f} flip />
      <Grade id="m1r-g" tint="#FFF0D8" tintO={0.08} vig={0.4} />
    </Shot>
  }
  // # "it was the deal that kept Apple alive": Apple's campus at dawn, lights coming back on window by window, staff cheering
  const lit = span(f, it, alive + 20)
  return <Shot cam={still()}>
    <Sky id="m1a" top="#6A7AC8" bottom="#FFC88A" />
    <circle cx={840} cy={800} r={120} fill="#FFE07A" opacity={0.85} />
    <rect x={120} y={560} width={840} height={760} fill="#E8E0D0" stroke="#B8AE98" strokeWidth={6} />
    {Array.from({ length: 5 * 6 }, (_, k) => { const col = k % 6, row = Math.floor(k / 6), l = rnd(k + 3) < lit
      return <rect key={k} x={160 + col * 135} y={600 + row * 120} width={100} height={80} rx={4} fill={l ? '#FFE6A0' : '#7A8A9A'} /> })}
    <g transform="translate(540 520)"><rect x={-250} y={-60} width={500} height={110} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><AppleLogo x={-170} y={-6} s={0.5} /><text x={50} y={20} textAnchor="middle" fill={INK} style={BB(64, 6)}>1 INFINITE LOOP</text></g>
    <rect x={0} y={1320} width={SW} height={SH - 1320} fill="#9AB87A" /><path d="M300 1920 L460 1320 L620 1320 L780 1920 Z" fill="#C8C0B0" />
    {[90, 990].map((tx) => <g key={tx}><rect x={tx - 12} y={1200} width={24} height={140} fill="#5A3E2A" /><circle cx={tx} cy={1160} r={100} fill="#4FA86A" /></g>)}
    {(['fanB', 'shop97', 'fanA'] as const).map((who, k) => <Cast key={who} who={who} pose={act(f, [[it, 'idle', 'smiling'], [alive - 4 + k * 3, 'celebrate', 'smiling']])} at={P(240 + k * 300, 1720, 0.88)} f={f} flip={k === 2} seed={k + 4} />)}
    <Grade id="m1a-g" tint="#FFC88A" tintO={0.12} vig={0.42} />
  </Shot>
}

// ============================================================ M2 — deep trouble, -$1B, Jobs back, 90 days, doubts, the cash (s5–s8)
const MaTrouble: React.FC<PieceProps> = ({ f, c }) => {
  const s5 = c('s5'), trouble = c('s5:trouble'), in5 = c('s5:in'), lost = c('s5:lost'), billion = c('s5:billion')
  const s6 = c('s6'), back = c('s6:back'), and6 = c('s6:and'), d90 = c('s6:90'), money6 = c('s6:money')
  const s7 = c('s7'), macs = c('s7:macs'), and7 = c('s7:and'), around = c('s7:around')
  const s8 = c('s8'), helped = c('s8:helped'), saved = c('s8:saved')
  const shot = cut(f, [[s5, 'empty'], [in5, 'loss'], [s6, 'return'], [and6, 'days'], [s7, 'fewer'], [and7, 'doomed'], [s8, 'vault']])
  if (shot === 'empty') {
    // # an Apple shelf in the store: dusty Macs, a SALE sign, nobody buying
    return <Shot cam={still()}>
      <Store id="m2e" macs={1} />
      <g transform="translate(540 380)"><rect x={-220} y={-56} width={440} height={112} rx={12} fill="#C8202E" /><text y={22} textAnchor="middle" fill="#FFFFFF" style={BB(70, 6)}>MACS · 40% OFF</text></g>
      {Array.from({ length: 16 }, (_, k) => <circle key={k} cx={rnd(k + 60) * 1000 + 40} cy={600 + rnd(k + 90) * 500} r={3} fill="#FFFFFF" opacity={0.5} />)}
      <Cast who="shop97" pose={act(f, [[s5, 'lookFar', 'thinking'], [trouble, 'shrug', 'worried']])} at={P(820, 1700, 0.95)} f={f} flip />
      <Grade id="m2e-g" tint="#FFFFFF" tintO={0.05} vig={0.45} />
    </Shot>
  }
  if (shot === 'loss') {
    // # Apple's 1997 annual numbers on a boardroom projector: a bar plunging below zero, -$1 BILLION
    const t = easeInOut(span(f, lost - 4, billion + 14))
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#2A2228" /><rect x={0} y={160} width={SW} height={1100} fill="#3A2E34" />
      {Array.from({ length: 8 }, (_, k) => <rect key={k} x={k * 140} y={160} width={100} height={1100} rx={6} fill="#44363C" />)}
      <rect x={100} y={260} width={880} height={620} rx={10} fill="#F4F2EC" />
      <text x={540} y={340} textAnchor="middle" fill={INK} style={BB(54, 8)}>APPLE · NET INCOME</text>
      <path d="M160 560 H920" stroke="#8A929E" strokeWidth={4} />
      {[['1995', 0.3], ['1996', -0.25], ['1997', -1]].map(([y, v], k) => { const val = (v as number) * (k === 2 ? t : 1), h = val * 260
        return <g key={y as string}><rect x={230 + k * 230} y={h < 0 ? 560 : 560 - h} width={150} height={Math.abs(h)} fill={val < 0 ? '#D9473A' : '#2E9A5A'} />
          <text x={305 + k * 230} y={860} textAnchor="middle" fill={INK} style={BB(40, 4)}>{y as string}</text></g> })}
      <g opacity={on(f, billion - 2, 8)} transform="translate(770 470) rotate(-6)"><rect x={-180} y={-46} width={360} height={92} rx={12} fill="#D9473A" /><text y={22} textAnchor="middle" fill="#FFFFFF" style={BB(64, 2)}>−$1 BILLION</text></g>
      <rect x={0} y={1260} width={SW} height={SH - 1260} fill="#2A1E1A" />
      <path d="M60 1280 L1020 1280 L1060 1360 L20 1360 Z" fill="#5A3A24" /><rect x={20} y={1360} width={1040} height={560} fill="#3A2416" />
      {(['reg97', 'fanB', 'trA'] as const).map((who, k) => <Cast key={who} who={who} pose={act(f, [[in5, 'think', 'worried'], [billion + k * 3, k === 1 ? 'facepalm' : 'despair', 'worried']])} at={P(220 + k * 320, 1300, 0.7)} f={f} flip={k === 2} seed={k + 2} shadow={false} />)}
      <Grade id="m2l-g" tint="#FFB86B" tintO={0.08} vig={0.6} />
    </Shot>
  }
  if (shot === 'return') {
    // # Jobs walks back into the Apple campus past the INFINITE LOOP sign, staff turning to look
    const w = walking(f, s6, s6 + 80, 940, 520, 'neutral')
    return <Shot cam={still()}>
      <Sky id="m2r" top="#8CCEF2" bottom="#FFF0D8" />
      <rect x={0} y={560} width={SW} height={760} fill="#E8E0D0" />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={40 + k * 175} y={620} width={130} height={600} fill="#9ACDE8" opacity={0.7} />)}
      <g transform="translate(300 980)"><rect x={-180} y={-120} width={360} height={120} rx={10} fill="#5A5A62" /><AppleLogo x={-120} y={-60} s={0.4} /><text x={40} y={-46} textAnchor="middle" fill="#FFFFFF" style={BB(44, 6)}>INFINITE LOOP</text></g>
      <rect x={0} y={1320} width={SW} height={SH - 1320} fill="#C8C0B0" />{Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${k * 220 - 60} ${SH} L${360 + k * 70} 1320`} stroke="#B8B0A0" strokeWidth={4} />)}
      <Plant x={80} y={1320} s={1.0} /><Plant x={1000} y={1320} s={0.9} />
      <Cast who="fanB" pose={act(f, [[s6, 'phone', 'neutral'], [back, 'shock', 'shocked']])} at={P(160, 1650, 0.85)} f={f} />
      <Cast who="jobs97" pose={w.pose ?? act(f, [[s6, 'confident', 'neutral']])} at={P(w.x, 1720, 1.0)} f={f} flip={w.flip} />
      <Tag f={f} at={s6 + 6} x={800} y={1010} text="JOBS IS BACK" />
      <Grade id="m2r-g" tint="#FFF0D8" tintO={0.08} vig={0.4} />
    </Shot>
  }
  if (shot === 'days') {
    // # "90 days from running out of money": a countdown calendar on the wall beside an almost-empty cash drawer
    const left = Math.max(0, 90 - Math.floor(span(f, d90, money6 + 10) * 6))
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#E8DCC8" /><rect x={0} y={1340} width={SW} height={SH - 1340} fill="#8A6A4A" />
      {Array.from({ length: 12 }, (_, k) => <rect key={k} x={k * 90} y={0} width={45} height={1340} fill="#ECE2D0" />)}
      <Cal x={330} y={700} s={1.2} top="DAYS LEFT" big={`${left}`} />
      <g transform="translate(770 1000)"><rect x={-200} y={-300} width={400} height={360} rx={14} fill="#6A6A72" stroke="#3A3A42" strokeWidth={8} /><rect x={-170} y={-270} width={340} height={300} rx={8} fill="#2A2A30" />
        <rect x={-190} y={-40} width={380} height={130} fill="#8A8A92" stroke="#3A3A42" strokeWidth={6} transform={`translate(0 ${30 * on(f, d90, 10)})`} />
        <Cash x={-80} y={-50} n={1} w={120} /></g>
      <Cast who="jobs97" pose={act(f, [[and6, 'think', 'worried'], [money6, 'scratchHead', 'worried']])} at={P(780, 1720, 0.9)} f={f} flip />
      <Grade id="m2d-g" tint="#FFE2B0" tintO={0.08} vig={0.45} />
    </Shot>
  }
  if (shot === 'fewer') {
    // # the store again: shoppers walk past the lonely Mac to the PC aisle
    return <Shot cam={still()}>
      <Store id="m2f" />
      {(['shop97', 'fanA', 'trA'] as const).map((who, k) => { const w = walking(f, s7 + k * 6, s7 + 70 + k * 6, 160 + k * 90, 760 + k * 100, 'neutral')
        return <Cast key={who} who={who} pose={w.pose ?? act(f, [[s7, 'idle', 'neutral']])} at={P(w.x, 1680 + k * 20, 0.85)} f={f} flip={w.flip} seed={k + 3} /> })}
      <Tag f={f} at={macs - 2} x={200} y={480} text="MAC · NO TAKERS" />
      <Grade id="m2f-g" tint="#FFFFFF" tintO={0.05} vig={0.42} />
    </Shot>
  }
  if (shot === 'doomed') {
    // # a kitchen TV + magazine covers: IS APPLE DOOMED? — a couple at breakfast watching
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#F2E2C8" />{Array.from({ length: 10 }, (_, k) => <rect key={k} x={k * 110} y={0} width={55} height={1300} fill="#F6E8D2" />)}
      <g transform="translate(540 560)"><rect x={-300} y={-220} width={600} height={440} rx={30} fill="#3A3A42" /><rect x={-260} y={-190} width={520} height={360} rx={20} fill="#1E2A3A" />
        <rect x={-260} y={110} width={520} height={60} fill="#C8202E" /><text y={152} textAnchor="middle" fill="#FFFFFF" style={BB(42, 6)}>IS APPLE DOOMED?</text><AppleLogo x={0} y={-50} s={1.2} mono="#5A6A7A" />
        <rect x={-60} y={220} width={120} height={60} fill="#2A2A30" /></g>
      {[[160, 980, -6], [920, 1000, 6]].map(([mx, my, r], k) => <g key={k} transform={`translate(${mx} ${my}) rotate(${r})`}><rect x={-110} y={-150} width={220} height={300} fill="#FFFDF8" stroke={INK} strokeWidth={3} />
        <rect x={-110} y={-150} width={220} height={60} fill={k ? '#2E6AB8' : '#E8A23A'} /><text y={-108} textAnchor="middle" fill="#FFFFFF" style={BB(34, 4)}>{k ? 'WIRED' : 'TIME'}</text>
        <text y={30} textAnchor="middle" fill={INK} style={BB(40, 2)}>{k ? 'PRAY' : 'DOOMED?'}</text></g>)}
      <rect x={0} y={1300} width={SW} height={SH - 1300} fill="#B8935E" />
      <path d="M100 1300 L980 1300 L1020 1360 L60 1360 Z" fill="#8A5A34" />
      {[330, 760].map((cx) => <g key={cx}><rect x={cx - 100} y={960} width={200} height={300} rx={30} fill="#A86A3A" /><rect x={cx - 86} y={974} width={172} height={270} rx={24} fill="#C07A44" /></g>)}
      <Cast who="fanB" pose={act(f, [[and7, sit('read'), 'thinking'], [around, sit('think'), 'worried']])} at={{ x: 330, y: 1300, scale: 0.85 }} f={f} />
      <Cast who="fanA" pose={act(f, [[and7, sit('idle'), 'neutral'], [around + 4, sit('shrug'), 'worried']])} at={{ x: 760, y: 1300, scale: 0.85 }} f={f} flip />
      <rect x={60} y={1360} width={960} height={560} fill="#6A4224" />
      <Grade id="m2t-g" tint="#FFE2B0" tintO={0.08} vig={0.42} />
    </Shot>
  }
  // # Apple's vault: about a billion dollars of cash already on the shelves; the $150M cheque is a small part next to it
  return <Shot cam={still()}>
    <rect width={SW} height={SH} fill="#2A2E36" />
    <g transform="translate(540 760)"><circle r={520} fill="#5A5E66" /><circle r={480} fill="#8A929E" /><circle r={420} fill="#3A3E46" /></g>
    <LightPool id="m2v-in" x={540} y={760} rx={420} ry={420} color="#FFE6A0" o={0.5} />
    {[0, 1, 2].map((r) => <g key={r}><rect x={240} y={600 + r * 170} width={600} height={16} fill="#B8C0CA" />
      {Array.from({ length: 5 }, (_, k) => <Cash key={k} x={300 + k * 120} y={600 + r * 170} n={4} w={100} />)}</g>)}
    <g transform="translate(540 1110)"><rect x={-150} y={-36} width={300} height={72} rx={10} fill="#2E9A5A" /><text y={24} textAnchor="middle" fill="#FFFFFF" style={BB(52, 4)}>~$1B CASH</text></g>
    <rect x={0} y={1320} width={SW} height={SH - 1320} fill="#E8DCC8" />
    <g opacity={on(f, helped - 6, 8)} transform="translate(840 1460) rotate(6)"><rect x={-150} y={-60} width={300} height={120} rx={8} fill="#F4FAF0" stroke="#2E7A4A" strokeWidth={5} /><text y={18} textAnchor="middle" fill={INK} style={BB(46)}>$150,000,000</text></g>
    <Cast who="jobs97" pose={act(f, [[s8, 'point', 'neutral'], [saved, 'shrug', 'thinking']])} at={P(240, 1720, 0.95)} f={f} />
    <Grade id="m2v-g" tint="#FFE6A0" tintO={0.08} vig={0.55} />
  </Shot>
}

// ============================================================ M3 — the promise: Office for Mac, 5 years; would you buy? (s9–s11)
const MaPromise: React.FC<PieceProps> = ({ f, c }) => {
  const s9 = c('s9'), promise = c('s9:promise'), ms9 = c('s9:microsoft'), word = c('s9:word'), excel = c('s9:excel'), at9 = c('s9:at'), five = c('s9:five')
  const s10 = c('s10'), y1997 = c('s10:1997'), would = c('s10:would'), lose = c('s10:lose')
  const s11 = c('s11'), answered = c('s11:answered')
  const shot = cut(f, [[s9, 'hands'], [ms9, 'office'], [at9, 'five'], [s10, 'shop'], [would, 'thought'], [s11, 'buy']])
  if (shot === 'hands') {
    // # the real prize: two hands shake over a signed paper titled PROMISE (Jobs' black sleeve, Gates' green sweater)
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#3A2E28" /><LightPool id="m3h-l" x={540} y={960} rx={560} ry={560} color="#FFE6B0" o={0.55} />
      <rect x={0} y={1100} width={SW} height={SH - 1100} fill="#5A3A24" />
      <g transform="translate(540 1400) rotate(-4)"><rect x={-300} y={-220} width={600} height={440} rx={8} fill="#FFFDF8" />
        <text y={-140} textAnchor="middle" fill={INK} style={BB(70, 10)}>THE PROMISE</text>
        {Array.from({ length: 6 }, (_, k) => <rect key={k} x={-240} y={-90 + k * 40} width={480 - (k % 3) * 60} height={12} rx={6} fill="#C8CED8" />)}
        <g opacity={on(f, promise - 2, 8)}><rect x={-240} y={150} width={480} height={50} rx={8} fill="#FFE07A" /><text y={186} textAnchor="middle" fill={INK} style={IN(26, 800)}>Office for Mac · 5 years</text></g></g>
      <g transform="translate(540 820)">
        <path d="M-520 80 L-120 0 L-100 60 L-500 160 Z" fill="#1E1E24" /><path d="M520 80 L120 0 L100 60 L500 160 Z" fill="#4E7E4E" />
        <ellipse cx={-70} cy={30} rx={110} ry={70} fill="#E6B894" /><ellipse cx={70} cy={30} rx={110} ry={70} fill="#F2CCAA" />
        <path d="M-40 -10 Q0 -30 40 -10 M-30 30 Q0 20 30 30" stroke="#C89470" strokeWidth={5} fill="none" /></g>
      <Grade id="m3h-g" tint="#FFE6B0" tintO={0.08} vig={0.6} />
    </Shot>
  }
  if (shot === 'office') {
    // # a Mac on a desk running the Office apps: big W and X icons pop on "Word" and "Excel"; boxes of OFFICE 98 on the shelf
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#E8E4DA" /><rect x={0} y={1300} width={SW} height={SH - 1300} fill="#8A6A4A" />
      {Array.from({ length: 11 }, (_, k) => <rect key={k} x={k * 100} y={0} width={4} height={1300} fill="#DCD6CA" />)}
      <rect x={60} y={300} width={960} height={20} fill="#9A7A5A" />
      {[['#2E5AA8', 'W', 'WORD'], ['#2E7A4A', 'X', 'EXCEL'], ['#C8502E', 'P', 'POWERPOINT'], ['#2E5AA8', 'W', 'OFFICE 98']].map(([cc, ic, lb], k) => <SoftBox key={k} x={180 + k * 240} y={190} s={0.8} c={cc} label={lb} icon={ic} />)}
      <CRT x={540} y={1240} s={1.6} glow="#FFE6A0" screen={<g><rect x={-120} y={-90} width={240} height={180} fill="#E8EEF4" /><rect x={-120} y={-90} width={240} height={18} fill="#C8D0D8" />
        <g opacity={on(f, word - 4, 6)} transform={`translate(-55 10) scale(${0.6 + 0.4 * on(f, word - 4, 8)})`}><rect x={-38} y={-38} width={76} height={76} rx={10} fill="#2E5AA8" /><text y={22} textAnchor="middle" fill="#FFFFFF" style={BB(60)}>W</text></g>
        <g opacity={on(f, excel - 4, 6)} transform={`translate(55 10) scale(${0.6 + 0.4 * on(f, excel - 4, 8)})`}><rect x={-38} y={-38} width={76} height={76} rx={10} fill="#2E7A4A" /><text y={22} textAnchor="middle" fill="#FFFFFF" style={BB(60)}>X</text></g></g>} />
      <Cast who="gates97" pose={act(f, [[ms9, 'present', 'smiling']])} at={P(170, 1720, 0.9)} f={f} />
      <Plant x={960} y={1300} s={0.9} />
      <Grade id="m3o-g" tint="#FFFFFF" tintO={0.05} vig={0.42} />
    </Shot>
  }
  if (shot === 'five') {
    // # five years: calendar pages 1997 → 2002 pinned in a row, each one ticked on
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#F2E6D4" />{Array.from({ length: 11 }, (_, k) => <rect key={k} x={k * 100} y={0} width={4} height={1340} fill="#E6D8C2" />)}
      <rect x={0} y={1340} width={SW} height={SH - 1340} fill="#B88A5A" />
      {['1997', '1998', '1999', '2000', '2001', '2002'].map((y, k) => <g key={y} opacity={on(f, at9 - 4 + k * 4, 6)}><Cal x={180 + (k % 3) * 360} y={560 + Math.floor(k / 3) * 420} s={0.7} top="YEAR" big={y} c={k === 0 ? '#2E5AA8' : '#2E7A4A'} r={(k % 3) - 1} /></g>)}
      <g opacity={on(f, five, 8)} transform="translate(540 1230)"><rect x={-280} y={-50} width={560} height={100} rx={14} fill="#2E5AA8" /><text y={22} textAnchor="middle" fill="#FFFFFF" style={BB(64, 6)}>5 YEARS MINIMUM</text></g>
      <Cast who="gates97" pose={act(f, [[at9, 'countA', 'smiling', 'countB', 12]])} at={P(880, 1740, 0.9)} f={f} flip />
      <Grade id="m3f-g" tint="#FFE2B0" tintO={0.08} vig={0.4} />
    </Shot>
  }
  if (shot === 'shop') {
    // # a shopper in the 1997 store weighs a Mac against a PC, a salesman beside the counter
    return <Shot cam={still()}>
      <Store id="m3s" />
      <Cast who="shop97" pose={act(f, [[s10, 'think', 'thinking'], [y1997, 'measure', 'thinking']])} at={P(540, 1720, 1.0)} f={f} />
      <Cast who="trB" pose={act(f, [[s10, 'present', 'smiling']])} at={P(880, 1700, 0.9)} f={f} flip />
      <Grade id="m3s-g" tint="#FFFFFF" tintO={0.05} vig={0.42} />
    </Shot>
  }
  if (shot === 'thought') {
    // # his worry: a thought bubble of a Mac whose Word and Excel icons get crossed out
    return <Shot cam={still()}>
      <Store id="m3t" />
      <g transform="translate(560 640)"><ellipse rx={420} ry={300} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
        {[[-260, 360, 30], [-200, 300, 20]].map(([bx, by, br], k) => <circle key={k} cx={bx} cy={by} r={br} fill="#FFFFFF" stroke={INK} strokeWidth={5} />)}
        <CRT x={0} y={200} s={0.9} glow="" screen={<g><rect x={-120} y={-90} width={240} height={180} fill="#E8EEF4" />
          <rect x={-93} y={-28} width={76} height={76} rx={10} fill="#2E5AA8" /><text x={-55} y={32} textAnchor="middle" fill="#FFFFFF" style={BB(60)}>W</text>
          <rect x={17} y={-28} width={76} height={76} rx={10} fill="#2E7A4A" /><text x={55} y={32} textAnchor="middle" fill="#FFFFFF" style={BB(60)}>X</text>
          <g opacity={on(f, lose - 2, 6)}><path d="M-110 -70 L110 80 M110 -70 L-110 80" stroke="#C8202E" strokeWidth={16} /></g></g>} />
        <text y={-200} textAnchor="middle" fill="#C8202E" style={BB(54, 4)} opacity={on(f, lose, 6)}>NEXT YEAR?</text></g>
      <Cast who="shop97" pose={act(f, [[would, 'scratchHead', 'worried']])} at={P(300, 1720, 1.0)} f={f} />
      <Grade id="m3t-g" tint="#FFFFFF" tintO={0.05} vig={0.45} />
    </Shot>
  }
  // # the promise answered it: he buys the Mac at the counter, happy, the box in his arms
  return <Shot cam={still()}>
    <Store id="m3b" />
    <path d="M100 1300 L700 1300 L720 1340 L80 1340 Z" fill="#8A5A34" /><rect x={80} y={1340} width={640} height={300} fill="#6A4224" />
    <g transform="translate(300 1300)"><rect x={-90} y={-130} width={180} height={130} rx={8} fill="#3A3A42" /><rect x={-76} y={-116} width={152} height={70} fill="#2E9A5A" /><text y={-70} textAnchor="middle" fill="#FFFFFF" style={BB(40)}>SOLD</text></g>
    <Cast who="trB" pose={act(f, [[s11, 'handshake', 'smiling']])} at={P(180, 1320, 0.8)} f={f} shadow={false} />
    <Cast who="shop97" pose={act(f, [[s11, 'carry', 'smiling'], [answered, 'carry', 'smiling']])} at={P(800, 1720, 1.0)} f={f} flip />
    <g transform="translate(800 1450)"><path d="M-90 -80 L90 -80 L90 60 L-90 60 Z" fill="#F4F0E6" stroke={INK} strokeWidth={4} /><AppleLogo x={0} y={-10} s={0.45} /></g>
    <Grade id="m3b-g" tint="#FFFFFF" tintO={0.05} vig={0.42} />
  </Shot>
}

// ============================================================ M4 — IE, no votes, why help, regulators (s12–s15)
const MaDeal: React.FC<PieceProps> = ({ f, c }) => {
  const s12 = c('s12'), internet = c('s12:internet'), browser = c('s12:browser')
  const s13 = c('s13'), votes = c('s13:votes'), so13 = c('s13:so'), run = c('s13:run')
  const s14 = c('s14'), enemy = c('s14:enemy')
  const s15 = c('s15'), regulators = c('s15:regulators'), and15 = c('s15:and'), rival = c('s15:rival'), point = c('s15:point')
  const shot = cut(f, [[s12, 'ie'], [s13, 'novote'], [so13, 'board'], [s14, 'redmond'], [s15, 'regulators'], [and15, 'pointto']])
  if (shot === 'ie') {
    // # a Mac at home boots a browser with a big blue "e" — the default browser
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#E8DCC8" /><rect x={60} y={200} width={420} height={500} rx={8} fill="#FFFFFF" /><rect x={80} y={220} width={380} height={460} fill="#9AD6F2" />
      <Rays id="m4i-r" x={80} y={220} angle={-24} len={1300} color="#FFF4D8" o={0.14} />
      <rect x={0} y={1320} width={SW} height={SH - 1320} fill="#8A6A4A" /><path d="M60 1300 L1020 1300 L1060 1360 L20 1360 Z" fill="#6A4224" />
      <CRT x={600} y={1300} s={1.7} glow="#BFE4FF" screen={<g><rect x={-120} y={-90} width={240} height={180} fill="#FFFFFF" /><rect x={-120} y={-90} width={240} height={26} fill="#C8D4E0" />
        <rect x={-110} y={-84} width={150} height={14} rx={6} fill="#FFFFFF" /><g opacity={on(f, internet - 4, 8)} transform={`translate(0 20) scale(${0.6 + 0.4 * on(f, internet - 4, 10)})`}><circle r={44} fill="#1E6AC8" /><text y={26} textAnchor="middle" fill="#FFFFFF" style={IN(70, 900)}>e</text>
          <ellipse rx={64} ry={20} fill="none" stroke="#F2B83A" strokeWidth={7} transform="rotate(-20)" /></g></g>} />
      <g opacity={on(f, browser - 2, 8)} transform="translate(860 640) rotate(6)"><rect x={-150} y={-40} width={300} height={80} rx={12} fill="#1E6AC8" /><text y={22} textAnchor="middle" fill="#FFFFFF" style={BB(48, 4)}>DEFAULT BROWSER</text></g>
      <Cast who="fanB" pose={act(f, [[s12, sit('typeSit'), 'neutral'], [browser, sit('shrug'), 'thinking']])} at={{ x: 220, y: 1380, scale: 0.9 }} f={f} />
      <Grade id="m4i-g" tint="#FFE2B0" tintO={0.06} vig={0.42} />
    </Shot>
  }
  if (shot === 'novote') {
    // # Microsoft's share certificate: NON-VOTING — a VOTE card with a red cross
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#2A3040" /><LightPool id="m4n-l" x={540} y={900} rx={560} ry={560} color="#FFF4D8" o={0.5} />
      <rect x={0} y={1340} width={SW} height={SH - 1340} fill="#3A2A20" />
      <g transform="translate(470 900) rotate(-5)"><rect x={-360} y={-240} width={720} height={480} rx={14} fill="#F2E6C8" stroke="#8A6A3A" strokeWidth={10} />
        <rect x={-330} y={-210} width={660} height={420} fill="none" stroke="#B89A6A" strokeWidth={4} strokeDasharray="10 8" />
        <AppleLogo x={-240} y={-100} s={0.8} /><text x={60} y={-110} textAnchor="middle" fill="#6A4A1A" style={BB(58, 6)}>APPLE COMPUTER</text>
        <text x={60} y={-40} textAnchor="middle" fill="#6A4A1A" style={BB(40, 6)}>SHARES · HELD BY MICROSOFT</text>
        <g opacity={on(f, votes - 4, 6)} transform="rotate(-8)"><rect x={-200} y={40} width={400} height={110} rx={12} fill="none" stroke="#C8202E" strokeWidth={10} /><text y={118} textAnchor="middle" fill="#C8202E" style={BB(74, 6)}>NON-VOTING</text></g></g>
      <g opacity={on(f, votes, 8)} transform="translate(880 1180) rotate(10)"><rect x={-80} y={-100} width={160} height={200} rx={10} fill="#FFFFFF" stroke="#3A6AB8" strokeWidth={6} /><rect x={-80} y={-100} width={160} height={44} rx={10} fill="#3A6AB8" />
        <text y={-66} textAnchor="middle" fill="#FFFFFF" style={BB(34, 4)}>VOTE</text><path d="M-60 -20 L60 80 M60 -20 L-60 80" stroke="#C8202E" strokeWidth={12} /></g>
      <Grade id="m4n-g" tint="#FFE2B0" tintO={0.08} vig={0.55} />
    </Shot>
  }
  if (shot === 'board') {
    // # Apple's boardroom with Jobs at the head; outside the glass door, a Microsoft rep can only watch
    return <Shot cam={still()}>
      <rect width={SW} height={1340} fill="#E8E4DA" />{Array.from({ length: 11 }, (_, k) => <rect key={k} x={k * 100} y={0} width={4} height={1340} fill="#DCD6CA" />)}
      <rect x={60} y={260} width={600} height={360} rx={8} fill="#FFFFFF" /><rect x={76} y={276} width={568} height={328} fill="#9ACDE8" /><City y={604} c={['#C8D8E8', '#B8CADC']} win="#FFFFFF" lit={0} seed={6} h={0.6} />
      <rect x={0} y={1340} width={SW} height={SH - 1340} fill="#6A5A4A" />
      {(['fanB', 'jobs97', 'shop97'] as const).map((who, k) => <Cast key={who} who={who} pose={act(f, [[so13, k === 1 ? 'explain' : 'nodA', 'neutral']])} at={P(150 + k * 220, 1500, 0.82)} f={f} seed={k + 1} />)}
      <path d="M40 1420 L700 1420 L740 1490 L0 1490 Z" fill="#8A5A34" /><rect x={0} y={1490} width={740} height={430} fill="#6A4224" />
      {/* # the glass door and the Microsoft rep outside */}
      <rect x={760} y={420} width={300} height={1100} fill="#BFD8E8" opacity={0.45} stroke="#8A929E" strokeWidth={12} />
      <rect x={780} y={600} width={260} height={60} rx={6} fill="#FFFFFF" /><text x={910} y={642} textAnchor="middle" fill={INK} style={BB(36, 4)}>APPLE BOARD</text>
      <Cast who="reg97" pose={act(f, [[so13, 'armsCrossed', 'neutral'], [run, 'shrug', 'neutral']])} at={P(910, 1700, 0.82)} f={f} flip o={0.85} />
      <g transform="translate(910 1040)"><MsLogo x={0} y={0} s={0.5} /></g>
      <Grade id="m4b-g" tint="#FFFFFF" tintO={0.05} vig={0.45} />
    </Shot>
  }
  if (shot === 'redmond') {
    // # Gates alone in his Redmond office on a rainy evening, thinking — why help the enemy?
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#2A2E38" />
      <rect x={60} y={180} width={960} height={720} rx={8} fill="#1A2236" /><City y={900} c={['#2A3448', '#24304A']} lit={0.4} seed={9} h={1.5} />
      {Array.from({ length: 60 }, (_, k) => <path key={k} d={`M${80 + rnd(k) * 920} ${200 + rnd(k + 70) * 680} l-6 30`} stroke="#9AB0D0" strokeWidth={2} opacity={0.4} />)}
      <rect x={60} y={180} width={960} height={720} rx={8} fill="none" stroke="#3A4258" strokeWidth={16} /><path d="M540 180 V900" stroke="#3A4258" strokeWidth={12} />
      <rect x={0} y={1280} width={SW} height={SH - 1280} fill="#3A2A20" />
      <g transform="translate(860 1280)"><rect x={-10} y={-260} width={20} height={260} fill="#2A2A30" /><path d="M-70 -310 L70 -310 L50 -240 L-50 -240 Z" fill="#F4E0B0" /><LightPool id="m4r-lamp" x={-200} y={60} rx={460} ry={300} color="#FFD8A0" o={0.55} /></g>
      <Cast who="gates97" pose={act(f, [[s14, sit('think'), 'thinking'], [enemy, sit('scratchHead'), 'thinking']])} at={{ x: 460, y: 1350, scale: 0.95 }} f={f} />
      <path d="M100 1300 L960 1300 L1000 1370 L60 1370 Z" fill="#6A4224" /><rect x={60} y={1370} width={940} height={550} fill="#4A2E18" />
      <g transform="translate(220 1290)"><CRT x={0} y={0} s={0.5} glow="" screen={<MsLogo x={0} y={0} s={0.7} />} /></g>
      <Tag f={f} at={s14 + 4} x={460} y={900} text="REDMOND · 1997" />
      <Grade id="m4r-g" tint="#3A4A7A" tintO={0.12} vig={0.6} />
    </Shot>
  }
  if (shot === 'regulators') {
    // # a Washington hearing room: regulators at the dais study a thick MICROSOFT antitrust file
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#3A4A6A" />{Array.from({ length: 9 }, (_, k) => <rect key={k} x={k * 125 - 10} y={160} width={90} height={760} rx={6} fill="#445678" />)}
      <rect x={340} y={200} width={400} height={260} rx={10} fill="#C8A04A" /><circle cx={540} cy={330} r={100} fill="#2A3A5A" stroke="#E8C870" strokeWidth={10} /><text x={540} y={346} textAnchor="middle" fill="#E8C870" style={BB(40, 4)}>JUSTICE</text>
      <path d="M0 900 Q540 780 1080 900 L1080 1060 Q540 940 0 1060 Z" fill="#6A4224" />
      {(['reg97', 'trA', 'nwB'] as const).map((who, k) => <Cast key={who} who={who} pose={act(f, [[s15, 'read', 'neutral'], [regulators + k * 4, 'point', 'neutral']])} at={P(250 + k * 290, 960 - Math.sin(((k + 1) / 4) * Math.PI) * 60, 0.62)} f={f} shadow={false} seed={k + 2} />)}
      <path d="M0 1000 Q540 880 1080 1000 L1080 1110 Q540 990 0 1110 Z" fill="#4A2E18" />
      <rect x={0} y={1110} width={SW} height={SH - 1110} fill="#7A3A3A" />
      <g transform="translate(540 1420) rotate(-3)"><rect x={-280} y={-170} width={560} height={340} rx={10} fill="#C8A46A" /><rect x={-250} y={-140} width={500} height={280} fill="#FFFDF6" />
        <text y={-70} textAnchor="middle" fill={INK} style={BB(58, 6)}>MICROSOFT</text><text y={0} textAnchor="middle" fill="#C8202E" style={BB(52, 8)}>ANTITRUST</text>
        {[0, 1].map((k) => <rect key={k} x={-200} y={40 + k * 34} width={400 - k * 80} height={12} rx={6} fill="#C8CED8" />)}</g>
      <Grade id="m4g-g" tint="#8AB8FF" tintO={0.08} vig={0.5} />
    </Shot>
  }
  // # "a real rival to point to": Gates at the witness table points to a chart — MICROSOFT vs a still-alive APPLE
  return <Shot cam={still()}>
    <rect width={SW} height={SH} fill="#3A4A6A" />{Array.from({ length: 9 }, (_, k) => <rect key={k} x={k * 125 - 10} y={160} width={90} height={760} rx={6} fill="#445678" />)}
    <g transform="translate(700 620)"><rect x={-300} y={-300} width={600} height={560} rx={10} fill="#FFFDF6" stroke={INK} strokeWidth={6} />
      <text y={-230} textAnchor="middle" fill={INK} style={BB(50, 6)}>PC MAKERS' RIVALS</text>
      <rect x={-200} y={-140} width={160} height={360} fill="#00A4EF" /><MsLogo x={-120} y={-200} s={0.5} />
      <rect x={60} y={120} width={160} height={100} fill="#61BB46" opacity={on(f, rival - 4, 8)} /><g opacity={on(f, rival - 4, 8)}><AppleLogo x={140} y={70} s={0.5} /></g>
      <g opacity={on(f, rival, 8)}><rect x={30} y={240} width={220} height={40} rx={8} fill="#2E9A5A" /><text x={140} y={270} textAnchor="middle" fill="#FFFFFF" style={BB(30, 4)}>STILL ALIVE</text></g></g>
    <rect x={0} y={1110} width={SW} height={SH - 1110} fill="#7A3A3A" />
    <Cast who="gates97" pose={act(f, [[and15, 'explain', 'neutral'], [point, 'point', 'smiling']])} at={P(240, 1520, 0.95)} f={f} />
    <path d="M60 1480 L560 1480 L580 1530 L40 1530 Z" fill="#6A4224" /><rect x={40} y={1530} width={540} height={390} fill="#5A3820" />
    <g transform="translate(300 1470)"><rect x={-80} y={-34} width={160} height={30} rx={4} fill="#FFFDF6" /><text y={-12} textAnchor="middle" fill={INK} style={BB(22, 4)}>MR. GATES</text></g>
    <Grade id="m4p-g" tint="#8AB8FF" tintO={0.08} vig={0.5} />
  </Shot>
}

// ============================================================ M5 — the bet paid off; Apple's turnaround (s16–s17)
const MaPay: React.FC<PieceProps> = ({ f, c }) => {
  const s16 = c('s16'), y2003 = c('s16:2003'), ms16 = c('s16:microsoft'), d550 = c('s16:550'), more = c('s16:more'), times = c('s16:times')
  const s17 = c('s17'), faster = c('s17:faster'), the17 = c('s17:the'), profit = c('s17:profit'), d309 = c('s17:309')
  const shot = cut(f, [[s16, 'cal'], [ms16, 'sale'], [more, 'times'], [s17, 'campus'], [the17, 'profit']])
  if (shot === 'cal') {
    // # time passes: the 1997 calendar flips through the years to 2003 in Microsoft's office
    const yr = Math.min(2003, 1997 + Math.floor(span(f, s16, y2003 + 6) * 6.99))
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#E8EEF4" /><rect x={0} y={1340} width={SW} height={SH - 1340} fill="#8A929E" />
      {Array.from({ length: 11 }, (_, k) => <rect key={k} x={k * 100} y={0} width={4} height={1340} fill="#DCE4EC" />)}
      <rect x={80} y={240} width={360} height={460} rx={8} fill="#FFFFFF" /><rect x={96} y={256} width={328} height={428} fill="#9AB8D0" /><City y={684} c={['#B8C8D8', '#A8B8CA']} win="#FFFFFF" lit={0} seed={12} h={0.7} />
      <Cal x={720} y={760} s={1.3} top="YEAR" big={`${yr}`} c="#00A4EF" />
      <g transform="translate(240 1050)"><MsLogo x={0} y={0} s={1.2} /></g>
      <Cast who="gates97" pose={act(f, [[s16, 'confident', 'smiling']])} at={P(260, 1720, 0.95)} f={f} />
      <Grade id="m5c-g" tint="#FFFFFF" tintO={0.05} vig={0.4} />
    </Shot>
  }
  if (shot === 'sale') {
    // # a trading desk: the SELL ticket for Microsoft's Apple shares — about $550 MILLION
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#1E2436" />{Array.from({ length: 8 }, (_, k) => <rect key={k} x={60 + k * 130} y={100} width={80} height={20} rx={6} fill="#FFF4D8" opacity={0.7} />)}
      <rect x={80} y={220} width={920} height={500} rx={14} fill="#0E1218" stroke="#3A4250" strokeWidth={10} />
      <text x={130} y={320} fill="#9AA4B4" style={BB(48, 6)}>ORDER · SELL</text><text x={130} y={430} fill="#FFFFFF" style={BB(80, 4)}>AAPL SHARES</text>
      <text x={950} y={640} textAnchor="end" fill="#6AF2A8" style={BB(150)}>{f >= d550 - 4 ? '$550M' : '...'}</text>
      <rect x={0} y={820} width={SW} height={SH - 820} fill="#2A3244" />
      {[0, 1].map((r) => Array.from({ length: 3 }, (_, k) => <g key={`${r}-${k}`} transform={`translate(${200 + k * 340} ${1060 + r * 360}) scale(${0.7 + r * 0.3})`}>
        {[-110, 0, 110].map((mx, d) => <g key={d}><rect x={mx - 50} y={-170} width={100} height={70} rx={6} fill="#14181E" stroke="#3A4250" strokeWidth={4} /><path d={`M${mx - 40} -110 L${mx - 10} -126 L${mx + 10} -134 L${mx + 40} -160`} stroke="#6AF2A8" strokeWidth={5} fill="none" /></g>)}
        <rect x={-190} y={-80} width={380} height={20} rx={6} fill="#4A5260" /><rect x={-180} y={-60} width={360} height={60} fill="#3A4250" /></g>))}
      {(['trA', 'trB'] as const).map((who, k) => <Cast key={who} who={who} pose={act(f, [[ms16, 'type', 'neutral'], [d550 + k * 4, k ? 'thumbsUp' : 'celebrate', 'smiling']])} at={P(300 + k * 480, 1420, 0.78)} f={f} flip={k === 1} seed={k + 1} />)}
      <Grade id="m5s-g" tint="#6AF2A8" tintO={0.05} vig={0.55} />
    </Shot>
  }
  if (shot === 'times') {
    // # 3.5x: the $150M stack beside a stack three and a half times taller
    const grow = easeInOut(span(f, more - 4, times + 10))
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#2E3A2E" /><rect x={0} y={160} width={SW} height={1180} fill="#3E4E3E" />{Array.from({ length: 8 }, (_, k) => <rect key={k} x={k * 140} y={160} width={110} height={1180} rx={6} fill="#465846" />)}
      <LightPool id="m5t-l" x={540} y={800} rx={560} ry={520} color="#FFF4C8" o={0.5} />
      <rect x={0} y={1340} width={SW} height={SH - 1340} fill="#2A3226" />
      <Cash x={320} y={1340} n={6} w={220} /><g transform="translate(320 1080)"><rect x={-110} y={-34} width={220} height={68} rx={10} fill="#FFFFFF" /><text y={22} textAnchor="middle" fill={INK} style={BB(52)}>PAID $150M</text></g>
      <Cash x={720} y={1340} n={6 + 16 * grow} w={220} />
      <g opacity={on(f, times - 2, 8)} transform={`translate(720 ${1340 - 34 * 22 - 70})`}><rect x={-130} y={-40} width={260} height={80} rx={12} fill="#2E9A5A" /><text y={26} textAnchor="middle" fill="#FFFFFF" style={BB(64, 2)}>GOT $550M</text></g>
      <g opacity={on(f, times, 8)} transform="translate(470 820)"><circle r={70} fill="#F2B83A" stroke={INK} strokeWidth={5} /><text y={26} textAnchor="middle" fill={INK} style={BB(62)}>3.7×</text></g>
      <Grade id="m5t-g" tint="#FFF4C8" tintO={0.08} vig={0.5} />
    </Shot>
  }
  if (shot === 'campus') {
    // # Apple turns around: the campus at morning, busy again — delivery trucks, staff with coffee, new colourful Macs
    return <Shot cam={still()}>
      <Sky id="m5p" top="#8CCEF2" bottom="#FFF0D8" />
      <rect x={60} y={560} width={960} height={760} fill="#E8E0D0" />{Array.from({ length: 5 * 6 }, (_, k) => <rect key={k} x={100 + (k % 6) * 150} y={600 + Math.floor(k / 6) * 120} width={110} height={80} rx={4} fill="#FFE6A0" />)}
      <g transform="translate(540 520)"><rect x={-200} y={-50} width={400} height={100} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><AppleLogo x={-130} y={0} s={0.45} /><text x={40} y={20} textAnchor="middle" fill={INK} style={BB(56, 6)}>APPLE</text></g>
      <rect x={0} y={1320} width={SW} height={SH - 1320} fill="#C8C0B0" />
      <g transform="translate(860 1560)"><rect x={-200} y={-240} width={300} height={200} rx={10} fill="#FFFFFF" stroke="#B8C0C8" strokeWidth={4} /><AppleLogo x={-50} y={-140} s={0.5} /><rect x={100} y={-170} width={110} height={130} rx={14} fill="#2E6AB8" />
        {[-140, 150].map((wx) => <circle key={wx} cx={wx} cy={-30} r={30} fill="#2A2A30" />)}</g>
      {(['fanA', 'fanB', 'shop97'] as const).map((who, k) => <Cast key={who} who={who} pose={act(f, [[s17, k === 1 ? 'carry' : 'walkA', 'smiling', k === 1 ? undefined : 'walkB', 14 + k]])} at={P(140 + k * 220, 1720 - (k % 2) * 30, 0.88)} f={f} seed={k + 2} />)}
      <Grade id="m5p-g" tint="#FFF0D8" tintO={0.08} vig={0.4} />
    </Shot>
  }
  // # the 1998 annual report on a desk: PROFIT $309 MILLION in green; Jobs and staff celebrate behind it
  return <Shot cam={still()}>
    <rect width={SW} height={SH} fill="#F2E6D4" />{Array.from({ length: 11 }, (_, k) => <rect key={k} x={k * 100} y={0} width={4} height={1340} fill="#E6D8C2" />)}
    {/* # the office wall: a big window, framed product posters, a whiteboard of rising sales, balloons */}
    <rect x={620} y={160} width={400} height={440} rx={8} fill="#FFFFFF" /><rect x={636} y={176} width={368} height={408} fill="#9ACDE8" /><City y={584} c={['#C8D8E8', '#B8CADC']} win="#FFFFFF" lit={0} seed={15} h={0.7} />
    {[[80, 200, '#61BB46'], [330, 220, '#009DDC']].map(([px, py, pc], k) => <g key={k}><rect x={px as number} y={py as number} width={200} height={260} rx={6} fill="#C8A04A" /><rect x={(px as number) + 14} y={(py as number) + 14} width={172} height={232} fill={pc as string} />
      <g transform={`translate(${(px as number) + 100} ${(py as number) + 120})`}><CRT x={0} y={90} s={0.35} glow="" screen={<AppleLogo x={0} y={0} s={0.4} />} /></g></g>)}
    <rect x={80} y={560} width={460} height={300} rx={8} fill="#FFFFFF" stroke="#C8C0B0" strokeWidth={6} /><path d="M120 820 L220 780 L320 790 L420 700 L500 620" stroke="#2E9A5A" strokeWidth={10} fill="none" /><path d="M120 820 H500 M120 600 V820" stroke="#8A929E" strokeWidth={4} />
    {[[700, 720, '#E03A3E'], [780, 680, '#FDB827'], [860, 740, '#009DDC'], [940, 700, '#61BB46']].map(([bx, by, bc], k) => <g key={k} opacity={on(f, d309 - 6 + k * 3, 6)}><ellipse cx={bx as number} cy={(by as number) - 30 * span(f, d309 + k * 3, d309 + 60)} rx={36} ry={44} fill={bc as string} /><path d={`M${bx} ${(by as number) + 44 - 30 * span(f, d309 + k * 3, d309 + 60)} q-10 60 10 120`} stroke="#8A929E" strokeWidth={3} fill="none" /></g>)}
    {(['fanB', 'jobs97', 'shop97'] as const).map((who, k) => <Cast key={who} who={who} pose={act(f, [[the17, 'idle', 'smiling'], [d309 - 4 + k * 3, 'celebrate', 'smiling']])} at={P(220 + k * 320, 1300, 0.72)} f={f} seed={k + 3} />)}
    <rect x={0} y={1340} width={SW} height={SH - 1340} fill="#8A5A34" />
    <g transform="translate(540 1445) rotate(-3) scale(0.7)"><rect x={-330} y={-230} width={660} height={460} rx={8} fill="#FFFDF8" />
      <AppleLogo x={-240} y={-140} s={0.5} /><text x={40} y={-130} textAnchor="middle" fill={INK} style={BB(50, 6)}>ANNUAL REPORT 1998</text>
      <text y={-20} textAnchor="middle" fill="#6A7280" style={BB(44, 8)}>NET PROFIT</text>
      <text y={110} textAnchor="middle" fill="#2E9A5A" style={BB(150)} opacity={on(f, profit - 2, 8)}>$309M</text></g>
    <Grade id="m5r-g" tint="#FFE2B0" tintO={0.08} vig={0.42} />
  </Shot>
}

// ============================================================ M6 — worth trillions; the callback (s18–s19)
const MaEnd: React.FC<PieceProps> = ({ f, c }) => {
  const s18 = c('s18'), trillions = c('s18:trillions')
  const s19 = c('s19'), booed = c('s19:booed'), deal = c('s19:deal'), saved = c('s19:saved')
  const shot = cut(f, [[s18, 'park'], [s19, 'hall']])
  if (shot === 'park') {
    // # today: Apple's huge ring-shaped headquarters among trees at golden hour, a $ TRILLIONS banner
    return <Shot cam={still()}>
      <Sky id="m6p" top="#5A7AC8" bottom="#FFC88A" />
      <rect x={0} y={900} width={SW} height={SH - 900} fill="#7AA86A" />
      <g transform="translate(540 1220)"><ellipse rx={520} ry={240} fill="#C8D8E4" stroke="#8A9AAA" strokeWidth={10} /><ellipse rx={420} ry={180} fill="#5A9A5A" />
        <ellipse rx={520} ry={240} fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.6} />
        {Array.from({ length: 24 }, (_, k) => { const a = (k / 24) * Math.PI * 2
          return <rect key={k} x={Math.cos(a) * 470 - 14} y={Math.sin(a) * 210 - 20} width={28} height={40} fill="#9ACDE8" opacity={0.8} /> })}
        {Array.from({ length: 14 }, (_, k) => <circle key={k} cx={(rnd(k) - 0.5) * 700} cy={(rnd(k + 9) - 0.5) * 260} r={30 + rnd(k + 3) * 20} fill="#3E8A4A" />)}</g>
      {Array.from({ length: 18 }, (_, k) => <circle key={k} cx={rnd(k + 40) * SW} cy={1560 + rnd(k + 80) * 320} r={50 + rnd(k) * 40} fill={k % 2 ? '#3E8A4A' : '#4FA86A'} />)}
      {/* # hills, a winding road with cars, clouds, a car park and visitors */}
      {[[180, 300, 1.2], [760, 240, 1.4], [520, 420, 0.9]].map(([cx, cy, cs], k) => <g key={k} transform={`translate(${cx} ${cy}) scale(${cs})`}><ellipse rx={130} ry={46} fill="#FFFFFF" opacity={0.85} /><ellipse cx={-60} cy={-24} rx={70} ry={44} fill="#FFFFFF" opacity={0.85} /><ellipse cx={60} cy={-20} rx={60} ry={38} fill="#FFFFFF" opacity={0.85} /></g>)}
      <path d="M0 900 Q300 820 560 880 Q820 820 1080 880 L1080 960 L0 960 Z" fill="#9AC07A" />
      <path d="M-40 1920 Q300 1600 200 1460 Q120 1340 300 1240" stroke="#B8B0A0" strokeWidth={60} fill="none" /><path d="M-40 1920 Q300 1600 200 1460 Q120 1340 300 1240" stroke="#F2E6C8" strokeWidth={4} strokeDasharray="30 30" fill="none" />
      {[[150, 1640, '#C8352B'], [240, 1420, '#2E6AB8'], [250, 1290, '#F2B83A']].map(([vx, vy, vc], k) => <g key={k} transform={`translate(${vx} ${vy}) scale(0.5)`}><rect x={-60} y={-30} width={120} height={50} rx={14} fill={vc as string} /><circle cx={-34} cy={22} r={14} fill="#2A2A30" /><circle cx={34} cy={22} r={14} fill="#2A2A30" /></g>)}
      <g transform="translate(880 1700)"><rect x={-160} y={-80} width={320} height={160} fill="#B8B8C0" />{Array.from({ length: 8 }, (_, k) => <rect key={k} x={-150 + (k % 4) * 78} y={-70 + Math.floor(k / 4) * 80} width={60} height={30} rx={8} fill={['#C8352B', '#FFFFFF', '#2E6AB8', '#3A3A42'][k % 4]} />)}</g>
      <g opacity={on(f, trillions - 4, 8)} transform="translate(540 620) rotate(-3)"><path d="M-330 -60 L330 -60 L300 0 L330 60 L-330 60 L-300 0 Z" fill="#2E9A5A" /><text y={24} textAnchor="middle" fill="#FFFFFF" style={BB(76, 6)}>WORTH TRILLIONS</text></g>
      <Grade id="m6p-g" tint="#FFC88A" tintO={0.12} vig={0.42} />
    </Shot>
  }
  // # callback: Boston 1997 again — Gates on the giant screen, the crowd booing; on "saved" the boos fade and Jobs smiles
  return <Shot cam={still()}>
    <Hall id="m6h" screen={<g><defs><clipPath id="m6h-cl"><rect x={-430} y={-260} width={860} height={520} /></clipPath></defs>
      <g clipPath="url(#m6h-cl)"><rect x={-430} y={-260} width={860} height={520} fill="#4A6A8A" /><Cast who="gates97" pose={act(f, [[s19, 'talk', 'smiling']])} at={{ x: 0, y: 1040, scale: 2.6 }} f={f} shadow={false} /></g></g>} />
    <Cast who="jobs97" pose={act(f, [[s19, 'present', 'neutral'], [saved, 'confident', 'smiling']])} at={P(860, 920, 0.55)} f={f} shadow={false} />
    {[[200, 1080], [540, 1000], [880, 1060]].map(([bx, by], k) => <g key={k} opacity={on(f, booed - 4 + k * 3, 5) * (1 - on(f, saved, 10))} transform={`translate(${bx} ${by})`}><path d="M-110 -50 Q-110 -90 -60 -90 L60 -90 Q110 -90 110 -50 L110 10 Q110 50 60 50 L-10 50 L-40 80 L-40 50 L-60 50 Q-110 50 -110 10 Z" fill="#FFFFFF" stroke={INK} strokeWidth={4} />
      <text y={-6} textAnchor="middle" fill="#C8202E" style={BB(64, 4)}>BOO!</text></g>)}
    <g opacity={on(f, deal - 2, 8)} transform="translate(540 1520)"><rect x={-300} y={-50} width={600} height={100} rx={14} fill="#2E9A5A" /><text y={24} textAnchor="middle" fill="#FFFFFF" style={BB(64, 6)}>THE DEAL THAT SAVED IT</text></g>
    <Grade id="m6h-g" tint="#3A4A8A" tintO={0.1} vig={0.55} />
  </Shot>
}

// ============================================================ register
const S = (at: string, name: string, drawn: string[]) => ({ at, name, drawn })
export const MSAPPLE2 = [
  makePiece('ma-open', 'Story Short (redo): Boston 1997 MACWORLD EXPO at night; Jobs alone on the keynote stage; fans booing; the giant screen lights up with Bill Gates; a giant $150,000,000 cheque from Microsoft to Apple; newsstand APPLE SURRENDERS?; the Apple campus lighting back up at dawn', {
    canvas: 'tall', mood: 'dark', Component: MaOpen,
    beats: [...beat('s1', ['', '1997', 'steve', 'stage', 'announcement', 'boo']), ...beat('s2', ['', 'screen', 'face', "apple's", 'rival', 'gates']), ...beat('s3', ['', 'putting', '150', 'apple']), ...beat('s4', ['', 'crowd', 'surrender', 'it', 'deal', 'alive'])],
    scenes: [S('s1', 'boston expo', ['convention centre', 'MACWORLD banner', 'crowd', '90s cars', 'night city']), S('s1:steve', 'keynote stage', ['giant screen', 'stage', 'rows of fans', 'Jobs', 'spotlight']), S('s1:announcement', 'booing fans', ['front-row fans', 'BOO bubbles', 'seat rows', 'hall']),
      S('s2', 'screen on', ['hall', 'giant screen flickering', 'Jobs pointing', 'fans']), S('s2:face', 'gates on screen', ['Gates on the giant screen', 'name strap', 'Jobs below', 'crowd']), S('s3', 'giant cheque', ['easel', 'Microsoft cheque $150M', 'Jobs', 'aide', 'spotlight']),
      S('s4', 'newsstand', ['newsstand', 'APPLE SURRENDERS headlines', 'two fans reading', 'city']), S('s4:it', 'campus dawn', ['Apple campus', 'windows lighting up', 'Infinite Loop sign', 'staff cheering', 'trees'])],
    sfx: [['s1:boo', 'thud', 0.35]],
  }),
  makePiece('ma-trouble', 'Story Short (redo): a computer store with dusty Macs on sale; a boardroom chart plunging to -$1 BILLION; Jobs walking back onto the Infinite Loop campus; a DAYS LEFT calendar by an almost empty cash drawer; shoppers walking past the Mac; a kitchen TV asking IS APPLE DOOMED?; Apple\'s vault with ~$1B cash next to the small $150M cheque', {
    canvas: 'tall', mood: 'light', Component: MaTrouble,
    beats: [...beat('s5', ['', 'trouble', 'in', 'lost', 'billion']), ...beat('s6', ['', 'back', 'started', 'and', '90', 'money']), ...beat('s7', ['', 'macs', 'and', 'asking', 'thing', 'would', 'around']), ...beat('s8', ['', 'helped', 'saved'])],
    scenes: [S('s5', 'mac sale shelf', ['store shelves', 'dusty Macs', '40% OFF sign', 'shopper']), S('s5:in', 'loss chart', ['projector chart', '-$1 BILLION', 'boardroom', 'three worried staff']),
      S('s6', 'jobs returns', ['Apple campus', 'INFINITE LOOP sign', 'Jobs walking in', 'staff', 'plants']), S('s6:and', 'days left', ['DAYS LEFT calendar', 'cash drawer', 'one bundle of cash', 'Jobs']),
      S('s7', 'store walk-past', ['store', 'shoppers walking to PCs', 'lonely Mac', 'price tags']), S('s7:and', 'kitchen tv', ['kitchen TV IS APPLE DOOMED', 'magazine covers', 'couple at breakfast', 'table']), S('s8', 'apple vault', ['round vault', 'shelves of cash', '~$1B CASH label', '$150M cheque', 'Jobs'])],
    sfx: [],
  }),
  makePiece('ma-promise', 'Story Short (redo): two hands shake over THE PROMISE (Office for Mac · 5 years); a Mac running Word and Excel with boxes of Office on the shelf; calendar pages 1997–2002; a 1997 shopper weighing a Mac; his thought bubble crossing out Word and Excel; buying the Mac happily', {
    canvas: 'tall', mood: 'light', Component: MaPromise,
    beats: [...beat('s9', ['', 'promise', 'microsoft', 'office', 'word', 'excel', 'mac', 'at', 'five']), ...beat('s10', ['', 'computer', '1997', 'would', 'lose', 'excel']), ...beat('s11', ['', 'promise', 'answered'])],
    scenes: [S('s9', 'handshake', ['two hands shaking', 'THE PROMISE document', 'desk', 'lamp light']), S('s9:microsoft', 'office on mac', ['Mac running Word and Excel', 'shelf of Office boxes', 'Gates', 'plant']),
      S('s9:at', 'five years', ['six year calendar pages', '5 YEARS MINIMUM banner', 'Gates counting', 'wall']), S('s10', 'shopper', ['computer store', 'shopper thinking', 'salesman', 'Macs and PCs']),
      S('s10:would', 'worry bubble', ['thought bubble', 'Mac with crossed-out Word and Excel', 'NEXT YEAR?', 'shopper']), S('s11', 'buys the mac', ['counter with SOLD till', 'salesman', 'shopper carrying the Mac box', 'store'])],
    sfx: [],
  }),
  makePiece('ma-deal', 'Story Short (redo): a Mac at home opening a browser with a big blue e (DEFAULT BROWSER); Microsoft\'s Apple shares stamped NON-VOTING with a crossed-out VOTE card; Apple\'s board meeting with a Microsoft rep outside the glass; Gates in his rainy Redmond office thinking; regulators at a Justice dais studying the MICROSOFT ANTITRUST file; Gates pointing to a chart where Apple is STILL ALIVE', {
    canvas: 'tall', mood: 'light', Component: MaDeal,
    beats: [...beat('s12', ['', 'return', 'internet', 'browser', 'mac']), ...beat('s13', ['', 'shares', 'votes', 'so', 'say', 'run']), ...beat('s14', ['', 'gates', 'enemy']), ...beat('s15', ['', 'regulators', 'powerful', 'and', 'analysts', 'rival', 'point'])],
    scenes: [S('s12', 'home browser', ['home Mac', 'browser with blue e', 'DEFAULT BROWSER tag', 'window', 'user at desk']), S('s13', 'non-voting share', ['share certificate', 'NON-VOTING stamp', 'crossed VOTE card', 'spotlight']),
      S('s13:so', 'apple board', ['Apple boardroom', 'Jobs at the table', 'glass door', 'Microsoft rep outside']), S('s14', 'redmond office', ['rainy window', 'desk lamp', 'Gates thinking', 'PC with logo']),
      S('s15', 'hearing room', ['Justice seal', 'dais with regulators', 'ANTITRUST file', 'wood panels']), S('s15:and', 'witness chart', ['rivals chart', 'Apple STILL ALIVE', 'Gates pointing', 'witness table'])],
    sfx: [],
  }),
  makePiece('ma-pay', 'Story Short (redo): a calendar flipping 1997 → 2003 in Microsoft\'s office; a trading screen SELL AAPL SHARES $550M; a $150M stack beside one 3.7x taller; Apple\'s campus busy again; the 1998 annual report NET PROFIT $309M with staff celebrating', {
    canvas: 'tall', mood: 'light', Component: MaPay,
    beats: [...beat('s16', ['', 'bet', '2003', 'microsoft', 'sold', '550', 'more', 'times', 'paid']), ...beat('s17', ['', 'faster', 'the', 'profit', '309'])],
    scenes: [S('s16', 'calendar 2003', ['year calendar', 'window', 'Microsoft logo', 'Gates']), S('s16:microsoft', 'sell order', ['trading screen SELL $550M', 'trading desks', 'two traders']),
      S('s16:more', 'stacks', ['$150M stack', '$550M stack', '3.7x badge', 'counting room']), S('s17', 'campus busy', ['Apple campus', 'lit windows', 'delivery truck', 'staff walking']), S('s17:the', 'annual report', ['1998 annual report', '$309M profit', 'staff celebrating', 'desk'])],
    sfx: [['s17:309', 'ding', 0.35]],
  }),
  makePiece('ma-end', 'Story Short (redo): Apple\'s ring-shaped headquarters among trees, WORTH TRILLIONS; callback to Boston 1997 — Gates on the giant screen, the boos fading as Jobs smiles: THE DEAL THAT SAVED IT', {
    canvas: 'tall', mood: 'light', Component: MaEnd,
    beats: [...beat('s18', ['', 'today', 'company', 'money', 'worth', 'trillions']), ...beat('s19', ['', 'crowd', 'booed', 'booing', 'deal', 'saved'])],
    scenes: [S('s18', 'ring hq', ['ring-shaped headquarters', 'trees', 'golden sky', 'WORTH TRILLIONS banner']), S('s19', 'callback hall', ['keynote hall', 'Gates on the giant screen', 'Jobs on stage', 'BOO bubbles', 'crowd'])],
    sfx: [],
  }),
]
