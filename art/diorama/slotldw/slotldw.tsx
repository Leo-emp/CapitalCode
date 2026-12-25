// ============================================================
// SHORT — "Why Slot Machines Celebrate Even When You Lose" (2026-11-18)
// Own world: a neon arcade — electric violet, hot yellow lights, one
// GIANT multi-line slot machine as the hero, with a BALANCE counter on
// its belly that tells the truth.
// Visual hook (r100/r110): frame 0 = the machine erupts — WIN! banner,
// lights chasing, coins popping; on "lose" the camera-free reveal: the
// BALANCE counter underneath ticks DOWN in red while the banner still
// flashes.
// Story (r118): many lines → bet $1, win 40¢ → party → but −60¢ → "loss
// disguised as a win" (banner peels to show LOSS) → body sensors: sweat
// + heartbeat bars (fake win ≈ real win > loss) → people count them as
// wins → sound study (96 gamblers, speaker on/off, more "wins"
// remembered, preferred sound) → twist: near misses (7 7 – just past
// the line), brain glow, urge meter up → but random (dice) → payoff.
// Sourced: Dixon et al. 2010 (Addiction), 2013 (JGS), 2014 via Graydon
// et al. 2018; Clark et al. 2009 (Neuron).
// House rules: no zoom, nothing covering anything, characters ≥ 0.75,
// short labels, safe area x 60–940, y 220–1270.
// ============================================================
import React from 'react'
import { lerp, on, pop, Vignette } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Prop, TallStage, W, H } from '../shorts/tall'
import { Flash, Headline, Person, Sky, win } from '../shorts/hooks1117'
import { Label } from '../charts'

const CX = 500
const V0 = '#3B1373', V1 = '#12052A', YEL = '#FFD23F', PINK = '#FF4FA0', CYAN = '#3FE0F0', WHITE = '#FFFFFF', RED = '#FF4B4B', GREEN = '#3CD68A', INK = '#12052A'
const SYM = ['7', '★', '♦', '7', '$']

// ------------------------------------------------------------ the world
// # chasing bulbs around a rectangle
const Bulbs: React.FC<{ f: number; x: number; y: number; w: number; h: number; on_: number }> = ({ f, x, y, w, h, on_ }) => {
  const n = 28, pts: [number, number][] = []
  for (let k = 0; k < n; k++) {
    const t = k / n, per = 2 * (w + h), d = t * per
    pts.push(d < w ? [x + d, y] : d < w + h ? [x + w, y + d - w] : d < 2 * w + h ? [x + w - (d - w - h), y + h] : [x, y + h - (d - 2 * w - h)])
  }
  return <g>{pts.map(([px, py], k) => <circle key={k} cx={px} cy={py} r={9} fill={(Math.floor(f / 3) + k) % 3 === 0 && on_ > 0.5 ? YEL : '#6A4A9A'} />)}</g>
}
// # the giant machine; reels = 3 symbols per reel row; lines = how many paylines drawn; banner = WIN! opacity; bal = balance text
const Machine: React.FC<{ f: number; x?: number; y?: number; s?: number; lines?: number; party?: number; banner?: string; bannerCol?: string; bal?: string; balCol?: string; reels?: string[]; o?: number }> =
  ({ f, x = CX + 110, y = 820, s = 1, lines = 0, party = 0, banner = '', bannerCol = YEL, bal, balCol = WHITE, reels, o = 1 }) => {
  const rs = reels || [0, 1, 2].map((k) => SYM[(Math.floor(f / 4) + k * 2) % 5])
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <rect x={-250} y={-380} width={500} height={700} rx={40} fill="#5A1FA0" stroke={YEL} strokeWidth={8} />
      <Bulbs f={f} x={-230} y={-360} w={460} h={660} on_={party} />
      <rect x={-200} y={-300} width={400} height={240} rx={20} fill="#0B0320" stroke={CYAN} strokeWidth={5} />
      {rs.map((t, k) => <text key={k} x={-130 + k * 130} y={-140} textAnchor="middle" fill={t === '7' ? RED : YEL} style={{ font: '400 120px "Bebas Neue"' }}>{t}</text>)}
      {/* # paylines across the reels */}
      {Array.from({ length: 5 }, (_, k) => <path key={k} d={`M-190 ${-260 + k * 40} L190 ${-260 + ((k * 3) % 5) * 40}`} stroke={[PINK, CYAN, GREEN, YEL, WHITE][k]} strokeWidth={4} opacity={lines > k / 5 ? 0.85 : 0} />)}
      {banner && <g opacity={party * (0.6 + 0.4 * Math.abs(Math.sin(f / 3)))}><rect x={-220} y={-20} width={440} height={110} rx={20} fill={bannerCol} /><text y={66} textAnchor="middle" fill={INK} style={{ font: '400 96px "Bebas Neue"' }}>{banner}</text></g>}
      {bal !== undefined && <g><rect x={-200} y={130} width={400} height={120} rx={16} fill="#0B0320" stroke={balCol} strokeWidth={5} /><text y={170} textAnchor="middle" fill={CYAN} style={{ font: '400 32px "Bebas Neue"', letterSpacing: 4 }}>BALANCE</text><text y={232} textAnchor="middle" fill={balCol} style={{ font: '400 68px "Bebas Neue"' }}>{bal}</text></g>}
      <circle cx={290} cy={-200} r={26} fill={RED} /><path d="M290 -200 V40" stroke={YEL} strokeWidth={12} strokeLinecap="round" />
    </g>
  )
}
const Coins: React.FC<{ f: number; x: number; y: number; at: number; n?: number }> = ({ f, x, y, at, n = 12 }) => (
  <g>{Array.from({ length: n }, (_, k) => { const t = Math.max(0, (f - at - k * 2) / 30); if (t <= 0 || t > 1) return null; return <circle key={k} cx={x + Math.sin(k * 1.7) * 220 * t} cy={y - 260 * t + 420 * t * t} r={16} fill={YEL} stroke="#B8860B" strokeWidth={3} /> })}</g>
)

