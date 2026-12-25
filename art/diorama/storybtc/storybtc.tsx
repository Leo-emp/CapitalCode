// ============================================================
// STORY SHORT — "What Bitcoin Really Is and How It Is Made"
// (2026-11-21, job 20261121-0740_what-bitcoin-really-is-and-how-it-is-made).
// Storytelling device: MYSTERY OPENING → FABLE EXPLANATION. A hooded stranger in a 2008 attic sends
// nine pages out of the window and vanishes; then Leo + Mia's town shows what Bitcoin is (a shared
// notebook) and how it's made (a puzzle race that mints the prize). Owner 2026-11-21: every video its
// own storytelling; fables use Leo (teal) + Mia (red).
// Own art direction: midnight teal + amber attic for the mystery, then a bright mint-and-coral
// seaside town (cream houses, a clock tower), copper-orange bitcoin coins. No top labels; numbers only
// on objects when spoken; 1–3 SFX.
// Sourced: Nakamoto (2008) white paper; Bitcoin (Wikipedia): ~10-minute blocks, 3.125 BTC subsidy
// since the April 2024 halving, halving every ~4 years, 21 million cap.
// ============================================================
import React from 'react'
import { on, span, easeOut, easeInOut, lerp } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { camAt, cut, Grade, LightPool, Rays, Shot, SW, SH, Tag } from '../story/kit'
import { Kid, KID_HANDS, RICH_C, type Arms, type Face } from '../storyrich/storyrich'

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))

// ------------------------------------------------------------ palette
const P = {
  night: '#12303A', nightL: '#1E4A56', amber: '#FFB547', mint: '#8FE0C8', mintD: '#4FB89A', sky: '#BFF0FF', sea: '#3AA0C0', coral: '#F2765A', coralD: '#C9553C',
  cream: '#FFF6E6', creamD: '#EADFC8', ink: '#22303A', btc: '#F7931A', btcD: '#C46F0A', wood: '#8A5232', woodL: '#B07444', paper: '#FFFDF4', line: '#9AA8B4', red: '#E0503A', green: '#3FB06A',
}
type KP = { x: number; y: number; s?: number; arms?: Arms; face?: Face; flip?: boolean; bob?: number }
const leo = (p: KP) => <Kid c={RICH_C.leo} cd={RICH_C.leoD} {...p} />
const mia = (p: KP) => <Kid c={RICH_C.mia} cd={RICH_C.miaD} {...p} />
const folk = (k: number, p: KP) => <Kid c={['#6A9A4A', '#E2A93A', '#9A6AE8', '#5AA8E0', '#D9473A'][k % 5]} cd={['#4A7A2A', '#B07A14', '#6A40B8', '#2A78B0', '#A8352A'][k % 5]} {...p} />
const hand = (x: number, y: number, s: number, arms: Arms, flip = false, i: 0 | 1 = 1) => { const [hx, hy] = KID_HANDS[arms][i]; return { x: x + (flip ? -hx : hx) * s, y: y + hy * s } }

