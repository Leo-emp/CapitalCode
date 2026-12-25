// ============================================================
// SHORT — "Why Every Store Wants You to Join Its Loyalty Card" (2026-11-18)
// Own world: a bright modern store in daylight — coral and peach walls,
// cream counters, deep-teal ink, mint accents.
// Visual hook (r100/r110): frame 0 = a cashier's hand pushing a giant
// glowing loyalty card at you across the counter; on "join so badly" it
// pulses; on "for them" it FLIPS — the back is a magnet and a camera eye,
// pulling a stream of your coins and data back into the store.
// Story (r118): four tricks revealed one by one — points worth little,
// points that pull you back, the data diary, the personal offers.
// Sourced: Starbucks Rewards terms (1 Star/$1, 200 Stars = drink up to
// $10, Green Stars expire after 6 months), Starbucks Q1 FY24 call (59%
// of US store sales), Modern Retail 2019 (Nike members 3×; data, offers,
// lifetime value). Brand names are spoken only — no logos are drawn.
// House rules: no zoom, nothing covering anything, characters ≥ 0.75,
// short labels, safe area x 60–940, y 220–1270.
// ============================================================
import React from 'react'
import { arc, easeInOut, easeOut, lerp, on, P, pop, span, Vignette } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Prop, TallStage, W, H } from '../shorts/tall'
import { Coin, CoinStream, Flash, Headline, Person, Sky, win, type Beat } from '../shorts/hooks1117'
import { Label } from '../charts'

const CX = 500
const CORAL = '#F7B8A8', PEACH = '#FFE5DC', TEAL = '#0F4C5C', TEAL2 = '#1E6F82', MINT = '#4ED1A7', CREAM = '#FFF8EE', GOLD = '#F2B134', PINK = '#E2477A'

