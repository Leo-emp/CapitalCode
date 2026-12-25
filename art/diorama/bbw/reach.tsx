// ============================================================
// BBW — s24–s35: your $5 idea, step two (reach), Dubin's video (16:9, alive).
// bw-idea (s24–s27): your home office at dusk — your app on the laptop with a $5/MONTH tag; ten little sign-up cards
//   fly onto the corkboard and the cash box counts to $50/MO; a sapling (a real start) still tiny; out of the window
//   the city lights up window by window: from ten to millions.
// bw-reach (s28–s31): STEP 2 — you on a rooftop with a giant megaphone, sound rings sweeping the city, beside a
//   flyer man paying a coin per person (crossed out); Sara's boxes in seven boutique windows, a parcel off to a TV
//   studio; the talk-show stage of Favorite Things (NOV 2000) — the host opens the gift; a night city where every
//   living-room TV shows the box.
// bw-dubin (s32–s35): calendar 2000 → 2012, Dubin with a camera; razors packed into mailers on a belt, a mail van,
//   doorsteps getting a box every month; filming the funny video in the warehouse (crew, forklift), a laptop play
//   button MAR 6 2012, a $20 razor in a glass case crossed out; the order counter rockets to 12,000, packers swamped.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, IN, P, pop, on, rr, camAt, WShot, WGrade, Grad, Glow, Flash, Coin, CoinStack, Bill, Sparkle, Burst, Confetti,
  Calendar, Laptop, Phone, Mailer, PriceTag, Board, Plant, Lamp, Pool, Planks, Window, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, easeOut, easeInOut, clamp01,
} from './kit'

const q_ = (c: (k: string) => number, K: Record<string, string>) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<string, number>

