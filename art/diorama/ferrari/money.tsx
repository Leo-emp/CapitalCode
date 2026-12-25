// ---------------------------------------------------------------- s15–s18b: step three — what all that waiting is worth.
// A) the night showroom: the hourglass again, its sand turning to gold coins. B) a tall stack of gold coins: €7.15
//    BILLION IN (2025); a smaller stack slides out into a safe: €1.6 BILLION KEPT AS PROFIT. C) the profit stack pours
//    into one red car under the spotlight: ≈ €117,000 PROFIT PER CAR; a chequered flag (RACING) and a red cap (BRAND) pop
//    in small beside it, then a heart lands on the car (cars are the heart of it). D) a long order-book scroll unrolls past
//    2026 to END OF 2027. E) a silver-grey grand tourer labelled 812 SUPERFAST with an hourglass: WAIT: 2–3 YEARS.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Showroom, Vig, Headline, Tag, Car, Hourglass, Coin, Glint, win, CX, FLOOR, WHITE, RED, RED2, YEL, INK, SPOT, GREY, GREY2, TERRA2, STONE, TXT } from './kit'

const Stack: React.FC<{ x: number; y: number; n: number; s?: number; o?: number }> = ({ x, y, n, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={4} rx={90} ry={14} fill="rgba(0,0,0,0.45)" />
    {Array.from({ length: Math.max(0, Math.round(n)) }, (_, i) => <g key={i} transform={`translate(${(i % 2) * 4 - 2} ${-14 - i * 18})`}><ellipse cy={6} rx={76} ry={18} fill="#B98A12" /><ellipse rx={76} ry={18} fill={YEL} /></g>)}
  </g>
)

const Money: React.FC<PieceProps> = ({ f, c }) => {
  const s15 = c('s15'), waiting = c('s15:waiting'), worth = c('s15:worth')
  const ferrari = c('s16:ferrari'), brought = c('s16:brought'), n715 = c('s16:715'), kept = c('s16:kept'), n16 = c('s16:16'), profit = c('s16:profit')
  const divide = c('s17:divide'), cars = c('s17:cars'), delivered = c('s17:delivered'), n117 = c('s17:117000'), every = c('s17:every'), counts = c('s17:counts'), racing = c('s17:racing'), brand = c('s17:brand'), heart = c('s17:heart')
  const long = c('s18:long'), orders = c('s18:orders'), stretch = c('s18:stretch'), end = c('s18:end'), n2027 = c('s18:2027')
  const model = c('s18b:model'), n812 = c('s18b:812'), superfast = c('s18b:superfast'), wait = c('s18b:wait'), two = c('s18b:two'), years = c('s18b:years')

  const A = win(f, s15 - 2, c('s16') - 2), B = win(f, c('s16') - 2, divide - 4), Cc = win(f, divide - 4, c('s18') - 4), D = win(f, c('s18') - 4, c('s18b') - 4), E = on(f, c('s18b') - 4, 8)
  const big = Math.round(lerp(0, 24, span(f, brought - 4, n715 + 6)))
  const keep = on(f, kept, 16)
  const unroll = span(f, orders - 4, n2027 + 10)
  return (
    <g>
      <Showroom f={f} id="fe-money" spot={CX} />
      {/* # A) what the waiting is worth */}
      {A > 0.001 && <g opacity={A}>
        <Hourglass x={CX} y={760} s={1.2 * pop(f, s15 - 2)} f={f} t={span(f, s15, worth + 20)} />
        {f >= waiting && Array.from({ length: 6 }, (_, i) => { const t = ((f - waiting) / 24 + i / 6) % 1; return <Coin key={i} x={CX + (i % 2 ? 120 : -120)} y={lerp(980, FLOOR - 40, t)} s={0.5} /> })}
        <Glint f={f} at={worth} x={CX + 140} y={600} col={YEL} />
      </g>}
      {/* # B) 7.15 billion in, 1.6 billion kept */}
      {B > 0.001 && <g opacity={B}>
        <Stack x={340} y={FLOOR - 20} n={big} s={1} />
        <g opacity={on(f, n715, 6)}><Tag x={340} y={700} t="€7.15 BILLION IN" col={YEL} tc={INK} size={52} s={pop(f, n715)} /></g>
        <g opacity={on(f, ferrari, 6)}><Tag x={340} y={600} t="FERRARI · 2025" col={RED} size={40} /></g>
        {/* # the safe for the profit */}
        <g opacity={on(f, kept - 4, 6)} transform={`translate(760 ${FLOOR}) scale(${pop(f, kept - 4)})`}>
          <rect x={-130} y={-300} width={260} height={300} rx={18} fill="#3A3A42" stroke="#5A5A66" strokeWidth={6} />
          <circle cx={0} cy={-150} r={60} fill="#5A5A66" /><g transform={`rotate(${f * 2} 0 -150)`}>{[0, 60, 120].map((a) => <rect key={a} x={-4} y={-200} width={8} height={100} rx={4} fill="#9AA0AA" transform={`rotate(${a} 0 -150)`} />)}</g>
        </g>
        <g transform={`translate(${lerp(340, 760, keep)} ${lerp(FLOOR - 20 - 18 * 24, FLOOR - 300, keep) + (keep < 1 ? -Math.sin(Math.PI * keep) * 120 : 0)})`} opacity={on(f, kept, 4) * (1 - on(f, n16 + 10, 6))}>
          <Stack x={0} y={0} n={5} s={0.8} />
        </g>
        <g opacity={on(f, n16, 6)}><Tag x={760} y={820} t="€1.6 BILLION PROFIT" col={RED} size={44} s={pop(f, n16)} /></g>
        <Glint f={f} at={profit} x={760} y={FLOOR - 180} col={YEL} />
      </g>}
      {/* # C) about 117,000 euros of profit per car */}
      {Cc > 0.001 && <g opacity={Cc}>
        <Car x={CX} y={FLOOR - 10} s={1.1 * pop(f, cars - 4)} o={on(f, cars - 4, 6)} shine={on(f, n117, 20)} f={0} />
        {f >= divide && f < n117 + 10 && Array.from({ length: 8 }, (_, i) => { const t = ((f - divide) / 20 + i / 8) % 1; return <Coin key={i} x={lerp(160, CX, t)} y={lerp(480, FLOOR - 160, t)} s={0.5} /> })}
        <g opacity={on(f, delivered, 6) * (1 - on(f, n117, 6))}><Tag x={CX} y={560} t="€1.6B SPLIT OVER 13,640 CARS" col="#3A3A42" size={50} s={pop(f, delivered)} /></g>
        <g opacity={on(f, n117, 6)}><Tag x={CX} y={560} t="≈ €117,000 PER CAR" col={YEL} tc={INK} size={62} s={pop(f, n117)} /></g>
        <g opacity={on(f, every, 6)}><Tag x={CX} y={660} t="PROFIT" col={RED} size={42} /></g>
        <g opacity={on(f, racing - 2, 6)} transform={`translate(190 900) scale(${pop(f, racing - 2)})`}>
          <rect x={-6} y={-120} width={10} height={180} fill="#C9CED8" />
          {Array.from({ length: 12 }, (_, i) => <rect key={i} x={4 + (i % 4) * 28} y={-120 + Math.floor(i / 4) * 28 + 4 * Math.sin(f / 6 + i)} width={28} height={28} fill={(i + Math.floor(i / 4)) % 2 ? WHITE : INK} />)}
          <text x={50} y={110} textAnchor="middle" fill={WHITE} style={TXT(34, 2)}>RACING</text>
        </g>
        <g opacity={on(f, brand - 2, 6)} transform={`translate(820 900) scale(${pop(f, brand - 2)})`}>
          <path d="M-70 20 Q-70 -60 0 -60 Q70 -60 70 20 Z" fill={RED} /><path d="M40 10 L110 30 L40 30 Z" fill={RED2} />
          <text y={110} textAnchor="middle" fill={WHITE} style={TXT(34, 2)}>BRAND</text>
        </g>
        <g opacity={on(f, heart - 4, 6)} transform={`translate(${CX} ${FLOOR - 260}) scale(${pop(f, heart - 4) * (1 + 0.06 * Math.sin(f / 4))})`}>
          <path d="M0 40 C-80 -20 -60 -90 0 -50 C60 -90 80 -20 0 40 Z" fill={RED} stroke={WHITE} strokeWidth={5} />
        </g>
        <Glint f={f} at={counts} x={CX + 200} y={700} col={WHITE} />
      </g>}
      {/* # D) orders stretch to the end of 2027 */}
      {D > 0.001 && <g opacity={D}>
        <g transform="translate(100 760)">
          <rect x={0} y={-150} width={lerp(60, 820, unroll)} height={300} fill={STONE} stroke={TERRA2} strokeWidth={5} />
          {Array.from({ length: Math.floor(lerp(1, 13, unroll)) }, (_, i) => <g key={i}><rect x={20 + i * 62} y={-120} width={44} height={14} rx={7} fill={INK} opacity={0.35} /><rect x={20 + i * 62} y={-90} width={36} height={10} rx={5} fill={INK} opacity={0.25} /><rect x={20 + i * 62} y={-60} width={44} height={10} rx={5} fill={INK} opacity={0.25} /></g>)}
          <circle cx={lerp(60, 820, unroll)} cy={0} r={150} fill="#E9D3A7" stroke={TERRA2} strokeWidth={5} transform={`translate(0 0) scale(0.25 1)`} style={{ transformOrigin: `${lerp(60, 820, unroll)}px 0px` }} />
          <text x={260} y={110} textAnchor="middle" fill={INK} style={TXT(56)} opacity={on(f, stretch, 6)}>2026</text>
          <text x={660} y={110} textAnchor="middle" fill={RED2} style={TXT(56)} opacity={on(f, n2027, 6)}>END OF 2027</text>
        </g>
        <g opacity={on(f, orders, 6)}><Tag x={CX} y={520} t="ORDER BOOK" col={RED} size={52} s={pop(f, orders)} /></g>
        <Glint f={f} at={long} x={CX} y={600} col={WHITE} />
        <Glint f={f} at={end} x={760} y={760} col={YEL} />
      </g>}
      {/* # E) one model: a wait of two to three years */}
      {E > 0.001 && <g opacity={E}>
        <Car x={420} y={FLOOR - 10} s={1.0 * pop(f, model - 4)} col={GREY} shine={1} />
        <g opacity={on(f, n812 - 2, 6)}><Tag x={420} y={940} t="812 SUPERFAST" col={GREY2} size={50} s={pop(f, superfast)} /></g>
        <Hourglass x={820} y={760} s={0.8 * pop(f, wait - 4)} o={on(f, wait - 4, 6)} f={f} t={span(f, wait, years + 30)} />
        <g opacity={on(f, two, 6)}><Tag x={780} y={1010} t={f >= years ? 'WAIT: 2–3 YEARS' : 'WAIT: 2…'} col={RED} size={46} /></g>
      </g>}
      <Vig id="fe-money" k={0.3} />
      <Headline f={f} ink={WHITE} lines={[[s15, 'STEP 3', RED, 120], [c('s16'), 'WHAT IT\'S WORTH', WHITE, 110], [divide, 'PER CAR?', YEL, 130], [c('s18'), 'A LONG LINE', WHITE, 120], [c('s18b'), 'ONE MODEL', WHITE, 120]]} />
    </g>
  )
}

export const FE_MONEY = makePiece('fe-money', 'Step three in the night showroom: the terracotta hourglass\'s sand turns to falling gold coins; a tall gold coin stack (FERRARI · 2025, €7.15 BILLION IN) with a smaller stack hopping into a steel safe (€1.6 BILLION PROFIT); the coins pour into one red car under the spotlight (€1.6B ÷ 13,640 CARS → ≈ €117,000 PER CAR, PROFIT) with a waving chequered flag (RACING) and a red cap (BRAND) small beside it, then a red heart lands on the car; a long cream ORDER BOOK scroll unrolls past 2026 to END OF 2027; last a silver 812 SUPERFAST grand tourer beside an hourglass (WAIT: 2–3 YEARS).', {
  canvas: 'tall', mood: 'dark', Component: Money,
  beats: ["s15", "s15:waiting", "s15:worth", "s16:ferrari", "s16:brought", "s16:715", "s16:kept", "s16:16", "s16:profit", "s17:divide", "s17:cars", "s17:delivered", "s17:117000", "s17:every", "s17:counts", "s17:racing", "s17:brand", "s17:heart", "s18:long", "s18:orders", "s18:stretch", "s18:end", "s18:2027", "s18b:model", "s18b:812", "s18b:superfast", "s18b:wait", "s18b:two", "s18b:years", "s16", "s18", "s18b"],
  sfx: [['s16:715', 'cash', 0.2], ['s16:16', 'pop', 0.2], ['s17:117000', 'ding', 0.25], ['s17:heart', 'pop', 0.2], ['s18:2027', 'thud', 0.2], ['s18b:years', 'tick', 0.2]] })
