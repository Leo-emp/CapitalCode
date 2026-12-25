// ============================================================
// SHORT — "Why Concert Tickets Come With So Many Extra Fees" (2026-11-18)
// Own world: a neon concert night — deep purple sky, pink/teal/gold stage
// lights, a big white ticket as the hero object.
// Visual hook (r100/r110): frame 0 = you on your phone under concert
// lights, a giant $100 ticket; on "jumps" the checkout bar slams down and
// the total flips to $127 with a flash; on "slice" the fee is cut like a
// pie into slices with three hands reaching in.
// Story (r118): how big (27% → $127, resale 31%) → who gets it (ticket
// company / venue / promoter) → trick 2: show it last (StubHub test,
// +21%, veterans +15%) → twist: US all-in price rule May 2025, StubHub
// $10M → compare totals → payoff.
// Sourced: GAO-18-347; Blake et al. 2021 (Marketing Science); FTC fees
// rule (16 CFR 464); BakerHostetler on FTC v. StubHub.
// House rules: no zoom, nothing covering anything, characters ≥ 0.75,
// short labels, safe area x 60–940, y 220–1270.
// ============================================================
import React from 'react'
import { easeOut, lerp, on, pop, Vignette } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { TallStage, W, H } from '../shorts/tall'
import { Flash, Headline, Person, Sky, win } from '../shorts/hooks1117'
import { Label } from '../charts'

const CX = 500
const SKY0 = '#2A0F45', SKY1 = '#0E0518', WHITE = '#FFFFFF', INK = '#2A0F45'
const PINK = '#FF4F7B', TEAL = '#3FD0C9', GOLD = '#F2C230', VIOLET = '#7B61FF'

