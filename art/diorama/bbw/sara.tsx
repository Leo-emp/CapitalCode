// ============================================================
// BBW — s11–s23: Sara Blakely, the odds, the launch (16:9, alive).
// bw-sara (s11–s15): giant scissors snip a ribbon open onto a 1998 office-park street: Sara wheels a fax machine
//   door to door, doors shut on her, the sun beats down; her white trousers → her dressing room, where she snips the
//   feet off her pantyhose (pieces fall), it works (mirror sparkle) → a department-store aisle of frustrated women
//   with an EMPTY shelf → a big wooden STEP 1 drops in and every woman holds up money.
// bw-odds (s16–s20): Main Street in 2013: ten shops open with ribbons and balloons, a storm rolls in; shutters slam
//   down shop by shop as the street calendar jumps 1 YR → 5 YRS → 10 YRS (seasons change); a research lab with a
//   hundred FAILED STARTUP folders, a third stamped NO MARKET NEED; a shop crammed with a gadget nobody wants.
// bw-launch (s21–s23): Sara's flat-turned-workshop: problem sketch first, then the fix; her savings jar empties into
//   a sewing machine, the calendar flips 1998 → 2000 as prototypes pile on mannequins; launch day at a boutique.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, IN, P, pop, on, rr, camAt, WShot, WGrade, Grad, Glow, Flash, Coin, Bill, Sparkle, Burst, Confetti,
  Calendar, PriceTag, Board, Plant, Lamp, Pool, Planks, Window, Mini, MINI_C, MINI_SKIN, MINI_HAIR, Mailer, lerp, span, easeOut, easeInOut, clamp01,
} from './kit'

const q_ = (c: (k: string) => number, K: Record<string, string>) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<string, number>

