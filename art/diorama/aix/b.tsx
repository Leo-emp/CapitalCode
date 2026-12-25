// ============================================================
// AIX part b — s41–s76.
// aix-layers (s41–s50): a 1986 paper on a library desk; the knobs restack into layers of connected units that pulse like
//   brain cells → NEURAL NETWORK; a tired old office PC grinding with a snail; the fix from video games — a gamer's
//   graphics card painting millions of screen dots at once; 2012 ALEXNET on two gaming cards wins a photo contest;
//   the race (examples, knobs, chips piling up); 2024 a Nobel stage, PHYSICS.
// aix-words (s51–s66): grandma's tomato kitchen: GUESS THE NEXT WORD — "MY GRANDMA LOVES HER TOMATO ___" with GARDEN ✓ /
//   CAR ✗ cards; a library of websites, books and code pouring into the radio; patterns of grammar / facts / tone /
//   kind; PRETRAINING stamp; GPT-2 1.5B knobs vs GPT-3 175B knobs (two radios, 100× bigger); a 2017 Google paper
//   ATTENTION IS ALL YOU NEED with attention lines joining words; GRANDMA → warm, TOMATO GARDEN → mention; G·P·T.
// aix-chat (s67–s76): a parrot-like model answers a question with more questions; people rating answers with
//   thumbs (RLHF); back to grandma: SEND — the request chopped into token blocks on a conveyor, the model picks the
//   most likely next block and adds it, HAPPY · BIRTH · DAY · GRAND · MA appearing one at a time.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, P, pop, on, rr, camAt, WShot, WGrade, Grad, Glow, Flash, Coin, Bill, Sparkle, Confetti,
  Calendar, Board, Plant, Lamp, Window, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, easeOut, easeInOut, clamp01,
} from '../bbw/kit'
import { Tomato, KnobRadio, ChatBox, Garden } from './a'

const q_ = (c: (k: string) => number, K: Record<string, string>) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<string, number>

