// ============================================================
// SHORT — "Why Supermarkets Put the Milk at the Back" (2026-11-17)
// Own world: a bright fluorescent supermarket — mint shelving, cream
// tiles, candy-coloured products, the milk glowing cold blue at the
// far end. Visual hook (r100/r110): frame 0 is an ENDLESS aisle in
// deep one-point perspective, a tiny you at the entrance with an empty
// basket and the milk carton glowing at the vanishing point; products
// leap off the shelves into the basket until it overflows ("full bag").
// Sourced: Hui, Inman, Huang, Suher (J. Marketing 2013, RFID paths:
// ~1,400 ft per trip, ~$1 per extra 55 ft, $21.29 vs $13.83 coupon
// test); Bell, Corsten, Knox (Wharton, 2,945 Dutch shoppers: ~3
// unplanned items on trips that have any, efficient shoppers 82%
// fewer); FMI 2024 (31,795 items per supermarket).
// House rules: no camera zoom, nothing covering anything, short labels
// only, safe area x 60–940, y 220–1270.
// ============================================================
import React from 'react'
import { arc, easeInOut, easeOut, lerp, on, P, pop, span, Vignette } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Prop, TallStage, W, H } from '../shorts/tall'
import { Coin, CoinStream, Flash, Headline, Person, Sky, win, type Beat } from '../shorts/hooks1117'
import { Label } from '../charts'

const CX = 500
const MINT = '#3FB8A6', MINT2 = '#2A8C7E', TILE = '#F4F1E8', TILE2 = '#E2DDCF', COLD = '#7FD3FF', INK = '#1E2A3A'
const GOODS = ['#F25C54', '#F7B32B', '#4ECDC4', '#7B61FF', '#FF8FAB', '#8BD448', '#FF9F1C', '#5DA9E9']

// ------------------------------------------------------------ the objects of this film
// # a milk carton (gable top), optional glow
const Milk: React.FC<{ x: number; y: number; s?: number; glow?: number; o?: number }> = ({ x, y, s = 1, glow = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {glow > 0 && <circle r={150} fill={COLD} opacity={0.35 * glow} />}
    <path d="M-50 -60 L-50 90 L50 90 L50 -60 L30 -100 L-30 -100 Z" fill="#FFFFFF" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-30 -100 L30 -100 L30 -114 L-30 -114 Z" fill="#DDE8F2" stroke={INK} strokeWidth={4} />
    <rect x={-50} y={-10} width={100} height={52} fill={COLD} />
    <text y={26} textAnchor="middle" fill={INK} style={{ font: '400 40px "Bebas Neue"', letterSpacing: 2 }}>MILK</text>
  </g>
)
// # a product box / jar / bottle in one of the candy colours
const Good: React.FC<{ x: number; y: number; s?: number; k: number; o?: number; r?: number }> = ({ x, y, s = 1, k, o = 1, r = 0 }) => {
  const c = GOODS[k % GOODS.length], kind = k % 3
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
      {kind === 0 && <g><rect x={-26} y={-60} width={52} height={60} rx={6} fill={c} /><rect x={-26} y={-44} width={52} height={14} fill="#FFFFFF" opacity={0.55} /></g>}
      {kind === 1 && <g><rect x={-22} y={-50} width={44} height={50} rx={14} fill={c} /><rect x={-14} y={-62} width={28} height={14} rx={4} fill={INK} opacity={0.7} /></g>}
      {kind === 2 && <g><path d="M-14 -70 H14 V-52 Q28 -44 28 -28 V0 H-28 V-28 Q-28 -44 -14 -52 Z" fill={c} /><rect x={-28} y={-30} width={56} height={14} fill="#FFFFFF" opacity={0.5} /></g>}
    </g>
  )
}
// # a shopping basket (fill 0 → 1 piles goods up out of it)
const Basket: React.FC<{ x: number; y: number; s?: number; fill?: number; f: number }> = ({ x, y, s = 1, fill = 0, f }) => {
  const n = Math.round(12 * fill)
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {Array.from({ length: n }, (_, k) => <Good key={k} x={-60 + (k % 4) * 40} y={-40 - Math.floor(k / 4) * 46 + Math.sin(f / 5 + k) * 2} s={0.8} k={k + 3} r={(k % 2 ? 8 : -8)} />)}
      <path d="M-100 -40 L100 -40 L80 60 L-80 60 Z" fill="#E94F4F" stroke="#A92F2F" strokeWidth={5} strokeLinejoin="round" />
      {[-60, -20, 20, 60].map((d) => <path key={d} d={`M${d} -34 L${d * 0.8} 54`} stroke="#A92F2F" strokeWidth={4} />)}
      <path d="M-80 -40 Q0 -150 80 -40" stroke="#A92F2F" strokeWidth={9} fill="none" />
    </g>
  )
}
// # one-point perspective aisle: two shelf walls converging on a vanishing point (vx, vy)
const Aisle: React.FC<{ f: number; vx?: number; vy?: number; lit?: number; litFrom?: number }> = ({ f, vx = CX, vy = 520, lit = 0, litFrom = 0 }) => {
  const rows = 6
  return (
    <g>
      {/* # floor tiles converging */}
      <path d={`M0 1320 L${vx - 40} ${vy + 60} L${vx + 40} ${vy + 60} L1080 1320 Z`} fill={TILE} />
      {Array.from({ length: 9 }, (_, k) => { const t = Math.pow(k / 9, 1.8); const y = lerp(vy + 60, 1320, t); const half = lerp(40, 540, t); return <path key={k} d={`M${vx - half} ${y} H${vx + half}`} stroke={TILE2} strokeWidth={3} /> })}
      {[-3, -2, -1, 0, 1, 2, 3].map((k) => <path key={k} d={`M${vx + k * 12} ${vy + 60} L${vx + k * 180} 1320`} stroke={TILE2} strokeWidth={3} />)}
      {/* # the two shelf walls */}
      {[-1, 1].map((side) => {
        const outer = side < 0 ? 0 : 1080
        return <g key={side}>
          <path d={`M${outer} 180 L${vx + side * 40} ${vy - 40} L${vx + side * 40} ${vy + 60} L${outer} 1320 Z`} fill={MINT} />
          {Array.from({ length: rows }, (_, r) => {
            const t0 = r / rows, t1 = (r + 1) / rows
            const yA = lerp(180, 1320, t0), yB = lerp(180, 1320, t1)
            return <g key={r}>
              <path d={`M${outer} ${yB} L${vx + side * 40} ${lerp(vy - 40, vy + 60, t1)}`} stroke={MINT2} strokeWidth={6} />
              {/* # products along this shelf, getting smaller into the distance; they light up in a wave on "hundreds" */}
              {Array.from({ length: 9 }, (_, j) => {
                const d = Math.pow(j / 9, 0.8)
                const x = lerp(outer + side * -40, vx + side * 60, d)
                const yb = lerp(yB, lerp(vy - 40, vy + 60, t1), d) - 4
                const sc = lerp(0.9, 0.12, d)
                const glow = lit > 0 ? on(f, litFrom + j * 2 + r, 4) : 0
                return <g key={j}>
                  {glow > 0 && <circle cx={x} cy={yb - 30 * sc} r={46 * sc} fill="#FFF6B0" opacity={0.6 * glow} />}
                  <Good x={x} y={yb} s={sc} k={j + r * 3 + (side > 0 ? 5 : 0)} />
                  {j % 3 === 1 && sc > 0.3 && <g transform={`translate(${x} ${yb + 12 * sc}) scale(${sc})`}><rect x={-22} y={-2} width={44} height={20} rx={3} fill="#FFE14D" /></g>}
                </g>
              })}
            </g>
          })}
        </g>
      })}
      {/* # the back wall with the cold milk fridge */}
      <rect x={vx - 40} y={vy - 40} width={80} height={100} fill="#BFE6F5" />
      <rect x={vx - 40} y={vy - 40} width={80} height={100} fill={COLD} opacity={0.4 + 0.15 * Math.sin(f / 6)} />
      {/* # ceiling lights */}
      {Array.from({ length: 5 }, (_, k) => { const t = Math.pow(k / 5, 1.6); return <rect key={k} x={vx - lerp(10, 160, t)} y={lerp(vy - 70, 230, t)} width={lerp(20, 320, t)} height={lerp(3, 16, t)} rx={6} fill="#FFFFFF" opacity={0.85} /> })}
    </g>
  )
}