// ============================================================ props
// # a bitcoin coin (orange, a drawn ₿ made of paths — no font needed)
const Btc: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <circle r={52} fill={P.btcD} cy={6} /><circle r={52} fill={P.btc} /><circle r={40} fill="none" stroke="#FFD08A" strokeWidth={4} />
    <path d="M-14 -30 L-14 30 M-4 -38 L-4 -30 M8 -38 L8 -30 M-4 30 L-4 38 M8 30 L8 38" stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" />
    <path d="M-14 -30 L10 -30 Q26 -30 26 -15 Q26 -2 10 -2 L-14 -2 M-14 -2 L14 -2 Q30 -2 30 14 Q30 30 12 30 L-14 30" stroke="#FFFFFF" strokeWidth={7} fill="none" strokeLinejoin="round" />
  </g>
)
// # an open notebook page with ruled lines; `n` lines written so far; `hl` highlights one line
const Notebook: React.FC<{ x: number; y: number; s?: number; n?: number; hl?: number; red?: number }> = ({ x, y, s = 1, n = 6, hl = -1, red = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-100} width={300} height={200} rx={8} fill="#000" opacity={0.15} transform="translate(6 8)" />
    <rect x={-150} y={-100} width={300} height={200} rx={8} fill={red > 0 ? '#FFE0D8' : P.paper} stroke={P.creamD} strokeWidth={4} />
    <path d="M0 -100 L0 100" stroke={P.creamD} strokeWidth={4} />
    {Array.from({ length: 8 }, (_, k) => <g key={k}><rect x={k < 4 ? -132 : 14} y={-72 + (k % 4) * 42} width={118} height={4} fill={P.line} opacity={0.4} />
      {k < n && <rect x={k < 4 ? -132 : 14} y={-84 + (k % 4) * 42} width={k === hl ? 118 : 70 + (k * 13) % 46} height={9} rx={4} fill={k === hl ? P.btc : P.ink} opacity={0.75} />}</g>)}
  </g>
)
// # a mining machine: a cabinet with fans and blinking lights
const Miner: React.FC<{ x: number; y: number; s?: number; f: number; from?: number; run?: boolean; win?: number; c?: string }> = ({ x, y, s = 1, f, from = 0, run = true, win = 0, c = '#3A4A56' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {win > 0 && <circle cy={-130} r={190} fill={P.amber} opacity={0.35 * win} />}
    <rect x={-110} y={-260} width={220} height={260} rx={14} fill={c} />
    {[-50, 50].map((dx) => <g key={dx} transform={`translate(${dx} -170) rotate(${run ? ((f - from) * 37) % 360 : 0})`}><circle r={40} fill="#22303A" />{[0, 90, 180, 270].map((a) => <ellipse key={a} rx={10} ry={32} fill="#9AA8B4" transform={`rotate(${a + 45})`} />)}</g>)}
    {[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={-70 + k * 35} cy={-60} r={8} fill={run && ((f - from + k * 3) % 12 < 6) ? P.green : '#5A6A76'} />)}
    <rect x={-90} y={-30} width={180} height={14} rx={6} fill="#22303A" />
  </g>
)
// # a combination lock dial
const Lock: React.FC<{ x: number; y: number; s?: number; spin?: number; open?: number }> = ({ x, y, s = 1, spin = 0, open = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M-60 -40 L-60 ${-120 - 40 * open} Q-60 ${-190 - 40 * open} 0 ${-190 - 40 * open} Q60 ${-190 - 40 * open} 60 ${-120 - 40 * open} L60 ${open > 0 ? -80 - 40 * open : -40}`} stroke="#9AA8B4" strokeWidth={26} fill="none" />
    <rect x={-110} y={-60} width={220} height={190} rx={24} fill={P.btc} stroke={P.btcD} strokeWidth={8} />
    <circle cx={0} cy={36} r={64} fill="#22303A" />
    <g transform={`translate(0 36) rotate(${spin})`}>{Array.from({ length: 12 }, (_, k) => <rect key={k} x={-3} y={-58} width={6} height={k % 3 ? 10 : 18} fill="#FFFFFF" transform={`rotate(${k * 30})`} />)}<path d="M0 -40 L8 -20 L-8 -20 Z" fill={P.amber} /></g>
  </g>
)

// ------------------------------------------------------------ sets
// # the 2008 attic at midnight: sloped roof beams, a round window over a sleeping city, an old desk with a boxy monitor
const Attic: React.FC<{ id: string; children?: React.ReactNode; empty?: number }> = ({ id, children }) => (
  <g>
    <rect width={SW} height={SH} fill={P.night} />
    <path d="M0 0 L540 -40 L1080 0 L1080 360 L540 160 L0 360 Z" fill={P.nightL} />
    {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M${k * 270 - 40} ${380 - Math.abs(k - 2) * 100} L${k * 270} ${1300}`} stroke="#0C2228" strokeWidth={30} opacity={0.6} />)}
    {/* # round window with the city at night */}
    <circle cx={780} cy={560} r={210} fill="#0C2228" /><circle cx={780} cy={560} r={186} fill="#1E3A6A" />
    {[[640, 640, 60, 120], [710, 590, 70, 170], [800, 620, 60, 140], [870, 570, 70, 190]].map(([x, y, w, h], k) => <g key={k}><rect x={x} y={y} width={w} height={h} fill="#14284A" />{[0, 1, 2].map((j) => <rect key={j} x={x + 12 + (j % 2) * 26} y={y + 16 + j * 34} width={14} height={18} fill={P.amber} opacity={0.7} />)}</g>)}
    <circle cx={720} cy={460} r={30} fill="#FFF1C8" />
    <rect x={776} y={374} width={8} height={372} fill="#0C2228" /><rect x={594} y={556} width={372} height={8} fill="#0C2228" />
    {/* # boxes, a coat stand, the floorboards */}
    {[[90, 1240, 180, 140], [140, 1110, 130, 130]].map(([x, y, w, h], k) => <rect key={k} x={x} y={y} width={w} height={h} rx={6} fill="#5A4A3A" stroke="#3A2A1A" strokeWidth={4} />)}
    <rect y={1380} width={SW} height={SH - 1380} fill="#3A2A20" />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={0} y={1410 + k * 90} width={SW} height={5} fill="#2A1A10" />)}
    {/* # the desk + boxy monitor + keyboard */}
    <rect x={300} y={1180} width={520} height={30} rx={6} fill={P.wood} /><rect x={330} y={1210} width={24} height={200} fill={P.wood} /><rect x={766} y={1210} width={24} height={200} fill={P.wood} />
    <rect x={430} y={960} width={260} height={210} rx={18} fill="#C8C2B0" /><rect x={452} y={980} width={216} height={160} rx={10} fill="#0F2A20" />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={470} y={995 + k * 22} width={80 + (k * 37) % 100} height={8} fill="#5AF0A0" opacity={0.8} />)}
    <rect x={520} y={1170} width={80} height={14} fill="#A8A290" /><rect x={430} y={1186} width={260} height={18} rx={4} fill="#A8A290" />
    <LightPool id={`${id}-scr`} x={560} y={1060} rx={300} ry={260} color="#7AF0C0" o={0.18} />
    {children}
  </g>
)
// # the seaside town: mint sky, sea, cream houses with coral roofs, a clock tower, a market square with stalls
const TOWN_Y = 1500
const Town: React.FC<{ id: string; children?: React.ReactNode; bank?: boolean }> = ({ id, children, bank }) => (
  <g>
    <defs><linearGradient id={`${id}-s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8EDCF0" /><stop offset="1" stopColor={P.sky} /></linearGradient></defs>
    <rect width={SW} height={SH} fill={`url(#${id}-s)`} />
    {[[200, 230], [780, 300]].map(([x, y], k) => <g key={k}><ellipse cx={x} cy={y} rx={120} ry={44} fill="#FFFFFF" /><ellipse cx={x - 70} cy={y + 14} rx={70} ry={32} fill="#FFFFFF" /></g>)}
    <rect y={760} width={SW} height={160} fill={P.sea} />
    {Array.from({ length: 7 }, (_, k) => <path key={k} d={`M${k * 160} ${800 + (k % 2) * 40} q30 -14 60 0`} stroke="#FFFFFF" strokeWidth={5} fill="none" opacity={0.6} />)}
    {/* # houses */}
    {[[0, 860, 180], [170, 820, 200], [740, 840, 180], [910, 800, 170]].map(([x, y, w], k) => <g key={k}>
      <rect x={x} y={y} width={w} height={640} fill={k % 2 ? P.cream : '#FFE9D2'} />
      <path d={`M${x - 14} ${y} L${x + w / 2} ${y - 90} L${x + w + 14} ${y} Z`} fill={k % 2 ? P.coral : P.mintD} />
      {[0, 1, 2, 3].map((j) => <rect key={j} x={x + 26 + (j % 2) * (w / 2 - 10)} y={y + 50 + Math.floor(j / 2) * 150} width={w / 2 - 50} height={90} rx={6} fill="#BFE6F5" stroke={P.wood} strokeWidth={4} />)}
    </g>)}
    {/* # clock tower (or the bank when `bank`) in the middle */}
    {bank ? <g transform="translate(540 1500)">
      <rect x={-200} y={-600} width={400} height={600} fill="#EDE6D6" /><path d="M-230 -600 L0 -740 L230 -600 Z" fill="#D8CDB4" stroke="#BFB290" strokeWidth={6} />
      {Array.from({ length: 4 }, (_, k) => <rect key={k} x={-160 + k * 100} y={-560} width={40} height={500} fill="#FFFFFF" />)}
      {[0, 1, 2].map((k) => <rect key={k} x={-240 + k * -10} y={-60 + k * 20} width={480 + k * 20} height={20} fill="#D8CDB4" />)}
      <circle cx={0} cy={-660} r={30} fill={P.amber} />
    </g> : <g transform="translate(540 1500)">
      <rect x={-90} y={-760} width={180} height={760} fill="#F2E2C6" /><path d="M-110 -760 L0 -880 L110 -760 Z" fill={P.coral} />
      <circle cx={0} cy={-640} r={64} fill={P.cream} stroke={P.wood} strokeWidth={8} /><path d="M0 -640 L0 -690 M0 -640 L30 -626" stroke={P.ink} strokeWidth={8} strokeLinecap="round" />
      <path d="M-50 0 L-50 -140 Q0 -200 50 -140 L50 0 Z" fill={P.wood} />
    </g>}
    {/* # market square cobbles + two stalls */}
    <rect y={TOWN_Y} width={SW} height={SH - TOWN_Y} fill="#E8D8B8" />
    {Array.from({ length: 5 }, (_, r) => Array.from({ length: 10 }, (_, c) => <ellipse key={`${r}${c}`} cx={c * 120 + (r % 2) * 60} cy={TOWN_Y + 40 + r * 90} rx={52} ry={22} fill="#D8C49C" />))}
    {children}
  </g>
)
// # a market stall with a striped awning and a crate of goods
const Stall: React.FC<{ x: number; y: number; c: string; goods: 'apple' | 'fish' | 'bread' }> = ({ x, y, c, goods }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-150} y={-300} width={14} height={300} fill={P.wood} /><rect x={136} y={-300} width={14} height={300} fill={P.wood} />
    <path d="M-170 -300 L170 -300 L150 -230 L-150 -230 Z" fill={c} />
    {Array.from({ length: 5 }, (_, k) => <path key={k} d={`M${-150 + k * 60} -230 q30 26 60 0`} fill={k % 2 ? P.cream : c} />)}
    <rect x={-150} y={-110} width={300} height={110} rx={8} fill={P.woodL} />
    {Array.from({ length: 6 }, (_, k) => goods === 'apple' ? <circle key={k} cx={-110 + k * 44} cy={-122} r={22} fill={P.red} /> : goods === 'fish' ? <ellipse key={k} cx={-110 + k * 44} cy={-122} rx={22} ry={12} fill="#9AB8C8" /> : <ellipse key={k} cx={-110 + k * 44} cy={-124} rx={22} ry={14} fill="#D99A4A" />)}
  </g>
)

// ============================================================ 1: the mystery (s1–s3)
const BtHook: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), y2008 = c('s1:2008'), satoshi = c('s1:satoshi'), sent = c('s1:sent'), paper = c('s1:paper'), vanished = c('s1:vanished')
  const s2 = c('s2'), nobody = c('s2:nobody'), created = c('s2:created'), bitcoin = c('s2:bitcoin')
  const s3 = c('s3'), coins = c('s3:coins'), list = c('s3:list')
  const shot = cut(f, [[s1, 'attic'], [s3, 'coin']])
  if (shot === 'attic') {
    // # midnight, 2008: a hooded figure types; nine pages lift off the desk and flutter out of the round window over the city;
    // # then the chair is empty, only the screen glows — and the pages land as a glowing coin over the city
    const gone = on(f, vanished, 14)
    const cam = camAt(f, [[s1, 540, 1000, 1], [sent, 620, 900, 1.08], [s2, 700, 760, 1.15]], 30)
    return (
      <g>
        <Shot cam={cam}>
          <Attic id="bth">
            {/* # calendar 2008 */}
            <g transform="translate(200 640)"><rect x={-90} y={-80} width={180} height={170} rx={8} fill={P.cream} /><rect x={-90} y={-80} width={180} height={44} rx={8} fill={P.coral} />
              <text x={0} y={60} textAnchor="middle" fill={P.ink} opacity={on(f, y2008, 8)} style={{ font: '900 70px "Bebas Neue", "Inter"' }}>2008</text></g>
            {/* # the hooded stranger at the desk (dark cloak, no face), fading out on "vanished" */}
            <g opacity={1 - gone} transform="translate(560 1380)">
              <path d="M-120 0 Q-130 -300 -60 -380 Q0 -440 60 -380 Q130 -300 120 0 Z" fill="#0A1A20" />
              <path d="M-70 -360 Q0 -480 70 -360 Q40 -330 0 -330 Q-40 -330 -70 -360 Z" fill="#0F2830" />
              <ellipse cx={0} cy={-350} rx={44} ry={36} fill="#000" opacity={0.9} />
            </g>
            <rect x={470} y={1210} width={180} height={20} rx={6} fill={P.woodL} opacity={0.6} />
            {/* # nine pages flutter from the desk out of the round window */}
            {f >= paper - 6 && Array.from({ length: 9 }, (_, k) => {
              const t = Math.min(1, Math.max(0, (f - paper + 6 - k * 3) / 34))
              const x = lerp(560, 780 + (k - 4) * 30, t), y = lerp(1150, 560 + (k % 3) * 30, easeOut(t)) - 140 * Math.sin(t * Math.PI)
              return <g key={k} transform={`translate(${x} ${y}) rotate(${(k - 4) * 12 + t * 90}) scale(${1 - 0.6 * t})`} opacity={1 - span(f, nobody + k, nobody + k + 10)}><rect x={-40} y={-52} width={80} height={104} rx={4} fill={P.paper} />{[0, 1, 2, 3].map((j) => <rect key={j} x={-28} y={-38 + j * 20} width={56} height={6} fill={P.line} />)}</g>
            })}
            {/* # a coin of light appears over the city on "created Bitcoin" */}
            {f >= created && <Btc x={780} y={560} s={1.4 * on(f, created, 12)} />}
            {f >= nobody && <g opacity={on(f, nobody, 10) * (1 - on(f, created, 10))}><circle cx={560} cy={1060} r={56} fill={P.cream} /><text x={560} y={1090} textAnchor="middle" fill={P.ink} style={{ font: '900 80px "Bebas Neue", "Inter"' }}>?</text></g>}
            {f >= satoshi && f < satoshi - 1 && null}{f >= bitcoin && f < bitcoin - 1 && null}
          </Attic>
        </Shot>
        <Grade id="bth" tint="#4AE0C0" tintO={0.05} vig={0.6} />
      </g>
    )
  }
  // # 'coin': a big shiny coin on a table — on "no coins" it cracks open into nothing but a long paper list unrolling
  const crack = easeOut(span(f, coins - 2, coins + 12))
  const unroll = easeOut(span(f, coins + 4, list + 20))
  const cam = camAt(f, [[s3, 540, 1000, 1.05], [list, 540, 1100, 1]], 30)
  return (
    <g>
      <Shot cam={cam}>
        <Attic id="btc">
          <g opacity={1 - crack}><Btc x={560} y={760} s={3.2} /></g>
          {crack > 0 && crack < 1 && [-1, 1].map((d) => <g key={d} transform={`translate(${560 + d * 120 * crack} ${760 + 60 * crack}) rotate(${d * 30 * crack})`} opacity={1 - crack}><path d={`M0 -166 A166 166 0 0 ${d > 0 ? 1 : 0} 0 166 Z`} fill={P.btc} /></g>)}
          {f >= coins + 4 && <g>
            <rect x={380} y={560} width={360} height={60} rx={30} fill={P.creamD} />
            <rect x={400} y={590} width={320} height={580 * unroll} fill={P.paper} />
            {Array.from({ length: Math.floor(12 * unroll) }, (_, k) => <rect key={k} x={430} y={620 + k * 46} width={160 + (k * 47) % 110} height={12} rx={6} fill={P.ink} opacity={0.6} />)}
          </g>}
        </Attic>
      </Shot>
      <Grade id="btc" tint="#4AE0C0" tintO={0.05} vig={0.55} />
    </g>
  )
}

