// ---------------------------------------------------------------- s6–s9: step one — most people never change the default.
// A) a plum evening: a giant settings card "SEARCH ENGINE" with GOOGLE ticked; a row of people holding phones; on
//    "never change" a cobweb spins over the toggle and a padlock-ish dust layer settles. B) a calendar flips page after
//    page (day after day) while a search counter on the card climbs. C) ten people in a row — nine turn cobalt (9 of 10);
//    then a phone outline fills with a 10×10 grid of dots, 95 turn cobalt. D) every search bubble from the crowd pops a
//    gold AD tag — a chance to show you an ad.
import React from 'react'
import { lerp, on, pop } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person, type Beat } from '../aimoney/common'
import { NightWorld, Vig, Headline, Pill, Dot, Glint, win, CX, FLOOR, WHITE, COBALT, HONEY, LILAC, INKD, MINT, CORAL, PLUM, TXT } from './kit'

const Default: React.FC<PieceProps> = ({ f, c }) => {
  const s6 = c('s6'), most = c('s6:most'), people = c('s6:people'), never = c('s6:never'), change = c('s6:change'), settings = c('s6:settings')
  const engine = c('s7:engine'), ready = c('s7:ready'), phone = c('s7:phone'), use = c('s7:use'), day = c('s7:day'), day2 = c('s7:day#2')
  const us = c('s8:us'), handles = c('s8:handles'), n9 = c('s8:9'), n10 = c('s8:10'), phones = c('s8:phones'), n95 = c('s8:95'), n100 = c('s8:100')
  const every = c('s9:every'), searches = c('s9:searches'), chance = c('s9:chance'), show = c('s9:show'), ad = c('s9:ad')

  const A = win(f, s6 - 2, us - 2), Cc = win(f, us - 2, every - 2), D = on(f, every - 2, 8)
  const counter = Math.max(0, Math.floor((f - use) * 2.3))
  const grid = Array.from({ length: 100 }, (_, i) => ({ x: 340 + (i % 10) * 36, y: 560 + Math.floor(i / 10) * 52 }))
  const lit95 = Math.min(95, Math.max(0, Math.floor((f - n95 + 6) * 6)))
  const crowd: Beat[] = [[s6 - 2, 'phone', 'neutral']]
  return (
    <g>
      <NightWorld f={f} id="ga-def" />
      {/* # A+B) the settings card nobody touches */}
      {A > 0.001 && <g opacity={A}>
        <g transform={`translate(${CX} 720) scale(${pop(f, s6 - 2)})`}>
          <rect x={-330} y={-300} width={660} height={560} rx={36} fill="rgba(0,0,0,0.35)" transform="translate(10 14)" />
          <rect x={-330} y={-300} width={660} height={560} rx={36} fill="#F7F5FF" />
          <text x={-280} y={-220} fill={INKD} style={TXT(56, 3)}>SETTINGS</text>
          <rect x={-280} y={-190} width={560} height={4} fill="#DCD6F2" />
          <text x={-280} y={-120} fill="#5E6587" style={TXT(38, 3)}>{f >= engine ? 'SEARCH ENGINE' : 'DEFAULTS'}</text>
          {['GOOGLE', 'OTHER', 'OTHER'].map((t, k) => <g key={k} transform={`translate(0 ${-50 + k * 96})`}>
            <rect x={-280} y={-38} width={560} height={76} rx={18} fill={k === 0 ? '#E3EAFF' : '#EFEDF7'} />
            <text x={-250} y={14} fill={k === 0 ? COBALT : '#A7A3BF'} style={TXT(44, 3)}>{t}</text>
            {k === 0 && <g transform="translate(230 0)"><circle r={26} fill={COBALT} /><path d="M-12 0 L-3 10 L13 -10" fill="none" stroke={WHITE} strokeWidth={7} strokeLinecap="round" /></g>}
          </g>)}
          {/* # the cobweb over the choice: never changed */}
          <g opacity={on(f, never, 12)} transform="translate(200 -60)">
            {[0, 30, 60, 90, 120, 150].map((a) => <line key={a} x1={0} y1={0} x2={Math.cos((a * Math.PI) / 180) * 120} y2={Math.sin((a * Math.PI) / 180) * 120} stroke="#8E89AE" strokeWidth={2} />)}
            {[40, 80, 120].map((r) => <path key={r} d={`M${r} 0 Q${r * 0.7} ${r * 0.5} ${r * 0.5} ${r * 0.87} Q0 ${r * 0.8} ${-r * 0.5} ${r * 0.87} Q${-r * 0.8} ${r * 0.4} ${-r} 0`} fill="none" stroke="#8E89AE" strokeWidth={2} opacity={on(f, change + r / 8, 10)} />)}
          </g>
          {/* # a search counter that climbs, day after day */}
          <g opacity={on(f, use, 6)} transform="translate(0 200)">
            <text textAnchor="middle" fill={COBALT} style={TXT(46, 2)}>{`SEARCHES: ${counter.toLocaleString('en-US')}`}</text>
          </g>
        </g>
        {/* # people below, phones in hand */}
        {[0, 1, 2, 3].map((k) => <g key={k} opacity={on(f, people + k * 3, 6)}>
          <Person f={f} who={['investor', 'hero', 'investorF', 'buyer'][k]} beats={crowd} x={160 + k * 230} y={FLOOR + 40} s={0.4} />
        </g>)}
        {/* # calendar flipping: day after day */}
        <g opacity={on(f, day - 4, 6)} transform="translate(820 360)">
          <rect x={-80} y={-70} width={160} height={150} rx={14} fill={WHITE} />
          <rect x={-80} y={-70} width={160} height={42} rx={14} fill={CORAL} />
          <text y={58} textAnchor="middle" fill={INKD} style={TXT(78)}>{1 + Math.max(0, Math.floor((f - day) / 4)) % 31}</text>
          {f > day && <rect x={-80} y={-28} width={160} height={108} fill={WHITE} opacity={1 - ((f - day) % 4) / 4} transform={`translate(0 ${-((f - day) % 4) * 6})`} />}
        </g>
        <Glint f={f} at={ready} x={300} y={540} col={HONEY} />
        <Glint f={f} at={phone} x={720} y={560} col={LILAC} />
        <Glint f={f} at={settings} x={760} y={430} col={LILAC} />
        <Glint f={f} at={day2} x={900} y={300} col={WHITE} />
      </g>}
      {/* # C) nine in ten, ninety-five in a hundred */}
      {Cc > 0.001 && <g opacity={Cc}>
        <g opacity={1 - on(f, phones, 10)}>
          <Pill x={CX} y={500} t="US SEARCHES" col={PLUM} size={46} s={pop(f, us)} />
          {Array.from({ length: 10 }, (_, i) => <Dot key={i} x={95 + i * 90} y={820} s={2.0 * pop(f, handles + i * 0.6)} col={f >= n9 + i * 1.5 && i < 9 ? COBALT : i === 9 && f >= n10 ? CORAL : LILAC} />)}
          <g opacity={on(f, n10, 6)}><text x={CX} y={1010} textAnchor="middle" fill={WHITE} style={TXT(120)}>9 IN 10</text></g>
        </g>
        <g opacity={on(f, phones, 8)}>
          <rect x={290} y={480} width={420} height={600} rx={56} fill="#20243C" stroke={LILAC} strokeWidth={6} />
          {grid.map((p, i) => <circle key={i} cx={p.x + 4} cy={p.y + 6} r={13} fill={i < lit95 ? COBALT : i >= 95 && f >= n100 ? CORAL : '#4A4470'} />)}
          <g opacity={on(f, n100, 6)}><text x={CX} y={1190} textAnchor="middle" fill={WHITE} style={TXT(96)}>95 IN 100 ON PHONES</text></g>
        </g>
      </g>}
      {/* # D) every search, a chance to show an ad */}
      {D > 0.001 && <g opacity={D}>
        {[0, 1, 2, 3].map((k) => <Person key={k} f={f} who={['investor', 'hero', 'investorF', 'buyer'][k]} beats={crowd} x={160 + k * 230} y={FLOOR + 40} s={0.4} />)}
        {Array.from({ length: 8 }, (_, i) => { const t0 = every + i * 7, t = (f - t0) / 40
          if (t < 0) return null
          const x = 160 + (i % 4) * 230 + 40, y = lerp(980, 520 + (i % 3) * 120, Math.min(1, t * 1.4))
          const adOn = on(f, Math.max(chance, t0 + 18), 6)
          return <g key={i} transform={`translate(${x} ${y}) scale(${pop(f, t0)})`}>
            <rect x={-80} y={-34} width={160} height={68} rx={34} fill={WHITE} />
            <circle cx={-46} cy={-2} r={12} fill="none" stroke={INKD} strokeWidth={5} />
            <rect x={-26} y={-8} width={80} height={14} rx={7} fill="#B6B2CC" />
            <g opacity={adOn} transform={`translate(70 -40) scale(${pop(f, Math.max(chance, t0 + 18))})`}><rect x={-38} y={-24} width={76} height={48} rx={10} fill={HONEY} /><text y={14} textAnchor="middle" fill={INKD} style={TXT(38)}>AD</text></g>
          </g> })}
        <Glint f={f} at={searches} x={500} y={700} col={WHITE} />
        <Glint f={f} at={show} x={760} y={600} col={HONEY} />
        <Glint f={f} at={ad} x={300} y={560} col={HONEY} />
      </g>}
      <Vig id="ga-def" k={0.3} />
      <Headline f={f} ink={WHITE} lines={[[s6, 'STEP 1', LILAC, 120], [never, 'NOBODY CHANGES IT', WHITE, 100], [day, 'DAY AFTER DAY', WHITE, 110], [us, 'GOOGLE HANDLES…', WHITE, 104], [every, 'EVERY SEARCH = AN AD', HONEY, 96]]} />
    </g>
  )
}

export const GA_DEFAULT = makePiece('ga-default', 'Step one on a plum evening: a big white SETTINGS card shows SEARCH ENGINE with GOOGLE ticked and two greyed OTHER options; a cobweb spins over the choice nobody changes while four people below hold their phones; a coral calendar flips day after day and a SEARCHES counter climbs; ten people in a row turn cobalt nine at a time (9 IN 10), then a phone outline fills with a 10 by 10 grid of dots, 95 cobalt (95 IN 100 ON PHONES); search bubbles rise from the crowd and each pops a gold AD tag.', {
  canvas: 'tall', mood: 'dark', Component: Default,
  beats: ["s6", "s6:most", "s6:people", "s6:never", "s6:change", "s6:settings", "s7:engine", "s7:ready", "s7:phone", "s7:use", "s7:day", "s7:day#2", "s8:us", "s8:handles", "s8:9", "s8:10", "s8:phones", "s8:95", "s8:100", "s9:every", "s9:searches", "s9:chance", "s9:show", "s9:ad"],
  sfx: [['s6:never', 'whoosh', 0.15], ['s8:9', 'pop', 0.2], ['s8:95', 'pop', 0.2], ['s9:ad', 'pop', 0.2]] })
