// ---------------------------------------------------------------- s43–s52: the fix came from video games
// A) s43–s44 the night workshop: the knob machine waits beside an ordinary computer chip; a snail crawls across the
//            chip and a wall clock races (far too slow).
// B) s45–s47 a 1990s TV with a game on it: its screen is a grid of dots that all light at once; a graphics card on
//            the bench below, fans spinning; on "sums" little + signs flash over every dot at the same moment.
// C) s48–s49 2012: two gaming graphics cards; a contest board of four photos (cat, car, cup, tomato) ticks one by
//            one: ALEXNET WINS; then three brass columns rise side by side: EXAMPLES, KNOBS, CHIPS.
// D) s50     a gold medal 2024 PHYSICS with name tags HINTON and HOPFIELD.
// E) s51–s52 a tomato photo turns over and becomes a birthday card for grandma.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { EXTRA } from './extra'
import { Cabinet, Chip, Mark, Medal, NightShop, Photo, RDefs, RGrain, R, Tag, Tick, Tomato, Workshop, cues, fadeIn, scene } from './kit'

const K = {
  years43: 's43:years', problem43: 's43:problem',
  turning44: 's44:turning', millions44: 's44:millions', slow44: 's44:slow', ordinary44: 's44:ordinary', chips44: 's44:chips',
  fix45: 's45:fix', video45: 's45:video', games45: 's45:games',
  graphics46: 's46:graphics', colour46: 's46:colour', dots46: 's46:dots', once46: 's46:once', sums46: 's46:sums', same46: 's46:same',
  exactly47: "s47:exactly", knobs47: 's47:knobs',
  twelve48: 's48:twelve', alexnet48: 's48:alexnet', two48: 's48:two', gaming48: 's48:gaming', cards48: 's48:cards', won48: 's48:won', contest48: 's48:contest', objects48: 's48:objects', photos48: 's48:photos',
  race49: 's49:race', examples49: 's49:examples', knobs49: 's49:knobs', chips49: 's49:chips',
  twentyfour50: 's50:twentyfour', hinton50: 's50:hinton', hopfield50: 's50:hopfield', nobel50: 's50:nobel', physics50: 's50:physics', possible50: 's50:possible',
  spot51: 's51:spot', tomato51: 's51:tomato', birthday52: 's52:birthday', grandma52: 's52:grandma',
}
const Chips: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s45') - 4, BC = c('s48') - 4, CD = c('s50') - 4, DE = c('s51') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = scene(f, CD, DE), Es = fadeIn(f, DE)
  const lit = on(f, t.once46 - 4, 6)
  const turn = easeInOut(span(f, t.birthday52 - 10, t.birthday52 + 8))
  const objs: [string, number][] = [['cat', t.contest48], ['car', t.objects48], ['cup', t.photos48 - 8], ['tomato', t.photos48]]
  return (
    <g>
      <RDefs dark />
      {A > 0 && <g opacity={A}>
        <NightShop f={f} />
        <Cabinet x={560} y={920} s={0.95} knobs={[20, -40, 60, 0, -70, 30, 45, -20].map((a, k) => a + Math.sin(f / 40 + k) * 4)} meter={0.3} />
        <g opacity={on(f, t.ordinary44 - 4, 10)} transform="translate(1340 760)">
          <ellipse cx={0} cy={150} rx={210} ry={22} fill="#000" opacity={0.3} />
          {Array.from({ length: 10 }, (_, k) => <g key={k}><rect x={-170 + k * 34} y={-170} width={10} height={30} fill={R.steel} /><rect x={-170 + k * 34} y={130} width={10} height={30} fill={R.steel} /></g>)}
          <rect x={-180} y={-140} width={360} height={270} rx={16} fill="#3A4252" /><rect x={-120} y={-90} width={240} height={170} rx={10} fill="#4C5568" />
          <text x={0} y={10} textAnchor="middle" fill={R.steel} style={{ font: '400 40px "Bebas Neue"', letterSpacing: 3 }}>ORDINARY CHIP</text>
          {/* # a snail inching across the chip */}
          <g transform={`translate(${lerp(-140, 60, span(f, t.slow44 - 10, t.chips44 + 30))} -160)`}><ellipse cx={0} cy={0} rx={50} ry={14} fill="#C9B79A" /><circle cx={10} cy={-26} r={30} fill={R.brassD} /><path d="M10 -26 m-18 0 a18 18 0 1 1 18 18" stroke={R.woodDD} strokeWidth={5} fill="none" /><path d="M-40 -4 l-14 -30 M-46 -6 l-24 -24" stroke="#C9B79A" strokeWidth={5} /></g>
        </g>
        <g opacity={on(f, t.slow44 - 4, 10)} transform="translate(1600 420)"><circle r={90} fill="#FFF7E2" stroke={R.brass} strokeWidth={10} />
          <line x1={0} y1={0} x2={Math.sin(f / 3) * 60} y2={-Math.cos(f / 3) * 60} stroke={R.ink} strokeWidth={8} strokeLinecap="round" /><line x1={0} y1={0} x2={Math.sin(f / 36) * 40} y2={-Math.cos(f / 36) * 40} stroke={R.ink} strokeWidth={10} strokeLinecap="round" /></g>
        <Tag x={1340} y={1010} text="FAR TOO SLOW" size={46} bg={R.tomato} o={on(f, t.slow44 - 2, 8)} />
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <Workshop />
        <g transform="translate(960 470)" opacity={on(f, t.fix45 - 4, 10)}>
          <rect x={-380} y={-250} width={760} height={500} rx={60} fill="url(#rk-woodH)" stroke={R.woodDD} strokeWidth={6} />
          <rect x={-330} y={-210} width={560} height={420} rx={40} fill="#1B2440" />
          {Array.from({ length: 14 * 11 }, (_, k) => { const i = k % 14, j = Math.floor(k / 14), x = -310 + i * 38, y = -195 + j * 37
            const hue = ['#E04B36', '#E8B83A', '#4E9A4A', '#3B6FB0', '#2E8C86'][(i + j * 2) % 5], plus = on(f, t.sums46 - 2, 6) * (1 - on(f, t.sums46 + 24, 8))
            return <g key={k}><rect x={x} y={y} width={30} height={30} rx={4} fill={hue} opacity={lerp(0.12, 1, lit)} />{plus > 0 && (i + j) % 2 === 0 && <text x={x + 15} y={y + 25} textAnchor="middle" fill="#fff" opacity={plus} style={{ font: '700 26px Inter' }}>+</text>}</g> })}
          <circle cx={300} cy={-80} r={24} fill="url(#rk-brass)" /><circle cx={300} cy={0} r={24} fill="url(#rk-brass)" />
        </g>
        <Chip x={960} y={880} s={0.7} f={f} spin={1 + lit * 2} label="GRAPHICS CHIP" o={on(f, t.graphics46 - 4, 10)} />
        <Tag x={1560} y={880} text="MANY SMALL SUMS AT ONCE" size={44} bg={R.teal} o={on(f, t.sums46 - 2, 8)} />
        <Tag x={360} y={880} text="JUST WHAT KNOBS NEED" size={44} bg={R.brassD} o={on(f, t.knobs47 - 2, 8)} />
      </g>}
      {Cs > 0 && <g opacity={Cs}>
        <Workshop />
        <g opacity={1 - on(f, t.race49 - 6, 8)}>
          <Chip x={420} y={520} s={0.62} f={f} label="GAMING CARD" o={on(f, t.two48 - 2, 8)} />
          <Chip x={420} y={760} s={0.62} f={f} label="GAMING CARD" o={on(f, t.two48 + 4, 8)} />
          <Tag x={420} y={940} text="2012: ALEXNET" size={50} bg={R.ink} o={on(f, t.alexnet48 - 2, 8)} />
          {objs.map(([k, a], i) => { const x = 980 + (i % 2) * 380, y = 450 + Math.floor(i / 2) * 340
            return <g key={k} opacity={on(f, t.contest48 - 4, 10)}><Photo x={x} y={y} s={0.95}>
              {k === 'cat' && <g><path d="M-60 60 q0 -90 60 -90 q60 0 60 90 Z" fill="#E8A65A" /><circle cx={0} cy={-40} r={44} fill="#E8A65A" /><path d="M-40 -70 l10 -40 l20 30 Z M40 -70 l-10 -40 l-20 30 Z" fill="#E8A65A" /><circle cx={-15} cy={-44} r={6} fill={R.ink} /><circle cx={15} cy={-44} r={6} fill={R.ink} /></g>}
              {k === 'car' && <g><rect x={-90} y={-10} width={180} height={50} rx={18} fill={R.blue} /><path d="M-50 -10 q20 -40 50 -40 q40 0 60 40 Z" fill={R.blue} /><circle cx={-50} cy={44} r={20} fill={R.ink} /><circle cx={50} cy={44} r={20} fill={R.ink} /></g>}
              {k === 'cup' && <g><path d="M-50 -50 h100 l-12 100 h-76 Z" fill="#FFFFFF" stroke={R.teal} strokeWidth={6} /><path d="M50 -30 q40 0 30 40 q-6 16 -26 16" stroke={R.teal} strokeWidth={8} fill="none" /></g>}
              {k === 'tomato' && <Tomato x={0} y={-6} r={56} />}
            </Photo><Tick x={x + 120} y={y - 110} r={34} p={span(f, a + 4, a + 14)} /></g> })}
        </g>
        {f >= t.race49 - 6 && ([['EXAMPLES', 560, t.examples49], ['KNOBS', 960, t.knobs49], ['CHIPS', 1360, t.chips49]] as [string, number, number][]).map(([n, x, a]) => { const h = lerp(40, 520, easeInOut(span(f, a - 4, a + 30)))
          return <g key={n} opacity={on(f, t.race49 - 4, 8)}><rect x={x - 110} y={880 - h} width={220} height={h} rx={14} fill="url(#rk-gold)" stroke={R.brassD} strokeWidth={4} /><text x={x} y={950} textAnchor="middle" fill="#FFF3DF" style={{ font: '400 50px "Bebas Neue"', letterSpacing: 3 }}>{n}</text><text x={x} y={860 - h} textAnchor="middle" fill={R.ink} style={{ font: '400 64px "Bebas Neue"' }} opacity={on(f, a, 8)}>MORE</text></g> })}
      </g>}
      {Ds > 0 && <g opacity={Ds}>
        <Workshop />
        <Medal x={960} y={620} s={1.4} text="2024" sub="PHYSICS" o={on(f, t.twentyfour50 - 4, 10)} />
        <Tag x={480} y={620} text="GEOFFREY HINTON" size={52} bg={R.teal} o={on(f, t.hinton50 - 2, 8)} />
        <Tag x={1440} y={620} text="JOHN HOPFIELD" size={52} bg={R.tomato} o={on(f, t.hopfield50 - 2, 8)} />
        <Tag x={960} y={960} text="NOBEL PRIZE" size={60} bg={R.ink} o={on(f, t.nobel50 - 2, 8)} />
      </g>}
      {Es > 0 && <g opacity={Es}>
        <Workshop />
        <g transform={`translate(960 580) scale(${Math.cos(turn * Math.PI) >= 0 ? Math.cos(turn * Math.PI) : -Math.cos(turn * Math.PI)} 1)`}>
          {turn < 0.5 ? <Photo x={0} y={0} s={1.6}><Tomato x={0} y={-6} r={64} /></Photo>
            : <g><rect x={-300} y={-220} width={600} height={440} rx={16} fill="#000" opacity={0.12} transform="translate(10 12)" /><rect x={-300} y={-220} width={600} height={440} rx={16} fill="#FFF6EA" stroke={R.tomato} strokeWidth={8} />
              <text x={0} y={-60} textAnchor="middle" fill={R.tomatoD} style={{ font: '400 90px "Bebas Neue"', letterSpacing: 4 }}>HAPPY BIRTHDAY</text>
              <text x={0} y={30} textAnchor="middle" fill={R.ink} opacity={on(f, t.grandma52 - 2, 8)} style={{ font: '400 72px "Bebas Neue"', letterSpacing: 4 }}>GRANDMA</text>
              <Tomato x={-200} y={130} r={40} /><Tomato x={200} y={130} r={40} kind="yellow" /><path d="M-120 140 q120 50 240 0" stroke={R.leaf} strokeWidth={10} fill="none" /></g>}
        </g>
        <Tag x={960} y={950} text="BUT HOW DOES IT WRITE?" size={52} bg={R.ink} o={on(f, t.birthday52 - 12, 8)} />
      </g>}
      <Headline f={f} lines={[[t.years43, 'A BIG PROBLEM', '#F7F1E6', 100], [t.fix45, 'THE FIX: VIDEO GAMES', R.ink, 100], [t.twelve48, 'GAMING CHIPS WIN', R.ink, 100], [t.race49, 'THE RACE IS ON', R.ink, 100], [t.twentyfour50, 'A NOBEL PRIZE', R.ink, 100], [t.spot51, 'FROM TOMATOES TO WORDS', R.ink, 100]]} />
      <Mark f={f} at={(EXTRA['rk-chips'] ?? []).map(c)} />
      <RGrain />
    </g>
  )
}

export const RK_CHIPS = makePiece('rk-chips', 'The fix came from video games: in the night workshop the knob machine waits while a snail crawls across an ordinary chip and a clock races (far too slow); a wooden 1990s TV with a game screen whose grid of coloured dots all light at once over a spinning graphics card, little + signs flashing on every dot (many small sums at once, just what knobs need); 2012: two gaming cards (AlexNet) and a contest board of four photos (cat, car, cup, tomato) each ticked; three gold columns rise: more examples, knobs, chips; a gold 2024 physics medal with Geoffrey Hinton and John Hopfield; then a tomato photo flips over into a birthday card for grandma', {
  mood: 'dark', Component: Chips, beats: [...Object.values(K), ...(EXTRA['rk-chips'] ?? [])],
  sfx: [['s46:once', 'softpop', 0.07], ['s48:won', 'ding', 0.07], ['s50:nobel', 'chime', 0.08], ['s52:birthday', 'swish', 0.07]] })
