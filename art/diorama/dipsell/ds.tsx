// ============================================================
// STORY SHORT — "They Sold on Friday. Monday Was the Market's Best Day in a Year and a Half." (2026-11-25, job 20261125-0220)
// True story of this week: small investors finally stopped buying the dip on Fri 20 Nov 2026 and sold ~$3B (Citadel
// Securities' platform); on Mon 23 Nov Nvidia brought Jensen Huang back and the S&P 500 jumped 4.7%.
// New characters: rtNurse, rtStudent, rtRetired, rtBarista (small investors); jensen look reused only as a small figure.
// Fresh sets: a Friday bus stop, a hospital break room, a dip-chart valley, a 7-day desk calendar, the green-lit chip HQ,
// a crash screen, four homes in split panels, a platform server hall, a certificate dump, a loading dock, a rainy
// kitchen, a stadium exit in the rain, a Monday sunrise, the HQ welcome-back crowd, a rocket chart, a square of
// green billboards, a calendar wall of 19 months, a train platform (the rally leaves without them), a dice table,
// a research archive, a best/worst-day timeline wall, a half-storm half-sun street, a glass jar of money, a scissors
// calendar, a valley road, the final bus stop. Still camera. 2 SFX. Motion on cues only. Nothing covers anything.
// ============================================================
import React from 'react'
import { on, span, easeInOut, lerp } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, LightPool, Grade, Crowd, type At } from '../story/kit'

const SW = 1080, SH = 1920
const INK = '#1E1A22'
const BB = (size: number, ls = 1) => ({ font: `400 ${size}px "Bebas Neue"`, letterSpacing: ls })
const IN = (size: number, w = 700) => ({ font: `${w} ${size}px "Inter"` })
const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
const P = (x: number, y: number, s = 1.0): At => ({ x, y, scale: s })
const still = () => ({ x: 540, y: 960, z: 1 })
const rnd = (k: number) => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) }
const RED = '#E0483C', GRN = '#2EB06A', GOLD = '#F2B83A', NVG = '#76B900'

// ------------------------------------------------------------ props drawn for this video
const Grad: React.FC<{ id: string; top: string; bottom: string; h?: number; y?: number }> = ({ id, top, bottom, h = SH, y = 0 }) => (
  <g><defs><linearGradient id={`${id}-g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={top} /><stop offset="100%" stopColor={bottom} /></linearGradient></defs><rect y={y} width={SW} height={h} fill={`url(#${id}-g)`} /></g>
)
const Skyline: React.FC<{ y: number; c?: [string, string]; win?: string; lit?: number; seed?: number; h?: number }> = ({ y, c = ['#3A4A6A', '#2E3C58'], win = '#FFD88A', lit = 0.45, seed = 0, h = 1 }) => (
  <g>{Array.from({ length: 11 }, (_, k) => { const bw = 80 + rnd(k + seed) * 50, bh = (160 + rnd(k + seed + 20) * 300) * h, bx = k * 100 - 10
    return <g key={k}><rect x={bx} y={y - bh} width={bw} height={bh} fill={c[k % 2]} />{Array.from({ length: 12 }, (_, j) => rnd(k * 31 + j + seed) < lit && <rect key={j} x={bx + 12 + (j % 3) * 22} y={y - bh + 16 + Math.floor(j / 3) * 40} width={12} height={20} fill={win} opacity={0.85} />)}</g> })}</g>
)
const Floor: React.FC<{ y: number; a: string; b: string; n?: number }> = ({ y, a, b, n = 8 }) => (
  <g><rect x={0} y={y} width={SW} height={SH - y} fill={a} />{Array.from({ length: n }, (_, k) => <rect key={k} x={0} y={y + 18 + k * 48 * (1 + k * 0.12)} width={SW} height={5} fill={b} />)}</g>
)
const Rain: React.FC<{ f: number; n?: number; o?: number; y1?: number }> = ({ f, n = 70, o = 0.35, y1 = SH }) => (
  <g opacity={o}>{Array.from({ length: n }, (_, k) => { const x = rnd(k) * SW, y = ((rnd(k + 9) * y1 + f * (18 + rnd(k + 3) * 10)) % y1)
    return <path key={k} d={`M${x} ${y} l-8 34`} stroke="#CFE2F2" strokeWidth={3} strokeLinecap="round" /> })}</g>
)
// # a phone with a trading app: ticker, big number, line, a SELL or BUY button
const Phone: React.FC<{ x: number; y: number; s?: number; r?: number; tick?: string; val?: string; col?: string; btn?: string; press?: number; pts?: number[] }> = ({ x, y, s = 1, r = 0, tick = 'S&P 500', val = '', col = RED, btn = 'SELL', press = 0, pts = [0.8, 0.7, 0.72, 0.55, 0.5, 0.35, 0.3, 0.15] }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-150} y={-290} width={300} height={580} rx={36} fill="#16161C" /><rect x={-134} y={-262} width={268} height={524} rx={22} fill="#F4F6F8" />
    <rect x={-40} y={-280} width={80} height={10} rx={5} fill="#2A2A30" />
    <text x={-110} y={-200} fill="#5A6270" style={IN(26, 800)}>{tick}</text><text x={-110} y={-140} fill={col} style={BB(64)}>{val}</text>
    <path d={pts.map((v, k) => `${k ? 'L' : 'M'}${-110 + k * (220 / (pts.length - 1))} ${70 - v * 160}`).join(' ')} stroke={col} strokeWidth={8} fill="none" strokeLinejoin="round" />
    <rect x={-110} y={130} width={220} height={80} rx={40} fill={press > 0.5 ? (btn === 'SELL' ? '#A8281E' : '#1E7A4A') : (btn === 'SELL' ? RED : GRN)} />
    <text y={184} textAnchor="middle" fill="#FFFFFF" style={BB(48, 4)}>{btn}</text>
  </g>
)
// # a desk/wall calendar page
const CalPage: React.FC<{ x: number; y: number; s?: number; mon: string; day: string; dow: string; r?: number; col?: string }> = ({ x, y, s = 1, mon, day, dow, r = 0, col = RED }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-150} y={-170} width={300} height={340} rx={16} fill="#000" opacity={0.18} transform="translate(8 10)" />
    <rect x={-150} y={-170} width={300} height={340} rx={16} fill="#FFFDF6" stroke={INK} strokeWidth={5} /><rect x={-150} y={-170} width={300} height={90} rx={16} fill={col} /><rect x={-150} y={-100} width={300} height={20} fill={col} />
    <text y={-108} textAnchor="middle" fill="#FFFFFF" style={BB(54, 6)}>{mon}</text><text y={70} textAnchor="middle" fill={INK} style={BB(170)}>{day}</text><text y={140} textAnchor="middle" fill="#6A6A74" style={BB(40, 8)}>{dow}</text>
    {[-90, 90].map((rx) => <circle key={rx} cx={rx} cy={-170} r={12} fill="#3A3A42" />)}
  </g>
)
const Bench: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 600 }) => (
  <g><rect x={x - w / 2} y={y - 130} width={w} height={22} rx={6} fill="#8A5A34" /><rect x={x - w / 2} y={y - 70} width={w} height={26} rx={6} fill="#9A6A3E" />
    {[-w / 2 + 40, w / 2 - 40].map((lx) => <rect key={lx} x={x + lx - 8} y={y - 70} width={16} height={70} fill="#3A3A42" />)}</g>
)
// # a glass jar of cash with a label
const Jar: React.FC<{ x: number; y: number; s?: number; fill: number; label: string; val: string }> = ({ x, y, s = 1, fill, label, val }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-420} width={300} height={420} rx={40} fill="#DDEEF4" opacity={0.45} stroke="#8AB0C0" strokeWidth={6} /><rect x={-120} y={-460} width={240} height={50} rx={12} fill="#B8C8D0" stroke="#7A9AA8" strokeWidth={5} />
    {Array.from({ length: Math.round(16 * fill) }, (_, k) => <g key={k} transform={`translate(${-80 + (k % 3) * 80} ${-40 - Math.floor(k / 3) * 70}) rotate(${(rnd(k) - 0.5) * 16})`}><rect x={-60} y={-24} width={120} height={48} rx={6} fill="#5AA86A" stroke="#2E7A44" strokeWidth={3} /><circle r={14} fill="#8ACB8A" /></g>)}
    <rect x={-120} y={-260} width={240} height={110} rx={10} fill="#FFFDF6" stroke={INK} strokeWidth={4} /><text y={-214} textAnchor="middle" fill="#5A6270" style={BB(34, 4)}>{label}</text><text y={-166} textAnchor="middle" fill={INK} style={BB(56)}>{val}</text>
  </g>
)

