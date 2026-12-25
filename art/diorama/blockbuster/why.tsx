// ---------------------------------------------------------------- s10–s15: step two — why say no?
// A) the video store: a world map strip lights up with dots, then a counter: ≈ 9,000 STORES. B) a rental case with a
//    day counter: DAY 1, 2, 3 (a few days) — then past DUE the fee meter clicks up $, $$, $$$. C) six gold coins in a row;
//    one turns ticket-yellow and lifts out: LATE FEES ≈ 16% — ABOUT $1 IN EVERY $6. D) the opposite: a red Netflix envelope
//    with a ONE MONTHLY PRICE tag, a calendar with NO DUE DATE, the LATE FEE sticker crossed. E) the store's costs — RENT,
//    SHELVES, STAFF — pop up and get crossed out; the envelope drops into a mailbox (IN THE POST). F) a balance: the late-fee
//    coin sits on Blockbuster's side; the Netflix envelope lands on the other and knocks the coin off.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person, type Beat } from '../aimoney/common'
import { Store, Vig, Headline, Sticker, Case, Envelope, Coin, Cross, Glint, win, CX, FLOOR, WHITE, ROYAL, ROYAL2, TICKET, TICKET2, NRED, NRED2, INK, INK2, GREY, WOOD, TXT } from './kit'

