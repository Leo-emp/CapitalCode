// ============================================================
// "Pay Off Credit Card Debt Fast": HOOK (s1) + STEP ONE (s2–s5). Every phrase gets its own shot and is acted out
// literally; the surprise is in how it is shown (chain yank, flying purchases bonking off your palm, a tank that
// keeps filling while you bail it out).
// ============================================================
import React from 'react'
import { lerp, clamp01, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade, handOf, type At } from '../story/kit'
import { INK, CORAL, CORAL2, BLUE0, BLUE1, GOLD, GOLD2, STEEL, CYAN, MINT2, RED, GREEN, LILAC, NAVY1, SUN, BB, IN, Glow, pop, spring, tw, fly, money, Card, Chain, Cuff, YearPad, Scissors, Target, Phone, HoldHand, Laptop, Pill, Check, Cross, Burst, Sparkles, Coin, StepCard, Shadow } from './kit'
import { FL, Bedroom, Hallway, Console, BlanketClose, DeskNight } from './sets'

const P = (x: number, y: number, s: number): At => ({ x, y, scale: s })
const still = () => ({ x: 540, y: 960, z: 1 })
const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
const S = (at: string, name: string, drawn: string[]) => ({ at, name, drawn })
const H = 1.42

// # a brown leather wallet seen from the front, open (cards in slots)
const Wallet: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse cx={0} cy={60} rx={170} ry={14} fill="#000" opacity={0.25} />
    <rect x={-170} y={-60} width={340} height={120} rx={16} fill="#6B3E22" stroke={INK} strokeWidth={6} />
    <rect x={-160} y={-52} width={150} height={104} rx={10} fill="#8A5230" stroke={INK} strokeWidth={4} />
    <rect x={10} y={-52} width={150} height={104} rx={10} fill="#8A5230" stroke={INK} strokeWidth={4} />
    {[0, 1].map((i) => <rect key={i} x={24} y={-40 + i * 34} width={122} height={14} rx={4} fill={i ? GOLD : BLUE0} stroke={INK} strokeWidth={3} />)}
    <path d="M-150 -30 H-20 M-150 0 H-20" stroke="#5A3018" strokeWidth={4} strokeDasharray="8 6" />
    <path d="M0 -60 V60" stroke={INK} strokeWidth={5} />
  </g>
)

