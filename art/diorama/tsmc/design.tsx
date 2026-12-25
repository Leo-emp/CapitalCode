// ---------------------------------------------------------------- s5–s10: step one — designing vs making; the builder is TSMC.
// A) blueprint paper split in two by a dashed line: a pencil on the left (DESIGN), a wrench on the right (MAKE).
// B) a house: on the left the plan draws itself (architect), on the right a builder stacks bricks and the walls rise.
// C) Nvidia the architect (a green NVIDIA tag) draws a chip plan, folds it into a paper plane and sends it off; a factory
//    with an NVIDIA sign fades in and gets a cross ("doesn't own the factories"). D) the plane lands at a big white fab with a
//    coral TSMC sign on a green island marked TAIWAN. E) more paper planes fly in, one per name: AMD, GOOGLE, AMAZON,
//    MICROSOFT. F) a ring gauge fills to ≈100% of AI DATA-CENTER CHIPS; beside it a memory stick tagged MEMORY: OTHER MAKERS.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person, hand, type Beat } from '../aimoney/common'
import { Blueprint, Vig, Headline, Label, Plan, Fab, Island, Cross, Glint, win, flyTo, CX, FLOOR, WHITE, BLUE, BLUE2, NAVYI, MINT, MINT2, CORAL, NV, GOLD, SILVER, SILVER2, VIOLET, TXT } from './kit'

const PlanePaper: React.FC<{ x: number; y: number; r?: number; s?: number; col?: string }> = ({ x, y, r = 0, s = 1, col = BLUE }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-60 0 L60 -24 L-20 30 Z" fill={col} stroke={WHITE} strokeWidth={3} /><path d="M-20 30 L60 -24 L-6 10 Z" fill={BLUE2} />
  </g>
)

