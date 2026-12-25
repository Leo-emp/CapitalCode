// ---------------------------------------------------------------- s16–s19: step three — what happened next.
// A) the night living room: the red envelope grows and flips into a TV whose screen lights with a play button (STREAMING);
//    beside it the Blockbuster store front dims and a red BANKRUPT · 2010 stamp lands. B) 2013: the store's sign drops and a
//    CLOSED sign swings on the door (LAST STORES CLOSING). C) the TV fills: a rising red bar to $45 BILLION · 2025 and a crowd
//    of tiny glowing viewers: 325 MILLION+ MEMBERSHIPS. D) a clock face sweeps 10 hours while a $50M envelope fills with
//    coins: $50 MILLION ≈ EVERY 10 HOURS.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Living, Vig, Headline, Sticker, Envelope, StoreFront, TV, Coin, Glint, win, CX, FLOOR, WHITE, ROYAL, TICKET, NRED, NRED2, INK, TVGLOW, GREY, TXT } from './kit'

const Next: React.FC<PieceProps> = ({ f, c }) => {
  const s16 = c('s16'), happened = c('s16:happened'), next = c('s16:next')
  const growing = c('s17:growing'), moved = c('s17:moved'), streaming = c('s17:streaming'), bb = c('s17:blockbuster'), filed = c('s17:filed'), bankruptcy = c('s17:bankruptcy')
  const by = c('s17b:by'), closing = c('s17b:closing'), last = c('s17b:last'), stores = c('s17b:stores'), us = c('s17b:us')
  const brought = c('s18:brought'), n45 = c('s18:45'), more = c('s18:more'), n325 = c('s18:325'), memberships = c('s18:memberships')
  const means = c('s19:means'), brings = c('s19:brings'), n50 = c('s19:50'), every = c('s19:every'), n10 = c('s19:10')

  const A = win(f, s16 - 2, c('s18') - 4), Cc = win(f, c('s18') - 4, c('s19') - 4), D = on(f, c('s19') - 4, 8)
  const morph = on(f, moved - 4, 14)
  const bar = on(f, brought - 4, 10) * 0.3 + on(f, n45 - 4, 18) * 0.7
  const sweep = span(f, every - 10, n10 + 20)
  return (
    <g>
      <Living f={f} id="bb-next" />
      {/* # A+B) Netflix streams, Blockbuster goes bankrupt, the last stores close */}
      {A > 0.001 && <g opacity={A}>
        <g opacity={1 - morph}><Envelope x={300} y={820} s={lerp(0.9, 1.3, on(f, growing - 4, 20)) * pop(f, s16 - 2)} label="NETFLIX" /></g>
        <g opacity={morph}>
          <TV x={300} y={FLOOR} s={0.72}>
            <rect x={-270} y={-170} width={540} height={340} fill={NRED} opacity={0.3 + 0.3 * on(f, streaming, 10)} />
            <path d="M-40 -60 L70 0 L-40 60 Z" fill={WHITE} opacity={on(f, streaming, 6)} />
          </TV>
          <g opacity={on(f, streaming, 6)}><Sticker x={300} y={760} t="STREAMING" col={NRED} tc={WHITE} size={46} s={pop(f, streaming)} /></g>
        </g>
        <StoreFront x={760} y={FLOOR} s={0.55 * pop(f, bb - 6)} o={on(f, bb - 6, 6)} dim={on(f, filed, 14)} />
        <g opacity={on(f, bankruptcy - 2, 6) * (1 - on(f, closing - 4, 6))} transform={`translate(760 820) rotate(-12) scale(${lerp(1.5, 1, on(f, bankruptcy - 2, 8))})`}>
          <rect x={-200} y={-70} width={400} height={140} rx={14} fill="none" stroke={NRED} strokeWidth={10} />
          <text y={-4} textAnchor="middle" fill={NRED} style={TXT(70, 4)}>BANKRUPT</text><text y={50} textAnchor="middle" fill={NRED} style={TXT(44, 4)}>2010</text>
        </g>
        <g opacity={on(f, by - 2, 6)}>
          <g transform={`translate(760 ${FLOOR - 860 * 0.55 * 0 - 236 + lerp(0, 220, on(f, last - 4, 14))}) rotate(${lerp(0, 14, on(f, last - 4, 14))})`}><rect x={-176} y={-28} width={352} height={56} rx={8} fill="#2A3350" /></g>
          <g transform={`translate(760 ${FLOOR - 140}) rotate(${6 * Math.sin((f - closing) / 6)})`} opacity={on(f, closing, 6)}><line x1={0} y1={-60} x2={0} y2={-30} stroke={GREY} strokeWidth={4} /><rect x={-70} y={-30} width={140} height={60} rx={8} fill={WHITE} /><text y={14} textAnchor="middle" fill={NRED} style={TXT(40, 3)}>CLOSED</text></g>
          <Sticker x={760} y={600} t={f >= us ? 'LAST US STORES CLOSING' : '2013'} col={ROYAL} tc={WHITE} size={40} s={pop(f, by - 2)} />
        </g>
        <Glint f={f} at={happened} x={CX} y={560} col={TVGLOW} />
        <Glint f={f} at={next} x={300} y={620} col={NRED} />
        <Glint f={f} at={stores} x={760} y={FLOOR - 300} col={WHITE} />
      </g>}
      {/* # C) $45 billion, 325 million memberships */}
      {Cc > 0.001 && <g opacity={Cc}>
        <TV x={CX} y={FLOOR} s={1.2 * pop(f, c('s18') - 4)}>
          <rect x={-270} y={-170} width={540} height={340} fill="#0B0F1E" />
          <rect x={-220} y={150 - lerp(0, 280, bar)} width={140} height={lerp(0, 280, bar)} rx={8} fill={NRED} />
          <text x={-150} y={140 - lerp(0, 280, bar) - 16} textAnchor="middle" fill={WHITE} style={TXT(44)} opacity={on(f, n45, 6)}>$45B</text>
          {Array.from({ length: 60 }, (_, i) => <circle key={i} cx={-30 + (i % 10) * 26} cy={-120 + Math.floor(i / 10) * 46} r={9} fill={TVGLOW} opacity={on(f, more + i * 0.5, 4)} />)}
        </TV>
        <g opacity={on(f, n45, 6)}><Sticker x={280} y={450} t="$45 BILLION · 2025" col={NRED} tc={WHITE} size={46} s={pop(f, n45)} /></g>
        <g opacity={on(f, n325, 6)}><Sticker x={740} y={450} t="325M+ MEMBERS" col={TVGLOW} tc={INK} size={46} s={pop(f, n325)} /></g>
        <Glint f={f} at={memberships} x={740} y={520} col={TVGLOW} />
      </g>}
      {/* # D) $50 million about every 10 hours */}
      {D > 0.001 && <g opacity={D}>
        <g transform={`translate(300 760) scale(${pop(f, means - 4)})`}>
          <circle r={170} fill={WHITE} stroke={TVGLOW} strokeWidth={10} />
          <path d={`M0 0 L0 -160 A160 160 0 ${sweep * (10 / 12) > 0.5 ? 1 : 0} 1 ${Math.sin(sweep * (10 / 12) * 2 * Math.PI) * 160} ${-Math.cos(sweep * (10 / 12) * 2 * Math.PI) * 160} Z`} fill={TVGLOW} opacity={0.5} />
          <line x1={0} y1={0} x2={Math.sin(sweep * (10 / 12) * 2 * Math.PI) * 130} y2={-Math.cos(sweep * (10 / 12) * 2 * Math.PI) * 130} stroke={INK} strokeWidth={10} strokeLinecap="round" />
          <circle r={14} fill={INK} />
          <text y={230} textAnchor="middle" fill={WHITE} style={TXT(64)}>{f >= n10 ? '≈ 10 HOURS' : 'HOURS'}</text>
        </g>
        <Envelope x={740} y={820} s={1.3 * pop(f, brings - 4)} o={on(f, brings - 4, 6)} label="$50 MILLION" />
        {f >= n50 - 4 && Array.from({ length: 6 }, (_, i) => { const t = ((f - n50 + 4) / 18 + i / 6) % 1; return <Coin key={i} x={740 + (i % 2 ? 40 : -40)} y={lerp(440, 760, t)} s={0.55} o={1 - t * 0.3} /> })}
        <Glint f={f} at={n50} x={740} y={680} col={TICKET} />
      </g>}
      <Vig id="bb-next" k={0.3} />
      <Headline f={f} ink={WHITE} lines={[[s16, 'STEP 3: WHAT NEXT?', TVGLOW, 104], [bb, 'BLOCKBUSTER…', WHITE, 116], [c('s18'), 'NETFLIX IN 2025', NRED, 116], [c('s19'), '$50M EVERY…', WHITE, 120]]} />
    </g>
  )
}

