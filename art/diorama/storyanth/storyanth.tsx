// ============================================================
// STORY SHORT — "Anthropic Raised 81 Billion Dollars but One Share Still Controls It"
// (2026-11-21, job 20261121-0740_anthropic-raised-81-billion-dollars-but-one-share-still-cont).
// Storytelling device: TRUE-STORY TIMELINE WITH A HIDDEN REVEAL — open on the record day, tease
// "one single share", rewind to a small 2021 office, climb to the listing bell, then the reveal
// in the vault (owner 2026-11-21: every video its own storytelling).
// Own art direction: warm clay + cream + ink with brass light — a city square at golden hour,
// a cosy start-up loft, a bright market hall, an accountant's green-lamp desk, a brass vault.
// No company logos (generic ticker "ANT" only, as spoken facts). No top labels; numbers only on
// screens/objects when spoken; 1–3 SFX.
// Sourced: CNBC IPO live updates 2026-11-19; Wikipedia IPO of Anthropic; Wikipedia Dario Amodei.
// ============================================================
import React from 'react'
import { on, span, easeOut, easeInOut, lerp } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, camAt, Cast, cut, FLOOR, Grade, LightPool, Rays, Shot, SW, SH, Tag, walking, type At } from '../story/kit'

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
const AT = (x: number, y = FLOOR, scale = 1.1): At => ({ x, y, scale })
const FOUNDERS = ['guest', 'guest2', 'buyer', 'investorF', 'roomie', 'coder', 'roomie2']

// ------------------------------------------------------------ palette
const P = {
  clay: '#D97757', clayD: '#B85A3C', cream: '#F5EFE3', creamD: '#E6DCC8', ink: '#2B2620', brass: '#E2B04A', brassD: '#B8862A',
  sky1: '#F2A65A', sky2: '#FFE1B0', green: '#3FB06A', red: '#E0503A', wood: '#8A5232', woodL: '#B07444', steel: '#B9C3CB', steelD: '#7E8A94',
}

