// ============================================================
// SSX part a — How Social Security actually works, alive redraw, s1–s18.
// ssr-hook (s1–s6): the SOCIAL SECURITY line on your paycheck, 6.2% disappears every payday; "going broke" — will you
//   see it again?; you don't need to be near retirement; your money isn't in an account with your name; meet Rosa
//   (30, $52,000); five steps: what she pays, where it goes, how her check is worked out, when to claim, 2034.
// ssr-pay (s7–s11): 6.2% from Rosa + 6.2% employer = 12.4%; on $52,000 → $3,224 from Rosa + $3,224 from boss = $6,448
//   a year for one worker; self-employed pays both halves.
// ssr-credits (s12–s15): 40 work credits; 2027: every $1,970 = 1 credit, max 4/yr → ~10 years; the tax stops at a limit:
//   2027 only the first $192,300 is taxed; someone on $400,000 pays $11,922.60 and nothing on the rest; Rosa pays every
//   payday until she stops working — where does the money go?
// ssr-payg (s16–s18): surprise: Rosa's money isn't saved for Rosa; it goes straight out to people getting benefits now;
//   over 71 million: retirees, disabled workers, families of workers who died.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, P, pop, on, WGrade, Grad, Flash, Coin, CoinStack, Bill, Sparkle, Confetti, Burst,
  Calendar, Board, Lamp, Window, Phone, Laptop, Plant, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, clamp01,
} from '../bbw/kit'
import { Tag } from '../msx/a'

export const q_ = (c: (k: string) => number, K: Record<string, string>) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<string, number>

// # palette: civic navy + warm paper + a "Social Security blue"
export const SSB = '#2F6FB8'
export const SSB2 = '#1E4A80'
export const RED = '#D9493A'
export const GRN = '#2E9A5A'

// # a paycheck stub with lines; `hi` highlights the SOCIAL SECURITY row
export const Stub: React.FC<{ x: number; y: number; s?: number; hi?: number; amt?: string; r?: number }> = ({ x, y, s = 1, hi = 0, amt = '−6.2%', r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-260} y={-200} width={520} height={400} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <rect x={-260} y={-200} width={520} height={70} fill={GRN} /><text y={-152} textAnchor="middle" style={BB(36)} fill="#FFFFFF">PAYCHECK</text>
    {[['GROSS PAY', '$$$'], ['FEDERAL TAX', '−'], ['SOCIAL SECURITY', amt], ['MEDICARE', '−']].map(([a, b], k) => <g key={a} transform={`translate(0 ${-90 + k * 70})`}>{k === 2 && <rect x={-240} y={-34} width={480} height={60} rx={8} fill="#FFE14A" opacity={hi} />}<text x={-220} y={8} style={BB(30)} fill={k === 2 ? SSB2 : INK}>{a}</text><text x={220} y={8} textAnchor="end" style={BB(30)} fill={k === 2 ? RED : INK}>{b}</text></g>)}
  </g>
)

// # the "Social Security" building: a civic hall with columns
export const Hall: React.FC<{ x: number; y: number; s?: number; label?: string }> = ({ x, y, s = 1, label = 'SOCIAL SECURITY' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-300} y={-40} width={600} height={40} fill="#D8D0C0" stroke={INK} strokeWidth={5} />
    <rect x={-270} y={-300} width={540} height={260} fill="#F4EEE4" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={-240 + k * 90} y={-280} width={36} height={240} fill="#E0D8C8" stroke={INK} strokeWidth={3} />)}
    <path d="M-310 -300 L0 -420 L310 -300 Z" fill="#E8E0D0" stroke={INK} strokeWidth={6} />
    <rect x={-200} y={-336} width={400} height={44} fill={SSB} /><text y={-304} textAnchor="middle" style={BB(30)} fill="#FFFFFF">{label}</text>
  </g>
)

// # a street scene backdrop for Rosa
export const Street: React.FC<{ id: string; FL: number; warm?: boolean }> = ({ id, FL, warm }) => (
  <g>
    <Grad id={id} top={warm ? '#FFD8B0' : '#BFE0F6'} bottom={warm ? '#FFF4E4' : '#F4FAFF'} />
    {Array.from({ length: 7 }, (_, k) => <rect key={k} x={k * 290 - 40} y={FL - 260 - (k * 61) % 200} width={240} height={260 + (k * 61) % 200} fill={['#E8D4C0', '#D8C4B0', '#F0DCC8'][k % 3]} stroke={INK} strokeWidth={4} opacity={0.6} />)}
    <rect x={0} y={FL} width={W} height={H - FL} fill="#B8B0A8" /><rect x={0} y={FL} width={W} height={14} fill="#D8D0C8" />
  </g>
)

