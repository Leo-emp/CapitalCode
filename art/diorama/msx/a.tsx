// ============================================================
// MSX — the 16:9 alive redraw of the long "Microsoft: The Full Story of the Company Behind Windows" (2026-12-11).
// Own art direction: a WARM RETRO-TECH world — 70s/80s beige machines, wood desks, orange-brown carpets and cream walls —
// that turns into cool blue glass data-halls as the story reaches the cloud. Running motif: FOUR COLOURED WINDOW TILES
// (red / green / blue / yellow squares) used as a shape, never a logo. A $100 bill pile is the money ruler throughout.
// This file: s1–s26.
// ms-hook (s1–s11): your day — a work email, a video call grid, a job-profile feed, a kid building a blocky world;
//   ONE COMPANY; the laptop's window tiles; a $100 bill where only $5 is windows+devices; WHERE'S THE OTHER $95?;
//   almost $4 TRILLION underneath your screen; a road map of the episode.
// ms-altair (s12–s20): 1975, a mail-order hobby computer box with switches and lights, nothing to run; two young friends
//   see a chance; they write BASIC (English-like commands) against an 8-week calendar; it works, MITS agrees to sell it;
//   April 4 1975, desert town with a tiny office door MICRO-SOFT (micro-computer software).
// ms-idea (s21–s26): THE IDEA: someone else builds the box, Microsoft builds what makes it useful (an empty box vs a box
//   lighting up with software); 1976 total ~$16,000 on a little money jar; SMALL MONEY → the next deal was NOT small.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, P, pop, on, rr, camAt, WShot, WGrade, Grad, Glow, Flash, Coin, Bill, Sparkle, Confetti,
  Calendar, Phone, Board, Plant, Lamp, Window, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, clamp01,
} from '../bbw/kit'

const q_ = (c: (k: string) => number, K: Record<string, string>) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<string, number>
export const Tag: React.FC<{ x: number; y: number; t: string; s?: number; fill?: string; ink?: string; o?: number; r?: number }> = ({ x, y, t, s = 1, fill = C.paper, ink = INK, o = 1, r = 0 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}><rect x={-(t.length * 14 + 30)} y={-40} width={t.length * 28 + 60} height={80} rx={14} fill={fill} stroke={INK} strokeWidth={5} /><text y={16} textAnchor="middle" style={BB(46)} fill={ink}>{t}</text></g>
)
// # the four coloured window tiles (a shape motif, not a logo)
export const Tiles: React.FC<{ x: number; y: number; s?: number; o?: number; t?: number }> = ({ x, y, s = 1, o = 1, t = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>{[['#F25A3A', -1, -1], ['#7AC43A', 1, -1], ['#2AA4F0', -1, 1], ['#FFC21A', 1, 1]].map(([c, dx, dy], k) => <rect key={k} x={(dx as number) > 0 ? 6 : -66} y={(dy as number) > 0 ? 6 : -66} width={60} height={60} fill={c as string} stroke={INK} strokeWidth={4} transform={`scale(${clamp01(t * 4 - k)})`} style={{ transformOrigin: `${(dx as number) * 36}px ${(dy as number) * 36}px` }} />)}</g>
)
// # a 1975 hobby computer box: blue face, a row of toggle switches and red lights
export const HobbyBox: React.FC<{ x: number; y: number; s?: number; f: number; lit?: number; label?: string }> = ({ x, y, s = 1, f, lit = 0, label = 'ALTAIR' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-320} y={-200} width={640} height={200} rx={10} fill="#3A6AB8" stroke={INK} strokeWidth={7} />
    <rect x={-320} y={-200} width={640} height={44} fill="#9AA4B8" stroke={INK} strokeWidth={5} />
    <text x={-290} y={-168} style={BB(30)} fill={INK}>{label} 8800</text>
    {Array.from({ length: 16 }, (_, k) => <g key={k}><circle cx={-270 + k * 36} cy={-120} r={9} fill={lit > 0 && (Math.floor(f / 4) + k * 3) % 5 < 2 + lit * 2 ? '#FF4A3A' : '#5A1A1A'} stroke={INK} strokeWidth={2} /><rect x={-276 + k * 36} y={-80} width={12} height={40} rx={4} fill="#E8E8E8" stroke={INK} strokeWidth={2} transform={`rotate(${(k * 37) % 2 ? 14 : -14} ${-270 + k * 36} -60)`} /></g>)}
  </g>
)
// # a beige 80s PC with a CRT
export const BeigePC: React.FC<{ x: number; y: number; s?: number; screen?: React.ReactNode; dark?: boolean }> = ({ x, y, s = 1, screen, dark }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-260} y={-60} width={520} height={60} rx={8} fill="#E8DCC0" stroke={INK} strokeWidth={6} /><rect x={140} y={-44} width={90} height={12} fill="#8A7A5A" />
    <rect x={-200} y={-400} width={400} height={330} rx={20} fill="#E8DCC0" stroke={INK} strokeWidth={6} />
    <rect x={-170} y={-370} width={340} height={250} rx={14} fill={dark ? '#0E1A10' : '#EAF4FF'} stroke={INK} strokeWidth={4} />
    <g transform="translate(0 -245)">{screen}</g>
  </g>
)