// ============================================================ props
// # the special share: a cream certificate with a brass seal and a ribbon, glowing
const Share: React.FC<{ x: number; y: number; s?: number; r?: number; glow?: number }> = ({ x, y, s = 1, r = 0, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {glow > 0 && <><circle r={260} fill={P.brass} opacity={0.18 * glow} /><circle r={170} fill={P.brass} opacity={0.22 * glow} /></>}
    <rect x={-150} y={-100} width={300} height={200} rx={10} fill="#000" opacity={0.2} transform="translate(8 10)" />
    <rect x={-150} y={-100} width={300} height={200} rx={10} fill={P.cream} stroke={P.brassD} strokeWidth={6} />
    <rect x={-134} y={-84} width={268} height={168} rx={6} fill="none" stroke={P.brass} strokeWidth={3} strokeDasharray="12 6" />
    {[-50, -20, 10].map((y) => <rect key={y} x={-100} y={y} width={y === -50 ? 150 : 110} height={10} rx={5} fill={P.creamD} />)}
    <circle cx={90} cy={40} r={34} fill={P.brass} stroke={P.brassD} strokeWidth={5} />
    <path d="M90 22 l6 12 13 2 -9 9 2 13 -12 -6 -12 6 2 -13 -9 -9 13 -2 Z" fill={P.cream} />
    <path d="M76 70 L66 112 L84 100 L94 116 L100 74 Z" fill={P.clay} />
  </g>
)
// # a coin stack and a gold bar
const Coin: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cy={6} rx={40} ry={14} fill={P.brassD} /><ellipse rx={40} ry={14} fill={P.brass} /><ellipse rx={26} ry={8} fill="none" stroke={P.brassD} strokeWidth={3} /></g>
)
const Stack: React.FC<{ x: number; y: number; n: number; s?: number }> = ({ x, y, n, s = 1 }) => <g>{Array.from({ length: Math.max(0, Math.floor(n)) }, (_, k) => <Coin key={k} x={x} y={y - k * 13 * s} s={s} />)}</g>
// # a laptop with a chat window (a picture of the AI being used: alternating bubbles)
const Laptop: React.FC<{ x: number; y: number; s?: number; lit?: number }> = ({ x, y, s = 1, lit = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-90 0 L90 0 L110 18 L-110 18 Z" fill="#9AA4AC" />
    <rect x={-80} y={-120} width={160} height={116} rx={8} fill="#2A2F36" />
    <rect x={-70} y={-110} width={140} height={96} rx={4} fill={P.cream} opacity={0.4 + 0.6 * lit} />
    {[[-58, -100, 70], [-12, -78, 70], [-58, -56, 90], [-30, -34, 88]].map(([bx, by, w], k) => <rect key={k} x={bx} y={by} width={w} height={14} rx={7} fill={k % 2 ? P.clay : '#C9BFAE'} opacity={lit} />)}
  </g>
)

// ------------------------------------------------------------ sets
// # a city square at golden hour: towers, a giant market screen on a tower face, a crowd line, street lamps
const Square: React.FC<{ id: string; screen?: React.ReactNode; children?: React.ReactNode }> = ({ id, screen, children }) => (
  <g>
    <defs><linearGradient id={`${id}-s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={P.sky1} /><stop offset="1" stopColor={P.sky2} /></linearGradient></defs>
    <rect width={SW} height={SH} fill={`url(#${id}-s)`} />
    <circle cx={180} cy={360} r={110} fill="#FFF1C8" opacity={0.9} />
    {[[-20, 380, 220, '#C98A6A'], [820, 300, 280, '#B07A5A']].map(([x, y, w, c], k) => <g key={k}><rect x={+x} y={+y} width={+w} height={1400} fill={String(c)} />
      {Array.from({ length: 22 }, (_, j) => <rect key={j} x={+x + 24 + (j % 3) * (+w / 3.2)} y={+y + 40 + Math.floor(j / 3) * 120} width={+w / 5} height={70} rx={4} fill="#FFE7C0" opacity={0.75} />)}</g>)}
    {/* # the main tower with the big screen */}
    <rect x={200} y={180} width={640} height={1400} fill="#8A5A44" />
    <rect x={240} y={260} width={560} height={600} rx={18} fill="#1E1A16" stroke={P.brass} strokeWidth={8} />
    <g>{screen}</g>
    {Array.from({ length: 12 }, (_, j) => <rect key={j} x={250 + (j % 4) * 140} y={920 + Math.floor(j / 4) * 150} width={100} height={100} rx={6} fill="#FFE7C0" opacity={0.7} />)}
    {/* # street, kerb, lamps */}
    <rect y={1380} width={SW} height={SH - 1380} fill="#C9B49A" /><rect y={1380} width={SW} height={22} fill="#B09A80" />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={k * 200 + 40} y={1700} width={120} height={14} fill="#FFFFFF" opacity={0.5} />)}
    {[110, 970].map((x) => <g key={x}><rect x={x - 7} y={1060} width={14} height={330} fill={P.ink} /><circle cx={x} cy={1050} r={26} fill="#FFE2A8" /></g>)}
    <LightPool id={`${id}-glow`} x={520} y={560} rx={420} ry={360} color="#FFE2A8" o={0.15} />
    {children}
  </g>
)
// # the 2021 start-up loft: brick wall, big arched window, long wooden table, plants, a whiteboard of doodles
const Loft: React.FC<{ id: string; children?: React.ReactNode }> = ({ id, children }) => (
  <g>
    <rect width={SW} height={SH} fill="#B8664A" />
    {Array.from({ length: 22 }, (_, r) => Array.from({ length: 9 }, (_, c) => <rect key={`${r}${c}`} x={c * 130 + (r % 2) * 65 - 30} y={r * 64} width={120} height={54} rx={5} fill="#C97A5A" opacity={0.6} />))}
    <path d="M620 260 L620 820 L1000 820 L1000 260 Q810 120 620 260 Z" fill={P.ink} />
    <path d="M640 270 L640 800 L980 800 L980 270 Q810 145 640 270 Z" fill="#9FD3EA" />
    {[[660, 560, 90, 240], [770, 470, 120, 330], [900, 600, 80, 200]].map(([x, y, w, h], k) => <rect key={k} x={x} y={y} width={w} height={h} fill={['#7FA8C0', '#6A90AA', '#8AB4CA'][k]} />)}
    <rect x={806} y={150} width={8} height={650} fill={P.ink} /><rect x={640} y={530} width={340} height={8} fill={P.ink} />
    <Rays id={`${id}-r`} x={700} y={300} angle={-24} len={1300} n={4} color="#FFF1C8" o={0.12} />
    {/* # whiteboard with drawn doodles: a brain, arrows, a little shield */}
    <rect x={60} y={280} width={480} height={300} rx={10} fill="#FBFAF6" stroke="#9AA4AC" strokeWidth={8} />
    <path d="M140 420 q-10 -60 50 -70 q20 -40 70 -10 q50 -10 50 40 q30 30 -10 60 q-20 40 -70 20 q-60 20 -90 -40 Z" fill="none" stroke={P.clay} strokeWidth={6} />
    <path d="M330 420 L420 420 M400 400 L420 420 L400 440" stroke={P.ink} strokeWidth={6} fill="none" />
    <path d="M470 380 L500 392 Q500 440 470 460 Q440 440 440 392 Z" fill="none" stroke={P.green} strokeWidth={6} />
    {/* # plants + floor */}
    {[90, 560].map((x) => <g key={x} transform={`translate(${x} 1150)`}><rect x={-40} y={-90} width={80} height={90} rx={12} fill={P.clayD} />{[-26, 0, 26].map((d) => <ellipse key={d} cx={d} cy={-150} rx={22} ry={64} fill="#5A9A6A" transform={`rotate(${d} ${d} -110)`} />)}</g>)}
    <rect y={1150} width={SW} height={SH - 1150} fill={P.woodL} />
    {Array.from({ length: 8 }, (_, k) => <rect key={k} x={0} y={1180 + k * 96} width={SW} height={5} fill={P.wood} opacity={0.5} />)}
    {children}
  </g>
)
// # the market hall on listing day: cream hall, a giant price board, balconies, confetti cannons
const Hall: React.FC<{ id: string; board?: React.ReactNode; children?: React.ReactNode }> = ({ id, board, children }) => (
  <g>
    <defs><linearGradient id={`${id}-w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F7E9D2" /><stop offset="1" stopColor="#EAD3B2" /></linearGradient></defs>
    <rect width={SW} height={SH} fill={`url(#${id}-w)`} />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={k * 200 - 20} y={0} width={60} height={1300} fill="#FFFFFF" opacity={0.35} />)}
    <rect x={80} y={240} width={920} height={560} rx={20} fill="#1E1A16" stroke={P.brass} strokeWidth={10} />
    {board}
    {/* # balcony rails with tiny traders */}
    {[900, 1060].map((y) => <g key={y}><rect x={0} y={y} width={SW} height={18} fill={P.brassD} />{Array.from({ length: 14 }, (_, k) => <rect key={k} x={k * 80 + 10} y={y + 18} width={8} height={70} fill={P.brassD} />)}</g>)}
    {Array.from({ length: 10 }, (_, k) => <g key={k} transform={`translate(${60 + k * 105} ${890})`}><circle cx={0} cy={-40} r={16} fill={['#F2C9A0', '#8A5A3A', '#E0B088'][k % 3]} /><rect x={-16} y={-24} width={32} height={30} rx={8} fill={['#3A6AD0', P.clay, '#5A9A6A', P.ink][k % 4]} /></g>)}
    <rect y={1300} width={SW} height={SH - 1300} fill="#D9C09A" />
    {Array.from({ length: 7 }, (_, k) => <rect key={k} x={0} y={1330 + k * 90} width={SW} height={4} fill="#C4A880" />)}
    <LightPool id={`${id}-l`} x={540} y={1320} rx={560} ry={80} color="#FFFFFF" o={0.4} />
    {children}
  </g>
)
// # the accountant's room: dark green wall, a big desk, green banker's lamp, a giant open ledger, a door at right
const Office: React.FC<{ id: string; children?: React.ReactNode }> = ({ id, children }) => (
  <g>
    <rect width={SW} height={SH} fill="#2F5446" />
    {Array.from({ length: 8 }, (_, k) => <rect key={k} x={k * 140} y={0} width={4} height={1240} fill="#3E6A58" />)}
    <rect y={1000} width={SW} height={240} fill="#264538" />
    {/* # framed certificates + a clock */}
    {[[150, 300], [380, 280]].map(([x, y], k) => <g key={k}><rect x={x - 80} y={y - 60} width={160} height={120} rx={6} fill={P.woodL} /><rect x={x - 66} y={y - 46} width={132} height={92} fill={P.cream} /></g>)}
    <g transform="translate(620 300)"><circle r={70} fill={P.cream} stroke={P.wood} strokeWidth={10} /><path d="M0 0 L0 -46 M0 0 L32 14" stroke={P.ink} strokeWidth={8} strokeLinecap="round" /></g>
    {/* # the door (cash goes out of it) */}
    <rect x={820} y={520} width={220} height={720} rx={8} fill={P.wood} /><rect x={840} y={540} width={180} height={300} rx={6} fill={P.woodL} /><circle cx={1000} cy={900} r={12} fill={P.brass} />
    <rect y={1240} width={SW} height={SH - 1240} fill="#6A4A32" />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={0} y={1270 + k * 110} width={SW} height={5} fill="#5A3A22" />)}
    {children}
  </g>
)
// # the brass vault: round door swung open, warm spotlight on a pedestal
const Vault: React.FC<{ id: string; children?: React.ReactNode }> = ({ id, children }) => (
  <g>
    <rect width={SW} height={SH} fill="#3A2E28" />
    {Array.from({ length: 12 }, (_, k) => <rect key={k} x={k * 96} y={0} width={6} height={1320} fill="#4A3C34" />)}
    {/* # wall of safe-deposit boxes */}
    {Array.from({ length: 6 }, (_, r) => Array.from({ length: 9 }, (_, c) => <g key={`${r}${c}`}><rect x={20 + c * 116} y={160 + r * 150} width={104} height={136} rx={6} fill={P.brassD} opacity={0.55} /><circle cx={72 + c * 116} cy={228 + r * 150} r={8} fill={P.brass} /></g>))}
    <rect y={1320} width={SW} height={SH - 1320} fill="#5A463A" />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={0} y={1350 + k * 100} width={SW} height={4} fill="#4A3A30" />)}
    <path d="M440 0 L640 0 L860 1420 L220 1420 Z" fill="#FFE2A8" opacity={0.12} />
    {/* # pedestal */}
    <g transform="translate(540 1400)"><rect x={-130} y={-260} width={260} height={260} fill={P.cream} /><rect x={-160} y={-290} width={320} height={40} fill={P.creamD} /><rect x={-170} y={-10} width={340} height={30} fill={P.creamD} /></g>
    <LightPool id={`${id}-p`} x={540} y={1110} rx={300} ry={90} color="#FFE2A8" o={0.45} />
    {children}
  </g>
)