// ============================================================ 1) HOOK — the endless aisle (s1–s4)
// s1 "You go in for just milk, and you walk out with a full bag."  s2 "So why is the milk always at the very back?" (central)
// s3 "Because on your way to the milk, you pass hundreds of things you didn't plan to buy."
// s3b "And the longer you walk to reach it, the more you end up buying."  s4 "Here's the secret behind this trick."
const MkHook: React.FC<PieceProps> = ({ f, c }) => {
  const milk = c('s1:milk'), walk = c('s1:walk'), full = c('s1:full'), bag = c('s1:bag')
  const s2 = c('s2'), why = c('s2:why'), back = c('s2:back')
  const s3 = c('s3'), pass = c('s3:pass'), hundreds = c('s3:hundreds'), plan = c('s3:plan'), buy = c('s3:buy')
  const s3b = c('s3b'), longer = c('s3b:longer'), reach = c('s3b:reach'), more = c('s3b:more'), buying = c('s3b:buying')
  const s4 = c('s4'), secret = c('s4:secret'), trick = c('s4:trick')
  // # the tiny you walks into the aisle; the basket fills as products leap in (frame 0 is already mid-leap)
  const step = easeInOut(span(f, -20, s2))
  const youY = lerp(1270, 1230, step), youS = lerp(0.85, 0.72, step) // # owner 2026-11-18: characters bigger
  const fillA = Math.min(1, 0.15 + 0.85 * easeOut(span(f, -10, bag + 6)))
  const youBeats: Beat[] = [[0, 'walkA', 'smiling', 'walkB', 12], [full, 'carry', 'shocked'], [s2, 'think', 'thinking'], [s3, 'point', 'thinking'], [s3b, 'walkA', 'worried', 'walkB', 12], [s4, 'lookFar', 'thinking']]
  // # s3b: two meters grow together on the left: DISTANCE and BASKET
  const meter = easeInOut(span(f, longer - 4, buying + 10))
  return (
    <g>
      <TallStage id="mkh" f={f} />
      <Sky id="mkh" top="#FDFBF3" bottom="#EDE7D6" />
      <Aisle f={f} lit={on(f, hundreds - 4, 4)} litFrom={hundreds - 4} />
      {/* # the milk at the vanishing point — glows on "milk", pulses with a ? on the central question */}
      <Milk x={CX} y={490} s={0.42 * (1 + 0.25 * on(f, back, 8))} glow={Math.max(on(f, milk, 6), 0.4)} />
      <g opacity={on(f, why, 6) * (1 - on(f, s3, 6))} transform={`translate(${CX} ${lerp(420, 380, on(f, why, 10))}) scale(${pop(f, why)})`}><Prop id="question" x={0} y={0} size={110} f={f} /></g>
      {/* # products leap off the shelves into your basket (non-stop until "bag", then again on "buying") */}
      {Array.from({ length: 10 }, (_, k) => {
        const at = (k < 6 ? -24 + k * 8 : more - 8 + (k - 6) * 5)
        const t = easeInOut(span(f, at, at + 16))
        if (t <= 0 || t >= 1) return null
        const from = { x: k % 2 ? 140 + k * 10 : 880 - k * 10, y: 620 + (k % 3) * 120 }
        const p = arc(from, { x: CX + 70, y: youY - 150 * youS }, t, 180)
        return <Good key={k} x={p.x} y={p.y} s={0.9} k={k} r={t * 360} />
      })}
      <Person f={f} who="buyer" beats={youBeats} x={CX - 60} y={youY} s={youS} />
      <Basket x={CX + 70} y={youY - 130 * youS} s={youS * 1.1} fill={Math.min(1, fillA + 0.4 * on(f, more, 20))} f={f} />
      {/* # s3: "hundreds of things you didn't plan to buy" — a running count tag */}
      <g opacity={on(f, hundreds, 6) * (1 - on(f, s3b, 6))} transform={`translate(800 ${lerp(1080, 1040, on(f, hundreds, 10))}) rotate(4) scale(${pop(f, hundreds)})`}>
        <rect x={-130} y={-56} width={260} height={112} rx={18} fill="#FFE14D" stroke={INK} strokeWidth={5} />
        <text y={22} textAnchor="middle" fill={INK} style={{ font: '400 74px "Bebas Neue"' }}>{Math.round(lerp(10, 300, easeOut(span(f, hundreds, buy + 4))))}+</text>
      </g>
      {/* # s3b: DISTANCE and BASKET meters rising together */}
      <g opacity={on(f, s3b, 6) * (1 - on(f, s4, 6))}>
        {[['WALK', COLD, 0], ['BUY', '#F25C54', 1]].map(([t, col, k]) => (
          <g key={t as string} transform={`translate(${150 + (k as number) * 150} 1180)`}>
            <rect x={-46} y={-420} width={92} height={420} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={4} opacity={0.9} />
            <rect x={-38} y={-lerp(10, 412, (k as number) === 0 ? on(f, reach, 30) * meter : meter)} width={76} height={lerp(10, 412, (k as number) === 0 ? on(f, reach, 30) * meter : meter)} rx={10} fill={col as string} />
            <text y={56} textAnchor="middle" fill={INK} style={{ font: '400 50px "Bebas Neue"' }}>{t as string}</text>
          </g>
        ))}
      </g>
      {/* # s4: the secret — a magnifier swings over the aisle floor where the path runs */}
      <g opacity={on(f, secret, 6)} transform={`translate(${lerp(820, 700, easeOut(span(f, secret, secret + 14)))} 860) rotate(-25) scale(${pop(f, secret)})`}><Prop id="magnifier" x={0} y={0} size={260} f={f} /></g>
      <Flash f={f} at={full} col="#FFE14D" k={0.18} />
      <Headline f={f} y={300} lines={[[milk, 'JUST MILK…', INK, 120], [full, 'A FULL BAG', '#E94F4F', 140], [why, 'WHY AT THE BACK?', INK, 116], [hundreds, 'HUNDREDS OF THINGS', INK, 104], [longer, 'WALK MORE = BUY MORE', '#E94F4F', 96], [secret, 'THE SECRET', INK, 140]]} />
      <Vignette id="mkh" w={W} h={H} />
    </g>
  )
}

