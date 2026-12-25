// ============================================================ 1) HOOK — the captain walks off the bridge (s1–s5)
// UPDATE 2026-11-23 (job 20261123-2130): new s1/s3/s4/s5 lines, price now 'well under $150'.
// s1 "If you own Nvidia shares, November 12th was a shock: Jensen Huang, the man who built it, suddenly quit."
// s2 "So what happens to Nvidia now?" (central)   s3 "The stock is now about $163, down from about $239 in early October."
// s4 "That's nearly two trillion dollars of value gone."   s5 "Three big things are coming, and the last one decides everything."
// A) Frame 0: a storm-lit bridge. Jensen in his captain's cap beside the brass helm; you at the window clutch your share.
//    On "shock" lightning; on "quit" he lifts his cap onto the helm and walks off; the wheel spins on its own.
// B) Outside: the green ship rides lower and lower in the water while a tide pole's marker slides $239 → under $150;
//    on "trillion" gold coins leak from the hull into the sea.
// C) The sea chart: a dotted route past three numbered buoys; the third one glows gold and grows ("decides everything").
import React from 'react'
import { Famous } from '../../covers/v2/famous'
import { arc, easeInOut, lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Coin, Flash, Headline, Person, hand, win, type Beat } from '../shorts/hooks1117'
import { Prop } from '../shorts/tall'
import { BRASS, BridgeRoom, CaptainCap, Console, CREAM, FrontSea, Helm, INK, NightSea, NV, NVL, RED, SeaChart, Ship, ShareCert, TXT, WARM } from './kit'

