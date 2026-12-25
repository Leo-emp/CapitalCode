// ============================================================
// POST — "Your tax refund is a 0% loan to the government" (fresh topic, 2026-12-12).
// Fresh art direction: a spring tax-season palette (mint, money green,
// tangerine, cream, deep forest ink), every set drawn here for this post.
// Story: your $3,273 refund lands and feels like a bonus → it came from too
// much tax taken out of every paycheck → split by 12 = about $273 a month you
// never got → twist: the government paid you 0% on it while card balances
// cost about 22% a year → why it still feels good: one big check feels like
// free money → takeaway: fix your W-4 and keep the money every month.
// Sourced (temp/posts/<id>/facts.json): IRS 2026 filing season statistics
// (average refund $3,273, week ending May 1, 2026), IRS interest page (no
// interest on on-time refunds), Federal Reserve G.19 (22.30%, Nov 2025).
// ============================================================
import React from 'react'
import { getPose } from '../rig/pose'
import { act, Cast, Grade, handOf, LightPool, Planks, type At } from '../diorama/story/kit'
import { makePost } from './registry'

// # helpers: place a cast member, settle a pose at frame 200
const P = (x: number, y: number, s = 1.25): At => ({ x, y, scale: s })
const F = 200
const pose = (p: string, face: string) => act(F, [[0, p, face as never]])
const FEET = 1830
// # spring tax-season palette
const INK = '#10372B', MINT = '#8CF0C0', MONEY = '#2FA86B', MONEY_D = '#1E7A4C', TANG = '#FF9A3C', TANG_L = '#FFC58A'
const CREAM = '#FFF3DA', BUTTER = '#FFE08A', RED = '#E8483A', SKY = '#BFE6FF'
const BB = '"Bebas Neue"', IN = '"Inter"'