// ============================================================ 2: the town and the bank (s4–s6)
const BtTown: React.FC<PieceProps> = ({ f, c }) => {
  const s4 = c('s4'), s5 = c('s5'), town = c('s5:town'), leoW = c('s5:leo'), miaW = c('s5:mia'), buy = c('s5:buy'), sell = c('s5:sell')
  const s6 = c('s6'), bank = c('s6:bank'), list = c('s6:list'), owns = c('s6:owns'), wrong = c('s6:wrong'), trust = c('s6:trust')
  const shot = cut(f, [[s4, 'square'], [s6, 'bank']])
  if (shot === 'square') {
    // # bright morning in the seaside town: Mia sells apples, Leo pays her; townsfolk trade at stalls
    const cam = camAt(f, [[s4, 540, 900, 1], [s5, 540, 1100, 1.05], [buy, 540, 1200, 1.1]], 34)
    return (
      <g>
        <Shot cam={cam}>
          <Town id="btt">
            <Stall x={200} y={TOWN_Y} c={P.coral} goods="apple" />
            <Stall x={880} y={TOWN_Y} c={P.mintD} goods="fish" />
            {f >= town && [0, 1, 2].map((k) => folk(k, { x: 100 + k * 440, y: 1820, s: 0.8, arms: k % 2 ? 'offer' : 'stand', face: 'happy', flip: k === 2 }))}
            {f >= miaW - 6 && mia({ x: 330, y: 1720, s: 1.1, arms: f >= sell ? 'offer' : 'stand', face: 'happy' })}
            {f >= leoW - 6 && leo({ x: 680, y: 1720, s: 1.1, arms: f >= buy ? 'offer' : 'stand', face: 'happy', flip: true })}
            {f >= buy && (() => { const h = hand(680, 1720, 1.1, 'offer', true); return <circle cx={lerp(h.x, 420, span(f, buy, buy + 16))} cy={h.y} r={20} fill={P.amber} stroke={P.btcD} strokeWidth={4} /> })()}
            {f >= sell && (() => { const h = hand(330, 1720, 1.1, 'offer'); return <circle cx={lerp(h.x, 600, span(f, sell, sell + 16))} cy={h.y} r={22} fill={P.red} /> })()}
          </Town>
        </Shot>
        <Grade id="btt" tint="#FFE7C0" tintO={0.05} vig={0.35} />
      </g>
    )
  }
  // # 'bank': the town bank — a banker behind the counter holds the one big ledger; ink blots a line ("gets it wrong"),
  // # the townsfolk can only shrug and trust
  const cam = camAt(f, [[s6, 540, 1000, 1], [list, 540, 1150, 1.1], [wrong, 540, 1200, 1.15]], 30)
  return (
    <g>
      <Shot cam={cam}>
        <Town id="btb" bank>
          <rect x={300} y={1300} width={480} height={220} rx={10} fill={P.wood} />
          <Kid x={540} y={1300} s={0.95} c="#3A4A6A" cd="#22304A" arms="hold" face={f >= wrong ? 'worried' : 'calm'} />
          <g transform={`translate(540 ${1300 - 205 * 0.95})`}><Notebook x={0} y={0} s={0.7} n={f >= list ? 8 : 4} hl={f >= wrong ? 5 : -1} red={on(f, wrong, 8)} /></g>
          {f >= wrong && <g opacity={on(f, wrong, 8)}><ellipse cx={590} cy={1110} rx={46} ry={30} fill="#1A2A4A" /><circle cx={640} cy={1140} r={12} fill="#1A2A4A" /></g>}
          {[0, 1, 2, 3].map((k) => folk(k + 1, { x: 120 + k * 280, y: 1820, s: 0.85, arms: f >= trust ? 'shrug' : 'stand', face: f >= wrong ? 'worried' : 'calm', flip: k > 1 }))}
          {f >= bank && f < bank - 1 && null}{f >= owns && f < owns - 1 && null}
        </Town>
      </Shot>
      <Grade id="btb" tint="#FFE7C0" tintO={0.05} vig={0.4} />
    </g>
  )
}