// ============================================================ 1: the record day + the tease (s1–s4)
const AnHook: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), raised = c('s1:raised'), b81 = c('s1:81'), market = c('s1:market')
  const s2 = c('s2'), biggest = c('s2:biggest'), history = c('s2:history')
  const s3 = c('s3'), one = c('s3:one'), share = c('s3:share'), controls = c('s3:controls'), s4 = c('s4'), story = c('s4:story')
  const shot = cut(f, [[s1, 'square'], [s3, 'case']])
  if (shot === 'square') {
    // # golden hour in the city: the giant screen flashes ANT, a counter climbs to $81 BILLION; gold coins rain on the crowd
    const climb = easeOut(span(f, b81 - 4, b81 + 16))
    const cam = camAt(f, [[s1, 540, 1000, 1], [b81, 540, 760, 1.12], [biggest, 540, 980, 1]], 30)
    return (
      <g>
        <Shot cam={cam}>
          <Square id="anh" screen={<g>
            <text x={520} y={430} textAnchor="middle" fill={P.brass} opacity={on(f, s1, 8)} style={{ font: '900 150px "Bebas Neue", "Inter"' }}>ANT</text>
            <path d={`M300 760 ${Array.from({ length: 12 }, (_, k) => `L${300 + k * 40} ${760 - k * 18 * on(f, raised, 30) - (k % 2) * 20}`).join(' ')}`} stroke={P.green} strokeWidth={10} fill="none" />
            {f >= b81 && <text x={520} y={640} textAnchor="middle" fill="#FFFFFF" style={{ font: '900 120px "Bebas Neue", "Inter"' }}>${Math.round(81 * climb)}B</text>}
          </g>}>
            {/* # crowd silhouettes watching */}
            {Array.from({ length: 14 }, (_, k) => <g key={k} transform={`translate(${30 + k * 76} ${1520 + (k % 3) * 40})`}><circle cy={-120} r={30} fill={['#5A3A2A', '#7A4A3A', '#3A2A20'][k % 3]} /><path d="M-40 0 Q-40 -90 0 -90 Q40 -90 40 0 Z" fill={[P.clayD, '#5A6A8A', '#6A8A5A', P.ink][k % 4]} /></g>)}
            {f >= market && Array.from({ length: 16 }, (_, k) => { const t = ((f - market) / 40 + k / 16) % 1; return <Coin key={k} x={60 + (k * 67) % 960} y={lerp(200, 1500, t)} s={0.5} /> })}
            {f >= history && <g opacity={on(f, history, 10)}>{Array.from({ length: 24 }, (_, k) => <rect key={k} x={(k * 47) % 1060} y={((f - history) * 6 + k * 70) % 1400} width={14} height={24} fill={[P.brass, P.clay, P.cream, P.green][k % 4]} transform={`rotate(${k * 30} ${(k * 47) % 1060} ${((f - history) * 6 + k * 70) % 1400})`} />)}</g>}
          </Square>
        </Shot>
        <Grade id="anh" tint="#FFB86B" tintO={0.08} vig={0.45} />
      </g>
    )
  }
  // # 'case': push into a dark glass case where ONE certificate glows on velvet — then its light pulls us back in time
  const cam = camAt(f, [[s3, 540, 1000, 1], [share, 540, 980, 1.2], [s4, 540, 980, 1.35]], 30)
  const flash = on(f, story, 10)
  return (
    <g>
      <Shot cam={cam}>
        <rect width={SW} height={SH} fill="#241C18" />
        <Rays id="anc-r" x={540} y={0} angle={0} len={1400} n={3} color="#FFE2A8" o={0.12} />
        {/* # velvet stand inside a glass case */}
        <rect x={190} y={620} width={700} height={760} rx={20} fill="#FFFFFF" opacity={0.08} stroke="#FFFFFF" strokeWidth={6} />
        <rect x={240} y={1060} width={600} height={320} fill="#7A2A2A" /><rect x={240} y={1060} width={600} height={30} fill="#9A3A3A" />
        <rect x={160} y={1380} width={760} height={60} fill={P.wood} />
        {f >= one - 4 && <Share x={540} y={940} s={1.3} r={-4} glow={on(f, one, 10) * (0.8 + 0.2 * on(f, controls, 8))} />}
        {/* # thin strings from the share out to the dark edges — it pulls the strings of the whole company */}
        {f >= controls && [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([dx, dy], k) => <path key={k} d={`M540 940 L${540 + dx * 700} ${940 + dy * 900}`} stroke={P.brass} strokeWidth={3} strokeDasharray={`${on(f, controls + k * 2, 10) * 1200} 1200`} opacity={0.7} />)}
      </Shot>
      {flash > 0 && <rect width={SW} height={SH} fill="#FFF1C8" opacity={0.6 * flash} />}
      <Grade id="anc" tint="#FFB86B" tintO={0.06} vig={0.6} />
    </g>
  )
}