// ------------------------------------------------------------ shared props
// # vertical gradient wall / sky
const Grad: React.FC<{ id: string; a: string; b: string; y0?: number; h?: number }> = ({ id, a, b, y0 = 0, h = 1920 }) => (
  <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={a} /><stop offset="100%" stopColor={b} /></linearGradient></defs>
    <rect x={0} y={y0} width={1080} height={h} fill={`url(#${id})`} /></g>
)
// # a potted plant (leafy, spring)
const Plant: React.FC<{ x: number; y: number; s?: number; pot?: string }> = ({ x, y, s = 1, pot = TANG }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-55, -28, 0, 28, 55].map((r) => <ellipse key={r} cx={0} cy={-110} rx={22} ry={72} fill={r % 55 === 0 ? '#4CC08A' : MONEY} stroke={INK} strokeWidth={3} transform={`rotate(${r} 0 -40)`} />)}
    <path d="M-48 -40 L48 -40 L38 40 L-38 40 Z" fill={pot} stroke={INK} strokeWidth={4} /><rect x={-52} y={-48} width={104} height={14} rx={4} fill={TANG_L} stroke={INK} strokeWidth={3} />
  </g>
)
// # one gold coin, seen a little from above
const Coin: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={30} ry={12} fill="#C98A1E" stroke={INK} strokeWidth={3} />
    <ellipse cx={0} cy={0} rx={30} ry={12} fill="#FFCF4A" stroke={INK} strokeWidth={3} />
    <ellipse cx={0} cy={0} rx={18} ry={6} fill="none" stroke="#E0A21E" strokeWidth={3} />
  </g>
)
// # a stack of coins
const Stack: React.FC<{ x: number; y: number; n: number; s?: number }> = ({ x, y, n, s = 1 }) => (
  <g>{Array.from({ length: n }, (_, k) => <Coin key={k} x={x} y={y - k * 12 * s} s={s} />)}</g>
)
// # the US Treasury: columns, pediment, flag, steps (the place your money waits)
const Treasury: React.FC<{ x: number; y: number; s?: number; sign?: string }> = ({ x, y, s = 1, sign = 'U.S. TREASURY' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-300 -330 L0 -440 L300 -330 Z" fill="#F4EFE6" stroke={INK} strokeWidth={6} />
    <circle cx={0} cy={-370} r={22} fill={BUTTER} stroke={INK} strokeWidth={4} />
    <rect x={-290} y={-330} width={580} height={46} fill="#E6DED0" stroke={INK} strokeWidth={5} />
    <text y={-297} textAnchor="middle" fill={INK} style={{ font: `400 34px ${BB}`, letterSpacing: 6 }}>{sign}</text>
    {Array.from({ length: 6 }, (_, k) => <g key={k}><rect x={-262 + k * 98} y={-284} width={44} height={250} fill="#FBF8F2" stroke={INK} strokeWidth={4} />
      {[0, 1, 2].map((l) => <line key={l} x1={-252 + k * 98 + l * 12} y1={-274} x2={-252 + k * 98 + l * 12} y2={-44} stroke="#DAD2C4" strokeWidth={3} />)}</g>)}
    {Array.from({ length: 3 }, (_, k) => <rect key={k} x={-310 - k * 24} y={-34 + k * 26} width={620 + k * 48} height={26} fill={k % 2 ? '#E6DED0' : '#F0EAE0'} stroke={INK} strokeWidth={3} />)}
    <rect x={-4} y={-600} width={8} height={170} fill="#5A616B" />
    <path d="M4 -596 h110 v66 h-110 Z" fill="#FFFFFF" stroke={INK} strokeWidth={3} />{[0, 1, 2, 3].map((r) => <rect key={r} x={4} y={-596 + r * 17} width={110} height={8} fill={RED} />)}<rect x={4} y={-596} width={46} height={34} fill="#2A4A8A" />
  </g>
)
// # a phone gripped in the hand point (screen glows)
const HeldPhone: React.FC<{ p: string; at: At; r?: number }> = ({ p, at, r = -8 }) => {
  const h = handOf(getPose(p as never), at)
  return (
    <g transform={`translate(${h.x + 6} ${h.y - 34}) rotate(${r})`}>
      <rect x={-34} y={-62} width={68} height={124} rx={12} fill={INK} />
      <rect x={-28} y={-52} width={56} height={100} rx={6} fill={MINT} /><rect x={-22} y={-44} width={44} height={30} rx={4} fill="#FFFFFF" opacity={0.85} />
      <rect x={-22} y={-6} width={30} height={8} rx={3} fill={INK} opacity={0.5} /><rect x={-22} y={10} width={40} height={14} rx={4} fill={MONEY} />
    </g>
  )
}
// # a speech-tail bubble from the phone to a big screen card
const Tail: React.FC<{ from: [number, number]; x: number; y: number }> = ({ from, x, y }) => (
  <path d={`M${x - 40} ${y - 30} L${from[0]} ${from[1]} L${x + 30} ${y + 10} Z`} fill="#FFFFFF" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
)
// # a spring window: blue sky, a blossom tree, a fence
const SpringWindow: React.FC<{ x: number; y: number; w: number; h: number; id: string }> = ({ x, y, w, h, id }) => (
  <g>
    <defs><clipPath id={id}><rect x={x} y={y} width={w} height={h} /></clipPath></defs>
    <g clipPath={`url(#${id})`}>
      <rect x={x} y={y} width={w} height={h} fill={SKY} />
      <ellipse cx={x + w * 0.3} cy={y + 70} rx={70} ry={26} fill="#FFFFFF" /><ellipse cx={x + w * 0.4} cy={y + 52} rx={50} ry={26} fill="#FFFFFF" />
      <rect x={x} y={y + h - 90} width={w} height={90} fill="#7FD08A" />
      {Array.from({ length: 9 }, (_, k) => <rect key={k} x={x + k * (w / 8)} y={y + h - 130} width={14} height={70} fill="#FFFFFF" stroke={INK} strokeWidth={2} />)}
      <rect x={x} y={y + h - 116} width={w} height={10} fill="#FFFFFF" />
      <rect x={x + w * 0.7 - 12} y={y + h - 260} width={24} height={200} fill="#7A4A2A" />
      {[[0, -300, 90], [-70, -250, 70], [70, -250, 70], [-30, -350, 60], [50, -340, 60]].map(([dx, dy, r], k) => <circle key={k} cx={x + w * 0.7 + dx} cy={y + h + dy} r={r} fill={k % 2 ? '#FFB8CF' : '#FF9CBC'} stroke={INK} strokeWidth={3} />)}
    </g>
    <rect x={x} y={y} width={w} height={h} fill="none" stroke="#FFFFFF" strokeWidth={18} />
    <rect x={x + w / 2 - 7} y={y} width={14} height={h} fill="#FFFFFF" /><rect x={x} y={y + h / 2 - 7} width={w} height={14} fill="#FFFFFF" />
    <rect x={x - 20} y={y + h} width={w + 40} height={22} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
  </g>
)

// ------------------------------------------------------------ 1 · hook: the refund lands on your phone, it feels like a bonus
const BankCard: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-210} y={-230} width={420} height={460} rx={34} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
    <rect x={-186} y={-206} width={372} height={70} rx={16} fill={MONEY} />
    <text x={-166} y={-160} fill="#FFFFFF" style={{ font: `800 26px ${IN}` }}>MY BANK · CHECKING</text>
    <circle cx={150} cy={-171} r={18} fill={MINT} />
    <text x={-176} y={-90} fill="#5A6A62" style={{ font: `700 22px ${IN}` }}>NEW DEPOSIT</text>
    <text x={-176} y={-54} fill={INK} style={{ font: `800 24px ${IN}` }}>IRS TREAS 310 TAX REF</text>
    <text x={-180} y={60} fill={MONEY_D} style={{ font: `400 130px ${BB}` }}>+$3,273</text>
    <path d="M-176 96 H176" stroke="#D8E4DC" strokeWidth={3} />
    <rect x={-176} y={120} width={352} height={70} rx={35} fill={TANG} stroke={INK} strokeWidth={4} />
    <text y={166} textAnchor="middle" fill="#FFFFFF" style={{ font: `800 28px ${IN}` }}>TREAT YOURSELF?</text>
  </g>
)
const Confetti: React.FC<{ x0: number; x1: number; y0: number; y1: number; n: number }> = ({ x0, x1, y0, y1, n }) => (
  <g>{Array.from({ length: n }, (_, k) => {
    const x = x0 + ((k * 137) % (x1 - x0)), y = y0 + ((k * 89) % (y1 - y0))
    return <rect key={k} x={x} y={y} width={18} height={9} rx={2} fill={[TANG, MINT, BUTTER, '#FF9CBC', '#7FC8FF'][k % 5]} transform={`rotate(${(k * 47) % 180} ${x} ${y})`} />
  })}</g>
)
const Kitchen: React.FC = () => (
  <g>
    <Grad id="t1-w" a="#FFF6E2" b="#FFE6C4" />
    {/* # pastel tiles + window + shelf with jars */}
    {Array.from({ length: 6 }, (_, r) => Array.from({ length: 12 }, (_, c) => <rect key={`${r}${c}`} x={c * 92} y={1010 + r * 70} width={88} height={66} fill={(r + c) % 2 ? '#DDF6EA' : '#EAFBF2'} />))}
    <SpringWindow x={90} y={680} w={380} h={320} id="t1-win" />
    <rect x={620} y={820} width={420} height={18} fill="#C98A4A" stroke={INK} strokeWidth={3} />
    {[0, 1, 2, 3].map((k) => <g key={k} transform={`translate(${660 + k * 100} 820)`}><rect x={-34} y={-96} width={68} height={96} rx={12} fill="#FFFFFF" stroke={INK} strokeWidth={3} opacity={0.9} /><rect x={-34} y={-50} width={68} height={50} rx={6} fill={[TANG, MONEY, BUTTER, '#FF9CBC'][k]} /><rect x={-38} y={-108} width={76} height={18} rx={4} fill={INK} /></g>)}
    {/* # wall calendar: APRIL */}
    <g transform="translate(560 930)"><rect x={-70} y={-80} width={140} height={160} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><rect x={-70} y={-80} width={140} height={40} rx={8} fill={RED} />
      <text y={-50} textAnchor="middle" fill="#FFFFFF" style={{ font: `400 30px ${BB}` }}>APRIL</text>
      {Array.from({ length: 3 }, (_, r) => Array.from({ length: 4 }, (_, c) => <rect key={`${r}${c}`} x={-58 + c * 30} y={-28 + r * 34} width={24} height={26} fill="#F0F0F0" />))}</g>
    {/* # counter + cabinets */}
    <rect x={0} y={1430} width={1080} height={40} fill="#F4F0E8" stroke={INK} strokeWidth={5} />
    <rect x={0} y={1470} width={1080} height={450} fill={MONEY} />
    {Array.from({ length: 5 }, (_, k) => <g key={k}><rect x={20 + k * 214} y={1500} width={190} height={380} rx={10} fill="#3CBE7E" stroke={INK} strokeWidth={4} /><rect x={20 + k * 214 + 150} y={1660} width={14} height={60} rx={6} fill={INK} /></g>)}
    {/* # mug + fruit bowl on the counter */}
    <g transform="translate(860 1430)"><path d="M-110 0 Q0 90 110 0 Z" fill="#FFFFFF" stroke={INK} strokeWidth={4} />{[[-50, -20, TANG], [0, -30, '#FF5A5A'], [50, -20, BUTTER], [-20, -46, '#7FD08A']].map(([dx, dy, c], k) => <circle key={k} cx={dx as number} cy={dy as number} r={30} fill={c as string} stroke={INK} strokeWidth={3} />)}</g>
    <g transform="translate(1010 1430)"><rect x={-26} y={-60} width={52} height={60} rx={8} fill={TANG} stroke={INK} strokeWidth={4} /><path d="M26 -46 q24 0 24 18 t-24 18" stroke={INK} strokeWidth={5} fill="none" /></g>
    <Plant x={70} y={1430} s={0.9} />
  </g>
)
const SceneRefund: React.FC = () => (
  <g>
    <Kitchen />
    <LightPool id="t1-l" x={760} y={1300} rx={360} ry={300} color="#FFE7A0" o={0.35} />
    <Confetti x0={520} x1={1060} y0={1000} y1={1180} n={22} />
    <Cast who="hero" pose={pose('phone', 'smiling')} at={P(300, FEET)} f={F} />
    <HeldPhone p="phone" at={P(300, FEET)} />
    <Tail from={[380, 1330]} x={560} y={1360} />
    <BankCard x={770} y={1420} s={0.86} />
    <Grade id="t1-g" tint="#FFE6C4" tintO={0.05} vig={0.4} />
  </g>
)

