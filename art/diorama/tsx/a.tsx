// ============================================================
// TSX part a — Tesla full story redraw, s1–s28.
// tsr-hook (s1–s8): a Tesla glides past you this week; counter 10,000,000+ cars; Dec 2008 a calendar with "3 DAYS" from
//   bankrupt; a 2006 four-line plan ending DON'T TELL ANYONE; you think "just a car company"; the price is a bet on
//   something it barely sells (a robotaxi silhouette); no cars/stocks knowledge needed; a road map: STARTED → NEARLY
//   DIED → GREW → TODAY → HEADING.
// tsr-start (s9–s12): July 2003 California, two founders (Eberhard, Tarpenning) set up a tiny company in a garage; the
//   idea: an electric car with no compromises — a fast EV beats a gas sports car in a drag race, not a slow little box;
//   Musk arrives early 2004 with money: $6.5M of the first $7.5M, becomes chairman.
// tsr-plan (s13–s21): Aug 2006 Musk posts the plan on the website — four steps appear on a blog page: 1 sports car,
//   2 affordable car with that money, 3 even more affordable car, 4 also clean power like solar; DON'T TELL ANYONE; why
//   start expensive? new kind of car = new parts in tiny numbers = a fortune; start where buyers pay a lot, use their
//   money to build the next cheaper car (a staircase of three cars).
// tsr-roadster (s22–s28): step one nearly killed it — the Roadster, first buyers early 2008; Lotus built most of it in
//   England, Tesla added battery + motor; $100,000+ even after a $7,500 tax break; by March 2010 only 1,063 sold; spent
//   far more than it took in, 2008 lost ~$83M; the 2008 money crisis — cash for young companies very hard to find.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, P, pop, on, rr, WGrade, Grad, Flash, Coin, Bill, Sparkle, Confetti,
  Calendar, Board, Lamp, Window, Phone, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, clamp01,
} from '../bbw/kit'
import { Tag } from '../msx/a'

const q_ = (c: (k: string) => number, K: Record<string, string>) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<string, number>

// # this video's motif: a sleek generic electric car (side view), body colour per model; no badge
export const EV: React.FC<{ x: number; y: number; s?: number; col?: string; kind?: 'sedan' | 'sport' | 'suv' | 'cab'; flip?: boolean; glow?: number }> = ({ x, y, s = 1, col = '#E8E8EE', kind = 'sedan', flip, glow = 0 }) => {
  const roof = kind === 'sport' ? 'M-150 -70 Q-60 -130 60 -120 Q130 -110 170 -70' : kind === 'suv' ? 'M-190 -70 Q-150 -170 20 -170 Q130 -168 180 -80' : kind === 'cab' ? 'M-150 -70 Q-120 -170 0 -170 Q120 -170 150 -70' : 'M-180 -70 Q-110 -150 20 -150 Q130 -146 190 -78'
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {glow > 0 && <ellipse cx={0} cy={0} rx={300} ry={30} fill="#7AE0FF" opacity={glow * 0.5} />}
      <path d={`M-250 -10 Q-250 -60 -200 -70 ${roof.replace('M', 'L')} L230 -60 Q260 -50 260 -10 V10 H-250 Z`} fill={col} stroke={INK} strokeWidth={6} />
      <path d={kind === 'cab' ? 'M-120 -76 Q-96 -150 0 -150 Q96 -150 120 -76 Z' : kind === 'suv' ? 'M-160 -78 Q-130 -150 20 -150 Q110 -150 150 -84 Z' : 'M-150 -76 Q-96 -130 20 -132 Q110 -128 160 -82 Z'} fill="#2A3444" stroke={INK} strokeWidth={4} />
      <path d="M-10 -130 V-76" stroke={col} strokeWidth={6} />
      <circle cx={-160} cy={10} r={48} fill={INK} /><circle cx={170} cy={10} r={48} fill={INK} />
      <circle cx={-160} cy={10} r={22} fill="#C8CCD4" /><circle cx={170} cy={10} r={22} fill="#C8CCD4" />
      <rect x={236} y={-46} width={24} height={12} rx={4} fill="#FFFDE0" />
    </g>
  )
}
// # a road strip with dashed centre line, scrolling with t
export const Road: React.FC<{ y: number; t?: number; col?: string }> = ({ y, t = 0, col = '#5A5A64' }) => (
  <g><rect x={0} y={y} width={W} height={H - y} fill={col} />{Array.from({ length: 14 }, (_, k) => <rect key={k} x={((k * 160 - t) % 2240 + 2240) % 2240 - 160} y={y + 50} width={90} height={12} fill="#F4E8B8" />)}</g>
)