// ============================================================ 2) THE STORE (s5–s7): 32,000 products, the milk at the far corner, eyes everywhere
const MkStore: React.FC<PieceProps> = ({ f, c }) => {
  const s5 = c('s5'), avg = c('s5:average'), n32 = c('s5:32000'), products = c('s5:products')
  const s6 = c('s6'), far = c('s6:far'), get = c('s6:get'), pass = c('s6:pass'), shelf2 = c('s6:shelf')
  const s7 = c('s7'), further = c('s7:further'), shelves = c('s7:shelves'), things = c('s7:things'), eye = c('s7:eye')
  const A = win(f, s5 - 6, s6), B = on(f, s6, 6)
  // # A: a wall of products filling the screen, tile by tile, counter running to ~32,000
  const fillWall = easeOut(span(f, s5, products + 10))
  const count = Math.round(lerp(0, 31795, fillWall))
  // # B: the store seen from above — entrance at the bottom, the milk at the far top corner, your path snaking past aisles
  const path = easeInOut(span(f, get, shelf2 + 30))
  const aisles = [0, 1, 2, 3, 4]
  const pathPts = [[160, 1180], [160, 980], [380, 980], [380, 760], [600, 760], [600, 540], [820, 540], [820, 380]]
  const segs = pathPts.length - 1
  const at = path * segs, si = Math.min(segs - 1, Math.floor(at)), st = at - si
  const youX = lerp(pathPts[si][0], pathPts[si + 1][0], st), youY = lerp(pathPts[si][1], pathPts[si + 1][1], st)
  return (
    <g>
      <TallStage id="mks" f={f} />
      <Sky id="mks" top="#FDFBF3" bottom="#EDE7D6" />
      <g opacity={A}>
        {Array.from({ length: 64 }, (_, k) => {
          const show = on(f, s5 + k * 0.6, 4)
          return show > 0 ? <Good key={k} x={330 + (k % 8) * 80} y={520 + Math.floor(k / 8) * 100} s={0.85 * show} k={k * 7} /> : null
        })}
        <g opacity={on(f, n32 - 4, 6)} transform={`translate(${CX + 120} 420) scale(${pop(f, n32 - 4)})`}>
          <rect x={-250} y={-70} width={500} height={130} rx={20} fill={INK} />
          <text y={36} textAnchor="middle" fill="#FFE14D" style={{ font: '400 108px "Bebas Neue"', letterSpacing: 2 }}>{count.toLocaleString('en-US')}</text>
        </g>
        <Person f={f} who="buyer" beats={[[s5, 'shock', 'shocked'], [products, 'shrug', 'worried']]} x={140} y={1270} s={0.8} />
      </g>
      <g opacity={B}>
        {/* # floor plan from above */}
        <rect x={80} y={300} width={840} height={960} rx={20} fill={TILE} stroke={INK} strokeWidth={6} />
        {aisles.map((k) => <rect key={k} x={250 + (k % 3) * 220} y={380 + Math.floor(k / 3) * 220 + (k % 2) * 110} width={150} height={150} rx={10} fill={MINT} opacity={0.85} />)}
        {Array.from({ length: 20 }, (_, k) => <rect key={k} x={262 + (k % 4) * 34 + (Math.floor(k / 4) % 3) * 220} y={392 + Math.floor(k / 12) * 330 + (k % 3) * 40} width={24} height={24} rx={4} fill={GOODS[k % 8]} />)}
        {/* # the entrance (bottom left) and the milk fridge (top right corner) */}
        <rect x={100} y={1220} width={130} height={40} fill="#E94F4F" /><Label x={165} y={1215} text="IN" size={44} font="Bebas Neue" color={INK} />
        <rect x={780} y={310} width={130} height={56} rx={8} fill={COLD} /><g transform="translate(845 338)"><Milk x={0} y={0} s={0.32} glow={on(f, far, 8)} /></g>
        {/* # the walking path, drawn as dashes behind you */}
        <polyline points={pathPts.slice(0, si + 2).map(([x, y], i) => i === si + 1 ? `${youX},${youY}` : `${x},${y}`).join(' ')} fill="none" stroke="#E94F4F" strokeWidth={10} strokeDasharray="22 16" strokeLinecap="round" opacity={on(f, get, 6)} />
        <circle cx={youX} cy={youY} r={26} fill="#E94F4F" stroke="#FFFFFF" strokeWidth={6} />
        {/* # s7: on "things… eye", sparkles pop on the aisles you pass */}
        {aisles.map((k) => <g key={k} opacity={on(f, things + k * 3, 4) * (1 - on(f, things + k * 3 + 20, 8))}><circle cx={325 + (k % 3) * 220} cy={455 + Math.floor(k / 3) * 220 + (k % 2) * 110} r={60} fill="#FFF6B0" opacity={0.7} /></g>)}
        <g opacity={on(f, eye, 6)} transform={`translate(${youX + 70} ${youY - 70}) scale(${pop(f, eye)})`}>
          <path d="M-46 0 Q0 -36 46 0 Q0 36 -46 0 Z" fill="#FFFFFF" stroke={INK} strokeWidth={5} /><circle cx={10 * Math.sin(f / 4)} r={14} fill={INK} />
        </g>
        <g opacity={on(f, further, 6)}><Label x={CX} y={1300} text={`${Math.round(lerp(0, 1400, path))} FT`} size={70} font="Bebas Neue" color={INK} /></g>
      </g>
      <Headline f={f} y={300} lines={[[avg, '', INK], [n32, 'PRODUCTS', INK, 110], [s6, '', INK], [far, 'THE FAR CORNER', INK, 116], [pass, 'SHELF AFTER SHELF', INK, 110], [shelves, '', INK], [things, 'EVERYTHING CATCHES YOUR EYE', INK, 84]]} />
      <Vignette id="mks" w={W} h={H} />
    </g>
  )
}