// ============================================================ 2: 2021, the loft (s5–s6)
const AnLoft: React.FC<PieceProps> = ({ f, c }) => {
  const s5 = c('s5'), seven = c('s5:seven'), left = c('s5:left'), started = c('s5:started'), called = c('s5:called')
  const s6 = c('s6'), claude = c('s6:claude'), took = c('s6:took'), nine = c('s6:nine'), brought = c('s6:brought'), b33 = c('s6:33')
  // # seven people carry boxes into an empty loft, set laptops on a long table; their AI "takes off" —
  // # chat bubbles stream up from every laptop, then gold coin stacks rise along the table
  const cam = camAt(f, [[s5, 540, 1000, 1], [started, 540, 1080, 1.05], [s6, 540, 1000, 1], [brought, 540, 1120, 1.08]], 30)
  const TABLE = 1320
  return (
    <g>
      <Shot cam={cam}>
        <Loft id="anl">
          {/* # the calendar on the brick wall: 2021 */}
          <g transform="translate(300 700)"><rect x={-90} y={-80} width={180} height={170} rx={8} fill={P.cream} /><rect x={-90} y={-80} width={180} height={44} rx={8} fill={P.clay} />
            <text x={0} y={60} textAnchor="middle" fill={P.ink} opacity={on(f, s5, 8)} style={{ font: '900 70px "Bebas Neue", "Inter"' }}>2021</text></g>
          {FOUNDERS.map((who, k) => {
            const x = 110 + k * 145
            const w = walking(f, seven + k * 3, seven + k * 3 + 28, k < 4 ? -150 : 1230, x, 'smiling')
            const pose = w.pose ?? act(f, [[seven + k * 3 + 28, 'idle', 'smiling'], [started, 'type', 'thinking'], [took, k % 2 ? 'celebrate' : 'clapA', 'smiling', k % 2 ? undefined : 'clapB', 12]])
            return <Cast key={who} who={who} pose={{ ...pose }} at={AT(w.x, TABLE + 300, 0.95)} f={f} flip={k >= 4 && f < seven + k * 3 + 28} />
          })}
          {/* # the long table in front of them */}
          <rect x={30} y={TABLE} width={1020} height={30} rx={6} fill={P.wood} /><rect x={60} y={TABLE + 30} width={24} height={300} fill={P.wood} /><rect x={996} y={TABLE + 30} width={24} height={300} fill={P.wood} />
          {f >= started && FOUNDERS.map((_, k) => <Laptop key={k} x={110 + k * 145} y={TABLE} s={0.6} lit={on(f, started + k * 2, 8)} />)}
          {f < started && f >= left && <g opacity={1 - on(f, started, 8)}>{[300, 700].map((x) => <rect key={x} x={x - 60} y={TABLE - 90} width={120} height={90} rx={6} fill="#E8C58E" stroke="#C99E62" strokeWidth={4} />)}</g>}
          {/* # chat bubbles stream up from the laptops when "Claude took off" */}
          {f >= claude && Array.from({ length: 18 }, (_, k) => { const t = ((f - claude) / 50 + k / 18) % 1; const x = 110 + (k % 7) * 145 + Math.sin(k) * 20; return <g key={k} opacity={(1 - t) * on(f, claude, 10)}><rect x={x - 40} y={lerp(TABLE - 120, 200, t)} width={80} height={44} rx={22} fill={k % 2 ? P.clay : P.cream} /><path d={`M${x - 10} ${lerp(TABLE - 120, 200, t) + 44} l-6 14 l18 -14 Z`} fill={k % 2 ? P.clay : P.cream} /></g> })}
          {/* # coins rise on the table for "33 billion" */}
          {f >= brought && FOUNDERS.map((_, k) => <Stack key={k} x={110 + k * 145} y={TABLE - 6} n={Math.min(7, (f - brought) / 4 - k * 0.5)} s={0.6} />)}
          {f >= b33 && <Tag f={f} at={b33} x={540} y={980} text="$33B" color={P.brass} ink={P.ink} s={1.3} />}
          {f >= called && f < s6 && null}{f >= nine && f < nine - 1 && null}
        </Loft>
      </Shot>
      <Grade id="anl" tint="#FFB86B" tintO={0.08} vig={0.45} />
    </g>
  )
}