// ------------------------------------------------------------ ms-hook (s1–s11)
const KH = {
  s1: 's1', used: 's1:used', microsoft: 's1:microsoft', notice: 's1:notice',
  s2: 's2', answered: 's2:answered', email: 's2:email', joined: 's2:joined', call: 's2:call', scrolled: 's2:scrolled', linkedin: 's2:linkedin', paid: 's2:paid',
  s3: 's3', someone: 's3:someone', house: 's3:house', evening: 's3:evening', building: 's3:building', minecraft: 's3:minecraft',
  s4: 's4', belong: 's4:belong', one: 's4:one', company: 's4:company',
  s5: 's5', people: 's5:people', thing: 's5:thing', windows: 's5:windows', system: 's5:system', laptop: 's5:laptop',
  s6: 's6', last: 's6:last', selling: 's6:selling', computers: 's6:computers', devices: 's6:devices', five: 's6:five', hundred: 's6:hundred', made: 's6:made',
  s7: 's7', other: 's7:other', ninetyfive: 's7:ninetyfive',
  s8: 's8', thinking: "s8:you're", matter: 's8:matter', pay: 's8:pay',
  s9: 's9', worth: 's9:worth', four: 's9:four', trillion: 's9:trillion', underneath: 's9:underneath', screen: 's9:screen',
  s10: 's10', computers10: 's10:computers', follow: 's10:follow', okay: 's10:okay',
  s11: 's11', friends: 's11:friends', program: 's11:program', deal: 's11:deal', rich: 's11:rich', court: 's11:court', split: 's11:split', fell: 's11:fell', behind: 's11:behind', back: 's11:back', again: 's11:again',
}
const Hook: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KH)
  const shot = cut(f, [[0, 'day'], [q.s4 - 4, 'one'], [q.s6 - 4, 'bill'], [q.s8 - 4, 'trillion'], [q.s10 - 4, 'map']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'day' && (() => {
        // # a cutaway house: upstairs you at a desk (email → video-call grid → job feed), downstairs a kid builds a blocky world
        const cam = camAt(f, [[0, 960, 540, 1.0], [q.answered, 700, 330, 1.35], [q.scrolled, 760, 330, 1.35], [q.someone, 1040, 760, 1.3], [q.s4 - 20, 960, 540, 1.0]], 26)
        return <WShot cam={cam}>
          <Grad id="mh-sky" top="#9AD4FF" bottom="#FFF0DC" />
          <path d="M300 220 L960 -40 L1620 220 Z" fill="#C8664A" stroke={INK} strokeWidth={8} />
          <rect x={340} y={220} width={1240} height={860} fill="#FFF4E0" stroke={INK} strokeWidth={8} />
          <rect x={340} y={560} width={1240} height={24} fill="#8A5A3A" />
          {/* upstairs office */}
          <rect x={360} y={240} width={1200} height={320} fill="#F0E8FF" />
          <rect x={520} y={460} width={500} height={20} fill={C.wood} stroke={INK} strokeWidth={4} />
          <g transform="translate(770 380)"><rect x={-150} y={-90} width={300} height={170} rx={10} fill="#2A2E3A" stroke={INK} strokeWidth={5} /><rect x={-136} y={-78} width={272} height={146} fill="#FFFFFF" />
            {f < q.joined && <g opacity={on(f, q.email, 6)}><rect x={-120} y={-64} width={240} height={26} fill="#2AA4F0" /><text y={-44} textAnchor="middle" style={BB(20)} fill="#FFFFFF">INBOX</text>{[0, 1, 2].map((k) => <rect key={k} x={-120} y={-30 + k * 28} width={240 - k * 40} height={18} fill="#E0E8F4" />)}</g>}
            {f >= q.joined && f < q.scrolled && Array.from({ length: 6 }, (_, k) => <g key={k}><rect x={-130 + (k % 3) * 88} y={-72 + Math.floor(k / 3) * 70} width={84} height={66} fill={['#E8D8C8', '#C8E0F0', '#E0F0C8'][k % 3]} /><circle cx={-88 + (k % 3) * 88} cy={-44 + Math.floor(k / 3) * 70} r={14} fill={MINI_SKIN[k % 5]} /><rect x={-100 + (k % 3) * 88} y={-28 + Math.floor(k / 3) * 70} width={24} height={20} fill={MINI_C[k]} /></g>)}
            {f >= q.scrolled && [0, 1, 2, 3].map((k) => <g key={k} transform={`translate(0 ${-50 + k * 50 - ((f - q.scrolled) * 1.2) % 50})`}><rect x={-120} y={-20} width={240} height={42} rx={6} fill="#EAF2FA" stroke="#9AB4D0" /><circle cx={-96} cy={0} r={13} fill={MINI_SKIN[k % 5]} /><rect x={-74} y={-8} width={120} height={8} fill="#5A7AB0" /><rect x={-74} y={6} width={80} height={6} fill="#B0C0D8" /></g>)}</g>
          <Cast who="hero" pose={act(f, [[q.s2, 'typeSit', 'neutral'], [q.call, 'waveA', 'smiling', 'waveB', 12], [q.scrolled, 'typeSit', 'smiling'], [q.paid, 'scratchHead', 'thinking']])} at={P(560, 560, 0.55)} f={f} />
          <g transform="translate(1260 400)" opacity={on(f, q.paid, 8)}><rect x={-200} y={-50} width={400} height={100} rx={14} fill={C.paper} stroke={INK} strokeWidth={5} /><text y={18} textAnchor="middle" style={BB(42)} fill={INK}>WHO GOT PAID?</text></g>
          {/* downstairs: kid building a blocky world */}
          <rect x={360} y={584} width={1200} height={480} fill="#FFE8C8" />
          <rect x={360} y={1000} width={1200} height={64} fill="#C88A5A" />
          <g transform="translate(1100 820)"><rect x={-220} y={-160} width={440} height={260} rx={14} fill="#2A2E3A" stroke={INK} strokeWidth={6} /><rect x={-204} y={-146} width={408} height={230} fill="#8AD0FF" />
            {Array.from({ length: Math.round(lerp(4, 40, span(f, q.building, q.s4))) }, (_, k) => <rect key={k} x={-200 + (k % 10) * 40} y={40 - Math.floor(k / 10) * 36 - (k % 3 === 0 && k > 10 ? 36 : 0)} width={38} height={34} fill={k % 4 === 0 ? '#8A5A3A' : k % 4 === 1 ? '#5AB84A' : k % 4 === 2 ? '#9AA4B0' : '#6AC85A'} stroke="#3A3A3A" strokeWidth={1.5} />)}</g>
          <Cast who="arTeen" pose={act(f, [[q.s3, 'idle', 'neutral'], [q.building, 'drive', 'smiling'], [q.minecraft, 'fistPump', 'smiling']])} at={P(720, 1050, 0.5)} f={f} seed={3} />
          <Lamp x={1400} y={584} on={on(f, q.evening, 10)} />
        </WShot>
      })()}
      {shot === 'one' && (() => {
        // # the three screens lift out of the house and snap together under ONE COMPANY; then a laptop shows the window tiles
        const lap = f >= q.s5
        return <g>
          <rect width={W} height={H} fill="#EAF2FA" />
          {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M0 ${k * 90} H${W}`} stroke="#DCE8F4" strokeWidth={4} />)}
          {!lap && <g>
            {[['EMAIL', '#2AA4F0'], ['VIDEO CALLS', '#7A5AE0'], ['JOB PROFILES', '#2A6AB8'], ['BLOCK GAME', '#5AB84A']].map(([t, col], k) => { const tt = on(f, q.belong + k * 4, 18); return <g key={t} transform={`translate(${lerp(240 + k * 480, 600 + k * 240, tt)} ${lerp(420, 560, tt)})`}><rect x={-160} y={-110} width={320} height={220} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><rect x={-160} y={-110} width={320} height={50} rx={16} fill={col} stroke={INK} strokeWidth={6} /><text y={30} textAnchor="middle" style={BB(40)} fill={INK}>{t}</text></g> })}
            <g transform={`translate(960 200) scale(${pop(f, q.one)})`}><rect x={-300} y={-60} width={600} height={120} rx={20} fill={C.navy} stroke={INK} strokeWidth={6} /><text y={26} textAnchor="middle" style={BB(76)} fill={C.gold}>ONE COMPANY</text></g>
          </g>}
          {lap && <g>
            <rect x={0} y={FL} width={W} height={H - FL} fill="#C8D0DC" />
            <g transform="translate(860 760)"><path d="M-420 0 H420 L480 60 H-480 Z" fill="#B8C0CC" stroke={INK} strokeWidth={6} /><rect x={-380} y={-500} width={760} height={500} rx={24} fill="#2A2E3A" stroke={INK} strokeWidth={6} /><rect x={-350} y={-470} width={700} height={440} rx={10} fill="#5AA8E8" /><Tiles x={0} y={-250} s={1.6} t={span(f, q.windows - 10, q.windows + 20)} /></g>
            <Tag x={860} y={150} t="MOST PEOPLE THINK: WINDOWS" s={0.9} fill={C.paper} o={on(f, q.people, 8)} />
            <Cast who="plMum" pose={act(f, [[q.s5, 'present', 'smiling'], [q.laptop, 'point', 'smiling']])} at={P(1600, FL + 80, 0.82)} f={f} flip seed={2} />
          </g>}
        </g>
      })()}
      {shot === 'bill' && (() => {
        // # a giant $100 bill on a table; scissors cut away a thin $5 slice labelled WINDOWS + DEVICES; the other $95 floats with a ?
        const cutT = on(f, q.five, 16)
        return <g>
          <rect width={W} height={H} fill="#F4EEE0" />
          {Array.from({ length: 20 }, (_, k) => <path key={k} d={`M${k * 100} 0 V${H}`} stroke="#EDE4D0" strokeWidth={30} />)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#8A6A4A" />
          <g transform="translate(860 520)">
            <g transform={`translate(${-cutT * 40} 0)`}><rect x={-560} y={-240} width={1060} height={480} rx={20} fill="#9ACF8A" stroke={INK} strokeWidth={8} /><ellipse cx={-30} cy={0} rx={150} ry={180} fill="#C8E8B8" stroke={INK} strokeWidth={5} /><text x={-460} y={-160} style={BB(80)} fill="#2A5A2A">100</text><text x={380} y={200} textAnchor="end" style={BB(80)} fill="#2A5A2A">100</text>
              <text x={-30} y={20} textAnchor="middle" style={BB(140)} fill="#2A5A2A" opacity={on(f, q.other, 8)}>$95?</text></g>
            <g transform={`translate(${560 + cutT * 120} ${cutT * -40}) rotate(${cutT * 8})`}><rect x={-60} y={-240} width={60} height={480} fill="#9ACF8A" stroke={INK} strokeWidth={8} /><text x={-30} y={10} textAnchor="middle" style={BB(40)} fill="#2A5A2A" transform="rotate(-90 -30 0)">$5</text></g>
          </g>
          <Tag x={1560} y={260} t="WINDOWS + DEVICES = $5" s={0.8} fill="#FFF0D8" o={on(f, q.devices, 8)} />
          <Calendar x={260} y={200} top="LAST FULL" big="YEAR" c={C.blue} s={0.8} />
          <Tag x={860} y={920} t="WHERE DOES THE OTHER $95 COME FROM?" s={0.8} fill={C.paper} o={on(f, q.other, 8)} />
        </g>
      })()}
      {shot === 'trillion' && (() => {
        // # under your screen: a cross-section of a desk monitor with a giant iceberg of cash beneath — ALMOST $4 TRILLION
        const sink = on(f, q.underneath, 24)
        return <g>
          <Grad id="mt-sky" top="#BDE6FF" bottom="#EAF6FF" />
          <rect x={0} y={420} width={W} height={H - 420} fill="#2A5A8A" />
          {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${k * 260} 430 q60 -14 120 0 t120 0`} stroke="#9AD0FF" strokeWidth={4} fill="none" />)}
          <g transform="translate(960 420)"><rect x={-260} y={-300} width={520} height={300} rx={14} fill="#2A2E3A" stroke={INK} strokeWidth={6} /><rect x={-236} y={-278} width={472} height={256} fill="#EAF4FF" /><Tiles x={0} y={-150} s={1} /></g>
          <g transform={`translate(960 ${420 + lerp(300, 0, sink)})`} opacity={sink}><path d="M-600 0 L-500 360 L-200 560 L200 560 L520 340 L600 0 Z" fill="#7ABF6A" stroke={INK} strokeWidth={6} opacity={0.9} />{Array.from({ length: 30 }, (_, k) => <rect key={k} x={-420 + (k % 10) * 84} y={60 + Math.floor(k / 10) * 110} width={70} height={36} rx={4} fill="#9ACF8A" stroke={INK} strokeWidth={2} />)}<text y={440} textAnchor="middle" style={BB(110)} fill="#FFFFFF">~$4 TRILLION</text></g>
          <Tag x={960} y={100} t="DOES IT MATTER WHICH PART I PAY FOR?" s={0.8} fill={C.paper} o={on(f, q.s8, 8) * (1 - on(f, q.s9, 8))} />
          <Tag x={960} y={100} t="YES — IT SITS UNDER YOUR SCREEN" s={0.85} fill="#B8F0A0" o={on(f, q.screen, 8)} />
        </g>
      })()}
      {shot === 'map' && (() => {
        // # the story map: a winding road of milestones — TWO FRIENDS · THE DEAL · THE COURT CASE · FELL BEHIND · CAME BACK
        const stops = [['TWO FRIENDS', q.friends], ['THE DEAL', q.deal], ['COURT CASE', q.court], ['FELL BEHIND', q.fell], ['CAME BACK', q.back]] as [string, number][]
        return <g>
          <Grad id="mm-sky" top="#FFD8A8" bottom="#FFF4E0" />
          <path d={`M0 640 Q960 560 ${W} 640 V${H} H0 Z`} fill="#D8B890" />
          <path d="M120 980 Q500 820 760 900 T1300 820 T1840 700" fill="none" stroke="#8A6A4A" strokeWidth={80} strokeLinecap="round" />
          <path d="M120 980 Q500 820 760 900 T1300 820 T1840 700" fill="none" stroke="#FFE8A0" strokeWidth={8} strokeDasharray="30 24" />
          {stops.map(([t, at], i) => <g key={t} transform={`translate(${220 + i * 380} ${920 - i * 50 + (i === 3 ? 60 : 0)})`}><circle r={30} fill={f >= at ? (i === 3 ? C.red : C.gold) : '#D8CCB0'} stroke={INK} strokeWidth={5} /><g transform={`translate(0 -160) scale(${pop(f, at)})`}><rect x={-150} y={-44} width={300} height={88} rx={12} fill={C.paper} stroke={INK} strokeWidth={5} /><text y={16} textAnchor="middle" style={BB(42)} fill={INK}>{t}</text></g></g>)}
          <Cast who="hero" pose={act(f, [[q.s10, 'present', 'smiling'], [q.okay, 'thumbsUp', 'smiling'], [q.s11, 'walkA', 'smiling', 'walkB', 10], [q.again, 'pointUp', 'smiling']])} at={P(lerp(160, 1700, span(f, q.s11, q.again + 20)), lerp(1020, 800, span(f, q.s11, q.again + 20)), 0.62)} f={f} />
          <Tiles x={1760} y={200} s={0.9} />
        </g>
      })()}
      <WGrade id="mh" tint="#FFC27A" tintO={0.05} vig={0.34} />
      <Flash f={f} at={q.s4 - 4} /><Flash f={f} at={q.s5} /><Flash f={f} at={q.s6 - 4} /><Flash f={f} at={q.s8 - 4} /><Flash f={f} at={q.s10 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ ms-altair (s12–s20)
const KA = {
  s12: 's12', story: 's12:story', seventyfive: 's12:seventyfive',
  s13: 's13', mits: 's13:mits', selling: 's13:selling', computer: 's13:computer', together: 's13:together', altair: 's13:altair',
  s14: 's14', metal: 's14:metal', switches: 's14:switches', lights: 's14:lights', nothing: 's14:nothing', run: 's14:run',
  s15: 's15', young: 's15:young', bill: 's15:bill', paul: 's15:paul', chance: 's15:chance', empty: 's15:empty',
  s16: 's16', wrote: 's16:wrote', basic: 's16:basic', instructions: 's16:instructions', simple: 's16:simple', englishlike: 's16:englishlike', words: 's16:words',
  s17: 's17', eight: 's17:eight', weeks: 's17:weeks', working: 's17:working', showing: 's17:showing',
  s18: 's18', worked: 's18:worked', agreed: 's18:agreed', sell: 's18:sell', buying: 's18:buying',
  s19: 's19', april: 's19:april', fourth: 's19:fourth', started: 's19:started', microsoft: 's19:microsoft', albuquerque: 's19:albuquerque',
  s20: 's20', name: 's20:name', microcomputer: 's20:microcomputer', software: 's20:software',
}
const Altair: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KA)
  const shot = cut(f, [[0, 'mail'], [q.s15 - 4, 'friends'], [q.s17 - 4, 'race'], [q.s19 - 4, 'office']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'mail' && (() => {
        // # 1975: a hobby-magazine spread; a kit box arrives by mail; out comes a metal box of switches and lights — and an empty
        //   program shelf beside it (NOTHING TO RUN)
        return <g>
          <rect width={W} height={H} fill="#F4E4C8" />
          {Array.from({ length: 10 }, (_, k) => <path key={k} d={`M0 ${k * 120} H${W}`} stroke="#E8D4B0" strokeWidth={50} />)}
          <rect x={0} y={FL - 220} width={W} height={H - FL + 220} fill="#B88A5A" />
          <rect x={0} y={FL - 240} width={W} height={30} fill="#8A5A3A" />
          <Calendar x={260} y={240} top="YEAR" big="1975" c={C.red} s={0.9} />
          <g transform="translate(560 360) rotate(-4)" opacity={on(f, q.mits, 8)}><rect x={-200} y={-150} width={400} height={300} fill="#FFFDF0" stroke={INK} strokeWidth={5} /><text y={-100} textAnchor="middle" style={BB(36)} fill={C.red}>BUILD IT YOURSELF!</text><rect x={-140} y={-60} width={280} height={100} fill="#3A6AB8" stroke={INK} strokeWidth={4} /><text y={110} textAnchor="middle" style={BB(30)} fill={INK}>KIT BY MAIL · MITS</text></g>
          <g transform={`translate(${lerp(1900, 1200, on(f, q.selling, 20))} 660)`} opacity={1 - on(f, q.metal, 10)}><rect x={-200} y={-160} width={400} height={160} fill="#C8A070" stroke={INK} strokeWidth={6} /><path d="M-200 -80 H200" stroke="#8A6A3A" strokeWidth={10} /><text y={-90} textAnchor="middle" style={BB(32)} fill={INK}>KIT · PUT IT TOGETHER</text></g>
          <g opacity={on(f, q.metal, 10)}><HobbyBox x={1180} y={700} s={1} f={f} lit={on(f, q.lights, 8)} /></g>
          <g transform="translate(1180 330)" opacity={on(f, q.nothing, 8)}><rect x={-260} y={-50} width={520} height={100} rx={14} fill={C.red} stroke={INK} strokeWidth={5} /><text y={20} textAnchor="middle" style={BB(56)} fill="#FFFFFF">ALMOST NOTHING TO RUN</text></g>
        </g>
      })()}
      {shot === 'friends' && (() => {
        // # a dorm room at night: two young friends lean over the magazine and the box; a lightbulb CHANCE; then they write BASIC —
        //   a code sheet shows PRINT "HELLO" … English-like lines appear
        const lines = ['10 PRINT "HELLO"', '20 INPUT A', '30 IF A > 5 THEN GOTO 10', '40 END']
        return <g>
          <rect width={W} height={H} fill="#2A2440" />
          <Window id="mf-w" x={120} y={100} w={360} h={300} night={1} />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#5A3A2A" />
          <rect x={300} y={720} width={1100} height={30} fill={C.wood} stroke={INK} strokeWidth={5} />
          <Lamp x={860} y={0} on={1} len={240} />
          <HobbyBox x={560} y={720} s={0.55} f={f} lit={on(f, q.wrote, 8)} />
          <g transform="translate(1080 520)" opacity={on(f, q.wrote, 8)}><rect x={-260} y={-190} width={520} height={360} fill="#FFFDF0" stroke={INK} strokeWidth={5} /><text y={-140} textAnchor="middle" style={BB(46)} fill={C.blue}>BASIC</text>{lines.map((l, k) => <text key={k} x={-230} y={-80 + k * 56} style={BB(34)} fill={INK} opacity={on(f, q.instructions + k * 8, 6)}>{l}</text>)}</g>
          <g transform={`translate(860 300) scale(${pop(f, q.chance)})`}><circle r={60} fill="#FFE85A" stroke={INK} strokeWidth={5} /><rect x={-24} y={56} width={48} height={30} fill="#9AA4B8" stroke={INK} strokeWidth={4} /><path d="M0 -80 V-110 M60 -50 L84 -70 M-60 -50 L-84 -70" stroke="#FFE85A" strokeWidth={8} /></g>
          <Tag x={1080} y={900} t="SIMPLE ENGLISH-LIKE WORDS" s={0.8} fill="#B8F0A0" o={on(f, q.englishlike, 8)} />
          <Cast who="msFounderA" pose={act(f, [[q.s15, 'think', 'thinking'], [q.chance, 'pointUp', 'smiling'], [q.wrote, 'typeSit', 'thinking']])} at={P(360, FL + 80, 0.8)} f={f} seed={2} />
          <Cast who="msFounderB" pose={act(f, [[q.s15, 'read', 'thinking'], [q.chance, 'fistPump', 'smiling'], [q.wrote, 'explain', 'smiling']])} at={P(1580, FL + 80, 0.8)} f={f} flip seed={3} />
          <g opacity={on(f, q.bill, 6)}><Tag x={360} y={260} t="BILL GATES" s={0.6} fill={C.paper} /></g><g opacity={on(f, q.paul, 6)}><Tag x={1580} y={260} t="PAUL ALLEN" s={0.6} fill={C.paper} /></g>
        </g>
      })()}
      {shot === 'race' && (() => {
        // # a calendar ripping off 8 weeks; then a demo at a desk: lights blink, the teletype prints OK; the MITS boss shakes hands;
        //   boxes of the kit with a BASIC tape inside ship to buyers
        const pass = Math.min(8, Math.floor(lerp(0, 8.99, span(f, q.eight, q.showing))))
        const demo = f >= q.s18
        return <g>
          <rect width={W} height={H} fill="#F4E8D0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B88A5A" />
          {!demo && <g>
            <g transform="translate(960 440)"><rect x={-260} y={-260} width={520} height={520} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={8} /><rect x={-260} y={-260} width={520} height={120} rx={20} fill={C.red} stroke={INK} strokeWidth={8} /><text y={-180} textAnchor="middle" style={BB(60)} fill="#FFFFFF">WEEK</text><text y={110} textAnchor="middle" style={BB(240)} fill={INK}>{pass}</text></g>
            {Array.from({ length: pass }, (_, k) => <g key={k} transform={`translate(${1400 + (k % 4) * 90} ${700 - Math.floor(k / 4) * 60}) rotate(${(k * 37) % 40 - 20})`}><rect x={-40} y={-40} width={80} height={80} fill="#FFFFFF" stroke={INK} strokeWidth={3} /><text y={14} textAnchor="middle" style={BB(36)} fill={INK}>{k + 1}</text></g>)}
            <Tag x={960} y={830} t="~8 WEEKS TO MAKE IT WORK" s={0.8} fill={C.paper} o={on(f, q.weeks, 8)} />
            <Cast who="msFounderA" pose={act(f, [[q.s17, 'typeSit', 'thinking'], [q.working, 'type', 'worried']])} at={P(360, FL + 80, 0.78)} f={f} seed={2} />
          </g>}
          {demo && <g>
            <rect x={200} y={720} width={900} height={30} fill={C.wood} stroke={INK} strokeWidth={5} />
            <HobbyBox x={520} y={720} s={0.6} f={f} lit={1} />
            <g transform="translate(900 720)"><rect x={-120} y={-200} width={240} height={200} rx={10} fill="#E8DCC0" stroke={INK} strokeWidth={5} /><rect x={-90} y={-280 - on(f, q.worked, 20) * 40} width={180} height={120 + on(f, q.worked, 20) * 40} fill="#FFFDF0" stroke={INK} strokeWidth={3} /><text y={-240} textAnchor="middle" style={BB(40)} fill={C.green2} opacity={on(f, q.worked, 6)}>OK</text></g>
            <Cast who="msFounderB" pose={act(f, [[q.s18, 'present', 'smiling'], [q.agreed, 'handshake', 'smiling']])} at={P(1180, FL + 80, 0.78)} f={f} seed={3} />
            <Cast who="rtRetired" pose={act(f, [[q.s18, 'armsCrossed', 'thinking'], [q.worked, 'shock', 'shocked'], [q.agreed, 'handshake', 'smiling']])} at={P(1420, FL + 80, 0.78)} f={f} flip seed={6} />
            {Array.from({ length: 5 }, (_, k) => <g key={k} transform={`translate(${lerp(1500, 1900 + k * 60, span(f, q.sell + k * 6, q.sell + 50 + k * 6))} ${880 - (k % 2) * 30})`} opacity={on(f, q.sell + k * 6, 6)}><rect x={-60} y={-60} width={120} height={60} fill="#C8A070" stroke={INK} strokeWidth={4} /><text y={-22} textAnchor="middle" style={BB(20)} fill={INK}>+ BASIC</text></g>)}
            <Tag x={1300} y={300} t="MITS SELLS IT WITH EVERY KIT" s={0.8} fill="#B8F0A0" o={on(f, q.sell, 8)} />
          </g>}
        </g>
      })()}
      {shot === 'office' && (() => {
        // # desert town at sunset (mesas, cacti), a tiny office door with a hand-painted sign MICRO-SOFT; the word splits into
        //   MICROCOMPUTER + SOFTWARE
        return <g>
          <Grad id="mo-sky" top="#FF9A5A" bottom="#FFE0A8" />
          <circle cx={1500} cy={440} r={140} fill="#FFE88A" />
          {[[200, 300], [700, 240], [1300, 320]].map(([x, h], k) => <path key={k} d={`M${x - 220} 620 L${x - 160} ${620 - h} H${x + 160} L${x + 220} 620 Z`} fill="#C8664A" stroke={INK} strokeWidth={4} opacity={0.8} />)}
          <rect x={0} y={620} width={W} height={H - 620} fill="#E8B87A" />
          {[300, 1650].map((x) => <path key={x} d={`M${x} 760 V560 M${x} 660 q-50 0 -50 -50 M${x} 620 q40 0 40 -40`} stroke="#4A8A3A" strokeWidth={26} strokeLinecap="round" fill="none" />)}
          <g transform="translate(960 900)"><rect x={-360} y={-420} width={720} height={420} fill="#F4E0C0" stroke={INK} strokeWidth={6} /><rect x={-80} y={-260} width={160} height={260} fill="#8A5A3A" stroke={INK} strokeWidth={5} /><circle cx={50} cy={-130} r={8} fill={C.gold} />
            <g transform={`translate(0 -340) scale(${pop(f, q.microsoft)})`}><rect x={-260} y={-50} width={520} height={100} rx={8} fill="#FFFDF0" stroke={INK} strokeWidth={5} /><text y={22} textAnchor="middle" style={BB(70)} fill={C.blue}>MICRO-SOFT</text></g>
            {[-260, 220].map((x) => <rect key={x} x={x} y={-220} width={60} height={80} fill="#BDE6FF" stroke={INK} strokeWidth={4} />)}</g>
          <Calendar x={300} y={240} top="APRIL 4" big="1975" c={C.red} s={0.9} />
          <Tag x={1500} y={160} t="ALBUQUERQUE" s={0.8} fill={C.paper} o={on(f, q.albuquerque, 8)} />
          {f >= q.s20 && <g><Tag x={620} y={360} t="MICRO(COMPUTER)" s={0.8} fill="#FFF0D8" o={on(f, q.microcomputer, 8)} /><Tag x={1300} y={360} t="SOFT(WARE)" s={0.8} fill="#B8F0A0" o={on(f, q.software, 8)} /></g>}
          <Cast who="msFounderA" pose={act(f, [[q.s19, 'waveA', 'smiling', 'waveB', 12], [q.s20, 'present', 'smiling']])} at={P(460, 1060, 0.72)} f={f} seed={2} />
          <Cast who="msFounderB" pose={act(f, [[q.s19, 'celebrate', 'smiling'], [q.s20, 'pointUp', 'smiling']])} at={P(1460, 1060, 0.72)} f={f} flip seed={3} />
        </g>
      })()}
      <WGrade id="ma" tint="#FFB86A" tintO={0.07} vig={0.36} />
      <Flash f={f} at={q.s15 - 4} /><Flash f={f} at={q.s17 - 4} /><Flash f={f} at={q.s18} /><Flash f={f} at={q.s19 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ ms-idea (s21–s26)
const KI = {
  s21: 's21', idea: 's21:idea', runs: 's21:runs', whole: 's21:whole', story: 's21:story',
  s22: 's22', didn: "s22:didn't", make: 's22:make', computer: 's22:computer',
  s23: 's23', made: 's23:made', software: 's23:software', useful: 's23:useful',
  s24: 's24', end: 's24:end', seventysix: 's24:seventysix', sixteen: 's24:sixteen', thousand: 's24:thousand', total: 's24:total',
  s25: 's25', small: 's25:small', money: 's25:money',
  s26: 's26', deal: 's26:deal', next: 's26:next', not: 's26:not', all: 's26:all',
}
const Idea: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KI)
  const shot = cut(f, [[0, 'two'], [q.s24 - 4, 'jar']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'two' && (() => {
        // # THE IDEA, as two workbenches: left — a factory makes the box (grey, dark screen, crossed out "NOT US"); right — a
        //   glowing floppy slides in and the same box lights up with menus, games, numbers: USEFUL
        const lit = on(f, q.software, 16)
        return <g>
          <rect width={W} height={H} fill="#F4EEE4" />
          <rect x={W / 2} y={0} width={W / 2} height={H} fill="#EAF4E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8A88A" />
          <Board x={960} y={110} w={720} h={90} c={C.navy} o={on(f, q.idea, 8)}><text x={0} y={32} textAnchor="middle" style={BB(56)} fill={C.gold}>THE IDEA BEHIND THE WHOLE STORY</text></Board>
          <g opacity={on(f, q.s22, 8)}><BeigePC x={480} y={820} s={0.9} dark /><g transform="translate(480 360) rotate(-6)" opacity={on(f, q.didn, 8)}><rect x={-200} y={-44} width={400} height={88} rx={10} fill="none" stroke={C.red} strokeWidth={8} /><text y={18} textAnchor="middle" style={BB(46)} fill={C.red}>DIDN'T MAKE THIS</text></g>
            <Cast who="ikWorker" pose={act(f, [[q.s22, 'carry', 'neutral']])} at={P(180, FL + 80, 0.7)} f={f} seed={4} /></g>
          <g opacity={on(f, q.s23, 8)}>
            <BeigePC x={1440} y={820} s={0.9} screen={<g opacity={lit}>{[0, 1, 2].map((k) => <rect key={k} x={-130} y={-90 + k * 60} width={260} height={44} rx={6} fill={['#2AA4F0', '#7AC43A', '#FFC21A'][k]} stroke={INK} strokeWidth={3} />)}</g>} />
            <g transform={`translate(${lerp(1800, 1640, on(f, q.made, 16))} 760)`}><rect x={-50} y={-50} width={100} height={100} fill="#2A2E3A" stroke={INK} strokeWidth={4} /><rect x={-30} y={-50} width={60} height={30} fill="#C8C8C8" /><rect x={-34} y={0} width={68} height={40} fill="#FFFDF0" /></g>
            {lit > 0.5 && Array.from({ length: 6 }, (_, k) => <Sparkle key={k} x={1300 + k * 60} y={400 - (k % 2) * 50} s={0.8} o={on(f, q.useful + k * 2, 6)} />)}
            <Tag x={1440} y={300} t="SOFTWARE MAKES IT USEFUL" s={0.8} fill="#B8F0A0" o={on(f, q.useful, 8)} />
          </g>
        </g>
      })()}
      {shot === 'jar' && (() => {
        // # end of 1976: a glass money jar slowly fills to ~$16,000; SMALL MONEY; then a huge shadow of a giant computer company
        //   falls across the desk — THE NEXT DEAL WAS NOT SMALL
        const amt = Math.round(lerp(0, 16, span(f, q.sixteen - 20, q.total)))
        const shadow = on(f, q.next, 24)
        return <g>
          <rect width={W} height={H} fill="#F4E8D0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B88A5A" />
          <rect x={300} y={720} width={1200} height={30} fill={C.wood} stroke={INK} strokeWidth={5} />
          <g transform="translate(760 720)"><path d="M-140 0 V-300 Q-140 -340 -100 -340 H100 Q140 -340 140 -300 V0 Z" fill="#DDF0FF" opacity={0.6} stroke={INK} strokeWidth={6} /><rect x={-150} y={-380} width={300} height={50} rx={10} fill="#C8A070" stroke={INK} strokeWidth={5} />
            {Array.from({ length: amt * 2 }, (_, k) => <Bill key={k} x={(rr(k) - 0.5) * 200} y={-30 - k * 9} s={0.5} r={(rr(k + 3) - 0.5) * 40} />)}</g>
          <Board x={1300} y={420} w={480} h={200} c="#0A1E2A"><text x={0} y={-40} textAnchor="middle" style={BB(36)} fill="#9AF0E0">END OF 1976 · IN TOTAL</text><text x={0} y={60} textAnchor="middle" style={BB(100)} fill={C.gold}>~${amt},000</text></Board>
          <Tag x={1300} y={660} t="SMALL MONEY" s={0.9} fill="#FFF0D8" o={on(f, q.small, 8)} />
          <rect width={W} height={H} fill="#1A1028" opacity={0.55 * shadow} />
          <g transform={`translate(960 ${lerp(-500, 300, shadow)})`} opacity={shadow}><rect x={-460} y={-300} width={920} height={420} fill="#1E3A7A" stroke={INK} strokeWidth={8} />{Array.from({ length: 24 }, (_, k) => <rect key={k} x={-420 + (k % 8) * 106} y={-260 + Math.floor(k / 8) * 110} width={80} height={70} fill="#BDE6FF" opacity={0.7} />)}<text y={180} textAnchor="middle" style={BB(70)} fill="#FFFFFF">THE NEXT DEAL…</text></g>
          <Tag x={960} y={960} t="NOT SMALL AT ALL" s={1.1} fill={C.red} ink="#FFFFFF" o={on(f, q.not, 8)} />
        </g>
      })()}
      <WGrade id="mi" tint="#FFB86A" tintO={0.06} vig={0.36} />
      <Flash f={f} at={q.s24 - 4} /><Flash f={f} at={q.s26} />
    </g>
  )
}