// ============================================================ D1 — Friday: they give up, years of dip-buying, the crash, they sell (s1–s7)
const DsOpen: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), nov1 = c('s1:november'), inv1 = c('s1:investors'), never1 = c('s1:never'), they2 = c('s1:they#2'), gave = c('s1:gave')
  const s2 = c('s2'), fell2 = c('s2:fell'), bought = c('s2:bought'), called = c('s2:called'), dip = c('s2:dip')
  const s3 = c('s3'), seven = c('s3:seven')
  const s4 = c('s4'), quit = c('s4:quit'), crashed = c('s4:crashed')
  const s5 = c('s5'), sold5 = c('s5:sold'), platforms = c('s5:platforms'), dumped = c('s5:dumped'), bil5 = c('s5:billion'), single = c('s5:single')
  const s6 = c('s6'), five = c('s6:five')
  const s7 = c('s7'), get = c('s7:get'), worse = c('s7:worse')
  const shot = cut(f, [[s1, 'busstop'], [they2, 'breakroom'], [s2, 'years'], [called, 'dipvalley'], [s3, 'calendar'], [s4, 'hq'], [crashed, 'crash'],
    [s5, 'split'], [platforms, 'servers'], [dumped, 'dump'], [s6, 'dock'], [s7, 'kitchen'], [get, 'exit']])

  if (shot === 'busstop') {
    // # Friday evening: a bus stop under a billboard calendar FRI NOV 20; four small investors each staring at a red phone
    return <Shot cam={still()}>
      <Grad id="d1b" top="#F2A27A" bottom="#6A5A8A" h={1300} />
      <circle cx={820} cy={520} r={90} fill="#FFD8A0" opacity={0.8} />
      <Skyline y={1300} c={['#5A4A7A', '#4A3E68']} lit={0.35} seed={3} />
      <g transform={`translate(300 ${420 - 60 * (1 - on(f, nov1 - 2, 8))})`} opacity={on(f, nov1 - 2, 8)}><rect x={-10} y={120} width={20} height={300} fill="#3A3A42" /><rect x={-220} y={-170} width={440} height={300} rx={10} fill="#2A2A30" />
        <rect x={-206} y={-156} width={412} height={272} rx={6} fill="#FFFDF6" /><rect x={-206} y={-156} width={412} height={80} rx={6} fill={RED} />
        <text y={-100} textAnchor="middle" fill="#FFFFFF" style={BB(54, 8)}>FRIDAY</text><text y={60} textAnchor="middle" fill={INK} style={BB(140)}>NOV 20</text></g>
      <Floor y={1300} a="#8A8A92" b="#7A7A82" />
      <rect x={0} y={1300} width={SW} height={40} fill="#A8A8B0" />
      <g><rect x={120} y={900} width={16} height={420} fill="#4A4A54" /><rect x={120} y={890} width={820} height={30} rx={8} fill="#4A5A7A" /><rect x={924} y={900} width={16} height={420} fill="#4A4A54" />
        <rect x={136} y={920} width={788} height={360} fill="#C8E0F0" opacity={0.25} /><circle cx={200} cy={860} r={40} fill="#2E6AB8" /><text x={200} y={876} textAnchor="middle" fill="#FFFFFF" style={BB(44)}>B</text></g>
      <Bench x={530} y={1560} w={700} />
      {([['rtNurse', 250], ['rtStudent', 430], ['rtRetired', 630], ['rtBarista', 820]] as [string, number][]).map(([who, x], k) =>
        <g key={who}><Cast who={who} pose={act(f, [[s1, k % 2 ? 'sit' : 'phone', 'neutral'], [inv1, k % 2 ? 'sit' : 'phone', 'worried']])} at={P(x, 1560, 0.82)} f={f} flip={k > 1} seed={k + 1} /><circle cx={x + (k > 1 ? -40 : 40)} cy={1330} r={60} fill={RED} opacity={0.35 * on(f, inv1, 6)} /><g opacity={on(f, never1 - 2 + k * 2, 5)} transform={`translate(${x} 1140)`}><circle r={46} fill="#FFFFFF" stroke={RED} strokeWidth={6} /><path d="M-14 -24 H14 V2 H28 L0 30 L-28 2 H-14 Z" fill={RED} /></g></g>)}
      <Grade id="d1b-g" tint="#FFB890" tintO={0.1} vig={0.42} />
    </Shot>
  }
  if (shot === 'breakroom') {
    // # "they gave up": a nurse on her break, head down on the table beside her phone — the app is all red
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#D8E8E4" />{Array.from({ length: 9 }, (_, k) => <rect key={k} x={k * 125} y={0} width={4} height={1300} fill="#C4D6D2" />)}
      <rect x={60} y={200} width={420} height={300} rx={8} fill="#9ACDE8" stroke="#FFFFFF" strokeWidth={16} /><path d="M270 200 V500 M60 350 H480" stroke="#FFFFFF" strokeWidth={10} />
      <g transform="translate(800 330)"><circle r={110} fill="#FFFFFF" stroke={INK} strokeWidth={8} /><path d="M0 0 V-70 M0 0 L52 30" stroke={INK} strokeWidth={10} strokeLinecap="round" /></g>
      <rect x={640} y={560} width={360} height={500} rx={12} fill="#E8ECF0" stroke="#B8C0C8" strokeWidth={6} /><rect x={660} y={580} width={320} height={200} rx={6} fill="#D0D8E0" /><circle cx={950} cy={820} r={10} fill="#8A929E" />
      <rect x={80} y={700} width={420} height={240} rx={12} fill="#FFFFFF" stroke="#C4D0CC" strokeWidth={4} />{[0, 1, 2].map((k) => <rect key={k} x={110} y={740 + k * 60} width={300 - k * 60} height={20} rx={10} fill="#C8D8D4" />)}
      <Floor y={1300} a="#B8C8C4" b="#A8B8B4" />
      <rect x={140} y={1180} width={800} height={40} rx={10} fill="#E8D8C0" /><rect x={180} y={1220} width={30} height={340} fill="#8A7A6A" /><rect x={870} y={1220} width={30} height={340} fill="#8A7A6A" />
      <g><rect x={300} y={1400} width={240} height={30} rx={8} fill="#3A8A9A" /><rect x={500} y={1180} width={30} height={250} rx={8} fill="#3A8A9A" /><rect x={310} y={1430} width={20} height={130} fill="#4A4A54" /><rect x={510} y={1430} width={20} height={130} fill="#4A4A54" /></g>
      <Cast who="rtNurse" pose={act(f, [[they2, { ...sit2(), expression: 'worried' }], [gave, { ...sit2(), head: 22, lean: 18, expression: 'worried' }]])} at={P(420, 1500, 1.0)} f={f} />
      <g transform="translate(730 1110) rotate(-10) scale(0.36)"><Phone x={0} y={0} tick="MY STOCKS" val="−9%" pts={[0.9, 0.8, 0.82, 0.6, 0.5, 0.42, 0.3, 0.12]} /></g>
      <g transform="translate(860 1150)"><rect x={-36} y={-60} width={72} height={70} rx={8} fill="#FFFFFF" stroke="#B8C0C8" strokeWidth={4} /><path d="M36 -40 Q66 -26 36 -6" stroke="#B8C0C8" strokeWidth={8} fill="none" /></g>
      <Grade id="d1r-g" tint="#E8FFF8" tintO={0.06} vig={0.4} />
    </Shot>
  }
  if (shot === 'years') {
    // # for years, every dip: a student on a dorm bed tapping BUY; the wall poster chart has green BUY dots at every dip
    const pts = [0.2, 0.35, 0.28, 0.5, 0.42, 0.62, 0.52, 0.75, 0.66, 0.85]
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#F2E6D0" />{Array.from({ length: 14 }, (_, k) => <rect key={k} x={k * 80} y={0} width={40} height={1320} fill="#EADCC2" />)}
      <g transform="translate(90 200)"><rect width={900} height={560} rx={12} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><text x={40} y={70} fill="#5A6270" style={BB(48, 6)}>MY ACCOUNT · 2020 → 2026</text>
        <path d={pts.map((v, k) => `${k ? 'L' : 'M'}${60 + k * 88} ${500 - v * 380}`).join(' ')} stroke={GRN} strokeWidth={10} fill="none" strokeLinejoin="round" />
        {[2, 4, 6, 8].map((k, i) => <g key={k} opacity={on(f, fell2 - 2 + i * 6, 5)}><circle cx={60 + k * 88} cy={500 - pts[k] * 380 + 36} r={26} fill={GRN} /><text x={60 + k * 88} y={500 - pts[k] * 380 + 46} textAnchor="middle" fill="#FFFFFF" style={BB(26)}>BUY</text></g>)}</g>
      <rect x={720} y={860} width={260} height={360} rx={8} fill="#8A6A4A" />{[0, 1, 2].map((k) => <rect key={k} x={736} y={880 + k * 110} width={228} height={90} rx={4} fill="#A07E5A" />)}
      {Array.from({ length: 6 }, (_, k) => <rect key={k} x={744 + k * 36} y={820 - (k % 2) * 16} width={26} height={60 + (k % 2) * 16} rx={3} fill={['#E0483C', '#2EA898', GOLD, '#8AA8E8'][k % 4]} />)}
      <Floor y={1320} a="#B88A5A" b="#A07448" />
      <rect x={60} y={1260} width={600} height={140} rx={30} fill="#5A7AB8" /><rect x={60} y={1180} width={140} height={120} rx={30} fill="#F4F6F8" />
      <Cast who="rtStudent" pose={act(f, [[s2, sit2(), 'smiling'], [bought, { ...sit2(), head: -6 }, 'smiling']])} at={P(360, 1470, 0.95)} f={f} />
      <g transform="translate(560 1140) rotate(10) scale(0.34)"><Phone x={0} y={0} tick="S&P 500" val="BUY" col={GRN} btn="BUY" press={on(f, bought, 4)} pts={[0.3, 0.5, 0.35, 0.55, 0.45, 0.7, 0.6, 0.8]} /></g>
      <Grade id="d1y-g" tint="#FFE8C0" tintO={0.08} vig={0.38} />
    </Shot>
  }
  if (shot === 'dipvalley') {
    // # "buying the dip": the chart becomes a real valley; a shopping cart rolls down into it, scooping up glowing shares
    const t = easeInOut(span(f, called, dip + 24))
    const cx = lerp(160, 540, t), cy = 1000 + 300 * Math.sin(Math.PI * Math.min(1, t * 1.0)) * (t < 1 ? 1 : 1)
    return <Shot cam={still()}>
      <Grad id="d1v" top="#8CCEF2" bottom="#E8F6FF" h={1100} />
      {[[200, 300], [700, 220], [900, 420]].map(([x, y], k) => <g key={k} opacity={0.9}><ellipse cx={x} cy={y} rx={110} ry={40} fill="#FFFFFF" /><ellipse cx={x + 60} cy={y - 20} rx={70} ry={36} fill="#FFFFFF" /></g>)}
      <path d="M0 900 L160 980 Q540 1500 920 980 L1080 900 L1080 1920 L0 1920 Z" fill="#7AB86A" />
      <path d="M0 900 L160 980 Q540 1500 920 980 L1080 900" stroke="#4E8A44" strokeWidth={14} fill="none" />
      <path d="M0 1100 L160 1180 Q540 1700 920 1180 L1080 1100 L1080 1920 L0 1920 Z" fill="#5E9A54" />
      {Array.from({ length: 7 }, (_, k) => { const a = 0.15 + k * 0.12, x = 160 + 760 * a, y = 980 + 520 * Math.sin(Math.PI * a) * 0.92
        return <g key={k} opacity={t > a ? 0.25 : 1} transform={`translate(${x} ${y - 40})`}><rect x={-34} y={-24} width={68} height={48} rx={6} fill="#FFFDF6" stroke="#B8A46A" strokeWidth={3} /><text y={10} textAnchor="middle" fill={GRN} style={BB(26)}>SHARE</text></g> })}
      <g transform={`translate(${cx} ${980 + 470 * Math.sin(Math.PI * ((cx - 160) / 760)) - 70})`}><path d="M-80 -60 L80 -60 L60 20 L-60 20 Z" fill="#C8D0D8" stroke="#5A6270" strokeWidth={6} /><path d="M-80 -60 L-110 -100" stroke="#5A6270" strokeWidth={8} />
        {[-40, 40].map((wx) => <circle key={wx} cx={wx} cy={36} r={14} fill="#3A3A42" />)}{Array.from({ length: Math.round(t * 5) }, (_, k) => <rect key={k} x={-56 + k * 22} y={-90 - (k % 2) * 10} width={30} height={34} rx={4} fill="#FFFDF6" stroke="#B8A46A" strokeWidth={2} />)}</g>
      <Cast who="rtStudent" pose={act(f, [[called, 'point', 'smiling'], [dip, 'celebrate', 'smiling']])} at={P(880, 1560, 0.85)} f={f} flip />
      <Grade id="d1v-g" tint="#FFF6D0" tintO={0.06} vig={0.32} />
    </Shot>
  }
  if (shot === 'calendar') {
    // # seven days in a row: a desk calendar of the week, a red down-arrow stamped on each trading day, one after another
    const days = ['THU 12', 'FRI 13', 'MON 16', 'TUE 17', 'WED 18', 'THU 19', 'FRI 20']
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#3A3A4A" /><rect x={0} y={0} width={SW} height={1100} fill="#4A4A5E" />
      {Array.from({ length: 6 }, (_, k) => <rect key={k} x={60 + k * 170} y={120} width={130} height={200} rx={6} fill="#5A5A70" />)}
      <rect x={40} y={420} width={1000} height={760} rx={20} fill="#FFFDF6" stroke={INK} strokeWidth={6} /><rect x={40} y={420} width={1000} height={110} rx={20} fill={RED} /><rect x={40} y={500} width={1000} height={30} fill={RED} />
      <text x={540} y={500} textAnchor="middle" fill="#FFFFFF" style={BB(70, 10)}>NOVEMBER 2026</text>
      {days.map((d, k) => { const x = 110 + (k % 4) * 240, y = 600 + Math.floor(k / 4) * 290, o = on(f, s3 + 4 + k * 5, 4)
        return <g key={d}><rect x={x} y={y} width={200} height={250} rx={10} fill="#F2EEE4" stroke="#C8C0B0" strokeWidth={3} /><text x={x + 18} y={y + 46} fill="#5A5A64" style={BB(38, 3)}>{d}</text>
          <g opacity={o} transform={`translate(${x + 100} ${y + 150}) scale(${0.6 + 0.4 * o})`}><path d="M-34 -60 H34 V10 H70 L0 80 L-70 10 H-34 Z" fill={RED} /></g></g> })}
      <rect x={0} y={1180} width={SW} height={SH - 1180} fill="#6A4A34" /><rect x={0} y={1180} width={SW} height={30} fill="#8A6244" />
      <g transform="translate(860 1420)"><rect x={-50} y={-90} width={100} height={110} rx={10} fill="#E8ECF0" /><path d="M50 -60 Q86 -40 50 -10" stroke="#E8ECF0" strokeWidth={10} fill="none" /></g>
      <Cast who="rtRetired" pose={act(f, [[s3, 'think', 'worried'], [seven, 'facepalm', 'worried']])} at={P(330, 1700, 0.95)} f={f} />
      <Grade id="d1c-g" tint="#FFE0C0" tintO={0.06} vig={0.45} />
    </Shot>
  }
  if (shot === 'hq') {
    // # "Nvidia's boss had quit": the green-lit chip HQ at dusk; inside the glass, an empty CEO chair with a black jacket over it
    return <Shot cam={still()}>
      <Grad id="d1h" top="#1E2A3E" bottom="#3A4A5E" h={1300} />
      <Skyline y={1100} c={['#24304A', '#1E2840']} lit={0.25} seed={9} h={0.7} />
      <path d="M120 1300 L220 500 L860 500 L960 1300 Z" fill="#2A3444" stroke="#4A5A6A" strokeWidth={8} />
      {Array.from({ length: 5 }, (_, r) => Array.from({ length: 6 }, (_, k) => <rect key={`${r}-${k}`} x={250 + k * 100 - r * 6} y={560 + r * 140} width={80} height={110} fill="#3A4A5A" opacity={0.8} />))}
      <rect x={300} y={440} width={480} height={80} rx={10} fill="#14181E" /><text x={540} y={500} textAnchor="middle" fill={NVG} style={BB(64, 14)}>CHIP HQ</text>
      <g transform="translate(540 1000)"><rect x={-200} y={-160} width={400} height={300} rx={8} fill="#FFE8B0" opacity={0.9} /><rect x={-170} y={20} width={340} height={20} fill="#6A4A30" />
        <path d="M-60 -10 L60 -10 L50 90 L-50 90 Z" fill="#2A2A30" /><rect x={-70} y={-90} width={140} height={90} rx={16} fill="#2A2A30" /><path d="M-60 -80 Q0 -40 60 -80 L50 -10 L-50 -10 Z" fill="#141418" />
        <rect x={-30} y={90} width={60} height={30} fill="#3A3A42" /></g>
      <Floor y={1300} a="#4A5460" b="#3E4854" />
      <Cast who="rtBarista" pose={act(f, [[s4, 'phone', 'worried'], [quit, 'shock', 'shocked']])} at={P(850, 1600, 0.85)} f={f} flip />
      <Grade id="d1h-g" tint="#8AE8B0" tintO={0.06} vig={0.5} />
    </Shot>
  }
  if (shot === 'crash') {
    // # on Friday its shares crashed 14 percent: a huge wall screen NVDA −14%, the green line snapping down red
    const t = easeInOut(span(f, crashed, crashed + 20))
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#0E1218" />
      <rect x={50} y={200} width={980} height={820} rx={18} fill="#141A22" stroke="#2A3444" strokeWidth={10} />
      {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M80 ${320 + k * 120} H1000`} stroke="#1E2834" strokeWidth={3} />)}
      <text x={100} y={300} fill="#9ACDE8" style={BB(60, 8)}>NVDA · FRIDAY</text><text x={980} y={300} textAnchor="end" fill={RED} style={BB(110)}>{t > 0.5 ? '−14%' : '...'}</text>
      <path d={`M100 500 L260 480 L400 520 L540 500 L${540 + 160 * Math.min(1, t * 2)} ${500 + 420 * t}`} stroke={t > 0.3 ? RED : GRN} strokeWidth={14} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <rect x={0} y={1060} width={SW} height={SH - 1060} fill="#1A2028" />{Array.from({ length: 4 }, (_, k) => <rect key={k} x={60 + k * 260} y={1100} width={220} height={140} rx={8} fill="#222A34" stroke="#2E3A48" strokeWidth={4} />)}
      {Array.from({ length: 4 }, (_, k) => <path key={k} d={`M${80 + k * 260} 1200 l60 -30 l60 20 l60 40`} stroke={RED} strokeWidth={6} fill="none" />)}
      <rect x={0} y={1300} width={SW} height={50} fill="#2E3844" /><rect x={0} y={1350} width={SW} height={240} fill="#222A34" />{Array.from({ length: 5 }, (_, k) => <g key={k} transform={`translate(${110 + k * 215} 1300)`}><rect x={-80} y={-130} width={160} height={110} rx={8} fill="#14181E" stroke="#3A4656" strokeWidth={4} /><path d={`M-60 -100 l40 20 l30 -10 l50 60`} stroke={RED} strokeWidth={6} fill="none" /><rect x={-10} y={-20} width={20} height={20} fill="#3A4656" /></g>)}
      {(['rtNurse', 'brdA', 'rtStudent', 'fbSell'] as string[]).map((w, k) => <Cast key={w} who={w} pose={act(f, [[crashed, k % 2 ? 'despair' : 'shock', 'shocked']])} at={P(180 + k * 240, 1760, 0.7)} f={f} flip={k > 1} seed={k + 3} />)}
      <Grade id="d1x-g" tint="#FF6A5A" tintO={0.06} vig={0.55} />
    </Shot>
  }
  if (shot === 'split') {
    // # so they sold: four homes in four panels — each investor taps SELL at the same moment
    const who: [string, string, string][] = [['rtNurse', '#D8E8E4', '#B8C8C4'], ['rtStudent', '#F2E6D0', '#B88A5A'], ['rtRetired', '#E8DCC8', '#9A7A5A'], ['rtBarista', '#F4D8C0', '#8A5A3A']]
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill={INK} />
      {who.map(([w, wall, floor], k) => { const x = (k % 2) * 540, y = 140 + Math.floor(k / 2) * 760, pr = on(f, sold5 - 2 + k * 3, 3)
        return <g key={w}><defs><clipPath id={`d1s-${k}`}><rect x={x + 10} y={y} width={520} height={740} rx={14} /></clipPath></defs>
          <g clipPath={`url(#d1s-${k})`}><rect x={x} y={y} width={540} height={760} fill={wall} /><rect x={x} y={y + 520} width={540} height={240} fill={floor} />
            <rect x={x + 40} y={y + 60} width={180} height={150} rx={6} fill="#9ACDE8" stroke="#FFFFFF" strokeWidth={8} />
            {k === 1 && <rect x={x + 300} y={y + 80} width={180} height={240} rx={6} fill="#5A7AB8" />}{k === 2 && <circle cx={x + 420} cy={y + 140} r={60} fill="#FFFFFF" stroke={INK} strokeWidth={6} />}
            {k === 3 && <g><rect x={x + 280} y={y + 300} width={240} height={60} rx={6} fill="#6A4A30" /><rect x={x + 310} y={y + 230} width={60} height={70} rx={8} fill="#C8D0D8" /></g>}
            <Cast who={w} pose={act(f, [[s5, 'phone', 'worried']])} at={P(x + 200, y + 700, 0.62)} f={f} seed={k + 1} />
            <g transform={`translate(${x + 420} ${y + 500}) scale(0.4) rotate(6)`}><Phone x={0} y={0} val="SELL" press={pr} /></g></g></g> })}
      <Grade id="d1s-g" tint="#FFFFFF" tintO={0.03} vig={0.3} />
    </Shot>
  }
  if (shot === 'servers') {
    // # one of the biggest trading platforms: a vast hall of server racks; streams of red SELL orders pour out of every rack
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#0A1220" />
      {Array.from({ length: 5 }, (_, r) => Array.from({ length: 6 }, (_, k) => { const s = 0.5 + r * 0.14, x = 80 + k * 190 * s + (1 - s) * 400, y = 300 + r * 200
        return <g key={`${r}-${k}`} transform={`translate(${x} ${y}) scale(${s})`}><rect x={-70} y={-160} width={140} height={320} rx={8} fill="#18243A" stroke="#2A3A5A" strokeWidth={4} />
          {Array.from({ length: 8 }, (_, j) => <rect key={j} x={-56} y={-146 + j * 38} width={112} height={26} rx={4} fill="#22324E" />)}{Array.from({ length: 8 }, (_, j) => <circle key={j} cx={44} cy={-133 + j * 38} r={5} fill={rnd(r * 9 + k * 3 + j) > 0.4 ? RED : '#3A5A8A'} />)}</g> }))}
      {Array.from({ length: 14 }, (_, k) => { const y = 1300 + ((k * 90 + (f - s5) * 6) % 500)
        return <g key={k} transform={`translate(${120 + (k % 5) * 200} ${y}) rotate(${(rnd(k) - 0.5) * 20})`} opacity={on(f, platforms, 6)}><rect x={-60} y={-24} width={120} height={48} rx={6} fill={RED} /><text y={10} textAnchor="middle" fill="#FFFFFF" style={BB(30, 3)}>SELL</text></g> })}
      <LightPool id="d1sv-l" x={540} y={900} rx={600} ry={500} color="#4A7AFF" o={0.25} />
      <Grade id="d1sv-g" tint="#4A6AFF" tintO={0.08} vig={0.6} />
    </Shot>
  }
  if (shot === 'dump') {
    // # about $3 billion in a single day: a dump truck tips a mountain of share certificates into a pit, a counter reads $3 BILLION
    const t = easeInOut(span(f, dumped, single + 20))
    return <Shot cam={still()}>
      <Grad id="d1d" top="#C8B8A0" bottom="#E8DCC8" h={1200} />
      <path d="M0 1000 Q300 920 540 980 Q800 900 1080 960 L1080 1920 L0 1920 Z" fill="#A89070" />
      <path d="M140 1300 Q540 1180 940 1300 L860 1700 L220 1700 Z" fill="#6A5440" />
      {Array.from({ length: Math.round(10 + t * 30) }, (_, k) => <rect key={k} x={260 + rnd(k) * 520} y={1560 - rnd(k + 5) * 260 * (0.3 + t)} width={90} height={56} rx={4} fill="#F6EED8" stroke="#B8A46A" strokeWidth={3} transform={`rotate(${(rnd(k + 2) - 0.5) * 60} ${300 + rnd(k) * 480} ${1500})`} />)}
      <g transform={`translate(760 1060) rotate(${-24 * t})`}><rect x={-60} y={-200} width={420} height={220} rx={10} fill={GOLD} stroke="#8A6A1A" strokeWidth={6} /><rect x={-260} y={-120} width={200} height={140} rx={10} fill="#E8A030" stroke="#8A6A1A" strokeWidth={6} /><rect x={-240} y={-100} width={90} height={60} rx={6} fill="#9ACDE8" />
        {[-180, 80, 260].map((wx) => <circle key={wx} cx={wx} cy={40} r={44} fill="#2A2A30" />)}</g>
      <g opacity={on(f, bil5 - 2, 6)} transform={`translate(540 380) scale(${0.85 + 0.15 * on(f, bil5 - 2, 8)})`}><rect x={-360} y={-90} width={720} height={180} rx={20} fill="#FFFDF6" stroke={INK} strokeWidth={6} /><text y={-20} textAnchor="middle" fill="#6A6A74" style={BB(40, 8)}>SOLD IN ONE DAY</text><text y={60} textAnchor="middle" fill={RED} style={BB(96, 4)}>{`$${(3 * Math.min(1, t * 1.2)).toFixed(1)} BILLION`}</text></g>
      <Grade id="d1d-g" tint="#FFE0B0" tintO={0.08} vig={0.42} />
    </Shot>
  }
  if (shot === 'dock') {
    // # five times the normal selling: at a loading dock one crate marked NORMAL DAY sits beside a stack of five marked FRIDAY
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#5A6470" />{Array.from({ length: 3 }, (_, k) => <g key={k}><rect x={60 + k * 340} y={200} width={280} height={700} rx={6} fill="#4A525C" />{Array.from({ length: 10 }, (_, j) => <rect key={j} x={70 + k * 340} y={220 + j * 68} width={260} height={8} fill="#5A6470" />)}</g>)}
      <rect x={0} y={900} width={SW} height={80} fill="#F2B83A" />{Array.from({ length: 12 }, (_, k) => <path key={k} d={`M${k * 100} 900 l50 80`} stroke="#2A2A30" strokeWidth={22} />)}
      <Floor y={980} a="#8A8A92" b="#7A7A82" />
      <g transform="translate(260 1500)"><rect x={-110} y={-200} width={220} height={200} rx={8} fill="#B8864A" stroke="#7A5A30" strokeWidth={6} /><path d="M-110 -100 H110" stroke="#7A5A30" strokeWidth={5} /><text y={-130} textAnchor="middle" fill="#3A2A14" style={BB(40, 3)}>SELL</text>
        <text y={70} textAnchor="middle" fill="#FFFFFF" style={BB(46, 4)}>NORMAL DAY</text></g>
      {Array.from({ length: 5 }, (_, k) => <g key={k} opacity={on(f, five + k * 3 - 6, 4)} transform={`translate(${k < 3 ? 610 + k * 225 : 722 + (k - 3) * 225} ${k < 3 ? 1500 : 1300})`}><rect x={-110} y={-200} width={220} height={200} rx={8} fill="#B8864A" stroke="#7A5A30" strokeWidth={6} /><path d="M-110 -100 H110" stroke="#7A5A30" strokeWidth={5} /><text y={-130} textAnchor="middle" fill="#3A2A14" style={BB(40, 3)}>SELL</text></g>)}
      <text x={835} y={1570} textAnchor="middle" fill="#FFFFFF" style={BB(46, 4)}>FRIDAY</text>
      <Grade id="d1k-g" tint="#FFE8C0" tintO={0.05} vig={0.4} />
    </Shot>
  }
  if (shot === 'kitchen') {
    // # it felt safe: the retired man closes the app, settles into his armchair with a blanket and tea while rain hits the window
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#E8DCC8" />{Array.from({ length: 12 }, (_, k) => <rect key={k} x={k * 90} y={0} width={45} height={1300} fill="#E2D4BE" />)}
      <g><rect x={540} y={180} width={460} height={560} rx={10} fill="#5A6A80" stroke="#FFFFFF" strokeWidth={18} /><path d="M770 180 V740 M540 460 H1000" stroke="#FFFFFF" strokeWidth={12} /><g transform="translate(540 180)"><Rain f={f} n={30} o={0.55} y1={560} /></g></g>
      <rect x={80} y={220} width={300} height={220} rx={8} fill="#C8A04A" /><rect x={96} y={236} width={268} height={188} fill="#9AB8A0" />
      <Floor y={1300} a="#A07A5A" b="#8A6A4A" />
      <path d="M150 1100 Q150 960 300 960 L560 960 Q710 960 710 1100 L710 1560 L150 1560 Z" fill="#8A3A3A" /><rect x={110} y={1180} width={110} height={380} rx={40} fill="#7A2E2E" /><rect x={640} y={1180} width={110} height={380} rx={40} fill="#7A2E2E" />
      <Cast who="rtRetired" pose={act(f, [[s7, { ...sit2(), expression: 'smiling' }]])} at={P(430, 1560, 1.0)} f={f} />
      <path d="M250 1330 Q430 1290 610 1330 L630 1520 L230 1520 Z" fill="#E8C86A" opacity={0.95} />{Array.from({ length: 5 }, (_, k) => <path key={k} d={`M${260 + k * 80} 1330 L${250 + k * 84} 1520`} stroke="#D8B04A" strokeWidth={6} />)}
      <g transform="translate(880 1380)"><rect x={-90} y={-20} width={180} height={20} fill="#6A4A30" /><rect x={-10} y={0} width={20} height={180} fill="#6A4A30" /><rect x={-30} y={-80} width={60} height={60} rx={8} fill="#FFFFFF" /><path d="M-10 -100 q10 -20 0 -40" stroke="#FFFFFF" strokeWidth={4} fill="none" opacity={0.6} /></g>
      <Grade id="d1k2-g" tint="#FFD8A0" tintO={0.1} vig={0.45} />
    </Shot>
  }
  // # "get out now, before it gets worse": rain over a stadium-shaped MARKET; the four investors hurry out of the exit under umbrellas
  return <Shot cam={still()}>
    <Grad id="d1e" top="#4A5468" bottom="#7A8498" h={1300} />
    {[[200, 260], [600, 200], [900, 300]].map(([x, y], k) => <g key={k}><ellipse cx={x} cy={y} rx={200} ry={70} fill="#3A4254" /><ellipse cx={x + 90} cy={y - 30} rx={130} ry={60} fill="#3A4254" /></g>)}
    <g opacity={on(f, worse - 2, 3) * (1 - on(f, worse + 8, 6) * 0.7)}><path d="M640 300 L600 420 L650 420 L610 560" stroke="#FFF6C8" strokeWidth={10} fill="none" /></g>
    <path d="M60 1300 L120 700 Q540 560 960 700 L1020 1300 Z" fill="#6A7488" stroke="#4A5468" strokeWidth={10} /><rect x={300} y={720} width={480} height={90} rx={10} fill="#2A3040" /><text x={540} y={790} textAnchor="middle" fill="#E8ECF0" style={BB(70, 14)}>THE MARKET</text>
    {Array.from({ length: 8 }, (_, k) => <rect key={k} x={160 + k * 100} y={880} width={60} height={300} rx={4} fill="#5A6478" />)}
    <rect x={430} y={1000} width={220} height={300} rx={10} fill="#1E2430" /><rect x={470} y={950} width={140} height={44} rx={6} fill={GRN} /><text x={540} y={984} textAnchor="middle" fill="#FFFFFF" style={BB(36, 6)}>EXIT</text>
    <Floor y={1300} a="#5A5E6A" b="#4E525E" />
    {([['rtNurse', 220], ['rtStudent', 420], ['rtRetired', 660], ['rtBarista', 860]] as [string, number][]).map(([w, x], k) => <g key={w}>
      <Cast who={w} pose={act(f, [[get, k % 2 ? 'walkA' : 'walkB', 'worried', k % 2 ? 'walkB' : 'walkA', 10]])} at={P(x + (f - get) * (k < 2 ? -1.5 : 1.5), 1600, 0.72)} f={f} flip={k < 2} seed={k + 1} />
      <path d={`M${x + (f - get) * (k < 2 ? -1.5 : 1.5) - 90} 1290 Q${x + (f - get) * (k < 2 ? -1.5 : 1.5)} 1190 ${x + (f - get) * (k < 2 ? -1.5 : 1.5) + 90} 1290 Z`} fill={['#E0483C', '#2E6AB8', '#F2B83A', '#2EA898'][k]} /></g>)}
    <Rain f={f} n={90} o={0.4} />
    <Grade id="d1e-g" tint="#8AA0C8" tintO={0.08} vig={0.5} />
  </Shot>
}
// # a relaxed sit with the phone down
function sit2() { return { head: 4, lean: -4, bob: 0, expression: 'smiling' as const, r: { sh: 10, el: -60, up: 0.9, fo: 0.8, hand: 'hold' as const }, l: { sh: -4, el: 40, up: 0.9, fo: 0.75, hand: 'rest' as const }, rl: { hip: -24, knee: 26, up: 0.42, lo: 0.96 }, ll: { hip: 24, knee: -26, up: 0.42, lo: 0.96 } } }

