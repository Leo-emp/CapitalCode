// ---------------------------------------------------------------- s9–s14b: step two — who really got rich.
// A) the canyon: BRANNAN'S STORE; a line of miners buys shovels and pans, coins hop into the till and stack up (FIRST
//    MILLIONAIRE), a crossed-out pan sign: NO GOLD DUG. B) a painted sign swings: MINING THE MINERS. C) 1853: a cloth
//    merchant's shop in San Francisco, bolts of denim on the shelves (LEVI STRAUSS); D) 1873: a patent paper with a
//    rivet stamp; a pair of blue work trousers drops in, copper rivets popping in on the pockets — THE FIRST BLUE JEANS.
// E) two lanes: a digger rolls dice for luck at the stream (only sometimes a nugget), while the seller collects a coin from
//    every digger. F) a 10×10 grid of 100 diggers; only five turn gold; then every one of the 100 drops a coin into the store.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person, type Beat } from '../aimoney/common'
import { Canyon, Vig, Headline, Plank, Store, Shovel, Pan, Coin, Nugget, Cross, Glint, win, flyTo, CX, FLOOR, WHITE, GOLD, GOLD2, INK, INK2, RED, GREEN, CANVAS, WOOD, WOOD2, DENIM, DENIM2, COPPER, TXT } from './kit'