// # a graphics card (gamer's GPU): long board with two fans that spin
export const Gpu: React.FC<{ x: number; y: number; s?: number; f: number; c?: string; glow?: number }> = ({ x, y, s = 1, f, c = '#2A2E3A', glow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {glow > 0 && <ellipse rx={260} ry={110} fill="#7AF0C8" opacity={0.3 * glow} />}
    <rect x={-220} y={-70} width={440} height={140} rx={16} fill={c} stroke={INK} strokeWidth={6} />
    {[-100, 100].map((fx) => <g key={fx} transform={`translate(${fx} 0) rotate(${f * 18})`}><circle r={52} fill="#3A4050" stroke={INK} strokeWidth={4} />{[0, 72, 144, 216, 288].map((a) => <path key={a} d="M0 0 Q20 -30 0 -46" stroke="#9AA4B8" strokeWidth={10} fill="none" transform={`rotate(${a})`} />)}<circle r={12} fill={C.teal} /></g>)}
    <rect x={-200} y={70} width={260} height={18} fill={C.gold2} stroke={INK} strokeWidth={3} />
    <rect x={-220} y={-70} width={440} height={14} fill="#7AF0C8" opacity={0.6} />
  </g>
)
// # a word card (token / guess card)
const Card: React.FC<{ x: number; y: number; t: string; s?: number; fill?: string; o?: number; r?: number }> = ({ x, y, t, s = 1, fill = '#FFFFFF', o = 1, r = 0 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-(t.length * 17 + 30)} y={-40} width={t.length * 34 + 60} height={80} rx={14} fill={fill} stroke={INK} strokeWidth={5} />
    <text y={18} textAnchor="middle" style={BB(52)} fill={INK}>{t}</text>
  </g>
)

// ------------------------------------------------------------ aix-layers (s41–s50)
const KY = {
  s41: 's41', recipe: 's41:recipe', layers: 's41:layers', famous: 's41:famous', eightysix: 's41:eightysix', paper: 's41:paper', rumelhart: 's41:rumelhart', hinton: 's41:hinton', williams: 's41:williams',
  s42: 's42', knobs: 's42:knobs', layers42: 's42:layers', simple: 's42:simple', units: 's42:units', inspired: 's42:inspired', brain: 's42:brain', signals: 's42:signals', neural: 's42:neural', network: 's42:network',
  s43: 's43', years: 's43:years', big: 's43:big', problem: 's43:problem',
  s44: 's44', knobs44: 's44:knobs', times44: 's44:times', turning: 's44:turning', millions: 's44:millions', slow: 's44:slow', ordinary: 's44:ordinary', chips: 's44:chips',
  s45: 's45', fix: 's45:fix', video: 's45:video', games: 's45:games',
  s46: 's46', graphics: 's46:graphics', colour: 's46:colour', screen: 's46:screen', dots: 's46:dots', once: 's46:once', great: 's46:great', sums: 's46:sums', time: 's46:time',
  s47: 's47', exactly: 's47:exactly', needs: 's47:needs',
  s48: 's48', twelve: 's48:twelve', alexnet: 's48:alexnet', trained: 's48:trained', gaming: 's48:gaming', cards: 's48:cards', won: 's48:won', contest: 's48:contest', photos: 's48:photos',
  s49: 's49', race: 's49:race', examples: 's49:examples', knobs49: 's49:knobs', chips49: 's49:chips',
  s50: 's50', discoveries50: 's50:discoveries', kind50: 's50:kind', twentyfour: 's50:twentyfour', hopfield: 's50:hopfield', nobel: 's50:nobel', physics: 's50:physics', possible: 's50:possible',
}
const Layers: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KY)
  const shot = cut(f, [[0, 'paper'], [q.s42 - 4, 'net'], [q.s43 - 4, 'slow'], [q.s45 - 4, 'gamer'], [q.s48 - 4, 'contest'], [q.s50 - 4, 'nobel']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'paper' && (() => {
        // # 1986: a university library desk; a paper slides out of a folder, three names stamp on; a mini diagram of knob layers
        return <g>
          <rect width={W} height={H} fill="#3A3048" />
          {Array.from({ length: 6 }, (_, r) => <g key={r}><rect x={0} y={80 + r * 140} width={W} height={20} fill="#6A4A30" />{Array.from({ length: 34 }, (_, k) => <rect key={k} x={20 + k * 56 + (r % 2) * 20} y={84 + r * 140 - 90 - (rr(k + r * 34) * 20)} width={40} height={90 + rr(k + r * 34) * 20} fill={['#C85A4A', '#4A7AB8', '#E8B84A', '#5AA87A', '#8A6AB8'][(k + r) % 5]} stroke={INK} strokeWidth={2} />)}</g>)}
          <rect x={0} y={800} width={W} height={H - 800} fill="#8A5A3A" />
          <Lamp x={1500} y={800} on={1} />
          <g transform={`translate(960 ${lerp(1100, 560, on(f, q.paper - 30, 24))})`}><rect x={-300} y={-260} width={600} height={520} fill="#FFFDF0" stroke={INK} strokeWidth={6} />
            <text y={-200} textAnchor="middle" style={BB(40)} fill={INK}>LEARNING BY BACK-PROPAGATING</text><text y={-160} textAnchor="middle" style={BB(40)} fill={INK}>ERRORS</text>
            {[['RUMELHART', q.rumelhart], ['HINTON', q.hinton], ['WILLIAMS', q.williams]].map(([n, at], k) => <text key={n as string} x={-200 + k * 200} y={-100} textAnchor="middle" style={BB(30)} fill={C.blue} opacity={on(f, at as number, 6)}>{n as string}</text>)}
            {[0, 1, 2].map((L) => Array.from({ length: 4 }, (_, k) => <g key={`${L}${k}`}><circle cx={-160 + L * 160} cy={-10 + k * 60} r={20} fill={C.teal} stroke={INK} strokeWidth={3} opacity={on(f, q.layers + L * 6, 8)} />{L < 2 && [0, 1, 2, 3].map((j) => <path key={j} d={`M${-140 + L * 160} ${-10 + k * 60} L${-20 + L * 160} ${-10 + j * 60}`} stroke={C.grey} strokeWidth={2} opacity={0.6 * on(f, q.layers + L * 6, 8)} />)}</g>))}</g>
          <Calendar x={300} y={300} top="YEAR" big="1986" c={C.red} s={0.9} />
        </g>
      })()}
      {shot === 'net' && (() => {
        // # the knobs restack into glowing layers of units; signals race from left to right like brain cells firing → NEURAL NETWORK
        const cols = [5, 7, 7, 5, 2]
        return <g>
          <rect width={W} height={H} fill="#101C30" />
          {Array.from({ length: 60 }, (_, k) => <circle key={k} cx={rr(k) * W} cy={rr(k + 2) * H} r={2} fill="#9AF0E0" opacity={0.4} />)}
          <g transform="translate(260 200)">{cols.map((n, L) => Array.from({ length: n }, (_, k) => { const x = L * 340; const y = (7 - n) * 50 + k * 100; const fire = Math.max(0, 1 - Math.abs(((f - q.signals) / 12) % 5 - L)); return <g key={`${L}-${k}`}>
            {L < cols.length - 1 && Array.from({ length: cols[L + 1] }, (_, j) => <path key={j} d={`M${x} ${y} L${x + 340} ${(7 - cols[L + 1]) * 50 + j * 100}`} stroke={C.teal} strokeWidth={2} opacity={on(f, q.units, 10) * 0.5} />)}
            <circle cx={x} cy={y} r={30} fill={fire > 0.3 && f > q.signals ? C.sun : C.teal} stroke="#FFFFFF" strokeWidth={4} opacity={on(f, q.knobs + L * 4, 8)} /></g> }))}</g>
          {/* brain silhouette sketch, top right */}
          <g transform="translate(1700 180)" opacity={on(f, q.brain, 10)}><path d="M-110 20 Q-130 -60 -60 -80 Q0 -120 60 -80 Q130 -60 110 20 Q100 70 40 70 L20 100 L-10 70 Q-100 80 -110 20 Z" fill="#F4B8C8" stroke={INK} strokeWidth={5} /><path d="M-60 -40 q30 20 0 40 M10 -60 q-20 30 10 50 M60 -30 q-30 20 0 40" stroke={INK} strokeWidth={4} fill="none" /></g>
          <Board x={960} y={960} w={680} h={110} c="#0A1E2A" o={on(f, q.neural, 8)}><text x={0} y={36} textAnchor="middle" style={BB(80)} fill={C.gold}>NEURAL NETWORK</text></Board>
        </g>
      })()}
      {shot === 'slow' && (() => {
        // # the big problem: a beige office PC chugs, a progress bar crawls, a snail races past it, an hourglass, years tick by
        const prog = span(f, q.turning, q.s45) * 0.06
        return <g>
          <rect width={W} height={H} fill="#E8E4D8" />
          {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M0 ${k * 90} H${W}`} stroke="#DCD8CA" strokeWidth={4} />)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#9A9080" />
          <rect x={360} y={760} width={1200} height={36} rx={8} fill={C.wood} stroke={INK} strokeWidth={5} />
          <g transform="translate(960 760)"><rect x={-260} y={-420} width={520} height={360} rx={20} fill="#E8DCC0" stroke={INK} strokeWidth={6} /><rect x={-220} y={-380} width={440} height={260} fill="#1E2A3A" />
            <text y={-300} textAnchor="middle" style={BB(36)} fill="#9AF0E0">TURNING MILLIONS OF KNOBS…</text>
            <rect x={-180} y={-240} width={360} height={36} fill="none" stroke="#9AF0E0" strokeWidth={4} /><rect x={-176} y={-236} width={352 * Math.max(0.02, prog)} height={28} fill={C.green} />
            <rect x={-100} y={-60} width={200} height={60} fill="#D8CCB0" stroke={INK} strokeWidth={5} /><text y={-22} textAnchor="middle" style={BB(26)} fill={INK}>ORDINARY CHIP</text></g>
          <g transform={`translate(${lerp(1300, 1700, span(f, q.slow, q.s45))} 730)`} opacity={on(f, q.slow, 8)}><path d="M-60 20 Q-60 -40 0 -40 Q50 -40 50 10 L80 20 Z" fill="#C88A4A" stroke={INK} strokeWidth={4} /><circle cx={0} cy={-6} r={24} fill="none" stroke={INK} strokeWidth={4} /><path d="M60 0 l20 -30 M70 4 l26 -20" stroke={INK} strokeWidth={4} /></g>
          <Calendar x={300} y={300} top="WAITING" big={`${Math.round(lerp(1, 10, span(f, q.years, q.s45)))} YRS`} c={C.coral} s={0.8} />
          <g transform="translate(960 160)" opacity={on(f, q.problem, 8)}><rect x={-220} y={-50} width={440} height={100} rx={14} fill={C.red} stroke={INK} strokeWidth={5} /><text y={22} textAnchor="middle" style={BB(64)} fill="#FFFFFF">FAR TOO SLOW</text></g>
          <Cast who="coder" pose={act(f, [[q.s43, 'typeSit', 'neutral'], [q.problem, 'facepalm', 'worried'], [q.slow, 'slump', 'worried']])} at={P(1560, FL + 80, 0.8)} f={f} flip seed={2} />
        </g>
      })()}
      {shot === 'gamer' && (() => {
        // # the fix: a gamer's bedroom — neon, a racing game on screen; the graphics card lit up painting millions of dots at once,
        //   thousands of tiny sums lanes running in parallel
        const par = on(f, q.great, 10)
        return <g>
          <rect width={W} height={H} fill="#24183A" />
          {[0, 1, 2].map((k) => <rect key={k} x={0} y={120 + k * 300} width={W} height={4} fill={['#FF6AD5', '#6AE8FF', '#FFD25A'][k]} opacity={0.4} />)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#3A2A50" />
          <g transform="translate(700 540)"><rect x={-420} y={-280} width={840} height={480} rx={20} fill="#0A0A14" stroke={INK} strokeWidth={8} />
            {/* pixel dots lighting all at once */}
            {Array.from({ length: 24 * 13 }, (_, k) => { const cx = -390 + (k % 24) * 34; const cy = -250 + Math.floor(k / 24) * 34; const lit = on(f, q.once - 4, 4); return <rect key={k} x={cx} y={cy} width={30} height={30} fill={Math.floor(k / 24) < 6 ? (k % 7 ? '#6AC8FF' : '#FFFFFF') : (k % 5 ? '#5AC86A' : '#E8D84A')} opacity={f < q.colour ? 0.15 : f < q.once - 4 ? 0.15 + 0.85 * (k / 312 < span(f, q.colour, q.once - 4) ? 1 : 0) : lit} /> })}
            <path d={`M-60 160 L-20 60 L20 60 L60 160 Z`} fill={C.red} stroke={INK} strokeWidth={4} opacity={on(f, q.once, 6)} /></g>
          <Gpu x={1500} y={480} s={1.25} f={f} glow={on(f, q.graphics, 10)} />
          <text x={1500} y={340} textAnchor="middle" style={BB(46)} fill="#7AF0C8" opacity={on(f, q.graphics, 8)}>GRAPHICS CARD</text>
          {Array.from({ length: 12 }, (_, k) => <g key={k} transform={`translate(${1260 + (k % 4) * 160} ${640 + Math.floor(k / 4) * 70})`} opacity={par}><rect x={-60} y={-24} width={120} height={48} rx={8} fill="#2A1E44" stroke="#7AF0C8" strokeWidth={3} /><text y={12} textAnchor="middle" style={BB(28)} fill="#7AF0C8">{(k * 7 + Math.floor(f / 3)) % 9}+{(k * 3 + 2) % 9}</text></g>)}
          <g transform="translate(1500 900)" opacity={on(f, q.needs, 8)}><rect x={-300} y={-40} width={600} height={80} rx={12} fill={C.paper} stroke={INK} strokeWidth={4} /><text y={16} textAnchor="middle" style={BB(42)} fill={INK}>JUST WHAT KNOB-TURNING NEEDS</text></g>
          <Cast who="ubFriendA" pose={act(f, [[q.s45, 'drive', 'smiling'], [q.games, 'fistPump', 'smiling'], [q.s47, 'point', 'smiling']])} at={P(280, FL + 80, 0.82)} f={f} seed={4} />
        </g>
      })()}
      {shot === 'contest' && (() => {
        // # 2012: a contest hall, a leaderboard; ALEXNET runs on just two gaming cards and jumps to 1st; photos of a cat, a car, a
        //   mushroom get labelled; then the race: piles of examples, knobs and chips stacking higher
        const race = f >= q.s49
        return <g>
          <rect width={W} height={H} fill={race ? '#EAF2FA' : '#1E2A44'} />
          {!race && <g>
            <Board x={1300} y={420} w={760} h={560} c="#0A1E2A"><text x={0} y={-220} textAnchor="middle" style={BB(44)} fill="#9AF0E0">PHOTO CONTEST · LEADERBOARD</text>
              {['ALEXNET', 'TEAM B', 'TEAM C', 'TEAM D'].map((t, k) => { const rank = t === 'ALEXNET' ? (f >= q.won ? 0 : 3) : (f >= q.won ? k : k - 1); const y = -120 + rank * 100; return <g key={t} transform={`translate(0 ${y})`}><rect x={-320} y={-40} width={640} height={80} rx={10} fill={t === 'ALEXNET' ? C.gold : '#2A3A5A'} stroke={INK} strokeWidth={3} /><text x={-280} y={16} style={BB(44)} fill={t === 'ALEXNET' ? INK : '#FFFFFF'}>{rank + 1}. {t}</text></g> })}</Board>
            <Gpu x={420} y={420} s={0.9} f={f} glow={on(f, q.gaming, 8)} /><Gpu x={420} y={640} s={0.9} f={f} glow={on(f, q.gaming, 8)} />
            <text x={420} y={260} textAnchor="middle" style={BB(46)} fill="#7AF0C8" opacity={on(f, q.cards, 8)}>JUST 2 GAMING CARDS</text>
            {['CAT', 'CAR', 'MUSHROOM'].map((t, k) => <g key={t} transform={`translate(${200 + k * 230} 900) scale(${pop(f, q.photos + k * 4)})`}><rect x={-90} y={-80} width={180} height={140} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
              {k === 0 && <g><circle r={36} fill="#E8A04A" stroke={INK} strokeWidth={3} /><path d="M-30 -24 L-24 -52 L-8 -32 M30 -24 L24 -52 L8 -32" fill="#E8A04A" stroke={INK} strokeWidth={3} /></g>}
              {k === 1 && <g><rect x={-60} y={-10} width={120} height={36} rx={10} fill={C.blue} stroke={INK} strokeWidth={3} /><circle cx={-32} cy={28} r={12} fill={INK} /><circle cx={32} cy={28} r={12} fill={INK} /></g>}
              {k === 2 && <g><path d="M-50 0 Q0 -70 50 0 Z" fill={C.red} stroke={INK} strokeWidth={3} /><rect x={-12} y={0} width={24} height={36} fill="#FFF0D8" stroke={INK} strokeWidth={3} /></g>}
              <rect x={-70} y={64} width={140} height={34} rx={6} fill={C.green} /><text y={88} textAnchor="middle" style={BB(26)} fill="#FFFFFF">{t} ✓</text></g>)}
            <Calendar x={1760} y={940} top="YEAR" big="2012" c={C.red} s={0.7} />
          </g>}
          {race && <g>
            <rect x={0} y={FL} width={W} height={H - FL} fill="#C8D0DC" />
            {[['MORE EXAMPLES', q.examples, '#FFFFFF'], ['MORE KNOBS', q.knobs49, C.teal], ['MORE CHIPS', q.chips49, '#2A2E3A']].map(([t, at, col], k) => { const n = Math.round(lerp(2, 12, span(f, at as number, (at as number) + 40))); return <g key={t as string} transform={`translate(${420 + k * 540} ${FL})`}>
              {Array.from({ length: n }, (_, j) => <rect key={j} x={-130 + (rr(j + k) - 0.5) * 16} y={-50 - j * 52} width={260} height={46} rx={8} fill={col as string} stroke={INK} strokeWidth={4} />)}
              <text y={70} textAnchor="middle" style={BB(50)} fill={INK}>{t as string}</text></g> })}
            <Board x={960} y={110} w={520} h={80} c={C.navy} o={on(f, q.race, 8)}><text x={0} y={28} textAnchor="middle" style={BB(56)} fill={C.gold}>THE RACE WAS ON</text></Board>
          </g>}
        </g>
      })()}
      {shot === 'nobel' && (() => {
        // # 2024: a Stockholm-blue stage, gold medal, two laureates bowing; PHYSICS
        return <g>
          <rect width={W} height={H} fill="#1A2A5A" />
          {Array.from({ length: 10 }, (_, k) => <path key={k} d={`M${100 + k * 190} 0 L${60 + k * 190} 760 L${140 + k * 190} 760 Z`} fill="#FFFFFF" opacity={0.04} />)}
          {Array.from({ length: 4 }, (_, k) => <circle key={k} cx={300 + k * 440} cy={180} r={120} fill="#FFFFFF" opacity={0.06} />)}
          <rect x={0} y={760} width={W} height={H - 760} fill="#2A3A7A" />
          <rect x={200} y={760} width={1520} height={30} fill={C.gold2} />
          <g transform={`translate(960 360) scale(${pop(f, q.nobel)})`}><circle r={150} fill={C.gold} stroke={INK} strokeWidth={8} /><circle r={120} fill="none" stroke={C.gold2} strokeWidth={6} /><text y={-10} textAnchor="middle" style={BB(56)} fill={INK}>NOBEL</text><text y={50} textAnchor="middle" style={BB(44)} fill={INK} opacity={on(f, q.physics, 6)}>PHYSICS</text></g>
          <Calendar x={1700} y={300} top="YEAR" big="2024" c={C.red} s={0.8} />
          <Cast who="rtRetired" pose={act(f, [[q.s50, 'present', 'smiling'], [q.nobel, 'holdChest', 'smiling'], [q.possible, 'waveA', 'smiling', 'waveB', 12]])} at={P(640, 1060, 0.8)} f={f} seed={6} />
          <Cast who="plDad" pose={act(f, [[q.s50, 'present', 'smiling'], [q.nobel, 'holdChest', 'smiling'], [q.possible, 'waveA', 'smiling', 'waveB', 12]])} at={P(1280, 1060, 0.8)} f={f} flip seed={5} />
          {Array.from({ length: 18 }, (_, k) => <Mini key={k} x={60 + k * 110} y={H - 20} s={2.2} c={MINI_C[k % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} bob={-Math.abs(Math.sin(f / 5 + k)) * 6 * on(f, q.nobel, 10)} />)}
          <Confetti f={f} at={q.nobel} />
        </g>
      })()}
      <WGrade id="ay" tint="#FFC27A" tintO={0.04} vig={0.38} />
      <Flash f={f} at={q.s42 - 4} /><Flash f={f} at={q.s43 - 4} /><Flash f={f} at={q.s45 - 4} /><Flash f={f} at={q.s48 - 4} /><Flash f={f} at={q.s49} /><Flash f={f} at={q.s50 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ aix-words (s51–s66)
const KW = {
  s51: 's51', learns: 's51:learns', spot: 's51:spot', tomato: 's51:tomato',
  s52: 's52', write: 's52:write', birthday: 's52:birthday', grandma: 's52:grandma',
  s53: 's53', surprising: 's53:surprising', chatbot: 's53:chatbot', game: 's53:game', guess: 's53:guess', next: 's53:next', word: 's53:word',
  s54: 's54', sentence: 's54:sentence', loves: 's54:loves', hide: 's54:hide', last: 's54:last',
  s55: 's55', garden: 's55:garden', good: 's55:good', car: 's55:car', bad: 's55:bad',
  s56: 's56', play: 's56:play', enormous: 's56:enormous', text: 's56:text', websites: 's56:websites', books: 's56:books', code: 's56:code',
  s57: 's57', wrong: 's57:wrong', nudges: 's57:nudges', knobs: 's57:knobs', photos: 's57:photos',
  s58: 's58', people58: 's58:people', sound58: 's58:sound', across58: 's58:across', text58: 's58:text', end58: 's58:end', guessing: 's58:guessing', holding: 's58:holding', patterns: 's58:patterns', grammar: 's58:grammar', facts: 's58:facts', tone: 's58:tone', kind: 's58:kind',
  s59: 's59', stage: 's59:stage', pretraining: 's59:pretraining',
  s60: 's60', size: 's60:size', matters: 's60:matters',
  s61: 's61', gpt2: 's61', nineteen: 's61:nineteen', billion: 's61:billion', knobs61: 's61:knobs',
  s62: 's62', gpt3: 's62', later: 's62:later', seventyfive: 's62:seventyfive', times: 's62:times',
  s63: 's63', design: 's63:design', transformer: 's63:transformer', seventeen: 's63:seventeen', google: 's63:google', attention: 's63:attention', need: 's63:need',
  s64: 's64', word64: 's64:word', work64: 's64:work', key: 's64:key', attention64: 's64:attention', look: 's64:look', every: 's64:every', matter: 's64:matter',
  s65: 's65', request: 's65:request', grandma65: 's65:grandma', warm: 's65:warm', tomato65: 's65:tomato', mention: 's65:mention',
  s66: 's66', g: 's66:g', p: 's66:p', t: 's66:t', chatgpt: 's66:chatgpt', generative: 's66:generative', pretrained: 's66:pretrained', transformer66: 's66:transformer',
}
const Words: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KW)
  const shot = cut(f, [[0, 'kitchen'], [q.s56 - 4, 'library'], [q.s58 - 4, 'patterns'], [q.s60 - 4, 'size'], [q.s63 - 4, 'attention']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'kitchen' && (() => {
        // # grandma's kitchen: the radio on the counter, fridge-magnet words spell MY GRANDMA LOVES HER TOMATO ___;
        //   GARDEN slides in green ✓, CAR bounces off red ✗
        const words = ['MY', 'GRANDMA', 'LOVES', 'HER', 'TOMATO']
        return <g>
          <rect width={W} height={H} fill="#FFF4E0" />
          {Array.from({ length: 16 }, (_, k) => <rect key={k} x={(k % 8) * 240} y={Math.floor(k / 8) * 100 + 40} width={230} height={90} fill="#FBE8CC" />)}
          <Window id="ak-w" x={1440} y={100} w={380} h={320} />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C89A6A" />
          <rect x={0} y={720} width={W} height={40} fill={C.wood} stroke={INK} strokeWidth={5} /><rect x={0} y={760} width={W} height={200} fill="#E8C890" />
          {Array.from({ length: 6 }, (_, k) => <Tomato key={k} x={1460 + k * 64} y={700} s={0.55} kind={k === 4 ? 'yellow' : 'red'} />)}
          <KnobRadio x={260} y={720} s={0.5} f={f} rows={3} spin={Math.sin(f / 6) * 0.1} label="AI" />
          {f < q.s53 && <g transform="translate(860 360)" opacity={on(f, q.s51, 8)}><Tomato x={-200} y={0} s={1.6} /><path d="M-60 0 H60" stroke={INK} strokeWidth={8} /><path d="M50 -14 L70 0 L50 14" fill={INK} /><g transform="translate(240 0)"><rect x={-140} y={-110} width={280} height={220} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text y={-50} textAnchor="middle" style={BB(32)} fill={C.red}>HAPPY</text><text y={0} textAnchor="middle" style={BB(32)} fill={C.red}>BIRTHDAY</text><text y={50} textAnchor="middle" style={BB(32)} fill={C.red} opacity={on(f, q.grandma, 6)}>GRANDMA</text></g><text x={0} y={-160} textAnchor="middle" style={BB(56)} fill={INK} opacity={on(f, q.write, 8)}>SPOT A TOMATO… WRITE A CARD?</text></g>}
          {f >= q.s53 && <g>
            <Board x={960} y={120} w={720} h={90} c={C.navy} o={on(f, q.game, 8)}><text x={0} y={30} textAnchor="middle" style={BB(60)} fill={C.gold}>GUESS THE NEXT WORD</text></Board>
            {words.map((w, k) => <Card key={w} x={250 + k * 300} y={380} t={w} s={0.9} fill={['#FFD25A', '#9AE0FF', '#FF9AB0', '#B8F0A0', '#FFB86A'][k]} o={on(f, q.sentence + k * 3, 6)} r={(k % 2 ? 3 : -3)} />)}
            <g transform="translate(1720 380)"><rect x={-110} y={-50} width={220} height={100} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={5} strokeDasharray="16 10" opacity={on(f, q.hide, 8)} /><text y={22} textAnchor="middle" style={BB(70)} fill={C.grey} opacity={on(f, q.hide, 8) * (1 - on(f, q.garden, 6))}>?</text></g>
            <Card x={lerp(1200, 1720, on(f, q.garden, 14))} y={lerp(600, 380, on(f, q.garden, 14))} t="GARDEN" s={0.9} fill="#B8F0A0" o={on(f, q.garden - 4, 6)} />
            <g opacity={on(f, q.good, 6)}><circle cx={1720} cy={260} r={40} fill={C.green} stroke={INK} strokeWidth={4} /><path d="M1700 260 l14 16 l24 -30" stroke="#FFFFFF" strokeWidth={9} fill="none" /></g>
            <Card x={lerp(1300, 1000, on(f, q.car, 12))} y={600 + Math.sin(on(f, q.bad, 12) * Math.PI) * -80} t="CAR" s={0.9} fill="#FFB0A0" o={on(f, q.car - 4, 6)} r={on(f, q.bad, 10) * -20} />
            <g opacity={on(f, q.bad, 6)} transform="translate(1000 520)"><circle r={40} fill={C.red} stroke={INK} strokeWidth={4} /><path d="M-16 -16 L16 16 M16 -16 L-16 16" stroke="#FFFFFF" strokeWidth={9} /></g>
          </g>}
          <Cast who="aiGran" pose={act(f, [[q.s51, 'present', 'smiling'], [q.s53, 'think', 'thinking'], [q.garden, 'clapA', 'smiling', 'clapB', 8], [q.car, 'crossNoA', 'smiling', 'crossNoB', 8]])} at={P(640, FL + 80, 0.76)} f={f} seed={2} />
        </g>
      })()}
      {shot === 'library' && (() => {
        // # an enormous library: shelves of websites (browser pages), books and code sheets pour into the radio's funnel
        return <g>
          <rect width={W} height={H} fill="#2A2238" />
          {Array.from({ length: 5 }, (_, r) => <g key={r}><rect x={0} y={60 + r * 170} width={W} height={18} fill="#6A4A30" />{Array.from({ length: 30 }, (_, k) => { const kind = (k + r) % 3; return <g key={k} transform={`translate(${30 + k * 64} ${60 + r * 170})`} opacity={on(f, [q.websites, q.books, q.code][kind], 8) * 0.7 + 0.3}>{kind === 0 ? <rect x={0} y={-110} width={54} height={110} fill="#D8E8FF" stroke={INK} strokeWidth={2} /> : kind === 1 ? <rect x={0} y={-120 + rr(k) * 20} width={48} height={120 - rr(k) * 20} fill={['#C85A4A', '#4A7AB8', '#E8B84A'][k % 3]} stroke={INK} strokeWidth={2} /> : <rect x={0} y={-100} width={54} height={100} fill="#1E2A1E" stroke="#5AE08A" strokeWidth={2} />}</g> })}</g>)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#3A2E48" />
          {Array.from({ length: 16 }, (_, k) => { const t = ((f - q.play) / 50 + k / 16) % 1; return f > q.play && <g key={k} transform={`translate(${lerp(rr(k) * W, 960, t)} ${lerp(200 + rr(k + 3) * 400, 700, t)}) rotate(${t * 200}) scale(${1 - t * 0.6})`}><rect x={-30} y={-40} width={60} height={80} fill={['#D8E8FF', '#FFFDF0', '#1E2A1E'][k % 3]} stroke={INK} strokeWidth={3} /></g> })}
          <path d="M760 560 L1160 560 L1020 720 L900 720 Z" fill="#9AA4B8" stroke={INK} strokeWidth={5} />
          <KnobRadio x={960} y={FL} s={0.55} f={f} rows={3} spin={Math.sin(f / 3) * 0.3} glow={on(f, q.nudges, 10)} />
          {[['WEBSITES', q.websites], ['BOOKS', q.books], ['CODE', q.code]].map(([t, at], k) => <g key={t as string} transform={`translate(${380 + k * 580} 920) scale(${pop(f, at as number)})`}><rect x={-120} y={-36} width={240} height={72} rx={12} fill={C.paper} stroke={INK} strokeWidth={4} /><text y={16} textAnchor="middle" style={BB(46)} fill={INK}>{t as string}</text></g>)}
          <g transform="translate(1600 640)" opacity={on(f, q.wrong, 8)}><rect x={-200} y={-40} width={400} height={80} rx={12} fill={C.coral} stroke={INK} strokeWidth={4} /><text y={16} textAnchor="middle" style={BB(40)} fill="#FFFFFF">WRONG GUESS → NUDGE</text></g>
        </g>
      })()}
      {shot === 'patterns' && (() => {
        // # inside the knobs: four glowing drawers open — GRAMMAR (sentence tree), FACTS (globe), TONE (dial), KIND (heart) → PRETRAINING stamp
        const items = [['GRAMMAR', q.grammar], ['FACTS', q.facts], ['TONE', q.tone], ['KINDNESS', q.kind]] as [string, number][]
        return <g>
          <rect width={W} height={H} fill="#EEF4FA" />
          {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M0 ${k * 90} H${W}`} stroke="#E0EAF4" strokeWidth={4} />)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C0CCD8" />
          <KnobRadio x={960} y={FL} s={0.9} f={f} rows={4} glow={on(f, q.holding, 10)} label="PATTERNS" />
          {items.map(([t, at], k) => <g key={t} transform={`translate(${260 + k * 466} 260) scale(${pop(f, at)})`}><rect x={-180} y={-130} width={360} height={260} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
            {k === 0 && <g><path d="M0 -70 L-80 0 M0 -70 L80 0 M-80 0 L-120 60 M-80 0 L-40 60 M80 0 L80 60" stroke={C.blue} strokeWidth={6} />{[[0, -70], [-80, 0], [80, 0], [-120, 60], [-40, 60], [80, 60]].map(([x, y], j) => <circle key={j} cx={x} cy={y} r={14} fill={C.sun} stroke={INK} strokeWidth={3} />)}</g>}
            {k === 1 && <g><circle r={70} fill={C.blue} stroke={INK} strokeWidth={4} /><path d="M-40 -30 q20 -20 40 0 q10 30 -20 40 Z M20 20 q30 -10 30 20 q-20 20 -30 0 Z" fill={C.green} /></g>}
            {k === 2 && <g><path d="M-80 30 A80 80 0 0 1 80 30" fill="none" stroke={INK} strokeWidth={8} /><path d={`M0 30 L${Math.cos(f / 20) * 50} -30`} stroke={C.red} strokeWidth={8} /><text x={-90} y={70} style={BB(24)} fill={INK}>FORMAL</text><text x={30} y={70} style={BB(24)} fill={INK}>WARM</text></g>}
            {k === 3 && <path d="M0 60 C-110 -10 -60 -90 0 -40 C60 -90 110 -10 0 60 Z" fill="#FF7A9A" stroke={INK} strokeWidth={5} transform={`scale(${1 + Math.sin(f / 6) * 0.06})`} />}
            <text y={170} textAnchor="middle" style={BB(48)} fill={INK}>{t}</text></g>)}
          <g transform={`translate(1560 560) rotate(-10) scale(${pop(f, q.pretraining)})`}><rect x={-260} y={-60} width={520} height={120} rx={14} fill="none" stroke={C.red} strokeWidth={10} /><text y={24} textAnchor="middle" style={BB(72)} fill={C.red}>PRETRAINING</text></g>
          <g transform="translate(360 600)" opacity={on(f, q.stage, 8)}><rect x={-150} y={-40} width={300} height={80} rx={12} fill={C.teal} stroke={INK} strokeWidth={4} /><text y={16} textAnchor="middle" style={BB(44)} fill="#FFFFFF">STAGE 1</text></g>
        </g>
      })()}
      {shot === 'size' && (() => {
        // # size matters: GPT-2 (2019) a small radio, 1.5B knobs; a year later GPT-3 a giant radio dwarfing it, 175B, 100× more
        const big = on(f, q.gpt3, 24)
        return <g>
          <Grad id="az-sky" top="#86CCFF" bottom="#FFF4E0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B090" />
          <KnobRadio x={360} y={FL} s={0.45} f={f} rows={3} label="GPT-2" />
          <g transform="translate(360 300)" opacity={on(f, q.billion, 8)}><rect x={-170} y={-60} width={340} height={120} rx={14} fill="#0A1E2A" stroke={INK} strokeWidth={4} /><text y={-10} textAnchor="middle" style={BB(32)} fill="#9AF0E0">2019 · KNOBS</text><text y={44} textAnchor="middle" style={BB(56)} fill={C.gold}>~1.5B</text></g>
          {big > 0 && <KnobRadio x={1240} y={FL} s={lerp(0.45, 1.75, big)} f={f} rows={6} seed={4} label="GPT-3" />}
          <g transform="translate(1240 150)" opacity={on(f, q.seventyfive, 8)}><rect x={-200} y={-70} width={400} height={140} rx={14} fill="#0A1E2A" stroke={INK} strokeWidth={4} /><text y={-14} textAnchor="middle" style={BB(32)} fill="#9AF0E0">2020 · KNOBS</text><text y={50} textAnchor="middle" style={BB(70)} fill={C.gold}>175B</text></g>
          <g transform={`translate(760 520) scale(${pop(f, q.times)})`}><rect x={-140} y={-56} width={280} height={112} rx={20} fill={C.red} stroke={INK} strokeWidth={5} /><text y={24} textAnchor="middle" style={BB(70)} fill="#FFFFFF">100×+</text></g>
          <Board x={360} y={110} w={420} h={80} c={C.navy} o={on(f, q.size, 8)}><text x={0} y={28} textAnchor="middle" style={BB(56)} fill={C.gold}>SIZE MATTERS</text></Board>
          <Cast who="bbPacker" pose={act(f, [[q.s60, 'point', 'smiling'], [q.gpt3, 'shock', 'shocked'], [q.times, 'lookFar', 'shocked']])} at={P(640, 1060, 0.66)} f={f} seed={3} />
        </g>
      })()}
      {shot === 'attention' && (() => {
        // # 2017, a Google paper ATTENTION IS ALL YOU NEED; then the request's words in a row with glowing attention arcs:
        //   GRANDMA lights WARM, TOMATO GARDEN lights MENTION; finally G·P·T blocks spell GENERATIVE PRETRAINED TRANSFORMER
        const req = ['WRITE', 'A', 'BIRTHDAY', 'NOTE', 'FOR', 'GRANDMA', 'TOMATO', 'GARDEN']
        const gpt = f >= q.s66
        const paper = f < q.s64
        return <g>
          <rect width={W} height={H} fill="#14203A" />
          {Array.from({ length: 50 }, (_, k) => <circle key={k} cx={rr(k) * W} cy={rr(k + 4) * H} r={2} fill="#9AF0E0" opacity={0.4} />)}
          {paper && <g>
            <g transform={`translate(760 540) rotate(-3) scale(${pop(f, q.seventeen)})`}><rect x={-320} y={-380} width={640} height={760} fill="#FFFDF0" stroke={INK} strokeWidth={6} /><text y={-300} textAnchor="middle" style={BB(54)} fill={INK} opacity={on(f, q.attention, 8)}>ATTENTION IS</text><text y={-240} textAnchor="middle" style={BB(54)} fill={INK} opacity={on(f, q.need, 8)}>ALL YOU NEED</text>{Array.from({ length: 12 }, (_, k) => <path key={k} d={`M-260 ${-160 + k * 40} H${260 - (k % 3) * 60}`} stroke={C.grey} strokeWidth={6} />)}<text y={330} textAnchor="middle" style={BB(30)} fill={C.blue} opacity={on(f, q.google, 6)}>RESEARCHERS AT GOOGLE</text></g>
            <Calendar x={1360} y={300} top="YEAR" big="2017" c={C.red} s={0.9} />
            <g transform={`translate(1460 700) scale(${pop(f, q.transformer)})`}><rect x={-230} y={-60} width={460} height={120} rx={16} fill={C.teal} stroke={INK} strokeWidth={5} /><text y={24} textAnchor="middle" style={BB(64)} fill="#FFFFFF">TRANSFORMER</text></g>
          </g>}
          {!paper && !gpt && <g>
            {req.map((w, k) => <Card key={w} x={150 + k * 232} y={620} t={w} s={0.62} fill={k === 5 || k > 5 ? C.sun : '#FFFFFF'} o={on(f, q.s64 + k * 2, 6)} />)}
            {/* attention arcs every word → every word, then two strong ones */}
            {f < q.s65 && req.map((_, a) => req.map((__, b) => a < b && <path key={`${a}-${b}`} d={`M${150 + a * 232} 580 Q${150 + (a + b) * 116} ${580 - (b - a) * 60} ${150 + b * 232} 580`} stroke="#9AF0E0" strokeWidth={2} fill="none" opacity={0.5 * on(f, q.look, 10)} />))}
            {f >= q.s65 && <g>
              <path d={`M${150 + 5 * 232} 580 Q${150 + 5 * 232 - 120} 300 ${560} 300`} stroke={C.sun} strokeWidth={8} fill="none" opacity={on(f, q.grandma65, 8)} />
              <g transform={`translate(520 260) scale(${pop(f, q.warm)})`}><rect x={-150} y={-50} width={300} height={100} rx={16} fill="#FF9A7A" stroke={INK} strokeWidth={5} /><text y={22} textAnchor="middle" style={BB(60)} fill={INK}>WARM</text></g>
              <path d={`M${150 + 6.5 * 232} 580 Q${150 + 6.5 * 232} 340 ${1500} 300`} stroke={C.green} strokeWidth={8} fill="none" opacity={on(f, q.tomato65, 8)} />
              <g transform={`translate(1500 260) scale(${pop(f, q.mention)})`}><rect x={-200} y={-50} width={400} height={100} rx={16} fill="#B8F0A0" stroke={INK} strokeWidth={5} /><text y={22} textAnchor="middle" style={BB(56)} fill={INK}>MENTION IT</text></g>
            </g>}
            <Board x={960} y={110} w={520} h={80} c="#0A1E2A" o={on(f, q.key, 8)}><text x={0} y={28} textAnchor="middle" style={BB(56)} fill={C.gold}>ATTENTION</text></Board>
          </g>}
          {gpt && <g>
            {[['G', 'GENERATIVE', q.g, q.generative], ['P', 'PRETRAINED', q.p, q.pretrained], ['T', 'TRANSFORMER', q.t, q.transformer66]].map(([L, word, at, at2], k) => <g key={L as string} transform={`translate(${460 + k * 500} 480)`}>
              <g transform={`scale(${pop(f, at as number)})`}><rect x={-120} y={-140} width={240} height={280} rx={24} fill={[C.sun, C.mint, C.coral][k]} stroke={INK} strokeWidth={8} /><text y={70} textAnchor="middle" style={BB(220)} fill={INK}>{L as string}</text></g>
              <text y={230} textAnchor="middle" style={BB(56)} fill="#FFFFFF" opacity={on(f, at2 as number, 8)}>{word as string}</text></g>)}
            <text x={960} y={140} textAnchor="middle" style={BB(70)} fill="#9AF0E0" opacity={on(f, q.chatgpt, 8)}>CHAT·GPT</text>
          </g>}
        </g>
      })()}
      <WGrade id="aw" tint="#FFC27A" tintO={0.05} vig={0.36} />
      <Flash f={f} at={q.s53} /><Flash f={f} at={q.s56 - 4} /><Flash f={f} at={q.s58 - 4} /><Flash f={f} at={q.s60 - 4} /><Flash f={f} at={q.s63 - 4} /><Flash f={f} at={q.s64} /><Flash f={f} at={q.s66} />
    </g>
  )
}