// ============================================================ D2 — Monday: the founder's back, the jump, the rally leaves without them (s8–s11)
const DsTurn: React.FC<PieceProps> = ({ f, c }) => {
  const s8 = c('s8'), nvidia8 = c('s8:nvidia')
  const s9 = c('s9'), shot9 = c('s9:shot')
  const s10 = c('s10'), jumped = c('s10:jumped'), best = c('s10:best'), half = c('s10:half')
  const s11 = c('s11'), missed = c('s11:missed')
  const shot = cut(f, [[s8, 'sunrise'], [nvidia8, 'welcome'], [s9, 'rocket'], [s10, 'square'], [best, 'months'], [s11, 'platform']])

  if (shot === 'sunrise') {
    // # then came Monday: sunrise over the city; a giant calendar on a rooftop flips from FRI 20 to MON 23
    const flip = easeInOut(span(f, s8 + 4, s8 + 18))
    return <Shot cam={still()}>
      <Grad id="d2s" top="#FFB27A" bottom="#FFE8B8" h={1300} />
      <circle cx={540} cy={1000} r={260} fill="#FFE08A" /><LightPool id="d2s-l" x={540} y={1000} rx={700} ry={500} color="#FFF0B0" o={0.5} />
      <Skyline y={1300} c={['#C87A6A', '#B86A5A']} win="#FFF0C8" lit={0.2} seed={14} />
      <g transform="translate(540 620)"><rect x={-20} y={170} width={40} height={300} fill="#5A4A4A" />
        {flip < 0.5 ? <g transform={`scale(1 ${1 - flip * 2})`}><CalPage x={0} y={0} s={1.2} mon="NOV" day="20" dow="FRIDAY" /></g> : <g transform={`scale(1 ${(flip - 0.5) * 2})`}><CalPage x={0} y={0} s={1.2} mon="NOV" day="23" dow="MONDAY" col={GRN} /></g>}</g>
      <Floor y={1300} a="#C8A890" b="#B89880" />
      <Cast who="rtBarista" pose={act(f, [[s8, 'idle', 'neutral'], [s8 + 20, 'lookFar', 'thinking']])} at={P(800, 1600, 0.85)} f={f} flip />
      <g transform="translate(260 1560)"><rect x={-90} y={-160} width={180} height={160} rx={10} fill="#8A5A3A" /><rect x={-110} y={-180} width={220} height={30} rx={8} fill="#6A4A2A" /><text y={-70} textAnchor="middle" fill="#FFF0D8" style={BB(40, 4)}>CAFÉ</text></g>
      <Grade id="d2s-g" tint="#FFD090" tintO={0.1} vig={0.35} />
    </Shot>
  }
  if (shot === 'welcome') {
    // # Nvidia brought its founder back: the chip HQ in morning light, staff crowd the doors and cheer as he walks in
    return <Shot cam={still()}>
      <Grad id="d2w" top="#9ACDE8" bottom="#E8F6FF" h={1300} />
      <path d="M120 1300 L220 380 L860 380 L960 1300 Z" fill="#5A6A7A" stroke="#3A4A5A" strokeWidth={8} />
      {Array.from({ length: 6 }, (_, r) => Array.from({ length: 6 }, (_, k) => <rect key={`${r}-${k}`} x={250 + k * 100 - r * 5} y={440 + r * 130} width={80} height={100} fill="#BFE4FF" opacity={0.85} />))}
      <rect x={300} y={320} width={480} height={80} rx={10} fill="#14181E" /><text x={540} y={380} textAnchor="middle" fill={NVG} style={BB(64, 14)}>CHIP HQ</text>
      <rect x={420} y={1080} width={240} height={220} rx={8} fill="#2A3444" />
      <Floor y={1300} a="#B8C0C8" b="#A8B0B8" />
      {Array.from({ length: 16 }, (_, k) => { const x = 80 + (k % 8) * 128 + (k > 7 ? 64 : 0), y = 1480 + (k > 7 ? 120 : 0)
        return k % 8 === 3 || k % 8 === 4 ? null : <g key={k} transform={`translate(${x} ${y})`}><rect x={-26} y={-150} width={52} height={150} rx={20} fill={['#3A6ABA', '#E8A07A', '#5A8A5A', '#8A5AA8'][k % 4]} /><circle cy={-180} r={32} fill={['#F0C8A4', '#8A5A3E', '#D8A47E', '#F4D0AE'][k % 4]} />
          <path d={`M-24 -130 L${-50 - 10 * (k % 3)} -230`} stroke={['#3A6ABA', '#E8A07A', '#5A8A5A', '#8A5AA8'][k % 4]} strokeWidth={16} strokeLinecap="round" /></g> })}
      <Cast who="jensen" pose={act(f, [[nvidia8, 'walkA', 'smiling', 'walkB', 10]])} at={P(540, 1360, 0.6)} f={f} />
      {Array.from({ length: 24 }, (_, k) => <rect key={k} x={rnd(k) * SW} y={-60 + rnd(k + 4) * 300 + Math.max(0, f - nvidia8) * (5 + rnd(k) * 3)} width={14} height={22} fill={[GOLD, GRN, '#FFFFFF', '#E0483C'][k % 4]} transform={`rotate(${rnd(k) * 90} ${rnd(k) * SW} 600)`} />)}
      <Grade id="d2w-g" tint="#FFF6D0" tintO={0.06} vig={0.32} />
    </Shot>
  }
  if (shot === 'rocket') {
    // # its shares shot up about 30%: the price line on a giant screen turns into a rocket trail climbing off the top
    const t = easeInOut(span(f, s9, shot9 + 30))
    return <Shot cam={still()}>
      <Grad id="d2r" top="#0A1A2E" bottom="#1E3A5A" />
      {Array.from({ length: 70 }, (_, k) => <circle key={k} cx={rnd(k) * SW} cy={rnd(k + 7) * 1300} r={2 + rnd(k + 3) * 3} fill="#FFFFFF" opacity={0.6} />)}<circle cx={880} cy={260} r={80} fill="#E8E2C8" /><circle cx={850} cy={240} r={16} fill="#C8C2A8" />
      {[[180, 640], [760, 820], [420, 1060]].map(([x, y], k) => <g key={k} opacity={0.35}><ellipse cx={x} cy={y} rx={160} ry={40} fill="#8AA0C8" /><ellipse cx={x + 70} cy={y - 20} rx={100} ry={36} fill="#8AA0C8" /></g>)}
      {Array.from({ length: 11 }, (_, k) => <rect key={k} x={k * 100 - 10} y={1500 - (120 + rnd(k + 40) * 220)} width={90} height={120 + rnd(k + 40) * 220} fill="#10203A" />)}{Array.from({ length: 40 }, (_, k) => <rect key={k} x={rnd(k + 60) * SW} y={1300 + rnd(k + 70) * 180} width={12} height={18} fill="#FFD88A" opacity={0.7} />)}
      <path d={`M80 1400 L240 1380 L380 1420 L${380 + 520 * t} ${1420 - 1100 * t}`} stroke={GRN} strokeWidth={16} fill="none" strokeLinecap="round" />
      <g transform={`translate(${380 + 520 * t} ${1420 - 1100 * t}) rotate(40)`}><path d="M0 -90 Q40 -40 36 40 L-36 40 Q-40 -40 0 -90 Z" fill="#E8ECF0" stroke={INK} strokeWidth={5} /><circle cy={-20} r={16} fill="#9ACDE8" stroke={INK} strokeWidth={4} />
        <path d="M-36 20 L-60 60 L-30 50 Z M36 20 L60 60 L30 50 Z" fill={RED} /><path d={`M-20 44 Q0 120 20 44 Z`} fill={GOLD} /></g>
      <g transform="translate(300 300)"><rect x={-220} y={-80} width={440} height={160} rx={16} fill="#FFFDF6" stroke={INK} strokeWidth={6} /><text y={-16} textAnchor="middle" fill="#6A6A74" style={BB(40, 8)}>NVDA · MONDAY</text><text y={60} textAnchor="middle" fill={GRN} style={BB(80)}>{`+${Math.round(30 * t)}%`}</text></g>
      <rect x={0} y={1500} width={SW} height={420} fill="#14243A" /><g transform="translate(150 1500)"><path d="M-60 0 L-20 -420 L20 -420 L60 0" stroke="#6A7A9A" strokeWidth={10} fill="none" />{Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${-56 + k * 5} ${-k * 52} L${56 - k * 5} ${-k * 52 - 52}`} stroke="#6A7A9A" strokeWidth={6} />)}</g>{Array.from({ length: 30 }, (_, k) => <rect key={`w${k}`} x={60 + (k % 10) * 100} y={1560 + Math.floor(k / 10) * 60} width={60} height={34} rx={4} fill="#22385A" />)}{Array.from({ length: 6 }, (_, k) => <rect key={k} x={40 + k * 175} y={1540} width={150} height={100} rx={6} fill="#1E3450" />)}
      <Grade id="d2r-g" tint="#4AE88A" tintO={0.05} vig={0.5} />
    </Shot>
  }
  if (shot === 'square') {
    // # the whole market jumped 4.7%: a city square of billboards, every screen flips green, S&P 500 +4.7%
    const g = on(f, jumped - 2, 6)
    return <Shot cam={still()}>
      <Grad id="d2q" top="#2A3A5A" bottom="#5A6A8A" h={1300} />
      {[[60, 160, 300, 420], [400, 120, 300, 300], [740, 160, 300, 420], [400, 470, 300, 250]].map(([x, y, w, h], k) => <g key={k}><rect x={x} y={y} width={w} height={h} rx={8} fill="#14181E" stroke="#3A4A5A" strokeWidth={6} />
        <rect x={x + 14} y={y + 14} width={w - 28} height={h - 28} fill={g > 0.5 ? '#0E3A22' : '#3A1414'} />
        <path d={`M${x + 30} ${y + h - 50} L${x + w / 3} ${y + h - 80} L${x + w / 2} ${y + h - 60} L${x + w - 30} ${y + 60}`} stroke={g > 0.5 ? GRN : RED} strokeWidth={8} fill="none" opacity={g > 0.5 ? 1 : 0.4} />
        <text x={x + w / 2} y={y + 70} textAnchor="middle" fill="#FFFFFF" style={BB(40, 4)}>{['DOW', 'S&P 500', 'NASDAQ', 'S&P 500'][k]}</text></g>)}
      <g opacity={g} transform="translate(550 620)"><text textAnchor="middle" fill="#6AF2A8" style={BB(110)}>+4.7%</text></g>
      <Skyline y={1300} c={['#2A3448', '#22293A']} lit={0.4} seed={21} h={0.6} />
      <Floor y={1300} a="#6A6E7A" b="#5E626E" />
      <Crowd n={9} x0={80} x1={1000} y={1680} s={0.75} colors={['#3A6ABA', '#E8A07A', '#5A8A5A', '#8A5AA8', '#D8A030']} />
      <Grade id="d2q-g" tint="#6AF2A8" tintO={g * 0.06} vig={0.45} />
    </Shot>
  }
  if (shot === 'months') {
    // # its best day in more than a year and a half: a wall of 19 monthly pages from APR 2025; only NOV 2026 gets a gold star
    const mons = ['APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC', 'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV']
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#F2EADA" />
      {mons.map((m, k) => { const x = 90 + (k % 5) * 180, y = 140 + Math.floor(k / 5) * 245, yr = k < 9 ? '2025' : '2026', last = k === mons.length - 1
        return <g key={k} opacity={on(f, best - 20 + k, 3)}><rect x={x} y={y} width={150} height={220} rx={8} fill="#FFFDF6" stroke={last ? GOLD : '#C8C0B0'} strokeWidth={last ? 10 : 3} /><rect x={x} y={y} width={150} height={56} rx={8} fill={last ? GRN : '#8A94A4'} />
          <text x={x + 75} y={y + 42} textAnchor="middle" fill="#FFFFFF" style={BB(36, 4)}>{m}</text><text x={x + 75} y={y + 140} textAnchor="middle" fill="#6A6A74" style={BB(40, 2)}>{yr}</text>
          {last && <path opacity={on(f, half - 2, 5)} d={`M${x + 75} ${y + 150} l14 30 l32 4 l-24 22 l6 32 l-28 -16 l-28 16 l6 -32 l-24 -22 l32 -4 Z`} fill={GOLD} stroke="#8A6A1A" strokeWidth={3} />}</g> })}
      <Floor y={1300} a="#C8B090" b="#B8A080" />
      <Cast who="rtStudent" pose={act(f, [[best, 'pointUp', 'shocked']])} at={P(540, 1680, 0.72)} f={f} />
      <Grade id="d2m-g" tint="#FFF0D0" tintO={0.06} vig={0.35} />
    </Shot>
  }
  // # the people who sold on Friday missed all of it: a train marked MONDAY RALLY pulls out of the station; the four stand on the platform
  const t = easeInOut(span(f, missed - 6, missed + 50))
  return <Shot cam={still()}>
    <rect width={SW} height={SH} fill="#C8D0D8" /><path d="M0 0 H1080 V200 L540 120 L0 200 Z" fill="#8A929E" />{Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${k * 216} 200 L540 120`} stroke="#6A727E" strokeWidth={6} />)}
    <rect x={380} y={240} width={320} height={110} rx={10} fill="#1E2430" /><text x={540} y={310} textAnchor="middle" fill={GOLD} style={BB(48, 6)}>PLATFORM 1</text>
    <g transform={`translate(${-400 * t} 0)`}><rect x={60} y={560} width={1000} height={420} rx={40} fill={GRN} stroke="#1E6A3E" strokeWidth={8} /><rect x={60} y={900} width={1000} height={30} fill="#1E6A3E" />
      {Array.from({ length: 4 }, (_, k) => <g key={k}><rect x={120 + k * 230} y={620} width={180} height={140} rx={12} fill="#BFE4FF" />{k < 3 && <g><circle cx={180 + k * 230} cy={700} r={24} fill="#F0C8A4" /><circle cx={250 + k * 230} cy={706} r={22} fill="#8A5A3E" /></g>}</g>)}
      <text x={560} y={870} textAnchor="middle" fill="#FFFFFF" style={BB(80, 12)}>MONDAY RALLY</text></g>
    <rect x={0} y={1000} width={SW} height={40} fill="#3A3A42" /><rect x={0} y={1040} width={SW} height={120} fill="#5A5A62" />
    <Floor y={1160} a="#A8A8B0" b="#98989F" /><rect x={0} y={1160} width={SW} height={30} fill="#F2B83A" />
    {([['rtNurse', 200], ['rtStudent', 420], ['rtRetired', 640], ['rtBarista', 860]] as [string, number][]).map(([w, x], k) =>
      <Cast key={w} who={w} pose={act(f, [[s11, 'idle', 'worried'], [missed, k % 2 ? 'despair' : 'shrug', 'worried']])} at={P(x, 1600, 0.85)} f={f} flip={k > 1} seed={k + 1} />)}
    <Grade id="d2p-g" tint="#E8F0FF" tintO={0.05} vig={0.4} />
  </Shot>
}

