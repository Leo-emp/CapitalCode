// ---------------------------------------------------------------- s42–s46: what stays (2) — CUDA, A BRIGHT OPEN OFFICE.
// A daylight teal-and-cream open office with big windows (a running track outside), plants, desks, a blackboard.
// A) A programmer types; glowing green code streams from her screen into a big chip on the desk, which lights up.
// B) A language: green speech bubbles; the back wall fills with rows of developers, wave after wave (6 MILLION).
// C) Her code is a key: it clicks into the Nvidia chip's green lock; offered to a red rival chip it jams, and a pile
//    of pages to rewrite and retest grows beside her.
// D) That switching cost becomes a wall of green code bricks rising around the chip; on a pedestal above, the top
//    chair sits empty — the wall doesn't care.
// E) The whole office talks in the same green bubbles; a teacher writes a strange red squiggle language on the
//    blackboard and the workers groan, while outside the window the runners of the race speed past.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Label, Person, win, type Beat } from '../aimoney/common'
import { Chip, GOLD, GREEN, GREEND, INK, RED, WHITE, CREAM, TXT } from './kit'
import { SignPanel } from './props'

const K = {
  second: 's42:second', cuda: 's42:cuda', free: "s42:it's", software: 's42:software', programmers: 's42:programmers', chips42: 's42:chips', ai42: 's42:ai',
  think: 's43:think', language: 's43:language', six: 's43:six', million: 's43:million', developers: 's43:developers', speak: 's43:speak',
  code44: 's44:code', runs: 's44:runs', nvidia44: 's44:nvidia', switch: 's44:switch', rival: 's44:rival', rewrite: 's44:rewrite', retest: 's44:retest', first44: 's44:first',
  cost: 's45:cost', switching: 's45:switching', protects: 's45:protects', depend: 's45:depend', sits: 's45:sits', top: 's45:top', chair: 's45:chair',
  office: 's46:office', everyone: 's46:everyone', same: 's46:same', teaching: 's46:teaching', whole: 's46:whole', new46: 's46:new', few: 's46:few', race: 's46:race',
}
type Key = keyof typeof K

const TEALW = '#BFE3DC', TEALW2 = '#9ED0C6', FLOORW = '#E8D8BC'

// # the office: teal wall, two big windows with a running track outside (race 0..1 sends runners past), plants, floor
const Office: React.FC<{ f: number; race: number }> = ({ f, race }) => (
  <g>
    <rect width={1920} height={1080} fill={TEALW} />
    <rect x={0} y={0} width={1920} height={120} fill={TEALW2} />
    {[[1180, 'w1'], [1560, 'w2']].map(([x, id]) => <g key={id as string}>
      <defs><clipPath id={`jxc-${id}`}><rect x={(x as number) - 170} y={170} width={340} height={300} /></clipPath></defs>
      <rect x={(x as number) - 170} y={170} width={340} height={300} fill="#CDEBF7" />
      <g clipPath={`url(#jxc-${id})`}>
        <rect x={(x as number) - 170} y={370} width={340} height={100} fill="#C8603A" />
        {[390, 420, 450].map((y) => <path key={y} d={`M${(x as number) - 170} ${y} L${(x as number) + 170} ${y}`} stroke={WHITE} strokeWidth={4} />)}
        <rect x={(x as number) - 170} y={330} width={340} height={40} fill="#8ACB6A" />
        {race > 0 && [0, 1, 2].map((k) => { const rx = ((f * 9 + k * 260) % 900) + 900
          return <g key={k} transform={`translate(${rx} ${400 + k * 26})`} opacity={race}><circle cy={-50} r={12} fill={['#2F6BFF', '#FF7A3A', '#9B5BFF'][k]} /><path d={`M-10 -38 L10 -38 L14 0 L-14 0 Z`} fill={['#2F6BFF', '#FF7A3A', '#9B5BFF'][k]} /><path d={`M-6 0 L-${14 + 8 * Math.sin(f / 2 + k)} 24 M6 0 L${14 + 8 * Math.cos(f / 2 + k)} 24`} stroke={INK} strokeWidth={5} /></g> })}
      </g>
      <rect x={(x as number) - 170} y={170} width={340} height={300} fill="none" stroke={WHITE} strokeWidth={14} />
      <path d={`M${x} 170 L${x} 470`} stroke={WHITE} strokeWidth={8} />
    </g>)}
    {[90, 1830].map((x) => <g key={x} transform={`translate(${x} 900)`}><path d="M-40 0 L-30 -80 L30 -80 L40 0 Z" fill="#C8603A" stroke={INK} strokeWidth={4} />
      {[-30, 0, 30].map((a, k) => <ellipse key={k} cx={Math.sin(a) * 30} cy={-150 - k * 20} rx={26} ry={70} transform={`rotate(${a} 0 -90)`} fill="#4CAF50" stroke={INK} strokeWidth={4} />)}</g>)}
    <path d="M0 760 L1920 760 L1920 1080 L0 1080 Z" fill={FLOORW} />
    <rect x={0} y={756} width={1920} height={8} fill="#C9B48E" />
  </g>
)

