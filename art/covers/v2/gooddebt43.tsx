// ============================================================
// COVER — "Good Debt vs Bad Debt" in 4:3 (owner 2026-11-14), scene style.
// Drawn on the 1920×1080 canvas inside the centre 1440×1080 box (x 240–1680),
// then cropped to 4:3 by temp/v2crop43.ts → new_cover_4x3.jpg in the video folder.
// Story of the Short: Zoe and Max borrow the SAME $16K — Zoe's grows (home + degree),
// Max's burns (credit card spending).
// ============================================================
import React from 'react'
import { CoverCanvas, Sky, Glow } from '../kit'
import { Emblem } from '../../logo/Emblem'
import { v2, Sign, BrandCard, INK } from './kit'
import { CloseUp, Flame, Shock, Flying } from './scene'
import { P, Stamp } from './kit'

const X0 = 240, X1 = 1680, MID = 960 // # the 4:3 box inside the wide canvas

export const GD_43 = { ...v2('shorts', 'Good Debt vs Bad Debt', 'gd43',
  'Split scene: Zoe beams on a green side as her $16K grows into a home and a degree; Max sweats on a red side as his $16K credit card burns: "SAME $16K."', () => (
  <CoverCanvas canvas="wide" emblem="none">
    {/* # left half — good debt: fresh green with sun rays */}
    <Sky canvas="wide" top="#2FD07A" bottom="#0E6A3A" id="gdL" />
    <Glow id="gdLg" x={700} y={700} r={480} color="#FFF4B0" opacity={0.45} />
    {/* # right half — bad debt: hot red with fire */}
    <defs><linearGradient id="gdR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E8342A" /><stop offset="1" stopColor="#5A0806" /></linearGradient></defs>
    <path d={`M${MID + 40} 0 L${X1 + 300} 0 L${X1 + 300} 1080 L${MID - 40} 1080 Z`} fill="url(#gdR)" />
    <Glow id="gdRg" x={1250} y={800} r={460} color="#FF8A1A" opacity={0.5} />
    {[[1080, 1000, 240], [1230, 980, 300], [1380, 1010, 220], [1560, 990, 260]].map(([x, y, h], k) => <Flame key={k} x={x} y={y} h={h} o={0.9} />)}
    {/* # the dividing slash */}
    <path d={`M${MID + 40} 0 L${MID - 40} 1080`} stroke="#FFFFFF" strokeWidth={18} />
    <path d={`M${MID + 40} 0 L${MID - 40} 1080`} stroke={INK} strokeWidth={6} />

    {/* # Zoe's $16K became a home + a degree */}
    <P id="house" x={790} y={770} s={420} />
    <P id="graduation-cap" x={640} y={560} s={240} r={-12} />
    {/* # Max's $16K became a burning credit card */}
    <BrandCard x={1150} y={720} r={12} s={0.36} a="#1B2A44" b="#C8102E" name="CREDIT" sub="$16,000" />
    <Flame x={1150} y={640} h={200} />
    <Flying pts={[[1040, 520, -20], [1270, 470, 18]]} s={0.6} />

    {/* # the two close-ups, facing the middle */}
    <CloseUp who="zoe" pose="celebrate" face="smiling" cx={430} headY={420} headH={300} sweat={false} />
    <CloseUp who="max" pose="despair" face="shocked" cx={1490} headY={420} headH={300} flip />

    <Sign x={500} y={1010} w={300} h={90} bg="#FFFFFF" t="GOOD DEBT" fg="#0E6A3A" size={66} r={-3} />
    <Sign x={1420} y={1010} w={300} h={90} bg="#FFFFFF" t="BAD DEBT" fg="#B3261E" size={66} r={3} />
    <Shock lines={[{ t: 'SAME $16K.', size: 230 }]} x={MID} y={60} r={-2} />
    {/* # channel emblem in the 4:3 box's top-left corner */}
    <g transform={`translate(${X0 + 30} 30)`}><rect width={86} height={86} rx={16} fill="rgba(5,7,12,0.82)" /><g transform="translate(6 7)"><Emblem size={74} /></g></g>
  </CoverCanvas>
)), canvas: 'wide' as const } // # drawn wide, cropped to 4:3

