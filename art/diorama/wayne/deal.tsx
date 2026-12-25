// ---------------------------------------------------------------- s5–s7: who he was, the 45/45/10 split, a partnership.
// A) the workshop: Ronald Wayne steps in with a WAYNE name tag; a little arcade cabinet labelled ATARI glows on the wall;
//    JOBS and WOZNIAK step in beside him, younger, with their own tags. B) a chunky olive typewriter: its keys bounce and a
//    big sheet rises out of it; a pie grows slice by slice on the words — 45% teal JOBS, 45% rust WOZNIAK, 10% mustard
//    WAYNE; the two Steves turn to argue and Wayne raises a hand between them (the tie-breaker). C) a sign COMPANY swings
//    in and gets a red cross; the three hold up one long banner: PARTNERSHIP.
import React from 'react'
import { lerp, on, pop } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person, type Beat } from '../aimoney/common'
import { Shop, Vig, Headline, Tag, Typewriter, Pie, Cross, Glint, win, CX, FLOOR, WHITE, MUSTARD, RUST, TEAL, INK, CREAM, WALNUT, WALNUT2, OLIVE, TXT } from './kit'

const Deal: React.FC<PieceProps> = ({ f, c }) => {
  const s5 = c('s5'), ronald = c('s5:ronald'), worked = c('s5:worked'), jobs = c('s5:jobs'), atari = c('s5:atari'), older = c('s5:older'), partner = c('s5:partner'), woz = c('s5:wozniak')
  const april = c('s6'), typed = c('s6:typed'), agreement = c('s6:agreement'), himself = c('s6:himself'), jobs6 = c('s6:jobs'), n45 = c('s6:45'), woz6 = c('s6:wozniak'), n45b = c('s6:45#2'), wayne6 = c('s6:wayne'), n10 = c('s6:10'), settle = c('s6:settle'), args = c('s6:arguments'), two = c('s6:two')
  const s7 = c('s7'), part = c('s7:part'), miss = c('s7:miss'), apple = c('s7:apple'), company = c('s7:company'), yet = c('s7:yet'), partnership = c('s7:partnership')

  const A = win(f, s5 - 2, april - 4), B = win(f, april - 4, s7 - 2), Cc = on(f, s7 - 2, 8)
  const wayne: Beat[] = [[s5 - 2, 'idle', 'smiling'], [worked, 'present', 'smiling'], [older, 'pockets', 'neutral']]
  const steveJ: Beat[] = [[jobs - 4, 'idle', 'smiling'], [partner, 'point', 'smiling']]
  const steveW: Beat[] = [[woz - 4, 'waveA', 'smiling', 'waveB', 14], [woz + 30, 'idle', 'smiling']]
  const pJ: Beat[] = [[april - 4, 'idle', 'neutral'], [settle, 'angry', 'angry'], [two + 10, 'idle', 'neutral']]
  const pW: Beat[] = [[april - 4, 'idle', 'neutral'], [settle, 'crossNoA', 'angry', 'crossNoB', 12], [two + 10, 'idle', 'neutral']]
  const pR: Beat[] = [[april - 4, 'typeSit', 'thinking'], [n10, 'stop', 'neutral'], [two + 10, 'relax', 'smiling']]
  const parts = [{ v: 45 * on(f, n45 - 4, 12), col: TEAL }, { v: 45 * on(f, n45b - 4, 12), col: RUST }, { v: 10 * on(f, n10 - 4, 12), col: MUSTARD }, { v: Math.max(0.0001, 100 - 45 * on(f, n45 - 4, 12) - 45 * on(f, n45b - 4, 12) - 10 * on(f, n10 - 4, 12)), col: '#E8D9BC' }]
  const banner: Beat[] = [[s7 - 2, 'idle', 'neutral'], [partnership, 'holdUp', 'smiling']]
  return (
    <g>
      <Shop f={f} id="rw-deal" />
      {/* # A) Ronald Wayne, Atari, the two Steves */}
      {A > 0.001 && <g opacity={A}>
        <g opacity={on(f, atari - 4, 8)} transform={`translate(800 ${FLOOR}) scale(${0.9 * pop(f, atari - 4)})`}>
          <ellipse cx={0} cy={6} rx={110} ry={14} fill="rgba(60,30,10,0.22)" />
          <path d="M-80 0 L-80 -380 L-60 -440 L80 -440 L80 0 Z" fill={WALNUT} stroke={WALNUT2} strokeWidth={5} />
          <rect x={-60} y={-410} width={120} height={50} rx={6} fill={MUSTARD} /><text y={-372} textAnchor="middle" fill={INK} style={TXT(40, 3)}>ATARI</text>
          <rect x={-56} y={-340} width={112} height={100} rx={8} fill="#1C2A22" /><circle cx={-20 + 30 * Math.sin(f / 8)} cy={-290} r={8} fill="#7CFF9A" /><rect x={30} y={-310} width={8} height={30} fill="#7CFF9A" />
          <rect x={-70} y={-220} width={140} height={40} rx={6} fill={WALNUT2} /><circle cx={-30} cy={-200} r={10} fill={RUST} /><circle cx={20} cy={-200} r={8} fill={TEAL} />
        </g>
        <Person f={f} who="owner" beats={wayne} x={480} y={FLOOR} s={0.82 * pop(f, s5 - 2)} />
        <g opacity={on(f, ronald, 6)}><Tag x={480} y={620} t="RONALD WAYNE" col={MUSTARD} tc={INK} size={46} s={pop(f, ronald)} /></g>
        <g opacity={on(f, jobs - 4, 8)}><Person f={f} who="hero" beats={steveJ} x={200} y={FLOOR} s={0.74} /><Tag x={200} y={830} t="JOBS" col={TEAL} size={40} /></g>
        <g opacity={on(f, woz - 4, 8)}><Person f={f} who="buyer" beats={steveW} x={760} y={FLOOR} s={0.74} /><Tag x={760} y={830} t="WOZNIAK" col={RUST} size={40} /></g>
        <g opacity={on(f, older, 6) * (1 - on(f, woz - 4, 6))}><Tag x={480} y={700} t="MUCH OLDER" col={WALNUT} size={40} s={pop(f, older)} /></g>
        <Glint f={f} at={worked} x={760} y={520} col={MUSTARD} />
      </g>}
      {/* # B) the agreement: 45 / 45 / 10 */}
      {B > 0.001 && <g opacity={B}>
        <Pie x={CX} y={660} r={210 * pop(f, agreement - 4)} parts={parts} hi={f >= n10 ? 2 : -1} />
        <g opacity={on(f, n45, 6)}><Tag x={300} y={470} t="JOBS 45%" col={TEAL} size={44} s={pop(f, n45)} /></g>
        <g opacity={on(f, n45b, 6)}><Tag x={720} y={800} t="WOZNIAK 45%" col={RUST} size={44} s={pop(f, n45b)} /></g>
        <g opacity={on(f, n10, 6)}><Tag x={720} y={470} t="WAYNE 10%" col={MUSTARD} tc={INK} size={44} s={pop(f, n10)} /></g>
        <Person f={f} who="owner" beats={pR} x={CX} y={FLOOR - 40} s={0.6} o={on(f, wayne6 - 10, 8)} />
        <Typewriter x={CX} y={FLOOR} s={0.85 * pop(f, april - 4)} f={f} typing={f >= typed && f < jobs6 ? 1 : 0} />
        <g opacity={on(f, settle - 6, 8)}>
          <Person f={f} who="hero" beats={pJ} x={170} y={FLOOR} s={0.66} />
          <Person f={f} who="buyer" beats={pW} x={830} y={FLOOR} s={0.66} />
          <g opacity={on(f, args, 6) * (1 - on(f, two + 10, 6))}>
            <path d={`M240 ${880 + 6 * Math.sin(f / 3)} l30 -40 l10 30 l30 -40`} fill="none" stroke={RUST} strokeWidth={8} strokeLinecap="round" />
            <path d={`M760 ${880 + 6 * Math.cos(f / 3)} l-30 -40 l-10 30 l-30 -40`} fill="none" stroke={TEAL} strokeWidth={8} strokeLinecap="round" />
          </g>
        </g>
        <Glint f={f} at={himself} x={CX} y={FLOOR - 260} col={WHITE} />
        <Glint f={f} at={jobs6} x={300} y={600} col={TEAL} />
        <Glint f={f} at={woz6} x={700} y={700} col={RUST} />
      </g>}
      {/* # C) not a company yet — a partnership */}
      {Cc > 0.001 && <g opacity={Cc}>
        <g opacity={1 - on(f, partnership - 4, 8)} transform={`translate(${CX} ${560}) rotate(${6 * Math.sin((f - s7) / 12) * (1 - on(f, company + 20, 20))}) scale(${pop(f, part)})`}>
          <line x1={-120} y1={-150} x2={-90} y2={-60} stroke={WALNUT2} strokeWidth={5} /><line x1={120} y1={-150} x2={90} y2={-60} stroke={WALNUT2} strokeWidth={5} />
          <rect x={-240} y={-60} width={480} height={130} rx={14} fill={CREAM} stroke={WALNUT} strokeWidth={6} />
          <text y={34} textAnchor="middle" fill={INK} style={TXT(86, 6)}>COMPANY</text>
          <g opacity={on(f, yet, 6)}><Cross x={0} y={4} s={1.1} /></g>
        </g>
        {[['hero', 220], ['owner', CX], ['buyer', 780]].map(([who, x], k) => <Person key={k} f={f} who={who as string} beats={banner} x={x as number} y={FLOOR} s={0.7} />)}
        <g opacity={on(f, partnership - 2, 6)} transform={`translate(${CX} ${790}) scale(${pop(f, partnership - 2)})`}>
          <rect x={-380} y={-70} width={760} height={140} rx={16} fill={OLIVE} />
          <text y={34} textAnchor="middle" fill={CREAM} style={TXT(96, 8)}>PARTNERSHIP</text>
        </g>
        <Glint f={f} at={miss} x={760} y={480} col={MUSTARD} />
        <Glint f={f} at={apple} x={260} y={480} col={RUST} />
      </g>}
      <Vig id="rw-deal" k={0.2} />
      <Headline f={f} lines={[[s5, 'RONALD WAYNE', INK, 116], [april, 'APRIL 1, 1976', INK, 116], [settle, 'THE TIE-BREAKER', RUST, 110], [s7, 'THE PART PEOPLE MISS', INK, 96]]} />
    </g>
  )
}

