// ---------------------------------------------------------------- s10–s14: step two — where most of the power goes.
// A) the data-centre night: one big hall cut open into rooms that light up in turn — a small CHATBOT ANSWERS room, then a
//    much bigger TRAINING AI room, then VIDEO, APPS, CLOUD. B) a giant power meter spins to 415 TWh (2024) with a world pie
//    beside it showing a thin 1.5% slice. C) a skyline of lit homes stretching to the horizon: ≈ 40 MILLION US HOMES, A YEAR.
// D) the chips glow coral with heat shimmer; big cooling fans spin up and a gauge shows UP TO 30%+ JUST FOR COOLING.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { DCNight, Vig, Headline, Tag, Hall, House, Glint, win, CX, FLOOR, WHITE, VOLT, CYAN, CYAN2, CORAL, MINT, INK, INK2, TXT } from './kit'

const Where: React.FC<PieceProps> = ({ f, c }) => {
  const s10 = c('s10'), most = c('s10:most'), goes = c('s10:goes')
  const chatbot = c('s11:chatbot'), only = c('s11:only'), job = c('s11:job'), trains = c('s11:trains'), models = c('s11:models'), videos = c('s11:videos'), apps = c('s11:apps'), cloud = c('s11:cloud'), much = c('s11:much')
  const used = c('s12:used'), n415 = c('s12:415'), twh = c('s12:terawatthours'), n15 = c('s12:15'), worlds = c("s12:world's"), electricity = c('s12:electricity')
  const enough = c('s13:enough'), n40 = c('s13:40'), million = c('s13:million'), homes = c('s13:homes'), year = c('s13:year')
  const chips = c('s14:chips'), hot = c('s14:hot'), some = c('s14:some'), n30 = c('s14:30'), cooling = c('s14:cooling'), down = c('s14:down')

  const A = win(f, s10 - 2, c('s12') - 4), B = win(f, c('s12') - 4, c('s13') - 4), Cc = win(f, c('s13') - 4, c('s14') - 4), D = on(f, c('s14') - 4, 8)
  const rooms: [number, string, number, number, number, number][] = [[chatbot, 'CHATBOT ANSWERS', 110, 520, 280, 180], [trains, 'TRAINING AI', 410, 520, 480, 340], [videos, 'VIDEO', 110, 720, 280, 140], [apps, 'APPS', 110, 880, 280, 140], [cloud, 'CLOUD', 410, 880, 480, 140]]
  const needle = lerp(-120, 60, on(f, n415 - 6, 24))
  const skyline = Math.min(120, Math.max(0, Math.floor((f - enough) * 2)))
  const fan = on(f, cooling - 6, 16)
  return (
    <g>
      <DCNight f={f} id="ae-where" />
      {/* # A) many jobs, chatbots are just one */}
      {A > 0.001 && <g opacity={A}>
        <rect x={90} y={500} width={820} height={540} rx={16} fill="#0B2230" stroke={CYAN2} strokeWidth={6} opacity={on(f, s10 - 2, 6)} />
        {rooms.map(([at, t, x, y, w, h], k) => <g key={k} opacity={on(f, at - 4, 6)}>
          <rect x={x} y={y} width={w} height={h} rx={10} fill={k === 1 ? '#1C4A60' : '#143849'} stroke={k === 0 ? VOLT : CYAN} strokeWidth={4} />
          {Array.from({ length: Math.floor(w / 60) }, (_, r) => <rect key={r} x={x + 16 + r * 60} y={y + 40} width={40} height={h - 70} rx={4} fill="#1F4F66" />)}
          <text x={x + w / 2} y={y + 34} textAnchor="middle" fill={k === 0 ? VOLT : WHITE} style={TXT(k === 1 ? 46 : 36, 3)}>{t}</text>
        </g>)}
        <g opacity={on(f, only, 6) * (1 - on(f, trains - 4, 6))}><Tag x={250} y={1110} t="ONLY ONE JOB" col={VOLT} size={44} s={pop(f, only)} /></g>
        <g opacity={on(f, much, 6)}><Tag x={CX} y={1110} t="AND MUCH MORE" col={CYAN} size={44} s={pop(f, much)} /></g>
        <Glint f={f} at={most} x={CX} y={560} col={CYAN} />
        <Glint f={f} at={goes} x={CX + 200} y={700} col={WHITE} />
        <Glint f={f} at={job} x={250} y={600} col={VOLT} />
        <Glint f={f} at={models} x={650} y={700} col={CYAN} />
      </g>}
      {/* # B) 415 TWh, 1.5% of the world's electricity */}
      {B > 0.001 && <g opacity={B}>
        <g transform={`translate(330 820) scale(${pop(f, c('s12') - 4)})`}>
          <circle r={220} fill="#0B2230" stroke={CYAN} strokeWidth={10} />
          {Array.from({ length: 9 }, (_, k) => <line key={k} x1={Math.sin(((-120 + k * 30) * Math.PI) / 180) * 180} y1={-Math.cos(((-120 + k * 30) * Math.PI) / 180) * 180} x2={Math.sin(((-120 + k * 30) * Math.PI) / 180) * 205} y2={-Math.cos(((-120 + k * 30) * Math.PI) / 180) * 205} stroke={CYAN2} strokeWidth={6} />)}
          <line x1={0} y1={0} x2={Math.sin((needle * Math.PI) / 180) * 170} y2={-Math.cos((needle * Math.PI) / 180) * 170} stroke={VOLT} strokeWidth={12} strokeLinecap="round" />
          <circle r={20} fill={VOLT} />
          <text y={130} textAnchor="middle" fill={WHITE} style={TXT(70)}>{f >= n415 ? '415 TWh' : 'TWh'}</text>
        </g>
        <g opacity={on(f, used, 6)}><Tag x={330} y={540} t="DATA CENTRES · 2024" col={CYAN} size={38} /></g>
        <g transform="translate(780 820)" opacity={on(f, n15 - 4, 8)}>
          <circle r={140} fill="#2A4A5C" />
          <path d={`M0 0 L0 -140 A140 140 0 0 1 ${Math.sin(0.094) * 140} ${-Math.cos(0.094) * 140} Z`} fill={VOLT} />
          <text y={210} textAnchor="middle" fill={WHITE} style={TXT(46)}>{f >= worlds ? 'OF THE WORLD' : ''}</text>
        </g>
        <g opacity={on(f, n15, 6)}><Tag x={780} y={620} t="≈ 1.5%" size={56} s={pop(f, n15)} /></g>
        <Glint f={f} at={twh} x={330} y={900} col={VOLT} />
        <Glint f={f} at={electricity} x={780} y={760} col={CYAN} />
      </g>}
      {/* # C) ≈ 40 million US homes */}
      {Cc > 0.001 && <g opacity={Cc}>
        {Array.from({ length: skyline }, (_, i) => { const row = Math.floor(i / 15), col = i % 15, s = 0.8 - row * 0.09
          return <House key={i} x={70 + col * 62 + (row % 2) * 30} y={FLOOR - row * 70} s={s} lit={1} /> })}
        <g opacity={on(f, n40, 6)}><Tag x={CX} y={560} t="≈ 40 MILLION US HOMES" size={56} s={pop(f, n40)} /></g>
        <g opacity={on(f, year, 6)}><Tag x={CX} y={660} t="FOR A WHOLE YEAR" col={CYAN} size={40} /></g>
        <Glint f={f} at={million} x={CX + 300} y={600} col={VOLT} />
        <Glint f={f} at={homes} x={CX - 300} y={FLOOR - 200} col={VOLT} />
      </g>}
      {/* # D) hot chips, a lot of power just for cooling */}
      {D > 0.001 && <g opacity={D}>
        <Hall x={CX} y={FLOOR} s={1.1} f={f * (1 + 2 * fan)} heat={on(f, hot - 4, 10) * (1 - fan * 0.6)} />
        <g opacity={on(f, hot, 6) * (1 - on(f, cooling, 6))}><Tag x={CX} y={560} t="HOT CHIPS" col={CORAL} tc={WHITE} size={56} s={pop(f, hot)} /></g>
        <g opacity={on(f, n30, 6)} transform={`translate(${CX} 560)`}>
          <rect x={-300} y={-50} width={600} height={100} rx={20} fill="#0B2230" stroke={CYAN} strokeWidth={6} />
          <rect x={-280} y={-30} width={lerp(0, 0.3 * 560, on(f, n30, 16))} height={60} rx={12} fill={CYAN} />
          <text x={140} y={20} textAnchor="middle" fill={WHITE} style={TXT(50)}>30%+ COOLING</text>
        </g>
        <g opacity={on(f, some, 6)}><Tag x={CX} y={460} t="IN SOME DATA CENTRES" col={INK} tc={WHITE} size={32} /></g>
        <Glint f={f} at={chips} x={CX - 200} y={FLOOR - 200} col={CORAL} />
        <Glint f={f} at={down} x={CX + 230} y={FLOOR - 440} col={CYAN} />
      </g>}
      <Vig id="ae-where" k={0.3} />
      <Headline f={f} ink={WHITE} lines={[[s10, 'STEP 2: WHERE IT GOES', CYAN, 100], [c('s12'), 'ALL DATA CENTRES', WHITE, 110], [c('s13'), 'THAT MUCH POWER…', WHITE, 110], [c('s14'), 'AND THE HEAT', CORAL, 120]]} />
    </g>
  )
}