// ------------------------------------------------------------ the world
// # stage lights: five coloured beams that sway slowly; a stage edge at y=stageY
const Stage: React.FC<{ f: number; stageY?: number }> = ({ f, stageY = 1290 }) => (
  <g>
    {Array.from({ length: 5 }, (_, k) => {
      const sway = Math.sin(f / 22 + k * 1.3) * 60
      return <path key={k} d={`M${120 + k * 190} 200 L${40 + k * 190 + sway} ${stageY} L${220 + k * 190 + sway} ${stageY} Z`} fill={[PINK, TEAL, GOLD, VIOLET, PINK][k]} opacity={0.1 + 0.05 * Math.sin(f / 6 + k)} />
    })}
    {Array.from({ length: 14 }, (_, k) => <circle key={k} cx={(k * 79) % 1000 + 40} cy={230 + ((k * 53) % 90)} r={3} fill={WHITE} opacity={0.4 + 0.4 * Math.sin(f / 9 + k)} />)}
  </g>
)
// # a big concert ticket with a stub; label = the price printed on it
const Ticket: React.FC<{ x: number; y: number; s?: number; price: string; col?: string; o?: number; rot?: number }> = ({ x, y, s = 1, price, col = INK, o = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <path d="M-220 -110 H220 V-30 A30 30 0 0 0 220 30 V110 H-220 V30 A30 30 0 0 0 -220 -30 Z" fill={WHITE} stroke={VIOLET} strokeWidth={8} />
    <path d="M110 -100 V100" stroke={VIOLET} strokeWidth={4} strokeDasharray="10 10" />
    <text x={-60} y={-40} textAnchor="middle" fill={VIOLET} style={{ font: '400 44px "Bebas Neue"', letterSpacing: 6 }}>CONCERT</text>
    <text x={-60} y={66} textAnchor="middle" fill={col} style={{ font: '400 110px "Bebas Neue"' }}>{price}</text>
    <g transform="translate(165 0)"><circle r={26} fill="none" stroke={PINK} strokeWidth={6} /><path d="M-10 -4 L0 8 L14 -12" stroke={PINK} strokeWidth={6} fill="none" /></g>
  </g>
)
// # a checkout bar (the last page): rows of label/amount + a TOTAL line
const Checkout: React.FC<{ x: number; y: number; rows: [string, string, number][]; total: string; totalO?: number; o?: number }> = ({ x, y, rows, total, totalO = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <rect x={-240} y={-40} width={480} height={rows.length * 64 + 150} rx={24} fill={WHITE} stroke={VIOLET} strokeWidth={6} />
    <text x={0} y={10} textAnchor="middle" fill={VIOLET} style={{ font: '400 40px "Bebas Neue"', letterSpacing: 4 }}>CHECKOUT</text>
    {rows.map(([a, b, ro], k) => <g key={k} opacity={ro}><text x={-200} y={74 + k * 64} fill={INK} style={{ font: '400 44px "Bebas Neue"' }}>{a}</text><text x={200} y={74 + k * 64} textAnchor="end" fill={k === 0 ? INK : PINK} style={{ font: '400 44px "Bebas Neue"' }}>{b}</text></g>)}
    <g opacity={totalO}><path d={`M-200 ${rows.length * 64 + 40} H200`} stroke={INK} strokeWidth={4} /><text x={-200} y={rows.length * 64 + 96} fill={INK} style={{ font: '400 56px "Bebas Neue"' }}>TOTAL</text><text x={200} y={rows.length * 64 + 96} textAnchor="end" fill={PINK} style={{ font: '400 64px "Bebas Neue"' }}>{total}</text></g>
  </g>
)
// # a pie of the fee cut into slices; n = slices shown, labels under each
const FeePie: React.FC<{ x: number; y: number; r?: number; parts: [string, string, number][]; o?: number }> = ({ x, y, r = 170, parts, o = 1 }) => {
  const n = parts.length
  return (
    <g transform={`translate(${x} ${y})`} opacity={o}>
      {parts.map(([lab, col, po], k) => {
        const a0 = (k / n) * Math.PI * 2 - Math.PI / 2, a1 = ((k + 1) / n) * Math.PI * 2 - Math.PI / 2, mid = (a0 + a1) / 2
        const push = 30 * po
        const dx = Math.cos(mid) * push, dy = Math.sin(mid) * push
        return <g key={k} transform={`translate(${dx} ${dy})`}>
          <path d={`M0 0 L${Math.cos(a0) * r} ${Math.sin(a0) * r} A${r} ${r} 0 0 1 ${Math.cos(a1) * r} ${Math.sin(a1) * r} Z`} fill={col} stroke={SKY1} strokeWidth={6} />
          <text x={Math.cos(mid) * r * 0.58} y={Math.sin(mid) * r * 0.58 + 14} textAnchor="middle" fill={WHITE} opacity={po} style={{ font: '400 38px "Bebas Neue"' }}>{lab}</text>
        </g>
      })}
    </g>
  )
}

// ============================================================ 1) HOOK (s1–s4)
const CfHook: React.FC<PieceProps> = ({ f, c }) => {
  const concert = c('s1:concert'), n100 = c('s1:100'), buy = c('s1:buy'), jumps = c('s1:jumps'), page = c('s1:page')
  const s2 = c('s2'), extra = c('s2:extra'), fees = c('s2:fees')
  const s3 = c('s3'), one = c('s3:one'), slice = c('s3:slice'), everyone = c('s3:everyone')
  const secret = c('s4:secret')
  const cut = on(f, slice, 10)
  return (
    <g>
      <TallStage id="cfh" f={f} />
      <Sky id="cfh" top={SKY0} bottom={SKY1} />
      <Stage f={f} />
      <Ticket x={CX + 60} y={560} s={0.95} price={f >= jumps ? '$127' : '$100'} col={f >= jumps ? PINK : INK} o={1 - on(f, slice - 4, 8)} rot={f >= jumps ? -3 : 0} />
      <Checkout x={CX + 160} y={830} rows={[['TICKET', '$100', 1], ['FEES', '+$27', on(f, jumps, 4)]]} total={f >= jumps ? '$127' : '$100'} totalO={on(f, buy, 6)} o={on(f, buy - 2, 6) * (1 - on(f, slice - 4, 8))} />
      <Flash f={f} at={jumps} col={PINK} k={0.2} />
      {/* # on "slice": the fee becomes a pie and splits apart */}
      <g opacity={cut}><FeePie x={CX + 120} y={760} r={190} parts={[['?', PINK, on(f, everyone, 8)], ['?', TEAL, on(f, everyone, 8)], ['?', GOLD, on(f, everyone, 8)]]} /></g>
      <g opacity={on(f, secret, 6)}><Label x={CX + 120} y={1010} text="WHO GETS EACH SLICE?" size={52} font="Bebas Neue" color={GOLD} /></g>
      <Person f={f} who="buyer" beats={[[0, 'phone', 'smiling'], [buy, 'phone', 'neutral'], [jumps, 'shock', 'shocked'], [s2, 'think', 'thinking'], [secret, 'lookFar', 'thinking']]} x={160} y={1270} s={0.85} />
      <Headline f={f} y={300} lines={[[n100, '$100 TICKETS', WHITE, 140], [jumps, 'TOTAL JUMPS', PINK, 140], [extra, 'WHERE DO FEES COME FROM?', WHITE, 92], [one, 'NOT ONE FEE', GOLD, 140], [slice, 'A SLICE FOR EVERYONE', PINK, 110], [secret, 'THE SECRET', WHITE, 140]]} />
      <Vignette id="cfh" w={W} h={H} />
    </g>
  )
}

// ============================================================ 2) HOW BIG (s5–s8)
const CfSize: React.FC<PieceProps> = ({ f, c }) => {
  const big = c('s5:big'), fees5 = c('s5:fees')
  const government = c('s6:government'), study = c('s6:study'), websites = c('s6:websites'), average = c('s6:average'), n27 = c('s6:27'), price6 = c('s6:price')
  const n100 = c('s7:100'), really = c('s7:really'), n127 = c('s7:127')
  const resale = c('s8:resale'), higher = c('s8:higher'), n31 = c('s8:31')
  // # two price bars: ticket (100) and fee stacked on top; resale bar beside it
  const B = 1180, k = 4.2
  const fee1 = on(f, n27, 14), fee2 = on(f, n31, 14)
  return (
    <g>
      <TallStage id="cfs" f={f} />
      <Sky id="cfs" top={SKY0} bottom={SKY1} />
      <Stage f={f} />
      {/* # the study: a government building + magnified ticket site */}
      <g opacity={on(f, government, 6) * (1 - on(f, average, 8))} transform={`translate(${CX} 760) scale(${pop(f, government)})`}>
        <path d="M-200 -60 L0 -170 L200 -60 Z" fill={WHITE} />{[-150, -75, 0, 75, 150].map((x) => <rect key={x} x={x - 18} y={-50} width={36} height={190} fill={WHITE} />)}<rect x={-220} y={140} width={440} height={30} fill={WHITE} />
        <text y={240} textAnchor="middle" fill={GOLD} style={{ font: '400 54px "Bebas Neue"' }}>US GOVERNMENT STUDY</text>
        <g opacity={on(f, websites, 6)}><text y={300} textAnchor="middle" fill={WHITE} style={{ font: '400 44px "Bebas Neue"' }}>TICKET WEBSITES</text></g>
      </g>
      <g opacity={on(f, average, 6)}>
        <path d={`M120 ${B} H900`} stroke={WHITE} strokeWidth={4} />
        {/* # bar 1: ticket sites */}
        <rect x={250} y={B - 100 * k} width={180} height={100 * k} fill={WHITE} rx={8} />
        <text x={340} y={B - 50 * k + 20} textAnchor="middle" fill={INK} style={{ font: '400 64px "Bebas Neue"' }}>$100</text>
        <rect x={250} y={B - 100 * k - 27 * k * fee1} width={180} height={27 * k * fee1} fill={PINK} rx={8} />
        <g opacity={on(f, n27, 6)}><text x={340} y={B - 100 * k - 27 * k - 20} textAnchor="middle" fill={PINK} style={{ font: '400 66px "Bebas Neue"' }}>+27%</text></g>
        <g opacity={on(f, n127, 6)}><text x={340} y={B - 100 * k - 27 * k - 90} textAnchor="middle" fill={WHITE} style={{ font: '400 80px "Bebas Neue"' }}>= $127</text></g>
        <text x={340} y={B + 50} textAnchor="middle" fill={WHITE} style={{ font: '400 40px "Bebas Neue"' }}>TICKET SITES</text>
        {/* # bar 2: resale sites */}
        <g opacity={on(f, resale, 6)}>
          <rect x={590} y={B - 100 * k} width={180} height={100 * k} fill={WHITE} rx={8} />
          <text x={680} y={B - 50 * k + 20} textAnchor="middle" fill={INK} style={{ font: '400 64px "Bebas Neue"' }}>$100</text>
          <rect x={590} y={B - 100 * k - 31 * k * fee2} width={180} height={31 * k * fee2} fill={GOLD} rx={8} />
          <g opacity={on(f, n31, 6)}><text x={680} y={B - 100 * k - 31 * k - 20} textAnchor="middle" fill={GOLD} style={{ font: '400 66px "Bebas Neue"' }}>+31%</text></g>
          <text x={680} y={B + 50} textAnchor="middle" fill={WHITE} style={{ font: '400 40px "Bebas Neue"' }}>RESALE SITES</text>
        </g>
      </g>
      <Headline f={f} y={300} lines={[[big, 'HOW BIG ARE THE FEES?', WHITE, 104], [average, 'ON AVERAGE: +27%', PINK, 120], [n100, '$100 → $127', WHITE, 140], [resale, 'RESALE: EVEN MORE', GOLD, 116]]} />
      <Vignette id="cfs" w={W} h={H} />
    </g>
  )
}

// ============================================================ 3) WHO GETS IT (s9–s11b)
const CfWho: React.FC<PieceProps> = ({ f, c }) => {
  const who = c('s9:who'), money = c('s9:money')
  const shared = c('s10:shared'), company = c('s10:company'), venue = c('s10:venue'), promoter = c('s10:promoter'), together = c('s10:together')
  const thing = c('s11:thing'), several = c('s11:several'), cut = c('s11:cut')
  const outside = c('s11b:outside'), first = c('s11b:first'), lower = c('s11b:lower'), pay = c('s11b:pay')
  const A = 1 - on(f, outside - 4, 8)
  return (
    <g>
      <TallStage id="cfw" f={f} />
      <Sky id="cfw" top={SKY0} bottom={SKY1} />
      <Stage f={f} />
      <g opacity={A}>
        <g opacity={on(f, who, 6) * (1 - on(f, shared, 6))} transform={`translate(${CX} 760) scale(${pop(f, who)})`}><circle r={150} fill={PINK} /><text y={40} textAnchor="middle" fill={WHITE} style={{ font: '400 120px "Bebas Neue"' }}>FEE</text></g>
        <g opacity={on(f, shared, 6)}><FeePie x={CX} y={700} r={190} parts={[['TICKETS', PINK, on(f, company, 6)], ['VENUE', TEAL, on(f, venue, 6)], ['PROMOTER', GOLD, on(f, promoter, 6)]]} /></g>
        {/* # the three businesses below their slice */}
        {[[company, 210, PINK, 'TICKET CO.'], [venue, CX, TEAL, 'VENUE'], [promoter, 790, GOLD, 'PROMOTER']].map(([at, x, col, lab], k) => (
          <g key={k} opacity={on(f, at as number, 6)} transform={`translate(${x} 1000) scale(${pop(f, at as number)})`}>
            {k === 0 && <g><rect x={-70} y={-60} width={140} height={100} rx={12} fill={col as string} /><rect x={-50} y={-40} width={100} height={50} rx={6} fill={WHITE} /></g>}
            {k === 1 && <g><path d="M-90 40 V-30 L0 -80 L90 -30 V40 Z" fill={col as string} /><rect x={-24} y={-10} width={48} height={50} fill={SKY1} /></g>}
            {k === 2 && <g><circle cy={-50} r={30} fill={col as string} /><rect x={-40} y={-20} width={80} height={60} rx={20} fill={col as string} /><path d="M40 -10 L80 -40" stroke={col as string} strokeWidth={10} strokeLinecap="round" /></g>}
            <text y={100} textAnchor="middle" fill={WHITE} style={{ font: '400 44px "Bebas Neue"' }}>{lab as string}</text>
          </g>
        ))}
        {/* # "each take their cut": three hands pull their slices */}
        <g opacity={on(f, several, 6)}><Label x={CX} y={1210} text="EACH TAKES A CUT" size={60} font="Bebas Neue" color={GOLD} /></g>
      </g>
      {/* # outside the price: the first price looks low, the real total is higher */}
      <g opacity={on(f, outside, 6)}>
        <Ticket x={CX + 80} y={620} s={0.8} price="$100" />
        <g opacity={on(f, first, 6)}><Label x={CX + 80} y={780} text="WHAT YOU SEE FIRST" size={48} font="Bebas Neue" color={TEAL} /></g>
        <g opacity={on(f, lower, 6)} transform={`translate(${CX + 80} 960) scale(${pop(f, lower)})`}><rect x={-200} y={-70} width={400} height={140} rx={20} fill={PINK} /><text y={30} textAnchor="middle" fill={WHITE} style={{ font: '400 96px "Bebas Neue"' }}>$127</text></g>
        <g opacity={on(f, pay, 6)}><Label x={CX + 80} y={1090} text="WHAT YOU REALLY PAY" size={48} font="Bebas Neue" color={PINK} /></g>
        <Person f={f} who="investorF" beats={[[outside, 'phone', 'neutral'], [lower, 'shock', 'shocked']]} x={150} y={1270} s={0.78} />
      </g>
      <Headline f={f} y={300} lines={[[who, 'WHO GETS THE MONEY?', WHITE, 110], [shared, 'THE FEE IS SHARED', PINK, 116], [thing, 'NOT FOR ONE THING', WHITE, 116], [outside, 'OUTSIDE THE PRICE', GOLD, 120]]} />
      <Vignette id="cfw" w={W} h={H} />
    </g>
  )
}

// ============================================================ 4) TRICK 2 — SHOW IT LAST (s12–s18)
const CfLast: React.FC<PieceProps> = ({ f, c }) => {
  const why = c('s12:why'), put12 = c('s12:put'), price12 = c('s12:price'), second = c('s12:second'), trick = c('s12:trick')
  const low = c('s13:low'), better = c('s13:better'), picked = c('s13:picked'), again = c('s13:again')
  const jumps = c('s13b:jumps'), people = c('s13b:people'), pay = c('s13b:pay')
  const stubhub = c('s14:stubhub'), millions = c('s14:millions')
  const full = c('s15:full'), others = c('s15:others'), last = c('s15:last')
  const late = c('s16:late'), n21 = c('s16:21')
  const experienced = c('s17:experienced'), buyers17 = c('s17:buyers'), known17 = c('s17:known'), still17 = c('s17:still'), n15 = c('s17:15')
  const power = c('s18:power')
  const A = 1 - on(f, stubhub - 4, 8), B = on(f, stubhub - 4, 8)
  return (
    <g>
      <TallStage id="cfl" f={f} />
      <Sky id="cfl" top={SKY0} bottom={SKY1} />
      <Stage f={f} />
      <g opacity={A}>
        {/* # s12: a fee tag tries to slide into the ticket price */}
        <g opacity={on(f, put12, 6) * (1 - on(f, low, 6))}><Ticket x={CX + 80} y={720} s={0.75} price="$100" /><g transform={`translate(${lerp(CX + 360, CX + 160, on(f, price12, 14))} ${lerp(980, 820, on(f, price12, 14))})`}><rect x={-80} y={-36} width={160} height={72} rx={12} fill={PINK} /><text y={18} textAnchor="middle" fill={WHITE} style={{ font: '400 50px "Bebas Neue"' }}>+ FEE</text></g></g>
        {/* # three checkout pages in a row: 1 low price, 2 seats picked, 3 total jumps */}
        {[[low, 'PAGE 1', '$100', TEAL], [picked, 'PAGE 2', 'SEATS ✓', GOLD], [jumps, 'PAGE 3', '$127', PINK]].map(([at, t, big, col], k) => (
          <g key={k} opacity={on(f, at as number, 6)} transform={`translate(${200 + k * 300} 720) scale(${pop(f, at as number)})`}>
            <rect x={-120} y={-170} width={240} height={340} rx={24} fill={WHITE} stroke={col as string} strokeWidth={8} />
            <text y={-110} textAnchor="middle" fill={INK} style={{ font: '400 40px "Bebas Neue"' }}>{t as string}</text>
            <text y={30} textAnchor="middle" fill={col as string} style={{ font: `400 ${k === 1 ? 64 : 84}px "Bebas Neue"` }}>{big as string}</text>
          </g>
        ))}
        {[0, 1].map((k) => <g key={k} opacity={on(f, k === 0 ? picked : jumps, 6)}><path d={`M${330 + k * 300} 720 l30 0 m-12 -12 l12 12 l-12 12`} stroke={WHITE} strokeWidth={6} fill="none" /></g>)}
        <g opacity={on(f, again, 6) * (1 - on(f, jumps, 6))}><Label x={CX} y={980} text="START AGAIN? NO WAY" size={56} font="Bebas Neue" color={GOLD} /></g>
        <g opacity={on(f, pay, 6)} transform={`translate(${CX + 140} 1000) scale(${pop(f, pay)})`}><rect x={-140} y={-50} width={280} height={100} rx={50} fill={PINK} /><text y={20} textAnchor="middle" fill={WHITE} style={{ font: '400 64px "Bebas Neue"' }}>PAY</text></g>
        <Person f={f} who="buyer" beats={[[why, 'think', 'thinking'], [low, 'phone', 'smiling'], [picked, 'phone', 'neutral'], [jumps, 'shock', 'shocked'], [pay, 'shrug', 'neutral']]} x={150} y={1270} s={0.8} />
      </g>
      <g opacity={B}>
        {/* # the StubHub test: two crowds, two checkouts, two spend bars */}
        <g opacity={on(f, millions, 6)}>{Array.from({ length: 40 }, (_, k) => <circle key={k} cx={130 + (k % 20) * 40} cy={480 + Math.floor(k / 20) * 40} r={14} fill={k % 2 ? TEAL : PINK} />)}</g>
        <g opacity={on(f, full, 6)}><Label x={290} y={610} text="FULL PRICE FIRST" size={44} font="Bebas Neue" color={TEAL} /></g>
        <g opacity={on(f, others, 6)}><Label x={710} y={610} text="FEES ON LAST PAGE" size={44} font="Bebas Neue" color={PINK} /></g>
        {/* # spend bars from a common base */}
        <path d="M140 1180 H860" stroke={WHITE} strokeWidth={4} />
        <g opacity={on(f, full, 6)}><rect x={200} y={1180 - 300} width={180} height={300} rx={8} fill={TEAL} /><text x={290} y={1240} textAnchor="middle" fill={WHITE} style={{ font: '400 40px "Bebas Neue"' }}>SPENT</text></g>
        <g opacity={on(f, last, 6)}><rect x={620} y={1180 - 300 - 63 * on(f, n21, 14)} width={180} height={300 + 63 * on(f, n21, 14)} rx={8} fill={PINK} /><text x={710} y={1240} textAnchor="middle" fill={WHITE} style={{ font: '400 40px "Bebas Neue"' }}>SPENT</text></g>
        <g opacity={on(f, n21, 6)} transform={`translate(710 ${1180 - 363 - 50}) scale(${pop(f, n21)})`}><text textAnchor="middle" fill={PINK} style={{ font: '400 90px "Bebas Neue"' }}>+21%</text></g>
        <g opacity={on(f, buyers17, 6) * (1 - on(f, n15, 6))} transform={`translate(${CX} 1000) scale(${pop(f, buyers17)})`}><rect x={-170} y={-50} width={340} height={100} rx={20} fill={WHITE} /><text y={22} textAnchor="middle" fill={INK} style={{ font: '400 54px "Bebas Neue"' }}>{f >= still17 ? 'STILL FELL FOR IT' : f >= known17 ? 'THEY KNEW…' : 'PRO BUYERS'}</text></g>
        <g opacity={on(f, n15, 6)} transform={`translate(${CX} 1000) scale(${pop(f, n15)})`}><rect x={-190} y={-50} width={380} height={100} rx={20} fill={GOLD} /><text y={22} textAnchor="middle" fill={INK} style={{ font: '400 58px "Bebas Neue"' }}>PROS: +15%</text></g>
      </g>
      <Headline f={f} y={300} lines={[[why, 'WHY NOT IN THE PRICE?', WHITE, 100], [second, 'TRICK 2', GOLD, 150], [low, 'LOW PRICE FIRST', TEAL, 120], [jumps, 'TOTAL JUMPS AT THE END', PINK, 92], [stubhub, 'STUBHUB TESTED IT', WHITE, 116], [late, 'FEES LATE = +21%', PINK, 120], [experienced, 'EVEN PROS: +15%', GOLD, 120], [power, 'SHOW THE FEE LAST', PINK, 116]]} />
      <Vignette id="cfl" w={W} h={H} />
    </g>
  )
}

// ============================================================ 5) TWIST, PAYOFF, CTA (s19–s23, cta)
const CfEnd: React.FC<PieceProps> = ({ f, c }) => {
  const twist = c('s19:twist'), rules = c('s19:rules'), changed = c('s19:changed')
  const may = c('s20:may'), sellers = c('s20:sellers'), full = c('s20:full'), included = c('s20:included'), start = c('s20:start')
  const stubhub = c('s21:stubhub'), n10 = c('s21:10'), settle = c('s21:settle')
  const compare = c('s22:compare'), total = c('s22:total'), first = c('s22:first')
  const never = c('s23:never'), always = c('s23:always'), shown = c('s23:shown'), last = c('s23:last')
  const cta = c('cta'), next = c('cta:next'), stores = c('cta:stores'), sweets = c('cta:sweets'), checkout = c('cta:checkout'), follow = c('cta:follow')
  const A = win(f, -6, cta), B = on(f, cta, 8)
  const allIn = on(f, full, 10)
  return (
    <g>
      <TallStage id="cfe" f={f} />
      <g opacity={A}>
        <Sky id="cfe" top={SKY0} bottom={SKY1} />
        <Stage f={f} />
        {/* # the rule: a stamped notice, then the ticket shows the all-in price from the start */}
        <g opacity={on(f, rules, 6) * (1 - on(f, compare - 4, 8))} transform={`translate(${CX} 600) scale(${pop(f, rules)})`}>
          <rect x={-230} y={-110} width={460} height={220} rx={16} fill={WHITE} stroke={GOLD} strokeWidth={8} />
          <text y={-30} textAnchor="middle" fill={INK} style={{ font: '400 56px "Bebas Neue"' }}>NEW US RULE</text>
          <g opacity={on(f, may, 6)}><text y={50} textAnchor="middle" fill={PINK} style={{ font: '400 64px "Bebas Neue"' }}>MAY 2025</text></g>
        </g>
        <g opacity={on(f, sellers, 6) * (1 - on(f, compare - 4, 8))}><Ticket x={CX} y={900} s={0.8} price={allIn > 0.5 ? '$127' : '$100'} col={allIn > 0.5 ? PINK : INK} /><g opacity={on(f, included, 6)}><Label x={CX} y={1060} text="FEES INCLUDED" size={52} font="Bebas Neue" color={TEAL} /></g></g>
        <g opacity={on(f, n10, 6) * (1 - on(f, compare - 4, 8))} transform={`translate(${CX} 1160) scale(${pop(f, n10)})`}><rect x={-230} y={-50} width={460} height={100} rx={20} fill={GOLD} /><text y={22} textAnchor="middle" fill={INK} style={{ font: '400 54px "Bebas Neue"' }}>STUBHUB: $10 MILLION</text></g>
        {/* # compare the totals: two checkout totals side by side */}
        <g opacity={on(f, compare, 6)}>
          <g transform="translate(275 620) scale(0.82) translate(-275 -620)"><Checkout x={275} y={620} rows={[['SITE A', '$95', 1]]} total="$131" totalO={on(f, total, 6)} /></g>
          <g transform="translate(735 620) scale(0.82) translate(-735 -620)"><Checkout x={735} y={620} rows={[['SITE B', '$105', 1]]} total="$122" totalO={on(f, total, 6)} /></g>
          <g opacity={on(f, total, 6)}><path d="M690 880 l40 40 l80 -80" stroke={TEAL} strokeWidth={16} fill="none" strokeLinecap="round" /></g>
          <g opacity={on(f, first, 6)}><Label x={CX + 120} y={1060} text="COMPARE THE TOTAL" size={64} font="Bebas Neue" color={TEAL} /></g>
        </g>
        <Person f={f} who="buyer" beats={[[twist, 'think', 'thinking'], [changed, 'celebrate', 'smiling'], [compare, 'phone', 'thinking'], [never, 'explain', 'smug']]} x={140} y={1270} s={0.78} />
      </g>
      <g opacity={B}>
        {/* # CTA teaser: a supermarket checkout lane lined with sweets */}
        <Sky id="cfe2" top="#FFF3E0" bottom="#FFD8A8" />
        <rect x={80} y={900} width={900} height={60} fill="#5B6B7A" />
        <rect x={560} y={760} width={360} height={140} rx={12} fill="#2F3E4D" /><rect x={600} y={680} width={140} height={90} rx={8} fill="#111" /><text x={670} y={738} textAnchor="middle" fill="#3CC47C" style={{ font: '400 40px "Bebas Neue"' }}>CHECKOUT</text>
        {Array.from({ length: 12 }, (_, k) => <g key={k} opacity={on(f, sweets - 6 + k, 3)} transform={`translate(${130 + (k % 6) * 70} ${700 + Math.floor(k / 6) * 90})`}><rect x={-28} y={-36} width={56} height={72} rx={8} fill={[PINK, GOLD, TEAL, VIOLET][k % 4]} /><circle r={12} fill={WHITE} opacity={0.6} /></g>)}
        <Person f={f} who="investorF" beats={[[cta, 'idle', 'thinking'], [sweets, 'shock', 'shocked'], [follow, 'waveA', 'smiling', 'waveB', 14]]} x={300} y={1270} s={0.8} />
      </g>
      <Headline f={f} y={300} lines={[[twist, 'THE TWIST', WHITE, 150], [rules, 'THE RULES CHANGED', GOLD, 120], [full, 'FULL PRICE FROM THE START', TEAL, 92], [stubhub, 'STUBHUB PAID $10M', GOLD, 116], [compare, 'COMPARE THE TOTAL', TEAL, 120], [never, 'NEVER EXTRA', PINK, 140], [shown, 'JUST SHOWN LAST', PINK, 130], [next, 'NEXT VIDEO', '#2A0F45', 120], [sweets, 'SWEETS AT THE CHECKOUT', '#E5484D', 96]]} />
      <Vignette id="cfe" w={W} h={H} />
    </g>
  )
}

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
export const CONCERTFEE = [
  makePiece('cf-hook', 'Short hook (r100/r110): a neon concert night; you on your phone under swaying stage lights; a giant white CONCERT ticket says $100 and a CHECKOUT card shows TICKET $100; on "jumps" a +$27 fee line lands, the total flips to $127 with a pink flash (TOTAL JUMPS); on "slice" the fee becomes a pie split into three slices (A SLICE FOR EVERYONE, WHO GETS EACH SLICE?)', {
    canvas: 'tall', mood: 'dark', Component: CfHook,
    beats: [...beat('s1', ['', 'concert', '100', 'buy', 'jumps', 'page']), ...beat('s2', ['', 'extra', 'fees']), ...beat('s3', ['', 'one', 'slice', 'everyone']), ...beat('s4', ['', 'secret'])],
    sfx: [['s1:jumps', 'impact', 0.5], ['s3:slice', 'swish', 0.4], ['s4:secret', 'chime', 0.4]] }),
  makePiece('cf-size', 'Short: a US GOVERNMENT STUDY building over TICKET WEBSITES; then two price bars — a $100 ticket gets a pink +27% fee block stacked on top (= $127), and a resale bar gets a gold +31% block (RESALE: EVEN MORE)', {
    canvas: 'tall', mood: 'dark', Component: CfSize,
    beats: [...beat('s5', ['', 'big', 'fees']), ...beat('s6', ['', 'government', 'study', 'websites', 'average', '27', 'price']), ...beat('s7', ['', '100', 'really', '127']), ...beat('s8', ['', 'resale', 'higher', '31'])],
    sfx: [['s6:government', 'pop', 0.35], ['s6:27', 'thud', 0.45], ['s7:127', 'cash', 0.4], ['s8:31', 'thud', 0.4]] }),
  makePiece('cf-who', 'Short: a pink FEE coin splits into a pie of three slices — TICKETS, VENUE, PROMOTER — each above its business (ticket machine, venue building, promoter with a mic) (EACH TAKES A CUT); then a $100 ticket (WHAT YOU SEE FIRST) over a pink $127 (WHAT YOU REALLY PAY)', {
    canvas: 'tall', mood: 'dark', Component: CfWho,
    beats: [...beat('s9', ['', 'who', 'money']), ...beat('s10', ['', 'shared', 'company', 'venue', 'promoter', 'together']), ...beat('s11', ['', 'thing', 'several', 'cut']), ...beat('s11b', ['', 'outside', 'first', 'lower', 'pay'])],
    sfx: [['s10:shared', 'swish', 0.4], ['s10:company', 'pop', 0.3], ['s10:venue', 'pop', 0.3], ['s10:promoter', 'pop', 0.3], ['s11b:lower', 'thud', 0.4]] }),
  makePiece('cf-last', 'Short: TRICK 2 — three checkout pages in a row: PAGE 1 $100, PAGE 2 SEATS ✓ (START AGAIN? NO WAY), PAGE 3 $127, and you tap PAY anyway; then the StubHub test — a crowd of millions split in two, FULL PRICE FIRST vs FEES ON LAST PAGE, the fees-last spend bar grows +21%, and a gold PROS: +15% badge', {
    canvas: 'tall', mood: 'dark', Component: CfLast,
    beats: [...beat('s12', ['', 'why', 'put', 'price', 'second', 'trick']), ...beat('s13', ['', 'low', 'better', 'picked', 'again']), ...beat('s13b', ['', 'jumps', 'people', 'pay']), ...beat('s14', ['', 'stubhub', 'millions']), ...beat('s15', ['', 'full', 'others', 'last']), ...beat('s16', ['', 'late', '21']), ...beat('s17', ['', 'experienced', 'buyers', 'known', 'still', '15']), ...beat('s18', ['', 'power'])],
    sfx: [['s12:second', 'chime', 0.35], ['s13b:jumps', 'thud', 0.4], ['s13b:pay', 'pop', 0.3], ['s16:21', 'thud', 0.45], ['s17:15', 'pop', 0.35]] }),
  makePiece('cf-end', 'Short twist + CTA: a NEW US RULE notice, MAY 2025; the ticket now shows $127 from the start (FEES INCLUDED); a gold STUBHUB: $10 MILLION badge; two checkouts — site A $95 → $131 vs site B $105 → $122 with a tick (COMPARE THE TOTAL); NEVER EXTRA, JUST SHOWN LAST; teaser — a warm supermarket checkout lane filling with sweets', {
    canvas: 'tall', mood: 'dark', Component: CfEnd,
    beats: [...beat('s19', ['', 'twist', 'rules', 'changed']), ...beat('s20', ['', 'may', 'sellers', 'full', 'included', 'start']), ...beat('s21', ['', 'stubhub', '10', 'settle']), ...beat('s22', ['', 'compare', 'total', 'first']), ...beat('s23', ['', 'never', 'always', 'shown', 'last']), ...beat('cta', ['', 'next', 'stores', 'sweets', 'checkout', 'follow'])],
    sfx: [['s19:twist', 'chime', 0.4], ['s20:may', 'thud', 0.4], ['s21:10', 'cash', 0.4], ['s22:total', 'ding', 0.35], ['cta:sweets', 'pop', 0.35]] }),
]