export const RW_DEAL = makePiece('rw-deal', 'Who he was, in the warm workshop: Ronald Wayne steps in with a mustard RONALD WAYNE tag and MUCH OLDER, a walnut ATARI arcade cabinet glows beside him, younger JOBS (teal tag) and WOZNIAK (rust tag, waving) step in; an olive typewriter with bouncing keys and a big pie growing slice by slice, JOBS 45% teal, WOZNIAK 45% rust, WAYNE 10% mustard lifting out, while Wayne types, then raises a stop hand as the two Steves argue on either side; a swinging COMPANY sign gets a red cross and the three hold up a long olive PARTNERSHIP banner.', {
  canvas: 'tall', mood: 'light', Component: Deal,
  beats: ["s5", "s5:ronald", "s5:worked", "s5:jobs", "s5:atari", "s5:older", "s5:partner", "s5:wozniak", "s6", "s6:typed", "s6:agreement", "s6:himself", "s6:jobs", "s6:45", "s6:wozniak", "s6:45#2", "s6:wayne", "s6:10", "s6:settle", "s6:arguments", "s6:two", "s7", "s7:part", "s7:miss", "s7:apple", "s7:company", "s7:yet", "s7:partnership"],
  sfx: [['s6:typed', 'tick', 0.2], ['s6:45', 'pop', 0.2], ['s6:45#2', 'pop', 0.2], ['s6:10', 'ding', 0.25], ['s7:yet', 'thud', 0.2], ['s7:partnership', 'pop', 0.25]] })
