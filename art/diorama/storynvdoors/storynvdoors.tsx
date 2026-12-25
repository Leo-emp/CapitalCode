// ============================================================
// STORY SHORT — "What Happens to Nvidia Now That Jensen Is Gone"
// (2026-11-21, job 20261121-0749_what-happens-to-nvidia-now-that-jensen-is-gone).
// Storytelling device: THREE DOORS — after the founder walks out, a long corridor holds three doors;
// each opens onto a real company's past (stall / founder returns / successor soars), then we come
// back to Nvidia standing in front of all three (owner 2026-11-21: every video its own storytelling;
// "what will happen to Nvidia next … very good storytelling"). Different from the Nov 17 night-ship Short.
// Own art direction: a warm walnut-and-amber corridor with brass doors and chip-green light; each door
// opens onto its own world (beige 2000 office, a coffee-house street, a fairytale park, a sky of clouds,
// a chip factory). Jensen = the owner-approved Famous drawing; other executives are generic cast
// (no likenesses). No logos, no top labels; numbers only on doors/calendars/screens when spoken; 1–3 SFX.
// Sourced: Nvidia press release + 8-K (Nov 12 2026), TechCrunch (as much as 19%), GeekWire 2016,
// Fortune 2016 + 2022 (boomerang CEOs).
// ============================================================
import React from 'react'
import { on, span, easeOut, easeInOut, lerp } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, camAt, Cast, cut, FLOOR, Grade, LightPool, Rays, Shot, SW, SH, Tag, walking, type At } from '../story/kit'
import { Famous } from '../../covers/v2/famous'

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
const AT = (x: number, y = FLOOR, scale = 1.1): At => ({ x, y, scale })

// ------------------------------------------------------------ palette
const P = {
  walnut: '#5A3A24', walnutD: '#3E2616', walnutL: '#7A5232', amber: '#FFB547', amberL: '#FFE2A8', brass: '#D9A441', brassD: '#A87A22', chip: '#76B900', chipD: '#4E7E00',
  cream: '#FFF4E2', ink: '#221A14', red: '#D9473A', green: '#3FB06A', beige: '#E8DCC0', sky: '#9AD4F2', steel: '#B9C3CB', steelD: '#7E8A94',
}

