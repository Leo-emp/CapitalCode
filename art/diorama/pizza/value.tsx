// ---------------------------------------------------------------- s9–s13: step two — what each coin was worth.
// A) the pizzeria: a brass balance — 10,000 coins in one pan, $41 in dollar bills in the other, level (WORTH ABOUT $41).
// B) divide: one orange coin beside a copper cent cut in half; the coin is smaller than the half — 1 BITCOIN < ½¢.
// C) two shelves: 2010: $41 → a heap of 10,000 coins; TODAY: $41 → a thin sliver cut from one coin (< 1/1000 COIN).
// D) a row of three shop fronts whose signs flip to NO BITCOIN; a hand offers a coin and a shopkeeper shakes his head.
// E) a dull grey arcade token in front of a closed door: NO SHOP TAKES IT → JUST METAL. F) a pizza box with an orange FIRST
//    stamp and a plate: THE FIRST TIME BITCOIN BOUGHT A REAL THING.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person, type Beat } from '../aimoney/common'
import { Pizzeria, Vig, Headline, Tag, CoinPile, BCoin, Bill, PizzaBox, Cross, Glint, win, CX, FLOOR, WHITE, BTC, BTC2, INK, INK2, TOMATO, TOMATO2, BASIL, CREAM0, CASH, WOOD, WOOD2, CHEESE, TXT } from './kit'