// # a little sign-up card (avatar + tick)
const SignCard: React.FC<{ x: number; y: number; s?: number; k: number; o?: number }> = ({ x, y, s = 1, k, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${(rr(k) - 0.5) * 12}) scale(${s})`} opacity={o}>
    <rect x={-40} y={-50} width={80} height={100} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
    <circle cx={0} cy={-18} r={18} fill={MINI_SKIN[k % 5]} stroke={INK} strokeWidth={3} />
    <path d="M-26 30 Q0 4 26 30" fill={MINI_C[k % 8]} stroke={INK} strokeWidth={3} />
    <circle cx={26} cy={-38} r={12} fill={C.green} stroke={INK} strokeWidth={3} /><path d="M20 -38 l5 5 l8 -10" stroke="#FFFFFF" strokeWidth={3} fill="none" />
  </g>
)
export const Megaphone: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0 -30 L180 -110 V110 L0 30 Z" fill={C.coral} stroke={INK} strokeWidth={6} />
    <ellipse cx={180} cy={0} rx={26} ry={110} fill="#E8584A" stroke={INK} strokeWidth={6} />
    <rect x={-50} y={-30} width={50} height={60} rx={8} fill="#3A3E4C" stroke={INK} strokeWidth={5} />
    <rect x={-20} y={30} width={24} height={60} rx={6} fill="#3A3E4C" stroke={INK} strokeWidth={5} />
  </g>
)
const TV: React.FC<{ x: number; y: number; s?: number; on?: number; children?: React.ReactNode }> = ({ x, y, s = 1, on: lit = 1, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-70} y={-50} width={140} height={100} rx={10} fill="#2A2E3A" stroke={INK} strokeWidth={4} />
    <rect x={-60} y={-40} width={120} height={80} rx={4} fill={lit > 0.5 ? '#8ED2FF' : '#3A4050'} />
    {lit > 0.5 && children}
    <path d="M-20 50 L-30 66 M20 50 L30 66" stroke={INK} strokeWidth={4} />
  </g>
)
// # the product box (red) as it appears on TV screens etc.
const SBox: React.FC<{ x: number; y: number; s?: number; glow?: number }> = ({ x, y, s = 1, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {glow > 0 && <circle r={90} fill="#FFF0A0" opacity={0.5 * glow} />}
    <rect x={-50} y={-40} width={100} height={80} rx={6} fill={C.red} stroke={INK} strokeWidth={4} />
    <rect x={-36} y={-20} width={72} height={26} rx={4} fill="#FFFFFF" /><text x={0} y={0} textAnchor="middle" style={BB(20)} fill={C.red}>SPANX</text>
  </g>
)
const GiftBox: React.FC<{ x: number; y: number; s?: number; open?: number; c?: string; rib?: string }> = ({ x, y, s = 1, open = 0, c = C.lilac, rib = C.gold }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-80} y={-120} width={160} height={120} fill={c} stroke={INK} strokeWidth={5} /><rect x={-14} y={-120} width={28} height={120} fill={rib} stroke={INK} strokeWidth={4} />
    <g transform={`translate(${-100 * open} ${-60 * open}) rotate(${-30 * open})`}><rect x={-90} y={-150} width={180} height={34} fill={c} stroke={INK} strokeWidth={5} /><rect x={-14} y={-150} width={28} height={34} fill={rib} stroke={INK} strokeWidth={4} /><path d="M0 -150 q-40 -40 -50 -10 q20 10 50 10 q30 -2 50 -10 q-10 -30 -50 10" fill={rib} stroke={INK} strokeWidth={4} /></g>
  </g>
)
export const Van: React.FC<{ x: number; y: number; s?: number; label?: string; flip?: boolean }> = ({ x, y, s = 1, label = 'MAIL', flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <rect x={-170} y={-170} width={250} height={140} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <path d="M80 -150 H140 L180 -90 V-30 H80 Z" fill="#FFFFFF" stroke={INK} strokeWidth={6} /><path d="M92 -136 H134 L162 -96 H92 Z" fill="#BFE6F2" stroke={INK} strokeWidth={4} />
    <rect x={-170} y={-110} width={250} height={26} fill={C.blue} />
    <text x={-46} y={-130} textAnchor="middle" transform={flip ? 'scale(-1 1) translate(92 0)' : undefined} style={BB(40)} fill={INK}>{label}</text>
    {[-110, 120].map((wx) => <g key={wx}><circle cx={wx} cy={-24} r={32} fill="#2A2E3A" stroke={INK} strokeWidth={5} /><circle cx={wx} cy={-24} r={12} fill="#C8CCD8" /></g>)}
  </g>
)
const House: React.FC<{ x: number; y: number; c: string; roof: string; s?: number }> = ({ x, y, c, roof, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-150 -220 L0 -330 L150 -220 Z" fill={roof} stroke={INK} strokeWidth={6} />
    <rect x={-130} y={-220} width={260} height={220} fill={c} stroke={INK} strokeWidth={6} />
    <rect x={-30} y={-120} width={60} height={120} fill={C.wood2} stroke={INK} strokeWidth={5} /><circle cx={18} cy={-60} r={5} fill={C.gold} />
    <rect x={-110} y={-190} width={60} height={50} fill="#CDEBFF" stroke={INK} strokeWidth={4} /><rect x={50} y={-190} width={60} height={50} fill="#CDEBFF" stroke={INK} strokeWidth={4} />
    <rect x={-50} y={0} width={100} height={14} fill="#C8C0B0" stroke={INK} strokeWidth={3} />
  </g>
)

// ------------------------------------------------------------ bw-idea (s24–s27)
const KI = {
  s24: 's24', imagine: 's24:imagine', doing: 's24:doing', idea: 's24:idea', fixes: 's24:fixes', small: 's24:small', annoying: 's24:annoying', charge: 's24:charge', five: 's24:five', month: 's24:month',
  s25: 's25', ten: 's25:ten', sign: 's25:sign', fifty: 's25:fifty', month25: 's25:month',
  s26: 's26', real: 's26:real', start: 's26:start', business: 's26:business', yet: 's26:yet',
  s27: 's27', ten27: 's27:ten', millions: 's27:millions',
}
const Idea: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KI)
  const FL = 940
  const nSign = Math.floor(lerp(0, 10.99, span(f, q.ten, q.sign + 24)))
  const lit = span(f, q.ten27, q.millions + 40)
  const cam = camAt(f, [[0, 960, 540, 1.0], [q.idea, 780, 560, 1.22], [q.s25, 1250, 500, 1.15], [q.s26, 960, 560, 1.06], [q.s27, 1450, 420, 1.2], [q.millions, 1450, 440, 1.05]], 26)
  return (
    <g>
      <WShot cam={cam}>
        <rect width={W} height={H} fill="#D8E4F8" />
        {Array.from({ length: 20 }, (_, k) => <path key={k} d={`M${k * 100} 0 V${H}`} stroke="#CAD8F0" strokeWidth={28} />)}
        {/* big window onto the city (lights up window by window: ten → millions) */}
        <defs><clipPath id="id-win"><rect x={1160} y={110} width={600} height={500} /></clipPath></defs>
        <g clipPath="url(#id-win)">
          <Grad id="id-sky" top="#2A2A5A" bottom="#C87A8A" x={1160} y={110} w={600} h={500} />
          {Array.from({ length: 9 }, (_, b) => {
            const bx = 1170 + b * 66, bh = 160 + rr(b + 2) * 280
            return <g key={b}><rect x={bx} y={610 - bh} width={60} height={bh} fill="#2E3456" stroke={INK} strokeOpacity={0.4} strokeWidth={2} />
              {Array.from({ length: Math.floor(bh / 22) * 3 }, (_, k) => { const wx = bx + 8 + (k % 3) * 17, wy = 610 - bh + 10 + Math.floor(k / 3) * 22; const idx = b * 40 + k; const onl = rr(idx + 11) < (idx < 10 ? 1 : lit * 1.1) && (idx < 10 ? f > q.ten27 : true); return <rect key={k} x={wx} y={wy} width={10} height={12} fill={onl && (f > q.ten27) ? '#FFE08A' : '#3A4270'} /> })}</g>
          })}
        </g>
        <rect x={1160} y={110} width={600} height={500} fill="none" stroke={C.paper} strokeWidth={16} /><path d="M1460 110 V610" stroke={C.paper} strokeWidth={12} />
        <rect x={1140} y={610} width={640} height={20} rx={4} fill={C.paper} stroke={INK} strokeWidth={4} />
        {/* corkboard of sign-ups */}
        <rect x={160} y={150} width={520} height={360} rx={10} fill="#D8A868" stroke={INK} strokeWidth={6} />
        {Array.from({ length: nSign }, (_, k) => <SignCard key={k} x={230 + (k % 5) * 96} y={240 + Math.floor(k / 5) * 140} s={0.85} k={k} o={pop(f, q.ten + k * 3, 8)} />)}
        <Board x={420} y={580} w={300} h={70} c={C.navy} o={on(f, q.fifty, 8)}><text x={0} y={22} textAnchor="middle" style={BB(56)} fill={C.mint}>$50 / MONTH</text></Board>
        <Lamp x={760} y={80} len={80} /><Pool id="id-p" x={760} y={740} rx={500} ry={90} o={0.4} />
        <Planks y={FL} h={H - FL} a="#B8865A" b="#A87650" />
        <rect x={420} y={720} width={760} height={30} rx={8} fill={C.wood} stroke={INK} strokeWidth={5} /><rect x={450} y={750} width={24} height={190} fill={C.wood2} /><rect x={1130} y={750} width={24} height={190} fill={C.wood2} />
        <Laptop x={760} y={720} s={1.1}>
          <rect x={-90} y={-48} width={180} height={30} rx={6} fill={C.blue} /><text x={0} y={-26} textAnchor="middle" style={BB(24)} fill="#FFFFFF">YOUR APP</text>
          <rect x={-90} y={-10} width={110} height={12} rx={4} fill={C.grey} opacity={on(f, q.fixes, 8)} /><rect x={-90} y={10} width={80} height={12} rx={4} fill={C.grey} opacity={on(f, q.small, 8)} />
          <g transform={`translate(54 12) scale(${pop(f, q.charge)})`}><rect x={-34} y={-22} width={68} height={44} rx={8} fill={C.green} /><text x={0} y={10} textAnchor="middle" style={BB(28)} fill="#FFFFFF">$5/MO</text></g>
        </Laptop>
        {/* the annoying little problem: a squeaky drawer that won't close, fixed by your app (a spark on "fixes") */}
        <Burst f={f} at={q.fixes} x={760} y={560} r={120} />
        {/* cash box */}
        <g transform="translate(1040 720)"><rect x={-70} y={-70} width={140} height={70} rx={8} fill={C.mint} stroke={INK} strokeWidth={5} /><rect x={-30} y={-80} width={60} height={14} rx={4} fill="#2A2E3A" />
          {Array.from({ length: nSign }, (_, k) => <Coin key={k} x={-40 + (k % 5) * 20} y={-80 - Math.floor(k / 5) * 12} s={0.6} />)}</g>
        {/* sapling = a real start (still tiny) */}
        <g transform={`translate(600 720) scale(${0.4 + 0.3 * on(f, q.real, 16)})`}><path d="M-50 -70 H50 L40 0 H-40 Z" fill={C.coral} stroke={INK} strokeWidth={6} /><path d="M0 -70 V-150" stroke="#3E9A5A" strokeWidth={8} /><ellipse cx={-26} cy={-140} rx={26} ry={14} fill="#56B870" stroke={INK} strokeWidth={4} /><ellipse cx={26} cy={-160} rx={26} ry={14} fill="#56B870" stroke={INK} strokeWidth={4} /></g>
        <Cast who="hero" pose={act(f, [[q.s24, 'present', 'smiling'], [q.imagine, 'think', 'thinking'], [q.idea, 'point', 'smiling'], [q.charge, 'countOne', 'smiling'], [q.s25, 'type', 'smiling'], [q.sign, 'celebrate', 'smiling'], [q.fifty, 'present', 'smiling'], [q.s26, 'nodA', 'smiling'], [q.business, 'shrug', 'thinking'], [q.s27, 'lookFar', 'thinking'], [q.millions, 'shock', 'shocked']])}
          at={P(f < q.s27 ? 300 : 1060, FL + 50, 0.88)} f={f} flip={f >= q.s27} />
        <Plant x={1840} y={FL} s={1} f={f} at={q.s24} />
      </WShot>
      <WGrade id="id" tint="#FFB0A0" tintO={0.08} vig={0.4} />
    </g>
  )
}

// ------------------------------------------------------------ bw-reach (s28–s31)
const KR = {
  s28: 's28', two: 's28:two', word: 's28:word', out: 's28:out', huge: 's28:huge', numbers: 's28:numbers', without: 's28:without', fortune: 's28:fortune', each: 's28:each',
  s29: 's29', product: 's29:product', seven: 's29:seven', neiman: 's29:neiman', stores: 's29:stores', sent: 's29:sent', oprah: 's29:oprah', show: 's29:show',
  s30: 's30', november: 's30:november', oprah30: 's30:oprah', named: 's30:named', spanx: 's30:spanx', favorite: 's30:favorite', things: 's30:things',
  s31: 's31', millions: 's31:millions', tv: 's31:tv', viewers: 's31:viewers', heard: 's31:heard', barely: 's31:barely', started: 's31:started',
}
const Reach: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KR)
  const shot = cut(f, [[0, 'roof'], [q.s29 - 4, 'boutiques'], [q.s30 - 4, 'studio'], [q.s31 - 4, 'nightcity']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'roof' && (() => {
        const cam = camAt(f, [[0, 960, 540, 1.0], [q.two, 760, 500, 1.15], [q.huge, 960, 540, 1.0], [q.without, 1460, 620, 1.2]], 26)
        return <WShot cam={cam}>
          <Grad id="rf-sky" top="#6EC0FF" bottom="#FFE8C8" />
          <circle cx={1500} cy={160} r={70} fill={C.sun} stroke={INK} strokeWidth={5} />
          {/* the city below, tiny people everywhere */}
          {Array.from({ length: 16 }, (_, k) => { const bh = 260 + rr(k + 1) * 300; return <g key={k}><rect x={k * 125} y={FL - bh} width={118} height={bh} fill={['#F0C8A8', '#C8D8F0', '#E8D8F8', '#D0ECD8'][k % 4]} stroke={INK} strokeOpacity={0.4} strokeWidth={3} />{Array.from({ length: Math.floor(bh / 60) }, (_, j) => <rect key={j} x={k * 125 + 16} y={FL - bh + 20 + j * 60} width={86} height={26} fill="#FFFFFF" opacity={0.7} />)}</g> })}
          {/* sound rings sweeping the city + little people turning to listen */}
          {[0, 1, 2, 3].map((k) => { const t = ((f - q.word) / 50 + k / 4) % 1; return f > q.word && <ellipse key={k} cx={760} cy={430} rx={120 + t * 1100} ry={60 + t * 500} fill="none" stroke={C.coral} strokeWidth={10 * (1 - t)} opacity={(1 - t) * on(f, q.word, 10)} /> })}
          {Array.from({ length: 26 }, (_, k) => <Mini key={k} x={40 + k * 72} y={FL + 70 + (k % 3) * 24} s={0.7} c={MINI_C[k % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} bob={-Math.abs(Math.sin((f - q.numbers) / 6 + k)) * 10 * on(f, q.numbers, 8)} />)}
          <rect x={0} y={FL + 120} width={W} height={60} fill="#8A92A6" />
          {/* your rooftop + giant megaphone */}
          <rect x={460} y={460} width={520} height={FL - 460} fill="#C8B8A8" stroke={INK} strokeWidth={6} />
          <rect x={440} y={440} width={560} height={30} fill="#A8988A" stroke={INK} strokeWidth={5} />
          <Megaphone x={760} y={380} s={1.1} r={-12} />
          <Cast who="hero" pose={act(f, [[q.s28, 'idle', 'smiling'], [q.two, 'countB', 'smiling'], [q.word, 'push', 'smiling'], [q.huge, 'celebrate', 'smiling'], [q.without, 'stop', 'neutral']])} at={P(600, 470, 0.72)} f={f} />
          {/* the expensive way: a flyer man paying one coin per person, crossed out */}
          <g opacity={on(f, q.without, 10)}>
            <Cast who="plAgent" pose={act(f, [[q.without, 'offer', 'worried'], [q.each, 'emptyPockets', 'worried']])} at={P(1500, FL + 100, 0.72)} f={f} flip seed={3} />
            {[0, 1, 2].map((k) => <Coin key={k} x={1400 - k * 70} y={FL - 140 + 20 * Math.sin((f - q.fortune) / 5 + k)} s={0.9} />)}
            <g transform="translate(1500 640)"><circle r={150} fill="none" stroke={C.red} strokeWidth={16} opacity={on(f, q.each, 8)} /><path d={`M-106 -106 L${-106 + 212 * on(f, q.each, 8)} ${-106 + 212 * on(f, q.each, 8)}`} stroke={C.red} strokeWidth={16} strokeLinecap="round" /></g>
          </g>
        </WShot>
      })()}
      {shot === 'boutiques' && (() => {
        // # an upscale street with seven boutique windows that each light up with her red boxes; a parcel to a TV show
        const cam = camAt(f, [[q.s29 - 4, 960, 540, 1.0], [q.sent, 1500, 600, 1.18]], 26)
        return <WShot cam={cam}>
          <Grad id="bq-sky" top="#86CCFF" bottom="#E8F4FF" />
          <rect x={0} y={160} width={W} height={FL - 160} fill="#EDE4D4" stroke={INK} strokeWidth={5} />
          <rect x={0} y={160} width={W} height={60} fill="#C8A878" stroke={INK} strokeWidth={5} />
          {Array.from({ length: 7 }, (_, k) => {
            const x = 80 + k * 250, l = on(f, q.seven + k * 4, 8)
            return <g key={k}>
              <rect x={x} y={300} width={200} height={320} rx={6} fill={l > 0.5 ? '#FFF6D8' : '#CDEBFF'} stroke={INK} strokeWidth={5} />
              <path d={`M${x - 14} 300 L${x} 250 H${x + 200} L${x + 214} 300 Z`} fill={['#2A3656', '#7A3A5A', '#2E5A4A'][k % 3]} stroke={INK} strokeWidth={4} />
              {l > 0.1 && <g opacity={l}><SBox x={x + 60} y={560} s={0.7} /><SBox x={x + 140} y={560} s={0.7} /><SBox x={x + 100} y={500} s={0.7} /></g>}
              <rect x={x + 70} y={640} width={60} height={FL - 640} fill="#3A2A20" stroke={INK} strokeWidth={4} />
              {l > 0.5 && <Glow id={`bq-g${k}`} x={x + 100} y={460} r={140} o={0.5} />}
            </g>
          })}
          <Board x={960} y={110} w={420} h={70} c={C.navy} o={on(f, q.stores, 8)}><text x={0} y={22} textAnchor="middle" style={BB(56)} fill={C.gold}>7 STORES</text></Board>
          <rect x={0} y={FL} width={W} height={H - FL} fill="#D8CCB8" />
          <Van x={lerp(1500, 2400, span(f, q.oprah + 10, q.show + 60))} y={FL + 110} s={0.8} label="TO: THE SHOW" />
          <Cast who="bbSara" pose={act(f, [[q.s29, 'present', 'smiling'], [q.seven, 'point', 'smiling'], [q.sent, 'carry', 'smiling'], [q.oprah, 'waveA', 'smiling', 'waveB', 12]])} at={P(1300, FL + 90, 0.85)} f={f} flip={f > q.sent} />
          <g opacity={1 - on(f, q.oprah + 6, 6)}><GiftBox x={1420} y={FL - 230} s={0.55} c={C.red} rib="#FFFFFF" /></g>
        </WShot>
      })()}
      {shot === 'studio' && (() => {
        // # the talk-show stage: FAVORITE THINGS sign, audience, host opens the gift → her box glows (NOV 2000)
        const open = on(f, q.named, 12)
        return <g>
          <rect width={W} height={H} fill="#3A1E4A" />
          {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${k * 240} 0 L${k * 240 + 120} 700 L${k * 240 - 120} 700 Z`} fill="#FFFFFF" opacity={0.05} />)}
          <rect x={360} y={120} width={1200} height={420} rx={20} fill="#6A2E8A" stroke={INK} strokeWidth={6} />
          {Array.from({ length: 24 }, (_, k) => <circle key={k} cx={380 + k * 50} cy={130} r={9} fill={Math.floor(f / 6 + k) % 2 ? C.sun : '#FFF6D0'} />)}
          <text x={960} y={260} textAnchor="middle" style={BB(110, 4)} fill={C.gold} opacity={on(f, q.favorite, 10)}>FAVORITE THINGS</text>
          <Calendar x={1420} y={400} top="NOV" big="2000" c={C.red} s={0.9} />
          <ellipse cx={960} cy={820} rx={760} ry={130} fill="#FF9AB8" stroke={INK} strokeWidth={6} />
          <ellipse cx={960} cy={800} rx={700} ry={110} fill="#FFC0D4" />
          {/* gifts on a table, the big one opens to show her box */}
          <rect x={700} y={680} width={520} height={30} rx={8} fill={C.paper} stroke={INK} strokeWidth={5} />
          <GiftBox x={960} y={680} s={1} open={open} c={C.lilac} />
          <g transform={`translate(960 ${640 - 120 * open})`} opacity={open}><SBox x={0} y={0} s={1.2} glow={open} /></g>
          <GiftBox x={780} y={680} s={0.55} c={C.mint} /><GiftBox x={1140} y={680} s={0.55} c={C.sun} />
          <Confetti f={f} at={q.spanx} />
          <Cast who="bbHost" pose={act(f, [[q.s30, 'present', 'smiling'], [q.oprah30, 'pitch', 'smiling'], [q.named, 'taDa', 'smiling'], [q.favorite, 'celebrate', 'smiling']])} at={P(600, 860, 0.85)} f={f} />
          {/* audience heads in the dark */}
          {Array.from({ length: 22 }, (_, k) => <g key={k} transform={`translate(${60 + k * 86} ${1010 + (k % 2) * 30 - Math.abs(Math.sin((f - q.spanx) / 5 + k)) * 16 * on(f, q.spanx, 6)})`}><circle r={34} fill="#1E1028" /><rect x={-40} y={20} width={80} height={60} rx={20} fill="#1E1028" />{f > q.spanx && <path d={`M-30 -10 l-20 -${40 + 10 * Math.sin(f / 4 + k)} M30 -10 l20 -${40 + 10 * Math.cos(f / 4 + k)}`} stroke="#1E1028" strokeWidth={14} strokeLinecap="round" />}</g>)}
        </g>
      })()}
      {shot === 'nightcity' && (() => {
        // # a night city: an apartment block cut open — every living room's TV shows the red box; pull back to millions
        const z = lerp(1.35, 0.72, easeInOut(span(f, q.millions, q.heard + 30)))
        return <g>
          <Grad id="nc-sky" top="#141A3A" bottom="#3A2A5A" />
          {Array.from({ length: 50 }, (_, k) => <circle key={k} cx={rr(k) * W} cy={rr(k + 5) * 300} r={2 + rr(k + 9) * 2} fill="#FFFFFF" opacity={0.7} />)}
          <g transform={`translate(960 600) scale(${z}) translate(-960 -600)`}>
            {Array.from({ length: 9 }, (_, b) => {
              const bx = -600 + b * 400
              return <g key={b}>
                <rect x={bx} y={140} width={360} height={1000} fill="#2A3050" stroke={INK} strokeWidth={6} />
                {Array.from({ length: 6 }, (_, r) => Array.from({ length: 2 }, (_, cc) => {
                  const rx = bx + 20 + cc * 170, ry = 170 + r * 150, idx = b * 12 + r * 2 + cc, l = on(f, q.millions + (idx % 23) * 2, 8)
                  return <g key={`${r}-${cc}`}>
                    <rect x={rx} y={ry} width={150} height={120} fill={l > 0.5 ? '#FFE8B0' : '#3A4270'} stroke={INK} strokeWidth={3} />
                    {l > 0.5 && <g><rect x={rx + 10} y={ry + 84} width={70} height={30} rx={8} fill={MINI_C[idx % 8]} /><TV x={rx + 110} y={ry + 70} s={0.4}><SBox x={0} y={0} s={0.6} /></TV><circle cx={rx + 40} cy={ry + 70} r={14} fill={MINI_SKIN[idx % 5]} /></g>}
                  </g>
                }))}
              </g>
            })}
          </g>
          <Board x={960} y={980} w={560} h={70} c="#1E2440" o={on(f, q.barely, 10)}><text x={0} y={22} textAnchor="middle" style={BB(54)} fill={C.gold}>A COMPANY THAT BARELY STARTED</text></Board>
        </g>
      })()}
      <WGrade id="rc" tint="#FFC27A" tintO={0.06} vig={0.38} />
      <Flash f={f} at={q.s29 - 4} /><Flash f={f} at={q.s30 - 4} /><Flash f={f} at={q.s31 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ bw-dubin (s32–s35)
const KD = {
  s32: 's32', twelve: 's32:twelve', later: 's32:later', michael: 's32:michael', dubin: 's32:dubin', same: 's32:same', camera: 's32:camera',
  s33: 's33', dollar: 's33:dollar', club: 's33:club', mailed: 's33:mailed', razor: 's33:razor', blades: 's33:blades', door: 's33:door', every: 's33:every', month: 's33:month',
  s34: 's34', march: 's34:march', twelve34: 's34:twelve', funny: 's34:funny', youtube: 's34:youtube', starring: 's34:starring', himself: 's34:himself', making: 's34:making', fun: 's34:fun', overpriced: 's34:overpriced', razors: 's34:razors',
  s35: 's35', first: 's35:first', days: 's35:days', video: 's35:video', brought: 's35:brought', twelve35: 's35:twelve', thousand: 's35:thousand', orders: 's35:orders',
}
const Dubin: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KD)
  const shot = cut(f, [[0, 'office'], [q.s33 - 4, 'belt'], [q.s34 - 4, 'filming'], [q.s35 - 4, 'orders']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'office' && (() => {
        // # a small LA start-up loft: the calendar riffles 2000 → 2012; Dubin walks in with a camera on his shoulder
        const yr = Math.round(lerp(2000, 2012, span(f, q.twelve, q.later + 16)))
        return <g>
          <rect width={W} height={H} fill="#F4E4D0" />
          {Array.from({ length: 14 }, (_, i) => Array.from({ length: 9 }, (_, j) => <rect key={`${i}-${j}`} x={i * 140 + (j % 2) * 70} y={j * 60} width={140} height={60} fill="none" stroke="#E4CCB0" strokeWidth={4} />))}
          <Window id="du-w" x={1200} y={120} w={560} h={400}><Palm2 /></Window>
          <Calendar x={420} y={300} top="YEAR" big={`${yr}`} c={C.blue} s={1.3} />
          {f > q.twelve && f < q.later + 16 && [0, 1, 2].map((k) => <rect key={k} x={340 + k * 10} y={200 - ((f * 9 + k * 20) % 60)} width={160} height={30} fill={C.paper} stroke={INK} strokeWidth={3} opacity={0.8} transform={`rotate(${-20 + k * 14} 420 200)`} />)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B090" />
          {[0, 1, 2].map((k) => <Mailer key={k} x={760 + k * 110} y={FL - 30} s={1} c={C.blue} label="DSC" />)}
          <Mailer x={815} y={FL - 100} s={1} c={C.blue} label="DSC" />
          <Plant x={1860} y={FL} s={1} f={f} at={q.s32} />
          <Cast who="bbDubin" pose={act(f, [[q.s32, 'walkA', 'smiling', 'walkB', 10], [q.dubin, 'confident', 'smiling'], [q.camera, 'holdUp', 'smiling']])} at={P(lerp(-100, 1300, on(f, q.later, 40)), FL + 60, 0.92)} f={f} />
          <g transform={`translate(${lerp(-100, 1300, on(f, q.later, 40)) - 40} ${FL - 520}) scale(${on(f, q.camera - 10, 8)})`}><rect x={-70} y={-40} width={140} height={80} rx={10} fill="#3A3E4C" stroke={INK} strokeWidth={5} /><circle cx={80} cy={0} r={28} fill="#22262E" stroke={INK} strokeWidth={5} /><circle cx={-40} cy={-30} r={8} fill={C.red} /></g>
        </g>
      })()}
      {shot === 'belt' && (() => {
        // # the club: razors drop into mailers on a belt → a mail van → doorsteps get a box "every month" (months tick)
        const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN']
        const mi = Math.min(5, Math.floor(span(f, q.every, q.month + 40) * 6))
        const cam = camAt(f, [[q.s33 - 4, 700, 540, 1.0], [q.door - 10, 1500, 560, 1.0]], 30)
        return <WShot cam={cam} ww={2600}>
          <Grad id="bl-bg" top="#DDE4EE" bottom="#C8D0DC" w={1300} />
          <rect x={1300} y={0} width={1300} height={H} fill="#9ED8FF" />
          <rect x={60} y={120} width={600} height={90} rx={10} fill={C.blue} stroke={INK} strokeWidth={5} /><text x={360} y={186} textAnchor="middle" style={BB(64, 2)} fill="#FFFFFF" opacity={on(f, q.dollar, 8)}>DOLLAR SHAVE CLUB</text>
          {/* conveyor belt */}
          <rect x={60} y={700} width={1240} height={40} rx={10} fill="#3A3E4C" stroke={INK} strokeWidth={5} />
          {Array.from({ length: 16 }, (_, k) => <circle key={k} cx={100 + k * 76} cy={720} r={14} fill="#8A92A6" stroke={INK} strokeWidth={3} />)}
          {Array.from({ length: 8 }, (_, k) => { const x = ((f - q.s33) * 5 + k * 170) % 1360 + 40; return f > q.mailed && <Mailer key={k} x={x} y={690} s={0.9} c={C.blue} label="DSC" /> })}
          {/* razors dropping in from a hopper */}
          <path d="M520 280 H760 L700 420 H580 Z" fill="#C8D0DC" stroke={INK} strokeWidth={5} />
          {[0, 1, 2].map((k) => { const t = ((f - q.razor) / 18 + k / 3) % 1; return f > q.razor && <g key={k} transform={`translate(640 ${420 + t * 240})`}><rect x={-6} y={-30} width={12} height={50} rx={4} fill="#E8EEF6" stroke={INK} strokeWidth={3} /><rect x={-20} y={-40} width={40} height={14} rx={4} fill="#5AA0E8" stroke={INK} strokeWidth={3} /></g> })}
          <Cast who="bbPacker" pose={act(f, [[q.s33, 'carry', 'smiling'], [q.mailed, 'push', 'smiling']])} at={P(300, FL + 40, 0.85)} f={f} />
          <rect x={0} y={FL} width={1300} height={H - FL} fill="#B8C0CC" />
          {/* outside: a street of doors, a mail van, a box landing on each step every month */}
          <rect x={1300} y={FL} width={1300} height={H - FL} fill="#C8C0B0" />
          {[1500, 1860, 2240].map((x, k) => <House key={x} x={x} y={FL} c={[C.cream, '#FFD8C8', '#D8F0E0'][k]} roof={[C.coral, C.blue, C.teal][k]} />)}
          {[1500, 1860, 2240].map((x, k) => <Mailer key={x} x={x + 60} y={FL - 10} s={0.7} c={C.blue} o={on(f, q.door + k * 6, 8)} />)}
          <Van x={lerp(1200, 2300, span(f, q.mailed, q.door + 30))} y={FL + 110} s={0.75} />
          <Board x={2240} y={200} w={220} h={90} c={C.paper} o={on(f, q.every, 8)}><text x={0} y={30} textAnchor="middle" style={BB(80)} fill={C.red}>{months[mi]}</text></Board>
        </WShot>
      })()}
      {shot === 'filming' && (() => {
        // # shooting the funny video in the warehouse: crew + boom mic + forklift; a laptop play button MAR 6 2012;
        // # a $20 razor in a glass case gets crossed out ("overpriced")
        const cam = camAt(f, [[q.s34 - 4, 1320, 540, 1.2], [q.funny, 960, 540, 1.0], [q.making, 700, 540, 1.15]], 24)
        return <WShot cam={cam}>
          <rect width={W} height={H} fill="#DDE4EE" />
          {[0, 1, 2].map((r) => <g key={r}><rect x={60} y={170 + r * 200} width={1800} height={16} fill="#4A6A9A" stroke={INK} strokeWidth={4} />{Array.from({ length: 18 }, (_, k) => <Mailer key={k} x={130 + k * 100} y={146 + r * 200} s={0.7} c={C.blue} />)}</g>)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8C0CC" />
          {/* laptop with the video, date tag */}
          <g transform="translate(1420 760)"><rect x={-20} y={0} width={340} height={30} rx={6} fill={C.wood} stroke={INK} strokeWidth={5} />
            <g transform="translate(150 0)"><rect x={-130} y={-170} width={260} height={170} rx={10} fill="#3A3E4C" stroke={INK} strokeWidth={5} /><rect x={-118} y={-158} width={236} height={146} fill="#1E2230" /><path d="M-20 -110 L28 -84 L-20 -58 Z" fill={C.red} stroke="#FFFFFF" strokeWidth={4} /><rect x={-110} y={-30} width={220 * span(f, q.youtube, q.s35)} height={8} fill={C.red} /></g>
            <Calendar x={-80} y={-150} top="MAR 6" big="2012" c={C.red} s={0.8} /></g>
          {/* boom mic + crew */}
          <Cast who="ikStaff" pose={act(f, [[q.s34, 'holdUp', 'smiling']])} at={P(260, FL + 50, 0.8)} f={f} seed={8} />
          <path d={`M330 ${FL - 380} L760 ${FL - 520}`} stroke="#3A3E4C" strokeWidth={10} /><rect x={740} y={FL - 545} width={70} height={30} rx={14} fill="#6A7286" stroke={INK} strokeWidth={4} />
          {/* the overpriced razor in a glass case */}
          <g transform="translate(1100 620)" opacity={on(f, q.overpriced - 20, 8)}>
            <rect x={-70} y={-140} width={140} height={160} fill="#DFF4FF" fillOpacity={0.6} stroke={INK} strokeWidth={5} /><rect x={-80} y={20} width={160} height={30} fill={C.wood2} stroke={INK} strokeWidth={5} />
            <rect x={-8} y={-110} width={16} height={80} rx={6} fill="#C8CCD8" stroke={INK} strokeWidth={3} /><rect x={-30} y={-124} width={60} height={20} rx={4} fill={C.gold} stroke={INK} strokeWidth={3} />
            <PriceTag x={0} y={-180} text="$20" c={C.paper} s={0.8} />
            <path d={`M-90 -200 L${-90 + 180 * on(f, q.razors, 8)} ${-200 + 230 * on(f, q.razors, 8)}`} stroke={C.red} strokeWidth={14} strokeLinecap="round" />
          </g>
          <Cast who="bbDubin" pose={act(f, [[q.s34, 'talk', 'smiling', 'explain', 20], [q.starring, 'confident', 'smiling'], [q.making, 'pitch', 'smiling'], [q.fun, 'point', 'smiling'], [q.overpriced, 'crossNoA', 'smiling', 'crossNoB', 12]])} at={P(lerp(640, 860, span(f, q.s34, q.making)), FL + 60, 0.95)} f={f} />
          {/* forklift rolling past behind */}
          <g transform={`translate(${lerp(-300, 2200, span(f, q.funny, q.s35))} ${FL - 20})`}><rect x={-90} y={-120} width={150} height={100} rx={10} fill={C.sun} stroke={INK} strokeWidth={5} /><path d="M60 -200 V-10 M60 -40 H130" stroke="#3A3E4C" strokeWidth={10} /><circle cx={-60} cy={-10} r={24} fill="#2A2E3A" stroke={INK} strokeWidth={4} /><circle cx={30} cy={-10} r={24} fill="#2A2E3A" stroke={INK} strokeWidth={4} /><Mailer x={110} y={-70} s={0.7} c={C.blue} /></g>
        </WShot>
      })()}
      {shot === 'orders' && (() => {
        // # first two days: a wall counter rockets to 12,000 orders; phones buzz; mailers avalanche; packers swamped
        const n = Math.round(lerp(0, 12000, easeInOut(span(f, q.brought, q.orders + 20))))
        const pile = span(f, q.brought, q.orders + 30)
        return <g>
          <rect width={W} height={H} fill="#E4EAF4" />
          {Array.from({ length: 10 }, (_, k) => <rect key={k} x={k * 200} y={0} width={14} height={H} fill="#D4DCEA" />)}
          <Board x={960} y={190} w={720} h={200} c="#1E2230">
            <text x={0} y={-36} textAnchor="middle" style={BB(46)} fill="#9AEAD4">ORDERS · FIRST 2 DAYS</text>
            <text x={0} y={70} textAnchor="middle" style={BB(130)} fill={C.gold}>{n.toLocaleString('en-US')}</text>
          </Board>
          <Calendar x={260} y={220} top="DAY" big={f < q.days + 20 ? '1' : '2'} c={C.red} />
          {Array.from({ length: Math.round(60 * pile) }, (_, k) => <Mailer key={k} x={200 + rr(k) * 1520} y={FL - 10 - Math.floor(k / 12) * 50 - rr(k + 4) * 20} s={0.9} r={(rr(k + 2) - 0.5) * 40} c={C.blue} />)}
          {Array.from({ length: 6 }, (_, k) => { const t = ((f - q.brought) / 30 + k / 6) % 1; return f > q.brought && <Mailer key={`d${k}`} x={300 + k * 260} y={-60 + t * 900} s={0.9} r={t * 200} c={C.blue} /> })}
          {[0, 1, 2].map((k) => <Phone key={k} x={1640 + k * 0} y={460 + k * 0} s={0.9} r={Math.sin(f * 1.3 + k) * 8 * on(f, q.video, 6)}><rect x={-26} y={-30} width={52} height={20} rx={4} fill={C.green} /><text x={0} y={-15} textAnchor="middle" style={BB(16)} fill="#FFFFFF">NEW ORDER</text></Phone>)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8C0CC" />
          <Cast who="bbPacker" pose={act(f, [[q.s35, 'carry', 'smiling'], [q.brought, 'carryHeavy', 'shocked'], [q.orders, 'shock', 'shocked']])} at={P(560, FL + 70, 0.88)} f={f} />
          <Cast who="bbDubin" pose={act(f, [[q.s35, 'phone', 'smiling'], [q.twelve35, 'celebrate', 'smiling'], [q.orders, 'fistPump', 'smiling']])} at={P(1300, FL + 70, 0.9)} f={f} flip />
        </g>
      })()}
      <WGrade id="du" tint="#FFC27A" tintO={0.06} vig={0.36} />
      <Flash f={f} at={q.s33 - 4} /><Flash f={f} at={q.s34 - 4} /><Flash f={f} at={q.s35 - 4} />
    </g>
  )
}
// # a palm tree + sun seen through the LA window
const Palm2: React.FC = () => (
  <g><circle cx={1660} cy={200} r={50} fill={C.sun} /><path d="M1320 520 Q1300 380 1330 280" stroke="#8A5A3A" strokeWidth={20} fill="none" />{[-150, -90, -30, 30, 90].map((a, k) => <path key={k} d={`M1330 280 q${Math.cos((a * Math.PI) / 180) * 70} ${Math.sin((a * Math.PI) / 180) * 50 - 10} ${Math.cos((a * Math.PI) / 180) * 130} ${Math.sin((a * Math.PI) / 180) * 90 + 20}`} stroke="#3EA25A" strokeWidth={20} fill="none" strokeLinecap="round" />)}</g>
)

export const BW_REACH = [
  makePiece('bw-idea', 'Alive redraw, s24–s27: your home office at dusk — YOUR APP on the laptop with a $5/MO tag; ten sign-up cards fly onto the corkboard and coins drop into the cash box ($50 / MONTH board); a tiny sapling (a real start); you shrug "not a business yet"; through the big window the city lights up window by window, from ten to millions', {
    mood: 'light', Component: Idea, beats: Object.values(KI), sfx: [['s25:sign', 'pop', 0.05], ['s27:millions', 'swish', 0.06]] }),
  makePiece('bw-reach', 'Alive redraw, s28–s31: you on a rooftop with a giant megaphone, sound rings sweeping a city full of people, next to a flyer man paying a coin per person (crossed out); an upscale street where seven boutique windows light up with her red boxes (7 STORES) and a van leaves TO: THE SHOW; the talk-show stage of FAVORITE THINGS (NOV 2000), the host opens the gift and her box glows, confetti, the audience cheers; a night city cut open, every living-room TV showing the box', {
    mood: 'light', Component: Reach, beats: Object.values(KR), sfx: [['s28:word', 'swish', 0.06], ['s30:named', 'pop', 0.07]] }),
  makePiece('bw-dubin', 'Alive redraw, s32–s35: an LA start-up loft where the calendar riffles 2000 → 2012 and Dubin walks in with a camera; DOLLAR SHAVE CLUB: razors drop into mailers on a belt, a mail van, a box on every doorstep as the months tick JAN → JUN; filming the funny video in the warehouse (boom mic, forklift), a laptop play button and MAR 6 2012, a $20 razor in a glass case crossed out; an ORDERS counter rocketing to 12,000 in two days, mailers avalanche, phones buzz, the packer swamped', {
    mood: 'light', Component: Dubin, beats: Object.values(KD), sfx: [['s34:youtube', 'pop', 0.05], ['s35:orders', 'swish', 0.06]] }),
]