// ============================================================ props
// # the leather CEO chair (empty unless someone is drawn in it)
const Chair: React.FC<{ x: number; y: number; s?: number; turn?: number; glow?: number }> = ({ x, y, s = 1, turn = 0, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * (1 - 0.3 * turn)} ${s})`}>
    {glow > 0 && <ellipse cx={0} cy={-200} rx={260} ry={300} fill={P.amberL} opacity={0.25 * glow} />}
    <rect x={-10} y={-120} width={20} height={120} fill="#2A2A2A" /><path d="M-90 0 L90 0 M0 0 L-60 30 M0 0 L60 30" stroke="#2A2A2A" strokeWidth={12} strokeLinecap="round" />
    <rect x={-120} y={-200} width={240} height={90} rx={30} fill="#3A2418" />
    <rect x={-110} y={-480} width={220} height={300} rx={60} fill="#4A2E1E" /><rect x={-80} y={-450} width={160} height={240} rx={40} fill="#5A3A26" />
    <rect x={-150} y={-260} width={40} height={110} rx={16} fill="#3A2418" /><rect x={110} y={-260} width={40} height={110} rx={16} fill="#3A2418" />
  </g>
)
// # a chip (green board, gold pins)
const Chip: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: 6 }, (_, k) => <g key={k}><rect x={-62 + k * 22} y={-90} width={8} height={20} fill={P.brass} /><rect x={-62 + k * 22} y={70} width={8} height={20} fill={P.brass} /><rect x={-90} y={-62 + k * 22} width={20} height={8} fill={P.brass} /><rect x={70} y={-62 + k * 22} width={20} height={8} fill={P.brass} /></g>)}
    <rect x={-72} y={-72} width={144} height={144} rx={12} fill="#1E2A1E" /><rect x={-46} y={-46} width={92} height={92} rx={8} fill={P.chip} /><rect x={-26} y={-26} width={52} height={52} rx={4} fill={P.chipD} />
  </g>
)
// # a brass-framed door with a number plate; `open` swings it (0–1); `light` = colour spilling out
const Door: React.FC<{ x: number; y: number; n: string; open?: number; light?: string; s?: number }> = ({ x, y, n, open = 0, light = P.amberL, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-120} y={-470} width={240} height={470} fill={light} opacity={0.4 + 0.6 * open} />
    {open > 0 && <path d={`M-120 0 L120 0 L${120 + 300 * open} 140 L${-120 - 300 * open} 140 Z`} fill={light} opacity={0.35 * open} />}
    <rect x={-140} y={-490} width={280} height={490} fill="none" stroke={P.brass} strokeWidth={16} />
    <g transform={`translate(-120 0) scale(${1 - 0.85 * open} 1)`}><rect x={0} y={-470} width={240} height={470} fill={P.walnutL} /><rect x={24} y={-440} width={192} height={180} rx={8} fill={P.walnut} /><rect x={24} y={-230} width={192} height={200} rx={8} fill={P.walnut} /><circle cx={210} cy={-230} r={12} fill={P.brass} /></g>
    <rect x={-50} y={-560} width={100} height={60} rx={10} fill={P.brass} />
    <text x={0} y={-514} textAnchor="middle" fill={P.ink} style={{ font: '900 56px "Bebas Neue", "Inter"' }}>{n}</text>
  </g>
)
// # a wall calendar showing a year
const Cal: React.FC<{ x: number; y: number; year: string; s?: number; o?: number }> = ({ x, y, year, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-90} y={-80} width={180} height={170} rx={8} fill={P.cream} stroke={P.walnut} strokeWidth={4} /><rect x={-90} y={-80} width={180} height={44} rx={8} fill={P.red} />
    <text x={0} y={60} textAnchor="middle" fill={P.ink} style={{ font: '900 70px "Bebas Neue", "Inter"' }}>{year}</text>
  </g>
)

// ------------------------------------------------------------ sets
// # the corridor of doors: walnut panelling, amber sconces, a long runner rug in perspective, three brass doors
const Corridor: React.FC<{ id: string; opens?: [number, number, number]; children?: React.ReactNode }> = ({ id, opens = [0, 0, 0], children }) => (
  <g>
    <rect width={SW} height={SH} fill={P.walnutD} />
    {Array.from({ length: 9 }, (_, k) => <rect key={k} x={k * 130} y={0} width={110} height={1300} rx={6} fill={P.walnut} opacity={0.7} />)}
    <rect y={0} width={SW} height={140} fill="#2A1A0E" />
    {[200, 540, 880].map((x) => <g key={x}><rect x={x - 6} y={140} width={12} height={80} fill={P.brassD} /><path d={`M${x - 50} 220 L${x + 50} 220 L${x + 30} 290 L${x - 30} 290 Z`} fill={P.amberL} /></g>)}
    {[200, 540, 880].map((x) => <LightPool key={x} id={`${id}-sc${x}`} x={x} y={330} rx={170} ry={200} color={P.amberL} o={0.25} />)}
    <rect y={1300} width={SW} height={SH - 1300} fill="#4A2E1E" />
    <path d="M380 1300 L700 1300 L980 1920 L100 1920 Z" fill={P.chipD} opacity={0.9} /><path d="M420 1300 L660 1300 L900 1920 L180 1920 Z" fill="none" stroke={P.brass} strokeWidth={6} />
    <Door x={200} y={1300} n="1" open={opens[0]} light="#E8E0C8" s={0.95} />
    <Door x={540} y={1300} n="2" open={opens[1]} light="#FFD9A0" s={0.95} />
    <Door x={880} y={1300} n="3" open={opens[2]} light="#BFE8FF" s={0.95} />
    {children}
  </g>
)

// ============================================================ 1: the founder walks out (s1–s4)
const NvHook: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), y33 = c('s1:33'), jensen = c('s1:jensen'), nvidia = c('s1:nvidia'), nov = c('s1:november'), resigned = c('s1:resigned')
  const s2 = c('s2'), days = c('s2:days'), stock = c('s2:stock'), fell = c('s2:fell'), p19 = c('s2:19')
  const s4 = c('s4'), giant = c('s4:giant'), founder = c('s4:founder'), walks = c('s4:walks'), history = c('s4:history'), three = c('s4:three'), answers = c('s4:answers')
  const shot = cut(f, [[s1, 'office'], [s2, 'board'], [s4, 'corridor']])
  if (shot === 'office') {
    // # the corner office at dusk: chips on the shelves, a chip-green glow; Jensen (approved drawing) by his chair —
    // # on "resigned" he turns away, the light dims, and the chair stands empty
    const gone = easeInOut(span(f, resigned - 4, resigned + 16))
    const cam = camAt(f, [[s1, 540, 1000, 1], [jensen, 540, 900, 1.08], [resigned, 560, 1050, 1.05]], 30)
    return (
      <g>
        <Shot cam={cam}>
          <rect width={SW} height={SH} fill="#2E3A2A" />
          {/* # the glass wall onto the campus at dusk */}
          <rect x={60} y={200} width={960} height={900} fill="#F2A65A" /><rect x={60} y={700} width={960} height={400} fill="#6A5A4A" />
          {[[120, 760, 220, 340], [380, 680, 260, 420], [700, 740, 240, 360]].map(([x, y, w, h], k) => <g key={k}><rect x={x} y={y} width={w} height={h} fill="#3A4A3A" />{Array.from({ length: 8 }, (_, j) => <rect key={j} x={x + 20 + (j % 2) * (w / 2)} y={y + 30 + Math.floor(j / 2) * 80} width={w / 3} height={44} fill={P.chip} opacity={0.6} />)}</g>)}
          {[60, 380, 700, 1020].map((x) => <rect key={x} x={x - 8} y={200} width={16} height={900} fill="#1E261C" />)}
          <rect y={1100} width={SW} height={30} fill="#1E261C" />
          {/* # shelf of chips + a calendar */}
          <rect x={60} y={1130} width={960} height={14} fill={P.walnutL} />
          {[160, 420, 680, 920].map((x) => <Chip key={x} x={x} y={1210} s={0.45} />)}
          <Cal x={900} y={380} year="1993" o={on(f, y33, 8) * (1 - on(f, nov, 8))} />
          {f >= nov && <Cal x={900} y={380} year="2026" o={on(f, nov, 8)} />}
          <rect y={1300} width={SW} height={SH - 1300} fill="#3A2A1E" />
          <Chair x={560} y={1660} s={1.1} glow={on(f, resigned, 12)} />
          {/* # Jensen beside the chair, fading as he leaves */}
          <g opacity={1 - gone} transform={`translate(${lerp(300, 100, gone)} 1180) scale(0.55)`}><Famous who="jensen" mood={f >= nov ? 'calm' : 'smiling'} x={0} y={0} /></g>
          {/* # his desk in front (hides the drawing's lower edge): walnut top, a lamp, a chip paperweight */}
          <rect x={20} y={1330} width={700} height={36} rx={8} fill={P.walnutL} /><rect x={40} y={1366} width={660} height={260} fill={P.walnut} />
          <rect x={80} y={1390} width={280} height={200} rx={10} fill={P.walnutD} opacity={0.5} /><rect x={380} y={1390} width={280} height={200} rx={10} fill={P.walnutD} opacity={0.5} />
          <g transform="translate(640 1330)"><rect x={-6} y={-120} width={12} height={120} fill={P.brassD} /><path d="M-50 -120 L50 -120 L36 -170 L-36 -170 Z" fill={P.chip} /></g>
          <Chip x={480} y={1300} s={0.3} />
          {f >= nvidia && f < nvidia - 1 && null}
        </Shot>
        <rect width={SW} height={SH} fill="#000" opacity={0.25 * on(f, resigned, 16)} />
        <Grade id="nvo" tint="#FFB86B" tintO={0.08} vig={0.5} />
      </g>
    )
  }
  if (shot === 'board') {
    // # a big street screen: the chip-maker's price line tumbles, a red arrow, "−19%"
    const drop = easeIn(span(f, fell - 4, p19 + 16))
    const cam = camAt(f, [[s2, 540, 1000, 1], [p19, 540, 900, 1.08]], 30)
    return (
      <g>
        <Shot cam={cam}>
          <rect width={SW} height={SH} fill="#2A3040" />
          {/* # a night city: towers with lit windows behind the screen, street lamps, a tram line */}
          {Array.from({ length: 10 }, (_, k) => <g key={k}><rect x={k * 110} y={140 + (k % 4) * 60} width={100} height={1500} fill={k % 2 ? '#1E2430' : '#252C3A'} />{Array.from({ length: 14 }, (_, j) => <rect key={j} x={k * 110 + 14 + (j % 2) * 44} y={180 + (k % 4) * 60 + Math.floor(j / 2) * 170} width={28} height={40} rx={3} fill={(j + k) % 3 ? '#FFD9A0' : '#76B900'} opacity={0.5} />)}</g>)}
          {[80, 1000].map((x) => <g key={x}><rect x={x - 7} y={1180} width={14} height={340} fill='#10141C' /><circle cx={x} cy={1170} r={26} fill='#FFE2A8' /></g>)}
          <path d="M0 1240 L1080 1240" stroke="#10141C" strokeWidth={6} />
          <rect x={100} y={300} width={880} height={700} rx={20} fill="#10141C" stroke={P.brass} strokeWidth={10} />
          <Chip x={240} y={420} s={0.6} />
          <path d={`M160 ${560} L320 ${540} L460 ${560 + 60 * drop} L600 ${600 + 150 * drop} L760 ${620 + 220 * drop} L900 ${640 + 260 * drop}`} stroke={drop > 0.1 ? P.red : P.green} strokeWidth={12} fill="none" strokeLinejoin="round" />
          {f >= p19 && <Tag f={f} at={p19} x={700} y={440} text="−19%" color={P.red} ink="#FFFFFF" s={1.3} />}
          <rect y={1500} width={SW} height={SH - 1500} fill="#3A4050" />
          {['buyer', 'investorF', 'coder'].map((who, k) => <Cast key={who} who={who} pose={act(f, [[s2, 'idle', 'neutral'], [fell, k === 1 ? 'facepalm' : 'shock', 'shocked']])} at={AT(240 + k * 300, 1780, 0.95)} f={f} flip={k === 2} />)}
          {f >= days && f < days - 1 && null}{f >= stock && f < stock - 1 && null}
        </Shot>
        <Grade id="nvb" tint="#9AB0FF" tintO={0.05} vig={0.5} />
      </g>
    )
  }
  // # 'corridor': a long walnut corridor; three brass doors light up one by one on "three answers"
  const cam = camAt(f, [[s4, 540, 900, 1.15], [history, 540, 1000, 1]], 34)
  return (
    <g>
      <Shot cam={cam}>
        <Corridor id="nvc">
          {[0, 1, 2].map((k) => f >= three + k * 3 && <circle key={k} cx={200 + k * 340} cy={1060} r={180} fill={P.amberL} opacity={0.2 * on(f, three + k * 3, 8)} />)}
          <g transform={`translate(540 1700) scale(0.75)`} opacity={on(f, giant, 10)}><Chip x={0} y={-80} s={1.2} /></g>
          {[founder, walks, answers].map((q, k) => f >= q && f < q - 1 && <g key={k} />)}
        </Corridor>
      </Shot>
      <Grade id="nvc" tint="#FFB86B" tintO={0.08} vig={0.5} />
    </g>
  )
}
const easeIn = (t: number) => t * t

// ============================================================ 2: door one — the stall (s5–s6)
const NvDoor1: React.FC<PieceProps> = ({ f, c }) => {
  const s5 = c('s5'), one = c('s5:one'), stalls = c('s5:stalls')
  const s6 = c('s6'), y2000 = c('s6:2000'), gates = c('s6:gates'), handed = c('s6:handed'), ballmer = c('s6:ballmer'), growing = c('s6:growing'), stock = c('s6:stock'), y16 = c('s6:16'), high = c('s6:high')
  const shot = cut(f, [[s5, 'door'], [s6, 'office'], [stock, 'road']])
  if (shot === 'door') {
    const cam = camAt(f, [[s5, 200, 1000, 1.1], [stalls, 200, 950, 1.35]], 24)
    return (
      <g><Shot cam={cam}><Corridor id="nv1" opens={[easeOut(span(f, one, stalls + 10)), 0, 0]} /></Shot><Grade id="nv1" tint="#FFB86B" tintO={0.08} vig={0.5} /></g>
    )
  }
  if (shot === 'office') {
    // # through door 1: a beige 2000 office with boxy monitors; the founder hands a giant brass key to the new boss
    const pass = easeInOut(span(f, handed - 4, handed + 14))
    const cam = camAt(f, [[s6, 540, 1000, 1], [handed, 540, 1050, 1.08]], 30)
    return (
      <g>
        <Shot cam={cam}>
          <rect width={SW} height={SH} fill="#E8DCC0" />
          {Array.from({ length: 6 }, (_, k) => <rect key={k} x={k * 190 + 20} y={0} width={150} height={1200} fill="#DCCFB0" />)}
          <Cal x={180} y={340} year="2000" o={on(f, y2000, 8)} />
          {[[600, 420], [860, 420]].map(([x, y], k) => <g key={k}><rect x={x - 100} y={y - 80} width={200} height={170} rx={14} fill="#CFC6AE" /><rect x={x - 82} y={y - 64} width={164} height={120} rx={8} fill="#5A8ACA" /></g>)}
          <rect y={1200} width={SW} height={SH - 1200} fill="#9A8A6A" />
          {Array.from({ length: 5 }, (_, r) => Array.from({ length: 6 }, (_, k) => (r + k) % 2 === 0 && <rect key={`${r}${k}`} x={k * 180} y={1200 + r * 150} width={180} height={150} fill="#8A7A5A" />))}
          <rect x={120} y={1180} width={840} height={30} rx={6} fill={P.walnutL} />
          <Cast who="buyer" pose={act(f, [[s6, 'idle', 'smiling'], [handed, 'offer', 'smiling']])} at={AT(360, 1720, 1.05)} f={f} />
          <Cast who="investor" pose={act(f, [[s6, 'idle', 'smiling'], [handed + 8, 'receive', 'smiling'], [growing, 'celebrate', 'smiling']])} at={AT(720, 1720, 1.05)} f={f} flip />
          {f >= handed - 4 && <g transform={`translate(${lerp(470, 610, pass)} 1230) rotate(-20)`}><circle r={34} fill="none" stroke={P.brass} strokeWidth={14} /><rect x={30} y={-8} width={110} height={16} fill={P.brass} /><rect x={110} y={8} width={14} height={22} fill={P.brass} /></g>}
          {[gates, ballmer].map((q, k) => f >= q && f < q - 1 && <g key={k} />)}
        </Shot>
        <Grade id="nv1o" tint="#FFE7B0" tintO={0.05} vig={0.4} />
      </g>
    )
  }
  // # 'road': a long flat road across a plain with year posts 2000 … 2016; a walker trudges along it and only at
  // # the far end reaches the old high mark again
  const t = easeInOut(span(f, stock, high + 10))
  const cam = camAt(f, [[stock, 300, 1100, 1.05], [y16, 700, 1000, 1]], 40)
  return (
    <g>
      <Shot cam={cam}>
        <defs><linearGradient id="nvr-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E8C090" /><stop offset="1" stopColor="#F7E2C0" /></linearGradient></defs>
        <rect width={SW} height={SH} fill="url(#nvr-s)" />
        {[[180, 300], [700, 240], [940, 420]].map(([x, y], k) => <g key={k}><ellipse cx={x} cy={y} rx={130} ry={44} fill="#FFF4E2" /><ellipse cx={x - 70} cy={y + 14} rx={70} ry={32} fill="#FFF4E2" /></g>)}
        <path d="M0 900 L180 700 L320 860 L520 640 L720 880 L900 720 L1080 860 L1080 1000 L0 1000 Z" fill="#B88A6A" opacity={0.7} />
        <circle cx={820} cy={560} r={70} fill="#FFE2A8" />
        <path d="M0 1000 Q300 940 600 990 T1080 960 L1080 1920 L0 1920 Z" fill="#C9A87A" />
        {[[120, 1180], [380, 1150], [640, 1170], [880, 1160]].map(([x, y], k) => <g key={k}><rect x={x - 8} y={y - 10} width={16} height={70} fill={P.walnut} /><circle cx={x} cy={y - 40} r={46} fill="#6A8A4A" /></g>)}
        {Array.from({ length: 14 }, (_, k) => <rect key={k} x={k * 80} y={1500} width={10} height={70} fill={P.walnutL} />)}<rect x={0} y={1520} width={SW} height={8} fill={P.walnutL} />
        <path d="M0 1240 L1080 1240 L1080 1920 L0 1920 Z" fill="#B8956A" />
        <path d="M0 1360 L1080 1360 L1080 1480 L0 1480 Z" fill="#8A7A6A" />
        {Array.from({ length: 9 }, (_, k) => <rect key={k} x={k * 130 + 20} y={1414} width={70} height={12} fill={P.cream} opacity={0.7} />)}
        {/* # the old high: a flag on a pole far right */}
        <rect x={1000} y={1060} width={10} height={300} fill={P.walnut} /><path d="M1010 1060 L1070 1084 L1010 1108 Z" fill={P.green} />
        {[0, 4, 8, 12, 16].map((y, k) => <g key={y} transform={`translate(${60 + k * 230} 1340)`} opacity={on(f, stock + k * 6, 6)}><rect x={-4} y={-110} width={8} height={110} fill={P.walnut} /><rect x={-50} y={-150} width={100} height={46} rx={6} fill={P.cream} stroke={P.walnut} strokeWidth={3} /></g>)}
        {/* # only the first and last posts carry a year (the start and the day the old high came back) */}
        <text x={60} y={1224} textAnchor="middle" fill={P.ink} opacity={on(f, stock, 6)} style={{ font: '900 34px "Bebas Neue", "Inter"' }}>2000</text>
        <text x={980} y={1224} textAnchor="middle" fill={P.ink} opacity={on(f, stock + 24, 6)} style={{ font: '900 34px "Bebas Neue", "Inter"' }}>2016</text>
        <Cast who="investor" pose={f < high + 6 ? act(f, [[stock, 'walkA', 'worried', 'walkB', 14]]) : act(f, [[high + 6, 'fistPump', 'smiling']])} at={AT(lerp(80, 960, t), 1440, 0.85)} f={f} />
        {f >= y16 && <Tag f={f} at={y16} x={540} y={900} text="16 yrs" color={P.cream} ink={P.ink} s={1.1} />}
      </Shot>
      <Grade id="nvr" tint="#FFC890" tintO={0.06} vig={0.4} />
    </g>
  )
}

// ============================================================ 3: door two — the founder comes back (s7–s9)
const NvDoor2: React.FC<PieceProps> = ({ f, c }) => {
  const s7 = c('s7'), two = c('s7:two'), comes = c('s7:comes'), back = c('s7:back')
  const s8 = c('s8'), schultz = c('s8:schultz'), left = c('s8:left'), y2008 = c('s8:2008'), coffee = c('s8:coffee'), struggling = c('s8:struggling'), came = c('s8:came'), fix = c('s8:fix')
  const s9 = c('s9'), disney = c('s9:disney'), iger = c('s9:iger'), stepped = c('s9:stepped'), called = c('s9:called'), three = c('s9:three')
  const shot = cut(f, [[s7, 'door'], [s8, 'cafe'], [s9, 'castle']])
  if (shot === 'door') {
    const cam = camAt(f, [[s7, 540, 1000, 1.1], [comes, 540, 950, 1.35]], 24)
    return (<g><Shot cam={cam}><Corridor id="nv2" opens={[0, easeOut(span(f, two, back + 10)), 0]} /></Shot><Grade id="nv2" tint="#FFB86B" tintO={0.08} vig={0.5} /></g>)
  }
  if (shot === 'cafe') {
    // # a coffee-house street (green awning, no logo): the founder walks out in 2000 … the café grows dim and empty
    // # (struggling) … then in 2008 he walks back in and the lights come back on
    const out = walking(f, left - 4, left + 30, 470, 1220, 'neutral')
    const back2 = walking(f, came - 10, came + 24, 1220, 560, 'smiling')
    const x = f < came - 10 ? out.x : back2.x
    const pose = f < came - 10 ? (out.pose ?? act(f, [[s8, 'idle', 'smiling']])) : (back2.pose ?? act(f, [[came + 24, 'confident', 'smiling'], [fix, 'clapA', 'smiling', 'clapB', 12]]))
    const dim = on(f, struggling - 4, 10) * (1 - on(f, came, 12))
    const cam = camAt(f, [[s8, 540, 1000, 1]], 30)
    return (
      <g>
        <Shot cam={cam}>
          <defs><linearGradient id="nvf-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8ED2F2" /><stop offset="1" stopColor="#D8F1FF" /></linearGradient></defs>
          <rect width={SW} height={SH} fill="url(#nvf-s)" />
          <rect x={-40} y={380} width={260} height={1200} fill="#B9A08A" /><rect x={860} y={420} width={260} height={1160} fill="#9AA8B8" />
          <rect x={180} y={460} width={720} height={1120} fill="#8A5A3A" />
          <path d="M160 760 L920 760 L960 880 L120 880 Z" fill="#2E7A4A" />
          {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${120 + k * 105} 880 q52 40 105 0`} fill="#2E7A4A" />)}
          <rect x={220} y={940} width={420} height={460} rx={12} fill="#4A2A1A" /><rect x={238} y={958} width={384} height={424} fill="#FFD9A0" opacity={1 - 0.7 * dim} />
          {[300, 420, 540].map((cx) => <g key={cx}><path d={`M${cx - 30} 1220 L${cx + 30} 1220 L${cx + 22} 1300 L${cx - 22} 1300 Z`} fill="#FFFFFF" opacity={1 - 0.7 * dim} /><rect x={cx - 26} y={1246} width={52} height={20} fill="#2E7A4A" opacity={1 - 0.7 * dim} /></g>)}
          <rect x={680} y={960} width={190} height={620} rx={10} fill="#4A2A1A" />
          <Cal x={760} y={600} year={f >= y2008 ? '2008' : '2000'} />
          <rect y={1580} width={SW} height={SH - 1580} fill="#CFC4B6" />
          <Cast who="coder" pose={{ ...pose }} at={AT(x, 1760, 1.05)} f={f} flip={f < came - 10} />
          {dim > 0 && <rect x={238} y={958} width={384} height={424} fill="#000" opacity={0.25 * dim} />}
          {[schultz, coffee].map((q, k) => f >= q && f < q - 1 && <g key={k} />)}
        </Shot>
        <Grade id="nvf" tint="#FFC080" tintO={0.06} vig={0.4} />
      </g>
    )
  }
  // # 'castle': a fairytale theme park (generic castle, flags, fireworks); the old boss walks away in 2020 … then an
  // # envelope with a wax seal flies after him and he turns back toward the gates
  const away = walking(f, stepped - 4, stepped + 26, 540, 1000, 'neutral')
  const back3 = walking(f, called, called + 30, 1000, 560, 'smiling')
  const x = f < called ? away.x : back3.x
  const pose = f < called ? (away.pose ?? act(f, [[stepped + 26, 'idle', 'neutral']])) : (back3.pose ?? act(f, [[called + 30, 'waveA', 'smiling', 'waveB', 14]]))
  const cam = camAt(f, [[s9, 540, 1000, 1]], 30)
  return (
    <g>
      <Shot cam={cam}>
        <defs><linearGradient id="nvk-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6A5AB0" /><stop offset="1" stopColor="#F2A6C2" /></linearGradient></defs>
        <rect width={SW} height={SH} fill="url(#nvk-s)" />
        {/* # the castle */}
        <g transform="translate(540 1300)">
          <rect x={-300} y={-500} width={600} height={500} fill="#F4EEF8" />
          {[-300, -150, 150, 300].map((x, k) => <g key={x}><rect x={x - 50} y={-700 + (k % 3 ? 100 : 0)} width={100} height={700 - (k % 3 ? 100 : 0)} fill="#EAE0F2" /><path d={`M${x - 64} ${-700 + (k % 3 ? 100 : 0)} L${x} ${-860 + (k % 3 ? 100 : 0)} L${x + 64} ${-700 + (k % 3 ? 100 : 0)} Z`} fill="#5A6AD0" /></g>)}
          <rect x={-60} y={-900} width={120} height={900} fill="#F4EEF8" /><path d="M-80 -900 L0 -1080 L80 -900 Z" fill="#5A6AD0" />
          <path d="M-80 0 L-80 -180 Q0 -260 80 -180 L80 0 Z" fill="#6A4A3A" />
        </g>
        {f >= disney && Array.from({ length: 3 }, (_, k) => { const t = Math.min(1, ((f - disney) - k * 10) / 24); return t > 0 && t < 1 && <g key={k} transform={`translate(${220 + k * 320} ${260 + (k % 2) * 90})`} opacity={1 - t}>{Array.from({ length: 12 }, (_, j) => <path key={j} d={`M0 0 L${Math.cos(j * 0.52) * 110 * t} ${Math.sin(j * 0.52) * 110 * t}`} stroke={['#FFE29A', '#FF9AC0', '#9AE0FF'][k]} strokeWidth={6} />)}</g> })}
        <rect y={1300} width={SW} height={SH - 1300} fill="#B8A8C8" />
        <Cal x={170} y={460} year={f >= called ? '2022' : '2020'} o={on(f, stepped - 6, 8)} />
        <Cast who="buyer" pose={{ ...pose }} at={AT(x, 1740, 1.0)} f={f} flip={f < called} />
        {f >= called - 10 && f < called + 20 && (() => { const t = span(f, called - 10, called + 10); return <g transform={`translate(${lerp(200, x - 40, t)} ${lerp(1100, 1420, t)}) rotate(${20 - 20 * t})`}><rect x={-50} y={-32} width={100} height={64} rx={6} fill={P.cream} stroke={P.walnut} strokeWidth={3} /><path d="M-50 -32 L0 6 L50 -32" stroke={P.walnut} strokeWidth={3} fill="none" /><circle cx={0} cy={6} r={12} fill={P.red} /></g> })()}
        {[iger, three].map((q, k) => f >= q && f < q - 1 && <g key={k} />)}
      </Shot>
      <Grade id="nvk" tint="#FFB8D8" tintO={0.06} vig={0.45} />
    </g>
  )
}

