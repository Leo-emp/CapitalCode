// ---------------------------------------------------------------- s51–s55: OpenAI, ChatGPT, the 2022 slump, the rush
// A) s51     an engineer wheels a DGX-1 crate up to a small lab building (OPENAI · 2016) and hands it over.
// B) s52     six years on: a big cloud full of glowing chips; out of it rises a chat bubble — ChatGPT, 2022.
// C) s53–s54 night chart: the line falls about two thirds from the 2021 high to October 2022; your jar rides down,
//            then on ChatGPT day its tag reads ≈ $675,000.
// D) s55     a skyline of big tech towers; one by one each raises a CHIPS? sign; lime chip crates stream toward them.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { EXTRA } from './extra'
import { Headline, Person } from '../aimoney/common'
import { Chip, Floor, Jar, Line, Mark, Room, Tag, X, XDefs, XGrain, BB, G, cues, fadeIn, scene } from './kit'

const K = {
  sixteen51: 's51:sixteen', gave51: 's51:gave', dgx51: 's51:dgx1', computer51: 's51:computer', lab51: 's51:lab', openai51: 's51:openai',
  six52: 's52:six', released52: 's52:released', chatgpt52: 's52:chatgpt', thousands52: 's52:thousands', cloud52: 's52:cloud',
  terrible53: 's53:terrible', before53: 's53:before', stock53: 's53:stock', october53: 's53:october', fallen53: 's53:fallen', thirds53: 's53:thirds', high53: 's53:high',
  day54: 's54:day', thousand54: 's54:thousand', worth54: 's54:worth', seventyfive54: 's54:seventyfive',
  every55: 's55:every', company55: 's55:company', own55: 's55:own', needed55: 's55:needed', same55: 's55:same',
}
const Crate: React.FC<{ x: number; y: number; s?: number; o?: number; label?: string }> = ({ x, y, s = 1, o = 1, label }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={170} ry={14} fill="#000" opacity={0.15} />
    <rect x={-150} y={-220} width={300} height={220} rx={10} fill={X.char} />
    {[0, 1, 2, 3].map((k) => <rect key={k} x={-126} y={-196 + k * 48} width={252} height={34} rx={5} fill={X.charL} />)}
    {[0, 1, 2, 3].map((k) => <rect key={k} x={-110} y={-188 + k * 48} width={120} height={18} rx={4} fill={X.lime} opacity={0.8} />)}
    {label && <text x={0} y={-236} textAnchor="middle" fill={X.ink} style={BB(46, 3)}>{label}</text>}
  </g>
)
const Tower: React.FC<{ x: number; w: number; h: number; col: string; o?: number }> = ({ x, w, h, col, o = 1 }) => (
  <g opacity={o}>
    <rect x={x - w / 2} y={G - h} width={w} height={h} fill={col} />
    {Array.from({ length: Math.floor(h / 70) * 3 }, (_, k) => <rect key={k} x={x - w / 2 + 22 + (k % 3) * ((w - 44) / 3)} y={G - h + 30 + Math.floor(k / 3) * 70} width={(w - 44) / 3 - 16} height={34} rx={4} fill="#fff" opacity={0.45} />)}
  </g>
)

