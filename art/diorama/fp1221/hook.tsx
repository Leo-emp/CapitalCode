// ============================================================
// "How to Make a Financial Plan in 7 Steps" (2026-12-21) — HOOK, s1–s7. Owner-written script, used verbatim.
// Shot per phrase (r165), hard cuts, each shot a dressed paper-craft set. Feeling arc: an ordinary payday (relatable)
// → the money quietly leaves in three places → nothing left (sting) → the same month on a loop for five years
// (dread, played big: a $0 shadow monster) → money pours in the front door and straight out the back (the real
// problem) → THE PLAN unrolls → a sunny staircase of seven steps (curiosity; each step card climbs it later).
// ============================================================
import React from 'react'
import { clamp01, easeInOut, lerp } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade, Rays, Steam, handOf, type At } from '../story/kit'
import {
  INK, SKY, SKY_D, SKY_L, SUN, SUN_D, SUN_L, TOM, TOM_D, TOM_L, LEAF, LEAF_D, LEAF_L, SAND, SAND_D, PAPER, LILAC, LILAC_D, NIGHT, WOODF, WOODF_D, GREY, BB,
  pop, spring, fin, push, wob, arc, Edge, Ground, Tag, Note, Coin, Env, Phone, Cal, Pot, Win, Room, Pendant, Table, Wallet,
} from './kit'

export const P = (x: number, y: number, s = 1.25): At => ({ x, y, scale: s })
export const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
export const S = (at: string, name: string, drawn: string[]) => ({ at, name, drawn })