// ============================================================ D3 — it keeps happening; best days beside worst; the jar; the takeaway (s12–s18)
const DsLesson: React.FC<PieceProps> = ({ f, c }) => {
  const s12 = c('s12'), keeps = c('s12:keeps')
  const s13 = c('s13'), seven13 = c('s13:seven'), best13 = c('s13:best'), weeks = c('s13:weeks')
  const s14 = c('s14'), next14 = c('s14:next')
  const s15 = c('s15'), twenty15 = c('s15:twenty'), grew = c('s15:grew')
  const s16 = c('s16'), have = c('s16:have')
  const s17 = c('s17'), pain = c('s17:pain'), recovery = c('s17:recovery')
  const s18 = c('s18'), best18 = c('s18:best'), right18 = c('s18:right'), give = c('s18:give')
  const shot = cut(f, [[s12, 'dice'], [keeps, 'loop'], [s13, 'archive'], [seven13, 'timeline'], [s14, 'street'], [s15, 'jar'], [grew, 'bigjar'], [s16, 'scissors'], [have, 'twojars'],
    [s17, 'road'], [s18, 'busstop2']])

  if (shot === 'dice') {
    // # "this wasn't bad luck": a felt dice table, the dice tumble — then a big red X stamps across the table
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#2A1A1A" />{Array.from({ length: 48 }, (_, k) => <path key={`wp${k}`} d={`M${(k % 8) * 140 + (Math.floor(k / 8) % 2) * 70} ${Math.floor(k / 8) * 110} l40 50 l-40 50 l-40 -50 Z`} fill="#3A2222" />)}<LightPool id="d3d-l" x={540} y={900} rx={600} ry={500} color="#FFD890" o={0.35} />
      <path d="M60 600 Q540 420 1020 600 L1020 1400 Q540 1560 60 1400 Z" fill="#1E6A3E" stroke="#6A3A1A" strokeWidth={30} />
      {[[440, 900, 20], [620, 960, -14]].map(([x, y, r], k) => <g key={k} transform={`translate(${x} ${y - 80 * (1 - on(f, s12 + 4 + k * 3, 8))}) rotate(${r + 200 * (1 - on(f, s12 + 4 + k * 3, 8))})`}><rect x={-60} y={-60} width={120} height={120} rx={18} fill="#FFFDF6" stroke={INK} strokeWidth={5} />
        {(k ? [[-30, -30], [30, 30]] : [[-30, -30], [0, 0], [30, 30]]).map(([px, py], j) => <circle key={j} cx={px} cy={py} r={12} fill={INK} />)}</g>)}
      <g opacity={on(f, s12 + 22, 4)} stroke={RED} strokeWidth={34} strokeLinecap="round"><path d="M300 720 L780 1180" /><path d="M780 720 L300 1180" /></g>
      <rect x={0} y={1480} width={SW} height={440} fill="#1A1010" />{Array.from({ length: 5 }, (_, k) => <g key={k} transform={`translate(${140 + k * 200} 1500)`}><rect x={-70} y={-280} width={140} height={280} rx={16} fill={['#8A1E2E', '#2E4A8A', '#8A6A1E'][k % 3]} stroke="#C8A04A" strokeWidth={5} /><rect x={-50} y={-240} width={100} height={70} rx={6} fill="#FFF6D6" />{[0, 1, 2].map((j) => <circle key={j} cx={-30 + j * 30} cy={-205} r={11} fill={[RED, GOLD, GRN][(j + k) % 3]} />)}<rect x={60} y={-220} width={10} height={60} fill="#C8C8D0" /></g>)}
      {[[230, 1250, RED], [300, 1270, '#2E4A8A'], [800, 1260, GOLD], [860, 1280, '#FFFFFF']].map(([x, y, col], k) => <g key={k}>{Array.from({ length: 5 }, (_, j) => <ellipse key={j} cx={x as number} cy={(y as number) - j * 12} rx={36} ry={12} fill={col as string} stroke="#3A2A1A" strokeWidth={2} />)}</g>)}
      <path d="M540 0 V260" stroke="#3A2A1A" strokeWidth={6} /><path d="M420 320 L660 320 L600 260 L480 260 Z" fill="#C8A04A" />
      <Grade id="d3d-g" tint="#FFB060" tintO={0.08} vig={0.6} />
    </Shot>
  }
  if (shot === 'loop') {
    // # it keeps happening: a station clock tower and the same RALLY train leaving again and again, new small figures left on the platform each time
    return <Shot cam={still()}>
      <Grad id="d3l" top="#6A7A9A" bottom="#C8D0DC" h={1200} />
      <g transform="translate(540 420)"><rect x={-90} y={-60} width={180} height={700} fill="#8A7A6A" /><circle r={120} fill="#FFFDF6" stroke={INK} strokeWidth={10} /><path d={`M0 0 L${60 * Math.cos(-1.6 + 2 * span(f, keeps, keeps + 40))} ${60 * Math.sin(-1.6 + 2 * span(f, keeps, keeps + 40))} M0 0 L${90 * Math.cos(-1.6 + 12 * span(f, keeps, keeps + 40))} ${90 * Math.sin(-1.6 + 12 * span(f, keeps, keeps + 40))}`} stroke={INK} strokeWidth={8} strokeLinecap="round" /></g>
      {[0, 1, 2].map((k) => { const tx = lerp(1100, -700, span(f, keeps + k * 14, keeps + k * 14 + 40))
        return <g key={k} transform={`translate(${tx} ${1000 + k * 0})`}><rect x={0} y={0} width={600} height={240} rx={30} fill={GRN} stroke="#1E6A3E" strokeWidth={6} />{[0, 1, 2].map((w) => <rect key={w} x={40 + w * 180} y={30} width={140} height={90} rx={10} fill="#BFE4FF" />)}<path d="M240 200 l60 -50 l60 50 Z" fill="#FFFFFF" /></g> })}
      <rect x={0} y={1240} width={SW} height={40} fill="#3A3A42" />
      <Floor y={1280} a="#A8A8B0" b="#98989F" />
      {Array.from({ length: 6 }, (_, k) => <Cast key={k} who={['rtNurse', 'rtStudent', 'rtRetired', 'rtBarista'][k % 4]} pose={act(f, [[keeps, 'shrug', 'worried']])} at={P(110 + k * 170, 1560, 0.55)} f={f} seed={k + 2} />)}
      <Grade id="d3l-g" tint="#E8F0FF" tintO={0.05} vig={0.4} />
    </Shot>
  }
  if (shot === 'archive') {
    // # J.P. Morgan looked at twenty years: an analyst in a research archive, twenty yearly binders 2005–2024 on the shelves
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#2A3A54" />
      {[0, 1].map((r) => <g key={r}><rect x={60} y={200 + r * 380} width={960} height={20} fill="#6A4A30" />{Array.from({ length: 10 }, (_, k) => { 
        return <g key={k} opacity={on(f, s13 + 2 + (r * 10 + k), 3)}><rect x={80 + k * 93} y={260 + r * 380} width={80} height={300} rx={6} fill={['#3A6ABA', '#C8A04A', '#2EA898', '#8A5AA8'][(r * 10 + k) % 4]} /><rect x={96 + k * 93} y={300 + r * 380} width={48} height={14} rx={4} fill="#FFFFFF" opacity={0.8} /><rect x={96 + k * 93} y={470 + r * 380} width={48} height={50} rx={6} fill="#FFFDF6" opacity={0.9} /></g> })}</g>)}<rect x={420} y={222} width={240} height={34} rx={6} fill="#FFFDF6" /><text x={540} y={250} textAnchor="middle" fill={INK} style={BB(32, 4)}>2005 – 2014</text><rect x={420} y={602} width={240} height={34} rx={6} fill="#FFFDF6" /><text x={540} y={630} textAnchor="middle" fill={INK} style={BB(32, 4)}>2015 – 2024</text>
      <rect x={60} y={960} width={960} height={20} fill="#6A4A30" />
      <Floor y={1300} a="#5A4A3A" b="#4A3C2E" />
      <rect x={180} y={1260} width={720} height={40} rx={8} fill="#8A6A4A" /><rect x={220} y={1300} width={30} height={260} fill="#6A4A30" /><rect x={830} y={1300} width={30} height={260} fill="#6A4A30" />
      <g transform="translate(700 1200)"><rect x={-130} y={-50} width={260} height={60} rx={6} fill="#F6EED8" stroke="#B8A46A" strokeWidth={3} />{[0, 1, 2].map((k) => <rect key={k} x={-110} y={-36 + k * 14} width={200 - k * 30} height={6} fill="#C8BC94" />)}</g>
      <Cast who="brdA" pose={act(f, [[s13, 'read', 'thinking']])} at={P(400, 1560, 0.9)} f={f} />
      <Grade id="d3a-g" tint="#FFE0A0" tintO={0.08} vig={0.5} />
    </Shot>
  }
  if (shot === 'timeline') {
    // # seven of the ten best days came within two weeks of the ten worst: a long wall timeline, ten red worst-day bars and
    // # ten green best-day bars — seven green bars sit right beside red ones, each pair bracketed
    const worst = [0.08, 0.14, 0.17, 0.42, 0.44, 0.46, 0.48, 0.71, 0.73, 0.92]
    const bestNear = [0.1, 0.16, 0.19, 0.45, 0.47, 0.5, 0.75], bestFar = [0.3, 0.6, 0.85]
    const X = (v: number) => 80 + v * 920
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#F2EEE6" />
      <rect x={40} y={300} width={1000} height={900} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><path d="M80 760 H1000" stroke={INK} strokeWidth={6} />
      <text x={80} y={380} fill="#6A6A74" style={BB(44, 6)}>S&P 500 · 20 YEARS</text>
      {worst.map((v, k) => <rect key={`w${k}`} x={X(v) - 9} y={760} width={18} height={220 + rnd(k) * 140} fill={RED} opacity={on(f, seven13 - 4 + k, 3)} />)}
      {[...bestNear, ...bestFar].map((v, k) => <rect key={`b${k}`} x={X(v) - 9} y={760 - (220 + rnd(k + 9) * 140)} width={18} height={220 + rnd(k + 9) * 140} fill={GRN} opacity={on(f, best13 - 4 + k, 3)} />)}
      {bestNear.map((v, k) => <g key={`p${k}`} opacity={on(f, weeks - 10 + k * 2, 4)}><rect x={X(v) - 34} y={420} width={68} height={700} rx={18} fill="none" stroke={GOLD} strokeWidth={6} /></g>)}
      <g transform="translate(160 260)"><rect x={0} y={-40} width={40} height={40} fill={GRN} /><text x={56} y={-8} fill={INK} style={BB(44, 4)}>10 BEST DAYS</text><rect x={460} y={-40} width={40} height={40} fill={RED} /><text x={516} y={-8} fill={INK} style={BB(44, 4)}>10 WORST</text></g>
      <Cast who="brdA" pose={act(f, [[seven13, 'point', 'thinking']])} at={P(880, 1700, 0.75)} f={f} flip />
      <Grade id="d3t-g" tint="#FFF6E0" tintO={0.04} vig={0.3} />
    </Shot>
  }
  if (shot === 'street') {
    // # the best days hide right next to the worst ones: one street — storm and rain on the left, sun bursting on the right,
    // # a lamp post the only thing between them
    return <Shot cam={still()}>
      <defs><clipPath id="d3s-l"><rect x={0} y={0} width={540} height={SH} /></clipPath><clipPath id="d3s-r"><rect x={540} y={0} width={540} height={SH} /></clipPath></defs>
      <g clipPath="url(#d3s-l)"><Grad id="d3sl" top="#3A4254" bottom="#6A7488" h={1300} />{[[180, 260], [400, 340]].map(([x, y], k) => <g key={k}><ellipse cx={x} cy={y} rx={200} ry={70} fill="#2A3040" /><ellipse cx={x + 80} cy={y - 30} rx={120} ry={60} fill="#2A3040" /></g>)}
        <Skyline y={1300} c={['#3A4252', '#323848']} lit={0.1} seed={31} /><Floor y={1300} a="#4A4E5A" b="#3E424E" /><Rain f={f} n={50} o={0.5} /></g>
      <g clipPath="url(#d3s-r)"><Grad id="d3sr" top="#7ACCF2" bottom="#E8F8FF" h={1300} /><circle cx={860} cy={360} r={80 + 60 * on(f, next14 - 2, 10)} fill="#FFE08A" /><LightPool id="d3s-sun" x={860} y={360} rx={400} ry={400} color="#FFF0B0" o={0.2 + 0.4 * on(f, next14 - 2, 10)} />
        <Skyline y={1300} c={['#E8C8A0', '#D8B890']} win="#FFFFFF" lit={0.2} seed={31} /><Floor y={1300} a="#C8B898" b="#B8A888" />
        {Array.from({ length: 4 }, (_, k) => <circle key={k} cx={640 + k * 110} cy={1400} r={30} fill={['#E0483C', GOLD, '#FFFFFF', '#2EA898'][k]} />)}</g>
      <rect x={528} y={600} width={24} height={1000} fill="#2A2A30" /><circle cx={540} cy={590} r={40} fill="#FFF0B0" />
      <Cast who="rtNurse" pose={act(f, [[s14, 'idle', 'worried']])} at={P(300, 1640, 0.85)} f={f} />
      <path d="M210 1300 Q300 1200 390 1300 Z" fill="#2E6AB8" />
      <Cast who="rtStudent" pose={act(f, [[s14, 'celebrate', 'smiling']])} at={P(790, 1640, 0.85)} f={f} flip />
      <Grade id="d3s-g" tint="#FFFFFF" tintO={0.02} vig={0.35} />
    </Shot>
  }
  if (shot === 'jar') {
    // # put $10,000 in for those twenty years: a hand drops a bundle into a glass jar marked S&P 500 on a kitchen shelf
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#F2E6D0" />{Array.from({ length: 7 }, (_, k) => <rect key={k} x={0} y={k * 190} width={SW} height={4} fill="#E2D4BC" />)}
      <rect x={60} y={1260} width={960} height={40} rx={8} fill="#8A6A4A" /><Floor y={1300} a="#B88A5A" b="#A07448" />
      <Jar x={540} y={1260} s={1.3} fill={0.12} label="S&P 500 · 2005" val="$10,000" />
      <g transform="translate(900 560)"><CalPage x={0} y={0} s={0.8} mon="YEAR" day={`${2005 + Math.round(19 * easeInOut(span(f, twenty15, twenty15 + 30)))}`} dow="20 YEARS" col="#3A6ABA" /></g>
      <g transform="translate(160 1180)"><rect x={-40} y={-80} width={80} height={80} rx={10} fill="#C8643A" /><path d="M0 -80 Q-60 -200 -20 -260 M0 -80 Q50 -190 30 -250" stroke="#3E8A4A" strokeWidth={14} fill="none" /></g>
      <g transform={`translate(540 ${lerp(300, 700, easeInOut(span(f, s15, s15 + 24)))})`}><rect x={-90} y={-36} width={180} height={72} rx={8} fill="#5AA86A" stroke="#2E7A44" strokeWidth={4} /><rect x={-20} y={-40} width={40} height={80} fill="#E8C86A" /></g>
      <Cast who="rtBarista" pose={act(f, [[s15, 'present', 'smiling']])} at={P(180, 1660, 0.8)} f={f} />
      <Grade id="d3j-g" tint="#FFE8C0" tintO={0.06} vig={0.35} />
    </Shot>
  }
  if (shot === 'bigjar') {
    // # it grew to about $72,000: the same jar, now huge and full to the brim
    const g = easeInOut(span(f, grew, grew + 30))
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#F2E6D0" />{Array.from({ length: 7 }, (_, k) => <rect key={k} x={0} y={k * 190} width={SW} height={4} fill="#E2D4BC" />)}
      <rect x={60} y={1260} width={960} height={40} rx={8} fill="#8A6A4A" /><Floor y={1300} a="#B88A5A" b="#A07448" />
      <g transform="translate(920 1180)"><rect x={-40} y={-80} width={80} height={80} rx={10} fill="#C8643A" /><path d="M0 -80 Q-60 -200 -20 -260 M0 -80 Q50 -190 30 -250" stroke="#3E8A4A" strokeWidth={14} fill="none" /></g><g transform="translate(150 1200)"><rect x={-50} y={-60} width={100} height={120} rx={10} fill="#3A6ABA" /><rect x={-50} y={-30} width={100} height={20} fill="#F2B83A" /></g>
      <Jar x={540} y={1260} s={1.3 + 0.55 * g} fill={0.12 + 0.88 * g} label="S&P 500 · 2024" val={`$${Math.round(10 + 62 * g)},000`} />
      <Grade id="d3g-g" tint="#FFE8C0" tintO={0.06} vig={0.35} />
    </Shot>
  }
  if (shot === 'scissors') {
    // # miss just the ten best days: a long calendar strip of the twenty years; giant scissors snip out ten green days
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#E8EEF4" />
      <rect x={40} y={500} width={1000} height={520} rx={12} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 60 }, (_, k) => { const x = 70 + (k % 15) * 64, y = 540 + Math.floor(k / 15) * 118, bestDay = [3, 11, 17, 24, 29, 33, 40, 46, 51, 57].indexOf(k)
        const gone = bestDay >= 0 && f > s16 + 6 + bestDay * 3
        return <g key={k} transform={gone ? `translate(${(rnd(k) - 0.5) * 80} ${300 + rnd(k) * 200}) rotate(${rnd(k) * 60})` : ''} opacity={gone ? 0.5 : 1}><rect x={x} y={y} width={54} height={100} rx={6} fill={bestDay >= 0 ? GRN : '#EEF0F4'} stroke="#C8CED6" strokeWidth={2} /></g> })}
      <g transform={`translate(${200 + 640 * span(f, s16, have)} 470) rotate(20)`}><circle cx={-40} cy={-60} r={36} fill="none" stroke={RED} strokeWidth={14} /><circle cx={40} cy={-60} r={36} fill="none" stroke={RED} strokeWidth={14} /><path d="M-20 -30 L60 120 M20 -30 L-60 120" stroke="#9AA4B0" strokeWidth={16} strokeLinecap="round" /></g>
      <Floor y={1300} a="#B8C0C8" b="#A8B0B8" />
      <Cast who="rtRetired" pose={act(f, [[s16, 'think', 'worried']])} at={P(820, 1640, 0.8)} f={f} flip />
      <Grade id="d3c-g" tint="#E8F0FF" tintO={0.04} vig={0.3} />
    </Shot>
  }
  if (shot === 'twojars') {
    // # you'd have about $33,000: two jars side by side — the full $72,000 one and a less-than-half $33,000 one
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#F2E6D0" />{Array.from({ length: 7 }, (_, k) => <rect key={k} x={0} y={k * 190} width={SW} height={4} fill="#E2D4BC" />)}
      <rect x={40} y={1260} width={1000} height={40} rx={8} fill="#8A6A4A" /><Floor y={1300} a="#B88A5A" b="#A07448" />
      <Jar x={300} y={1260} s={1.15} fill={1} label="STAYED IN" val="$72,000" />
      <g transform="translate(540 1200)"><rect x={-40} y={-80} width={80} height={80} rx={10} fill="#C8643A" /><path d="M0 -80 Q-60 -200 -20 -260 M0 -80 Q50 -190 30 -250" stroke="#3E8A4A" strokeWidth={14} fill="none" /></g>
      <Cast who="rtRetired" pose={act(f, [[have, 'shrug', 'worried']])} at={P(540, 1660, 0.7)} f={f} />
      <Jar x={780} y={1260} s={1.15} fill={on(f, have, 10) * 0.46} label="MISSED 10 DAYS" val="$33,000" />
      <Grade id="d3w-g" tint="#FFE8C0" tintO={0.06} vig={0.35} />
    </Shot>
  }
  if (shot === 'road') {
    // # selling doesn't skip the pain, it skips the recovery: a road dips into a dark valley and climbs to a sunny hill town;
    // # your car turns back at the bottom while the others drive on up into the light
    const t = span(f, recovery - 6, recovery + 50)
    const Y = (x: number) => 1100 + 300 * Math.sin(Math.PI * Math.min(1, Math.max(0, (x - 100) / 700)))
    return <Shot cam={still()}>
      <Grad id="d3r" top="#8CCEF2" bottom="#FFF0D8" h={1200} />
      <circle cx={900} cy={380} r={100} fill="#FFE08A" />{[[200, 260], [520, 360], [340, 520]].map(([x, y], k) => <g key={k}><ellipse cx={x} cy={y} rx={130} ry={42} fill="#FFFFFF" /><ellipse cx={x + 60} cy={y - 22} rx={80} ry={36} fill="#FFFFFF" /></g>)}{[[640, 300], [690, 280], [720, 320]].map(([x, y], k) => <path key={k} d={`M${x} ${y} q12 -12 24 0 q12 -12 24 0`} stroke="#3A3A42" strokeWidth={4} fill="none" />)}
      <g transform="translate(860 860)">{Array.from({ length: 5 }, (_, k) => <g key={k}><rect x={-120 + k * 50} y={-120 - (k % 2) * 40} width={44} height={120 + (k % 2) * 40} fill={['#F2E6D0', '#E8C8A0', '#FFFFFF'][k % 3]} /><path d={`M${-124 + k * 50} ${-120 - (k % 2) * 40} l26 -30 l26 30 Z`} fill={RED} /></g>)}</g>
      <path d={`M0 1100 L100 1100 Q450 1700 800 1100 L1080 860 L1080 1920 L0 1920 Z`} fill="#7AB86A" />
      <path d="M0 1100 L100 1100 Q450 1700 800 1100 L1080 860" stroke="#5A5A62" strokeWidth={40} fill="none" />
      <path d="M0 1100 L100 1100 Q450 1700 800 1100 L1080 860" stroke="#F2E6C0" strokeWidth={4} strokeDasharray="20 20" fill="none" />
      {[[90, 1150, 0.8], [980, 1700, 1.1], [130, 1760, 1.2], [960, 1150, 0.6]].map(([x, y, sc], k) => <g key={k} transform={`translate(${x} ${y}) scale(${sc})`}><rect x={-12} y={-160} width={24} height={160} fill="#6A4A30" /><circle cy={-210} r={90} fill="#3E8A4E" /><circle cx={-56} cy={-170} r={56} fill="#4FA86A" /><circle cx={56} cy={-170} r={56} fill="#4FA86A" /></g>)}{Array.from({ length: 9 }, (_, k) => <rect key={k} x={260 + k * 40} y={1500 + Math.sin(k / 2.6) * 30} width={8} height={50} fill="#8A6A4A" />)}
      <LightPool id="d3r-dark" x={450} y={1400} rx={300} ry={160} color="#1E2A3A" o={0.15 + 0.4 * on(f, pain - 2, 8)} /><g opacity={on(f, pain - 2, 8)}>{[[350, 1180], [520, 1150]].map(([x, y], k) => <g key={k}><ellipse cx={x} cy={y} rx={140} ry={50} fill="#3A4254" /><ellipse cx={x + 60} cy={y - 24} rx={90} ry={40} fill="#3A4254" />{Array.from({ length: 6 }, (_, j) => <path key={j} d={`M${x - 80 + j * 34} ${y + 50} l-8 40`} stroke="#9AB0C8" strokeWidth={4} />)}</g>)}</g>
      {[0, 1].map((k) => { const x = 700 + 300 * Math.min(1, t * 1.2) + k * 90, y = x < 800 ? Y(x) : 1100 - (x - 800) * 0.86
        return <g key={k} transform={`translate(${x} ${y - 36}) rotate(${x < 800 ? -20 : -40})`}><rect x={-50} y={-30} width={100} height={46} rx={14} fill={['#2E6AB8', GOLD][k]} /><circle cx={-28} cy={18} r={14} fill="#2A2A30" /><circle cx={28} cy={18} r={14} fill="#2A2A30" /></g> })}
      <g transform={`translate(${450 - 260 * t} ${1400 - 10}) scale(${t > 0.05 ? -1 : 1} 1)`}><rect x={-60} y={-36} width={120} height={56} rx={16} fill={RED} /><rect x={-30} y={-64} width={60} height={34} rx={8} fill={RED} /><rect x={-24} y={-58} width={48} height={24} rx={4} fill="#BFE4FF" /><circle cx={-34} cy={20} r={16} fill="#2A2A30" /><circle cx={34} cy={20} r={16} fill="#2A2A30" /></g>
      <Grade id="d3r-g" tint="#FFF0D0" tintO={0.06} vig={0.35} />
    </Shot>
  }
  // # the best day often shows up right after you give up: the Friday bus stop again — the barista gives up and walks off;
  // # right after, a bright bus marked BEST DAY pulls in to the empty stop in sunshine
  const t = easeInOut(span(f, give, give + 40))
  return <Shot cam={still()}>
    <Grad id="d3b" top={t > 0.4 ? '#8CCEF2' : '#F2A27A'} bottom={t > 0.4 ? '#E8F6FF' : '#6A5A8A'} h={1300} />
    <Skyline y={1300} c={t > 0.4 ? ['#C8B8A8', '#B8A898'] : ['#5A4A7A', '#4A3E68']} lit={0.3} seed={3} />
    <Floor y={1300} a="#8A8A92" b="#7A7A82" /><rect x={0} y={1300} width={SW} height={40} fill="#A8A8B0" />
    <g><rect x={120} y={900} width={16} height={420} fill="#4A4A54" /><rect x={120} y={890} width={600} height={30} rx={8} fill="#4A5A7A" /><rect x={704} y={900} width={16} height={420} fill="#4A4A54" />
      <circle cx={200} cy={860} r={40} fill="#2E6AB8" /><text x={200} y={876} textAnchor="middle" fill="#FFFFFF" style={BB(44)}>B</text></g>
    <Bench x={420} y={1560} w={520} />
    <g transform={`translate(${lerp(1500, 760, t)} 1000)`}><rect x={-20} y={0} width={740} height={420} rx={40} fill={GOLD} stroke="#8A6A1A" strokeWidth={8} />{Array.from({ length: 4 }, (_, k) => <rect key={k} x={20 + k * 170} y={40} width={140} height={150} rx={12} fill="#BFE4FF" />)}
      <rect x={60} y={230} width={420} height={100} rx={12} fill="#FFFDF6" /><text x={270} y={305} textAnchor="middle" fill={GRN} style={BB(76, 10)}>BEST DAY</text>{[100, 560].map((wx) => <circle key={wx} cx={wx} cy={420} r={50} fill="#2A2A30" />)}</g>
    <Cast who="rtBarista" pose={act(f, [[s18, 'sit', 'worried'], [right18, 'slump', 'worried'], [give, 'walkA', 'worried', 'walkB', 10]])} at={P(f < give ? 400 : 400 - (f - give) * 7, 1560, 0.9)} f={f} flip={f >= give} />
    <LightPool id="d3b-sun" x={900} y={500} rx={600} ry={500} color="#FFF0B0" o={0.15 * on(f, best18, 10) + 0.3 * t} /><g opacity={on(f, best18, 10) * (1 - t)}><circle cx={1000} cy={760} r={70} fill="#FFE08A" /></g>
    <Grade id="d3b-g" tint={t > 0.4 ? '#FFF6D0' : '#FFB890'} tintO={0.08} vig={0.4} />
  </Shot>
}