// ============================================================ 3: the shared notebook (s7–s8)
const BtNotebook: React.FC<PieceProps> = ({ f, c }) => {
  const s7 = c('s7'), tries = c('s7:tries'), everyone = c('s7:everyone'), copy = c('s7:copy'), notebook = c('s7:notebook')
  const s8 = c('s8'), pays = c('s8:pays'), shouts = c('s8:shouts'), writes = c('s8:writes'), down = c('s8:down')
  // # every townsperson pulls out the SAME notebook; Mia shouts through a cone "Mia → Leo", the same new line appears in every copy
  const written = f >= writes ? 7 : 6
  const cam = camAt(f, [[s7, 540, 1000, 1], [s8, 540, 1050, 1.04]], 30)
  const people = [[150, 1300, 0], [400, 1260, 1], [680, 1260, 2], [930, 1300, 3], [270, 1760, 4], [810, 1760, 0]] as const
  return (
    <g>
      <Shot cam={cam}>
        <Town id="btn">
          {people.map(([x, y, k], i) => <g key={i} opacity={on(f, everyone + i * 2, 8)}>
            {folk(k, { x, y, s: 0.75, arms: 'hold', face: 'happy', flip: x > 540 })}
            <Notebook x={x} y={y - 205 * 0.75 - 20} s={0.38 * on(f, copy + i, 8)} n={written} hl={f >= writes ? 6 : -1} />
            {f >= writes && <circle cx={x} cy={y - 205 * 0.75 - 20} r={70} fill={P.btc} opacity={0.25 * (1 - span(f, writes + i * 2, writes + i * 2 + 20))} />}
          </g>)}
          {mia({ x: 470, y: 1650, s: 1.05, arms: f >= shouts ? 'point' : 'stand', face: 'happy' })}
          {leo({ x: 630, y: 1650, s: 1.05, arms: f >= pays ? 'offer' : 'stand', face: 'happy', flip: true })}
          {/* # Mia's shout: sound rings + a drawn "coin → Leo" line, not words */}
          {f >= shouts && [0, 1, 2].map((k) => <circle key={k} cx={470} cy={1320} r={60 + ((f - shouts) * 6 + k * 50) % 300} fill="none" stroke={P.coral} strokeWidth={6} opacity={0.6 * (1 - (((f - shouts) * 6 + k * 50) % 300) / 300)} />)}
          {f >= tries && f < tries - 1 && null}{f >= notebook && f < notebook - 1 && null}{f >= down && f < down - 1 && null}
        </Town>
      </Shot>
      <Grade id="btn" tint="#FFE7C0" tintO={0.05} vig={0.35} />
    </g>
  )
}