export const BB_NEXT = makePiece('bb-next', 'Step three in a night living room lit by a TV glow: the red NETFLIX envelope grows and turns into a TV with a white play button (STREAMING), while a small BLOCKBUSTER store front beside it dims and a red BANKRUPT 2010 stamp lands; then its sign drops, a CLOSED sign swings on the door (2013, LAST US STORES CLOSING); a big TV fills with a rising red $45B bar and a crowd of glowing viewer dots ($45 BILLION · 2025, 325 MILLION+, PAID MEMBERSHIPS); last a clock sweeps about 10 hours while coins pour into a $50 MILLION envelope.', {
  canvas: 'tall', mood: 'dark', Component: Next,
  beats: ["s16", "s16:happened", "s16:next", "s17:growing", "s17:moved", "s17:streaming", "s17:blockbuster", "s17:filed", "s17:bankruptcy", "s17b:by", "s17b:closing", "s17b:last", "s17b:stores", "s17b:us", "s18:brought", "s18:45", "s18:more", "s18:325", "s18:memberships", "s19:means", "s19:brings", "s19:50", "s19:every", "s19:10", "s18", "s19"],
  sfx: [['s17:streaming', 'riser', 0.15], ['s17:bankruptcy', 'thud', 0.3], ['s17b:last', 'crack', 0.2], ['s18:45', 'pop', 0.2], ['s19:10', 'ding', 0.25]] })