// ------------------------------------------------------------ ssr-hook (s1–s6)
const KH = {
  s1: 's1', seen: "s1:seen", line: 's1:line', paycheck: 's1:paycheck', social: 's1:social', security: 's1:security', every: 's1:every', payday: 's1:payday', percent: 's1:percent', pay: 's1:pay', quietly: 's1:quietly', disappears: 's1:disappears',
  s2: 's2', heard: 's2:heard', going: "s2:going", broke: 's2:broke', ever: 's2:ever', see: 's2:see', money: 's2:money', again: 's2:again',
  s3: 's3', thing: 's3:thing', need: 's3:need', close: 's3:close', retirement: 's3:retirement', understand: 's3:understand', works: 's3:works', differently: 's3:differently', think: 's3:think',
  s4: 's4', thinking: 's4:thinking', surely: 's4:surely', sitting: 's4:sitting', account: 's4:account', name: 's4:name', isnt: "s4:isn't", changes: 's4:changes', everything: 's4:everything',
  s5: 's5', imagine: 's5:imagine', rosa: 's5:rosa', earn: 's5:earn', year: 's5:year', every5: 's5:every', sends: 's5:sends', part: 's5:part',
  s6: 's6', today: 's6:today', follow: 's6:follow', five: 's6:five', steps: 's6:steps', pays: 's6:pays', goes: 's6:goes', check: 's6:check', claim: 's6:claim', really: 's6:really', happens: 's6:happens',
}
const Hook: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KH)
  const shot = cut(f, [[0, 'stub'], [q.s2 - 4, 'broke'], [q.s3 - 4, 'young'], [q.s4 - 4, 'vault'], [q.s5 - 4, 'rosa'], [q.s6 - 4, 'road']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'stub' && (() => {
        // # you open a paycheck at the kitchen table; the SOCIAL SECURITY row lights up and coins drain out of it into a pipe
        return <g>
          <Grad id="ssh-k" top="#FFE8CC" bottom="#FFF6EA" />
          <Window id="ssh-w" x={1500} y={120} w={340} h={300} />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C89A6A" />
          <rect x={160} y={700} width={1100} height={40} fill="#8A5A34" stroke={INK} strokeWidth={5} />
          <Cast who="hero" pose={act(f, [[q.s1, 'read', 'neutral'], [q.disappears, 'shock', 'worried']])} at={P(1480, FL + 70, 0.85)} f={f} />
          <Stub x={700} y={430} s={1.1} hi={0.3 + 0.7 * on(f, q.social, 10)} />
          {Array.from({ length: 6 }, (_, k) => { const u = ((f / 30) + k / 6) % 1; return <Coin key={k} x={950 + u * 60} y={480 + u * 260} s={0.5} o={on(f, q.quietly, 8) * (1 - u)} /> })}
          <Tag x={700} y={110} t="EVERY PAYDAY: 6.2% OF YOUR PAY" s={0.65} fill={C.paper} o={0.4 + 0.6 * on(f, q.every, 8)} />
        </g>
      })()}
      {shot === 'broke' && (() => {
        // # newspaper headlines rain down "SOCIAL SECURITY GOING BROKE!"; you peer down an empty well asking if the money comes back
        return <g>
          <rect width={W} height={H} fill="#EDE8E0" />
          {Array.from({ length: 5 }, (_, k) => <g key={k} transform={`translate(${280 + k * 340} ${lerp(-200, 260 + (k % 2) * 140, on(f, q.heard + k * 4, 14))}) rotate(${-8 + k * 4})`}><rect x={-160} y={-100} width={320} height={200} fill="#F8F4EA" stroke={INK} strokeWidth={4} /><text y={-50} textAnchor="middle" style={BB(22)} fill={C.grey}>THE DAILY NEWS</text><text y={10} textAnchor="middle" style={BB(40)} fill={RED}>GOING BROKE!</text>{[0, 1].map((j) => <path key={j} d={`M-130 ${50 + j * 24} H130`} stroke="#C8C4B8" strokeWidth={8} />)}</g>)}
          <g transform="translate(960 900)"><ellipse rx={220} ry={50} fill="#4A4A54" /><path d="M-220 0 V-120 H220 V0" fill="#9A8A7A" stroke={INK} strokeWidth={6} /><ellipse cy={-120} rx={220} ry={50} fill="#2A2A30" stroke={INK} strokeWidth={6} /></g>
          <Cast who="hero" pose={act(f, [[q.s2, 'idle', 'worried'], [q.ever, 'lookFar', 'worried']])} at={P(1320, FL + 70, 0.78)} f={f} />
          <Tag x={960} y={640} t="WILL YOU EVER SEE THAT MONEY AGAIN?" s={0.6} fill="#FFE8A8" o={0.4 + 0.6 * on(f, q.ever, 8)} />
        </g>
      })()}
      {shot === 'young' && (() => {
        // # a young worker and a grey-haired retiree both give a thumbs-up — "YOU DON'T NEED TO BE CLOSE TO RETIREMENT"; a twist arrow
        return <g>
          <Street id="ssh-y" FL={FL} />
          <Cast who="hero" pose={act(f, [[q.s3, 'talk', 'smiling'], [q.understand, 'thumbsUp', 'smiling']])} at={P(620, FL + 70, 0.85)} f={f} />
          <Cast who="rtRetired" pose={act(f, [[q.s3, 'idle', 'neutral'], [q.retirement, 'nodA', 'smiling']])} at={P(1300, FL + 70, 0.8)} f={f} seed={3} />
          <path d="M760 300 Q960 120 1160 300" stroke={SSB} strokeWidth={12} fill="none" strokeDasharray="20 12" strokeDashoffset={-f * 2} />
          <g transform={`translate(960 520) rotate(${on(f, q.differently, 14) * 180})`} opacity={0.4 + 0.6 * on(f, q.works, 8)}><path d="M-80 0 A80 80 0 1 1 0 80" stroke={RED} strokeWidth={16} fill="none" /><path d="M-20 70 L0 80 L-10 100" stroke={RED} strokeWidth={16} fill="none" /></g>
          <Tag x={960} y={110} t="IT WORKS VERY DIFFERENTLY FROM WHAT MOST PEOPLE THINK" s={0.55} fill={C.paper} o={0.4 + 0.6 * on(f, q.differently, 8)} />
        </g>
      })()}
      {shot === 'vault' && (() => {
        // # an imagined personal locker "YOUR NAME" full of coins — then it swings open: EMPTY; a red "IT ISN'T"
        const opn = on(f, q.isnt, 14)
        return <g>
          <rect width={W} height={H} fill="#22303C" />
          <g transform="translate(860 560)"><rect x={-300} y={-360} width={600} height={720} rx={20} fill="#5A6878" stroke={INK} strokeWidth={8} /><rect x={-260} y={-320} width={520} height={640} fill="#3A4652" />{opn < 0.5 && Array.from({ length: 12 }, (_, k) => <CoinStack key={k} x={-200 + (k % 4) * 130} y={260 - Math.floor(k / 4) * 180} n={4} s={0.8} />)}
            <g transform={`translate(-300 -360) scale(${1 - opn * 0.9} 1)`}><rect x={0} y={0} width={600} height={720} rx={20} fill="#7A8898" stroke={INK} strokeWidth={8} /><circle cx={450} cy={360} r={70} fill="#9AA8B8" stroke={INK} strokeWidth={6} /><rect x={120} y={60} width={360} height={80} rx={10} fill="#FFFFFF" /><text x={300} y={115} textAnchor="middle" style={BB(44)} fill={INK}>YOUR NAME</text></g></g>
          <g transform={`translate(1480 400) rotate(-8) scale(${pop(f, q.isnt)})`}><rect x={-200} y={-70} width={400} height={140} rx={12} fill="none" stroke={RED} strokeWidth={12} /><text y={28} textAnchor="middle" style={BB(80)} fill={RED}>IT ISN'T</text></g>
          <Tag x={1480} y={700} t="AND THAT CHANGES EVERYTHING" s={0.6} fill="#FFE8A8" o={on(f, q.changes, 8)} />
          <Tag x={860} y={100} t="MY MONEY IS SITTING IN AN ACCOUNT… SURELY?" s={0.6} fill={C.paper} o={0.4 + 0.6 * on(f, q.surely, 8)} />
        </g>
      })()}
      {shot === 'rosa' && (() => {
        // # meet Rosa, 30, walking out of her office with a paycheck; a pipe carries a slice of it to the Social Security hall
        return <g>
          <Street id="ssh-r" FL={FL} warm />
          <Hall x={1480} y={FL} s={0.9} />
          <Cast who="investorF" pose={act(f, [[q.s5, 'waveA', 'smiling'], [q.rosa, 'waveB', 'smiling'], [q.earn, 'present', 'smiling'], [q.sends, 'offer', 'neutral']])} at={P(560, FL + 70, 0.9)} f={f} seed={4} />
          <g transform={`translate(560 280) scale(${0.85 + 0.15 * pop(f, q.rosa)})`}><rect x={-230} y={-70} width={460} height={140} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><text y={-6} textAnchor="middle" style={BB(60)} fill={INK}>ROSA · 30</text><text y={46} textAnchor="middle" style={BB(32)} fill={GRN} opacity={0.4 + 0.6 * on(f, q.earn, 8)}>EARNS $52,000 A YEAR</text></g>
          <path d="M760 640 Q1000 520 1240 700" stroke={SSB} strokeWidth={16} fill="none" strokeDasharray="22 14" strokeDashoffset={-f * 3} opacity={0.4 + 0.6 * on(f, q.sends, 8)} />
          {Array.from({ length: 4 }, (_, k) => { const u = ((f / 40) + k / 4) % 1; return <Coin key={k} x={lerp(760, 1240, u)} y={640 - Math.sin(u * Math.PI) * 120 + u * 60} s={0.5} o={on(f, q.sends, 8)} /> })}
        </g>
      })()}
      {shot === 'road' && (() => {
        // # five stepping stones across a park: WHAT SHE PAYS · WHERE IT GOES · HER CHECK · WHEN TO CLAIM · 2034
        const stops = [['WHAT SHE PAYS', q.pays], ['WHERE IT GOES', q.goes], ['HOW HER CHECK IS WORKED OUT', q.check], ['WHEN TO CLAIM', q.claim], ['WHAT HAPPENS IN 2034', q.happens]] as [string, number][]
        const u = clamp01(span(f, q.pays, q.happens + 20)) * 4
        const i = Math.min(3, Math.floor(u)), r = u - i
        return <g>
          <Grad id="ssh-p" top="#BFE4F4" bottom="#F4FAEA" />
          <rect x={0} y={560} width={W} height={520} fill="#B8D890" />
          {Array.from({ length: 6 }, (_, k) => <g key={k} transform={`translate(${100 + k * 340} 560)`}><rect x={-8} y={-120} width={16} height={120} fill="#6A4424" /><circle cy={-150} r={70} fill="#6AAE5A" /></g>)}
          {stops.map(([t, at], k) => <g key={t} transform={`translate(${260 + k * 350} ${820 - (k % 2) * 80})`} opacity={0.45 + 0.55 * on(f, at, 8)}><ellipse rx={130} ry={40} fill="#C8C4BC" stroke={INK} strokeWidth={5} /><g transform={`translate(0 -150) scale(${0.85 + 0.15 * pop(f, at)})`}><rect x={-160} y={-40} width={320} height={80} rx={10} fill={k === 4 ? RED : SSB} stroke={INK} strokeWidth={4} /><text y={12} textAnchor="middle" style={BB(t.length > 18 ? 22 : 28)} fill="#FFFFFF">{t}</text></g><text y={70} textAnchor="middle" style={BB(40)} fill={INK}>{k + 1}</text></g>)}
          <Cast who="investorF" pose={act(f, [[q.s6, 'walkA', 'smiling'], [q.s6 + 8, 'walkB', 'smiling'], [q.s6 + 16, 'walkA', 'smiling'], [q.s6 + 24, 'walkB', 'smiling']])} at={P(lerp(260 + i * 350, 260 + (i + 1) * 350, r), 790 - ((i + r) % 2) * 40, 0.45)} f={f} seed={4} />
          <Tag x={960} y={100} t="FOLLOW ROSA'S MONEY IN FIVE STEPS" s={0.75} fill={C.paper} o={0.4 + 0.6 * on(f, q.follow, 8)} />
        </g>
      })()}
      <WGrade id="ssh" tint="#FFB86B" tintO={0.05} vig={0.34} />
      <Flash f={f} at={q.s2 - 4} /><Flash f={f} at={q.s3 - 4} /><Flash f={f} at={q.s4 - 4} /><Flash f={f} at={q.s5 - 4} /><Flash f={f} at={q.s6 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ ssr-pay (s7–s11)
const KP = {
  s7: 's7', every: 's7:every', paycheck: 's7:paycheck', percent: 's7:percent', pay: 's7:pay', goes: 's7:goes', social: 's7:social',
  s8: 's8', employer: 's8:employer', pays: 's8:pays', another: 's8:another', top: 's8:top', together: 's8:together', percent8: 's8:percent#2',
  s9: 's9', n3224: 's9:3224', n3224b: 's9:3224#2', thats: "s9:that's", year: 's9:year', rosa: 's9:rosa', another9: 's9:another', boss: 's9:boss',
  s10: 's10', n6448: 's10:6448', going: 's10:going', one: 's10:one', worker: 's10:worker',
  s11: 's11', worked: 's11:worked', herself: 's11:herself', both: 's11:both', halves: 's11:halves', full: 's11:full',
}
const Pay: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KP)
  const shot = cut(f, [[0, 'slice'], [q.s8 - 4, 'boss'], [q.s9 - 4, 'piles'], [q.s10 - 4, 'total'], [q.s11 - 4, 'self']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'slice' && (() => {
        // # STEP 1: Rosa's paycheck as a long bar; a 6.2% slice is cut off and flies to the hall
        const t = on(f, q.goes, 16)
        return <g>
          <rect width={W} height={H} fill="#F4F6F8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8CCD4" />
          <Board x={960} y={90} w={820} h={100} c={C.navy}><text x={0} y={32} textAnchor="middle" style={BB(44)} fill={C.gold}>STEP 1 · WHAT ROSA PAYS</text></Board>
          <g transform="translate(180 460)"><rect x={0} y={-80} width={1200} height={160} rx={14} fill="#9AD08A" stroke={INK} strokeWidth={6} /><text x={560} y={20} textAnchor="middle" style={BB(56)} fill={INK}>ROSA'S PAY</text>
            <g transform={`translate(${1126 + t * 420} ${t * 260}) rotate(${t * 20})`}><rect x={0} y={-80} width={74} height={160} fill="#FFE14A" stroke={INK} strokeWidth={5} /><text x={37} y={-100} textAnchor="middle" style={BB(44)} fill={RED}>6.2%</text></g></g>
          <Hall x={1600} y={FL} s={0.6} />
          <Cast who="investorF" pose={act(f, [[q.s7, 'read', 'neutral'], [q.goes, 'point', 'neutral']])} at={P(500, FL + 70, 0.7)} f={f} seed={4} />
        </g>
      })()}
      {shot === 'boss' && (() => {
        // # the boss adds a matching 6.2% slice on top; two slices snap together into 12.4%
        const t = on(f, q.together, 14)
        return <g>
          <Grad id="ssp-o" top="#FCE9D2" bottom="#F6DABA" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B98A5E" />
          <Cast who="investorF" pose={act(f, [[q.s8, 'offer', 'smiling']])} at={P(360, FL + 70, 0.8)} f={f} seed={4} />
          <Cast who="owner" pose={act(f, [[q.s8, 'idle', 'neutral'], [q.pays, 'offer', 'smiling']])} at={P(1560, FL + 70, 0.8)} f={f} seed={5} />
          <g transform={`translate(${lerp(620, 880, t)} 520)`}><rect x={-80} y={-130} width={160} height={260} fill="#FFE14A" stroke={INK} strokeWidth={5} /><text y={14} textAnchor="middle" style={BB(44)} fill={INK}>6.2%</text><text y={170} textAnchor="middle" style={BB(28)} fill={INK}>ROSA</text></g>
          <g transform={`translate(${lerp(1300, 1040, t)} 520)`} opacity={0.35 + 0.65 * on(f, q.another, 8)}><rect x={-80} y={-130} width={160} height={260} fill="#FFC04A" stroke={INK} strokeWidth={5} /><text y={14} textAnchor="middle" style={BB(44)} fill={INK}>6.2%</text><text y={170} textAnchor="middle" style={BB(28)} fill={INK}>EMPLOYER</text></g>
          <g transform={`translate(960 240) scale(${pop(f, q.together)})`}><rect x={-200} y={-60} width={400} height={120} rx={14} fill={SSB} stroke={INK} strokeWidth={6} /><text y={26} textAnchor="middle" style={BB(80)} fill="#FFFFFF">= 12.4%</text></g>
        </g>
      })()}
      {shot === 'piles' && (() => {
        // # two money towers: $3,224 FROM ROSA and $3,224 FROM HER BOSS
        const t = 0.3 + 0.7 * span(f, q.s9, q.boss + 10)
        return <g>
          <rect width={W} height={H} fill="#F6F2EA" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B8A0" />
          {[['FROM ROSA', 640, '#FFE14A', q.rosa], ['FROM HER BOSS', 1280, '#FFC04A', q.boss]].map(([n, x, col, at], k) => <g key={n as string} transform={`translate(${x} ${FL})`}><rect x={-150} y={-440 * (k ? 0.3 + 0.7 * on(f, at as number, 16) : t)} width={300} height={440 * (k ? 0.3 + 0.7 * on(f, at as number, 16) : t)} fill={col as string} stroke={INK} strokeWidth={6} />{Array.from({ length: 6 }, (_, j) => <path key={j} d={`M-150 ${-60 - j * 70} H150`} stroke="#C89A2A" strokeWidth={4} opacity={0.5} />)}<text y={-470} textAnchor="middle" style={BB(60)} fill={INK}>$3,224</text><text y={60} textAnchor="middle" style={BB(36)} fill={INK}>{n as string}</text></g>)}
          <Tag x={960} y={110} t="ON $52,000 — EVERY YEAR" s={0.7} fill={C.paper} o={0.4 + 0.6 * on(f, q.year, 8)} />
        </g>
      })()}
      {shot === 'total' && (() => {
        // # both towers merge into one big $6,448 block marching into the hall, labeled FOR ONE WORKER
        const t = on(f, q.going, 20)
        return <g>
          <Street id="ssp-t" FL={FL} />
          <Hall x={1500} y={FL} s={0.9} />
          <g transform={`translate(${lerp(400, 1100, t)} ${FL})`}><rect x={-180} y={-300} width={360} height={300} fill="#FFD04A" stroke={INK} strokeWidth={6} /><text y={-130} textAnchor="middle" style={BB(70)} fill={INK}>$6,448</text><text y={-60} textAnchor="middle" style={BB(30)} fill={INK}>A YEAR</text></g>
          <Mini x={lerp(220, 920, t)} y={FL - 20} s={4} c={C.red} bob={f} />
          <Tag x={760} y={240} t="GOING IN — FOR ONE WORKER" s={0.7} fill={C.paper} o={0.4 + 0.6 * on(f, q.worker, 8)} />
        </g>
      })()}
      {shot === 'self' && (() => {
        // # Rosa as a freelancer at a home desk wears both hats (worker + boss) and hands over both halves
        return <g>
          <Grad id="ssp-s" top="#E8F0FA" bottom="#F8FAFC" />
          <Window id="ssp-w" x={180} y={140} w={360} h={300} />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8B0C0" />
          <rect x={600} y={700} width={700} height={36} fill="#8A5A34" stroke={INK} strokeWidth={5} /><Laptop x={820} y={700} s={0.7} />
          <Cast who="investorF" pose={act(f, [[q.s11, 'typeSit', 'neutral'], [q.both, 'shrug', 'neutral']])} at={P(1180, FL + 70, 0.85)} f={f} seed={4} />
          <g transform="translate(1180 300)" opacity={0.4 + 0.6 * on(f, q.herself, 8)}><rect x={-80} y={-60} width={160} height={60} rx={10} fill="#3A3A44" /><rect x={-110} y={-6} width={220} height={20} rx={8} fill="#3A3A44" /><text y={-80} textAnchor="middle" style={BB(28)} fill={INK}>BOSS HAT</text></g>
          <g transform="translate(1600 560)">{[0, 1].map((k) => <g key={k} transform={`translate(0 ${-120 + k * 240})`} opacity={k ? on(f, q.both, 8) * 0.7 + 0.3 : 1}><rect x={-100} y={-90} width={200} height={180} fill={k ? '#FFC04A' : '#FFE14A'} stroke={INK} strokeWidth={5} /><text y={14} textAnchor="middle" style={BB(44)} fill={INK}>6.2%</text></g>)}</g>
          <Tag x={1500} y={120} t="WORKING FOR HERSELF: BOTH HALVES — 12.4%" s={0.55} fill={C.paper} o={0.4 + 0.6 * on(f, q.full, 8)} />
        </g>
      })()}
      <WGrade id="ssp" tint="#FFB86B" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s8 - 4} /><Flash f={f} at={q.s9 - 4} /><Flash f={f} at={q.s10 - 4} /><Flash f={f} at={q.s11 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ ssr-credits (s12–s15)
const KC = {
  s12: 's12', qualify: 's12:qualify', needs: 's12:needs', work: 's12:work', credits: 's12:credits', every: 's12:every', earns: 's12:earns', credit: 's12:credit', four: 's12:four', year: 's12:year', ten: 's12:ten', years: 's12:years',
  s13: 's13', n192b: 's13:192300', twist: 's13:twist', tax: 's13:tax', stops: 's13:stops', limit: 's13:limit', only: 's13:only', first: 's13:first', taxed: 's13:taxed',
  s14: 's14', n192: 's14:192300', thats14: "s14:that's", n11922: 's14:11922', n60: 's14:60', someone: 's14:someone', earning: 's14:earning', pays: 's14:pays', just: 's14:just', cents: 's14:cents', nothing: 's14:nothing', rest: 's14:rest',
  s15: 's15', single: 's15:single', payday: 's15:payday', first15: 's15:first', job: 's15:job', stops15: 's15:stops', big: 's15:big', question: 's15:question', where: 's15:where', actually: 's15:actually',
}
const Credits: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KC)
  const shot = cut(f, [[0, 'stamps'], [q.s13 - 4, 'cap'], [q.s14 - 4, 'rich'], [q.s15 - 4, 'pipe']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'stamps' && (() => {
        // # a stamp card with 40 slots; each $1,970 earned stamps one, 4 per year; about ten years to fill
        const n = Math.round((0.15 + 0.85 * span(f, q.credits, q.years + 20)) * 40)
        return <g>
          <rect width={W} height={H} fill="#FBF6EC" />
          <Calendar x={200} y={180} top="IN" big="2027" c={C.red} s={0.7} />
          <g transform="translate(860 560)"><rect x={-560} y={-340} width={1120} height={680} rx={24} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><text y={-270} textAnchor="middle" style={BB(44)} fill={INK}>40 WORK CREDITS TO QUALIFY</text>{Array.from({ length: 40 }, (_, k) => <g key={k} transform={`translate(${-470 + (k % 10) * 104} ${-170 + Math.floor(k / 10) * 120})`}><circle r={40} fill={k < n ? SSB : '#EEF0F4'} stroke={INK} strokeWidth={3} />{k < n && <text y={12} textAnchor="middle" style={BB(30)} fill="#FFFFFF">✓</text>}</g>)}<text x={-500} y={320} style={BB(30)} fill={C.grey}>ONE ROW ≈ 2.5 YEARS</text></g>
          <Board x={1620} y={420} w={420} h={240} c="#1E2A3A"><text x={0} y={-60} textAnchor="middle" style={BB(30)} fill="#BFE0FF">EVERY</text><text x={0} y={10} textAnchor="middle" style={BB(56)} fill={C.gold}>$1,970</text><text x={0} y={70} textAnchor="middle" style={BB(28)} fill="#BFE0FF">= 1 CREDIT · MAX 4/YR</text></Board>
          <Tag x={1620} y={720} t="≈ TEN YEARS OF WORK" s={0.6} fill="#FFE8A8" o={0.4 + 0.6 * on(f, q.ten, 8)} />
        </g>
      })()}
      {shot === 'cap' && (() => {
        // # a pay ruler: the tax meter runs along it — and stops dead at a red barrier: $192,300
        return <g>
          <rect width={W} height={H} fill="#F2F4F8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C0C4D0" />
          <Calendar x={200} y={180} top="IN" big="2027" c={C.red} s={0.7} />
          <rect x={200} y={560} width={1520} height={70} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
          <rect x={200} y={560} width={Math.min(800, 1520 * (0.15 + 0.85 * span(f, q.s13, q.first + 10)))} height={70} rx={14} fill={SSB} />
          <g transform="translate(1000 560)"><rect x={-10} y={-180} width={20} height={300} fill={RED} /><path d="M-60 -200 H60 L40 -150 H-40 Z" fill={RED} /><text y={-220} textAnchor="middle" style={BB(56)} fill={RED}>$192,300</text></g>
          <text x={600} y={720} textAnchor="middle" style={BB(40)} fill={SSB}>TAXED</text><text x={1360} y={720} textAnchor="middle" style={BB(40)} fill={C.grey}>NOT TAXED</text>
          <Tag x={960} y={100} t="ONE TWIST: THE TAX STOPS AT A LIMIT" s={0.7} fill={C.paper} o={0.4 + 0.6 * on(f, q.twist, 8)} />
        </g>
      })()}
      {shot === 'rich' && (() => {
        // # a high earner's $400,000 bar: only the first slice is taxed ($11,922.60) — the rest glides past untouched
        return <g>
          <Grad id="ssc-r" top="#E8E0F4" bottom="#F8F6FC" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8B0C8" />
          <Cast who="investor" pose={act(f, [[q.s14, 'confident', 'smiling'], [q.nothing, 'relax', 'smiling']])} at={P(260, FL + 70, 0.8)} f={f} seed={6} />
          <g transform="translate(480 520)"><rect x={0} y={-60} width={1360} height={120} rx={14} fill="#E8E0D0" stroke={INK} strokeWidth={5} /><rect x={0} y={-60} width={654} height={120} rx={14} fill={SSB} /><text x={327} y={16} textAnchor="middle" style={BB(40)} fill="#FFFFFF">FIRST $192,300</text><text x={1000} y={16} textAnchor="middle" style={BB(40)} fill={C.grey}>THE REST · $0 TAX</text><text x={680} y={-90} textAnchor="middle" style={BB(44)} fill={INK}>$400,000 A YEAR</text></g>
          <Board x={800} y={780} w={600} h={170} c="#1E2A3A"><text x={0} y={-16} textAnchor="middle" style={BB(30)} fill="#BFE0FF">PAYS</text><text x={0} y={50} textAnchor="middle" style={BB(60)} fill={C.gold}>$11,922.60</text></Board>
          <Tag x={1500} y={780} t="…AND NOTHING ON THE REST" s={0.6} fill="#FFD0C8" o={0.4 + 0.6 * on(f, q.nothing, 8)} />
        </g>
      })()}
      {shot === 'pipe' && (() => {
        // # a timeline of Rosa from FIRST JOB to retirement, paydays ticking; a pipe leads off into fog with a big "?"
        const t = span(f, q.s15, q.stops15 + 10)
        return <g>
          <rect width={W} height={H} fill="#EEF2F6" />
          <path d="M180 760 H1500" stroke={INK} strokeWidth={8} />
          {Array.from({ length: 24 }, (_, k) => <g key={k} opacity={k / 24 < 0.2 + 0.8 * t ? 1 : 0.2}><path d={`M${200 + k * 54} 740 V780`} stroke={INK} strokeWidth={4} /><Coin x={200 + k * 54} y={700} s={0.35} /></g>)}
          <text x={200} y={840} style={BB(32)} fill={INK}>FIRST JOB</text><text x={1500} y={840} textAnchor="end" style={BB(32)} fill={INK}>STOPS WORKING</text>
          <Cast who="investorF" pose={act(f, [[q.s15, 'walkA', 'smiling'], [q.s15 + 8, 'walkB', 'smiling'], [q.s15 + 16, 'walkA', 'smiling']])} at={P(lerp(240, 1460, t), 740, 0.4)} f={f} seed={4} />
          <path d="M1500 600 Q1700 600 1760 400" stroke={SSB} strokeWidth={30} fill="none" />{Array.from({ length: 5 }, (_, k) => <circle key={k} cx={1700 + (k % 3) * 60} cy={300 + k * 20} r={80} fill="#FFFFFF" opacity={0.7} />)}
          <g transform={`translate(1720 300) scale(${pop(f, q.where)})`}><text textAnchor="middle" style={BB(200)} fill={RED}>?</text></g>
          <Tag x={960} y={120} t="WHERE DOES ALL THAT MONEY ACTUALLY GO?" s={0.7} fill={C.paper} o={0.4 + 0.6 * on(f, q.where, 8)} />
        </g>
      })()}
      <WGrade id="ssc" tint="#7AC0FF" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s13 - 4} /><Flash f={f} at={q.s14 - 4} /><Flash f={f} at={q.s15 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ ssr-payg (s16–s18)
const KG = {
  s16: 's16', surprise: 's16:surprise', rosas: "s16:rosa's", money: 's16:money', saved: 's16:saved', rosa: 's16:rosa',
  s17: 's17', almost: 's17:almost', soon: 's17:soon', pays: 's17:pays', goes: 's17:goes', again: 's17:again', people: 's17:people', getting: 's17:getting', benefits: 's17:benefits', now: 's17:now',
  s18: 's18', today: 's18:today', million: 's18:million', people18: 's18:people', retirees: 's18:retirees', disabled: 's18:disabled', workers: 's18:workers', families: 's18:families', died: 's18:died',
}
const Payg: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KG)
  const shot = cut(f, [[0, 'jar'], [q.s17 - 4, 'flow'], [q.s18 - 4, 'crowd']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'jar' && (() => {
        // # STEP 2: a jar labeled "SAVED FOR ROSA" — her coin drops in and falls straight through the open bottom
        return <g>
          <rect width={W} height={H} fill="#F6F2EA" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B8A0" />
          <Board x={960} y={90} w={820} h={100} c={C.navy}><text x={0} y={32} textAnchor="middle" style={BB(44)} fill={C.gold}>STEP 2 · WHERE IT GOES</text></Board>
          <g transform="translate(960 620)"><path d="M-200 -280 H200 V240 H-200 Z" fill="#E8F4FF" opacity={0.6} stroke={INK} strokeWidth={6} /><rect x={-210} y={-320} width={420} height={50} rx={10} fill={SSB2} /><text y={-80} textAnchor="middle" style={BB(40)} fill={INK}>SAVED FOR ROSA</text><path d="M-200 240 H-60 M60 240 H200" stroke={INK} strokeWidth={6} /><path d="M-240 -360 L240 300" stroke={RED} strokeWidth={16} opacity={on(f, q.saved, 8)} /></g>
          {Array.from({ length: 4 }, (_, k) => { const u = ((f / 30) + k / 4) % 1; return <Coin key={k} x={960} y={lerp(260, 1080, u)} s={0.8} o={on(f, q.money, 8)} /> })}
          <Cast who="investorF" pose={act(f, [[q.s16, 'offer', 'smiling'], [q.saved, 'shock', 'worried']])} at={P(500, FL + 70, 0.8)} f={f} seed={4} />
          <Tag x={1500} y={400} t="NOT SAVED FOR ROSA" s={0.7} fill="#FFD0C8" o={0.4 + 0.6 * on(f, q.saved, 8)} />
        </g>
      })()}
      {shot === 'flow' && (() => {
        // # a river of coins: in from a row of workers on the left, through the hall, straight out to retirees on the right
        return <g>
          <Street id="ssg-f" FL={FL} />
          <Hall x={960} y={FL - 60} s={0.8} />
          {['worker', 'investorF', 'buyer'].map((w, k) => <Cast key={w} who={w} pose={act(f, [[q.s17, 'offer', 'neutral']])} at={P(140 + k * 150, FL + 70, 0.5)} f={f + k * 5} seed={k + 2} />)}
          {['rtRetired', 'rtRetired', 'rtRetired'].map((w, k) => <Cast key={k} who={w} pose={act(f, [[q.s17, 'idle', 'neutral'], [q.goes, 'receive', 'smiling']])} at={P(1500 + k * 150, FL + 70, 0.5)} f={f + k * 9} seed={k + 3} />)}
          {Array.from({ length: 12 }, (_, k) => { const u = ((f / 50) + k / 12) % 1; return <Coin key={k} x={lerp(420, 1500, u)} y={760 - Math.sin(u * Math.PI) * 140} s={0.5} o={0.4 + 0.6 * on(f, q.goes, 8)} /> })}
          <Tag x={960} y={140} t="ALMOST AS SOON AS SHE PAYS IT, IT GOES OUT AGAIN" s={0.55} fill={C.paper} o={0.4 + 0.6 * on(f, q.almost, 8)} />
          <Tag x={1650} y={420} t="TO PEOPLE GETTING BENEFITS NOW" s={0.45} fill="#D8F4D0" o={on(f, q.benefits, 8)} />
        </g>
      })()}
      {shot === 'crowd' && (() => {
        // # a huge crowd of tiny figures (71M+) in three colour groups: RETIREES · DISABLED WORKERS · FAMILIES
        const groups = [['RETIREES', q.retirees, '#5A8AD8', 0.7], ['DISABLED WORKERS', q.disabled, '#E89A3A', 0.15], ['FAMILIES OF WORKERS WHO DIED', q.families, '#9A78C8', 0.15]] as [string, number, string, number][]
        let acc = 0
        return <g>
          <Grad id="ssg-c" top="#D8E8F8" bottom="#F4F8FC" />
          <rect x={0} y={360} width={W} height={720} fill="#C8D8A8" />
          {groups.map(([t, at, col, share], g) => { const start = acc; acc += share; return Array.from({ length: Math.round(share * 180) }, (_, k) => { const i = Math.round(start * 180) + k; return <circle key={`${g}-${k}`} cx={80 + (i % 30) * 60 + (Math.floor(i / 30) % 2) * 30} cy={420 + Math.floor(i / 30) * 64} r={16} fill={col} stroke={INK} strokeWidth={2} opacity={0.35 + 0.65 * on(f, at, 10)} /> }) })}
          {groups.map(([t, at, col], g) => <Tag key={t} x={400 + g * 560} y={880 + (g % 2) * 70} t={t} s={0.45} fill={col} o={0.4 + 0.6 * on(f, at, 8)} />)}
          <Board x={960} y={180} w={620} h={180} c="#1E2A3A"><text x={0} y={-20} textAnchor="middle" style={BB(34)} fill="#BFE0FF">TODAY</text><text x={0} y={56} textAnchor="middle" style={BB(66)} fill={C.gold}>71 MILLION+</text></Board>
        </g>
      })()}
      <WGrade id="ssg" tint="#7AC0FF" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s17 - 4} /><Flash f={f} at={q.s18 - 4} />
    </g>
  )
}

