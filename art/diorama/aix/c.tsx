// ============================================================
// AIX part c — s77–s112.
// aix-flaw (s77–s94 is split): aix-flaw (s77–s82): a smooth-talking radio in a bow tie on a stage spouting confident
//   cards while the locked TRUTH library behind it stays shut; a sentence with a gap filled by made-up bricks;
//   HALLUCINATION on a neon sign; grandma's garden with an invented ghost "BLUE MOON TOMATO" (harmless); then a
//   doctor's room / courtroom split, CHECK ANYTHING IMPORTANT with a magnifying glass.
// aix-uses (s83–s94): Nov 30 2022 launch calendar; a users counter racing to 100M a month in two months; a globe crowd
//   of 900M a week by early 2026; four desks WRITE / TRANSLATE / SUM UP / CODE; a body → a protein ribbon folding;
//   a lab with test tubes and a calendar flipping months and years; ALPHAFOLD predicts shapes; a wall of 200M protein
//   tiles; 2024 Nobel CHEMISTRY; a split: birthday card ↔ the machinery of life.
// aix-cost (s95–s112): every token = sums with billions of knobs, a cost meter ticking; a data centre interior
//   (thousands of chips, cooling pipes, power), training for weeks/months; three company stacks of cash with
//   ranges → middles added to ~$560B; NOT EVERY DOLLAR IS AI; ÷365 = $1.5B a day, Microsoft extra; power lines,
//   ~945 TWh by 2030 vs the whole of Japan today.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, P, pop, on, rr, WGrade, Grad, Flash, Coin, Bill, Sparkle, Confetti,
  Calendar, Board, Lamp, Window, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, clamp01,
} from '../bbw/kit'
import { Tomato, KnobRadio, ChatBox, Garden } from './a'
import { Gpu } from './b'

