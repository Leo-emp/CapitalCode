// ---------------------------------------------------------------- s15–s18: step three — today's gold rush.
// A) the night mine of light: dark hills glowing gold from inside; three AI-company diggers (AI LAB tags) dig with glowing
//    shovels into a hill whose shafts are lit server racks — HOPING TO STRIKE IT RICH. B) a glowing store marked NVIDIA on
//    the right hands each digger a shovel whose blade is a chip; coins stream back to the store — THE SHOVEL SELLER.
// C) a tall gold bar: ≈ $216 BILLION (YEAR TO JAN 2026), with its lower part lit green: ≈ $194B FROM DATA CENTERS.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person, type Beat } from '../aimoney/common'
import { NightMine, Vig, Headline, Plank, Shovel, Coin, Glint, win, CX, FLOOR, WHITE, GOLD, GOLD2, INK, GREEN, NV, CANVAS, TXT } from './kit'

const Today: React.FC<PieceProps> = ({ f, c }) => {
  const s15 = c('s15'), todays = c("s15:today's"), rush = c('s15:rush')
  const companies = c('s16:companies'), racing = c('s16:racing'), build = c('s16:build'), ai = c('s16:ai'), digger = c('s16:digger'), hoping = c('s16:hoping'), rich = c('s16:rich')
  const many = c('s17:many'), buy = c('s17:buy'), chips = c('s17:chips'), nvidia = c('s17:nvidia'), makes = c('s17:makes'), shovel = c('s17:shovel'), seller = c('s17:seller')
  const january = c('s18:january'), brought = c('s18:brought'), n216 = c('s18:216'), n194 = c('s18:194'), data = c('s18:data'), centers = c('s18:centers'), runs = c('s18:runs')

  const A = win(f, s15 - 2, c('s18') - 4), Cc = on(f, c('s18') - 4, 8)
  const dig: Beat[] = [[s15 - 2, 'hold', 'smiling'], [racing, 'push', 'smiling'], [hoping, 'pull', 'smiling'], [buy, 'receive', 'smiling']]
  const tall = on(f, brought - 4, 10) * 0.3 + on(f, n216 - 4, 18) * 0.7
  const dc = on(f, n194 - 4, 16)
  return (
    <g>
      <NightMine f={f} id="gr-today" />
      {A > 0.001 && <g opacity={A}>
        {/* # the glowing hill with rack shafts */}
        <g transform="translate(330 0)">
          <path d={`M-260 ${FLOOR} Q-180 760 0 700 Q180 760 260 ${FLOOR} Z`} fill="#123430" stroke={GOLD} strokeWidth={4} opacity={on(f, s15 - 2, 8)} />
          {[[-120, 1000], [0, 880], [110, 1020]].map(([x, y], k) => <g key={k} opacity={on(f, todays + k * 4, 6)}><rect x={x - 44} y={y} width={88} height={140} rx={8} fill="#0A1F1C" stroke={GOLD} strokeWidth={3} />
            {[0, 1, 2, 3].map((r) => <rect key={r} x={x - 30} y={y + 14 + r * 30} width={60} height={16} rx={3} fill={(r + k + Math.floor(f / 7)) % 3 === 0 ? GOLD : '#2E5E57'} />)}</g>)}
        </g>
        {[0, 1, 2].map((k) => <g key={k} opacity={on(f, companies + k * 4, 6)}>
          <Person f={f} who={['hero', 'investorF', 'buyer'][k]} beats={dig} x={130 + k * 200} y={FLOOR} s={0.5} />
          <Plank x={130 + k * 200} y={FLOOR - 330} t="AI LAB" col={GOLD} tc={INK} size={30} />
        </g>)}
        <g opacity={on(f, hoping, 6) * (1 - on(f, many, 6))}><Plank x={330} y={600} t="HOPING TO STRIKE IT RICH" col={GOLD} tc={INK} size={40} s={pop(f, hoping)} /></g>
        {/* # the Nvidia store */}
        <g opacity={on(f, many - 4, 8)} transform={`translate(800 ${FLOOR})`}>
          <rect x={-130} y={-360} width={260} height={360} rx={12} fill="#10231F" stroke={NV} strokeWidth={6} />
          <rect x={-150} y={-440} width={300} height={90} rx={12} fill={NV} /><text y={-380} textAnchor="middle" fill={INK} style={TXT(60, 6)}>NVIDIA</text>
          {[0, 1].map((k) => <Shovel key={k} x={-60 + k * 120} y={-40} s={0.55} r={k ? 8 : -8} chip />)}
        </g>
        {[0, 1, 2].map((k) => { const t0 = chips - 4 + k * 8, t = span(f, t0, t0 + 20); return f >= t0 && t < 1 ? <Shovel key={k} x={lerp(800, 130 + k * 200, t)} y={lerp(FLOOR - 200, FLOOR - 160, t) - Math.sin(Math.PI * t) * 160} s={0.5} r={-20} chip /> : null })}
        {f >= nvidia && Array.from({ length: 6 }, (_, k) => { const t = ((f - nvidia) / 22 + k / 6) % 1; return <Coin key={k} x={lerp(130 + (k % 3) * 200, 800, t)} y={lerp(FLOOR - 120, FLOOR - 300, t) - Math.sin(Math.PI * t) * 100} s={0.4} /> })}
        <g opacity={on(f, seller, 6)}><Plank x={760} y={600} t="THE SHOVEL SELLER" col={NV} tc={INK} size={48} s={pop(f, seller)} /></g>
        <Glint f={f} at={rush} x={330} y={680} col={GOLD} />
        <Glint f={f} at={build} x={200} y={900} col={WHITE} />
        <Glint f={f} at={ai} x={460} y={860} col={GOLD} />
        <Glint f={f} at={digger} x={330} y={FLOOR - 200} col={WHITE} />
        <Glint f={f} at={rich} x={600} y={720} col={GOLD} />
        <Glint f={f} at={makes} x={800} y={FLOOR - 460} col={NV} />
        <Glint f={f} at={shovel} x={740} y={FLOOR - 120} col={WHITE} />
      </g>}
      {/* # C) ≈ $216B, ≈ $194B from data centers */}
      {Cc > 0.001 && <g opacity={Cc}>
        <g transform={`translate(${CX} ${FLOOR - 40})`}>
          <rect x={-130} y={-lerp(0, 700, tall)} width={260} height={lerp(0, 700, tall)} rx={14} fill={GOLD} stroke={GOLD2} strokeWidth={5} />
          <rect x={-130} y={-lerp(0, 628, dc)} width={260} height={lerp(0, 628, dc)} rx={14} fill={GREEN} opacity={0.85} />
          <line x1={-200} y1={0} x2={200} y2={0} stroke={GOLD} strokeWidth={6} />
        </g>
        <g opacity={on(f, n216, 6)}><Plank x={CX} y={FLOOR - 40 - 700 - 60} t="≈ $216 BILLION" col={GOLD} tc={INK} size={56} s={pop(f, n216)} /></g>
        <g opacity={on(f, january, 6)}><Plank x={CX} y={1210} t="YEAR TO JAN 2026" col={CANVAS} tc={INK} size={36} /></g>
        <g opacity={on(f, n194, 6)}><Plank x={790} y={820} t="≈ $194B" col={GREEN} tc={WHITE} size={52} s={pop(f, n194)} /></g>
        <g opacity={on(f, data, 6)}><Plank x={790} y={920} t={f >= centers ? 'FROM DATA CENTERS' : 'FROM DATA…'} col={INK} tc={WHITE} size={34} /></g>
        <Glint f={f} at={runs} x={CX} y={900} col={WHITE} />
      </g>}
      <Vig id="gr-today" k={0.3} />
      <Headline f={f} ink={WHITE} lines={[[s15, "STEP 3: TODAY'S RUSH", GOLD, 104], [many, 'WHO SELLS THE SHOVELS?', WHITE, 96], [c('s18'), 'NVIDIA, LAST YEAR', NV, 110]]} />
    </g>
  )
}

export const GR_TODAY = makePiece('gr-today', 'Step three in a night mine of light: dark teal hills glowing gold from inside, a hill whose shafts are lit server racks, three diggers tagged AI LAB digging (HOPING TO STRIKE IT RICH); a glowing NVIDIA store on the right hands each digger a shovel whose blade is a chip while coins stream back to it (THE SHOVEL SELLER); last a tall gold bar ≈ $216 BILLION (YEAR TO JAN 2026) whose lower part lights green ≈ $194B FROM DATA CENTERS.', {
  canvas: 'tall', mood: 'dark', Component: Today,
  beats: ["s15", "s15:today's", "s15:rush", "s16:companies", "s16:racing", "s16:build", "s16:ai", "s16:digger", "s16:hoping", "s16:rich", "s17:many", "s17:buy", "s17:chips", "s17:nvidia", "s17:makes", "s17:shovel", "s17:seller", "s18:january", "s18:brought", "s18:216", "s18:194", "s18:data", "s18:centers", "s18:runs", "s18"],
  sfx: [['s16:ai', 'glitch', 0.15], ['s17:nvidia', 'coin', 0.2], ['s18:216', 'cash', 0.25], ['s18:194', 'pop', 0.2]] })
