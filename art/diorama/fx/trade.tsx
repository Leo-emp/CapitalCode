// ---------------------------------------------------------------- s52–s71: force one — trade
// A) s52–s60 a sunny harbour: a Japanese car factory on the quay, a car ship sails right toward a US buyer who
//            pays with a bag of $; the bag sails back; step one the factory's banker carries it to an exchange
//            booth; step two $ goes in, ¥ comes out; step three a "BUYERS OF ¥" counter ticks up; more ships
//            fill the sea (millions of cars, cameras, machines); you at the Tokyo booth count as one more buyer.
// B) s61–s67 flip it: a family in Japan with a suitcase and a plane to Hawaii swaps ¥ for $ (a seller);
//            then the tug of war — a big rope with a yen flag in the middle: buyers of Japan's things pull
//            left, Japanese buyers of foreign things pull right; the flag drifts left when the world wants more.
// C) s68–s71 the 9.6 trillion a day as a big round dish: a thin slice for trade (cars + holidays), the rest is
//            banks and investors; an interest-rate coin rolls out toward the next chapter.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { EXTRA } from './extra'
import { Headline, Person } from '../aimoney/common'
import { Booth, Coin, Factory, FLOOR, Harbour, MapWall, Note, Ship, Tag, X, XDefs, XGrain, Mark, cues, fadeIn, scene, FONT } from './kit'

const K = {
  factory52: 's52:factory', japan52: 's52:japan',
  sells53: 's53:sells', car53: 's53:car', states53: 's53:states', pays53: 's53:pays', dollars53: 's53:dollars',
  workers54: 's54:workers', rent54: 's54:rent', suppliers54: 's54:suppliers', yen54: 's54:yen',
  one55: 's55:one', bank55: 's55:bank', market55: 's55:market',
  two56: 's56:two', sells56: 's56:sells', yen56: 's56:yen',
  three57: 's57:three', buyer57: 's57:buyer',
  multiply58: 's58:multiply', millions58: 's58:millions', cameras58: 's58:cameras', machines58: 's58:machines', stream58: 's58:stream',
  buyers59: 's59:buyers', higher59: 's59:higher',
  tourists60: 's60:tourists', swap60: 's60:swap', counter60: 's60:counter', buyer60: 's60:buyer',
  flip61: 's61:flip',
  family62: 's62:family', america62: 's62:america', hawaii62: 's62:hawaii', dollars62: 's62:dollars',
  sell63: 's63:sell', seller63: 's63:seller',
  tug64: 's64:tug', war64: 's64:war',
  side65: 's65:side', things65: "s65:country's",
  other66: 's66:other', abroad66: 's66:abroad',
  world67: 's67:world', rise67: 's67:rise',
  catch68: 's68:catch', biggest68: 's68:biggest',
  nine69: 's69:nine', banks69: 's69:banks', investors69: 's69:investors', cars69: 's69:cars',
  reasons70: 's70:reasons', interest70: 's70:interest',
  two71: 's71:two',
}
// # a small airplane
const Plane: React.FC<{ x: number; y: number; s?: number; o?: number; r?: number }> = ({ x, y, s = 1, o = 1, r = -8 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M-160 0 L150 -14 L190 0 L150 14 Z" fill="#fff" stroke={X.inkL} strokeWidth={3} /><path d="M-10 -6 L-80 -100 L-40 -100 L60 -6 Z" fill="#fff" stroke={X.inkL} strokeWidth={3} /><path d="M-10 6 L-80 90 L-40 90 L60 6 Z" fill="#E9EEF2" stroke={X.inkL} strokeWidth={3} /><path d="M-150 -2 L-190 -56 L-160 -56 L-120 -2 Z" fill={X.red} /></g>
)
// # a suitcase
const Case: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-70} y={-140} width={140} height={140} rx={16} fill={X.mustard} stroke={X.mustardD} strokeWidth={5} /><rect x={-30} y={-170} width={60} height={34} rx={10} fill="none" stroke={X.mustardD} strokeWidth={8} /><rect x={-70} y={-80} width={140} height={14} fill={X.mustardD} /></g>
// # a money bag
const Bag: React.FC<{ x: number; y: number; s?: number; o?: number; sym?: string; color?: string }> = ({ x, y, s = 1, o = 1, sym = '$', color = X.jade }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-70 0 Q-100 -90 -40 -130 L40 -130 Q100 -90 70 0 Z" fill={color} /><path d="M-40 -130 L-60 -170 L60 -170 L40 -130 Z" fill={color} /><rect x={-46} y={-142} width={92} height={14} rx={6} fill={X.mustard} /><text y={-40} textAnchor="middle" fill="#fff" style={{ font: `400 80px ${FONT.big}` }}>{sym}</text></g>
)