// ------------------------------------------------------------ the world
const Store: React.FC<{ f: number; id: string; counter?: boolean }> = ({ f, id, counter = true }) => (
  <g>
    <Sky id={id} top={PEACH} bottom={CORAL} />
    {/* # shelves on the back wall */}
    {[0, 1, 2].map((r) => <g key={r}><rect x={60} y={430 + r * 130} width={880} height={12} fill="#E79C8A" />{Array.from({ length: 10 }, (_, k) => <rect key={k} x={80 + k * 86} y={378 + r * 130} width={56} height={52} rx={8} fill={['#4ED1A7', '#F2B134', '#6FA8E8', '#E2477A', '#0F4C5C'][(k + r) % 5]} opacity={0.55} />)}</g>)}
    {counter && <g><rect x={0} y={960} width={W} height={60} fill={TEAL} /><rect x={0} y={1020} width={W} height={300} fill={TEAL2} /></g>}
  </g>
)
// # the loyalty card (flip 0 = front, 1 = back with a magnet and a camera eye)
const LCard: React.FC<{ x: number; y: number; s?: number; flip?: number; glow?: number; r?: number; f: number }> = ({ x, y, s = 1, flip = 0, glow = 0, r = 0, f }) => {
  const sx = Math.abs(Math.cos(flip * Math.PI)), back = flip > 0.5
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * Math.max(0.04, sx)} ${s})`}>
      {glow > 0 && <rect x={-280} y={-180} width={560} height={360} rx={60} fill={GOLD} opacity={0.25 * glow} />}
      <rect x={-240} y={-150} width={480} height={300} rx={30} fill={back ? TEAL : CREAM} stroke={TEAL} strokeWidth={8} />
      {!back && <g>
        <text x={0} y={-62} textAnchor="middle" fill={TEAL} style={{ font: '400 62px "Bebas Neue"', letterSpacing: 6 }}>LOYALTY CARD</text>
        {Array.from({ length: 5 }, (_, k) => <path key={k} d={starPath(-160 + k * 80, 30, 26)} fill={GOLD} opacity={0.6 + 0.4 * Math.sin(f / 5 + k)} />)}
        <rect x={-200} y={90} width={140} height={20} rx={6} fill={TEAL} opacity={0.3} />
      </g>}
      {back && <g>
        {/* # a horseshoe magnet + a camera eye on the back */}
        <path d="M-150 -60 V20 A70 70 0 0 0 -10 20 V-60" stroke={PINK} strokeWidth={36} fill="none" />
        <rect x={-168} y={-70} width={36} height={30} fill={CREAM} /><rect x={-28} y={-70} width={36} height={30} fill={CREAM} />
        <circle cx={120} cy={-10} r={70} fill={CREAM} /><circle cx={120} cy={-10} r={40} fill={TEAL2} /><circle cx={120} cy={-10} r={16} fill="#0A1E24" /><circle cx={132} cy={-22} r={8} fill="#FFFFFF" />
        <text x={0} y={120} textAnchor="middle" fill={CREAM} style={{ font: '400 48px "Bebas Neue"', letterSpacing: 4 }}>FOR THEM</text>
      </g>}
    </g>
  )
}
const starPath = (cx: number, cy: number, r: number) => {
  let d = ''
  for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + (k * Math.PI) / 5, rr = k % 2 ? r * 0.45 : r; d += `${k ? 'L' : 'M'}${cx + rr * Math.cos(a)} ${cy + rr * Math.sin(a)} ` }
  return d + 'Z'
}
// # a coffee cup
const Cup: React.FC<{ x: number; y: number; s?: number; free?: boolean }> = ({ x, y, s = 1, free }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-60 -130 L60 -130 L48 0 L-48 0 Z" fill={CREAM} stroke={TEAL} strokeWidth={6} /><rect x={-66} y={-150} width={132} height={24} rx={8} fill={TEAL} />
    <rect x={-56} y={-90} width={112} height={40} fill={free ? MINT : '#C8553D'} /><text y={-60} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 34px "Bebas Neue"' }}>{free ? 'FREE' : 'COFFEE'}</text>
  </g>
)
const TrickBadge: React.FC<{ f: number; at: number; n: number; x?: number; y?: number }> = ({ f, at, n, x = 850, y = 470 }) => (
  <g opacity={on(f, at, 6)} transform={`translate(${x} ${y}) rotate(6) scale(${pop(f, at)})`}>
    <circle r={76} fill={TEAL} stroke={CREAM} strokeWidth={6} />
    <text y={-10} textAnchor="middle" fill={CREAM} style={{ font: '400 36px "Bebas Neue"', letterSpacing: 2 }}>TRICK</text>
    <text y={40} textAnchor="middle" fill={GOLD} style={{ font: '400 62px "Bebas Neue"' }}>#{n}</text>
  </g>
)

// ============================================================ 1) HOOK (s1–s4)
const LyHook: React.FC<PieceProps> = ({ f, c }) => {
  const store = c('s1:store'), asks = c('s1:asks'), join = c('s1:join'), card = c('s1:card')
  const s2 = c('s2'), badly = c('s2:badly')
  const s3 = c('s3'), really = c('s3:really'), them = c('s3:them')
  const s4 = c('s4'), secret = c('s4:secret')
  const flip = easeInOut(span(f, them - 8, them + 4))
  const push = easeOut(span(f, -20, card))
  return (
    <g>
      <TallStage id="lyh" f={f} />
      <Store f={f} id="lyh" />
      {/* # the cashier's arm pushing the giant card across the counter */}
      <path d={`M1100 ${lerp(900, 880, push)} Q${lerp(980, 900, push)} 860 ${lerp(820, 690, push)} 760`} stroke="#C98A6A" strokeWidth={70} strokeLinecap="round" fill="none" />
      <LCard x={lerp(760, 560, push)} y={lerp(800, 720, push) + Math.sin(f / 6) * 6} s={(1 + 0.08 * on(f, badly, 6) * (1 - on(f, badly + 10, 8)) + 0.06 * Math.sin(f / 3) * on(f, s2, 6) * (1 - on(f, s3, 6))) * 0.95} flip={flip} glow={on(f, join, 6)} r={-6} f={f} />
      {/* # after the flip: a stream of your coins and little data squares flies from you into the store's shelves */}
      {f >= them && <CoinStream f={f} at={them} n={8} a={{ x: 220, y: 1000 }} b={{ x: 640, y: 720 }} gap={4} d={16} lift={160} s={0.5} />}
      {f >= them && Array.from({ length: 8 }, (_, k) => { const at = them + 2 + k * 4, t = easeInOut(span(f, at, at + 16)); if (t <= 0 || t >= 1) return null; const p = arc({ x: 200, y: 880 }, { x: 680, y: 700 }, t, 200); return <rect key={k} x={p.x - 14} y={p.y - 14} width={28} height={28} rx={6} fill={MINT} /> })}
      <Person f={f} who="buyer" beats={[[0, 'idle', 'smiling'], [asks, 'think', 'thinking'], [badly, 'shrug', 'thinking'], [them, 'shock', 'shocked'], [secret, 'lookFar', 'thinking']]} x={200} y={1270} s={0.85} />
      <g opacity={on(f, secret, 6)} transform={`translate(840 ${lerp(1180, 1140, on(f, secret, 12))}) rotate(-20) scale(${pop(f, secret)})`}><Prop id="magnifier" x={0} y={0} size={200} f={f} /></g>
      <Flash f={f} at={them} col={PINK} k={0.15} />
      <Headline f={f} y={300} lines={[[asks, 'JOIN OUR CARD?', TEAL, 130], [badly, 'WHY SO BADLY?', PINK, 130], [them, "IT'S FOR THEM", TEAL, 130], [secret, 'THE SECRET', TEAL, 140]]} />
      <Vignette id="lyh" w={W} h={H} />
    </g>
  )
}

// ============================================================ 2) TRICK #1 — the points are worth very little (s5–s10)
const LyPoints: React.FC<PieceProps> = ({ f, c }) => {
  const starbucks = c('s5:starbucks'), join5 = c('s5:join'), dollar = c('s5:dollar'), n1 = c('s5:1'), star = c('s5:star')
  const free = c('s6:free'), drink = c('s6:drink'), n200 = c('s6:200'), stars = c('s6:stars')
  const n200b = c('s7:200'), drink7 = c('s7:drink'), worth = c('s7:worth'), n10 = c('s7:10')
  const n5 = c('s8:5'), dollar8 = c('s8:dollar')
  const basic = c('s9:basic'), six = c('s9:six'), months = c('s9:months'), expire = c('s9:expire')
  const first = c('s10:first'), feel = c('s10:feel'), little = c('s10:little')
  const fill = Math.min(1, lerp(0, 1, easeInOut(span(f, n1, stars + 10))) * 0.15 + on(f, n200b, 24) * 0.85)
  const fade = on(f, expire, 14)
  return (
    <g>
      <TallStage id="lyp" f={f} />
      <Store f={f} id="lyp" />
      <Cup x={340} y={940} s={1.3 * pop(f, starbucks)} />
      {/* # on "join": a small loyalty card pops beside the cup */}
      <g opacity={on(f, join5, 6) * (1 - on(f, dollar, 6))} transform={`translate(600 560) scale(${0.45 * pop(f, join5)})`}><LCard x={0} y={0} f={f} /></g>
      {/* # $1 → 1 star */}
      <g opacity={on(f, dollar, 6) * (1 - on(f, n200b, 6))} transform="translate(560 520)"><Coin x={-90} y={0} s={1.2} /><text x={0} y={22} textAnchor="middle" fill={TEAL} style={{ font: '400 80px "Bebas Neue"' }}>=</text><g opacity={on(f, n1, 6)}><path d={starPath(100, 0, 52)} fill={GOLD} /></g></g>
      {/* # the 200-star progress bar */}
      <g opacity={on(f, free, 6) * (1 - fade * 0.7)} transform="translate(580 680)">
        <rect x={-300} y={-30} width={600} height={60} rx={30} fill={CREAM} stroke={TEAL} strokeWidth={5} />
        <rect x={-296} y={-26} width={592 * fill} height={52} rx={26} fill={GOLD} />
        <text x={0} y={-50} textAnchor="middle" fill={TEAL} style={{ font: '400 50px "Bebas Neue"' }}>{Math.round(200 * fill)} / 200 STARS</text>
      </g>
      <g opacity={on(f, drink, 6)}><Cup x={860} y={1000} s={0.9 * pop(f, drink)} free /></g>
      {/* # $200 of coins vs one drink worth up to $10 */}
      <g opacity={on(f, n200b, 6)}>{Array.from({ length: Math.round(lerp(0, 20, on(f, n200b, 20))) }, (_, k) => <Coin key={k} x={460 + (k % 5) * 60} y={1180 - Math.floor(k / 5) * 40} s={0.7} />)}<Label x={580} y={1260} text="$200 SPENT" size={52} font="Bebas Neue" color={CREAM} /></g>
      <g opacity={on(f, n10, 6)}><Label x={860} y={1110} text="UP TO $10" size={52} font="Bebas Neue" color={CREAM} /></g>
      <g opacity={on(f, n5, 6)} transform={`translate(560 470) scale(${pop(f, n5)})`}><rect x={-190} y={-60} width={380} height={110} rx={18} fill={PINK} /><text y={30} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 84px "Bebas Neue"' }}>5¢ PER $1</text></g>
      {/* # stars expire: a 6-month calendar and the bar's stars fading */}
      <g opacity={on(f, basic, 6)} transform={`translate(860 560) scale(${pop(f, basic) * 0.9})`}><rect x={-90} y={-90} width={180} height={180} rx={14} fill={CREAM} stroke={TEAL} strokeWidth={5} /><rect x={-90} y={-90} width={180} height={44} fill={PINK} /><text y={50} textAnchor="middle" fill={TEAL} style={{ font: '400 78px "Bebas Neue"' }}>{f >= six ? '6 MO' : '…'}</text></g>
      <TrickBadge f={f} at={first} n={1} x={260} y={560} />
      <Person f={f} who="buyer" beats={[[starbucks, 'idle', 'smiling'], [n200b, 'shock', 'shocked'], [expire, 'despair', 'worried'], [little, 'shrug', 'thinking']]} x={110} y={1270} s={0.78} />
      <Headline f={f} y={300} lines={[[starbucks, '$1 = 1 STAR', TEAL, 130], [free, 'FREE DRINK = 200 STARS', TEAL, 100], [n200b, 'SPEND $200 FOR $10', PINK, 110], [expire, 'STARS EXPIRE', PINK, 130], [first, 'TRICK #1: TINY POINTS', TEAL, 104]]} />
      <Vignette id="lyp" w={W} h={H} />
    </g>
  )
}

// ============================================================ 3) TRICK #2 — the points pull you back (s11–s14b)
const LyHabit: React.FC<PieceProps> = ({ f, c }) => {
  const second = c('s11:second'), make = c('s11:make')
  const close = c('s12:close'), pick = c('s12:pick'), shop = c('s12:shop'), closer = c('s12:closer')
  const works = c('s13:works'), n2024 = c('s13:2024'), members = c('s13:members'), n59 = c('s13:59'), sales = c('s13:sales'), own = c('s13:own'), stores = c('s13:stores')
  const nike = c('s14:nike'), three = c('s14:three'), join = c('s14:join')
  const customers = c('s14b:customers'), best = c('s14b:best')
  const A = win(f, -6, works), B = on(f, works, 6)
  const walk = easeInOut(span(f, pick - 4, closer + 10))
  const pie = (pct: number) => { const a = (pct / 100) * Math.PI * 2; return `M0 0 L0 -150 A150 150 0 ${pct > 50 ? 1 : 0} 1 ${150 * Math.sin(a)} ${-150 * Math.cos(a)} Z` }
  return (
    <g>
      <TallStage id="lyb" f={f} />
      <Sky id="lyb" top={PEACH} bottom={CORAL} />
      <TrickBadge f={f} at={second} n={2} x={850} y={440} />
      <g opacity={A}>
        {/* # a street: a nearer coffee shop and a farther one with your nearly-full star bar */}
        <rect x={0} y={1080} width={W} height={240} fill="#C9C4BE" /><path d="M0 1140 H1080" stroke="#FFFFFF" strokeWidth={8} strokeDasharray="40 30" />
        <g transform="translate(330 1080)"><rect x={-110} y={-260} width={220} height={260} fill="#9AA6B8" /><rect x={-120} y={-300} width={240} height={50} fill="#6C7A90" /><text y={-264} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 40px "Bebas Neue"' }}>CLOSER CAFE</text></g>
        <g transform="translate(780 1080)"><rect x={-120} y={-300} width={240} height={300} fill={TEAL2} /><rect x={-130} y={-340} width={260} height={50} fill={TEAL} /><text y={-304} textAnchor="middle" fill={CREAM} style={{ font: '400 40px "Bebas Neue"' }}>YOUR CARD CAFE</text></g>
        <g opacity={on(f, close, 6)} transform="translate(780 640)"><rect x={-160} y={-24} width={320} height={48} rx={24} fill={CREAM} stroke={TEAL} strokeWidth={4} /><rect x={-156} y={-20} width={290} height={40} rx={20} fill={GOLD} /><text y={-40} textAnchor="middle" fill={TEAL} style={{ font: '400 40px "Bebas Neue"' }}>190 / 200</text></g>
        <g opacity={on(f, shop, 6)}><path d="M330 760 L420 860 M420 760 L330 860" stroke={PINK} strokeWidth={14} strokeLinecap="round" /></g>
        <Person f={f} who="buyer" beats={[[make, 'idle', 'thinking'], [pick, 'walkA', 'smiling', 'walkB', 12], [closer, 'thumbsUp', 'smiling']]} x={lerp(160, 620, walk)} y={1270} s={0.8} />
      </g>
      <g opacity={B}>
        {/* # 59% pie (Rewards members' share of Starbucks US store sales) and Nike members 3× bars */}
        <g transform={`translate(300 760) scale(${pop(f, works)})`}>
          <circle r={150} fill={CREAM} stroke={TEAL} strokeWidth={6} />
          <path d={pie(Math.max(0.1, lerp(0, 59, on(f, n59 - 4, 16))))} fill={MINT} />
          <text y={240} textAnchor="middle" fill={TEAL} style={{ font: '400 56px "Bebas Neue"' }}>{f >= sales ? '59% OF SALES' : f >= n59 ? '59%' : 'MEMBERS'}</text>
          <g opacity={on(f, own, 6)}><text y={300} textAnchor="middle" fill={TEAL2} style={{ font: '400 40px "Bebas Neue"' }}>IN ITS OWN US STORES</text></g>
        </g>
        <g opacity={on(f, nike, 6)} transform="translate(720 1180)">
          <rect x={-150} y={-120} width={110} height={120} rx={10} fill="#9AA6B8" /><rect x={30} y={-lerp(120, 360, on(f, three, 14))} width={110} height={lerp(120, 360, on(f, three, 14))} rx={10} fill={PINK} />
          <text x={-95} y={50} textAnchor="middle" fill={TEAL} style={{ font: '400 38px "Bebas Neue"' }}>OTHERS</text><text x={85} y={50} textAnchor="middle" fill={TEAL} style={{ font: '400 38px "Bebas Neue"' }}>MEMBERS</text>
          <g opacity={on(f, three, 6)}><text x={85} y={-lerp(140, 380, on(f, three, 14))} textAnchor="middle" fill={PINK} style={{ font: '400 70px "Bebas Neue"' }}>3×</text></g>
        </g>
        <g opacity={on(f, best, 6)} transform={`translate(300 520) scale(${pop(f, best)})`}><path d="M-90 30 L-90 -30 L-45 0 L0 -50 L45 0 L90 -30 L90 30 Z" fill={GOLD} stroke={TEAL} strokeWidth={5} /></g>
      </g>
      <Headline f={f} y={300} lines={[[second, 'TRICK #2: YOU COME BACK', TEAL, 100], [pick, 'YOU PICK THEM AGAIN', TEAL, 110], [n59, '59% OF SALES', MINT, 130], [three, 'MEMBERS SPEND 3×', PINK, 116], [best, 'THEIR BEST CUSTOMERS', TEAL, 104]]} />
      <Vignette id="lyb" w={W} h={H} />
    </g>
  )
}

// ============================================================ 4) TRICK #3 — the data diary (s15–s18)
const LyData: React.FC<PieceProps> = ({ f, c }) => {
  const third = c('s15:third'), never = c('s15:never'), see = c('s15:see')
  const scan = c('s16:scan'), learns = c('s16:learns'), bought = c('s16:bought'), when = c('s16:when'), where = c('s16:where')
  const diary = c('s17:diary'), everything = c('s17:everything'), buy = c('s17:buy')
  const report = c('s18:report'), cleanest = c('s18:cleanest'), collect = c('s18:collect'), data = c('s18:data'), customers = c('s18:customers')
  const pages = Math.round(lerp(0, 9, on(f, diary, 40)))
  return (
    <g>
      <TallStage id="lyd" f={f} />
      <Store f={f} id="lyd" />
      <TrickBadge f={f} at={third} n={3} x={850} y={440} />
      {/* # the scanner beam on your card at the till */}
      <g transform="translate(380 900)">
        <rect x={-120} y={-60} width={240} height={120} rx={16} fill={TEAL} /><rect x={-90} y={-40} width={180} height={50} rx={8} fill={MINT} opacity={0.4 + 0.4 * on(f, scan, 4)} />
        <path d="M0 -60 L-140 -260 L140 -260 Z" fill={PINK} opacity={0.25 * on(f, scan, 4) * (0.6 + 0.4 * Math.sin(f / 2))} />
        <g transform={`translate(0 -300) scale(${0.45 * pop(f, scan)})`} opacity={on(f, scan - 4, 6)}><LCard x={0} y={0} f={f} /></g>
      </g>
      {/* # what / when / where icons fly into the diary */}
      {[['basket', bought, '#4ED1A7'], ['clock', when, '#F2B134'], ['pin', where, '#E2477A']].map(([k, at, col], i) => {
        const t = easeInOut(span(f, (at as number) - 2, (at as number) + 14)); const p = arc({ x: 380, y: 820 }, { x: 740, y: 780 }, t, 180)
        return <g key={k as string} opacity={on(f, (at as number) - 2, 4)} transform={`translate(${t >= 1 ? 600 + i * 120 : p.x} ${t >= 1 ? 560 : p.y})`}>
          <circle r={40} fill={col as string} />
          {k === 'basket' && <path d="M-20 -6 H20 L14 18 H-14 Z" fill="#FFFFFF" />}
          {k === 'clock' && <g><circle r={22} fill="#FFFFFF" /><path d="M0 0 V-14 M0 0 L10 6" stroke={TEAL} strokeWidth={4} /></g>}
          {k === 'pin' && <path d="M0 22 L-16 -4 A18 18 0 1 1 16 -4 Z" fill="#FFFFFF" />}
        </g>
      })}
      {/* # the diary: a notebook whose pages fill with lines */}
      <g opacity={on(f, diary - 4, 6)} transform={`translate(740 860) scale(${pop(f, diary - 4)})`}>
        <rect x={-190} y={-150} width={380} height={300} rx={14} fill="#8E5C35" /><rect x={-170} y={-130} width={340} height={260} rx={8} fill={CREAM} />
        <path d="M0 -130 V130" stroke="#D9C9B0" strokeWidth={4} />
        {Array.from({ length: pages }, (_, k) => <rect key={k} x={k < 5 ? -150 : 20} y={-100 + (k % 5) * 46} width={130} height={14} rx={6} fill={TEAL} opacity={0.6} />)}
        <text y={-160} textAnchor="middle" fill={TEAL} style={{ font: '400 46px "Bebas Neue"' }}>YOUR SHOPPING DIARY</text>
      </g>
      <g opacity={on(f, cleanest, 6)}><Label x={CX} y={1160} text="THE CLEANEST WAY TO COLLECT DATA" size={56} font="Bebas Neue" color={CREAM} /></g>
      <Person f={f} who="buyer" beats={[[third, 'idle', 'neutral'], [scan, 'offer', 'smiling'], [learns, 'shock', 'shocked'], [report, 'think', 'worried']]} x={120} y={1270} s={0.78} />
      <Headline f={f} y={300} lines={[[third, 'TRICK #3: YOUR DATA', TEAL, 116], [learns, 'WHAT · WHEN · WHERE', PINK, 110], [diary, 'A DIARY OF EVERYTHING', TEAL, 104], [report, '', TEAL]]} />
      <Vignette id="lyd" w={W} h={H} />
    </g>
  )
}

// ============================================================ 5) TRICK #4 — offers made for you (s19–s22)
const LyOffers: React.FC<PieceProps> = ({ f, c }) => {
  const fourth = c('s19:fourth'), diary = c('s19:diary')
  const send = c('s20:send'), offers = c('s20:offers'), picked = c('s20:picked'), reminder = c('s20:reminder'), run = c('s20:run'), something = c('s20:something')
  const push = c('s21:push'), back = c('s21:back'), again = c('s21:again')
  const guess = c('s22:guess'), spend = c('s22:spend'), whole = c('s22:whole'), life = c('s22:life')
  const notes: [number, string, string][] = [[offers, '2× STARS TODAY!', MINT], [reminder, 'RUNNING LOW?', GOLD], [something, 'YOUR USUAL: 20% OFF', PINK]]
  return (
    <g>
      <TallStage id="lyo" f={f} />
      <Store f={f} id="lyo" counter={false} />
      <TrickBadge f={f} at={fourth} n={4} x={850} y={440} />
      {/* # your phone, buzzing with offers picked from your diary */}
      <g transform="translate(560 860)">
        <rect x={-170} y={-330} width={340} height={620} rx={44} fill="#111" stroke="#333" strokeWidth={6} />
        <rect x={-150} y={-300} width={300} height={560} rx={28} fill="#F5F7FA" />
        {notes.map(([at, t, col], k) => <g key={k} opacity={on(f, at, 6)} transform={`translate(0 ${-220 + k * 150 + lerp(-30, 0, on(f, at, 10))})`}><rect x={-140} y={-56} width={280} height={112} rx={20} fill={col} /><text y={14} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 40px "Bebas Neue"' }}>{t}</text></g>)}
      </g>
      {/* # each offer gives you a little push back into the store */}
      <g opacity={on(f, push, 6)}>{[0, 1, 2].map((k) => <path key={k} d={`M${800 + k * 20} ${700 + k * 120} l70 0 m0 0 l-24 -20 m24 20 l-24 20`} stroke={TEAL} strokeWidth={10} strokeLinecap="round" fill="none" opacity={on(f, push + k * 4, 4)} />)}</g>
      {/* # lifetime value: a line climbing over a whole life */}
      <g opacity={on(f, guess, 6)} transform="translate(560 1240)">
        <path d="M-260 0 H260 M-260 0 V-140" stroke={TEAL} strokeWidth={5} />
        <path d={`M-260 -10 Q-60 -30 ${lerp(-260, 260, on(f, whole, 20))} ${-lerp(10, 130, on(f, whole, 20))}`} stroke={PINK} strokeWidth={8} fill="none" />
        <g opacity={on(f, life, 6)}><text x={0} y={-150} textAnchor="middle" fill={PINK} style={{ font: '400 46px "Bebas Neue"' }}>WHAT YOU'LL SPEND IN YOUR LIFE</text></g>
      </g>
      <Person f={f} who="investorF" beats={[[fourth, 'phone', 'thinking'], [offers, 'phone', 'smiling'], [push, 'walkA', 'smiling', 'walkB', 12], [guess, 'shock', 'shocked']]} x={170} y={1270} s={0.78} />
      <Headline f={f} y={300} lines={[[fourth, 'TRICK #4: OFFERS FOR YOU', TEAL, 100], [push, 'A PUSH TO COME BACK', PINK, 110], [guess, 'THEY GUESS YOUR LIFETIME SPEND', TEAL, 84]]} />
      <Vignette id="lyo" w={W} h={H} />
    </g>
  )
}

// ============================================================ 6) PAYOFF + CTA (s23–s26, cta)
const LyEnd: React.FC<PieceProps> = ({ f, c }) => {
  const bad = c('s23:bad'), always = c('s23:always')
  const anyway = c('s24:anyway'), bonus = c('s24:bonus'), take = c('s24:take')
  const more = c('s25:more'), way = c('s25:way'), chase = c('s25:chase')
  const free = c('s26:free'), habits = c('s26:habits'), data = c('s26:data')
  const cta = c('cta'), next = c('cta:next'), ai = c('cta:ai'), electricity = c('cta:electricity'), follow = c('cta:follow')
  const A = win(f, -6, cta), B = on(f, cta, 8)
  const tilt = lerp(0, -14, on(f, habits, 14))
  return (
    <g>
      <TallStage id="lye" f={f} />
      <g opacity={A}>
        <Store f={f} id="lye" />
        {/* # a balance: SMALL BONUS on one side, YOUR HABITS + YOUR DATA on the other — it tips toward the store */}
        <g transform="translate(560 760)" opacity={on(f, bad, 6)}>
          <path d="M0 0 V400" stroke={TEAL} strokeWidth={14} /><path d="M-120 420 H120" stroke={TEAL} strokeWidth={18} strokeLinecap="round" />
          <g transform={`rotate(${tilt})`}>
            <path d="M-300 0 H300" stroke={TEAL} strokeWidth={12} strokeLinecap="round" />
            <g transform="translate(-260 40)"><path d="M-90 0 H90 L60 60 H-60 Z" fill={CREAM} stroke={TEAL} strokeWidth={4} /><g opacity={on(f, bonus, 6)}><path d={starPath(0, -20, 28)} fill={GOLD} /><text y={110} textAnchor="middle" fill={TEAL} style={{ font: '400 40px "Bebas Neue"' }}>SMALL BONUS</text></g></g>
            <g transform="translate(260 40)"><path d="M-90 0 H90 L60 60 H-60 Z" fill={CREAM} stroke={TEAL} strokeWidth={4} /><g opacity={on(f, habits, 6)}><rect x={-60} y={-60} width={50} height={50} rx={8} fill={MINT} /><rect x={10} y={-60} width={50} height={50} rx={8} fill={PINK} /><text y={110} textAnchor="middle" fill={TEAL} style={{ font: '400 40px "Bebas Neue"' }}>HABITS + DATA</text></g></g>
          </g>
        </g>
        <g opacity={on(f, chase, 6)} transform={`translate(560 520) scale(${pop(f, chase)})`}><rect x={-230} y={-50} width={460} height={100} rx={18} fill={PINK} /><text y={22} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 62px "Bebas Neue"' }}>DON'T CHASE POINTS</text></g>
        <Person f={f} who="buyer" beats={[[bad, 'think', 'thinking'], [take, 'thumbsUp', 'smiling'], [chase, 'stop', 'neutral'], [free, 'explain', 'smug']]} x={150} y={1270} s={0.82} />
      </g>
      <g opacity={B}>
        {/* # CTA teaser: your phone's tiny spark racing into a glowing data-centre city */}
        <Sky id="lye2" top="#0B1030" bottom="#03040F" />
        {Array.from({ length: 4 }, (_, r) => <g key={r} opacity={on(f, ai + r * 3, 6)}>{Array.from({ length: 6 }, (_, k) => <rect key={k} x={140 + k * 135 + r * 10} y={400 + r * 80} width={110} height={66} fill="#121A40" stroke="#26306A" strokeWidth={3} />)}{Array.from({ length: 6 }, (_, k) => <rect key={'w' + k} x={150 + k * 135 + r * 10} y={412 + r * 80} width={90} height={10} fill="#3FE0FF" opacity={0.3 + 0.7 * on(f, electricity, 8)} />)}</g>)}
        <g transform="translate(260 1060) rotate(-8)" opacity={on(f, next, 6)}><rect x={-80} y={-150} width={160} height={290} rx={24} fill="#111" stroke="#3A3A4A" strokeWidth={5} /><rect x={-68} y={-136} width={136} height={262} rx={14} fill="#EAF6FF" /></g>
        <Person f={f} who="investorF" beats={[[cta, 'phone', 'thinking'], [electricity, 'shock', 'shocked'], [follow, 'waveA', 'smiling', 'waveB', 14]]} x={760} y={1270} s={0.8} flip />
      </g>
      <Headline f={f} y={300} lines={[[bad, 'IS IT BAD FOR YOU?', TEAL, 116], [take, 'TAKE THE POINTS', MINT, 120], [chase, '', TEAL], [free, 'IT ISN\'T FREE', PINK, 130], [next, 'NEXT VIDEO', '#FFFFFF', 120], [ai, 'AI + ELECTRICITY', '#3FE0FF', 120]]} />
      <Vignette id="lye" w={W} h={H} />
    </g>
  )
}

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
export const LOYALTY = [
  makePiece('ly-hook', 'Short hook (r100/r110): a bright coral store; a cashier\'s arm pushes a giant glowing LOYALTY CARD across the counter at you (JOIN OUR CARD?); it pulses (WHY SO BADLY?) then FLIPS — the back is a magnet and a camera eye, and your coins and data squares stream back into the store (IT\'S FOR THEM); a magnifier (THE SECRET)', {
    canvas: 'tall', mood: 'light', Component: LyHook,
    beats: [...beat('s1', ['', 'store', 'asks', 'join', 'card']), ...beat('s2', ['', 'badly']), ...beat('s3', ['', 'really', 'them']), ...beat('s4', ['', 'secret'])],
    sfx: [['s1:card', 'pop', 0.35], ['s2:badly', 'thud', 0.35], ['s3:them', 'swish', 0.45], ['s4:secret', 'chime', 0.4]] }),
  makePiece('ly-points', 'Short trick #1: a coffee cup; a $1 coin = 1 star; a 200-star progress bar filling toward a FREE drink; a pile of coins ($200 SPENT) vs one drink (UP TO $10) — 5¢ PER $1; a 6-month calendar as the stars fade (STARS EXPIRE)', {
    canvas: 'tall', mood: 'light', Component: LyPoints,
    beats: [...beat('s5', ['', 'starbucks', 'join', 'dollar', '1', 'star']), ...beat('s6', ['', 'free', 'drink', '200', 'stars']), ...beat('s7', ['', '200', 'drink', 'worth', '10']), ...beat('s8', ['', '5', 'dollar']), ...beat('s9', ['', 'basic', 'six', 'months', 'expire']), ...beat('s10', ['', 'first', 'feel', 'little'])],
    sfx: [['s5:1', 'ding', 0.35], ['s6:200', 'tick', 0.35], ['s7:200', 'cash', 0.4], ['s8:5', 'thud', 0.4], ['s9:expire', 'swish', 0.35], ['s10:first', 'chime', 0.4]] }),
  makePiece('ly-habit', 'Short trick #2: a street with a CLOSER CAFE and YOUR CARD CAFE; at 190 / 200 stars you walk past the closer one; then a pie fills to 59% OF SALES (members) and a Nike-style MEMBERS bar grows 3× next to OTHERS, with a gold crown (THEIR BEST CUSTOMERS)', {
    canvas: 'tall', mood: 'light', Component: LyHabit,
    beats: [...beat('s11', ['', 'second', 'make']), ...beat('s12', ['', 'close', 'pick', 'shop', 'closer']), ...beat('s13', ['', 'works', '2024', 'members', '59', 'sales', 'own', 'stores']), ...beat('s14', ['', 'nike', 'three', 'join']), ...beat('s14b', ['', 'customers', 'best'])],
    sfx: [['s11:second', 'chime', 0.4], ['s12:shop', 'thud', 0.35], ['s13:59', 'ding', 0.4], ['s14:three', 'pop', 0.4], ['s14b:best', 'chime', 0.35]] }),
  makePiece('ly-data', 'Short trick #3: the till scanner beams over your card; WHAT (basket), WHEN (clock) and WHERE (pin) icons fly into a notebook — YOUR SHOPPING DIARY — whose pages fill with lines (THE CLEANEST WAY TO COLLECT DATA)', {
    canvas: 'tall', mood: 'light', Component: LyData,
    beats: [...beat('s15', ['', 'third', 'never', 'see']), ...beat('s16', ['', 'scan', 'learns', 'bought', 'when', 'where']), ...beat('s17', ['', 'diary', 'everything', 'buy']), ...beat('s18', ['', 'report', 'cleanest', 'collect', 'data', 'customers'])],
    sfx: [['s15:third', 'chime', 0.4], ['s16:scan', 'tick', 0.4], ['s16:bought', 'pop', 0.3], ['s16:when', 'pop', 0.3], ['s16:where', 'pop', 0.3], ['s17:diary', 'flutter', 0.35]] }),
  makePiece('ly-offers', 'Short trick #4: your phone buzzes with offers picked for you (2× STARS TODAY!, RUNNING LOW?, YOUR USUAL: 20% OFF); arrows push you back to the store; a lifetime-spend line climbs (THEY GUESS YOUR LIFETIME SPEND)', {
    canvas: 'tall', mood: 'light', Component: LyOffers,
    beats: [...beat('s19', ['', 'fourth', 'diary']), ...beat('s20', ['', 'send', 'offers', 'picked', 'reminder', 'run', 'something']), ...beat('s21', ['', 'push', 'back', 'again']), ...beat('s22', ['', 'guess', 'spend', 'whole', 'life'])],
    sfx: [['s19:fourth', 'chime', 0.4], ['s20:offers', 'ding', 0.35], ['s20:reminder', 'ding', 0.35], ['s20:something', 'ding', 0.35], ['s22:life', 'swish', 0.35]] }),
  makePiece('ly-end', 'Short payoff + CTA: a balance with SMALL BONUS on one side and HABITS + DATA on the other tips toward the store (TAKE THE POINTS, DON\'T CHASE POINTS, IT ISN\'T FREE); teaser — your phone in front of a dark city of data centres lighting up (AI + ELECTRICITY)', {
    canvas: 'tall', mood: 'light', Component: LyEnd,
    beats: [...beat('s23', ['', 'bad', 'always']), ...beat('s24', ['', 'anyway', 'bonus', 'take']), ...beat('s25', ['', 'more', 'way', 'chase']), ...beat('s26', ['', 'free', 'habits', 'data']), ...beat('cta', ['', 'next', 'ai', 'electricity', 'follow'])],
    sfx: [['s24:take', 'pop', 0.35], ['s25:chase', 'thud', 0.35], ['s26:habits', 'swish', 0.35], ['cta:electricity', 'glitch', 0.3]] }),
]