const Why: React.FC<PieceProps> = ({ f, c }) => {
  const s10 = c('s10'), why = c('s10:why'), anyone = c('s10:anyone'), no = c('s10:no')
  const look = c('s11:look'), made = c('s11:made'), money = c('s11:money'), peak = c('s11:peak'), n9000 = c('s11:9000'), stores = c('s11:stores'), world = c('s11:world')
  const rented = c('s12:rented'), movie = c('s12:movie'), days = c('s12:days'), keep = c('s12:keep'), longer = c('s12:longer'), fees = c('s12:fees'), adding = c('s12:adding'), up = c('s12:up')
  const late = c('s13:late'), n16 = c('s13:16'), money13 = c('s13:money'), roughly = c('s13:roughly'), dollar = c('s13:dollar'), six = c('s13:six')
  const idea = c('s14:idea'), opposite = c('s14:opposite'), monthly = c('s14:monthly'), price = c('s14:price'), dvd = c('s14:dvd'), long = c('s14:long'), never = c('s14:never'), fee = c('s14:fee')
  const shops = c('s14b:shops'), rent = c('s14b:rent'), shelves = c('s14b:shelves'), staff = c('s14b:staff'), counter = c('s14b:counter'), arrived = c('s14b:arrived'), post = c('s14b:post')
  const buying = c('s15:buying'), meant = c('s15:meant'), very = c('s15:very'), wipe = c('s15:wipe'), biggest = c('s15:biggest'), makers = c('s15:makers')

  const A = win(f, s10 - 2, rented - 4), B = win(f, rented - 4, late - 4), Cc = win(f, late - 4, c('s14') - 4), D = win(f, c('s14') - 4, c('s14b') - 4), E = win(f, c('s14b') - 4, c('s15') - 4), F = on(f, c('s15') - 4, 8)
  const dots: [number, number][] = [[200, 600], [240, 640], [280, 620], [330, 700], [470, 560], [500, 600], [540, 590], [600, 720], [720, 620], [760, 660], [800, 640], [860, 760], [420, 820], [700, 820]]
  const count = Math.round(9000 * span(f, peak - 4, n9000 + 10))
  const d = Math.min(3, 1 + Math.floor(Math.max(0, f - movie) / 8))
  const meter = Math.min(3, Math.max(0, Math.floor((f - fees + 6) / 8)))
  const tilt = lerp(-12, 16, on(f, wipe - 4, 14))
  const L = { x: CX - 250, y: 860 - Math.sin((tilt * Math.PI) / 180) * 250 }, R = { x: CX + 250, y: 860 + Math.sin((tilt * Math.PI) / 180) * 250 }
  const coinOff = on(f, wipe + 4, 16)
  return (
    <g>
      <Store f={f} id="bb-why" />
      {/* # A) about 9,000 stores */}
      {A > 0.001 && <g opacity={A}>
        <g opacity={on(f, look - 4, 6)}>
          <rect x={120} y={500} width={780} height={400} rx={30} fill={WHITE} stroke={ROYAL} strokeWidth={5} />
          {[[150, 540, 260, 200], [460, 520, 140, 160], [470, 690, 120, 180], [640, 540, 220, 220], [780, 780, 100, 90]].map(([x, y, w, h], k) => <ellipse key={k} cx={x + w / 2} cy={y + h / 2} rx={w / 2} ry={h / 2} fill="#D6E6FB" />)}
          {dots.map(([x, y], k) => <circle key={k} cx={x} cy={y} r={14} fill={TICKET} stroke={ROYAL2} strokeWidth={3} opacity={on(f, made + k * 1.6, 4)} />)}
        </g>
        <g opacity={on(f, peak - 4, 6)}><Sticker x={CX} y={1020} t={`≈ ${count.toLocaleString('en-US')} STORES`} size={64} s={pop(f, peak - 4)} /></g>
        <g opacity={on(f, world, 6)}><Sticker x={CX} y={1130} t="AROUND THE WORLD" col={ROYAL} tc={WHITE} size={38} /></g>
        <Glint f={f} at={why} x={CX} y={520} col={TICKET} />
        <Glint f={f} at={anyone} x={300} y={600} col={ROYAL} />
        <Glint f={f} at={no} x={700} y={600} col={NRED} />
        <Glint f={f} at={money} x={800} y={540} col={TICKET} />
        <Glint f={f} at={stores} x={CX + 200} y={980} col={WHITE} />
      </g>}
      {/* # B) a few days — then the fees add up */}
      {B > 0.001 && <g opacity={B}>
        <Case x={300} y={800} s={1.6 * pop(f, rented - 4)} col={NRED} />
        <g opacity={on(f, movie, 6)} transform="translate(720 640)">
          <rect x={-150} y={-90} width={300} height={180} rx={16} fill={WHITE} stroke={INK} strokeWidth={5} />
          <text y={36} textAnchor="middle" fill={f >= keep ? NRED : INK} style={TXT(96)}>{f >= keep ? 'LATE' : `DAY ${d}`}</text>
        </g>
        <g opacity={on(f, days, 6) * (1 - on(f, keep, 6))}><Sticker x={720} y={800} t="A FEW DAYS" size={44} /></g>
        <g opacity={on(f, longer - 4, 6)} transform="translate(720 920)">
          <rect x={-170} y={-60} width={340} height={120} rx={16} fill={INK} />
          <text y={30} textAnchor="middle" fill={TICKET} style={TXT(90, 6)}>{'$'.repeat(Math.max(1, meter))}</text>
        </g>
        <g opacity={on(f, adding, 6)}><Sticker x={720} y={1080} t="FEES ADD UP" col={NRED} tc={WHITE} size={44} s={pop(f, adding)} /></g>
        <Glint f={f} at={up} x={860} y={900} col={TICKET} />
      </g>}
      {/* # C) one dollar in every six */}
      {Cc > 0.001 && <g opacity={Cc}>
        {Array.from({ length: 6 }, (_, k) => { const lifted = k === 2 ? on(f, n16, 12) : 0
          return <Coin key={k} x={150 + k * 140} y={860 - lifted * 180} s={1.4 * pop(f, late - 4 + k * 3)} o={on(f, late - 4 + k * 3, 6)} col={k === 2 && f >= n16 ? TICKET : '#E6EDF8'} t="$" /> })}
        <g opacity={on(f, n16, 6)}><Sticker x={430} y={560} t="LATE FEES ≈ 16%" col={NRED} tc={WHITE} size={56} s={pop(f, n16)} /></g>
        <g opacity={on(f, dollar, 6)}><Sticker x={CX} y={1060} t="$1 IN EVERY $6" size={60} s={pop(f, dollar)} /></g>
        <Glint f={f} at={money13} x={CX} y={760} col={WHITE} />
        <Glint f={f} at={roughly} x={290} y={700} col={TICKET} />
        <Glint f={f} at={six} x={850} y={760} col={TICKET} />
      </g>}
      {/* # D) Netflix: the opposite */}
      {D > 0.001 && <g opacity={D}>
        <Envelope x={300} y={760} s={1.3 * pop(f, idea - 4)} open={on(f, dvd, 12)} label="NETFLIX" />
        <g opacity={on(f, monthly - 2, 6)}><Sticker x={300} y={560} t="ONE MONTHLY PRICE" col={NRED} tc={WHITE} size={44} s={pop(f, monthly - 2)} /></g>
        <g opacity={on(f, long - 4, 6)} transform={`translate(740 640) scale(${pop(f, long - 4)})`}>
          <rect x={-130} y={-100} width={260} height={200} rx={14} fill={WHITE} stroke={INK} strokeWidth={4} />
          <rect x={-130} y={-100} width={260} height={50} rx={14} fill={ROYAL} /><text y={-64} textAnchor="middle" fill={WHITE} style={TXT(34, 3)}>DUE DATE</text>
          <text y={60} textAnchor="middle" fill={INK2} style={TXT(80)}>NONE</text>
        </g>
        <g opacity={on(f, never - 2, 6)}><Sticker x={740} y={930} t="LATE FEE" size={52} r={-6} /><g opacity={on(f, fee, 6)}><Cross x={740} y={930} s={0.8} /></g></g>
        <Glint f={f} at={opposite} x={CX} y={540} col={NRED} />
        <Glint f={f} at={price} x={420} y={600} col={WHITE} />
      </g>}
      {/* # E) no shops to pay for — it came in the post */}
      {E > 0.001 && <g opacity={E}>
        {[[rent, 'RENT', 220], [shelves, 'SHELVES', CX], [staff, 'STAFF', 780]].map(([at, t, x], k) => <g key={k} opacity={on(f, (at as number) - 4, 6)}>
          <Sticker x={x as number} y={620} t={t as string} col={ROYAL} tc={WHITE} size={52} s={pop(f, (at as number) - 4)} />
          <g opacity={on(f, (at as number) + 6, 6)}><Cross x={x as number} y={620} s={0.55} /></g>
        </g>)}
        <g opacity={on(f, shops - 4, 6)}><Sticker x={CX} y={500} t="NO SHOPS TO PAY FOR" col={NRED} tc={WHITE} size={46} /></g>
        <g transform={`translate(${CX} ${FLOOR})`} opacity={on(f, counter, 6)}>
          <rect x={-14} y={-300} width={28} height={300} fill={INK2} />
          <path d="M-120 -300 L-120 -400 Q-120 -470 0 -470 Q120 -470 120 -400 L120 -300 Z" fill={ROYAL} stroke={ROYAL2} strokeWidth={6} />
          <rect x={-90} y={-400} width={180} height={20} rx={6} fill={INK} />
        </g>
        {f >= arrived - 6 && <Envelope x={CX} y={lerp(560, FLOOR - 420, on(f, arrived - 6, 14))} s={lerp(0.9, 0.55, on(f, arrived - 6, 14))} o={1 - on(f, post + 8, 6)} />}
        <g opacity={on(f, post, 6)}><Sticker x={CX} y={1100} t="IN THE POST" size={50} s={pop(f, post)} /></g>
      </g>}
      {/* # F) buying the idea that would wipe out the late fees */}
      {F > 0.001 && <g opacity={F}>
        <rect x={CX - 16} y={860} width={32} height={340} fill={ROYAL2} />
        <path d={`M${CX - 140} ${FLOOR} L${CX + 140} ${FLOOR} L${CX + 80} ${FLOOR - 60} L${CX - 80} ${FLOOR - 60} Z`} fill={ROYAL2} />
        <line x1={L.x} y1={L.y} x2={R.x} y2={R.y} stroke={ROYAL} strokeWidth={22} strokeLinecap="round" />
        <circle cx={CX} cy={860} r={26} fill={TICKET} stroke={TICKET2} strokeWidth={6} />
        {[L, R].map((p, k) => <g key={k}><line x1={p.x - 80} y1={p.y + 150} x2={p.x} y2={p.y} stroke={INK2} strokeWidth={4} /><line x1={p.x + 80} y1={p.y + 150} x2={p.x} y2={p.y} stroke={INK2} strokeWidth={4} />
          <path d={`M${p.x - 130} ${p.y + 150} Q${p.x} ${p.y + 220} ${p.x + 130} ${p.y + 150} Z`} fill={TICKET} stroke={TICKET2} strokeWidth={5} /></g>)}
        <g transform={`translate(${L.x + lerp(0, -260, coinOff)} ${L.y + 110 + lerp(0, 300, coinOff * coinOff)}) rotate(${coinOff * 200})`} opacity={1 - on(f, makers, 8)}><Coin x={0} y={0} s={1.2} t="LATE" /></g>
        <g opacity={on(f, buying - 4, 6)}><Sticker x={L.x} y={L.y - 90} t="BLOCKBUSTER'S FEES" col={ROYAL} tc={WHITE} size={36} /></g>
        <g opacity={on(f, very - 4, 6)} transform={`translate(${R.x} ${lerp(R.y - 300, R.y + 100, on(f, very - 4, 12))})`}><Envelope x={0} y={0} s={0.7} label="NETFLIX" /></g>
        <g opacity={on(f, biggest, 6)}><Sticker x={CX} y={500} t="WIPES OUT A MONEY MAKER" col={NRED} tc={WHITE} size={44} s={pop(f, biggest)} /></g>
        <Glint f={f} at={meant} x={CX} y={760} col={TICKET} />
      </g>}
      <Vig id="bb-why" k={0.18} />
      <Headline f={f} lines={[[s10, 'STEP 2: WHY SAY NO?', ROYAL2, 100], [rented, 'RENT FOR A FEW DAYS…', INK, 100], [late, 'HOW BIG WERE LATE FEES?', INK, 90], [c('s14'), 'NETFLIX: THE OPPOSITE', NRED2, 100], [c('s14b'), 'AND NO SHOPS', INK, 120], [c('s15'), 'SO BUYING NETFLIX…', INK, 110]]} />
    </g>
  )
}

