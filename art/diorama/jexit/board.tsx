// ---------------------------------------------------------------- s12–s16: what happened — THE BOARDROOM AT NIGHT.
// A glass-walled boardroom high above a night city (teal-navy, unlike the plum stage). A long polished table runs
// toward the empty head chair under its pendant lamp.
// A) A letter slides down the table; RESIGNED stamps onto it; the CEO nameplate on the head chair tips over; the
//    pendant lamp above the chair goes dark. The letter's REASON line stays blank while two board members shrug.
// B) The wall TV flicks on: news reports — a broken heart (the affair he admitted) and a spy in a hat with binoculars
//    (questions about a foreign spy service). China denies: DENIED stamps over the spy. Nvidia's review: a magnifying
//    glass sweeps over the company safe, whose lock stays green.
// C) The interim boss walks in and sits in the head chair behind an INTERIM sign (the finance chief); a long-time
//    board member stands, the founding-day photo on the wall lights up (1993), and a chairman's gavel comes down.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Label, Person, hand, win, type Beat } from '../aimoney/common'
import { GOLD, GREEN, INK, RED, WHITE, CREAM, SKIN, TXT } from './kit'
import { SignPanel } from './props'

const K = {
  thursday: 's12:thursday', announced: 's12:announced', resigned: 's12:resigned', chief: 's12:chief', left: 's12:left', board12: 's12:board', effective: 's12:effective', immediately: 's12:immediately',
  company13: 's13:company', gave: 's13:gave', no: 's13:no', reason: 's13:reason',
  news: 's14:news', reports: 's14:reports', private: 's14:private', affair: 's14:affair', admitted: 's14:admitted', questions: 's14:questions', foreign: 's14:foreign', spy14: 's14:spy', targeted: 's14:targeted',
  china: 's15:china', denies: 's15:denies', review: 's15:review', secrets: 's15:secrets', exposed: 's15:exposed',
  finance: 's16:finance', kress: 's16:kress', interim: 's16:interim', boss: 's16:boss', harvey: 's16:harvey', beginning: 's16:beginning', first16: 's16:first', chairman: 's16:chairman', jones: 's16:jones', sat: 's16:sat',
}
type Key = keyof typeof K

const NAVY = '#0A1626', NAVY2 = '#112A3E', TEAL = '#1C4A5C', CARPET = '#14202C', WOODT = '#5A3420', WOODL = '#8A5634'

// # the room: night windows over a city, ceiling lights, carpet
const Room: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <defs>
      <linearGradient id="jxb-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#050B16" /><stop offset="100%" stopColor="#123048" /></linearGradient>
      <linearGradient id="jxb-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1A2A38" /><stop offset="100%" stopColor="#0A121A" /></linearGradient>
    </defs>
    <rect width={1920} height={1080} fill={NAVY} />
    {/* # the glass wall: sky, moon, city silhouette with lit windows */}
    <rect x={120} y={170} width={1680} height={430} fill="url(#jxb-sky)" />
    <circle cx={700} cy={250} r={36} fill="#F4EBD0" opacity={0.85} /><circle cx={700} cy={250} r={80} fill="#F4EBD0" opacity={0.08} />
    {Array.from({ length: 22 }, (_, i) => { const w = 60 + ((i * 37) % 70), h = 90 + ((i * 53) % 200), x = 120 + i * 78
      return <g key={i}><rect x={x} y={600 - h} width={w} height={h} fill={i % 2 ? '#0B1A2A' : '#0E2234'} />
        {Array.from({ length: 6 }, (_, k) => ((i * 7 + k * 3) % 5 < 2 ? <rect key={k} x={x + 10 + (k % 3) * (w / 3.4)} y={600 - h + 16 + Math.floor(k / 3) * 34} width={9} height={14} fill={GOLD} opacity={0.35 + 0.25 * Math.sin(f / 40 + i + k)} /> : null))}</g> })}
    {[120, 540, 960, 1380, 1800].map((x) => <rect key={x} x={x - 8} y={160} width={16} height={450} fill="#22384C" />)}
    <rect x={112} y={160} width={1696} height={14} fill="#22384C" /><rect x={112} y={596} width={1696} height={14} fill="#22384C" />
    <rect x={120} y={170} width={1680} height={430} fill="#7FD0FF" opacity={0.04} />
    {/* # the floor */}
    <path d="M0 610 L1920 610 L1920 1080 L0 1080 Z" fill="url(#jxb-floor)" />
    <rect x={0} y={606} width={1920} height={6} fill={TEAL} />
  </g>
)

