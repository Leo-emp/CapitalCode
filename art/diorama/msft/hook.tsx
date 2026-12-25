// ---------------------------------------------------------------- s1–s11: the hook
// A) s1–s4   your desk: a laptop wakes on "Microsoft"; a work email, a video call and a job-profile card pop on their
//            words; coins drop on "paid"; little game cubes stack into a house on "Minecraft"; on "one company" thin
//            threads run from every object to one cardboard building (ONE COMPANY).
// B) s5–s7   the laptop with our window drawing (WINDOWS tag); a big $100 bill on the desk; on "five" a thin 5% slice
//            slides out (WINDOWS + DEVICES); on "ninety-five" the big rest gets a drawn question mark.
// C) s8–s9   you think (Person); a coin tower rises to ALMOST $4 TRILLION; on "underneath" a cobalt slab slides under a
//            phone, a laptop and a game pad — the company is the layer below them.
// D) s10–s11 the road of the video across the desk: two friends, a handshake deal, a gavel with a crack, a phone that
//            slips behind, and an arrow climbing back up, each lighting on its word.
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person } from '../aimoney/common'
import { Mini } from '../../rig/Mini'
import { Arrow, BB, Block, Cash, Coin, Defs, Desk, Doc, G, Gavel, Grain, K, KitBox, Laptop, Mark, Phone, Shade, Tag, cues, easeInOut, easeOut, fadeIn, lerp, on, pop, scene, span, clamp01 } from './kit'

const M = {
  used1: 's1:used', microsoft1: 's1:microsoft', notice1: 's1:notice',
  email2: 's2:email', video2: 's2:video', linkedin2: 's2:linkedin', paid2: 's2:paid',
  house3: 's3:house', building3: 's3:building', minecraft3: 's3:minecraft',
  belong4: 's4:belong', one4: 's4:one', company4: 's4:company',
  think5: 's5:think', windows5: 's5:windows', laptop5: 's5:laptop',
  windows6: 's6:windows', devices6: 's6:devices', five6: 's6:five', hundred6: 's6:hundred',
  other7: 's7:other', ninetyfive7: 's7:ninetyfive',
  thinking8: 's8:thinking', matter8: 's8:matter', pay8: 's8:pay',
  worth9: 's9:worth', four9: 's9:four', trillion9: 's9:trillion', underneath9: 's9:underneath', screen9: 's9:screen',
  computers10: 's10:computers', okay10: 's10:okay',
  friends11: 's11:friends', program11: 's11:program', deal11: 's11:deal', court11: 's11:court', split11: 's11:split', behind11: 's11:behind', back11: 's11:back', again11: 's11:again',
}
const EXTRA: string[] = ["s5:thing","s6:full","s6:plus","s6:made","s9:because","s9:got","s10:know","s11:two#2"]

