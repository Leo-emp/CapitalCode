// ---------------------------------------------------------------- s1–s4: the hook — the late fee, and a $50M "no".
// A) the 2000 video store: a movie case drops into a RETURNS slot; a clock spins past its due time and a yellow LATE FEE
//    sticker slaps on it. B) the till overflows into a big heap of coins: $800 MILLION IN LATE FEES · 2000; a small red mailer
//    envelope slides in with a $50 MILLION tag (NETFLIX), and a big red NO stamp lands on it. C) you facepalm (a terrible
//    mistake?) while the little envelope grows into a giant one (huge today). D) a lightbulb: FELT SMART AT THE TIME; three
//    discs roll in numbered 1, 2, 3.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person, type Beat } from '../aimoney/common'
import { Store, Vig, Headline, Sticker, Case, Envelope, Coin, Glint, win, CX, FLOOR, WHITE, ROYAL, ROYAL2, TICKET, TICKET2, NRED, NRED2, INK, GREY, TXT } from './kit'

const Hook: React.FC<PieceProps> = ({ f, c }) => {
  const remember = c('s1:remember'), rule = c('s1:rule'), bring = c('s1:bring'), movie = c('s1:movie'), back = c('s1:back'), late = c('s1:late'), pay = c('s1:pay'), fee = c('s1:fee')
  const fees = c('s2:fees'), brought = c('s2:brought'), bb = c('s2:blockbuster'), n800 = c('s2:800'), chance = c('s2:chance'), buy = c('s2:buy'), netflix = c('s2:netflix'), n50 = c('s2:50'), said = c('s2:said'), no = c('s2:no')
  const thinking = c('s3:thinking'), terrible = c('s3:terrible'), mistake = c('s3:mistake'), nf3 = c('s3:netflix'), huge = c('s3:huge')
  const s4 = c('s4'), why = c('s4:why'), felt = c('s4:felt'), smart = c('s4:smart'), time = c('s4:time'), three = c('s4:three'), steps = c('s4:steps')

  const A = win(f, 0, fees - 4), B = win(f, fees - 4, thinking - 4), Cc = win(f, thinking - 4, s4 - 2), D = on(f, s4 - 2, 8)
  const drop = on(f, back - 6, 14)
  const clock = span(f, late - 10, pay)
  const heap = Math.round(lerp(0, 22, span(f, brought - 4, n800 + 8)))
  const you: Beat[] = [[thinking - 4, 'think', 'thinking'], [terrible, 'facepalm', 'shocked'], [huge, 'shrug', 'thinking']]
  return (
    <g>
      <Store f={f} id="bb-hook" />
      {/* # A) bring it back late, pay a fee */}
      {A > 0.001 && <g opacity={A}>
        <g transform={`translate(640 ${FLOOR})`}>
          <rect x={-200} y={-420} width={400} height={420} rx={14} fill={ROYAL} />
          <rect x={-140} y={-330} width={280} height={40} rx={8} fill="#0D1F4D" /><text y={-360} textAnchor="middle" fill={TICKET} style={TXT(48, 4)}>RETURNS</text>
        </g>
        <Case x={640} y={lerp(560, 860, drop)} s={1.1 * pop(f, movie - 6)} o={on(f, movie - 6, 6) * (1 - on(f, back + 20, 8))} r={lerp(-10, 0, drop)} sticker={f >= fee ? 'LATE' : undefined} />
        <g transform={`translate(260 640) scale(${pop(f, rule - 4)})`} opacity={on(f, rule - 4, 6)}>
          <circle r={130} fill={WHITE} stroke={INK} strokeWidth={10} />
          <line x1={0} y1={0} x2={Math.sin(clock * Math.PI * 4) * 90} y2={-Math.cos(clock * Math.PI * 4) * 90} stroke={INK} strokeWidth={10} strokeLinecap="round" />
          <line x1={0} y1={0} x2={Math.sin(clock * Math.PI * 0.6) * 60} y2={-Math.cos(clock * Math.PI * 0.6) * 60} stroke={NRED} strokeWidth={12} strokeLinecap="round" />
          <text y={190} textAnchor="middle" fill={NRED} style={TXT(60, 3)} opacity={on(f, late, 6)}>LATE!</text>
        </g>
        <g opacity={on(f, fee - 2, 6)}><Sticker x={640} y={1000} t="LATE FEE" s={pop(f, fee - 2)} size={60} r={-6} /></g>
        <Glint f={f} at={remember} x={260} y={460} col={TICKET} />
        <Glint f={f} at={bring} x={640} y={500} col={WHITE} />
        <Glint f={f} at={pay} x={420} y={780} col={TICKET} />
      </g>}
      {/* # B) $800M of late fees — Netflix for $50M — NO */}
      {B > 0.001 && <g opacity={B}>
        <g opacity={on(f, fees - 4, 6)} transform={`translate(300 ${FLOOR})`}>
          <rect x={-150} y={-260} width={300} height={260} rx={14} fill={ROYAL2} />
          <rect x={-120} y={-320} width={240} height={70} rx={8} fill={GREY} /><text y={-272} textAnchor="middle" fill={INK} style={TXT(44, 3)}>{f >= bb ? 'BLOCKBUSTER' : 'TILL'}</text>
          {Array.from({ length: heap }, (_, i) => <Coin key={i} x={-120 + (i % 6) * 48} y={-290 - Math.floor(i / 6) * 34} s={0.6} />)}
        </g>
        <g opacity={on(f, n800, 6)}><Sticker x={300} y={560} t="$800 MILLION" size={60} s={pop(f, n800)} /></g>
        <g opacity={on(f, n800 + 8, 6)}><Sticker x={300} y={660} t="LATE FEES · 2000" col={ROYAL} tc={WHITE} size={38} /></g>
        <Envelope x={lerp(1200, 760, on(f, netflix - 6, 16))} y={900} s={0.9 * pop(f, chance)} o={on(f, chance - 4, 6)} label="NETFLIX" />
        <g opacity={on(f, n50, 6)}><Sticker x={760} y={760} t="$50 MILLION" col={NRED} tc={WHITE} size={52} s={pop(f, n50)} /></g>
        <g opacity={on(f, no - 2, 6)} transform={`translate(760 900) rotate(-14) scale(${lerp(1.6, 1, on(f, no - 2, 8))})`}>
          <rect x={-130} y={-70} width={260} height={140} rx={14} fill="none" stroke={NRED} strokeWidth={12} /><text y={40} textAnchor="middle" fill={NRED} style={TXT(120, 8)}>NO</text>
        </g>
        <Glint f={f} at={buy} x={760} y={1000} col={WHITE} />
        <g opacity={on(f, c('s2:that'), 6) * (1 - on(f, chance, 6))}><Sticker x={760} y={760} t="SAME YEAR…" col={ROYAL} tc={WHITE} size={44} s={pop(f, c('s2:that'))} /></g>
        <Glint f={f} at={c('s2:year')} x={860} y={700} col={TICKET} />
        <Glint f={f} at={said} x={660} y={800} col={NRED} />
      </g>}
      {/* # C) a terrible mistake? Netflix is huge today */}
      {Cc > 0.001 && <g opacity={Cc}>
        <Person f={f} who="investorF" beats={you} x={220} y={FLOOR} s={0.8} />
        <Envelope x={lerp(760, 680, on(f, huge - 4, 16))} y={lerp(900, 800, on(f, huge - 4, 16))} s={lerp(0.9, 2.1, on(f, huge - 4, 16))} label="NETFLIX" open={on(f, nf3, 12)} />
        <g opacity={on(f, mistake, 6)}><Sticker x={260} y={600} t="A MISTAKE?" col={NRED} tc={WHITE} size={56} s={pop(f, mistake)} /></g>
        <g opacity={on(f, huge, 6)}><Sticker x={680} y={1100} t="HUGE TODAY" size={52} s={pop(f, huge)} /></g>
      </g>}
      {/* # D) why no felt smart — three steps */}
      {D > 0.001 && <g opacity={D}>
        <g opacity={1 - on(f, three - 4, 8)} transform={`translate(${CX} 760) scale(${pop(f, felt - 4)})`}>
          <circle r={160} fill={TICKET} opacity={0.3 * on(f, smart, 8)} transform="scale(1.4)" />
          <circle r={140} fill={on(f, smart, 8) > 0.5 ? TICKET : GREY} /><rect x={-60} y={130} width={120} height={80} rx={14} fill={GREY} />
          <text y={30} textAnchor="middle" fill={INK} style={TXT(90)}>?!</text>
        </g>
        <g opacity={on(f, time, 6) * (1 - on(f, three - 4, 6))}><Sticker x={CX} y={1080} t="SMART AT THE TIME?" size={52} /></g>
        {[0, 1, 2].map((k) => <g key={k} opacity={on(f, three + k * 4, 6)} transform={`translate(${lerp(-200, 200 + k * 300, on(f, three + k * 4, 18))} 780) rotate(${(f - three) * 5})`}>
          <circle r={120} fill="#D8DEE9" stroke={GREY} strokeWidth={6} /><circle r={100} fill="none" stroke={WHITE} strokeWidth={10} opacity={0.6} /><circle r={26} fill={WHITE} stroke={GREY} strokeWidth={4} />
          <text y={44} textAnchor="middle" fill={ROYAL2} style={TXT(120)} transform={`rotate(${-(f - three) * 5})`}>{k + 1}</text>
          <Glint f={f} at={steps + k * 3} x={70} y={-90} />
        </g>)}
        <Glint f={f} at={why} x={CX + 200} y={560} col={TICKET} />
      </g>}
      <Vig id="bb-hook" k={0.18} />
      <Headline f={f} lines={[[late, 'BRING IT BACK LATE…', INK, 104], [fees, 'THOSE FEES MADE…', INK, 110], [chance, 'NETFLIX FOR $50M?', NRED2, 108], [thinking, 'A TERRIBLE MISTAKE?', INK, 100], [s4, 'OR A SMART "NO"?', INK, 110], [three, '3 STEPS', INK, 120]]} />
    </g>
  )
}