// ============================================================ 4: mining — the puzzle race (s9–s12)
const BtMining: React.FC<PieceProps> = ({ f, c }) => {
  const s9 = c('s9'), write = c('s9:write'), page = c('s9:page'), mining = c('s9:mining')
  const s10 = c('s10'), ten = c('s10:ten'), computers = c('s10:computers'), race = c('s10:race'), puzzle = c('s10:puzzle'), lock = c('s10:lock'), trillions = c('s10:trillions')
  const s11 = c('s11'), crack = c('s11:crack'), writes = c('s11:writes'), prize = c('s11:prize'), brand = c('s11:brand'), created = c('s11:created')
  const s12 = c('s12'), made = c('s12:made'), race2 = c('s12:race')
  const shot = cut(f, [[s9, 'page'], [s10, 'race']])
  if (shot === 'page') {
    // # the town hall wall: a giant blank page waits, the clock tower ticks toward the next page
    const cam = camAt(f, [[s9, 540, 1000, 1], [mining, 540, 1100, 1]], 30)
    return (
      <g>
        <Shot cam={cam}>
          <Town id="btp">
            <g transform={`translate(540 900) scale(${0.6 + 0.4 * on(f, page, 12)})`}><Notebook x={0} y={0} s={1.6} n={f >= write ? 0 : 0} /></g>
            {f >= mining && [0, 1, 2].map((k) => <Miner key={k} x={220 + k * 320} y={1760} s={0.7} f={f} from={mining} run c={['#3A4A56', '#4A3A56', '#3A5646'][k]} />)}
          </Town>
        </Shot>
        <Grade id="btp" tint="#FFE7C0" tintO={0.05} vig={0.35} />
      </g>
    )
  }
  // # 'race': a workshop at night with rows of whirring mining machines; a giant combination lock spins wildly;
  // # Leo's machine cracks it — the lock pops open, Leo writes the page, and fresh bitcoins pop out for him
  const spin = f < crack ? (f - s10) * 47 : (crack - s10) * 47
  const opened = easeOut(span(f, crack, crack + 10))
  const coins = f < brand ? 0 : Math.min(3, Math.floor((f - brand) / 6) + 1)
  const cam = camAt(f, [[s10, 540, 1000, 1], [lock, 540, 760, 1.15], [crack, 540, 1000, 1], [s12, 540, 1100, 1.05]], 30)
  return (
    <g>
      <Shot cam={cam}>
        <rect width={SW} height={SH} fill="#1E3A44" />
        {Array.from({ length: 10 }, (_, k) => <rect key={k} x={k * 110} y={0} width={6} height={1500} fill="#2A4A56" />)}
        <Rays id="btr-r" x={540} y={0} angle={0} len={1500} n={3} color={P.amber} o={0.06} />
        <rect y={1500} width={SW} height={SH - 1500} fill="#2A3A40" />
        {/* # the clock: about every ten minutes */}
        <g transform="translate(170 300)" opacity={on(f, ten - 4, 8)}><circle r={90} fill={P.cream} stroke={P.wood} strokeWidth={10} /><path d={`M0 0 L0 -60`} stroke={P.ink} strokeWidth={8} strokeLinecap="round" transform={`rotate(${60 * span(f, ten, crack)})`} /><path d="M0 0 L0 -60 A60 60 0 0 1 52 -30 Z" fill={P.btc} opacity={0.5} /></g>
        <Lock x={540} y={640} s={1.5} spin={spin} open={opened} />
        {[0, 1, 2, 3].map((k) => <Miner key={k} x={150 + k * 260} y={1560} s={0.8} f={f} from={computers} run={f >= computers && f < crack + 40} win={k === 1 ? on(f, crack, 8) : 0} c={['#3A4A56', '#4A3A56', '#3A5646', '#56463A'][k]} />)}
        {f >= crack && leo({ x: 410, y: 1820, s: 0.9, arms: f >= prize ? 'cheer' : 'point', face: 'happy' })}
        {f >= writes && <Notebook x={780} y={1080} s={0.7} n={8 * Math.min(1, (f - writes) / 20)} />}
        {Array.from({ length: coins }, (_, k) => <Btc key={k} x={410 + (k - 1) * 110} y={lerp(1300, 1060, span(f, brand + k * 6, brand + k * 6 + 10))} s={0.8} />)}
        {f >= puzzle && f < crack && <g opacity={0.8}>{Array.from({ length: 10 }, (_, k) => <rect key={k} x={60 + ((k * 97 + (f - puzzle) * 23) % 960)} y={1100 + (k % 4) * 40} width={40} height={10} rx={4} fill={P.green} opacity={0.6} />)}</g>}
        {[race, trillions, created, made, race2].map((q, k) => f >= q && f < q - 1 && <g key={k} />)}
      </Shot>
      <Grade id="btr" tint={P.amber} tintO={0.06} vig={0.5} />
    </g>
  )
}