// ============================================================ 3) THE TRACKING STUDY (s8–s11b): radio tags, 1,400 ft = 4 football fields, $1 per 55 ft
const MkTrack: React.FC<PieceProps> = ({ f, c }) => {
  const s8 = c('s8'), researchers = c('s8:researchers'), measured = c('s8:measured'), tracked = c('s8:tracked'), path = c('s8:path'), market = c('s8:supermarket'), radio = c('s8:radio'), tags = c('s8:tags')
  const s9 = c('s9'), walked = c('s9:walked'), n1400 = c('s9:1400'), trip = c('s9:trip'), four = c('s9:four'), fields = c('s9:fields')
  const s10 = c('s10'), extra = c('s10:extra'), n55 = c('s10:55'), one = c('s10:1'), planned = c('s10:planned')
  const s10b = c('s10b'), small = c('s10b:small'), every = c('s10b:every'), week = c('s10b:week')
  const s11 = c('s11'), back = c('s11:back'), shelf = c('s11:shelf'), fills = c('s11:fills'), basket = c('s11:basket')
  const s11b = c('s11b'), big = c('s11b:big'), stuff = c('s11b:stuff'), snack = c('s11b:snack'), drink = c('s11b:drink'), offer = c('s11b:offer'), aisle = c('s11b:aisle')
  // # B holds until "extra" so the football fields stay fully visible while they are named
  const A = win(f, s8 - 6, s9), B = win(f, s9, extra), Cc = win(f, extra - 6, s11), D = on(f, s11, 6)
  const ping = (k: number) => 0.5 + 0.5 * Math.sin(f / 3 + k)
  return (
    <g>
      <TallStage id="mkt" f={f} />
      <Sky id="mkt" top="#EAF6F3" bottom="#D5EBE5" />
      <g opacity={A}>
        {/* # a trolley with a radio tag beeping, leaving a dotted trail through the aisles */}
        {[0, 1, 2].map((k) => <rect key={k} x={110 + k * 300} y={560} width={180} height={520} rx={12} fill={MINT} opacity={0.8} />)}
        {Array.from({ length: 30 }, (_, k) => { const t = k / 30; const show = on(f, tracked + k * 1.2, 3); return <circle key={k} cx={lerp(160, 700, t)} cy={1150 - Math.sin(t * Math.PI * 3) * 90} r={8} fill="#E94F4F" opacity={show} /> })}
        <g transform={`translate(${lerp(160, 700, easeInOut(span(f, tracked, tags + 20)))} ${1120})`}>
          <rect x={-60} y={-60} width={120} height={70} rx={8} fill="none" stroke={INK} strokeWidth={7} /><circle cx={-40} cy={26} r={12} fill={INK} /><circle cx={40} cy={26} r={12} fill={INK} />
          <g opacity={on(f, radio - 4, 6)}><rect x={-10} y={-110} width={20} height={50} fill={INK} />{[1, 2, 3].map((r) => <circle key={r} cx={0} cy={-114} r={r * 22} fill="none" stroke={COLD} strokeWidth={5} opacity={ping(r)} />)}</g>
        </g>
        <g opacity={on(f, researchers, 6)} transform={`translate(${CX} 440) scale(${pop(f, researchers)})`}><Prop id="magnifier" x={-120} y={0} size={150} f={f} /><Prop id="chart-board" x={110} y={0} size={170} f={f} /></g>
        <g opacity={on(f, market, 6)} transform={`translate(800 470) scale(${pop(f, market)})`}><Prop id="shop-mini" x={0} y={0} size={170} f={f} /></g>
        <g opacity={on(f, measured, 6)}><Person f={f} who="investor" beats={[[researchers, 'explain', 'smiling'], [path, 'point', 'thinking']]} x={900} y={1270} s={0.78} flip /></g>
      </g>
      <g opacity={B}>
        {/* # 1,400 feet laid out as four-plus football fields stacked up the screen */}
        {[0, 1, 2, 3, 4].map((k) => {
          const show = on(f, (k < 4 ? four : fields) + k * 3, 6)
          const part = k === 4 ? 0.67 : 1
          return <g key={k} opacity={show} transform={`translate(${CX + 70} ${1150 - k * 150})`}>
            <rect x={-360} y={-60} width={720 * part} height={120} fill="#4CAF50" stroke="#FFFFFF" strokeWidth={5} />
            {Array.from({ length: Math.round(9 * part) }, (_, j) => <path key={j} d={`M${-360 + (j + 1) * 72} -60 V60`} stroke="#FFFFFF" strokeWidth={3} opacity={0.7} />)}
          </g>
        })}
        <g opacity={on(f, n1400, 6)} transform={`translate(${CX} 420) scale(${pop(f, n1400)})`}>
          <rect x={-240} y={-70} width={480} height={130} rx={20} fill={INK} />
          <text y={36} textAnchor="middle" fill="#FFE14D" style={{ font: '400 104px "Bebas Neue"' }}>1,400 FEET</text>
        </g>
        <Person f={f} who="buyer" beats={[[s9, 'walkA', 'smiling', 'walkB', 12], [trip, 'shock', 'shocked']]} x={120} y={1270} s={0.78} />
      </g>
      <g opacity={Cc}>
        {/* # every 55 feet → a dollar coin drops into the basket */}
        <path d="M120 1100 H880" stroke="#E94F4F" strokeWidth={10} strokeDasharray="22 16" />
        {[0, 1, 2, 3, 4].map((k) => <g key={k}><path d={`M${160 + k * 170} 1080 V1120`} stroke={INK} strokeWidth={6} /><g opacity={on(f, n55, 6)}><Label x={160 + k * 170} y={1170} text="55 FT" size={40} font="Bebas Neue" color={INK} /></g></g>)}
        {[0, 1, 2, 3, 4].map((k) => { const at = one - 2 + k * 5; const t = easeOut(span(f, at, at + 10)); return t > 0 ? <Coin key={k} x={160 + k * 170} y={lerp(700, 1010, t)} s={0.9} spin={t * 6} /> : null })}
        <Basket x={CX} y={780} s={1.1} fill={on(f, planned, 20) * 0.6} f={f} />
        {/* # "week after week": a calendar's pages flip */}
        <g opacity={on(f, s10b, 6)} transform={`translate(830 560) scale(${pop(f, s10b)})`}>
          <rect x={-90} y={-90} width={180} height={180} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><rect x={-90} y={-90} width={180} height={44} fill="#E94F4F" />
          <text y={50} textAnchor="middle" fill={INK} style={{ font: '400 90px "Bebas Neue"' }}>{f >= week ? Math.min(52, 1 + Math.floor((f - week) / 3)) : 1}</text>
        </g>
        <g opacity={on(f, every, 6)}><Label x={830} y={700} text="EVERY TRIP" size={46} font="Bebas Neue" color={INK} /></g>
      </g>
      <g opacity={D}>
        {/* # the walk to the milk and back: the basket fills with small things — snack, drink, the offer at the end of the aisle */}
        <rect x={80} y={540} width={160} height={620} rx={10} fill={MINT} />
        <Milk x={CX} y={560} s={0.6} glow={on(f, back, 8)} />
        <Basket x={CX} y={1130} s={1.2} fill={lerp(0.4, 1, on(f, fills, 20))} f={f} />
        {/* # 'not big stuff': a big boxed item appears and is crossed out */}
        <g opacity={on(f, big, 6) * (1 - on(f, snack, 6))} transform={`translate(${CX} 830) scale(${pop(f, big)})`}><rect x={-120} y={-110} width={240} height={200} rx={12} fill="#B98B5E" stroke={INK} strokeWidth={5} /><path d="M-120 -40 H120" stroke={INK} strokeWidth={4} /><g opacity={on(f, stuff, 4)}><path d="M-150 -140 L150 120 M150 -140 L-150 120" stroke="#E94F4F" strokeWidth={16} strokeLinecap="round" /></g></g>
        <g opacity={on(f, snack, 6)} transform={`translate(360 ${lerp(760, 820, on(f, snack, 10))}) scale(${pop(f, snack) * 1.6})`}><Good x={0} y={0} k={0} /></g>
        <g opacity={on(f, drink, 6)} transform={`translate(660 ${lerp(760, 820, on(f, drink, 10))}) scale(${pop(f, drink) * 1.6})`}><Good x={0} y={0} k={2} /></g>
        <g opacity={on(f, offer, 6)} transform={`translate(${CX} ${lerp(780, 820, on(f, offer, 10))}) rotate(-6) scale(${pop(f, offer)})`}>
          <path d="M-110 -50 H110 V50 H-110 Z" fill="#FFE14D" stroke={INK} strokeWidth={5} /><text y={22} textAnchor="middle" fill="#E94F4F" style={{ font: '400 68px "Bebas Neue"' }}>OFFER!</text>
        </g>
        <Person f={f} who="buyer" beats={[[s11, 'carry', 'smiling'], [basket, 'shrug', 'worried'], [aisle, 'oops', 'shocked']]} x={850} y={1270} s={0.8} flip />
      </g>
      <Headline f={f} y={300} lines={[[researchers, 'RESEARCHERS TRACKED IT', INK, 92], [s9, '', INK], [fields, '4+ FOOTBALL FIELDS', INK, 104], [n55, 'EVERY 55 FT = $1', '#E94F4F', 110], [small, 'SMALL?', INK, 130], [week, 'WEEK AFTER WEEK', INK, 110], [fills, 'YOUR BASKET FILLS', INK, 110], [snack, '', INK]]} />
      <Vignette id="mkt" w={W} h={H} />
    </g>
  )
}