const Value: React.FC<PieceProps> = ({ f, c }) => {
  const s9 = c('s9'), each = c('s9:each'), coin9 = c('s9:coin'), worth9 = c('s9:worth')
  const n10k = c('s10:10000'), coins = c('s10:coins'), n41 = c('s10:41'), total = c('s10:total')
  const divide = c('s11:divide'), n41b = c('s11:41'), each11 = c('s11:each'), less = c('s11:less'), half = c('s11:half'), cent = c('s11:cent')
  const picture = c('s11b:picture'), back = c('s11b:back'), n41c = c('s11b:41'), buy = c('s11b:buy'), n10kb = c('s11b:10000'), today = c('s11b:today'), buys = c('s11b:buys'), thousandth = c('s11b:thousandth'), single = c('s11b:single')
  const why = c('s12:why'), nobody = c('s12:nobody'), took = c('s12:took'), real = c('s12:real'), money = c('s12:money'), someone = c('s12:someone'), give = c('s12:give')
  const token = c('s12b:token'), arcade = c('s12b:arcade'), no = c('s12b:no'), shop = c('s12b:shop'), takes = c('s12b:takes'), metal = c('s12b:metal')
  const pizza = c('s13:pizza'), widely = c('s13:widely'), first = c('s13:first'), bought = c('s13:bought'), showed = c('s13:showed'), dinner = c('s13:dinner')

  const A = win(f, s9 - 2, divide - 4), B = win(f, divide - 4, picture - 4), Cc = win(f, picture - 4, why - 4), D = win(f, why - 4, c('s12b') - 4), E = win(f, c('s12b') - 4, c('s13') - 4), F = on(f, c('s13') - 4, 8)
  const tilt = lerp(-14, 0, on(f, n41, 14))
  const L = { x: CX - 250, y: 860 - Math.sin((tilt * Math.PI) / 180) * 250 }, R = { x: CX + 250, y: 860 + Math.sin((tilt * Math.PI) / 180) * 250 }
  const keeper: Beat[] = [[why - 4, 'idle', 'neutral'], [took, 'crossNoA', 'neutral', 'crossNoB', 12], [someone, 'shrug', 'neutral']]
  const sliver = on(f, thousandth, 12)
  return (
    <g>
      <Pizzeria f={f} id="pz-val" />
      {/* # A) 10,000 coins = about $41 */}
      {A > 0.001 && <g opacity={A}>
        <rect x={CX - 16} y={860} width={32} height={360} fill="#B98A12" />
        <path d={`M${CX - 140} ${FLOOR} L${CX + 140} ${FLOOR} L${CX + 80} ${FLOOR - 60} L${CX - 80} ${FLOOR - 60} Z`} fill="#B98A12" />
        <line x1={L.x} y1={L.y} x2={R.x} y2={R.y} stroke={CHEESE} strokeWidth={22} strokeLinecap="round" />
        <circle cx={CX} cy={860} r={26} fill={CHEESE} stroke="#B98A12" strokeWidth={6} />
        {[L, R].map((p, k) => <g key={k}><line x1={p.x - 80} y1={p.y + 160} x2={p.x} y2={p.y} stroke={INK2} strokeWidth={4} /><line x1={p.x + 80} y1={p.y + 160} x2={p.x} y2={p.y} stroke={INK2} strokeWidth={4} />
          <path d={`M${p.x - 130} ${p.y + 160} Q${p.x} ${p.y + 230} ${p.x + 130} ${p.y + 160} Z`} fill={CHEESE} stroke="#B98A12" strokeWidth={5} /></g>)}
        <CoinPile x={L.x} y={L.y + 168} k={0.3 * pop(f, n10k - 4)} o={on(f, n10k - 4, 6)} w={0.7} />
        <g opacity={on(f, n41 - 4, 6)}>{[0, 1].map((k) => <Bill key={k} x={R.x - 20 + k * 30} y={R.y + 140 - k * 18} s={0.6} r={-6 + k * 10} />)}</g>
        <g opacity={on(f, coins, 6)}><Tag x={L.x} y={L.y - 70} t="10,000 COINS" col={BTC} tc={INK} size={40} /></g>
        <g opacity={on(f, n41, 6)}><Tag x={R.x} y={R.y - 70} t="≈ $41" col={CASH} tc={INK} size={52} s={pop(f, n41)} /></g>
        <Glint f={f} at={each} x={CX} y={600} col={BTC} />
        <Glint f={f} at={coin9} x={L.x} y={L.y + 100} col={WHITE} />
        <Glint f={f} at={worth9} x={CX + 200} y={600} col={BTC} />
        <Glint f={f} at={total} x={R.x} y={R.y + 100} col={WHITE} />
      </g>}
      {/* # B) one coin: less than half a cent */}
      {B > 0.001 && <g opacity={B}>
        <g opacity={on(f, n41b - 4, 6)}><Tag x={CX} y={520} t="$41 SPLIT 10,000 WAYS" col={INK} size={60} s={pop(f, n41b - 4)} /></g>
        <Glint f={f} at={each11} x={300} y={700} col={WHITE} />
        <BCoin x={300} y={820} s={2.2 * pop(f, divide - 4)} o={on(f, divide - 4, 6)} />
        <g opacity={on(f, half - 4, 6)} transform="translate(720 820)">
          <g transform={`translate(${-14 * on(f, half, 10)} 0)`}><path d="M0 -110 A110 110 0 0 0 0 110 Z" fill="#C9773A" stroke="#8E4E1F" strokeWidth={6} /></g>
          <g transform={`translate(${14 * on(f, half, 10)} 0)`}><path d="M0 -110 A110 110 0 0 1 0 110 Z" fill="#C9773A" stroke="#8E4E1F" strokeWidth={6} /></g>
          <text y={190} textAnchor="middle" fill={INK} style={TXT(56)}>1 CENT</text>
        </g>
        <g opacity={on(f, less, 6)}><text x={CX + 10} y={860} textAnchor="middle" fill={TOMATO} style={TXT(160)}>&lt;</text></g>
        <g opacity={on(f, cent, 6)}><Tag x={CX} y={1080} t="1 BITCOIN < HALF A CENT" col={TOMATO} size={60} s={pop(f, cent)} /></g>
        <Glint f={f} at={divide} x={CX + 200} y={560} col={WHITE} />
      </g>}
      {/* # C) $41 then vs $41 today */}
      {Cc > 0.001 && <g opacity={Cc}>
        <rect x={80} y={760} width={840} height={20} rx={8} fill={WOOD} /><rect x={80} y={1140} width={840} height={20} rx={8} fill={WOOD} />
        <g opacity={on(f, back - 4, 6)}><Tag x={210} y={680} t="2010: $41" col={CASH} tc={INK} size={46} /></g>
        <CoinPile x={640} y={760} k={0.42 * pop(f, n10kb - 4)} o={on(f, buy - 4, 6)} w={0.8} />
        <g opacity={on(f, n10kb, 6)}><Tag x={640} y={560} t="10,000 COINS" col={BTC} tc={INK} size={44} /></g>
        <g opacity={on(f, today - 4, 6)}><Tag x={210} y={1060} t="TODAY: $41" col={CASH} tc={INK} size={46} /></g>
        <g opacity={on(f, buys - 4, 6)} transform="translate(640 1060)">
          <g opacity={1 - sliver * 0.75}><BCoin x={0} y={0} s={1.3} /></g>
          <path d={`M0 0 L0 -58 A58 58 0 0 1 ${Math.sin(0.06) * 58} ${-Math.cos(0.06) * 58} Z`} fill={BTC} stroke={BTC2} strokeWidth={2} transform={`translate(${70 * sliver} ${-20 * sliver}) scale(${1 + 0.4 * sliver})`} />
        </g>
        <g opacity={on(f, thousandth, 6)}><Tag x={640} y={940} t="< 1/1000 OF A COIN" col={TOMATO} size={44} s={pop(f, thousandth)} /></g>
        <Glint f={f} at={picture} x={CX} y={500} col={WHITE} />
        <Glint f={f} at={n41c} x={210} y={720} col={CASH} />
        <Glint f={f} at={single} x={700} y={1020} col={BTC} />
      </g>}
      {/* # D) almost nobody took it */}
      {D > 0.001 && <g opacity={D}>
        {[0, 1, 2].map((k) => <g key={k} transform={`translate(${200 + k * 300} ${FLOOR})`} opacity={on(f, why - 4 + k * 4, 6)}>
          <rect x={-120} y={-300} width={240} height={300} rx={10} fill={CREAM0} stroke={WOOD} strokeWidth={5} />
          <rect x={-136} y={-350} width={272} height={60} rx={8} fill={[TOMATO, BASIL, WOOD][k]} /><text y={-308} textAnchor="middle" fill={WHITE} style={TXT(38, 4)}>{['SHOP', 'CAFE', 'STORE'][k]}</text>
          <g transform="translate(0 -180)"><rect x={-100} y={-40} width={200} height={80} rx={8} fill={WHITE} stroke={TOMATO} strokeWidth={4} /><text y={-8} textAnchor="middle" fill={INK} style={TXT(30, 2)}>BITCOIN?</text>
            <text y={28} textAnchor="middle" fill={TOMATO} style={TXT(40, 3)} opacity={on(f, took + k * 4, 6)}>NO</text></g>
        </g>)}
        <g opacity={on(f, money, 6)}><Tag x={CX} y={560} t="WORTH = WHAT SOMEONE GIVES" col={INK} size={44} s={pop(f, money)} /></g>
        <Glint f={f} at={real} x={CX} y={FLOOR - 200} col={WHITE} />
        <Glint f={f} at={give} x={CX + 250} y={600} col={BTC} />
      </g>}
      {/* # E) an arcade token nobody takes */}
      {E > 0.001 && <g opacity={E}>
        <g transform={`translate(700 ${FLOOR})`} opacity={on(f, shop - 6, 6)}>
          <rect x={-150} y={-420} width={300} height={420} rx={10} fill={CREAM0} stroke={WOOD} strokeWidth={5} />
          <rect x={-80} y={-280} width={160} height={280} rx={6} fill={WOOD2} />
          <rect x={-110} y={-400} width={220} height={70} rx={8} fill={WHITE} stroke={TOMATO} strokeWidth={5} /><text y={-352} textAnchor="middle" fill={TOMATO} style={TXT(48, 3)}>CLOSED</text>
        </g>
        <g transform={`translate(300 820) scale(${pop(f, token - 4)})`} opacity={on(f, token - 4, 6)}>
          <circle cy={8} r={110} fill="#7E7A72" /><circle r={110} fill={f >= metal ? '#A7A39A' : '#C9C3B6'} /><circle r={80} fill="none" stroke="#7E7A72" strokeWidth={8} />
          <text y={22} textAnchor="middle" fill="#6E6A62" style={TXT(60, 4)}>{f >= arcade ? 'ARCADE' : 'TOKEN'}</text>
        </g>
        <g opacity={on(f, no, 6)}><Cross x={700} y={FLOOR - 160} s={0.9} /></g>
        <g opacity={on(f, takes, 6)}><Tag x={300} y={1080} t="NO SHOP TAKES IT" col={TOMATO} size={44} /></g>
        <g opacity={on(f, metal, 6)}><Tag x={300} y={620} t="JUST METAL" col={INK} size={60} s={pop(f, metal)} /></g>
      </g>}
      {/* # F) the first time bitcoin bought a real thing */}
      {F > 0.001 && <g opacity={F}>
        <rect x={160} y={FLOOR - 200} width={680} height={30} rx={8} fill={WOOD} />
        <ellipse cx={CX} cy={FLOOR - 210} rx={220} ry={34} fill={WHITE} stroke="#E0D2BC" strokeWidth={5} opacity={on(f, dinner - 4, 6)} />
        <PizzaBox x={CX} y={FLOOR - 200} s={1.1 * pop(f, pizza - 4)} open={on(f, showed, 14)} />
        <g opacity={on(f, first - 2, 6)} transform={`translate(${CX} 640) rotate(-8) scale(${pop(f, first - 2)})`}>
          <circle r={110} fill={BTC} stroke={WHITE} strokeWidth={10} /><text y={24} textAnchor="middle" fill={WHITE} style={TXT(76, 4)}>FIRST</text>
        </g>
        <g opacity={on(f, bought, 6)}><Tag x={CX} y={830} t="BITCOIN BOUGHT A REAL THING" col={INK} size={42} s={pop(f, bought)} /></g>
        <Glint f={f} at={widely} x={CX + 230} y={560} col={WHITE} />
        <Glint f={f} at={dinner} x={CX - 200} y={FLOOR - 260} col={CHEESE} />
      </g>}
      <Vig id="pz-val" k={0.18} />
      <Headline f={f} lines={[[s9, 'STEP 2: EACH COIN?', INK, 104], [divide, 'DIVIDE IT', INK, 120], [picture, 'THE OTHER WAY ROUND', INK, 100], [why, 'WHY SO LITTLE?', INK, 116], [c('s12b'), 'THINK OF A TOKEN', INK, 110], [c('s13'), 'THE PIZZA DEAL', TOMATO2, 116]]} />
    </g>
  )
}