// ============================================================ 4: door three — the successor soars (s10–s11)
const NvDoor3: React.FC<PieceProps> = ({ f, c }) => {
  const s10 = c('s10'), three = c('s10:three'), boss = c('s10:boss'), better = c('s10:better')
  const s11 = c('s11'), y2014 = c('s11:2014'), satya = c('s11:satya'), took = c('s11:took'), cloud = c('s11:cloud'), turned = c('s11:turned'), valuable = c('s11:valuable'), earth = c('s11:earth')
  const shot = cut(f, [[s10, 'door'], [s11, 'sky']])
  if (shot === 'door') {
    const cam = camAt(f, [[s10, 880, 1000, 1.1], [boss, 880, 950, 1.35]], 24)
    return (<g><Shot cam={cam}><Corridor id="nv3" opens={[0, 0, easeOut(span(f, three, better + 10))]} /></Shot><Grade id="nv3" tint="#FFB86B" tintO={0.08} vig={0.5} /></g>)
  }
  // # through door 3: a bright sky; the new boss steps onto a cloud, the cloud swells and lifts his company's tower
  // # up past a skyline of other towers until it stands among the tallest
  const lift = easeInOut(span(f, cloud - 4, valuable + 16))
  const cam = camAt(f, [[s11, 540, 1100, 1], [turned, 540, 900, 1]], 34)
  return (
    <g>
      <Shot cam={cam}>
        <defs><linearGradient id="nvs-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6ABEF0" /><stop offset="1" stopColor="#D8F1FF" /></linearGradient></defs>
        <rect width={SW} height={SH} fill="url(#nvs-s)" />
        <Rays id="nvs-r" x={900} y={200} angle={30} len={1600} n={4} color="#FFFFFF" o={0.15} />
        {[[120, 400], [820, 300], [400, 620]].map(([x, y], k) => <g key={k} opacity={0.9}><ellipse cx={x} cy={y} rx={140} ry={50} fill="#FFFFFF" /><ellipse cx={x - 80} cy={y + 18} rx={80} ry={38} fill="#FFFFFF" /></g>)}
        {/* # skyline of other towers */}
        {[[40, 900], [200, 1100], [700, 1000], [880, 1150]].map(([x, h], k) => <g key={k}><rect x={x} y={1800 - h} width={150} height={h} fill={['#7A8AA0', '#6A7A90', '#8A9AB0', '#7A8AA0'][k]} />{Array.from({ length: Math.floor(h / 100) }, (_, j) => <rect key={j} x={x + 20} y={1830 - h + j * 100} width={110} height={40} rx={4} fill="#EAF4FA" opacity={0.6} />)}</g>)}
        <Cal x={180} y={300} year="2014" o={on(f, y2014, 8)} />
        {/* # the lifted tower on its cloud */}
        <g transform={`translate(${470} ${1800 - 700 * lift})`}>
          <rect x={-90} y={-900} width={180} height={900} fill="#3A6AB0" />{Array.from({ length: 9 }, (_, j) => <rect key={j} x={-70} y={-870 + j * 100} width={140} height={44} rx={4} fill="#BFE8FF" opacity={0.85} />)}
          <ellipse cx={0} cy={30} rx={260} ry={80} fill="#FFFFFF" /><ellipse cx={-140} cy={10} rx={130} ry={70} fill="#FFFFFF" /><ellipse cx={150} cy={14} rx={140} ry={70} fill="#FFFFFF" />
        </g>
        <Cast who="investor" pose={act(f, [[s11, 'idle', 'smiling'], [took, 'confident', 'smiling'], [cloud, 'pointUp', 'smiling'], [earth, 'celebrate', 'smiling']])} at={AT(800, 1820, 0.9)} f={f} flip />
        {[satya].map((q, k) => f >= q && f < q - 1 && <g key={k} />)}
      </Shot>
      <Grade id="nvs" tint="#FFE7B0" tintO={0.04} vig={0.35} />
    </g>
  )
}