// ============================================================ 1) HOOK (s1–s4)
const SmHook: React.FC<PieceProps> = ({ f, c }) => {
  const flashes = c('s1:flashes'), music = c('s1:music'), feel = c('s1:feel'), won = c('s1:won')
  const s2 = c('s2'), celebrate = c('s2:celebrate'), lose = c('s2:lose')
  const brain = c('s3:brain'), fake = c('s3:fake'), real = c('s3:real')
  const secret = c('s4:secret')
  const drop = on(f, lose, 20)
  return (
    <g>
      <TallStage id="smh" f={f} />
      <Sky id="smh" top={V0} bottom={V1} />
      <Machine f={f} party={1} banner="WIN!" lines={on(f, flashes, 10)} bal={f >= lose ? `$${lerp(100, 99.4, drop).toFixed(2)}` : '$100.00'} balCol={f >= lose ? RED : WHITE} />
      <Coins f={f} x={CX + 110} y={820} at={music} n={14} />
      <Flash f={f} at={flashes} col={YEL} k={0.15} />
      <g opacity={on(f, lose, 6)} transform={`translate(${CX + 110} 1120) scale(${pop(f, lose)})`}><path d="M-30 -20 L0 20 L30 -20" stroke={RED} strokeWidth={12} fill="none" strokeLinecap="round" /></g>
      <g opacity={on(f, fake, 6)}><Label x={CX + 110} y={420} text={f >= real ? 'FAKE WIN = REAL WIN?' : 'A FAKE WIN…'} size={56} font="Bebas Neue" color={PINK} /></g>
      <Person f={f} who="buyer" beats={[[0, 'celebrate', 'smiling'], [s2, 'think', 'thinking'], [lose, 'shock', 'shocked'], [secret, 'lookFar', 'thinking']]} x={140} y={1270} s={0.85} />
      <Headline f={f} y={300} lines={[[flashes, 'IT FLASHES', YEL, 150], [won, 'YOU WON!', GREEN, 150], [s2, 'WHY CELEBRATE…', WHITE, 130], [lose, '…WHEN YOU LOSE?', RED, 130], [brain, 'YOUR BRAIN IS FOOLED', PINK, 110], [secret, 'THE SECRET', WHITE, 140]]} />
      <Vignette id="smh" w={W} h={H} />
    </g>
  )
}

