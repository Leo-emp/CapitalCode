// ---------------------------------------------------------------- s9–s14: step two — what the deal really was.
// A) the candy world: the $150M cheque turns into a gold APPLE SHARES certificate; a red NON-VOTING stamp lands and a
//    ballot box beside it gets a cross (NO SAY). B) two coin towers: Apple's own cash ≈ $1 BILLION tall, the cheque's $150M
//    short beside it — the money alone wasn't it. C) a pledge scroll unrolls: OFFICE FOR MAC · AT LEAST 5 YEARS, with WORD and
//    EXCEL document icons and a 1-2-3-4-5 year strip filling. D) a buyer looks at a candy Mac; its WORD / EXCEL icons flicker
//    with a ? — then the pledge ticks them back solid. E) the Mac screen opens a web browser window labelled INTERNET EXPLORER.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person, type Beat } from '../aimoney/common'
import { Candy, Vig, Headline, Chip, Cheque, Share, Doc, Mac90, Coin, Cross, Glint, win, CX, FLOOR, WHITE, BONDI, BONDI2, TANG, GRAPE, LIME, INK, INK2, RED, GREEN, GOLD, GOLD2, MSBLUE, TXT } from './kit'

const Deal: React.FC<PieceProps> = ({ f, c }) => {
  const s9 = c('s9'), deal = c('s9:deal'), really = c('s9:really')
  const paid = c('s10:paid'), n150 = c('s10:150'), shares = c('s10:shares'), but = c('s10:but'), nonvoting = c('s10:nonvoting'), no = c('s10:no'), say = c('s10:say'), run = c('s10:run')
  const still = c('s11:still'), n1 = c('s11:1'), cash = c('s11:cash'), alone = c('s11:alone'), saved = c('s11:saved')
  const promise = c('s12:promise'), keep = c('s12:keep'), office = c('s12:office'), word = c('s12:word'), excel = c('s12:excel'), mac = c('s12:mac'), least = c('s12:least'), five = c('s12:five'), years = c('s12:years')
  const picture = c('s13:picture'), buyer = c('s13:buyer'), buy = c('s13:buy'), computer = c('s13:computer'), lose = c('s13:lose'), next = c('s13:next'), promise13 = c('s13:promise'), answered = c('s13:answered')
  const ret = c('s14:return'), internet = c('s14:internet'), explorer = c('s14:explorer'), browser = c('s14:browser'), mac14 = c('s14:mac')

  const A = win(f, s9 - 2, c('s11') - 4), B = win(f, c('s11') - 4, c('s12') - 4), Cc = win(f, c('s12') - 4, c('s13') - 4), D = win(f, c('s13') - 4, c('s14') - 4), E = on(f, c('s14') - 4, 8)
  const turn = on(f, shares - 4, 12)
  const yearsFill = Math.min(5, Math.max(0, Math.floor((f - least + 4) / 4)))
  const shake = f >= lose && f < promise13 ? Math.sin(f) * 6 : 0
  const fixed = on(f, answered, 10)
  const look: Beat[] = [[c('s13') - 4, 'idle', 'neutral'], [buy, 'think', 'thinking'], [lose, 'nervous', 'worried'], [answered, 'thumbsUp', 'smiling']]
  return (
    <g>
      <Candy f={f} id="ms-deal" />
      {/* # A) $150M for non-voting shares — no say */}
      {A > 0.001 && <g opacity={A}>
        <g opacity={1 - turn}><Cheque x={CX} y={700} s={0.9 * pop(f, s9 - 2)} r={-3} /></g>
        <g opacity={turn}><Share x={CX} y={700} s={1.1} stamp="NON-VOTING" stampO={on(f, nonvoting, 8)} /></g>
        <g opacity={on(f, n150, 6)}><Chip x={CX} y={480} t="$150 MILLION" col={MSBLUE} size={52} s={pop(f, n150)} /></g>
        <g opacity={on(f, no - 4, 6)} transform={`translate(${CX} 1080)`}>
          <rect x={-90} y={-70} width={180} height={140} rx={12} fill={WHITE} stroke={INK} strokeWidth={5} /><rect x={-50} y={-80} width={100} height={20} rx={6} fill={INK} />
          <text y={30} textAnchor="middle" fill={INK} style={TXT(50, 3)}>VOTE</text>
          <g opacity={on(f, say, 6)}><Cross x={0} y={0} s={0.8} /></g>
        </g>
        <g opacity={on(f, run, 6)}><Chip x={CX} y={1190} t="NO SAY IN APPLE" col={RED} size={42} /></g>
        <Glint f={f} at={deal} x={CX + 240} y={560} col={GOLD} />
        <Glint f={f} at={really} x={CX - 240} y={820} col={WHITE} />
        <Glint f={f} at={paid} x={CX + 200} y={620} col={MSBLUE} />
        <Glint f={f} at={but} x={CX - 200} y={600} col={RED} />
      </g>}
      {/* # B) Apple's own ~$1B cash vs the $150M */}
      {B > 0.001 && <g opacity={B}>
        <g transform={`translate(330 ${FLOOR})`}>{Array.from({ length: Math.round(lerp(0, 20, on(f, c('s11') - 4, 30))) }, (_, k) => <g key={k} transform={`translate(0 ${-20 - k * 30})`}><ellipse cy={6} rx={90} ry={22} fill={GOLD2} /><ellipse rx={90} ry={22} fill={GOLD} /></g>)}</g>
        <g opacity={on(f, n1, 6)}><Chip x={330} y={560} t="APPLE'S CASH ≈ $1B" col={BONDI} size={44} s={pop(f, n1)} /></g>
        <g transform={`translate(700 ${FLOOR})`} opacity={on(f, cash, 6)}>{Array.from({ length: 3 }, (_, k) => <g key={k} transform={`translate(0 ${-20 - k * 30})`}><ellipse cy={6} rx={90} ry={22} fill={GOLD2} /><ellipse rx={90} ry={22} fill={GOLD} /></g>)}</g>
        <g opacity={on(f, cash, 6)}><Chip x={700} y={1000} t="$150M" col={MSBLUE} size={46} /></g>
        <g opacity={on(f, alone, 6)}><Chip x={700} y={860} t="NOT ENOUGH ALONE" col={RED} size={40} s={pop(f, alone)} /></g>
        <Glint f={f} at={still} x={330} y={700} col={WHITE} />
        <Glint f={f} at={saved} x={700} y={900} col={GOLD} />
      </g>}
      {/* # C) the promise: Office for Mac, at least 5 years */}
      {Cc > 0.001 && <g opacity={Cc}>
        <g transform={`translate(${CX} 720)`}>
          <rect x={-360} y={-260} width={720} height={lerp(60, 520, on(f, promise - 4, 16))} rx={16} fill="#FFF8E4" stroke={GOLD2} strokeWidth={6} />
          <text y={-190} textAnchor="middle" fill={GOLD2} style={TXT(60, 6)} opacity={on(f, promise, 6)}>THE PROMISE</text>
          <text y={-120} textAnchor="middle" fill={INK} style={TXT(50, 3)} opacity={on(f, office, 6)}>OFFICE FOR MAC</text>
          <Doc x={-130} y={30} s={0.8 * pop(f, word - 2)} o={on(f, word - 2, 6)} t="WORD" col={MSBLUE} />
          <Doc x={130} y={30} s={0.8 * pop(f, excel - 2)} o={on(f, excel - 2, 6)} t="EXCEL" col={GREEN} />
          {[0, 1, 2, 3, 4].map((k) => <g key={k} transform={`translate(${-240 + k * 120} 200)`} opacity={on(f, least - 6, 6)}>
            <rect x={-50} y={-30} width={100} height={60} rx={10} fill={k < yearsFill ? TANG : '#F1E7D0'} /><text y={14} textAnchor="middle" fill={k < yearsFill ? WHITE : INK2} style={TXT(36)}>{`Y${k + 1}`}</text>
          </g>)}
        </g>
        <g opacity={on(f, years, 6)}><Chip x={CX} y={1130} t="AT LEAST 5 YEARS" col={TANG} size={52} s={pop(f, years)} /></g>
        <Glint f={f} at={keep} x={CX + 300} y={560} col={GOLD} />
        <Glint f={f} at={mac} x={CX - 300} y={620} col={BONDI} />
        <Glint f={f} at={five} x={CX} y={920} col={TANG} />
      </g>}
      {/* # D) would you buy a computer that might lose Word and Excel? */}
      {D > 0.001 && <g opacity={D}>
        <Mac90 x={680} y={FLOOR} s={0.95 * pop(f, computer - 4)} o={on(f, picture - 4, 6)} col={BONDI}>
          <g transform={`translate(${shake} 0)`}>
            <Doc x={-70} y={0} s={0.5} t="WORD" col={MSBLUE} o={1 - 0.6 * on(f, lose, 6) * (1 - fixed)} />
            <Doc x={70} y={0} s={0.5} t="EXCEL" col={GREEN} o={1 - 0.6 * on(f, lose, 6) * (1 - fixed)} />
            {f >= lose && f < answered + 4 && <text y={40} textAnchor="middle" fill={RED} style={TXT(140)}>?</text>}
          </g>
        </Mac90>
        <Person f={f} who="investorF" beats={look} x={220} y={FLOOR} s={0.78} />
        <g opacity={on(f, buyer, 6)}><Chip x={220} y={760} t="A BUYER" col={GRAPE} size={40} /></g>
        <g opacity={on(f, next, 6) * (1 - fixed)}><Chip x={680} y={560} t="GONE NEXT YEAR?" col={RED} size={44} s={pop(f, next)} /></g>
        <g opacity={fixed}><Chip x={680} y={560} t="SAFE: 5 YEARS" col={GREEN} size={48} s={pop(f, answered)} /></g>
      </g>}
      {/* # E) in return: Internet Explorer as the main browser */}
      {E > 0.001 && <g opacity={E}>
        <Mac90 x={CX} y={FLOOR} s={1.2 * pop(f, ret - 4)} col={TANG}>
          <g opacity={on(f, internet - 4, 8)}>
            <rect x={-140} y={-100} width={280} height={200} rx={8} fill={WHITE} />
            <rect x={-140} y={-100} width={280} height={36} rx={8} fill={MSBLUE} />
            <rect x={-120} y={-50} width={240} height={24} rx={12} fill="#E4ECFA" />
            {[0, 1, 2].map((k) => <rect key={k} x={-120} y={-10 + k * 30} width={k === 2 ? 140 : 240} height={14} rx={7} fill={INK2} opacity={0.3} />)}
          </g>
        </Mac90>
        <g opacity={on(f, explorer, 6)}><Chip x={CX} y={500} t="INTERNET EXPLORER" col={MSBLUE} size={52} s={pop(f, explorer)} /></g>
        <g opacity={on(f, browser, 6)}><Chip x={CX} y={600} t="THE MAC'S MAIN BROWSER" col={INK} size={40} /></g>
        <Glint f={f} at={mac14} x={CX + 220} y={700} col={WHITE} />
      </g>}
      <Vig id="ms-deal" k={0.15} />
      <Headline f={f} lines={[[s9, 'STEP 2: THE DEAL', BONDI2, 116], [still, 'APPLE HAD CASH', INK, 116], [c('s12'), 'THE BIG PART', TANG, 120], [picture, 'PICTURE IT', INK, 120], [ret, 'IN RETURN', INK, 120]]} />
    </g>
  )
}