export const PZ_VALUE = makePiece('pz-value', 'Step two in the pizzeria: a brass balance with an orange coin heap (10,000 COINS) in one pan and two green dollar bills in the other levels out (≈ $41); one big orange B coin beside a copper cent splitting in half ($41 ÷ 10,000, 1 BITCOIN < ½ CENT); two wood shelves, 2010: $41 next to a heap of 10,000 COINS and TODAY: $41 next to a thin sliver lifting off one coin (< 1/1000 OF A COIN); three shop fronts SHOP, CAFE, STORE whose BITCOIN? signs say NO (WORTH = WHAT SOMEONE GIVES); a dull grey ARCADE token by a CLOSED shop that gets a cross (NO SHOP TAKES IT, JUST METAL); a pizza box opening on a white plate with an orange FIRST seal (BITCOIN BOUGHT A REAL THING).', {
  canvas: 'tall', mood: 'light', Component: Value,
  beats: ["s9", "s9:each", "s9:coin", "s9:worth", "s10:10000", "s10:coins", "s10:41", "s10:total", "s11:divide", "s11:41", "s11:each", "s11:less", "s11:half", "s11:cent", "s11b:picture", "s11b:back", "s11b:41", "s11b:buy", "s11b:10000", "s11b:today", "s11b:buys", "s11b:thousandth", "s11b:single", "s12:why", "s12:nobody", "s12:took", "s12:real", "s12:money", "s12:someone", "s12:give", "s12b:token", "s12b:arcade", "s12b:no", "s12b:shop", "s12b:takes", "s12b:metal", "s13:pizza", "s13:widely", "s13:first", "s13:bought", "s13:showed", "s13:dinner", "s12b", "s13"],
  sfx: [['s10:41', 'ding', 0.2], ['s11:half', 'crack', 0.2], ['s11b:thousandth', 'swish', 0.2], ['s12:took', 'thud', 0.15], ['s12b:metal', 'thud', 0.2], ['s13:first', 'pop', 0.25]] })