const NvHook: React.FC<PieceProps> = ({ f, c }) => {
  const own = c('s1:own'), shock = c('s1:shock'), jensen = c('s1:jensen'), built = c('s1:built'), quit = c('s1:quit')
  const s2 = c('s2'), happens = c('s2:happens')
  const s3 = c('s3'), stock = c('s3:stock'), fifty = c('s3:fifty'), thirtynine = c('s3:thirtynine'), october = c('s3:october')
  const trillion = c('s4:trillion'), gone = c('s4:gone')
  const s5 = c('s5'), three = c('s5:three'), last = c('s5:last'), everything = c('s5:everything')
  // # phase windows (each phase starts 8 frames before the last one ends, so there is never a blank blink)
  const A = win(f, -10, s3 - 2, 8), B = win(f, s3 - 10, s5 - 2, 8), C = on(f, s5 - 10, 8)
  // # A: Jensen walks off on "quit"; his cap arcs onto the helm; the wheel spins free
  const leave = easeInOut(span(f, quit + 4, quit + 40))
  const jx = lerp(775, 1320, leave)
  const capT = easeInOut(span(f, quit, quit + 18))
  const capP = capT > 0 ? arc({ x: 775, y: 722 }, { x: 450, y: 735 }, capT, 140) : { x: 775, y: 722 }
  const spin = 260 * easeInOut(span(f, quit + 10, s2 + 30)) + 4 * Math.max(0, f - quit)
  const flash = Math.max(0, on(f, shock, 2) - on(f, shock + 4, 10)) + 0.7 * Math.max(0, on(f, quit, 2) - on(f, quit + 4, 10))
  const you: Beat[] = [[0, 'holdUp', 'smiling'], [shock, 'shock', 'shocked'], [quit, 'despair', 'worried'], [s2, 'think', 'thinking']]
  const hp = hand(f, you, 140, 1265, 0.8)
  // # B: the ship sinks, the price marker slides down, coins leak out
  const sink = easeInOut(span(f, stock, october + 10))
  const price = Math.round(lerp(239, 150, easeInOut(span(f, fifty - 30, fifty + 6))))
  const shipY = lerp(980, 1060, sink)
  // # C: the route; buoy 3 grows on "last"
  const lit = [on(f, three, 8), on(f, three + 6, 8), on(f, three + 12, 8)]
  return (
    <g>
      {/* ------------------------------------------------ A) the bridge */}
      {A > 0.001 && <g opacity={A}>
        <BridgeRoom id="nvh" f={f} storm={0.5 + 0.5 * on(f, shock, 10)} flash={flash} />
        {/* # Jensen beside the helm, the console hides only the cut of his bust */}
        <g opacity={1 - on(f, quit + 30, 14)}>
          <Famous who="jensen" mood={f >= quit ? 'calm' : 'auto'} x={jx} y={985} s={0.5} />
          {capT <= 0 && <CaptainCap x={jx} y={722 + Math.sin(0 / 12) * 2} s={0.62} />}
        </g>
        <Console f={f} />
        <Helm x={450} y={890} r={96} spin={spin} glow={on(f, s2, 10)} />
        {capT > 0 && <CaptainCap x={capP.x} y={capP.y} s={lerp(0.62, 0.7, capT)} r={capT * -12} />}
        {/* # the central question floats above the empty helm */}
        <g opacity={on(f, happens - 4, 6)} transform={`translate(450 ${lerp(650, 610, on(f, happens, 12))}) scale(${pop(f, happens - 4)})`}><Prop id="question" x={0} y={0} size={120} f={f} /></g>
        {/* # you at the window holding your one share */}
        <Person f={f} who="investorF" beats={you} x={140} y={1265} s={0.8} />
        <ShareCert x={Math.min(hp.x + 14, 230)} y={hp.y - 60} s={0.55} r={-8 + (f >= shock && f < quit + 20 ? Math.sin(0 / 1.5) * 5 : 0)} />
      </g>}
      {/* ------------------------------------------------ B) the ship sinks lower */}
      {B > 0.001 && <g opacity={B}>
        <NightSea id="nvhb" f={f} hz={800} />
        <Ship x={430} y={shipY} s={0.75} f={f} />
        {/* # coins leak from the hull on "trillion" */}
        {Array.from({ length: 30 }, (_, k) => {
          const at = trillion - 8 + k * 2, t = easeInOut(span(f, at, at + 30))
          if (t <= 0 || t >= 1) return null
          const from = { x: 360 + (k % 5) * 70, y: shipY - 150 }
          const p = arc(from, { x: -120 + (k % 4) * 60, y: 430 + (k % 3) * 50 }, t, 120)
          return <Coin key={k} x={p.x} y={p.y} s={0.85} spin={t * 9 + k} />
        })}
        <FrontSea id="nvhb" f={f} y={shipY + 60} />
        {/* # the tide pole: marker shows the share price */}
        <g>
          <rect x={872} y={560} width={36} height={640} rx={8} fill={CREAM} stroke={INK} strokeWidth={5} />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => <rect key={k} x={872} y={590 + k * 70} width={k % 2 ? 18 : 36} height={8} fill={RED} />)}
          <g transform={`translate(860 ${lerp(600, 880, sink)})`}>
            <path d="M0 0 L-26 -18 L-26 18 Z" fill={NVL} stroke={INK} strokeWidth={4} />
            <rect x={-176} y={-34} width={150} height={68} rx={10} fill={INK} stroke={NVL} strokeWidth={4} />
            <text x={-101} y={22} textAnchor="middle" fill={f >= fifty - 30 ? RED : NVL} style={TXT(58)}>{price <= 150 ? '<$150' : `$${price}`}</text>
          </g>
        </g>
      </g>}
      {/* ------------------------------------------------ C) the route ahead */}
      {C > 0.001 && <g opacity={C}>
        <SeaChart f={f} at={lerp(0, 0.6, easeInOut(span(f, three, everything + 30)))} lit={lit} big3={on(f, last, 14)} />
      </g>}
      <Flash f={f} at={quit} k={0.18} />
      <Headline f={f} y={300} lines={[[0, 'IF YOU OWN NVIDIA…', CREAM, 104], [jensen, 'JENSEN HUANG…', CREAM, 110], [quit, 'SUDDENLY QUIT', RED, 120], [s2, 'WHAT HAPPENS NOW?', NVL, 110],
        [s3, `$239 → UNDER $150`, RED, 110], [trillion, '−$2 TRILLION+', RED, 120], [s5, '3 THINGS MATTER NOW', CREAM, 104], [last, 'NO. 3 DECIDES IT ALL', BRASS, 100]]} />
      {void own}{void built}{void thirtynine}{void NV}
    </g>
  )
}

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
export const NV_HOOK = makePiece('nv2-hook', 'Short hook (r100/r110): a storm-lit ship\'s bridge at night — Jensen Huang in a captain\'s cap beside the brass helm while you clutch your 1 SHARE NVIDIA certificate at the window; lightning on "shock"; on "quit" he lifts his cap onto the helm and walks off and the wheel spins on its own under a ? (WHAT HAPPENS NOW?); outside, the green NVIDIA cargo ship rides lower in the moonlit sea as a tide-pole marker slides $239 → under $150 and gold coins leak from the hull (−$2 TRILLION+); a parchment sea chart with a dotted route past buoys 1, 2 and a big glowing gold 3 (NO. 3 DECIDES IT ALL)', {
  scenes: [
    { at: 's1', name: 'storm bridge', drawn: ['ship bridge with windows', 'brass helm', 'Jensen in captain cap', 'investor with share certificate', 'storm sea outside'] },
    { at: 's3', name: 'sinking ship', drawn: ['green NVIDIA ship', 'moonlit sea', 'tide pole with price marker', 'coins leaking'] },
    { at: 's5', name: 'sea chart', drawn: ['parchment sea chart', 'dotted route', 'numbered buoys'] },
  ],
  canvas: 'tall', mood: 'dark', Component: NvHook,
  beats: [...beat('s1', ['', 'own', 'shares', 'november', 'shock', 'jensen', 'built', 'quit']), ...beat('s2', ['', 'happens']), ...beat('s3', ['', 'stock', 'fifty', 'thirtynine', 'october']), ...beat('s4', ['', 'trillion', 'gone']), ...beat('s5', ['', 'three', 'last', 'everything'])],
  sfx: [['s1:shock', 'thump', 0.5], ['s1:quit', 'whoosh', 0.4], ['s2:happens', 'ding', 0.3], ['s3:fifty', 'swish', 0.4], ['s4:trillion', 'cash', 0.5], ['s5:last', 'chime', 0.4]] })