// # the long table in perspective, with chairs down both sides
const Table: React.FC = () => (
  <g>
    {[0, 1, 2].map((k) => { const t = k / 3, xl = lerp(720, 330, t + 0.12), xr = lerp(1200, 1590, t + 0.12), y = lerp(660, 900, t + 0.12)
      return <g key={k}>{[xl - 50, xr + 50].map((x, j) => <g key={j}><rect x={x - 46} y={y - 120} width={92} height={110} rx={18} fill="#1C1C24" stroke={INK} strokeWidth={5} /><rect x={x - 40} y={y - 20} width={80} height={24} rx={8} fill="#26262E" stroke={INK} strokeWidth={4} /></g>)}</g> })}
    <path d="M760 640 L1160 640 L1560 960 L360 960 Z" fill={WOODT} stroke={INK} strokeWidth={6} />
    <path d="M780 650 L1140 650 L1500 930 L420 930 Z" fill={WOODL} opacity={0.5} />
    <path d="M860 660 L960 660 L760 920 L620 920 Z" fill="#FFFFFF" opacity={0.08} />
    <path d="M360 960 L1560 960 L1560 990 L360 990 Z" fill="#3A2214" stroke={INK} strokeWidth={5} />
    <ellipse cx={960} cy={700} rx={160} ry={26} fill="#FFE8B0" opacity={0.12} />
  </g>
)

// # the tall leather head chair at the far end; lamp 0..1 is its pendant light
const HeadChair: React.FC<{ lamp: number; plate: number }> = ({ lamp, plate }) => (
  <g>
    <path d="M960 250 L960 330" stroke="#22384C" strokeWidth={4} />
    <path d="M910 330 L1010 330 L990 360 L930 360 Z" fill="#2A3A4A" stroke={INK} strokeWidth={4} />
    {lamp > 0 && <g opacity={lamp}><path d="M930 360 L990 360 L1080 640 L840 640 Z" fill={GOLD} opacity={0.16} /><ellipse cx={960} cy={362} rx={34} ry={8} fill={WHITE} /></g>}
    <path d="M890 440 Q890 400 930 396 L990 396 Q1030 400 1030 440 L1030 600 L890 600 Z" fill="#2A1A14" stroke={INK} strokeWidth={6} />
    <path d="M906 450 Q906 416 934 412 L986 412 Q1014 416 1014 450" fill="none" stroke="#5A3A2A" strokeWidth={6} />
    {/* # the CEO nameplate on the table in front of the chair: plate 0 standing, 1 knocked flat */}
    <g transform={`translate(960 ${652 + 12 * plate}) scale(1 ${lerp(1, 0.22, plate)})`} opacity={1 - 0.5 * plate}>
      <path d="M-70 18 L-60 -22 L60 -22 L70 18 Z" fill={GOLD} stroke={INK} strokeWidth={4} />
      <Label x={0} y={6} text="CEO" size={30} font="Bebas Neue" color={INK} />
    </g>
  </g>
)

// # a projector screen that rolls down over the far end of the table (drop 0..1); children = the report on it
const TV: React.FC<{ on: number; children?: React.ReactNode }> = ({ on: o, children }) => {
  const h = 430 * o
  return (
    <g>
      <defs><clipPath id="jxb-scr"><rect x={540} y={186} width={840} height={h} /></clipPath></defs>
      <rect x={520} y={168} width={880} height={22} rx={10} fill="#2A3A4A" stroke={INK} strokeWidth={5} />
      {o > 0.01 && <g>
        <rect x={540} y={186} width={840} height={h} fill="#0E2A3E" stroke={INK} strokeWidth={5} />
        <g clipPath="url(#jxb-scr)">{children}</g>
        <rect x={530} y={186 + h - 8} width={860} height={18} rx={8} fill="#2A3A4A" stroke={INK} strokeWidth={4} />
        <g opacity={o > 0.9 ? 1 : 0}><rect x={850} y={186 + h - 70} width={220} height={44} rx={8} fill="#08141E" /><Label x={960} y={186 + h - 38} text="NEWS REPORTS" size={32} font="Bebas Neue" color={WHITE} /></g>
      </g>}
    </g>
  )
}