export const MS_DEAL = makePiece('ms-deal', 'Step two in the candy 90s world: the $150 MILLION cheque turns into a gold APPLE SHARES certificate, a red NON-VOTING stamp lands and a VOTE ballot box gets a cross (NO SAY IN APPLE); a tall gold coin tower (APPLE\'S CASH ≈ $1B) beside a short $150M stack (NOT ENOUGH ALONE); a cream pledge scroll unrolls THE PROMISE · OFFICE FOR MAC with blue WORD and green EXCEL document icons and a five-box year strip filling Y1 to Y5 (AT LEAST 5 YEARS); a buyer looks at a bondi-blue Mac whose WORD and EXCEL icons flicker with a red ? (GONE NEXT YEAR?) until they turn solid (SAFE: 5 YEARS); last a tangerine Mac opens a browser window (INTERNET EXPLORER, THE MAC\'S MAIN BROWSER).', {
  canvas: 'tall', mood: 'light', Component: Deal,
  beats: ["s9", "s9:deal", "s9:really", "s10:paid", "s10:150", "s10:shares", "s10:but", "s10:nonvoting", "s10:no", "s10:say", "s10:run", "s11:still", "s11:1", "s11:cash", "s11:alone", "s11:saved", "s12:promise", "s12:keep", "s12:office", "s12:word", "s12:excel", "s12:mac", "s12:least", "s12:five", "s12:years", "s13:picture", "s13:buyer", "s13:buy", "s13:computer", "s13:lose", "s13:next", "s13:promise", "s13:answered", "s14:return", "s14:internet", "s14:explorer", "s14:browser", "s14:mac", "s11", "s12", "s13", "s14"],
  sfx: [['s10:nonvoting', 'thud', 0.2], ['s10:say', 'pop', 0.15], ['s11:1', 'coin', 0.2], ['s12:promise', 'chime', 0.25], ['s13:answered', 'ding', 0.2], ['s14:explorer', 'pop', 0.2]] })