// ============================================================ 5: halving + the 21 million cap (s13–s14)
const BtHalving: React.FC<PieceProps> = ({ f, c }) => {
  const s13 = c('s13'), prize = c('s13:prize'), p3125 = c('s13:3125'), page = c('s13:page'), four = c('s13:four'), cut2 = c('s13:cut'), half = c('s13:half')
  const s14 = c('s14'), m21 = c('s14:21'), million = c('s14:million'), exist = c('s14:exist')
  const shot = cut(f, [[s13, 'podium'], [s14, 'tube']])
  if (shot === 'podium') {
    // # on a little prize podium in the town square, a pile of 3 coins + a slice; then a baker's knife cuts the pile in half
    const chop = easeOut(span(f, cut2 - 4, half + 8))
    const cam = camAt(f, [[s13, 540, 1000, 1], [p3125, 540, 1100, 1.1]], 30)
    return (
      <g>
        <Shot cam={cam}>
          <Town id="bth2">
            <g transform="translate(540 1500)"><rect x={-200} y={-220} width={400} height={220} fill={P.cream} stroke={P.creamD} strokeWidth={6} /><rect x={-230} y={-250} width={460} height={34} fill={P.coral} /></g>
            {[0, 1, 2].map((k) => <g key={k} transform={`translate(${k < 2 && chop > 0 ? (k === 0 ? -1 : 1) * 0 : 0} 0)`}><Btc x={420 + k * 120 + (chop > 0 ? (k < 1.5 ? -60 : 60) * chop : 0)} y={1190} s={1.1} o={k === 2 ? 1 - 0.7 * chop : 1} /></g>)}
            <g transform={`translate(${780 + 60 * chop} 1200) scale(0.5)`} opacity={1 - 0.7 * chop}><path d="M0 -52 A52 52 0 0 1 52 0 L0 0 Z" fill={P.btc} /></g>
            {f >= p3125 && <Tag f={f} at={p3125} x={540} y={980} text="3.125" color={P.btc} ink={P.ink} s={1.3} />}
            {f >= cut2 - 6 && <g transform={`translate(${lerp(900, 560, easeInOut(span(f, cut2 - 6, cut2 + 4)))} ${lerp(900, 1120, chop)}) rotate(-70)`}><rect x={-20} y={-200} width={40} height={200} rx={6} fill="#D8DEE4" /><rect x={-26} y={0} width={52} height={90} rx={10} fill={P.wood} /></g>}
            {f >= four && <g transform="translate(860 700)" opacity={on(f, four, 8)}><rect x={-90} y={-80} width={180} height={170} rx={8} fill={P.cream} /><rect x={-90} y={-80} width={180} height={44} rx={8} fill={P.coral} />
              {[0, 1, 2, 3].map((k) => <rect key={k} x={-70 + k * 36} y={-10} width={28} height={70} rx={4} fill={P.mintD} opacity={on(f, four + k * 3, 6)} />)}</g>}
            {f >= prize && f < prize - 1 && null}{f >= page && f < page - 1 && null}
          </Town>
        </Shot>
        <Grade id="bth2" tint="#FFE7C0" tintO={0.05} vig={0.35} />
      </g>
    )
  }
  // # 'tube': a tall glass tube on the town hall steps fills with coins — fast at first, then slower and slower —
  // # it can never pass the brass line at the top: 21 million
  const fillT = easeOut(span(f, s14, exist + 30))
  const cam = camAt(f, [[s14, 540, 1000, 1], [m21, 540, 700, 1.1]], 30)
  return (
    <g>
      <Shot cam={cam}>
        <Town id="btu">
          <rect x={400} y={420} width={280} height={1080} rx={30} fill="#FFFFFF" opacity={0.35} stroke="#FFFFFF" strokeWidth={8} />
          <rect x={414} y={1500 - 1000 * 0.96 * fillT} width={252} height={1000 * 0.96 * fillT - 14} rx={20} fill={P.btc} opacity={0.85} />
          {Array.from({ length: Math.floor(20 * fillT) }, (_, k) => <circle key={k} cx={450 + (k * 53) % 190} cy={1460 - k * 46} r={18} fill="#FFD08A" opacity={0.7} />)}
          <rect x={360} y={460} width={360} height={16} rx={6} fill="#B8862A" />
          {f >= m21 && <Tag f={f} at={m21} x={540} y={350} text="21M" color={P.btc} ink={P.ink} s={1.3} />}
          {leo({ x: 220, y: 1760, s: 0.95, arms: 'point', face: 'happy' })}{mia({ x: 860, y: 1760, s: 0.95, arms: 'stand', face: 'happy', flip: true })}
          {f >= million && f < million - 1 && null}
        </Town>
      </Shot>
      <Grade id="btu" tint="#FFE7C0" tintO={0.05} vig={0.35} />
    </g>
  )
}