export const MSX_A = [
  makePiece('ms-hook', 'Alive redraw, s1–s11: a cutaway house — upstairs you work through an inbox, a six-face video call and a scrolling job-profile feed (WHO GOT PAID?), downstairs a kid builds a blocky world in the evening; four app cards fly together under ONE COMPANY; a laptop whose screen fills with four coloured window tiles, MOST PEOPLE THINK: WINDOWS; a giant $100 bill with a thin $5 slice cut away, WINDOWS + DEVICES = $5, WHERE DOES THE OTHER $95 COME FROM?; under a monitor floating at sea sinks an iceberg of cash ~$4 TRILLION; a winding road map TWO FRIENDS · THE DEAL · COURT CASE · FELL BEHIND · CAME BACK', {
    mood: 'light', Component: Hook, beats: Object.values(KH), sfx: [['s6:five', 'tick', 0.05], ['s9:trillion', 'pop', 0.05]] }),
  makePiece('ms-altair', 'Alive redraw, s12–s20: 1975, a cream workshop with a BUILD IT YOURSELF! magazine and a mail-order kit box that becomes a blue metal computer of toggle switches and blinking red lights, ALMOST NOTHING TO RUN; a night dorm room under a hanging lamp where two young friends (BILL GATES, PAUL ALLEN) spot the chance (lightbulb) and write BASIC — 10 PRINT "HELLO" lines, SIMPLE ENGLISH-LIKE WORDS; a big calendar ticking WEEK 1…8; the demo prints OK, a handshake, kit boxes + BASIC ship out; a desert town at sunset with mesas and cacti, a little office MICRO-SOFT, APRIL 4 1975, ALBUQUERQUE, MICRO(COMPUTER) + SOFT(WARE)', {
    mood: 'light', Component: Altair, beats: Object.values(KA), sfx: [['s18:worked', 'pop', 0.05], ['s19:microsoft', 'pop', 0.05]] }),
  makePiece('ms-idea', 'Alive redraw, s21–s26: THE IDEA BEHIND THE WHOLE STORY as two workbenches — a dark beige PC a worker carries in, stamped DIDN\'T MAKE THIS, vs the same PC lighting up with coloured menus as a floppy slides in, SOFTWARE MAKES IT USEFUL; a glass money jar on a desk filling to ~$16,000 by the end of 1976, SMALL MONEY; then the shadow of a huge blue computer-company tower sweeps down, THE NEXT DEAL…, NOT SMALL AT ALL', {
    mood: 'light', Component: Idea, beats: Object.values(KI), sfx: [['s23:useful', 'pop', 0.05]] }),
]