// ------------------------------------------------------------ a sunny city street (payday)
const Street: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <defs><linearGradient id={`${id}-s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7FC0FF" /><stop offset="1" stopColor="#E6F2FF" /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={1340} fill={`url(#${id}-s)`} />
    {[[180, 190], [820, 140], [520, 300]].map(([cx, cy], i) => <g key={i} fill="#FFFFFF"><ellipse cx={cx} cy={cy} rx={100} ry={30} /><ellipse cx={cx + 40} cy={cy - 20} rx={60} ry={28} /></g>)}
    {/* paper-craft shopfronts */}
    {[[0, 520, 300, TOM], [300, 440, 260, SKY], [560, 560, 240, LEAF], [800, 480, 280, LILAC]].map(([bx, by, bw, c], i) => <g key={i}>
      <rect x={Number(bx)} y={Number(by) + 10} width={Number(bw)} height={1340 - Number(by)} fill="#00000022" />
      <rect x={Number(bx)} y={Number(by)} width={Number(bw)} height={1340 - Number(by)} fill={PAPER} stroke={INK} strokeWidth={6} />
      <rect x={Number(bx)} y={Number(by)} width={Number(bw)} height={70} fill={String(c)} stroke={INK} strokeWidth={6} />
      {Array.from({ length: 3 }, (_, r) => [0, 1].map((k) => <rect key={`${r}${k}`} x={Number(bx) + 30 + k * (Number(bw) / 2 - 10)} y={Number(by) + 110 + r * 150} width={Number(bw) / 2 - 50} height={100} rx={8} fill={SKY_L} stroke={INK} strokeWidth={4} />))}
      {/* striped awning */}
      <path d={`M${bx} ${Number(by) + 560} h${bw} l-20 70 h${-Number(bw) + 40}Z`} fill={String(c)} stroke={INK} strokeWidth={5} />
      {Array.from({ length: Math.floor(Number(bw) / 50) }, (_, k) => <rect key={k} x={Number(bx) + 20 + k * 50} y={Number(by) + 566} width={24} height={60} fill="#FFFFFF" opacity={0.55} />)}
    </g>)}
    <rect x={0} y={1330} width={1080} height={590} fill="#D6D0DA" />
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${i * 170} 1330 l-40 590`} stroke="#B8B0C0" strokeWidth={5} />)}
    <rect x={0} y={1320} width={1080} height={20} fill={PAPER} stroke={INK} strokeWidth={4} />
  </g>
)

// # shot 1: payday on the street: a $3,000 pay envelope pops out of your phone into your hands
const Payday: React.FC<{ f: number; s1: number; three: number; month: number; next: number }> = ({ f, s1, three, month, next }) => {
  const hero = P(400, 1500, 1.3)
  const pose = act(f, [[s1, 'phone', 'neutral'], [three, 'celebrate', 'smiling'], [month, 'holdUp', 'smiling']])
  const t = clamp01((f - three) / 10)
  return <Shot cam={push(f, s1, next, 520, 1000, 1.06, 1.12)}>
    <Street id="fa" />
    {/* a lamppost and a bench to fill the pavement */}
    <g transform="translate(900 1340)"><rect x={-10} y={-640} width={20} height={640} fill={NIGHT} stroke={INK} strokeWidth={4} /><path d="M-60 -640 L60 -640 L40 -700 L-40 -700Z" fill={SUN} stroke={INK} strokeWidth={5} /></g>
    <g transform="translate(150 1360)"><rect x={-110} y={-90} width={220} height={20} rx={6} fill={WOODF} stroke={INK} strokeWidth={4} /><rect x={-110} y={-150} width={220} height={20} rx={6} fill={WOODF} stroke={INK} strokeWidth={4} />{[-90, 90].map((lx) => <rect key={lx} x={lx - 6} y={-70} width={12} height={70} fill={NIGHT} />)}</g>
    <Cast who="hero" pose={pose} at={hero} f={f} />
    {/* the pay envelope flies up from the phone */}
    {t > 0 && <g transform={`translate(${lerp(560, 660, t)} ${lerp(1080, 820, easeInOut(t))}) scale(${lerp(0.4, 1.3, t)}) rotate(${lerp(-20, -6, t)})`}>
      <Env x={0} y={0} label="PAYDAY" c={SUN_L} />
      <Note x={10} y={-50} s={0.9} rot={-8} />
    </g>}
    <Tag x={660} y={620} text="$3,000" bg={LEAF_L} o={pop(f, three + 6, 6)} s={1.25 * clamp01(spring(f, three + 6, 12))} />
    <Tag x={660} y={520} text="A MONTH" bg={SUN} o={pop(f, month, 6)} s={0.8 * clamp01(spring(f, month, 10))} />
    <Grade id="fa-g" tint="#FFE8A0" tintO={0.05} vig={0.26} />
  </Shot>
}

// # shot 2: kitchen table: you pay your bills — each bill envelope flies away taking a note with it
const Bills: React.FC<{ f: number; s2: number; bills: number; next: number }> = ({ f, s2, bills, next }) => {
  const hero = P(280, 1420, 1.2)
  const labels = ['RENT', 'POWER', 'PHONE']
  const go = labels.map((_, i) => bills + i * 5)
  return <Shot cam={push(f, s2, next, 560, 1000, 1.1, 1.15)}>
    <Room id="fb" wall={['#FFD8C8', '#FFF0E6']} pat="diamond" dado="#F6B8A0">
      <Win id="fb-w" x={780} y={460} kind="day" blind={TOM} />
      <Cal x={300} y={430} s={0.9} top="BILLS" big="1ST" />
      <Pendant x={600} y={150} c={SKY} />
    </Room>
    <Pot x={1000} y={1270} s={1.2} c={SKY} />
    <rect x={190} y={1080} width={170} height={190} rx={30} fill={SKY} stroke={INK} strokeWidth={6} />
    <Cast who="hero" pose={act(f, [[s2, 'typeSit', 'neutral'], [bills, 'typeSit', 'worried']])} at={hero} f={f} />
    <Table x={640} y={1180} w={600} />
    {/* bills on the table fly off one by one, each with a note */}
    {labels.map((l, i) => { const t = clamp01((f - go[i]) / 12); const from = { x: 520 + i * 150, y: 1150 }; const to = { x: 1180, y: 500 + i * 120 }; const p = t > 0 ? arc(from, to, t, 200) : from
      return <g key={l}><Env x={p.x} y={p.y} s={0.75} rot={t * 30} label={l} c={[TOM_L, SUN_L, SKY_L][i]} />{t > 0 && t < 1 && <Note x={p.x + 30} y={p.y - 50} s={0.5} rot={t * 50} />}</g> })}
    <Grade id="fb-g" tint="#FFD8A0" tintO={0.05} vig={0.28} />
  </Shot>
}

// # shot 3: supermarket checkout: your groceries beep through and notes leave your hand
const Shop: React.FC<{ f: number; buy: number; next: number }> = ({ f, buy, next }) => {
  const hero = P(250, 1480, 1.2), clerk = P(820, 1480, 1.1)
  const items = [0, 1, 2, 3].map((i) => buy + 2 + i * 4)
  return <Shot cam={push(f, buy, next, 540, 1000, 1.04, 1.08)}>
    <Room id="fc" wall={['#C8F0D8', '#F0FFF4']} floor={['#E8E4EC', '#C8C4D0']} fy={1300} pat="leaf">
      {/* shelves of colourful packets */}
      {[300, 500, 700].map((sy) => <g key={sy}><rect x={40} y={sy} width={1000} height={18} fill={WOODF_D} stroke={INK} strokeWidth={4} />{Array.from({ length: 14 }, (_, k) => <rect key={k} x={60 + k * 70} y={sy - 90 + (k % 3) * 10} width={56} height={90 - (k % 3) * 10} rx={8} fill={[TOM, SUN, SKY, LEAF, LILAC][(k + sy / 100) % 5]} stroke={INK} strokeWidth={3} />)}</g>)}
      <rect x={340} y={120} width={400} height={80} rx={20} fill={LEAF} stroke={INK} strokeWidth={5} /><text x={540} y={180} textAnchor="middle" fill={PAPER} style={BB(64)}>MARKET</text>
    </Room>
    {/* the checkout belt */}
    <rect x={120} y={1120} width={840} height={60} rx={14} fill={NIGHT} stroke={INK} strokeWidth={6} />
    <rect x={120} y={1180} width={840} height={140} fill={GREY} stroke={INK} strokeWidth={6} />
    <rect x={620} y={1040} width={160} height={90} rx={10} fill={SKY_D} stroke={INK} strokeWidth={5} /><rect x={636} y={1054} width={128} height={44} rx={6} fill={LEAF_L} />
    <text x={700} y={1088} textAnchor="middle" fill={LEAF_D} style={BB(34)}>${Math.round(lerp(0, 86, fin(f, buy, next)))}</text>
    {items.map((a, i) => { const t = clamp01((f - a) / 10); const x = lerp(260, 560 + i * 60, easeInOut(t)); return <g key={i} transform={`translate(${x} 1120)`}>
      {i === 0 && <g><rect x={-30} y={-90} width={60} height={90} rx={10} fill={TOM} stroke={INK} strokeWidth={4} /><rect x={-20} y={-60} width={40} height={26} fill={PAPER} /></g>}
      {i === 1 && <g><circle cy={-36} r={36} fill={SUN} stroke={INK} strokeWidth={4} /><path d="M0 -72 q10 -16 20 -10" stroke={LEAF_D} strokeWidth={5} fill="none" /></g>}
      {i === 2 && <g><rect x={-26} y={-110} width={52} height={110} rx={12} fill={PAPER} stroke={INK} strokeWidth={4} /><rect x={-26} y={-70} width={52} height={36} fill={SKY} /></g>}
      {i === 3 && <g><path d="M-40 0 L-30 -70 L30 -70 L40 0Z" fill={LEAF} stroke={INK} strokeWidth={4} /><path d="M-20 -70 q20 -30 40 0" stroke={INK} strokeWidth={4} fill="none" /></g>}
    </g> })}
    {/* the beep flash at the scanner */}
    {items.map((a, i) => f >= a + 8 && f < a + 12 ? <rect key={i} x={540} y={1100} width={60} height={20} fill={TOM} opacity={0.8} /> : null)}
    <Cast who="hero" pose={act(f, [[buy, 'offer', 'neutral']])} at={hero} f={f} />
    <Cast who="guest" pose={act(f, [[buy, 'receive', 'smiling']])} at={clerk} f={f} flip />
    {[0, 1].map((i) => { const t = clamp01((f - (buy + 8 + i * 8)) / 12); return t > 0 && t < 1 ? <Note key={i} {...arc({ x: 400, y: 1000 }, { x: 760, y: 1000 }, t, 160)} s={0.6} rot={t * 40} /> : null })}
    <Grade id="fc-g" tint="#E0FFE8" tintO={0.04} vig={0.26} />
  </Shot>
}

// # shot 4: a night out with friends at a rooftop table; a big bill tray arrives
const Friends: React.FC<{ f: number; go: number; friends: number; next: number }> = ({ f, go, friends, next }) => {
  const tray = pop(f, friends + 6, 10)
  return <Shot cam={push(f, go, next, 540, 1000, 1.04, 1.09)}>
    <defs><linearGradient id="fd-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={NIGHT} /><stop offset="1" stopColor="#7A5AA8" /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={1300} fill="url(#fd-s)" />
    {[[100, 900, 160], [260, 820, 120], [420, 960, 140], [640, 780, 180], [860, 880, 220]].map(([bx, by, bw], i) => <g key={i}><rect x={bx} y={by} width={bw} height={420} fill="#3A3A78" />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={Number(bx) + 20 + (k % 2) * 60} y={Number(by) + 30 + Math.floor(k / 2) * 70} width={30} height={40} fill={SUN_L} opacity={0.8} />)}</g>)}
    {/* string lights */}
    <path d="M0 320 Q540 460 1080 320" stroke={INK} strokeWidth={3} fill="none" />
    {Array.from({ length: 12 }, (_, i) => { const x = i * 92 + 30, y = 320 + Math.sin((x / 1080) * Math.PI) * 130; return <circle key={i} cx={x} cy={y + 16} r={13} fill={[SUN_L, TOM_L, LEAF_L][i % 3]} stroke={INK} strokeWidth={2} /> })}
    <rect x={0} y={1290} width={1080} height={630} fill="#8A6A5A" />
    {/* friends seated around the table */}
    {[['guest', 220], ['hero', 430], ['roomie', 650], ['guest2', 860]].map(([w, x], i) => <Cast key={String(w)} who={String(w)} pose={act(f, [[go, 'sit', 'smiling'], [friends + i * 3, i % 2 ? 'celebrate' : 'clapA', 'smiling']])} at={P(Number(x), 1440, 1.0)} f={f} flip={i > 1} shadow={false} />)}
    <rect x={80} y={1240} width={920} height={40} rx={12} fill={TOM} stroke={INK} strokeWidth={6} />
    <rect x={120} y={1280} width={840} height={180} fill={TOM_D} stroke={INK} strokeWidth={6} />
    {[230, 430, 650, 850].map((gx, i) => <g key={gx} transform={`translate(${gx} 1240)`}><path d="M-18 -70 L18 -70 L12 0 L-12 0Z" fill={[SUN_L, TOM_L, LEAF_L, SKY_L][i]} stroke={INK} strokeWidth={4} opacity={0.9} /></g>)}
    {/* the bill tray slides in with a tall receipt */}
    <g transform={`translate(${lerp(1200, 560, tray)} 1220)`}><rect x={-90} y={-24} width={180} height={30} rx={8} fill={NIGHT} stroke={INK} strokeWidth={4} /><rect x={-50} y={-180} width={100} height={160} fill={PAPER} stroke={INK} strokeWidth={4} />{[-150, -120, -90, -60].map((ly) => <rect key={ly} x={-36} y={ly} width={72} height={10} fill="#D8D4E0" />)}<text y={-34} textAnchor="middle" fill={TOM} style={BB(34)}>$120</text></g>
    <Grade id="fd-g" tint="#B08AFF" tintO={0.05} vig={0.4} />
  </Shot>
}

// # shot 5: end of the month: you open your wallet — a puff of dust; the bank app says $0
const Empty: React.FC<{ f: number; and: number; nothing: number; usual: number; next: number }> = ({ f, and, nothing, usual, next }) => {
  const hero = P(330, 1460, 1.3)
  const open = pop(f, nothing - 6, 8)
  const dust = clamp01((f - nothing) / 18)
  return <Shot cam={push(f, and, next, 560, 980, 1.08, 1.14)}>
    <Room id="fe" wall={['#C8C8E0', '#E8E8F4']} pat="dot" dado="#AAAAC8">
      <Cal x={800} y={430} s={1.1} top="MONTH END" big="31" c={NIGHT} />
      <Win id="fe-w" x={300} y={470} w={260} h={300} kind="gold" blind={LILAC} />
    </Room>
    <Pot x={980} y={1270} s={1.1} c={LILAC} />
    <Cast who="hero" pose={act(f, [[and, 'hold', 'neutral'], [nothing, 'shock', 'shocked'], [usual, 'shrug', 'worried']])} at={hero} f={f} />
    <Wallet x={640} y={960} s={1.4} open={open} rot={-8} />
    {/* dust puff + one sad receipt drifting out */}
    {dust > 0 && dust < 1 && [0, 1, 2, 3, 4].map((i) => <circle key={i} cx={640 + (i - 2) * 40 * dust} cy={860 - dust * 120 - (i % 2) * 30} r={20 + dust * 30} fill="#C8C0B8" opacity={0.7 * (1 - dust)} />)}
    {dust > 0 && <g transform={`translate(${640 + dust * 60} ${900 + dust * 300}) rotate(${dust * 60})`}><rect x={-30} y={-40} width={60} height={80} fill={PAPER} stroke={INK} strokeWidth={3} /><rect x={-20} y={-28} width={40} height={6} fill="#C8C4D0" /></g>}
    <Phone x={860} y={1000} s={1.2} rot={8} glow={pop(f, usual, 6)}>
      <rect x={-62} y={-116} width={124} height={40} fill={TOM} /><text y={-88} textAnchor="middle" fill="#FFF" style={BB(22)}>BANK</text>
      <text y={10} textAnchor="middle" fill={TOM} style={BB(64)}>$0</text>
    </Phone>
    <Grade id="fe-g" tint="#8090C0" tintO={0.06} vig={0.38} />
  </Shot>
}

// # shot 6: imagine the same month on a loop: you jog round a looping track past PAYDAY → BILLS → SHOP → OUT → $0 signs
const Loop: React.FC<{ f: number; s3: number; same: number; next: number }> = ({ f, s3, same, next }) => {
  const a = fin(f, s3, next) * Math.PI * 2 * 1.2 + Math.PI / 2
  const hx = 540 + Math.cos(a) * 360, hy = 1130 + Math.sin(a) * 150
  const signs = [['PAYDAY', LEAF_L], ['BILLS', TOM_L], ['SHOP', SUN_L], ['OUT', LILAC], ['$0', TOM]] as const
  return <Shot cam={push(f, s3, next, 540, 980, 1.0, 1.05)}>
    {/* a dreamy "imagine" frame: cloud edges, swirl background */}
    <rect x={0} y={0} width={1080} height={1920} fill="#CFE6FF" />
    {Array.from({ length: 7 }, (_, i) => <circle key={i} cx={540} cy={1000} r={200 + i * 160} fill="none" stroke="#FFFFFF" strokeWidth={30} opacity={0.25} />)}
    {/* the oval track */}
    <ellipse cx={540} cy={1160} rx={440} ry={200} fill={TOM_L} stroke={INK} strokeWidth={6} />
    <ellipse cx={540} cy={1160} rx={330} ry={120} fill={LEAF_L} stroke={INK} strokeWidth={6} />
    <ellipse cx={540} cy={1160} rx={385} ry={160} fill="none" stroke="#FFFFFF" strokeWidth={5} strokeDasharray="24 18" />
    {/* the five month-signs around the track (in a ring, never stacked) */}
    {signs.map(([t, c], i) => { const ang = -Math.PI / 2 + (i / 5) * Math.PI * 2; const x = 540 + Math.cos(ang) * 400, y = 1080 + Math.sin(ang) * 270 - 140; return <g key={t} transform={`translate(${x} ${y})`} opacity={pop(f, s3 + i * 3, 6)}><rect x={-6} y={0} width={12} height={150} fill={NIGHT} /><Tag x={0} y={0} text={t} bg={c} s={0.7} /></g> })}
    {/* you jogging round */}
    <Cast who="hero" pose={act(f, [[s3, 'runA', 'worried'], [s3 + 6, 'runB', 'worried'], [s3 + 12, 'runA', 'worried'], [same, 'runB', 'worried'], [same + 6, 'runA', 'worried'], [same + 12, 'runB', 'worried']])} at={P(hx, hy + 100, 0.8)} f={f} flip={Math.sin(a) < 0} />
    {/* cloud border of the daydream */}
    {Array.from({ length: 16 }, (_, i) => <circle key={i} cx={i * 72} cy={40} r={70} fill="#FFFFFF" />)}
    <Tag x={540} y={330} text="SAME MONTH" bg={SUN} o={pop(f, same, 6)} s={clamp01(spring(f, same, 10))} />
    <Grade id="ff-g" tint="#A0C0FF" tintO={0.04} vig={0.3} />
  </Shot>
}

// # shot 7: the next five years: five year-calendars drop into a row, each stamped $0
const Years: React.FC<{ f: number; forC: number; five: number; years: number; next: number }> = ({ f, forC, five, years, next }) => {
  const yrs = ['2027', '2028', '2029', '2030', '2031']
  return <Shot cam={push(f, forC, next, 540, 960, 1.0, 1.05)}>
    <Room id="fg" wall={['#FFE9A6', '#FFF6D8']} floor={['#D9A56E', '#B9844E']} fy={1320} pat="diamond">
      <rect x={60} y={1000} width={960} height={24} rx={6} fill={WOODF_D} stroke={INK} strokeWidth={4} />
      {/* a ticking clock and a framed photo above */}
      <g transform="translate(540 560)"><circle r={70} fill={PAPER} stroke={INK} strokeWidth={7} /><rect x={-4} y={-50} width={8} height={54} rx={4} fill={TOM} transform={`rotate(${fin(f, forC, next) * 720})`} /><rect x={-4} y={-34} width={8} height={38} rx={4} fill={INK} transform={`rotate(${fin(f, forC, next) * 60})`} /><circle r={8} fill={INK} /></g>
      <g transform="translate(220 560)"><rect x={-80} y={-60} width={160} height={120} rx={8} fill={SUN_D} stroke={INK} strokeWidth={5} /><rect x={-66} y={-46} width={132} height={92} fill={SKY_L} /><circle cx={30} cy={-10} r={16} fill={SUN} /></g>
      <g transform="translate(860 560)"><rect x={-80} y={-60} width={160} height={120} rx={8} fill={LEAF_D} stroke={INK} strokeWidth={5} /><rect x={-66} y={-46} width={132} height={92} fill={TOM_L} /></g>
      {Array.from({ length: 10 }, (_, i) => <rect key={i} x={80 + i * 92} y={1030} width={60} height={200} rx={8} fill="#000" opacity={0.04} />)}
    </Room>
    {yrs.map((y, i) => { const a = forC + i * 3; const d = clamp01(spring(f, a, 12)); return <g key={y} transform={`translate(${140 + i * 200} ${lerp(600, 880, d)})`} opacity={pop(f, a, 4)}>
      <Cal x={0} y={0} s={0.95} top={y} big="" c={[SKY, LEAF, LILAC_D, SUN_D, TOM][i]} />
      {f >= years + i * 2 && <g transform={`translate(0 -10) rotate(-14) scale(${lerp(1.6, 1, pop(f, years + i * 2, 5))})`} opacity={pop(f, years + i * 2, 5)}><rect x={-62} y={-4} width={124} height={64} rx={8} fill="none" stroke={TOM} strokeWidth={8} /><text y={48} textAnchor="middle" fill={TOM} style={BB(56)}>$0</text></g>}
    </g> })}
    <Tag x={540} y={360} text="5 YEARS" bg={TOM} ink="#FFF" o={pop(f, five, 6)} s={1.1 * clamp01(spring(f, five, 10))} />
    <Pot x={100} y={1330} s={1.2} /><Pot x={980} y={1330} s={1.2} c={SKY} />
    <Grade id="fg-g" tint="#FFE0A0" tintO={0.04} vig={0.3} />
  </Shot>
}

// # shot 8: terrifying: you in bed at night, a giant $0 shadow-monster rises up the wall behind you
const Scary: React.FC<{ f: number; s4: number; terrifying: number; right: number; next: number }> = ({ f, s4, terrifying, right, next }) => {
  const rise = fin(f, s4, terrifying + 10)
  return <Shot cam={push(f, s4, next, 540, 1000, 1.04, 1.12)}>
    <Room id="fh" wall={['#1E2248', '#3A3E78']} floor={['#3A3050', '#2A2440']} fy={1300} pat="dot">
      <Win id="fh-w" x={860} y={420} w={240} h={280} kind="night" blind={NIGHT} />
    </Room>
    {/* the monster shadow on the wall (a giant $0 with eyes and claws) */}
    <g transform={`translate(440 ${lerp(1500, 760, rise)}) scale(${lerp(0.7, 1.15, rise)})`} opacity={0.9}>
      <path d="M-300 400 Q-340 -100 -200 -320 Q0 -520 200 -320 Q340 -100 300 400Z" fill="#0E0F26" />
      {[-260, -140, 140, 260].map((cx, i) => <path key={i} d={`M${cx} -${200 + (i % 2) * 60} l-30 -110 l40 60 l20 -90 l20 90 l40 -60 l-30 110Z`} fill="#0E0F26" />)}
      <text y={140} textAnchor="middle" fill="#0E0F26" stroke="#3A3E78" strokeWidth={4} style={BB(420)}>$0</text>
      <ellipse cx={-90} cy={-180} rx={36} ry={22} fill={TOM} opacity={pop(f, terrifying, 6)} /><ellipse cx={90} cy={-180} rx={36} ry={22} fill={TOM} opacity={pop(f, terrifying, 6)} />
    </g>
    {/* bed + you sitting up clutching the blanket */}
    <rect x={500} y={1080} width={540} height={60} rx={20} fill={PAPER} stroke={INK} strokeWidth={6} />
    <rect x={480} y={1130} width={580} height={150} rx={16} fill={SKY_D} stroke={INK} strokeWidth={6} />
    <rect x={1000} y={880} width={60} height={420} rx={14} fill={WOODF_D} stroke={INK} strokeWidth={6} />
    <Cast who="hero" pose={act(f, [[s4, 'sit', 'worried'], [terrifying, 'shock', 'shocked'], [right, 'nervous', 'worried']])} at={P(700, 1430, 1.15)} f={f} shadow={false} />
    <path d="M520 1150 Q700 1120 880 1160 L880 1280 L520 1280Z" fill={SKY} stroke={INK} strokeWidth={6} />
    {/* bedside lamp flickering on the cue */}
    <g transform="translate(330 1300)"><rect x={-70} y={-180} width={140} height={180} rx={10} fill={WOODF} stroke={INK} strokeWidth={5} /><rect x={-8} y={-280} width={16} height={100} fill={INK} /><path d="M-50 -280 L50 -280 L36 -340 L-36 -340Z" fill={SUN} stroke={INK} strokeWidth={4} />
      <ellipse cx={0} cy={-300} rx={110} ry={70} fill={SUN_L} opacity={f >= terrifying && f < terrifying + 4 ? 0 : 0.35} /></g>
    <Grade id="fh-g" tint="#5060C0" tintO={0.08} vig={0.55} />
  </Shot>
}

// # shot 9: making money isn't enough: notes stream in your front door and straight out the back door
const Leak: React.FC<{ f: number; s5: number; enough: number; next: number }> = ({ f, s5, enough, next }) => {
  const hero = P(540, 1500, 1.2)
  const ins = Array.from({ length: 9 }, (_, k) => s5 + k * 4).filter((a) => a < next - 14)
  return <Shot cam={push(f, s5, next, 540, 980, 1.02, 1.07)}>
    {/* a cut-away paper house: left wall with front door, right wall with back door */}
    <rect x={0} y={0} width={1080} height={1920} fill="#9FD0FF" />
    <path d="M0 1340 Q540 1260 1080 1340 V1920 H0Z" fill="#8CCB8E" />
    <path d="M60 560 L540 260 L1020 560Z" fill={TOM} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <rect x={100} y={560} width={880} height={780} fill={SAND} stroke={INK} strokeWidth={8} />
    {Array.from({ length: 12 }, (_, r) => <path key={r} d={`M100 ${600 + r * 60} H980`} stroke={SAND_D} strokeWidth={3} />)}
    {/* doors */}
    {[[180, 'IN', LEAF], [900, 'OUT', TOM]].map(([dx, t, c]) => <g key={String(t)}><rect x={Number(dx) - 80} y={1000} width={160} height={340} rx={10} fill={INK} /><rect x={Number(dx) - 80} y={1000} width={50} height={340} fill={String(c)} stroke={INK} strokeWidth={5} transform={`skewY(${Number(dx) < 500 ? -10 : 10})`} /><Tag x={Number(dx)} y={940} text={String(t)} bg={String(c)} ink={t === 'OUT' ? '#FFF' : INK} s={0.7} /></g>)}
    {/* room details: picture, sofa, rug */}
    <rect x={430} y={700} width={220} height={160} rx={8} fill={PAPER} stroke={INK} strokeWidth={5} /><circle cx={540} cy={780} r={40} fill={SUN} />
    <rect x={380} y={1180} width={320} height={110} rx={30} fill={SKY} stroke={INK} strokeWidth={6} />
    <ellipse cx={540} cy={1330} rx={300} ry={30} fill={LILAC} stroke={INK} strokeWidth={4} />
    {/* the money stream: each note flies in the front door and out the back */}
    {ins.map((a, k) => { const t = clamp01((f - a) / 18); return t > 0 && t < 1 ? <Note key={k} x={lerp(-80, 1160, t)} y={1100 - Math.sin(t * Math.PI) * 300} s={1.05} rot={t * 40 - 20} /> : null })}
    <Cast who="hero" pose={act(f, [[s5, 'reachUp', 'worried'], [enough, 'despair', 'worried']])} at={hero} f={f} />
    <Grade id="fi-g" tint="#FFE0B0" tintO={0.04} vig={0.3} />
  </Shot>
}

// # shot 10: you need a financial plan: a big blueprint scroll unrolls on a sunny desk, PLAN glows
const Plan: React.FC<{ f: number; s6: number; plan: number; next: number }> = ({ f, s6, plan, next }) => {
  const hero = P(300, 1440, 1.25)
  const u = fin(f, s6, next)
  return <Shot cam={push(f, s6, next, 560, 980, 1.06, 1.12)}>
    <Room id="fj" wall={['#FFE9A6', '#FFF8E0']} pat="leaf" dado="#F6D88A">
      <Win id="fj-w" x={760} y={440} w={340} h={360} kind="day" blind={LEAF} />
      <Pendant x={420} y={140} c={TOM} />
    </Room>
    <Rays id="fj-r" x={760} y={300} angle={-26} len={1500} n={4} color="#FFF6C8" o={0.2} />
    <Cast who="hero" pose={act(f, [[s6, 'present', 'smiling'], [plan, 'taDa', 'smug']])} at={hero} f={f} />
    <Table x={640} y={1200} w={640} />
    {/* the scroll unrolling to the right */}
    <g transform="translate(360 1060)">
      <rect x={0} y={0} width={560 * u} height={140} fill={SKY_D} stroke={INK} strokeWidth={5} />
      <g opacity={clamp01(u * 2 - 0.6)}>{Array.from({ length: 6 }, (_, i) => <line key={i} x1={20} y1={20 + i * 20} x2={560 * u - 20} y2={20 + i * 20} stroke={SKY_L} strokeWidth={2} />)}
        {[1, 2, 3, 4, 5, 6, 7].map((n, i) => <g key={n} transform={`translate(${50 + i * 72} 90)`} opacity={pop(f, plan + i * 2, 4)}><rect x={-26} y={-30 + i * -6} width={52} height={40 + i * 6} fill="none" stroke="#FFFFFF" strokeWidth={4} /><circle cy={-44 - i * 6} r={7} fill="#FFFFFF" /></g>)}</g>
      <rect x={560 * u - 18} y={-10} width={36} height={160} rx={18} fill={SAND} stroke={INK} strokeWidth={5} />
      <rect x={-18} y={-10} width={36} height={160} rx={18} fill={SAND} stroke={INK} strokeWidth={5} />
    </g>
    <Tag x={640} y={900} text="THE PLAN" bg={SUN} o={pop(f, plan, 6)} s={1.1 * clamp01(spring(f, plan, 12))} />
    <Grade id="fj-g" tint="#FFE8A0" tintO={0.05} vig={0.26} />
  </Shot>
}

// # shot 11: here's exactly what to do: a glowing staircase of seven numbered steps up to a sunny safe house
const Stairs: React.FC<{ f: number; s7: number; step: number; next: number }> = ({ f, s7, step, next }) => {
  const steps = Array.from({ length: 7 }, (_, i) => ({ x: 170 + i * 122, y: 1260 - i * 100 }))
  const hero = P(170, 1260, 0.95)
  return <Shot cam={push(f, s7, next, 540, 960, 1.0, 1.05)}>
    <defs><linearGradient id="fk-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFB86A" /><stop offset="0.6" stopColor="#FFE6A6" /><stop offset="1" stopColor="#CFE6FF" /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={1920} fill="url(#fk-s)" />
    <circle cx={900} cy={340} r={130} fill="#FFF3A0" />
    <Rays id="fk-r" x={900} y={340} angle={-40} len={1500} n={6} color="#FFF8D0" o={0.22} />
    {[[200, 260], [560, 180]].map(([cx, cy], i) => <g key={i} fill="#FFFFFF" opacity={0.9}><ellipse cx={cx} cy={cy} rx={110} ry={32} /><ellipse cx={cx + 44} cy={cy - 22} rx={64} ry={28} /></g>)}
    <path d="M0 1560 Q540 1460 1080 1560 V1920 H0Z" fill="#8CCB8E" />
    {/* the goal at the top: a cosy house with a safe beside it, glowing */}
    <g transform="translate(902 660)"><ellipse cx={0} cy={-80} rx={170} ry={150} fill={SUN_L} opacity={0.5} /><rect x={-90} y={-130} width={180} height={130} fill={PAPER} stroke={INK} strokeWidth={6} /><path d="M-110 -126 L0 -210 L110 -126Z" fill={LEAF} stroke={INK} strokeWidth={6} /><rect x={-24} y={-70} width={48} height={70} fill={SKY} stroke={INK} strokeWidth={4} /></g>
    {/* seven paper steps, each lighting up in turn */}
    {steps.map((s, i) => { const lit = pop(f, step + i * 3, 6); return <g key={i}>
      <rect x={s.x - 64} y={s.y} width={128} height={1920 - s.y} fill="#00000022" transform="translate(0 10)" />
      <rect x={s.x - 64} y={s.y} width={128} height={1920 - s.y} fill={[TOM, SUN, LEAF, SKY, LILAC, TOM_L, SUN_D][i]} stroke={INK} strokeWidth={6} />
      <rect x={s.x - 64} y={s.y} width={128} height={26} fill="#FFFFFF" opacity={0.35 + 0.4 * lit} />
      {lit > 0 && <ellipse cx={s.x} cy={s.y} rx={90} ry={30} fill={SUN_L} opacity={0.6 * lit} />}
      <circle cx={s.x} cy={s.y + 56} r={34} fill={PAPER} stroke={INK} strokeWidth={5} /><text x={s.x} y={s.y + 72} textAnchor="middle" fill={INK} style={BB(48)}>{i + 1}</text>
    </g> })}
    <Cast who="hero" pose={act(f, [[s7, 'lookFar', 'smiling'], [step, 'pointUp', 'smiling']])} at={{ ...hero, y: steps[0].y }} f={f} />
    <Tag x={380} y={380} text="STEP BY STEP" bg={PAPER} o={pop(f, step, 6)} s={clamp01(spring(f, step, 12))} />
    <Grade id="fk-g" tint="#FFD8A0" tintO={0.04} vig={0.28} />
  </Shot>
}

// ============================================================ HOOK piece (s1–s7)
const FpHook: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), three = c('s1:three'), month = c('s1:month')
  const s2 = c('s2'), bills = c('s2:bills'), buy = c('s2:buy'), go = c('s2:go'), friends = c('s2:friends'), and = c('s2:and'), nothing = c('s2:nothing'), usual = c('s2:usual')
  const s3 = c('s3'), same = c('s3:same'), forC = c('s3:for'), five = c('s3:five'), years = c('s3:years')
  const s4 = c('s4'), terrifying = c('s4:terrifying'), right = c('s4:right')
  const s5 = c('s5'), enough = c('s5:enough'), s6 = c('s6'), plan = c('s6:plan'), s7 = c('s7'), step = c('s7:step'), end = c('s8')
  const shot = cut(f, [[s1, 'pay'], [s2, 'bills'], [buy, 'shop'], [go, 'friends'], [and, 'empty'], [s3, 'loop'], [forC, 'years'], [s4, 'scary'], [s5, 'leak'], [s6, 'plan'], [s7, 'stairs']] as [number, string][])
  if (shot === 'pay') return <Payday f={f} s1={s1} three={three} month={month} next={s2} />
  if (shot === 'bills') return <Bills f={f} s2={s2} bills={bills} next={buy} />
  if (shot === 'shop') return <Shop f={f} buy={buy} next={go} />
  if (shot === 'friends') return <Friends f={f} go={go} friends={friends} next={and} />
  if (shot === 'empty') return <Empty f={f} and={and} nothing={nothing} usual={usual} next={s3} />
  if (shot === 'loop') return <Loop f={f} s3={s3} same={same} next={forC} />
  if (shot === 'years') return <Years f={f} forC={forC} five={five} years={years} next={s4} />
  if (shot === 'scary') return <Scary f={f} s4={s4} terrifying={terrifying} right={right} next={s5} />
  if (shot === 'leak') return <Leak f={f} s5={s5} enough={enough} next={s6} />
  if (shot === 'plan') return <Plan f={f} s6={s6} plan={plan} next={s7} />
  return <Stairs f={f} s7={s7} step={step} next={end} />
}

export const FP_HOOK = [
  makePiece('fp-hook', 'Financial plan hook: payday on a sunny street, a $3,000 PAYDAY envelope pops out of your phone; at the kitchen table RENT, POWER and PHONE bills fly away each taking a note; groceries beep through a market checkout; a rooftop night out with friends and a $120 bill tray; month-end, your wallet puffs dust and the bank says $0; you jog round a looping track of PAYDAY, BILLS, SHOP, OUT, $0 signs; five year-calendars drop in a row each stamped $0; in bed a giant $0 shadow monster rises up the wall; notes stream in the IN door of a cut-away house and straight out the OUT door; THE PLAN blueprint unrolls on a sunny desk; a staircase of seven numbered steps lights up toward a glowing house',
    { canvas: 'tall', mood: 'light', Component: FpHook,
      beats: [...beat('s1', ['', 'three', 'month']), ...beat('s2', ['', 'bills', 'buy', 'go', 'friends', 'and', 'nothing', 'usual']), ...beat('s3', ['', 'same', 'for', 'five', 'years']), ...beat('s4', ['', 'terrifying', 'right']), ...beat('s5', ['', 'enough']), ...beat('s6', ['', 'plan']), ...beat('s7', ['', 'step'])],
      scenes: [
        S('s1', 'payday street', ['shopfronts', 'awnings', 'pay envelope', 'phone', 'lamppost', 'bench']),
        S('s2', 'kitchen bills', ['table', 'bill envelopes', 'notes', 'window', 'calendar', 'pendant lamp']),
        S('s2:buy', 'market checkout', ['checkout belt', 'groceries', 'till', 'shelves', 'clerk']),
        S('s2:go', 'rooftop friends', ['friends', 'table', 'drinks', 'string lights', 'skyline', 'bill tray']),
        S('s2:and', 'empty wallet', ['wallet', 'dust puff', 'receipt', 'bank phone', 'calendar']),
        S('s3', 'looping track', ['oval track', 'month signs', 'cloud border', 'swirls']),
        S('s3:for', 'five calendars', ['five calendars', 'zero stamps', 'shelf', 'plants']),
        S('s4', 'shadow monster', ['bed', 'shadow monster', 'night window', 'bedside lamp']),
        S('s5', 'in and out doors', ['cut-away house', 'in door', 'out door', 'notes', 'sofa', 'picture']),
        S('s6', 'plan blueprint', ['blueprint scroll', 'table', 'sunny window', 'pendant lamp']),
        S('s7', 'seven steps', ['seven steps', 'glowing house', 'sun rays', 'clouds', 'hill']),
      ], sfx: [] }),
]