// # the company safe in the corner; check 0..1 lights its lock green; the magnifier sweeps at sweep 0..1
const Safe: React.FC<{ f: number; check: number; sweep: number }> = ({ f, check, sweep }) => (
  <g transform="translate(1700 1000)">
    <ellipse cx={0} cy={4} rx={150} ry={18} fill="#000" opacity={0.4} />
    <rect x={-120} y={-250} width={240} height={250} rx={14} fill="#3A4656" stroke={INK} strokeWidth={6} />
    <rect x={-100} y={-230} width={200} height={210} rx={10} fill="#4C5A6C" stroke={INK} strokeWidth={4} />
    <circle cx={0} cy={-125} r={50} fill="#2A3440" stroke={INK} strokeWidth={5} />
    {[0, 1, 2, 3, 4, 5].map((k) => <path key={k} d={`M0 -125 L${Math.cos(k + f / 50) * 40} ${-125 + Math.sin(k + f / 50) * 40}`} stroke="#8A98A8" strokeWidth={4} />)}
    <circle cx={0} cy={-125} r={14} fill={check > 0.5 ? GREEN : '#8A98A8'} stroke={INK} strokeWidth={4} />
    {check > 0 && <circle cx={0} cy={-125} r={70} fill={GREEN} opacity={0.18 * check} />}
    <Label x={0} y={-42} text="COMPANY SECRETS" size={26} font="Bebas Neue" color={CREAM} />
    {sweep > 0 && sweep < 1 && <g transform={`translate(${lerp(-160, 120, sweep)} ${-180 + Math.sin(sweep * 6) * 30})`}>
      <circle r={52} fill="#BFE8FF" opacity={0.35} stroke={INK} strokeWidth={8} /><path d="M36 36 L90 90" stroke={INK} strokeWidth={18} strokeLinecap="round" /><path d="M38 38 L88 88" stroke={GOLD} strokeWidth={10} strokeLinecap="round" />
    </g>}
  </g>
)