// ------------------------------------------------------------ props
const Palm: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0 Q-14 -160 10 -320" stroke="#8A5A3A" strokeWidth={26} fill="none" strokeLinecap="round" />
    {[-150, -100, -40, 20, 80, 140].map((a, k) => <path key={k} d={`M10 -320 q${Math.cos((a * Math.PI) / 180) * 90} ${Math.sin((a * Math.PI) / 180) * 60 - 20} ${Math.cos((a * Math.PI) / 180) * 170} ${Math.sin((a * Math.PI) / 180) * 120 + 30}`} stroke="#3EA25A" strokeWidth={26} fill="none" strokeLinecap="round" />)}
  </g>
)
const FaxMachine: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-80} y={-70} width={160} height={70} rx={10} fill="#E8E4DA" stroke={INK} strokeWidth={5} />
    <path d="M-60 -70 L-40 -110 H60 L70 -70" fill="#D8D2C4" stroke={INK} strokeWidth={5} />
    <rect x={-30} y={-130} width={70} height={30} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
    <rect x={-66} y={-56} width={56} height={20} rx={4} fill="#9AD8A0" stroke={INK} strokeWidth={3} />
    {[0, 1, 2].map((k) => <circle key={k} cx={14 + k * 18} cy={-44} r={6} fill={INK} />)}
    <path d="M-90 -40 q-30 10 -24 40" fill="none" stroke={INK} strokeWidth={5} />
  </g>
)
const HandTruck: React.FC<{ x: number; y: number; s?: number; spin: number }> = ({ x, y, s = 1, spin }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-20 -260 V0 H60" stroke="#5A6070" strokeWidth={12} fill="none" strokeLinecap="round" />
    <circle cx={0} cy={4} r={26} fill="#2A2E3A" stroke={INK} strokeWidth={5} /><path d={`M0 4 l${Math.cos(spin) * 18} ${Math.sin(spin) * 18}`} stroke="#8A92A6" strokeWidth={5} />
    <FaxMachine x={30} y={-8} s={0.8} /><FaxMachine x={30} y={-80} s={0.8} />
  </g>
)
const OfficeDoor: React.FC<{ x: number; y: number; open: number; c: string; n: string }> = ({ x, y, open, c, n }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-110} y={-330} width={220} height={330} fill="#F4ECDC" stroke={INK} strokeWidth={5} />
    <rect x={-80} y={-290} width={160} height={290} fill="#3A2A20" stroke={INK} strokeWidth={4} />
    <g transform={`translate(-80 0) scale(${1 - 0.8 * open} 1) translate(80 0)`}><rect x={-80} y={-290} width={160} height={290} fill={c} stroke={INK} strokeWidth={5} /><rect x={-50} y={-260} width={100} height={90} rx={6} fill="#CDEBFF" stroke={INK} strokeWidth={4} /><circle cx={56} cy={-140} r={8} fill={C.gold} stroke={INK} strokeWidth={3} /></g>
    <rect x={-60} y={-326} width={120} height={30} rx={6} fill={C.paper} stroke={INK} strokeWidth={4} /><text x={0} y={-303} textAnchor="middle" style={BB(24)} fill={INK}>{n}</text>
  </g>
)
// # pantyhose (control-top) laid out: waist band + two legs; `cut` 0..1 snips the feet off
export const Hose: React.FC<{ x: number; y: number; s?: number; cut: number; r?: number }> = ({ x, y, s = 1, cut: k, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-90 -40 H90 L80 40 H-80 Z" fill="#E8C0A0" stroke={INK} strokeWidth={5} />
    <rect x={-92} y={-52} width={184} height={20} rx={6} fill="#D8A888" stroke={INK} strokeWidth={4} />
    {[-1, 1].map((sd) => <g key={sd}>
      <path d={`M${sd * 10} 40 L${sd * 76} 40 L${sd * 60} 260 L${sd * 24} 260 Z`} fill="#F0CCAE" stroke={INK} strokeWidth={5} />
      <g transform={`translate(${sd * 40 * k} ${120 * k}) rotate(${sd * 30 * k} ${sd * 42} 270)`} opacity={1 - clamp01((k - 0.7) * 3)}><path d={`M${sd * 24} 260 L${sd * 60} 260 L${sd * 64} 330 Q${sd * 40} 350 ${sd * 18} 330 Z`} fill="#F0CCAE" stroke={INK} strokeWidth={5} /></g>
    </g>)}
    {k > 0 && <path d="M-80 262 H80" stroke={C.red} strokeWidth={4} strokeDasharray="10 8" />}
  </g>
)
const Wardrobe: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-170} y={-520} width={340} height={520} rx={10} fill="#E8C8A0" stroke={INK} strokeWidth={6} />
    <rect x={-150} y={-500} width={300} height={360} fill="#5A3A2A" stroke={INK} strokeWidth={4} />
    <path d="M-150 -470 H150" stroke="#C8CCD8" strokeWidth={8} />
    {[C.coral, C.pink, '#FFFFFF', C.mint, C.sun, C.lilac].map((c, k) => <path key={k} d={`M${-120 + k * 48} -470 l-20 30 v120 h40 v-120 z`} fill={c} stroke={INK} strokeWidth={4} />)}
    <rect x={-150} y={-120} width={300} height={100} rx={6} fill="#D8B088" stroke={INK} strokeWidth={4} /><rect x={-30} y={-76} width={60} height={10} rx={4} fill={INK} />
  </g>
)
const Shelf: React.FC<{ x: number; y: number; w: number; empty?: boolean; items?: string[] }> = ({ x, y, w, empty, items = [] }) => (
  <g>
    <rect x={x} y={y} width={w} height={18} fill="#E8EEF6" stroke={INK} strokeWidth={4} />
    {!empty && items.map((c, k) => <rect key={k} x={x + 14 + k * ((w - 20) / items.length)} y={y - 70} width={(w - 40) / items.length} height={70} rx={6} fill={c} stroke={INK} strokeWidth={3} />)}
    {empty && [0, 1, 2, 3].map((k) => <path key={k} d={`M${x + 30 + k * (w - 60) / 3} ${y - 80} v40 q0 14 14 14`} fill="none" stroke="#8A92A6" strokeWidth={5} />)}
  </g>
)
export const ShopFront: React.FC<{ x: number; y: number; c: string; shut: number; name: string; open: number; f: number; sign?: string }> = ({ x, y, c, shut, name, open, f, sign }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-90} y={-360} width={180} height={360} fill={c} stroke={INK} strokeWidth={5} />
    <path d="M-104 -250 L-90 -300 H90 L104 -250 Z" fill={C.paper} stroke={INK} strokeWidth={4} />
    {[-70, -30, 10, 50].map((sx) => <path key={sx} d={`M${sx} -300 l-6 50 h28 l6 -50 z`} fill={c} opacity={0.8} />)}
    <rect x={-80} y={-350} width={160} height={40} rx={6} fill={C.paper} stroke={INK} strokeWidth={4} /><text x={0} y={-321} textAnchor="middle" style={BB(28)} fill={INK}>{name}</text>
    <rect x={-74} y={-230} width={148} height={140} fill="#CDEBFF" stroke={INK} strokeWidth={4} />
    <rect x={-20} y={-80} width={40} height={80} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
    {/* things in the window */}
    {[0, 1, 2].map((k) => <rect key={k} x={-60 + k * 44} y={-140} width={34} height={46} rx={4} fill={MINI_C[(k + name.length) % 8]} stroke={INK} strokeWidth={3} />)}
    {/* grand-opening ribbon + balloons */}
    {open > 0 && open < 1.5 && <g opacity={clamp01(1.5 - open)}><circle cx={-70} cy={-260 - 30 * open} r={18} fill={C.red} stroke={INK} strokeWidth={3} /><circle cx={70} cy={-270 - 26 * open} r={18} fill={C.sun} stroke={INK} strokeWidth={3} /></g>}
    {/* the shutter slamming down */}
    {shut > 0 && <g><rect x={-80} y={-240} width={160} height={240 * shut} fill="#8A92A6" stroke={INK} strokeWidth={4} />{Array.from({ length: Math.floor(12 * shut) }, (_, k) => <path key={k} d={`M-80 ${-240 + k * 20} H80`} stroke="#6A7286" strokeWidth={4} />)}
      {shut > 0.95 && <g transform="rotate(-8)"><rect x={-70} y={-150} width={140} height={50} rx={6} fill={C.paper} stroke={INK} strokeWidth={4} /><text x={0} y={-114} textAnchor="middle" style={BB(36)} fill={C.red}>{sign ?? 'CLOSED'}</text></g>}</g>}
  </g>
)
const Folder: React.FC<{ x: number; y: number; s?: number; stamp?: number; r?: number }> = ({ x, y, s = 1, stamp = 0, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-50 -34 H-10 L0 -44 H50 V34 H-50 Z" fill="#F2C878" stroke={INK} strokeWidth={4} />
    <rect x={-50} y={-30} width={100} height={64} fill="#F8D890" stroke={INK} strokeWidth={4} />
    {stamp > 0 && <g transform={`rotate(-14) scale(${1 + 0.6 * (1 - stamp)})`} opacity={stamp}><rect x={-46} y={-16} width={92} height={30} rx={4} fill="none" stroke={C.red} strokeWidth={5} /><text x={0} y={6} textAnchor="middle" style={BB(16)} fill={C.red}>NO MARKET NEED</text></g>}
  </g>
)
const SewingMachine: React.FC<{ x: number; y: number; s?: number; f: number; run: number }> = ({ x, y, s = 1, f, run }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-160} y={-30} width={320} height={30} rx={8} fill="#E8EEF6" stroke={INK} strokeWidth={5} />
    <path d="M-130 -30 V-170 Q-130 -200 -100 -200 H120 Q150 -200 150 -170 V-120 H100 V-150 H-80 V-30 Z" fill={C.mint} stroke={INK} strokeWidth={5} />
    <rect x={92} y={-120 + 10 * Math.abs(Math.sin(f * 0.9)) * run} width={16} height={60} fill="#C8D0DC" stroke={INK} strokeWidth={4} />
    <circle cx={150} cy={-150} r={30} fill="#C8D0DC" stroke={INK} strokeWidth={5} transform={`rotate(${f * 20 * run} 150 -150)`} /><path d="M150 -150 l20 0" stroke={INK} strokeWidth={5} transform={`rotate(${f * 20 * run} 150 -150)`} />
  </g>
)
const Mannequin: React.FC<{ x: number; y: number; s?: number; c?: string; o?: number }> = ({ x, y, s = 1, c = '#F0CCAE', o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M0 0 V-40 M-40 0 H40" stroke={INK} strokeWidth={6} />
    <path d="M-44 -230 Q-60 -170 -36 -110 Q-50 -80 -30 -40 H30 Q50 -80 36 -110 Q60 -170 44 -230 Z" fill="#F4ECDC" stroke={INK} strokeWidth={5} />
    <path d="M-36 -110 Q-50 -80 -30 -40 H30 Q50 -80 36 -110 Z" fill={c} stroke={INK} strokeWidth={5} />
    <rect x={-12} y={-262} width={24} height={34} rx={8} fill="#E8DCC8" stroke={INK} strokeWidth={4} />
  </g>
)

// ------------------------------------------------------------ bw-sara (s11–s15)
const KS = {
  s11: 's11', scissors: 's11:scissors', s12: 's12', sara: 's12:sara', fax: 's12:fax', door: 's12:door', door2: 's12:door#2', problem: 's12:problem', white: 's12:white', trousers: 's12:trousers',
  s13: 's13', smooth: 's13:smooth', cut: 's13:cut', feet: 's13:feet', pantyhose: 's13:pantyhose',
  s14: 's14', worked: 's14:worked', guessed: 's14:guessed', women: 's14:women', same: 's14:same', nothing: 's14:nothing', shops: 's14:shops',
  s15: 's15', step: 's15:step', one: 's15:one', find: 's15:find', feel: 's15:feel', want: 's15:want', pay: 's15:pay',
}
const Sara: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KS)
  const shot = cut(f, [[0, 'street'], [q.s13 - 4, 'dressing'], [q.guessed - 6, 'store']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'street' && (() => {
        // # a hot 1998 office park: Sara drags her fax machines door to door; two doors shut on her; then her trousers
        const walk = span(f, q.sara, q.problem)
        const sx = lerp(300, 1500, walk)
        const cam = camAt(f, [[0, 960, 540, 1.0], [q.problem, sx, 560, 1.25], [q.white, sx, 700, 1.6]], 24)
        const ribbon = on(f, q.scissors, 10)
        return <g>
          <WShot cam={cam}>
            <Grad id="st-sky" top="#5EB8FF" bottom="#CDEBFF" />
            <circle cx={1700} cy={140} r={80} fill={C.sun} stroke={INK} strokeWidth={5} /><Glow id="st-sun" x={1700} y={140} r={300} o={0.6} />
            {Array.from({ length: 4 }, (_, k) => <ellipse key={k} cx={150 + k * 460} cy={110 + (k % 2) * 40} rx={100} ry={34} fill="#FFFFFF" />)}
            <rect x={0} y={330} width={W} height={FL - 330} fill="#F4E4C8" stroke={INK} strokeWidth={5} />
            {Array.from({ length: 10 }, (_, k) => <rect key={k} x={k * 200} y={360} width={180} height={80} fill="#CDEBFF" stroke={INK} strokeWidth={4} />)}
            <rect x={0} y={320} width={W} height={24} fill={C.coral} stroke={INK} strokeWidth={4} />
            {[[400, 'SUITE 101', C.blue, q.door], [960, 'SUITE 102', C.teal, q.door2], [1500, 'SUITE 103', C.coral, 1e9]].map(([x, n, col, at], k) => (
              <OfficeDoor key={k} x={x as number} y={FL} n={n as string} c={col as string} open={f < (at as number) - 20 ? 0 : clamp01(1 - (f - (at as number) + 20) / 6) * on(f, (at as number) - 30, 6)} />))}
            <Palm x={120} y={FL} s={1.1} /><Palm x={700} y={FL} s={0.9} /><Palm x={1250} y={FL} s={1} /><Palm x={1820} y={FL} s={1.1} />
            <rect x={0} y={FL} width={W} height={H - FL} fill="#D8CCB8" />
            <path d={`M0 ${FL + 70} H${W}`} stroke="#C4B8A0" strokeWidth={8} />
            {/* heat shimmer lines */}
            {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M${200 + k * 360} ${FL - 20} q20 -20 0 -40 q-20 -20 0 -40`} stroke="#FFFFFF" strokeWidth={4} fill="none" opacity={0.4 * on(f, q.fax, 20)} />)}
            <HandTruck x={sx - 150} y={FL + 30} s={0.9} spin={f * 0.3 * (walk > 0 && walk < 1 ? 1 : 0)} />
            <Cast who="bbSara" pose={walk > 0 && walk < 1 ? act(f, [[q.sara, 'walkA', 'smiling', 'walkB', 10], [q.door, 'walkA', 'worried', 'walkB', 10]]) : act(f, [[0, 'idle', 'smiling'], [q.problem, 'shrug', 'worried'], [q.white, 'reachDown', 'worried'], [q.trousers, 'facepalm', 'worried']])} at={P(sx, FL + 40, 0.92)} f={f} />
            <PriceTag x={sx + 170} y={FL - 140} text="WHITE TROUSERS" c={C.paper} s={0.55} o={on(f, q.white, 8)} r={6} />
          </WShot>
          {/* the giant scissors snipping a red ribbon open at the very start (s11) */}
          {ribbon < 1 || f < q.s12 ? <g opacity={1 - on(f, q.s12, 8)}>
            <rect x={0} y={0} width={W} height={H} fill="#FFF2DC" opacity={1 - ribbon} />
            <g transform={`translate(${-ribbon * 900} 0)`}><rect x={0} y={500} width={W / 2} height={80} fill={C.red} stroke={INK} strokeWidth={5} /></g>
            <g transform={`translate(${ribbon * 900} 0)`}><rect x={W / 2} y={500} width={W / 2} height={80} fill={C.red} stroke={INK} strokeWidth={5} /></g>
            <g transform={`translate(960 540) scale(2.2)`}><g transform={`rotate(${-90})`}><path d="M0 0 L150 -10 L150 4 Z" transform={`rotate(${-16 * (1 - ribbon)})`} fill="#D8DEE8" stroke={INK} strokeWidth={4} /><path d="M0 0 L150 10 L150 -4 Z" transform={`rotate(${16 * (1 - ribbon)})`} fill="#C8D0DC" stroke={INK} strokeWidth={4} /><circle cx={-50} cy={-24} r={26} fill="none" stroke={C.red} strokeWidth={12} transform={`rotate(${-16 * (1 - ribbon)})`} /><circle cx={-50} cy={24} r={26} fill="none" stroke={C.red} strokeWidth={12} transform={`rotate(${16 * (1 - ribbon)})`} /><circle r={7} fill={INK} /></g></g>
          </g> : null}
        </g>
      })()}
      {shot === 'dressing' && (() => {
        // # her bedroom: mirror, wardrobe, white trousers on the bed; she snips the feet off the pantyhose; it works
        const k = span(f, q.cut, q.feet + 14)
        const cam = camAt(f, [[q.s13 - 4, 960, 540, 1.0], [q.cut - 8, 860, 560, 1.3], [q.worked - 2, 1150, 520, 1.1]], 22)
        return <WShot cam={cam}>
          <rect width={W} height={H} fill="#FFE0EC" />
          {Array.from({ length: 12 }, (_, i) => Array.from({ length: 8 }, (_, j) => <circle key={`${i}-${j}`} cx={80 + i * 160 + (j % 2) * 80} cy={60 + j * 110} r={10} fill="#FFFFFF" opacity={0.6} />))}
          <Window id="dr-w" x={80} y={140} w={340} h={360} />
          <Wardrobe x={1650} y={FL} />
          <g transform="translate(1250 620)"><rect x={-120} y={-330} width={240} height={420} rx={110} fill={C.gold} stroke={INK} strokeWidth={6} /><rect x={-100} y={-310} width={200} height={380} rx={96} fill="#C8ECF8" stroke={INK} strokeWidth={4} /><path d="M-60 -220 L-10 -270" stroke="#FFFFFF" strokeWidth={10} opacity={0.6} /></g>
          <Sparkle x={1310} y={360} s={1.2 * pop(f, q.worked)} o={pop(f, q.worked)} c={C.sun} />
          <Sparkle x={1190} y={460} s={0.8 * pop(f, q.worked + 6)} o={pop(f, q.worked + 6)} c={C.sun} />
          <Planks y={FL} h={H - FL} a="#E0B080" b="#D0A070" />
          <rect x={250} y={720} width={760} height={30} rx={8} fill={C.wood} stroke={INK} strokeWidth={5} /><rect x={280} y={750} width={24} height={190} fill={C.wood2} stroke={INK} strokeWidth={4} /><rect x={950} y={750} width={24} height={190} fill={C.wood2} stroke={INK} strokeWidth={4} />
          <Hose x={560} y={560} s={0.75} cut={k} r={-90} />
          {/* white trousers folded on the table */}
          <g transform="translate(860 700)"><path d="M-90 0 L-80 -30 H80 L90 0 Z" fill="#FFFFFF" stroke={INK} strokeWidth={5} /><path d="M-80 -30 L-70 -50 H70 L80 -30" fill="#F4F0EA" stroke={INK} strokeWidth={5} /></g>
          {/* scissors working */}
          <g transform={`translate(${740 + 30 * Math.sin(f / 4) * on(f, q.cut, 4) * (1 - on(f, q.feet + 20, 4))} 640) rotate(${90})`} opacity={on(f, q.cut - 10, 6) * (1 - on(f, q.worked, 8))}>
            <path d="M0 0 L120 -8 L120 4 Z" transform={`rotate(${-14 * Math.abs(Math.sin(f / 3))})`} fill="#D8DEE8" stroke={INK} strokeWidth={4} /><path d="M0 0 L120 8 L120 -4 Z" transform={`rotate(${14 * Math.abs(Math.sin(f / 3))})`} fill="#C8D0DC" stroke={INK} strokeWidth={4} />
            <circle cx={-40} cy={-20} r={20} fill="none" stroke={C.red} strokeWidth={10} /><circle cx={-40} cy={20} r={20} fill="none" stroke={C.red} strokeWidth={10} />
          </g>
          <Cast who="bbSara" pose={act(f, [[q.s13, 'hold', 'thinking'], [q.smooth, 'explain', 'thinking'], [q.cut, 'hold', 'neutral'], [q.feet, 'hold', 'smiling'], [q.worked, 'celebrate', 'smiling']])} at={P(f < q.worked ? 1040 : 1250, FL + 40, 0.95)} f={f} flip={f < q.worked} />
          <Plant x={140} y={FL} s={0.9} f={f} at={q.s13} />
        </WShot>
      })()}
      {shot === 'store' && (() => {
        // # a department-store aisle: women with trousers look for a fix; the shelf is EMPTY; STEP 1 drops; money up
        const women = ['plMum', 'blFriendA', 'blFriendD', 'emB', 'stMum', 'investorF']
        const stepY = lerp(-500, 0, easeOut(span(f, q.step, q.step + 12)))
        const cam = camAt(f, [[q.guessed - 6, 960, 540, 1.0], [q.nothing, 1300, 480, 1.2], [q.s15 - 4, 960, 540, 1.0]], 24)
        return <WShot cam={cam}>
          <Grad id="sr-bg" top="#FFF6EA" bottom="#F4E6D2" />
          {[200, 700, 1200, 1700].map((x) => <g key={x}><Lamp x={x} y={110} len={110} c="#FFF0C8" /><Pool id={`sr-p${x}`} x={x} y={900} rx={300} ry={60} o={0.3} /></g>)}
          {/* clothes racks + shelves */}
          {[0, 1, 2].map((r) => <Shelf key={r} x={120} y={330 + r * 150} w={820} items={[C.pink, C.coral, C.lilac, C.mint, C.sun, C.blue, '#FFFFFF']} />)}
          <rect x={1060} y={220} width={540} height={520} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
          {[0, 1, 2].map((r) => <Shelf key={r} x={1090} y={360 + r * 140} w={480} empty />)}
          <g opacity={on(f, q.nothing, 8)}><Board x={1330} y={270} w={360} h={70} c={C.paper}><text x={0} y={16} textAnchor="middle" style={BB(42)} fill={C.red}>SMOOTH FIX: NONE</text></Board></g>
          <rect x={0} y={FL} width={W} height={H - FL} fill="#E4D4C0" />
          {Array.from({ length: 10 }, (_, k) => <path key={k} d={`M${k * 200} ${FL} L${k * 200 - 70} ${H}`} stroke="#D4C2AC" strokeWidth={4} />)}
          {women.map((w, k) => {
            const x = 220 + k * 270, arrive = on(f, q.women + k * 4, 12)
            return <Cast key={w} who={w} seed={k + 2} pose={act(f, [[q.guessed, 'idle', 'neutral'], [q.women + k * 4, 'shrug', 'worried'], [q.nothing, k % 2 ? 'facepalm' : 'armsCrossed', 'worried'], [q.want + k * 3, 'offer', 'smiling'], [q.pay + k * 2, 'holdUp', 'smiling']])}
              at={P(x, FL + 40 + (k % 2) * 30, 0.8)} f={f} o={arrive} flip={k > 2} />
          })}
          {women.map((_, k) => <Bill key={k} x={220 + k * 270 + (k > 2 ? -60 : 60)} y={FL - 380 + (k % 2) * 30 - 20 * pop(f, q.pay + k * 2)} s={0.9 * pop(f, q.pay + k * 2)} r={(k - 2.5) * 8} />)}
          {/* STEP 1 drops in */}
          <g transform={`translate(960 ${380 + stepY})`} opacity={on(f, q.step, 4)}>
            <rect x={-200} y={-90} width={400} height={180} rx={10} fill="#E8D4B0" stroke={INK} strokeWidth={6} /><rect x={-200} y={-90} width={400} height={26} fill={C.gold} stroke={INK} strokeWidth={5} />
            <circle cx={-110} cy={20} r={52} fill={C.blue} stroke={INK} strokeWidth={5} /><text x={-110} y={44} textAnchor="middle" style={BB(70)} fill="#FFFFFF">1</text>
            <text x={60} y={44} textAnchor="middle" style={BB(74)} fill={INK}>STEP</text>
          </g>
          <Burst f={f} at={q.step + 10} x={960} y={380} r={260} n={8} />
        </WShot>
      })()}
      <WGrade id="sa" tint="#FFC27A" tintO={0.07} vig={0.35} />
      <Flash f={f} at={q.s13 - 4} /><Flash f={f} at={q.guessed - 6} />
    </g>
  )
}

// ------------------------------------------------------------ bw-odds (s16–s20)
const KO = {
  s16: 's16', matters: 's16:matters', starting: 's16:starting', easy: 's16:easy', keeping: 's16:keeping', alive: 's16:alive', hard: 's16:hard',
  s17: 's17', opened: 's17:opened', thirteen: 's17:thirteen', one: 's17:one', five: 's17:five', closed: 's17:closed', year: 's17:year',
  s18: 's18', five18: 's18:five', half: 's18:half', open: 's18:open', ten: 's18:ten', three: 's18:three',
  s19: 's19', thing19: 's19:thing', simply19: 's19:simply', researchers: 's19:researchers', hundred: 's19:hundred', failed: 's19:failed', third: 's19:third', market: 's19:market', need: 's19:need',
  s20: 's20', built: 's20:built', something: 's20:something', enough: 's20:enough', wanted: 's20:wanted', buy: 's20:buy',
}
const SHOPS = [['BAKERY', '#FFB65C'], ['BOOKS', '#7FE0C4'], ['FLOWERS', '#FF9AB8'], ['SHOES', '#B8A0E8'], ['CAFE', '#FF7A5C'], ['TOYS', '#F2C94A'], ['GYM', '#5AA0E8'], ['PETS', '#8ED27A'], ['TECH', '#C8CCD8'], ['DELI', '#FFD8A8']]
const Odds: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KO)
  const shot = cut(f, [[0, 'street'], [q.s19 - 4, 'lab'], [q.s20 - 4, 'dusty']] as [number, string][])
  const FL = 900
  // # which shops have shut by when: 2 after 1 yr, 5 after 5 yrs, 7 after 10 yrs (keep shops 0,3,6 open = 1 in 3)
  const order = [4, 8, 1, 9, 5, 2, 7]
  const shutAt = (i: number) => { const k = order.indexOf(i); if (k < 0) return 1e9; return k < 2 ? q.closed + k * 8 : k < 5 ? q.half + (k - 2) * 6 : q.three + (k - 5) * 6 }
  return (
    <g>
      {shot === 'street' && (() => {
        const storm = on(f, q.keeping, 24) * (1 - on(f, q.s17, 20))
        const yrs = f < q.year ? '2013' : f < q.five18 ? '1 YEAR' : f < q.ten ? '5 YEARS' : '10 YEARS'
        const season = f < q.five18 ? 0 : f < q.ten ? 1 : 2      // # 0 summer, 1 autumn, 2 winter
        const cam = camAt(f, [[q.s16 - 4, 960, 540, 1.0], [q.starting, 960, 560, 1.06], [q.s17, 960, 540, 1.0]], 30)
        return <WShot cam={cam}>
          <Grad id="od-sky" top={season === 2 ? '#B8C8DC' : season === 1 ? '#FFC890' : '#7AC4FF'} bottom={season === 2 ? '#E8EEF4' : '#FFF0D8'} />
          <rect width={W} height={H} fill="#2A3240" opacity={0.45 * storm} />
          {Array.from({ length: 5 }, (_, k) => <ellipse key={k} cx={200 + k * 400} cy={110} rx={170} ry={60} fill={storm > 0.3 ? '#6A7286' : '#FFFFFF'} stroke={INK} strokeOpacity={0.3} strokeWidth={3} />)}
          {storm > 0.4 && <path d="M880 150 L840 260 H890 L850 380" stroke={C.sun} strokeWidth={10} fill="none" opacity={Math.floor(f / 5) % 3 === 0 ? 1 : 0} />}
          {SHOPS.map(([n, col], i) => <ShopFront key={n} x={110 + i * 190} y={FL} c={col} name={n} f={f} open={span(f, q.starting + i * 3, q.easy + 40)} shut={on(f, shutAt(i), 10)} sign={i % 2 ? 'FOR LEASE' : 'CLOSED'} />)}
          {/* street lamps with a banner showing the year count */}
          {[400, 1340].map((x) => <g key={x}><rect x={x - 6} y={330} width={12} height={FL - 330} fill="#3A4A6A" /><circle cx={x} cy={326} r={18} fill={C.sun} stroke={INK} strokeWidth={4} /></g>)}
          <g transform="translate(960 470)"><Board x={0} y={0} w={330} h={110} c={C.navy}><text x={0} y={28} textAnchor="middle" style={BB(80)} fill="#FFFFFF">{yrs}</text></Board></g>
          <rect x={0} y={FL} width={W} height={H - FL} fill={season === 2 ? '#F4F8FC' : '#C8C0B0'} />
          <rect x={0} y={FL + 70} width={W} height={H - FL - 70} fill="#6A7080" />
          {/* falling leaves (autumn) / snow (winter) */}
          {season === 1 && Array.from({ length: 24 }, (_, k) => { const t = ((f - q.five18) * (1 + rr(k)) * 2 + rr(k + 3) * 900) % 900; return <ellipse key={k} cx={rr(k) * W + Math.sin(t / 30) * 30} cy={t} rx={10} ry={6} fill={[C.coral, C.sun, '#D86A2A'][k % 3]} /> })}
          {season === 2 && Array.from({ length: 60 }, (_, k) => { const t = ((f - q.ten) * (1 + rr(k)) * 2 + rr(k + 3) * 900) % 900; return <circle key={k} cx={rr(k + 1) * W + Math.sin(t / 40) * 20} cy={t} r={5} fill="#FFFFFF" /> })}
          {/* shoppers: many while open, few later */}
          {Array.from({ length: 10 }, (_, k) => {
            const keep = season === 0 ? true : season === 1 ? k % 2 === 0 : k % 3 === 0
            return keep && <Mini key={k} x={((k * 210 + (f - q.s16) * (k % 2 ? 1.6 : -1.3)) % 2200 + 2200) % 2200 - 140} y={FL + 60} s={0.85} c={MINI_C[k % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} />
          })}
          {/* owner of a shut shop, sad, at the "hard" beat */}
          <Cast who="plBiz" pose={act(f, [[q.s16, 'celebrate', 'smiling'], [q.keeping, 'nervous', 'worried'], [q.closed, 'slump', 'worried'], [q.half, 'despair', 'worried']])} at={P(1730, H + 20, 0.72)} f={f} flip />
        </WShot>
      })()}
      {shot === 'lab' && (() => {
        // # a research lab: piles of 100 FAILED STARTUP folders; a third get stamped NO MARKET NEED
        const n = Math.round(lerp(0, 30, span(f, q.hundred, q.failed + 20)))
        return <g>
          <rect width={W} height={H} fill="#E6F0F8" />
          {Array.from({ length: 10 }, (_, k) => <rect key={k} x={k * 200} y={0} width={14} height={H} fill="#D4E2EE" />)}
          <rect x={120} y={120} width={540} height={300} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
          <text x={390} y={180} textAnchor="middle" style={BB(44)} fill={INK}>WHY STARTUPS FAILED</text>
          {[0.34, 0.2, 0.18, 0.14].map((v, k) => <g key={k}><rect x={170} y={210 + k * 48} width={420 * v * 2.4 * on(f, q.third, 20)} height={30} rx={6} fill={k === 0 ? C.red : C.grey} stroke={INK} strokeWidth={3} />{k === 0 && <text x={180 + 420 * v * 2.4 * on(f, q.third, 20)} y={234} style={BB(28)} fill={C.red}>  NO MARKET NEED</text>}</g>)}
          <Window id="lb-w" x={1360} y={120} w={420} h={300} />
          <rect x={300} y={700} width={1320} height={30} rx={8} fill="#E8EEF6" stroke={INK} strokeWidth={5} />
          {[340, 1560].map((x) => <rect key={x} x={x} y={730} width={24} height={250} fill="#8A92A6" stroke={INK} strokeWidth={4} />)}
          {Array.from({ length: n }, (_, k) => <Folder key={k} x={420 + (k % 10) * 120} y={680 - Math.floor(k / 10) * 46} s={0.95} r={(rr(k) - 0.5) * 8} stamp={k % 3 === 0 ? on(f, q.market + (k / 3) * 2, 6) : 0} />)}
          <rect x={0} y={980} width={W} height={100} fill="#C8D4E0" />
          <Cast who="plResearch" pose={act(f, [[q.s19, 'read', 'thinking'], [q.third, 'point', 'shocked'], [q.need, 'explain', 'neutral']])} at={P(200, 1020, 0.82)} f={f} />
          <Cast who="csLabA" pose={act(f, [[q.s19, 'type', 'thinking'], [q.third, 'shock', 'shocked']])} at={P(1720, 1020, 0.82)} f={f} flip seed={4} />
          <Cast who="csLabB" pose={act(f, [[q.s19, 'carry', 'neutral'], [q.hundred, 'carryHeavy', 'worried'], [q.market, 'stop', 'neutral']])} at={P(lerp(2100, 1450, on(f, q.s19, 40)), 1030, 0.82)} f={f} flip seed={6} />
        </g>
      })()}
      {shot === 'dusty' && (() => {
        // # a shop crammed with a gadget nobody wants ("SOCK UMBRELLA"); passers-by walk straight past; cobwebs
        return <g>
          <Grad id="ds-sky" top="#9AD0F0" bottom="#E4F2FA" />
          <rect x={300} y={160} width={1320} height={780} fill="#E8D4B8" stroke={INK} strokeWidth={6} />
          <rect x={360} y={200} width={1200} height={70} rx={8} fill={C.paper} stroke={INK} strokeWidth={5} /><text x={960} y={252} textAnchor="middle" style={BB(56)} fill={INK}>SOCK UMBRELLAS · NEW!</text>
          <rect x={380} y={300} width={700} height={460} fill="#CDEBFF" stroke={INK} strokeWidth={5} />
          {Array.from({ length: 18 }, (_, k) => <g key={k} transform={`translate(${430 + (k % 6) * 110} ${720 - Math.floor(k / 6) * 130})`}><path d="M-40 -60 Q0 -100 40 -60 Z" fill={MINI_C[k % 8]} stroke={INK} strokeWidth={4} /><path d="M0 -60 V0" stroke={INK} strokeWidth={4} /><rect x={-14} y={-10} width={28} height={24} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={3} /></g>)}
          <path d="M380 300 l90 0 l-90 90 Z M1080 300 l-90 0 l90 90 Z" fill="none" stroke="#FFFFFF" strokeWidth={3} opacity={0.8} />
          <rect x={1160} y={360} width={360} height={580} fill="#3A2A20" stroke={INK} strokeWidth={5} />
          <g transform={`translate(1340 520) rotate(${-6 + 6 * Math.sin((f - q.s20) / 14)})`} opacity={on(f, q.enough, 8)}><rect x={-120} y={-40} width={240} height={80} rx={8} fill={C.paper} stroke={INK} strokeWidth={4} /><text x={0} y={18} textAnchor="middle" style={BB(46)} fill={C.red}>70% OFF</text></g>
          <rect x={0} y={940} width={W} height={140} fill="#C8C0B0" />
          <Cast who="ubDriver" pose={act(f, [[q.s20, 'present', 'smiling'], [q.enough, 'offer', 'worried'], [q.buy, 'slump', 'worried']])} at={P(1000, 990, 0.85)} f={f} />
          {Array.from({ length: 5 }, (_, k) => <Mini key={k} x={2100 - ((f - q.s20) * (2.2 + k * 0.3) + k * 380) % 2400} y={1010} s={1.15} c={MINI_C[(k + 2) % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[(k + 1) % 5]} />)}
          <g opacity={on(f, q.wanted, 10)}>{[0, 1].map((k) => <path key={k} d={`M${380 + k * 700} 300 l60 0 l-60 60 M${380 + k * 700} 300 l30 0 l-30 30`} stroke="#FFFFFF" strokeWidth={3} />)}</g>
        </g>
      })()}
      <WGrade id="od" tint="#FFC27A" tintO={0.06} vig={0.35} />
      <Flash f={f} at={q.s19 - 4} /><Flash f={f} at={q.s20 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ bw-launch (s21–s23)
const KL = {
  s21: 's21', other: 's21:other', round: 's21:round', problem: 's21:problem', felt: 's21:felt', built: 's21:built', fix: 's21:fix',
  s22: 's22', five: 's22:five', savings: 's22:savings', spent: 's22:spent', two: 's22:two', years: 's22:years', creating: 's22:creating', product: 's22:product',
  s23: 's23', thousand: 's23:thousand', launched: 's23:launched', spanx: 's23:spanx',
}
const Launch: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KL)
  const shot = cut(f, [[0, 'workshop'], [q.s23 - 4, 'launch']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'workshop' && (() => {
        const year = f < q.two ? '1998' : f < q.years + 30 ? '1999' : '2000'
        const proto = span(f, q.creating, q.product + 40)
        const jar = 1 - span(f, q.savings, q.spent + 20)
        const cam = camAt(f, [[0, 960, 540, 1.0], [q.problem, 620, 520, 1.2], [q.built, 1250, 540, 1.2], [q.s22, 960, 540, 1.0]], 24)
        return <WShot cam={cam}>
          <rect width={W} height={H} fill="#FFF0E0" />
          {Array.from({ length: 20 }, (_, k) => <path key={k} d={`M${k * 100} 0 V${H}`} stroke="#FFE4CC" strokeWidth={30} />)}
          <Window id="ws-w" x={760} y={110} w={400} h={300} />
          {/* a pinboard: PROBLEM sketch first, then FIX */}
          <rect x={300} y={140} width={400} height={320} rx={8} fill="#D8A868" stroke={INK} strokeWidth={6} />
          <g opacity={on(f, q.problem, 8)}><rect x={330} y={170} width={160} height={200} fill="#FFFFFF" stroke={INK} strokeWidth={4} transform="rotate(-4 410 270)" /><text x={410} y={210} textAnchor="middle" style={BB(28)} fill={C.red}>PROBLEM</text><path d="M380 240 h60 l6 100 h-24 l-8 -70 l-8 70 h-24 Z" fill="#FFFFFF" stroke={INK} strokeWidth={4} /><path d="M370 250 q40 30 80 0" stroke={C.red} strokeWidth={4} fill="none" /></g>
          <g opacity={on(f, q.fix, 8)}><rect x={510} y={180} width={160} height={200} fill="#FFFFFF" stroke={INK} strokeWidth={4} transform="rotate(5 590 280)" /><text x={590} y={222} textAnchor="middle" style={BB(28)} fill={C.green2}>THE FIX</text><path d="M560 246 h60 l-6 40 h-48 Z" fill="#E8C0A0" stroke={INK} strokeWidth={4} /><path d="M560 300 l10 50 M620 300 l-10 50" stroke={C.green2} strokeWidth={6} /></g>
          {/* arrow board "the other way round" */}
          <g transform={`translate(960 520) rotate(${lerp(0, 180, on(f, q.round, 14))})`} opacity={on(f, q.other, 8) * (1 - on(f, q.s22, 8))}><path d="M-120 -24 H60 V-60 L130 0 L60 60 V24 H-120 Z" fill={C.sun} stroke={INK} strokeWidth={6} /></g>
          <Calendar x={1360} y={230} top="YEAR" big={year} c={C.coral} />
          <Glow id="ws-cal" x={1360} y={230} r={140} o={0.5 * (f > q.two && f < q.years + 40 ? 1 : 0)} />
          <Planks y={FL} h={H - FL} a="#D9A066" b="#C88E58" />
          <rect x={200} y={720} width={900} height={30} rx={8} fill={C.wood} stroke={INK} strokeWidth={5} /><rect x={230} y={750} width={24} height={190} fill={C.wood2} /><rect x={1050} y={750} width={24} height={190} fill={C.wood2} />
          <SewingMachine x={760} y={720} s={1.1} f={f} run={on(f, q.creating, 8)} />
          {/* her savings jar emptying into the work */}
          <g transform="translate(360 720)"><path d="M-50 -120 H50 V-110 Q66 -100 66 -80 V-14 Q66 0 50 0 H-50 Q-66 0 -66 -14 V-80 Q-66 -100 -50 -110 Z" fill="#DFF4FF" fillOpacity={0.6} stroke={INK} strokeWidth={4} />
            {Array.from({ length: Math.round(6 * jar) }, (_, k) => <Bill key={k} x={-24 + (k % 2) * 48} y={-24 - Math.floor(k / 2) * 30} s={0.5} r={(rr(k) - 0.5) * 30} />)}
            <rect x={-46} y={-80} width={92} height={34} rx={6} fill={C.paper} stroke={INK} strokeWidth={3} /><text x={0} y={-55} textAnchor="middle" style={BB(26)} fill={INK}>$5,000</text></g>
          {Array.from({ length: 6 }, (_, k) => { const t = span(f, q.savings + k * 6, q.savings + k * 6 + 22); return t > 0 && t < 1 && <Bill key={k} x={lerp(360, 720, t)} y={600 - Math.sin(t * Math.PI) * 160} s={0.6} r={t * 200} /> })}
          {/* prototypes piling on mannequins */}
          {[0, 1, 2, 3].map((k) => <Mannequin key={k} x={1300 + k * 150} y={FL} s={0.9} o={on(f, q.creating + k * 14, 10)} c={['#F0CCAE', '#E8B898', '#D8A888', '#2A2A30'][k]} />)}
          {Array.from({ length: Math.round(8 * proto) }, (_, k) => <rect key={k} x={1180 + (k % 4) * 40} y={FL - 30 - Math.floor(k / 4) * 26} width={60} height={22} rx={6} fill={['#F0CCAE', '#2A2A30', '#E8B898'][k % 3]} stroke={INK} strokeWidth={3} />)}
          <Cast who="bbSara" pose={act(f, [[q.s21, 'present', 'smiling'], [q.problem, 'point', 'thinking'], [q.built, 'point', 'smiling'], [q.s22, 'type', 'thinking'], [q.creating, 'measure', 'thinking'], [q.product, 'holdUp', 'smiling']])}
            at={P(f < q.s22 ? 1120 : 1040, FL + 40, 0.92)} f={f} flip={f < q.built} />
        </WShot>
      })()}
      {shot === 'launch' && (() => {
        // # launch day, 2000: a boutique window full of her boxes; she cuts a ribbon; confetti; first shoppers
        const cut2 = on(f, q.launched, 8)
        return <g>
          <Grad id="ln-sky" top="#7AC4FF" bottom="#E0F2FF" />
          <rect x={200} y={140} width={1520} height={800} fill="#F4F0EA" stroke={INK} strokeWidth={6} />
          <rect x={240} y={180} width={1440} height={90} rx={10} fill={C.red} stroke={INK} strokeWidth={5} /><text x={960} y={248} textAnchor="middle" style={BB(74, 4)} fill="#FFFFFF">SPANX</text>
          <rect x={280} y={310} width={600} height={420} fill="#CDEBFF" stroke={INK} strokeWidth={5} /><rect x={1040} y={310} width={600} height={420} fill="#CDEBFF" stroke={INK} strokeWidth={5} />
          {Array.from({ length: 12 }, (_, k) => <g key={k} transform={`translate(${330 + (k % 4) * 130 + (k >= 8 ? 0 : 0)} ${690 - Math.floor(k / 4) * 120})`}><rect x={-50} y={-90} width={100} height={90} rx={6} fill={C.red} stroke={INK} strokeWidth={4} /><rect x={-36} y={-70} width={72} height={30} rx={4} fill="#FFFFFF" /><text x={0} y={-48} textAnchor="middle" style={BB(20)} fill={C.red}>SPANX</text></g>)}
          {[0, 1, 2].map((k) => <Mannequin key={k} x={1180 + k * 160} y={730} s={0.95} c={['#F0CCAE', '#2A2A30', '#E8B898'][k]} />)}
          <Calendar x={1600} y={420} top="LAUNCH" big="2000" c={C.blue} s={0.9} />
          <rect x={0} y={940} width={W} height={140} fill="#D8CCB8" />
          {/* ribbon across the door */}
          <rect x={860} y={760} width={200} height={180} fill="#3A2A20" stroke={INK} strokeWidth={5} />
          <g transform={`translate(${-cut2 * 300} 0)`}><rect x={300} y={820} width={660} height={26} fill={C.red} stroke={INK} strokeWidth={3} /></g>
          <g transform={`translate(${cut2 * 300} 0)`}><rect x={960} y={820} width={660} height={26} fill={C.red} stroke={INK} strokeWidth={3} /></g>
          <Confetti f={f} at={q.launched + 4} />
          <Cast who="bbSara" pose={act(f, [[q.s23, 'hold', 'smiling'], [q.launched, 'celebrate', 'smiling'], [q.spanx, 'taDa', 'smiling']])} at={P(960, 1000, 0.9)} f={f} />
          {[0, 1, 2, 3].map((k) => <Cast key={k} who={['plMum', 'blFriendA', 'blFriendD', 'emB'][k]} pose={act(f, [[q.s23, 'clapA', 'smiling', 'clapB', 10]])} at={P(k < 2 ? 330 + k * 200 : 1390 + (k - 2) * 200, 1030, 0.78)} f={f} flip={k >= 2} seed={k + 1} />)}
        </g>
      })()}
      <WGrade id="ln" tint="#FFC27A" tintO={0.06} vig={0.35} />
      <Flash f={f} at={q.s23 - 4} />
    </g>
  )
}

export const BW_SARA = [
  makePiece('bw-sara', 'Alive redraw, s11–s15: giant scissors snip a red ribbon open onto a sunny 1998 office park; Sara wheels fax machines door to door, two doors shut on her; her white trousers; in her pink bedroom she snips the feet off her pantyhose and it works (mirror sparkle); a department-store aisle of women with the same problem and an EMPTY shelf (SMOOTH FIX: NONE); a wooden STEP 1 drops in and every woman holds up money', {
    mood: 'light', Component: Sara, beats: Object.values(KS), sfx: [['s11:scissors', 'tick', 0.06], ['s13:cut', 'tick', 0.06], ['s15:step', 'pop', 0.07]] }),
  makePiece('bw-odds', 'Alive redraw, s16–s20: Main Street 2013 — ten shops open with ribbons and balloons, a storm rolls in; shutters slam down shop by shop as the street board jumps 1 YEAR → 5 YEARS → 10 YEARS (summer → autumn leaves → snow) until only 1 in 3 is open; a research lab with a hundred FAILED STARTUP folders, a third stamped NO MARKET NEED and a bar chart; a shop crammed with sock umbrellas nobody wants, 70% OFF, people walking past', {
    mood: 'light', Component: Odds, beats: Object.values(KO), sfx: [['s17:closed', 'tick', 0.06], ['s19:market', 'pop', 0.05]] }),
  makePiece('bw-launch', 'Alive redraw, s21–s23: Sara\'s flat-turned-workshop — a PROBLEM sketch pinned up first, then THE FIX; an arrow flips "the other way round"; her $5,000 savings jar empties into a whirring sewing machine while the calendar flips 1998 → 2000 and prototypes pile on mannequins; launch day: a boutique window full of SPANX boxes, she cuts the ribbon, confetti, shoppers clap', {
    mood: 'light', Component: Launch, beats: Object.values(KL), sfx: [['s23:launched', 'swish', 0.07]] }),
]