// ============================================================ 3: listing day (s7–s9)
const AnBell: React.FC<PieceProps> = ({ f, c }) => {
  const s7 = c('s7'), nov = c('s7:november'), listed = c('s7:listed'), priced = c('s7:priced'), p83 = c('s7:83')
  const s8 = c('s8'), first = c('s8:first'), p111 = c('s8:111'), closing = c('s8:closing'), p97 = c('s8:97')
  const s9 = c('s9'), worth = c('s9:worth'), t18 = c('s9:18'), only = c('s9:only'), six = c('s9:six'), more = c('s9:more')
  const shot = cut(f, [[s7, 'hall'], [s9, 'skyline']])
  if (shot === 'hall') {
    // # the market hall: a bell rings, the board shows the price — 83, then 111.50 with a green rocket line, then 97 at the closing bell
    const price = f >= p97 ? '97.17' : f >= p111 ? '111.50' : f >= p83 ? '83.00' : ''
    const line = Math.max(0, Math.min(1, (f - first) / 30))
    const cam = camAt(f, [[s7, 540, 1000, 1], [priced, 540, 760, 1.15], [s8, 540, 900, 1.05]], 30)
    const ring = f >= listed && f < listed + 30
    return (
      <g>
        <Shot cam={cam}>
          <Hall id="anb" board={<g>
            <text x={170} y={380} fill={P.brass} style={{ font: '900 110px "Bebas Neue", "Inter"' }}>ANT</text>
            {price && <text x={910} y={380} textAnchor="end" fill={f >= p97 ? P.green : '#FFFFFF'} style={{ font: '900 120px "Bebas Neue", "Inter"' }}>${price}</text>}
            {f >= first && <path d={`M150 720 L330 700 L480 ${720 - 260 * Math.min(1, line * 2)} L640 ${720 - 230 * Math.min(1, line * 1.5)} L800 ${f >= closing ? 600 : 520} L930 ${f >= closing ? 610 : 540}`} stroke={P.green} strokeWidth={10} fill="none" strokeLinejoin="round" />}
            {f >= first && <path d="M150 720 L930 720" stroke="#FFFFFF" strokeWidth={3} strokeDasharray="12 10" opacity={0.5} />}
          </g>}>
            {/* # the brass bell on a stand */}
            <g transform={`translate(540 1180) rotate(${ring ? 14 * Math.sin((f - listed) * 0.9) * (1 - (f - listed) / 30) : 0})`}>
              <path d="M-90 0 Q-90 -150 0 -160 Q90 -150 90 0 Z" fill={P.brass} stroke={P.brassD} strokeWidth={6} /><rect x={-110} y={-6} width={220} height={22} rx={8} fill={P.brassD} /><circle cx={0} cy={26} r={18} fill={P.brassD} />
            </g>
            <rect x={500} y={1210} width={80} height={120} fill={P.wood} />
            {[0, 1, 2, 3].map((k) => <Cast key={k} who={FOUNDERS[k * 2]} pose={act(f, [[s7, 'idle', 'smiling'], [listed, k % 2 ? 'celebrate' : 'clapA', 'smiling', k % 2 ? undefined : 'clapB', 12]])} at={AT(150 + k * 260 + (k > 1 ? 40 : 0), 1700, 0.9)} f={f} flip={k > 1} />)}
            {f >= listed && Array.from({ length: 30 }, (_, k) => <rect key={k} x={(k * 37) % 1080} y={((f - listed) * 7 + k * 60) % 1500} width={14} height={26} fill={[P.brass, P.clay, P.cream, P.green][k % 4]} transform={`rotate(${k * 33} ${(k * 37) % 1080} ${((f - listed) * 7 + k * 60) % 1500})`} />)}
            {f >= nov && f < nov - 1 && null}
          </Hall>
        </Shot>
        <Grade id="anb" tint="#FFD9A0" tintO={0.06} vig={0.4} />
      </g>
    )
  }
  // # 'skyline': the seven biggest US companies as seven towers at dusk; Anthropic's tower rises to 1.8T, six taller ones stay ahead
  const rise = easeOut(span(f, worth - 6, t18 + 16))
  const towers = [1500, 1400, 1300, 1220, 1150, 1080]
  const cam = camAt(f, [[s9, 540, 1000, 1], [six, 540, 900, 1.02]], 30)
  return (
    <g>
      <Shot cam={cam}>
        <defs><linearGradient id="ans-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E08A6A" /><stop offset="1" stopColor="#FFD9A0" /></linearGradient></defs>
        <rect width={SW} height={SH} fill="url(#ans-s)" />
        <circle cx={860} cy={420} r={90} fill="#FFF1C8" />
        {towers.map((h, k) => <g key={k} opacity={0.55 + 0.45 * on(f, only + k * 2, 8)}>
          <rect x={30 + k * 128} y={1700 - h} width={110} height={h} fill={['#7A5A6A', '#6A5A7A', '#5A6A7A', '#7A6A5A', '#6A7A6A', '#7A5A5A'][k]} />
          {Array.from({ length: Math.floor(h / 90) }, (_, j) => <rect key={j} x={46 + k * 128} y={1730 - h + j * 90} width={78} height={40} rx={4} fill="#FFE7C0" opacity={0.55} />)}
        </g>)}
        {/* # Anthropic's tower, in clay, rising */}
        <g>
          <rect x={800} y={1700 - 1000 * rise} width={160} height={1000 * rise} fill={P.clay} stroke={P.clayD} strokeWidth={6} />
          {Array.from({ length: Math.floor(11 * rise) }, (_, j) => <rect key={j} x={824} y={1740 - 1000 * rise + j * 90} width={112} height={44} rx={4} fill={P.cream} opacity={0.8} />)}
          <path d={`M800 ${1700 - 1000 * rise} L880 ${1600 - 1000 * rise} L960 ${1700 - 1000 * rise} Z`} fill={P.clayD} />
        </g>
        {f >= t18 && <Tag f={f} at={t18} x={880} y={1700 - 1000 * rise - 200} text="$1.8T" color={P.brass} ink={P.ink} s={1.2} />}
        <rect y={1700} width={SW} height={SH - 1700} fill="#5A4A44" />
        {f >= more && f < more - 1 && null}
      </Shot>
      <Grade id="ans" tint="#FFB86B" tintO={0.08} vig={0.45} />
    </g>
  )
}