const q_ = (c: (k: string) => number, K: Record<string, string>) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<string, number>
const Tag: React.FC<{ x: number; y: number; t: string; s?: number; fill?: string; ink?: string; o?: number; r?: number }> = ({ x, y, t, s = 1, fill = C.paper, ink = INK, o = 1, r = 0 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}><rect x={-(t.length * 14 + 30)} y={-40} width={t.length * 28 + 60} height={80} rx={14} fill={fill} stroke={INK} strokeWidth={5} /><text y={16} textAnchor="middle" style={BB(46)} fill={ink}>{t}</text></g>
)
// # a protein ribbon: a wiggly coloured band that folds as `fold` goes 0→1
const Protein: React.FC<{ x: number; y: number; s?: number; fold: number; hue?: number; f: number }> = ({ x, y, s = 1, fold, hue = 0, f }) => {
  const pts = Array.from({ length: 28 }, (_, k) => { const t = k / 27; const sx = lerp(-300, 300, t); const sy = Math.sin(t * 18) * 20; const a = t * Math.PI * 5 + hue; const fx = Math.cos(a) * (60 + 60 * Math.sin(t * 7)); const fy = Math.sin(a) * (60 + 50 * Math.cos(t * 5)); return [lerp(sx, fx, fold), lerp(sy, fy, fold)] })
  const d = pts.map(([px, py], k) => `${k ? 'L' : 'M'}${px.toFixed(1)} ${py.toFixed(1)}`).join(' ')
  return <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(f / 40) * 6})`}><path d={d} stroke={INK} strokeWidth={26} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={d} stroke={['#FF6A8A', '#6AC8FF', '#FFD25A', '#8AE07A'][Math.abs(Math.round(hue)) % 4]} strokeWidth={16} fill="none" strokeLinejoin="round" strokeLinecap="round" /></g>
}

// ------------------------------------------------------------ aix-flaw (s77–s82)
const KF = {
  s77: 's77', explains: 's77:explains', famous: 's77:famous', flaw: 's77:flaw',
  s78: 's78', built: 's78:built', produce: 's78:produce', sounds: 's78:sounds', right: 's78:right', not: 's78:not', look: 's78:look', true: 's78:true',
  s79: 's79', know: 's79:know', something: 's79:something', fill: 's79:fill', gap: 's79:gap', sound: 's79:sound', made: 's79:made',
  s80: 's80', people: 's80:people', call: 's80:call', hallucination: 's80:hallucination',
  s81: 's81', invents: 's81:invents', tomato: 's81:tomato', grandma: 's81:grandma', never: 's81:never', grew: 's81:grew', harmless: 's81:harmless',
  s82: 's82', medical: 's82:medical', legal: 's82:legal', isn: "s82:isn't", check: 's82:check', important: 's82:important',
}
const Flaw: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KF)
  const shot = cut(f, [[0, 'stage'], [q.s79 - 4, 'gap'], [q.s80 - 4, 'garden'], [q.s82 - 4, 'serious']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'stage' && (() => {
        // # a theatre stage: the radio in a bow tie under a spotlight, confident speech cards flying out (SOUNDS RIGHT ✓);
        //   behind it a padlocked library door marked TRUE FACTS it never opens
        return <g>
          <rect width={W} height={H} fill="#3A1E2E" />
          {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${k * 240} 0 Q${k * 240 + 120} 60 ${k * 240 + 240} 0 V480 Q${k * 240 + 120} 420 ${k * 240} 480 Z`} fill="#8A1E3A" opacity={0.0} />)}
          <rect x={0} y={0} width={220} height={H} fill="#A82A44" /><rect x={W - 220} y={0} width={220} height={H} fill="#A82A44" />
          {[60, 140].map((x) => <path key={x} d={`M${x} 0 V${H}`} stroke="#7A1A30" strokeWidth={14} />)}{[W - 60, W - 140].map((x) => <path key={x} d={`M${x} 0 V${H}`} stroke="#7A1A30" strokeWidth={14} />)}
          <rect x={0} y={FL - 40} width={W} height={H - FL + 40} fill="#6A4A30" />
          <path d="M760 0 L560 920 H1160 L960 0 Z" fill="#FFF4C8" opacity={0.18} />
          {/* locked truth door */}
          <g transform="translate(1440 920)"><rect x={-170} y={-520} width={340} height={520} fill="#5A3A28" stroke={INK} strokeWidth={6} /><text y={-450} textAnchor="middle" style={BB(40)} fill={C.gold}>TRUE FACTS</text>{Array.from({ length: 4 }, (_, r) => <rect key={r} x={-140} y={-400 + r * 90} width={280} height={14} fill="#3A2418" />)}
            <g transform="translate(0 -230)" opacity={on(f, q.look, 8)}><rect x={-50} y={-20} width={100} height={80} rx={10} fill={C.gold2} stroke={INK} strokeWidth={5} /><path d="M-30 -20 V-50 A30 30 0 0 1 30 -50 V-20" stroke={INK} strokeWidth={8} fill="none" /></g></g>
          <KnobRadio x={760} y={FL - 40} s={0.8} f={f} rows={4} spin={Math.sin(f / 5) * 0.15} />
          <path d="M700 560 L760 590 L820 560 L820 620 L760 590 L700 620 Z" fill={C.red} stroke={INK} strokeWidth={4} />
          {[['SOUNDS RIGHT', q.sounds], ['VERY CONFIDENT', q.right], ['TOTALLY SURE', q.produce]].map(([t, at], k) => <Tag key={t as string} x={lerp(760, 420 + k * 60, on(f, at as number, 14))} y={lerp(360, 160 + k * 120, on(f, at as number, 14))} t={t as string} s={0.8} fill={k === 0 ? '#B8F0A0' : '#FFF0D8'} o={on(f, at as number, 6)} r={(k - 1) * 5} />)}
          <Board x={960} y={110} w={560} h={80} c={C.navy} o={on(f, q.flaw, 8)}><text x={0} y={28} textAnchor="middle" style={BB(56)} fill={C.gold}>AI'S MOST FAMOUS FLAW</text></Board>
          {Array.from({ length: 12 }, (_, k) => <Mini key={k} x={260 + k * 130} y={H - 10} s={2.4} c={MINI_C[k % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} />)}
        </g>
      })()}
      {shot === 'gap' && (() => {
        // # a brick wall sentence with a missing brick; the radio grabs a shiny made-up brick that fits perfectly — MADE UP
        const fit = on(f, q.fill, 18)
        return <g>
          <Grad id="ag-sky" top="#9AD4FF" bottom="#FFF0E0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B090" />
          {['THE', 'FIRST', 'TOMATO', 'WAS', '____', 'IN', '1492'].map((w, k) => <g key={k} transform={`translate(${190 + k * 250} 520)`}>{k !== 4 && <g><rect x={-115} y={-60} width={230} height={120} fill="#C8664A" stroke={INK} strokeWidth={5} /><text y={20} textAnchor="middle" style={BB(52)} fill="#FFF4E8">{w}</text></g>}
            {k === 4 && <rect x={-115} y={-60} width={230} height={120} fill="none" stroke={INK} strokeWidth={5} strokeDasharray="14 10" opacity={1 - fit} />}</g>)}
          <g transform={`translate(${lerp(1600, 1190, fit)} ${lerp(860, 520, fit)}) rotate(${(1 - fit) * 20})`} opacity={on(f, q.gap, 8)}><rect x={-115} y={-60} width={230} height={120} fill="#E8B84A" stroke={INK} strokeWidth={5} /><text y={20} textAnchor="middle" style={BB(50)} fill={INK}>GROWN</text>{Array.from({ length: 4 }, (_, k) => <circle key={k} cx={-80 + k * 50} cy={-40} r={5} fill="#FFFFFF" />)}</g>
          <g transform="translate(1190 300)" opacity={on(f, q.made, 8)}><rect x={-160} y={-44} width={320} height={88} rx={14} fill={C.red} stroke={INK} strokeWidth={5} /><text y={20} textAnchor="middle" style={BB(56)} fill="#FFFFFF">MADE UP</text><path d="M0 44 L0 120" stroke={C.red} strokeWidth={6} /></g>
          <g transform="translate(400 300)" opacity={on(f, q.know, 8)}><rect x={-220} y={-44} width={440} height={88} rx={14} fill={C.paper} stroke={INK} strokeWidth={5} /><text y={20} textAnchor="middle" style={BB(44)} fill={INK}>DOESN'T KNOW? STILL TALKS</text></g>
          <KnobRadio x={1600} y={FL} s={0.5} f={f} rows={3} />
        </g>
      })()}
      {shot === 'garden' && (() => {
        // # a neon sign HALLUCINATION over grandma's garden; the AI adds a glowing ghost "BLUE MOON TOMATO" she never grew; she laughs
        return <g>
          <Grad id="ah2-sky" top="#7A6AD8" bottom="#FFD8C8" />
          <path d={`M0 640 Q960 600 ${W} 640 V${H} H0 Z`} fill="#7CC864" />
          <Garden x={760} y={760} s={0.9} f={f} n={4} />
          <g transform={`translate(1400 480) scale(${pop(f, q.tomato)})`} opacity={0.75 + 0.2 * Math.sin(f / 5)}><circle r={110} fill="#9AC8FF" opacity={0.3} /><Tomato x={0} y={0} s={2} kind="red" /><circle r={80} fill="#6A8AFF" opacity={0.6} /><text y={150} textAnchor="middle" style={BB(40)} fill="#FFFFFF">"BLUE MOON TOMATO"</text></g>
          <g transform="translate(960 140)"><rect x={-420} y={-70} width={840} height={140} rx={20} fill="#1A1028" stroke={INK} strokeWidth={6} /><text y={30} textAnchor="middle" style={BB(90)} fill="#FF6AD5" opacity={on(f, q.hallucination, 6) * (0.8 + 0.2 * Math.sin(f / 2))}>HALLUCINATION</text></g>
          <Tag x={1400} y={820} t="NEVER GREW IT" s={0.8} fill="#FFF0D8" o={on(f, q.never, 8)} />
          <Tag x={420} y={340} t="HARMLESS" s={0.9} fill="#B8F0A0" o={on(f, q.harmless, 8)} />
          <Cast who="aiGran" pose={act(f, [[q.s80, 'idle', 'neutral'], [q.invents, 'scratchHead', 'thinking'], [q.harmless, 'shrug', 'smiling']])} at={P(1760, 1060, 0.8)} f={f} flip seed={2} />
        </g>
      })()}
      {shot === 'serious' && (() => {
        // # split: a doctor's room (prescription bottle) and a courtroom (gavel) — both stamped CHECK IT; a big magnifying glass
        return <g>
          <rect x={0} y={0} width={W / 2} height={H} fill="#E8F4F8" /><rect x={W / 2} y={0} width={W / 2} height={H} fill="#F4ECDC" />
          <rect x={W / 2 - 6} y={0} width={12} height={H} fill={INK} />
          {/* doctor */}
          <g opacity={0.4 + 0.6 * on(f, q.medical, 8)}><rect x={100} y={180} width={300} height={220} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><path d="M250 220 V360 M180 290 H320" stroke={C.red} strokeWidth={26} /><rect x={540} y={480} width={120} height={180} rx={16} fill="#E8A04A" stroke={INK} strokeWidth={5} /><rect x={530} y={460} width={140} height={40} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
            <Cast who="ikLabA" pose={act(f, [[q.s82, 'explain', 'thinking'], [q.check, 'point', 'neutral']])} at={P(300, 1060, 0.78)} f={f} seed={2} /></g>
          {/* court */}
          <g opacity={0.4 + 0.6 * on(f, q.legal, 8)}><rect x={1160} y={560} width={600} height={400} fill="#8A5A3A" stroke={INK} strokeWidth={6} /><path d="M1240 200 L1460 120 L1680 200 Z" fill="#C8B090" stroke={INK} strokeWidth={5} />{[1260, 1360, 1460, 1560, 1660].map((x) => <rect key={x} x={x - 14} y={200} width={28} height={300} fill="#E8DCC0" stroke={INK} strokeWidth={4} />)}
            <g transform={`translate(1460 520) rotate(${-30 + 30 * Math.abs(Math.sin(f / 8))})`}><rect x={-20} y={-10} width={160} height={20} fill={C.wood2} stroke={INK} strokeWidth={4} /><rect x={-60} y={-40} width={80} height={60} rx={10} fill={C.wood} stroke={INK} strokeWidth={4} /></g></g>
          <g transform={`translate(960 540) scale(${pop(f, q.check)})`}><circle r={150} fill="#D8F0FF" opacity={0.6} stroke={INK} strokeWidth={14} /><path d="M100 110 L220 230" stroke={C.wood2} strokeWidth={40} strokeLinecap="round" /></g>
          <g transform={`translate(960 150) rotate(-4) scale(${pop(f, q.important)})`}><rect x={-360} y={-56} width={720} height={112} rx={16} fill="none" stroke={C.red} strokeWidth={10} /><text y={22} textAnchor="middle" style={BB(62)} fill={C.red}>CHECK ANYTHING IMPORTANT</text></g>
        </g>
      })()}
      <WGrade id="af" tint="#FFC27A" tintO={0.05} vig={0.38} />
      <Flash f={f} at={q.s79 - 4} /><Flash f={f} at={q.s80 - 4} /><Flash f={f} at={q.s82 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ aix-uses (s83–s94)
const KU = {
  s83: 's83', writes: 's83:writes', actually: 's83:actually', used: 's83:used',
  s84: 's84', chatgpt: 's84:chatgpt', came: 's84:came', november: 's84:november', thirtieth: 's84:thirtieth', twentytwo: 's84:twentytwo',
  s85: 's85', months: 's85:months', estimated: 's85:estimated', million: 's85:million', users: 's85:users',
  s86: 's86', early: 's86:early', twentysix: 's86:twentysix', nine: 's86:nine', people: 's86:people', week: 's86:week',
  s87: 's87', tools: 's87:tools', write: 's87:write', translate: 's87:translate', sum: 's87:sum', documents: 's87:documents', code: 's87:code',
  s88: 's88', same: 's88:same', trick: 's88:trick', reaches: 's88:reaches', beyond: 's88:beyond', chat: 's88:chat',
  s89: 's89', body: 's89:body', proteins: 's89:proteins', machines: 's89:machines', shape: 's89:shape', fold: 's89:fold',
  s90: 's90', working: 's90:working', lab: 's90:lab', experiments: 's90:experiments', months90: 's90:months', years: 's90:years',
  s91: 's91', alphafold: 's91:alphafold', learned: 's91:learned', predict: 's91:predict', shapes: 's91:shapes', scientists: 's91:scientists', measured: 's91:measured',
  s92: 's92', released: 's92:released', predicted: 's92:predicted', two: 's92:two', million92: 's92:million', proteins92: 's92:proteins', nearly: 's92:nearly', science: 's92:science',
  s93: 's93', creators: 's93:creators', demis: 's93:demis', jumper: 's93:jumper', shared: 's93:shared', nobel: 's93:nobel', chemistry: 's93:chemistry',
  s94: 's94', guess: 's94:guess', check: 's94:check', nudge: 's94:nudge', birthday: 's94:birthday', card: 's94:card', scientists94: 's94:scientists', machinery: 's94:machinery', life: 's94:life',
}
const Uses: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KU)
  const shot = cut(f, [[0, 'launch'], [q.s87 - 4, 'desks'], [q.s88 - 4, 'body'], [q.s91 - 4, 'fold'], [q.s93 - 4, 'nobel'], [q.s94 - 4, 'split']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'launch' && (() => {
        // # launch day Nov 30 2022 (a rocket-shaped chat bubble lifts off); a counter climbs to 100M users a month in ~2 months;
        //   then a globe ringed by tiny people: ~900M A WEEK by early 2026
        const glob = f >= q.s86
        const users = Math.round(lerp(0, 100, span(f, q.months, q.users + 10)))
        return <g>
          <rect width={W} height={H} fill={glob ? '#12203A' : '#EAF4FF'} />
          {!glob && <g>
            <rect x={0} y={FL} width={W} height={H - FL} fill="#C8D4E4" />
            <Calendar x={340} y={360} top="NOV 30" big="2022" c={C.red} s={1.1} />
            <g transform={`translate(960 ${lerp(820, 380, on(f, q.came, 30))})`}><path d="M-110 -140 H110 V80 H-10 L-60 130 L-50 80 H-110 Z" fill={C.teal} stroke={INK} strokeWidth={6} /><text y={-10} textAnchor="middle" style={BB(44)} fill="#FFFFFF">CHAT</text>{on(f, q.came, 30) > 0.05 && <path d={`M-40 140 Q0 ${200 + Math.sin(f) * 20} 40 140`} fill={C.sun} stroke={INK} strokeWidth={4} />}</g>
            <Board x={1460} y={420} w={600} h={240} c="#0A1E2A" o={on(f, q.months, 8)}><text x={0} y={-60} textAnchor="middle" style={BB(40)} fill="#9AF0E0">~2 MONTHS LATER · USERS A MONTH</text><text x={0} y={70} textAnchor="middle" style={BB(130)} fill={C.gold}>{users}M</text></Board>
            {Array.from({ length: Math.round(users / 5) }, (_, k) => <Mini key={k} x={1180 + (k % 10) * 56} y={FL + 40 + Math.floor(k / 10) * 30} s={1.6} c={MINI_C[k % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} />)}
          </g>}
          {glob && <g>
            {Array.from({ length: 60 }, (_, k) => <circle key={k} cx={rr(k) * W} cy={rr(k + 5) * H} r={2} fill="#FFFFFF" opacity={0.5} />)}
            <g transform="translate(760 560)"><circle r={300} fill={C.blue} stroke={INK} strokeWidth={8} /><path d="M-200 -120 q80 -80 160 -20 q40 60 -40 100 q-80 20 -120 -80 Z M60 40 q80 -40 140 20 q-20 100 -120 80 Z M-60 160 q40 -20 80 20 q-20 40 -80 -20Z" fill={C.green} stroke={INK} strokeWidth={4} transform={`rotate(${f * 0.3})`} />
              {Array.from({ length: 36 }, (_, k) => { const a = (k / 36) * Math.PI * 2 + f / 120; return <Mini key={k} x={Math.cos(a) * 350} y={Math.sin(a) * 350 + 20} s={1.4} c={MINI_C[k % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} o={on(f, q.nine + k, 6)} /> })}</g>
            <Board x={1460} y={540} w={620} h={280} c="#0A1E2A"><text x={0} y={-80} textAnchor="middle" style={BB(40)} fill="#9AF0E0">EARLY 2026 · PEOPLE A WEEK</text><text x={0} y={60} textAnchor="middle" style={BB(140)} fill={C.gold}>~900M</text></Board>
          </g>}
        </g>
      })()}
      {shot === 'desks' && (() => {
        // # four busy desks: WRITE (a letter), TRANSLATE (hello ↔ hola), SUM UP (a fat document → 3 lines), CODE (green brackets)
        const items = [['WRITE', q.write], ['TRANSLATE', q.translate], ['SUM UP', q.sum], ['CODE', q.code]] as [string, number][]
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          {Array.from({ length: 4 }, (_, k) => <rect key={k} x={k * 480} y={0} width={480} height={H} fill={['#FFF4E0', '#EAF6FF', '#F2FFEA', '#F4ECFF'][k]} />)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8A890" />
          {items.map(([t, at], k) => <g key={t} transform={`translate(${240 + k * 480} 0)`}>
            <rect x={-200} y={700} width={400} height={30} fill={C.wood} stroke={INK} strokeWidth={4} />
            <g transform={`translate(0 440) scale(${0.9 + 0.1 * pop(f, at)})`}><rect x={-170} y={-170} width={340} height={260} rx={16} fill="#2A2E3A" stroke={INK} strokeWidth={6} /><rect x={-150} y={-150} width={300} height={220} rx={8} fill="#FFFFFF" />
              {k === 0 && <g>{[0, 1, 2, 3].map((j) => <path key={j} d={`M-120 ${-110 + j * 40} H${120 - j * 30}`} stroke={C.grey} strokeWidth={8} />)}<path d="M60 30 l40 -40" stroke={C.red} strokeWidth={8} /></g>}
              {k === 1 && <g><text x={-60} y={-40} textAnchor="middle" style={BB(46)} fill={C.blue}>HELLO</text><text x={60} y={40} textAnchor="middle" style={BB(46)} fill={C.red}>HOLA</text><path d="M-40 0 H40" stroke={INK} strokeWidth={6} /></g>}
              {k === 2 && <g><rect x={-130} y={-130} width={110} height={180} fill="#FFFDF0" stroke={INK} strokeWidth={3} />{Array.from({ length: 10 }, (_, j) => <path key={j} d={`M-120 ${-115 + j * 16} H-30`} stroke={C.grey} strokeWidth={3} />)}<path d="M0 -40 H30" stroke={INK} strokeWidth={6} /><path d="M24 -50 L36 -40 L24 -30" fill={INK} />{[0, 1, 2].map((j) => <path key={j} d={`M50 ${-80 + j * 40} H130`} stroke={C.green} strokeWidth={10} />)}</g>}
              {k === 3 && <g><text x={0} y={-60} textAnchor="middle" style={BB(40)} fill={C.green2}>{'{ }'}</text>{[0, 1, 2].map((j) => <path key={j} d={`M${-100 + j * 20} ${-20 + j * 34} H${60 + (j % 2) * 40}`} stroke={['#5AA8FF', '#5AC86A', '#E8A04A'][j]} strokeWidth={10} />)}</g>}
            </g>
            <text y={180} textAnchor="middle" style={BB(60)} fill={INK} opacity={on(f, at, 8)}>{t}</text>
            <Cast who={['bbSara', 'lawyer', 'plMum', 'coder'][k]} pose={act(f, [[q.s87, 'typeSit', 'neutral'], [at, 'typeSit', 'smiling']])} at={P(0, FL + 70, 0.66)} f={f} seed={k + 2} />
          </g>)}
        </g>
      })()}
      {shot === 'body' && (() => {
        // # beyond chat: a body outline with tiny protein machines inside; one ribbon unfolds/folds; a lab with test tubes and a
        //   calendar flipping MONTHS → YEARS for one shape
        const lab = f >= q.s90
        return <g>
          <rect width={W} height={H} fill={lab ? '#F0F4F8' : '#1A2440'} />
          {!lab && <g>
            <g transform="translate(560 560)" opacity={on(f, q.body, 10)}><circle cx={0} cy={-360} r={80} fill="none" stroke="#9AF0E0" strokeWidth={6} /><path d="M-90 -270 Q-180 -200 -200 0 M90 -270 Q180 -200 200 0 M-90 -270 H90 V100 L60 400 M-90 -270 V100 L-60 400" fill="none" stroke="#9AF0E0" strokeWidth={6} />
              {Array.from({ length: 14 }, (_, k) => <circle key={k} cx={(rr(k) - 0.5) * 160} cy={-240 + rr(k + 7) * 320} r={10} fill={MINI_C[k % 8]} opacity={on(f, q.proteins + k, 6)} />)}</g>
            <path d="M620 300 L1060 300" stroke="#9AF0E0" strokeWidth={4} strokeDasharray="10 8" opacity={on(f, q.machines, 8)} />
            <Protein x={1360} y={520} s={1.1} fold={span(f, q.shape, q.fold + 30)} hue={0} f={f} />
            <Tag x={1360} y={180} t="TINY MACHINES" s={0.9} fill="#FFF0D8" o={on(f, q.machines, 8)} />
            <Tag x={1360} y={880} t="SHAPE = JOB" s={0.9} fill="#B8F0A0" o={on(f, q.fold, 8)} />
          </g>}
          {lab && <g>
            <rect x={0} y={FL} width={W} height={H - FL} fill="#B8C4D0" />
            <rect x={200} y={700} width={1100} height={30} fill="#E8EEF4" stroke={INK} strokeWidth={4} />
            {Array.from({ length: 8 }, (_, k) => <g key={k} transform={`translate(${300 + k * 120} 700)`}><rect x={-20} y={-160} width={40} height={160} rx={18} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><rect x={-16} y={-80 + Math.sin(f / 10 + k) * 10} width={32} height={76 - Math.sin(f / 10 + k) * 10} rx={14} fill={MINI_C[k % 8]} /></g>)}
            <Calendar x={1560} y={420} top={f >= q.years ? 'YEARS' : 'MONTHS'} big={`${f >= q.years ? Math.round(lerp(1, 5, span(f, q.years, q.s91))) : Math.round(lerp(1, 12, span(f, q.months90, q.years)))}`} c={C.coral} s={1.1} />
            <Tag x={760} y={200} t="ONE SHAPE · LAB EXPERIMENTS" s={0.9} fill="#FFF0D8" o={on(f, q.experiments, 8)} />
            <Cast who="ikLabA" pose={act(f, [[q.s90, 'measure', 'thinking'], [q.months90, 'scratchHead', 'thinking'], [q.years, 'slump', 'worried']])} at={P(1240, FL + 80, 0.8)} f={f} flip seed={2} />
          </g>}
        </g>
      })()}
      {shot === 'fold' && (() => {
        // # ALPHAFOLD: a radio-shaped machine takes a string of letters and outputs folded ribbons; then a giant wall of 200M
        //   protein tiles lighting up, NEARLY EVERY ONE KNOWN
        const wall = f >= q.s92
        return <g>
          <rect width={W} height={H} fill="#12203A" />
          {!wall && <g>
            <KnobRadio x={760} y={FL} s={0.9} f={f} rows={4} glow={on(f, q.learned, 10)} label="ALPHAFOLD" />
            <g transform="translate(200 420)" opacity={on(f, q.predict, 8)}><text style={BB(40)} fill="#9AF0E0">MKTAYIAKQR…</text></g>
            <path d="M420 400 L520 400" stroke="#9AF0E0" strokeWidth={6} opacity={on(f, q.predict, 8)} />
            {[0, 1, 2].map((k) => <Protein key={k} x={1400 + (k - 1) * 140} y={300 + k * 200} s={0.55} fold={on(f, q.shapes + k * 8, 20)} hue={k + 1} f={f} />)}
            <Tag x={760} y={140} t="LEARNED FROM MEASURED EXAMPLES" s={0.8} fill="#FFF0D8" o={on(f, q.measured, 8)} />
          </g>}
          {wall && <g>
            {Array.from({ length: 16 * 8 }, (_, k) => { const x = 120 + (k % 16) * 106; const y = 200 + Math.floor(k / 16) * 96; const lit = on(f, q.released + (k * 37) % 90, 6); return <g key={k} opacity={0.15 + 0.85 * lit}><rect x={x - 46} y={y - 40} width={92} height={80} rx={8} fill="#1E2E4A" stroke="#9AF0E0" strokeWidth={2} /><path d={`M${x - 30} ${y} q15 -30 30 0 t30 0`} stroke={MINI_C[k % 8]} strokeWidth={6} fill="none" /></g> })}
            <Board x={960} y={110} w={760} h={120} c="#0A1E2A"><text x={0} y={-12} textAnchor="middle" style={BB(32)} fill="#9AF0E0">2022 · PREDICTED SHAPES</text><text x={0} y={46} textAnchor="middle" style={BB(64)} fill={C.gold}>200M+ PROTEINS</text></Board>
            <Tag x={960} y={1000} t="NEARLY EVERY ONE KNOWN TO SCIENCE" s={0.8} fill="#B8F0A0" o={on(f, q.nearly, 8)} />
          </g>}
        </g>
      })()}
      {shot === 'nobel' && (() => {
        // # 2024 Nobel in CHEMISTRY: two creators on stage holding a half-medal each, a glowing protein behind
        return <g>
          <rect width={W} height={H} fill="#1A2A5A" />
          <Protein x={960} y={360} s={1.1} fold={1} hue={2} f={f} />
          <rect x={0} y={760} width={W} height={H - 760} fill="#2A3A7A" /><rect x={200} y={760} width={1520} height={30} fill={C.gold2} />
          <g transform={`translate(960 640) scale(${pop(f, q.nobel)})`}><circle r={90} fill={C.gold} stroke={INK} strokeWidth={6} /><text y={-6} textAnchor="middle" style={BB(32)} fill={INK}>NOBEL</text><text y={34} textAnchor="middle" style={BB(28)} fill={INK} opacity={on(f, q.chemistry, 6)}>CHEMISTRY</text></g>
          <Tag x={960} y={120} t="HALF THE 2024 PRIZE" s={0.9} fill={C.paper} o={on(f, q.shared, 8)} />
          <Cast who="rtRetired" pose={act(f, [[q.s93, 'present', 'smiling'], [q.demis, 'waveA', 'smiling', 'waveB', 12]])} at={P(620, 1060, 0.8)} f={f} seed={7} />
          <Cast who="bbDubin" pose={act(f, [[q.s93, 'present', 'smiling'], [q.jumper, 'waveA', 'smiling', 'waveB', 12]])} at={P(1300, 1060, 0.8)} f={f} flip seed={8} />
          <Confetti f={f} at={q.nobel} />
        </g>
      })()}
      {shot === 'split' && (() => {
        // # one GUESS · CHECK · NUDGE loop in the middle; left a birthday card, right the machinery of life (a cell with protein gears)
        return <g>
          <rect x={0} y={0} width={W / 2} height={H} fill="#FFF0E0" /><rect x={W / 2} y={0} width={W / 2} height={H} fill="#E4F4EE" />
          <g transform={`translate(420 520) rotate(-6) scale(${pop(f, q.birthday)})`}><rect x={-220} y={-160} width={440} height={320} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><text y={-40} textAnchor="middle" style={BB(56)} fill={C.red}>HAPPY</text><text y={30} textAnchor="middle" style={BB(56)} fill={C.red}>BIRTHDAY</text><Tomato x={0} y={100} s={0.8} /></g>
          <g transform={`translate(1500 520) scale(${pop(f, q.machinery)})`}><ellipse rx={300} ry={220} fill="#C8F0D8" stroke={INK} strokeWidth={6} /><circle r={70} fill="#9AC8F0" stroke={INK} strokeWidth={4} />{[0, 1, 2].map((k) => <Protein key={k} x={(k - 1) * 170} y={k === 1 ? 140 : -120} s={0.3} fold={1} hue={k} f={f} />)}<text y={290} textAnchor="middle" style={BB(46)} fill={INK}>THE MACHINERY OF LIFE</text></g>
          <g transform="translate(960 540)"><circle r={130} fill="#FFFFFF" stroke={C.teal} strokeWidth={12} strokeDasharray="24 14" transform={`rotate(${f * 3})`} />{[['GUESS', q.guess, -50], ['CHECK', q.check, 0], ['NUDGE', q.nudge, 50]].map(([t, at, y]) => <text key={t as string} y={(y as number) + 14} textAnchor="middle" style={BB(40)} fill={INK} opacity={on(f, at as number, 6)}>{t as string}</text>)}</g>
        </g>
      })()}
      <WGrade id="au" tint="#FFC27A" tintO={0.04} vig={0.36} />
      <Flash f={f} at={q.s86} /><Flash f={f} at={q.s87 - 4} /><Flash f={f} at={q.s88 - 4} /><Flash f={f} at={q.s90} /><Flash f={f} at={q.s91 - 4} /><Flash f={f} at={q.s92} /><Flash f={f} at={q.s93 - 4} /><Flash f={f} at={q.s94 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ aix-cost (s95–s112)
const KM = {
  s95: 's95', money: 's95:money', pouring: 's95:pouring',
  s96: 's96', answers: 's96:answers', real: 's96:real', cost: 's96:cost',
  s97: 's97', remember: 's97:remember', knobs: 's97:knobs', big: 's97:big', billions: 's97:billions',
  s98: 's98', token: 's98:token', answer: 's98:answer', sums: 's98:sums', knobs98: 's98:knobs',
  s99: 's99', training: 's99:training', takes: 's99:takes', thousands: 's99:thousands', specialised: 's99:specialised', chips: 's99:chips', weeks: 's99:weeks', months: 's99:months',
  s100: 's100', giant: 's100:giant', buildings: 's100:buildings', data: 's100:data', centers: 's100:centers', computers: 's100:computers', memory: 's100:memory', cooling: 's100:cooling', power: 's100:power',
  s101: 's101', sixty: 's101:sixty', billion: 's101:billion', goes: 's101:goes',
  s102: 's102', number: 's102:number', forecast: 's102:forecast', twentysix: 's102:twentysix',
  s103: 's103', amazon: 's103:amazon', expects: 's103:expects', twenty: 's103:twenty', billion103: 's103:billion', equipment: 's103:equipment',
  s104: 's104', alphabet: 's104:alphabet', between: 's104:between', ninetyfive: 's104:ninetyfive', billion104: 's104:billion',
  s105: 's105', meta: 's105:meta', facebook: 's105:facebook', instagram: 's105:instagram', thirtyfive: 's105:thirtyfive', fortyfive: 's105:fortyfive',
  s106: 's106', middle: 's106:middle', range: 's106:range', add: 's106:add', sixty106: 's106:sixty', dollars106: 's106:dollars',
  s107: 's107', ai107: 's107:ai', amazon107: 's107:amazon', alphabet107: 's107:alphabet', say107: 's107:say', not: 's107:not', dollar: 's107:dollar', main: 's107:main', reason: 's107:reason', growing: 's107:growing',
  s108: 's108', divide: 's108:divide', sixtyfive: 's108:sixtyfive', days: 's108:days', half: 's108:half', day: 's108:day',
  s109: 's109', counting: 's109:counting', microsoft: 's109:microsoft', heavily: 's109:heavily',
  s110: 's110', chips110: 's110:chips', electricity: 's110:electricity', lot: 's110:lot',
  s111: 's111', data111: 's111:data', world111: 's111:world', use111: 's111:use', international: 's111:international', agency: 's111:agency', twice: 's111:twice', thirty: 's111:thirty', nine: 's111:nine', terawatt: 's111:terawatt',
  s112: 's112', slightly: 's112:slightly', japan: 's112:japan', today: 's112:today',
}
const Cost: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KM)
  const shot = cut(f, [[0, 'meter'], [q.s99 - 4, 'dc'], [q.s101 - 4, 'stacks'], [q.s107 - 4, 'perday'], [q.s110 - 4, 'power']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'meter' && (() => {
        // # money pours into a funnel over the radio; every token it outputs passes a cost meter — coins drop per token
        const tokens = Math.floor(Math.max(0, f - q.token) / 12)
        return <g>
          <rect width={W} height={H} fill="#16283A" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#1E3448" />
          {Array.from({ length: 10 }, (_, k) => { const t = ((f - q.s95) / 50 + k / 10) % 1; return <Bill key={k} x={560 + Math.sin(k * 2 + t * 6) * 120} y={lerp(-60, 420, t)} s={0.8} r={t * 160} o={on(f, q.pouring, 8)} /> })}
          <path d="M420 380 L700 380 L600 520 L520 520 Z" fill="#9AA4B8" stroke={INK} strokeWidth={5} opacity={on(f, q.money, 8)} />
          <KnobRadio x={560} y={FL} s={0.75} f={f} rows={4} spin={Math.sin(f / 3) * 0.2} label={f >= q.billions ? 'BILLIONS OF KNOBS' : 'AI'} />
          {/* tokens out → meter */}
          {Array.from({ length: 6 }, (_, k) => { const t = ((f - q.token) / 40 + k / 6) % 1; return f > q.token && <g key={k} transform={`translate(${lerp(900, 1500, t)} 640)`}><rect x={-44} y={-30} width={88} height={60} rx={10} fill={MINI_C[k % 8]} stroke={INK} strokeWidth={4} /></g> })}
          <g transform="translate(1560 420)"><rect x={-200} y={-220} width={400} height={300} rx={20} fill="#2A2E3A" stroke={INK} strokeWidth={6} /><text y={-160} textAnchor="middle" style={BB(36)} fill="#9AF0E0">COST METER</text><text y={-40} textAnchor="middle" style={BB(90)} fill={C.gold}>${(tokens * 0.01).toFixed(2)}</text><text y={40} textAnchor="middle" style={BB(30)} fill="#FFFFFF">{tokens} TOKENS · SUMS ON EVERY KNOB</text></g>
          {Array.from({ length: 5 }, (_, k) => { const t = ((f - q.sums) / 30 + k / 5) % 1; return f > q.sums && <Coin key={k} x={1560 + (k - 2) * 50} y={560 + t * 300} s={0.6} /> })}
          <Tag x={960} y={140} t="EVERY ANSWER HAS A REAL COST" s={0.9} fill={C.paper} o={on(f, q.real, 8)} />
        </g>
      })()}
      {shot === 'dc' && (() => {
        // # inside a giant data centre: rows of racks full of chips, cooling pipes with flowing water, power cables; a calendar of
        //   WEEKS → MONTHS of training; labels pop for COMPUTERS · MEMORY · COOLING · POWER
        return <g>
          <rect width={W} height={H} fill="#0E1626" />
          <path d={`M0 260 H${W}`} stroke="#3A6AB8" strokeWidth={30} /><path d={`M0 260 H${W}`} stroke="#9AD4FF" strokeWidth={8} strokeDasharray="30 30" strokeDashoffset={-f * 4} opacity={on(f, q.cooling, 8)} />
          <path d={`M0 320 H${W}`} stroke="#E8B84A" strokeWidth={14} opacity={on(f, q.power, 8)} />
          {Array.from({ length: 4 }, (_, r) => Array.from({ length: 9 }, (_, k) => { const s = 0.55 + r * 0.15; const x = 960 + (k - 4) * 220 * s * 1.5; const y = 520 + r * 130; return <g key={`${r}-${k}`} transform={`translate(${x} ${y}) scale(${s})`}><rect x={-90} y={-200} width={180} height={300} fill="#1E2A3E" stroke={INK} strokeWidth={4} />{Array.from({ length: 8 }, (_, j) => <rect key={j} x={-74} y={-186 + j * 34} width={148} height={24} fill="#2A3A54" />)}{Array.from({ length: 8 }, (_, j) => <circle key={j} cx={60} cy={-174 + j * 34} r={5} fill={(j + k + r + Math.floor(f / 5)) % 3 ? '#5AE08A' : '#7AF0C8'} />)}</g> }))}
          <Gpu x={360} y={900} s={0.7} f={f} glow={on(f, q.chips, 8)} />
          <Tag x={360} y={760} t="THOUSANDS OF CHIPS" s={0.7} fill="#FFF0D8" o={on(f, q.thousands, 8)} />
          <Calendar x={1660} y={200} top="TRAINING" big={f >= q.months ? 'MONTHS' : 'WEEKS'} c={C.red} s={0.8} />
          {[['COMPUTERS', q.computers], ['MEMORY', q.memory], ['COOLING', q.cooling], ['POWER', q.power]].map(([t, at], k) => <Tag key={t as string} x={600 + k * 300} y={1010} t={t as string} s={0.62} fill={['#D8E8FF', '#FFE8C8', '#C8F0FF', '#FFF0A0'][k]} o={on(f, at as number, 6)} />)}
          <Board x={960} y={110} w={460} h={80} c="#0A1E2A" o={on(f, q.data, 8)}><text x={0} y={28} textAnchor="middle" style={BB(56)} fill={C.gold}>DATA CENTER</text></Board>
        </g>
      })()}
      {shot === 'stacks' && (() => {
        // # three cash stacks on a desk, each with a forecast range bracket; the middle of each range lights; they add to ~$560B
        const cos = [['AMAZON', 220, 220, q.amazon], ['ALPHABET', 195, 205, q.alphabet], ['META', 135, 145, q.meta]] as [string, number, number, number][]
        const sum = f >= q.add
        return <g>
          <rect width={W} height={H} fill="#F4EEE0" />
          {Array.from({ length: 20 }, (_, k) => <path key={k} d={`M${k * 100} 0 V${H}`} stroke="#EDE4D0" strokeWidth={30} />)}
          <rect x={0} y={880} width={W} height={H - 880} fill="#8A6A4A" />
          {cos.map(([n, lo, hi, at], k) => { const h = (lo + hi) / 2 * 2.2; return <g key={n} transform={`translate(${380 + k * 440} 880)`} opacity={on(f, at, 8)}>
            {Array.from({ length: Math.round(h / 22 * span(f, at, at + 30)) }, (_, j) => <rect key={j} x={-110} y={-22 - j * 22} width={220} height={20} rx={3} fill={j % 2 ? '#6ABF7A' : '#5AAF6A'} stroke={INK} strokeWidth={2} />)}
            {lo !== hi && <g opacity={on(f, at + 20, 8)}><path d={`M130 ${-lo * 2.2} H160 V${-hi * 2.2} H130`} stroke={C.red} strokeWidth={6} fill="none" /><text x={170} y={-hi * 2.2 + 30} style={BB(28)} fill={C.red}>{lo}–{hi}</text></g>}
            <text y={60} textAnchor="middle" style={BB(46)} fill="#FFFFFF">{n}</text>
            <text y={-h - 40} textAnchor="middle" style={BB(60)} fill={INK}>~${(lo + hi) / 2}B</text></g> })}
          <Calendar x={1700} y={300} top="FORECAST" big="2026" c={C.blue} s={0.8} />
          <Board x={960} y={150} w={720} h={160} c="#0A1E2A" o={sum ? 1 : on(f, q.number, 8)}><text x={0} y={-24} textAnchor="middle" style={BB(40)} fill="#9AF0E0">{sum ? '220 + 200 + 140' : "EACH COMPANY'S OWN FORECAST"}</text><text x={0} y={56} textAnchor="middle" style={BB(90)} fill={C.gold}>{sum ? '≈ $560B' : 'HOW WE GOT IT'}</text></Board>
          <Cast who="bbHost" pose={act(f, [[q.s101, 'present', 'smiling'], [q.amazon, 'point', 'smiling'], [q.alphabet, 'point', 'smiling'], [q.meta, 'point', 'smiling'], [q.add, 'countA', 'smiling', 'countB', 10], [q.dollars106, 'taDa', 'smiling']])} at={P(1720, 1060, 0.74)} f={f} flip seed={4} />
        </g>
      })()}
      {shot === 'perday' && (() => {
        // # the $560B pile; a tag NOT EVERY DOLLAR IS AI (AI = main reason it grows); a 365-day calendar slices it → $1.5B A DAY;
        //   then a fourth stack arrives labelled MICROSOFT, NOT COUNTED
        const daily = f >= q.s108
        return <g>
          <Grad id="ap2-sky" top="#9AD4FF" bottom="#FFF0D8" />
          <rect x={0} y={900} width={W} height={H - 900} fill="#C8B090" />
          <g transform="translate(620 900)">{Array.from({ length: daily ? 6 : 26 }, (_, j) => <rect key={j} x={-220} y={-24 - j * 24} width={440} height={22} rx={3} fill={j % 2 ? '#6ABF7A' : '#5AAF6A'} stroke={INK} strokeWidth={2} />)}<text y={60} textAnchor="middle" style={BB(50)} fill={INK}>{daily ? '$1.5B' : '$560B'}</text></g>
          {!daily && <g>
            <Tag x={620} y={180} t="NOT EVERY DOLLAR IS AI" s={0.9} fill="#FFF0D8" o={on(f, q.not, 8)} />
            <Tag x={1400} y={380} t="BUT AI = MAIN REASON IT'S GROWING" s={0.8} fill="#B8F0A0" o={on(f, q.main, 8)} />
            <path d="M1100 560 Q1300 460 1500 520" stroke={C.green} strokeWidth={10} fill="none" opacity={on(f, q.growing, 8)} /><path d="M1490 500 L1520 524 L1484 536 Z" fill={C.green} opacity={on(f, q.growing, 8)} />
          </g>}
          {daily && <g>
            <g transform={`translate(1300 420) scale(${pop(f, q.divide)})`}><rect x={-200} y={-200} width={400} height={400} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><rect x={-200} y={-200} width={400} height={90} rx={20} fill={C.red} stroke={INK} strokeWidth={6} /><text y={-136} textAnchor="middle" style={BB(50)} fill="#FFFFFF">÷ 365 DAYS</text>{Array.from({ length: 35 }, (_, k) => <rect key={k} x={-180 + (k % 7) * 52} y={-90 + Math.floor(k / 7) * 54} width={44} height={44} fill={k < Math.round(35 * span(f, q.days, q.half)) ? C.gold : '#EEE8DC'} stroke={INK} strokeWidth={2} />)}</g>
            <Board x={1300} y={800} w={560} h={120} c="#0A1E2A" o={on(f, q.half, 8)}><text x={0} y={40} textAnchor="middle" style={BB(80)} fill={C.gold}>$1.5B A DAY</text></Board>
            {f >= q.s109 && <g transform={`translate(${lerp(2100, 1700, on(f, q.microsoft, 20))} 900)`}>{Array.from({ length: 8 }, (_, j) => <rect key={j} x={-90} y={-24 - j * 24} width={180} height={22} rx={3} fill="#7A9ACF" stroke={INK} strokeWidth={2} />)}<text y={50} textAnchor="middle" style={BB(36)} fill={INK}>MICROSOFT · EXTRA</text></g>}
          </g>}
        </g>
      })()}
      {shot === 'power' && (() => {
        // # pylons stride across a dusk landscape into a glowing data-centre; an energy bar climbs to ~945 TWh in 2030 (2× today),
        //   then a map-silhouette of Japan's whole yearly use sits just under it
        const bar = span(f, q.twice, q.terawatt + 20)
        return <g>
          <Grad id="apw-sky" top="#3A2A6A" bottom="#FF9A6A" />
          <rect x={0} y={760} width={W} height={H - 760} fill="#3A2E48" />
          {[0, 1, 2, 3].map((k) => <g key={k} transform={`translate(${200 + k * 360} 760) scale(${0.7 + k * 0.1})`}><path d="M-60 0 L0 -360 L60 0 M-40 -120 H40 M-30 -220 H30 M-80 -300 H80" stroke="#1E1A2A" strokeWidth={10} fill="none" /></g>)}
          <path d="M120 470 Q380 540 560 450 T940 450 T1360 420" stroke="#1E1A2A" strokeWidth={4} fill="none" />
          {Array.from({ length: 6 }, (_, k) => { const t = ((f / 40) + k / 6) % 1; return <circle key={k} cx={lerp(120, 1360, t)} cy={460 + Math.sin(t * 12) * 20} r={8} fill={C.sun} opacity={on(f, q.electricity, 8)} /> })}
          <g transform="translate(1560 760)"><rect x={-220} y={-260} width={440} height={260} fill="#2A3450" stroke={INK} strokeWidth={6} />{Array.from({ length: 12 }, (_, k) => <rect key={k} x={-190 + (k % 6) * 64} y={-220 + Math.floor(k / 6) * 90} width={44} height={60} fill="#7AF0C8" opacity={0.7} />)}<text y={-280} textAnchor="middle" style={BB(40)} fill="#FFFFFF">DATA CENTERS</text></g>
          <g transform="translate(560 960)" opacity={on(f, q.international, 8)}>
            <rect x={-420} y={-40} width={840} height={60} rx={12} fill="#2A2238" stroke={INK} strokeWidth={4} /><rect x={-416} y={-36} width={832 * bar} height={52} rx={10} fill={C.sun} />
            <text x={0} y={-60} textAnchor="middle" style={BB(40)} fill="#FFFFFF">IEA: BY 2030 · 2× TODAY</text>
            <text x={420} y={-60} textAnchor="end" style={BB(52)} fill={C.gold} opacity={on(f, q.terawatt, 8)}>~945 TWh</text>
            <g opacity={on(f, q.japan, 8)}><rect x={-416} y={30} width={800} height={40} rx={8} fill="#FF7A9A" stroke={INK} strokeWidth={3} /><text x={-10} y={60} textAnchor="middle" style={BB(30)} fill={INK}>ALL OF JAPAN TODAY</text></g>
          </g>
          <Tag x={1560} y={180} t="SLIGHTLY MORE THAN JAPAN" s={0.8} fill={C.paper} o={on(f, q.slightly, 8)} />
        </g>
      })()}
      <WGrade id="am2" tint="#FFC27A" tintO={0.04} vig={0.38} />
      <Flash f={f} at={q.s99 - 4} /><Flash f={f} at={q.s101 - 4} /><Flash f={f} at={q.s107 - 4} /><Flash f={f} at={q.s108} /><Flash f={f} at={q.s110 - 4} />
    </g>
  )
}

export const AIX_C = [
  makePiece('aix-flaw', 'Alive redraw, s77–s82: AI\'S MOST FAMOUS FLAW — the radio in a bow tie on a red-curtained stage flings SOUNDS RIGHT / VERY CONFIDENT cards while a TRUE FACTS library door behind it stays padlocked; a brick sentence THE FIRST TOMATO WAS ____ IN 1492 where the radio slots in a shiny made-up GROWN brick, MADE UP, DOESN\'T KNOW? STILL TALKS; a pink neon HALLUCINATION sign over grandma\'s garden with a glowing ghost "BLUE MOON TOMATO" she NEVER GREW, HARMLESS; a doctor\'s room and a courtroom split by a big magnifying glass, CHECK ANYTHING IMPORTANT', {
    mood: 'light', Component: Flaw, beats: Object.values(KF), sfx: [['s80:hallucination', 'pop', 0.05], ['s82:check', 'tick', 0.05]] }),
  makePiece('aix-uses', 'Alive redraw, s83–s94: a NOV 30 2022 calendar as a chat bubble lifts off like a rocket, ~2 MONTHS LATER 100M users a month with a crowd filling in; a spinning globe ringed by people, EARLY 2026 ~900M A WEEK; four desks WRITE / TRANSLATE (HELLO ↔ HOLA) / SUM UP (fat doc → 3 lines) / CODE; a glowing body outline full of tiny protein machines and a ribbon folding, SHAPE = JOB; a lab of test tubes with a calendar flipping MONTHS → YEARS for one shape; ALPHAFOLD radio turning a letter string into folded ribbons, then a wall of protein tiles lighting up 200M+ PROTEINS; a 2024 Nobel CHEMISTRY stage; GUESS · CHECK · NUDGE between a birthday card and THE MACHINERY OF LIFE', {
    mood: 'light', Component: Uses, beats: Object.values(KU), sfx: [['s85:users', 'pop', 0.05], ['s93:nobel', 'pop', 0.06]] }),
  makePiece('aix-cost', 'Alive redraw, s95–s112: cash pouring through a funnel into the BILLIONS OF KNOBS radio while every token it outputs ticks a COST METER and drops coins, EVERY ANSWER HAS A REAL COST; inside a DATA CENTER with rows of blinking racks, cooling pipes flowing, a power rail, THOUSANDS OF CHIPS, TRAINING WEEKS → MONTHS; three cash stacks AMAZON ~$220B, ALPHABET 195–205 → ~$200B, META 135–145 → ~$140B adding to ≈ $560B; NOT EVERY DOLLAR IS AI / AI = MAIN REASON IT\'S GROWING; a ÷ 365 DAYS calendar filling gold → $1.5B A DAY with a MICROSOFT · EXTRA stack sliding in; dusk pylons feeding a data centre, an IEA bar to ~945 TWh by 2030 just above ALL OF JAPAN TODAY', {
    mood: 'light', Component: Cost, beats: Object.values(KM), sfx: [['s106:add', 'pop', 0.05], ['s108:day', 'pop', 0.05]] }),
]