const Design: React.FC<PieceProps> = ({ f, c }) => {
  const s5 = c('s5'), designing = c('s5:designing'), making = c('s5:making'), two = c('s5:two'), different = c('s5:different'), jobs = c('s5:jobs')
  const think = c('s6:think'), house = c('s6:house'), architect = c('s6:architect'), draws = c('s6:draws'), plans = c('s6:plans'), builder = c('s6:builder'), puts = c('s6:puts'), walls = c('s6:walls')
  const nv = c('s7:nvidia'), arch7 = c('s7:architect'), draws7 = c('s7:draws'), sends = c('s7:sends'), out = c('s7:out'), built = c('s7:built'), own = c('s7:own'), factories = c('s7:factories')
  const builder8 = c('s8:builder'), tsmc = c('s8:tsmc'), taiwan = c('s8:taiwan')
  const only = c('s9:only'), builds = c('s9:builds'), amd = c('s9:amd'), custom = c('s9:custom'), google = c('s9:google'), amazon = c('s9:amazon'), microsoft = c('s9:microsoft')
  const analyst = c('s10:analyst'), share = c('s10:share'), essentially = c('s10:essentially'), n100 = c('s10:100'), exception = c('s10:exception'), memory = c('s10:memory')

  const A = win(f, s5 - 2, think - 2), B = win(f, think - 2, nv - 2), Cc = win(f, nv - 2, builder8 - 6), Dd = win(f, builder8 - 6, analyst - 4), F = on(f, analyst - 4, 8)
  const bricks = Math.max(0, Math.min(24, Math.floor((f - builder) / 2.2)))
  const archB: Beat[] = [[nv - 2, 'idle', 'smiling'], [draws7, 'type', 'thinking'], [sends, 'point', 'smiling'], [own, 'shrug', 'neutral']]
  const [px, py, pt] = flyTo(f, sends, [340, 640], [1000, 380], 26, 140)
  const [lx, ly, lt] = flyTo(f, builder8 - 6, [-60, 420], [520, 880], 24, 80)
  const flyers: [number, string][] = [[amd, 'AMD'], [google, 'GOOGLE'], [amazon, 'AMAZON'], [microsoft, 'MICROSOFT']]
  const gauge = on(f, share, 10) * 0.3 + on(f, n100 - 6, 16) * 0.7
  return (
    <g>
      <Blueprint f={f} id="ts-des" />
      {/* # A) two different jobs */}
      {A > 0.001 && <g opacity={A}>
        <line x1={CX} y1={420} x2={CX} y2={FLOOR} stroke={BLUE} strokeWidth={5} strokeDasharray="16 14" opacity={on(f, two, 8)} />
        <g opacity={on(f, designing - 2, 6)} transform={`translate(270 780) rotate(${-30 + 8 * Math.sin(f / 5)}) scale(${pop(f, designing - 2)})`}>
          <rect x={-24} y={-200} width={48} height={330} rx={6} fill={GOLD} /><path d="M-24 130 L0 200 L24 130 Z" fill="#F4D7A8" /><path d="M-8 178 L0 200 L8 178 Z" fill={NAVYI} /><rect x={-24} y={-230} width={48} height={40} rx={6} fill={CORAL} />
        </g>
        <g opacity={on(f, making - 2, 6)} transform={`translate(740 780) rotate(${30 + 10 * Math.sin(f / 4)}) scale(${pop(f, making - 2)})`}>
          <rect x={-20} y={-60} width={40} height={260} rx={10} fill={SILVER2} /><path d="M-70 -120 Q-80 -180 -30 -200 L-30 -140 L30 -140 L30 -200 Q80 -180 70 -120 Q50 -60 0 -60 Q-50 -60 -70 -120 Z" fill={SILVER} stroke={SILVER2} strokeWidth={5} />
        </g>
        <g opacity={on(f, designing, 6)}><Label x={270} y={1080} t="DESIGN" col={BLUE} size={56} /></g>
        <g opacity={on(f, making, 6)}><Label x={740} y={1080} t="MAKE" col={NAVYI} size={56} /></g>
        <Glint f={f} at={different} x={CX} y={600} col={GOLD} />
        <Glint f={f} at={jobs} x={CX} y={900} col={BLUE} />
      </g>}
      {/* # B) the architect draws, the builder builds */}
      {B > 0.001 && <g opacity={B}>
        <g opacity={on(f, house - 4, 6)} transform={`translate(270 760) scale(${pop(f, house - 4)})`}>
          <rect x={-180} y={-180} width={360} height={360} rx={12} fill={BLUE} stroke={WHITE} strokeWidth={4} />
          <path d="M-110 40 L-110 120 L110 120 L110 40 L0 -60 Z" fill="none" stroke={WHITE} strokeWidth={6} strokeDasharray={`${900 * span(f, draws, plans + 20)} 900`} strokeLinejoin="round" />
          <rect x={-24} y={60} width={48} height={60} fill="none" stroke={WHITE} strokeWidth={4} opacity={on(f, plans, 6)} />
        </g>
        <g opacity={on(f, architect, 6)}><Label x={270} y={1040} t="ARCHITECT" col={BLUE} size={46} s={pop(f, architect)} /></g>
        {/* # the builder's walls rise brick by brick */}
        <g transform="translate(740 1180)">
          {Array.from({ length: bricks }, (_, i) => { const row = Math.floor(i / 4), col = i % 4
            return <rect key={i} x={-160 + col * 80 + (row % 2) * 40 - (row % 2 && col === 3 ? 40 : 0)} y={-row * 44} width={76} height={40} rx={4} fill={CORAL} stroke="#B9483D" strokeWidth={3} /> })}
          <g opacity={on(f, walls, 6)}><path d="M-190 -264 L0 -400 L190 -264 Z" fill={NAVYI} /></g>
        </g>
        <g opacity={on(f, builder, 6)}><Label x={740} y={560} t="BUILDER" col={NAVYI} size={46} s={pop(f, builder)} /></g>
        <Glint f={f} at={puts} x={740} y={900} col={GOLD} />
        <Glint f={f} at={think} x={CX} y={500} col={BLUE} />
      </g>}
      {/* # C) Nvidia is the architect — it sends the plans out */}
      {Cc > 0.001 && <g opacity={Cc}>
        <Person f={f} who="hero" beats={archB} x={160} y={FLOOR} s={0.74} />
        <g opacity={on(f, nv, 6)}><Label x={160} y={700} t="NVIDIA" col={NV} tc={NAVYI} size={46} s={pop(f, nv)} /></g>
        <g opacity={(1 - on(f, sends, 6))}><Plan x={420} y={660} s={0.9 * pop(f, arch7 - 4)} o={on(f, arch7 - 4, 6)} title="CHIP PLAN" draw={span(f, draws7, draws7 + 26)} /></g>
        {f >= sends && pt < 1 && <PlanePaper x={px} y={py} r={-14} s={1.3} />}
        <g opacity={on(f, built - 4, 6)} transform={`translate(720 ${FLOOR}) scale(${0.7 * pop(f, built - 4)})`}>
          <rect x={-200} y={-260} width={400} height={260} rx={12} fill={SILVER} stroke={SILVER2} strokeWidth={6} />
          <rect x={-150} y={-380} width={70} height={130} fill={SILVER2} /><rect x={40} y={-350} width={70} height={100} fill={SILVER2} />
          <rect x={-130} y={-200} width={260} height={70} rx={8} fill={NV} /><text y={-150} textAnchor="middle" fill={NAVYI} style={TXT(52, 4)}>NVIDIA</text>
          <g opacity={on(f, own, 6)}><Cross x={0} y={-150} s={1.6} /></g>
        </g>
        <g opacity={on(f, factories, 6)}><Label x={720} y={800} t="NO FACTORIES OF ITS OWN" col={CORAL} size={40} s={pop(f, factories)} /></g>
        <Glint f={f} at={out} x={900} y={420} col={WHITE} />
      </g>}
      {/* # D+E) the builder: TSMC in Taiwan — and everyone's plans fly in */}
      {Dd > 0.001 && <g opacity={Dd}>
        <Island x={CX} y={FLOOR - 60} s={1.0 * pop(f, builder8 - 6)} o={on(f, builder8 - 6, 6)} f={f} />
        <Fab x={CX} y={FLOOR - 120} s={0.9 * pop(f, builder8 - 4)} o={on(f, builder8 - 4, 6)} f={f} lit={on(f, builds, 20)} />
        {f >= builder8 - 6 && lt < 1 && <PlanePaper x={lx} y={ly} r={20} s={1.2} col={NV} />}
        {flyers.map(([at, name], k) => { const [x, y, t] = flyTo(f, at - 2, [k % 2 ? 1120 : -80, 420 + k * 70], [CX + (k - 1.5) * 90, 880], 22, 100)
          return <g key={k}>{f >= at - 2 && t < 1 && <PlanePaper x={x} y={y} r={k % 2 ? 200 : 20} s={1.1} col={[CORAL, BLUE, GOLD, VIOLET][k]} />}
            <g opacity={on(f, at, 6)}><Label x={[230, 770, 230, 770][k]} y={[480, 480, 600, 600][k]} t={name} col={[CORAL, BLUE, GOLD, VIOLET][k]} tc={k === 2 ? NAVYI : WHITE} size={42} s={pop(f, at)} /></g></g> })}
        <g opacity={on(f, only, 6) * (1 - on(f, amd, 6))}><Label x={CX} y={540} t="NOT ONLY NVIDIA" col={NV} tc={NAVYI} size={46} s={pop(f, only)} /></g>
        <g opacity={on(f, custom, 6)}><Label x={CX} y={720} t="CUSTOM AI CHIPS" col={NAVYI} size={40} s={pop(f, custom)} /></g>
        <Glint f={f} at={tsmc} x={CX + 230} y={FLOOR - 470} col={WHITE} />
        <Glint f={f} at={taiwan} x={CX - 100} y={FLOOR - 30} col={MINT} />
      </g>}
      {/* # F) essentially 100% of AI data-center chips — except memory */}
      {F > 0.001 && <g opacity={F}>
        <g transform={`translate(${CX - 60} 760) scale(${pop(f, analyst - 4)})`}>
          <circle r={230} fill="none" stroke={PAPER(f)} strokeWidth={60} />
          <circle r={230} fill="none" stroke={MINT2} strokeWidth={60} strokeDasharray={`${2 * Math.PI * 230 * gauge} 2000`} transform="rotate(-90)" strokeLinecap="round" />
          <text y={40} textAnchor="middle" fill={NAVYI} style={TXT(140)}>{f >= n100 ? '≈100%' : `${Math.round(gauge * 100)}%`}</text>
          <text y={110} textAnchor="middle" fill={BLUE} style={TXT(40, 3)}>AI DATA-CENTER CHIPS</text>
        </g>
        <g opacity={on(f, essentially, 6)}><Label x={CX - 60} y={430} t="ONE ANALYST'S ESTIMATE" col={BLUE} size={40} /></g>
        <g opacity={on(f, memory - 4, 6)} transform={`translate(830 ${lerp(1260, 1000, on(f, memory - 4, 14))}) scale(${pop(f, memory - 4)})`}>
          <rect x={-60} y={-160} width={120} height={300} rx={10} fill="#2D6A4F" stroke={WHITE} strokeWidth={4} />
          {[0, 1, 2, 3].map((k) => <rect key={k} x={-40} y={-140 + k * 66} width={80} height={46} rx={4} fill={NAVYI} />)}
          {Array.from({ length: 8 }, (_, k) => <rect key={k} x={-56 + k * 14} y={140} width={8} height={20} fill={GOLD} />)}
        </g>
        <g opacity={on(f, exception, 6)}><Label x={790} y={1210} t="EXCEPT MEMORY" col={CORAL} size={40} s={pop(f, exception)} /></g>
      </g>}
      <Vig id="ts-des" k={0.15} />
      <Headline f={f} lines={[[s5, 'STEP 1', BLUE, 120], [two, 'TWO DIFFERENT JOBS', NAVYI, 100], [think, 'THINK OF A HOUSE', NAVYI, 104], [nv, 'NVIDIA = ARCHITECT', NAVYI, 100], [builder8, 'THE BUILDER: TSMC', CORAL, 100], [analyst, 'ESSENTIALLY ALL', NAVYI, 110]]} />
    </g>
  )
}
const PAPER = (_f: number) => '#D2E6F4'