// ============================================================ 2) THE LDW (s5–s9)
const SmLdw: React.FC<PieceProps> = ({ f, c }) => {
  const modern = c('s5:modern'), lots = c('s5:lots'), lines = c('s5:lines'), time5 = c('s5:time')
  const bet = c('s6:bet'), n1 = c('s6:1'), spin = c('s6:spin'), small = c('s6:small'), hits = c('s6:hits'), pays = c('s6:pays'), n40 = c('s6:40')
  const flashes = c('s7:flashes'), happy = c('s7:happy'), sound = c('s7:sound'), counts = c('s7:counts'), coins = c('s7:coins')
  const put = c('s8:put'), got = c('s8:got'), lost = c('s8:lost'), n60 = c('s8:60')
  const money = c('s8b:money'), down = c('s8b:down'), screen = c('s8b:screen'), won8 = c('s8b:won')
  const name = c('s9:name'), loss = c('s9:loss'), disguised = c('s9:disguised'), win9 = c('s9:win')
  const party = on(f, flashes, 4) * (1 - on(f, put, 6))
  const bal = f < n1 ? '$100.00' : f < n40 ? '$99.00' : '$99.40'
  return (
    <g>
      <TallStage id="sml" f={f} />
      <Sky id="sml" top={V0} bottom={V1} />
      <Machine f={f} party={Math.max(party, on(f, screen, 4) * (1 - on(f, name, 6)))} banner={f >= disguised ? 'LOSS' : 'WIN!'} bannerCol={f >= disguised ? RED : YEL} lines={on(f, lines, 14)} bal={bal} balCol={f >= put ? RED : WHITE} reels={f >= hits ? ['★', '★', '♦'] : undefined} />
      <Coins f={f} x={CX + 110} y={820} at={counts} n={10} />
      {/* # the money maths: bet $1, back 40¢, lost 60¢ */}
      <g opacity={on(f, bet, 6)} transform="translate(150 560)">
        <rect x={-100} y={-60} width={200} height={360} rx={20} fill="#0B0320" stroke={CYAN} strokeWidth={4} />
        <g opacity={on(f, n1, 6)}><text y={-10} textAnchor="middle" fill={WHITE} style={{ font: '400 40px "Bebas Neue"' }}>BET</text><text y={40} textAnchor="middle" fill={WHITE} style={{ font: '400 60px "Bebas Neue"' }}>$1.00</text></g>
        <g opacity={on(f, n40, 6)}><text y={100} textAnchor="middle" fill={GREEN} style={{ font: '400 40px "Bebas Neue"' }}>WON</text><text y={150} textAnchor="middle" fill={GREEN} style={{ font: '400 60px "Bebas Neue"' }}>$0.40</text></g>
        <g opacity={on(f, n60, 6)}><path d="M-80 180 H80" stroke={WHITE} strokeWidth={4} /><text y={250} textAnchor="middle" fill={RED} style={{ font: '400 70px "Bebas Neue"' }}>−$0.60</text></g>
      </g>
      <g opacity={on(f, happy, 6) * (1 - on(f, put, 6))}><Prop id="exclamation" x={150} y={1060} size={120} f={f} /></g>
      <Headline f={f} y={300} lines={[[modern, 'LOTS OF LINES', CYAN, 140], [bet, 'BET $1', WHITE, 150], [pays, 'IT PAYS 40¢', GREEN, 140], [flashes, 'PARTY TIME!', YEL, 140], [put, 'BUT…', WHITE, 160], [lost, 'YOU LOST 60¢', RED, 140], [money, 'MONEY DOWN · SCREEN: WIN', PINK, 92], [name, 'A LOSS DISGUISED AS A WIN', YEL, 88]]} />
      <Vignette id="sml" w={W} h={H} />
    </g>
  )
}