// ------------------------------------------------------------ 2 · where it came from: every paycheck, too much tax taken out
const PayStub: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-250} y={-260} width={500} height={520} rx={18} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
    <rect x={-250} y={-260} width={500} height={76} rx={18} fill={INK} /><rect x={-250} y={-200} width={500} height={16} fill={INK} />
    <text y={-208} textAnchor="middle" fill={MINT} style={{ font: `400 46px ${BB}`, letterSpacing: 4 }}>YOUR PAYCHECK</text>
    {/* # one bar = the gross pay, split into what you keep and the tax taken */}
    <text x={-220} y={-138} fill="#5A6A62" style={{ font: `700 22px ${IN}` }}>EVERY PAYDAY, BEFORE YOU SEE IT:</text>
    <rect x={-220} y={-116} width={440} height={64} rx={10} fill="#E8F2EC" stroke={INK} strokeWidth={3} />
    <rect x={-220} y={-116} width={250} height={64} rx={10} fill={MONEY} />
    <rect x={30} y={-116} width={110} height={64} fill="#5A7A9A" />
    <rect x={140} y={-116} width={80} height={64} rx={10} fill={TANG} />
    <text x={-200} y={-74} fill="#FFFFFF" style={{ font: `800 22px ${IN}` }}>YOU KEEP</text>
    {/* # the legend: tax you owe vs the extra on top */}
    <rect x={-220} y={-20} width={36} height={36} rx={6} fill="#5A7A9A" /><text x={-170} y={8} fill={INK} style={{ font: `800 26px ${IN}` }}>TAX YOU OWE</text>
    <rect x={-220} y={40} width={36} height={36} rx={6} fill={TANG} /><text x={-170} y={68} fill={INK} style={{ font: `800 26px ${IN}` }}>EXTRA TAKEN</text>
    <path d="M150 -44 Q170 20 120 60" stroke={TANG} strokeWidth={6} fill="none" strokeDasharray="10 8" />
    <path d="M-220 112 H220" stroke="#D8E4DC" strokeWidth={3} strokeDasharray="8 6" />
    <text x={-220} y={168} fill={INK} style={{ font: `400 50px ${BB}` }}>FEDERAL TAX WITHHELD</text>
    <rect x={-220} y={190} width={440} height={40} rx={20} fill={TANG_L} />
    <text y={218} textAnchor="middle" fill={INK} style={{ font: `800 22px ${IN}` }}>MORE THAN YOU OWE</text>
  </g>
)
const SceneStub: React.FC = () => (
  <g>
    <Grad id="t2-w" a="#DFF5EA" b="#CBEEDC" />
    {/* # office: big window wall with a city, a wall clock, a filing cabinet */}
    <rect x={0} y={640} width={1080} height={460} fill="#A8DCF0" />
    {Array.from({ length: 9 }, (_, k) => { const bh = 180 + ((k * 61) % 200); return <g key={k}><rect x={k * 122} y={1100 - bh} width={110} height={bh} fill={k % 2 ? '#7FB8D0' : '#6AA6C0'} />
      {Array.from({ length: Math.floor(bh / 40) }, (_, r) => <rect key={r} x={k * 122 + 14} y={1100 - bh + 16 + r * 40} width={82} height={14} fill="#DFF3FA" opacity={0.6} />)}</g> })}
    {[0, 1, 2, 3].map((k) => <rect key={k} x={k * 270 - 6} y={640} width={12} height={460} fill="#FFFFFF" />)}
    <rect x={0} y={1100} width={1080} height={18} fill="#FFFFFF" />
    <g transform="translate(920 560)"><circle r={60} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><line x1={0} y1={0} x2={0} y2={-38} stroke={INK} strokeWidth={6} strokeLinecap="round" /><line x1={0} y1={0} x2={28} y2={10} stroke={INK} strokeWidth={6} strokeLinecap="round" /></g>
    {/* # carpet floor */}
    <rect x={0} y={1560} width={1080} height={360} fill="#3E8A6A" />
    {Array.from({ length: 6 }, (_, r) => <rect key={r} x={0} y={1560 + r * 60} width={1080} height={3} fill="#2F7458" />)}
    {/* # the desk with a laptop and papers */}
    <rect x={560} y={1500} width={520} height={34} rx={6} fill="#C98A5A" stroke={INK} strokeWidth={5} />
    <rect x={590} y={1534} width={22} height={240} fill="#7E5236" /><rect x={1030} y={1534} width={22} height={240} fill="#7E5236" />
    <g transform="translate(980 1500)"><path d="M-80 0 L80 0 L60 -110 L-60 -110 Z" fill="#5A616B" stroke={INK} strokeWidth={4} /><rect x={-52} y={-102} width={104} height={86} fill={MINT} /></g>
    <Plant x={640} y={1500} s={0.6} />
    {/* # filing cabinet */}
    <g transform="translate(110 1560)"><rect x={-90} y={-360} width={180} height={360} rx={8} fill="#9AA6B2" stroke={INK} strokeWidth={5} />{[0, 1, 2].map((k) => <g key={k}><rect x={-76} y={-346 + k * 116} width={152} height={104} rx={6} fill="#B4BFCA" stroke={INK} strokeWidth={3} /><rect x={-24} y={-300 + k * 116} width={48} height={12} rx={6} fill={INK} /></g>)}</g>
    <PayStub x={760} y={1250} s={0.92} />
    <Cast who="hero" pose={pose('read', 'thinking')} at={P(330, FEET)} f={F} />
    {/* # the small paycheck in your hand (same stub, tiny) */}
    {(() => { const h = handOf(getPose('read'), P(330, FEET)); return <g transform={`translate(${h.x + 20} ${h.y - 40}) rotate(-6)`}><rect x={-70} y={-50} width={140} height={100} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><rect x={-70} y={-50} width={140} height={22} fill={INK} /><rect x={-56} y={-12} width={70} height={18} fill={MONEY} /><rect x={14} y={-12} width={22} height={18} fill="#5A7A9A" /><rect x={36} y={-12} width={20} height={18} fill={TANG} /><rect x={-56} y={20} width={90} height={8} fill={INK} opacity={0.3} /></g> })()}
    <Grade id="t2-g" tint="#CBEEDC" tintO={0.05} vig={0.38} />
  </g>
)