// ============================================================ 6: the chain + the copycats (s15–s16)
const BtChain: React.FC<PieceProps> = ({ f, c }) => {
  const s15 = c('s15'), cheating = c('s15:cheating'), change = c('s15:change'), redo = c('s15:redo'), faster = c('s15:faster'), together = c('s15:together')
  const s16 = c('s16'), first = c('s16:first'), thousands = c('s16:thousands'), copied = c('s16:copied')
  const shot = cut(f, [[s15, 'chain'], [s16, 'copies']])
  if (shot === 'chain') {
    // # pages linked by chain links across the sky; a sneaky kid with a pencil tries to change an old page —
    // # every page after it flashes red, while the whole town's copies keep the true line and he slinks off
    const sneak = lerp(-200, 280, easeOut(span(f, cheating - 6, change + 10)))
    const cam = camAt(f, [[s15, 540, 900, 1], [redo, 540, 1000, 1]], 30)
    return (
      <g>
        <Shot cam={cam}>
          <Town id="btch">
            {Array.from({ length: 5 }, (_, k) => {
              const x = 140 + k * 200, y = 560 + (k % 2) * 60
              const redK = f >= redo && k >= 1 ? on(f, redo + (k - 1) * 4, 6) * (1 - on(f, together, 10)) : 0
              return <g key={k}>{k > 0 && <g><ellipse cx={x - 100} cy={y - 30} rx={30} ry={14} fill="none" stroke="#9AA8B4" strokeWidth={8} /><ellipse cx={x - 80} cy={y - 30} rx={30} ry={14} fill="none" stroke="#7A8894" strokeWidth={8} /></g>}
                <Notebook x={x} y={y} s={0.55} n={8} red={redK} /></g>
            })}
            {f >= cheating - 6 && <g opacity={1 - on(f, together, 12)}><Kid x={sneak} y={1760} s={0.95} c="#3A3A4A" cd="#22222A" arms="point" face="smug" />
              <rect x={sneak + 120} y={1460} width={12} height={90} rx={4} fill={P.amber} transform={`rotate(30 ${sneak + 126} 1505)`} /></g>}
            {f >= faster && [0, 1, 2, 3].map((k) => folk(k, { x: 560 + k * 140, y: 1800, s: 0.75, arms: 'hold', face: 'smug', flip: true }))}
          </Town>
        </Shot>
        <Grade id="btch" tint="#FFE7C0" tintO={0.05} vig={0.35} />
      </g>
    )
  }
  // # 'copies': the big orange bitcoin in the middle; around it, coins of every colour pop up and fill the sky (copycats)
  const cam = camAt(f, [[s16, 540, 1000, 1], [thousands, 540, 1000, 1.05]], 30)
  const n = f < thousands ? 0 : Math.min(40, Math.floor((f - thousands) * 1.2))
  return (
    <g>
      <Shot cam={cam}>
        <Town id="btco">
          <Btc x={540} y={900} s={2.4 * on(f, s16, 10)} />
          {f >= first && <circle cx={540} cy={900} r={170} fill="none" stroke="#FFFFFF" strokeWidth={8} opacity={on(f, first, 8)} />}
          {Array.from({ length: n }, (_, k) => {
            const a = k * 2.4, r = 260 + (k % 5) * 70
            return <g key={k} transform={`translate(${540 + Math.cos(a) * r} ${900 + Math.sin(a) * r * 0.9}) scale(0.55)`}><circle r={50} fill={['#6A8AE0', '#9A6AE8', '#3FB06A', '#E0503A', '#5AC8E0', '#E2A93A', '#C0C8D0'][k % 7]} /><circle r={36} fill="none" stroke="#FFFFFF" strokeWidth={5} opacity={0.6} /></g>
          })}
          {leo({ x: 200, y: 1800, s: 0.9, arms: f >= copied ? 'shrug' : 'stand', face: 'happy' })}
        </Town>
      </Shot>
      <Grade id="btco" tint="#FFE7C0" tintO={0.05} vig={0.35} />
    </g>
  )
}

// ============================================================ 7: the twist (s17–s18)
const BtEnd: React.FC<PieceProps> = ({ f, c }) => {
  const s17 = c('s17'), twist = c('s17:twist'), s18 = c('s18'), coin = c('s18:coin'), line = c('s18:line'), world = c('s18:world'), writing = c('s18:writing')
  // # sunset over the sea: Leo opens his empty hands (no coin), then points up — his one glowing line in the giant
  // # notebook projected across the sky, while tiny lights all over the coast (the whole world's copies) blink on
  const cam = camAt(f, [[s17, 540, 1100, 1.05], [line, 540, 900, 1], [world, 540, 1000, 0.98]], 34)
  const lights = f < world ? 0 : Math.min(30, Math.floor((f - world) * 1.5))
  return (
    <g>
      <Shot cam={cam}>
        <defs><linearGradient id="bte-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F2A06A" /><stop offset="1" stopColor="#FFD9A0" /></linearGradient></defs>
        <rect width={SW} height={SH} fill="url(#bte-s)" />
        <circle cx={540} cy={1020} r={140} fill="#FFE7B0" />
        <rect y={1020} width={SW} height={400} fill="#E08A7A" opacity={0.9} />
        {Array.from({ length: 8 }, (_, k) => <rect key={k} x={380 + (k % 3) * 40} y={1050 + k * 30} width={200 - k * 14} height={6} fill="#FFE7B0" opacity={0.6} />)}
        <rect y={1420} width={SW} height={SH - 1420} fill="#C9A27A" />
        {/* # the giant notebook in the sky */}
        <g opacity={on(f, s18, 12)}><Notebook x={540} y={520} s={2.4} n={8} hl={f >= line ? 6 : -1} /></g>
        {/* # coast lights = copies everywhere */}
        {Array.from({ length: lights }, (_, k) => <circle key={k} cx={30 + (k * 71) % 1020} cy={1000 + ((k * 37) % 30) - (k % 3) * 10} r={7} fill="#FFF1B8" />)}
        {leo({ x: 540, y: 1780, s: 1.15, arms: f >= line ? 'point' : f >= coin ? 'shrug' : 'stand', face: 'happy' })}
        {f >= twist && f < s18 && <circle cx={540} cy={960} r={40 + 900 * easeOut(span(f, twist, twist + 20))} fill="none" stroke="#FFFFFF" strokeWidth={10} opacity={0.4 * (1 - span(f, twist, twist + 20))} />}
        {f >= writing && f < writing - 1 && null}
      </Shot>
      <Grade id="bte" tint="#FFB86B" tintO={0.08} vig={0.45} />
    </g>
  )
}