// ============================================================ 5: which door for Nvidia? (s12–s14)
const NvNow: React.FC<PieceProps> = ({ f, c }) => {
  const s12 = c('s12'), door = c('s12:door'), nvidia = c('s12:nvidia'), toward = c('s12:toward')
  const s13 = c('s13'), finance = c('s13:finance'), colette = c('s13:colette'), running = c('s13:running'), board = c('s13:board'), searches = c('s13:searches'), inside = c('s13:inside'), outside = c('s13:outside')
  const s14 = c('s14'), factories = c('s14:factories'), run = c('s14:run'), chips = c('s14:chips'), ship = c('s14:ship'), chair = c('s14:chair'), empty = c('s14:empty')
  const shot = cut(f, [[s12, 'corridor'], [s13, 'boardroom'], [s14, 'fab'], [chair, 'chair']])
  if (shot === 'corridor') {
    // # back in the corridor: a giant glowing chip stands in front of all three half-open doors, light from each on it
    const cam = camAt(f, [[s12, 540, 1000, 1], [nvidia, 540, 1150, 1.08]], 30)
    return (
      <g><Shot cam={cam}><Corridor id="nvn" opens={[0.4, 0.4, 0.4]}>
        <g transform="translate(540 1640)" opacity={on(f, nvidia - 4, 10)}><Chip x={0} y={-120} s={1.5} /><ellipse cx={0} cy={20} rx={160} ry={24} fill="#000" opacity={0.25} /></g>
        {[door, toward].map((q, k) => f >= q && f < q - 1 && <g key={k} />)}
      </Corridor></Shot><Grade id="nvn" tint="#FFB86B" tintO={0.08} vig={0.5} /></g>
    )
  }
  if (shot === 'boardroom') {
    // # the boardroom: the finance chief takes the head of the long table; board members with magnifying glasses look at
    // # candidate silhouettes on a wall (inside) and out of the window (outside)
    const cam = camAt(f, [[s13, 540, 1000, 1], [searches, 540, 900, 1.04]], 30)
    return (
      <g>
        <Shot cam={cam}>
          <rect width={SW} height={SH} fill="#3A2A1E" />
          {Array.from({ length: 9 }, (_, k) => <rect key={k} x={k * 130} y={0} width={110} height={1200} rx={6} fill={P.walnut} opacity={0.7} />)}
          {/* # window (outside) + candidate wall (inside) */}
          <rect x={620} y={220} width={400} height={500} rx={10} fill="#BFE6F5" stroke={P.walnutL} strokeWidth={10} />
          {f >= outside && [0, 1].map((k) => <g key={k} transform={`translate(${720 + k * 160} 640)`} opacity={on(f, outside + k * 3, 8)}><circle cy={-120} r={34} fill="#5A6A7A" /><path d="M-50 0 Q-50 -80 0 -80 Q50 -80 50 0 Z" fill="#5A6A7A" /></g>)}
          <rect x={60} y={220} width={480} height={500} rx={10} fill="#E8DCC0" />
          {f >= inside && [0, 1, 2].map((k) => <g key={k} transform={`translate(${150 + k * 150} 640)`} opacity={on(f, inside + k * 3, 8)}><circle cy={-120} r={34} fill={P.walnutL} /><path d="M-50 0 Q-50 -80 0 -80 Q50 -80 50 0 Z" fill={P.walnutL} /><path d="M-20 -260 L20 -260 L0 -230 Z" fill={P.chip} /></g>)}
          {/* # the long table in perspective */}
          <path d="M300 1100 L780 1100 L1000 1700 L80 1700 Z" fill={P.walnutL} /><path d="M300 1100 L780 1100 L790 1124 L290 1124 Z" fill={P.walnut} />
          <Cast who="investorF" pose={act(f, [[s13, 'idle', 'neutral'], [running, 'confident', 'neutral'], [board, 'explain', 'neutral']])} at={AT(540, 1180, 0.8)} f={f} />
          {[[200, 1560, false], [880, 1560, true], [260, 1360, false], [820, 1360, true]].map(([x, y, fl], k) => <g key={k}><Cast who={['buyer', 'coder', 'guest', 'roomie'][k]} pose={act(f, [[s13, 'idle', 'thinking'], [searches, 'read', 'thinking']])} at={AT(+x, +y + 140, 0.85)} f={f} flip={!!fl} />
            {f >= searches && <g transform={`translate(${+x + (fl ? -60 : 60)} ${+y - 120})`} opacity={on(f, searches + k * 2, 8)}><circle r={34} fill="#BFE6F5" opacity={0.6} stroke={P.brass} strokeWidth={8} /><rect x={22} y={22} width={14} height={50} rx={6} fill={P.walnutD} transform="rotate(-45 29 47)" /></g>}</g>)}
          {[finance, colette].map((q, k) => f >= q && f < q - 1 && <g key={k} />)}
        </Shot>
        <Grade id="nvbr" tint="#FFB86B" tintO={0.08} vig={0.5} />
      </g>
    )
  }
  if (shot === 'fab') {
    // # the chip factory keeps humming: robot arms place chips on a belt, boxes roll into a waiting truck
    const cam = camAt(f, [[s14, 540, 1000, 1], [ship, 700, 1050, 1.05]], 30)
    const belt = f - factories
    return (
      <g>
        <Shot cam={cam}>
          <rect width={SW} height={SH} fill="#E6ECEF" />
          {Array.from({ length: 6 }, (_, k) => <rect key={k} x={k * 190} y={0} width={10} height={1200} fill="#C9D2D8" />)}
          {[200, 540, 880].map((x) => <g key={x}><rect x={x - 6} y={0} width={12} height={200} fill={P.steelD} /><rect x={x - 70} y={200} width={140} height={26} rx={8} fill="#FFFFFF" /></g>)}
          <rect y={1200} width={SW} height={SH - 1200} fill="#B9C3CB" />
          {/* # the belt + chips riding it */}
          <rect x={0} y={1100} width={SW} height={60} fill="#3A4450" /><rect x={0} y={1160} width={SW} height={20} fill="#2A323C" />
          {f >= factories && Array.from({ length: 7 }, (_, k) => <Chip key={k} x={((belt * 6 + k * 170) % 1240) - 80} y={1060} s={0.4} />)}
          {/* # two robot arms */}
          {[300, 700].map((x, k) => <g key={x} transform={`translate(${x} 1100)`}><rect x={-40} y={-30} width={80} height={30} fill={P.chipD} /><g transform={`rotate(${-20 + 20 * Math.max(0, 1 - Math.abs(((belt + k * 15) % 30) - 15) / 15)})`}><rect x={-12} y={-260} width={24} height={240} rx={10} fill={P.amber} /><g transform="translate(0 -260) rotate(60)"><rect x={-10} y={-180} width={20} height={180} rx={8} fill={P.amber} /><path d="M-20 -180 L-30 -210 M20 -180 L30 -210" stroke="#3A4450" strokeWidth={8} /></g></g></g>)}
          {/* # truck at the dock */}
          {f >= chips && <g transform={`translate(${lerp(1300, 860, easeOut(span(f, chips - 6, ship + 6)))} 1620)`}><rect x={-220} y={-260} width={300} height={260} rx={10} fill="#FFFFFF" stroke="#9AA4AC" strokeWidth={6} /><rect x={80} y={-180} width={140} height={180} rx={14} fill={P.chip} /><rect x={110} y={-160} width={80} height={60} rx={6} fill="#BFE6F5" /><circle cx={-140} cy={10} r={36} fill="#2A2A2A" /><circle cx={150} cy={10} r={36} fill="#2A2A2A" /><Chip x={-70} y={-130} s={0.6} /></g>}
          {['worker', 'coder'].map((who, k) => <Cast key={who} who={who} pose={act(f, [[s14, k ? 'carry' : 'point', 'smiling']])} at={AT(160 + k * 380, 1780, 0.95)} f={f} />)}
          {[run].map((q, k) => f >= q && f < q - 1 && <g key={k} />)}
        </Shot>
        <Grade id="nvfab" tint="#CFF0C0" tintO={0.04} vig={0.35} />
      </g>
    )
  }
  // # 'chair': back in the dark office, one spotlight on the empty leather chair
  const cam = camAt(f, [[chair, 540, 1100, 1], [empty, 540, 1150, 1.15]], 30)
  return (
    <g>
      <Shot cam={cam}>
        <rect width={SW} height={SH} fill="#1E1A16" />
        <rect x={60} y={200} width={960} height={900} fill="#2A2420" /><rect y={1100} width={SW} height={30} fill="#141010" />
        {[160, 420, 680, 920].map((x) => <Chip key={x} x={x} y={1210} s={0.45} />)}<rect x={60} y={1130} width={960} height={14} fill={P.walnutL} />
        <path d="M440 0 L640 0 L840 1760 L240 1760 Z" fill={P.amberL} opacity={0.14} />
        <rect y={1300} width={SW} height={SH - 1300} fill="#2A1E16" />
        <Chair x={540} y={1700} s={1.2} glow={1} />
      </Shot>
      <Grade id="nvch" tint="#FFB86B" tintO={0.06} vig={0.65} />
    </g>
  )
}