export const TS_DESIGN = makePiece('ts-design', 'Step one on sky-blue blueprint paper with a white grid: a dashed line splits the page, a swaying yellow pencil (DESIGN) on the left and a silver wrench (MAKE) on the right; a blue house plan draws itself line by line (ARCHITECT) while a builder\'s coral brick walls rise and get a navy roof (BUILDER); Nvidia the architect with a green NVIDIA tag draws a CHIP PLAN and sends it off as a paper plane while a silver factory with a green NVIDIA sign gets a coral cross (NO FACTORIES OF ITS OWN); the plane lands at a big white fab with a coral TSMC sign on a green island TAIWAN with ripples, and more paper planes fly in one per name, AMD, GOOGLE, AMAZON, MICROSOFT (NOT ONLY NVIDIA, CUSTOM AI CHIPS); a mint ring gauge fills to ≈100% AI DATA-CENTER CHIPS (ONE ANALYST\'S ESTIMATE) beside a green memory stick (EXCEPT MEMORY).', {
  canvas: 'tall', mood: 'light', Component: Design,
  beats: ["s5", "s5:designing", "s5:making", "s5:two", "s5:different", "s5:jobs", "s6:think", "s6:house", "s6:architect", "s6:draws", "s6:plans", "s6:builder", "s6:puts", "s6:walls", "s7:nvidia", "s7:architect", "s7:draws", "s7:sends", "s7:out", "s7:built", "s7:own", "s7:factories", "s8:builder", "s8:tsmc", "s8:taiwan", "s9:only", "s9:builds", "s9:amd", "s9:custom", "s9:google", "s9:amazon", "s9:microsoft", "s10:analyst", "s10:share", "s10:essentially", "s10:100", "s10:exception", "s10:memory"],
  sfx: [['s6:walls', 'thud', 0.2], ['s7:sends', 'swish', 0.25], ['s7:own', 'thud', 0.2], ['s8:tsmc', 'pop', 0.25], ['s9:amd', 'swish', 0.15], ['s9:microsoft', 'swish', 0.15], ['s10:100', 'ding', 0.25]] })
