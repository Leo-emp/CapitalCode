// ============================================================
// SHORT — "Why Stores Put Sweets Right Next to the Checkout" (2026-11-18)
// Own world: a warm supermarket front — cream floor, mint-green checkout
// lane, a black conveyor belt, and a bright wall of sweets in candy
// colours (red, yellow, purple, orange) as the hero object.
// Visual hook (r100/r110): frame 0 = your basket with just MILK + BREAD;
// on "chocolate bar" a bright bar drops into the basket with a pop.
// Then the store "map": every path through the store funnels to one
// STOP point — the checkout.
// Story (r118): forced wait (queue) → low price, no decision → kids see
// it → the money (1% space → 7% sales, 31% vs 12% margin) → brands pay
// (up to $1M) → twist: UK removed them (−17%, −76% on the go), England
// rule Oct 2022 → payoff.
// Sourced: Wrigley via ConfectioneryNews; CSPI Rigged; Cambridge/PLOS
// Medicine 2018; Food (Promotion and Placement) (England) Regs 2021.
// House rules: no zoom, nothing covering anything, characters ≥ 0.75,
// short labels, safe area x 60–940, y 220–1270.
// ============================================================
import React from 'react'
import { lerp, on, pop, Vignette } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { TallStage, W, H } from '../shorts/tall'
import { Flash, Headline, Person, Sky, win } from '../shorts/hooks1117'
import { Label } from '../charts'

const CX = 500
const BG0 = '#FFF6E8', BG1 = '#FFE2BF', INK = '#3A2A1E', MINT = '#2FB58E', WHITE = '#FFFFFF'
const CANDY = ['#E5484D', '#F2C230', '#8E5BD8', '#F28C28', '#3FA9F5']
const RED = '#E5484D'