// # a desk with a monitor (code 0..1 shows green lines)
const Desk: React.FC<{ x: number; code: number; f: number; red?: boolean }> = ({ x, code, f, red }) => (
  <g transform={`translate(${x} 0)`}>
    <rect x={-170} y={800} width={340} height={26} rx={6} fill="#B07A4A" stroke={INK} strokeWidth={5} />
    <rect x={-150} y={826} width={20} height={150} fill="#8A5A3A" /><rect x={130} y={826} width={20} height={150} fill="#8A5A3A" />
    <rect x={-110} y={640} width={220} height={140} rx={10} fill="#1A2A28" stroke={INK} strokeWidth={5} />
    <rect x={-14} y={780} width={28} height={22} fill="#4A5A58" />
    {Array.from({ length: 5 }, (_, k) => <rect key={k} x={-92 + (k % 2) * 20} y={660 + k * 22} width={(60 + ((k * 37) % 80)) * Math.min(1, code * 5 - k * 0.8 > 0 ? 1 : 0)} height={10} rx={4} fill={red ? RED : GREEN} opacity={0.8 + 0.2 * Math.sin(f / 6 + k)} />)}
  </g>
)

// # a lock-face chip: a chip with a keyhole; key 0..1 slides the code-key in; jam shakes it
const LockChip: React.FC<{ x: number; y: number; col: string; key01: number; jam: number; f: number; label: string; ok: number }> = ({ x, y, col, key01, jam, f, label, ok }) => (
  <g transform={`translate(${x + jam * Math.sin(f * 1.6) * 8} ${y})`}>
    <circle r={180} fill={col} opacity={0.12 + 0.2 * ok} />
    <rect x={-130} y={-130} width={260} height={260} rx={28} fill="#1C2420" stroke={col} strokeWidth={8} />
    {[-1, 1].flatMap((sd) => [-80, -40, 0, 40, 80].map((p) => <g key={`${sd}${p}`}><rect x={sd * 142 - 12} y={p - 7} width={24} height={14} rx={3} fill={GOLD} /><rect x={p - 7} y={sd * 142 - 12} width={14} height={24} rx={3} fill={GOLD} /></g>))}
    <circle cy={-20} r={34} fill={INK} stroke={col} strokeWidth={6} /><path d="M-14 0 L14 0 L22 60 L-22 60 Z" fill={INK} stroke={col} strokeWidth={6} />
    <Label x={0} y={112} text={label} size={40} font="Bebas Neue" color={col} />
    {/* # the code-key: a green scroll with teeth */}
    <g transform={`translate(${lerp(-300, -40, key01)} -10)`} opacity={key01 > 0 ? 1 : 0}>
      <rect x={-150} y={-36} width={170} height={72} rx={14} fill={CREAM} stroke={INK} strokeWidth={5} />
      {[-18, 0, 18].map((y) => <rect key={y} x={-134} y={y - 4} width={120} height={8} rx={3} fill={GREEN} />)}
      <path d="M20 -12 L90 -12 L90 0 L76 0 L76 12 L58 12 L58 0 L20 0 Z" fill={GOLD} stroke={INK} strokeWidth={4} />
    </g>
    {jam > 0.5 && <g><path d="M-60 -60 L60 60 M60 -60 L-60 60" stroke={RED} strokeWidth={18} strokeLinecap="round" opacity={0.9} /></g>}
  </g>
)

