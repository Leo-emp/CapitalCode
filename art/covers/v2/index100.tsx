// ============================================================
// COVER — "Where Your 100 Dollars in an Index Fund Really Goes" (Short), owner 2026-11-15.
// Mixed style (hero + brand objects + scene): our hero, shocked, watches his $100
// fly away into 5 giant brand towers (NVIDIA tallest, crowned), while a crowd of
// tiny buildings in front gets one coin each. Story of the Short: $38 of every $100
// goes to just 10 companies; NVIDIA ≈ $7.50, the average company ≈ 13¢.
// Drawn once on 9:16 with all art inside y 240–1680 (TikTok/IG grid crop);
// rendered twice with different logo spots (like Good Debt):
//   ix100-fb  → logo top-left (YouTube Shorts + FB/IG, full 1080×1920)
//   ix100-tt  → logo at y 270, then cropped to y 240–1680 (TikTok 1080×1440)
// ============================================================
import React from 'react'
import { CoverCanvas, Glow } from '../kit'
import { Emblem } from '../../logo/Emblem'
import { v2, Bg, Sign, Stamp, Coin, Bill, P, INK } from './kit'
import { CloseUp, Shock, Flying } from './scene'
import { Arrow } from '../words'

// # one giant company tower: body colour, lit windows, brand sign on the roof
const Tower: React.FC<{ x: number; w: number; top: number; base: number; body: string; win: string; name: string; signBg: string; signFg: string; mark?: React.ReactNode }> =
  ({ x, w, top, base, body, win, name, signBg, signFg, mark }) => {
    const cols = 3, rows = Math.floor((base - top - 150) / 62)
    return <g strokeLinejoin="round">
      {/* # body + a darker side for depth */}
      <rect x={x - w / 2} y={top} width={w} height={base - top} fill={body} stroke={INK} strokeWidth={8} />
      <rect x={x + w / 2 - w * 0.22} y={top + 4} width={w * 0.22 - 4} height={base - top - 8} fill="#000000" opacity={0.22} />
      {/* # window grid */}
      {Array.from({ length: rows * cols }, (_, k) => {
        const c = k % cols, r = Math.floor(k / cols)
        return <rect key={k} x={x - w / 2 + 18 + c * ((w - 36) / cols)} y={top + 130 + r * 62} width={(w - 36) / cols - 14} height={34} rx={4} fill={win} opacity={(k * 7) % 5 === 0 ? 0.35 : 0.95} />
      })}
      {/* # brand sign on the roof */}
      <rect x={x - w / 2 - 14} y={top - 4} width={w + 28} height={96} rx={14} fill={signBg} stroke={INK} strokeWidth={8} />
      {mark ?? <text x={x} y={top + 72} textAnchor="middle" style={{ font: `400 ${Math.min(76, (w + 10) / name.length * 1.7)}px "Bebas Neue"`, letterSpacing: 2 }} fill={signFg}>{name}</text>}
    </g>
  }

// # a tiny "other company" building with one coin floating over it
const Tiny: React.FC<{ x: number; base: number; h: number; c: string }> = ({ x, base, h, c }) => (
  <g>
    <rect x={x - 26} y={base - h} width={52} height={h} fill={c} stroke={INK} strokeWidth={5} />
    <rect x={x - 14} y={base - h + 14} width={10} height={12} fill="#FFE7A8" /><rect x={x + 4} y={base - h + 14} width={10} height={12} fill="#FFE7A8" />
    <Coin x={x} y={base - h - 34} r={18} t="¢" />
  </g>
)