// # a flying purchase (shopping bag / pizza box / sneaker / headphones / game pad)
type Buy = 'bag' | 'pizza' | 'shoe' | 'phones' | 'pad'
const Purchase: React.FC<{ kind: Buy; x: number; y: number; s?: number; r?: number; o?: number }> = ({ kind, x, y, s = 1, r = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    {kind === 'bag' && <g><path d="M-26 -50 Q-26 -80 0 -80 Q26 -80 26 -50" fill="none" stroke={INK} strokeWidth={7} /><rect x={-50} y={-54} width={100} height={110} rx={8} fill={LILAC} stroke={INK} strokeWidth={6} /><rect x={-50} y={-54} width={100} height={22} fill="#9A82E8" /></g>}
    {kind === 'pizza' && <g><rect x={-70} y={-24} width={140} height={48} rx={6} fill="#F2E0BE" stroke={INK} strokeWidth={6} /><path d="M-70 -24 L-56 -40 H56 L70 -24" fill="#E8D2A8" stroke={INK} strokeWidth={5} /><circle cx={0} cy={0} r={14} fill={CORAL} stroke={INK} strokeWidth={4} /></g>}
    {kind === 'shoe' && <g><path d="M-70 20 Q-70 -30 -30 -40 L10 -20 Q60 -10 70 20Z" fill={BLUE0} stroke={INK} strokeWidth={6} /><rect x={-72} y={16} width={146} height={18} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={5} /></g>}
    {kind === 'phones' && <g><path d="M-50 20 Q-50 -60 0 -60 Q50 -60 50 20" fill="none" stroke={INK} strokeWidth={12} /><rect x={-66} y={0} width={32} height={56} rx={12} fill={CORAL} stroke={INK} strokeWidth={5} /><rect x={34} y={0} width={32} height={56} rx={12} fill={CORAL} stroke={INK} strokeWidth={5} /></g>}
    {kind === 'pad' && <g><path d="M-70 -20 Q-80 40 -50 40 Q-30 40 -20 20 H20 Q30 40 50 40 Q80 40 70 -20 Q60 -40 0 -40 Q-60 -40 -70 -20Z" fill="#2E2E44" stroke={INK} strokeWidth={6} /><circle cx={36} cy={-10} r={8} fill={CORAL} /><circle cx={52} cy={4} r={8} fill={GOLD} /><path d="M-48 -8 h24 M-36 -20 v24" stroke="#FFFFFF" strokeWidth={6} /></g>}
  </g>
)

// ============================================================ HOOK (s1)
const DdHook: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), stuck = c('s1:stuck'), card = c('s1:card'), years = c('s1:years'), doW = c('s1:do'), exact = c('s1:exact'), steps = c('s1:steps')
  const tug = f < stuck ? 0 : Math.sin(clamp01((f - stuck) / 10) * Math.PI)
  const walkX = lerp(470, 330, easeInOut(clamp01((f - s1) / Math.max(1, stuck - s1)))) + tug * 60
  const hero = P(walkX, FL, H)
  const pose = act(f, [[s1, 'walkA', 'worried', 'walkB', 10], [stuck, 'pull', 'shocked'], [card, 'pull', 'worried'], [years, 'despair', 'worried'], [doW, 'confident', 'smug'], [exact, 'present', 'smiling']])
  const away = f < doW
  const cardX = 830 - tug * 26, cardY = 1336 + (f >= stuck && f < stuck + 14 ? Math.sin(f) * 8 : 0)
  const yr = 2026 + Math.min(20, Math.max(0, (f - years + 2) / 4))
  const ankle = { x: hero.x + (away ? 22 : -22), y: FL - 36 }
  const k1 = spring(f, doW + 2), k2 = spring(f, doW + 8), k3 = spring(f, exact), k4 = spring(f, steps)
  return <Shot cam={still()}>
    <Bedroom id="hk" t={f} />
    <YearPad x={790} y={360} s={0.9} year={yr} />
    {/* the four steps land on the bed, numbered */}
    <g>
      <Scissors x={690} y={1196} s={0.55 * k1} r={-22} open={0.5 + 0.3 * Math.sin((f - doW) / 4)} o={pop(f, doW + 2, 4)} />
      <Card x={800} y={1180} s={0.27 * k2} r={-6} o={pop(f, doW + 8, 4)} mood="cool" col={[BLUE0, BLUE1]} tag="0%" shadow={false} t={f} />
      <Target x={910} y={1170} s={0.6 * k3} o={pop(f, exact, 4)} hit={pop(f, exact + 6, 10)} />
      <g transform={`translate(1010 1160) rotate(8) scale(${0.28 * k4})`} opacity={pop(f, steps, 4)}>
        <rect x={-120} y={-220} width={240} height={440} rx={40} fill="#23243A" stroke={INK} strokeWidth={12} />
        <rect x={-100} y={-196} width={200} height={392} rx={24} fill="#F6F8FC" />
        <text y={-110} textAnchor="middle" fill={INK} style={BB(46, 2)}>AUTOPAY</text>
        <text y={0} textAnchor="middle" fill={BLUE1} style={BB(90)}>$300</text>
        <circle cy={110} r={54 * pop(f, steps + 8, 10)} fill={GREEN} stroke={INK} strokeWidth={8} />
      </g>
      {['1', '2', '3', '4'].map((n, i) => {
        const k = pop(f, [doW + 4, doW + 10, exact + 2, steps + 2][i], 8)
        return k > 0 ? <g key={n} transform={`translate(${[690, 800, 910, 1010][i]} ${1060 - (i === 3 ? 30 : 0)}) scale(${k * 0.62})`}><circle r={44} fill="#FFFFFF" stroke={INK} strokeWidth={7} /><text y={22} textAnchor="middle" fill={INK} style={BB(64)}>{n}</text></g> : null
      })}
      <Glow id="hk-st" x={850} y={1160} r={300} c={CYAN} o={0.35 * pop(f, steps, 10)} />
    </g>
    {/* the debt card on the floor, chained to your ankle */}
    <Card x={cardX} y={cardY} s={0.8} r={-4 + tug * 6} mood={f < years ? 'smug' : 'grump'} t={f} bal="$6,000" />
    <Chain x0={ankle.x} y0={ankle.y} x1={cardX - 140} y1={cardY + 40} slack={f < stuck ? 0.5 : lerp(0.05, 0.3, clamp01((f - stuck - 12) / 20))} />
    <Cast who="hero" pose={pose} at={hero} f={f} flip={away} />
    <Cuff x={ankle.x} y={ankle.y} s={0.9} />
    {f >= stuck && f < stuck + 16 && [0, 1, 2].map((i) => <path key={i} d={`M${hero.x - 130 - i * 26} ${hero.y - 320 + i * 60} h-70`} stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={1 - (f - stuck) / 16} />)}
    <Burst x={ankle.x} y={ankle.y} r={70} k={(f - stuck) / 14} c={GOLD} />
    <Grade id="hk-g" tint="#6B7BFF" tintO={0.06} vig={0.4} />
  </Shot>
}

