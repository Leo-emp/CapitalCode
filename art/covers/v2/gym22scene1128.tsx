// ============================================================
// COVERS — "22 PEOPLE. 1 SPOT." scene cover (sc-gym22, scene1.tsx) in the 2 extra platform sizes
// (owner 2026-11-28: "create 2 more sizes for tiktok and fb,ig").
// Same drawing as SC_GYM22; only change: headline 110 px lower so the TikTok crop (y 240–1680) keeps it whole.
// The cast looks zoe/max no longer exist, so these render the TOP band only (background + mirrors + headline + logo,
// no people); scripts/gym22-compose.py blends that band over the ORIGINAL new_cover_scene.jpg pixels (people kept).
// -chk = headline at the original y 170 + corner emblem, used to prove the band matches the original.
//   -fb  = FB + IG 1080×1920, logo (30, 30)
//   -tt  = drawn on 9:16 with logo (30, 270), then cropped y 240–1680 → 1080×1440
// scene1.tsx is left alone.
// ============================================================
import React from 'react'
import { CoverCanvas } from '../kit'
import { Canvas2 } from './kit'
import { Emblem } from '../../logo/Emblem'
import { v2, Bg, Floor, INK, type V2 } from './kit'
import { Shock } from './scene'

// # the small dark logo tile, same as the other Shorts covers
const Logo: React.FC<{ y: number }> = ({ y }) => <g transform={`translate(30 ${y})`}><rect width={86} height={86} rx={16} fill="rgba(5,7,12,0.82)" /><g transform="translate(6 7)"><Emblem size={74} /></g></g>

// # the gym scene, copied 1:1 from SC_GYM22
const Gym: React.FC<{ hy?: number }> = ({ hy = 280 }) => (
  <g>
    <Bg c="tall" id="scg28" top="#FF7A2A" bottom="#5A1206" vig={0.45} />
    {/* # mirrors on the back wall */}
    {[0, 1, 2].map((k) => <rect key={k} x={40 + k * 350} y={560} width={300} height={600} fill="#FFD0A8" opacity={0.25} stroke={INK} strokeWidth={6} />)}
    <Floor c="tall" y={1180} color="#3A0E06" />
    {/* # people + treadmill come from the original pixels (see header) */}
    {/* # headline: 110 px lower than the YouTube one so it sits inside y 240–1680 */}
    <Shock lines={[{ t: '22 PEOPLE.', size: 210 }, { t: '1 SPOT.', size: 250, color: '#FFE04A' }]} x={540} y={hy} r={-2} />
  </g>
)

const T = 'Your Gym Sells 22 Memberships Per Spot'
const C = 'Same "22 PEOPLE. 1 SPOT." gym scene as the YouTube scene cover, in FB/IG and TikTok sizes.'
export const GYM22SCENE1128: V2[] = [
  v2('shorts', T, 'scgym28-fb', C, () => <CoverCanvas canvas="tall" emblem="none"><Gym /><Logo y={30} /></CoverCanvas>),
  v2('shorts', T, 'scgym28-chk', C, () => <Canvas2 c="tall"><Gym hy={170} /></Canvas2>),
  v2('shorts', T, 'scgym28-tt', C, () => <CoverCanvas canvas="tall" emblem="none"><Gym /><Logo y={270} /></CoverCanvas>),
]