export const AE_WHERE = makePiece('ae-where', 'Step two in the navy data-centre night: a big hall cut open into rooms that light up in turn, a small yellow-edged CHATBOT ANSWERS room (ONLY ONE JOB), a much bigger TRAINING AI room, then VIDEO, APPS and CLOUD rooms (AND MUCH MORE); a giant cyan power dial whose needle swings to 415 TWh (DATA CENTRES · 2024) beside a world pie with a thin ≈ 1.5% yellow slice (OF THE WORLD); a skyline of lit little houses filling row after row (≈ 40 MILLION US HOMES, FOR A WHOLE YEAR); last a server hall whose chips glow coral with heat shimmer (HOT CHIPS) while cooling fans spin faster and a gauge fills to 30%+ COOLING (IN SOME DATA CENTRES).', {
  canvas: 'tall', mood: 'dark', Component: Where,
  beats: ["s10", "s10:most", "s10:goes", "s11:chatbot", "s11:only", "s11:job", "s11:trains", "s11:models", "s11:videos", "s11:apps", "s11:cloud", "s11:much", "s12:used", "s12:415", "s12:terawatthours", "s12:15", "s12:world's", "s12:electricity", "s13:enough", "s13:40", "s13:million", "s13:homes", "s13:year", "s14:chips", "s14:hot", "s14:some", "s14:30", "s14:cooling", "s14:down", "s12", "s13", "s14"],
  sfx: [['s11:trains', 'pop', 0.2], ['s12:415', 'riser', 0.15], ['s13:40', 'ding', 0.2], ['s14:hot', 'whoosh', 0.15], ['s14:cooling', 'swish', 0.2]] })