// ============================================================ 4: the books (s10–s12)
const AnBooks: React.FC<PieceProps> = ({ f, c }) => {
  const s10 = c('s10'), filing = c('s10:filing'), loss = c('s10:loss'), l104 = c('s10:104')
  const s11 = c('s11'), b94 = c('s11:94'), accounting = c('s11:accounting'), signed = c('s11:signed'), cash = c('s11:cash'), door = c('s11:door')
  const s12 = c('s12'), publicW = c('s12:public'), seven = c('s12:7'), shares = c('s12:shares')
  const shot = cut(f, [[s10, 'ledger'], [s12, 'split']])
  if (shot === 'ledger') {
    // # the green-lamp office: a giant ledger opens, a red −104 appears; most of it is paper (signed contracts piling up),
    // # only a small bundle of cash walks out the door
    const cam = camAt(f, [[s10, 540, 1050, 1], [l104, 480, 1000, 1.1], [s11, 540, 1050, 1], [cash, 760, 1050, 1.08]], 30)
    const paper = Math.min(14, Math.max(0, (f - accounting) / 2))
    const cashOut = easeInOut(span(f, cash, door + 16))
    return (
      <g>
        <Shot cam={cam}>
          <Office id="ano">
            {/* # the desk + banker's lamp + ledger */}
            <rect x={40} y={1180} width={760} height={40} rx={8} fill={P.wood} /><rect x={70} y={1220} width={700} height={300} fill={P.woodL} />
            <g transform="translate(160 1180)"><rect x={-8} y={-150} width={16} height={150} fill={P.brassD} /><path d="M-90 -150 L90 -150 L60 -210 L-60 -210 Z" fill="#3FA06A" /></g>
            <LightPool id="ano-lamp" x={300} y={1150} rx={300} ry={120} color="#FFE7A0" o={0.35} />
            <g transform={`translate(360 1150) scale(${0.6 + 0.4 * on(f, filing, 12)})`}>
              <path d="M-280 0 L-280 -360 Q-140 -390 0 -350 Q140 -390 280 -360 L280 0 Q140 -30 0 10 Q-140 -30 -280 0 Z" fill={P.cream} stroke={P.creamD} strokeWidth={6} />
              <path d="M0 -350 L0 10" stroke={P.creamD} strokeWidth={6} />
              {Array.from({ length: 7 }, (_, k) => <rect key={k} x={-250} y={-320 + k * 40} width={200} height={10} rx={5} fill={P.creamD} />)}
              {f >= l104 && <text x={140} y={-140} textAnchor="middle" fill={P.red} opacity={on(f, l104, 8)} style={{ font: '900 120px "Bebas Neue", "Inter"' }}>−$104B</text>}
            </g>
            {/* # signed contracts pile up (the 94 billion is paper) */}
            {Array.from({ length: Math.floor(paper) }, (_, k) => <g key={k} transform={`translate(${720 + (k % 2) * 8} ${1170 - k * 18}) rotate(${(k % 3) - 1})`}><rect x={-90} y={-14} width={180} height={16} fill={P.cream} stroke={P.creamD} strokeWidth={2} /><path d="M40 -8 q10 -8 20 0 t20 0" stroke={P.ink} strokeWidth={2} fill="none" /></g>)}
            {f >= b94 && <Tag f={f} at={b94} x={720} y={860} text="$94B" color={P.cream} ink={P.ink} s={1.1} />}
            {/* # a small bundle of cash on legs walking out the door */}
            {f >= cash - 4 && <g transform={`translate(${lerp(640, 960, cashOut)} 1440)`} opacity={1 - span(f, door + 10, door + 18)}>
              <rect x={-50} y={-40} width={100} height={50} rx={6} fill="#7BC47F" stroke="#3E8A4A" strokeWidth={4} /><circle cx={0} cy={-15} r={12} fill="#A8DCA8" />
              <path d={`M-20 10 L${-26 + 10 * Math.sin((f - cash) / 2)} 46 M20 10 L${26 - 10 * Math.sin((f - cash) / 2)} 46`} stroke={P.ink} strokeWidth={6} strokeLinecap="round" /></g>}
            {f >= signed && f < signed - 1 && null}{f >= loss && f < loss - 1 && null}
          </Office>
        </Shot>
        <Grade id="ano" tint="#C8F0D0" tintO={0.05} vig={0.5} />
      </g>
    )
  }
  // # 'split': 100 share tokens on a big table — the crowd at the front rail can reach only 7 of them
  const cam = camAt(f, [[s12, 540, 1000, 1]], 30)
  return (
    <g>
      <Shot cam={cam}>
        <Hall id="ant" board={<g><text x={170} y={420} fill={P.brass} style={{ font: '900 110px "Bebas Neue", "Inter"' }}>ANT</text><text x={910} y={420} textAnchor="end" fill={P.green} style={{ font: '900 120px "Bebas Neue", "Inter"' }}>$97.17</text><path d="M150 700 L330 690 L480 470 L640 500 L800 600 L930 610" stroke={P.green} strokeWidth={10} fill="none" /></g>}>
          <rect x={80} y={980} width={920} height={40} rx={8} fill={P.wood} />
          {Array.from({ length: 100 }, (_, k) => {
            const col = k % 20, row = Math.floor(k / 20), pub = k >= 93
            return <circle key={k} cx={120 + col * 44} cy={760 + row * 44} r={18} fill={pub && f >= seven ? P.green : P.brass} stroke={P.brassD} strokeWidth={3} opacity={on(f, s12 + k * 0.2, 6)} />
          })}
          {/* # the public crowd behind a rope */}
          <path d="M60 1240 L1020 1240" stroke="#9A2A2A" strokeWidth={14} strokeLinecap="round" />
          {[60, 1020].map((x) => <rect key={x} x={x - 12} y={1180} width={24} height={110} fill={P.brass} />)}
          {Array.from({ length: 12 }, (_, k) => <g key={k} transform={`translate(${60 + k * 88} ${1560 + (k % 2) * 30})`}><circle cy={-150} r={34} fill={['#F2C9A0', '#8A5A3A', '#E0B088'][k % 3]} /><path d="M-46 0 Q-46 -110 0 -110 Q46 -110 46 0 Z" fill={['#3A6AD0', P.clay, '#5A9A6A', P.ink, '#9A6AE8'][k % 5]} />
            {f >= seven && k % 2 === 0 && <circle cx={30} cy={-150} r={16} fill={P.green} stroke={P.brassD} strokeWidth={3} opacity={on(f, seven + k, 8)} />}</g>)}
          {f >= seven && <Tag f={f} at={seven} x={540} y={1120} text="7%" color={P.green} ink={P.ink} s={1.2} />}
          {f >= publicW && f < publicW - 1 && null}{f >= shares && f < shares - 1 && null}
        </Hall>
      </Shot>
      <Grade id="ant" tint="#FFD9A0" tintO={0.06} vig={0.45} />
    </g>
  )
}

