// ---------------------------------------------------------------- s32–s38: 1995 — the Netscape day
// A) s32–s34 the 1999-style desk: an AUG 1995 page; the beige computer shows a web browser window with a compass
//            icon (NETSCAPE: A WEB BROWSER); a share certificate drops in tagged $28; then an IPO picture: a stack of
//            new share certificates goes out to a little crowd while a money bag slides back to the company.
// B) s35–s37 an LED scoreboard ticks up from 28.00 to 58.25 on the day (MORE THAN DOUBLE); a little birthday cake
//            with a 16 MONTHS flag; then three TV sets light up with a rocket and a money sign (the message).
// C) s38     the computer screen shows the new things one by one: an envelope (email), a shopping cart, a globe.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { EXTRA } from './extra'
import { Board, CRT, CalPage, D, DDefs, DGrain, Deed, Desk, Dot, Mark, Tag, cues, fadeIn, scene } from './kit'

const K = {
  starts32: 's32:starts', august32: 's32:august', ninetyfive32: 's32:ninetyfive', netscape32: 's32:netscape', browsers32: 's32:browsers',
  sold33: 's33:sold', public33: 's33:public', twentyeight33: 's33:twentyeight',
  selling34: 's34:selling', first34: 's34:first', ipo_i34: 's34:i', money34: 's34:money', company34: 's34:company', grow34: 's34:grow',
  end35: 's35:end', trading35: 's35:trading', fiftyeight35: 's35:fiftyeight', cents35: 's35:cents', double35: 's35:double',
  sixteen36: 's36:sixteen', months36: 's36:months',
  message37: 's37:message', internet37: 's37:internet', rich37: 's37:rich', fast37: 's37:fast',
  new38: 's38:new', email38: 's38:email', shopping38: 's38:shopping', world38: 's38:world', screen38: 's38:screen',
}
const Netscape: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s35') - 4, BC = c('s38') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = fadeIn(f, BC)
  const ipo = on(f, t.selling34 - 4, 10)
  const px = lerp(28, 58.25, easeInOut(span(f, t.trading35 - 6, t.cents35 + 4)))
  const flow = easeInOut(span(f, t.money34 - 6, t.grow34 + 6))
  return (
    <g>
      <DDefs />
      <Desk />
      {A > 0 && <g opacity={A}>
        <CalPage x={300} y={500} top="AUG 1995" big="9" s={0.95} o={on(f, t.august32 - 2, 8) * (1 - ipo)} />
        <CRT x={980} y={940} s={1.0} o={1 - ipo}>
          <rect x={30} y={30} width={380} height={260} rx={8} fill="#F4F4F0" /><rect x={30} y={30} width={380} height={34} rx={8} fill="#B9C7D6" />
          <circle cx={50} cy={47} r={8} fill={D.red} /><circle cx={74} cy={47} r={8} fill={D.butter} />
          <rect x={100} y={40} width={290} height={16} rx={8} fill="#FFFFFF" />
          <g opacity={on(f, t.netscape32 - 2, 8)} transform="translate(220 175)"><circle r={70} fill={D.teal} /><path d="M0 -55 L16 0 L0 55 L-16 0 Z" fill="#FFFFFF" /><path d="M-55 0 L0 -12 L55 0 L0 12 Z" fill="#FFFFFF" opacity={0.6} /></g>
        </CRT>
        <Tag x={980} y={330} text="NETSCAPE: A WEB BROWSER" size={46} bg={D.teal} o={on(f, t.browsers32 - 2, 8) * (1 - ipo)} />
        <g opacity={on(f, t.twentyeight33 - 4, 8) * (1 - ipo)}><Deed x={1580} y={560} s={1.1} r={4} title="1 SHARE" /><Tag x={1580} y={720} text="$28 EACH" size={52} bg={D.red} /></g>
        {ipo > 0 && <g opacity={ipo}>
          <g transform="translate(560 600)"><rect x={-200} y={-220} width={400} height={420} rx={20} fill={D.paper} stroke={D.creamDD} strokeWidth={4} /><text x={0} y={-150} textAnchor="middle" fill={D.ink} style={{ font: '400 56px "Bebas Neue"', letterSpacing: 3 }}>THE COMPANY</text>
            <g transform={`translate(${lerp(260, 0, flow)} ${lerp(0, 40, flow)})`}><path d="M-60 60 q-20 -90 20 -110 l-10 -20 h80 l-10 20 q40 20 20 110 Z" fill={D.gold} stroke={D.goldD} strokeWidth={4} /><text x={0} y={40} textAnchor="middle" fill={D.ink} style={{ font: '400 50px "Bebas Neue"' }}>$</text></g></g>
          {[0, 1, 2].map((k) => <Deed key={k} x={lerp(760, 1180 + k * 160, on(f, t.first34 + k * 4, 12))} y={500 - k * 20} s={0.55} r={-8 + k * 6} title="SHARE" />)}
          {[0, 1, 2, 3].map((k) => <Dot key={k} x={1200 + k * 150} y={980} s={1.3} color={[D.teal, D.pinkD, D.butterD, D.lilac][k]} mood={1} />)}
          <Tag x={560} y={890} text="MONEY GOES TO THE COMPANY" size={40} bg={D.green} o={on(f, t.money34 - 2, 8)} />
          <Tag x={1400} y={700} text="NEW SHARES TO THE PUBLIC: AN IPO" size={40} bg={D.ink} o={on(f, t.ipo_i34 - 2, 8)} />
        </g>}
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <g opacity={1 - on(f, t.message37 - 6, 8)}>
          <Board x={800} y={520} text={`$${px.toFixed(2)}`} label="NETSCAPE, FIRST DAY OF TRADING" />
          <Tag x={800} y={360} text="MORE THAN DOUBLE" size={50} bg={D.green} o={on(f, t.double35 - 2, 8)} />
          <g opacity={on(f, t.sixteen36 - 4, 8)} transform="translate(1500 760)"><rect x={-150} y={-90} width={300} height={130} rx={18} fill={D.pinkL} stroke={D.pinkD} strokeWidth={5} /><rect x={-150} y={-90} width={300} height={30} rx={12} fill="#FFFFFF" />
            <rect x={-6} y={-170} width={12} height={80} fill={D.butter} /><path d="M0 -190 q14 14 0 24 q-14 -10 0 -24" fill={D.led} /><Tag x={0} y={110} text="16 MONTHS OLD" size={44} bg={D.pinkD} /></g>
        </g>
        <g opacity={on(f, t.message37 - 4, 8)}>{[0, 1, 2].map((k) => { const x = 460 + k * 500
          return <g key={k} transform={`translate(${x} 640)`} opacity={on(f, t.message37 + k * 8, 8)}><rect x={-190} y={-170} width={380} height={300} rx={30} fill="url(#dc-beige)" stroke={D.beigeDD} strokeWidth={4} /><rect x={-160} y={-140} width={320} height={230} rx={16} fill="#1A2B2B" />
            {k === 0 && <path d="M0 -100 q40 40 30 110 h-60 q-10 -70 30 -110 Z M-30 10 l-20 40 h40 Z M30 10 l20 40 h-40 Z" fill={D.led} />}
            {k === 1 && <text x={0} y={40} textAnchor="middle" fill={D.green} style={{ font: '400 150px "Bebas Neue"' }}>$</text>}
            {k === 2 && <path d="M-110 60 L-50 0 L0 30 L110 -90" stroke={D.green} strokeWidth={14} fill="none" strokeLinecap="round" />}
            <rect x={-40} y={130} width={80} height={30} fill={D.beigeD} /></g> })}
          <Tag x={960} y={950} text="GET RICH, FAST?" size={52} bg={D.red} o={on(f, t.rich37 - 2, 8)} /></g>
      </g>}
      {Cs > 0 && <g opacity={Cs}>
        <CRT x={960} y={940} s={1.05}>
          <rect x={60} y={40} width={320} height={14} rx={7} fill="#FFFFFF" opacity={0.35} /><rect x={60} y={40} width={320 * span(f, BC, BC + 40)} height={14} rx={7} fill="#FFFFFF" />
          {([['email', 90, t.email38], ['cart', 220, t.shopping38], ['globe', 350, t.world38]] as [string, number, number][]).map(([k, x, a]) => <g key={k} opacity={on(f, a - 4, 8)} transform={`translate(${x} 160)`}>
            <circle r={58} fill="#FFFFFF" opacity={0.9} />
            {k === 'email' && <g><rect x={-36} y={-24} width={72} height={48} rx={4} fill={D.butter} /><path d="M-36 -24 L0 6 L36 -24" stroke={D.butterD} strokeWidth={4} fill="none" /></g>}
            {k === 'cart' && <g><path d="M-36 -20 h12 l10 34 h40 l10 -26 h-56" stroke={D.ink} strokeWidth={6} fill="none" /><circle cx={-10} cy={26} r={6} fill={D.ink} /><circle cx={22} cy={26} r={6} fill={D.ink} /></g>}
            {k === 'globe' && <g><circle r={36} fill="#5BB8E8" /><path d="M-20 -14 q14 -10 24 0 q6 10 -4 18 q-14 4 -20 -4 Z M8 10 q14 -6 20 4 q-4 14 -16 12 Z" fill="#7FCB7A" /></g>}
          </g>)}
        </CRT>
        <Tag x={960} y={330} text="NEW AND EXCITING" size={50} bg={D.teal} o={on(f, t.new38 - 2, 8)} />
      </g>}
      <Headline f={f} lines={[[t.starts32, 'AUGUST 1995', D.ink, 110], [t.selling34, 'WHAT AN IPO IS', D.ink, 100], [t.end35, 'DAY ONE', D.ink, 110], [t.message37, 'THE MESSAGE', D.ink, 110], [t.new38, 'THE INTERNET WAS REAL', D.ink, 100]]} />
      <Mark f={f} at={(EXTRA['dc-netscape'] ?? []).map(c)} />
      <DGrain />
    </g>
  )
}

export const DC_NETSCAPE = makePiece('dc-netscape', 'August 1995: a beige computer shows a web browser window with a compass icon (Netscape: a web browser); a share certificate tagged $28 each; then the IPO picture: new share certificates go out to a little crowd while a money bag slides back into THE COMPANY box; an LED scoreboard ticks from $28.00 to $58.25 on its first day (more than double) beside a birthday cake with one candle (16 months old); three TV sets light up with a rocket, a dollar sign and a rising line (get rich, fast?); then the computer screen shows an envelope, a shopping cart and a globe (new and exciting)', {
  mood: 'light', Component: Netscape, beats: [...Object.values(K), ...(EXTRA['dc-netscape'] ?? [])],
  sfx: [['s35:double', 'ding', 0.07], ['s37:rich', 'cash', 0.06]] })
