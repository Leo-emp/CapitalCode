// ------------------------------------------------------------ OPEN DOORS — more props (ab- prefix)
import React from 'react'
import { clamp01, easeOut, lerp } from '../kit'
import { B, BIG, Shade, Victorian } from './kit'

// # a desk with a lamp; children sit on the desk top (y = -150)
export const Desk: React.FC<{ x: number; y: number; s?: number; o?: number; children?: React.ReactNode }> = ({ x, y, s = 1, o = 1, children }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <Shade x={0} y={0} w={380} /><rect x={-180} y={-160} width={360} height={22} rx={6} fill={B.woodD} />
    <rect x={-160} y={-138} width={14} height={138} fill={B.woodD} /><rect x={146} y={-138} width={14} height={138} fill={B.woodD} />
    <g transform="translate(0 -160)">{children}</g>
  </g>
)
// # a piggy bank (your savings)
export const Piggy: React.FC<{ x: number; y: number; s?: number; o?: number; safe?: number }> = ({ x, y, s = 1, o = 1, safe = 0 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {safe > 0 && <circle cy={-70} r={130} fill="url(#ab-glow)" opacity={safe} />}
    <Shade x={0} y={0} w={200} />
    {[-50, 40].map((lx) => <rect key={lx} x={lx} y={-36} width={22} height={36} rx={6} fill="#E88AA0" />)}
    <ellipse cx={0} cy={-80} rx={100} ry={66} fill="#F6A8BA" /><ellipse cx={-30} cy={-110} rx={40} ry={18} fill="#FFFFFF" opacity={0.25} />
    <ellipse cx={96} cy={-84} rx={22} ry={26} fill="#E88AA0" /><circle cx={92} cy={-88} r={4} fill="#9A4A5E" /><circle cx={102} cy={-80} r={4} fill="#9A4A5E" />
    <circle cx={56} cy={-110} r={7} fill={B.ink} /><path d="M20 -140 L36 -170 L50 -136 Z" fill="#E88AA0" />
    <rect x={-24} y={-148} width={44} height={8} rx={4} fill="#9A4A5E" />
  </g>
)
// # a market table with a small cardboard-box prototype on it
export const Stall: React.FC<{ x: number; y: number; s?: number; o?: number; box?: number }> = ({ x, y, s = 1, o = 1, box = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <Shade x={0} y={0} w={420} />
    <rect x={-200} y={-180} width={400} height={180} rx={8} fill={B.teal} /><rect x={-200} y={-180} width={400} height={26} fill={B.tealD} />
    {[-150, -50, 50, 150].map((sx, k) => <path key={sx} d={`M${sx - 50} -320 H${sx + 50} L${sx + 40} -270 H${sx - 40} Z`} fill={k % 2 ? '#FFFFFF' : B.coral} />)}
    <rect x={-206} y={-330} width={12} height={150} fill={B.woodD} /><rect x={194} y={-330} width={12} height={150} fill={B.woodD} />
    {box > 0 && <g transform={`translate(0 -180) scale(${easeOut(box)})`}><rect x={-50} y={-70} width={100} height={70} fill="#D9A66A" /><path d="M-50 -70 L-30 -90 H70 L50 -70 Z" fill="#E9BE88" /><path d="M50 -70 L70 -90 V-20 L50 0 Z" fill="#B88448" /><rect x={-16} y={-70} width={32} height={70} fill="#F2E0C0" opacity={0.6} /></g>}
  </g>
)
// # a clipboard with a big question mark (a survey) — the only glyph is "?"
export const Survey: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-80} y={-110} width={160} height={220} rx={12} fill={B.woodD} /><rect x={-66} y={-90} width={132} height={186} rx={6} fill="#FFFFFF" />
    <rect x={-30} y={-122} width={60} height={30} rx={8} fill="#8A8EAE" />
    <text y={40} textAnchor="middle" fill={B.inkSoft} style={BIG(130)}>?</text>
  </g>
)
// # a wallet: open and empty (moths) or closed
export const Wallet: React.FC<{ x: number; y: number; s?: number; o?: number; empty?: number }> = ({ x, y, s = 1, o = 1, empty = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-90} y={-60} width={180} height={120} rx={16} fill="#6A4A3A" /><rect x={-90} y={-60} width={180} height={40} rx={14} fill="#8A624E" />
    <rect x={-70} y={-48} width={140} height={14} rx={6} fill="#3A2A22" />
    {empty > 0 && [0, 1].map((k) => <g key={k} transform={`translate(${-20 + k * 50} ${-80 - 30 * empty - k * 14})`} opacity={empty}><ellipse rx={14} ry={8} fill="#D9CFC4" /><path d="M-4 0 L-26 -14 L-18 6 Z M4 0 L26 -14 L18 6 Z" fill="#EDE6DC" /></g>)}
  </g>
)
// # a share icon, a gift box and a play card: three cheap growth channels
export const ShareIcon: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><circle r={90} fill={B.blue} /><g fill="#FFFFFF"><circle cx={-34} cy={0} r={16} /><circle cx={30} cy={-34} r={16} /><circle cx={30} cy={34} r={16} /></g><path d="M-34 0 L30 -34 M-34 0 L30 34" stroke="#FFFFFF" strokeWidth={8} /></g>
)
export const Gift: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><rect x={-80} y={-60} width={160} height={120} rx={10} fill={B.coral} /><rect x={-90} y={-84} width={180} height={34} rx={8} fill={B.coralD} /><rect x={-14} y={-84} width={28} height={144} fill={B.gold} /><path d="M0 -84 Q-50 -140 -60 -100 Q-50 -80 0 -84 Q50 -140 60 -100 Q50 -80 0 -84" fill={B.gold} /></g>
)
export const PlayCard: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><rect x={-110} y={-70} width={220} height={140} rx={24} fill={B.red} /><path d="M-26 -36 L40 0 L-26 36 Z" fill="#FFFFFF" /></g>
)
// # a watering can pouring onto a spot
export const Can: React.FC<{ x: number; y: number; s?: number; o?: number; pour?: number; f?: number }> = ({ x, y, s = 1, o = 1, pour = 0, f = 0 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${lerp(0, 28, pour)}) scale(${s})`} opacity={o}>
    <rect x={-70} y={-60} width={120} height={110} rx={20} fill={B.teal} /><path d="M50 -30 L150 -80 L156 -66 L56 0 Z" fill={B.tealD} /><path d="M-70 -40 Q-130 -10 -70 30" fill="none" stroke={B.tealD} strokeWidth={14} />
    {pour > 0.3 && Array.from({ length: 6 }, (_, k) => <circle key={k} cx={160 + k * 6} cy={-70 + ((f * 6 + k * 22) % 130)} r={6} fill="#9FD8FF" />)}
  </g>
)
// # a telescope on a stand
export const Telescope: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M0 0 L-50 160 M0 0 L50 160 M0 0 V160" stroke="#3A3448" strokeWidth={10} />
    <g transform="rotate(-16)"><rect x={-40} y={-26} width={200} height={52} rx={14} fill={B.gold} /><rect x={150} y={-34} width={30} height={68} rx={8} fill={B.goldD} /><rect x={-70} y={-18} width={40} height={36} rx={8} fill={B.goldD} /></g>
  </g>
)
// # a ladder leaning on something
export const Ladder: React.FC<{ x: number; y: number; h: number; r?: number; o?: number }> = ({ x, y, h, r = 0, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r})`} opacity={o}><rect x={-40} y={-h} width={12} height={h} fill={B.woodD} /><rect x={28} y={-h} width={12} height={h} fill={B.woodD} />{Array.from({ length: Math.floor(h / 60) }, (_, k) => <rect key={k} x={-30} y={-40 - k * 60} width={60} height={10} fill={B.wood} />)}</g>
)
// # a task card: a white card with one picture glyph (no words)
export type TaskGlyph = 'mail' | 'camera' | 'code' | 'broom' | 'chat' | 'coin'
export const TaskCard: React.FC<{ x: number; y: number; g: TaskGlyph; s?: number; r?: number; o?: number; hue?: string }> = ({ x, y, g, s = 1, r = 0, o = 1, hue = B.coral }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-56} y={-56} width={112} height={112} rx={20} fill="#FFFFFF" /><rect x={-56} y={-56} width={112} height={112} rx={20} fill="none" stroke={hue} strokeWidth={6} />
    <g stroke={hue} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round">
      {g === 'mail' && <><rect x={-30} y={-20} width={60} height={42} rx={6} /><path d="M-30 -18 L0 6 L30 -18" /></>}
      {g === 'camera' && <><rect x={-32} y={-16} width={64} height={40} rx={8} /><circle cx={0} cy={4} r={12} /></>}
      {g === 'code' && <path d="M-14 -18 L-32 2 L-14 22 M14 -18 L32 2 L14 22" />}
      {g === 'broom' && <><path d="M0 -32 V8" /><path d="M-22 30 L-14 8 H14 L22 30 Z" fill={hue} /></>}
      {g === 'chat' && <path d="M-30 -20 H30 V16 H-6 L-20 30 V16 H-30 Z" />}
      {g === 'coin' && <><circle r={26} /><path d="M0 -14 V14" /></>}
    </g>
  </g>
)
// # the subscribe button with a bell; press 0..1
export const SubButton: React.FC<{ x: number; y: number; s?: number; o?: number; press?: number; bell?: number }> = ({ x, y, s = 1, o = 1, press = 0, bell = 0 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * (1 - 0.06 * Math.sin(Math.PI * clamp01(press)))})`} opacity={o}>
    <rect x={-230} y={-60} width={460} height={120} rx={60} fill={press > 0.5 ? '#9A9AA8' : B.red} />
    <text y={22} textAnchor="middle" fill="#FFFFFF" style={BIG(66, 3)}>{press > 0.5 ? 'SUBSCRIBED' : 'SUBSCRIBE'}</text>
    <g transform={`translate(320 0) rotate(${Math.sin(bell * 20) * 18 * (1 - bell)})`} opacity={clamp01(bell * 3)}><circle r={58} fill="#FFFFFF" /><path d="M-26 16 Q-26 -30 0 -32 Q26 -30 26 16 Z" fill={B.ink} /><rect x={-32} y={14} width={64} height={8} rx={4} fill={B.ink} /><circle cy={30} r={8} fill={B.ink} /></g>
  </g>
)
// # a tiny person token (for crowds / 100-visitor grids): head + body in a colour
export const Token: React.FC<{ x: number; y: number; s?: number; hue: string; o?: number }> = ({ x, y, s = 1, hue, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><circle cy={-44} r={14} fill={hue} /><path d="M-18 0 V-14 Q-18 -28 0 -28 Q18 -28 18 -14 V0 Z" fill={hue} /></g>
)
// # a billboard with a megaphone picture (paid ads)
export const Billboard: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-10} y={-260} width={20} height={260} fill="#3A3448" /><rect x={-150} y={-400} width={300} height={170} rx={8} fill="#FFFFFF" stroke="#3A3448" strokeWidth={8} />
    <g transform="translate(-20 -315) scale(0.7)"><path d="M-60 -24 L60 -80 V80 L-60 24 Z" fill={B.coral} /><rect x={-90} y={-26} width={34} height={52} rx={8} fill={B.coralD} /></g>
  </g>
)
// # a small round house marker on a loop road (hosts)
export const HostHouse: React.FC<{ x: number; y: number; s?: number; hue: string; o?: number; lit?: number }> = ({ x, y, s = 1, hue, o = 1, lit = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><Shade x={0} y={0} w={110} /><Victorian x={-60} y={0} color={hue} s={0.5} lit={lit} /></g>
)
// # towels folded + a bed, things Airbnb does not own
export const Towels: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><Shade x={0} y={0} w={160} />{[0, 1, 2].map((k) => <rect key={k} x={-70} y={-34 - k * 34} width={140} height={32} rx={12} fill={['#FFFFFF', B.mint, '#FFE3C8'][k]} />)}</g>
)
export const Bed: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><Shade x={0} y={0} w={320} /><rect x={-150} y={-150} width={22} height={150} fill={B.woodD} /><rect x={-150} y={-80} width={300} height={56} rx={10} fill="#FFFFFF" /><rect x={-40} y={-90} width={190} height={50} rx={12} fill={B.coral} /><rect x={-130} y={-104} width={80} height={36} rx={14} fill="#F2EEE6" /><rect x={-150} y={-24} width={300} height={24} fill={B.woodD} /></g>
)
export const Arrow: React.FC<{ x: number; y: number; r?: number; s?: number; o?: number; hue?: string }> = ({ x, y, r = 0, s = 1, o = 1, hue = B.coral }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}><path d="M-50 -14 H20 V-36 L60 0 L20 36 V14 H-50 Z" fill={hue} /></g>
)