const Cuda: React.FC<PieceProps> = ({ f, c, from }) => {
  const q = Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<Key, number>
  const AB = q.think - 6, BC = q.code44 - 6, CD = q.cost - 6, DE = q.office - 6
  const A = win(f, from - 10, AB), B = win(f, AB - 8, BC), Cc = win(f, BC - 8, CD), D = win(f, CD - 8, DE), E = on(f, DE - 8, 10)
  const dev: Beat[] = [[from, 'type', 'smiling'], [q.chips42, 'point', 'smiling'], [q.ai42, 'type', 'smiling']]
  const flow = span(f, q.programmers, q.ai42 + 10)
  // # B: rows of developers fill the back wall
  const rows = [0, 1, 2, 3].map((r) => on(f, q.six + r * 8, 10))
  // # C: the key in both locks; the pages pile
  const keyG = on(f, q.runs, 14), keyR = on(f, q.switch, 14), jam = on(f, q.rival, 6)
  const pages = span(f, q.rewrite, q.first44 + 10)
  const me: Beat[] = [[BC, 'present', 'smiling'], [q.rival, 'shock', 'shocked'], [q.rewrite, 'despair', 'worried'], [q.retest, 'facepalm', 'worried']]
  // # D: the wall of code bricks
  const wall = span(f, q.cost, q.protects + 10)
  // # E: the office
  const w: Beat[] = [[DE, 'talk', 'smiling'], [q.teaching, 'shock', 'shocked'], [q.new46, 'facepalm', 'worried'], [q.few, 'shrug', 'thinking']]
  const teacher: Beat[] = [[DE, 'idle', 'neutral'], [q.teaching, 'point', 'smiling'], [q.whole, 'explain', 'smiling']]
  return (
    <g>
      <Office f={f} race={E > 0.5 ? on(f, q.race - 20, 10) : 0} />
      {/* # A) the programmer, her code flowing into the chip */}
      {A > 0.001 && <g opacity={A}>
        <Desk x={520} code={span(f, from, q.software)} f={f} />
        <Person f={f} who="investorF" beats={dev} x={300} y={980} s={0.86} />
        {Array.from({ length: 8 }, (_, k) => { const t = ((f / 30 + k / 8) % 1)
          return flow > 0 ? <text key={k} x={lerp(620, 720, t)} y={lerp(700, 620, t) - 40 * Math.sin(Math.PI * t)} fill={GREEN} opacity={flow * Math.sin(Math.PI * t)} style={TXT(40)}>{['{ }', '01', '</>', '=>'][k % 4]}</text> : null })}
        <Chip x={820} y={610} s={1.2} glow={0.3 + 0.7 * on(f, q.chips42, 12)} />
        <g opacity={on(f, q.cuda, 8)}><Label x={820} y={800} text="CUDA · FREE SOFTWARE" size={44} font="Bebas Neue" color={GREEND} /></g>
      </g>}
      {/* # B) a language six million people speak */}
      {B > 0.001 && <g opacity={B}>
        {rows.map((o, r) => Array.from({ length: 26 - r * 2 }, (_, k) => { const x = 140 + r * 40 + k * 64, y = 330 + r * 110
          return x < 1000 || r > 1 ? <g key={`${r}-${k}`} opacity={o} transform={`translate(${x} ${y + Math.sin(f / 10 + k + r) * 3})`}><circle cy={-30} r={16} fill={['#2F6BFF', '#FF7A3A', '#9B5BFF', '#2E9E6A'][(k + r) % 4]} stroke={INK} strokeWidth={3} /><path d="M-18 16 L-14 -12 L14 -12 L18 16 Z" fill={['#2F6BFF', '#FF7A3A', '#9B5BFF', '#2E9E6A'][(k + r) % 4]} stroke={INK} strokeWidth={3} />
            {(k + r) % 5 === 0 && o > 0.5 && <g transform="translate(18 -66)"><rect x={-26} y={-18} width={52} height={32} rx={10} fill={WHITE} stroke={GREEN} strokeWidth={3} /><text x={0} y={8} textAnchor="middle" fill={GREEND} style={TXT(24)}>{'</>'}</text></g>}</g> : null }))}
        <g opacity={on(f, q.million, 8)} transform={`translate(960 ${900 - 10 * pop(f, q.million)})`}><rect x={-300} y={-56} width={600} height={100} rx={18} fill={WHITE} stroke={GREEN} strokeWidth={6} /><text y={22} textAnchor="middle" fill={GREEND} style={TXT(70, 3)}>6 MILLION DEVELOPERS</text></g>
      </g>}
      {/* # C) the key fits Nvidia, jams the rival; pages pile up */}
      {Cc > 0.001 && <g opacity={Cc}>
        <LockChip x={820} y={650} col={GREEN} key01={keyG} jam={0} f={f} label="NVIDIA" ok={on(f, q.nvidia44, 8)} />
        <LockChip x={1460} y={650} col={RED} key01={keyR} jam={jam * (1 - on(f, q.rewrite + 20, 10))} f={f} label="RIVAL" ok={0} />
        <Person f={f} who="investorF" beats={me} x={240} y={1010} s={0.86} />
        {Array.from({ length: 12 }, (_, k) => k / 12 < pages ? <g key={k} transform={`translate(${430 + (k % 2) * 8} ${1000 - k * 16}) rotate(${(k % 3) - 1})`}><rect x={-70} y={-14} width={140} height={16} fill={CREAM} stroke={INK} strokeWidth={3} /></g> : null)}
        <g opacity={on(f, q.rewrite, 8)}><Label x={430} y={1060} text="REWRITE + RETEST" size={34} font="Bebas Neue" color={RED} /></g>
      </g>}
      {/* # D) the wall of code bricks around the chip; the empty top chair */}
      {D > 0.001 && <g opacity={D}>
        <Chip x={960} y={700} s={1.3} glow={1} />
        {Array.from({ length: 4 }, (_, r) => Array.from({ length: 11 }, (_, k) => { const i = r * 11 + k
          return i / 44 < wall ? <rect key={i} x={460 + k * 92 + (r % 2) * 46} y={950 - r * 52} width={88} height={48} rx={6} fill={GREEND} stroke={INK} strokeWidth={4} /> : null }))}
        {Array.from({ length: 4 }, (_, r) => Array.from({ length: 11 }, (_, k) => { const i = r * 11 + k
          return i / 44 < wall ? <text key={`t${i}`} x={504 + k * 92 + (r % 2) * 46} y={982 - r * 52} textAnchor="middle" fill={WHITE} opacity={0.7} style={TXT(24)}>{'</>'}</text> : null }))}
        <g opacity={on(f, q.top, 8)} transform="translate(1600 640)">
          <rect x={-90} y={0} width={180} height={300} fill="#8ABFB4" stroke={INK} strokeWidth={5} />
          <path d="M-50 0 L-50 -110 Q0 -130 50 -110 L50 0 Z" fill="#3A3A44" stroke={INK} strokeWidth={5} /><rect x={-60} y={-20} width={120} height={24} rx={8} fill="#2A2A32" stroke={INK} strokeWidth={4} />
          <text x={0} y={-150} textAnchor="middle" fill={RED} style={TXT(70)}>?</text>
        </g>
      </g>}
      {/* # E) one office, one language; the new language groans; the race outside */}
      {E > 0.001 && <g opacity={E}>
        <g transform="translate(330 460)"><rect x={-230} y={-170} width={460} height={300} rx={8} fill="#2E4A3A" stroke="#8A5A3A" strokeWidth={14} />
          <path d={`M-170 -60 q30 -50 60 0 t60 0 t60 0 t60 0`} stroke={RED} strokeWidth={8} fill="none" strokeDasharray={600} strokeDashoffset={600 * (1 - span(f, q.teaching, q.new46 + 10))} />
          <path d={`M-170 30 q20 40 40 0 t40 0 t40 0 t40 0 t40 0 t40 0`} stroke={RED} strokeWidth={8} fill="none" strokeDasharray={600} strokeDashoffset={600 * (1 - span(f, q.new46, q.few))} />
          <g opacity={on(f, q.new46, 8)}><Label x={0} y={110} text="A NEW LANGUAGE" size={36} font="Bebas Neue" color={WHITE} /></g></g>
        <Person f={f} who="buyer" beats={teacher} x={640} y={1000} s={0.8} flip />
        {[960, 1300, 1640].map((x, k) => <g key={x}>
          <Person f={f} who={['investor', 'worker', 'investorF'][k]} beats={w} x={x} y={1000} s={0.72} />
          {f < q.teaching && <g opacity={win(f, q.everyone + k * 4, q.teaching, 6)} transform={`translate(${x + 40} 640)`}><rect x={-46} y={-30} width={92} height={50} rx={14} fill={WHITE} stroke={GREEN} strokeWidth={4} /><text x={0} y={6} textAnchor="middle" fill={GREEND} style={TXT(34)}>{'</>'}</text></g>}
        </g>)}
      </g>}
      <SignPanel o={on(f, from - 6, 8)} />
      <Headline f={f} y={124} lines={[[from, 'WHAT STAYS #2: CUDA', WHITE, 96], [q.think, 'A LANGUAGE FOR NVIDIA CHIPS', WHITE, 88], [q.code44, 'IT ONLY FITS NVIDIA', GREEN, 96],
        [q.cost, 'A WALL AROUND NVIDIA', GREEN, 96], [q.office, 'SWITCHING = RE-TEACHING', WHITE, 92]]} />
    </g>
  )
}

export const JX_CUDA = makePiece('jx-cuda', 'What stays (2), CUDA, in a bright teal open office with tall windows over a running track, plants and desks: a programmer types and glowing green code symbols stream from her screen into a big chip that lights up (CUDA · FREE SOFTWARE); rows of developers fill the room wave after wave with green code bubbles (6 MILLION DEVELOPERS); her code-key slides into the green NVIDIA lock-chip and fits, but jams in the red RIVAL lock-chip under a red X while a pile of pages to REWRITE + RETEST grows; a wall of green code bricks rises around the glowing chip while an empty top chair with a question mark stands on a pedestal; three workers chat in the same green bubbles until a teacher scrawls a red squiggle language on the blackboard (A NEW LANGUAGE) and they groan, as runners speed past outside the windows.', {
  mood: 'light', Component: Cuda, beats: Object.values(K),
  sfx: [['s42:cuda', 'ding', 0.15], ['s43:million', 'pop', 0.2], ['s44:runs', 'click', 0.22], ['s44:rival', 'thud', 0.2], ['s45:protects', 'thump', 0.18], ['s46:race', 'whoosh', 0.15]] })