const S = (at: string, name: string, drawn: string[]) => ({ at, name, drawn })
export const DIPSELL = [
  makePiece('ds-open', 'Story Short: a Friday bus stop with a FRIDAY NOV 20 billboard and four small investors staring at red phones; a nurse slumped in her break room; a student tapping BUY at every dip on a wall chart; a shopping cart rolling into a valley chart; a 7-day calendar stamped with red arrows; the chip HQ with an empty CEO chair; NVDA −14% crash screen; four homes pressing SELL; a server hall pouring SELL orders; a truck dumping $3 BILLION of certificates; one NORMAL DAY crate vs five FRIDAY crates; a man relieved in his armchair while rain falls; investors fleeing THE MARKET in the rain',
    { canvas: 'tall', mood: 'light', Component: DsOpen,
      beats: [...beat('s1', ['', 'november', 'investors', 'never', 'they#2', 'gave']), ...beat('s2', ['', 'fell', 'bought', 'called', 'dip']), ...beat('s3', ['', 'seven']), ...beat('s4', ['', 'quit', 'crashed']),
        ...beat('s5', ['', 'sold', 'platforms', 'dumped', 'billion', 'single']), ...beat('s6', ['', 'five']), ...beat('s7', ['', 'get', 'worse'])],
      scenes: [S('s1', 'friday bus stop', ['FRIDAY NOV 20 billboard', 'bus shelter', 'four investors on a bench', 'sunset skyline']), S('s1:they#2', 'break room', ['clock', 'window', 'fridge', 'nurse slumped', 'red phone']),
        S('s2', 'dorm', ['wall chart with BUY dots', 'bookshelf', 'bed', 'student tapping BUY']), S('s2:called', 'dip valley', ['valley chart', 'cart rolling', 'shares', 'student cheering']),
        S('s3', 'week calendar', ['NOVEMBER calendar', 'seven red down arrows', 'desk mug', 'retired man facepalm']), S('s4', 'chip HQ', ['CHIP HQ building', 'empty CEO chair', 'black jacket', 'barista shocked']),
        S('s4:crashed', 'crash screen', ['NVDA FRIDAY', '−14%', 'red line', 'small screens', 'crowd']), S('s5', 'four homes', ['four panels', 'four investors', 'SELL pressed']),
        S('s5:platforms', 'server hall', ['racks', 'red lights', 'SELL orders pouring']), S('s5:dumped', 'certificate dump', ['dump truck', 'pit of certificates', '$3 BILLION counter']),
        S('s6', 'loading dock', ['NORMAL DAY crate', 'five FRIDAY crates', 'dock doors', 'hazard stripe']), S('s7', 'armchair', ['rain on window', 'armchair', 'blanket', 'tea', 'retired man relieved']),
        S('s7:get', 'market exit', ['THE MARKET stadium', 'EXIT sign', 'storm', 'umbrellas', 'four investors leaving'])],
      sfx: [['s4:crashed', 'crack', 0.3]] }),
  makePiece('ds-turn', 'Story Short: a Monday sunrise with the rooftop calendar flipping to MON 23; the chip HQ in morning light with staff cheering the founder back; a rocket chart NVDA +30%; a square of billboards flipping green S&P 500 +4.7%; a wall of 20 monthly pages APR 2025 → NOV 2026 with a gold star; the MONDAY RALLY train pulling out while the four sellers stand on the platform',
    { canvas: 'tall', mood: 'light', Component: DsTurn,
      beats: [...beat('s8', ['', 'nvidia']), ...beat('s9', ['', 'shot']), ...beat('s10', ['', 'jumped', 'best', 'half']), ...beat('s11', ['', 'missed'])],
      scenes: [S('s8', 'monday sunrise', ['sunrise', 'calendar FRI 20 → MON 23', 'café', 'barista']), S('s8:nvidia', 'welcome back', ['CHIP HQ', 'staff cheering', 'confetti', 'founder walking in']),
        S('s9', 'rocket chart', ['night sky', 'rocket trail', 'NVDA MONDAY +30%']), S('s10', 'billboard square', ['four market screens', 'all green', '+4.7%', 'crowd']),
        S('s10:best', 'months wall', ['20 monthly pages', 'NOV 2026 gold star', 'student pointing']), S('s11', 'train platform', ['MONDAY RALLY train leaving', 'PLATFORM 1', 'four sellers left behind'])],
      sfx: [['s10:jumped', 'ding', 0.3]] }),
  makePiece('ds-lesson', 'Story Short: a dice table crossed out (not luck); a station where the RALLY train keeps leaving; a research archive of 20 yearly binders; a 20-year timeline with 10 best and 10 worst days bracketed in pairs; one street half storm half sun; a jar S&P 500 $10,000 growing to $72,000; scissors cutting the 10 best days from a calendar strip; two jars $72,000 vs $33,000; a road through a dark valley to a sunny hill town where one car turns back; the bus stop where BEST DAY arrives right after the barista walks away',
    { canvas: 'tall', mood: 'light', Component: DsLesson,
      beats: [...beat('s12', ['', 'keeps']), ...beat('s13', ['', 'seven', 'best', 'weeks']), ...beat('s14', ['', 'next']), ...beat('s15', ['', 'twenty', 'grew']), ...beat('s16', ['', 'have']), ...beat('s17', ['', 'pain', 'recovery']), ...beat('s18', ['', 'best', 'right', 'give'])],
      scenes: [S('s12', 'dice table', ['felt table', 'dice', 'red X']), S('s12:keeps', 'station loop', ['clock tower', 'RALLY trains', 'figures left behind']),
        S('s13', 'research archive', ['20 binders 2005–2024', 'desk', 'analyst reading']), S('s13:seven', 'timeline wall', ['20-year timeline', '10 best green', '10 worst red', 'gold brackets']),
        S('s14', 'storm and sun street', ['storm half', 'sun half', 'lamp post', 'two investors']), S('s15', 'jar', ['kitchen shelf', 'jar S&P 500 $10,000', 'bundle dropping']),
        S('s15:grew', 'big jar', ['jar $72,000', 'shelf', 'plant', 'tin']), S('s16', 'scissors', ['20-year calendar strip', 'green best days', 'scissors', 'retired man']),
        S('s16:have', 'two jars', ['STAYED IN $72,000', 'MISSED 10 DAYS $33,000', 'plant', 'retired man shrugging']), S('s17', 'valley road', ['dark valley', 'sunny hill town', 'cars climbing', 'red car turning back']),
        S('s18', 'bus stop again', ['bus shelter', 'bench', 'barista walking off', 'BEST DAY bus arriving'])],
      sfx: [] }),
]
