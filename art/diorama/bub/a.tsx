// ============================================================
// BUB — the 16:9 alive redraw of the long "How Bubbles Actually Work: The Dot-Com Crash and the AI Test" (2026-12-11).
// Own art direction: an iridescent SOAP-BUBBLE motif runs through every act (prices float up inside bubbles, pop into
// droplets), warm bakery-street pastels for the bakery maths, late-90s teal/purple CRT glow for the dot-com years.
// This file: s1–s31.
// bub-hook (s1–s4): a city square where a giant shimmering "AI" bubble floats over the crowd; your savings jar under a
//   smaller bubble (what if it popped?); a 1999 computer shop with a dial-up monitor, people cheering "INTERNET!";
//   the stock board flips from green to red and the bubble bursts.
// bub-cisco (s5–s11): a March 2000 trophy podium (bank / oil giant pushed aside, CISCO on top); a server room of blue
//   router boxes passing glowing packets place to place; a scale: $208 vs $1 of profit; the bubble pops, a calendar
//   rattles 2000 → 2025; you look up at an AI bubble; a two-question checklist board on a step path.
// bub-bakery (s12–s17): a bakery on your street, $50K profit after flour/staff/rent; you buy it for $1M (keys handed);
//   20 years of profit jars fill one by one; the PRICE ÷ PROFIT sign; $20 for every $1 a year.
// bub-chain (s18–s25): the whole street queues for bakeries; offers $2M → $5M → $10M on placards; the bakery still makes
//   $50K, the bread unchanged; 200 years of jars stretching off; a buyer relay passing the bakery deed hand to hand,
//   each pocketing coins — except the last, left empty-handed; neighbours toasting while it grows.
// bub-gap (s26–s31): the price as a balloon on a rope rising far above the bakery's profit crate; the next buyer's chair
//   stays empty; the rope snaps, the price falls back to profit, the last buyer holding a popped balloon; a second
//   bakery whose profit falls (NOT A BUBBLE); a ruler measuring the GAP; the bakery turns into a dot-com storefront.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, P, pop, on, rr, camAt, WShot, WGrade, Grad, Glow, Flash, Coin, CoinStack, Bill, Sparkle, Burst, Confetti,
  Calendar, Laptop, Phone, PriceTag, Board, Plant, Lamp, Pool, Window, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, easeOut, easeInOut, clamp01,
} from '../bbw/kit'

const q_ = (c: (k: string) => number, K: Record<string, string>) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<string, number>

// ------------------------------------------------------------ shared props (exported for b/c/d files)
// # an iridescent soap bubble; burst 0→1 turns it into flying droplets
export const SoapBubble: React.FC<{ id: string; x: number; y: number; r: number; burst?: number; o?: number; f: number; label?: string; lsize?: number }> = ({ id, x, y, r, burst = 0, o = 1, f, label, lsize }) => {
  if (o <= 0.01) return null
  const wob = Math.sin(f / 13) * 0.03
  if (burst > 0.02) return <g opacity={o * (1 - burst)}>{Array.from({ length: 16 }, (_, k) => { const a = (k / 16) * Math.PI * 2; const d = r * (0.9 + burst * 1.2); return <circle key={k} cx={x + Math.cos(a) * d} cy={y + Math.sin(a) * d + burst * 120} r={10 * (1 - burst) + 3} fill="#BFE8FF" stroke={INK} strokeWidth={2} /> })}</g>
  return (
    <g opacity={o}>
      <defs><radialGradient id={`sb-${id}`} cx="35%" cy="30%" r="75%"><stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.9} /><stop offset="40%" stopColor="#CDEBFF" stopOpacity={0.25} /><stop offset="75%" stopColor="#E7B8FF" stopOpacity={0.35} /><stop offset="100%" stopColor="#8EF0E0" stopOpacity={0.6} /></radialGradient></defs>
      <ellipse cx={x} cy={y} rx={r * (1 + wob)} ry={r * (1 - wob)} fill={`url(#sb-${id})`} stroke="#6A8AC8" strokeWidth={4} />
      <path d={`M${x - r * 0.55} ${y - r * 0.35} A${r * 0.7} ${r * 0.7} 0 0 1 ${x - r * 0.1} ${y - r * 0.7}`} stroke="#FFFFFF" strokeWidth={r * 0.08} fill="none" strokeLinecap="round" />
      {label && <text x={x} y={y + (lsize ?? r * 0.5) * 0.35} textAnchor="middle" style={BB(lsize ?? r * 0.5)} fill={INK}>{label}</text>}
    </g>
  )
}
// # the bakery on your street (awning, window loaves, door, little sign)
export const Bakery: React.FC<{ x: number; y: number; s?: number; sign?: string; tint?: string; f: number }> = ({ x, y, s = 1, sign = 'BAKERY', tint = C.coral, f }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-260} y={-440} width={520} height={440} fill="#FFE8D0" stroke={INK} strokeWidth={6} />
    <rect x={-280} y={-470} width={560} height={50} rx={8} fill={C.wood} stroke={INK} strokeWidth={5} />
    <text x={0} y={-432} textAnchor="middle" style={BB(42, 4)} fill="#FFFFFF">{sign}</text>
    <path d="M-280 -420 L-250 -340 H250 L280 -420 Z" fill={tint} stroke={INK} strokeWidth={5} />
    {Array.from({ length: 7 }, (_, k) => <path key={k} d={`M${-250 + k * 72} -340 q36 30 72 0`} fill={k % 2 ? tint : '#FFFFFF'} stroke={INK} strokeWidth={4} />)}
    <rect x={-230} y={-300} width={260} height={180} fill="#CDEBFF" stroke={INK} strokeWidth={5} />
    <rect x={-220} y={-170} width={240} height={14} fill={C.wood2} />
    {[0, 1, 2, 3].map((k) => <ellipse key={k} cx={-190 + k * 60} cy={-186} rx={26} ry={16} fill="#E8A65A" stroke={INK} strokeWidth={3} />)}
    {[0, 1, 2].map((k) => <path key={k} d={`M${-200 + k * 80} -250 q20 -24 40 0 q-20 14 -40 0`} fill="#D88A3A" stroke={INK} strokeWidth={3} />)}
    <rect x={70} y={-260} width={150} height={260} fill={C.teal} stroke={INK} strokeWidth={5} /><circle cx={196} cy={-130} r={8} fill={C.gold} />
    <rect x={88} y={-240} width={114} height={90} fill="#BFE6F2" stroke={INK} strokeWidth={3} />
    {/* chimney steam */}
    <rect x={160} y={-540} width={50} height={80} fill="#C8785A" stroke={INK} strokeWidth={4} />
    {[0, 1, 2].map((k) => { const t = ((f / 50) + k / 3) % 1; return <circle key={k} cx={185 + Math.sin(t * 6) * 10} cy={-560 - t * 140} r={18 + t * 16} fill="#FFFFFF" opacity={0.7 * (1 - t)} /> })}
  </g>
)
// # a glass money jar; n coins inside (0..14)
export const Jar: React.FC<{ x: number; y: number; s?: number; n: number; label?: string; o?: number }> = ({ x, y, s = 1, n, label, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-50 -120 H50 V-110 Q66 -100 66 -80 V-14 Q66 0 50 0 H-50 Q-66 0 -66 -14 V-80 Q-66 -100 -50 -110 Z" fill="#DFF4FF" fillOpacity={0.7} stroke={INK} strokeWidth={5} />
    {Array.from({ length: Math.round(Math.min(14, n)) }, (_, k) => <circle key={k} cx={-34 + (k % 4) * 23} cy={-16 - Math.floor(k / 4) * 20} r={11} fill={C.gold} stroke={INK} strokeWidth={2.5} />)}
    <rect x={-54} y={-130} width={108} height={16} rx={4} fill={C.wood2} stroke={INK} strokeWidth={3} />
    {label && <><rect x={-46} y={-84} width={92} height={30} rx={5} fill={C.paper} stroke={INK} strokeWidth={3} /><text x={0} y={-62} textAnchor="middle" style={BB(24)} fill={INK}>{label}</text></>}
  </g>
)
// # a late-90s beige computer with a CRT
export const Crt: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode; glow?: string }> = ({ x, y, s = 1, children, glow = '#6AE0FF' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-140} y={-230} width={280} height={220} rx={18} fill="#E8E0C8" stroke={INK} strokeWidth={6} />
    <rect x={-112} y={-206} width={224} height={160} rx={14} fill="#1A2A3A" stroke={INK} strokeWidth={4} />
    <rect x={-104} y={-198} width={208} height={144} rx={10} fill={glow} opacity={0.25} />
    <g transform="translate(0 -126)">{children}</g>
    <rect x={-60} y={-10} width={120} height={20} fill="#D8D0B8" stroke={INK} strokeWidth={4} />
    <rect x={-170} y={10} width={340} height={40} rx={8} fill="#E8E0C8" stroke={INK} strokeWidth={5} />
    <circle cx={110} cy={30} r={7} fill={C.green} />
  </g>
)
// # a stock ticker board (rows of names with green/red arrows)
export const Ticker: React.FC<{ x: number; y: number; w: number; red: number; f: number; rows?: string[] }> = ({ x, y, w, red, f, rows = ['NET.COM', 'WEBVAN', 'SURF.COM', 'E-SHOP', 'CLICKS', 'DOTMAIL'] }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={0} width={w} height={rows.length * 52 + 30} rx={12} fill="#0E1426" stroke={INK} strokeWidth={6} />
    {rows.map((r, k) => { const isRed = rr(k + 2) < red; return <g key={r} transform={`translate(0 ${40 + k * 52})`}><text x={-w / 2 + 30} y={10} style={BB(40)} fill="#CFE6FF">{r}</text><text x={w / 2 - 30} y={10} textAnchor="end" style={BB(40)} fill={isRed ? '#FF6A5A' : '#5AE08A'}>{isRed ? '▼' : '▲'} {(isRed ? -1 : 1) * Math.round(10 + rr(k + Math.floor(f / 20)) * 80)}%</text></g> })}
  </g>
)

