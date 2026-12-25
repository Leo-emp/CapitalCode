// ============================================================
// SHORT — "Why Airport Food Costs So Much" (2026-11-17)
// Own world: an airport terminal at night — deep blue glass walls,
// planes and runway lights outside, warm amber shop lights inside.
// Visual hook (r100/r110): frame 0 = you mid-step through a glowing
// security arch; on the TOWN side a sandwich wears a small "$" tag,
// on the AIRPORT side the same sandwich's tag rockets up to "$$$" with
// a red flash on "costs so much"; three locked mystery crates drop in
// on "three hidden things".
// Sourced: ACI-NA 2019 benchmarking (F&B rent 12% of sales, 15.4% at
// large hubs; 81 min dwell at large airports), The Hustle (build-out
// up to $2,000/sq ft vs $56; everything through security; knives
// counted), CBS/Port Authority IG ($27 beer, street +10%, 25 refunds),
// TSA (empty bottles allowed).
// House rules: no camera zoom, nothing covering anything, short labels,
// safe area x 60–940, y 220–1270.
// ============================================================
import React from 'react'
import { arc, easeInOut, easeOut, lerp, on, P, pop, span, Vignette } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Prop, TallStage, W, H } from '../shorts/tall'
import { Coin, CoinStream, Flash, Headline, Person, Sky, win, type Beat } from '../shorts/hooks1117'
import { Label } from '../charts'

const CX = 500
const NIGHT0 = '#0E2A47', NIGHT1 = '#071526', GLASS = '#1C4466', AMBER = '#FFB547', AMBER2 = '#E08A1E', RUNWAY = '#9FE3FF', INK = '#10202F', CREAM = '#FFF3DC', RED = '#FF4D5E'

