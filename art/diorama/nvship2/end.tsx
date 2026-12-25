// ============================================================ 6) PAYOFF — the empty captain's chair (s26–s28)
// s26 "So, what happens to Nvidia now?"
// s27 "The chips are still selling, and the customers are still there. But the stock price hangs on one empty chair."
// s28 "Watch who fills it, because that's the person who decides what Nvidia becomes next."
// Back on the bridge (callback to the hook): the cap on the helm, the captain's leather chair empty. Through the window
// crates of chips keep sliding past and the customers' boats light up. A $163 price tag lowers on a rope and swings
// over the empty chair, a spotlight falls on it; a long shadow with a ? walks across the floor toward it; the helm glows green.
import React from 'react'
import { easeInOut, lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../shorts/hooks1117'
import { Prop } from '../shorts/tall'
import { BRASS, BRASSD, BridgeRoom, CaptainCap, Console, CREAM, Helm, INK, NV, NVD, NVL, RED, TXT, WARM } from './kit'

// # the captain's high-back leather chair on a brass pedestal (seat at y)
const CaptainChair: React.FC<{ x: number; y: number; glow?: number }> = ({ x, y, glow = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    {glow > 0 && <ellipse cx={0} cy={150} rx={190} ry={36} fill={WARM} opacity={0.45 * glow} />}
    <rect x={-14} y={30} width={28} height={110} fill={BRASS} stroke={BRASSD} strokeWidth={4} />
    <path d="M-90 150 L90 150 L60 134 L-60 134 Z" fill={BRASS} stroke={BRASSD} strokeWidth={4} />
    <path d="M-110 -260 Q-112 -300 -70 -304 L70 -304 Q112 -300 110 -260 L104 -20 L-104 -20 Z" fill="#5A1E1A" stroke={INK} strokeWidth={6} />
    {[-60, 0, 60].map((d) => [-220, -140, -60].map((yy) => <circle key={`${d}${yy}`} cx={d} cy={yy} r={6} fill={BRASS} />))}
    <rect x={-130} y={-30} width={260} height={64} rx={20} fill="#6E2620" stroke={INK} strokeWidth={6} />
    {[-1, 1].map((sd) => <rect key={sd} x={sd * 134 - 18} y={-120} width={36} height={110} rx={14} fill="#4A1814" stroke={INK} strokeWidth={5} />)}
  </g>
)

const NvEnd: React.FC<PieceProps> = ({ f, c, from }) => {
  const happens = c('s27:happens')
  const s27 = c('s28'), selling = c('s28:selling'), customers = c('s28:customers'), stock = c('s28:stock'), hangs = c('s28:hangs'), empty = c('s28:empty'), chair = c('s28:chair'), investigation = c('s28:investigation')
  const s28 = c('s29'), watch = c('s29:watch'), fills = c('s29:fills'), person = c('s29:person'), decides = c('s29:decides'), becomes = c('s29:becomes'), next = c('s29:next')
  const tag = easeInOut(span(f, stock - 4, hangs + 8)), swing = Math.sin(0 / 14) * 7 * on(f, hangs, 10)
  const spot = on(f, empty - 4, 12)
  const shadow = easeInOut(span(f, watch - 4, decides + 20))
  const glowH = on(f, becomes, 14)
  return (
    <g>
      <BridgeRoom id="nvz" f={f} moonX={200} />
      {/* # through the window: crates keep sliding past, the customers' boats light up */}
      <g opacity={on(f, selling - 6, 8)}>{Array.from({ length: 6 }, (_, k) => {
        const x = ((f - selling) * 3 + k * 190) % 1100 - 60
        return <g key={k} transform={`translate(${x} 845)`}><rect x={-40} y={-26} width={80} height={52} rx={4} fill={NV} stroke={INK} strokeWidth={4} /><rect x={-10} y={-10} width={20} height={20} rx={3} fill={NVD} stroke={NVL} strokeWidth={2} /></g>
      })}</g>
      {[[160, 770], [300, 790], [880, 780], [760, 800]].map(([x, y], k) => <g key={k} opacity={on(f, customers - 4 + k * 3, 8)}>
        <path d={`M${x - 34} ${y} L${x + 34} ${y} L${x + 24} ${y + 14} L${x - 26} ${y + 14} Z`} fill="#1C2A38" stroke={CREAM} strokeWidth={2} /><circle cx={x} cy={y - 8} r={7} fill={WARM} opacity={0.7 + 0.3 * Math.sin(0 / 5 + k)} /></g>)}
      {/* # spotlight cone onto the empty chair */}
      {spot > 0.001 && <path d={`M700 380 L840 380 L940 1300 L560 1300 Z`} fill={WARM} opacity={0.16 * spot} />}
      <Console f={f} />
      <Helm x={300} y={890} r={96} spin={Math.sin(0 / 28) * 8} glow={glowH} />
      <CaptainCap x={300} y={760 + Math.sin(0 / 14) * 2} s={0.62} />
      {/* # the shadow of someone coming, walking across the floor toward the chair */}
      {shadow > 0.001 && <g opacity={0.75 * on(f, watch - 4, 10)} transform={`translate(${lerp(470, 590, shadow)} 1250)`}>
        <ellipse cx={0} cy={0} rx={90} ry={18} fill="#000" opacity={0.6} />
        <path d="M-30 0 L-24 -170 Q0 -190 24 -170 L30 0 Z" fill="#0A0604" opacity={0.85} /><circle cx={0} cy={-210} r={30} fill="#0A0604" opacity={0.85} />
        <text x={0} y={-262} textAnchor="middle" fill={WARM} style={TXT(80)} opacity={on(f, fills, 8)}>?</text>
      </g>}
      <CaptainChair x={770} y={1110} glow={spot} />
      {/* # "and one investigation": a brass magnifier leans against the empty chair */}
      <g opacity={on(f, investigation - 4, 8)} transform={`translate(950 ${lerp(1250, 1060, easeInOut(span(f, investigation - 4, investigation + 16)))}) rotate(-14) scale(${pop(f, investigation - 4)})`}><Prop id="magnifier" x={0} y={0} size={180} f={f} /></g>
      {/* # the share price hangs over the empty chair on a rope */}
      {tag > 0.001 && <g transform={`translate(770 ${lerp(220, 560, tag)}) rotate(${swing})`}>
        <path d="M0 -360 L0 0" stroke={INK} strokeWidth={5} />
        <path d="M-90 0 L60 0 L100 40 L60 80 L-90 80 Z" fill={CREAM} stroke={INK} strokeWidth={6} /><circle cx={64} cy={40} r={9} fill={INK} />
        <text x={-14} y={62} textAnchor="middle" fill={RED} style={TXT(58)}>{'<$150'}</text>
      </g>}
      <g opacity={on(f, happens - 4, 8) * (1 - on(f, s27, 8))} transform={`translate(770 ${lerp(760, 720, on(f, happens, 12))}) scale(${pop(f, happens - 4)})`}><Prop id="question" x={0} y={0} size={130} f={f} /></g>
      <Headline f={f} y={300} lines={[[from, 'SO, WHAT HAPPENS NOW?', CREAM, 104], [s27, 'CHIPS STILL SELLING', NVL, 108], [customers, 'CUSTOMERS STILL THERE', NVL, 100], [stock, 'BUT THE PRICE HANGS…', CREAM, 100],
        [empty, '…ON ONE EMPTY CHAIR', RED, 104], [s28, 'WATCH WHO FILLS IT', WARM, 112], [becomes, 'NVIDIA\'S NEXT CAPTAIN', NVL, 100]]} />
      {void chair}{void person}{void next}{void decides}
    </g>
  )
}

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
export const NV_END = makePiece('nv2-end', 'Short payoff (callback to the hook): the night bridge again — the captain\'s cap rests on the brass helm, the red leather captain\'s chair stands empty; through the window chip crates keep sliding past and customers\' boats light up (CHIPS STILL SELLING, CUSTOMERS STILL THERE); a <$150 price tag lowers on a rope and swings over the empty chair as a spotlight falls on it (…ON ONE EMPTY CHAIR); a long shadow with a ? walks across the floor toward the chair while the helm glows green (WATCH WHO FILLS IT)', {
  scenes: [
    { at: 's27', name: 'empty bridge', drawn: ['ship bridge', 'cap on the helm', 'empty red captain chair', 'chip crates past the window', 'price tag on a rope', 'magnifier'] },
  ],
  canvas: 'tall', mood: 'dark', Component: NvEnd,
  beats: [...beat('s27', ['', 'happens']), ...beat('s28', ['', 'selling', 'customers', 'stock', 'hangs', 'empty', 'chair', 'investigation']), ...beat('s29', ['', 'watch', 'fills', 'person', 'decides', 'becomes', 'next'])],
  sfx: [['s27:happens', 'ding', 0.3], ['s28:selling', 'pop', 0.3], ['s28:hangs', 'swish', 0.3], ['s28:empty', 'thump', 0.4], ['s29:watch', 'riser', 0.3], ['s29:becomes', 'chime', 0.4]] })