// # little game cubes (our own drawing): grass-top cubes that stack into a tiny house
export const Cubes: React.FC<{ x: number; y: number; s?: number; p: number }> = ({ x, y, s = 1, p }) => p <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`}><Shade x={0} y={0} w={300} />
    {[[-90, 0], [0, 0], [90, 0], [-45, 1], [45, 1], [0, 2]].map(([cx, row], k) => { const q = clamp01(p * 6 - k); return q > 0 && <g key={k} transform={`translate(${cx} ${-row * 84 - 84 + (1 - q) * -60})`} opacity={q}><rect x={-42} y={0} width={84} height={84} fill={row === 2 ? K.tomato : '#9A6B43'} /><rect x={-42} y={0} width={84} height={22} fill={row === 2 ? K.tomatoD : '#6FB35A'} /><rect x={-42} y={0} width={84} height={84} fill="none" stroke="#000" strokeOpacity={0.15} strokeWidth={4} /></g> })}
  </g>
)
// # a game pad
export const Pad: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-120 -40 Q-150 -40 -160 0 L-170 60 Q-170 90 -140 90 Q-120 90 -100 60 L100 60 Q120 90 140 90 Q170 90 170 60 L160 0 Q150 -40 120 -40 Z" fill="#3B3F4C" />
    <rect x={-110} y={-6} width={60} height={18} rx={4} fill="#fff" opacity={0.8} /><rect x={-89} y={-27} width={18} height={60} rx={4} fill="#fff" opacity={0.8} />
    {[[80, -14, K.sage], [110, 8, K.tomato], [50, 8, K.cobaltL], [80, 30, K.mustard]].map(([cx, cy, col], k) => <circle key={k} cx={cx as number} cy={cy as number} r={12} fill={col as string} />)}</g>
)

const Hook: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, M)
  const AB = c('s5') - 4, BC = c('s8') - 4, CD = c('s10') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = fadeIn(f, CD)
  const items: [number, number, React.ReactNode][] = [
    [230, t.email2, <Doc key="m" x={0} y={0} kind="mail" />],
    [470, t.video2, <Doc key="v" x={0} y={0} kind="call" />],
    [1290, t.linkedin2, <Doc key="l" x={0} y={0} kind="profile" />],
  ]
  const thread = easeInOut(span(f, t.one4 - 2, t.company4 + 14))
  const slice = easeInOut(span(f, t.five6 - 4, t.five6 + 16))
  const tower = easeOut(span(f, t.worth9 - 4, t.trillion9 + 6))
  const slab = easeInOut(span(f, t.underneath9 - 4, t.underneath9 + 16))
  const stops: [number, number, string][] = [[t.friends11, 300, 'friends'], [t.deal11, 620, 'deal'], [t.court11, 940, 'court'], [t.behind11, 1260, 'behind'], [t.back11, 1580, 'back']]
  return (
    <g>
      <Defs />
      {/* ---------------- A) everyday Microsoft on your desk ---------------- */}
      {A > 0 && <g opacity={A}>
        <Desk f={f} />
        <Laptop x={830} y={G} s={0.9} f={f} o={on(f, t.microsoft1 - 4, 10)} />
        <circle cx={830} cy={G - 180} r={260} fill="url(#mw-glow)" opacity={on(f, t.notice1, 10) * 0.5 * (1 - on(f, t.email2 - 4, 10))} />
        {thread > 0 && <g>
          {[[230, 400], [470, 400], [1290, 440], [830, 560], [1680, 620]].map(([x, y], k) => <path key={k} d={k === 4 ? `M${x} ${y} Q${x} 330 1130 330` : `M${x} ${y} Q${(x + 960) / 2} ${y - 360} 960 330`} stroke={K.tomato} strokeWidth={5} fill="none" strokeDasharray={900} strokeDashoffset={900 * (1 - thread)} opacity={0.85} />)}
          <Tag x={960} y={300} text="ONE COMPANY" size={60} bg={K.ink} o={on(f, t.company4 - 2, 8)} />
        </g>}
        {items.map(([x, a, node], k) => <g key={k} transform={`translate(${x} ${k === 2 ? 560 : 520}) scale(${0.85 * pop(f, a - 2, 12)})`} opacity={on(f, a - 2, 8)}>{node}</g>)}
        {[0, 1, 2].map((k) => { const p = easeOut(span(f, t.paid2 - 2 + k * 3, t.paid2 + 14 + k * 3)); return p > 0 && <Coin key={k} x={960 + (k - 1) * 90} y={lerp(240, 400, p)} r={36} o={p * (1 - on(f, t.house3 - 4, 8))} /> })}
        <Cubes x={1680} y={G} s={0.75} p={easeOut(span(f, t.building3 - 4, t.minecraft3 + 10))} />
      </g>}

      {/* ---------------- B) Windows is only $5 of every $100 ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <Desk f={f} />
        <g opacity={1 - on(f, t.windows6 - 6, 10)}>
          <Laptop x={960} y={G} s={1.1} f={f} />
          <Tag x={960} y={420} text="WINDOWS" size={64} bg={K.cobaltD} o={on(f, t.windows5 - 2, 8)} />
        </g>
        {f >= t.windows6 - 8 && <g opacity={on(f, t.windows6 - 6, 10)}>
          <g transform="translate(960 640)">
            <rect x={-560} y={-170} width={1064} height={340} rx={20} fill="#000" opacity={0.12} transform="translate(10 14)" />
            <rect x={-560 + 1120 * 0.05 * slice * 0} y={-170} width={1120 * (1 - 0.05)} height={340} rx={20} fill={K.sage} />
            <rect x={-540} y={-150} width={1120 * 0.95 - 40} height={300} rx={14} fill="none" stroke="#fff" strokeWidth={6} opacity={0.6} />
            <g opacity={1 - on(f, t.ninetyfive7 - 2, 6)}><circle cx={-60} cy={0} r={110} fill={K.sageL} opacity={0.6} /><text x={-60} y={44} textAnchor="middle" fill={K.sageD} style={BB(150)}>$</text></g>
            <text x={-420} y={-90} fill="#fff" style={BB(70)}>100</text>
            <g transform={`translate(${lerp(0, 160, slice)} ${lerp(0, -40, slice)})`}><rect x={1120 * 0.95 - 560} y={-170} width={1120 * 0.05 + 2} height={340} rx={8} fill={K.cobalt} /></g>
            <Tag x={420} y={-260} text="$5: WINDOWS + DEVICES" size={48} bg={K.cobaltD} o={on(f, t.five6 + 4, 8)} />
            <g opacity={on(f, t.ninetyfive7 - 2, 8)} transform={`translate(-60 0) scale(${pop(f, t.ninetyfive7 - 2, 12)})`}><circle r={130} fill={K.ink} /><text y={70} textAnchor="middle" fill="#fff" style={BB(220)}>?</text></g>
          </g>
          <Tag x={760} y={920} text="OF EVERY $100 IT MADE" size={44} bg={K.ink2} o={on(f, t.hundred6 - 2, 8)} />
        </g>}
      </g>}

      {/* ---------------- C) worth almost $4 trillion, under what you do on a screen ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <Desk f={f} />
        <g opacity={1 - on(f, t.underneath9 - 6, 10)}>
          <Person f={f} who="hero" beats={[[0, 'think', 'thinking'], [t.matter8, 'shrug', 'neutral'], [t.worth9, 'point', 'shocked']]} x={520} y={1045} s={0.66} />
          {Array.from({ length: 12 }, (_, k) => { const q = clamp01(tower * 12 - k); return q > 0 && <g key={k} transform={`translate(1240 ${G - 30 - k * 46})`} opacity={q}><ellipse rx={150} ry={34} cy={8} fill={K.mustardD} /><ellipse rx={150} ry={34} fill="url(#mw-gold)" /></g> })}
          <Tag x={1240} y={240} text="ALMOST $4 TRILLION" size={60} bg={K.ink} o={on(f, t.trillion9 - 2, 8)} />
        </g>
        {f >= t.underneath9 - 8 && <g opacity={on(f, t.underneath9 - 6, 10)}>
          <g transform={`translate(${lerp(-900, 0, slab)} 0)`}><rect x={260} y={G - 120} width={1400} height={100} rx={20} fill={K.cobalt} /><rect x={260} y={G - 120} width={1400} height={20} rx={10} fill="#fff" opacity={0.25} /><text x={960} y={G - 52} textAnchor="middle" fill="#fff" style={BB(56, 8)}>MICROSOFT</text></g>
          <g transform={`translate(0 ${-120 * slab})`}>
            <Phone x={560} y={G - 190} s={0.9} />
            <Laptop x={960} y={G} s={0.8} f={f} />
            <Pad x={1380} y={G - 100} s={1.1} />
          </g>
        </g>}
      </g>}

      {/* ---------------- D) the road of the video ---------------- */}
      {Ds > 0 && <g opacity={Ds}>
        <Desk f={f} window={false} />
        <path d="M150 660 Q560 540 960 620 T1780 540" stroke={K.oakD} strokeWidth={14} fill="none" strokeDasharray="30 22" opacity={0.6} />
        <Person f={f} who="hero" beats={[[0, 'present', 'smiling'], [t.okay10, 'thumbsUp', 'smiling']]} x={960} y={1045} s={0.5} o={1 - on(f, t.friends11 - 6, 10)} />
        {stops.map(([a, x, kind], k) => { const o = on(f, a - 2, 8), s = pop(f, a - 2, 12); return o > 0 && <g key={k} transform={`translate(${x} ${[600, 540, 600, 540, 500][k]}) scale(${0.82 * s})`} opacity={o}>
          <circle r={190} fill="#fff" opacity={0.75} />
          {kind === 'friends' && <g><Mini look="max" x={-60} y={150} scale={0.7} frame={f} seed={11} /><Mini look="zoe" x={60} y={150} scale={0.7} frame={f} seed={12} /><g transform="translate(0 -40) scale(0.3)"><KitBox x={0} y={0} f={f} alive={1} /></g></g>}
          {kind === 'deal' && <g><rect x={-120} y={-80} width={240} height={160} rx={14} fill="#fff" stroke={K.ink} strokeWidth={6} /><text y={20} textAnchor="middle" fill={K.sageD} style={BB(80)}>$</text><path d="M-90 110 L90 110" stroke={K.ink} strokeWidth={6} /></g>}
          {kind === 'court' && <g><Gavel x={0} y={60} s={1.1} p={on(f, a + 4, 10)} /><path d="M-20 -150 L10 -90 L-20 -40 L15 20" stroke={K.ink} strokeWidth={8} fill="none" opacity={on(f, t.split11 - 2, 8)} /></g>}
          {kind === 'behind' && <g><Phone x={0} y={0} s={0.7} r={lerp(0, -18, on(f, a, 12))} color={K.inkL} /><path d="M60 -120 L120 -60 M120 -120 L60 -60" stroke={K.red} strokeWidth={0} /></g>}
          {kind === 'back' && <Arrow x1={-120} y1={100} x2={120} y2={-110} p={easeOut(span(f, a, a + 16))} color={K.sageD} bend={40} w={22} />}
        </g> })}
      </g>}

      <Headline f={f} lines={[[t.used1, 'YOU USED IT TODAY', K.ink, 100], [t.think5, 'WHAT MOST PEOPLE THINK', K.ink, 100], [t.windows6, 'THE SURPRISE', K.ink, 110], [t.thinking8, 'WHY IT MATTERS', K.ink, 110], [t.computers10, 'THE ROAD AHEAD', K.ink, 110]]} />
      <Mark f={f} at={EXTRA.map(c)} />
      <Grain />
    </g>
  )
}

export const MW_HOOK = makePiece('mw-hook', 'Hook: a laptop on a sunny oak desk wakes; a work email, a video-call grid and a job-profile card pop on their words, coins drop on "paid", little game cubes stack into a house on "Minecraft"; threads tie them all to ONE COMPANY; the laptop shows our window drawing (WINDOWS); a big $100 bill with a thin 5% cobalt slice sliding out ($5: WINDOWS + DEVICES, OF EVERY $100 IT MADE) and a big question mark over the rest; you think, a gold coin tower ALMOST $4 TRILLION; a cobalt MICROSOFT slab slides under a phone, a laptop and a game pad; the road of the video: two friends with a kit computer, a deal paper, a gavel with a crack, a phone tipping behind, an arrow climbing back', {
  mood: 'light', Component: Hook, beats: [...Object.values(M), ...EXTRA],
  sfx: [['s2:paid', 'coin', 0.06], ['s6:five', 'ding', 0.08]] })