// ------------------------------------------------------------ the objects of this film
// # the terminal backdrop: glass wall with mullions, runway lights and a plane gliding past outside
const Terminal: React.FC<{ f: number; id: string; plane?: boolean }> = ({ f, id, plane = true }) => (
  <g>
    <Sky id={id} top={NIGHT0} bottom={NIGHT1} />
    <rect x={0} y={240} width={W} height={620} fill={GLASS} opacity={0.55} />
    {Array.from({ length: 7 }, (_, k) => <rect key={k} x={k * 180} y={240} width={10} height={620} fill="#2E5F86" />)}
    {Array.from({ length: 14 }, (_, k) => <circle key={k} cx={(k * 83 + f * 2) % 1100} cy={780 + (k % 2) * 14} r={4} fill={RUNWAY} opacity={0.5 + 0.5 * Math.sin(f / 4 + k)} />)}
    {plane && <g transform={`translate(${1250 - ((f * 3) % 1700)} 560) scale(0.9)`} opacity={0.9}>
      <path d="M-200 0 Q-200 -36 -150 -36 H170 Q220 -36 230 0 Q220 30 170 30 H-150 Q-200 30 -200 0 Z" fill="#DDE7F2" />
      <path d="M-40 0 L40 -120 L80 -120 L40 0 Z" fill="#B9C8D8" /><path d="M-180 -30 L-205 -110 L-160 -110 L-140 -30 Z" fill={RED} />
      {Array.from({ length: 8 }, (_, k) => <circle key={k} cx={-110 + k * 34} cy={-8} r={7} fill={AMBER} />)}
    </g>}
    <rect x={0} y={860} width={W} height={460} fill="#0A1E33" />
    {Array.from({ length: 10 }, (_, k) => <path key={k} d={`M${k * 120} 860 L${CX + (k - 4.5) * 40} 1320`} stroke="#16324F" strokeWidth={3} />)}
  </g>
)
// # a sandwich (triangle, two slices) with a price tag that can grow
const Sandwich: React.FC<{ x: number; y: number; s?: number; tag?: string; tagS?: number; tagCol?: string; o?: number }> = ({ x, y, s = 1, tag, tagS = 1, tagCol = CREAM, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={20} rx={120} ry={16} fill="#000" opacity={0.3} />
    <path d="M-110 10 L110 10 L0 -110 Z" fill="#F2D19B" stroke="#B88A4A" strokeWidth={6} strokeLinejoin="round" />
    <path d="M-92 -8 L92 -8" stroke="#6CC46C" strokeWidth={14} strokeLinecap="round" />
    <path d="M-80 -24 L80 -24" stroke="#E9744F" strokeWidth={10} strokeLinecap="round" />
    {tag && <g transform={`translate(110 -120) rotate(10) scale(${tagS})`}>
      <path d="M-70 0 L-46 -44 H90 V44 H-46 Z" fill={tagCol} stroke="#B8862A" strokeWidth={4} /><circle cx={-44} cy={0} r={8} fill={INK} />
      <text x={24} y={22} textAnchor="middle" fill={tagCol === CREAM ? INK : '#FFFFFF'} style={{ font: '400 64px "Bebas Neue"' }}>{tag}</text>
    </g>}
  </g>
)
// # a locked mystery crate with a number (open 0 → 1 lifts the lid)
const Crate: React.FC<{ x: number; y: number; s?: number; n: number; open?: number; glow?: number; o?: number }> = ({ x, y, s = 1, n, open = 0, glow = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {glow > 0 && <ellipse cx={0} cy={-90} rx={170} ry={120} fill={AMBER} opacity={0.3 * glow} />}
    <rect x={-100} y={-150} width={200} height={150} rx={10} fill="#7A4E2D" stroke="#3E2614" strokeWidth={6} />
    <path d="M-100 -100 H100 M-100 -50 H100" stroke="#5E3A20" strokeWidth={5} />
    <g transform={`translate(-100 ${-150 - 70 * open}) rotate(${-25 * open})`}><rect x={0} y={-30} width={200} height={30} rx={6} fill="#8E5C35" stroke="#3E2614" strokeWidth={6} /></g>
    {open < 0.3 && <g><rect x={-22} y={-110} width={44} height={36} rx={6} fill="#C9B037" /><path d="M-14 -110 V-126 Q0 -142 14 -126 V-110" stroke="#C9B037" strokeWidth={7} fill="none" /></g>}
    <circle cx={0} cy={-40} r={30} fill={CREAM} /><text y={-28} textAnchor="middle" fill={INK} style={{ font: '400 46px "Bebas Neue"' }}>{n}</text>
  </g>
)
// # a security arch (walk-through scanner)
const Arch: React.FC<{ x: number; y: number; s?: number; lit?: number; f: number }> = ({ x, y, s = 1, lit = 0, f }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-560} width={46} height={560} rx={10} fill="#C9D3DE" /><rect x={104} y={-560} width={46} height={560} rx={10} fill="#C9D3DE" />
    <rect x={-150} y={-600} width={300} height={60} rx={14} fill="#C9D3DE" />
    <rect x={-60} y={-588} width={120} height={30} rx={8} fill={lit > 0.5 ? '#5CF2B0' : '#2A3E55'} />
    <rect x={-104} y={-540} width={208} height={540} fill={RUNWAY} opacity={0.12 + 0.12 * lit * (0.6 + 0.4 * Math.sin(f / 3))} />
  </g>
)
// # an X-ray conveyor belt with a scanner tunnel
const Belt: React.FC<{ y: number; f: number; w?: number }> = ({ y, f, w = 880 }) => (
  <g>
    <rect x={60} y={y} width={w} height={40} rx={20} fill="#2A3E55" />
    {Array.from({ length: Math.floor(w / 40) }, (_, k) => <rect key={k} x={60 + ((k * 40 + f * 4) % w)} y={y + 8} width={20} height={24} rx={4} fill="#3B5573" />)}
    <rect x={380} y={y - 230} width={240} height={240} rx={20} fill="#C9D3DE" /><rect x={400} y={y - 200} width={200} height={200} fill="#122338" />
    <rect x={400} y={y - 200} width={200} height={200} fill={RUNWAY} opacity={0.15 + 0.1 * Math.sin(f / 3)} />
  </g>
)

// ============================================================ 1) HOOK (s1, s2, s4)
// s1 "Ever wondered why a sandwich suddenly costs so much the moment you step into the airport?" (central, slow)
// s2 "It's because you're paying for three hidden things."  s4 "Here's the secret behind airport prices."
const ApHook: React.FC<PieceProps> = ({ f, c }) => {
  const sandwich = c('s1:sandwich'), suddenly = c('s1:suddenly'), costs = c('s1:costs'), much = c('s1:much'), step = c('s1:step'), airport = c('s1:airport')
  const s2 = c('s2'), paying = c('s2:paying'), three = c('s2:three'), hidden = c('s2:hidden'), things = c('s2:things')
  const s4 = c('s4'), secret = c('s4:secret'), prices = c('s4:prices')
  // # you walk through the arch: left (TOWN) → right (AIRPORT); the tag explodes on "costs so much"
  const walk = easeInOut(span(f, -30, airport + 10))
  const boom = easeOut(span(f, costs, much + 8))
  const youBeats: Beat[] = [[0, 'walkA', 'smiling', 'walkB', 12], [costs, 'shock', 'shocked'], [s2, 'think', 'thinking'], [secret, 'lookFar', 'thinking']]
  const A = win(f, -10, s2 + 6)
  return (
    <g>
      <TallStage id="aph" f={f} />
      <Terminal f={f} id="aph" />
      <g opacity={A}>
        {/* # TOWN side (left, warm) and AIRPORT side (right, cold) */}
        <rect x={0} y={860} width={430} height={460} fill="#2B2A3E" opacity={0.6} />
        <Label x={210} y={1240} text="TOWN" size={60} font="Bebas Neue" color={CREAM} />
        <Label x={790} y={1240} text="AIRPORT" size={60} font="Bebas Neue" color={RUNWAY} />
        <Sandwich x={120} y={1020} s={0.68} tag="$" tagS={0.85} o={on(f, -10, 6)} />
        <Sandwich x={790} y={1020} s={0.8 + 0.12 * boom} tag={f >= costs ? '$$$' : '$'} tagS={lerp(0.9, 1.7, boom)} tagCol={f >= costs ? RED : CREAM} />
        {/* # arrows shooting up off the airport tag */}
        {f >= costs && [0, 1, 2].map((k) => <path key={k} d={`M${900 + k * 30} ${880 - 120 * easeOut(span(f, costs + k * 3, costs + k * 3 + 12))} l0 -60 l-18 22 m18 -22 l18 22`} stroke={RED} strokeWidth={8} fill="none" strokeLinecap="round" opacity={1 - on(f, much + 20, 10)} />)}
        <Arch x={CX} y={1240} s={1.2} lit={on(f, step, 4)} f={f} />
        <Person f={f} who="buyer" beats={youBeats} x={lerp(380, 620, walk)} y={1270} s={0.82} /> {/* # owner 2026-11-18: characters bigger */}
        <Flash f={f} at={costs} />
      </g>
      {/* # s2: three locked mystery crates drop in, one per hidden thing */}
      <g opacity={on(f, three - 4, 6)}>
        {[0, 1, 2].map((k) => {
          const at = three + k * 4, drop = easeOut(span(f, at, at + 10))
          return <Crate key={k} x={220 + k * 280} y={lerp(500, 1080, drop)} s={0.9 * pop(f, at)} n={k + 1} glow={on(f, hidden, 8) * (1 - on(f, s4 + 20, 8))} open={0.25 * on(f, secret, 6) * Math.abs(Math.sin(f / 2 + k))} o={on(f, at, 4)} />
        })}
        <g opacity={on(f, secret, 6)} transform={`translate(${CX} ${lerp(720, 680, on(f, secret, 12))}) scale(${pop(f, secret)})`}><Prop id="magnifier" x={0} y={0} size={200} f={f} /></g>
      </g>
      <Headline f={f} y={300} lines={[[sandwich, 'ONE SANDWICH', CREAM, 120], [costs, 'WHY SO MUCH?', RED, 130], [three, '3 HIDDEN THINGS', AMBER, 120], [secret, 'THE SECRET', CREAM, 140]]} />
      <Vignette id="aph" w={W} h={H} />
    </g>
  )
}

// ============================================================ 2) HIDDEN THING #1 — the airport's cut (s5–s8)
const ApCut: React.FC<PieceProps> = ({ f, c }) => {
  const s5 = c('s5'), one = c('s5:one'), takes = c('s5:takes'), cut = c('s5:cut'), sale = c('s5:sale')
  const s6 = c('s6'), shops = c('s6:shops'), rent = c('s6:rent'), every = c('s6:every'), pay = c('s6:pay'), keeps = c('s6:keeps'), money = c('s6:money')
  const s7 = c('s7'), n12 = c('s7:12'), dollar = c('s7:dollar'), biggest = c('s7:biggest'), n15 = c('s7:15')
  const s8 = c('s8'), n15b = c('s8:15'), sandwich = c('s8:sandwich'), n2 = c('s8:2'), straight = c('s8:straight'), airport = c('s8:airport')
  const A = win(f, s5 - 6, s7), B = win(f, s7, s8), Cc = on(f, s8, 6)
  const wedge = (pct: number) => { const a = (pct / 100) * Math.PI * 2; return `M0 0 L0 -150 A150 150 0 ${pct > 50 ? 1 : 0} 1 ${150 * Math.sin(a)} ${-150 * Math.cos(a)} Z` }
  const pct = lerp(0, 12, on(f, n12, 12)) + lerp(0, 3.4, on(f, n15, 12))
  return (
    <g>
      <TallStage id="apc" f={f} />
      <Terminal f={f} id="apc" plane={false} />
      <g opacity={A}>
        {/* # crate #1 opens; inside: the café till, and the airport control tower pulling a slice of every payment */}
        <Crate x={190} y={640} s={0.6} n={1} open={on(f, one, 10)} glow={on(f, one, 8)} />
        <g transform="translate(340 1180)">
          <rect x={0} y={-260} width={320} height={260} rx={14} fill="#3A2A1E" stroke={AMBER2} strokeWidth={6} />
          <rect x={20} y={-330} width={280} height={70} rx={10} fill={AMBER} /><text x={160} y={-282} textAnchor="middle" fill={INK} style={{ font: '400 54px "Bebas Neue"' }}>CAFE</text>
          <rect x={110} y={-200} width={110} height={80} rx={8} fill="#22354A" /><rect x={126} y={-188} width={78} height={30} fill="#5CF2B0" opacity={0.8} />
        </g>
        {/* # the control tower (the airport), top right */}
        <g transform="translate(830 1180)" opacity={on(f, takes - 4, 6)}>
          <rect x={-30} y={-420} width={60} height={420} fill="#C9D3DE" /><path d="M-90 -420 L90 -420 L70 -500 L-70 -500 Z" fill="#9FB4CA" />
          <rect x={-70} y={-500} width={140} height={50} fill={RUNWAY} opacity={0.7} /><Label x={0} y={-520} text="AIRPORT" size={46} font="Bebas Neue" color={CREAM} />
        </g>
        {/* # every payment: a coin goes into the till, and a slice of it flies up to the tower */}
        <CoinStream f={f} at={every - 4} n={5} a={{ x: 160, y: 760 }} b={{ x: 500, y: 1000 }} gap={6} d={14} lift={120} s={0.6} />
        <CoinStream f={f} at={cut} n={4} a={{ x: 500, y: 1000 }} b={{ x: 830, y: 700 }} gap={10} d={18} lift={200} s={0.35} />
        <CoinStream f={f} at={keeps} n={5} a={{ x: 500, y: 1000 }} b={{ x: 830, y: 700 }} gap={6} d={16} lift={200} s={0.35} />
        <g opacity={on(f, rent, 6)} transform={`translate(500 ${lerp(820, 790, on(f, rent, 10))}) scale(${pop(f, rent)})`}><rect x={-90} y={-40} width={180} height={80} rx={10} fill={CREAM} stroke={INK} strokeWidth={4} /><text y={22} textAnchor="middle" fill={INK} style={{ font: '400 56px "Bebas Neue"' }}>RENT</text></g>
        <g opacity={on(f, money, 6)} transform={`translate(500 ${lerp(680, 650, on(f, money, 10))}) scale(${pop(f, money)})`}><text textAnchor="middle" fill={AMBER} style={{ font: '400 70px "Bebas Neue"' }}>+ A SHARE OF EVERY SALE</text></g>
        <Person f={f} who="buyer" beats={[[s5, 'idle', 'thinking'], [pay, 'offer', 'smiling'], [keeps, 'shock', 'worried']]} x={140} y={1270} s={0.78} />
      </g>
      <g opacity={B}>
        {/* # one dollar coin: the airport's wedge grows to 12¢, then past 15¢ at the biggest airports */}
        <g transform={`translate(${CX} 760) scale(${pop(f, s7)})`}>
          <circle r={170} fill={P.goldD} /><circle r={150} fill={P.gold} />
          <path d={wedge(Math.max(0.01, pct))} fill={RED} />
          <text y={30} textAnchor="middle" fill={P.goldD} style={{ font: '400 120px "Bebas Neue"' }} opacity={0.35}>$1</text>
        </g>
        <g opacity={on(f, n12, 6)}><Label x={CX} y={1010} text={f >= n15 ? '15¢+ AT BIG AIRPORTS' : '12¢ OF EVERY $1'} size={74} font="Bebas Neue" color={CREAM} /></g>
        <g opacity={on(f, biggest, 6)} transform={`translate(830 1120) scale(${pop(f, biggest) * 0.8})`}><rect x={-30} y={-300} width={60} height={300} fill="#C9D3DE" /><path d="M-80 -300 L80 -300 L60 -360 L-60 -360 Z" fill="#9FB4CA" /></g>
      </g>
      <g opacity={Cc}>
        {/* # the 15 dollar sandwich: a 2 dollar slice flies straight to the tower */}
        <Sandwich x={360} y={1030} s={1.3 * pop(f, s8)} tag={f >= n15b ? '$15' : undefined} tagS={1} />
        <g opacity={on(f, n2, 6)}>
          {(() => { const t = easeInOut(span(f, straight - 4, airport + 6)); const p = arc({ x: 380, y: 900 }, { x: 830, y: 620 }, t, 160); return <g transform={`translate(${p.x} ${p.y})`}><Coin x={-34} y={0} s={0.8} /><Coin x={34} y={0} s={0.8} /><text y={-60} textAnchor="middle" fill={AMBER} style={{ font: '400 64px "Bebas Neue"' }}>$2</text></g> })()}
        </g>
        <g transform="translate(830 1180)" opacity={on(f, s8, 6)}><rect x={-30} y={-420} width={60} height={420} fill="#C9D3DE" /><path d="M-90 -420 L90 -420 L70 -500 L-70 -500 Z" fill="#9FB4CA" /><rect x={-70} y={-500} width={140} height={50} fill={RUNWAY} opacity={0.7 + 0.3 * on(f, airport, 6)} /></g>
      </g>
      <Headline f={f} y={300} lines={[[one, '#1: THE AIRPORT\'S CUT', AMBER, 104], [rent, 'NOT JUST RENT…', CREAM, 110], [keeps, 'A SHARE OF YOUR MONEY', CREAM, 96], [n12, '12¢ OF EVERY $1', AMBER, 116], [n15, 'MORE THAN 15¢', RED, 116], [n2, '$2 TO THE AIRPORT', AMBER, 110]]} />
      <Vignette id="apc" w={W} h={H} />
    </g>
  )
}

// ============================================================ 3) HIDDEN THING #2 — everything is harder past security (s9–s14)
const ApSecurity: React.FC<PieceProps> = ({ f, c }) => {
  const s9 = c('s9'), two = c('s9:two'), harder = c('s9:harder'), security9 = c('s9:security')
  const s10 = c('s10'), building = c('s10:building'), inside = c('s10:inside'), n36 = c('s10:36'), times = c('s10:times'), town = c('s10:town')
  const s12 = c('s12'), delivery = c('s12:delivery'), bread = c('s12:bread'), crate = c('s12:crate'), drinks = c('s12:drinks'), first = c('s12:first')
  const s13 = c('s13'), badges = c('s13:badges'), count = c('s13:count'), knives = c('s13:knives'), day = c('s13:day')
  const s14 = c('s14'), cost = c('s14:cost'), price = c('s14:price'), pay = c('s14:pay')
  const A = win(f, s9 - 6, s10), B = win(f, s10, s12), Cc = win(f, s12, s14), D = on(f, s14, 6)
  return (
    <g>
      <TallStage id="aps" f={f} />
      <Terminal f={f} id="aps" plane={false} />
      <g opacity={A}>
        <Crate x={CX} y={1080} s={1.1} n={2} open={on(f, two, 10)} glow={on(f, two, 8)} />
        <g opacity={on(f, harder, 6)} transform={`translate(${CX} 650) scale(${pop(f, harder)})`}><Prop id="lock" x={0} y={0} size={220} f={f} /></g>
        <g opacity={on(f, security9, 6)}><Arch x={830} y={1180} s={0.6} lit={1} f={f} /></g>
      </g>
      <g opacity={B}>
        {/* # build cost: 1 brick in town vs a tower of 36 bricks in the airport */}
        <g transform="translate(330 1180)">
          <rect x={-60} y={-60} width={120} height={60} rx={6} fill="#C9774A" stroke="#7A3E1E" strokeWidth={4} opacity={on(f, town, 6)} />
          <g opacity={on(f, town, 6)}><Label x={0} y={70} text="IN TOWN" size={52} font="Bebas Neue" color={CREAM} /></g>
        </g>
        <g transform="translate(700 1180)">
          {Array.from({ length: 36 }, (_, k) => { const show = on(f, inside + k * 0.9, 3); return show > 0 ? <rect key={k} x={-120 + (k % 4) * 60} y={-30 - Math.floor(k / 4) * 32 - 30} width={58} height={30} rx={4} fill="#C9774A" stroke="#7A3E1E" strokeWidth={3} opacity={show} /> : null })}
          <Label x={0} y={70} text="AIRPORT" size={52} font="Bebas Neue" color={RUNWAY} />
        </g>
        <g opacity={on(f, n36, 6)} transform={`translate(700 ${lerp(560, 520, on(f, times, 10))}) scale(${pop(f, n36)})`}><rect x={-120} y={-60} width={240} height={110} rx={16} fill={RED} /><text y={30} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 96px "Bebas Neue"' }}>36×</text></g>
        <g opacity={on(f, building, 6)}><Person f={f} who="owner" beats={[[building, 'carryHeavy', 'worried']]} x={130} y={1270} s={0.75} /></g>
      </g>
      <g opacity={Cc}>
        {/* # every delivery rides the X-ray belt: bread, a crate of drinks — scanned first */}
        <Belt y={1080} f={f} w={700} />
        {[[delivery, 'box'], [bread, 'bread'], [crate, 'drinks']].map(([at, kind], k) => {
          const t = span(f, (at as number) - 4, (at as number) + 50)
          if (t <= 0 || t >= 1) return null
          const x = lerp(80, 740, t)
          return <g key={k} transform={`translate(${x} 1060)`} opacity={x > 400 && x < 600 ? 0.35 : 1}>
            {kind === 'box' && <rect x={-60} y={-90} width={120} height={90} rx={8} fill="#A97B50" stroke="#5E3A20" strokeWidth={5} />}
            {kind === 'bread' && <g><ellipse cx={0} cy={-40} rx={70} ry={40} fill="#D9A15A" /><path d="M-40 -60 L-30 -30 M0 -70 L0 -36 M40 -60 L30 -30" stroke="#A86D2A" strokeWidth={6} /></g>}
            {kind === 'drinks' && <g><rect x={-70} y={-80} width={140} height={80} rx={6} fill="#3E7BD6" />{[-45, -15, 15, 45].map((d) => <rect key={d} x={d - 10} y={-120} width={20} height={50} rx={6} fill="#9FE3FF" />)}</g>}
          </g>
        })}
        {/* # staff badge + knives counted 1-2-3 */}
        <g opacity={on(f, badges, 6)} transform={`translate(230 640) rotate(-6) scale(${pop(f, badges)})`}>
          <rect x={-80} y={-110} width={160} height={220} rx={14} fill={CREAM} stroke={INK} strokeWidth={5} /><rect x={-80} y={-110} width={160} height={50} fill={RED} />
          <circle cx={0} cy={-10} r={34} fill="#9FB4CA" /><rect x={-50} y={50} width={100} height={14} fill={INK} /><text y={-74} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 36px "Bebas Neue"' }}>STAFF</text>
        </g>
        <g opacity={on(f, knives, 6)}>
          {[0, 1, 2].map((k) => <g key={k} transform={`translate(${560 + k * 110} 560) rotate(${-20 + k * 20}) scale(${pop(f, knives + k * 4)})`} opacity={on(f, knives + k * 4, 4)}>
            <path d="M-8 -90 L8 -90 L10 20 L-10 20 Z" fill="#C9D3DE" /><rect x={-12} y={20} width={24} height={60} rx={6} fill="#3E2614" />
            <text y={140} textAnchor="middle" fill={AMBER} style={{ font: '400 60px "Bebas Neue"' }}>{k + 1}</text>
          </g>)}
        </g>
        <g opacity={on(f, count, 6)}><Person f={f} who="owner" beats={[[count, 'countA', 'thinking', 'countB', 10], [day, 'facepalm', 'worried']]} x={880} y={1270} s={0.75} flip /></g>
      </g>
      <g opacity={D}>
        {/* # all those costs pile into the price tag */}
        <Sandwich x={CX - 60} y={1080} s={1.3} tag={f >= price ? '$$$' : '$'} tagS={lerp(1, 1.6, on(f, price, 10))} tagCol={f >= price ? RED : CREAM} />
        {[['RENT', 0], ['BUILD', 1], ['SECURITY', 2], ['STAFF', 3]].map(([t, k]) => {
          const at = cost + (k as number) * 4, tt = easeInOut(span(f, at, at + 16))
          const p = arc({ x: 160 + (k as number) * 220, y: 560 }, { x: CX + 90, y: 900 }, tt, 120)
          return tt < 1 ? <g key={t as string} transform={`translate(${p.x} ${p.y})`} opacity={on(f, at, 4)}><rect x={-80} y={-30} width={160} height={60} rx={10} fill={AMBER} /><text y={18} textAnchor="middle" fill={INK} style={{ font: '400 44px "Bebas Neue"' }}>{t as string}</text></g> : null
        })}
        <g opacity={on(f, pay, 6)}><Person f={f} who="buyer" beats={[[pay, 'shock', 'shocked']]} x={860} y={1270} s={0.8} flip /></g>
      </g>
      <Headline f={f} y={300} lines={[[two, '#2: PAST SECURITY', AMBER, 116], [n36, 'UP TO 36× TO BUILD', RED, 110], [delivery, 'EVERYTHING GETS SCANNED', CREAM, 92], [badges, 'BADGES', CREAM, 120], [knives, 'KNIVES COUNTED', CREAM, 116], [cost, 'IT ALL ENDS UP IN THE PRICE', AMBER, 86]]} />
      <Vignette id="aps" w={W} h={H} />
    </g>
  )
}

// ============================================================ 4) HIDDEN THING #3 — you (s15–s18)
const ApStuck: React.FC<PieceProps> = ({ f, c }) => {
  const s15 = c('s15'), three = c('s15:three'), you = c('s15:you')
  const s16 = c('s16'), security = c('s16:security'), pop_ = c('s16:pop'), shop = c('s16:shop'), road = c('s16:road')
  const s17 = c('s17'), airports = c('s17:airports'), wait = c('s17:wait'), n81 = c('s17:81'), minutes = c('s17:minutes'), flight = c('s17:flight')
  const s18 = c('s18'), hungry = c('s18:hungry'), bored = c('s18:bored'), stuck = c('s18:stuck'), perfect = c('s18:perfect'), customer = c('s18:customer')
  // # the counter reaches 81 exactly on the spoken "81" (sync rule), then the hand keeps ticking
  const clock = easeInOut(span(f, wait - 4, n81 + 2))
  return (
    <g>
      <TallStage id="apt" f={f} />
      <Terminal f={f} id="apt" />
      {/* # crate #3 opens — and out steps YOU */}
      {/* # the crate fades away as you step out of it, so you never stand on top of it */}
      <g opacity={1 - on(f, you - 2, 8)}><Crate x={CX} y={1100} s={1.1} n={3} open={on(f, three, 10)} glow={on(f, three, 8)} /></g>
      <Person f={f} who="buyer" beats={[[s15, 'idle', 'thinking'], [you, 'shock', 'shocked'], [s16, 'pockets', 'neutral'], [pop_, 'pointUp', 'thinking'], [road, 'shrug', 'worried'], [hungry, 'slump', 'worried'], [perfect, 'despair', 'worried']]} x={lerp(CX, 330, on(f, s16, 14))} y={1270} s={0.85} o={on(f, you - 2, 6)} />
      {/* # the cheap shop down the road — outside the glass, out of reach */}
      <g opacity={on(f, shop - 4, 6)} transform={`translate(830 760) scale(${pop(f, shop - 4) * 0.8})`}>
        <rect x={-110} y={-150} width={220} height={150} fill="#4A6B3A" /><path d="M-130 -150 L130 -150 L110 -200 L-110 -200 Z" fill="#7BC86C" />
        <text y={-60} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 50px "Bebas Neue"' }}>SHOP</text><text y={-14} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 40px "Bebas Neue"' }}>$</text>
      </g>
      <g opacity={on(f, security, 6)}><path d="M640 300 V1320" stroke={RUNWAY} strokeWidth={14} opacity={0.6} /><g opacity={on(f, road, 6)}><path d="M560 760 L720 760 M700 740 L720 760 L700 780" stroke={RED} strokeWidth={12} strokeLinecap="round" fill="none" /><path d="M600 700 L680 820 M680 700 L600 820" stroke={RED} strokeWidth={14} strokeLinecap="round" /></g></g>
      {/* # the departures clock running ~81 minutes */}
      <g opacity={on(f, wait - 4, 6) * (1 - on(f, s18, 8))} transform={`translate(330 500) scale(${pop(f, wait - 4) * 0.75})`}>
        <circle r={130} fill={CREAM} stroke={INK} strokeWidth={8} />
        <path d={`M0 0 L${110 * Math.sin(clock * Math.PI * 2.7)} ${-110 * Math.cos(clock * Math.PI * 2.7)}`} stroke={RED} strokeWidth={10} strokeLinecap="round" />
        <path d="M0 0 L0 -70" stroke={INK} strokeWidth={12} strokeLinecap="round" />
        <text y={190} textAnchor="middle" fill={AMBER} style={{ font: '400 80px "Bebas Neue"' }}>{Math.round(lerp(0, 81, clock))} MIN</text>
      </g>
      {/* # hungry / bored / stuck badges pop around you */}
      {[['HUNGRY', hungry, 160], ['BORED', bored, 330], ['STUCK', stuck, 500]].map(([t, at, x]) => <g key={t as string} opacity={on(f, at as number, 4)} transform={`translate(${x} 580) scale(${pop(f, at as number)})`}><rect x={-80} y={-34} width={160} height={68} rx={34} fill={RED} /><text y={16} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 46px "Bebas Neue"' }}>{t as string}</text></g>)}
      <g opacity={on(f, customer, 6)}><ellipse cx={330} cy={1260} rx={180} ry={30} fill={AMBER} opacity={0.4} /><path d="M330 240 L150 1260 L510 1260 Z" fill={AMBER} opacity={0.12} /></g>
      <Headline f={f} y={300} lines={[[three, '#3: …', AMBER, 130], [you, 'YOU', AMBER, 170], [road, 'NO WAY OUT', RED, 130], [n81, '~81 MINUTES INSIDE', CREAM, 100], [perfect, 'THE PERFECT CUSTOMER', AMBER, 100]]} />
      <Vignette id="apt" w={W} h={H} />
    </g>
  )
}

// ============================================================ 5) THE TWIST — price rules, and the $27 beer (s19–s22)
const ApRules: React.FC<PieceProps> = ({ f, c }) => {
  const s19 = c('s19'), twist = c('s19:twist'), rules = c('s19:rules'), high = c('s19:high')
  const s20 = c('s20'), york = c('s20:york'), food = c('s20:food'), n10 = c('s20:10'), normal = c('s20:normal'), outside = c('s20:outside')
  const s21 = c('s21'), bar = c('s21:bar'), laguardia = c('s21:laguardia'), charged = c('s21:charged'), n27 = c('s21:27'), beer = c('s21:beer')
  const s22 = c('s22'), run = c('s22:run'), never = c('s22:never'), justified = c('s22:justified'), n25 = c('s22:25'), back = c('s22:back')
  const A = win(f, s19 - 6, s21), B = on(f, s21, 6)
  return (
    <g>
      <TallStage id="apr" f={f} />
      <Terminal f={f} id="apr" />
      <g opacity={A}>
        {/* # the rulebook: +10% max */}
        <g opacity={on(f, rules, 6)} transform={`translate(${CX} ${lerp(800, 760, on(f, rules, 10))}) rotate(-4) scale(${pop(f, rules)})`}>
          <rect x={-220} y={-160} width={440} height={320} rx={14} fill="#2D5A8C" stroke="#173558" strokeWidth={8} /><rect x={-200} y={-140} width={400} height={280} rx={8} fill={CREAM} />
          <text y={-70} textAnchor="middle" fill={INK} style={{ font: '400 58px "Bebas Neue"' }}>PRICE RULES</text>
          <g opacity={on(f, n10, 6)}><text y={50} textAnchor="middle" fill={RED} style={{ font: '400 120px "Bebas Neue"' }}>+10% MAX</text></g>
        </g>
        {/* # normal shop price vs airport price, side by side */}
        <g opacity={on(f, normal, 6)}><Sandwich x={260} y={1180} s={0.6} tag="$" /><Label x={260} y={1250} text="OUTSIDE" size={44} font="Bebas Neue" color={CREAM} /></g>
        <g opacity={on(f, outside, 6)}><Sandwich x={740} y={1180} s={0.6} tag="$+" /><Label x={740} y={1250} text="AIRPORT" size={44} font="Bebas Neue" color={RUNWAY} /></g>
        <g opacity={on(f, york, 6)} transform={`translate(840 470) scale(${pop(f, york) * 0.7})`}><Prop id="map-pin" x={0} y={0} size={160} f={f} /></g>
        <g opacity={on(f, twist, 6) * (1 - on(f, rules, 6))} transform={`translate(${CX} 760) scale(${pop(f, twist)})`}><Prop id="exclamation" x={0} y={0} size={220} f={f} /></g>
      </g>
      <g opacity={B}>
        {/* # the LaGuardia bar: a giant beer with a $27 tag smashes through the rulebook */}
        <rect x={80} y={1020} width={840} height={60} rx={12} fill="#5E3A20" />
        <g transform={`translate(${CX} ${lerp(1200, 1010, easeOut(span(f, bar, bar + 12)))}) scale(${pop(f, bar)})`}>
          <path d="M-90 -300 L90 -300 L76 0 L-76 0 Z" fill="#F7B32B" stroke="#FFFFFF" strokeWidth={8} opacity={0.95} />
          <path d="M-96 -300 Q-60 -360 0 -330 Q60 -370 96 -300 Z" fill="#FFFFFF" />
          <path d="M90 -230 Q160 -220 150 -140 Q140 -80 84 -90" stroke="#FFFFFF" strokeWidth={14} fill="none" />
        </g>
        <g opacity={on(f, n27, 6)} transform={`translate(760 ${lerp(640, 600, on(f, n27, 10))}) rotate(10) scale(${pop(f, n27) * 1.3})`}>
          <path d="M-90 0 L-60 -56 H110 V56 H-60 Z" fill={RED} /><circle cx={-58} cy={0} r={10} fill={INK} /><text x={26} y={28} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 84px "Bebas Neue"' }}>$27</text>
        </g>
        {/* # the rulebook cracks on "charged" */}
        <g opacity={on(f, laguardia, 6) * (1 - on(f, run, 8))} transform="translate(240 560) rotate(-8) scale(0.55)">
          <rect x={-220} y={-160} width={440} height={320} rx={14} fill="#2D5A8C" /><rect x={-200} y={-140} width={400} height={280} rx={8} fill={CREAM} />
          <text y={30} textAnchor="middle" fill={RED} style={{ font: '400 110px "Bebas Neue"' }}>+10%</text>
          <path d="M-200 -140 L-40 0 L-120 40 L200 140" stroke={INK} strokeWidth={10} fill="none" opacity={on(f, charged, 4)} />
        </g>
        {/* # "never be justified": a big stamp; then 25 coins fly back to 25 tiny customers */}
        <g opacity={on(f, never, 6)} transform={`translate(${CX} 520) rotate(-10) scale(${lerp(1.6, 1, easeOut(span(f, never, never + 8)))})`}>
          <rect x={-230} y={-60} width={460} height={120} rx={14} fill="none" stroke={RED} strokeWidth={10} /><text y={30} textAnchor="middle" fill={RED} style={{ font: '400 84px "Bebas Neue"' }}>NOT JUSTIFIED</text>
        </g>
        {Array.from({ length: 25 }, (_, k) => {
          const at = n25 + k * 0.8, t = easeOut(span(f, at, at + 14))
          const x = 110 + (k % 13) * 65, y = 1150 + Math.floor(k / 13) * 60
          return <g key={k} opacity={on(f, n25 - 2, 4)}>
            <circle cx={x} cy={y} r={18} fill={['#FF8FAB', '#7BC86C', '#5DA9E9', '#F7B32B'][k % 4]} />
            {t > 0 && t < 1 && <Coin x={lerp(CX, x, t)} y={lerp(900, y - 30, t)} s={0.35} spin={t * 8} />}
          </g>
        })}
        <g opacity={on(f, back, 6)}><Label x={CX} y={1300} text="25 REFUNDS" size={60} font="Bebas Neue" color={AMBER} /></g>
      </g>
      <Headline f={f} y={300} lines={[[twist, 'THE TWIST', AMBER, 140], [rules, 'THERE ARE RULES', CREAM, 120], [n10, 'MAX +10%', RED, 140], [laguardia, 'LAGUARDIA', CREAM, 130], [n27, 'A $27 BEER', RED, 140], [never, '', CREAM], [n25, '25 GOT REFUNDS', AMBER, 116]]} />
      <Vignette id="apr" w={W} h={H} />
    </g>
  )
}

// ============================================================ 6) PAY LESS (s23–s25)
const ApTips: React.FC<PieceProps> = ({ f, c }) => {
  const s23 = c('s23'), less = c('s23:less')
  const s24 = c('s24'), eat = c('s24:eat'), go = c('s24:go'), empty = c('s24:empty'), bottle = c('s24:bottle'), allowed = c('s24:allowed'), fill = c('s24:fill'), side = c('s24:side')
  const s25 = c('s25'), price = c('s25:price'), crazy = c('s25:crazy'), ask = c('s25:ask'), rules = c('s25:rules'), side2 = c('s25:side')
  const A = win(f, s23 - 6, s24 + 2), B = win(f, s24, s25), Cc = on(f, s25, 6)
  const pass = easeInOut(span(f, empty, allowed + 10)), filled = on(f, fill, 20)
  return (
    <g>
      <TallStage id="apx" f={f} />
      <Terminal f={f} id="apx" plane={false} />
      <g opacity={A}><g opacity={on(f, s23, 6)} transform={`translate(${CX} 760) scale(${pop(f, s23)})`}><Prop id="piggy-bank" x={0} y={0} size={280} f={f} /></g></g>
      <g opacity={B}>
        {/* # eat before you go: a plate at home on the left */}
        <g opacity={on(f, eat, 6)} transform={`translate(220 620) scale(${pop(f, eat)})`}>
          <ellipse cx={0} cy={0} rx={130} ry={40} fill="#FFFFFF" /><ellipse cx={0} cy={-6} rx={90} ry={24} fill="#E9744F" /><circle cx={-30} cy={-14} r={16} fill="#7BC86C" /><circle cx={30} cy={-12} r={14} fill="#F2C14E" />
          <g opacity={on(f, go, 6)}><Label x={0} y={110} text="EAT FIRST" size={52} font="Bebas Neue" color={CREAM} /></g>
        </g>
        {/* # the empty bottle passes the scanner, then fills at a fountain */}
        <Belt y={1080} f={f} />
        <g transform={`translate(${lerp(120, 820, pass)} 980)`} opacity={on(f, bottle - 4, 6)}>
          <clipPath id="apx-b"><path d="M-30 -140 H30 V-110 Q50 -96 50 -70 V0 H-50 V-70 Q-50 -96 -30 -110 Z" /></clipPath>
          <rect x={-60} y={-filled * 140} width={120} height={filled * 140} fill="#5DA9E9" clipPath="url(#apx-b)" />
          <path d="M-30 -140 H30 V-110 Q50 -96 50 -70 V0 H-50 V-70 Q-50 -96 -30 -110 Z" fill="none" stroke="#DDE7F2" strokeWidth={8} />
          <rect x={-34} y={-170} width={68} height={30} rx={8} fill="#2A8C7E" />
        </g>
        <g opacity={on(f, allowed, 6)} transform={`translate(${CX} 760) scale(${pop(f, allowed)})`}><Prop id="tick" x={0} y={0} size={150} f={f} /></g>
        <g opacity={on(f, fill - 4, 6)} transform="translate(820 820)"><rect x={-40} y={-120} width={80} height={140} rx={10} fill="#C9D3DE" /><path d="M0 -120 Q20 -150 40 -130" stroke="#C9D3DE" strokeWidth={14} fill="none" /><path d="M36 -128 L36 -30" stroke="#5DA9E9" strokeWidth={8} opacity={filled > 0 && filled < 1 ? 1 : 0} /></g>
      </g>
      <g opacity={Cc}>
        {/* # if a price looks crazy, ask: a speech bubble with "?" pointed at a $$$ tag; the rulebook on your side */}
        <Sandwich x={700} y={1080} s={1.1} tag={f >= crazy ? '$$$' : '$$'} tagCol={f >= crazy ? RED : CREAM} />
        <Person f={f} who="investorF" beats={[[s25, 'think', 'thinking'], [ask, 'explain', 'smiling'], [rules, 'confident', 'smug']]} x={240} y={1270} s={0.82} />
        <g opacity={on(f, ask, 6)} transform={`translate(300 520) scale(${pop(f, ask)})`}><path d="M-150 -90 H150 Q180 -90 180 -60 V40 Q180 70 150 70 H-40 L-90 120 L-80 70 H-150 Q-180 70 -180 40 V-60 Q-180 -90 -150 -90 Z" fill={CREAM} /><text y={20} textAnchor="middle" fill={INK} style={{ font: '400 90px "Bebas Neue"' }}>ASK!</text></g>
        <g opacity={on(f, rules, 6)} transform={`translate(760 560) rotate(6) scale(${pop(f, rules) * 0.5})`}><rect x={-220} y={-160} width={440} height={320} rx={14} fill="#2D5A8C" /><rect x={-200} y={-140} width={400} height={280} rx={8} fill={CREAM} /><text y={30} textAnchor="middle" fill={RED} style={{ font: '400 110px "Bebas Neue"' }}>RULES</text></g>
      </g>
      <Headline f={f} y={300} lines={[[less, 'HOW TO PAY LESS', AMBER, 120], [empty, 'BRING AN EMPTY BOTTLE', CREAM, 96], [allowed, 'ALLOWED THROUGH SECURITY', CREAM, 88], [fill, 'FILL IT AFTER', AMBER, 120], [crazy, 'PRICE LOOKS CRAZY?', RED, 110], [rules, 'RULES ON YOUR SIDE', AMBER, 104]]} />
      <Vignette id="apx" w={W} h={H} />
    </g>
  )
}

// ============================================================ 7) PAYOFF + CTA (s26, cta)
const ApEnd: React.FC<PieceProps> = ({ f, c }) => {
  const s26 = c('s26'), airport = c('s26:airport'), buying = c('s26:buying'), sandwich = c('s26:sandwich'), cut = c('s26:cut'), security = c('s26:security'), stuck = c('s26:stuck')
  const cta = c('cta'), next = c('cta:next'), gym = c('cta:gym'), money = c('cta:money'), skip = c('cta:skip'), workout = c('cta:workout'), follow = c('cta:follow')
  const A = win(f, s26 - 6, cta), B = on(f, cta, 8)
  return (
    <g>
      <TallStage id="ape" f={f} />
      <g opacity={A}>
        <Terminal f={f} id="ape" />
        {/* # the sandwich lands on "airport"; its tag turns red $$$ on "buying" */}
        <Sandwich x={CX} y={760} s={1.2 * pop(f, airport)} tag={f >= buying ? '$$$' : '$'} tagCol={f >= buying ? RED : CREAM} o={on(f, airport, 6)} />
        {/* # the three crates open one by one on "cut", "security", "stuck" */}
        {[[cut, 'CUT'], [security, 'SECURITY'], [stuck, 'STUCK']].map(([at, t], k) => (
          <g key={k}>
            <Crate x={220 + k * 280} y={1180} s={0.8} n={k + 1} open={on(f, at as number, 10)} glow={on(f, at as number, 8)} o={on(f, sandwich, 6)} />
            <g opacity={on(f, at as number, 6)} transform={`translate(${220 + k * 280} ${lerp(1060, 1000, on(f, at as number, 12))}) scale(${pop(f, at as number)})`}><rect x={-100} y={-34} width={200} height={68} rx={12} fill={AMBER} /><text y={16} textAnchor="middle" fill={INK} style={{ font: '400 48px "Bebas Neue"' }}>{t as string}</text></g>
          </g>
        ))}
      </g>
      <g opacity={B}>
        {/* # CTA teaser: a neon gym at night; your 6:00 alarm snoozed; coins fly into the gym */}
        <Sky id="ape2" top="#1B1640" bottom="#0A0820" />
        <g transform="translate(700 1050)">
          <rect x={-200} y={-420} width={400} height={420} fill="#24224A" stroke="#3C3A70" strokeWidth={6} />
          <rect x={-150} y={-500} width={300} height={70} rx={12} fill="#100E26" stroke="#5CF2B0" strokeWidth={5} />
          <text x={0} y={-448} textAnchor="middle" fill="#5CF2B0" opacity={0.75 + 0.25 * Math.sin(f / 4)} style={{ font: '400 62px "Bebas Neue"', letterSpacing: 8 }}>GYM</text>
          <rect x={-190} y={-10 - 300 * on(f, money, 30)} width={380} height={300 * on(f, money, 30)} fill={P.gold} opacity={0.85} />
        </g>
        <g opacity={on(f, skip - 4, 6)} transform="translate(420 700)">
          <rect x={-60} y={-100} width={120} height={200} rx={18} fill="#111" stroke="#444" strokeWidth={4} /><rect x={-50} y={-86} width={100} height={170} rx={10} fill={f >= skip ? '#3A3A55' : '#F2A65A'} />
          <text y={-10} textAnchor="middle" fill="#111" style={{ font: '400 30px "Bebas Neue"' }}>{f >= skip ? 'SNOOZED' : 'WORKOUT'}</text><text y={40} textAnchor="middle" fill="#111" style={{ font: '400 44px "Bebas Neue"' }}>6:00</text>
        </g>
        <CoinStream f={f} at={money - 4} n={8} a={{ x: 420, y: 800 }} b={{ x: 700, y: 760 }} gap={4} d={16} lift={200} s={0.55} />
        <Person f={f} who="investorF" beats={[[cta, 'idle', 'thinking'], [skip, 'relax', 'smiling'], [follow, 'waveA', 'smiling', 'waveB', 14]]} x={170} y={1270} s={0.8} />
      </g>
      <Headline f={f} y={300} lines={[[sandwich, 'NOT JUST A SANDWICH', CREAM, 104], [cut, '', CREAM], [next, 'NEXT VIDEO', '#FFFFFF', 120], [gym, 'YOUR GYM', '#5CF2B0', 130], [skip, 'PAYS WHEN YOU SKIP', '#5CF2B0', 104]]} />
      <Vignette id="ape" w={W} h={H} />
    </g>
  )
}

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
export const AIRPORT = [
  makePiece('af-hook', 'Short hook (r100/r110): a night airport terminal, planes and runway lights outside; you walk through a glowing security arch from TOWN (sandwich, small $ tag) to AIRPORT, where the same sandwich\'s tag explodes to a red $$$ with arrows shooting up and a red flash (WHY SO MUCH?); three locked mystery crates numbered 1-2-3 drop in (3 HIDDEN THINGS); a magnifier appears (THE SECRET)', {
    canvas: 'tall', mood: 'dark', Component: ApHook,
    beats: [...beat('s1', ['', 'sandwich', 'suddenly', 'costs', 'much', 'step', 'airport']), ...beat('s2', ['', 'paying', 'three', 'hidden', 'things']), ...beat('s4', ['', 'secret', 'prices'])],
    sfx: [['s1', 'pop', 0.3], ['s1:costs', 'impact', 0.6], ['s1:step', 'ding', 0.4], ['s2:three', 'thud', 0.4], ['s2:things', 'thud', 0.4], ['s4:secret', 'whoosh', 0.4]] }),
  makePiece('af-cut', 'Short: crate #1 opens; a CAFE till and the airport control tower — coins go into the till and a slice of each payment flies up to the tower (RENT + A SHARE OF EVERY SALE); a gold dollar coin with a red wedge growing to 12¢, then past 15¢ at big airports; a $15 sandwich sends a $2 slice straight to the tower', {
    canvas: 'tall', mood: 'dark', Component: ApCut,
    beats: [...beat('s5', ['', 'one', 'takes', 'cut', 'sale']), ...beat('s6', ['', 'shops', 'rent', 'every', 'pay', 'keeps', 'money']), ...beat('s7', ['', '12', 'dollar', 'biggest', '15']), ...beat('s8', ['', '15', 'sandwich', '2', 'straight', 'airport'])],
    sfx: [['s5:one', 'thud', 0.4], ['s5:cut', 'swish', 0.4], ['s6:keeps', 'coin', 0.5], ['s7:12', 'pop', 0.4], ['s7:15', 'pop', 0.4], ['s8:2', 'cash', 0.5]] }),
  makePiece('af-security', 'Short: crate #2 opens with a padlock and a security arch (PAST SECURITY); 1 brick IN TOWN vs a 36-brick tower AIRPORT (UP TO 36× TO BUILD); a box, bread and a crate of drinks ride the X-ray belt (EVERYTHING GETS SCANNED); a STAFF badge and three knives counted 1-2-3; RENT, BUILD, SECURITY, STAFF labels fly into the sandwich\'s tag, which turns red $$$', {
    canvas: 'tall', mood: 'dark', Component: ApSecurity,
    beats: [...beat('s9', ['', 'two', 'harder', 'security']), ...beat('s10', ['', 'building', 'inside', '36', 'times', 'town']), ...beat('s12', ['', 'delivery', 'bread', 'crate', 'drinks', 'first']), ...beat('s13', ['', 'badges', 'count', 'knives', 'day']), ...beat('s14', ['', 'cost', 'price', 'pay'])],
    sfx: [['s9:two', 'thud', 0.4], ['s10:36', 'impact', 0.5], ['s12:delivery', 'tick', 0.3], ['s12:drinks', 'tick', 0.3], ['s13:badges', 'click', 0.4], ['s13:knives', 'ding', 0.4], ['s14:price', 'cash', 0.5]] }),
  makePiece('af-stuck', 'Short: crate #3 opens and out steps YOU; behind the security line the cheap SHOP down the road is crossed out (NO WAY OUT); a departures clock runs to ~81 MIN; HUNGRY, BORED, STUCK badges pop; a spotlight lands on you (THE PERFECT CUSTOMER)', {
    canvas: 'tall', mood: 'dark', Component: ApStuck,
    beats: [...beat('s15', ['', 'three', 'you']), ...beat('s16', ['', 'security', 'pop', 'shop', 'road']), ...beat('s17', ['', 'airports', 'wait', '81', 'minutes', 'flight']), ...beat('s18', ['', 'hungry', 'bored', 'stuck', 'perfect', 'customer'])],
    sfx: [['s15:you', 'impact', 0.5], ['s16:road', 'thud', 0.4], ['s17:81', 'tick', 0.4], ['s18:stuck', 'thud', 0.4], ['s18:customer', 'chime', 0.4]] }),
  makePiece('af-rules', 'Short: a PRICE RULES book with +10% MAX, a sandwich OUTSIDE vs AIRPORT; then a giant beer lands on a bar with a red $27 tag as the rulebook cracks (A $27 BEER); a NOT JUSTIFIED stamp; 25 coins fly back to 25 tiny customers (25 REFUNDS)', {
    canvas: 'tall', mood: 'dark', Component: ApRules,
    beats: [...beat('s19', ['', 'twist', 'rules', 'high']), ...beat('s20', ['', 'york', 'food', '10', 'normal', 'outside']), ...beat('s21', ['', 'bar', 'laguardia', 'charged', '27', 'beer']), ...beat('s22', ['', 'run', 'never', 'justified', '25', 'back'])],
    // # owner 2026-11-18: no whoosh at the twist (it doubled with the auto cut-whoosh and sounded like a glitch); the 0-volume entry stops the auto one
    sfx: [['s19', 'whoosh', 0], ['s20:10', 'ding', 0.4], ['s21:charged', 'crack', 0.5], ['s21:27', 'impact', 0.5], ['s22:never', 'thud', 0.5], ['s22:25', 'coin', 0.4]] }),
  makePiece('af-tips', 'Short: a piggy bank (HOW TO PAY LESS); a plate at home (EAT FIRST); an empty bottle rides the X-ray belt with a green tick (ALLOWED THROUGH SECURITY) and fills at a fountain (FILL IT AFTER); you say ASK! at a red $$$ tag with a RULES book on your side', {
    canvas: 'tall', mood: 'dark', Component: ApTips,
    beats: [...beat('s23', ['', 'less']), ...beat('s24', ['', 'eat', 'go', 'empty', 'bottle', 'allowed', 'fill', 'side']), ...beat('s25', ['', 'price', 'crazy', 'ask', 'rules', 'side'])],
    sfx: [['s23:less', 'pop', 0.4], ['s24:eat', 'softpop', 0.4], ['s24:allowed', 'ding', 0.4], ['s24:fill', 'swish', 0.4], ['s25:ask', 'pop', 0.4]] }),
  makePiece('af-end', 'Short payoff + CTA: the $$$ sandwich and the three crates opening CUT, SECURITY, STUCK (NOT JUST A SANDWICH); teaser — a neon GYM at night filling with gold as your 6:00 workout alarm is snoozed and coins fly in (YOUR GYM PAYS WHEN YOU SKIP)', {
    canvas: 'tall', mood: 'dark', Component: ApEnd,
    beats: [...beat('s26', ['', 'airport', 'buying', 'sandwich', 'cut', 'security', 'stuck']), ...beat('cta', ['', 'next', 'gym', 'money', 'skip', 'workout', 'follow'])],
    sfx: [['s26:cut', 'pop', 0.4], ['s26:security', 'pop', 0.4], ['s26:stuck', 'pop', 0.4], ['cta:next', 'whoosh', 0.3], ['cta:skip', 'click', 0.4], ['cta:money', 'cash', 0.4]] }),
]