export const BB_WHY = makePiece('bb-why', 'Step two in the video store: a white world-map card fills with yellow store dots (≈ 9,000 STORES, AROUND THE WORLD); a big red movie case beside a day counter DAY 1, 2, 3 that flips to LATE and a fee meter clicking $, $$, $$$ (A FEW DAYS, FEES ADD UP); six coins in a row, one turns yellow and lifts out (LATE FEES ≈ 16%, $1 IN EVERY $6); a red NETFLIX envelope with a disc peeking out (ONE MONTHLY PRICE), a DUE DATE: NONE calendar and a crossed LATE FEE sticker; RENT, SHELVES, STAFF stickers get crossed (NO SHOPS TO PAY FOR) and the envelope drops into a royal-blue mailbox (IN THE POST); a balance where a yellow LATE coin on Blockbuster\'s side is knocked flying when the NETFLIX envelope lands on the other pan (WIPES OUT A MONEY MAKER).', {
  canvas: 'tall', mood: 'light', Component: Why,
  beats: ["s10", "s10:why", "s10:anyone", "s10:no", "s11:look", "s11:made", "s11:money", "s11:peak", "s11:9000", "s11:stores", "s11:world", "s12:rented", "s12:movie", "s12:days", "s12:keep", "s12:longer", "s12:fees", "s12:adding", "s12:up", "s13:late", "s13:16", "s13:money", "s13:roughly", "s13:dollar", "s13:six", "s14:idea", "s14:opposite", "s14:monthly", "s14:price", "s14:dvd", "s14:long", "s14:never", "s14:fee", "s14b:shops", "s14b:rent", "s14b:shelves", "s14b:staff", "s14b:counter", "s14b:arrived", "s14b:post", "s15:buying", "s15:meant", "s15:very", "s15:wipe", "s15:biggest", "s15:makers", "s14", "s14b", "s15"],
  sfx: [['s11:9000', 'pop', 0.25], ['s12:adding', 'cash', 0.2], ['s13:16', 'ding', 0.25], ['s14:fee', 'thud', 0.2], ['s14b:post', 'swish', 0.2], ['s15:wipe', 'impact', 0.25]] })