// ============================================================ 6: the twist (s15–s16)
const NvEnd: React.FC<PieceProps> = ({ f, c }) => {
  const s15 = c('s15'), twist = c('s15:twist'), s16 = c('s16'), built = c('s16:built'), man = c('s16:man'), chapter = c('s16:chapter'), whoever = c('s16:whoever'), next = c('s16:next')
  // # the corridor again: a framed photo of the founder (approved drawing) hangs on the wall; the three doors stand open;
  // # a new silhouette with no face walks down the green rug toward the glowing empty chair at the far end
  const w = walking(f, whoever - 20, next + 40, 540, 540, 'neutral')
  const walkY = lerp(1900, 1520, easeInOut(span(f, chapter, next + 50)))
  const cam = camAt(f, [[s15, 540, 1000, 1], [built, 300, 760, 1.2], [chapter, 540, 1000, 1]], 34)
  return (
    <g>
      <Shot cam={cam}>
        <Corridor id="nve" opens={[1, 1, 1]}>
          {/* # the founder's portrait */}
          <g transform="translate(300 640)" opacity={on(f, s15, 10)}><rect x={-130} y={-150} width={260} height={300} rx={10} fill={P.brass} /><rect x={-114} y={-134} width={228} height={268} fill="#3A4A3A" />
            <defs><clipPath id="nve-ph"><rect x={-114} y={-134} width={228} height={268} /></clipPath></defs>
            <g clipPath="url(#nve-ph)"><g transform="translate(0 60) scale(0.3)"><Famous who="jensen" mood="smiling" x={0} y={0} /></g></g></g>
          <g transform="translate(540 1420) scale(0.55)"><Chair x={0} y={0} glow={1} /></g>
          {f >= chapter - 4 && <g transform={`translate(${w.x} ${walkY}) scale(${lerp(1.1, 0.7, easeInOut(span(f, chapter, next + 50)))})`} opacity={on(f, chapter - 4, 10)}>
            <circle cy={-330} r={56} fill="#140E0A" /><path d="M-90 0 L-80 -260 Q0 -300 80 -260 L90 0 Z" fill="#140E0A" />
          </g>}
          {f >= twist && f < s16 && <circle cx={540} cy={960} r={40 + 900 * easeOut(span(f, twist, twist + 20))} fill="none" stroke="#FFFFFF" strokeWidth={10} opacity={0.4 * (1 - span(f, twist, twist + 20))} />}
          {f >= man && f < man - 1 && null}
        </Corridor>
      </Shot>
      <Grade id="nve" tint="#FFB86B" tintO={0.08} vig={0.55} />
    </g>
  )
}