// ------------------------------------------------------------ the world
// # one wrapped chocolate bar: coloured wrapper with a white band
const Bar: React.FC<{ x: number; y: number; s?: number; col?: string; rot?: number; o?: number }> = ({ x, y, s = 1, col = RED, rot = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <rect x={-60} y={-24} width={120} height={48} rx={8} fill={col} stroke={INK} strokeWidth={3} />
    <rect x={-20} y={-24} width={40} height={48} fill={WHITE} opacity={0.85} />
    <path d="M-60 -24 l-10 -6 v60 l10 -6 M60 -24 l10 -6 v60 l-10 -6" fill={col} stroke={INK} strokeWidth={3} />
  </g>
)
// # the sweets rack beside the checkout: shelves of bars; n = how many shown (0..1)
const Rack: React.FC<{ x: number; y: number; s?: number; n?: number; o?: number; empty?: number }> = ({ x, y, s = 1, n = 1, o = 1, empty = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-130} y={-300} width={260} height={360} rx={10} fill="#C7B299" stroke={INK} strokeWidth={4} />
    {[0, 1, 2, 3].map((r) => <g key={r}>
      <rect x={-130} y={-240 + r * 80} width={260} height={8} fill={INK} opacity={0.5} />
      {[-80, 0, 80].map((cx, k) => { const idx = r * 3 + k; return idx / 12 < n ? <Bar key={k} x={cx} y={-266 + r * 80} s={0.55} col={CANDY[idx % 5]} o={1 - empty} /> : null })}
    </g>)}
  </g>
)
// # the checkout lane: conveyor + till + card reader
const Lane: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-260} y={-40} width={520} height={160} rx={14} fill={MINT} stroke={INK} strokeWidth={4} />
    <rect x={-240} y={-60} width={360} height={30} rx={14} fill="#222" />
    <rect x={150} y={-180} width={100} height={130} rx={10} fill="#333" /><rect x={162} y={-168} width={76} height={56} rx={6} fill="#9BE7C8" />
  </g>
)
const Basket: React.FC<{ x: number; y: number; s?: number; items: [string, number][]; o?: number }> = ({ x, y, s = 1, items, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {items.map(([t, io], k) => <g key={k} opacity={io}>
      {t === 'milk' && <g transform="translate(-70 -70)"><rect x={-36} y={-70} width={72} height={130} rx={8} fill={WHITE} stroke={INK} strokeWidth={4} /><path d="M-36 -70 L0 -100 L36 -70" fill={WHITE} stroke={INK} strokeWidth={4} /><text y={10} textAnchor="middle" fill="#3FA9F5" style={{ font: '400 36px "Bebas Neue"' }}>MILK</text></g>}
      {t === 'bread' && <g transform="translate(40 -60)"><path d="M-70 40 V-20 Q-70 -60 -30 -60 H30 Q70 -60 70 -20 V40 Z" fill="#E3A857" stroke={INK} strokeWidth={4} /><path d="M-40 -30 l20 20 M0 -40 l20 20 M30 -30 l14 14" stroke={INK} strokeWidth={3} opacity={0.5} /></g>}
      {t === 'bar' && <Bar x={0} y={lerp(-260, -30, io)} s={1} col={RED} rot={-18} />}
    </g>)}
    <path d="M-150 -20 H150 L120 120 H-120 Z" fill="#3FA9F5" stroke={INK} strokeWidth={5} />
    {[-90, -30, 30, 90].map((xx) => <path key={xx} d={`M${xx} -10 V110`} stroke={WHITE} strokeWidth={6} opacity={0.6} />)}
    <path d="M-120 -20 Q0 -170 120 -20" stroke={INK} strokeWidth={8} fill="none" />
  </g>
)
// # a child figure drawn in the same style (pointing up at the sweets)
const Kid: React.FC<{ f: number; x: number; y: number; s?: number; point?: number; o?: number }> = ({ f, x, y, s = 1, point = 0, o = 1 }) => {
  const bob = Math.sin(f / 5) * 4 * point
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${s})`} opacity={o}>
      <rect x={-34} y={-150} width={68} height={100} rx={26} fill="#F28C28" />
      <rect x={-30} y={-54} width={24} height={54} rx={10} fill="#3A4B6E" /><rect x={6} y={-54} width={24} height={54} rx={10} fill="#3A4B6E" />
      <circle cy={-196} r={42} fill="#8D5A3B" /><path d="M-42 -206 Q0 -260 42 -206" fill={INK} />
      <circle cx={-14} cy={-196} r={5} fill={INK} /><circle cx={14} cy={-196} r={5} fill={INK} />
      <path d={point > 0.5 ? 'M-12 -174 Q0 -160 12 -174' : 'M-10 -172 H10'} stroke={INK} strokeWidth={4} fill="none" />
      <path d={`M30 -130 L${lerp(60, 90, point)} ${lerp(-90, -220, point)}`} stroke="#8D5A3B" strokeWidth={16} strokeLinecap="round" />
      <path d="M-30 -130 L-50 -80" stroke="#8D5A3B" strokeWidth={16} strokeLinecap="round" />
    </g>
  )
}

// ============================================================ 1) HOOK (s1–s4)
const CkHook: React.FC<PieceProps> = ({ f, c }) => {
  const milk = c('s1:milk'), bread = c('s1:bread'), somehow = c('s1:somehow'), chocolate = c('s1:chocolate'), too = c('s1:too')
  const s2 = c('s2'), sweets = c('s2:sweets'), checkout = c('s2:checkout')
  const one = c('s3:one'), store = c('s3:store'), every = c('s3:every'), stop = c('s3:stop'), wait = c('s3:wait')
  const secret = c('s4:secret')
  const A = 1 - on(f, store - 2, 8), B = on(f, store - 2, 8)
  const fun = on(f, every, 20)
  return (
    <g>
      <TallStage id="ckh" f={f} />
      <Sky id="ckh" top={BG0} bottom={BG1} />
      <g opacity={A}>
        <Basket x={CX + 120} y={900} s={1.1} items={[['milk', 1], ['bread', 1], ['bar', on(f, chocolate, 10)]]} />
        <Flash f={f} at={chocolate} col={RED} k={0.15} />
        <g opacity={on(f, s2, 6)}><Rack x={CX + 120} y={620} s={0.7} n={on(f, sweets, 12)} /></g>
        <Person f={f} who="buyer" beats={[[0, 'idle', 'smiling'], [chocolate, 'shock', 'shocked'], [s2, 'think', 'thinking']]} x={150} y={1270} s={0.85} />
      </g>
      {/* # the store map: aisles, and every path funnels to ONE stop point */}
      <g opacity={B}>
        {[0, 1, 2, 3].map((k) => <rect key={k} x={140 + k * 200} y={520} width={110} height={360} rx={10} fill="#D9C3A5" stroke={INK} strokeWidth={3} />)}
        {[0, 1, 2, 3, 4].map((k) => {
          const sx = 100 + k * 200
          const ex = lerp(sx, CX, fun), ey = lerp(900, 1080, fun)
          return <path key={k} d={`M${sx} 480 V900 Q${sx} 1000 ${ex} ${ey}`} stroke={CANDY[k]} strokeWidth={10} fill="none" strokeDasharray="20 14" opacity={on(f, every, 6)} />
        })}
        <g opacity={on(f, stop, 6)} transform={`translate(${CX} 1120) scale(${pop(f, stop)})`}>
          <path d="M-70 -30 L-30 -70 H30 L70 -30 V30 L30 70 H-30 L-70 30 Z" fill={RED} stroke={WHITE} strokeWidth={6} />
          <text y={18} textAnchor="middle" fill={WHITE} style={{ font: '400 52px "Bebas Neue"' }}>STOP</text>
        </g>
        <g opacity={on(f, wait, 6)}><Rack x={780} y={1170} s={0.5} /><Label x={250} y={1140} text="CHECKOUT" size={56} font="Bebas Neue" color={MINT} /></g>
      </g>
      <Headline f={f} y={300} lines={[[milk, 'MILK + BREAD', INK, 140], [chocolate, '+ A CHOCOLATE BAR', RED, 116], [s2, 'WHY RIGHT HERE?', INK, 140], [one, 'THE ONE PLACE', MINT, 140], [stop, 'EVERYONE STOPS', RED, 130], [secret, 'THE SECRET', INK, 140]]} />
      <Vignette id="ckh" w={W} h={H} />
    </g>
  )
}

// ============================================================ 2) TRICKS 1–3 (s5–s10)
const CkTricks: React.FC<PieceProps> = ({ f, c }) => {
  const rest = c('s5:rest'), walk = c('s5:walk'), shelves = c('s5:shelves'), looking = c('s5:looking')
  const checkout = c('s6:checkout'), still = c('s6:still'), queue = c('s6:queue'), nothing = c('s6:nothing'), sweets = c('s6:sweets'), front = c('s6:front')
  const first = c('s7:first'), waiting = c('s7:waiting'), eye = c('s7:eye')
  const second = c('s8:second'), price = c('s8:price'), bar = c('s8:bar'), little = c('s8:little'), think = c('s8:think')
  const decision = c('s9:decision'), treat = c('s9:treat')
  const kids = c('s10:kids'), see = c('s10:see'), stuck = c('s10:stuck'), asking = c('s10:asking'), one = c('s10:one')
  const P1 = 1 - on(f, checkout - 2, 8), P2 = on(f, checkout - 2, 8)
  const walkX = lerp(120, 880, on(f, walk, 60))
  return (
    <g>
      <TallStage id="ckt" f={f} />
      <Sky id="ckt" top={BG0} bottom={BG1} />
      {/* # P1: walking past aisles — shelves blur by, eyes forward */}
      <g opacity={P1}>
        {[0, 1, 2, 3, 4].map((k) => <g key={k} transform={`translate(${60 + k * 200} 560)`} opacity={on(f, shelves - 4 + k * 2, 4)}><rect width={160} height={420} rx={8} fill="#D9C3A5" stroke={INK} strokeWidth={3} />{[0, 1, 2, 3].map((r) => <rect key={r} x={10} y={20 + r * 100} width={140} height={70} rx={6} fill={CANDY[(k + r) % 5]} opacity={0.35} />)}</g>)}
        <Person f={f} who="investorF" beats={[[rest, 'idle', 'neutral'], [walk, 'walkA', 'neutral', 'walkB', 10]]} x={walkX} y={1270} s={0.8} />
        <g opacity={on(f, looking, 6)}><Label x={CX} y={1120} text="WALK PAST · DON'T LOOK" size={56} font="Bebas Neue" color={INK} /></g>
      </g>
      {/* # P2: the queue at the checkout, sweets rack right at eye level */}
      <g opacity={P2}>
        <Lane x={780} y={1080} s={0.6} />
        <Rack x={200} y={860} s={0.95} n={on(f, sweets, 10)} />
        {/* # a queue: three people waiting, a clock ticking */}
        <g opacity={on(f, queue, 6)}>
          <g transform="translate(820 620)"><circle r={70} fill={WHITE} stroke={INK} strokeWidth={6} /><path d={`M0 0 L0 -50`} stroke={INK} strokeWidth={6} /><path d={`M0 0 L${Math.cos(f / 8) * 44} ${Math.sin(f / 8) * 44}`} stroke={RED} strokeWidth={5} /></g>
          <Label x={820} y={740} text="WAITING…" size={50} font="Bebas Neue" color={INK} />
        </g>
        <g opacity={on(f, eye, 6)}><path d="M340 520 Q400 480 460 520 Q400 560 340 520 Z" fill={WHITE} stroke={INK} strokeWidth={4} /><circle cx={400} cy={520} r={14} fill={INK} /><path d="M340 520 L300 600" stroke={RED} strokeWidth={6} strokeDasharray="8 8" /></g>
        {/* # trick 2: the tiny price tag */}
        <g opacity={on(f, price, 6) * (1 - on(f, kids, 6))} transform={`translate(560 640) scale(${pop(f, price)})`}><rect x={-130} y={-46} width={260} height={92} rx={14} fill={CANDY[1]} stroke={INK} strokeWidth={4} /><text y={22} textAnchor="middle" fill={INK} style={{ font: '400 64px "Bebas Neue"' }}>SMALL PRICE</text></g>
        <g opacity={on(f, treat, 6) * (1 - on(f, kids, 6))}><Bar x={560} y={520} s={1.1} col={RED} rot={-8} /></g>
        <Person f={f} who="investorF" beats={[[checkout, 'idle', 'neutral'], [still, 'idle', 'thinking'], [sweets, 'lookFar', 'thinking'], [little, 'shrug', 'smiling'], [stuck, 'shrug', 'worried']]} x={410} y={1270} s={0.8} />
        <g opacity={on(f, kids, 6)}><Kid f={f} x={525} y={1270} s={1.2} point={on(f, see, 8)} /></g>
        <g opacity={on(f, asking, 6)} transform={`translate(700 820) scale(${pop(f, asking)})`}><rect x={-120} y={-50} width={240} height={100} rx={40} fill={WHITE} stroke={INK} strokeWidth={4} /><path d="M-40 50 L-60 90 L0 50" fill={WHITE} stroke={INK} strokeWidth={4} /><text y={18} textAnchor="middle" fill={RED} style={{ font: '400 56px "Bebas Neue"' }}>PLEASE?!</text></g>
      </g>
      <Headline f={f} y={300} lines={[[rest, 'THE REST OF THE STORE', INK, 104], [checkout, 'AT THE CHECKOUT', MINT, 120], [still, 'YOU STAND STILL', INK, 130], [first, 'TRICK 1: THE WAIT', RED, 116], [second, 'TRICK 2: TINY PRICE', RED, 110], [decision, 'NOT A REAL DECISION', INK, 110], [kids, 'TRICK 3: KIDS SEE IT', RED, 110]]} />
      <Vignette id="ckt" w={W} h={H} />
    </g>
  )
}

// ============================================================ 3) THE MONEY (s11–s18)
const CkMoney: React.FC<PieceProps> = ({ f, c }) => {
  const care = c('s11:care'), tiny = c('s11:tiny'), spot = c('s11:spot')
  const money = c('s12:money'), size = c('s12:size')
  const study = c('s13:study'), company = c('s13:company'), area = c('s13:area'), n1 = c('s13:1'), space = c('s13:space')
  const n7 = c('s14:7'), sales = c('s14:sales')
  const profitable = c('s15:profitable'), study15 = c('s15:study'), n31 = c('s15:31'), average = c('s15:average'), n12 = c('s15:12')
  const reason = c('s16:reason'), makers = c('s16:makers'), pay = c('s16:pay')
  const report = c('s17:report'), brand = c('s17:brand'), n1m = c('s17:1'), year = c('s17:year'), product = c('s17:product')
  const wins = c('s18:wins'), twice = c('s18:twice'), paid = c('s18:paid'), every = c('s18:every')
  const P1 = 1 - on(f, profitable - 2, 8), P2 = on(f, profitable - 2, 8) * (1 - on(f, reason - 2, 8)), P3 = on(f, reason - 2, 8)
  return (
    <g>
      <TallStage id="ckm" f={f} />
      <Sky id="ckm" top={BG0} bottom={BG1} />
      {/* # P1: store floor = 100 tiles; the checkout = 1 tile; then the sales grid lights 7 */}
      <g opacity={P1}>
        <g opacity={on(f, tiny, 6)}>{Array.from({ length: 100 }, (_, k) => {
          const isSpot = k === 94
          const lit = f >= n7 ? k >= 93 : false
          const col = isSpot && f >= spot ? RED : lit ? CANDY[1] : '#E4D3BB'
          return <rect key={k} x={140 + (k % 10) * 74} y={500 + Math.floor(k / 10) * 64} width={66} height={56} rx={6} fill={col} opacity={f >= n7 && !lit && !isSpot ? 0.5 : 1} />
        })}</g>
        <g opacity={on(f, n1, 6) * (1 - on(f, n7, 6))}><Label x={CX} y={1190} text="CHECKOUT = 1% OF THE SPACE" size={56} font="Bebas Neue" color={RED} /></g>
        <g opacity={on(f, n7, 6)}><Label x={CX} y={1190} text="BUT 7% OF THE SALES" size={64} font="Bebas Neue" color={INK} /></g>
      </g>
      {/* # P2: profit bars — sweets 31% vs store 12% */}
      <g opacity={P2}>
        <path d="M160 1140 H840" stroke={INK} strokeWidth={5} />
        <g opacity={on(f, study15, 6) * (1 - on(f, n31, 6))}><Label x={CX} y={760} text="PROFIT ON EACH $1 SOLD" size={56} font="Bebas Neue" color={INK} /></g>
        <rect x={240} y={1140 - 12 * 18 * on(f, n12, 14)} width={180} height={12 * 18 * on(f, n12, 14)} rx={8} fill="#B5A28A" />
        <rect x={580} y={1140 - 31 * 18 * on(f, n31, 14)} width={180} height={31 * 18 * on(f, n31, 14)} rx={8} fill={RED} />
        <g opacity={on(f, n31, 6)}><text x={670} y={1140 - 31 * 18 - 20} textAnchor="middle" fill={RED} style={{ font: '400 80px "Bebas Neue"' }}>31%</text><Bar x={670} y={1190 - 31 * 18 - 150} s={0.9} col={RED} /></g>
        <g opacity={on(f, n12, 6)}><text x={330} y={1140 - 12 * 18 - 20} textAnchor="middle" fill={INK} style={{ font: '400 80px "Bebas Neue"' }}>12%</text></g>
        <text x={670} y={1200} textAnchor="middle" fill={INK} style={{ font: '400 44px "Bebas Neue"' }}>SWEETS</text>
        <g opacity={on(f, average, 6)}><text x={330} y={1200} textAnchor="middle" fill={INK} style={{ font: '400 44px "Bebas Neue"' }}>WHOLE STORE</text></g>
      </g>
      {/* # P3: the brand pays the store for the spot; the store wins twice */}
      <g opacity={P3}>
        <Rack x={CX} y={900} s={0.9} />
        <g opacity={on(f, makers, 6)} transform="translate(180 620)"><rect x={-90} y={-70} width={180} height={140} rx={16} fill={CANDY[2]} /><text y={14} textAnchor="middle" fill={WHITE} style={{ font: '400 48px "Bebas Neue"' }}>SWEET CO.</text></g>
        <g opacity={on(f, pay, 6)}><path d={`M280 620 L${lerp(280, 640, on(f, pay, 16))} 620`} stroke={MINT} strokeWidth={10} /><g transform={`translate(${lerp(280, 660, on(f, pay, 16))} 620)`}><rect x={-50} y={-30} width={100} height={60} rx={8} fill={MINT} /><text y={16} textAnchor="middle" fill={WHITE} style={{ font: '400 44px "Bebas Neue"' }}>$</text></g></g>
        <g opacity={on(f, n1m, 6)} transform={`translate(780 560) scale(${pop(f, n1m)})`}><rect x={-150} y={-60} width={300} height={120} rx={20} fill={CANDY[1]} stroke={INK} strokeWidth={4} /><text y={10} textAnchor="middle" fill={INK} style={{ font: '400 64px "Bebas Neue"' }}>UP TO $1M</text><text y={46} textAnchor="middle" fill={INK} style={{ font: '400 30px "Bebas Neue"' }}>A YEAR · ONE PRODUCT</text></g>
        {[[paid, 'PAID FOR THE SPACE', 260], [every, 'PROFIT ON EVERY BAR', 740]].map(([at, t, x], k) => <g key={k} opacity={on(f, at as number, 6)}><Label x={x as number} y={1200} text={t as string} size={44} font="Bebas Neue" color={MINT} /></g>)}
      </g>
      <Headline f={f} y={300} lines={[[care, 'WHY THIS TINY SPOT?', INK, 120], [money, 'IT MAKES A LOT OF MONEY', RED, 96], [study, 'A SWEETS COMPANY STUDY', INK, 96], [profitable, 'VERY PROFITABLE', RED, 130], [reason, 'ONE MORE REASON', INK, 130], [pay, 'BRANDS PAY TO BE THERE', MINT, 100], [wins, 'THE STORE WINS TWICE', RED, 110]]} />
      <Vignette id="ckm" w={W} h={H} />
    </g>
  )
}

// ============================================================ 4) TWIST, PAYOFF, CTA (s19–s23, cta)
const CkEnd: React.FC<PieceProps> = ({ f, c }) => {
  const twist = c('s19:twist'), uk = c('s19:uk'), took = c('s19:took'), away = c('s19:away'), checkouts = c('s19:checkouts')
  const after = c('s20:after'), home = c('s20:home'), n17 = c('s20:17'), packs = c('s20:packs'), choc20 = c('s20:chocolate'), crisps = c('s20:crisps')
  const people = c('s21:people'), n76 = c('s21:76'), go = c('s21:go')
  const england = c('s22:england'), allowed = c('s22:allowed'), checkout22 = c('s22:checkout'), october = c('s22:october')
  const bar = c('s23:bar'), idea = c('s23:idea'), waiting = c('s23:waiting'), place = c('s23:place'), stop = c('s23:stop')
  const cta = c('cta'), next = c('cta:next'), restaurants = c('cta:restaurants'), expensive = c('cta:expensive'), dish = c('cta:dish'), menu = c('cta:menu'), follow = c('cta:follow')
  const A = win(f, -6, cta), B = on(f, cta, 8)
  const P1 = 1 - on(f, england - 2, 8)
  return (
    <g>
      <TallStage id="cke" f={f} />
      <g opacity={A}>
        <Sky id="cke" top={BG0} bottom={BG1} />
        <g opacity={P1}>
          <Lane x={780} y={1080} s={0.6} />
          <Rack x={400} y={860} s={0.95} empty={on(f, away, 14)} />
          <g opacity={on(f, away, 6)}><Label x={400} y={940} text="NO SWEETS" size={56} font="Bebas Neue" color={MINT} /></g>
          <g opacity={on(f, n17, 6)} transform={`translate(740 560) scale(${pop(f, n17)})`}><rect x={-160} y={-60} width={320} height={120} rx={20} fill={MINT} /><text y={22} textAnchor="middle" fill={WHITE} style={{ font: '400 76px "Bebas Neue"' }}>−17%</text><text y={92} textAnchor="middle" fill={INK} style={{ font: '400 34px "Bebas Neue"' }}>SNACK PACKS TAKEN HOME</text></g>
          {[[packs, CANDY[0]], [choc20, CANDY[2]], [crisps, CANDY[1]]].map(([at, col], k) => <g key={k} opacity={on(f, at as number, 4) * (1 - on(f, n76 - 4, 6))}><Bar x={620 + k * 120} y={720} s={0.7} col={col as string} rot={-10 + k * 10} /></g>)}
          <g opacity={on(f, n76, 6)} transform={`translate(740 760) scale(${pop(f, n76)})`}><rect x={-160} y={-60} width={320} height={120} rx={20} fill={RED} /><text y={22} textAnchor="middle" fill={WHITE} style={{ font: '400 76px "Bebas Neue"' }}>−76%</text><text y={92} textAnchor="middle" fill={INK} style={{ font: '400 34px "Bebas Neue"' }}>SNACKS EATEN ON THE GO</text></g>
        </g>
        <g opacity={on(f, england - 2, 8) * (1 - on(f, bar - 4, 8))}>
          <g transform={`translate(${CX} 760) scale(${pop(f, england)})`}><rect x={-260} y={-150} width={520} height={300} rx={18} fill={WHITE} stroke={INK} strokeWidth={6} /><text y={-60} textAnchor="middle" fill={INK} style={{ font: '400 60px "Bebas Neue"' }}>ENGLAND · BIG STORES</text>
            <g opacity={on(f, allowed, 6)}><text y={20} textAnchor="middle" fill={RED} style={{ font: '400 56px "Bebas Neue"' }}>NO SNACKS NEAR</text><text y={80} textAnchor="middle" fill={RED} style={{ font: '400 56px "Bebas Neue"' }}>THE CHECKOUT</text></g></g>
          <g opacity={on(f, october, 6)}><Label x={CX} y={980} text="SINCE OCTOBER 2022" size={60} font="Bebas Neue" color={INK} /></g>
        </g>
        {/* # payoff: the bar was waiting at the STOP sign all along */}
        <g opacity={on(f, bar - 4, 8)}>
          <Basket x={CX + 140} y={980} s={0.9} items={[['milk', 1], ['bread', 1], ['bar', 1]]} />
          <g opacity={on(f, waiting, 6)} transform={`translate(${CX + 140} 600) scale(${pop(f, waiting) * (1 + 0.15 * on(f, stop, 4) * Math.abs(Math.sin(f / 4)))})`}><path d="M-60 -25 L-25 -60 H25 L60 -25 V25 L25 60 H-25 L-60 25 Z" fill={RED} stroke={WHITE} strokeWidth={5} /><text y={16} textAnchor="middle" fill={WHITE} style={{ font: '400 44px "Bebas Neue"' }}>STOP</text></g>
        </g>
        <Person f={f} who="buyer" beats={[[twist, 'think', 'thinking'], [n17, 'thumbsUp', 'smiling'], [england, 'explain', 'neutral'], [idea, 'shrug', 'smug']]} x={130} y={1270} s={0.8} />
      </g>
      <g opacity={B}>
        {/* # CTA teaser: a restaurant menu with one huge price on top */}
        <Sky id="cke2" top="#1E1A16" bottom="#0B0907" />
        <g transform={`translate(${CX + 120} 820)`} opacity={on(f, menu - 8, 6)}>
          <rect x={-220} y={-320} width={440} height={640} rx={16} fill="#F7EBD7" stroke="#C9A45C" strokeWidth={8} />
          <text y={-240} textAnchor="middle" fill="#3A2A1E" style={{ font: '400 64px "Bebas Neue"', letterSpacing: 8 }}>MENU</text>
          <g opacity={on(f, expensive, 6)} transform={`scale(${pop(f, expensive)})`}><rect x={-190} y={-200} width={380} height={110} rx={10} fill="#C9A45C" /><text x={-170} y={-130} fill="#1E1A16" style={{ font: '400 46px "Bebas Neue"' }}>LOBSTER</text><text x={170} y={-130} textAnchor="end" fill="#1E1A16" style={{ font: '400 58px "Bebas Neue"' }}>$120</text></g>
          {['PASTA', 'STEAK', 'SALMON', 'CHICKEN'].map((t, k) => <g key={k}><text x={-170} y={-20 + k * 80} fill="#3A2A1E" style={{ font: '400 44px "Bebas Neue"' }}>{t}</text><text x={170} y={-20 + k * 80} textAnchor="end" fill="#3A2A1E" style={{ font: '400 44px "Bebas Neue"' }}>{['$22', '$38', '$29', '$19'][k]}</text></g>)}
        </g>
        <Person f={f} who="investorF" beats={[[cta, 'idle', 'thinking'], [expensive, 'shock', 'shocked'], [follow, 'waveA', 'smiling', 'waveB', 14]]} x={150} y={1270} s={0.8} />
      </g>
      <Headline f={f} y={300} lines={[[twist, 'THE TWIST', INK, 150], [away, 'UK STORES TOOK THEM AWAY', MINT, 92], [n17, 'PEOPLE BOUGHT FEWER', MINT, 110], [england, 'NOW IT\'S THE RULE', INK, 120], [bar, 'NOT YOUR IDEA', RED, 140], [waiting, 'IT WAS WAITING FOR YOU', RED, 100], [place, 'WHERE YOU HAD TO STOP', RED, 100], [next, 'NEXT VIDEO', '#F7EBD7', 120], [dish, 'ONE VERY EXPENSIVE DISH', '#C9A45C', 96]]} />
      <Vignette id="cke" w={W} h={H} />
    </g>
  )
}

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
export const CHECKOUTSWEETS = [
  makePiece('ck-hook', 'Short hook (r100/r110): a warm supermarket; your blue basket holds only MILK and BREAD, then a red chocolate bar drops in with a pop (+ A CHOCOLATE BAR); a candy rack fills behind it (WHY RIGHT HERE?); then a store map where every coloured path through the aisles funnels to one red STOP sign at the CHECKOUT (EVERYONE STOPS)', {
    canvas: 'tall', mood: 'light', Component: CkHook,
    beats: [...beat('s1', ['', 'milk', 'bread', 'somehow', 'chocolate', 'too']), ...beat('s2', ['', 'sweets', 'checkout']), ...beat('s3', ['', 'one', 'store', 'every', 'stop', 'wait']), ...beat('s4', ['', 'secret'])],
    sfx: [['s1:chocolate', 'pop', 0.45], ['s3:every', 'swish', 0.35], ['s3:stop', 'thud', 0.45], ['s4:secret', 'chime', 0.4]] }),
  makePiece('ck-tricks', 'Short: a shopper walks past blurred aisles (WALK PAST · DON\'T LOOK); then stands still in the checkout queue beside a candy rack with a ticking clock (WAITING…) and an eye drawn to the sweets (TRICK 1: THE WAIT); a JUST $1 tag and a bar (TRICK 2: TINY PRICE); a child points up at the sweets and a speech bubble says PLEASE?! (TRICK 3: KIDS SEE IT)', {
    canvas: 'tall', mood: 'light', Component: CkTricks,
    beats: [...beat('s5', ['', 'rest', 'walk', 'shelves', 'looking']), ...beat('s6', ['', 'checkout', 'still', 'queue', 'nothing', 'sweets', 'front']), ...beat('s7', ['', 'first', 'waiting', 'eye']), ...beat('s8', ['', 'second', 'price', 'bar', 'little', 'think']), ...beat('s9', ['', 'decision', 'treat']), ...beat('s10', ['', 'kids', 'see', 'stuck', 'asking', 'one'])],
    sfx: [['s6:queue', 'tick', 0.3], ['s7:first', 'chime', 0.35], ['s8:price', 'pop', 0.35], ['s10:kids', 'pop', 0.35], ['s10:asking', 'pop', 0.35]] }),
  makePiece('ck-money', 'Short: a store floor of 100 tiles where the checkout is one red tile (CHECKOUT = 1% OF THE SPACE) and then seven tiles light up (BUT 7% OF THE SALES); profit bars — sweets 31% vs whole store 12% (VERY PROFITABLE); a SWEET CO. sends money to the candy rack, UP TO $1M A YEAR · ONE PRODUCT (THE STORE WINS TWICE: PAID FOR THE SPACE, PROFIT ON EVERY BAR)', {
    canvas: 'tall', mood: 'light', Component: CkMoney,
    beats: [...beat('s11', ['', 'care', 'tiny', 'spot']), ...beat('s12', ['', 'money', 'size']), ...beat('s13', ['', 'study', 'company', 'area', '1', 'space']), ...beat('s14', ['', '7', 'sales']), ...beat('s15', ['', 'profitable', 'study', '31', 'average', '12']), ...beat('s16', ['', 'reason', 'makers', 'pay']), ...beat('s17', ['', 'report', 'brand', '1', 'year', 'product']), ...beat('s18', ['', 'wins', 'twice', 'paid', 'every'])],
    sfx: [['s13:1', 'pop', 0.35], ['s14:7', 'ding', 0.4], ['s15:31', 'thud', 0.45], ['s16:pay', 'cash', 0.4], ['s17:1', 'thud', 0.4]] }),
  makePiece('ck-end', 'Short twist + CTA: the candy rack empties (NO SWEETS, UK STORES TOOK THEM AWAY); badges −17% SNACK PACKS TAKEN HOME and −76% SNACKS EATEN ON THE GO; a notice ENGLAND · BIG STORES — NO SNACKS NEAR THE CHECKOUT, SINCE OCTOBER 2022; payoff — the basket with milk, bread and the bar under a red STOP sign (IT WAS WAITING FOR YOU); teaser — a dark restaurant menu with LOBSTER $120 on top', {
    canvas: 'tall', mood: 'light', Component: CkEnd,
    beats: [...beat('s19', ['', 'twist', 'uk', 'took', 'away', 'checkouts']), ...beat('s20', ['', 'after', 'home', '17', 'packs', 'chocolate', 'crisps']), ...beat('s21', ['', 'people', '76', 'go']), ...beat('s22', ['', 'england', 'allowed', 'checkout', 'october']), ...beat('s23', ['', 'bar', 'idea', 'waiting', 'place', 'stop']), ...beat('cta', ['', 'next', 'restaurants', 'expensive', 'dish', 'menu', 'follow'])],
    sfx: [['s19:twist', 'chime', 0.4], ['s19:away', 'swish', 0.35], ['s20:17', 'thud', 0.4], ['s21:76', 'thud', 0.45], ['s22:england', 'pop', 0.35], ['cta:expensive', 'cash', 0.4]] }),
]