// ============================================================ 4) THE COUPON TEST (s12–s14): a long detour → $21, close by → $14
const MkCoupon: React.FC<PieceProps> = ({ f, c }) => {
  const s12 = c('s12'), test = c('s12:test'), coupon = c('s12:coupon'), longer = c('s12:longer'), detour = c('s12:detour'), n21 = c('s12:21'), shopping = c('s12:shopping')
  const s13 = c('s13'), close = c('s13:close'), n14 = c('s13:14')
  const s14 = c('s14'), store = c('s14:store'), kind = c('s14:kind'), difference = c('s14:difference'), far = c('s14:far'), walk = c('s14:walk')
  const loop = easeInOut(span(f, detour - 6, n21 + 4)), hop = easeInOut(span(f, close - 4, n14))
  // # a long looping route on the left, a short hop on the right
  const longPts = Array.from({ length: 40 }, (_, k) => { const t = k / 39; return [320 + Math.sin(t * Math.PI * 4) * 130, lerp(1180, 560, t)] })
  const shown = Math.max(1, Math.round(loop * 39))
  return (
    <g>
      <TallStage id="mkc" f={f} />
      <Sky id="mkc" top="#FFF7EC" bottom="#F3E2CA" />
      <path d="M540 470 V1240" stroke={INK} strokeWidth={4} strokeDasharray="12 12" opacity={0.3} />
      {/* # LEFT: coupon → long detour → a tall $21 receipt */}
      <g opacity={on(f, coupon, 6)} transform={`translate(320 ${lerp(500, 470, on(f, coupon, 10))}) rotate(-6) scale(${pop(f, coupon)})`}>
        <rect x={-110} y={-56} width={220} height={112} rx={10} fill="#FFFFFF" stroke="#E94F4F" strokeWidth={5} strokeDasharray="14 8" /><text y={20} textAnchor="middle" fill="#E94F4F" style={{ font: '400 56px "Bebas Neue"' }}>COUPON</text>
      </g>
      <polyline points={longPts.slice(0, shown).map(([x, y]) => `${x},${y}`).join(' ')} fill="none" stroke="#E94F4F" strokeWidth={10} strokeLinecap="round" opacity={on(f, longer, 6)} />
      <g opacity={on(f, n21, 6)} transform={`translate(350 ${lerp(1000, 960, on(f, n21, 12))}) scale(${pop(f, n21) * 0.9})`}>
        <path d="M-110 -170 H110 V170 L80 154 L50 170 L20 154 L-10 170 L-40 154 L-70 170 L-110 154 Z" fill="#FFFFFF" stroke={INK} strokeWidth={4} />
        <text y={40} textAnchor="middle" fill="#E94F4F" style={{ font: '400 120px "Bebas Neue"' }}>$21</text>
      </g>
      {/* # RIGHT: coupon → short hop → a small $14 receipt */}
      <g opacity={on(f, s13, 6)} transform={`translate(720 ${lerp(500, 470, on(f, s13, 10))}) rotate(6) scale(${pop(f, s13)})`}>
        <rect x={-110} y={-56} width={220} height={112} rx={10} fill="#FFFFFF" stroke={MINT2} strokeWidth={5} strokeDasharray="14 8" /><text y={20} textAnchor="middle" fill={MINT2} style={{ font: '400 56px "Bebas Neue"' }}>COUPON</text>
      </g>
      <path d={`M720 1180 L720 ${lerp(1180, 980, hop)}`} stroke={MINT2} strokeWidth={10} strokeLinecap="round" opacity={on(f, close, 6)} />
      <g opacity={on(f, n14, 6)} transform={`translate(720 ${lerp(860, 820, on(f, n14, 12))}) scale(${pop(f, n14) * 0.8})`}>
        <path d="M-110 -110 H110 V110 L80 94 L50 110 L20 94 L-10 110 L-40 94 L-70 110 L-110 94 Z" fill="#FFFFFF" stroke={INK} strokeWidth={4} />
        <text y={40} textAnchor="middle" fill={MINT2} style={{ font: '400 120px "Bebas Neue"' }}>$14</text>
      </g>
      {/* # s14: the same store under both, the distance arrows glow on "far… walk" */}
      <g opacity={on(f, store, 6)}><Prop id="shop-mini" x={CX + 40} y={1210} size={150} f={f} /></g>
      <g opacity={on(f, far, 6)} transform={`translate(${CX + 40} 760) scale(${pop(f, far)})`}><circle r={70} fill="#FFE14D" stroke={INK} strokeWidth={5} /><text y={22} textAnchor="middle" fill={INK} style={{ font: '400 64px "Bebas Neue"' }}>FT</text></g>
      <Person f={f} who="buyer" beats={[[s12, 'walkA', 'smiling', 'walkB', 10], [n21, 'shock', 'shocked']]} x={108} y={1270} s={0.7} />
      <Person f={f} who="investorF" beats={[[s13, 'idle', 'smiling'], [n14, 'thumbsUp', 'smiling']]} x={900} y={1270} s={0.72} flip />
      <Headline f={f} y={300} lines={[[test, 'ONE TEST', INK, 120], [detour, 'A LONG DETOUR', '#E94F4F', 116], [close, 'CLOSE BY', MINT2, 120], [difference, 'ONLY DIFFERENCE: HOW FAR', INK, 88]]} />
      <Vignette id="mkc" w={W} h={H} />
    </g>
  )
}

