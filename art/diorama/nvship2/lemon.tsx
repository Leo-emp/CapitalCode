// ============================================================ 4) WHY IT FELL — two lemonade stands on the harbour boardwalk (s15–s20)
// s15 "So why did the stock fall at all?"   s16 "Picture two lemonade stands that each make one hundred dollars a year."
// s17 "One has a proven owner. The other's owner just quit."
// s18 "Same lemonade, same profit, but you'd pay less for the second one, because you're less sure what comes next."
// s19 "Wall Street has a name for that: a leadership discount."
// s20 "That's what hit Nvidia. Not fewer sales, but less certainty about who steers the company next."
// A) Dusk on the boardwalk under string lights: two yellow-striped stands, each with a $100/YR coin jar. The left owner
//    gives a thumbs-up under a gold star; the right owner unties the apron, waves and walks off. A buyer in the middle
//    offers a big money bag to the left stand and a small one to the right, where fog creeps in; a red DISCOUNT stamp lands.
// B) The ship again: the crates still glow full (sales unchanged), but fog wraps the empty bridge — a ? at the wheel window.
import React from 'react'
import { easeInOut, lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Coin, Headline, Person, hand, win, type Beat } from '../shorts/hooks1117'
import { Prop } from '../shorts/tall'
import { BRASS, BRASSD, CREAM, Fog, FrontSea, INK, NightSea, NVL, RED, Ship, TXT, WARM, WOOD, WOODD } from './kit'

const LEMON = '#FFD84A', LEMOND = '#C9A21A'
// # a lemonade stand: striped awning, counter, pitcher, coin jar with a $100/YR tag
const Stand: React.FC<{ x: number; y: number; f: number; jar: number; o?: number }> = ({ x, y, f, jar, o = 1 }) => (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    {/* # posts + awning */}
    <rect x={-150} y={-520} width={16} height={520} fill={WOOD} stroke={INK} strokeWidth={4} /><rect x={134} y={-520} width={16} height={520} fill={WOOD} stroke={INK} strokeWidth={4} />
    <path d="M-175 -520 L175 -520 L160 -450 L-160 -450 Z" fill={CREAM} stroke={INK} strokeWidth={5} />
    {Array.from({ length: 7 }, (_, k) => <path key={k} d={`M${-175 + k * 50} -520 L${-150 + k * 50} -520 L${-138 + k * 46} -450 L${-160 + k * 46} -450 Z`} fill={LEMON} />)}
    {Array.from({ length: 7 }, (_, k) => <path key={k} d={`M${-160 + k * 46} -450 q23 ${24 + Math.sin(0 / 10 + k) * 2} 46 0`} fill={k % 2 ? LEMON : CREAM} stroke={INK} strokeWidth={3} />)}
    {/* # the counter */}
    <rect x={-170} y={-200} width={340} height={200} rx={8} fill="#FFF0C2" stroke={INK} strokeWidth={6} />
    <rect x={-180} y={-214} width={360} height={24} rx={6} fill={WOOD} stroke={INK} strokeWidth={5} />
    <circle cx={0} cy={-100} r={48} fill={LEMON} stroke={INK} strokeWidth={5} /><path d="M0 -148 V-52 M-48 -100 H48 M-34 -134 L34 -66 M34 -134 L-34 -66" stroke={LEMOND} strokeWidth={3} />
    {/* # pitcher on the counter */}
    <path d="M-130 -214 L-128 -300 L-70 -300 L-66 -214 Z" fill={LEMON} fillOpacity={0.8} stroke={INK} strokeWidth={4} /><path d="M-70 -290 q30 10 0 50" stroke={INK} strokeWidth={5} fill="none" />
    {/* # coin jar with yearly profit */}
    <g transform="translate(96 -214)" opacity={jar}>
      <path d="M-34 0 L-38 -90 L38 -90 L34 0 Z" fill="#DDEFF5" fillOpacity={0.7} stroke={INK} strokeWidth={4} />
      {[0, 1, 2, 3].map((k) => <ellipse key={k} cx={0} cy={-10 - k * 14} rx={24} ry={7} fill={BRASS} stroke={BRASSD} strokeWidth={2} />)}
    </g>
    <g opacity={jar} transform={`translate(96 -400) scale(${0.6 + 0.4 * jar})`}><rect x={-62} y={-26} width={124} height={44} rx={8} fill={INK} /><text y={10} textAnchor="middle" fill={WARM} style={TXT(36, 2)}>$100/YR</text></g>
  </g>
)
// # a money bag (size = how much the buyer offers)
const Bag: React.FC<{ x: number; y: number; s: number; o: number }> = ({ x, y, s, o }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-60 0 Q-80 -70 -30 -100 L30 -100 Q80 -70 60 0 Q60 40 0 40 Q-60 40 -60 0 Z" fill="#C9A15A" stroke={INK} strokeWidth={6} />
    <path d="M-30 -100 L-40 -130 L40 -130 L30 -100" fill="#B88F4A" stroke={INK} strokeWidth={5} />
    <text y={-14} textAnchor="middle" fill={INK} style={TXT(70)}>$</text>
  </g>
)