// ============================================================ 5: the reveal in the vault (s13–s15)
const AnVault: React.FC<PieceProps> = ({ f, c }) => {
  const s13 = c('s13'), strange = c('s13:strange'), seven = c('s13:seven'), hold = c('s13:hold'), together = c('s13:together')
  const s14 = c('s14'), carries = c('s14:carries'), v501 = c('s14:501'), votes = c('s14:votes')
  const s15 = c('s15'), millions = c('s15:millions'), founders = c('s15:founders'), decide = c('s15:decide'), goes = c('s15:goes')
  const shot = cut(f, [[s13, 'vault'], [s15, 'wheel']])
  if (shot === 'vault') {
    // # the vault door swings open: the one share on the pedestal; seven founders gather round and all put a hand on it;
    // # a brass vote gauge swings past half to 50.1%
    const door = easeInOut(span(f, s13, strange + 10))
    const needle = lerp(-90, 90 * (50.1 / 50 - 1) + 1.8, easeOut(span(f, carries, v501 + 10)))
    const cam = camAt(f, [[s13, 540, 1000, 1], [hold, 540, 1080, 1.08], [s14, 540, 900, 1.05]], 30)
    return (
      <g>
        <Shot cam={cam}>
          <Vault id="anv">
            <Share x={540} y={1000} s={0.9} glow={1} />
            {FOUNDERS.map((who, k) => {
              const ang = -1 + (k / 6) * 2
              const x = 540 + ang * 400, y = 1700 + Math.abs(ang) * -60
              return f >= seven + k * 2 && <Cast key={who} who={who} pose={act(f, [[seven + k * 2, 'idle', 'smiling'], [together, 'reachUp', 'smiling']])} at={AT(x, y, 0.82)} f={f} flip={ang > 0} o={on(f, seven + k * 2, 8)} />
            })}
            {/* # the vote gauge above */}
            {f >= carries - 6 && <g transform="translate(540 520)" opacity={on(f, carries - 6, 10)}>
              <path d="M-260 0 A260 260 0 0 1 260 0" fill="none" stroke={P.cream} strokeWidth={40} />
              <path d="M0 -260 A260 260 0 0 1 260 0" fill="none" stroke={P.clay} strokeWidth={40} opacity={on(f, v501, 10)} />
              <path d="M0 0 L0 -230" stroke={P.brass} strokeWidth={14} strokeLinecap="round" transform={`rotate(${needle})`} /><circle r={26} fill={P.brass} />
            </g>}
            {f >= v501 && <Tag f={f} at={v501} x={540} y={640} text="50.1%" color={P.brass} ink={P.ink} s={1.25} />}
            {/* # the big round vault door swinging open at the right */}
            <g transform={`translate(${lerp(540, 1240, door)} 900) scale(${lerp(1, 0.5, door)} 1)`}><circle r={520} fill={P.steel} stroke={P.steelD} strokeWidth={24} />{[0, 60, 120].map((a) => <rect key={a} x={-14} y={-300} width={28} height={600} fill={P.steelD} transform={`rotate(${a})`} />)}<circle r={90} fill={P.steelD} /></g>
            {f >= strange && f < strange - 1 && null}{f >= votes && f < votes - 1 && null}
          </Vault>
        </Shot>
        <Grade id="anv" tint="#FFC890" tintO={0.08} vig={0.55} />
      </g>
    )
  }
  // # 'wheel': a great ship labelled by nothing but its clay sails sails on; thousands of small owners crowd the deck,
  // # but the ship's wheel is linked to the share, and the founders turn it
  const turn = 30 * easeInOut(span(f, decide - 4, goes + 20))
  const cam = camAt(f, [[s15, 540, 1000, 1], [founders, 640, 1060, 1.1]], 30)
  return (
    <g>
      <Shot cam={cam}>
        <defs><linearGradient id="anw-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F2A65A" /><stop offset="1" stopColor="#FFE1B0" /></linearGradient></defs>
        <rect width={SW} height={SH} fill="url(#anw-s)" />
        <rect y={1260} width={SW} height={SH - 1260} fill="#3A7AA0" />
        {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${k * 150 - 40} ${1320 + (k % 3) * 120} q40 -20 80 0`} stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={0.5} />)}
        {/* # ship */}
        <path d="M60 1180 L1020 1180 L920 1400 L160 1400 Z" fill={P.wood} stroke="#5E3620" strokeWidth={8} />
        <rect x={520} y={360} width={20} height={830} fill="#5E3620" />
        <path d="M540 380 Q820 600 540 900 Z" fill={P.clay} /><path d="M520 420 Q280 620 520 860 Z" fill={P.cream} />
        {/* # many small owners on deck, each holding a tiny green share */}
        {Array.from({ length: 16 }, (_, k) => <g key={k} transform={`translate(${110 + k * 52} ${1180})`} opacity={on(f, millions + k, 6)}><circle cy={-70} r={16} fill={['#F2C9A0', '#8A5A3A', '#E0B088'][k % 3]} /><path d="M-18 0 Q-18 -54 0 -54 Q18 -54 18 0 Z" fill={['#3A6AD0', P.clay, '#5A9A6A', P.ink][k % 4]} /><circle cx={16} cy={-40} r={8} fill={P.green} /></g>)}
        {/* # the wheel at the stern with the share fixed at its hub; founders turning it */}
        <g transform={`translate(900 1000) rotate(${turn})`}><circle r={110} fill="none" stroke="#5E3620" strokeWidth={16} />{Array.from({ length: 8 }, (_, k) => <rect key={k} x={-6} y={-140} width={12} height={280} fill="#5E3620" transform={`rotate(${k * 22.5})`} />)}</g>
        <g transform="translate(900 1000) scale(0.35)"><Share x={0} y={0} glow={1} /></g>
        {[0, 1].map((k) => <Cast key={k} who={FOUNDERS[k * 3]} pose={act(f, [[s15, 'idle', 'smiling'], [decide, 'pull', 'smiling']])} at={AT(760 + k * 260, 1200, 0.7)} f={f} flip={k === 1} />)}
      </Shot>
      <Grade id="anw" tint="#FFB86B" tintO={0.08} vig={0.45} />
    </g>
  )
}

// ============================================================ 6: the twist (s16–s17)
const AnEnd: React.FC<PieceProps> = ({ f, c }) => {
  const s16 = c('s16'), twist = c('s16:twist'), s17 = c('s17'), money = c('s17:money'), not = c('s17:not'), say = c('s17:say')
  // # back in the city square at dusk: YOU hold a share certificate; coins drop out of it into your hand (the money) —
  // # but behind the glass of the tower lobby, a ballot box with a brass padlock (the say)
  const cam = camAt(f, [[s16, 540, 1000, 1], [money, 420, 1100, 1.1], [not, 700, 1050, 1.12]], 30)
  const coins = f < money ? 0 : Math.min(6, Math.floor((f - money) / 3))
  return (
    <g>
      <Shot cam={cam}>
        <Square id="ane" screen={<text x={520} y={600} textAnchor="middle" fill={P.brass} style={{ font: '900 160px "Bebas Neue", "Inter"' }}>ANT</text>}>
          {/* # the tower lobby window with the locked ballot box */}
          <rect x={600} y={1040} width={360} height={340} rx={10} fill="#FFE7C0" stroke={P.ink} strokeWidth={8} />
          <g transform="translate(780 1300)" opacity={on(f, not - 6, 10)}>
            <rect x={-90} y={-120} width={180} height={120} rx={8} fill={P.clay} /><rect x={-40} y={-128} width={80} height={14} rx={4} fill={P.ink} />
            <path d="M-40 -170 L-12 -130" stroke={P.cream} strokeWidth={14} /><rect x={-40} y={-200} width={60} height={40} fill={P.cream} transform="rotate(-20 -10 -180)" />
            <g transform="translate(70 -40)"><rect x={-26} y={-10} width={52} height={44} rx={6} fill={P.brass} /><path d="M-16 -10 Q-16 -40 0 -40 Q16 -40 16 -10" stroke={P.brassD} strokeWidth={8} fill="none" /></g>
          </g>
          <rect x={600} y={1040} width={360} height={340} rx={10} fill="#FFFFFF" opacity={0.15} />
        </Square>
        <rect width={SW} height={SH} fill="#7A3A5A" opacity={0.12} />
        <Cast who="hero" pose={act(f, [[s16, 'idle', 'smiling'], [money, 'hold', 'smiling'], [not, 'shrug', 'thinking']])} at={AT(330, 1640, 1.2)} f={f} />
        <g transform="translate(330 1180) scale(0.45)"><Share x={0} y={0} glow={on(f, twist, 10)} /></g>
        {Array.from({ length: coins }, (_, k) => <Coin key={k} x={300 + (k % 3) * 30} y={1330 - Math.floor(k / 3) * 14} s={0.5} />)}
        {f >= say && f < say - 1 && null}{f >= s17 && f < s17 - 1 && null}
      </Shot>
      <Grade id="ane" tint="#FFB86B" tintO={0.1} vig={0.5} />
    </g>
  )
}

export const STORYANTH = [
  makePiece('an-hook', 'Anthropic hook: a city square at golden hour, a giant tower screen flashes ANT and climbs to $81B while coins and confetti rain on the crowd; then a push into a dark glass case where one glowing share certificate pulls golden strings', {
    canvas: 'tall', mood: 'light', Component: AnHook,
    beats: [...beat('s1', ['', 'raised', '81', 'market']), ...beat('s2', ['', 'biggest', 'history']), ...beat('s3', ['', 'one', 'share', 'controls']), ...beat('s4', ['', 'story'])],
    scenes: [
      { at: 's1', name: 'city square with a giant screen', drawn: ['towers', 'giant market screen', 'price line', 'crowd', 'street lamps', 'falling coins', 'confetti'] },
      { at: 's3', name: 'glass case with one share', drawn: ['glass case', 'velvet stand', 'glowing share certificate', 'golden strings', 'spotlight'] },
    ],
    sfx: [] }),
  makePiece('an-loft', 'Anthropic origin: 2021, seven people carry boxes into a brick loft with an arched window, set up laptops on a long table; chat bubbles stream up from every laptop as their AI takes off, then coin stacks rise ($33B)', {
    canvas: 'tall', mood: 'light', Component: AnLoft,
    beats: [...beat('s5', ['', 'seven', 'left', 'started', 'called']), ...beat('s6', ['', 'claude', 'took', 'nine', 'brought', '33'])],
    scenes: [{ at: 's5', name: '2021 start-up loft', drawn: ['brick wall', 'arched window with city', 'whiteboard doodles', 'plants', 'long table', 'laptops', 'seven founders', 'calendar 2021'] }],
    sfx: [] }),
  makePiece('an-bell', 'Anthropic listing day: a bright market hall, a brass bell rings and confetti flies, the big board shows $83.00, then $111.50 with a green rocket line, then $97.17 at the close; then a dusk skyline of seven towers where the clay Anthropic tower rises to $1.8T beside six taller ones', {
    canvas: 'tall', mood: 'light', Component: AnBell,
    beats: [...beat('s7', ['', 'november', 'listed', 'nasdaq', 'priced', '83']), ...beat('s8', ['', 'first', '111', '50', 'by', 'closing', '97']), ...beat('s9', ['', 'worth', '18', 'only', 'six', 'more'])],
    scenes: [
      { at: 's7', name: 'market hall on listing day', drawn: ['giant price board', 'green price line', 'brass bell', 'balconies with traders', 'founders cheering', 'confetti'] },
      { at: 's9', name: 'skyline of the seven biggest companies', drawn: ['six tall towers', 'clay Anthropic tower', 'dusk sky', 'sun'] },
    ],
    sfx: [['s7:listed', 'ding', 0.3]] }),
  makePiece('an-books', 'Anthropic books: in a green-lamp office a giant ledger opens to −$104B; signed contracts pile up ($94B of paper) while only a small bundle of cash walks out the door; then 100 share tokens on a table, the public crowd behind a rope gets just 7 of them', {
    canvas: 'tall', mood: 'light', Component: AnBooks,
    beats: [...beat('s10', ['', 'filing', 'loss', '104', 'months']), ...beat('s11', ['', '94', 'accounting', 'signed', 'cash', 'door']), ...beat('s12', ['', 'public', '7', 'shares'])],
    scenes: [
      { at: 's10', name: 'accountant\'s office', drawn: ['green wall', 'framed certificates', 'clock', 'desk', 'banker\'s lamp', 'giant ledger', 'contract pile', 'door', 'walking cash bundle'] },
      { at: 's12', name: 'share tokens and the public', drawn: ['100 share tokens', 'table', 'velvet rope', 'crowd', 'price board hall'] },
    ],
    sfx: [] }),
  makePiece('an-vault', 'Anthropic reveal: the round vault door swings open on one share on a pedestal; seven founders gather and all reach for it; a brass vote gauge swings to 50.1%; then a ship with clay sails full of small owners — but the wheel is fixed to the share and the founders steer', {
    canvas: 'tall', mood: 'light', Component: AnVault,
    beats: [...beat('s13', ['', 'strange', 'seven', 'hold', 'together']), ...beat('s14', ['', 'carries', '501', 'all', 'votes']), ...beat('s15', ['', 'millions', 'own', 'anthropic', 'founders', 'decide', 'goes'])],
    scenes: [
      { at: 's13', name: 'brass vault', drawn: ['round vault door', 'safe-deposit wall', 'pedestal', 'glowing share', 'seven founders', 'vote gauge'] },
      { at: 's15', name: 'ship at sea', drawn: ['ship with clay sails', 'small owners on deck', 'ship wheel with the share', 'founders steering', 'waves'] },
    ],
    sfx: [] }),
  makePiece('an-end', 'Anthropic twist: back in the city square at dusk, you hold a share and coins drop into your hand — but behind the tower lobby glass sits a ballot box with a brass padlock', {
    canvas: 'tall', mood: 'light', Component: AnEnd,
    beats: [...beat('s16', ['', 'twist']), ...beat('s17', ['', 'money', 'not', 'say'])],
    scenes: [{ at: 's16', name: 'city square at dusk', drawn: ['tower screen', 'lobby window', 'locked ballot box', 'you with a share', 'coins', 'street lamps'] }],
    sfx: [] }),
]
