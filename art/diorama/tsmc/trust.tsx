// ---------------------------------------------------------------- s15–s19: step three — why the rivals trust it; 70%.
// A) blueprint paper: a big padlock clicks shut on "trust". B) the founder steps in beside a stone block carved TSMC 1987
//    (MORRIS CHANG tag); a lightbulb lights on "idea" and a rule board fills: WE BUILD FOR OTHERS ✓ / WE SELL OUR OWN ✗.
// C) Nvidia and AMD walk in from both sides with locked folders marked SECRET PLAN and hand them to the builder in the
//    middle; two crossed swords between them get a cross (no competing). D) a lock plus a coin pour into a big ring that
//    fills to ≈70% of ALL CONTRACT CHIPMAKING MONEY · 2025. E) two bars: TSMC ~70% tall, SAMSUNG ~7% tiny — ≈10× SMALLER.
import React from 'react'
import { lerp, on, pop } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person, hand, type Beat } from '../aimoney/common'
import { Blueprint, Vig, Headline, Label, Coin, Cross, Glint, win, CX, FLOOR, WHITE, BLUE, BLUE2, NAVYI, MINT, MINT2, CORAL, NV, GOLD, GOLD2, SILVER, SILVER2, VIOLET, TXT } from './kit'

const Lock: React.FC<{ x: number; y: number; s?: number; o?: number; shut?: number; col?: string }> = ({ x, y, s = 1, o = 1, shut = 1, col = GOLD }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d={`M-60 ${-20 - 40 * (1 - shut)} L-60 -90 Q-60 -150 0 -150 Q60 -150 60 -90 L60 -20`} fill="none" stroke={SILVER2} strokeWidth={22} strokeLinecap="round" transform={`translate(0 ${-30 * (1 - shut)})`} />
    <rect x={-100} y={-30} width={200} height={170} rx={24} fill={col} stroke={GOLD2} strokeWidth={6} />
    <circle cy={40} r={20} fill={NAVYI} /><rect x={-7} y={46} width={14} height={40} rx={5} fill={NAVYI} />
  </g>
)
const Folder: React.FC<{ x: number; y: number; s?: number; col: string; t: string }> = ({ x, y, s = 1, col, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-90 -60 L-30 -60 L-16 -76 L90 -76 L90 60 L-90 60 Z" fill={col} stroke={WHITE} strokeWidth={4} />
    <text y={10} textAnchor="middle" fill={WHITE} style={TXT(30, 2)}>{t}</text>
    <Lock x={60} y={40} s={0.22} />
  </g>
)

const Trust: React.FC<PieceProps> = ({ f, c }) => {
  const s15 = c('s15'), why = c('s15:why'), rivals = c('s15:rivals'), trust = c('s15:trust')
  const morris = c('s16:morris'), started = c('s16:started'), tsmc = c('s16:tsmc'), built = c('s16:built'), idea = c('s16:idea'), builds = c('s16:builds'), other = c('s16:other'), never = c('s16:never'), sells = c('s16:sells'), own = c('s16:own')
  const nv = c('s17:nvidia'), amd = c('s17:amd'), hand17 = c('s17:hand'), secret = c('s17:secret'), plans = c('s17:plans'), worrying = c('s17:worrying'), turn = c('s17:turn'), compete = c('s17:compete')
  const in18 = c('s18:in'), tsmc18 = c('s18:tsmc'), trust18 = c('s18:trust'), plus = c('s18:plus'), spending = c('s18:spending'), adds = c('s18:adds'), took = c('s18:took'), n70 = c('s18:70'), money = c('s18:money'), pay = c('s18:pay'), built18 = c('s18:built')
  const biggest = c('s19:biggest'), samsung = c('s19:samsung'), n7 = c('s19:7'), roughly = c('s19:roughly'), ten = c('s19:ten'), smaller = c('s19:smaller')

  const A = win(f, s15 - 2, morris - 4), B = win(f, morris - 4, nv - 4), Cc = win(f, nv - 4, trust18 - 4), D = win(f, trust18 - 4, biggest - 6), E = on(f, biggest - 6, 8)
  const founder: Beat[] = [[morris - 4, 'idle', 'smiling'], [idea, 'pointUp', 'smiling'], [never, 'stop', 'neutral']]
  const walkL: Beat[] = [[nv - 4, 'walkA', 'smiling', 'walkB', 10], [hand17, 'offer', 'smiling'], [compete, 'idle', 'smiling']]
  const walkR: Beat[] = [[amd - 4, 'walkA', 'smiling', 'walkB', 10], [hand17, 'offer', 'smiling'], [compete, 'idle', 'smiling']]
  const mid: Beat[] = [[nv - 4, 'idle', 'neutral'], [over(c), 'receive', 'smiling'], [compete, 'crossNoA', 'neutral', 'crossNoB', 12]]
  const nx = lerp(-60, 230, on(f, nv - 4, 26)), ax = lerp(1140, 770, on(f, amd - 4, 26))
  const ring = on(f, took, 10) * 0.2 + on(f, n70 - 4, 18) * 0.5
  return (
    <g>
      <Blueprint f={f} id="ts-trust" />
      {/* # A) why the rivals trust it */}
      {A > 0.001 && <g opacity={A}>
        <Lock x={CX} y={820} s={1.6 * pop(f, s15 - 2)} shut={on(f, trust, 8)} />
        <g opacity={on(f, rivals - 4, 6)}><Label x={220} y={560} t="NVIDIA" col={NV} tc={NAVYI} size={44} s={pop(f, rivals - 4)} /><Label x={780} y={560} t="AMD" col={CORAL} size={44} s={pop(f, rivals)} /></g>
        <Glint f={f} at={why} x={CX + 140} y={600} col={GOLD} />
      </g>}
      {/* # B) 1987: one idea */}
      {B > 0.001 && <g opacity={B}>
        <Person f={f} who="owner" beats={founder} x={200} y={FLOOR} s={0.78} />
        <g opacity={on(f, morris, 6)}><Label x={200} y={780} t="MORRIS CHANG" col={NAVYI} size={42} s={pop(f, morris)} /></g>
        <g opacity={on(f, started - 2, 6)} transform={`translate(600 ${FLOOR}) scale(${pop(f, started - 2)})`}>
          <path d="M-170 0 L-150 -170 L150 -170 L170 0 Z" fill="#C9CED8" stroke={SILVER2} strokeWidth={5} />
          <text y={-96} textAnchor="middle" fill={NAVYI} style={TXT(64, 8)}>{f >= tsmc ? 'TSMC' : ''}</text>
          <text y={-34} textAnchor="middle" fill={BLUE2} style={TXT(52, 6)}>1987</text>
        </g>
        <g opacity={on(f, idea - 4, 6)} transform={`translate(230 500) scale(${pop(f, idea - 4)})`}>
          <circle r={64} fill={on(f, idea, 6) > 0.5 ? GOLD : SILVER} opacity={0.3} transform="scale(1.4)" />
          <circle r={56} fill={on(f, idea, 6) > 0.5 ? GOLD : SILVER} /><rect x={-26} y={50} width={52} height={40} rx={6} fill={SILVER2} />
        </g>
        <g opacity={on(f, builds - 4, 6)} transform={`translate(620 640) scale(${pop(f, builds - 4)})`}>
          <rect x={-250} y={-120} width={500} height={240} rx={16} fill={WHITE} stroke={BLUE} strokeWidth={5} />
          <text x={-210} y={-34} fill={NAVYI} style={TXT(44, 2)}>BUILD FOR OTHERS</text>
          <g transform="translate(190 -48)" opacity={on(f, other, 6)}><circle r={26} fill={MINT2} /><path d="M-12 0 L-3 10 L13 -10" fill="none" stroke={WHITE} strokeWidth={7} strokeLinecap="round" /></g>
          <text x={-210} y={66} fill={NAVYI} style={TXT(44, 2)} opacity={on(f, never - 4, 6)}>SELL OUR OWN CHIPS</text>
          <g transform="translate(190 52)" opacity={on(f, sells, 6)}><circle r={26} fill={CORAL} /><path d="M-10 -10 L10 10 M10 -10 L-10 10" stroke={WHITE} strokeWidth={7} strokeLinecap="round" /></g>
        </g>
        <Glint f={f} at={built} x={600} y={FLOOR - 180} col={WHITE} />
        <Glint f={f} at={own} x={810} y={700} col={CORAL} />
      </g>}
      {/* # C) secret plans handed over, no fear of competing */}
      {Cc > 0.001 && <g opacity={Cc}>
        <Person f={f} who="worker" beats={mid} x={CX} y={FLOOR} s={0.74} />
        <g opacity={on(f, nv - 4, 6)}><Label x={CX} y={720} t="TSMC" col={CORAL} size={44} /></g>
        <Person f={f} who="hero" beats={walkL} x={nx} y={FLOOR} s={0.7} o={on(f, nv - 4, 6)} />
        <Person f={f} who="buyer" beats={walkR} x={ax} y={FLOOR} s={0.7} o={on(f, amd - 4, 6)} />
        <g opacity={on(f, nv, 6)}><Label x={nx} y={740} t="NVIDIA" col={NV} tc={NAVYI} size={40} /></g>
        <g opacity={on(f, amd, 6)}><Label x={ax} y={740} t="AMD" col={CORAL} size={40} /></g>
        {/* # the folders travel to the builder */}
        <g opacity={on(f, secret - 4, 6)}>
          <Folder x={lerp(nx + 100, CX - 70, on(f, plans + 8, 16))} y={lerp(1000, 960, on(f, plans + 8, 16))} s={0.9} col={NV} t="SECRET PLAN" />
          <Folder x={lerp(ax - 100, CX + 70, on(f, plans + 8, 16))} y={lerp(1000, 900, on(f, plans + 8, 16))} s={0.9} col={CORAL} t="SECRET PLAN" />
        </g>
        <g opacity={on(f, turn - 4, 6)} transform={`translate(${CX} 540) scale(${pop(f, turn - 4)})`}>
          {[-1, 1].map((d) => <g key={d} transform={`rotate(${d * 40})`}><rect x={-10} y={-120} width={20} height={200} rx={6} fill={SILVER} stroke={SILVER2} strokeWidth={3} /><rect x={-40} y={70} width={80} height={16} rx={6} fill={GOLD2} /><rect x={-8} y={86} width={16} height={40} rx={4} fill={NAVYI} /></g>)}
          <g opacity={on(f, compete, 6)}><Cross x={0} y={0} s={1.3} /></g>
        </g>
        <Glint f={f} at={worrying} x={CX} y={700} col={GOLD} />
      </g>}
      {/* # D) trust + spending = almost 70% */}
      {D > 0.001 && <g opacity={D}>
        <Lock x={200} y={560} s={0.6 * pop(f, trust18)} o={on(f, trust18, 6)} />
        <g opacity={on(f, plus, 6) * (1 - on(f, tsmc18, 6))}><text x={CX} y={590} textAnchor="middle" fill={BLUE} style={TXT(140)}>+</text></g>
        <g opacity={on(f, spending, 6)}><Coin x={800} y={560} s={1.5 * pop(f, spending)} /></g>
        <g transform={`translate(${CX} 900) scale(${pop(f, adds - 4)})`} opacity={on(f, adds - 4, 6)}>
          <circle r={200} fill="none" stroke="#D2E6F4" strokeWidth={56} />
          <circle r={200} fill="none" stroke={CORAL} strokeWidth={56} strokeDasharray={`${2 * Math.PI * 200 * ring} 2000`} transform="rotate(-90)" strokeLinecap="round" />
          <text y={44} textAnchor="middle" fill={NAVYI} style={TXT(140)}>{f >= n70 ? '≈70%' : f >= took ? `${Math.round(ring * 100)}%` : '?'}</text>
        </g>
        <g opacity={on(f, money, 6)}><Label x={CX} y={1170} t="OF ALL CONTRACT CHIPMAKING · 2025" col={NAVYI} size={36} s={pop(f, money)} /></g>
        <Glint f={f} at={pay} x={CX + 180} y={760} col={GOLD} />
        <Glint f={f} at={in18} x={CX} y={700} col={WHITE} />
        <g opacity={on(f, tsmc18, 6)}><Label x={CX} y={560} t="TSMC" col={CORAL} size={50} s={pop(f, tsmc18)} /></g>
        <Glint f={f} at={built18} x={CX - 180} y={1000} col={CORAL} />
      </g>}
      {/* # E) Samsung, about 7% — roughly ten times smaller */}
      {E > 0.001 && <g opacity={E}>
        <rect x={110} y={1180} width={780} height={8} rx={4} fill={NAVYI} />
        <rect x={180} y={1180 - lerp(0, 700, on(f, biggest - 6, 16))} width={240} height={lerp(0, 700, on(f, biggest - 6, 16))} rx={10} fill={CORAL} />
        <text x={300} y={1150 - 700 * on(f, biggest - 6, 16)} textAnchor="middle" fill={NAVYI} style={TXT(64)}>TSMC ≈70%</text>
        <rect x={580} y={1180 - lerp(0, 70, on(f, n7 - 4, 12))} width={240} height={lerp(0, 70, on(f, n7 - 4, 12))} rx={8} fill={BLUE} opacity={on(f, samsung - 4, 6)} />
        <g opacity={on(f, samsung - 4, 6)}><text x={700} y={1080} textAnchor="middle" fill={NAVYI} style={TXT(60)}>{f >= n7 ? 'SAMSUNG ≈7%' : 'SAMSUNG'}</text></g>
        <g opacity={on(f, ten, 6)}><Label x={700} y={700} t="≈10× SMALLER" col={BLUE} size={58} s={pop(f, ten)} /></g>
        <Glint f={f} at={roughly} x={700} y={900} col={GOLD} />
        <Glint f={f} at={smaller} x={700} y={1110} col={WHITE} />
      </g>}
      <Vig id="ts-trust" k={0.15} />
      <Headline f={f} lines={[[s15, 'STEP 3', BLUE, 120], [trust, 'WHY RIVALS TRUST IT', NAVYI, 100], [idea, 'ONE IDEA', NAVYI, 120], [nv, 'HAND OVER THE PLANS', NAVYI, 100], [trust18, 'IT ADDS UP', NAVYI, 120], [biggest, 'THE NEXT BIGGEST', NAVYI, 110]]} />
    </g>
  )
}
const over = (c: (k: string) => number) => c('s17:over')

export const TS_TRUST = makePiece('ts-trust', 'Step three on the blueprint paper: a big gold padlock clicks shut between NVIDIA and AMD tags; the founder (MORRIS CHANG tag) beside a pale stone block carved TSMC 1987, a lightbulb lights and a white rule board fills BUILD FOR OTHERS (green tick) and SELL OUR OWN CHIPS (coral cross); Nvidia and AMD walk in from both sides with locked SECRET PLAN folders and hand them to the TSMC builder in the middle while two crossed swords get a coral cross; a padlock plus a gold coin fill a big coral ring to ≈70% (OF ALL CONTRACT CHIPMAKING · 2025); last two bars, TSMC ≈70% tall coral and SAMSUNG ≈7% tiny blue (≈10× SMALLER).', {
  canvas: 'tall', mood: 'light', Component: Trust,
  beats: ["s15", "s15:why", "s15:rivals", "s15:trust", "s16:morris", "s16:started", "s16:tsmc", "s16:built", "s16:idea", "s16:builds", "s16:other", "s16:never", "s16:sells", "s16:own", "s17:nvidia", "s17:amd", "s17:hand", "s17:secret", "s17:plans", "s17:worrying", "s17:turn", "s17:compete", "s18:in", "s18:tsmc", "s18:trust", "s18:plus", "s18:spending", "s18:adds", "s18:took", "s18:70", "s18:money", "s18:pay", "s18:built", "s19:biggest", "s19:samsung", "s19:7", "s19:roughly", "s19:ten", "s19:smaller", "s17:over"],
  sfx: [['s15:trust', 'click', 0.3], ['s16:idea', 'ding', 0.25], ['s16:sells', 'pop', 0.2], ['s17:compete', 'thud', 0.2], ['s18:70', 'pop', 0.25], ['s19:ten', 'pop', 0.25]] })