// ============================================================ 3) BODY + SOUND (s10–s17b)
const SmBody: React.FC<PieceProps> = ({ f, c }) => {
  const fool = c('s10:fool'), eyes = c('s10:eyes'), body = c('s10:body')
  const study = c('s11:study'), n40 = c('s11:40'), sensors = c('s11:sensors'), sweat = c('s11:sweat'), heartbeat = c('s11:heartbeat'), played = c('s11:played')
  const reacted = c('s12:reacted'), fake = c('s12:fake'), real = c('s12:real'), more = c('s12:more'), losses = c('s12:losses')
  const later = c('s13:later'), count = c('s13:count'), wins13 = c('s13:real')
  const sounds = c('s14:sounds'), stronger = c('s14:stronger')
  const another = c('s15:another'), n96 = c('s15:96'), twice = c('s15:twice'), sound15 = c('s15:sound'), without = c('s15:without')
  const winning = c('s16:winning'), thought = c('s16:thought'), often = c('s16:often'), did = c('s16:did')
  const preferred = c('s17:preferred'), excited = c('s17b:excited')
  const P1 = 1 - on(f, later - 2, 8), P2 = on(f, later - 2, 8) * (1 - on(f, sounds - 2, 8)), P3 = on(f, sounds - 2, 8)
  const B = (at: number, h: number) => h * on(f, at, 16)
  return (
    <g>
      <TallStage id="smb" f={f} />
      <Sky id="smb" top={V0} bottom={V1} />
      {/* # P1: sensors on a hand + heart; three body-reaction bars */}
      <g opacity={P1}>
        <g opacity={on(f, sensors, 6)} transform="translate(250 620)">
          <path d="M-60 80 V-40 Q-60 -70 -40 -70 Q-20 -70 -20 -40 V-90 Q-20 -120 0 -120 Q20 -120 20 -90 V-40 Q20 -70 40 -70 Q60 -70 60 -40 V80 Z" fill="#E0B090" />
          <rect x={-26} y={-110} width={52} height={20} rx={6} fill={CYAN} /><path d="M0 -110 Q60 -170 120 -130" stroke={CYAN} strokeWidth={4} fill="none" />
          <g opacity={on(f, sweat, 6)}>{[0, 1, 2].map((k) => <path key={k} d={`M${-40 + k * 40} ${-10 + (f / 2 + k * 10) % 40} q6 12 0 18 q-6 -6 0 -18`} fill={CYAN} />)}<text y={140} textAnchor="middle" fill={CYAN} style={{ font: '400 40px "Bebas Neue"' }}>SWEAT</text></g>
        </g>
        <g opacity={on(f, heartbeat, 6)} transform="translate(700 600)">
          <path d="M0 40 C-90 -20 -60 -100 0 -60 C60 -100 90 -20 0 40 Z" fill={PINK} transform={`scale(${1 + 0.08 * Math.abs(Math.sin(f / 4))})`} />
          <path d="M-140 120 H-60 L-40 80 L-20 160 L0 100 H140" stroke={PINK} strokeWidth={6} fill="none" />
          <text y={200} textAnchor="middle" fill={PINK} style={{ font: '400 40px "Bebas Neue"' }}>HEARTBEAT</text>
        </g>
        <g opacity={on(f, reacted, 6)}>
          <path d="M160 1180 H840" stroke={WHITE} strokeWidth={4} />
          {[[fake, 'FAKE WIN', YEL, 300, 250], [real, 'REAL WIN', GREEN, 320, 500], [losses, 'LOSS', '#7A6A9A', 90, 750]].map(([at, t, col, h, x], k) => (
            <g key={k} opacity={on(f, at as number, 6)}><rect x={(x as number) - 80} y={1180 - B(at as number, h as number)} width={160} height={B(at as number, h as number)} rx={8} fill={col as string} /><text x={x as number} y={1230} textAnchor="middle" fill={WHITE} style={{ font: '400 40px "Bebas Neue"' }}>{t as string}</text></g>
          ))}
        </g>
        <g opacity={on(f, n40, 6) * (1 - on(f, reacted, 6))}><Label x={CX} y={1000} text="40 NEW PLAYERS" size={64} font="Bebas Neue" color={WHITE} /></g>
      </g>
      {/* # P2: a memory card — the player writes the fake win down as a WIN */}
      <g opacity={P2}>
        <g transform={`translate(${CX + 110} 760)`}><rect x={-230} y={-220} width={460} height={440} rx={20} fill={WHITE} />
          <text y={-150} textAnchor="middle" fill={INK} style={{ font: '400 50px "Bebas Neue"' }}>MY SPINS</text>
          {[['SPIN 1', 'LOSS', RED], ['SPIN 2', 'WIN', GREEN], ['SPIN 3', 'WIN?', YEL]].map(([a, b, col], k) => <g key={k} opacity={on(f, count + k * 4, 4)}><text x={-180} y={-60 + k * 90} fill={INK} style={{ font: '400 50px "Bebas Neue"' }}>{a}</text><text x={180} y={-60 + k * 90} textAnchor="end" fill={col} style={{ font: '400 56px "Bebas Neue"' }}>{b}</text></g>)}
          <g opacity={on(f, wins13, 6)}><text y={200} textAnchor="middle" fill={RED} style={{ font: '400 36px "Bebas Neue"' }}>(SPIN 3 WAS REALLY A LOSS)</text></g></g>
        <Person f={f} who="buyer" beats={[[later, 'read', 'thinking'], [count, 'thumbsUp', 'smiling']]} x={140} y={1270} s={0.8} />
      </g>
      {/* # P3: two sessions — speaker on vs muted */}
      <g opacity={P3}>
        <g opacity={on(f, n96, 6)}>{Array.from({ length: 48 }, (_, k) => <circle key={k} cx={180 + (k % 16) * 42} cy={520 + Math.floor(k / 16) * 40} r={14} fill={k % 2 ? CYAN : PINK} />)}<Label x={CX} y={680} text="96 GAMBLERS" size={50} font="Bebas Neue" color={WHITE} /></g>
        {[[sound15, 300, true], [without, 700, false]].map(([at, x, onS], k) => (
          <g key={k} opacity={on(f, at as number, 6)} transform={`translate(${x} 870)`}>
            <rect x={-150} y={-100} width={300} height={200} rx={20} fill="#0B0320" stroke={onS ? YEL : '#6A4A9A'} strokeWidth={6} />
            <path d="M-50 -30 H-20 L20 -70 V70 L-20 30 H-50 Z" fill={onS ? YEL : '#6A4A9A'} />
            {onS ? [0, 1].map((j) => <path key={j} d={`M${40 + j * 24} -40 Q${70 + j * 24} 0 ${40 + j * 24} 40`} stroke={YEL} strokeWidth={6} fill="none" />) : <path d="M40 -40 L100 40 M100 -40 L40 40" stroke={RED} strokeWidth={8} />}
            <text y={150} textAnchor="middle" fill={WHITE} style={{ font: '400 44px "Bebas Neue"' }}>{onS ? 'WITH SOUND' : 'NO SOUND'}</text>
          </g>
        ))}
        <g opacity={on(f, thought, 6)} transform={`translate(300 1150) scale(${pop(f, thought)})`}><rect x={-170} y={-44} width={340} height={88} rx={44} fill={YEL} /><text y={18} textAnchor="middle" fill={INK} style={{ font: '400 46px "Bebas Neue"' }}>"I WON MORE!"</text></g>
        <g opacity={on(f, preferred, 6)} transform="translate(300 700)"><path d="M-20 0 l14 16 l30 -34" stroke={GREEN} strokeWidth={12} fill="none" strokeLinecap="round" /></g>
        <g opacity={on(f, excited, 6)}><Label x={700} y={1150} text="BODY: MORE EXCITED" size={44} font="Bebas Neue" color={PINK} /></g>
      </g>
      <Headline f={f} y={300} lines={[[fool, 'IT FOOLS YOUR BODY', PINK, 120], [study, 'ONE STUDY', WHITE, 140], [reacted, 'FAKE WIN ≈ REAL WIN', YEL, 116], [later, 'COUNTED AS WINS', GREEN, 130], [sounds, 'THE SOUNDS', YEL, 150], [winning, 'THEY THOUGHT THEY WON MORE', YEL, 86], [preferred, 'MOST PREFERRED SOUND', CYAN, 106]]} />
      <Vignette id="smb" w={W} h={H} />
    </g>
  )
}

