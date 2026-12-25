// ============================================================
// THE HOOK, rebuilt (owner 2026-11-24: "make the first scenes interesting with max quality"). Three cinematic shots,
// 0–5.6 s: (1) HQ at night in the rain — wet reflections, a news helicopter searchlight, a wall of reporters with
// umbrellas and flashes in the foreground; (2) his dark office — the leather jacket on the empty CEO chair, the desk
// phone lights up BREAKING on "resigned"; (3) the glass office door — a worker peels the JENSEN HUANG · CEO lettering
// off on "immediately". Layered back / middle / front, motivated light, every move on a cue.
// ============================================================
import React from 'react'
import { on, span, easeInOut, lerp } from '../kit'
import { act, Cast, camAt, Shot, LightPool, Grade, type At } from '../story/kit'
import { G, INK, BB, IN, Sky, City, Tree, Lamp, HQ, Van, BigChair, rnd } from './sets'

type C = (k: string) => number
const SW = 1080, SH = 1920
const P = (x: number, y: number, s = 1.0): At => ({ x, y, scale: s })

// # rain streaks (fixed positions; the field does not loop) — `o` fades it
const Rain: React.FC<{ n?: number; o?: number; seed?: number; y0?: number; y1?: number }> = ({ n = 140, o = 0.4, seed = 0, y0 = 0, y1 = SH }) => (
  <g opacity={o}>{Array.from({ length: n }, (_, k) => { const x = rnd(k + seed) * (SW + 200) - 100, y = y0 + rnd(k + 300 + seed) * (y1 - y0), l = 26 + rnd(k + 50) * 40
    return <path key={k} d={`M${x} ${y} l${-l * 0.25} ${l}`} stroke="#BFD8F2" strokeWidth={1.5 + rnd(k + 9) * 1.5} strokeLinecap="round" /> })}</g>
)
// # a reporter seen from behind holding an umbrella and a camera or mic
const BackReporter: React.FC<{ x: number; y: number; s?: number; c: string; umb: string; cam?: boolean; flash?: number }> = ({ x, y, s = 1, c, umb, cam, flash = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-90 0 L-80 -260 Q0 -300 80 -260 L90 0 Z" fill={c} /><path d="M-80 -260 Q0 -300 80 -260 L70 -200 Q0 -230 -70 -200 Z" fill="#000" opacity={0.2} />
    <circle cx={0} cy={-320} r={52} fill="#2A1E18" /><path d="M-50 -330 Q0 -390 50 -330 Q20 -350 -50 -330 Z" fill="#1A1410" />
    <path d="M10 -280 L120 -420" stroke="#2A2A30" strokeWidth={8} />
    <path d="M-80 -420 Q120 -560 320 -420 Z" fill={umb} transform="translate(-40 -20)" /><path d="M-120 -440 Q80 -580 280 -440" stroke="#000" strokeWidth={4} opacity={0.25} fill="none" />
    {cam ? <g transform="translate(-70 -350)"><rect x={-60} y={-40} width={120} height={80} rx={10} fill="#1A1A20" /><circle cx={-20} cy={0} r={24} fill="#3A4A5A" />
      {flash > 0.01 && <g opacity={flash}><circle cx={30} cy={-50} r={90} fill="#FFFFFF" /><circle cx={30} cy={-50} r={220} fill="#FFFFFF" opacity={0.25} /></g>}</g>
      : <g transform="translate(-80 -330)"><rect x={-10} y={-60} width={20} height={70} rx={8} fill="#2A2A30" /><rect x={-20} y={-90} width={40} height={40} rx={10} fill="#D9473A" /></g>}
  </g>
)

// ------------------------------------------------------------ (1) HQ at night in the rain
export const HookHQ: React.FC<{ f: number; c: C }> = ({ f, c }) => {
  const s1 = c('s1'), nvidia = c('s1:nvidia'), announced = c('s1:announced')
  const cam = camAt(f, [[s1, 540, 1100, 1.0], [nvidia, 540, 1020, 1.08], [announced, 540, 980, 1.14]], 40)
  const beam = lerp(-24, 10, easeInOut(span(f, s1, s1 + 70)))
  const flash = (k: number) => Math.max(0, on(f, announced + k * 6, 2) - on(f, announced + k * 6 + 3, 7))
  return <Shot cam={cam}>
    <Sky id="hk1" top="#060C1C" bottom="#1E3256" stars={0} />
    {/* # low clouds lit from below */}
    {[[200, 260, 1.2], [760, 200, 1.4], [520, 380, 1.0]].map(([cx, cy, cs], k) => <g key={k} opacity={0.55} transform={`translate(${cx} ${cy}) scale(${cs})`}><ellipse rx={260} ry={60} fill="#1E2C48" /><ellipse cx={-120} cy={-30} rx={140} ry={60} fill="#22324F" /><ellipse cx={120} cy={-24} rx={120} ry={50} fill="#203050" /></g>)}
    <City y={760} c={['#16223A', '#1A2844']} win="#FFD98A" lit={0.4} h={1.0} seed={21} />
    {/* # the news helicopter and its searchlight across the building */}
    <g transform={`translate(${lerp(860, 760, span(f, s1, s1 + 70))} 330)`}>
      <path d={`M0 0 L${-420 + beam * 6} 760 L${-120 + beam * 6} 790 Z`} fill="#FFF6D8" opacity={0.16} />
      <rect x={-50} y={-24} width={100} height={48} rx={22} fill="#2A2E38" /><path d="M50 -6 L130 -14 L130 0 L50 8 Z" fill="#2A2E38" /><path d="M-110 -40 H110" stroke="#4A5060" strokeWidth={6} />
      <circle cx={-26} cy={0} r={14} fill="#9ACDE8" opacity={0.8} /><circle cx={-60} cy={10} r={6} fill="#FF4A3A" /></g>
    <HQ id="hk1" glow={1} screen={<g><text y={-40} textAnchor="middle" fill="#FFFFFF" style={BB(80, 8)}>NVIDIA</text>
      <text y={50} textAnchor="middle" fill={on(f, announced, 6) > 0.5 ? G[0] : '#4A5A6A'} style={BB(56, 8)}>{on(f, announced, 6) > 0.5 ? 'ANNOUNCEMENT' : 'NOV 12 · 2026'}</text></g>} />
    {/* # the wet plaza: dark mirror with the screen's green reflection and lamp streaks */}
    <rect x={0} y={1240} width={SW} height={SH - 1240} fill="#141C2A" />
    <rect x={300} y={1250} width={480} height={420} fill={G[0]} opacity={0.12} /><rect x={420} y={1250} width={240} height={600} fill={G[0]} opacity={0.08} />
    {[[220, 1330], [880, 1330]].map(([lx, ly], k) => <g key={k}><rect x={lx + 55} y={ly} width={22} height={420} fill="#FFE6A0" opacity={0.12} /></g>)}
    {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M0 ${1280 + k * 60} H1080`} stroke="#1E2838" strokeWidth={3} />)}
    {Array.from({ length: 30 }, (_, k) => <ellipse key={k} cx={rnd(k + 700) * SW} cy={1280 + rnd(k + 800) * 600} rx={14 + rnd(k) * 18} ry={3} fill="#9AB8D8" opacity={0.25} />)}
    <Tree x={70} y={1290} s={0.9} c={['#1E3A2A', '#182E22']} /><Tree x={1010} y={1300} s={0.95} c={['#1E3A2A', '#182E22']} />
    <Lamp x={220} y={1330} s={0.9} /><Lamp x={880} y={1330} s={0.9} />
    <Van x={160} y={1470} s={0.85} /><Van x={930} y={1490} s={0.85} flip label="LIVE" c="#E8EEF6" />
    {/* # a correspondent under an umbrella doing a live hit in the middle */}
    <Cast who="trB" pose={act(f, [[s1, 'talk', 'neutral', 'explain', 20], [announced, 'pointUp', 'shocked']])} at={P(540, 1560, 0.72)} f={f} />
    <path d="M440 1150 Q540 1080 640 1150 Z" fill="#2E6AB8" /><path d="M540 1150 V1240" stroke="#2A2A30" strokeWidth={5} />
    <Rain n={170} o={0.5} seed={3} />
    {/* # foreground: the backs of reporters with umbrellas and cameras, flashes on "announced" */}
    <BackReporter x={110} y={1960} s={1.15} c="#2A3448" umb="#1A2232" cam flash={flash(0)} />
    <BackReporter x={420} y={2000} s={1.2} c="#3A2A2A" umb="#2A1A1A" flash={0} />
    <BackReporter x={760} y={1980} s={1.15} c="#24343A" umb="#14222A" cam flash={flash(1)} />
    <BackReporter x={1040} y={1950} s={1.1} c="#342A3E" umb="#22182E" cam flash={flash(2)} />
    <Grade id="hk1-g" tint="#2E5AAA" tintO={0.16} vig={0.62} />
  </Shot>
}

// ------------------------------------------------------------ (2) the empty office: the jacket on the chair
export const HookJacket: React.FC<{ f: number; c: C }> = ({ f, c }) => {
  const at = c('s1:jensen'), res = c('s1:resigned')
  const cam = camAt(f, [[at, 560, 1080, 1.04], [res, 640, 1180, 1.16]], 34)
  const ring = on(f, res - 2, 4)
  return <Shot cam={cam}>
    <rect width={SW} height={SH} fill="#0E121C" />
    {/* # the floor-to-ceiling window: rainy night city */}
    <rect x={40} y={120} width={1000} height={1060} fill="#0A1226" />
    <City y={1180} c={['#16223A', '#1A2844']} win="#FFD98A" lit={0.45} h={2.2} seed={31} />
    <Rain n={90} o={0.35} seed={9} y0={120} y1={1180} />
    {[0, 1, 2, 3].map((k) => <rect key={k} x={40 + k * 333} y={120} width={14} height={1060} fill="#1E2430" />)}
    <rect x={40} y={110} width={1000} height={20} fill="#1E2430" /><rect x={40} y={1170} width={1000} height={20} fill="#1E2430" />
    {/* # shelves on the side wall with framed covers and an award */}
    <rect x={0} y={120} width={40} height={1300} fill="#161A24" />
    <rect x={0} y={1190} width={SW} height={SH - 1190} fill="#1A1410" />
    {Array.from({ length: 7 }, (_, k) => <path key={k} d={`M${k * 200 - 100} ${SH} L${300 + k * 90} 1190`} stroke="#241C16" strokeWidth={4} />)}
    <ellipse cx={600} cy={1560} rx={460} ry={120} fill="#3A1E1A" opacity={0.8} />
    {/* # the desk lamp pool */}
    <LightPool id="hk2-lamp" x={760} y={1260} rx={460} ry={360} color="#FFD8A0" o={0.6} />
    {/* # the CEO chair with the leather jacket hung over its back */}
    <BigChair x={600} y={1500} s={1.25} c={['#1A1414', '#2A2020']} />
    <g transform="translate(600 1500) scale(1.25)">
      <path d="M-120 -430 Q-150 -360 -140 -240 L-120 -120 L-60 -110 L-50 -330 Q0 -350 50 -330 L60 -110 L120 -120 L140 -240 Q150 -360 120 -430 Q0 -470 -120 -430 Z" fill="#141418" />
      <path d="M-50 -420 L0 -340 L50 -420" stroke="#2E2E36" strokeWidth={8} fill="none" /><path d="M-120 -430 Q0 -470 120 -430" stroke="#3A3A44" strokeWidth={6} fill="none" />
      <path d="M-100 -400 Q-110 -300 -100 -200" stroke="#3A3A44" strokeWidth={3} fill="none" /><path d="M100 -400 Q110 -300 100 -200" stroke="#3A3A44" strokeWidth={3} fill="none" />
      <path d="M-70 -380 Q-80 -320 -76 -260" stroke="#5A5A66" strokeWidth={4} fill="none" opacity={0.6} />
      <rect x={-6} y={-330} width={12} height={180} fill="#8A8A92" opacity={0.5} />
    </g>
    {/* # the desk in the foreground: lamp, phone, a framed photo, a chip paperweight, papers */}
    <path d="M120 1420 L1040 1420 L1080 1520 L80 1520 Z" fill="#3A2416" /><rect x={80} y={1520} width={1000} height={400} fill="#2A1A10" />
    <g transform="translate(900 1420)"><rect x={-10} y={-220} width={20} height={220} fill="#2A2A30" /><path d="M-90 -280 L90 -280 L60 -200 L-60 -200 Z" fill={G[2]} /><ellipse cx={0} cy={-200} rx={60} ry={10} fill="#FFE6A0" /></g>
    <g transform="translate(260 1410) rotate(-4)"><rect x={-90} y={-120} width={180} height={140} rx={8} fill="#C8A04A" /><rect x={-76} y={-106} width={152} height={112} fill="#3A4A5A" /><circle cx={-20} cy={-60} r={22} fill="#C8946C" /><circle cx={30} cy={-56} r={20} fill="#E8BC94" /></g>
    {[0, 1, 2].map((k) => <rect key={k} x={380 + k * 8} y={1426 - k * 6} width={200} height={14} rx={2} fill={k % 2 ? '#F4F0E6' : '#FFFFFF'} transform="rotate(3 480 1420)" />)}
    {/* # the desk phone: lights up BREAKING on "resigned" */}
    <g transform="translate(660 1430) rotate(8)">
      {ring > 0.01 && <LightPool id="hk2-ph" x={0} y={-40} rx={200} ry={120} color="#BFE4FF" o={0.6 * ring} />}
      <rect x={-100} y={-50} width={200} height={100} rx={18} fill="#1A1A20" /><rect x={-90} y={-42} width={180} height={84} rx={12} fill={ring > 0.5 ? '#EEF4FA' : '#20262E'} />
      {ring > 0.5 && <g><rect x={-80} y={-34} width={160} height={24} rx={6} fill="#D9473A" /><text x={0} y={-16} textAnchor="middle" fill="#FFFFFF" style={IN(16, 800)}>BREAKING</text>
        <text x={0} y={10} textAnchor="middle" fill={INK} style={IN(15, 800)}>Jensen Huang resigns</text><text x={0} y={30} textAnchor="middle" fill={INK} style={IN(15, 800)}>as Nvidia CEO</text></g>}
    </g>
    <Grade id="hk2-g" tint="#2E4A8A" tintO={0.14} vig={0.68} />
  </Shot>
}

// ------------------------------------------------------------ (3) the glass door: the name comes off
export const HookName: React.FC<{ f: number; c: C }> = ({ f, c }) => {
  const at = c('s1:effective'), imm = c('s1:immediately')
  const peel = easeInOut(span(f, imm - 4, imm + 18))
  const cam = camAt(f, [[at, 540, 1000, 1]], 30)
  const letters = 'JENSEN HUANG'.split('')
  return <Shot cam={cam}>
    <rect width={SW} height={SH} fill="#1E222C" />
    {/* # the executive floor behind the glass: corridor lights fading into the distance, a plant, a painting */}
    <rect x={0} y={140} width={SW} height={1240} fill="#2A303C" />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={200 + k * 40} y={200 + k * 30} width={680 - k * 80} height={14} rx={6} fill="#FFF0C8" opacity={0.5 - k * 0.07} />)}
    <path d="M200 1380 L460 700 L620 700 L880 1380 Z" fill="#343A48" />
    <g transform="translate(980 1380)"><path d="M-50 0 L50 0 L38 -96 L-38 -96 Z" fill="#8A3A2A" />{[-60, -25, 10, 45].map((rr) => <path key={rr} d="M0 -96 C-34 -220 -8 -300 0 -320 C8 -300 34 -220 0 -96 Z" fill="#2E6A4A" transform={`rotate(${rr} 0 -96)`} />)}</g>
    <rect x={30} y={520} width={170} height={230} rx={6} fill="#C8A04A" /><rect x={42} y={532} width={146} height={206} fill="#3A4A6A" /><path d="M42 680 Q115 610 188 670 L188 738 L42 738 Z" fill="#5A7A9A" />
    {/* # the frosted glass door with steel frame and handle */}
    <rect x={240} y={260} width={600} height={1200} fill="#BFD8E8" opacity={0.35} />
    <rect x={240} y={260} width={600} height={1200} fill="none" stroke="#8A929E" strokeWidth={16} />
    <rect x={780} y={760} width={20} height={240} rx={10} fill="#C8CED8" />
    <path d="M280 300 L360 1420 M700 300 L760 1100" stroke="#FFFFFF" strokeWidth={14} opacity={0.18} />
    {/* # the vinyl lettering: JENSEN HUANG / CEO — the name peels off letter by letter and drops */}
    <g transform="translate(540 600)">
      {letters.map((ch, k) => { const t = span(f, imm - 6 + k * 1.5, imm + 16 + k * 1.5), x = -215 + k * 38, drop = easeInOut(t) * 900
        return <text key={k} x={x} y={drop} transform={`rotate(${t * (k % 2 ? 40 : -40)} ${x} ${drop})`} fill="#FFFFFF" opacity={1 - Math.max(0, t - 0.8) * 5} style={BB(66)}>{ch}</text> })}
      <text x={0} y={90} textAnchor="middle" fill="#FFFFFF" opacity={1 - peel * 0.9} style={BB(40, 8)}>CHIEF EXECUTIVE OFFICER</text>
      <rect x={-230} y={-70} width={460} height={4} fill="#FFFFFF" opacity={0.6 * (1 - peel)} />
    </g>
    {/* # the facilities worker with a scraper, from the side */}
    <Cast who="nwA" pose={act(f, [[at, 'reachUp', 'neutral'], [imm, 'pull', 'neutral']])} at={P(150, 1640, 1.05)} f={f} />
    <path d="M250 820 L330 760" stroke="#C8CED8" strokeWidth={10} strokeLinecap="round" />
    <rect x={0} y={1460} width={SW} height={SH - 1460} fill="#2A2218" /><rect x={0} y={1460} width={SW} height={16} fill="#3A3024" />
    {/* # a bucket and a cardboard box on the floor */}
    <g transform="translate(940 1640)"><path d="M-60 0 L60 0 L70 -110 L-70 -110 Z" fill="#2E6AB8" /><path d="M-70 -110 Q0 -170 70 -110" stroke="#9AA0A8" strokeWidth={6} fill="none" /></g>
    <Grade id="hk3-g" tint="#3A4A7A" tintO={0.12} vig={0.6} />
  </Shot>
}
export { Lamp }