const Scene: React.FC<{ logoY: number }> = ({ logoY }) => (
  <CoverCanvas canvas="tall" emblem="none">
    {/* # sky: deep blue night city with a gold glow behind the giants */}
    <Bg c="tall" id="ix1" top="#1E3C8A" bottom="#0A1230" rays={{ x: 540, y: 820, color: '#FFD45A', o: 0.12 }} vig={0.35} />
    <Glow id="ix1g" x={540} y={1000} r={560} color="#FFC23A" opacity={0.4} />
    {/* # back ground the giants stand on */}
    <rect x={0} y={1390} width={1080} height={530} fill="#14204A" stroke={INK} strokeWidth={8} />

    {/* # the 5 giants (left → right), NVIDIA tallest in the middle */}
    <Tower x={135} w={190} top={930} base={1400} body="#C9CED6" win="#5A6272" name="APPLE" signBg="#FFFFFF" signFg={INK} />
    <Tower x={335} w={180} top={850} base={1400} body="#2B2F36" win="#7FBA00" name="MICROSOFT" signBg="#FFFFFF" signFg="#2B2F36"
      mark={<g>{[['#F25022', 0, 0], ['#7FBA00', 1, 0], ['#00A4EF', 0, 1], ['#FFB900', 1, 1]].map(([c, i, j], k) =>
        <rect key={k} x={335 - 38 + Number(i) * 40} y={850 + 8 + Number(j) * 40} width={36} height={36} fill={String(c)} />)}</g>} />
    <Tower x={745} w={180} top={880} base={1400} body="#232F3E" win="#FF9900" name="AMAZON" signBg="#FF9900" signFg="#111111" />
    <Tower x={945} w={170} top={960} base={1400} body="#0866FF" win="#BFD7FF" name="META" signBg="#FFFFFF" signFg="#0866FF" />
    <Tower x={540} w={220} top={760} base={1400} body="#111411" win="#76B900" name="NVIDIA" signBg="#76B900" signFg="#0B0F08" />
    {/* # NVIDIA's crown + its share of your $100 */}
    <P id="crown" x={540} y={712} s={130} />
    <Stamp x={540} y={1215} t="$7.50" size={100} fill="#FFFFFF" ring={INK} r={-6} />
    {/* # cash piling up at the giants' feet */}
    <P id="cash-stack" x={300} y={1395} s={150} /><P id="cash-stack" x={540} y={1400} s={190} /><P id="cash-stack" x={790} y={1395} s={150} />

    {/* # your $100 flying out of the hero's hands into the giants */}
    <Flying pts={[[285, 1250, -24], [350, 1110, -12], [470, 1015, 10]]} s={0.6} />
    <Arrow name="gone" from={[250, 1320]} to={[520, 1080]} bend={-0.3} color="#FFE04A" width={22} />

    {/* # the crowd of tiny "other" companies in front, one coin each */}
    <rect x={0} y={1640} width={1080} height={280} fill="#2A3A6A" stroke={INK} strokeWidth={8} />
    {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={40 + k * 190} y={1780} width={110} height={16} rx={8} fill="#FFE04A" opacity={0.6} />)}
    {[[360, 70, '#5A6A9A'], [430, 95, '#4A5A8A'], [500, 60, '#6A7AAA'], [570, 85, '#5A6A9A'], [640, 65, '#4A5A8A'], [710, 100, '#6A7AAA'],
      [780, 70, '#5A6A9A'], [850, 90, '#4A5A8A'], [920, 60, '#6A7AAA'], [990, 80, '#5A6A9A'], [1060, 66, '#4A5A8A']].map(([x, h, c], k) =>
      <Tiny key={k} x={Number(x)} base={1645} h={Number(h)} c={String(c)} />)}
    <Sign x={720} y={1475} w={560} h={84} bg="#FFFFFF" t="490 OTHERS: 13¢ EACH" fg="#B3261E" size={58} r={-2} />

    {/* # our hero, full body, shocked — a last $100 bill slipping from his hand */}
    <Glow id="ix1h" x={170} y={1480} r={240} color="#7FD4FF" opacity={0.55} />
    <CloseUp pose="shock" face="shocked" cx={170} headY={1270} headH={88} />
    <Bill x={280} y={1330} s={0.7} r={-30} />

    {/* # headline: who gets your money */}
    <Shock lines={[{ t: '10 GIANTS', size: 175 }, { t: 'TAKE $38', size: 205, color: '#FFE04A' }]} x={540} y={270} r={-2} />
    <g transform={`translate(30 ${logoY})`}><rect width={86} height={86} rx={16} fill="rgba(5,7,12,0.82)" /><g transform="translate(6 7)"><Emblem size={74} /></g></g>
  </CoverCanvas>
)
const T = 'Where Your 100 Dollars in an Index Fund Really Goes'
const CONCEPT = 'Our shocked hero watches his $100 fly into 5 giant brand towers (crowned NVIDIA tallest, $7.50) while 490 tiny companies get 13¢ each: "10 GIANTS TAKE $38".'
export const IX100_FB = { ...v2('shorts', T, 'ix100-fb', CONCEPT, () => <Scene logoY={30} />) }
export const IX100_TT = { ...v2('shorts', T, 'ix100-tt', CONCEPT, () => <Scene logoY={270} />) }