// ============================================================ 5) BEAT IT (s15–s19b): +3 items, 82% fewer for efficient shoppers, list → straight line
const MkBeat: React.FC<PieceProps> = ({ f, c }) => {
  const s15 = c('s15'), extras = c('s15:extras'), add = c('s15:add')
  const s16 = c('s16'), dutch = c('s16:dutch'), n3000 = c('s16:3000'), trips = c('s16:trips'), unplanned = c('s16:unplanned'), n3 = c('s16:3'), items = c('s16:items')
  const s17 = c('s17'), beat = c('s17:beat')
  const s18 = c('s18'), found = c('s18:found'), quick = c('s18:quick'), efficient = c('s18:efficient'), n82 = c('s18:82'), purchases = c('s18:purchases')
  const s19 = c('s19'), list = c('s19:list'), milk = c('s19:milk'), back = c('s19:back')
  const s19b = c('s19b'), milk2 = c('s19b:milk'), leave = c('s19b:leave'), trolley = c('s19b:trolley'), door = c('s19b:door')
  const A = win(f, s15 - 6, s17), B = win(f, s17, s19), Cc = on(f, s19, 6)
  const bar = on(f, n82, 16)
  const straight = easeInOut(span(f, list, back + 6))
  return (
    <g>
      <TallStage id="mkb" f={f} />
      <Sky id="mkb" top="#F2F8FF" bottom="#DCE9F7" />
      <g opacity={A}>
        {/* # a crowd of tiny Dutch shoppers (almost 3,000), then +3 items pop into one basket */}
        {Array.from({ length: 48 }, (_, k) => { const show = on(f, n3000 - 6 + k * 0.4, 4); return <g key={k} opacity={show}><circle cx={120 + (k % 12) * 70} cy={500 + Math.floor(k / 12) * 70} r={22} fill={GOODS[k % 8]} /><rect x={104 + (k % 12) * 70} y={522 + Math.floor(k / 12) * 70} width={32} height={30} rx={8} fill={GOODS[(k + 3) % 8]} /></g> })}
        <g opacity={on(f, dutch, 6)}><Label x={CX} y={830} text="ALMOST 3,000 SHOPPERS" size={60} font="Bebas Neue" color={INK} /></g>
        <Basket x={CX} y={1120} s={1.2} fill={0.3 + 0.25 * on(f, n3, 6) + 0.25 * on(f, items, 6)} f={f} />
        {[0, 1, 2].map((k) => <g key={k} opacity={on(f, n3 + k * 3, 4)} transform={`translate(${CX + 180 + k * 70} ${lerp(940, 900, on(f, n3 + k * 3, 8))}) scale(${pop(f, n3 + k * 3)})`}><text textAnchor="middle" fill="#E94F4F" style={{ font: '400 70px "Bebas Neue"' }}>+1</text></g>)}
        <g opacity={on(f, extras, 6)} transform={`translate(230 1050) scale(${pop(f, extras)})`}><Good x={0} y={0} s={1.4} k={1} /></g>
        <Person f={f} who="buyer" beats={[[s15, 'shrug', 'worried'], [unplanned, 'oops', 'shocked']]} x={860} y={1270} s={0.8} flip />
      </g>
      <g opacity={B}>
        {/* # quick, efficient shoppers: their unplanned-buys bar shrinks 82% */}
        <g transform="translate(0 1160)">
          <rect x={140} y={-560} width={180} height={560} rx={14} fill="#F25C54" />
          <rect x={430} y={-lerp(560, 560 * 0.18, bar)} width={180} height={lerp(560, 560 * 0.18, bar)} rx={14} fill={MINT} />
          <text x={230} y={60} textAnchor="middle" fill={INK} style={{ font: '400 50px "Bebas Neue"' }}>AVERAGE</text>
          <text x={520} y={60} textAnchor="middle" fill={INK} style={{ font: '400 46px "Bebas Neue"' }}>QUICK + EFFICIENT</text>
        </g>
        <g opacity={on(f, n82, 6)} transform={`translate(520 ${lerp(980, 900, bar)}) scale(${pop(f, n82)})`}><text textAnchor="middle" fill={MINT2} style={{ font: '400 120px "Bebas Neue"' }}>−82%</text></g>
        <g opacity={on(f, beat, 6)} transform={`translate(${CX} 500) scale(${pop(f, beat)})`}><Prop id="trophy" x={0} y={0} size={150} f={f} /></g>
        <g opacity={on(f, quick, 6)}><Person f={f} who="investorF" beats={[[quick, 'runA', 'smiling', 'runB', 8], [purchases, 'thumbsUp', 'smiling']]} x={890} y={1270} s={0.78} flip /></g>
      </g>
      <g opacity={Cc}>
        {/* # the plan: a list, a straight line from the door to the milk and back out, the trolley left at the door */}
        <rect x={80} y={440} width={840} height={800} rx={20} fill={TILE} stroke={INK} strokeWidth={5} />
        {[0, 1, 2, 3].map((k) => <rect key={k} x={180 + k * 170} y={560} width={110} height={420} rx={10} fill={MINT} opacity={0.35} />)}
        <g transform={`translate(860 520) scale(${1 + 0.2 * on(f, milk2, 6) * (1 - on(f, milk2 + 12, 8))})`}><Milk x={0} y={0} s={0.55} glow={Math.max(on(f, milk, 8), on(f, milk2, 6))} /></g>
        <path d={`M150 1180 L${lerp(150, 860, Math.min(1, straight * 2))} ${lerp(1180, 600, Math.min(1, straight * 2))}`} stroke={MINT2} strokeWidth={12} strokeLinecap="round" />
        {straight > 0.5 && <path d={`M860 600 L${lerp(860, 150, (straight - 0.5) * 2)} ${lerp(600, 1180, (straight - 0.5) * 2)}`} stroke={MINT2} strokeWidth={12} strokeLinecap="round" strokeDasharray="20 14" />}
        <g opacity={on(f, list, 6)} transform={`translate(260 ${lerp(720, 690, on(f, list, 10))}) rotate(-5) scale(${pop(f, list)})`}>
          <rect x={-90} y={-120} width={180} height={240} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
          <text x={-60} y={-60} fill={INK} style={{ font: '400 46px "Bebas Neue"' }}>LIST</text>
          <path d="M-60 -10 H60 M-60 40 H40" stroke={INK} strokeWidth={6} /><text x={-62} y={100} fill={MINT2} style={{ font: '400 42px "Bebas Neue"' }}>✓ MILK</text>
        </g>
        <g opacity={on(f, leave, 6)} transform={`translate(170 1130) scale(${pop(f, leave)})`}>
          <rect x={-60} y={-60} width={120} height={70} rx={8} fill="none" stroke={INK} strokeWidth={7} /><circle cx={-40} cy={26} r={12} fill={INK} /><circle cx={40} cy={26} r={12} fill={INK} />
          <g opacity={on(f, door, 6)}><path d="M-80 -90 L80 50 M80 -90 L-80 50" stroke="#E94F4F" strokeWidth={12} strokeLinecap="round" /></g>
        </g>
      </g>
      <Headline f={f} y={300} lines={[[add, 'THEY ADD UP', INK, 120], [n3, '+3 ITEMS', '#E94F4F', 130], [beat, 'HOW TO BEAT IT', INK, 120], [n82, '82% FEWER', MINT2, 130], [list, 'MAKE A LIST', INK, 120], [trolley, 'NO TROLLEY', INK, 120]]} />
      <Vignette id="mkb" w={W} h={H} />
    </g>
  )
}