const Jeans: React.FC<{ x: number; y: number; s?: number; o?: number; rivets?: number }> = ({ x, y, s = 1, o = 1, rivets = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-120 -200 L120 -200 L130 200 L30 200 L0 -40 L-30 200 L-130 200 Z" fill={DENIM} stroke={DENIM2} strokeWidth={6} strokeLinejoin="round" />
    <rect x={-120} y={-200} width={240} height={36} fill={DENIM2} />
    <path d="M-100 -160 Q-70 -110 -30 -150" fill="none" stroke={GOLD} strokeWidth={4} /><path d="M100 -160 Q70 -110 30 -150" fill="none" stroke={GOLD} strokeWidth={4} />
    {[[-98, -156], [-34, -148], [98, -156], [34, -148], [0, -40]].map(([rx, ry], k) => <circle key={k} cx={rx} cy={ry} r={9 * Math.min(1, Math.max(0, rivets * 5 - k))} fill={COPPER} stroke="#8E4E1F" strokeWidth={2} />)}
  </g>
)

const Rich: React.FC<PieceProps> = ({ f, c }) => {
  const s9 = c('s9'), who = c('s9:who'), really = c('s9:really'), rich = c('s9:rich')
  const sam = c('s10:sam'), store = c('s10:store'), sold = c('s10:sold'), tools = c('s10:tools'), supplies = c('s10:supplies'), newcomers = c('s10:newcomers'), first = c('s10:first'), millionaire = c('s10:millionaire'), without = c('s10:without'), himself = c('s10:himself')
  const even = c('s11:even'), name = c('s11:name'), mining = c('s11:mining'), miners = c('s11:miners')
  const merchant = c('s12:merchant'), levi = c('s12:levi'), arrived = c('s12:arrived'), francisco = c('s12:francisco'), cloth = c('s12:cloth'), goods = c('s12:goods'), west = c('s12:west')
  const twenty = c('s13:twenty'), tailor = c('s13:tailor'), davis = c('s13:davis'), patented = c('s13:patented'), trousers = c('s13:trousers'), metal = c('s13:metal'), rivets = c('s13:rivets'), firstj = c('s13:first'), jeans = c('s13:jeans')
  const idea = c('s14:idea'), digger = c('s14:digger'), luck = c('s14:luck'), shovel = c('s14:shovel'), paid = c('s14:paid'), every = c('s14:every'), lucky = c('s14:lucky'), not = c('s14:not')
  const n100 = c('s14b:100'), handful = c('s14b:handful'), big = c('s14b:big'), all = c('s14b:all'), need = c('s14b:need'), pan = c('s14b:pan'), boots = c('s14b:boots'), shovelb = c('s14b:shovel'), pay = c('s14b:pay'), day1 = c('s14b:one')

  const A = win(f, s9 - 2, c('s11') - 4), B = win(f, c('s11') - 4, c('s12') - 4), Cc = win(f, c('s12') - 4, c('s14') - 4), E = win(f, c('s14') - 4, c('s14b') - 4), F = on(f, c('s14b') - 4, 8)
  const keeper: Beat[] = [[s9 - 2, 'idle', 'smiling'], [sold, 'offer', 'smiling'], [millionaire, 'celebrate', 'smiling'], [without, 'confident', 'smug']]
  const queue: Beat[] = [[s9 - 2, 'idle', 'neutral'], [tools, 'receive', 'smiling']]
  const till = Math.round(lerp(0, 16, span(f, sold, millionaire + 12)))
  const levB: Beat[] = [[c('s12') - 4, 'idle', 'smiling'], [cloth, 'present', 'smiling'], [patented, 'holdUp', 'smiling'], [jeans, 'thumbsUp', 'smiling']]
  const toJeans = on(f, trousers - 6, 14)
  const dice = Math.floor(f / 5) % 6
  const grid = Array.from({ length: 100 }, (_, i) => ({ x: 170 + (i % 10) * 70, y: 500 + Math.floor(i / 10) * 54 }))
  const luckyIdx = new Set([12, 37, 58, 71, 94])
  const allPay = on(f, pay - 6, 20)
  return (
    <g>
      <Canyon f={f} id="gr-rich" river={false} />
      {/* # A) Brannan's store: tools for every newcomer */}
      {A > 0.001 && <g opacity={A}>
        <Store x={720} y={FLOOR} s={0.62 * pop(f, store - 4)} o={on(f, sam - 4, 6)} sign="BRANNAN'S STORE" />
        <Person f={f} who="owner" beats={keeper} x={460} y={FLOOR} s={0.55} o={on(f, sam - 4, 6)} />
        {[0, 1, 2].map((k) => <Person key={k} f={f} who={['hero', 'worker', 'buyer'][k]} beats={queue} x={100 + k * 100} y={FLOOR} s={0.5} o={on(f, newcomers - 10 + k * 4, 6)} />)}
        {Array.from({ length: till }, (_, k) => <Coin key={k} x={540 + (k % 5) * 56} y={820 - Math.floor(k / 5) * 46} s={0.52} />)}
        <g opacity={on(f, first - 2, 6)}><Plank x={660} y={600} t="FIRST MILLIONAIRE" col={GOLD} tc={INK} size={48} s={pop(f, first - 2)} /></g>
        <g opacity={on(f, without, 6)} transform="translate(220 760)"><Pan x={0} y={0} s={0.9} /><g opacity={on(f, himself, 6)}><Cross x={0} y={-6} s={0.6} /></g></g>
        <g opacity={on(f, without + 6, 6)}><Plank x={220} y={640} t="NO GOLD DUG" col={RED} tc={WHITE} size={40} /></g>
        <Glint f={f} at={who} x={CX} y={560} col={GOLD} />
        <Glint f={f} at={really} x={CX + 200} y={700} col={WHITE} />
        <Glint f={f} at={rich} x={CX - 200} y={700} col={GOLD} />
        <Glint f={f} at={supplies} x={200} y={FLOOR - 300} col={WHITE} />
      </g>}
      {/* # B) mining the miners */}
      {B > 0.001 && <g opacity={B}>
        <Store x={CX} y={FLOOR} s={0.8} sign="BRANNAN'S STORE" />
        <g transform={`translate(${CX} 680) rotate(${6 * Math.sin((f - even) / 8)})`}>
          <line x1={-160} y1={-120} x2={-130} y2={-50} stroke={WOOD2} strokeWidth={6} /><line x1={160} y1={-120} x2={130} y2={-50} stroke={WOOD2} strokeWidth={6} />
          <Plank x={0} y={0} t={f >= mining ? 'MINING THE MINERS' : '…'} col={WOOD} size={64} s={pop(f, name - 4)} o={on(f, name - 4, 6)} />
        </g>
        <Glint f={f} at={miners} x={CX + 250} y={640} col={GOLD} />
      </g>}
      {/* # C+D) Levi Strauss, 1853 → riveted jeans, 1873 */}
      {Cc > 0.001 && <g opacity={Cc}>
        <g opacity={1 - on(f, twenty - 2, 8)}>
          <Store x={660} y={FLOOR} s={0.72 * pop(f, merchant - 4)} sign="DRY GOODS" tools={false} />
          {[0, 1, 2].map((k) => <rect key={k} x={560 + k * 70} y={FLOOR - 160} width={56} height={110} rx={8} fill={[DENIM, CANVAS, '#8C6A4A'][k]} stroke={WOOD2} strokeWidth={4} opacity={on(f, cloth + k * 3, 6)} />)}
        </g>
        <Person f={f} who="investor" beats={levB} x={220} y={FLOOR} s={0.75} />
        <g opacity={on(f, levi, 6) * (1 - on(f, twenty, 6))}><Plank x={220} y={760} t="LEVI STRAUSS · 1853" size={40} s={pop(f, levi)} /></g>
        <g opacity={on(f, francisco, 6) * (1 - on(f, twenty, 6))}><Plank x={660} y={560} t="SAN FRANCISCO" col={INK} size={44} /></g>
        <g opacity={on(f, west, 6) * (1 - on(f, twenty, 6))}><Plank x={660} y={660} t="FOR THE GROWING WEST" col={GOLD} tc={INK} size={38} /></g>
        <g opacity={on(f, twenty - 2, 6) * (1 - toJeans)} transform={`translate(660 760) rotate(-4) scale(${pop(f, twenty - 2)})`}>
          <rect x={-200} y={-170} width={400} height={340} rx={8} fill="#FFF8E4" stroke={GOLD2} strokeWidth={6} />
          <text y={-110} textAnchor="middle" fill={INK} style={TXT(56, 4)}>PATENT · 1873</text>
          {[0, 1, 2, 3].map((k) => <rect key={k} x={-150} y={-60 + k * 40} width={300} height={12} rx={6} fill={INK2} opacity={0.3} />)}
          <circle cx={120} cy={110} r={40} fill={COPPER} opacity={on(f, patented, 6)} />
        </g>
        <g opacity={on(f, tailor, 6) * (1 - toJeans)}><Plank x={660} y={480} t={f >= davis ? 'TAILOR JACOB DAVIS' : 'A TAILOR'} size={40} /></g>
        <Jeans x={660} y={lerp(560, 820, toJeans)} s={1.0} o={toJeans} rivets={on(f, metal, 20)} />
        <g opacity={on(f, rivets, 6)}><Plank x={660} y={1110} t="METAL RIVETS" col={COPPER} tc={WHITE} size={44} /></g>
        <g opacity={on(f, firstj, 6)}><Plank x={660} y={500} t="THE FIRST BLUE JEANS" col={DENIM} tc={WHITE} size={50} s={pop(f, jeans)} /></g>
        <Glint f={f} at={arrived} x={660} y={FLOOR - 340} col={GOLD} />
        <Glint f={f} at={goods} x={600} y={FLOOR - 200} col={WHITE} />
      </g>}
      {/* # E) luck vs paid by every digger */}
      {E > 0.001 && <g opacity={E}>
        <line x1={CX} y1={460} x2={CX} y2={FLOOR} stroke={WOOD2} strokeWidth={5} strokeDasharray="14 12" />
        <Person f={f} who="hero" beats={[[c('s14') - 4, 'reachDown', 'worried'], [luck, 'shrug', 'thinking']]} x={240} y={FLOOR} s={0.66} o={on(f, c('s14') - 4, 6)} />
        <g opacity={on(f, luck - 4, 6)} transform={`translate(260 700) rotate(${(f - luck) * 8})`}>
          <rect x={-50} y={-50} width={100} height={100} rx={16} fill={WHITE} stroke={INK} strokeWidth={5} />
          {[[0, 0], [-24, -24], [24, 24], [-24, 24], [24, -24], [-24, 0]].slice(0, dice + 1).map(([dx, dy], k) => <circle key={k} cx={dx} cy={dy} r={8} fill={INK} />)}
        </g>
        <g opacity={on(f, luck, 6)}><Plank x={250} y={540} t="NEEDS LUCK" col={RED} tc={WHITE} size={44} /></g>
        <Store x={760} y={FLOOR} s={0.5} o={on(f, shovel - 4, 6)} sign="TOOLS" />
        {f >= every - 4 && Array.from({ length: 5 }, (_, k) => { const t = ((f - every + 4) / 16 + k / 5) % 1; return <Coin key={k} x={lerp(340, 760, t)} y={lerp(900, 940, t) - Math.sin(Math.PI * t) * 120} s={0.45} /> })}
        <g opacity={on(f, paid, 6)}><Plank x={760} y={540} t="PAID BY EVERY DIGGER" col={GREEN} tc={WHITE} size={40} s={pop(f, paid)} /></g>
        <g opacity={on(f, lucky, 6)}><Plank x={760} y={640} t="LUCKY OR NOT" col={GOLD} tc={INK} size={40} /></g>
        <Glint f={f} at={idea} x={CX} y={560} col={GOLD} />
        <Glint f={f} at={not} x={760} y={760} col={WHITE} />
      </g>}
      {/* # F) 100 diggers: a handful strike it big, all 100 pay */}
      {F > 0.001 && <g opacity={F}>
        {grid.map((p, i) => { const lucky1 = luckyIdx.has(i) && f >= handful, [x, y] = allPay > 0 ? [lerp(p.x, CX, allPay * 0.0), p.y] : [p.x, p.y]
          return <g key={i} opacity={on(f, n100 - 6 + (i % 10) * 0.6, 4)}><circle cx={x} cy={y - 16} r={10} fill={lucky1 ? GOLD : INK2} /><path d={`M${x - 14} ${y + 8} Q${x - 14} ${y - 6} ${x} ${y - 6} Q${x + 14} ${y - 6} ${x + 14} ${y + 8} Z`} fill={lucky1 ? GOLD : INK2} /></g> })}
        <g opacity={on(f, handful, 6) * (1 - on(f, all, 6))}><Plank x={CX} y={1080} t="ONLY A HANDFUL STRIKE IT BIG" col={GOLD} tc={INK} size={40} s={pop(f, handful)} /></g>
        {f >= pay - 6 && Array.from({ length: 12 }, (_, k) => { const t = ((f - pay + 6) / 20 + k / 12) % 1, sx = 170 + (k % 10) * 70, sy = 500 + (k % 10) * 54; return <Coin key={k} x={lerp(sx, CX, t)} y={lerp(sy, 1120, t)} s={0.35} o={1 - t * 0.4} /> })}
        <g opacity={on(f, all, 6)}><Plank x={CX} y={1120} t="ALL 100 PAY THE STORE" col={GREEN} tc={WHITE} size={46} s={pop(f, all)} /></g>
        <g opacity={on(f, need, 6)} transform="translate(0 0)">
          <Pan x={240} y={1220} s={0.5 * pop(f, pan)} o={on(f, pan, 6)} />
          <g opacity={on(f, boots, 6)} transform={`translate(500 1210) scale(${0.6 * pop(f, boots)})`}><path d="M-40 -80 L10 -80 L10 0 L60 0 Q70 30 40 30 L-40 30 Z" fill={WOOD2} /></g>
          <Shovel x={760} y={1230} s={0.4 * pop(f, shovelb)} r={70} o={on(f, shovelb, 6)} />
        </g>
        <g opacity={on(f, day1, 6)}><Plank x={CX} y={432} t="PAID ON DAY ONE" col={WOOD} size={46} s={pop(f, day1)} /></g>
        <Glint f={f} at={big} x={CX} y={760} col={GOLD} />
      </g>}
      <Vig id="gr-rich" k={0.2} />
      <Headline f={f} lines={[[s9, 'STEP 2: WHO GOT RICH?', GOLD2, 100], [c('s11'), 'IT HAD A NAME', INK, 116], [c('s12'), 'A CLOTH MERCHANT', INK, 110], [c('s14'), 'THE SIMPLE IDEA', INK, 116], [c('s14b'), 'PICTURE 100 DIGGERS', INK, 100]]} />
    </g>
  )
}

export const GR_RICH = makePiece('gr-rich', 'Step two in the canyon: a wooden BRANNAN\'S STORE where a line of miners buys shovels and pans while coins stack up beside the keeper (FIRST MILLIONAIRE) and a gold pan gets a cross (NO GOLD DUG); a swinging plank sign MINING THE MINERS; then Levi Strauss (LEVI STRAUSS · 1853) beside a DRY GOODS store with bolts of denim and canvas (SAN FRANCISCO, FOR THE GROWING WEST), a PATENT · 1873 paper (TAILOR JACOB DAVIS) that becomes a pair of blue work trousers as copper rivets pop onto the pockets (METAL RIVETS, THE FIRST BLUE JEANS); two lanes, a digger rolling dice (NEEDS LUCK) and a TOOLS store collecting a coin from every digger (PAID BY EVERY DIGGER, LUCKY OR NOT); last a 10 by 10 grid of 100 diggers where only five turn gold (ONLY A HANDFUL STRIKE IT BIG) and coins stream from all of them (ALL 100 PAY THE STORE) for a pan, boots and a shovel (PAID ON DAY ONE).', {
  canvas: 'tall', mood: 'light', Component: Rich,
  beats: ["s9", "s9:who", "s9:really", "s9:rich", "s10:sam", "s10:store", "s10:sold", "s10:tools", "s10:supplies", "s10:newcomers", "s10:first", "s10:millionaire", "s10:without", "s10:himself", "s11:even", "s11:name", "s11:mining", "s11:miners", "s12:merchant", "s12:levi", "s12:arrived", "s12:francisco", "s12:cloth", "s12:goods", "s12:west", "s13:twenty", "s13:tailor", "s13:davis", "s13:patented", "s13:trousers", "s13:metal", "s13:rivets", "s13:first", "s13:jeans", "s14:idea", "s14:digger", "s14:luck", "s14:shovel", "s14:paid", "s14:every", "s14:lucky", "s14:not", "s14b:100", "s14b:handful", "s14b:big", "s14b:all", "s14b:need", "s14b:pan", "s14b:boots", "s14b:shovel", "s14b:pay", "s14b:one", "s11", "s12", "s14", "s14b"],
  sfx: [['s10:millionaire', 'cash', 0.25], ['s11:mining', 'thud', 0.2], ['s13:rivets', 'tick', 0.2], ['s13:jeans', 'pop', 0.25], ['s14:paid', 'coin', 0.2], ['s14b:pay', 'cash', 0.2]] })