// ------------------------------------------------------------ aix-chat (s67–s76)
const KC = {
  s67: 's67', model: 's67:model', guesses: 's67:guesses', helpful: 's67:helpful', assistant: 's67:assistant',
  s68: 's68', ask: 's68:ask', question: 's68:question', carry: 's68:carry', questions: 's68:questions', internet: 's68:internet',
  s69: 's69', second: 's69:second', stage: 's69:stage',
  s70: 's70', people: 's70:people', rate: 's70:rate', answers: 's70:answers', trained: 's70:trained', prefer: 's70:prefer',
  s71: 's71', reinforcement: 's71:reinforcement', human: 's71:human', feedback: 's71:feedback', chatgpt: 's71:chatgpt', helpful71: 's71:helpful',
  s72: 's72', back: 's72:back', grandma: 's72:grandma',
  s73: 's73', hit: 's73:hit', send: 's73:send', chopped: 's73:chopped', tokens: 's73:tokens', chunks: 's73:chunks', pieces: 's73:pieces',
  s74: 's74', works: 's74:works', likely: 's74:likely', picks: 's74:picks', adds: 's74:adds', again: 's74:again',
  s75: 's75', happy: 's75:happy', birthday: 's75:birthday', grandma75: 's75:grandma', token: 's75:token', time: 's75:time',
  s76: 's76', answer: 's76:answer', appears: 's76:appears', word: 's76:word',
}
const Chat: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KC)
  const shot = cut(f, [[0, 'parrot'], [q.s69 - 4, 'rate'], [q.s72 - 4, 'tokens'], [q.s75 - 4, 'typing']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'parrot' && (() => {
        // # a raw model at a help desk: you ask a question, it just carries on with MORE questions — bubbles pile up
        const qs = ['WHAT IS THE CAPITAL OF FRANCE?', 'WHAT IS THE CAPITAL OF SPAIN?', 'WHAT IS THE CAPITAL OF ITALY?', 'WHAT IS THE CAPITAL OF…?']
        return <g>
          <rect width={W} height={H} fill="#F4EEFA" />
          {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M${k * 170} 0 V${H}`} stroke="#ECE4F6" strokeWidth={40} />)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8A8C8" />
          <rect x={760} y={720} width={760} height={240} fill="#8A6AB8" stroke={INK} strokeWidth={6} /><text x={1140} y={860} textAnchor="middle" style={BB(46)} fill="#FFFFFF">HELP DESK</text>
          <KnobRadio x={1140} y={720} s={0.5} f={f} rows={3} label="RAW MODEL" />
          {qs.map((t, k) => <g key={k} transform={`translate(${k === 0 ? 480 : 1340} ${k === 0 ? 380 : 120 + k * 120}) scale(${pop(f, k === 0 ? q.question : q.carry + (k - 1) * 10)})`}><rect x={-300} y={-44} width={600} height={88} rx={20} fill={k === 0 ? '#D8F0FF' : '#FFF0D8'} stroke={INK} strokeWidth={4} /><text y={14} textAnchor="middle" style={BB(32)} fill={INK}>{t}</text></g>)}
          <g transform="translate(1340 640)" opacity={on(f, q.internet, 8)}><rect x={-260} y={-36} width={520} height={72} rx={12} fill={C.paper} stroke={INK} strokeWidth={4} /><text y={14} textAnchor="middle" style={BB(34)} fill={INK}>THAT'S WHAT INTERNET TEXT DOES</text></g>
          <g transform="translate(480 200)" opacity={on(f, q.helpful, 8)}><rect x={-240} y={-40} width={480} height={80} rx={12} fill={C.red} stroke={INK} strokeWidth={4} /><text y={16} textAnchor="middle" style={BB(42)} fill="#FFFFFF">NOT AN ASSISTANT YET</text></g>
          <Cast who="hero" pose={act(f, [[q.s67, 'idle', 'neutral'], [q.ask, 'talk', 'smiling'], [q.carry, 'scratchHead', 'thinking'], [q.questions, 'facepalm', 'worried']])} at={P(420, FL + 80, 0.84)} f={f} />
        </g>
      })()}
      {shot === 'rate' && (() => {
        // # stage 2: a row of raters at desks hold up thumbs up/down at two answer cards; the model's knobs nudge toward the liked one
        return <g>
          <rect width={W} height={H} fill="#EAF6EE" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B0C8B8" />
          <g transform="translate(360 150)" opacity={on(f, q.second, 8)}><rect x={-180} y={-50} width={360} height={100} rx={14} fill={C.teal} stroke={INK} strokeWidth={5} /><text y={22} textAnchor="middle" style={BB(60)} fill="#FFFFFF">STAGE 2</text></g>
          {[['A: PARIS. HAPPY TO HELP!', true], ['B: WHAT IS THE CAPITAL OF SPAIN?', false]].map(([t, good], k) => <g key={k} transform={`translate(${1100} ${180 + k * 170}) scale(${pop(f, q.answers + k * 6)})`}><rect x={-380} y={-56} width={760} height={112} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text y={14} textAnchor="middle" style={BB(38)} fill={INK}>{t as string}</text>
            <g transform="translate(330 0)" opacity={on(f, q.rate, 8)}><circle r={40} fill={good ? C.green : C.red} stroke={INK} strokeWidth={4} /><path d={good ? 'M-14 10 V-6 L0 -24 Q8 -24 6 -10 H18 Q24 -8 20 6 L14 18 H-14 Z' : 'M-14 -10 V6 L0 24 Q8 24 6 10 H18 Q24 8 20 -6 L14 -18 H-14 Z'} fill="#FFFFFF" /></g></g>)}
          {[0, 1, 2, 3].map((k) => <g key={k}><rect x={240 + k * 400} y={760} width={300} height={30} fill={C.wood} stroke={INK} strokeWidth={4} />
            <Cast who={['lawyer', 'ikWorker', 'bbSara', 'ubFriendA'][k]} pose={act(f, [[q.s70, 'sit', 'neutral'], [q.rate + k * 3, k % 2 ? 'thumbsUp' : 'holdUp', 'smiling'], [q.feedback, 'clapA', 'smiling', 'clapB', 8]])} at={P(390 + k * 400, FL + 60, 0.66)} f={f} flip={k > 1} seed={k + 3} /></g>)}
          <g transform="translate(960 600)" opacity={on(f, q.reinforcement, 8)}><rect x={-520} y={-50} width={1040} height={100} rx={16} fill="#0A1E2A" stroke={INK} strokeWidth={5} /><text y={20} textAnchor="middle" style={BB(46)} fill={C.gold}>REINFORCEMENT LEARNING FROM HUMAN FEEDBACK</text></g>
          {f > q.chatgpt && Array.from({ length: 6 }, (_, k) => <Sparkle key={k} x={300 + k * 260} y={480 + Math.sin(k) * 40} s={1 + 0.3 * Math.sin((f + k * 7) / 5)} o={on(f, q.chatgpt + k * 3, 6)} />)}
        </g>
      })()}
      {shot === 'tokens' && (() => {
        // # back to grandma: SEND — your request drops into a chopper and comes out as colourful token blocks (whole words and
        //   word-pieces) on a conveyor into the radio; the radio shows a few candidates with bars, picks the tallest, adds it, loops
        const toks = ['WRITE', ' A', ' BIRTH', 'DAY', ' NOTE', ' FOR', ' GRAND', 'MA']
        const cand = [['HAPPY', 0.62], ['DEAR', 0.21], ['HI', 0.1]] as [string, number][]
        return <g>
          <rect width={W} height={H} fill="#16283A" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#1E3448" />
          {/* send button and chopper */}
          <g transform={`translate(260 300) scale(${1 - 0.12 * Math.max(0, 1 - Math.abs(f - q.send) / 4)})`}><rect x={-130} y={-50} width={260} height={100} rx={50} fill={C.teal} stroke={INK} strokeWidth={6} /><text y={20} textAnchor="middle" style={BB(56)} fill="#FFFFFF">SEND ➤</text></g>
          <g transform="translate(260 560)"><path d="M-120 -100 H120 L80 40 H-80 Z" fill="#9AA4B8" stroke={INK} strokeWidth={5} />{[-40, 0, 40].map((x) => <path key={x} d={`M${x} -60 L${x + 20 * Math.sin(f / 2)} 20`} stroke={C.red} strokeWidth={6} />)}<text y={-120} textAnchor="middle" style={BB(34)} fill="#9AF0E0" opacity={on(f, q.chopped, 8)}>CHOPPED</text></g>
          <rect x={340} y={680} width={1100} height={30} fill="#5A6A88" stroke={INK} strokeWidth={4} />
          {toks.map((t, k) => { const w = t.trim().length * 24 + 24; const x = lerp(300, 420 + k * 125, span(f, q.chopped + k * 4, q.chopped + 60 + k * 4)); return <g key={k} opacity={on(f, q.chopped + k * 4, 6)}><rect x={x - w / 2} y={600} width={w} height={70} rx={10} fill={MINI_C[k % 8]} stroke={INK} strokeWidth={4} /><text x={x} y={648} textAnchor="middle" style={BB(34)} fill="#FFFFFF">{t.trim()}</text></g> })}
          <g transform="translate(960 160)" opacity={on(f, q.tokens, 8)}><rect x={-360} y={-50} width={720} height={100} rx={14} fill="#0A1E2A" stroke={INK} strokeWidth={4} /><text y={20} textAnchor="middle" style={BB(50)} fill={C.gold}>TOKENS = WORDS OR WORD PIECES</text></g>
          <KnobRadio x={1600} y={FL} s={0.6} f={f} rows={3} spin={Math.sin(f / 4) * 0.2} glow={on(f, q.works, 8)} />
          {/* candidate bars */}
          <g transform="translate(1600 380)" opacity={on(f, q.likely, 8)}>{cand.map(([t, p], k) => <g key={t} transform={`translate(${-160 + k * 160} 0)`}><rect x={-50} y={-p * 300} width={100} height={p * 300} fill={k === 0 && f >= q.picks ? C.green : '#6A7A98'} stroke={INK} strokeWidth={4} /><text y={44} textAnchor="middle" style={BB(32)} fill="#FFFFFF">{t}</text></g>)}</g>
          {f >= q.adds && <Card x={lerp(1600, 1300, on(f, q.adds, 14))} y={lerp(420, 640, on(f, q.adds, 14))} t="HAPPY" s={0.7} fill={C.sun} />}
          <g transform="translate(1600 560)" opacity={on(f, q.again, 8)}><path d="M-60 0 A60 60 0 1 1 0 60" stroke={C.sun} strokeWidth={8} fill="none" transform={`rotate(${f * 6})`} /><text y={110} textAnchor="middle" style={BB(36)} fill={C.sun}>AGAIN</text></g>
          <Cast who="aiGran" pose={act(f, [[q.s72, 'waveA', 'smiling', 'waveB', 12], [q.hit, 'phone', 'smiling']])} at={P(230, FL + 80, 0.6)} f={f} seed={2} />
        </g>
      })()}
      {shot === 'typing' && (() => {
        // # the reply appears one token at a time on grandma's tablet in her garden; she reads along, beaming
        const toks = ['HAPPY', 'BIRTH', 'DAY', 'GRAND', 'MA', '!', 'MAY', 'YOUR', 'TOMATOES']
        const n = Math.ceil(lerp(0, toks.length, span(f, q.happy, q.s76 + 30)))
        return <g>
          <Grad id="at-sky" top="#86CCFF" bottom="#F4FFE8" />
          <path d={`M0 640 Q960 600 ${W} 640 V${H} H0 Z`} fill="#8ED27A" />
          <Garden x={1400} y={760} s={0.8} f={f} n={4} />
          <g transform="translate(700 470)"><rect x={-480} y={-260} width={960} height={460} rx={36} fill="#2A2E3A" stroke={INK} strokeWidth={8} /><rect x={-440} y={-220} width={880} height={380} rx={20} fill="#FFFFFF" />
            {toks.slice(0, n).map((t, k) => <g key={k}><rect x={-410 + (k % 5) * 172} y={-180 + Math.floor(k / 5) * 110} width={160} height={84} rx={12} fill={MINI_C[k % 8]} opacity={0.25} /><text x={-330 + (k % 5) * 172} y={-124 + Math.floor(k / 5) * 110} textAnchor="middle" style={BB(50)} fill={INK}>{t}</text></g>)}
            {n < toks.length && Math.floor(f / 8) % 2 === 0 && <rect x={-410 + (n % 5) * 172} y={-180 + Math.floor(n / 5) * 110} width={10} height={84} fill={C.teal} />}</g>
          <g transform="translate(700 800)" opacity={on(f, q.token, 8)}><rect x={-300} y={-40} width={600} height={80} rx={12} fill={C.paper} stroke={INK} strokeWidth={4} /><text y={16} textAnchor="middle" style={BB(44)} fill={INK}>ONE TOKEN AT A TIME</text></g>
          <Cast who="aiGran" pose={act(f, [[q.s75, 'read', 'smiling'], [q.appears, 'holdChest', 'smiling']])} at={P(1500, 1060, 0.84)} f={f} flip seed={2} />
        </g>
      })()}
      <WGrade id="ac" tint="#FFC27A" tintO={0.05} vig={0.36} />
      <Flash f={f} at={q.s69 - 4} /><Flash f={f} at={q.s72 - 4} /><Flash f={f} at={q.s75 - 4} />
    </g>
  )
}

export const AIX_B = [
  makePiece('aix-layers', 'Alive redraw, s41–s50: 1986 on a library desk a paper LEARNING BY BACK-PROPAGATING ERRORS with RUMELHART, HINTON, WILLIAMS and a tiny layered diagram; glowing layers of connected units firing left-to-right beside a pink brain sketch, NEURAL NETWORK; a beige office PC crawling at a progress bar while a snail passes, FAR TOO SLOW; a neon gamer room where a graphics card lights every screen dot at once with parallel sums, JUST WHAT KNOB-TURNING NEEDS; 2012 ALEXNET on JUST 2 GAMING CARDS jumping to 1st on a photo-contest leaderboard (cat, car, mushroom ✓); stacks of MORE EXAMPLES / MORE KNOBS / MORE CHIPS, THE RACE WAS ON; 2024 a Nobel stage, gold PHYSICS medal and two laureates under confetti', {
    mood: 'light', Component: Layers, beats: Object.values(KY), sfx: [['s48:won', 'pop', 0.05], ['s50:nobel', 'pop', 0.06]] }),
  makePiece('aix-words', 'Alive redraw, s51–s66: grandma\'s kitchen with tomatoes on the counter: fridge-magnet words MY GRANDMA LOVES HER TOMATO ___ (GUESS THE NEXT WORD), GARDEN slides in with a green tick, CAR bounces off with a red cross; an enormous library where websites, books and code sheets swirl into the radio\'s funnel; four drawers of patterns GRAMMAR (tree), FACTS (globe), TONE (dial), KINDNESS (heart) and a red PRETRAINING stamp; SIZE MATTERS: a small GPT-2 radio ~1.5B knobs beside a giant GPT-3 radio 175B, 100×+; a 2017 Google paper ATTENTION IS ALL YOU NEED → TRANSFORMER; the request\'s words joined by attention arcs, GRANDMA → WARM, TOMATO GARDEN → MENTION IT; giant G · P · T blocks spelling GENERATIVE PRETRAINED TRANSFORMER', {
    mood: 'light', Component: Words, beats: Object.values(KW), sfx: [['s55:garden', 'pop', 0.05], ['s62:later', 'pop', 0.05]] }),
  makePiece('aix-chat', 'Alive redraw, s67–s76: a RAW MODEL radio at a help desk answers your question with more and more questions (NOT AN ASSISTANT YET); STAGE 2, four raters give thumbs up to "PARIS. HAPPY TO HELP!" and down to a question, REINFORCEMENT LEARNING FROM HUMAN FEEDBACK; back to grandma: a SEND button, the request chopped into coloured token blocks riding a conveyor (TOKENS = WORDS OR WORD PIECES), the radio\'s candidate bars HAPPY / DEAR / HI, it picks HAPPY, adds it and loops AGAIN; grandma in her garden reading a tablet as HAPPY · BIRTH · DAY · GRAND · MA appear ONE TOKEN AT A TIME', {
    mood: 'light', Component: Chat, beats: Object.values(KC), sfx: [['s73:send', 'pop', 0.05], ['s74:picks', 'tick', 0.05]] }),
]