const NvLemon: React.FC<PieceProps> = ({ f, c, from }) => {
  const why = c('s16:why'), fall = c('s16:fall')
  const two = c('s17:two'), lemonade = c('s17:lemonade'), hundred = c('s17:hundred'), year = c('s17:year')
  const proven = c('s18:proven'), quit = c('s18:quit')
  const same = c('s19:same'), profit = c('s19:profit'), pay = c('s19:pay'), second = c('s19:second'), less = c('s19:less'), sure = c('s19:sure')
  const name = c('s20:name'), leadership = c('s20:leadership'), discount = c('s20:discount')
  const s20 = c('s21'), hit = c('s21:hit'), fewer = c('s21:fewer'), sales = c('s21:sales'), certainty = c('s21:certainty'), steers = c('s21:steers'), investigators = c('s21:investigators')
  const A = win(f, from - 10, s20 - 2, 8), B = on(f, s20 - 10, 8)
  const stands = on(f, two - 6, 12)
  // # owner B leaves on "quit"
  const goB = easeInOut(span(f, quit + 4, quit + 40)), bx = lerp(720, 1260, goB)
  const ownA: Beat[] = [[from - 10, 'idle', 'smiling'], [proven, 'thumbsUp', 'smiling'], [same, 'present', 'smiling']]
  const ownB: Beat[] = [[from - 10, 'idle', 'neutral'], [quit - 6, 'waveA', 'smiling', 'waveB', 10], [quit + 4, 'walkA', 'smiling', 'walkB', 10]]
  // # the buyer between the stands
  const buyer: Beat[] = [[same - 10, 'walkA', 'neutral', 'walkB', 10], [same, 'idle', 'thinking'], [pay, 'offer', 'smiling'], [second, 'shrug', 'thinking'], [sure, 'think', 'worried']]
  const byO = on(f, same - 10, 10), byX = lerp(380, 500, on(f, same - 10, 26))
  const bagA = on(f, pay, 10), bagB = on(f, second, 10) * (1 - 0.35 * on(f, discount, 10))
  const fogB = on(f, sure - 6, 30)
  const stamp = on(f, discount - 2, 6)
  return (
    <g>
      {A > 0.001 && <g opacity={A}>
        <NightSea id="nvl" f={f} hz={760} moonX={840} moonY={480} />
        {/* # string lights over the boardwalk */}
        <path d="M60 520 Q300 600 540 540 Q760 600 960 520" stroke={INK} strokeWidth={3} fill="none" />
        {Array.from({ length: 13 }, (_, k) => { const t = k / 12, x = lerp(60, 960, t), y = 520 + Math.sin(t * Math.PI * 2) * -28 + 40 * Math.sin(t * Math.PI); return <circle key={k} cx={x} cy={y + 8} r={9} fill={WARM} opacity={0.6 + 0.4 * Math.sin(0 / 7 + k)} /> })}
        <FrontSea id="nvl" f={f} y={800} />
        {/* # the boardwalk */}
        <rect x={0} y={880} width={1080} height={1040} fill={WOODD} />
        {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M0 ${900 + k * 44} H1080`} stroke="#3A2210" strokeWidth={4} />)}
        <rect x={0} y={880} width={1080} height={20} fill={WOOD} stroke={INK} strokeWidth={4} />
        {/* # the ? floats first */}
        <g opacity={win(f, why - 4, two + 4, 6)} transform={`translate(500 ${lerp(720, 680, on(f, why, 10))}) scale(${pop(f, why - 4)})`}><Prop id="question" x={0} y={0} size={150} f={f} /></g>
        {/* # owners stand BEHIND their counters */}
        <g opacity={stands}><Person f={f} who="owner" beats={ownA} x={250} y={1135} s={0.6} /></g>
        <g opacity={stands * (1 - on(f, quit + 36, 10))}><Person f={f} who="guest2" beats={ownB} x={bx} y={1135} s={0.6} flip={goB > 0.02} /></g>
        <g opacity={stands} transform={`translate(0 ${lerp(40, 0, stands)})`}>
          <Stand x={250} y={1200} f={f} jar={on(f, hundred - 4, 10)} />
          <Stand x={750} y={1200} f={f} jar={on(f, hundred - 4, 10)} />
        </g>
        {/* # a gold star for the proven owner; the right stand's apron left hanging */}
        <g opacity={on(f, proven, 8)} transform={`translate(250 600) scale(${pop(f, proven)})`}><path d="M0 -50 L14 -16 L50 -14 L22 8 L32 44 L0 24 L-32 44 L-22 8 L-50 -14 L-14 -16 Z" fill={BRASS} stroke={INK} strokeWidth={5} /></g>
        <g opacity={on(f, quit + 10, 10)}><path d="M860 990 L880 980 L900 1060 L860 1070 Z" fill="#E9E2D0" stroke={INK} strokeWidth={4} /></g>
        {/* # fog creeps over the right stand */}
        {fogB > 0.001 && <g opacity={fogB}>{[0, 1, 2, 3].map((k) => <ellipse key={k} cx={750 + Math.sin(0 / 20 + k * 1.7) * 60 + (k - 1.5) * 70} cy={860 + k * 70} rx={150} ry={46} fill="#CFDCE8" opacity={0.42} />)}</g>}
        {/* # the buyer in the middle, offering a big bag left and a small bag right */}
        <g opacity={byO}><Person f={f} who="buyer" beats={buyer} x={byX} y={1250} s={0.55} /></g>
        <Bag x={250} y={lerp(1000, 640, bagA)} s={0.7 * bagA + 0.001} o={bagA} />
        <Bag x={750} y={lerp(1000, 650, on(f, second, 10))} s={0.38 * bagB + 0.001} o={on(f, second, 10)} />
        {/* # the DISCOUNT stamp slams onto the right stand */}
        <g opacity={stamp} transform={`translate(750 1100) rotate(-10) scale(${lerp(1.6, 1, stamp)})`}>
          <rect x={-180} y={-56} width={360} height={112} rx={14} fill="none" stroke={RED} strokeWidth={12} />
          <text y={28} textAnchor="middle" fill={RED} style={TXT(84, 4)}>DISCOUNT</text>
        </g>
      </g>}
      {B > 0.001 && <g opacity={B}>
        <NightSea id="nvl2" f={f} hz={860} />
        <Ship x={500} y={1030} s={0.9} f={f} lights={0.5} />
        {/* # sales unchanged: every crate glows */}
        <g opacity={on(f, sales, 8)}>{Array.from({ length: 5 }, (_, k) => <circle key={k} cx={450 + k * 83} cy={1030 - 150 - Math.sin(0 / 17) * 6} r={40} fill={NVL} opacity={0.25 + 0.15 * Math.sin(0 / 5 + k)} />)}</g>
        <FrontSea id="nvl2" f={f} y={1100} />
        {/* # fog wraps the bridge house; a ? where the captain should be */}
        <Fog f={f} y={800} o={on(f, certainty - 4, 20)} w={0.4} />
        <g opacity={on(f, steers - 2, 8)} transform={`translate(${500 - 240} ${720}) scale(${pop(f, steers - 2)})`}><Prop id="question" x={0} y={0} size={130} f={f} /></g>
        {/* # "and what the investigators find": a brass magnifier glides in over the hull */}
        <g opacity={on(f, investigators - 4, 8)} transform={`translate(${lerp(980, 760, easeInOut(span(f, investigators - 4, investigators + 20)))} 900) scale(${pop(f, investigators - 4)})`}><Prop id="magnifier" x={0} y={0} size={190} f={f} /></g>
      </g>}
      <Headline f={f} y={300} lines={[[from, 'SO WHY DID IT FALL?', CREAM, 110], [two, 'TWO LEMONADE STANDS', WARM, 104], [proven, 'PROVEN OWNER', CREAM, 110], [quit, '…OWNER QUIT', RED, 116],
        [same, 'SAME PROFIT', CREAM, 116], [second, 'YOU PAY LESS', RED, 116], [name, 'A LEADERSHIP DISCOUNT', WARM, 100], [s20, 'NOT FEWER SALES…', NVL, 104], [certainty, '…LESS CERTAINTY', RED, 110], [investigators, '…AND THE INVESTIGATION', WARM, 96]]} />
      {void fall}{void lemonade}{void year}{void profit}{void less}{void leadership}{void hit}{void fewer}{void Coin}{void hand}{void BRASSD}
    </g>
  )
}

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
export const NV_LEMON = makePiece('nv2-lemon', 'Short: a harbour boardwalk at dusk under string lights; a big ? then two yellow-striped lemonade stands rise, each with a coin jar tagged $100/YR; the left owner gives a thumbs-up under a gold star (PROVEN OWNER) while the right owner waves and walks off, leaving the apron (…OWNER QUIT); a buyer walks in between and lifts a big money bag over the left stand and a small one over the right as fog creeps over it; a red DISCOUNT stamp slams on (A LEADERSHIP DISCOUNT); then the green ship with every crate still glowing (NOT FEWER SALES…) while fog wraps its empty bridge with a ? (…LESS CERTAINTY) and a brass magnifier glides in over the hull (…AND THE INVESTIGATION)', {
  scenes: [
    { at: 's16', name: 'lemonade boardwalk', drawn: ['harbour boardwalk', 'string lights', 'two lemonade stands', 'coin jars', 'buyer with money bags'] },
    { at: 's21', name: 'foggy ship', drawn: ['green NVIDIA ship', 'glowing crates', 'fog over the bridge', 'question mark', 'magnifier'] },
  ],
  canvas: 'tall', mood: 'dark', Component: NvLemon,
  beats: [...beat('s16', ['', 'why', 'fall']), ...beat('s17', ['', 'two', 'lemonade', 'hundred', 'year']), ...beat('s18', ['', 'proven', 'quit']), ...beat('s19', ['', 'same', 'profit', 'pay', 'second', 'less', 'sure']),
    ...beat('s20', ['', 'name', 'leadership', 'discount']), ...beat('s21', ['', 'hit', 'fewer', 'sales', 'certainty', 'steers', 'investigators'])],
  sfx: [['s16:why', 'ding', 0.3], ['s17:two', 'pop', 0.4], ['s18:quit', 'whoosh', 0.3], ['s19:pay', 'coin', 0.4], ['s20:discount', 'thud', 0.5], ['s21:certainty', 'swish', 0.3]] })