const Chat: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s52') - 4, BC = c('s53') - 4, CD = c('s55') - 4
  const A = scene(f, -20, AB), B = scene(f, AB, BC), C = scene(f, BC, CD), D = fadeIn(f, CD)
  const roll = easeInOut(span(f, t.gave51 - 4, t.computer51 + 6))
  const bubble = on(f, t.chatgpt52 - 2, 12)
  const fall = span(f, t.stock53 - 2, t.thirds53 + 6)
  const PTS: [number, number][] = [[260, 420], [520, 520], [760, 700], [980, 760], [1160, 650]]
  const p = f < t.day54 - 2 ? fall * 0.75 : 0.75 + 0.25 * span(f, t.day54 - 2, t.day54 + 12)
  const n = (PTS.length - 1) * p, i = Math.min(PTS.length - 2, Math.floor(n)), u = n - i
  const tip = [lerp(PTS[i][0], PTS[i + 1][0], u), lerp(PTS[i][1], PTS[i + 1][1], u)]
  const towers: [number, number, number, string][] = [[220, 230, 520, '#8FB3CC'], [520, 260, 640, '#C9B6D9'], [830, 220, 480, '#E7B9A5'], [1110, 250, 600, '#A9CDB8'], [1400, 230, 540, '#E8D39C'], [1700, 260, 660, '#B4C1D6']]
  return (
    <g>
      <XDefs />
      {/* ---------------- A) the first DGX-1 to a small lab ---------------- */}
      {A > 0 && <g opacity={A}>
        <Room />
        <g opacity={on(f, t.lab51 - 6, 8)}>
          <rect x={1330} y={G - 380} width={440} height={380} fill={X.paperL} stroke={X.paperDD} strokeWidth={5} />
          <rect x={1310} y={G - 420} width={480} height={50} rx={8} fill={X.char} />
          <text x={1550} y={G - 383} textAnchor="middle" fill="#fff" style={BB(40, 6)}>OPENAI · 2016</text>
          <rect x={1490} y={G - 220} width={120} height={220} rx={6} fill={X.charL} />
          {[1380, 1680].map((x) => <rect key={x} x={x - 50} y={G - 320} width={100} height={80} rx={6} fill={X.skyL} stroke={X.paperDD} strokeWidth={4} />)}
        </g>
        <Person f={f} who="worker" beats={[[0, 'carry', 'smiling'], [t.computer51, 'offer', 'smiling'], [t.openai51 + 6, 'thumbsUp', 'smiling']]} x={lerp(300, 700, roll)} y={1060} s={0.8} />
        <Crate x={lerp(560, 1000, roll)} y={G} s={0.85} label="DGX-1" o={on(f, t.dgx51 - 4, 8)} />
        <Tag x={lerp(560, 1000, roll)} y={G + 70} text="A COMPUTER MADE FOR AI" size={34} bg={X.ink} o={on(f, t.computer51, 8)} />
      </g>}

      {/* ---------------- B) the cloud and the chat bubble ---------------- */}
      {B > 0 && <g opacity={B}>
        <Room />
        <g transform="translate(960 700)" opacity={on(f, t.thousands52 - 6, 10)}>
          {[[-330, 0, 190], [-120, -70, 230], [130, -60, 220], [340, 10, 180], [0, 60, 260]].map(([x, y, r], k) => <circle key={k} cx={x} cy={y} r={r} fill="#E9EEF3" stroke="#C9D3DD" strokeWidth={5} />)}
          {Array.from({ length: 30 }, (_, k) => <rect key={k} x={-420 + (k % 10) * 86} y={-60 + Math.floor(k / 10) * 70} width={56} height={46} rx={6} fill={X.char} stroke={X.lime} strokeWidth={3} opacity={on(f, t.thousands52 + (k % 10) * 2, 6) * (0.7 + 0.3 * Math.sin(f / 6 + k))} />)}
          <Tag x={0} y={230} text="THOUSANDS OF NVIDIA CHIPS" size={38} bg={X.limeD} o={on(f, t.thousands52 + 6, 8)} />
          <Tag x={0} y={300} text="IN MICROSOFT'S CLOUD" size={34} bg={X.ink} o={on(f, t.cloud52, 8)} />
        </g>
        <g transform={`translate(960 ${lerp(520, 330, bubble)}) scale(${0.6 + 0.4 * bubble})`} opacity={bubble}>
          <path d="M-330 -90 Q-330 -150 -270 -150 L270 -150 Q330 -150 330 -90 L330 50 Q330 110 270 110 L-120 110 L-200 170 L-190 110 L-270 110 Q-330 110 -330 50 Z" fill="#fff" stroke={X.ink} strokeWidth={6} />
          <text y={0} textAnchor="middle" fill={X.ink} style={BB(110, 3)}>CHATGPT</text>
          <text y={80} textAnchor="middle" fill={X.inkL} style={BB(46, 6)}>NOVEMBER 2022</text>
        </g>
        <Tag x={300} y={330} text="6 YEARS LATER" size={42} bg={X.ink} o={on(f, t.six52, 8)} />
      </g>}

      {/* ---------------- C) the 2022 slump and ChatGPT day ---------------- */}
      {C > 0 && <g opacity={C}>
        <Floor />
        {[['NOV 2021', 260], ['OCT 2022', 980], ['NOV 30, 2022', 1160]].map(([y, x], k) => <text key={k} x={x as number} y={950} textAnchor="middle" fill="#8E96A6" style={BB(36)} opacity={k === 0 ? on(f, t.before53, 8) : on(f, k === 1 ? t.october53 : t.day54, 8)}>{y}</text>)}
        <Line pts={PTS} p={p} color={f < t.day54 - 2 ? X.coral : X.lime} w={10} />
        <Jar x={tip[0]} y={tip[1] - 24} s={0.5} fill={f >= t.day54 ? 0.6 : 0.9 - fall * 0.6} label={f >= t.seventyfive54 - 2 ? '≈ $675,000' : ''} />
        <g opacity={on(f, t.thirds53 - 2, 8)}><path d="M1010 420 L1050 420 L1050 760 L1010 760" stroke={X.coral} strokeWidth={8} fill="none" /><text x={1090} y={620} fill={X.coral} style={BB(80)}>≈ −2/3</text></g>
        <Tag x={1500} y={420} text="CHATGPT DAY" size={44} bg={X.limeD} o={on(f, t.day54, 8)} />
      </g>}

      {/* ---------------- D) every big company wants chips ---------------- */}
      {D > 0 && <g opacity={D}>
        <rect width={1920} height={G} fill="url(#gx-sky)" /><rect y={G} width={1920} height={180} fill="#B9A57E" />
        {towers.map(([x, w, h, col], k) => <g key={k}><Tower x={x} w={w} h={h} col={col} o={on(f, t.every55 - 4 + k * 3, 8)} />
          <g opacity={on(f, t.own55 + k * 4, 8)}><rect x={x - 4} y={G - h - 130} width={8} height={130} fill={X.char} /><rect x={x - 90} y={G - h - 190} width={180} height={70} rx={10} fill="#fff" stroke={X.ink} strokeWidth={4} /><text x={x} y={G - h - 140} textAnchor="middle" fill={X.ink} style={BB(40)}>CHIPS?</text></g>
        </g>)}
        {f >= t.needed55 && Array.from({ length: 6 }, (_, k) => { const q = ((f - t.needed55) / 40 + k / 6) % 1, tx = towers[k][0]
          return <g key={k} transform={`translate(${lerp(960, tx, q)} ${lerp(1060, G - 40, q)}) scale(0.35)`}><Chip x={0} y={0} lit={1} /></g> })}
        <Tag x={960} y={1010} text="ALL NEEDED THE SAME THING" size={44} bg={X.limeD} o={on(f, t.same55, 8)} />
      </g>}

      <Headline f={f} lines={[[c('s51'), '2016', X.ink, 120], [t.chatgpt52, 'CHATGPT', X.ink, 120], [c('s53'), 'BUT FIRST, A TERRIBLE YEAR', X.white, 100], [c('s55'), 'THE RUSH', X.ink, 120]]} />
      <Mark f={f} at={(EXTRA['gx-chatgpt'] ?? []).map(c)} />
      <XGrain />
    </g>
  )
}

export const GX_CHATGPT = makePiece('gx-chatgpt', 'OpenAI and ChatGPT: an engineer wheels a DGX-1 crate (a computer made for AI) to a small lab building marked OPENAI · 2016 and hands it over; six years later a big cloud full of glowing chips (thousands of Nvidia chips in Microsoft\'s cloud) with a CHATGPT · NOVEMBER 2022 chat bubble rising out of it; a night chart where the line falls about two thirds from Nov 2021 to Oct 2022 with your jar riding down, then on ChatGPT day its tag reads ≈ $675,000; a skyline of big tech towers each raising a CHIPS? sign while chips stream toward them — all needed the same thing', {
  mood: 'light', Component: Chat, beats: [...Object.values(K), ...(EXTRA['gx-chatgpt'] ?? [])],
  sfx: [['s52:chatgpt', 'pop', 0.08]] })