const Trade: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const A1 = t.one55 - 6, A2 = t.tourists60 - 6, AB = t.flip61 - 4, BB = t.tug64 - 6, BC = t.catch68 - 4
  const A = scene(f, -20, A1), A2s = scene(f, A1, A2), A3 = scene(f, A2, AB), Bs = scene(f, AB, BB), B2 = scene(f, BB, BC), Cs = fadeIn(f, BC)
  const sail = easeInOut(span(f, t.car53, t.states53 + 10)), backSail = easeInOut(span(f, t.dollars53, t.yen54 + 4))
  const carry = easeInOut(span(f, t.bank55, t.market55 + 8)), swap = easeInOut(span(f, t.sells56, t.yen56 + 6))
  const buyers = Math.round(lerp(1, 1, 0) + lerp(0, 1, span(f, t.buyer57, t.buyer57 + 4)) + lerp(0, 40, span(f, t.multiply58, t.stream58 + 10)))
  const fly = easeInOut(span(f, t.hawaii62 - 4, t.dollars62 + 20))
  const pull = lerp(0, -170, easeInOut(span(f, t.world67, t.rise67 + 10))) + Math.sin(f / 7) * 8
  const slice = easeInOut(span(f, t.banks69 - 4, t.investors69 + 8))
  return (
    <g>
      <XDefs />
      {/* ---------------- A) a car sails to America, dollars sail back ---------------- */}
      {A > 0 && <g opacity={A}>
        <Harbour />
        <Factory x={330} y={FLOOR - 10} s={0.8} smoke={f / 60} o={on(f, t.factory52 - 4, 8)} />
        <Ship x={lerp(780, 1350, sail) - lerp(0, 570, backSail)} y={760} s={0.55} cars={sail < 0.99 || backSail > 0 ? Math.round(6 * (1 - backSail)) : 0} o={on(f, t.sells53 - 4, 8)} />
        <Bag x={lerp(1350, 780, backSail)} y={backSail > 0.01 ? 660 : 940} s={0.6} o={on(f, t.pays53, 6) * (backSail > 0.99 ? 0 : 1)} />
        <g opacity={on(f, t.states53 - 4, 8)}><Person f={f} who="buyer" beats={[[0, 'idle', 'smiling'], [t.pays53, 'offer', 'smiling']]} x={1720} y={1060} s={0.66} /><Tag x={1720} y={560} text="BUYER IN THE US" size={36} bg={X.sea} /></g>
        <g opacity={on(f, t.workers54 - 2, 8)}>
          {[['WORKERS', t.workers54], ['RENT', t.rent54], ['SUPPLIERS', t.suppliers54]].map(([w, at], k) => <Tag key={k} x={330} y={330 + k * 70} text={`${w} · ¥`} size={38} bg={X.red} o={on(f, (at as number) - 2, 6)} />)}
        </g>
      </g>}
      {/* ---------- A2) steps one to three: dollars in, yen out, one more buyer of yen ---------- */}
      {A2s > 0 && <g opacity={A2s}>
        <Harbour />
        <Booth x={1250} y={FLOOR - 10} s={0.85} sign="CURRENCY MARKET" />
        <Person f={f} who="investorF" beats={[[0, 'carry', 'neutral', 'walkB', 10], [t.market55 + 8, 'offer', 'neutral'], [t.yen56, 'celebrate', 'smiling']]} x={lerp(300, 820, carry)} y={1060} s={0.72} />
        <Bag x={lerp(380, 960, carry)} y={760} s={0.5} o={1 - swap} />
        <Bag x={lerp(1060, 1010, swap)} y={720} s={0.5} sym="¥" color={X.red} o={swap} />
        <g opacity={on(f, t.three57 - 4, 8)}>
          <rect x={1560} y={300} width={300} height={170} rx={16} fill={X.navy} />
          <text x={1710} y={350} textAnchor="middle" fill={X.mustardL} style={{ font: `400 34px ${FONT.big}`, letterSpacing: 4 }}>BUYERS OF ¥</text>
          <text x={1710} y={440} textAnchor="middle" fill="#fff" style={{ font: `400 84px ${FONT.big}` }}>{buyers > 40 ? 'MILLIONS' : `+${buyers}`}</text>
        </g>
        {Array.from({ length: 4 }, (_, k) => <Ship key={k} x={420 + k * 330 + ((f * 1.4) % 300)} y={620 - (k % 2) * 20} s={0.24} cars={6} o={on(f, t.millions58 + k * 5, 8)} />)}
        <Tag x={960} y={950} text="MORE BUYERS → HIGHER PRICE" size={44} bg={X.jadeD} o={on(f, t.higher59 - 2, 8)} />
      </g>}
      {/* ---------- A3) you at the counter: one more buyer ---------- */}
      {A3 > 0 && <g opacity={A3}>
        <MapWall />
        <Booth x={1180} y={FLOOR} s={0.9} rows={[['$100', '¥15,823']]} />
        <Person f={f} who="hero" beats={[[0, 'offer', 'smiling'], [t.buyer60, 'thumbsUp', 'smiling']]} x={540} y={1060} s={0.82} />
        <Note x={lerp(760, 1080, easeInOut(span(f, t.swap60, t.counter60 + 6)))} y={660} s={0.5} color={X.jade} value="100" sym="$" o={1 - on(f, t.counter60 + 8, 6)} />
        <Tag x={540} y={300} text="+1 BUYER OF ¥" size={56} bg={X.red} o={on(f, t.buyer60, 8)} />
      </g>}

      {/* ---------------- B) flip it: a family flies to Hawaii ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <MapWall />
        <Booth x={1200} y={FLOOR} s={0.82} rows={[['¥', '→ $']]} />
        <g opacity={on(f, t.family62 - 4, 8)}>
          <Person f={f} who="worker" beats={[[0, 'idle', 'smiling'], [t.dollars62, 'offer', 'smiling']]} x={360} y={1060} s={0.7} />
          <Person f={f} who="investorF" beats={[[0, 'idle', 'smiling'], [t.hawaii62, 'pointUp', 'smiling']]} x={560} y={1060} s={0.64} />
          <Case x={730} y={FLOOR + 30} s={0.8} />
        </g>
        <Plane x={lerp(500, 1700, fly)} y={lerp(420, 280, fly)} s={0.7} o={on(f, t.hawaii62 - 4, 8)} />
        <Tag x={1600} y={420} text="TO HAWAII" size={40} bg={X.sea} o={on(f, t.hawaii62, 8) * (1 - on(f, t.sell63, 8))} />
        <Tag x={1200} y={330} text="SELLER OF ¥" size={56} bg={X.red} o={on(f, t.seller63 - 2, 8)} />
      </g>}
      {/* ---------- B2) the tug of war ---------- */}
      {B2 > 0 && <g opacity={B2}>
        <MapWall />
        <g transform={`translate(${pull} 0)`}>
          <path d={`M200 868 Q960 ${878 + Math.sin(f / 5) * 5} 1720 868`} stroke={X.brownL} strokeWidth={22} fill="none" strokeLinecap="round" />
          <path d="M960 874 L960 700" stroke={X.ink} strokeWidth={6} /><path d="M960 700 L1070 730 L960 760 Z" fill={X.red} /><circle cx={998} cy={730} r={14} fill="#fff" />
          <Tag x={960} y={640} text="¥" size={60} bg={X.red} />
        </g>
        <g opacity={on(f, t.side65 - 2, 8)}>{[0, 1, 2].map((k) => <Person key={k} f={f} who={['buyer', 'investor', 'investorF'][k]} beats={[[0, 'pull', 'angry']]} x={260 + k * 150 + pull} y={1060} s={0.58} flip />)}
          <Tag x={420} y={420} text="WANT JAPAN'S THINGS" size={40} bg={X.jadeD} /></g>
        <g opacity={on(f, t.other66 - 2, 8)}>{[0, 1, 2].map((k) => <Person key={k} f={f} who={['worker', 'owner', 'hero'][k]} beats={[[0, 'pull', 'angry']]} x={1660 - k * 150 + pull} y={1060} s={0.58} />)}
          <Tag x={1500} y={420} text="WANT THINGS FROM ABROAD" size={40} bg={X.red} /></g>
        <Tag x={960} y={330} text="WORLD WANTS MORE → ¥ RISES" size={44} bg={X.ink} o={on(f, t.world67, 8)} />
      </g>}

      {/* ---------------- C) most of the 9.6 trillion is banks and investors ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <MapWall />
        <g transform="translate(820 600)">
          <circle r={300} fill={X.paperD} stroke={X.paperDD} strokeWidth={6} />
          <circle r={300} fill={X.jade} opacity={slice} />
          <path d={`M0 0 L0 -300 A300 300 0 0 1 ${300 * Math.sin(0.5)} ${-300 * Math.cos(0.5)} Z`} fill={X.mustard} opacity={on(f, t.cars69 - 2, 8)} />
          <circle r={140} fill={X.paperL} />
          <text y={-10} textAnchor="middle" fill={X.ink} style={{ font: `400 76px ${FONT.big}` }}>$9.6T</text><text y={50} textAnchor="middle" fill={X.inkSoft} style={{ font: `400 40px ${FONT.big}` }}>A DAY</text>
        </g>
        <Tag x={1420} y={460} text="BANKS & INVESTORS" size={50} bg={X.jadeD} o={on(f, t.banks69, 8)} />
        <Tag x={1420} y={560} text="CARS & HOLIDAYS: A SMALL PART" size={40} bg={X.inkSoft} o={on(f, t.cars69, 8)} />
        <Tag x={820} y={990} text="ILLUSTRATION, NOT TO SCALE" size={28} bg={X.inkL} o={on(f, t.banks69, 8)} />
        <Coin x={lerp(1200, 1600, easeInOut(span(f, t.interest70 - 4, t.two71 + 10)))} y={780} r={80} label="%" o={on(f, t.interest70 - 4, 8)} />
      </g>}

      <Headline f={f} lines={[[t.factory52, 'A CAR FROM JAPAN', X.ink, 108], [t.one55, 'DOLLARS IN, YEN OUT', X.ink, 106], [t.tourists60, 'YOU BUY YEN TOO', X.ink, 108], [t.flip61, 'NOW FLIP IT', X.ink, 112], [t.tug64, 'A TUG OF WAR', X.ink, 112], [t.catch68, 'THE BIGGEST PLAYERS', X.ink, 106]]} />
      <Mark f={f} at={(EXTRA['fx-trade'] ?? []).map(c)} />
      <XGrain />
    </g>
  )
}

export const FX_TRADE = makePiece('fx-trade', "Force one, trade: a sunny harbour with a Japanese car factory; a car ship sails to a buyer in the US who pays with a bag of dollars that sails back; the factory's banker carries it to a currency booth, dollars in, yen out, a BUYERS OF ¥ board climbs to millions as more ships cross; you at the Tokyo booth are one more buyer; flipped: a Japanese family with a suitcase swaps yen for dollars and a plane flies to Hawaii; a tug of war over a yen flag between people who want Japan's things and Japanese who want things from abroad; a big $9.6T-a-day dish that is mostly banks and investors, a % coin rolling on", {
  mood: 'light', Component: Trade, beats: [...Object.values(K), ...(EXTRA['fx-trade'] ?? [])],
  sfx: [['s53:dollars', 'coin', 0.08], ['s56:yen', 'cash', 0.08], ['s57:buyer', 'ding', 0.08], ['s63:seller', 'ding', 0.08], ['s67:rise', 'swish', 0.08]] })