// ============================================================
// TikTok + Instagram version (owner 2026-11-14): 9:16, 1080×1920. Everything that matters
// sits inside the middle 3:4 (y 240–1680) that both profile grids show.
// ============================================================
export const GD_TALL = { ...v2('shorts', 'Good Debt vs Bad Debt', 'gdtall',
  'Tall split scene for TikTok/IG: Zoe beams on green with a home and a degree; Max sweats on red beside a burning $16K card: "SAME $16K."', () => (
  <CoverCanvas canvas="tall" emblem="none">
    <Sky canvas="tall" top="#2FD07A" bottom="#0E6A3A" id="gtL" />
    <Glow id="gtLg" x={280} y={1100} r={420} color="#FFF4B0" opacity={0.45} />
    <defs><linearGradient id="gtR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E8342A" /><stop offset="1" stopColor="#5A0806" /></linearGradient></defs>
    <path d="M590 0 L1080 0 L1080 1920 L490 1920 Z" fill="url(#gtR)" />
    <Glow id="gtRg" x={820} y={1300} r={420} color="#FF8A1A" opacity={0.5} />
    <path d="M590 0 L490 1920" stroke="#FFFFFF" strokeWidth={18} /><path d="M590 0 L490 1920" stroke={INK} strokeWidth={6} />

    {/* # the two close-ups */}
    <CloseUp who="zoe" pose="celebrate" face="smiling" cx={270} headY={700} headH={380} sweat={false} />
    <CloseUp who="max" pose="despair" face="shocked" cx={820} headY={700} headH={380} flip />

    {/* # Zoe's side: home + degree */}
    <P id="house" x={300} y={1390} s={560} />
    <P id="graduation-cap" x={200} y={1170} s={260} r={-12} />
    {/* # Max's side: the burning credit card */}
    <BrandCard x={800} y={1380} r={12} s={0.42} a="#1B2A44" b="#C8102E" name="CREDIT" sub="$16,000" />
    <Flame x={860} y={1260} h={150} />
    <Flying pts={[[660, 1180, -20], [960, 1140, 18]]} s={0.55} />

    {[[640, 1560, 200], [800, 1550, 230], [960, 1570, 200]].map(([x, y, h], k) => <Flame key={k} x={x} y={y} h={h} o={0.9} />)}
    <Sign x={270} y={1600} w={300} h={90} bg="#FFFFFF" t="GOOD DEBT" fg="#0E6A3A" size={66} r={-3} />
    <Sign x={820} y={1600} w={290} h={90} bg="#FFFFFF" t="BAD DEBT" fg="#B3261E" size={66} r={3} />
    <Shock lines={[{ t: 'SAME', size: 210 }, { t: '$16K.', size: 260 }]} x={540} y={250} r={-2} />
    <g transform="translate(30 270)"><rect width={86} height={86} rx={16} fill="rgba(5,7,12,0.82)" /><g transform="translate(6 7)"><Emblem size={74} /></g></g>
  </CoverCanvas>
)), }