// ------------------------------------------------------------ 3 · split by 12: an envelope a month walks off to the Treasury
const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']
const Envelope: React.FC<{ x: number; y: number; m: string; r?: number; s?: number }> = ({ x, y, m, r = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-62} y={-42} width={124} height={84} rx={6} fill={CREAM} stroke={INK} strokeWidth={4} />
    <path d="M-62 -42 L0 6 L62 -42" fill="none" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <circle cx={0} cy={4} r={12} fill={TANG} stroke={INK} strokeWidth={3} />
    <rect x={-50} y={20} width={100} height={20} rx={4} fill={MONEY} /><text y={36} textAnchor="middle" fill="#FFFFFF" style={{ font: `800 16px ${IN}` }}>{m}</text>
  </g>
)
const SceneMonths: React.FC = () => (
  <g>
    <Grad id="t3-s" a="#9FDCF7" b="#E6F7EE" h={1500} />
    {[[200, 700, 1], [820, 640, 0.8]].map(([x, y, s]) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`} opacity={0.95}><ellipse cx={0} cy={0} rx={110} ry={40} fill="#FFFFFF" /><ellipse cx={40} cy={-26} rx={70} ry={40} fill="#FFFFFF" /></g>)}
    {/* # the Treasury, right; trees; the path of envelopes from you to its doors */}
    <Treasury x={760} y={1420} s={0.82} />
    {[[1040, 1400], [480, 1390]].map(([x, y]) => <g key={x}><rect x={x - 12} y={y - 60} width={24} height={130} fill="#6A4028" /><circle cx={x} cy={y - 120} r={90} fill="#4CC08A" stroke={INK} strokeWidth={4} /><circle cx={x - 40} cy={y - 90} r={56} fill={MONEY} /></g>)}
    <rect x={0} y={1440} width={1080} height={480} fill="#9FD88A" />
    {/* # stone path */}
    <path d="M60 1920 Q300 1640 760 1460 L860 1460 Q420 1680 300 1920 Z" fill="#E8DFCF" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 8 }, (_, k) => <ellipse key={k} cx={200 + k * 80} cy={1840 - k * 50} rx={22} ry={8} fill="#D4C8B4" />)}
    {[[60, 1520], [980, 1600], [880, 1840], [140, 1700]].map(([x, y], k) => <g key={k}>{[0, 1, 2].map((p) => <circle key={p} cx={x + p * 18 - 18} cy={y - (p % 2) * 10} r={10} fill={k % 2 ? BUTTER : '#FF9CBC'} stroke={INK} strokeWidth={2} />)}</g>)}
    {/* # 12 envelopes in a line floating from your hand to the Treasury doors */}
    {MONTHS.map((m, k) => {
      // # two rows of 6 (JAN–JUN above, JUL–DEC below), each a gentle arc toward the doors
      const row = k < 6 ? 0 : 1, i = k % 6, x = 566 + i * 82 + row * 36, y = 1232 + row * 84 - Math.sin((i / 5) * Math.PI) * 26
      return <Envelope key={m} x={x} y={y} m={m} r={(i % 2) * 6 - 3} s={0.64} />
    })}
    {/* # a coin pile already sitting inside the doors */}
    <Stack x={690} y={1452} n={5} s={0.8} /><Stack x={760} y={1456} n={7} s={0.8} /><Stack x={830} y={1452} n={4} s={0.8} />
    <Cast who="hero" pose={pose('offer', 'worried')} at={P(220, FEET)} f={F} />
    <Grade id="t3-g" tint="#E6F7EE" tintO={0.05} vig={0.38} />
  </g>
)

// ------------------------------------------------------------ 4 · twist: 0% at the Treasury vs 22% on your card
const Vault: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-230} y={-300} width={460} height={420} rx={20} fill="#8A96A4" stroke={INK} strokeWidth={6} />
    <circle cx={0} cy={-90} r={170} fill="#B4BFCA" stroke={INK} strokeWidth={6} />
    <circle cx={0} cy={-90} r={130} fill="#C9D3DE" stroke={INK} strokeWidth={4} />
    {[0, 60, 120].map((r) => <rect key={r} x={-110} y={-96} width={220} height={12} rx={6} fill={INK} transform={`rotate(${r} 0 -90)`} />)}
    <circle cx={0} cy={-90} r={30} fill={INK} />
    {/* # your coins piled in front, earning nothing */}
    <Stack x={-150} y={100} n={6} s={0.9} /><Stack x={-80} y={104} n={9} s={0.9} /><Stack x={-10} y={100} n={5} s={0.9} />
    {/* # the 0% plaque */}
    <g transform="translate(130 60)"><rect x={-90} y={-60} width={180} height={120} rx={14} fill={MINT} stroke={INK} strokeWidth={5} />
      <text y={14} textAnchor="middle" fill={INK} style={{ font: `400 84px ${BB}` }}>0%</text><text y={46} textAnchor="middle" fill={INK} style={{ font: `800 18px ${IN}` }}>INTEREST TO YOU</text></g>
  </g>
)
const CardBill: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(4) scale(${s})`}>
    <rect x={-170} y={-210} width={340} height={420} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <text x={-140} y={-160} fill={INK} style={{ font: `400 40px ${BB}` }}>CARD STATEMENT</text>
    {/* # a credit card drawn on the bill */}
    <rect x={-140} y={-130} width={170} height={106} rx={12} fill="#2A4A8A" stroke={INK} strokeWidth={3} /><rect x={-122} y={-104} width={36} height={26} rx={4} fill={BUTTER} /><rect x={-122} y={-56} width={120} height={10} rx={4} fill="#FFFFFF" opacity={0.7} />
    {[0, 1, 2].map((k) => <rect key={k} x={-140} y={10 + k * 30} width={k === 2 ? 160 : 280} height={12} fill={INK} opacity={0.25} />)}
    <rect x={-150} y={110} width={300} height={80} rx={12} fill="#FFE2DE" stroke={RED} strokeWidth={4} />
    <text x={-130} y={164} fill={RED} style={{ font: `400 58px ${BB}` }}>RATE ≈ 22%</text>
  </g>
)
const SceneTwist: React.FC = () => (
  <g>
    {/* # left half: the Treasury vault room (cool marble); right half: your kitchen table at night (warm lamp) */}
    <rect x={0} y={0} width={540} height={1920} fill="#D8E4EA" />
    {Array.from({ length: 8 }, (_, k) => <rect key={k} x={k * 70} y={0} width={30} height={1500} fill="#FFFFFF" opacity={0.25} />)}
    <rect x={0} y={1500} width={540} height={420} fill="#C4D0D8" />
    {Array.from({ length: 3 }, (_, r) => Array.from({ length: 4 }, (_, c) => (r + c) % 2 === 0 && <rect key={`${r}${c}`} x={c * 135} y={1500 + r * 140} width={135} height={140} fill="#B0BEC8" />))}
    <text x={270} y={1110} textAnchor="middle" fill={INK} style={{ font: `400 46px ${BB}`, letterSpacing: 6 }}>U.S. TREASURY</text>
    <Vault x={270} y={1440} />
    <rect x={540} y={0} width={540} height={1920} fill="#2E3E66" />
    <rect x={600} y={680} width={300} height={360} fill="#1A2440" stroke="#F4E2C8" strokeWidth={14} /><circle cx={820} cy={760} r={30} fill="#FFF3C8" /><circle cx={832} cy={752} r={26} fill="#1A2440" />
    <LightPool id="t4-l" x={860} y={1380} rx={300} ry={320} color="#FFD27A" o={0.32} />
    <g transform="translate(990 1120)"><rect x={-6} y={0} width={12} height={250} fill="#3A2A20" /><path d="M-70 0 L70 0 L40 -90 L-40 -90 Z" fill="#FFE2A8" stroke={INK} strokeWidth={5} /></g>
    <rect x={540} y={1560} width={540} height={360} fill="#5A3A2A" />
    <rect x={560} y={1480} width={500} height={30} rx={6} fill="#C98A5A" stroke={INK} strokeWidth={5} />
    <rect x={590} y={1510} width={20} height={260} fill="#7E5236" /><rect x={1010} y={1510} width={20} height={260} fill="#7E5236" />
    <CardBill x={930} y={1320} s={0.72} />
    {/* # a dividing seam between the two worlds */}
    <rect x={532} y={0} width={16} height={1920} fill="#FFFFFF" />
    <Cast who="hero" pose={pose('facepalm', 'worried')} at={P(700, FEET, 1.15)} f={F} />
    <Grade id="t4-g" tint="#B8C8FF" tintO={0.04} vig={0.42} />
  </g>
)

// ------------------------------------------------------------ 5 · why it still feels good: one big check feels like free money
const GiantCheck: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(-4) scale(${s})`}>
    <rect x={-260} y={-120} width={520} height={240} rx={14} fill="#E9FFF2" stroke={INK} strokeWidth={7} />
    <rect x={-240} y={-100} width={480} height={200} rx={8} fill="none" stroke={MONEY} strokeWidth={3} strokeDasharray="10 6" />
    <text x={-220} y={-56} fill={MONEY_D} style={{ font: `800 22px ${IN}` }}>PAY TO: YOU</text>
    <text x={220} y={-56} textAnchor="end" fill={MONEY_D} style={{ font: `800 22px ${IN}` }}>TAX REFUND</text>
    <text y={44} textAnchor="middle" fill={INK} style={{ font: `400 110px ${BB}` }}>$3,273</text>
    <path d="M-220 80 H40" stroke={INK} strokeWidth={3} /><path d="M80 80 q30 -30 60 0 t60 0" stroke={INK} strokeWidth={4} fill="none" />
  </g>
)
const SceneFeel: React.FC = () => (
  <g>
    <Grad id="t5-s" a="#8FD8F5" b="#FFE9CC" h={1400} />
    {/* # a shopping street: shop with "BIG SPRING SALE" banner, an awning, a TV in the window */}
    <rect x={0} y={700} width={1080} height={760} fill="#F6D6B0" />
    <rect x={0} y={700} width={1080} height={60} fill="#E8B68A" />
    <text x={540} y={745} textAnchor="middle" fill={INK} style={{ font: `400 48px ${BB}`, letterSpacing: 8 }}>MAIN STREET ELECTRONICS</text>
    {Array.from({ length: 10 }, (_, k) => <path key={k} d={`M${k * 108} 800 L${k * 108 + 108} 800 L${k * 108 + 96} 880 L${k * 108 + 12} 880 Z`} fill={k % 2 ? TANG : '#FFFFFF'} stroke={INK} strokeWidth={3} />)}
    <rect x={40} y={900} width={1000} height={420} fill="#BFE8F6" stroke={INK} strokeWidth={6} />
    {[0, 1].map((k) => <rect key={k} x={40 + k * 500 - 4} y={900} width={8} height={420} fill="#FFFFFF" />)}
    {/* # a big TV and a game console in the window */}
    <g transform="translate(300 1110)"><rect x={-200} y={-130} width={400} height={240} rx={10} fill={INK} /><rect x={-186} y={-116} width={372} height={212} fill="#5ACBA0" /><circle cx={60} cy={-40} r={40} fill={BUTTER} /><rect x={-186} y={30} width={372} height={66} fill={MONEY} /><rect x={-20} y={110} width={40} height={40} fill={INK} /></g>
    <g transform="translate(840 1150) scale(0.9)"><rect x={-170} y={-70} width={340} height={150} rx={18} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text y={-6} textAnchor="middle" fill={RED} style={{ font: `400 52px ${BB}` }}>SPRING SALE</text><text y={52} textAnchor="middle" fill={INK} style={{ font: `800 24px ${IN}` }}>TREAT YOURSELF</text></g>
    <rect x={0} y={1320} width={1080} height={20} fill="#C98A4A" />
    {/* # sidewalk */}
    <rect x={0} y={1460} width={1080} height={460} fill="#D8D2C6" />
    {Array.from({ length: 4 }, (_, r) => Array.from({ length: 6 }, (_, c) => <rect key={`${r}${c}`} x={c * 190 - (r % 2) * 95} y={1470 + r * 115} width={184} height={108} fill="#E4DED2" />))}
    <rect x={0} y={1340} width={1080} height={120} fill="#ECE6DA" />
    <Plant x={980} y={1500} s={1.1} pot={MONEY_D} />
    {/* # small coins rolling away into a drain: the monthly money that just disappears */}
    <g transform="translate(860 1800)"><rect x={-90} y={-20} width={180} height={40} rx={6} fill="#5A616B" stroke={INK} strokeWidth={4} />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={-76 + k * 28} y={-12} width={12} height={24} fill="#2A2F36" />)}</g>
    {[[640, 1760], [700, 1785], [760, 1800]].map(([x, y], k) => <Coin key={k} x={x} y={y} s={0.6} />)}
    <Cast who="hero" pose={pose('holdUp', 'smiling')} at={P(400, FEET, 1.1)} f={F} />
    {(() => { const h = handOf(getPose('holdUp'), P(400, FEET, 1.1)); return <GiantCheck x={h.x - 20} y={h.y - 70} s={0.66} /> })()}
    <Grade id="t5-g" tint="#FFE9CC" tintO={0.05} vig={0.38} />
  </g>
)

// ------------------------------------------------------------ 6 · takeaway: fix your W-4, the money comes home every month
const W4Screen: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-250} y={-200} width={500} height={330} rx={20} fill={INK} />
    <rect x={-232} y={-182} width={464} height={294} rx={10} fill="#FFFFFF" />
    <text x={-210} y={-130} fill={INK} style={{ font: `400 52px ${BB}` }}>FORM W-4</text>
    <text x={210} y={-134} textAnchor="end" fill="#5A6A62" style={{ font: `700 18px ${IN}` }}>AT WORK</text>
    {['Step 1: your info', 'Step 3: credits', 'Step 4: adjust'].map((t, k) => <g key={t}>
      <rect x={-210} y={-104 + k * 64} width={40} height={40} rx={8} fill={MINT} stroke={INK} strokeWidth={3} />
      <path d={`M${-202} ${-84 + k * 64} l10 10 l18 -20`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
      <text x={-150} y={-74 + k * 64} fill={INK} style={{ font: `700 24px ${IN}` }}>{t}</text></g>)}
    <rect x={-30} y={130} width={60} height={50} fill="#5A616B" /><rect x={-110} y={176} width={220} height={14} rx={6} fill="#5A616B" />
  </g>
)
const Jar: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-100} y={-250} width={200} height={250} rx={34} fill="#DFF7FF" stroke={INK} strokeWidth={6} opacity={0.95} />
    <rect x={-80} y={-290} width={160} height={44} rx={10} fill={TANG} stroke={INK} strokeWidth={5} />
    {/* # coins filling the jar */}
    {Array.from({ length: 4 }, (_, r) => Array.from({ length: 3 }, (_, c) => <Coin key={`${r}${c}`} x={-56 + c * 56 + (r % 2) * 14} y={-30 - r * 30} s={0.8} />))}
    <rect x={-90} y={-210} width={180} height={64} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
    <text y={-182} textAnchor="middle" fill={INK} style={{ font: `800 22px ${IN}` }}>SAVINGS</text>
    <text y={-156} textAnchor="middle" fill={MONEY_D} style={{ font: `800 20px ${IN}` }}>+$273 / MONTH</text>
  </g>
)
const SceneW4: React.FC = () => (
  <g>
    <Grad id="t6-w" a="#E2F7EC" b="#FFF0D8" />
    {Array.from({ length: 12 }, (_, r) => Array.from({ length: 10 }, (_, c) => (r + c) % 2 === 0 && <circle key={`${r}${c}`} cx={c * 110 + 40} cy={r * 120 + 60} r={6} fill={MONEY} opacity={0.18} />))}
    <SpringWindow x={640} y={660} w={360} h={360} id="t6-win" />
    {/* # a bulletin board with a paycheck pinned + a sticky note */}
    <g transform="translate(220 860)"><rect x={-170} y={-130} width={340} height={260} rx={10} fill="#D8A86A" stroke={INK} strokeWidth={5} />
      <rect x={-140} y={-100} width={170} height={110} fill="#FFFFFF" stroke={INK} strokeWidth={3} transform="rotate(-4)" /><rect x={-128} y={-86} width={100} height={14} fill={MONEY} transform="rotate(-4)" />
      <rect x={50} y={-90} width={100} height={100} fill={BUTTER} stroke={INK} strokeWidth={3} transform="rotate(6 100 -40)" /><circle cx={100} cy={-88} r={8} fill={RED} /><circle cx={-60} cy={-100} r={8} fill={RED} /></g>
    {/* # wood floor + the desk */}
    <Planks y={1600} a="#B98A6A" b="#9A6A4E" />
    <rect x={140} y={1490} width={940} height={36} rx={8} fill="#C98A5A" stroke={INK} strokeWidth={6} />
    <rect x={180} y={1526} width={24} height={300} fill="#7E5236" /><rect x={1010} y={1526} width={24} height={300} fill="#7E5236" />
    <W4Screen x={600} y={1300} s={0.9} />
    <Jar x={930} y={1490} s={0.9} />
    <g transform="translate(260 1490)"><rect x={-34} y={-70} width={68} height={70} rx={10} fill={TANG} stroke={INK} strokeWidth={4} /><path d="M34 -54 q26 0 26 20 t-26 20" stroke={INK} strokeWidth={5} fill="none" /></g>
    <Plant x={1020} y={1820} s={1.0} />
    <Cast who="hero" pose={pose('thumbsUp', 'smiling')} at={P(170, FEET, 1.2)} f={F} />
    <Grade id="t6-g" tint="#FFF0D8" tintO={0.05} vig={0.38} />
  </g>
)

export const TAX_REFUND = makePost({
  id: 'your-tax-refund-is-a-0-loan-to-the-government',
  title: 'Your tax refund is a 0% loan to the government',
  job: null,
  art: 'your-tax-refund-is-a-0-loan-to-the-government',
  // # spring tax season: mint kicker, tangerine hot line, forest ink, tangerine save pill, butter note
  layout: 'top', // # made before the text-in-the-middle rule (r164)
  palette: { kicker: MINT, hot: TANG_L, ink: INK, save: '#E8781E', note: BUTTER },
  slides: [
    { scene: SceneRefund, crop45: 570, kicker: 'AVERAGE US REFUND IN 2026: $3,273', head: ['YOUR TAX REFUND', "ISN'T A BONUS."], hot: 1, pill: 'So what is it? →', facts: ['f_refund', 'f_refund_year'] },
    { scene: SceneStub, crop45: 570, kicker: 'WHERE THAT MONEY CAME FROM', head: ['EVERY PAYCHECK:', 'TOO MUCH TAX.'], hot: 1, note: 'Your job held back more than you owed.' },
    { scene: SceneMonths, crop45: 570, kicker: 'SPLIT IT OVER 12 MONTHS', head: ['$273 A MONTH', 'YOU NEVER GOT.'], hot: 1, note: '$3,273 ÷ 12 = $272.75 a month.', facts: ['f_month', 'f_month_r', 'f_months', 'f_refund'] },
    { scene: SceneTwist, crop45: 570, kicker: 'THE TWIST', head: ['THEY PAID YOU 0%.', 'CARDS CHARGE 22%.'], hot: 1, note: 'Card debt costs about 22% a year.', facts: ['f_zero', 'f_apr', 'f_apr_r'] },
    { scene: SceneFeel, crop45: 570, kicker: 'SO WHY DOES IT FEEL SO GOOD?', head: ['ONE BIG CHECK', 'FEELS LIKE A WIN.'], hot: 1, note: 'But it was your pay all along.' },
    { scene: SceneW4, crop45: 570, kicker: 'WHAT IT MEANS FOR YOU', head: ['FIX YOUR W-4.', 'KEEP IT MONTHLY.'], hot: 1, note: "Use the IRS's free Withholding Estimator.", facts: ['f_month_r'], examples: ['4'] /* # '4' is the form name W-4, not a number */ },
  ],
  save: 'Save for tax season',
  caption: {
    ig: "A big refund means you overpaid all year and the government held your money at 0%. Fix your W-4 and that money lands in your paycheck every month instead.",
    tiktok: 'Your tax refund was never a bonus. It was your pay, held at 0%.',
    tags: ['#money', '#personalfinance', '#taxes', '#taxrefund', '#taxseason', '#moneytips', '#financialliteracy', '#budgeting'],
    tiktokTags: ['#moneytok', '#taxrefund', '#taxes', '#personalfinance'],
  },
})