// ------------------------------------------------------------ tsr-hook (s1–s8)
const KH = {
  s1: 's1', seen: 's1:seen', tesla: 's1:tesla', past: 's1:past', week: 's1:week',
  s2: 's2', built: 's2:built', ten: 's2:ten', million: 's2:million', cars: 's2:cars',
  s3: 's3', december: 's3:december', boss: 's3:boss', three: 's3:three', days: 's3:days', bankrupt: 's3:bankrupt',
  s4: 's4', plan: 's4:plan', four: 's4:four', lines: 's4:lines', written: 's4:written', six: 's4:six', words: 's4:words', tell: 's4:tell', anyone: 's4:anyone',
  s5: 's5', thinking: 's5:thinking', car: 's5:car', company: 's5:company', story: 's5:story', right: 's5:right',
  s6: 's6', mostly: 's6:mostly', yes: 's6:yes', price: 's6:price', betting: 's6:betting', barely: 's6:barely', sells: 's6:sells',
  s7: 's7', need: "s7:don't", anything: 's7:anything', stocks: 's7:stocks', okay: 's7:okay',
  s8: 's8', step: 's8:step', started: 's8:started', died: 's8:died', grew: 's8:grew', today: 's8:today', heading: 's8:heading',
}
const Hook: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KH)
  const shot = cut(f, [[0, 'street'], [q.s3 - 4, 'xmas'], [q.s4 - 4, 'note'], [q.s5 - 4, 'think'], [q.s7 - 4, 'map']] as [number, string][])
  const FL = 900
  return (
    <g>
      {shot === 'street' && (() => {
        // # a sunny street: you on the pavement, a white EV whooshes past; then a counter of cars piling up to 10,000,000+
        const many = f >= q.s2
        return <g>
          <Grad id="ths-sky" top="#9AD4FF" bottom="#FFF4E0" />
          {Array.from({ length: 7 }, (_, k) => <rect key={k} x={k * 290 - 40} y={340 - rr(k) * 160} width={260} height={600} fill={['#F2D6B0', '#E8C8A0', '#D8E0E8'][k % 3]} stroke={INK} strokeOpacity={0.3} strokeWidth={4} />)}
          <rect x={0} y={FL - 60} width={W} height={60} fill="#C8C0B0" />
          <Road y={FL} t={f * 8} />
          {!many && <EV x={lerp(-400, 2300, span(f, q.tesla, q.week + 20))} y={FL + 70} s={1.1} col="#F4F4F8" />}
          {!many && <Cast who="hero" pose={act(f, [[0, 'idle', 'smiling'], [q.past, 'point', 'smiling']])} at={P(1500, FL - 40, 0.62)} f={f} flip />}
          {many && <g>{Array.from({ length: Math.round(lerp(1, 36, span(f, q.built, q.cars + 10))) }, (_, k) => <EV key={k} x={120 + (k % 9) * 210} y={FL + 60 - Math.floor(k / 9) * 120} s={0.34} col={['#F4F4F8', '#E84A3A', '#2A3444', '#5AA8E8', '#9AA4B0'][k % 5]} />)}
            <Board x={960} y={240} w={760} h={220} c="#0A1E2A"><text x={0} y={-40} textAnchor="middle" style={BB(40)} fill="#9AF0E0">TESLA CARS BUILT SO FAR</text><text x={0} y={70} textAnchor="middle" style={BB(110)} fill={C.gold}>{Math.round(lerp(0, 10, span(f, q.built, q.million))).toLocaleString('en-US')},000,000+</text></Board></g>}
        </g>
      })()}
      {shot === 'xmas' && (() => {
        // # December 2008 at night: an empty office with a cash meter at zero, a red calendar flips 3 → 2 → 1 DAYS
        const d = 3 - Math.min(2, Math.floor(span(f, q.days, q.bankrupt + 30) * 3))
        return <g>
          <rect width={W} height={H} fill="#141A2A" />
          <Window id="thx-w" x={1300} y={160} w={460} h={360} night={1} />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#2A2E3A" />
          <Calendar x={420} y={260} top="DECEMBER" big="2008" c={C.red} s={1} />
          <g transform={`translate(960 440) scale(${pop(f, q.three)})`}><rect x={-200} y={-150} width={400} height={300} rx={20} fill="#FFFDF0" stroke={INK} strokeWidth={8} /><text y={40} textAnchor="middle" style={BB(170)} fill={C.red}>{d}</text><text y={120} textAnchor="middle" style={BB(40)} fill={INK}>DAYS FROM BANKRUPT</text></g>
          <g transform="translate(1500 760)"><rect x={-180} y={-80} width={360} height={160} rx={16} fill="#2A3240" stroke={INK} strokeWidth={6} /><text y={-20} textAnchor="middle" style={BB(32)} fill="#9AF0E0">CASH LEFT</text><text y={50} textAnchor="middle" style={BB(60)} fill="#FF8A7A">$0.{Math.round(lerp(99, 0, span(f, q.s3, q.bankrupt)))}M</text></g>
          <Tag x={960} y={110} t="ITS OWN BOSS SAYS SO" s={0.75} fill={C.paper} o={on(f, q.boss, 8)} />
        </g>
      })()}
      {shot === 'note' && (() => {
        // # a 2006 notebook page; four lines write themselves; the last three words underlined in red: DON'T TELL ANYONE
        const lines = ['1 · BUILD A SPORTS CAR', '2 · USE THAT MONEY → AN AFFORDABLE CAR', '3 · USE THAT MONEY → AN EVEN CHEAPER CAR', '4 · ALSO OFFER CLEAN POWER']
        return <g>
          <rect width={W} height={H} fill="#E8DCC4" />
          <g transform="translate(960 560) rotate(-2)"><rect x={-640} y={-420} width={1280} height={840} fill="#FFFDF4" stroke={INK} strokeWidth={8} />{Array.from({ length: 12 }, (_, k) => <path key={k} d={`M-600 ${-320 + k * 64} H600`} stroke="#9AC8F0" strokeWidth={2} />)}<path d="M-520 -420 V420" stroke="#F0A0A0" strokeWidth={4} />
            <text x={-480} y={-340} style={BB(40)} fill={C.grey}>THE PLAN · 2006</text>
            {lines.map((t, k) => <text key={k} x={-480} y={-210 + k * 110} style={BB(50)} fill={INK} opacity={0.22 + 0.78 * on(f, q.lines + k * 8, 8)}>{t}</text>)}
            <g opacity={on(f, q.tell, 8)}><text x={-480} y={290} style={BB(70)} fill={C.red}>DON'T TELL ANYONE</text><path d={`M-480 306 H${-480 + 560 * on(f, q.anyone, 12)}`} stroke={C.red} strokeWidth={8} /></g></g>
        </g>
      })()}
      {shot === 'think' && (() => {
        // # you with a thought bubble "JUST A CAR COMPANY?"; then a price tag balloon tied to a faint robotaxi silhouette
        const bet = f >= q.s6
        return <g>
          <Grad id="tht-sky" top="#BDE0F8" bottom="#FFF4E0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B890" />
          <Cast who="hero" pose={act(f, [[q.s5, 'think', 'neutral'], [q.right, 'shrug', 'smiling'], [q.s6, 'point', 'smiling'], [q.barely, 'scratchHead', 'worried']])} at={P(460, FL + 80, 0.82)} f={f} />
          {!bet && <g><EV x={1300} y={FL - 40} s={1.1} col="#F4F4F8" /><g transform={`translate(860 280) scale(${pop(f, q.thinking)})`}><ellipse rx={300} ry={110} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><text y={20} textAnchor="middle" style={BB(56)} fill={INK}>JUST A CAR COMPANY?</text></g></g>}
          {bet && <g><EV x={1000} y={FL - 40} s={0.8} col="#F4F4F8" /><g opacity={on(f, q.betting, 10)}><g opacity={0.35 + 0.15 * Math.sin(f / 8)}><EV x={1500} y={FL - 40} s={1} col="#BDE6FF" kind="cab" /></g><path d={`M1500 ${FL - 220} Q1480 400 1500 300`} stroke={INK} strokeWidth={4} fill="none" /><g transform={`translate(1500 ${240 + Math.sin(f / 14) * 16})`}><path d="M-170 -70 H130 L180 0 L130 70 H-170 Z" fill="#FFE08A" stroke={INK} strokeWidth={6} /><text x={-10} y={20} textAnchor="middle" style={BB(56)} fill={INK}>TODAY'S PRICE</text></g></g>
            <Tag x={1000} y={600} t="WHAT IT SELLS: CARS" s={0.6} fill={C.paper} o={on(f, q.mostly, 8)} /><Tag x={1500} y={600} t="WHAT IT'S BETTING ON: BARELY SELLS YET" s={0.55} fill="#FFF0D8" o={on(f, q.barely, 8)} /></g>}
        </g>
      })()}
      {shot === 'map' && (() => {
        // # a winding road on a green hill with 5 signposts; a little EV drives from sign to sign
        const stops = [['STARTED', q.started], ['NEARLY DIED', q.died], ['GREW', q.grew], ['TODAY', q.today], ['HEADING', q.heading]] as [string, number][]
        const pts = [[220, 820], [600, 700], [980, 760], [1360, 620], [1720, 520]]
        const t = clamp01(span(f, q.started, q.heading + 20)) * 4
        const i = Math.min(3, Math.floor(t)); const u = t - i
        return <g>
          <Grad id="thm-sky" top="#FFC89A" bottom="#FFF4E0" />
          <path d="M0 640 Q480 520 960 600 T1920 480 V1080 H0 Z" fill="#9AD07A" />
          <path d={`M${pts.map((p) => p.join(' ')).join(' L')}`} stroke="#C8A06A" strokeWidth={60} fill="none" strokeLinejoin="round" strokeLinecap="round" />
          {stops.map(([t2, at], k) => <g key={t2} transform={`translate(${pts[k][0]} ${pts[k][1] - 40})`} opacity={0.35 + 0.65 * on(f, at, 8)}><path d="M0 0 V-160" stroke={C.wood2} strokeWidth={10} /><g transform={`translate(0 -190) scale(${0.85 + 0.15 * pop(f, at)})`}><rect x={-120} y={-40} width={240} height={80} rx={10} fill={k === 1 ? '#FFD0C8' : C.paper} stroke={INK} strokeWidth={4} /><text y={14} textAnchor="middle" style={BB(36)} fill={INK}>{t2}</text></g></g>)}
          <EV x={lerp(pts[i][0], pts[i + 1][0], u)} y={lerp(pts[i][1], pts[i + 1][1], u) - 30} s={0.34} col="#F4F4F8" />
          <Tag x={960} y={110} t={f < q.s8 ? 'NO CAR OR STOCK KNOWLEDGE NEEDED' : 'STEP BY STEP'} s={0.8} fill={C.paper} o={on(f, f < q.s8 ? q.anything : q.step, 8)} />
        </g>
      })()}
      <WGrade id="tsh" tint="#FFB86A" tintO={0.05} vig={0.34} />
      <Flash f={f} at={q.s2} /><Flash f={f} at={q.s3 - 4} /><Flash f={f} at={q.s4 - 4} /><Flash f={f} at={q.s5 - 4} /><Flash f={f} at={q.s6} /><Flash f={f} at={q.s7 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ tsr-start (s9–s12)
const KS = {
  s9: 's9', started: 's9:started', july: 's9:july', entrepreneurs: 's9:entrepreneurs', martin: 's9:martin', marc: 's9:marc', set: 's9:set', tiny: 's9:tiny', california: 's9:california',
  s10: 's10', idea: 's10:idea', electric: 's10:electric', compromises: 's10:compromises', fast: 's10:fast', beat: 's10:beat', sports: 's10:sports', slow: 's10:slow', box: 's10:box',
  s11: 's11', elon: 's11:elon', not: 's11:not', arrived: 's11:arrived', early: 's11:early', money: 's11:money',
  s12: 's12', put: 's12:put', six: 's12:six', half: 's12:half', first: 's12:first', seven: 's12:seven', raised: 's12:raised', chairman: 's12:chairman',
}
const Start: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KS)
  const shot = cut(f, [[0, 'garage'], [q.s10 - 4, 'race'], [q.s11 - 4, 'musk']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'garage' && (() => {
        // # a sunny California street, palm trees, a small office/garage door rolls up: two founders inside with a
        //   whiteboard sketch of an EV; a TINY COMPANY sign
        const door = on(f, q.set, 20)
        return <g>
          <Grad id="tsg-sky" top="#FFC89A" bottom="#FFF0DC" />
          {[180, 1740].map((x) => <g key={x}><path d={`M${x} ${FL} Q${x + 10} 500 ${x - 10} 360`} stroke={C.wood2} strokeWidth={22} fill="none" />{[-1, 1, -0.4, 0.4].map((d, k) => <path key={k} d={`M${x - 10} 360 Q${x - 10 + d * 120} ${300 + k * 10} ${x - 10 + d * 200} ${380 + k * 10}`} stroke="#3A9A4A" strokeWidth={18} fill="none" />)}</g>)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B890" />
          <g transform="translate(960 940)"><rect x={-560} y={-560} width={1120} height={560} fill="#F4E8D4" stroke={INK} strokeWidth={8} /><rect x={-480} y={-440} width={960} height={440} fill="#5A4A3A" /><rect x={-460} y={-420} width={360} height={240} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><g transform="translate(-280 -300) scale(0.4)"><EV x={0} y={0} col="#FFFFFF" /></g><rect x={-480} y={-440} width={960} height={440 * (1 - door)} fill="#C8C8D0" stroke={INK} strokeWidth={5} />{Array.from({ length: 6 }, (_, k) => <path key={k} d={`M-480 ${-440 + k * 70 * (1 - door)} H480`} stroke={INK} strokeOpacity={0.3} strokeWidth={3} />)}<g transform="translate(0 -620)"><rect x={-260} y={-50} width={520} height={100} rx={10} fill="#E84A3A" stroke={INK} strokeWidth={5} /><text y={20} textAnchor="middle" style={BB(56)} fill="#FFFFFF">TESLA MOTORS</text></g></g>
          {door > 0.6 && ['lawyer', 'coder'].map((w, k) => <Cast key={w} who={w} pose={act(f, [[q.set, 'present', 'smiling'], [q.california, 'thumbsUp', 'smiling']])} at={P(860 + k * 260, FL + 60, 0.6)} f={f} flip={k === 1} seed={k + 8} />)}
          <Calendar x={260} y={180} top="JULY" big="2003" c={C.red} s={0.8} />
          <Tag x={1100} y={110} t="TWO FOUNDERS · EBERHARD & TARPENNING" s={0.7} fill={C.paper} o={on(f, q.entrepreneurs, 8)} />
        </g>
      })()}
      {shot === 'race' && (() => {
        // # a drag strip: a sleek electric sports car leaves a gas sports car in a cloud of smoke; a "slow little box"
        //   ghost car crossed out at the side
        const t = span(f, q.fast, q.sports + 30)
        return <g>
          <Grad id="tsr-sky" top="#9AC8F0" bottom="#F0F6FF" />
          <rect x={0} y={560} width={W} height={H - 560} fill="#5A5A64" />
          <path d="M0 760 H1920" stroke="#FFFFFF" strokeWidth={8} strokeDasharray="40 30" />
          <rect x={1720} y={560} width={40} height={520} fill="url(#tsr-chk)" />
          <defs><pattern id="tsr-chk" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill={INK} /><rect x="20" y="20" width="20" height="20" fill={INK} /><rect x="20" width="20" height="20" fill="#FFFFFF" /><rect y="20" width="20" height="20" fill="#FFFFFF" /></pattern></defs>
          <EV x={lerp(200, 1620, t)} y={700} s={0.8} col="#E84A3A" kind="sport" glow={on(f, q.electric, 8)} />
          <g transform={`translate(${lerp(200, 1100, t)} 940) scale(0.8)`}><path d="M-250 -10 Q-250 -60 -200 -70 L-150 -70 Q-60 -130 60 -120 L170 -70 L230 -60 Q260 -50 260 -10 V10 H-250 Z" fill="#F2C84A" stroke={INK} strokeWidth={6} /><circle cx={-160} cy={10} r={48} fill={INK} /><circle cx={170} cy={10} r={48} fill={INK} />{Array.from({ length: 5 }, (_, k) => <circle key={k} cx={-300 - k * 50} cy={-20 - k * 10} r={30 + k * 8} fill="#9A9AA0" opacity={0.5 - k * 0.08} />)}</g>
          <Tag x={360} y={640} t="ELECTRIC" s={0.55} fill="#B8F0A0" o={on(f, q.electric, 8)} /><Tag x={360} y={870} t="GAS-POWERED SPORTS CAR" s={0.5} fill={C.paper} o={on(f, q.beat, 8)} />
          <g transform="translate(1500 300)" opacity={on(f, q.slow, 8)}><rect x={-140} y={-80} width={280} height={140} rx={20} fill="#D8D8D8" stroke={INK} strokeWidth={5} /><circle cx={-80} cy={70} r={30} fill={INK} /><circle cx={80} cy={70} r={30} fill={INK} /><text y={0} textAnchor="middle" style={BB(32)} fill={INK}>SLOW LITTLE BOX</text><path d="M-170 -100 L170 110 M170 -100 L-170 110" stroke={C.red} strokeWidth={12} /></g>
          <Tag x={760} y={110} t="AN ELECTRIC CAR WITH NO COMPROMISES" s={0.8} fill={C.paper} o={on(f, q.compromises, 8)} />
        </g>
      })()}
      {shot === 'musk' && (() => {
        // # early 2004: Musk arrives (generic suited figure) carrying a briefcase; a funding jar labelled FIRST $7.5M fills,
        //   most of it ($6.5M) in his colour; a CHAIRMAN nameplate pops
        const fill = on(f, q.raised, 30)
        return <g>
          <rect width={W} height={H} fill="#EEE8DC" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#9A8A70" />
          <Calendar x={240} y={200} top="EARLY" big="2004" c={C.blue} s={0.8} />
          <Cast who="bbDubin" pose={act(f, [[q.s11, 'walkA', 'smiling', 'walkB', 10], [q.money, 'carry', 'smiling'], [q.put, 'offer', 'smiling'], [q.chairman, 'present', 'smiling']])} at={P(lerp(200, 640, span(f, q.s11, q.money)), FL + 80, 0.78)} f={f} seed={4} />
          <Tag x={lerp(200, 640, span(f, q.s11, q.money))} y={360} t="ELON MUSK" s={0.6} fill={C.paper} o={on(f, q.elon, 8)} />
          <Tag x={760} y={110} t="NOT ONE OF THE TWO FOUNDERS — HE ARRIVED WITH MONEY" s={0.6} fill="#FFF0D8" o={on(f, q.not, 8) * (1 - on(f, q.s12, 8))} />
          <g transform="translate(1340 960)"><path d="M-220 -560 H220 V-40 Q220 0 180 0 H-180 Q-220 0 -220 -40 Z" fill="#EEF8FF" opacity={0.6} stroke={INK} strokeWidth={8} /><rect x={-210} y={-520 * fill * (6.5 / 7.5)} width={420} height={520 * fill * (6.5 / 7.5)} fill="#5AC88A" /><rect x={-210} y={-520 * fill} width={420} height={520 * fill * (1 / 7.5)} fill="#9AA4B0" /><text y={-600} textAnchor="middle" style={BB(46)} fill={INK}>FIRST $7.5M RAISED</text><text y={-160} textAnchor="middle" style={BB(70)} fill={INK} opacity={on(f, q.six, 8)}>$6.5M</text><text y={-90} textAnchor="middle" style={BB(32)} fill={INK} opacity={on(f, q.six, 8)}>FROM MUSK</text></g>
          {f >= q.chairman && <g transform={`translate(640 420) scale(${pop(f, q.chairman)})`}><rect x={-180} y={-44} width={360} height={88} rx={10} fill="#3A2A1A" stroke={INK} strokeWidth={5} /><text y={16} textAnchor="middle" style={BB(46)} fill={C.gold}>CHAIRMAN</text></g>}
        </g>
      })()}
      <WGrade id="tss" tint="#FFB86A" tintO={0.05} vig={0.34} />
      <Flash f={f} at={q.s10 - 4} /><Flash f={f} at={q.s11 - 4} /><Flash f={f} at={q.s12} />
    </g>
  )
}

// ------------------------------------------------------------ tsr-plan (s13–s21)
const KP = {
  s13: 's13', later: 's13:later', august: 's13:august', posted: 's13:posted', plan: 's13:plan', website: 's13:website',
  s14: 's14', build: 's14:build', sports: 's14:sports', car: 's14:car',
  s15: 's15', use: 's15:use', money: 's15:money', affordable: 's15:affordable',
  s16: 's16', even: 's16:even', more: 's16:more', affordable16: 's16:affordable',
  s17: 's17', while: 's17:while', offer: 's17:offer', clean: 's17:clean', power: 's17:power', solar: 's17:solar', panels: 's17:panels',
  s18: 's18', last: 's18:last', tell: 's18:tell', anyone: 's18:anyone',
  s19: 's19', why: 's19:why', expensive: 's19:expensive', goal: 's19:goal', everyone: 's19:everyone',
  s20: 's20', because: 's20:because', brand: 's20:brand', costs: 's20:costs', fortune: 's20:fortune', parts: 's20:parts', tiny: 's20:tiny', numbers: 's20:numbers',
  s21: 's21', start: 's21:start', buyers: 's21:buyers', happily: 's21:happily', lot: 's21:lot', next: 's21:next', cheaper: 's21:cheaper',
}
const Plan: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KP)
  const shot = cut(f, [[0, 'blog'], [q.s19 - 4, 'why'], [q.s20 - 4, 'parts'], [q.s21 - 4, 'stairs']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'blog' && (() => {
        // # a big browser window (2006 web look) titled THE SECRET MASTER PLAN; four step cards slide in with icons:
        //   sports car, family car, small car, solar panel; the last line stamps DON'T TELL ANYONE
        const steps = [['STEP 1', 'BUILD A SPORTS CAR', q.s14, 'sport'], ['STEP 2', 'THAT MONEY → AN AFFORDABLE CAR', q.s15, 'sedan'], ['STEP 3', 'THAT MONEY → AN EVEN CHEAPER CAR', q.s16, 'suv'], ['STEP 4', 'ALSO CLEAN POWER · SOLAR', q.s17, 'solar']] as [string, string, number, string][]
        return <g>
          <rect width={W} height={H} fill="#D8E4F0" />
          <Calendar x={180} y={180} top="AUGUST" big="2006" c={C.red} s={0.7} />
          <g transform="translate(1000 560)"><rect x={-760} y={-460} width={1520} height={920} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={8} /><rect x={-760} y={-460} width={1520} height={70} rx={16} fill="#C8D0DC" stroke={INK} strokeWidth={6} />{[0, 1, 2].map((k) => <circle key={k} cx={-720 + k * 34} cy={-425} r={10} fill={['#E85A5A', '#F2C84A', '#5AC88A'][k]} />)}<rect x={-600} y={-444} width={900} height={38} rx={19} fill="#FFFFFF" stroke={INK} strokeWidth={3} /><text x={-580} y={-416} style={BB(24)} fill={C.grey}>teslamotors.com/blog</text>
            <text x={-700} y={-320} style={BB(56)} fill={INK} opacity={0.3 + 0.7 * on(f, q.posted, 8)}>THE SECRET MASTER PLAN</text>
            {steps.map(([a, b, at, kind], k) => <g key={a} transform={`translate(${-700 + (1 - on(f, at, 12)) * -100} ${-230 + k * 150})`} opacity={0.25 + 0.75 * on(f, at, 10)}><rect x={0} y={-56} width={1400} height={120} rx={14} fill={['#FFE8D8', '#E8F4FF', '#E8FFE8', '#FFF8D0'][k]} stroke={INK} strokeWidth={4} /><text x={30} y={20} style={BB(46)} fill={C.red}>{a}</text><text x={220} y={20} style={BB(46)} fill={INK}>{b}</text><g transform="translate(1260 4)">{kind === 'solar' ? <g><path d="M-90 30 L-60 -40 H90 L60 30 Z" fill="#2A4A8A" stroke={INK} strokeWidth={4} />{[-1, 0, 1].map((d) => <path key={d} d={`M${-75 + d * 50} -5 H${75 + d * 50}`} stroke="#9AC8F0" strokeWidth={2} />)}<circle cx={100} cy={-40} r={22} fill="#FFE08A" /></g> : <EV x={0} y={20} s={0.3} col={['#E84A3A', '#2A3444', '#F4F4F8'][k]} kind={kind as 'sport'} />}</g></g>)}
            {f >= q.s18 && <g transform={`translate(400 360) rotate(-6) scale(${pop(f, q.tell)})`}><rect x={-300} y={-56} width={600} height={112} rx={12} fill="none" stroke={C.red} strokeWidth={10} /><text y={22} textAnchor="middle" style={BB(66)} fill={C.red}>DON'T TELL ANYONE</text></g>}</g>
        </g>
      })()}
      {shot === 'why' && (() => {
        // # a puzzled crowd: EXPENSIVE SPORTS CAR → but the goal is CARS FOR EVERYONE (crowd of minis) — a big ?
        return <g>
          <Grad id="tpw-sky" top="#BDE0F8" bottom="#FFF4E0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B890" />
          <EV x={520} y={FL - 30} s={1.1} col="#E84A3A" kind="sport" />
          <g transform="translate(520 600)"><rect x={-140} y={-44} width={280} height={88} rx={12} fill="#FFFDF0" stroke={INK} strokeWidth={5} /><text y={18} textAnchor="middle" style={BB(50)} fill={C.red}>$$$$</text></g>
          {Array.from({ length: 14 }, (_, k) => <Mini key={k} x={1120 + (k % 7) * 100} y={FL + 40 - Math.floor(k / 7) * 70} s={2.6} c={MINI_C[k % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} o={on(f, q.everyone + k, 6)} bob={-Math.abs(Math.sin(f / 5 + k)) * 6} />)}
          <Tag x={1420} y={620} t="THE GOAL: CARS FOR EVERYONE" s={0.6} fill="#B8F0A0" o={on(f, q.goal, 8)} />
          <g transform={`translate(960 300) scale(${pop(f, q.why)})`}><circle r={110} fill={C.gold} stroke={INK} strokeWidth={8} /><text y={56} textAnchor="middle" style={BB(170)} fill={INK}>?</text></g>
          <Tag x={960} y={90} t="WHY START WITH AN EXPENSIVE SPORTS CAR?" s={0.75} fill={C.paper} o={on(f, q.expensive, 8)} />
        </g>
      })()}
      {shot === 'parts' && (() => {
        // # a workshop bench: brand-new parts (battery, motor, gear) each hand-made one at a time; a huge price tag swells
        return <g>
          <rect width={W} height={H} fill="#EEE6D8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#8A6A4A" />
          <rect x={200} y={720} width={1520} height={40} fill={C.wood} stroke={INK} strokeWidth={6} />
          {[['BATTERY', 420], ['MOTOR', 800], ['GEARS', 1180]].map(([t, x], k) => <g key={t as string} transform={`translate(${x} 700)`} opacity={on(f, q.parts + k * 6, 8)}>{k === 0 && <g><rect x={-120} y={-140} width={240} height={140} rx={12} fill="#3A3A44" stroke={INK} strokeWidth={5} />{[-60, 0, 60].map((x2) => <rect key={x2} x={x2 - 20} y={-160} width={40} height={20} fill="#9AA4B0" />)}</g>}{k === 1 && <g><circle cy={-90} r={90} fill="#9AA4B0" stroke={INK} strokeWidth={6} /><circle cy={-90} r={34} fill="#C88A3A" stroke={INK} strokeWidth={4} /></g>}{k === 2 && <g transform={`rotate(${f * 2} 0 -90)`}><circle cy={-90} r={80} fill="#C8A040" stroke={INK} strokeWidth={6} strokeDasharray="20 10" /><circle cy={-90} r={24} fill={INK} /></g>}<Tag x={0} y={60} t={`${t} · NEW`} s={0.5} fill={C.paper} /><text y={-260} textAnchor="middle" style={BB(40)} fill={C.grey} opacity={on(f, q.tiny, 8)}>× FEW</text></g>)}
          <g transform={`translate(1560 400) scale(${0.6 + 0.6 * on(f, q.fortune, 30)}) rotate(8)`}><path d="M-200 -100 H160 L220 0 L160 100 H-200 Z" fill="#FFE08A" stroke={INK} strokeWidth={6} /><text x={-10} y={30} textAnchor="middle" style={BB(90)} fill={C.red}>$$$$$</text></g>
          <Tag x={760} y={150} t="A BRAND-NEW KIND OF CAR COSTS A FORTUNE AT FIRST" s={0.65} fill={C.paper} o={on(f, q.brand, 8)} />
          <Tag x={760} y={920} t="NEW PARTS · MADE IN TINY NUMBERS" s={0.65} fill="#FFF0D8" o={on(f, q.numbers, 8)} />
        </g>
      })()}
      {shot === 'stairs' && (() => {
        // # a staircase of three cars: rich buyers' money (green coins) flows down from the sports car to fund the next,
        //   cheaper car; prices on each step fall
        const st = [['SPORTS CAR', '$$$$', 'sport', '#E84A3A'], ['FAMILY CAR', '$$$', 'sedan', '#2A3444'], ['CHEAPER CAR', '$$', 'suv', '#F4F4F8']] as [string, string, 'sport', string][]
        return <g>
          <Grad id="tps-sky" top="#FFD8A0" bottom="#FFF4E8" />
          {st.map(([t, p, kind, col], k) => <g key={t} transform={`translate(${380 + k * 580} ${420 + k * 180})`} opacity={on(f, k === 0 ? q.s21 : k === 1 ? q.next : q.cheaper, 10)}><rect x={-260} y={0} width={520} height={900} fill={['#E8C8A0', '#D8B890', '#C8A880'][k]} stroke={INK} strokeWidth={6} /><EV x={0} y={-30} s={0.7} col={col} kind={kind} /><text y={80} textAnchor="middle" style={BB(46)} fill={INK}>{t}</text><text y={150} textAnchor="middle" style={BB(56)} fill={C.red}>{p}</text></g>)}
          {f > q.happily && Array.from({ length: 10 }, (_, k) => { const t = ((f - q.happily) / 40 + k / 10) % 1; const leg = k % 2; return <Coin key={k} x={lerp(380 + leg * 580, 960 + leg * 580, t)} y={lerp(300 + leg * 180, 480 + leg * 180, t) - Math.sin(t * Math.PI) * 120} s={0.6} /> })}
          {['bbSara', 'plDad'].map((w, k) => <Cast key={w} who={w} pose={act(f, [[q.s21, 'offer', 'smiling']])} at={P(200 + k * 120, 420, 0.45)} f={f} seed={k + 2} />)}
          <Tag x={960} y={100} t="START WHERE BUYERS HAPPILY PAY A LOT" s={0.75} fill={C.paper} o={on(f, q.buyers, 8) * (1 - on(f, q.next, 8))} />
          <Tag x={960} y={100} t="…THEIR MONEY BUILDS THE NEXT, CHEAPER CAR" s={0.75} fill="#B8F0A0" o={on(f, q.next, 8)} />
        </g>
      })()}
      <WGrade id="tsp" tint="#FFB86A" tintO={0.05} vig={0.34} />
      <Flash f={f} at={q.s18} /><Flash f={f} at={q.s19 - 4} /><Flash f={f} at={q.s20 - 4} /><Flash f={f} at={q.s21 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ tsr-roadster (s22–s28)
const KR = {
  s22: 's22', step: 's22:step', nearly: 's22:nearly', killed: 's22:killed', company: 's22:company',
  s23: 's23', sports: 's23:sports', called: 's23:called', roadster: 's23:roadster', first: 's23:first', reached: 's23:reached', buyers: 's23:buyers', eight: 's23:eight',
  s24: 's24', build: 's24:build', whole: 's24:whole', british: 's24:british', lotus: 's24:lotus', england: 's24:england', added: 's24:added', battery: 's24:battery', motor: 's24:motor',
  s25: 's25', america: 's25:america', cost: 's25:cost', hundred: 's25:hundred', dollars: 's25:dollars', tax: 's25:tax', break: 's25:break',
  s26: 's26', few: 's26:few', march: 's26:march', sold: 's26:sold', thousand: 's26:thousand', sixtythree: 's26:sixtythree',
  s27: 's27', each: 's27:each', spent: 's27:spent', took: 's27:took', alone: 's27:alone', lost: 's27:lost', eightythree: 's27:eightythree', million: 's27:million',
  s28: 's28', money: 's28:money', crisis: 's28:crisis', hit: 's28:hit', cash: 's28:cash', young: 's28:young', hard: 's28:hard', find: 's28:find',
}
const Roadster: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KR)
  const shot = cut(f, [[0, 'reveal'], [q.s24 - 4, 'lotus'], [q.s25 - 4, 'price'], [q.s27 - 4, 'burn'], [q.s28 - 4, 'crisis']] as [number, string][])
  const FL = 920
  return (
    <g>
      {shot === 'reveal' && (() => {
        // # a showroom spotlight: a red sheet slides off the ROADSTER; a buyer's key handover in early 2008; a crack line
        //   threads across the floor — STEP ONE NEARLY KILLED THE COMPANY
        const sheet = on(f, q.roadster, 20)
        return <g>
          <rect width={W} height={H} fill="#1E1E2A" />
          <path d="M760 0 L460 920 H1460 L1160 0 Z" fill="#FFF4D8" opacity={0.18} />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#2A2A34" />
          <EV x={960} y={FL - 40} s={1.3} col="#E84A3A" kind="sport" glow={sheet} />
          <path d={`M600 ${FL - 260} Q960 ${FL - 420 + sheet * 380} 1320 ${FL - 260 + sheet * 200} L1320 ${FL - 40} H600 Z`} fill="#C8302A" stroke={INK} strokeWidth={5} opacity={1 - sheet} transform={`translate(${sheet * 900} ${-sheet * 200})`} />
          <Tag x={960} y={320} t="THE ROADSTER" s={0.9} fill={C.gold} o={on(f, q.called, 8)} />
          <Calendar x={260} y={200} top="EARLY" big="2008" c={C.red} s={0.75} />
          <path d={`M0 ${FL + 60} L${480 * on(f, q.nearly, 30)} ${FL + 40} L${960 * on(f, q.nearly, 30)} ${FL + 90} L${1920 * on(f, q.killed, 30)} ${FL + 50}`} stroke={C.red} strokeWidth={8} fill="none" />
          <Tag x={960} y={1010} t="STEP ONE NEARLY KILLED THE COMPANY" s={0.75} fill="#FFD0C8" o={on(f, q.killed, 8) * (1 - on(f, q.s23, 8))} />
          {f >= q.s23 && <Tag x={960} y={1010} t="FIRST CARS REACH BUYERS · EARLY 2008" s={0.7} fill={C.paper} o={on(f, q.reached, 8)} />}
        </g>
      })()}
      {shot === 'lotus' && (() => {
        // # split map: ENGLAND factory (green rolling hills) builds the body → ship → TESLA adds BATTERY + MOTOR
        return <g>
          <rect width={W} height={H} fill="#EEF2F0" />
          <rect x={0} y={0} width={960} height={H} fill="#DCEBD8" /><path d="M0 760 Q240 680 480 740 T960 720 V1080 H0 Z" fill="#8AC07A" />
          <rect x={960} y={0} width={960} height={H} fill="#F4E8D4" />
          <g transform="translate(480 700)"><rect x={-280} y={-280} width={560} height={280} fill="#E8E8E8" stroke={INK} strokeWidth={6} />{[-180, 0, 180].map((x) => <path key={x} d={`M${x - 90} -280 L${x} -340 L${x + 90} -280`} fill="#C8C8D0" stroke={INK} strokeWidth={4} />)}<text y={-120} textAnchor="middle" style={BB(46)} fill={INK}>BRITISH CAR MAKER</text></g>
          <Tag x={480} y={160} t="BUILT MOST OF THE CAR · ENGLAND" s={0.6} fill={C.paper} o={on(f, q.lotus, 8)} />
          <g transform={`translate(${lerp(560, 1400, span(f, q.england, q.added))} 860)`}><path d="M-200 -20 L-180 40 H180 L200 -20 Z" fill="#9AA4B0" stroke={INK} strokeWidth={6} /><g transform="translate(0 -60) scale(0.5)"><EV x={0} y={0} col="#E84A3A" kind="sport" /></g></g>
          <g transform="translate(1440 520)"><rect x={-300} y={-200} width={600} height={400} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><text y={-130} textAnchor="middle" style={BB(46)} fill={C.red}>TESLA ADDS</text>{[['BATTERY', q.battery], ['ELECTRIC MOTOR', q.motor]].map(([t, at], k) => <g key={t as string} transform={`translate(0 ${-30 + k * 120})`} opacity={0.3 + 0.7 * on(f, at as number, 8)}><rect x={-220} y={-44} width={440} height={88} rx={12} fill={k ? '#E8F4FF' : '#FFF0D0'} stroke={INK} strokeWidth={4} /><text y={16} textAnchor="middle" style={BB(46)} fill={INK}>+ {t as string}</text></g>)}</g>
          <Tag x={960} y={60} t="TESLA DIDN'T EVEN BUILD THE WHOLE CAR AT FIRST" s={0.7} fill={C.paper} o={on(f, q.whole, 8)} />
        </g>
      })()}
      {shot === 'price' && (() => {
        // # a dealer price sticker $100,000+ (even after a $7,500 tax break); then a tiny queue of buyers vs a counter
        //   that only reaches 1,063 by March 2010
        const ct = f >= q.s26
        return <g>
          <rect width={W} height={H} fill="#FFF4E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8A87A" />
          <EV x={560} y={FL - 30} s={1} col="#E84A3A" kind="sport" />
          {!ct && <g transform={`translate(1360 460) rotate(4) scale(${pop(f, q.cost)})`}><rect x={-320} y={-240} width={640} height={480} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={8} /><text y={-160} textAnchor="middle" style={BB(46)} fill={INK}>PRICE IN AMERICA</text><text y={-20} textAnchor="middle" style={BB(120)} fill={C.red}>$100,000+</text><text y={90} textAnchor="middle" style={BB(36)} fill={INK} opacity={on(f, q.tax, 8)}>EVEN AFTER A $7,500 TAX BREAK</text></g>}
          {ct && <g><Calendar x={1260} y={200} top="BY MARCH" big="2010" c={C.red} s={0.75} /><Board x={1460} y={520} w={600} h={240} c="#0A1E2A"><text x={0} y={-50} textAnchor="middle" style={BB(40)} fill="#9AF0E0">ROADSTERS SOLD</text><text x={0} y={80} textAnchor="middle" style={BB(130)} fill={C.gold}>{Math.round(lerp(0, 1063, span(f, q.sold, q.sixtythree + 10))).toLocaleString('en-US')}</text></Board>{Array.from({ length: 3 }, (_, k) => <Mini key={k} x={900 + k * 70} y={FL + 40} s={2.4} c={MINI_C[k + 3]} skin={MINI_SKIN[k]} hair={MINI_HAIR[k]} />)}<Tag x={1000} y={760} t="ONLY A FEW PEOPLE COULD BUY ONE" s={0.55} fill={C.paper} o={on(f, q.few, 8)} /></g>}
        </g>
      })()}
      {shot === 'burn' && (() => {
        // # a cash bucket with a leak: coins pour in from the top (small trickle) and gush out the bottom (big stream);
        //   2008 LOST ≈ $83M counter
        const loss = Math.round(lerp(0, 83, span(f, q.lost, q.million + 10)))
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8A890" />
          <g transform="translate(760 560)"><path d="M-240 -240 H240 L200 240 H-200 Z" fill="#9AA4B0" stroke={INK} strokeWidth={8} /><text y={0} textAnchor="middle" style={BB(56)} fill={INK}>TESLA</text></g>
          {Array.from({ length: 3 }, (_, k) => { const t = ((f - q.s27) / 30 + k / 3) % 1; return <Coin key={k} x={760} y={lerp(100, 320, t)} s={0.6} /> })}
          {Array.from({ length: 14 }, (_, k) => { const t = ((f - q.s27) / 24 + k / 14) % 1; return <Coin key={`o${k}`} x={760 + (k % 3 - 1) * 40 + t * 300} y={lerp(800, FL + 40, t)} s={0.6} /> })}
          <Tag x={760} y={90} t="TOOK IN" s={0.6} fill="#B8F0A0" o={on(f, q.took, 8)} /><Tag x={1120} y={860} t="SPENT FAR MORE" s={0.6} fill="#FFD0C8" o={on(f, q.spent, 8)} />
          <Board x={1500} y={400} w={560} h={240} c="#2A1414" o={on(f, q.alone, 8)}><text x={0} y={-50} textAnchor="middle" style={BB(40)} fill="#FF9A8A">2008 ALONE · LOST ABOUT</text><text x={0} y={80} textAnchor="middle" style={BB(120)} fill="#FF8A7A">${loss}M</text></Board>
        </g>
      })()}
      {shot === 'crisis' && (() => {
        // # 2008 money crisis: a stormy financial district, a bank's doors slamming shut on a queue of small start-ups
        const shut = on(f, q.hard, 16)
        return <g>
          <rect width={W} height={H} fill="#3A4050" />
          {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${(k * 260 + f * 14) % 2200 - 200} 0 l-80 ${H}`} stroke="#9AB0C8" strokeWidth={3} opacity={0.4} />)}
          {Array.from({ length: 9 }, (_, k) => <rect key={k} x={k * 220 - 20} y={300 - rr(k) * 200} width={200} height={700} fill="#2A2E3A" stroke={INK} strokeWidth={3} />)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#2A2A34" />
          <g transform="translate(1340 920)"><path d="M-320 -520 L0 -620 L320 -520 Z" fill="#8A8A90" stroke={INK} strokeWidth={6} /><rect x={-300} y={-520} width={600} height={520} fill="#9A9AA0" stroke={INK} strokeWidth={6} /><text y={-560} textAnchor="middle" style={BB(40)} fill={INK}>BANK</text><rect x={-120} y={-300} width={120 * (1 - shut) + 0} height={300} fill="#3A2A1A" /><rect x={-120 + 0} y={-300} width={120 * shut} height={300} fill="#5A4A3A" stroke={INK} strokeWidth={4} /><rect x={120 - 120 * shut} y={-300} width={120 * shut} height={300} fill="#5A4A3A" stroke={INK} strokeWidth={4} /></g>
          {['START-UP', 'TESLA', 'NEW CO.'].map((t, k) => <g key={t} transform={`translate(${300 + k * 260} ${FL - 20})`}><Mini x={0} y={60} s={3} c={MINI_C[k * 2 + 1]} skin={MINI_SKIN[k]} hair={MINI_HAIR[k]} bob={-Math.abs(Math.sin(f / 4 + k)) * 6} /><Tag x={0} y={-160} t={t} s={0.45} fill={k === 1 ? '#FFD0C8' : C.paper} /></g>)}
          <Calendar x={240} y={200} top="CRISIS" big="2008" c={C.red} s={0.8} />
          <Tag x={960} y={110} t="CASH FOR YOUNG COMPANIES: VERY HARD TO FIND" s={0.7} fill="#FFD0C8" o={on(f, q.cash, 8)} />
        </g>
      })()}
      <WGrade id="tsrd" tint="#FFB86A" tintO={0.05} vig={0.38} />
      <Flash f={f} at={q.s24 - 4} /><Flash f={f} at={q.s25 - 4} /><Flash f={f} at={q.s26} /><Flash f={f} at={q.s27 - 4} /><Flash f={f} at={q.s28 - 4} />
    </g>
  )
}

export const TSX_A = [
  makePiece('tsr-hook', 'Alive redraw, s1–s8: a white electric car whooshes past you on a sunny street, then rows of cars pile up under a board TESLA CARS BUILT SO FAR 10,000,000+; DECEMBER 2008 a night office, a card counting 3 → 2 → 1 DAYS FROM BANKRUPT and CASH LEFT draining; a 2006 notebook page writes four plan lines and a red underlined DON\'T TELL ANYONE; you thinking JUST A CAR COMPANY?, then TODAY\'S PRICE tag floating on a faint driverless cab, WHAT IT\'S BETTING ON: BARELY SELLS YET; a little car drives a winding hill road past STARTED → NEARLY DIED → GREW → TODAY → HEADING signposts', {
    mood: 'light', Component: Hook, beats: Object.values(KH), sfx: [['s3:three', 'tick', 0.05], ['s4:anyone', 'pop', 0.05]] }),
  makePiece('tsr-start', 'Alive redraw, s9–s12: JULY 2003 a California street with palms, a red TESLA MOTORS garage door rolls up on two founders and a whiteboard EV sketch, TWO FOUNDERS · EBERHARD & TARPENNING; a drag strip where a glowing red electric sports car leaves a smoking yellow gas sports car behind, SLOW LITTLE BOX crossed out, AN ELECTRIC CAR WITH NO COMPROMISES; EARLY 2004 a suited ELON MUSK arrives with a briefcase as a jar FIRST $7.5M RAISED fills green, $6.5M FROM MUSK, a CHAIRMAN nameplate pops', {
    mood: 'light', Component: Start, beats: Object.values(KS), sfx: [['s10:fast', 'pop', 0.05], ['s12:chairman', 'pop', 0.05]] }),
  makePiece('tsr-plan', 'Alive redraw, s13–s21: AUGUST 2006 a big browser window teslamotors.com/blog, THE SECRET MASTER PLAN, four step cards slide in with icons — STEP 1 BUILD A SPORTS CAR, STEP 2 → AN AFFORDABLE CAR, STEP 3 → AN EVEN CHEAPER CAR, STEP 4 ALSO CLEAN POWER · SOLAR — and a red DON\'T TELL ANYONE stamp; a red sports car with a $$$$ tag beside a crowd and a big gold ?, WHY START WITH AN EXPENSIVE SPORTS CAR?; a workshop bench of new BATTERY / MOTOR / spinning GEARS × FEW and a swelling $$$$$ tag; a staircase of three cars SPORTS $$$$ → FAMILY $$$ → CHEAPER $$ with coins flowing down each step, THEIR MONEY BUILDS THE NEXT, CHEAPER CAR', {
    mood: 'light', Component: Plan, beats: Object.values(KP), sfx: [['s18:tell', 'pop', 0.05]] }),
  makePiece('tsr-roadster', 'Alive redraw, s22–s28: a dark showroom spotlight where a red sheet whips off THE ROADSTER and a red crack runs across the floor, STEP ONE NEARLY KILLED THE COMPANY; a split map — a BRITISH CAR MAKER factory on green English hills ships the body across to TESLA ADDS + BATTERY / + ELECTRIC MOTOR; a sticker PRICE IN AMERICA $100,000+ EVEN AFTER A $7,500 TAX BREAK, then BY MARCH 2010 ROADSTERS SOLD counting to 1,063; a leaking TESLA bucket with a trickle of coins in and a gush out, 2008 ALONE · LOST ABOUT $83M; a stormy 2008 CRISIS street where BANK doors slide shut on START-UP / TESLA / NEW CO., CASH FOR YOUNG COMPANIES: VERY HARD TO FIND', {
    mood: 'light', Component: Roadster, beats: Object.values(KR), sfx: [['s23:roadster', 'pop', 0.05], ['s28:hard', 'tick', 0.05]] }),
]