export const BB_HOOK = makePiece('bb-hook', 'Hook in a bright 2000 video store with royal-blue shelves packed with colourful movie cases and ticket-yellow stickers: a red movie case drops into a royal-blue RETURNS slot while a clock spins past due (LATE!) and a yellow LATE FEE sticker slaps on; a till labelled BLOCKBUSTER fills with a heap of yellow coins ($800 MILLION, LATE FEES · 2000) as a small red NETFLIX mailer envelope slides in ($50 MILLION) and a big red NO stamp lands on it; you facepalm (A MISTAKE?) while the envelope grows huge and a disc peeks out (HUGE TODAY); a lightbulb with ?! lights (SMART AT THE TIME?) and three DVD discs roll in numbered 1, 2, 3.', {
  canvas: 'tall', mood: 'light', Component: Hook,
  beats: ["s1:remember", "s1:rule", "s1:bring", "s1:movie", "s1:back", "s1:late", "s1:pay", "s1:fee", "s2:fees", "s2:brought", "s2:blockbuster", "s2:800", "s2:chance", "s2:buy", "s2:netflix", "s2:50", "s2:said", "s2:no", "s3:thinking", "s3:terrible", "s3:mistake", "s3:netflix", "s3:huge", "s4", "s4:why", "s4:felt", "s4:smart", "s4:time", "s4:three", "s4:steps", "s2:that", "s2:year"],
  sfx: [['s1:back', 'thud', 0.2], ['s1:fee', 'pop', 0.25], ['s2:800', 'cash', 0.25], ['s2:no', 'thud', 0.3], ['s4:three', 'whoosh', 0.2]] })