export const STORYBTC = [
  makePiece('bt-hook', 'Bitcoin mystery: midnight in a 2008 attic, a hooded stranger at a boxy computer; nine pages flutter out of the round window over the city, the chair is suddenly empty, a coin of light appears; then a shiny coin cracks open and is only a paper list unrolling', {
    canvas: 'tall', mood: 'light', Component: BtHook,
    beats: [...beat('s1', ['', '2008', 'satoshi', 'sent', 'paper', 'vanished']), ...beat('s2', ['', 'nobody', 'satoshi', 'paper', 'created', 'bitcoin']), ...beat('s3', ['', 'coins', 'list'])],
    scenes: [
      { at: 's1', name: '2008 attic at midnight', drawn: ['roof beams', 'round window with city', 'old computer', 'desk', 'boxes', 'calendar 2008', 'hooded stranger', 'flying pages'] },
      { at: 's3', name: 'coin turning into a list', drawn: ['bitcoin coin cracking', 'unrolling paper list', 'attic desk'] },
    ],
    sfx: [] }),
  makePiece('bt-town', 'Bitcoin town: a bright seaside town with a clock tower and market stalls, Mia sells Leo apples; then the town bank where one banker holds the only ledger, ink blots a line and the townsfolk shrug', {
    canvas: 'tall', mood: 'light', Component: BtTown,
    beats: [...beat('s4', ['']), ...beat('s5', ['', 'town', 'leo', 'mia', 'buy', 'sell']), ...beat('s6', ['', 'bank', 'list', 'owns', 'wrong', 'trust'])],
    scenes: [
      { at: 's4', name: 'seaside town market square', drawn: ['sea', 'cream houses', 'clock tower', 'market stalls', 'cobbles', 'Leo', 'Mia', 'townsfolk'] },
      { at: 's6', name: 'town bank', drawn: ['columned bank', 'counter', 'banker with ledger', 'ink blot', 'townsfolk'] },
    ],
    sfx: [] }),
  makePiece('bt-notebook', 'Bitcoin notebook: every townsperson holds a copy of the same notebook; Mia shouts out her payment to Leo and the same new line glows in every copy at once', {
    canvas: 'tall', mood: 'light', Component: BtNotebook,
    beats: [...beat('s7', ['', 'tries', 'everyone', 'copy', 'notebook']), ...beat('s8', ['', 'pays', 'shouts', 'writes', 'down'])],
    scenes: [{ at: 's7', name: 'town square with shared notebooks', drawn: ['townsfolk with notebooks', 'Mia shouting', 'Leo', 'houses', 'sea', 'clock tower'] }],
    sfx: [] }),
  makePiece('bt-mining', 'Bitcoin mining: a giant blank page waits on the square; then a night workshop of whirring mining machines and a giant combination lock spinning; Leo\'s machine cracks it, the lock pops open, he writes the page and fresh bitcoins pop out for him', {
    canvas: 'tall', mood: 'light', Component: BtMining,
    beats: [...beat('s9', ['', 'write', 'page', 'mining']), ...beat('s10', ['', 'ten', 'computers', 'race', 'puzzle', 'lock', 'trillions']), ...beat('s11', ['', 'crack', 'writes', 'prize', 'brand', 'created']), ...beat('s12', ['', 'made', 'race'])],
    scenes: [
      { at: 's9', name: 'blank page on the square', drawn: ['giant blank notebook page', 'mining machines', 'town'] },
      { at: 's10', name: 'night mining workshop', drawn: ['rows of mining machines', 'giant combination lock', 'clock', 'Leo', 'new bitcoins', 'notebook page'] },
    ],
    sfx: [['s11:crack', 'ding', 0.3]] }),
  makePiece('bt-halving', 'Bitcoin halving: on a prize podium a pile of 3.125 bitcoins, a big knife cuts the pile in half as a calendar ticks four years; then a tall glass tube fills with coins, slower and slower, never passing the brass 21M line', {
    canvas: 'tall', mood: 'light', Component: BtHalving,
    beats: [...beat('s13', ['', 'prize', '3125', 'page', 'four', 'cut', 'half']), ...beat('s14', ['', '21', 'million', 'exist'])],
    scenes: [
      { at: 's13', name: 'prize podium on the square', drawn: ['podium', 'bitcoin pile', 'knife', 'calendar', 'town'] },
      { at: 's14', name: 'glass tube of coins', drawn: ['tall glass tube', 'coins filling', 'brass cap line', 'Leo', 'Mia', 'town'] },
    ],
    sfx: [] }),
  makePiece('bt-chain', 'Bitcoin chain: notebook pages linked by chains across the sky; a sneaky kid tries to change an old page and every page after it flashes red, while the townsfolk\'s copies hold the truth; then coins of every colour pop up around the big bitcoin — thousands of copycats', {
    canvas: 'tall', mood: 'light', Component: BtChain,
    beats: [...beat('s15', ['', 'cheating', 'change', 'redo', 'faster', 'together']), ...beat('s16', ['', 'first', 'thousands', 'copied'])],
    scenes: [
      { at: 's15', name: 'chain of pages over the town', drawn: ['chained notebook pages', 'sneaky kid with pencil', 'townsfolk', 'houses'] },
      { at: 's16', name: 'copycat coins', drawn: ['big bitcoin', 'many coloured coins', 'Leo', 'town'] },
    ],
    sfx: [] }),
  makePiece('bt-end', 'Bitcoin twist: sunset over the sea, Leo shows empty hands — no coin — then points up at his one glowing line in a giant notebook across the sky, while lights along the whole coast blink on: everyone keeps a copy', {
    canvas: 'tall', mood: 'light', Component: BtEnd,
    beats: [...beat('s17', ['', 'twist']), ...beat('s18', ['', 'coin', 'line', 'world', 'writing'])],
    scenes: [{ at: 's17', name: 'sunset over the sea', drawn: ['setting sun', 'sea reflections', 'giant notebook in the sky', 'coast lights', 'Leo', 'beach'] }],
    sfx: [] }),
]