const Board: React.FC<PieceProps> = ({ f, c, from }) => {
  const q = Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<Key, number>
  const AB = q.news - 6, BC = q.finance - 6
  const A = win(f, from - 10, AB), B = win(f, AB - 8, BC), C = on(f, BC - 8, 10)
  const slide = on(f, q.announced, 18), stamp = on(f, q.resigned, 6), plate = on(f, q.left, 12), lamp = 1 - on(f, q.immediately, 10)
  const m1: Beat[] = [[from, 'idle', 'neutral'], [q.resigned, 'shock', 'shocked'], [q.reason, 'shrug', 'thinking']]
  const m2: Beat[] = [[from, 'idle', 'neutral'], [q.left, 'facepalm', 'worried'], [q.no, 'shrug', 'worried']]
  const tv = on(f, q.news, 8)
  // # C: the interim boss walks to the head chair; the chairman stands with a gavel
  const walk = span(f, q.finance, q.boss)
  const kx = lerp(2000, 1240, walk)
  const kress: Beat[] = [[BC, 'walkA', 'smiling', 'walkB', 10], [q.interim - 4, 'present', 'smiling'], [q.harvey, 'idle', 'smiling']]
  const jones: Beat[] = [[BC, 'idle', 'neutral'], [q.harvey, 'confident', 'smiling'], [q.sat, 'nodA', 'smiling', 'nodB', 8], [q.beginning, 'present', 'smiling'], [q.chairman, 'hold', 'smiling']]
  const jy = 1010, jx = 330, js = 0.8
  const hp = hand(f, jones, jx, jy, js)
  const gavel = on(f, q.chairman, 8), bang = pop(f, q.chairman + 8, 8)
  return (
    <g>
      <Room f={f} />
      <HeadChair lamp={C > 0.5 ? 1 : lamp} plate={C > 0.5 ? 0 : plate} />
      <Table />
      {/* # A) the letter + the shrugging board */}
      {A > 0.001 && <g opacity={A}>
        <Person f={f} who="buyer" beats={m1} x={210} y={1020} s={0.82} />
        <Person f={f} who="investor" beats={m2} x={1710} y={1020} s={0.82} flip />
      </g>}
      {A > 0.001 && <g opacity={A} transform={`translate(${lerp(960, 960, slide)} ${lerp(560, 800, slide)}) rotate(${lerp(-20, -4, slide)})`}>
        <g opacity={on(f, q.announced - 4, 6)}>
          <rect x={-130} y={-90} width={260} height={180} rx={8} fill={CREAM} stroke={INK} strokeWidth={5} />
          {[-50, -26, -2].map((y) => <rect key={y} x={-100} y={y} width={200} height={10} rx={4} fill="#B8AC98" />)}
          <text x={-100} y={52} fill={INK} style={TXT(30)}>REASON:</text>
          <path d="M-10 54 L100 54" stroke={INK} strokeWidth={3} strokeDasharray="8 6" />
          <g opacity={stamp} transform={`translate(30 -62) rotate(-10) scale(${lerp(1.6, 1, stamp)})`}><rect x={-96} y={-26} width={192} height={52} rx={6} fill="none" stroke={RED} strokeWidth={6} /><text x={0} y={16} textAnchor="middle" fill={RED} style={TXT(44, 3)}>RESIGNED</text></g>
          <g opacity={on(f, q.reason, 8)}><text x={46} y={48} textAnchor="middle" fill={RED} style={TXT(46)}>?</text></g>
        </g>
      </g>}
      {/* # B) the TV report, the denial, the safe check */}
      <TV on={B > 0.001 ? on(f, AB, 16) * B : 0}>
        <rect x={540} y={186} width={840} height={430} fill="#0E2A3E" />
        <g transform={`translate(760 400) scale(${1.9 * pop(f, q.affair)})`} opacity={on(f, q.affair, 6)}>
          <path d="M0 40 C-70 -10 -60 -70 -20 -70 C-6 -70 0 -58 0 -50 C0 -58 6 -70 20 -70 C60 -70 70 -10 0 40 Z" fill={RED} stroke={INK} strokeWidth={5} />
          <path d="M0 -50 L-10 -20 L8 -4 L-4 30" stroke={INK} strokeWidth={5} fill="none" />
        </g>
        <g transform={`translate(1160 420) scale(${1.8 * pop(f, q.spy14)})`} opacity={on(f, q.spy14, 6)}>
          <path d="M-60 80 Q-56 0 0 -6 Q56 0 60 80 Z" fill="#20262E" stroke={INK} strokeWidth={5} />
          <circle cx={0} cy={-30} r={30} fill="#20262E" stroke={INK} strokeWidth={5} />
          <path d="M-56 -46 L56 -46 L36 -64 L30 -92 L-30 -92 L-36 -64 Z" fill="#141820" stroke={INK} strokeWidth={5} />
          <rect x={-30} y={-40} width={26} height={18} rx={6} fill="#0A0C10" /><rect x={4} y={-40} width={26} height={18} rx={6} fill="#0A0C10" />
          <text x={52} y={-60} fill={GOLD} style={TXT(54)} opacity={on(f, q.targeted, 6)}>?</text>
          <g opacity={on(f, q.denies, 6)} transform={`rotate(-14) scale(${lerp(1.5, 1, on(f, q.denies, 6))})`}><rect x={-82} y={-20} width={164} height={44} rx={6} fill="#0E2A3E" stroke={RED} strokeWidth={5} /><text x={0} y={14} textAnchor="middle" fill={RED} style={TXT(38, 3)}>DENIED</text></g>
        </g>
      </TV>
      {B > 0.001 && <Safe f={f} check={on(f, q.secrets, 10)} sweep={span(f, q.review, q.secrets)} />}
      {/* # C) the interim boss takes the chair, the chairman's gavel */}
      {C > 0.001 && <g opacity={C}>
        <Person f={f} who="investorF" beats={kress} x={kx} y={1020} s={0.82} flip />
        <g opacity={on(f, q.interim - 4, 8)} transform={`translate(960 ${880 - 10 * pop(f, q.interim)}) scale(1.5)`}><path d="M-110 30 L-96 -30 L96 -30 L110 30 Z" fill={GOLD} stroke={INK} strokeWidth={5} /><text x={0} y={16} textAnchor="middle" fill={INK} style={TXT(40, 2)}>INTERIM CEO</text></g>
        <Person f={f} who="buyer" beats={jones} x={jx} y={jy} s={js} />
        {/* # the founding-day photo on the glass wall's pillar, lit on "beginning" */}
        <g transform="translate(1590 300)" opacity={0.4 + 0.6 * on(f, q.beginning, 10)}>
          <rect x={-110} y={-80} width={220} height={150} rx={6} fill={GOLD} stroke={INK} strokeWidth={5} />
          <rect x={-96} y={-66} width={192} height={110} fill="#E8D9B8" />
          {[-50, 0, 50].map((x) => <g key={x}><circle cx={x} cy={-20} r={14} fill="#8A6A4A" /><path d={`M${x - 20} 40 Q${x} -4 ${x + 20} 40 Z`} fill="#6A4A3A" /></g>)}
          <Label x={0} y={100} text="1993" size={34} font="Bebas Neue" color={GOLD} />
        </g>
        {/* # the chairman's gavel */}
        <g opacity={gavel} transform={`translate(${hp.x} ${hp.y}) rotate(${lerp(-50, 0, bang)})`}>
          <rect x={-8} y={-8} width={120} height={16} rx={7} fill={WOODL} stroke={INK} strokeWidth={4} />
          <rect x={96} y={-36} width={46} height={72} rx={10} fill={WOODT} stroke={INK} strokeWidth={5} />
        </g>
        <g opacity={on(f, q.chairman, 8)}><Label x={jx} y={jy + 50} text="CHAIRMAN" size={34} font="Bebas Neue" color={GOLD} /></g>
      </g>}
      <defs><radialGradient id="jxb-vg" cx="0.5" cy="0.5" r="0.75"><stop offset="60%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#000" stopOpacity={0.55} /></radialGradient></defs>
      <rect width={1920} height={1080} fill="url(#jxb-vg)" />
      <SignPanel o={on(f, q.announced - 6, 8)} />
      <Headline f={f} y={124} lines={[[q.announced, 'NOV 12: HE RESIGNED', WHITE, 96], [q.no, 'NO REASON GIVEN', WHITE, 96], [q.news, 'WHAT NEWS REPORTS SAY', WHITE, 92],
        [q.china, 'DENIED · SECRETS SAFE', WHITE, 92], [q.finance, 'A TEMPORARY BOSS', WHITE, 96], [q.chairman, 'AND A FIRST CHAIRMAN', GOLD, 92]]} />
    </g>
  )
}

export const JX_BOARD = makePiece('jx-board', 'What happened, in a glass-walled boardroom over a night city: a letter slides down the long table and RESIGNED stamps onto it, the CEO nameplate tips over and the pendant lamp over the empty head chair goes dark, its REASON line stays blank while two board members shrug; the wall TV shows the news reports (a broken heart, a spy in a hat with binoculars and a question mark), DENIED stamps across the spy and a magnifier sweeps the COMPANY SECRETS safe whose lock turns green; the finance chief walks in and sits in the head chair behind an INTERIM sign, the founding-day 1993 photo lights, and a board member raises the CHAIRMAN gavel.', {
  mood: 'dark', Component: Board, beats: Object.values(K),
  sfx: [['s12:resigned', 'thud', 0.25], ['s12:immediately', 'click', 0.2], ['s14:affair', 'softpop', 0.18], ['s15:denies', 'thump', 0.2], ['s15:secrets', 'ding', 0.15], ['s16:chairman', 'thump', 0.22]] })
