// ---------------------------------------------------------------- s5–s9: step one — the meeting.
// A) the store light: a small Netflix office — a desk piled with red mailer envelopes that fly out one by one to a row of
//    little houses (MAILED TO HOMES); a SEPT 2000 calendar; a red down-arrow LOSING MONEY. B) a meeting room: a long table;
//    two founders on the left (HASTINGS, RANDOLPH tags) and Blockbuster's bosses on the right; a pitch board fills:
//    BUY US: $50M + WE RUN YOUR ONLINE BUSINESS (a little laptop). C) HA HA bubbles bounce from the right side as the bosses
//    laugh (RANDOLPH'S MEMORY); then a quote card swings in from the other side: "NO SERIOUS TALKS" — BLOCKBUSTER'S BOSS.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person, type Beat } from '../aimoney/common'
import { Store, Vig, Headline, Sticker, Envelope, Glint, win, flyTo, CX, FLOOR, WHITE, ROYAL, ROYAL2, TICKET, NRED, NRED2, INK, INK2, GREY, WOOD, TXT } from './kit'

const Meet: React.FC<PieceProps> = ({ f, c }) => {
  const s5 = c('s5'), meeting = c('s5:meeting')
  const september = c('s6:september'), netflix = c('s6:netflix'), small = c('s6:small'), mailed = c('s6:mailed'), dvds = c('s6:dvds'), homes = c('s6:homes'), losing = c('s6:losing'), money = c('s6:money')
  const founders = c('s7:founders'), hastings = c('s7:hastings'), randolph = c('s7:randolph'), went = c('s7:went'), meet = c('s7:meet'), bosses = c('s7:bosses')
  const offer = c('s8:offer'), buy = c('s8:buy'), n50 = c('s8:50'), run = c('s8:run'), online = c('s8:online')
  const says = c('s9:says'), side = c('s9:side'), barely = c('s9:barely'), laughing = c('s9:laughing'), boss = c('s9:boss'), said = c('s9:said'), never = c('s9:never'), serious = c('s9:serious'), talks = c('s9:talks')

  const A = win(f, s5 - 2, founders - 4), B = on(f, founders - 4, 8)
  const fL: Beat[] = [[founders - 4, 'idle', 'smiling'], [offer, 'present', 'smiling'], [laughing, 'nervous', 'worried']]
  const fR: Beat[] = [[founders - 4, 'idle', 'smiling'], [run, 'point', 'smiling'], [laughing, 'oops', 'worried']]
  const bossB: Beat[] = [[bosses - 6, 'armsCrossed', 'neutral'], [barely, 'leanBack', 'smug'], [laughing, 'celebrate', 'smiling'], [boss, 'explain', 'neutral']]
  return (
    <g>
      <Store f={f} id="bb-meet" shelves={0.5} />
      {/* # A) a small DVD-by-mail company, losing money */}
      {A > 0.001 && <g opacity={A}>
        <g transform={`translate(260 ${FLOOR})`} opacity={on(f, small - 6, 6)}>
          <rect x={-180} y={-200} width={360} height={30} rx={8} fill={WOOD} /><rect x={-160} y={-170} width={24} height={170} fill={WOOD} /><rect x={136} y={-170} width={24} height={170} fill={WOOD} />
          {[0, 1, 2, 3].map((k) => <g key={k} transform={`translate(${-60 + (k % 2) * 30} ${-240 - k * 34})`}><Envelope x={0} y={0} s={0.5} /></g>)}
          <Sticker x={0} y={-430} t="NETFLIX" col={NRED} tc={WHITE} size={48} s={pop(f, netflix)} o={on(f, netflix, 6)} />
        </g>
        {Array.from({ length: 4 }, (_, k) => <g key={k} transform={`translate(${560 + k * 110} ${FLOOR})`} opacity={on(f, homes - 6 + k * 2, 6)}>
          <rect x={-40} y={-80} width={80} height={80} fill={WHITE} stroke={ROYAL2} strokeWidth={4} /><path d="M-52 -78 L0 -126 L52 -78 Z" fill={ROYAL} />
        </g>)}
        {Array.from({ length: 4 }, (_, k) => { const t0 = mailed - 4 + k * 6, [x, y, t] = flyTo(f, t0, [260, FLOOR - 320], [560 + k * 110, FLOOR - 140], 22, 160)
          return f >= t0 && t < 1 ? <Envelope key={k} x={x} y={y} s={0.4} r={(f - t0) * 6} /> : null })}
        <g opacity={on(f, homes, 6)}><Sticker x={720} y={960} t="MAILED TO HOMES" size={40} /></g>
        <g opacity={on(f, september - 4, 6)} transform={`translate(760 560) scale(${pop(f, september - 4)})`}>
          <rect x={-110} y={-90} width={220} height={180} rx={14} fill={WHITE} stroke={INK} strokeWidth={4} />
          <rect x={-110} y={-90} width={220} height={50} rx={14} fill={NRED} /><text y={-54} textAnchor="middle" fill={WHITE} style={TXT(36, 3)}>SEPT</text>
          <text y={60} textAnchor="middle" fill={INK} style={TXT(100)}>2000</text>
        </g>
        <g opacity={on(f, losing - 2, 6)} transform={`translate(260 ${lerp(560, 640, on(f, money, 16))})`}>
          <path d="M-36 -80 L36 -80 L36 20 L76 20 L0 110 L-76 20 L-36 20 Z" fill={NRED} />
          <text y={180} textAnchor="middle" fill={NRED2} style={TXT(52, 3)}>LOSING MONEY</text>
        </g>
        <Glint f={f} at={meeting} x={CX} y={500} col={TICKET} />
        <Glint f={f} at={dvds} x={420} y={FLOOR - 300} col={WHITE} />
      </g>}
      {/* # B+C) the meeting */}
      {B > 0.001 && <g opacity={B}>
        <Person f={f} who="hero" beats={fL} x={130} y={FLOOR} s={0.62} />
        <Person f={f} who="buyer" beats={fR} x={290} y={FLOOR} s={0.62} o={on(f, randolph - 6, 6)} />
        <g opacity={on(f, hastings, 6)}><Sticker x={130} y={740} t="HASTINGS" col={NRED} tc={WHITE} size={34} /></g>
        <g opacity={on(f, randolph, 6)}><Sticker x={290} y={810} t="RANDOLPH" col={NRED} tc={WHITE} size={34} /></g>
        <Person f={f} who="owner" beats={bossB} x={720} y={FLOOR} s={0.62} o={on(f, bosses - 6, 6)} />
        <Person f={f} who="investor" beats={bossB} x={880} y={FLOOR} s={0.62} o={on(f, bosses - 2, 6)} />
        <g opacity={on(f, bosses, 6)}><Sticker x={800} y={780} t="BLOCKBUSTER" col={ROYAL} tc={TICKET} size={38} /></g>
        {/* # the long table */}
        <rect x={60} y={FLOOR - 120} width={880} height={26} rx={8} fill={WOOD} opacity={on(f, went - 4, 6)} />
        <rect x={100} y={FLOOR - 94} width={20} height={94} fill={WOOD} opacity={on(f, went - 4, 6)} /><rect x={880} y={FLOOR - 94} width={20} height={94} fill={WOOD} opacity={on(f, went - 4, 6)} />
        {/* # the pitch board */}
        <g opacity={on(f, offer - 4, 6) * (1 - on(f, said - 4, 8))} transform={`translate(${CX} 600) scale(${pop(f, offer - 4)})`}>
          <rect x={-300} y={-150} width={600} height={300} rx={16} fill={WHITE} stroke={INK} strokeWidth={6} />
          <text y={-80} textAnchor="middle" fill={INK} style={TXT(50, 3)}>BUY US FOR</text>
          <text y={10} textAnchor="middle" fill={NRED} style={TXT(110)} opacity={on(f, n50, 6)}>$50M</text>
          <text y={100} textAnchor="middle" fill={ROYAL2} style={TXT(42, 2)} opacity={on(f, run, 6)}>+ WE RUN YOUR {f >= online ? 'ONLINE' : '…'}</text>
        </g>
        {/* # laughter */}
        {f >= laughing - 6 && f < boss && [0, 1, 2].map((k) => <g key={k} transform={`translate(${740 + k * 70} ${820 - ((f - laughing + k * 8) % 40) * 4})`} opacity={1 - ((f - laughing + k * 8) % 40) / 40}>
          <text textAnchor="middle" fill={TICKET} style={TXT(60)}>HA</text></g>)}
        <g opacity={on(f, says, 6) * (1 - on(f, boss - 4, 6))}><Sticker x={CX} y={800} t="RANDOLPH'S MEMORY" col={NRED} tc={WHITE} size={40} /></g>
        <g opacity={on(f, said - 4, 6)} transform={`translate(${CX} 600) rotate(${-3 + 2 * Math.sin(f / 10)}) scale(${pop(f, said - 4)})`}>
          <rect x={-300} y={-70} width={600} height={140} rx={14} fill={ROYAL} />
          <text y={-6} textAnchor="middle" fill={WHITE} style={TXT(54, 3)}>{f >= serious ? '"NO SERIOUS TALKS"' : '"…"'}</text>
          <text y={46} textAnchor="middle" fill={TICKET} style={TXT(34, 3)}>— BLOCKBUSTER'S BOSS</text>
        </g>
        <Glint f={f} at={meet} x={CX} y={FLOOR - 200} col={TICKET} />
        <Glint f={f} at={buy} x={CX - 200} y={520} col={NRED} />
        <Glint f={f} at={side} x={800} y={760} col={TICKET} />
        <Glint f={f} at={never} x={CX + 230} y={820} col={WHITE} />
        <Glint f={f} at={talks} x={CX - 230} y={900} col={TICKET} />
      </g>}
      <Vig id="bb-meet" k={0.18} />
      <Headline f={f} lines={[[s5, 'STEP 1: THE MEETING', ROYAL2, 100], [founders, 'NETFLIX MEETS BLOCKBUSTER', INK, 84], [offer, 'THE OFFER', NRED2, 120], [says, 'THE REACTION', INK, 116]]} />
    </g>
  )
}