// ============================================================ STEP ONE (s2–s5)
const DdStep1: React.FC<PieceProps> = ({ f, c }) => {
  const s2 = c('s2'), s3 = c('s3'), s4 = c('s4'), and1 = c('s4:and'), and2 = c('s4:and#2'), s5 = c('s5')
  const which = cut(f, [[s2, 'title'], [s3, 'stop'], [s4, 'wallet'], [and1, 'phone'], [and2, 'laptop'], [s5, 'tank']])

  if (which === 'title') return <Shot cam={still()}>
    <StepCard id="t1" t={f - s2} k={pop(f, s2, 8)} word="ONE" n="1" neon={CORAL} wall={['#1E1F52', '#2C2468']}>
      <g transform={`rotate(${Math.sin((f - s2) / 6) * 6})`}><Scissors x={0} y={0} s={1.6} r={-12} open={0.4 + 0.4 * Math.abs(Math.sin((f - s2) / 5))} /></g>
      <Card x={240} y={60} s={0.5} r={14} mood="scared" t={f} />
    </StepCard>
    <Grade id="t1g" tint="#6B7BFF" tintO={0.04} vig={0.4} />
  </Shot>

  if (which === 'stop') {
    // # "Stop adding to the balance": purchases fly at the card on the bed; you jump in between, palm out;
    // # they bonk off and drop; the card's balance freezes at $6,000 (pause badge)
    const adding = c('s3:adding'), bal = c('s3:balance')
    const hero = P(470, FL, H)
    const pose = act(f, [[s3, 'stop', 'angry'], [adding + 10, 'crossNoA', 'angry', 'crossNoB', 8], [bal, 'confident', 'smug']])
    const items: Buy[] = ['bag', 'pizza', 'shoe', 'phones', 'pad']
    const cardBal = 6000 + Math.min(1, Math.max(0, (f - s3 + 30) / 30)) * 0 // # frozen: nothing more gets added
    return <Shot cam={still()}>
      <Bedroom id="st" t={f} />
      <Card x={850} y={1110} s={0.72} r={4} mood={f < bal ? 'scared' : 'sad'} t={f} bal={money(cardBal)} />
      {/* pause badge on the balance */}
      <g transform={`translate(750 1200) scale(${spring(f, bal + 2)})`}><circle r={42} fill={BLUE0} stroke={INK} strokeWidth={6} /><rect x={-16} y={-18} width={10} height={36} rx={3} fill="#FFFFFF" /><rect x={6} y={-18} width={10} height={36} rx={3} fill="#FFFFFF" /></g>
      {/* purchases flying in from the left; each bonks off your palm and falls */}
      {items.map((k, i) => {
        const start = s3 - 8 + i * 7, tt = f - start
        if (tt < 0) return null
        const hitT = 14, x = tt < hitT ? lerp(-120, 300, tt / hitT) : 300 - (tt - hitT) * 6, y = tt < hitT ? 760 + i * 70 - Math.sin(tt / hitT * Math.PI) * 60 : 760 + i * 70 + (tt - hitT) ** 2 * 1.6
        return <g key={i}><Purchase kind={k} x={x} y={Math.min(y, 1400)} s={0.9} r={tt * (i % 2 ? 12 : -10)} o={tt > 50 ? 0 : 1} />{tt >= hitT && tt < hitT + 8 && <Burst x={330} y={760 + i * 70} r={60} k={(tt - hitT) / 8} c={GOLD} />}</g>
      })}
      {/* a glowing shield in front of your palm */}
      <ellipse cx={350} cy={940} rx={60} ry={240} fill={CYAN} opacity={0.18 * pop(f, s3, 6)} />
      <Cast who="hero" pose={pose} at={hero} f={f} flip />
      <Grade id="st-g" tint="#6B7BFF" tintO={0.06} vig={0.4} />
    </Shot>
  }

  if (which === 'wallet') {
    // # "Take the card out of your wallet": hallway console; the card rises out of the open wallet into your hand,
    // # then drops into the drawer, which slams shut
    const cardW = c('s4:card'), out = c('s4:out'), wal = c('s4:wallet')
    const hero = P(330, FL, H)
    const pose = act(f, [[s4, 'reachDown', 'thinking'], [out, 'holdUp', 'smug'], [wal + 4, 'reachDown', 'smiling']])
    const hand = handOf(pose, hero)
    const drawer = f < wal ? 0 : f < wal + 10 ? tw(f, wal, 8) : 1 - tw(f, wal + 14, 6)
    let cx = 640, cy = 1090, s = 0.3, r = 0
    if (f >= cardW && f < out) { const k = tw(f, cardW, out - cardW); cy = lerp(1090, 1000, k) }
    else if (f >= out && f < wal) { const p = fly(f, out, 8, 640, 1000, hand.x + 20, hand.y - 20, 60); cx = p.x; cy = p.y; r = -10 * p.t; s = lerp(0.3, 0.42, p.t) }
    else if (f >= wal) { const p = fly(f, wal, 12, hand.x + 20, hand.y - 20, 630, 1230, 80); cx = p.x; cy = p.y; s = lerp(0.42, 0.24, p.t); r = p.t * 40 }
    const inDrawer = f >= wal + 12
    return <Shot cam={still()}>
      <Hallway id="wl" t={f} />
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <Console x={640} drawer={drawer} />
      <Wallet x={640} y={1100} s={0.62} />
      {!inDrawer && <Card x={cx} y={cy} s={s} r={r} mood={f >= wal ? 'scared' : 'smug'} t={f} shadow={false} />}
      {f >= wal + 14 && f < wal + 26 && <Burst x={640} y={1220} r={90} k={(f - wal - 14) / 12} c="#FFFFFF" />}
      <Pill x={800} y={820} text="IN THE DRAWER" k={pop(f, wal + 18, 8)} bg={GOLD} size={50} r={-4} />
      <Grade id="wl-g" tint="#6B7BFF" tintO={0.05} vig={0.4} />
    </Shot>
  }

  if (which === 'phone') {
    // # "and remove it from your phone": your hand holds the phone over the duvet; the coral card in the wallet app
    // # slides off into the trash, a green "Removed" toast pops
    const rem = c('s4:remove'), ph = c('s4:phone')
    const k = tw(f, rem + 2, 14)
    return <Shot cam={still()}>
      <BlanketClose id="ph" t={f} />
      <Phone id="ph1" x={540} y={830} s={1.45} r={-4}>
        <text x={24} y={56} fill={INK} style={IN(30, 800)}>Wallet</text>
        <circle cx={268} cy={44} r={18} fill="#E6EAF2" />
        {/* the blue debit card stays at the back */}
        <g transform="translate(150 230) scale(0.62)"><Card x={0} y={-40} mood="none" col={['#5D6B8A', '#3E4A66']} shadow={false} /></g>
        {/* the coral credit card slides away to the trash */}
        <g transform={`translate(${150 + k * 120} ${280 + k * 210}) rotate(${k * 30}) scale(${0.62 * (1 - k * 0.7)})`} opacity={k > 0.95 ? 0 : 1}><Card x={0} y={0} mood={f > rem ? 'scared' : 'smug'} t={f} shadow={false} /></g>
        {/* trash icon */}
        <g transform={`translate(250 500) scale(${1 + 0.25 * Math.sin(clamp01((f - rem - 14) / 8) * Math.PI)})`}><rect x={-26} y={-24} width={52} height={56} rx={6} fill={RED} stroke={INK} strokeWidth={4} /><rect x={-32} y={-34} width={64} height={12} rx={4} fill={RED} stroke={INK} strokeWidth={4} /><path d="M-10 -12 v32 M10 -12 v32" stroke="#FFFFFF" strokeWidth={4} /></g>
        {/* toast */}
        <g transform={`translate(150 ${lerp(600, 470, pop(f, ph, 8))})`} opacity={pop(f, ph, 8)}>
          <rect x={-120} y={-34} width={210} height={68} rx={34} fill={INK} />
          <circle cx={-84} cy={0} r={18} fill={GREEN} /><path d="M-92 0 l6 6 l12 -12" stroke="#FFFFFF" strokeWidth={4} fill="none" />
          <text x={-56} y={10} fill="#FFFFFF" style={IN(26, 800)}>Removed</text>
        </g>
      </Phone>
      {/* your hand: palm under the phone, thumb over its left edge */}
      <HoldHand x={600} y={1330} s={1.35} r={-4} />
      <path d="M318 1000 q-40 40 -30 120 q10 40 50 30 q20 -30 10 -150z" fill="#22356E" stroke={INK} strokeWidth={7} />
      <Grade id="ph-g" tint="#6B7BFF" tintO={0.05} vig={0.45} />
    </Shot>
  }

  if (which === 'laptop') {
    // # "and your online shopping accounts": laptop on the desk; three shop tabs; on each word the cursor clicks
    // # Remove on the saved coral card and the row vanishes
    const on = c('s4:online'), sh = c('s4:shopping'), ac = c('s4:accounts')
    const clicks = [on, sh, ac]
    const tab = f < sh ? 0 : f < ac ? 1 : 2
    const names = ['SHOPMART', 'BUYBUY', 'QUICKCART']
    const target = clicks[Math.min(2, tab)]
    const removed = (i: number) => f >= clicks[i] + 6
    const cur = { x: lerp(300, 450, tw(f, target - 6, 6)), y: lerp(300, 160, tw(f, target - 6, 6)) }
    return <Shot cam={still()}>
      <DeskNight id="lp" t={f} />
      <Laptop id="lp1" x={540} y={1330} s={1.4}>
        {/* browser chrome + tabs */}
        <rect x={0} y={0} width={560} height={40} fill="#DDE2EC" />
        {names.map((n, i) => <g key={n}><rect x={8 + i * 150} y={6} width={144} height={34} rx={8} fill={i === tab ? '#F6F8FC' : '#C7CEDC'} /><text x={18 + i * 150} y={30} fill={INK} style={IN(14, 800)}>{n}</text></g>)}
        <rect x={0} y={40} width={560} height={44} fill={[CORAL, BLUE0, MINT2][tab]} />
        <text x={20} y={70} fill="#FFFFFF" style={BB(28, 2)}>{names[tab]} · MY ACCOUNT</text>
        <text x={20} y={120} fill={INK} style={IN(20, 800)}>Saved cards</text>
        {/* the saved card row */}
        <g opacity={removed(tab) ? 0.15 : 1}>
          <rect x={20} y={136} width={520} height={70} rx={12} fill="#FFFFFF" stroke="#D0D6E2" strokeWidth={3} />
          <rect x={34} y={150} width={66} height={42} rx={8} fill={CORAL} stroke={INK} strokeWidth={3} />
          <text x={116} y={178} fill={INK} style={IN(18, 700)}>Credit card •••• 4021</text>
          <rect x={420} y={152} width={104} height={38} rx={10} fill={RED} /><text x={472} y={178} textAnchor="middle" fill="#FFFFFF" style={IN(16, 800)}>Remove</text>
        </g>
        {removed(tab) && <g><text x={20} y={250} fill={MINT2} style={IN(18, 800)}>✓ No saved cards</text></g>}
        <rect x={20} y={280} width={520} height={50} rx={10} fill="#EEF1F6" />
        {/* cursor */}
        <path d={`M${cur.x} ${cur.y} l0 34 l9 -8 l7 15 l6 -3 l-7 -14 l12 -1z`} fill="#FFFFFF" stroke={INK} strokeWidth={2.5} />
        <circle cx={cur.x} cy={cur.y} r={18 * clamp01(1 - (f - target) / 6)} fill="none" stroke={RED} strokeWidth={3} opacity={f >= target && f < target + 6 ? 1 : 0} />
      </Laptop>
      {/* the three shop "accounts" icons tick off along the bottom */}
      {names.map((n, i) => <g key={n} transform={`translate(${300 + i * 240} 1390)`}><Check x={0} y={0} s={0.8} k={pop(f, clicks[i] + 6, 8)} /></g>)}
      <Grade id="lp-g" tint="#6B7BFF" tintO={0.04} vig={0.42} />
    </Shot>
  }

  // # "You can't pay off a balance that keeps growing": a glass tank of coral "balance" by the bed; you bail it out
  // # with a bucket, but purchases keep pouring in from a pipe on top, so the level (and the number) keeps rising
  const pay = c('s5:pay'), bal = c('s5:balance'), keeps = c('s5:keeps'), grow = c('s5:growing')
  const level = lerp(0.42, 0.78, clamp01((f - s5) / 80)) + Math.sin((f - s5) / 7) * 0.005
  const amt = 6000 + clamp01((f - s5) / 80) * 900
  const hero = P(300, FL, H)
  const scoop = Math.sin((f - pay) / 6)
  const pose = act(f, [[s5, 'carry', 'worried'], [pay, 'pull', 'worried', 'push', 12], [grow, 'despair', 'shocked']])
  const tank = { x: 600, y: 520, w: 340, h: 900 }
  const items: Buy[] = ['bag', 'pizza', 'shoe', 'phones', 'pad', 'bag']
  return <Shot cam={still()}>
    <Bedroom id="tk" t={f} dim={0.5} />
    {/* pipe on top pouring purchases in */}
    <path d={`M1080 360 H${tank.x + 240} V${tank.y - 40}`} stroke={STEEL} strokeWidth={70} fill="none" />
    <path d={`M1080 360 H${tank.x + 240} V${tank.y - 40}`} stroke={INK} strokeWidth={6} fill="none" opacity={0.6} />
    <rect x={tank.x + 190} y={tank.y - 60} width={100} height={40} rx={8} fill={STEEL} stroke={INK} strokeWidth={6} />
    {items.map((k, i) => { const tt = ((f - s5) + i * 12) % 60; const y = tank.y - 30 + tt * 9; return y < tank.y + tank.h * (1 - level) ? <Purchase key={i} kind={k} x={tank.x + 230 + Math.sin(i) * 20} y={y} s={0.55} r={tt * 6} /> : null })}
    {/* tank */}
    <Shadow x={tank.x + tank.w / 2} y={FL + 4} rx={200} />
    <defs><clipPath id="tk-cl"><rect x={tank.x} y={tank.y} width={tank.w} height={tank.h} rx={30} /></clipPath></defs>
    <rect x={tank.x} y={tank.y} width={tank.w} height={tank.h} rx={30} fill="#CFE6FF" opacity={0.25} />
    <g clipPath="url(#tk-cl)">
      <rect x={tank.x} y={tank.y + tank.h * (1 - level)} width={tank.w} height={tank.h} fill={CORAL} opacity={0.9} />
      <path d={`M${tank.x} ${tank.y + tank.h * (1 - level)} q40 ${-12 + Math.sin((f - s5) / 4) * 6} 85 0 t85 0 t85 0 t85 0`} fill={CORAL2} />
      {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={tank.x + 40 + (i * 37) % 280} cy={tank.y + tank.h - ((f * 3 + i * 90) % (tank.h * level))} r={8} fill="#FFFFFF" opacity={0.35} />)}
    </g>
    <rect x={tank.x} y={tank.y} width={tank.w} height={tank.h} rx={30} fill="none" stroke={INK} strokeWidth={9} />
    <path d={`M${tank.x + 34} ${tank.y + 60} V${tank.y + tank.h - 80}`} stroke="#FFFFFF" strokeWidth={14} opacity={0.5} strokeLinecap="round" />
    {/* measuring marks + live balance */}
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${tank.x + tank.w - 50} ${tank.y + 100 + i * 100} h36`} stroke={INK} strokeWidth={5} />)}
    <g transform={`translate(${tank.x + tank.w / 2} ${tank.y + tank.h * (1 - level) - 60})`}><rect x={-120} y={-40} width={240} height={76} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><text y={22} textAnchor="middle" fill={CORAL2} style={BB(60, 1)}>{money(amt)}</text></g>
    <g transform={`translate(${tank.x + tank.w + 20} ${tank.y + tank.h * (1 - level) - 120})`} opacity={pop(f, keeps, 8)}><path d="M0 40 V-30 M-24 -6 L0 -34 L24 -6" stroke={RED} strokeWidth={14} strokeLinecap="round" fill="none" /></g>
    {/* tap at the bottom where you bail out */}
    <rect x={tank.x - 60} y={tank.y + tank.h - 120} width={70} height={40} rx={8} fill={STEEL} stroke={INK} strokeWidth={6} />
    {f > pay && <path d={`M${tank.x - 60} ${tank.y + tank.h - 90} q-30 20 -40 ${70 + scoop * 6}`} stroke={CORAL} strokeWidth={16} fill="none" strokeLinecap="round" />}
    <Cast who="hero" pose={pose} at={hero} f={f} />
    {/* the bucket in your hands */}
    {(() => { const h = handOf(pose, hero); return <g transform={`translate(${h.x + 30} ${h.y + 30}) rotate(${scoop * 6})`}><path d="M-50 -40 L-38 50 H38 L50 -40Z" fill={STEEL} stroke={INK} strokeWidth={6} /><ellipse cx={0} cy={-40} rx={50} ry={12} fill={CORAL} stroke={INK} strokeWidth={5} /></g> })()}
    <Pill x={770} y={tank.y - 130} text="KEEPS GROWING" k={pop(f, grow, 8)} bg={RED} ink="#FFFFFF" size={52} />
    <Grade id="tk-g" tint="#6B7BFF" tintO={0.06} vig={0.42} />
  </Shot>
}

export const CCDEBT_A = [
  makePiece('dd-hook', 'Credit-card Hero Explains: night bedroom, a grumpy coral card ($6,000) chained to your ankle yanks you back; the YEAR pad tears 2026→2046; four numbered step props land on the bed',
    { canvas: 'tall', mood: 'dark', Component: DdHook, beats: beat('s1', ['', 'stuck', 'card', 'years', 'do', 'exact', 'steps']),
      scenes: [S('s1', 'chained to the card', ['bedroom', 'rainy night window', 'fairy lights', 'bed', 'nightstand lamp', 'year pad', 'debt card', 'chain', 'cuff', 'scissors', '0% card', 'target', 'autopay phone'])],
      sfx: [['s1:stuck', 'thud', 0.5], ['s1:steps', 'pop', 0.45]] }),
  makePiece('dd-step1', 'Step one: neon STEP ONE card; purchases bonk off your palm and the balance freezes; card out of the wallet into the drawer; removed from the phone wallet; removed from three shop accounts; a balance tank keeps filling while you bail',
    { canvas: 'tall', mood: 'dark', Component: DdStep1,
      beats: [...beat('s2', ['']), ...beat('s3', ['', 'adding', 'balance']), ...beat('s4', ['', 'card', 'out', 'wallet', 'and', 'remove', 'phone', 'and#2', 'online', 'shopping', 'accounts']), ...beat('s5', ['', 'pay', 'balance', 'keeps', 'growing'])],
      scenes: [S('s2', 'step one card', ['neon sign', 'brick wall', 'scissors', 'debt card']), S('s3', 'stop adding', ['bedroom', 'hero palm', 'purchases', 'debt card', 'pause badge']), S('s4', 'card out of wallet', ['hallway', 'door', 'mirror', 'coat rack', 'console', 'wallet', 'drawer']), S('s4:and', 'remove from phone', ['duvet', 'hand', 'phone', 'wallet app', 'trash']), S('s4:and#2', 'remove from shops', ['desk', 'pegboard', 'lamp', 'laptop', 'shop tabs', 'remove button']), S('s5', 'balance keeps growing', ['bedroom', 'glass tank', 'pipe', 'purchases', 'bucket', 'balance'])],
      sfx: [['s2', 'riser', 0.3], ['s3', 'thump', 0.45], ['s4:wallet', 'thud', 0.4], ['s4:remove', 'swish', 0.35], ['s4:online', 'click', 0.4], ['s4:shopping', 'click', 0.4], ['s4:accounts', 'click', 0.4], ['s5:growing', 'glitch', 0.25]] }),
]