// ============================================================ 4) NEAR MISS, PAYOFF, CTA (s18–s23, cta)
const SmNear: React.FC<PieceProps> = ({ f, c }) => {
  const twist = c('s18:twist'), almost = c('s18:almost'), works = c('s18:works')
  const symbols = c('s19:symbols'), line = c('s19:line'), third = c('s19:third'), misses = c('s19:misses'), nearly = c('s19:nearly')
  const brain = c('s20:brain'), scan = c('s20:scan'), lit = c('s20:lit'), reward = c('s20:reward'), wins = c('s20:wins')
  const bad = c('s21:bad'), want = c('s21:want'), keep = c('s21:keep')
  const s22 = c('s22'), slot22 = c('s22:slot'), near22 = c('s22:near'), nothing = c('s22:nothing'), random = c('s22:random'), close = c('s22:close')
  const lights = c('s23:lights'), never = c('s23:never'), won23 = c('s23:won'), losing = c('s23:losing'), winning = c('s23:winning')
  const cta = c('cta'), next = c('cta:next'), hotel = c('cta:hotel'), minibars = c('cta:minibars'), cost = c('cta:cost'), follow = c('cta:follow')
  const A = win(f, -6, cta), B = on(f, cta, 8)
  const P1 = 1 - on(f, brain - 2, 8), P2 = on(f, brain - 2, 8) * (1 - on(f, s22 - 2, 8)), P3 = on(f, s22 - 2, 8) * (1 - on(f, lights - 2, 8)), P4 = on(f, lights - 2, 8)
  const urge = on(f, want, 16)
  return (
    <g>
      <TallStage id="smn" f={f} />
      <g opacity={A}>
        <Sky id="smn" top={V0} bottom={V1} />
        {/* # P1: a near miss — 7, 7, and the third 7 stops just past the line */}
        <g opacity={P1}>
          <g transform={`translate(${CX} 760)`}>
            <rect x={-330} y={-170} width={660} height={340} rx={24} fill="#0B0320" stroke={CYAN} strokeWidth={6} />
            <path d="M-310 0 H310" stroke={PINK} strokeWidth={6} strokeDasharray="20 12" />
            {[0, 1].map((k) => <text key={k} x={-210 + k * 210} y={40} textAnchor="middle" fill={RED} opacity={on(f, symbols + k * 3, 4)} style={{ font: '400 180px "Bebas Neue"' }}>7</text>)}
            <g opacity={on(f, third, 4)}><text x={210} y={lerp(-160, 160, Math.min(1, on(f, third, 14)))} textAnchor="middle" fill={RED} style={{ font: '400 180px "Bebas Neue"' }}>7</text></g>
          </g>
          <g opacity={on(f, nearly, 6)}><Label x={CX} y={1010} text="SO CLOSE!" size={80} font="Bebas Neue" color={YEL} /></g>
          <Person f={f} who="buyer" beats={[[twist, 'think', 'thinking'], [misses, 'facepalm', 'worried'], [nearly, 'fistPump', 'smiling']]} x={140} y={1270} s={0.8} />
        </g>
        {/* # P2: the brain scan glows in the same reward spot as a real win; urge meter */}
        <g opacity={P2}>
          {[[0, 'REAL WIN', GREEN, scan], [1, 'NEAR MISS', YEL, lit]].map(([k, t, col, at]) => (
            <g key={k as number} opacity={on(f, at as number, 6)} transform={`translate(${(k as number) === 0 ? 290 : 710} 700)`}>
              <path d="M-120 20 Q-130 -110 0 -120 Q130 -110 120 20 Q110 110 0 100 Q-110 110 -120 20 Z" fill="#E7C6F2" stroke={WHITE} strokeWidth={5} />
              <path d="M0 -110 V100" stroke="#B48ACB" strokeWidth={4} />
              <circle cx={-20} cy={10} r={lerp(10, 34, on(f, reward, 10))} fill={col as string} opacity={0.6 + 0.3 * Math.sin(f / 4)} />
              <text y={170} textAnchor="middle" fill={WHITE} style={{ font: '400 46px "Bebas Neue"' }}>{t as string}</text>
            </g>
          ))}
          <g opacity={on(f, bad, 6)} transform="translate(500 1100)">
            <rect x={-300} y={-30} width={600} height={60} rx={30} fill="#0B0320" stroke={WHITE} strokeWidth={4} />
            <rect x={-300} y={-30} width={600 * lerp(0.3, 0.9, urge)} height={60} rx={30} fill={PINK} />
            <text y={90} textAnchor="middle" fill={PINK} style={{ font: '400 46px "Bebas Neue"' }}>{f >= want ? 'URGE TO KEEP PLAYING ↑' : 'FEELS BAD…'}</text>
          </g>
        </g>
        {/* # P3: but it's random — dice */}
        <g opacity={P3}>
          <g opacity={on(f, slot22, 4)} transform={`translate(${CX + 120} 760) scale(${pop(f, slot22)})`}><Prop id="dice" x={0} y={0} size={300} f={f} /></g>
          <g opacity={on(f, near22, 6) * (1 - on(f, random, 6))}><Label x={CX + 120} y={1010} text="A NEAR MISS = NOTHING" size={60} font="Bebas Neue" color={YEL} /></g>
          <g opacity={on(f, random, 6)}><Label x={CX + 120} y={1010} text="EVERY SPIN IS RANDOM" size={64} font="Bebas Neue" color={WHITE} /></g>
          <g opacity={on(f, close, 6)}><Label x={CX + 120} y={1090} text="YOU WEREN'T CLOSE" size={56} font="Bebas Neue" color={PINK} /></g>
          <Person f={f} who="investorF" beats={[[nothing, 'explain', 'smug'], [close, 'shrug', 'neutral']]} x={140} y={1270} s={0.8} />
        </g>
        {/* # P4: payoff — the WIN! banner, but the balance is red */}
        <g opacity={P4}>
          <Machine f={f} party={1} banner="WIN!" bal="−$0.60" balCol={RED} lines={1} />
          <g opacity={on(f, won23, 6) * (1 - on(f, losing, 6))}><Label x={CX + 110} y={1210} text="NOT A SIGN YOU WON" size={50} font="Bebas Neue" color={WHITE} /></g>
          <g opacity={on(f, losing, 6)}><Label x={CX + 110} y={1210} text="LOSING THAT FEELS LIKE WINNING" size={46} font="Bebas Neue" color={PINK} /></g>
          <Person f={f} who="buyer" beats={[[lights, 'think', 'thinking'], [losing, 'explain', 'smug']]} x={140} y={1270} s={0.8} />
        </g>
      </g>
      <g opacity={B}>
        {/* # CTA teaser: a hotel minibar with a tiny bottle and a giant price tag */}
        <Sky id="smn2" top="#1F2A44" bottom="#0B1020" />
        <g transform={`translate(${CX + 120} 860)`} opacity={on(f, minibars - 4, 6)}>
          <rect x={-200} y={-240} width={400} height={480} rx={20} fill="#2B2B2B" stroke="#C9A45C" strokeWidth={6} />
          <rect x={-180} y={-220} width={360} height={440} rx={12} fill="#FFF4DC" opacity={0.15} />
          {[[-110, '#4FA3E0'], [-20, '#E5484D'], [70, '#3CD68A']].map(([x, col], k) => <g key={k}><rect x={(x as number) - 20} y={-60} width={40} height={110} rx={10} fill={col as string} /><rect x={(x as number) - 10} y={-90} width={20} height={34} fill={col as string} /></g>)}
          <g opacity={on(f, cost, 6)} transform={`translate(110 -170) rotate(10) scale(${pop(f, cost)})`}><rect x={-80} y={-40} width={160} height={80} rx={10} fill="#C9A45C" /><text y={20} textAnchor="middle" fill="#1F2A44" style={{ font: '400 56px "Bebas Neue"' }}>$$$</text></g>
        </g>
        <Person f={f} who="investorF" beats={[[cta, 'idle', 'thinking'], [cost, 'shock', 'shocked'], [follow, 'waveA', 'smiling', 'waveB', 14]]} x={160} y={1270} s={0.8} />
      </g>
      <Headline f={f} y={300} lines={[[twist, 'THE TWIST', YEL, 150], [almost, 'EVEN ALMOST WINNING', PINK, 110], [brain, 'A BRAIN SCAN', WHITE, 140], [lit, 'SAME REWARD SPOT', YEL, 120], [bad, 'FEELS BAD…', WHITE, 140], [want, '…BUT YOU KEEP PLAYING', PINK, 104], [nothing, 'A NEAR MISS MEANS NOTHING', WHITE, 88], [lights, 'THE LIGHTS & MUSIC', YEL, 120], [never, 'NEVER MEANT YOU WON', PINK, 110], [next, 'NEXT VIDEO', WHITE, 120], [hotel, 'HOTEL MINIBAR PRICES', '#C9A45C', 104]]} />
      <Vignette id="smn" w={W} h={H} />
    </g>
  )
}

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
export const SLOTLDW = [
  makePiece('sm-hook', 'Short hook (r100/r110): a neon violet arcade; a giant slot machine erupts — chasing bulbs, a flashing yellow WIN! banner, coins popping out (IT FLASHES, YOU WON!); then on "lose" its BALANCE counter ticks down from $100.00 in red with a down arrow while the banner keeps flashing (…WHEN YOU LOSE?, A FAKE WIN = REAL WIN?)', {
    canvas: 'tall', mood: 'dark', Component: SmHook,
    beats: [...beat('s1', ['', 'flashes', 'music', 'feel', 'won']), ...beat('s2', ['', 'celebrate', 'lose']), ...beat('s3', ['', 'brain', 'fake', 'real']), ...beat('s4', ['', 'secret'])],
    sfx: [['s1:flashes', 'chime', 0.4], ['s1:music', 'cash', 0.35], ['s2:lose', 'thud', 0.45], ['s4:secret', 'chime', 0.35]] }),
  makePiece('sm-ldw', 'Short: the giant machine draws five coloured paylines (LOTS OF LINES); a side card BET $1.00, the reels land ★ ★ ♦ and WON $0.40 (IT PAYS 40¢); the machine throws a party (PARTY TIME!) but the card adds up −$0.60 in red and the balance turns red (YOU LOST 60¢, MONEY DOWN · SCREEN: WIN); the WIN! banner flips to a red LOSS (A LOSS DISGUISED AS A WIN)', {
    canvas: 'tall', mood: 'dark', Component: SmLdw,
    beats: [...beat('s5', ['', 'modern', 'lots', 'lines', 'time']), ...beat('s6', ['', 'bet', '1', 'spin', 'small', 'hits', 'pays', '40']), ...beat('s7', ['', 'flashes', 'happy', 'sound', 'counts', 'coins']), ...beat('s8', ['', 'put', 'got', 'lost', '60']), ...beat('s8b', ['', 'money', 'down', 'screen', 'won']), ...beat('s9', ['', 'name', 'loss', 'disguised', 'win'])],
    sfx: [['s5:lines', 'swish', 0.3], ['s6:hits', 'ding', 0.35], ['s7:flashes', 'chime', 0.4], ['s7:counts', 'cash', 0.35], ['s8:lost', 'thud', 0.45], ['s9:disguised', 'impact', 0.4]] }),
  makePiece('sm-body', 'Short: a hand with a sweat sensor (SWEAT) and a beating heart with a pulse line (HEARTBEAT), 40 NEW PLAYERS; body-reaction bars: FAKE WIN almost as tall as REAL WIN, LOSS small (FAKE WIN ≈ REAL WIN); a MY SPINS card where a loss is written down as WIN? (COUNTED AS WINS); 96 GAMBLERS — WITH SOUND speaker vs NO SOUND muted, "I WON MORE!" bubble, a tick for sound (MOST PREFERRED SOUND, BODY: MORE EXCITED)', {
    canvas: 'tall', mood: 'dark', Component: SmBody,
    beats: [...beat('s10', ['', 'fool', 'eyes', 'body']), ...beat('s11', ['', 'study', '40', 'sensors', 'sweat', 'heartbeat', 'played']), ...beat('s12', ['', 'reacted', 'fake', 'real', 'more', 'losses']), ...beat('s13', ['', 'later', 'count', 'real']), ...beat('s14', ['', 'sounds', 'stronger']), ...beat('s15', ['', 'another', '96', 'twice', 'sound', 'without']), ...beat('s16', ['', 'winning', 'thought', 'often', 'did']), ...beat('s17', ['', 'preferred']), ...beat('s17b', ['', 'excited'])],
    sfx: [['s11:sensors', 'pop', 0.3], ['s11:heartbeat', 'tick', 0.3], ['s12:fake', 'ding', 0.35], ['s13:count', 'pop', 0.3], ['s15:sound', 'chime', 0.35], ['s16:thought', 'pop', 0.35]] }),
  makePiece('sm-near', 'Short twist + payoff + CTA: a near miss — 7, 7, and the third 7 slides just past the payline (SO CLOSE!); two brain scans glow in the same reward spot for REAL WIN and NEAR MISS, an urge meter rises (FEELS BAD… BUT YOU KEEP PLAYING); big dice (EVERY SPIN IS RANDOM, YOU WEREN\'T CLOSE); the machine flashes WIN! over a red −$0.60 balance (LOSING THAT FEELS LIKE WINNING); teaser — a hotel minibar with tiny bottles and a $$$ tag', {
    canvas: 'tall', mood: 'dark', Component: SmNear,
    beats: [...beat('s18', ['', 'twist', 'almost', 'works']), ...beat('s19', ['', 'symbols', 'line', 'third', 'misses', 'nearly']), ...beat('s20', ['', 'brain', 'scan', 'lit', 'reward', 'wins']), ...beat('s21', ['', 'bad', 'want', 'keep']), ...beat('s22', ['', 'slot', 'near', 'nothing', 'random', 'close']), ...beat('s23', ['', 'lights', 'never', 'won', 'losing', 'winning']), ...beat('cta', ['', 'next', 'hotel', 'minibars', 'cost', 'follow'])],
    sfx: [['s18:twist', 'chime', 0.4], ['s19:misses', 'thud', 0.4], ['s20:lit', 'ding', 0.35], ['s21:want', 'riser', 0.3], ['s22:random', 'pop', 0.3], ['cta:cost', 'cash', 0.4]] }),
]