// ============================================================ 6) PAYOFF + CTA (s20, cta): every step becomes a coin → teaser: the cinema popcorn bucket
const MkEnd: React.FC<PieceProps> = ({ f, c }) => {
  const s20 = c('s20'), step = c('s20:step'), reach = c('s20:reach'), chance = c('s20:chance'), sell = c('s20:sell'), more = c('s20:more')
  const cta = c('cta'), next = c('cta:next'), cinema = c('cta:cinema'), popcorn = c('cta:popcorn'), much = c('cta:much'), follow = c('cta:follow')
  const A = win(f, s20 - 6, cta), B = on(f, cta, 8)
  return (
    <g>
      <TallStage id="mke" f={f} />
      <g opacity={A}>
        <Sky id="mke" top="#FDFBF3" bottom="#EDE7D6" />
        <Aisle f={f} />
        <Milk x={CX} y={490} s={0.42} glow={1} />
        {/* # each footprint along the aisle turns into a coin for the store */}
        {Array.from({ length: 8 }, (_, k) => {
          const t = k / 7, at = step + k * 4
          const x = CX + (k % 2 ? 30 : -30) * lerp(1, 0.3, t), y = lerp(1220, 640, t), s = lerp(1, 0.35, t)
          return <g key={k}>
            <ellipse cx={x} cy={y} rx={26 * s} ry={14 * s} fill={INK} opacity={on(f, at, 4) * (1 - on(f, at + 8, 6)) * 0.6} />
            {f >= at + 6 && <Coin x={x} y={y - 20 * s - easeOut(span(f, at + 6, at + 16)) * 40 * s} s={0.8 * s} spin={f / 4 + k} />}
          </g>
        })}
        <g opacity={on(f, sell, 6)} transform={`translate(850 1050) scale(${pop(f, sell)})`}><Prop id="cash-stack" x={0} y={0} size={180} f={f} /></g>
        <Person f={f} who="buyer" beats={[[s20, 'walkA', 'thinking', 'walkB', 12], [chance, 'shrug', 'smug']]} x={200} y={1270} s={0.8} />
      </g>
      <g opacity={B}>
        {/* # CTA teaser: a dark red-velvet cinema, a giant popcorn bucket with a $?? tag */}
        <Sky id="mke2" top="#2A0A12" bottom="#0B0306" />
        <path d="M1080 120 L-40 640 L-40 1120 Z" fill="#FFF6DA" opacity={0.08} />
        {Array.from({ length: 7 }, (_, k) => <rect key={k} x={40 + k * 140} y={1200} width={120} height={120} rx={26} fill="#5C0F1C" />)}
        <g opacity={on(f, popcorn, 6)} transform={`translate(600 ${lerp(1260, 1190, easeOut(span(f, popcorn, popcorn + 12)))}) scale(${pop(f, popcorn)})`}>
          <path d="M-170 -380 L170 -380 L135 0 L-135 0 Z" fill="#FFFFFF" />
          {[-3, -1, 1, 3].map((k) => <path key={k} d={`M${k * 40 - 20} -380 L${k * 40 + 20} -380 L${k * 32 + 16} 0 L${k * 32 - 16} 0 Z`} fill="#E0303F" />)}
          {Array.from({ length: 16 }, (_, k) => <circle key={k} cx={-150 + ((k * 73) % 300)} cy={-400 - ((k * 37) % 100) + Math.sin(f / 6 + k) * 4} r={34} fill="#FFE7A3" />)}
        </g>
        <g opacity={on(f, much, 6)} transform={`translate(780 560) rotate(-8) scale(${pop(f, much)})`}>
          <path d="M-150 0 L-105 -90 H150 V90 H-105 Z" fill="#FFF3DC" stroke="#B8862A" strokeWidth={5} /><text x={30} y={36} textAnchor="middle" fill="#8E1B2C" style={{ font: '400 110px "Bebas Neue"' }}>$??</text>
        </g>
        <Person f={f} who="buyer" beats={[[cta, 'idle', 'thinking'], [popcorn, 'shock', 'shocked'], [follow, 'waveA', 'smiling', 'waveB', 14]]} x={190} y={1265} s={0.82} />
      </g>
      <Headline f={f} y={300} lines={[[step, 'EVERY STEP', INK, 130], [sell, 'SELLS YOU MORE', '#E94F4F', 120], [next, 'NEXT VIDEO', '#FFF3DC', 120], [cinema, 'CINEMA POPCORN', '#F5C451', 120]]} />
      <Vignette id="mke" w={W} h={H} />
    </g>
  )
}

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
export const MILK = [
  makePiece('mk-hook', 'Short hook (r100/r110): an endless supermarket aisle in deep one-point perspective; a tiny you walks in as products leap off the mint shelves into your basket until it overflows (A FULL BAG); the milk carton glows cold blue at the vanishing point with a ? (WHY AT THE BACK?); products light up in a wave down both walls with a 300+ tag (HUNDREDS OF THINGS); WALK and BUY meters rise together (WALK MORE = BUY MORE); a magnifier swings over the aisle (THE SECRET)', {
    canvas: 'tall', mood: 'light', Component: MkHook,
    beats: [...beat('s1', ['', 'milk', 'walk', 'full', 'bag']), ...beat('s2', ['', 'why', 'back']), ...beat('s3', ['', 'pass', 'hundreds', 'plan', 'buy']), ...beat('s3b', ['', 'longer', 'reach', 'more', 'buying']), ...beat('s4', ['', 'secret', 'trick'])],
    sfx: [['s1', 'pop', 0.4], ['s1:full', 'cash', 0.5], ['s2:why', 'thud', 0.4], ['s3:hundreds', 'flutter', 0.4], ['s3b:longer', 'riser', 0.3], ['s3b:buying', 'cash', 0.4], ['s4:secret', 'whoosh', 0.4]] }),
  makePiece('mk-store', 'Short: a wall of candy-coloured products fills the screen as a counter runs to 31,795 (PRODUCTS); then the store from above — the entrance bottom-left, the milk fridge in the far top corner, your red dotted path snaking past every aisle while sparkles pop and an eye darts (EVERYTHING CATCHES YOUR EYE)', {
    canvas: 'tall', mood: 'light', Component: MkStore,
    beats: [...beat('s5', ['', 'average', '32000', 'products']), ...beat('s6', ['', 'far', 'get', 'pass', 'shelf']), ...beat('s7', ['', 'further', 'shelves', 'things', 'eye'])],
    sfx: [['s5:32000', 'flutter', 0.4], ['s6:far', 'ding', 0.4], ['s6:pass', 'swish', 0.3], ['s7:eye', 'softpop', 0.4]] }),
  makePiece('mk-track', 'Short: a trolley with a beeping radio tag leaves a dotted trail through the aisles (RESEARCHERS TRACKED IT); 1,400 FEET laid out as 4+ football fields; along a path, a dollar coin drops into the basket every 55 FT (EVERY 55 FT = $1); a calendar flips week after week; the basket fills with a snack, a drink and an OFFER! from the end of the aisle', {
    canvas: 'tall', mood: 'light', Component: MkTrack,
    beats: [...beat('s8', ['', 'researchers', 'measured', 'tracked', 'path', 'supermarket', 'radio', 'tags']), ...beat('s9', ['', 'walked', '1400', 'trip', 'four', 'fields']), ...beat('s10', ['', 'extra', '55', '1', 'planned']), ...beat('s10b', ['', 'small', 'every', 'week']), ...beat('s11', ['', 'back', 'shelf', 'fills', 'basket']), ...beat('s11b', ['', 'big', 'stuff', 'snack', 'drink', 'offer', 'aisle'])],
    sfx: [['s8:radio', 'tick', 0.4], ['s9:1400', 'thud', 0.4], ['s9:fields', 'pop', 0.3], ['s10:1', 'coin', 0.5], ['s10b:week', 'flutter', 0.3], ['s11:fills', 'cash', 0.4], ['s11b:offer', 'ding', 0.4]] }),
  makePiece('mk-coupon', 'Short: split screen — a red COUPON sends a shopper on a long looping detour to a tall $21 receipt; a mint COUPON a short hop to a small $14 receipt; the same store below both (ONLY DIFFERENCE: HOW FAR)', {
    canvas: 'tall', mood: 'light', Component: MkCoupon,
    beats: [...beat('s12', ['', 'test', 'coupon', 'longer', 'detour', '21', 'shopping']), ...beat('s13', ['', 'close', '14']), ...beat('s14', ['', 'store', 'kind', 'difference', 'far', 'walk'])],
    sfx: [['s12:coupon', 'pop', 0.4], ['s12:21', 'cash', 0.5], ['s13:14', 'coin', 0.4], ['s14:far', 'ding', 0.4]] }),
  makePiece('mk-beat', 'Short: a crowd of almost 3,000 tiny Dutch shoppers, then +1 +1 +1 items into a basket (+3 ITEMS); a red AVERAGE bar beside a mint QUICK + EFFICIENT bar that shrinks −82% with a trophy (HOW TO BEAT IT); a list with ✓ MILK and a straight line from the door to the milk and back, the trolley crossed out at the door', {
    canvas: 'tall', mood: 'light', Component: MkBeat,
    beats: [...beat('s15', ['', 'extras', 'add']), ...beat('s16', ['', 'dutch', '3000', 'trips', 'unplanned', '3', 'items']), ...beat('s17', ['', 'beat']), ...beat('s18', ['', 'found', 'quick', 'efficient', '82', 'purchases']), ...beat('s19', ['', 'list', 'milk', 'back']), ...beat('s19b', ['', 'milk', 'leave', 'trolley', 'door'])],
    sfx: [['s16:3000', 'flutter', 0.4], ['s16:3', 'pop', 0.4], ['s17:beat', 'chime', 0.4], ['s18:82', 'swish', 0.4], ['s19:list', 'click', 0.4], ['s19b:door', 'thud', 0.4]] }),
  makePiece('mk-end', 'Short payoff + CTA: footprints down the endless aisle turn into coins one by one (EVERY STEP… SELLS YOU MORE); teaser — a dark red-velvet cinema, a giant popcorn bucket and a $?? tag (CINEMA POPCORN)', {
    canvas: 'tall', mood: 'light', Component: MkEnd,
    beats: [...beat('s20', ['', 'step', 'reach', 'chance', 'sell', 'more']), ...beat('cta', ['', 'next', 'cinema', 'popcorn', 'much', 'follow'])],
    sfx: [['s20:step', 'coin', 0.4], ['s20:sell', 'cash', 0.4], ['cta:next', 'whoosh', 0.3], ['cta:popcorn', 'pop', 0.4]] }),
]