export const STORYNVDOORS = [
  makePiece('nd-hook', 'Nvidia doors hook: a corner office at dusk with chips on the shelf — Jensen (approved drawing) beside his leather chair turns and leaves, the chair glows empty; a street screen\'s price line tumbles −19%; then a long walnut corridor where three brass doors light up one by one', {
    canvas: 'tall', mood: 'light', Component: NvHook,
    beats: [...beat('s1', ['', '33', 'jensen', 'nvidia', 'november', 'resigned']), ...beat('s2', ['', 'days', 'stock', 'fell', '19']), ...beat('s4', ['', 'giant', 'founder', 'walks', 'history', 'three', 'answers'])],
    scenes: [
      { at: 's1', name: 'corner office at dusk', drawn: ['glass wall onto the campus', 'shelf of chips', 'calendar', 'leather chair', 'Jensen'] },
      { at: 's2', name: 'street price screen', drawn: ['big screen', 'falling price line', 'chip', 'city blocks', 'shocked onlookers'] },
      { at: 's4', name: 'corridor of three doors', drawn: ['walnut panelling', 'sconces', 'green runner rug', 'three brass doors', 'chip'] },
    ],
    sfx: [] }),
  makePiece('nd-door1', 'Door one — the stall: door 1 swings open on a beige 2000 office where the founder hands a giant brass key to the new boss; then a long flat road with year posts 2000 to 2016, a walker trudging until he finally reaches the old-high flag', {
    canvas: 'tall', mood: 'light', Component: NvDoor1,
    beats: [...beat('s5', ['', 'one', 'stalls']), ...beat('s6', ['', '2000', 'gates', 'handed', 'ballmer', 'growing', 'stock', '16', 'high'])],
    scenes: [
      { at: 's5', name: 'door one opening', drawn: ['corridor', 'brass door 1', 'light spilling'] },
      { at: 's6', name: '2000 office', drawn: ['beige office', 'boxy monitors', 'calendar 2000', 'desk', 'brass key', 'two executives'] },
      { at: 's6:stock', name: 'long flat road', drawn: ['plain', 'road', 'year posts', 'flag at the old high', 'walker'] },
    ],
    sfx: [] }),
  makePiece('nd-door2', 'Door two — the founder returns: a coffee-house street where the founder walks out in 2000, the café dims, and he walks back in in 2008 as the lights come on; then a fairytale castle park where the old boss leaves in 2020 and a sealed letter calls him back', {
    canvas: 'tall', mood: 'light', Component: NvDoor2,
    beats: [...beat('s7', ['', 'two', 'comes', 'back']), ...beat('s8', ['', 'schultz', 'left', 'starbucks', '2000', '2008', 'coffee', 'struggling', 'came', 'fix']), ...beat('s9', ['', 'disney', 'iger', 'stepped', 'called', 'three'])],
    scenes: [
      { at: 's7', name: 'door two opening', drawn: ['corridor', 'brass door 2', 'light spilling'] },
      { at: 's8', name: 'coffee-house street', drawn: ['green awning', 'café window with cups', 'door', 'calendar', 'neighbouring buildings', 'founder walking'] },
      { at: 's9', name: 'fairytale castle park', drawn: ['castle with towers', 'fireworks', 'calendar', 'sealed letter', 'old boss'] },
    ],
    sfx: [] }),
  makePiece('nd-door3', 'Door three — the successor soars: door 3 opens on a bright sky; the new boss points up as a cloud lifts his company\'s tower past the skyline to stand among the tallest', {
    canvas: 'tall', mood: 'light', Component: NvDoor3,
    beats: [...beat('s10', ['', 'three', 'boss', 'better']), ...beat('s11', ['', '2014', 'satya', 'took', 'cloud', 'turned', 'valuable', 'earth'])],
    scenes: [
      { at: 's10', name: 'door three opening', drawn: ['corridor', 'brass door 3', 'light spilling'] },
      { at: 's11', name: 'sky of clouds', drawn: ['clouds', 'sun rays', 'skyline', 'tower lifted on a cloud', 'calendar 2014', 'new boss'] },
    ],
    sfx: [] }),
  makePiece('nd-now', 'Which door for Nvidia: a giant chip stands before the three half-open doors; in the boardroom the finance chief takes the head of the table while board members search candidates inside and outside with magnifying glasses; the chip factory keeps running and a truck loads chips; one spotlight on the empty chair', {
    canvas: 'tall', mood: 'light', Component: NvNow,
    beats: [...beat('s12', ['', 'door', 'nvidia', 'toward']), ...beat('s13', ['', 'finance', 'colette', 'running', 'board', 'searches', 'inside', 'outside']), ...beat('s14', ['', 'factories', 'run', 'chips', 'ship', 'chair', 'empty'])],
    scenes: [
      { at: 's12', name: 'chip before three doors', drawn: ['corridor', 'three half-open doors', 'giant chip'] },
      { at: 's13', name: 'boardroom', drawn: ['walnut walls', 'window with outside candidates', 'wall of inside candidates', 'long table', 'interim CEO', 'board with magnifying glasses'] },
      { at: 's14', name: 'chip factory', drawn: ['conveyor belt of chips', 'robot arms', 'lights', 'truck at the dock', 'workers'] },
      { at: 's14:chair', name: 'empty chair in a spotlight', drawn: ['dark office', 'spotlight', 'empty leather chair', 'shelf of chips'] },
    ],
    sfx: [] }),
  makePiece('nd-end', 'Nvidia twist: in the corridor the founder\'s portrait hangs on the wall, all three doors stand open, and a faceless new silhouette walks down the green rug toward the glowing empty chair', {
    canvas: 'tall', mood: 'light', Component: NvEnd,
    beats: [...beat('s15', ['', 'twist']), ...beat('s16', ['', 'built', 'man', 'chapter', 'whoever', 'next'])],
    scenes: [{ at: 's15', name: 'corridor with the empty chair', drawn: ['founder portrait', 'three open doors', 'green rug', 'glowing chair', 'silhouette walking'] }],
    sfx: [['s16:chapter', 'ding', 0.25]] }),
]