export const SSX_A = [
  makePiece('ssr-hook', 'Alive redraw, s1–s6: you at a warm kitchen table reading a PAYCHECK where the SOCIAL SECURITY −6.2% row lights yellow and coins drain out of it, EVERY PAYDAY: 6.2% OF YOUR PAY; newspapers GOING BROKE! rain down while you stare into an empty well, WILL YOU EVER SEE THAT MONEY AGAIN?; a young worker and a retiree on a street with a twisting red arrow, IT WORKS VERY DIFFERENTLY; a steel locker YOUR NAME full of coin stacks swings open EMPTY, IT ISN\'T — AND THAT CHANGES EVERYTHING; Rosa waves under a ROSA · 30 · EARNS $52,000 A YEAR card as a dashed pipe sends coins to a SOCIAL SECURITY hall; Rosa walks five park stepping stones WHAT SHE PAYS · WHERE IT GOES · HOW HER CHECK IS WORKED OUT · WHEN TO CLAIM · WHAT HAPPENS IN 2034', {
    mood: 'light', Component: Hook, beats: Object.values(KH), sfx: [["s4:isn't", 'pop', 0.05], ['s5:rosa', 'pop', 0.05]] }),
  makePiece('ssr-pay', 'Alive redraw, s7–s11: STEP 1 · WHAT ROSA PAYS — a long green ROSA\'S PAY bar loses a yellow 6.2% slice that flies to the hall; in the office Rosa\'s 6.2% block and the EMPLOYER\'s 6.2% block slide together under = 12.4%; two towers $3,224 FROM ROSA and $3,224 FROM HER BOSS, ON $52,000 — EVERY YEAR; a big $6,448 A YEAR block marches down the street into the hall, GOING IN — FOR ONE WORKER; Rosa freelancing at a home desk under a BOSS HAT with both 6.2% blocks stacked, WORKING FOR HERSELF: BOTH HALVES — 12.4%', {
    mood: 'light', Component: Pay, beats: Object.values(KP), sfx: [['s8:together', 'pop', 0.05], ['s10:worker', 'pop', 0.05]] }),
  makePiece('ssr-credits', 'Alive redraw, s12–s15: IN 2027 a stamp card 40 WORK CREDITS TO QUALIFY fills with blue ticks beside a board EVERY $1,970 = 1 CREDIT · MAX 4/YR, ≈ TEN YEARS OF WORK; a pay ruler where the blue TAXED bar slams into a red $192,300 barrier and the rest is NOT TAXED; a confident high earner beside a $400,000 A YEAR bar where only FIRST $192,300 is blue, PAYS $11,922.60 …AND NOTHING ON THE REST; Rosa walks a payday timeline from FIRST JOB to STOPS WORKING as a pipe vanishes into fog with a red ?, WHERE DOES ALL THAT MONEY ACTUALLY GO?', {
    mood: 'light', Component: Credits, beats: Object.values(KC), sfx: [['s13:stops', 'tick', 0.05], ['s15:where', 'pop', 0.05]] }),
  makePiece('ssr-payg', 'Alive redraw, s16–s18: STEP 2 · WHERE IT GOES — a glass jar SAVED FOR ROSA gets a red slash as Rosa\'s coins fall straight through its open bottom, NOT SAVED FOR ROSA; a street where three workers hand in coins that arc through the SOCIAL SECURITY hall straight out to three smiling retirees, IT GOES OUT AGAIN — TO PEOPLE GETTING BENEFITS NOW; a field packed with tiny blue, orange and purple figures RETIREES · DISABLED WORKERS · FAMILIES OF WORKERS WHO DIED under TODAY 71 MILLION+', {
    mood: 'light', Component: Payg, beats: Object.values(KG), sfx: [['s16:saved', 'tick', 0.05], ['s18:million', 'pop', 0.05]] }),
]