// ============================================================
// TikTok/IG v2 (owner 2026-11-14: "something new", "don't make people too big / too up close").
// 9:16. One $16K money bag at the top splits two ways: a green arrow up a sunny hill to Zoe
// (full body, cheering by her new home + money tree); a red arrow down to Max (full body,
// slumped) by a burning credit card pit. Key art inside y 240–1680 (profile grid crop).
// ============================================================
import { Arrow } from '../words'
// # one drawing, two logo spots: TikTok is cropped to y 240–1680 so its logo sits at y 270
// (top-left after the crop); the full 9:16 FB/IG cover keeps the logo in the real top-left corner
const GDScene: React.FC<{ logoY: number }> = ({ logoY }) => (
  <CoverCanvas canvas="tall" emblem="none">
    {/* # sky: warm and bright on the left, smoky red on the right */}
    <Sky canvas="tall" top="#8FE3B0" bottom="#1E8A50" id="g2L" />
    <defs><linearGradient id="g2R" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F05A3A" /><stop offset="1" stopColor="#4A0806" /></linearGradient></defs>
    <rect x={540} y={0} width={540} height={1920} fill="url(#g2R)" />
    <Glow id="g2sun" x={200} y={950} r={360} color="#FFF4B0" opacity={0.6} />
    <Glow id="g2fire" x={880} y={1430} r={380} color="#FF8A1A" opacity={0.55} />
    <g transform="translate(0 170)">{/* # whole scene sits lower to fill the 3:4 box */}
    {/* # left: a sunny green hill; right: a dark ledge over a fire pit */}
    <path d="M0 1330 Q270 1220 560 1300 L560 1920 L0 1920 Z" fill="#2FA85E" stroke={INK} strokeWidth={8} />
    <path d="M540 1300 Q810 1220 1080 1330 L1080 1920 L540 1920 Z" fill="#3A0E0A" stroke={INK} strokeWidth={8} />
    <path d="M540 -200 L540 1920" stroke="#FFFFFF" strokeWidth={14} /><path d="M540 -200 L540 1920" stroke={INK} strokeWidth={5} />

    {/* # Zoe's side: home + money tree on the hill */}
    <P id="money-tree" x={120} y={1100} s={360} />
    <P id="house" x={420} y={1130} s={330} />
    <CloseUp who="zoe" pose="celebrate" face="smiling" cx={250} headY={760} headH={125} sweat={false} />

    {/* # Max's side: burning card + cash flying away */}
    {[[600, 1300, 160], [700, 1290, 200], [1010, 1310, 170]].map(([x, y, h], k) => <Flame key={k} x={x} y={y} h={h} />)}
    <BrandCard x={660} y={1160} r={-14} s={0.24} a="#1B2A44" b="#C8102E" name="CREDIT" sub="$16,000" />
    <Flame x={680} y={1110} h={130} />
    <Flying pts={[[1000, 880, 16], [960, 1040, -20], [1020, 1180, 24]]} s={0.5} />
    <CloseUp who="max" pose="despair" face="shocked" cx={830} headY={760} headH={125} />

    </g>
    {/* # the same $16K money bag, splitting two ways */}
    <P id="money-bag" x={540} y={640} s={300} />
    <Stamp x={540} y={700} t="$16K" size={80} fill="#FFFFFF" ring={INK} />
    <Arrow name="up" from={[440, 700]} to={[300, 1020]} bend={-0.3} color="#3DDC84" width={26} />
    <Arrow name="down" from={[640, 700]} to={[800, 1020]} bend={0.3} color="#FF3B30" width={26} />

    <Sign x={225} y={570} w={330} h={100} bg="#FFFFFF" t="GOOD DEBT" fg="#0E6A3A" size={74} r={-4} />
    <Sign x={860} y={570} w={310} h={100} bg="#FFFFFF" t="BAD DEBT" fg="#B3261E" size={74} r={4} />
    <Shock lines={[{ t: 'SAME $16K.', size: 190 }]} x={540} y={270} r={-2} />
    <g transform={`translate(30 ${logoY})`}><rect width={86} height={86} rx={16} fill="rgba(5,7,12,0.82)" /><g transform="translate(6 7)"><Emblem size={74} /></g></g>
  </CoverCanvas>
)
const GD_CONCEPT = 'One $16K money bag splits two ways: green arrow up a sunny hill to a cheering Zoe by her home and money tree; red arrow down to a slumped Max by a burning credit card: "SAME $16K."'
// # TikTok (cropped to 1080×1440 after render)
export const GD_TALL2 = { ...v2('shorts', 'Good Debt vs Bad Debt', 'gdtall2', GD_CONCEPT, () => <GDScene logoY={270} />), }
// # Facebook + Instagram (full 1080×1920)
export const GD_FBIG = { ...v2('shorts', 'Good Debt vs Bad Debt', 'gdfbig', GD_CONCEPT, () => <GDScene logoY={30} />), }