// ------------------------------------------------------------ bub-hook (s1–s4)
const KH = {
  s1: 's1', heard: 's1:heard', say: 's1:say', ai: 's1:ai', bubble: 's1:bubble',
  s2: 's2', savings: 's2:savings', popped: 's2:popped',
  s3: 's3', strange: 's3:strange', people: 's3:people', internet: 's3:internet', nineties: 's3:nineties', right: 's3:right', twice: 's3:twice',
  s4: 's4', internet4: 's4:internet', change: 's4:change', world: 's4:world', stocks: 's4:stocks', crash: 's4:crash',
}
const Hook: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KH)
  const shot = cut(f, [[0, 'square'], [q.s2 - 4, 'jar'], [q.s3 - 4, 'shop'], [q.s4 - 4, 'board']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'square' && (() => {
        // # a busy city square; people point up at a giant shimmering AI bubble floating over the rooftops
        const rise = on(f, q.ai, 24)
        const cam = camAt(f, [[0, 960, 620, 1.12], [q.ai, 960, 480, 1.0]], 30)
        return <WShot cam={cam}>
          <Grad id="bh-sky" top="#7AB8F0" bottom="#FFE4C8" />
          {Array.from({ length: 16 }, (_, k) => <g key={k}><rect x={k * 125 - 20} y={380 + rr(k) * 200} width={115} height={700} fill={['#D8C0E0', '#C0D0F0', '#F0D0C0', '#C8E0D0'][k % 4]} stroke={INK} strokeOpacity={0.35} strokeWidth={3} />{Array.from({ length: 8 }, (_, j) => <rect key={j} x={k * 125} y={410 + rr(k) * 200 + j * 60} width={22} height={30} fill="#FFF6D0" opacity={0.6} />)}</g>)}
          <SoapBubble id="hk1" x={960} y={lerp(560, 330, rise)} r={lerp(120, 260, rise)} f={f} label="AI" lsize={lerp(60, 150, rise)} o={on(f, q.s1 + 10, 14)} />
          {[[400, 280, 50], [1500, 240, 70], [1680, 420, 40], [250, 470, 34]].map(([x, y, r], k) => <SoapBubble key={k} id={`hk${k + 2}`} x={x + Math.sin((f + k * 30) / 40) * 20} y={y - (f % 300) * 0.2} r={r} f={f} o={on(f, q.bubble, 10)} />)}
          <rect x={0} y={FL - 40} width={W} height={H - FL + 40} fill="#D8CFC0" />
          {[300, 1620].map((x) => <g key={x}><rect x={x - 6} y={FL - 280} width={12} height={240} fill={INK} /><circle cx={x} cy={FL - 290} r={20} fill="#FFF0A0" stroke={INK} strokeWidth={4} /></g>)}
          {/* a crowd: a TV reporter, people pointing up, phones out */}
          {[['nwA', 220, 'talk'], ['ubFriendA', 520, 'pointUp'], ['plMum', 760, 'phone'], ['ikFriend', 1180, 'pointUp'], ['plDad', 1420, 'shock'], ['rtStudent', 1700, 'phone']].map(([who, x, p], k) =>
            <Cast key={k} who={who as string} pose={act(f, [[q.s1, 'idle', 'neutral'], [q.say + k * 3, p as string, k % 2 ? 'shocked' : 'thinking']])} at={P(x as number, FL + 80 + (k % 2) * 20, 0.74)} f={f} flip={(x as number) > 960} seed={k + 1} />)}
          <g transform="translate(220 640)" opacity={on(f, q.heard, 8)}><rect x={-14} y={0} width={28} height={70} rx={8} fill="#3A3E4C" stroke={INK} strokeWidth={3} /><circle cx={0} cy={-10} r={22} fill="#3A3E4C" stroke={INK} strokeWidth={3} /></g>
        </WShot>
      })()}
      {shot === 'jar' && (() => {
        // # your kitchen table: your savings jar sits under a thin bubble; you lean in — "if it popped"
        const pp = on(f, q.popped, 10)
        return <g>
          <rect width={W} height={H} fill="#FFF1DE" />
          {Array.from({ length: 20 }, (_, k) => <path key={k} d={`M${k * 100} 0 V${H}`} stroke="#FBE4C6" strokeWidth={30} />)}
          <Window id="hj-w" x={1300} y={140} w={460} h={360} />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8A07A" />
          <rect x={460} y={700} width={1000} height={40} rx={10} fill={C.wood} stroke={INK} strokeWidth={6} />
          <rect x={520} y={740} width={30} height={220} fill={C.wood2} /><rect x={1370} y={740} width={30} height={220} fill={C.wood2} />
          <Jar x={960} y={700} s={1.6} n={14} label="SAVINGS" />
          <SoapBubble id="hj" x={960} y={540} r={240} f={f} burst={pp} />
          {/* bank statement + coffee */}
          <g transform="translate(640 690) rotate(-6)"><rect x={-90} y={-60} width={180} height={60} fill={C.paper} stroke={INK} strokeWidth={4} />{[0, 1, 2].map((k) => <path key={k} d={`M-70 ${-44 + k * 14} H${40 - k * 20}`} stroke={C.grey} strokeWidth={5} />)}</g>
          <g transform="translate(1300 700)"><rect x={-34} y={-60} width={68} height={60} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><path d="M34 -46 q24 0 24 18 q0 18 -24 18" fill="none" stroke={INK} strokeWidth={5} /></g>
          <Cast who="hero" pose={act(f, [[q.s2, 'think', 'thinking'], [q.savings, 'point', 'worried'], [q.popped, 'shock', 'shocked']])} at={P(1640, FL + 80, 0.9)} f={f} flip />
        </g>
      })()}
      {shot === 'shop' && (() => {
        // # 1999: a computer shop full of beige CRTs, a crowd cheering at a big "INTERNET" banner; a TV says "IT'S A BUBBLE!"
        return <g>
          <Grad id="hs-bg" top="#3A2A6A" bottom="#7A4AA8" />
          {Array.from({ length: 30 }, (_, k) => <circle key={k} cx={rr(k) * W} cy={rr(k + 4) * 400} r={3} fill="#FFFFFF" opacity={0.5} />)}
          <rect x={120} y={140} width={1680} height={120} rx={14} fill="#1A1440" stroke="#6AE0FF" strokeWidth={6} />
          <text x={960} y={230} textAnchor="middle" style={BB(96, 10)} fill="#6AE0FF" opacity={on(f, q.internet, 8)}>THE INTERNET</text>
          <Calendar x={1700} y={420} top="YEAR" big={f < q.nineties ? '1998' : '1999'} c={C.lilac} s={0.9} />
          <rect x={0} y={FL - 220} width={W} height={20} fill="#2A2050" />
          {[300, 620, 940, 1260].map((x, k) => <Crt key={x} x={x} y={FL - 240} s={0.9}><text x={0} y={12} textAnchor="middle" style={BB(34)} fill="#6AE0FF">{['www.', '.COM', 'E-MAIL', 'SHOP'][k]}</text></Crt>)}
          <rect x={0} y={FL - 200} width={W} height={H - FL + 200} fill="#5A3A8A" />
          {/* a TV on a bracket: "IT'S A BUBBLE!" */}
          <g transform="translate(1560 560)" opacity={on(f, q.people, 8)}><rect x={-140} y={-90} width={280} height={180} rx={12} fill="#222" stroke={INK} strokeWidth={6} /><rect x={-124} y={-74} width={248} height={148} fill="#FF6A5A" /><text x={0} y={16} textAnchor="middle" style={BB(44)} fill="#FFFFFF">"IT'S A BUBBLE!"</text></g>
          {/* green ticks "right … twice" */}
          {[0, 1].map((k) => <g key={k} transform={`translate(${1500 + k * 130} 820) scale(${pop(f, k ? q.twice : q.right)})`}><circle r={46} fill={C.green} stroke={INK} strokeWidth={5} /><path d="M-20 0 L-4 18 L24 -18" stroke="#FFFFFF" strokeWidth={10} fill="none" strokeLinecap="round" /></g>)}
          {[['ubFriendB', 260], ['emA', 520], ['rtStudent', 800], ['coder', 1080]].map(([who, x], k) => <Cast key={k} who={who as string} pose={act(f, [[q.s3, 'type', 'smiling'], [q.internet + k * 4, k % 2 ? 'celebrate' : 'fistPump', 'smiling']])} at={P(x as number, FL + 90, 0.78)} f={f} seed={k + 3} />)}
        </g>
      })()}
      {shot === 'board' && (() => {
        // # the internet really changed the world (a globe ringed by cables lights up) … and the stocks really crashed
        const crash = on(f, q.stocks, 20)
        return <g>
          <rect width={W} height={H} fill="#1A1E36" />
          <g transform="translate(520 520)">
            <circle r={260} fill="#2E6AC8" stroke={INK} strokeWidth={8} />
            <path d="M-180 -120 q60 -40 120 0 q40 60 -30 110 q-70 20 -90 -110 Z M60 -60 q90 -40 140 40 q-20 100 -120 80 Z" fill="#5AC878" stroke={INK} strokeWidth={5} />
            {Array.from({ length: 9 }, (_, k) => { const a = (k / 9) * Math.PI * 2 + f / 60; return <g key={k} opacity={on(f, q.change + k * 2, 8)}><path d={`M0 0 L${Math.cos(a) * 340} ${Math.sin(a) * 340}`} stroke="#6AE0FF" strokeWidth={4} /><circle cx={Math.cos(a) * 340} cy={Math.sin(a) * 340} r={16} fill="#FFF0A0" stroke={INK} strokeWidth={3} /></g> })}
          </g>
          <Ticker x={1380} y={200} w={720} red={crash} f={f} />
          <SoapBubble id="hb" x={1380} y={200} r={160} f={f} burst={on(f, q.crash, 10)} label="1999" lsize={80} />
          <Cast who="trA" pose={act(f, [[q.s4, 'idle', 'smiling'], [q.stocks, 'shock', 'shocked'], [q.crash, 'despair', 'worried']])} at={P(1700, 1060, 0.76)} f={f} flip seed={2} />
        </g>
      })()}
      <WGrade id="bh" tint="#FFB86B" tintO={0.05} vig={0.36} />
      <Flash f={f} at={q.s2 - 4} /><Flash f={f} at={q.s3 - 4} /><Flash f={f} at={q.s4 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ bub-cisco (s5–s11)
const KC = {
  s5: 's5', march: 's5:march', valuable: 's5:valuable', company: 's5:company', bank: 's5:bank', oil: 's5:oil', giant: 's5:giant',
  s6: 's6', cisco: 's6:cisco', made: 's6:made', boxes: 's6:boxes', move: 's6:move', traffic: 's6:traffic', place: 's6:place', place2: 's6:place#2',
  s7: 's7', price: 's7:price', buyers: 's7:buyers', two: 's7:two', eight: 's7:eight', every: 's7:every', dollar: 's7:dollar', profit: 's7:profit', year: 's7:year',
  s8: 's8', bubble: 's8:bubble', burst: 's8:burst', took: 's8:took', twentyfive: 's8:twentyfive', years: 's8:years', level: 's8:level',
  s9: 's9', thinking: 's9:thinking', ai: 's9:ai', same: 's9:same', again: 's9:again',
  s10: 's10', stocks: 's10:stocks', answer: 's10:answer', yourself: 's10:yourself', okay: 's10:okay',
  s11: 's11', today: 's11:today', step: 's11:step', bubble11: 's11:bubble', dotcom: 's11:dotcom', grew: 's11:grew', popped: 's11:popped', survived: 's11:survived', twoquestion: 's11:twoquestion', test: 's11:test', ai11: 's11:ai',
}
const Cisco: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KC)
  const shot = cut(f, [[0, 'podium'], [q.s6 + 10, 'routers'], [q.s7 - 4, 'scale'], [q.s8 - 4, 'burst'], [q.s9 - 4, 'look'], [q.s11 - 4, 'path']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'podium' && (() => {
        // # a gala stage, March 2000: "MOST VALUABLE COMPANY ON EARTH" — the bank and the oil giant step aside, a blue box climbs to #1
        const climb = on(f, q.s6, 20)
        return <g>
          <Grad id="cp-bg" top="#2A1E5A" bottom="#6A3A9A" />
          {Array.from({ length: 7 }, (_, k) => <path key={k} d={`M${200 + k * 260} 0 L${120 + k * 260} 700 H${280 + k * 260} Z`} fill="#FFF4C8" opacity={0.06} />)}
          <Calendar x={1720} y={220} top="MARCH" big="2000" c={C.red} s={0.9} />
          <Board x={960} y={140} w={760} h={90} c="#1A1440" o={on(f, q.valuable, 8)}><text x={0} y={30} textAnchor="middle" style={BB(56, 3)} fill={C.gold}>MOST VALUABLE COMPANY</text></Board>
          {/* podium */}
          <rect x={760} y={560} width={400} height={400} fill={C.gold} stroke={INK} strokeWidth={6} /><text x={960} y={760} textAnchor="middle" style={BB(160)} fill={INK}>1</text>
          <rect x={360} y={700} width={400} height={260} fill="#C8CCD8" stroke={INK} strokeWidth={6} /><rect x={1160} y={760} width={400} height={200} fill="#D8A878" stroke={INK} strokeWidth={6} />
          {/* bank building + oil derrick, shuffling off the top step */}
          <g transform={`translate(${lerp(960, 560, on(f, q.bank, 16))} ${lerp(560, 700, on(f, q.bank, 16))})`}><path d="M-110 0 V-150 H110 V0 Z" fill="#E8E4D8" stroke={INK} strokeWidth={5} /><path d="M-130 -150 L0 -220 L130 -150 Z" fill="#C8C0B0" stroke={INK} strokeWidth={5} />{[-70, -25, 25, 70].map((x) => <rect key={x} x={x - 10} y={-140} width={20} height={130} fill="#FFFFFF" stroke={INK} strokeWidth={3} />)}<text x={0} y={-166} textAnchor="middle" style={BB(30)} fill={INK}>BANK</text></g>
          <g transform={`translate(1360 ${760 - 0})`} opacity={on(f, q.oil, 8)}><path d="M-60 0 L0 -260 L60 0 M-40 -80 H40 M-24 -160 H24" stroke={INK} strokeWidth={8} fill="none" /><rect x={-80} y={-20} width={160} height={20} fill="#3A3A3A" /><text x={0} y={-276} textAnchor="middle" style={BB(30)} fill="#FFFFFF">OIL GIANT</text></g>
          <g transform={`translate(960 ${lerp(1200, 560, climb)})`}><rect x={-140} y={-140} width={280} height={140} rx={12} fill={C.blue} stroke={INK} strokeWidth={6} />{[0, 1, 2, 3, 4, 5].map((k) => <circle key={k} cx={-100 + k * 40} cy={-40} r={8} fill={k % 2 ? '#5AE08A' : '#FFD25A'} />)}<text x={0} y={-80} textAnchor="middle" style={BB(56, 4)} fill="#FFFFFF">CISCO</text></g>
          {climb > 0.9 && <Burst f={f} at={q.s6 + 4} x={960} y={360} r={220} n={10} />}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => <Mini key={k} x={140 + k * 230} y={1060} s={2.6} c={MINI_C[k]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} bob={-Math.abs(Math.sin(f / 7 + k)) * 6 * on(f, q.s6, 10)} />)}
        </g>
      })()}
      {shot === 'routers' && (() => {
        // # a server room: rows of blue boxes; glowing packets (email, photo, shop) hop box to box place to place
        return <g>
          <rect width={W} height={H} fill="#0E1830" />
          {Array.from({ length: 5 }, (_, k) => <g key={k} transform={`translate(${200 + k * 380} 160)`}><rect x={-140} y={0} width={280} height={760} rx={10} fill="#1E2A4A" stroke="#3A5A9A" strokeWidth={5} />{Array.from({ length: 9 }, (_, j) => <g key={j}><rect x={-120} y={20 + j * 80} width={240} height={60} rx={6} fill={C.blue} stroke={INK} strokeWidth={3} />{[0, 1, 2, 3].map((l) => <circle key={l} cx={-90 + l * 26} cy={50 + j * 80} r={6} fill={(Math.floor(f / 6) + j + l + k) % 3 ? '#5AE08A' : '#FFD25A'} />)}</g>)}</g>)}
          {Array.from({ length: 10 }, (_, k) => { const t = ((f - q.boxes) / 50 + k / 10) % 1; const seg = Math.floor(t * 4), u = t * 4 - seg; const x = lerp(200 + seg * 380, 580 + seg * 380, u), y = 260 + (k % 5) * 140 - Math.sin(u * Math.PI) * 80; return f > q.boxes && <g key={k} transform={`translate(${x} ${y})`}><rect x={-30} y={-20} width={60} height={40} rx={8} fill={['#FFD25A', '#FF9AB8', '#7FE0C4'][k % 3]} stroke={INK} strokeWidth={3} /><text y={8} textAnchor="middle" style={BB(20)} fill={INK}>{['@', 'IMG', '$'][k % 3]}</text></g> })}
          <Board x={960} y={1010} w={760} h={70} c={C.paper} o={on(f, q.traffic, 8)}><text x={0} y={24} textAnchor="middle" style={BB(48)} fill={INK}>BOXES THAT MOVE INTERNET TRAFFIC</text></Board>
          <Cast who="ikLabA" pose={act(f, [[q.s6, 'type', 'neutral'], [q.move, 'point', 'smiling']])} at={P(1800, 1060, 0.7)} f={f} flip seed={2} />
        </g>
      })()}
      {shot === 'scale' && (() => {
        // # a giant brass scale: $208 of price stacked on one pan, a single $1 of yearly profit on the other
        const n = Math.round(lerp(0, 208, span(f, q.two, q.dollar)))
        const tilt = lerp(0, -10, on(f, q.eight, 16))
        return <g>
          <Grad id="cs-bg" top="#FFE8C8" bottom="#FFF8EC" />
          {Array.from({ length: 12 }, (_, k) => <rect key={k} x={k * 170} y={0} width={80} height={H} fill="#FFE0B8" opacity={0.6} />)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#D8B888" />
          <g transform="translate(960 900)">
            <rect x={-30} y={-560} width={60} height={560} fill={C.gold2} stroke={INK} strokeWidth={6} /><rect x={-160} y={-20} width={320} height={40} rx={10} fill={C.gold2} stroke={INK} strokeWidth={6} />
            <g transform={`rotate(${tilt} 0 -560)`}>
              <rect x={-560} y={-580} width={1120} height={30} rx={10} fill={C.gold} stroke={INK} strokeWidth={6} />
              {/* left pan: price ($208 of bills) */}
              <g transform="translate(-480 -560)"><path d="M0 0 L-140 260 M0 0 L140 260" stroke={INK} strokeWidth={4} /><path d="M-170 260 H170 Q150 310 0 310 Q-150 310 -170 260 Z" fill={C.gold} stroke={INK} strokeWidth={5} />
                {Array.from({ length: Math.min(40, Math.ceil(n / 5.2)) }, (_, k) => <Bill key={k} x={-110 + (k % 5) * 55} y={240 - Math.floor(k / 5) * 26} s={0.55} />)}
                <PriceTag x={0} y={-60} text={`$${n} PRICE`} s={0.8} o={on(f, q.two, 6)} /></g>
              {/* right pan: one dollar of profit */}
              <g transform="translate(480 -560)"><path d="M0 0 L-140 260 M0 0 L140 260" stroke={INK} strokeWidth={4} /><path d="M-170 260 H170 Q150 310 0 310 Q-150 310 -170 260 Z" fill={C.gold} stroke={INK} strokeWidth={5} />
                <Coin x={0} y={230} s={1.6} o={on(f, q.dollar, 8)} /><PriceTag x={0} y={-60} text="$1 PROFIT / YR" c={C.mint} s={0.8} o={on(f, q.profit, 6)} /></g>
            </g>
          </g>
          <Cast who="trB" pose={act(f, [[q.s7, 'idle', 'neutral'], [q.buyers, 'offer', 'smiling'], [q.eight, 'shock', 'shocked'], [q.year, 'scratchHead', 'thinking']])} at={P(220, FL + 80, 0.84)} f={f} seed={4} />
        </g>
      })()}
      {shot === 'burst' && (() => {
        // # the bubble around the CISCO box bursts; the price chart drops; a calendar rattles 2000 → 2025 before it gets back
        const yrs = Math.round(lerp(2000, 2025, span(f, q.took, q.level)))
        const drop = on(f, q.burst, 16)
        return <g>
          <rect width={W} height={H} fill="#EAF0FA" />
          {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M0 ${k * 90} H${W}`} stroke="#DCE4F2" strokeWidth={4} />)}
          {/* price line: up to the peak, then crash, then a long crawl back */}
          <path d={`M160 820 L520 ${lerp(820, 200, 1)} L${lerp(520, 700, drop)} ${lerp(200, 780, drop)} L${lerp(700, 1700, span(f, q.took, q.level))} ${lerp(780, 210, span(f, q.took, q.level))}`} fill="none" stroke={C.blue} strokeWidth={12} strokeLinejoin="round" />
          <path d="M520 200 H1760" stroke={C.red} strokeWidth={4} strokeDasharray="16 12" />
          <SoapBubble id="cb" x={520} y={200} r={130} f={f} burst={drop} label="CISCO" lsize={44} />
          <Calendar x={1600} y={520} top="YEAR" big={`${yrs}`} c={C.blue} s={1.2} />
          <Board x={1200} y={900} w={460} h={80} c={C.paper} o={on(f, q.twentyfive, 8)}><text x={0} y={28} textAnchor="middle" style={BB(60)} fill={C.red}>25+ YEARS TO GET BACK</text></Board>
          <Cast who="trB" pose={act(f, [[q.s8, 'shock', 'shocked'], [q.took, 'despair', 'worried'], [q.years, 'slump', 'worried']])} at={P(220, 1040, 0.8)} f={f} seed={4} />
        </g>
      })()}
      {shot === 'look' && (() => {
        // # you at a window today, phone full of AI headlines; outside a new bubble swells over the skyline
        const g = on(f, q.ai, 20)
        return <g>
          <Grad id="cl-sky" top="#5A8AD8" bottom="#FFD8B8" />
          {Array.from({ length: 16 }, (_, k) => <rect key={k} x={k * 125} y={500 + rr(k + 3) * 220} width={110} height={600} fill={['#A8B8E0', '#C8B0D8', '#B0D0E0'][k % 3]} stroke={INK} strokeOpacity={0.3} strokeWidth={3} />)}
          <SoapBubble id="cl" x={1100} y={380} r={lerp(80, 230, g)} f={f} label="AI" lsize={lerp(40, 120, g)} />
          {/* window frame (we are inside) */}
          <path d={`M0 0 H${W} V${H} H0 Z M200 80 V900 H1820 V80 Z`} fill="#F4E4D0" fillRule="evenodd" stroke={INK} strokeWidth={6} />
          <rect x={990} y={80} width={20} height={820} fill="#F4E4D0" stroke={INK} strokeWidth={4} />
          <rect x={160} y={900} width={1700} height={40} fill={C.wood} stroke={INK} strokeWidth={5} />
          <Cast who="hero" pose={act(f, [[q.s9, 'phone', 'thinking'], [q.ai, 'lookFar', 'thinking'], [q.s10, 'think', 'thinking'], [q.answer, 'point', 'smiling'], [q.okay, 'thumbsUp', 'smiling']])} at={P(560, 1080, 0.95)} f={f} />
          <g transform="translate(820 560)" opacity={on(f, q.stocks, 8) * (1 - on(f, q.answer, 8))}><circle r={60} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><text y={20} textAnchor="middle" style={BB(60)} fill={C.red}>?</text></g>
        </g>
      })()}
      {shot === 'path' && (() => {
        // # today's route: stepping stones across a park — WHAT A BUBBLE IS → HOW IT GREW → HOW IT POPPED → WHO SURVIVED → 2-QUESTION TEST
        const stops = [['BUBBLE?', q.bubble11], ['GREW', q.grew], ['POPPED', q.popped], ['SURVIVED', q.survived], ['2-Q TEST', q.twoquestion]] as [string, number][]
        const k = stops.filter(([, at]) => f >= at).length
        return <g>
          <Grad id="cpa-sky" top="#86CCFF" bottom="#EAF8FF" />
          <path d={`M0 640 Q960 560 ${W} 640 V${H} H0 Z`} fill="#8ED27A" />
          {Array.from({ length: 9 }, (_, i) => <g key={i}><rect x={80 + i * 220} y={520} width={20} height={140} fill="#8A5A3A" /><circle cx={90 + i * 220} cy={500} r={70} fill={i % 2 ? '#4CB86A' : '#3EA25A'} stroke={INK} strokeWidth={4} /></g>)}
          <path d="M120 960 Q600 820 960 880 T1840 760" fill="none" stroke="#E8D8B0" strokeWidth={90} strokeLinecap="round" />
          {stops.map(([t, at], i) => { const x = 260 + i * 360, y = 920 - i * 40; return <g key={t} transform={`translate(${x} ${y})`}><ellipse rx={110} ry={34} fill={f >= at ? C.gold : '#D8CCB0'} stroke={INK} strokeWidth={5} /><g transform={`translate(0 -150) scale(${pop(f, at)})`}><rect x={-120} y={-40} width={240} height={80} rx={12} fill={C.paper} stroke={INK} strokeWidth={5} /><text y={16} textAnchor="middle" style={BB(46)} fill={INK}>{t}</text></g></g> })}
          <SoapBubble id="pa" x={1700} y={300} r={110} f={f} label="AI" lsize={60} o={on(f, q.ai11, 8)} />
          <Cast who="hero" pose={act(f, [[q.s11, 'walkA', 'smiling', 'walkB', 10], [q.test, 'pointUp', 'smiling']])} at={P(260 + Math.max(0, k - 1) * 360 + 360 * on(f, stops[Math.min(4, k)]?.[1] ?? 0, 20) * 0, 900 - Math.max(0, k - 1) * 40, 0.72)} f={f} />
        </g>
      })()}
      <WGrade id="bc" tint="#FFB86B" tintO={0.05} vig={0.38} />
      <Flash f={f} at={q.s6 + 10} /><Flash f={f} at={q.s7 - 4} /><Flash f={f} at={q.s8 - 4} /><Flash f={f} at={q.s9 - 4} /><Flash f={f} at={q.s11 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ bub-bakery (s12–s17)
const KB = {
  s12: 's12', start: 's12:start', bakery: 's12:bakery',
  s13: 's13', small: 's13:small', street: 's13:street', fifty: 's13:fifty', profit: 's13:profit', flour: 's13:flour', staff: 's13:staff', rent: 's13:rent',
  s14: 's14', buy: 's14:buy', whole: 's14:whole', one: 's14:one', million: 's14:million',
  s15: 's15', fifty15: 's15:fifty', twenty: 's15:twenty', years: 's15:years', earn: 's15:earn', back: 's15:back',
  s16: 's16', number: 's16:number', price: 's16:price', divided: 's16:divided', profit16: 's16:profit', name: 's16:name', ratio: 's16:ratio',
  s17: 's17', twenty17: 's17:twenty', pay: 's17:pay', every: 's17:every', earns: 's17:earns', year: 's17:year',
}
const Bake: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KB)
  const shot = cut(f, [[0, 'street'], [q.s14 - 4, 'buy'], [q.s15 - 4, 'jars'], [q.s16 - 4, 'sign']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'street' && (() => {
        // # your street: the bakery with steam; $50K profit after flour, staff and rent leave by the back
        const cam = camAt(f, [[0, 1300, 520, 1.0], [q.bakery, 960, 540, 1.0], [q.fifty, 1060, 560, 1.12]], 30)
        const costs = [['FLOUR', q.flour], ['STAFF', q.staff], ['RENT', q.rent]] as [string, number][]
        return <WShot cam={cam} ww={2400}>
          <Grad id="bs-sky" top="#86CCFF" bottom="#FFF0D8" w={2400} />
          {Array.from({ length: 10 }, (_, k) => <rect key={k} x={k * 260 - 40} y={300 + rr(k) * 120} width={240} height={700} fill={['#F0D0C0', '#D8E0F0', '#E0F0D8'][k % 3]} stroke={INK} strokeOpacity={0.4} strokeWidth={4} />)}
          <Bakery x={960} y={FL} f={f} />
          <Plant x={620} y={FL} s={1.1} f={f} at={q.s12} /><Plant x={1300} y={FL} s={1.1} pot={C.blue} f={f} at={q.s12} />
          <rect x={0} y={FL} width={2400} height={H - FL} fill="#D8CFC0" />
          {/* the year's takings: a till of coins; costs float away; $50K left */}
          <g transform="translate(1600 640)"><rect x={-130} y={-90} width={260} height={180} rx={14} fill={C.paper} stroke={INK} strokeWidth={5} /><CoinStack x={-60} y={60} n={lerp(6, 10, on(f, q.fifty, 10))} /><CoinStack x={0} y={60} n={lerp(8, 4, on(f, q.rent, 10))} /><CoinStack x={60} y={60} n={lerp(9, 3, on(f, q.staff, 10))} />
            <text x={0} y={-50} textAnchor="middle" style={BB(46)} fill={C.green2} opacity={on(f, q.profit, 8)}>$50K PROFIT / YR</text></g>
          {costs.map(([t, at], k) => <g key={t} opacity={on(f, at, 8)} transform={`translate(${1860 + k * 70 + 120 * on(f, at, 30)} ${560 - k * 70 - 80 * on(f, at, 30)})`}><rect x={-70} y={-28} width={140} height={56} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><text y={12} textAnchor="middle" style={BB(34)} fill={C.red}>−{t}</text></g>)}
          <Cast who="stChef" pose={act(f, [[q.s12, 'waveA', 'smiling', 'waveB', 12], [q.fifty, 'present', 'smiling'], [q.flour, 'carry', 'neutral'], [q.rent, 'thumbsUp', 'smiling']])} at={P(1380, FL + 80, 0.84)} f={f} flip seed={2} />
          {[0, 1, 2].map((k) => <Cast key={k} who={['plMum', 'rtRetired', 'teen'][k]} pose={act(f, [[q.s12, 'walkA', 'smiling', 'walkB', 10], [q.small + k * 6, 'hold', 'smiling']])} at={P(lerp(200 + k * 160, 500 + k * 120, on(f, q.s13, 40)), FL + 90, 0.74)} f={f} seed={k + 4} />)}
        </WShot>
      })()}
      {shot === 'buy' && (() => {
        // # you shake the baker's hand; a $1M briefcase goes over, the door key comes back; SOLD sign on the window
        return <g>
          <Grad id="bb-sky" top="#86CCFF" bottom="#FFF0D8" />
          <Bakery x={1300} y={FL} f={f} s={1.05} />
          <g transform="translate(1180 520) rotate(-8)" opacity={on(f, q.whole, 8)}><rect x={-100} y={-40} width={200} height={80} rx={8} fill={C.red} stroke={INK} strokeWidth={5} /><text y={18} textAnchor="middle" style={BB(56)} fill="#FFFFFF">SOLD</text></g>
          <rect x={0} y={FL} width={W} height={H - FL} fill="#D8CFC0" />
          <g transform={`translate(${lerp(560, 760, on(f, q.million, 16))} 760)`} opacity={on(f, q.one - 6, 8)}><rect x={-90} y={-70} width={180} height={120} rx={12} fill="#3A2A20" stroke={INK} strokeWidth={5} /><rect x={-30} y={-90} width={60} height={24} rx={6} fill="none" stroke={INK} strokeWidth={6} /><text y={10} textAnchor="middle" style={BB(50)} fill={C.gold}>$1M</text></g>
          <g transform={`translate(${lerp(1000, 640, on(f, q.million + 10, 14))} 640)`} opacity={on(f, q.million + 6, 8)}><circle r={20} fill="none" stroke={C.gold2} strokeWidth={8} /><rect x={18} y={-5} width={60} height={10} fill={C.gold2} /><rect x={60} y={5} width={8} height={16} fill={C.gold2} /></g>
          <Cast who="hero" pose={act(f, [[q.s14, 'walkA', 'smiling', 'walkB', 10], [q.buy, 'handshake', 'smiling'], [q.million, 'offer', 'smiling']])} at={P(lerp(300, 520, on(f, q.s14, 30)), FL + 90, 0.9)} f={f} />
          <Cast who="stChef" pose={act(f, [[q.s14, 'idle', 'smiling'], [q.buy, 'handshake', 'smiling'], [q.million, 'receive', 'smiling']])} at={P(1000, FL + 90, 0.9)} f={f} flip seed={2} />
        </g>
      })()}
      {shot === 'jars' && (() => {
        // # 20 jars, one per year of $50K profit, fill one by one along a shelf until your $1M is back
        const n = Math.round(lerp(0, 20, span(f, q.twenty, q.back + 10)))
        return <g>
          <rect width={W} height={H} fill="#FFF1DE" />
          {Array.from({ length: 20 }, (_, k) => <path key={k} d={`M${k * 100} 0 V${H}`} stroke="#FBE4C6" strokeWidth={30} />)}
          {[0, 1].map((r) => <rect key={r} x={120} y={460 + r * 300} width={1680} height={20} fill={C.wood} stroke={INK} strokeWidth={4} />)}
          {Array.from({ length: 20 }, (_, k) => <g key={k}><Jar x={190 + (k % 10) * 170} y={460 + Math.floor(k / 10) * 300} s={0.85} n={k < n ? 12 : 0} />
            <text x={190 + (k % 10) * 170} y={500 + Math.floor(k / 10) * 300} textAnchor="middle" style={BB(28)} fill={k < n ? C.green2 : C.grey}>YR {k + 1}</text></g>)}
          <Board x={960} y={150} w={620} h={120} c="#1E2230" o={on(f, q.twenty, 8)}><text x={0} y={-10} textAnchor="middle" style={BB(40)} fill="#9AEAD4">$50K A YEAR × 20 YEARS</text><text x={0} y={44} textAnchor="middle" style={BB(56)} fill={C.gold}>= YOUR $1M BACK</text></Board>
          <Cast who="hero" pose={act(f, [[q.s15, 'countA', 'thinking', 'countB', 10], [q.back, 'thumbsUp', 'smiling']])} at={P(1780, 1060, 0.72)} f={f} flip />
        </g>
      })()}
      {shot === 'sign' && (() => {
        // # the baker hangs a chalkboard: PRICE ÷ ONE YEAR'S PROFIT = P/E; you pay $20 for every $1 it earns
        const div = on(f, q.divided, 10)
        return <g>
          <rect width={W} height={H} fill="#FFE8D4" />
          {Array.from({ length: 10 }, (_, k) => <rect key={k} x={k * 200} y={0} width={100} height={H} fill="#FFDCC0" opacity={0.5} />)}
          <g transform="translate(860 420)">
            <rect x={-500} y={-290} width={1000} height={580} rx={18} fill="#2E3A34" stroke={C.wood} strokeWidth={22} />
            <text x={-300} y={-110} textAnchor="middle" style={BB(80)} fill="#FFFFFF" opacity={on(f, q.price, 8)}>$1M</text>
            <text x={-300} y={-40} textAnchor="middle" style={BB(36)} fill="#CFE6D8" opacity={on(f, q.price, 8)}>PRICE</text>
            <text x={-60} y={-80} textAnchor="middle" style={BB(100)} fill={C.sun} opacity={div}>÷</text>
            <text x={200} y={-110} textAnchor="middle" style={BB(80)} fill="#FFFFFF" opacity={on(f, q.profit16, 8)}>$50K</text>
            <text x={200} y={-40} textAnchor="middle" style={BB(36)} fill="#CFE6D8" opacity={on(f, q.profit16, 8)}>ONE YEAR'S PROFIT</text>
            <text x={0} y={110} textAnchor="middle" style={BB(110)} fill={C.mint} opacity={on(f, q.s17, 8)}>= 20</text>
            <text x={0} y={210} textAnchor="middle" style={BB(56, 3)} fill="#FFFFFF" opacity={on(f, q.ratio, 8)}>PRICE-TO-EARNINGS</text>
          </g>
          {/* $20 of bills for $1 coin */}
          <g transform="translate(1580 760)" opacity={on(f, q.pay, 8)}>{Array.from({ length: Math.round(lerp(0, 20, span(f, q.pay, q.every + 10))) }, (_, k) => <Bill key={k} x={-80 + (k % 4) * 40} y={-Math.floor(k / 4) * 22} s={0.5} />)}<text x={-20} y={80} textAnchor="middle" style={BB(44)} fill={INK}>$20</text></g>
          <g transform="translate(1800 760)" opacity={on(f, q.earns, 8)}><Coin x={0} y={-20} s={1.3} /><text y={80} textAnchor="middle" style={BB(44)} fill={C.green2}>$1 / YR</text></g>
          <Cast who="stChef" pose={act(f, [[q.s16, 'holdUp', 'smiling'], [q.name, 'present', 'smiling'], [q.s17, 'point', 'smiling']])} at={P(200, 1040, 0.84)} f={f} seed={2} />
        </g>
      })()}
      <WGrade id="bk" tint="#FFB86B" tintO={0.06} vig={0.34} />
      <Flash f={f} at={q.s14 - 4} /><Flash f={f} at={q.s15 - 4} /><Flash f={f} at={q.s16 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ bub-chain (s18–s25)
const KN = {
  s18: 's18', whole: 's18:whole', street: 's18:street', excited: 's18:excited', bakeries: 's18:bakeries',
  s19: 's19', someone: 's19:someone', two: 's19:two', million: 's19:million', five: 's19:five', ten: 's19:ten',
  s20: 's20', still: 's20:still', fifty: 's20:fifty', nothing: 's20:nothing', bread: 's20:bread', changed: 's20:changed',
  s21: 's21', ten21: 's21:ten', buyer: 's21:buyer', two21: 's21:two', hundred: 's21:hundred', years: 's21:years', back: 's21:back',
  s22: 's22', why: 's22:why', pay: 's22:pay', because: 's22:because', wait: 's22:wait', hundred22: 's22:hundred',
  s23: 's23', plan: 's23:plan', sell: 's23:sell', next: 's23:next', more: 's23:more',
  s24: 's24', notice: 's24:notice', chain: 's24:chain', every: 's24:every', money: 's24:money', except: 's24:except', last: 's24:last',
  s25: 's25', bubble: 's25:bubble', safe: 's25:safe', grows: 's25:grows', everyone: 's25:everyone', bought: 's25:bought', winning: 's25:winning',
}
const Chain: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KN)
  const shot = cut(f, [[0, 'queue'], [q.s20 - 4, 'same'], [q.s21 - 4, 'jars'], [q.s22 - 4, 'relay'], [q.s25 - 4, 'party']] as [number, string][])
  const FL = 940
  const offer = f < q.five ? '$2M' : f < q.ten ? '$5M' : '$10M'
  return (
    <g>
      {shot === 'queue' && (() => {
        // # the street goes bakery-mad: a queue with placards; offers jump $2M → $5M → $10M; a bubble swells over the shop
        const bub = f < q.two ? 0.3 : f < q.five ? 0.5 : f < q.ten ? 0.75 : 1
        return <g>
          <Grad id="nq-sky" top="#86CCFF" bottom="#FFF0D8" />
          <Bakery x={600} y={FL} f={f} />
          <SoapBubble id="nq" x={600} y={lerp(560, 380, bub)} r={lerp(300, 420, bub)} f={f} o={on(f, q.excited, 12)} label={offer} lsize={lerp(80, 130, bub)} />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#D8CFC0" />
          {[['plBiz', 1000, q.someone], ['blInvA', 1240, q.five], ['investorF', 1480, q.ten], ['brdA', 1720, q.ten + 6]].map(([who, x, at], k) =>
            <g key={k}><Cast who={who as string} pose={act(f, [[q.s18, 'walkA', 'smiling', 'walkB', 10], [at as number, 'holdUp', 'smiling']])} at={P(x as number, FL + 90, 0.8)} f={f} flip seed={k + 2} />
              <g transform={`translate(${(x as number) - 10} ${FL - 520}) scale(${pop(f, at as number)})`}><rect x={-80} y={-46} width={160} height={92} rx={10} fill={C.paper} stroke={INK} strokeWidth={5} /><text y={22} textAnchor="middle" style={BB(60)} fill={C.green2}>{['$2M', '$5M', '$10M', '$12M'][k]}</text></g></g>)}
          <Cast who="hero" pose={act(f, [[q.s19, 'shock', 'shocked'], [q.five, 'celebrate', 'smiling'], [q.ten, 'shock', 'shocked']])} at={P(260, FL + 90, 0.84)} f={f} />
        </g>
      })()}
      {shot === 'same' && (() => {
        // # inside: same oven, same loaves, same till — $50K a year. A label maker reads "NOTHING CHANGED"
        return <g>
          <rect width={W} height={H} fill="#FFE8D0" />
          {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M${k * 170} 0 V${H}`} stroke="#FFDCC0" strokeWidth={40} />)}
          <rect x={200} y={260} width={520} height={480} rx={30} fill="#B85A3A" stroke={INK} strokeWidth={8} /><path d="M260 560 Q460 380 660 560 Z" fill="#2A1A14" /><path d={`M300 540 Q460 ${440 + 10 * Math.sin(f / 4)} 620 540`} fill="#FF9A3A" opacity={0.8} />
          {[0, 1, 2].map((r) => <g key={r}><rect x={860} y={300 + r * 150} width={700} height={14} fill={C.wood2} />{Array.from({ length: 7 }, (_, k) => <ellipse key={k} cx={910 + k * 100} cy={286 + r * 150} rx={40} ry={22} fill="#E8A65A" stroke={INK} strokeWidth={3} />)}</g>)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8A07A" />
          <g transform="translate(1680 700)"><rect x={-120} y={-80} width={240} height={160} rx={12} fill={C.mint} stroke={INK} strokeWidth={5} /><text y={-20} textAnchor="middle" style={BB(40)} fill={INK}>STILL</text><text y={44} textAnchor="middle" style={BB(60)} fill={C.green2}>$50K / YR</text></g>
          <Board x={1210} y={150} w={480} h={80} c={C.paper} o={on(f, q.nothing, 8)}><text x={0} y={28} textAnchor="middle" style={BB(60)} fill={INK}>SAME BREAD</text></Board>
          <Cast who="stChef" pose={act(f, [[q.s20, 'carry', 'neutral'], [q.bread, 'shrug', 'neutral'], [q.changed, 'present', 'neutral']])} at={P(800, FL + 90, 0.86)} f={f} seed={2} />
        </g>
      })()}
      {shot === 'jars' && (() => {
        // # $10M ÷ $50K: jars stretch down a road to the horizon — 200 years; a buyer squints at the end
        const n = Math.round(lerp(0, 200, span(f, q.two21, q.back)))
        return <g>
          <Grad id="nj-sky" top="#86CCFF" bottom="#FFF4E0" />
          <path d={`M860 520 L1060 520 L${W} ${H} H0 Z`} fill="#D8CFC0" />
          {Array.from({ length: Math.min(n, 80) }, (_, k) => { const t = k / 80; const s = lerp(1.1, 0.12, Math.pow(t, 0.6)); const y = lerp(1000, 530, Math.pow(t, 0.6)); return <g key={k}><Jar x={lerp(440, 900, Math.pow(t, 0.6))} y={y} s={s} n={10} /><Jar x={lerp(1480, 1020, Math.pow(t, 0.6))} y={y} s={s} n={10} /></g> })}
          <Board x={960} y={180} w={620} h={150} c="#1E2230" o={on(f, q.two21, 8)}><text x={0} y={-16} textAnchor="middle" style={BB(42)} fill="#9AEAD4">$10M ÷ $50K A YEAR</text><text x={0} y={54} textAnchor="middle" style={BB(80)} fill={C.gold}>{n} YEARS</text></Board>
          <Cast who="investorF" pose={act(f, [[q.s21, 'lookFar', 'thinking'], [q.hundred, 'shock', 'shocked'], [q.back, 'scratchHead', 'worried']])} at={P(1720, 1060, 0.86)} f={f} flip seed={4} />
        </g>
      })()}
      {shot === 'relay' && (() => {
        // # a relay along the street: the bakery deed passes hand to hand, each seller pockets a bag of coins — the last hand stays empty
        const pass = span(f, q.s23, q.last + 10)
        const holders = ['hero', 'plBiz', 'blInvA', 'investorF', 'brdA']
        const idx = Math.min(4, Math.floor(pass * 5))
        return <g>
          <Grad id="nr-sky" top="#86CCFF" bottom="#FFF0D8" />
          {Array.from({ length: 10 }, (_, k) => <rect key={k} x={k * 200} y={300 + rr(k) * 120} width={180} height={700} fill={['#F0D0C0', '#D8E0F0', '#E0F0D8'][k % 3]} stroke={INK} strokeOpacity={0.4} strokeWidth={4} />)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#D8CFC0" />
          {holders.map((who, k) => {
            const x = 220 + k * 370
            const sold = k < idx
            return <g key={who}>
              <Cast who={who} pose={act(f, [[q.s22, 'idle', 'neutral'], [q.why, k === 0 ? 'shrug' : 'idle', 'thinking'], [q.s23 + k * 10, k <= idx ? 'offer' : 'idle', 'smiling'], [q.money, sold ? 'celebrate' : k === idx ? 'hold' : 'idle', sold ? 'smiling' : 'neutral'], [q.last, sold ? 'thumbsUp' : k === 4 ? 'despair' : 'idle', sold ? 'smiling' : 'worried']])} at={P(x, FL + 90, 0.78)} f={f} flip={k > 0 && k % 2 === 1} seed={k + 1} />
              {sold && <g transform={`translate(${x + 60} ${FL - 40})`} opacity={on(f, q.s23 + k * 10 + 6, 8)}><path d="M-30 0 Q-40 -40 -14 -56 L-20 -70 H20 L14 -56 Q40 -40 30 0 Z" fill="#C8A86A" stroke={INK} strokeWidth={4} /><text y={-16} textAnchor="middle" style={BB(30)} fill={C.green2}>$</text></g>}
              <g transform={`translate(${x} ${FL - 520})`} opacity={on(f, q.s23 + k * 10, 6)}><rect x={-60} y={-30} width={120} height={60} rx={10} fill={sold ? C.green : k === 4 && f > q.last ? C.red : C.paper} stroke={INK} strokeWidth={4} /><text y={14} textAnchor="middle" style={BB(36)} fill={sold || (k === 4 && f > q.last) ? '#FFFFFF' : INK}>{['$1M', '$2M', '$5M', '$10M', '???'][k]}</text></g>
            </g>
          })}
          {/* the deed flying to the next hand */}
          <g transform={`translate(${220 + idx * 370 + 370 * ((pass * 5) % 1) * (idx < 4 ? 1 : 0)} ${FL - 360 - Math.sin(((pass * 5) % 1) * Math.PI) * 120})`}><rect x={-50} y={-34} width={100} height={68} rx={4} fill="#FFF6D0" stroke={INK} strokeWidth={4} /><text y={8} textAnchor="middle" style={BB(22)} fill={INK}>BAKERY</text></g>
          <Board x={960} y={110} w={700} h={80} c={C.navy} o={on(f, q.next, 8)}><text x={0} y={28} textAnchor="middle" style={BB(56)} fill={C.gold}>SELL TO THE NEXT BUYER</text></Board>
        </g>
      })()}
      {shot === 'party' && (() => {
        // # neighbours toasting on the bakery's patio under a growing bubble — everyone who bought is winning
        const g = span(f, q.s25, q.winning + 20)
        return <g>
          <Grad id="np-sky" top="#FFB88A" bottom="#FFEED8" />
          <Bakery x={960} y={FL - 40} f={f} s={0.9} />
          <SoapBubble id="np" x={960} y={lerp(560, 360, g)} r={lerp(360, 520, g)} f={f} />
          {Array.from({ length: 14 }, (_, k) => <path key={k} d={`M${100 + k * 130} 140 q65 30 130 0`} fill="none" stroke={MINI_C[k % 8]} strokeWidth={6} />)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B090" />
          {['plBiz', 'blInvA', 'investorF', 'brdA', 'plMum', 'ubFriendA'].map((who, k) => <Cast key={who} who={who} pose={act(f, [[q.s25, 'hold', 'smiling'], [q.everyone + k * 4, k % 2 ? 'celebrate' : 'fistPump', 'smiling']])} at={P(180 + k * 310, FL + 100, 0.76)} f={f} flip={k >= 3} seed={k + 2} />)}
          <Confetti f={f} at={q.winning} />
          <Board x={960} y={80} w={360} h={70} c={C.paper} o={on(f, q.safe, 8)}><text x={0} y={24} textAnchor="middle" style={BB(52)} fill={C.green2}>FEELS SAFE</text></Board>
        </g>
      })()}
      <WGrade id="bn" tint="#FFB86B" tintO={0.06} vig={0.34} />
      <Flash f={f} at={q.s20 - 4} /><Flash f={f} at={q.s21 - 4} /><Flash f={f} at={q.s22 - 4} /><Flash f={f} at={q.s25 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ bub-gap (s26–s31)
const KG = {
  s26: 's26', bubble: 's26:bubble', price: 's26:price', rising: 's26:rising', expect: 's26:expect', more: 's26:more', business: 's26:business', earning: 's26:earning',
  s27: 's27', works: 's27:works', day: 's27:day', next: 's27:next', buyer: 's27:buyer', show: 's27:show',
  s28: 's28', falls: 's28:falls', profits: 's28:profits', support: 's28:support', whoever: 's28:whoever', last: 's28:last', holding: 's28:holding', loss: 's28:loss',
  s29: 's29', notice: 's29:notice', fall: 's29:fall', profits29: 's29:profits', bad: 's29:bad', isn: "s29:isn't", bubble29: 's29:bubble',
  s30: 's30', gap: 's30:gap', racing: 's30:racing', ahead: 's30:ahead', profits30: 's30:profits', underneath: 's30:underneath',
  s31: 's31', bakery: 's31:bakery', mind: 's31:mind', dotcom: 's31:dotcom', exactly: 's31:exactly', steps: 's31:steps',
}
const Gap: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KG)
  const shot = cut(f, [[0, 'balloon'], [q.s29 - 4, 'notbubble'], [q.s30 - 4, 'gap'], [q.s31 - 4, 'morph']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'balloon' && (() => {
        // # the price is a balloon tied to the bakery's profit crate; it rises while buyers expect more; the next buyer's chair
        //   stays empty; the string snaps and the price drops back to the crate; the last buyer is left holding a popped balloon
        const rise = span(f, q.price, q.earning)
        const snap = on(f, q.falls, 20)
        const by = lerp(lerp(700, 180, rise), 640, snap)
        return <g>
          <Grad id="gb-sky" top="#86CCFF" bottom="#FFF0D8" />
          {Array.from({ length: 8 }, (_, k) => <ellipse key={k} cx={(k * 300 + f * 0.6) % 2300 - 200} cy={120 + (k % 3) * 70} rx={110} ry={36} fill="#FFFFFF" opacity={0.8} />)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#8ED27A" />
          {/* the profit crate (fixed) */}
          <g transform={`translate(760 ${FL})`}><rect x={-110} y={-110} width={220} height={110} fill={C.wood} stroke={INK} strokeWidth={6} /><text y={-44} textAnchor="middle" style={BB(44)} fill="#FFFFFF">PROFIT</text></g>
          {/* string + price balloon */}
          <path d={`M760 ${FL - 110} Q${760 + 40 * Math.sin(f / 20)} ${(FL - 110 + by) / 2} 760 ${by + 120}`} stroke={INK} strokeWidth={3} fill="none" strokeDasharray={snap > 0.05 && snap < 0.95 ? '10 10' : undefined} />
          <SoapBubble id="gb" x={760} y={by} r={lerp(100, 160, rise) * (1 - 0.3 * snap)} f={f} burst={on(f, q.loss, 10)} label="PRICE" lsize={50} />
          {/* rising tick marks */}
          {Array.from({ length: 8 }, (_, k) => <g key={k} opacity={rise > k / 8 ? 1 : 0.2}><path d={`M560 ${FL - 120 - k * 90} H600`} stroke={INK} strokeWidth={5} /><text x={540} y={FL - 108 - k * 90} textAnchor="end" style={BB(30)} fill={INK}>${[1, 2, 5, 10, 20, 40, 80, 160][k]}M</text></g>)}
          {/* the next buyer's empty chair */}
          <g transform={`translate(1400 ${FL})`} opacity={on(f, q.s27, 8)}><rect x={-60} y={-160} width={14} height={160} fill={C.wood2} /><rect x={-60} y={-90} width={120} height={16} fill={C.wood} stroke={INK} strokeWidth={4} /><rect x={46} y={-90} width={14} height={90} fill={C.wood2} /><rect x={-60} y={-180} width={120} height={70} rx={6} fill={C.wood} stroke={INK} strokeWidth={4} /><text y={-130} textAnchor="middle" style={BB(28)} fill="#FFFFFF">NEXT BUYER</text></g>
          {f > q.show && <g transform="translate(1400 600)"><circle r={50} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><text y={22} textAnchor="middle" style={BB(66)} fill={C.red}>?</text></g>}
          <Cast who="investorF" pose={act(f, [[q.s26, 'lookFar', 'smiling'], [q.expect, 'pointUp', 'smiling'], [q.s27, 'lookFar', 'thinking'], [q.show, 'shrug', 'worried'], [q.falls, 'shock', 'shocked'], [q.holding, 'despair', 'worried']])} at={P(1100, FL + 90, 0.86)} f={f} flip seed={4} />
        </g>
      })()}
      {shot === 'notbubble' && (() => {
        // # a different bakery: its profit crate shrinks (a bad year) and its price shrinks with it — bad news, NOT a bubble
        const fall = on(f, q.fall, 20)
        return <g>
          <Grad id="gn-sky" top="#9AB0C8" bottom="#E8EEF4" />
          {Array.from({ length: 30 }, (_, k) => <path key={k} d={`M${(k * 70 + f * 4) % W} ${(k * 53) % 700} l-14 30`} stroke="#6A8AB8" strokeWidth={3} opacity={0.5} />)}
          <Bakery x={600} y={FL} f={f} tint={C.lilac} sign="CORNER BAKERY" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8C0B0" />
          <g transform={`translate(1200 ${FL})`}><rect x={-110} y={-110 * lerp(1, 0.5, fall)} width={220} height={110 * lerp(1, 0.5, fall)} fill={C.wood} stroke={INK} strokeWidth={6} /><text y={-24} textAnchor="middle" style={BB(36)} fill="#FFFFFF">PROFIT</text></g>
          <g transform={`translate(1200 ${FL - 260 + 80 * fall})`}><rect x={-110} y={-60} width={220} height={120} rx={14} fill={C.gold} stroke={INK} strokeWidth={6} /><text y={20} textAnchor="middle" style={BB(56)} fill={INK}>${Math.round(lerp(1000, 500, fall))}K</text></g>
          <path d={`M1200 ${FL - 200 + 80 * fall} V${FL - 110 * lerp(1, 0.5, fall)}`} stroke={INK} strokeWidth={4} />
          <g transform="translate(1600 300) rotate(-6)" opacity={on(f, q.isn, 8)}><rect x={-200} y={-60} width={400} height={120} rx={12} fill={C.paper} stroke={INK} strokeWidth={6} /><text y={22} textAnchor="middle" style={BB(64)} fill={C.blue}>NOT A BUBBLE</text></g>
          <Cast who="atOwner" pose={act(f, [[q.s29, 'idle', 'neutral'], [q.fall, 'nervous', 'worried'], [q.bad, 'facepalm', 'worried'], [q.isn, 'shrug', 'neutral']])} at={P(1500, FL + 90, 0.84)} f={f} flip seed={3} />
        </g>
      })()}
      {shot === 'gap' && (() => {
        // # a tailor's tape measures the GAP between the price bubble racing upward and the profit crate underneath
        const race = on(f, q.racing, 30)
        const top = lerp(600, 180, race)
        return <g>
          <rect width={W} height={H} fill="#F4F0FF" />
          {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M0 ${k * 90} H${W}`} stroke="#E6E0F8" strokeWidth={4} />)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#D8D0E8" />
          <g transform={`translate(760 ${FL})`}><rect x={-120} y={-120} width={240} height={120} fill={C.wood} stroke={INK} strokeWidth={6} /><text y={-50} textAnchor="middle" style={BB(44)} fill="#FFFFFF">PROFIT</text></g>
          <SoapBubble id="gg" x={760} y={top} r={130} f={f} label="PRICE" lsize={52} />
          {/* tape measure: yellow ribbon with ticks between them */}
          <g opacity={on(f, q.gap, 8)}>
            <rect x={940} y={top} width={60} height={FL - 120 - top} fill={C.sun} stroke={INK} strokeWidth={4} />
            {Array.from({ length: Math.floor((FL - 120 - top) / 30) }, (_, k) => <path key={k} d={`M940 ${top + k * 30} h${k % 5 ? 18 : 34}`} stroke={INK} strokeWidth={3} />)}
            <text x={1060} y={(top + FL - 120) / 2 + 30} style={BB(110)} fill={C.red}>THE GAP</text>
          </g>
          <Cast who="lyAnalyst" pose={act(f, [[q.s30, 'measure', 'thinking'], [q.racing, 'pointUp', 'thinking'], [q.underneath, 'pointDown', 'thinking']])} at={P(1600, FL + 90, 0.86)} f={f} flip seed={2} />
        </g>
      })()}
      {shot === 'morph' && (() => {
        // # the bakery sign flips to a glowing ".COM" storefront, 1995; the same three steps appear as stepping stones
        const m = on(f, q.dotcom, 18)
        return <g>
          <Grad id="gm-sky" top={m > 0.5 ? '#2A1E5A' : '#86CCFF'} bottom={m > 0.5 ? '#7A4AA8' : '#FFF0D8'} />
          <Bakery x={760} y={FL} f={f} tint={m > 0.5 ? '#6AE0FF' : C.coral} sign={m > 0.5 ? 'WWW.SHOP.COM' : 'BAKERY'} />
          {m > 0.5 && <Glow id="gm-g" x={760} y={FL - 260} r={420} o={0.4} />}
          <rect x={0} y={FL} width={W} height={H - FL} fill={m > 0.5 ? '#3A2A6A' : '#D8CFC0'} />
          {[0, 1, 2].map((k) => <g key={k} transform={`translate(${1260 + k * 200} ${FL - 60 - k * 90}) scale(${pop(f, q.steps + k * 5)})`}><rect x={-80} y={-40} width={160} height={80} rx={10} fill={C.gold} stroke={INK} strokeWidth={5} /><text y={16} textAnchor="middle" style={BB(44)} fill={INK}>STEP {k + 1}</text></g>)}
          <Calendar x={1700} y={220} top="YEAR" big={m > 0.5 ? '1995' : '—'} c={C.lilac} s={0.8} />
          <Cast who="stChef" pose={act(f, [[q.s31, 'present', 'smiling'], [q.dotcom, 'shock', 'shocked']])} at={P(300, FL + 90, 0.84)} f={f} seed={2} />
        </g>
      })()}
      <WGrade id="bg" tint="#FFB86B" tintO={0.05} vig={0.36} />
      <Flash f={f} at={q.s29 - 4} /><Flash f={f} at={q.s30 - 4} /><Flash f={f} at={q.s31 - 4} />
    </g>
  )
}

export const BUB_A = [
  makePiece('bub-hook', 'Alive redraw, s1–s4: a busy city square where a giant shimmering AI soap bubble swells over the rooftops while a TV reporter and passers-by point up and film; your kitchen table where your SAVINGS jar sits under a bubble that bursts; a late-90s computer shop under a glowing THE INTERNET banner, beige CRTs, a TV shouting "IT\'S A BUBBLE!", two green ticks; a globe lit by cables beside a stock board turning red as the 1999 bubble pops', {
    mood: 'light', Component: Hook, beats: Object.values(KH), sfx: [['s2:popped', 'pop', 0.06], ['s4:crash', 'swish', 0.06]] }),
  makePiece('bub-cisco', 'Alive redraw, s5–s11: a March 2000 gala podium — MOST VALUABLE COMPANY — where the BANK and the OIL GIANT give way to a blue CISCO box; a server room of blue boxes passing glowing email/photo/$ packets; a giant brass scale with $208 of bills against $1 PROFIT / YR; the CISCO bubble bursts on a crashing price line while a calendar rattles 2000→2025 (25+ YEARS TO GET BACK); you at a window as an AI bubble swells; a park path of stepping stones BUBBLE? → GREW → POPPED → SURVIVED → 2-Q TEST', {
    mood: 'light', Component: Cisco, beats: Object.values(KC), sfx: [['s6:cisco', 'pop', 0.06], ['s8:burst', 'pop', 0.07]] }),
  makePiece('bub-bakery', 'Alive redraw, s12–s17: the bakery on your street with chimney steam and a till where −FLOUR, −STAFF, −RENT float away leaving $50K PROFIT / YR; you shake the baker\'s hand, a $1M briefcase for the door key, SOLD on the window; a shelf of 20 jars YR 1…20 filling one by one ($50K × 20 = YOUR $1M BACK); the baker\'s chalkboard $1M ÷ $50K = 20, PRICE-TO-EARNINGS, $20 of bills for a $1 / YR coin', {
    mood: 'light', Component: Bake, beats: Object.values(KB), sfx: [['s14:million', 'pop', 0.05], ['s16:ratio', 'pop', 0.05]] }),
  makePiece('bub-chain', 'Alive redraw, s18–s25: a queue of buyers with placards $2M, $5M, $10M as a bubble over the bakery grows with each offer; inside, the same oven and loaves, STILL $50K / YR, SAME BREAD; jars running down a road to the horizon: $10M ÷ $50K = 200 YEARS; a relay along the street where the BAKERY deed passes hand to hand, each seller pocketing a money bag, the last left with ???; neighbours toasting on the patio under a huge bubble, FEELS SAFE, confetti', {
    mood: 'light', Component: Chain, beats: Object.values(KN), sfx: [['s19:ten', 'pop', 0.05], ['s24:last', 'swish', 0.05]] }),
  makePiece('bub-gap', 'Alive redraw, s26–s31: the PRICE bubble tied by a string to the PROFIT crate rises past $10M…$160M marks while the buyer points up; the NEXT BUYER chair stays empty, the string snaps, the price drops back to the crate and pops in the buyer\'s hands; a rainy corner bakery whose profit crate halves and its price with it (NOT A BUBBLE); a tape measure of THE GAP between the racing price bubble and the profit crate; the bakery sign flips to a glowing WWW.SHOP.COM storefront in 1995 with STEP 1–3 blocks', {
    mood: 'light', Component: Gap, beats: Object.values(KG), sfx: [['s28:falls', 'swish', 0.06], ['s31:dotcom', 'pop', 0.05]] }),
]