export const BB_MEET = makePiece('bb-meet', 'Step one in the pale video-store light: a small NETFLIX desk piled with red mailer envelopes that fly out one by one to a row of little blue-roofed houses (MAILED TO HOMES), a SEPT 2000 calendar and a red down arrow (LOSING MONEY); then a meeting room with a long wood table, two founders on the left (HASTINGS, RANDOLPH tags) and two BLOCKBUSTER bosses on the right, a white pitch board filling BUY US FOR $50M + WE RUN YOUR ONLINE; yellow HA bubbles float up as the bosses laugh (RANDOLPH\'S MEMORY), then a royal-blue quote card "NO SERIOUS TALKS" — BLOCKBUSTER\'S BOSS.', {
  canvas: 'tall', mood: 'light', Component: Meet,
  beats: ["s5", "s5:meeting", "s6:september", "s6:netflix", "s6:small", "s6:mailed", "s6:dvds", "s6:homes", "s6:losing", "s6:money", "s7:founders", "s7:hastings", "s7:randolph", "s7:went", "s7:meet", "s7:bosses", "s8:offer", "s8:buy", "s8:50", "s8:run", "s8:online", "s9:says", "s9:side", "s9:barely", "s9:laughing", "s9:boss", "s9:said", "s9:never", "s9:serious", "s9:talks"],
  sfx: [['s6:mailed', 'swish', 0.2], ['s6:losing', 'thud', 0.15], ['s8:50', 'pop', 0.25], ['s9:laughing', 'pop', 0.15], ['s9:serious', 'thud', 0.2]] })
