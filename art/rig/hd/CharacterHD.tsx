// ============================================================
// CHARACTER HD — the owner's reference style (2026-10-24 sheets
// "Five Roles, One Vision" + "Seven Expressions"): natural
// proportions, open blazer over a white tee, real eyes, volume
// hair, two-tone cel shading with a rim light, proper shoes.
// Same joints and poses as the v1 rig (art/rig/pose.ts), so pose
// tracks, cue timing and forward kinematics keep working.
// Drawn in neck-origin coordinates; the origin ends up between
// the feet (place with translate(x y)).
// ============================================================

import React from 'react'
import { useUid } from '../../uid'
import { type ArmPose, type ExpressionId, footDrop, type HandShape, type LegPose, type Pose, SKELETON, type Skeleton } from '../pose'

// # Longer legs and a smaller head than v1 (≈ 1 : 6.6 head-to-body)
export const HD_SKELETON: Skeleton = {
  ...SKELETON,
  shoulderR: { x: 92, y: 50 }, shoulderL: { x: -92, y: 50 },
  hipR: { x: 40, y: 270 }, hipL: { x: -40, y: 270 }, hipCentre: { x: 0, y: 270 },
  upperArm: 132, foreArm: 150, handOffset: 16, thigh: 170, shin: 168, foot: 18,
}

export type LookHD = {
  top: 'blazer' | 'shirt' | 'hivis'
  jacket: [string, string, string]   // # highlight, base, shadow
  tee: string                        // # shirt/tee showing in the opening
  tie?: string
  pants: [string, string]            // # base, shadow
  shoes: 'sneaker' | 'dress' | 'boot'
  skin: [string, string]             // # face base, shadow
  hair: 'swoop' | 'side' | 'slick' | 'bun' | 'none'
  hairColor: [string, string]        // # base, highlight
  glasses: boolean
  frames?: string                   // # glasses frame colour (default light blue for the navy cast)
  rim: string
  brow?: string                     // # eyebrow colour (default light blue)
  apron?: boolean
  hardhat?: boolean
}

export const LOOKS_HD: Record<string, LookHD> = {
  hero: { top: 'blazer', jacket: ['#5CC6FF', '#2B8FE0', '#1A62B0'], tee: '#EEF3FA', pants: ['#1C3466', '#132449'], shoes: 'sneaker',
    skin: ['#1E2F55', '#15213F'], hair: 'swoop', hairColor: ['#13306B', '#3E6FD0'], glasses: true, rim: '#7FD0FF' },
  // # the hero getting older (Loop Short "Working Your Whole Life", 2026-12-02): same look, greying hair, faded jacket
  heroMid: { top: 'blazer', jacket: ['#6AB6E6', '#3C88CC', '#24609E'], tee: '#EEF3FA', pants: ['#1C3466', '#132449'], shoes: 'sneaker',
    skin: ['#1E2F55', '#15213F'], hair: 'swoop', hairColor: ['#5C6C90', '#9AAACE'], glasses: true, rim: '#9AD4F4' },
  heroOld: { top: 'blazer', jacket: ['#88A8C4', '#5E80A2', '#42607E'], tee: '#E8ECF2', pants: ['#2A3A5E', '#1E2A46'], shoes: 'sneaker',
    skin: ['#1E2F55', '#15213F'], hair: 'swoop', hairColor: ['#C8CED8', '#F2F4F8'], glasses: true, rim: '#C8DCEC' },
  buyer: { top: 'blazer', jacket: ['#B8C0CA', '#8C96A3', '#646E7B'], tee: '#F2F4F7', tie: '#E0464B', pants: ['#2A2F38', '#1D2128'], shoes: 'dress',
    skin: ['#1F2B4A', '#161F37'], hair: 'side', hairColor: ['#1A2134', '#5A6680'], glasses: false, brow: '#E8B48A', rim: '#D8E2EE' },
  investor: { top: 'blazer', jacket: ['#3A4E9A', '#22306E', '#151F4E'], tee: '#F2F4F7', pants: ['#1B2450', '#121939'], shoes: 'dress',
    skin: ['#1F2B4A', '#161F37'], hair: 'slick', hairColor: ['#1A1636', '#4B3E8A'], glasses: false, brow: '#E8B48A', rim: '#7F8FEF' },
  // # the investor as a woman (owner 2026-10-31: the script says 'she'): the investor's navy blazer with the cast's bun hair
  investorF: { top: 'blazer', jacket: ['#3A4E9A', '#22306E', '#151F4E'], tee: '#F2F4F7', pants: ['#1B2450', '#121939'], shoes: 'dress',
    skin: ['#1F2B4A', '#161F37'], hair: 'bun', hairColor: ['#1A1636', '#6A4E9A'], glasses: false, brow: '#E8B48A', rim: '#7F8FEF' },
  owner: { top: 'shirt', jacket: ['#48B87A', '#2A8C57', '#1D6640'], tee: '#EEF3FA', pants: ['#232634', '#191B25'], shoes: 'dress',
    skin: ['#1F2B4A', '#161F37'], hair: 'bun', hairColor: ['#101A2C', '#2E6E5A'], glasses: false, brow: '#E8B48A', rim: '#9FE8C2', apron: true },
  worker: { top: 'hivis', jacket: ['#FFB04D', '#F38A1E', '#C76A0E'], tee: '#EEF3FA', pants: ['#26355C', '#1A2645'], shoes: 'boot',
    skin: ['#1F2B4A', '#161F37'], hair: 'none', hairColor: ['#101A2C', '#2A3550'], glasses: false, brow: '#E8B48A', rim: '#FFD39E', hardhat: true },
  // # at-home outfits (owner 2026-12-06, "Same 24 Hours" loop): same faces + hair, plain home clothes
  // # (shirt top = open overshirt over a tee), no apron, no tie, no blazer
  ownerHome: { top: 'shirt', jacket: ['#FFB0A0', '#E87A68', '#B85646'], tee: '#FFF4EE', pants: ['#3A4A6A', '#2A3652'], shoes: 'sneaker',
    skin: ['#1F2B4A', '#161F37'], hair: 'bun', hairColor: ['#101A2C', '#2E6E5A'], glasses: false, brow: '#E8B48A', rim: '#9FE8C2' },
  buyerHome: { top: 'shirt', jacket: ['#9AA8B8', '#6E7E92', '#505E70'], tee: '#F2F4F7', pants: ['#3A4252', '#2A303C'], shoes: 'sneaker',
    skin: ['#1F2B4A', '#161F37'], hair: 'side', hairColor: ['#1A2134', '#5A6680'], glasses: false, brow: '#E8B48A', rim: '#D8E2EE' },
  heroHome: { top: 'shirt', jacket: ['#5CC6FF', '#2B8FE0', '#1A62B0'], tee: '#FFFFFF', pants: ['#3A5A8A', '#2A4468'], shoes: 'sneaker',
    skin: ['#1E2F55', '#15213F'], hair: 'swoop', hairColor: ['#13306B', '#3E6FD0'], glasses: true, rim: '#7FD0FF' },
  // # story cast (2026-11-17): founders and customers in plain clothes (shirt top = open jacket over a tee)
  roomie: { top: 'shirt', jacket: ['#FF9A8C', '#E8574A', '#B23A30'], tee: '#FFF4EE', pants: ['#25324E', '#1A2440'], shoes: 'sneaker',
    skin: ['#1F2B4A', '#161F37'], hair: 'side', hairColor: ['#1A1210', '#5A3A2A'], glasses: false, brow: '#E8B48A', rim: '#FFC2B8' },
  // # poverty-premium Short (2026-12-22): the person with savings, green shirt, no apron
  saver: { top: 'shirt', jacket: ['#5CCB8C', '#2A9A5E', '#1D6E44'], tee: '#F2FBF5', pants: ['#25324E', '#1A2440'], shoes: 'sneaker',
    skin: ['#1F2B4A', '#161F37'], hair: 'side', hairColor: ['#1A1210', '#5A3A2A'], glasses: false, brow: '#E8B48A', rim: '#9FE8C2' },
  roomie2: { top: 'shirt', jacket: ['#FFD877', '#E8A72A', '#B07A14'], tee: '#FFFBEE', pants: ['#2A3550', '#1E2840'], shoes: 'sneaker',
    skin: ['#1F2B4A', '#161F37'], hair: 'swoop', hairColor: ['#2A1E10', '#6A4E2A'], glasses: false, brow: '#E8B48A', rim: '#FFE9B0' },
  coder: { top: 'shirt', jacket: ['#B9C8DA', '#7C8EA6', '#55657C'], tee: '#F2F4F7', pants: ['#232634', '#191B25'], shoes: 'sneaker',
    skin: ['#1F2B4A', '#161F37'], hair: 'slick', hairColor: ['#14100C', '#4A3A2A'], glasses: true, brow: '#E8B48A', rim: '#DCE6F2' },
  guest: { top: 'blazer', jacket: ['#D2B0FF', '#9A6AE8', '#6A40B8'], tee: '#FBF6FF', pants: ['#2A2440', '#1E1A30'], shoes: 'sneaker',
    skin: ['#1F2B4A', '#161F37'], hair: 'bun', hairColor: ['#2A1A12', '#7A4E3A'], glasses: false, brow: '#E8B48A', rim: '#E6D6FF' },
  guest2: { top: 'shirt', jacket: ['#8AE8DC', '#2AB0A2', '#18807A'], tee: '#F2FBFA', pants: ['#22303A', '#18242C'], shoes: 'sneaker',
    skin: ['#1F2B4A', '#161F37'], hair: 'none', hairColor: ['#0E1320', '#2A3550'], glasses: false, brow: '#E8B48A', rim: '#BFF5EE' },
  // # Bitcoin pizza true story (2026-11-22): NEW characters on the same rig — owner: "our normal style, but without our
  // # usual casts, just new characters". Real-person skin tones instead of the navy cast faces.
  laszlo: { top: 'shirt', jacket: ['#7E9A6E', '#5A7A4E', '#43603A'], tee: '#EDE6D4', pants: ['#3F5576', '#2C3D57'], shoes: 'sneaker',
    skin: ['#F2C6A0', '#D9A27C'], hair: 'side', hairColor: ['#3A2418', '#6A4630'], glasses: true, frames: '#14100E', brow: '#3A2418', rim: '#FFE2B0' },
  teen: { top: 'shirt', jacket: ['#FFD06A', '#F2B23A', '#C88A1A'], tee: '#FFFFFF', pants: ['#3A5A8A', '#2A4468'], shoes: 'sneaker',
    skin: ['#E3B48C', '#C4946C'], hair: 'swoop', hairColor: ['#1E1612', '#4A3426'], glasses: false, brow: '#1E1612', rim: '#FFF0C0' },
  driver: { top: 'shirt', jacket: ['#E8685A', '#D9473A', '#A8352A'], tee: '#F4E6D0', pants: ['#2E2E38', '#22222A'], shoes: 'sneaker',
    skin: ['#C48A60', '#A06C44'], hair: 'slick', hairColor: ['#1A1410', '#3A2A20'], glasses: false, brow: '#1A1410', rim: '#FFD08A' },
  // # "The Two Shares That Control Anthropic" story Short (2026-11-23): seven founders, the public, a trustee — NEW people,
  // # generic (no real likeness), warm natural skin like the pizza cast
  fdA: { top: 'shirt', jacket: ['#8FA6C8', '#6A84AE', '#4E6690'], tee: '#F2EEE6', pants: ['#3A3F4E', '#2A2E3A'], shoes: 'sneaker',
    skin: ['#EFC4A0', '#D49E7A'], hair: 'side', hairColor: ['#3A2A1E', '#6A4E38'], glasses: true, frames: '#1A1410', brow: '#3A2A1E', rim: '#FFE6C0' },
  fdB: { top: 'blazer', jacket: ['#5FC2B0', '#2E9A88', '#1E7466'], tee: '#FFFFFF', pants: ['#2A3440', '#1E262E'], shoes: 'dress',
    skin: ['#F0C8A6', '#D6A27E'], hair: 'bun', hairColor: ['#3A2418', '#7A5034'], glasses: false, brow: '#3A2418', rim: '#D8FFF4' },
  fdC: { top: 'shirt', jacket: ['#E8A25A', '#D07E34', '#A85E1E'], tee: '#FFF4E0', pants: ['#3A4A5E', '#2A3646'], shoes: 'sneaker',
    skin: ['#C8946C', '#A8724E'], hair: 'swoop', hairColor: ['#1A1410', '#4A3A2A'], glasses: false, brow: '#1A1410', rim: '#FFE0B0' },
  fdD: { top: 'shirt', jacket: ['#B49AD8', '#8E72BE', '#6A5098'], tee: '#F6F2FF', pants: ['#2E2A3E', '#221E30'], shoes: 'sneaker',
    skin: ['#E6B894', '#C89470'], hair: 'slick', hairColor: ['#2A1E14', '#5A4632'], glasses: true, frames: '#1A1410', brow: '#2A1E14', rim: '#EEE4FF' },
  fdE: { top: 'blazer', jacket: ['#E87A7A', '#C8524E', '#A03A36'], tee: '#FFF0EC', pants: ['#2E3038', '#22242A'], shoes: 'dress',
    skin: ['#8A5E44', '#6E4630'], hair: 'bun', hairColor: ['#14100C', '#3A2A1E'], glasses: false, brow: '#14100C', rim: '#FFD8D0' },
  fdF: { top: 'shirt', jacket: ['#9ED07A', '#76B052', '#548A36'], tee: '#FFFFFF', pants: ['#4A3A2E', '#382C22'], shoes: 'boot',
    skin: ['#F2CCA8', '#D8A882'], hair: 'swoop', hairColor: ['#B07A3A', '#D8A060'], glasses: false, brow: '#8A5A2A', rim: '#F0FFE0' },
  fdG: { top: 'blazer', jacket: ['#6A7A9A', '#4A5A7A', '#34405A'], tee: '#F2F4F7', pants: ['#2A2E38', '#1E222A'], shoes: 'sneaker',
    skin: ['#D8A880', '#BA885E'], hair: 'side', hairColor: ['#1E1812', '#4A3A2C'], glasses: true, frames: '#1A1410', brow: '#1E1812', rim: '#E6ECF6' },
  tr2: { top: 'blazer', jacket: ['#C8A46A', '#A8844A', '#846432'], tee: '#FFFFFF', pants: ['#3A3228', '#2A241C'], shoes: 'dress',
    skin: ['#9A6A4A', '#7A5034'], hair: 'bun', hairColor: ['#E8E4DC', '#FFFFFF'], glasses: true, frames: '#2A1E14', brow: '#C8C4BC', rim: '#FFF0D8' },
  tr3: { top: 'blazer', jacket: ['#4A8A7A', '#2E6A5A', '#1E4E42'], tee: '#FFFFFF', tie: '#C8A04A', pants: ['#2A3430', '#1E2622'], shoes: 'dress',
    skin: ['#F0C8A4', '#D6A47E'], hair: 'side', hairColor: ['#C8C4BC', '#E8E4DC'], glasses: false, brow: '#9A948A', rim: '#E0FFF4' },
  nwA: { top: 'blazer', jacket: ['#5A5A66', '#3E3E4A', '#2A2A34'], tee: '#FFFFFF', tie: '#D9A02A', pants: ['#2A2A32', '#1E1E26'], shoes: 'dress',
    skin: ['#F0C6A2', '#D6A07C'], hair: 'slick', hairColor: ['#2A1E14', '#5A4632'], glasses: false, brow: '#2A1E14', rim: '#F2E6D0' },
  nwB: { top: 'blazer', jacket: ['#8A6A4A', '#6A4E34', '#4E3824'], tee: '#FFFFFF', tie: '#2E7A5A', pants: ['#2E2A26', '#22201C'], shoes: 'dress',
    skin: ['#C48C66', '#A46E4A'], hair: 'side', hairColor: ['#14100C', '#3A2A1E'], glasses: true, frames: '#14100C', brow: '#14100C', rim: '#F6E6D0' },
  nwC: { top: 'blazer', jacket: ['#3A4A6A', '#2A3652', '#1E283E'], tee: '#FFFFFF', tie: '#C8352B', pants: ['#22283A', '#181C2A'], shoes: 'dress',
    skin: ['#F2CCAA', '#D8A884'], hair: 'bun', hairColor: ['#E8C88A', '#F8E0A8'], glasses: false, brow: '#B89A5A', rim: '#E6ECF6' },
  // # "Nvidia Lost Its Founder. 11 Days Later, He Was Back" (story Short, 2026-11-24): Jensen = his famous black leather
  // # jacket + swept grey-black hair (an outfit cue, not a face likeness); Kress, the board chair, staff and traders are new
  jensen: { top: 'blazer', jacket: ['#3A3A40', '#1E1E24', '#0E0E12'], tee: '#141418', pants: ['#1E1E24', '#141418'], shoes: 'boot',
    skin: ['#E8BC94', '#CC9C74'], hair: 'side', hairColor: ['#3A3A3E', '#8A8A90'], glasses: false, brow: '#3A3A3E', rim: '#C8FF8A' },
  kress: { top: 'blazer', jacket: ['#E8E4DC', '#C8C2B8', '#9A948A'], tee: '#2A2A30', pants: ['#2A2A30', '#1E1E24'], shoes: 'dress',
    skin: ['#F2CCAA', '#D8A884'], hair: 'bun', hairColor: ['#C8A070', '#E8C898'], glasses: false, brow: '#9A7A4A', rim: '#FFFFFF' },
  chair: { top: 'blazer', jacket: ['#4A5A7A', '#344260', '#222C44'], tee: '#FFFFFF', tie: '#76B900', pants: ['#2A3040', '#1E2230'], shoes: 'dress',
    skin: ['#EFC4A0', '#D49E7A'], hair: 'none', hairColor: ['#B8B4AC', '#D8D4CC'], glasses: true, frames: '#2A2420', brow: '#B8B4AC', rim: '#E6ECF6' },
  emA: { top: 'shirt', jacket: ['#76B900', '#5E9600', '#467000'], tee: '#FFFFFF', pants: ['#2E3A4E', '#222C3C'], shoes: 'sneaker',
    skin: ['#D9A47C', '#BA845C'], hair: 'swoop', hairColor: ['#1A1410', '#4A3A2A'], glasses: true, frames: '#14100C', brow: '#1A1410', rim: '#E8FFD0' },
  emB: { top: 'shirt', jacket: ['#F2F2F2', '#D8D8D8', '#B0B0B0'], tee: '#76B900', pants: ['#3A4A5E', '#2A3646'], shoes: 'sneaker',
    skin: ['#8A5E44', '#6E4630'], hair: 'bun', hairColor: ['#14100C', '#3A2A1E'], glasses: false, brow: '#14100C', rim: '#FFFFFF' },
  trA: { top: 'blazer', jacket: ['#2E6AB8', '#1E4E94', '#143670'], tee: '#FFFFFF', tie: '#F2B83A', pants: ['#222A3A', '#181E2A'], shoes: 'dress',
    skin: ['#F0C6A2', '#D6A07C'], hair: 'slick', hairColor: ['#4A3420', '#7A5A3A'], glasses: false, brow: '#4A3420', rim: '#DCEBFF' },
  trB: { top: 'shirt', jacket: ['#E86A5A', '#C84A3E', '#A0362C'], tee: '#FFFFFF', pants: ['#2A2A32', '#1E1E26'], shoes: 'sneaker',
    skin: ['#C8946C', '#A8724E'], hair: 'side', hairColor: ['#1A1410', '#3A2A20'], glasses: true, frames: '#14100C', brow: '#1A1410', rim: '#FFE0D8' },
  // # "Why Microsoft Saved Apple in 1997" story Short (2026-11-24): Jobs 1997 (black long-sleeve top, round glasses, short dark
  // # hair, stubble feel), Gates 1997 (big glasses, green sweater over a collared shirt, side-parted light hair) — outfit cues only
  jobs97: { top: 'shirt', jacket: ['#3A3A40', '#1E1E24', '#101014'], tee: '#1E1E24', pants: ['#3A4E7A', '#2A3A5E'], shoes: 'sneaker',
    skin: ['#E6B894', '#C89470'], hair: 'side', hairColor: ['#2A1E16', '#4A3A2C'], glasses: true, frames: '#2A2420', brow: '#2A1E16', rim: '#E8E0D8' },
  gates97: { top: 'shirt', jacket: ['#6A9A6A', '#4E7E4E', '#3A603A'], tee: '#E8EEF6', pants: ['#4A4A52', '#36363E'], shoes: 'dress',
    skin: ['#F2CCAA', '#D8A884'], hair: 'side', hairColor: ['#A8845A', '#C8A47A'], glasses: true, frames: '#3A3A42', brow: '#8A6A44', rim: '#EEF2E6' },
  fanA: { top: 'shirt', jacket: ['#F2F2F2', '#D8D8D8', '#B0B0B0'], tee: '#E8685A', pants: ['#3A5A8A', '#2A4468'], shoes: 'sneaker',
    skin: ['#D9A47C', '#BA845C'], hair: 'swoop', hairColor: ['#2A1A10', '#5A3E28'], glasses: true, frames: '#2A1E14', brow: '#2A1A10', rim: '#FFF0E0' },
  fanB: { top: 'shirt', jacket: ['#C8A0E8', '#A47ACC', '#7E58A8'], tee: '#FFFFFF', pants: ['#2E2E3A', '#22222C'], shoes: 'sneaker',
    skin: ['#F2CBA8', '#D8A682'], hair: 'bun', hairColor: ['#6A3A1E', '#9A5A2E'], glasses: false, brow: '#6A3A1E', rim: '#F4E8FF' },
  shop97: { top: 'shirt', jacket: ['#E8A23A', '#C8821E', '#A06414'], tee: '#FFFFFF', pants: ['#4A5A3A', '#3A482E'], shoes: 'sneaker',
    skin: ['#8A5E44', '#6E4630'], hair: 'side', hairColor: ['#14100C', '#3A2A1E'], glasses: false, brow: '#14100C', rim: '#FFE8C8' },
  reg97: { top: 'blazer', jacket: ['#5A5A62', '#44444C', '#303038'], tee: '#FFFFFF', tie: '#8A2E2E', pants: ['#2E2E34', '#222228'], shoes: 'dress',
    skin: ['#E2B28C', '#C49068'], hair: 'none', hairColor: ['#8A8078', '#A8A098'], glasses: true, frames: '#2A2420', brow: '#8A8078', rim: '#EEF2F6' },
  // # "Why Free Trials Ask for Your Card" story Short (2026-11-24): YOU (the viewer, teal hoodie), a newspaper researcher,
  // # two readers, an FTC lawyer — new people for this video
  youFT: { top: 'shirt', jacket: ['#4EC8B8', '#2EA898', '#1E8478'], tee: '#FFFFFF', pants: ['#3A4A6A', '#2A3652'], shoes: 'sneaker',
    skin: ['#E8BC94', '#CC9C74'], hair: 'swoop', hairColor: ['#3A2418', '#6A4630'], glasses: false, brow: '#3A2418', rim: '#E0FFF8' },
  resFT: { top: 'blazer', jacket: ['#F2F0EA', '#D8D4CA', '#B0AA9E'], tee: '#2A4A8A', pants: ['#2E3440', '#222830'], shoes: 'dress',
    skin: ['#C48C66', '#A46E4A'], hair: 'bun', hairColor: ['#1A1410', '#3A2A20'], glasses: true, frames: '#1A1410', brow: '#1A1410', rim: '#FFFFFF' },
  rdA: { top: 'shirt', jacket: ['#E8685A', '#C84A3E', '#A0362C'], tee: '#FFF4E0', pants: ['#2E3A4E', '#222C3C'], shoes: 'sneaker',
    skin: ['#F2CBA8', '#D8A682'], hair: 'side', hairColor: ['#C8A060', '#E8C080'], glasses: false, brow: '#A88040', rim: '#FFE8E0' },
  rdB: { top: 'shirt', jacket: ['#8AA8E8', '#6A88C8', '#4E68A8'], tee: '#FFFFFF', pants: ['#4A3A2E', '#382C22'], shoes: 'sneaker',
    skin: ['#9A6A4A', '#7A5034'], hair: 'bun', hairColor: ['#14100C', '#3A2A1E'], glasses: true, frames: '#2A1E14', brow: '#14100C', rim: '#E8F0FF' },
  ftcL: { top: 'blazer', jacket: ['#2E3E6A', '#1E2C52', '#141E3C'], tee: '#FFFFFF', tie: '#C8A04A', pants: ['#1E2638', '#141A28'], shoes: 'dress',
    skin: ['#F0C8A4', '#D6A47E'], hair: 'slick', hairColor: ['#5A4632', '#8A6E50'], glasses: false, brow: '#5A4632', rim: '#E6ECF6' },
  // # "6 Billionaires Fled California…" story Short (2026-11-24): Page (dark short hair, navy sweater), Brin (shaved head,
  // # sporty grey zip top), Thiel (side-parted greying hair, dark suit) — outfit cues only; mover; campaign staffer; a parent
  page: { top: 'shirt', jacket: ['#3A4A6A', '#2A3652', '#1E283E'], tee: '#E8EEF6', pants: ['#3A3A44', '#2A2A32'], shoes: 'sneaker',
    skin: ['#F0C8A4', '#D6A47E'], hair: 'side', hairColor: ['#3A3028', '#6A5A4A'], glasses: false, brow: '#3A3028', rim: '#E6ECF6' },
  brin: { top: 'shirt', jacket: ['#9AA4B0', '#7A848E', '#5A646E'], tee: '#2A2A30', pants: ['#2A2A32', '#1E1E26'], shoes: 'sneaker',
    skin: ['#EFC4A0', '#D49E7A'], hair: 'none', hairColor: ['#5A4A3A', '#7A6A5A'], glasses: false, brow: '#4A3A2A', rim: '#EEF2F6' },
  thiel: { top: 'blazer', jacket: ['#3A3A44', '#24242C', '#16161C'], tee: '#FFFFFF', pants: ['#24242C', '#18181E'], shoes: 'dress',
    skin: ['#F2CCAA', '#D8A884'], hair: 'side', hairColor: ['#8A7A6A', '#B0A090'], glasses: false, brow: '#7A6A5A', rim: '#E6ECF6' },
  mover: { top: 'shirt', jacket: ['#F28C2A', '#D86E14', '#A8520E'], tee: '#FFFFFF', pants: ['#3A4A6A', '#2A3652'], shoes: 'boot',
    skin: ['#C48C66', '#A46E4A'], hair: 'slick', hairColor: ['#14100C', '#3A2A1E'], glasses: false, brow: '#14100C', rim: '#FFE8C8' },
  camp: { top: 'shirt', jacket: ['#D9473A', '#B8352A', '#8A2620'], tee: '#FFFFFF', pants: ['#2E2E3A', '#22222C'], shoes: 'sneaker',
    skin: ['#E8BC94', '#CC9C74'], hair: 'bun', hairColor: ['#5A3A1E', '#8A5A2E'], glasses: true, frames: '#2A1E14', brow: '#5A3A1E', rim: '#FFE8E0' },
  parent: { top: 'shirt', jacket: ['#7AB8A8', '#5A9A88', '#3E7A6A'], tee: '#FFFFFF', pants: ['#4A4A3A', '#38382C'], shoes: 'sneaker',
    skin: ['#9A6A4A', '#7A5034'], hair: 'side', hairColor: ['#14100C', '#3A2A1E'], glasses: false, brow: '#14100C', rim: '#E8FFF8' },
  // # "He Was the Youngest Billionaire on Earth…" story Short (2026-11-24): Austin Russell at 17 (swept light-brown hair,
  // # grey tee + green work shirt, garage inventor) and at 25-30 (same hair, dark suit, open collar); his mom and dad;
  // # a Forbes seller (banker); two board members; a bankruptcy lawyer
  arTeen: { top: 'shirt', jacket: ['#5A8A5A', '#466E46', '#345434'], tee: '#9AA4B0', pants: ['#4A5A7A', '#3A4862'], shoes: 'sneaker',
    skin: ['#F4D0AE', '#DAAE88'], hair: 'swoop', hairColor: ['#8A6A4A', '#B08A64'], glasses: false, brow: '#7A5A3E', rim: '#F0F4F8' },
  arCeo: { top: 'blazer', jacket: ['#2A2E3A', '#1E222C', '#14161E'], tee: '#F4F6F8', pants: ['#22262E', '#181A20'], shoes: 'dress',
    skin: ['#F4D0AE', '#DAAE88'], hair: 'swoop', hairColor: ['#8A6A4A', '#B08A64'], glasses: false, brow: '#7A5A3E', rim: '#E6ECF6' },
  arMom: { top: 'shirt', jacket: ['#D88AA8', '#BC6E8C', '#9A5470'], tee: '#FFFFFF', pants: ['#3A3E54', '#2A2E40'], shoes: 'sneaker',
    skin: ['#F2CCAA', '#D8A884'], hair: 'bun', hairColor: ['#8A6A4A', '#A88A6A'], glasses: true, brow: '#6A4A30', rim: '#FFF0F4' },
  arDad: { top: 'shirt', jacket: ['#4A6A9A', '#3A5680', '#2A4062'], tee: '#FFFFFF', pants: ['#6A5A44', '#544634'], shoes: 'sneaker',
    skin: ['#F0C8A4', '#D6A47E'], hair: 'side', hairColor: ['#6A5A4A', '#8A7A6A'], glasses: true, brow: '#5A4A3A', rim: '#E8F0FA' },
  fbSell: { top: 'blazer', jacket: ['#5A4A3A', '#463A2E', '#342A20'], tee: '#E8E0D0', pants: ['#3A3028', '#2A221C'], shoes: 'dress',
    skin: ['#C89A78', '#A87A58'], hair: 'slick', hairColor: ['#2A2420', '#4A3E34'], glasses: true, brow: '#2A2420', rim: '#FFF0DC' },
  brdA: { top: 'blazer', jacket: ['#4A4A54', '#36363E', '#26262C'], tee: '#C8D8F0', pants: ['#2E2E36', '#222228'], shoes: 'dress',
    skin: ['#E8BC98', '#C89A74'], hair: 'none', hairColor: ['#9A9A9A', '#BABABA'], glasses: true, brow: '#8A8A8A', rim: '#E6ECF6' },
  brdB: { top: 'blazer', jacket: ['#6A3A4A', '#542C3A', '#3E1E2A'], tee: '#FFFFFF', pants: ['#2E2E36', '#222228'], shoes: 'dress',
    skin: ['#8A5A3E', '#6A422A'], hair: 'bun', hairColor: ['#1A1410', '#3A2A1E'], glasses: false, brow: '#1A1410', rim: '#FFE8F0' },
  lawyer: { top: 'blazer', jacket: ['#2E4A6A', '#223852', '#18283C'], tee: '#FFFFFF', pants: ['#22262E', '#181A20'], shoes: 'dress',
    skin: ['#E0B08A', '#C08E68'], hair: 'side', hairColor: ['#3A2E24', '#5A4A3A'], glasses: false, brow: '#3A2E24', rim: '#E6ECF6' },
  // # "They Sold on Friday…" story Short (2026-11-25): four small investors with phone trading apps — a nurse in scrubs,
  // # a student in a hoodie-green shirt, a retired man in a cardigan, a barista in an apron
  rtNurse: { top: 'shirt', jacket: ['#7AC8D8', '#5AAABC', '#3E8A9C'], tee: '#7AC8D8', pants: ['#5AAABC', '#3E8A9C'], shoes: 'sneaker',
    skin: ['#C8906A', '#A8704E'], hair: 'bun', hairColor: ['#1A1410', '#3A2A1E'], glasses: false, brow: '#1A1410', rim: '#E8FAFF' },
  rtStudent: { top: 'shirt', jacket: ['#8AC86A', '#6AA84E', '#4E8836'], tee: '#2A2A30', pants: ['#3A4A6A', '#2A3652'], shoes: 'sneaker',
    skin: ['#F4D0AE', '#DAAE88'], hair: 'swoop', hairColor: ['#2A1E16', '#4A3626'], glasses: true, frames: '#2A2A30', brow: '#2A1E16', rim: '#F0FFE8' },
  rtRetired: { top: 'blazer', jacket: ['#B89A6A', '#9A7E52', '#7A623E'], tee: '#E8E0D0', pants: ['#5A5448', '#464036'], shoes: 'dress',
    skin: ['#E8BC98', '#C89A74'], hair: 'side', hairColor: ['#C8C8C8', '#E8E8E8'], glasses: true, frames: '#6A5A44', brow: '#B8B8B8', rim: '#FFF6E8' },
  rtBarista: { top: 'shirt', jacket: ['#E8A07A', '#CC845E', '#A86644'], tee: '#FFFFFF', pants: ['#2A2A30', '#1E1E24'], shoes: 'sneaker',
    skin: ['#7A4E34', '#5E3A24'], hair: 'side', hairColor: ['#14100C', '#3A2A1E'], glasses: false, brow: '#14100C', rim: '#FFF0E8', apron: true },
  // # "Your Credit Card's Minimum Payment Is a Trap" story Short (2026-11-25): YOU — mustard sweater-shirt, curly-dark side
  // # hair, jeans; and a bank call-centre agent with a headset-blue blazer
  ccYou: { top: 'shirt', jacket: ['#F2C25A', '#D8A63E', '#B8882A'], tee: '#FFFFFF', pants: ['#3A5A8A', '#2A466E'], shoes: 'sneaker',
    skin: ['#D8A47E', '#B8845E'], hair: 'side', hairColor: ['#2A1A12', '#4A3222'], glasses: false, brow: '#2A1A12', rim: '#FFF6E0' },
  ccYouOld: { top: 'shirt', jacket: ['#C8A04A', '#AE8636', '#8E6A26'], tee: '#FFFFFF', pants: ['#3A5A8A', '#2A466E'], shoes: 'sneaker',
    skin: ['#D8A47E', '#B8845E'], hair: 'side', hairColor: ['#9A9A9A', '#C8C8C8'], glasses: true, frames: '#5A4A3A', brow: '#9A9A9A', rim: '#FFF6E0' },
  ccBank: { top: 'blazer', jacket: ['#3A6ABA', '#2A54A0', '#1E3E80'], tee: '#FFFFFF', tie: '#C8202E', pants: ['#22262E', '#181A20'], shoes: 'dress',
    skin: ['#F0C8A4', '#D6A47E'], hair: 'slick', hairColor: ['#3A2E24', '#5A4A3A'], glasses: false, brow: '#3A2E24', rim: '#E6ECF6' },
  // # IKEA story Short (2026-12-02): you (teal knit), Gillis Lundgren 1950s (brown suit), your friend, 3 researchers
  // # (lab coats), the 2012 test volunteers, a furniture-factory worker, a store worker
  ikYou: { top: 'shirt', jacket: ['#6ED2C2', '#3EAE9E', '#2A887A'], tee: '#FFF6E8', pants: ['#4A5E8E', '#34466E'], shoes: 'sneaker',
    skin: ['#E2B08A', '#C48E68'], hair: 'swoop', hairColor: ['#3A2418', '#6A4630'], glasses: false, brow: '#3A2418', rim: '#FFF4DC' },
  ikGillis: { top: 'blazer', jacket: ['#B8966A', '#94744C', '#725636'], tee: '#F4ECDC', tie: '#7A2E2A', pants: ['#5A5248', '#423C34'], shoes: 'dress',
    skin: ['#F2CDB0', '#D8AA88'], hair: 'slick', hairColor: ['#5A4430', '#7E6448'], glasses: false, brow: '#5A4430', rim: '#FFF0D8' },
  ikFriend: { top: 'shirt', jacket: ['#FF9A7A', '#E8735A', '#C25640'], tee: '#FFF2E6', pants: ['#2E3A4E', '#202A3A'], shoes: 'sneaker',
    skin: ['#9A6440', '#7A4C2E'], hair: 'bun', hairColor: ['#1E1410', '#3E2A20'], glasses: false, brow: '#1E1410', rim: '#FFE4D0' },
  ikLabA: { top: 'blazer', jacket: ['#FFFFFF', '#E6EBF0', '#C4CCD6'], tee: '#8AB4E0', tie: '#3A5A9A', pants: ['#3A3E4A', '#2A2E38'], shoes: 'dress',
    skin: ['#F0C8A4', '#D6A47E'], hair: 'side', hairColor: ['#4A3A2A', '#6A5440'], glasses: true, frames: '#3A3A44', brow: '#4A3A2A', rim: '#EAF2FF' },
  ikLabB: { top: 'blazer', jacket: ['#FFFFFF', '#E6EBF0', '#C4CCD6'], tee: '#E0A0B0', pants: ['#4A3E4A', '#342A34'], shoes: 'dress',
    skin: ['#C8946C', '#A8744E'], hair: 'bun', hairColor: ['#2A1A12', '#4A3222'], glasses: false, brow: '#2A1A12', rim: '#EAF2FF' },
  ikLabC: { top: 'blazer', jacket: ['#FFFFFF', '#E6EBF0', '#C4CCD6'], tee: '#9AD0A0', pants: ['#2E3A34', '#202A24'], shoes: 'dress',
    skin: ['#E8BC98', '#C89A76'], hair: 'swoop', hairColor: ['#8A6A3A', '#B08E5A'], glasses: true, frames: '#5A3A2A', brow: '#8A6A3A', rim: '#EAF2FF' },
  ikVolA: { top: 'shirt', jacket: ['#FFC85A', '#F2A83A', '#CC8420'], tee: '#FFFFFF', pants: ['#3A4A6A', '#2A3650'], shoes: 'sneaker',
    skin: ['#F0C8A4', '#D6A47E'], hair: 'bun', hairColor: ['#B0702A', '#D09048'], glasses: false, brow: '#8A5420', rim: '#FFF2D0' },
  ikVolB: { top: 'shirt', jacket: ['#9A8AE8', '#7A6ACC', '#5A4CA8'], tee: '#FFFFFF', pants: ['#3A3A44', '#2A2A32'], shoes: 'sneaker',
    skin: ['#8A5A3A', '#6A4228'], hair: 'side', hairColor: ['#1A1210', '#3A2A20'], glasses: true, frames: '#2A2A30', brow: '#1A1210', rim: '#EEE8FF' },
  ikWorker: { top: 'hivis', jacket: ['#FFB24A', '#F28C1E', '#C86A10'], tee: '#5A6A7A', pants: ['#3A4656', '#2A3442'], shoes: 'boot',
    skin: ['#D8A47E', '#B8845E'], hair: 'none', hairColor: ['#3A2A1E', '#5A4430'], glasses: false, brow: '#3A2A1E', rim: '#FFF0D8', hardhat: true },
  ikStaff: { top: 'shirt', jacket: ['#5A8AE0', '#3A6AC8', '#2A50A0'], tee: '#FFE06A', pants: ['#2E3446', '#20263A'], shoes: 'sneaker',
    skin: ['#F2CDB0', '#D8AA88'], hair: 'side', hairColor: ['#C8A04A', '#E8C470'], glasses: false, brow: '#A8803A', rim: '#EEF4FF' },
  // # Uber-in-the-rain story Short (2026-12-03): your two friends (yellow raincoat, green jacket), a ride driver at home
  // # (red hoodie) + a second driver, a couple who take the bus, a taxi driver, a soaked taxi-queue rider
  ubFriendA: { top: 'shirt', jacket: ['#FFE066', '#F7C531', '#D19E12'], tee: '#FFFFFF', pants: ['#34486E', '#243552'], shoes: 'boot',
    skin: ['#E8B48E', '#C8906A'], hair: 'bun', hairColor: ['#6A3A1E', '#9A5E36'], glasses: false, brow: '#5A2E18', rim: '#FFF4C8' },
  ubFriendB: { top: 'blazer', jacket: ['#7ED39A', '#48B06E', '#2E8A50'], tee: '#FFF8EE', pants: ['#3A3A48', '#2A2A36'], shoes: 'sneaker',
    skin: ['#A06A44', '#80502E'], hair: 'side', hairColor: ['#1A1210', '#3A2A20'], glasses: false, brow: '#1A1210', rim: '#E8FFF0' },
  ubDriver: { top: 'shirt', jacket: ['#FF7A66', '#E8503E', '#BE3626'], tee: '#2E2E38', pants: ['#2E3A54', '#202A40'], shoes: 'sneaker',
    skin: ['#C88C62', '#A86C44'], hair: 'bun', hairColor: ['#2A1810', '#4E3224'], glasses: false, brow: '#2A1810', rim: '#FFE6DC' },
  ubDriver2: { top: 'shirt', jacket: ['#8A9AE8', '#6474CC', '#4A58A8'], tee: '#FFFFFF', pants: ['#3A3A44', '#2A2A32'], shoes: 'sneaker',
    skin: ['#F0C8A4', '#D6A47E'], hair: 'swoop', hairColor: ['#B07A3A', '#D09A58'], glasses: true, frames: '#2A2A30', brow: '#8A5A2A', rim: '#EEF0FF' },
  ubCoupleA: { top: 'blazer', jacket: ['#C89AE8', '#A474CC', '#7E52A8'], tee: '#FFFFFF', pants: ['#2E3446', '#20263A'], shoes: 'dress',
    skin: ['#F2CDB0', '#D8AA88'], hair: 'bun', hairColor: ['#C8A04A', '#E8C470'], glasses: false, brow: '#A8803A', rim: '#F6ECFF' },
  ubCoupleB: { top: 'blazer', jacket: ['#5A6A8A', '#44526E', '#303C54'], tee: '#F2E6D8', tie: '#C8503A', pants: ['#3A3E4A', '#2A2E38'], shoes: 'dress',
    skin: ['#8A5A3A', '#6A4228'], hair: 'slick', hairColor: ['#1A1210', '#3A2A20'], glasses: true, frames: '#3A2A20', brow: '#1A1210', rim: '#E8F0FF' },
  ubTaxi: { top: 'shirt', jacket: ['#FFD23A', '#F2B300', '#C88E00'], tee: '#2A2A30', pants: ['#2A2A34', '#1E1E26'], shoes: 'boot',
    skin: ['#D8A47E', '#B8845E'], hair: 'none', hairColor: ['#3A2A1E', '#5A4430'], glasses: false, brow: '#3A2A1E', rim: '#FFF0C8' },
  ubWet: { top: 'blazer', jacket: ['#E89A6A', '#CC7A48', '#A85C30'], tee: '#FFFFFF', pants: ['#3A4656', '#2A3442'], shoes: 'dress',
    skin: ['#E2B08A', '#C48E68'], hair: 'side', hairColor: ['#3A2418', '#6A4630'], glasses: false, brow: '#3A2418', rim: '#FFEEDC' },
  pubA: { top: 'shirt', jacket: ['#FFD66A', '#F2B83A', '#C8921A'], tee: '#FFFFFF', pants: ['#3A5A8A', '#2A4468'], shoes: 'sneaker',
    skin: ['#D9A47C', '#BA845C'], hair: 'swoop', hairColor: ['#2A1A10', '#5A3E28'], glasses: false, brow: '#2A1A10', rim: '#FFF0C0' },
  pubB: { top: 'blazer', jacket: ['#7AC8F2', '#4AA2D8', '#2E7EB4'], tee: '#FFFFFF', pants: ['#2E3A4E', '#222C3C'], shoes: 'dress',
    skin: ['#F2CBA8', '#D8A682'], hair: 'bun', hairColor: ['#8A5A2A', '#C08A4A'], glasses: true, frames: '#2A1E14', brow: '#6A4420', rim: '#E0F4FF' },
  trustee: { top: 'blazer', jacket: ['#A8AEB8', '#848B96', '#626872'], tee: '#FFFFFF', tie: '#2E7A5A', pants: ['#30343C', '#24272E'], shoes: 'dress',
    skin: ['#E2B28C', '#C49068'], hair: 'none', hairColor: ['#5A5048', '#8A8078'], glasses: true, frames: '#2A2420', brow: '#5A5048', rim: '#EEF2F6' },
  // # "The Man Who Bought 12,150 Pudding Cups" character-con Short (2026-12-02): David Phillips 1999 (UC Davis engineer —
  // # big glasses, mint short-sleeve shirt, khakis), a discount-store cashier (red apron), a store manager (navy blazer),
  // # charity volunteers (plain orange vests — no real logos), shoppers walking past
  pdDavid: { top: 'shirt', jacket: ['#8EDCC0', '#62C0A2', '#3E9C80'], tee: '#FFFFFF', pants: ['#C8A878', '#A88A5C'], shoes: 'sneaker',
    skin: ['#F0C6A0', '#D4A27C'], hair: 'side', hairColor: ['#6A4A2E', '#8E6A48'], glasses: true, frames: '#2A2420', brow: '#5A3E26', rim: '#FFF6E0' },
  pdCashier: { top: 'shirt', jacket: ['#FFE08A', '#F2C45A', '#D0A03A'], tee: '#FFFFFF', pants: ['#2E3446', '#20242F'], shoes: 'sneaker',
    skin: ['#B8805A', '#98623E'], hair: 'bun', hairColor: ['#1E140E', '#3A2A1E'], glasses: false, brow: '#1E140E', rim: '#FFF0D8', apron: true },
  pdManager: { top: 'blazer', jacket: ['#3E5A9A', '#2E4880', '#203466'], tee: '#FFFFFF', tie: '#E8735A', pants: ['#2A2E38', '#1E222A'], shoes: 'dress',
    skin: ['#E8BC98', '#C89A74'], hair: 'slick', hairColor: ['#9A9A9A', '#C0C0C0'], glasses: false, brow: '#8A8A8A', rim: '#EEF2FA' },
  pdVolA: { top: 'shirt', jacket: ['#FF9A4A', '#F07A2A', '#C85E18'], tee: '#FFFFFF', pants: ['#3A4A6A', '#2A3650'], shoes: 'sneaker',
    skin: ['#8A5A3A', '#6A4228'], hair: 'swoop', hairColor: ['#14100C', '#3A2A1E'], glasses: false, brow: '#14100C', rim: '#FFF0D8' },
  pdVolB: { top: 'shirt', jacket: ['#FF9A4A', '#F07A2A', '#C85E18'], tee: '#FFFFFF', pants: ['#4A3E4A', '#342A34'], shoes: 'sneaker',
    skin: ['#F2CDB0', '#D8AA88'], hair: 'bun', hairColor: ['#C8862A', '#E0A44A'], glasses: true, frames: '#5A3A2A', brow: '#9A6420', rim: '#FFF0D8' },
  pdVolC: { top: 'shirt', jacket: ['#FF9A4A', '#F07A2A', '#C85E18'], tee: '#FFFFFF', pants: ['#2E3A34', '#202A24'], shoes: 'sneaker',
    skin: ['#D8A47E', '#B8845E'], hair: 'none', hairColor: ['#C8C8C8', '#E8E8E8'], glasses: false, brow: '#B8B8B8', rim: '#FFF0D8' },
  pdShopA: { top: 'shirt', jacket: ['#E8A0C8', '#CC80AC', '#A8608A'], tee: '#FFFFFF', pants: ['#3A4A6A', '#2A3650'], shoes: 'sneaker',
    skin: ['#E8BC98', '#C89A74'], hair: 'bun', hairColor: ['#5A3A22', '#7A5634'], glasses: false, brow: '#5A3A22', rim: '#FFF0F6' },
  pdShopB: { top: 'shirt', jacket: ['#9AB8E8', '#7A9ACC', '#5A7AA8'], tee: '#FFFFFF', pants: ['#4A4A52', '#34343A'], shoes: 'sneaker',
    skin: ['#9A6440', '#7A4C2E'], hair: 'side', hairColor: ['#14100C', '#3A2A1E'], glasses: false, brow: '#14100C', rim: '#EEF4FF' },
  // # hotel resort-fee story Short (2026-12-05): your best friend (coral jacket), the front-desk clerk (hotel uniform), two guests
  htFriend: { top: 'shirt', jacket: ['#FF8A6A', '#F06A4A', '#C84E30'], tee: '#FFF6E8', pants: ['#2E5A7A', '#20445E'], shoes: 'sneaker',
    skin: ['#C8906A', '#A8704C'], hair: 'swoop', hairColor: ['#2A1A12', '#4A3020'], glasses: false, brow: '#2A1A12', rim: '#FFEEDC' },
  htClerk: { top: 'blazer', jacket: ['#7A2E4A', '#5E2038', '#44162A'], tee: '#FFFFFF', tie: '#E8B84A', pants: ['#2A2430', '#1E1A24'], shoes: 'dress',
    skin: ['#E8BC98', '#C89A74'], hair: 'slick', hairColor: ['#3A2418', '#5A3A26'], glasses: false, brow: '#3A2418', rim: '#FFF0E0' },
  htGuestA: { top: 'shirt', jacket: ['#6AD0C8', '#44B0A8', '#2E8A84'], tee: '#FFFFFF', pants: ['#E8D8B8', '#C8B898'], shoes: 'sneaker',
    skin: ['#E2B08A', '#C48E68'], hair: 'bun', hairColor: ['#C88A3A', '#E8AA5A'], glasses: false, brow: '#8A5A2A', rim: '#EEFFFC' },
  htGuestB: { top: 'shirt', jacket: ['#B8A0E8', '#9A80CC', '#7A60A8'], tee: '#FFFFFF', pants: ['#3A3A48', '#2A2A36'], shoes: 'sneaker',
    skin: ['#8A5434', '#6A3E22'], hair: 'side', hairColor: ['#14100C', '#2A1E14'], glasses: false, brow: '#14100C', rim: '#F4EEFF' },
  // # casino chips story Short (2026-12-05): cashier at the cage (emerald waistcoat), blackjack dealer (black vest, gold tie),
  // # corner-shop keeper (striped apron), taxi driver (orange shirt), two researchers (lab white), two test players, a surveillance officer
  csCashier: { top: 'blazer', jacket: ['#3EAE7A', '#2A8A5E', '#1C6A46'], tee: '#FFFFFF', tie: '#E8B84A', pants: ['#2A2A32', '#1E1E26'], shoes: 'dress',
    skin: ['#C88C62', '#A86C44'], hair: 'bun', hairColor: ['#1E140E', '#3A2A1E'], glasses: false, brow: '#1E140E', rim: '#EFFFF4' },
  csDealer: { top: 'blazer', jacket: ['#3A3440', '#2A2530', '#1C1820'], tee: '#FFFFFF', tie: '#E8B84A', pants: ['#24202A', '#1A171F'], shoes: 'dress',
    skin: ['#F0C8A4', '#D6A47E'], hair: 'bun', hairColor: ['#8A3A22', '#B05A36'], glasses: false, brow: '#7A3220', rim: '#FFF0E0' },
  csShop: { top: 'shirt', jacket: ['#F2D86A', '#D8BC48', '#B89A2E'], tee: '#FFFFFF', pants: ['#3A4A5A', '#2A3644'], shoes: 'sneaker',
    skin: ['#9A6440', '#7A4C2E'], hair: 'none', hairColor: ['#2A1E14', '#4A3626'], glasses: true, frames: '#2A1E14', brow: '#2A1E14', rim: '#FFF6D8', apron: true },
  csTaxi: { top: 'shirt', jacket: ['#FFA24A', '#F0822A', '#C86418'], tee: '#2A2A30', pants: ['#2E3446', '#20242F'], shoes: 'boot',
    skin: ['#D8A47E', '#B8845E'], hair: 'slick', hairColor: ['#5A5048', '#8A8078'], glasses: false, brow: '#4A4038', rim: '#FFF0D8' },
  csLabA: { top: 'blazer', jacket: ['#FFFFFF', '#E6ECF2', '#C8D2DC'], tee: '#7AC8F2', pants: ['#3A4256', '#2A3042'], shoes: 'dress',
    skin: ['#E8BC98', '#C89A74'], hair: 'bun', hairColor: ['#5A3A22', '#7A5634'], glasses: true, frames: '#2A2420', brow: '#5A3A22', rim: '#F4FAFF' },
  csLabB: { top: 'blazer', jacket: ['#FFFFFF', '#E6ECF2', '#C8D2DC'], tee: '#F2A07A', pants: ['#2E2E38', '#22222A'], shoes: 'dress',
    skin: ['#8A5A3A', '#6A4228'], hair: 'side', hairColor: ['#14100C', '#3A2A1E'], glasses: false, brow: '#14100C', rim: '#F4FAFF' },
  csPlayA: { top: 'shirt', jacket: ['#E87A9A', '#CC5A7C', '#A8405E'], tee: '#FFFFFF', pants: ['#2E3A54', '#202A40'], shoes: 'sneaker',
    skin: ['#F2CDB0', '#D8AA88'], hair: 'swoop', hairColor: ['#C8862A', '#E0A44A'], glasses: false, brow: '#9A6420', rim: '#FFF0F6' },
  csPlayB: { top: 'shirt', jacket: ['#8AD07A', '#62B052', '#448A38'], tee: '#FFFFFF', pants: ['#3A3A44', '#2A2A32'], shoes: 'sneaker',
    skin: ['#C8906A', '#A8704C'], hair: 'slick', hairColor: ['#2A1A12', '#4A3020'], glasses: true, frames: '#2A1A12', brow: '#2A1A12', rim: '#F0FFEC' },
  csGuard2: { top: 'blazer', jacket: ['#4A4A56', '#383842', '#26262E'], tee: '#FFFFFF', pants: ['#22283A', '#181C2A'], shoes: 'dress',
    skin: ['#F0C8A4', '#D6A47E'], hair: 'bun', hairColor: ['#3A2418', '#5A3A26'], glasses: true, frames: '#2A1E14', brow: '#3A2418', rim: '#E8F0FF' },
  csGuard: { top: 'blazer', jacket: ['#2E3A5A', '#222C46', '#182034'], tee: '#FFFFFF', tie: '#C8503A', pants: ['#22283A', '#181C2A'], shoes: 'dress',
    skin: ['#A06A44', '#80502E'], hair: 'none', hairColor: ['#1A1210', '#3A2A20'], glasses: false, brow: '#1A1210', rim: '#E8F0FF' },
  // # 2026-12-05 owner-scripted story remakes — plane (pl*), $120 steak (st*), loyalty card (ly*), casino free drinks (cd*)
  plLeo: { top: 'shirt', jacket: ['#FFB65C', '#F29A2E', '#C8761A'], tee: '#FFFFFF', pants: ['#3A4A6A', '#2A3650'], shoes: 'sneaker',
    skin: ['#E8B48E', '#C8906A'], hair: 'swoop', hairColor: ['#5A3420', '#7A4E30'], glasses: false, brow: '#4A2A18', rim: '#FFF2DC' },
  plPlanner: { top: 'blazer', jacket: ['#5ED6C8', '#2EB4A6', '#1E8A80'], tee: '#FFFFFF', pants: ['#2E3446', '#20263A'], shoes: 'dress',
    skin: ['#C8906A', '#A8704C'], hair: 'bun', hairColor: ['#1A1210', '#3A2A20'], glasses: true, frames: '#2A1A12', brow: '#1A1210', rim: '#E8FFFA' },
  plDad: { top: 'shirt', jacket: ['#8AD07A', '#62B052', '#448A38'], tee: '#FFFFFF', pants: ['#E8D8B8', '#C8B898'], shoes: 'sneaker',
    skin: ['#F0C8A4', '#D6A47E'], hair: 'side', hairColor: ['#B07A3A', '#D09A58'], glasses: false, brow: '#8A5A2A', rim: '#F0FFEC' },
  plMum: { top: 'shirt', jacket: ['#FF9AB8', '#F0789A', '#C85A7A'], tee: '#FFFFFF', pants: ['#3A4A6A', '#2A3650'], shoes: 'sneaker',
    skin: ['#F0C8A4', '#D6A47E'], hair: 'bun', hairColor: ['#6A3A1E', '#9A5E36'], glasses: false, brow: '#5A2E18', rim: '#FFF0F6' },
  plBiz: { top: 'blazer', jacket: ['#7A8496', '#5E6878', '#444C5A'], tee: '#FFFFFF', tie: '#E8443A', pants: ['#3A3F4A', '#2A2E36'], shoes: 'dress',
    skin: ['#A06A44', '#80502E'], hair: 'slick', hairColor: ['#14100C', '#3A2A1E'], glasses: false, brow: '#14100C', rim: '#EEF2FF' },
  plAgent: { top: 'blazer', jacket: ['#E8605A', '#CC443E', '#A8302A'], tee: '#FFFFFF', tie: '#F2C94A', pants: ['#2A2430', '#1E1A24'], shoes: 'dress',
    skin: ['#E8BC98', '#C89A74'], hair: 'bun', hairColor: ['#2A1810', '#4E3224'], glasses: false, brow: '#2A1810', rim: '#FFF0EC' },
  plResearch: { top: 'blazer', jacket: ['#FFFFFF', '#E6ECF2', '#C8D2DC'], tee: '#7AB0E8', pants: ['#2E3446', '#20263A'], shoes: 'dress',
    skin: ['#F2CDB0', '#D8AA88'], hair: 'side', hairColor: ['#8A8A8A', '#B0B0B0'], glasses: true, frames: '#2A2A30', brow: '#6A6A6A', rim: '#F4FAFF' },
  // # 2026-12-11 long "How to Build a Billion-Dollar Business" redraw (bb*): Sara Blakely (blonde, red top — an outfit cue,
  // # not a face likeness), Michael Dubin (dark hair, navy shirt), a TV talk-show host (generic, no likeness), a warehouse packer
  bbSara: { top: 'shirt', jacket: ['#FF6A6A', '#E84A4E', '#C0343A'], tee: '#FFFFFF', pants: ['#F4F0EA', '#D8D2C8'], shoes: 'dress',
    skin: ['#F4D2B4', '#DCAE8C'], hair: 'bun', hairColor: ['#F2CC6A', '#FFE6A0'], glasses: false, brow: '#B88A3A', rim: '#FFF0F0' },
  bbDubin: { top: 'shirt', jacket: ['#4A6A9A', '#36507A', '#26385A'], tee: '#FFFFFF', pants: ['#2A2E3A', '#1E222C'], shoes: 'sneaker',
    skin: ['#F0C8A4', '#D6A47E'], hair: 'side', hairColor: ['#3A2A1E', '#5A4230'], glasses: false, brow: '#3A2A1E', rim: '#EAF2FF' },
  bbHost: { top: 'blazer', jacket: ['#B86AE0', '#9A4CC4', '#7A34A0'], tee: '#FFF4E8', pants: ['#3A2A4A', '#2A1E36'], shoes: 'dress',
    skin: ['#8A5A3A', '#6A4228'], hair: 'bun', hairColor: ['#1A1210', '#3A2A20'], glasses: false, brow: '#1A1210', rim: '#F8ECFF' },
  // # Microsoft long redraw (2026-12-11): two young 1975 founders — a sandy-haired one in big glasses + v-neck, a dark-haired one in a brown jacket
  msFounderA: { top: 'shirt', jacket: ['#C8A46A', '#AA8650', '#8A6A3A'], tee: '#F4ECDC', pants: ['#5A4A3A', '#463A2C'], shoes: 'dress',
    skin: ['#F4D2B4', '#DCAE8C'], hair: 'swoop', hairColor: ['#C89A5A', '#E8BC7A'], glasses: true, frames: '#5A4A3A', brow: '#A87A3A', rim: '#FFF4E0' },
  msFounderB: { top: 'blazer', jacket: ['#8A5A3A', '#6A4228', '#4E301C'], tee: '#E8DCC8', pants: ['#3A3A44', '#2A2A32'], shoes: 'dress',
    skin: ['#F0C8A4', '#D6A47E'], hair: 'side', hairColor: ['#3A2418', '#5A3A24'], glasses: false, brow: '#3A2418', rim: '#FFF0E0' },
  // # AI Explained redraw (2026-12-11): grandma (silver bun, lilac cardigan, glasses), a garden apron
  aiGran: { top: 'shirt', jacket: ['#B8A0D8', '#9A82BC', '#7C66A0'], tee: '#FFF8EC', pants: ['#6A6478', '#544E62'], shoes: 'dress',
    skin: ['#F0CCAE', '#D4A888'], hair: 'bun', hairColor: ['#D8D8DC', '#F2F2F4'], glasses: true, frames: '#7A6A8A', brow: '#C8C8CC', rim: '#FFF4FA', apron: true },
  bbPacker: { top: 'hivis', jacket: ['#FFC83A', '#F2A81E', '#C8860E'], tee: '#FFFFFF', pants: ['#3A4A6A', '#2A3650'], shoes: 'boot',
    skin: ['#C8906A', '#A8704C'], hair: 'swoop', hairColor: ['#1A1210', '#3A2A20'], glasses: false, brow: '#1A1210', rim: '#FFF6DC' },
  // # 2026-12-06 Billion-Dollar Business remake (bl*): Houston the programmer founder, his co-founder, friends, investors, staff
  blHouston: { top: 'shirt', jacket: ['#3A3E4C', '#2A2E3A', '#1E2230'], tee: '#FFFFFF', pants: ['#4A6A9A', '#36507A'], shoes: 'sneaker',
    skin: ['#F2CDB0', '#D8AA88'], hair: 'swoop', hairColor: ['#4A2E1C', '#6A442A'], glasses: false, brow: '#3A2414', rim: '#EAF4FF' },
  blFriendA: { top: 'shirt', jacket: ['#FF9A7A', '#F07858', '#C85A3E'], tee: '#FFFFFF', pants: ['#3A4A6A', '#2A3650'], shoes: 'sneaker',
    skin: ['#C8906A', '#A8704C'], hair: 'bun', hairColor: ['#1A1210', '#3A2A20'], glasses: false, brow: '#1A1210', rim: '#FFF0EC' },
  blFriendB: { top: 'shirt', jacket: ['#7FE0C4', '#52C4A6', '#36A088'], tee: '#FFFFFF', pants: ['#E8D8B8', '#C8B898'], shoes: 'sneaker',
    skin: ['#8A5A3A', '#6A4228'], hair: 'side', hairColor: ['#14100C', '#3A2A1E'], glasses: true, frames: '#14100C', brow: '#14100C', rim: '#ECFFF8' },
  blFriendC: { top: 'blazer', jacket: ['#F2C94A', '#D8A82E', '#B0861A'], tee: '#FFFFFF', pants: ['#2E3A54', '#202A40'], shoes: 'dress',
    skin: ['#F0C8A4', '#D6A47E'], hair: 'slick', hairColor: ['#B07A3A', '#D09A58'], glasses: false, brow: '#8A5A2A', rim: '#FFF8E0' },
  blFriendD: { top: 'shirt', jacket: ['#B8A0E8', '#9A80CC', '#7A60A8'], tee: '#FFFFFF', pants: ['#3A3A48', '#2A2A36'], shoes: 'sneaker',
    skin: ['#E8BC98', '#C89A74'], hair: 'bun', hairColor: ['#C8862A', '#E0A44A'], glasses: false, brow: '#9A6420', rim: '#F6F0FF' },
  blWoodside: { top: 'blazer', jacket: ['#4A5266', '#363C4E', '#262A38'], tee: '#FFFFFF', tie: '#2E7BF0', pants: ['#2A2E3A', '#1E222C'], shoes: 'dress',
    skin: ['#F0C8A4', '#D6A47E'], hair: 'slick', hairColor: ['#8A847C', '#A8A29A'], glasses: false, brow: '#6A645C', rim: '#EEF2FF' },
  blInvA: { top: 'blazer', jacket: ['#2E5A8A', '#22466E', '#183456'], tee: '#FFFFFF', tie: '#F2C94A', pants: ['#22283A', '#181C2A'], shoes: 'dress',
    skin: ['#A06A44', '#80502E'], hair: 'none', hairColor: ['#1A1210', '#3A2A20'], glasses: true, frames: '#1A1210', brow: '#1A1210', rim: '#E8F0FF' },
  blInvB: { top: 'blazer', jacket: ['#8A3A5A', '#6E2846', '#541C34'], tee: '#FFF6E8', pants: ['#2A2430', '#1E1A24'], shoes: 'dress',
    skin: ['#F2CDB0', '#D8AA88'], hair: 'bun', hairColor: ['#C8A060', '#E0BC80'], glasses: false, brow: '#9A7A40', rim: '#FFF0F6' },
  blStaffA: { top: 'shirt', jacket: ['#36B868', '#24984E', '#18783A'], tee: '#FFFFFF', pants: ['#3A3A48', '#2A2A36'], shoes: 'sneaker',
    skin: ['#C88C62', '#A86C44'], hair: 'side', hairColor: ['#14100C', '#3A2A1E'], glasses: false, brow: '#14100C', rim: '#ECFFF2', apron: true },
  blStaffB: { top: 'shirt', jacket: ['#FF9AB8', '#F0789A', '#C85A7A'], tee: '#FFFFFF', pants: ['#2E3A54', '#202A40'], shoes: 'sneaker',
    skin: ['#E8BC98', '#C89A74'], hair: 'bun', hairColor: ['#2A1810', '#4E3224'], glasses: true, frames: '#2A1810', brow: '#2A1810', rim: '#FFF0F6', apron: true },
  stMum: { top: 'blazer', jacket: ['#C89AE8', '#A474CC', '#7E52A8'], tee: '#FFF6E8', pants: ['#3A3448', '#2A2636'], shoes: 'dress',
    skin: ['#8A5A3A', '#6A4228'], hair: 'bun', hairColor: ['#D8D4CE', '#F0ECE6'], glasses: true, frames: '#7A4A2A', brow: '#9A948C', rim: '#F8F0FF' },
  stWaiter: { top: 'blazer', jacket: ['#3A3440', '#2A2630', '#1E1A22'], tee: '#FFFFFF', tie: '#B8302A', pants: ['#2A2630', '#1E1A22'], shoes: 'dress',
    skin: ['#E8BC98', '#C89A74'], hair: 'slick', hairColor: ['#3A2418', '#5A3A26'], glasses: false, brow: '#3A2418', rim: '#FFF0E0', apron: true },
  stChef: { top: 'shirt', jacket: ['#FFFFFF', '#F0F0F0', '#D8D8D8'], tee: '#FFFFFF', pants: ['#2E2E38', '#22222A'], shoes: 'dress',
    skin: ['#C88C62', '#A86C44'], hair: 'none', hairColor: ['#2A1810', '#4E3224'], glasses: false, brow: '#2A1810', rim: '#FFF6EC', apron: true },
  stGuestA: { top: 'shirt', jacket: ['#6AD0C8', '#44B0A8', '#2E8A84'], tee: '#FFFFFF', pants: ['#3A3A48', '#2A2A36'], shoes: 'sneaker',
    skin: ['#F0C8A4', '#D6A47E'], hair: 'swoop', hairColor: ['#C8862A', '#E0A44A'], glasses: false, brow: '#9A6420', rim: '#E8FFFA' },
  stGuestB: { top: 'blazer', jacket: ['#F2C94A', '#D8A82E', '#B0861A'], tee: '#FFFFFF', pants: ['#2E3A54', '#202A40'], shoes: 'dress',
    skin: ['#A06A44', '#80502E'], hair: 'side', hairColor: ['#1A1210', '#3A2A20'], glasses: true, frames: '#1A1210', brow: '#1A1210', rim: '#FFF8E0' },
  lyBarista: { top: 'shirt', jacket: ['#FFFFFF', '#F2EEE8', '#D8D2CA'], tee: '#FFFFFF', pants: ['#2E2E38', '#22222A'], shoes: 'sneaker',
    skin: ['#C8906A', '#A8704C'], hair: 'bun', hairColor: ['#1A1210', '#3A2A20'], glasses: false, brow: '#1A1210', rim: '#F0FFF4', apron: true },
  lyRegular: { top: 'shirt', jacket: ['#B8A0E8', '#9A80CC', '#7A60A8'], tee: '#FFFFFF', pants: ['#3A3A48', '#2A2A36'], shoes: 'sneaker',
    skin: ['#F0C8A4', '#D6A47E'], hair: 'side', hairColor: ['#6A3A1E', '#9A5E36'], glasses: true, frames: '#3A2418', brow: '#5A2E18', rim: '#F6F0FF' },
  lyAnalyst: { top: 'blazer', jacket: ['#FF8A6A', '#F06A4A', '#C84E30'], tee: '#FFFFFF', pants: ['#2E3446', '#20263A'], shoes: 'dress',
    skin: ['#E8BC98', '#C89A74'], hair: 'swoop', hairColor: ['#14100C', '#3A2A1E'], glasses: true, frames: '#14100C', brow: '#14100C', rim: '#FFF0EC' },
  cdFriend: { top: 'shirt', jacket: ['#FF9AB8', '#F0789A', '#C85A7A'], tee: '#FFFFFF', pants: ['#2E3A54', '#202A40'], shoes: 'sneaker',
    skin: ['#C88C62', '#A86C44'], hair: 'swoop', hairColor: ['#1A1210', '#3A2A20'], glasses: false, brow: '#1A1210', rim: '#FFF0F6' },
  cdWaitress: { top: 'blazer', jacket: ['#E8443A', '#C8302A', '#A0221E'], tee: '#FFFFFF', tie: '#1E1A22', pants: ['#1E1A22', '#141018'], shoes: 'dress',
    skin: ['#F2CDB0', '#D8AA88'], hair: 'bun', hairColor: ['#C8862A', '#E0A44A'], glasses: false, brow: '#9A6420', rim: '#FFECE8' },
  cdDealer: { top: 'blazer', jacket: ['#2A2430', '#1E1A24', '#141018'], tee: '#FFFFFF', tie: '#E8B84A', pants: ['#2A2430', '#1E1A24'], shoes: 'dress',
    skin: ['#8A5A3A', '#6A4228'], hair: 'slick', hairColor: ['#14100C', '#3A2A1E'], glasses: false, brow: '#14100C', rim: '#FFF6DC' },
  cdPlayerA: { top: 'shirt', jacket: ['#7ED39A', '#48B06E', '#2E8A50'], tee: '#FFF8EE', pants: ['#3A3A48', '#2A2A36'], shoes: 'sneaker',
    skin: ['#F0C8A4', '#D6A47E'], hair: 'side', hairColor: ['#B07A3A', '#D09A58'], glasses: true, frames: '#2A2A30', brow: '#8A5A2A', rim: '#E8FFF0' },
  cdPlayerB: { top: 'blazer', jacket: ['#5CC6FF', '#2B8FE0', '#1A62B0'], tee: '#FFFFFF', pants: ['#2A2430', '#1E1A24'], shoes: 'dress',
    skin: ['#E8B48E', '#C8906A'], hair: 'bun', hairColor: ['#6A3A1E', '#9A5E36'], glasses: false, brow: '#5A2E18', rim: '#EEF6FF' },
  // # 2026-12-06 tip-screen Short: two cab drivers, the two screen makers (blue company A, orange company B), a rider
  tpDriverA: { top: 'shirt', jacket: ['#6AC8A0', '#4AA880', '#2E8A62'], tee: '#FFFFFF', pants: ['#3A3440', '#2A2430'], shoes: 'boot',
    skin: ['#C88C62', '#A86C44'], hair: 'slick', hairColor: ['#1A1210', '#3A2A20'], glasses: false, brow: '#1A1210', rim: '#F0FFF6' },
  tpDriverB: { top: 'shirt', jacket: ['#FF9A6A', '#F07A4A', '#C85A30'], tee: '#FFF4E2', pants: ['#3A3A48', '#2A2A36'], shoes: 'boot',
    skin: ['#F0C8A4', '#D6A47E'], hair: 'none', hairColor: ['#6A4A2E', '#8A6A4A'], glasses: true, frames: '#3A2418', brow: '#6A4A2E', rim: '#FFF4EC' },
  tpMakerA: { top: 'shirt', jacket: ['#6AA8FF', '#3A7BE0', '#2A5AB0'], tee: '#FFFFFF', pants: ['#3A3440', '#2A2430'], shoes: 'sneaker',
    skin: ['#E8BC98', '#C89A74'], hair: 'side', hairColor: ['#14100C', '#3A2A1E'], glasses: true, frames: '#14100C', brow: '#14100C', rim: '#EEF4FF' },
  tpMakerB: { top: 'shirt', jacket: ['#FFB06A', '#FF8A2A', '#D86A10'], tee: '#FFFFFF', pants: ['#3A3A48', '#2A2A36'], shoes: 'sneaker',
    skin: ['#A8704C', '#885434'], hair: 'bun', hairColor: ['#1A1210', '#3A2A20'], glasses: false, brow: '#1A1210', rim: '#FFF2E6' },
  // # 2026-12-06 gas-station Short: the store clerk, the tanker driver, two other drivers
  gsCashier: { top: 'shirt', jacket: ['#FF6A5A', '#E8443A', '#B82E26'], tee: '#FFFFFF', pants: ['#3A3440', '#2A2430'], shoes: 'sneaker',
    skin: ['#E8BC98', '#C89A74'], hair: 'bun', hairColor: ['#3A2418', '#5A3A28'], glasses: false, brow: '#3A2418', rim: '#FFF0EC', apron: true },
  gsTrucker: { top: 'shirt', jacket: ['#F4F0EA', '#DCD6CC', '#BEB6AA'], tee: '#E8443A', pants: ['#3A4656', '#2A3442'], shoes: 'boot',
    skin: ['#A8704C', '#885434'], hair: 'none', hairColor: ['#1A1210', '#3A2A20'], glasses: false, brow: '#1A1210', rim: '#FFF4EC' },
  gsDriverA: { top: 'shirt', jacket: ['#7FE0C4', '#5AC0A4', '#3EA88A'], tee: '#FFFFFF', pants: ['#3A3A48', '#2A2A36'], shoes: 'sneaker',
    skin: ['#F0C8A4', '#D6A47E'], hair: 'side', hairColor: ['#9A5E36', '#B8784A'], glasses: false, brow: '#6A3A1E', rim: '#F0FFF6' },
  gsDriverB: { top: 'blazer', jacket: ['#FFC86A', '#F2A83A', '#C8862A'], tee: '#FFFFFF', pants: ['#3A3440', '#2A2430'], shoes: 'dress',
    skin: ['#C88C62', '#A86C44'], hair: 'swoop', hairColor: ['#1A1210', '#3A2A20'], glasses: true, frames: '#1A1210', brow: '#1A1210', rim: '#FFF6E6' },
  // # 2026-12-06 ATM-fee Short: machine owner (orange vest), your bank's banker (blue suit), food-truck cook
  atOwner: { top: 'shirt', jacket: ['#FFA45A', '#FF8A3A', '#D86A1E'], tee: '#3A3440', pants: ['#3A3A48', '#2A2A36'], shoes: 'boot',
    skin: ['#D8A47E', '#B8845E'], hair: 'side', hairColor: ['#2A1A12', '#4A3020'], glasses: false, brow: '#2A1A12', rim: '#FFF0E0' },
  // # 2026-12-19 "Why the Rich Keep Getting Richer" story Short: Person A (spender), Person B (asset buyer), B later in a suit, banker
  rrA: { top: 'shirt', jacket: ['#FF9A4A', '#E8782A', '#B85A1A'], tee: '#FFF4E0', pants: ['#3A4A6A', '#2A3650'], shoes: 'sneaker',
    skin: ['#E8B48C', '#C8906A'], hair: 'side', hairColor: ['#3A2418', '#5A3A28'], glasses: false, brow: '#2A1A10', rim: '#FFF2E0' },
  rrB: { top: 'shirt', jacket: ['#3FC8B0', '#22A890', '#16806E'], tee: '#FFFFFF', pants: ['#2E3A4E', '#222C3C'], shoes: 'sneaker',
    skin: ['#9A6440', '#7A4A2C'], hair: 'swoop', hairColor: ['#1A1210', '#3A2A20'], glasses: false, brow: '#1A1210', rim: '#E8FFF8' },
  rrRich: { top: 'blazer', jacket: ['#2A3E6E', '#1E2E56', '#14203E'], tee: '#FFFFFF', tie: '#E8B83A', pants: ['#1E2638', '#141A28'], shoes: 'dress',
    skin: ['#9A6440', '#7A4A2C'], hair: 'swoop', hairColor: ['#1A1210', '#3A2A20'], glasses: false, brow: '#1A1210', rim: '#EAF0FF' },
  rrBanker: { top: 'blazer', jacket: ['#7A4AA8', '#5E3488', '#44246A'], tee: '#FFFFFF', tie: '#3FC8B0', pants: ['#2A2436', '#1E1A28'], shoes: 'dress',
    skin: ['#F2CDB0', '#D8AA88'], hair: 'bun', hairColor: ['#C8862A', '#E0A44A'], glasses: true, frames: '#1A1210', brow: '#9A6420', rim: '#F6F0FF' },
  atBanker: { top: 'blazer', jacket: ['#5A9AF0', '#3A7BE0', '#2A5AB0'], tee: '#FFFFFF', tie: '#E8443A', pants: ['#2A3448', '#1E2638'], shoes: 'dress',
    skin: ['#F0C8A4', '#D6A47E'], hair: 'slick', hairColor: ['#6A6A70', '#9A9AA0'], glasses: true, frames: '#1A1210', brow: '#4A4A50', rim: '#EAF4FF' },
  atCook: { top: 'shirt', jacket: ['#FF8AB0', '#FF6B9A', '#D84A7A'], tee: '#FFFFFF', pants: ['#3A3440', '#2A2430'], shoes: 'sneaker',
    skin: ['#A8704C', '#885434'], hair: 'bun', hairColor: ['#1A1210', '#3A2A20'], glasses: false, brow: '#1A1210', rim: '#FFF0F4', apron: true },
  tpRider: { top: 'blazer', jacket: ['#C8A0E8', '#A880CC', '#8860A8'], tee: '#FFFFFF', pants: ['#3A3A48', '#2A2A36'], shoes: 'dress',
    skin: ['#F2CDB0', '#D8AA88'], hair: 'swoop', hairColor: ['#C8862A', '#E0A44A'], glasses: false, brow: '#9A6420', rim: '#F6F0FF' },
}

export const getLookHD = (id: string): LookHD => {
  const l = LOOKS_HD[id]
  if (!l) throw new Error(`unknown HD look "${id}" (known: ${Object.keys(LOOKS_HD).join(', ')})`)
  return l
}

// # Tapered capsule along +y: width w1 at the joint, w2 at length L
const capsule = (L: number, w1: number, w2: number) =>
  `M${-w1 / 2} 0 L${-w2 / 2} ${L} A${w2 / 2} ${w2 / 2} 0 0 0 ${w2 / 2} ${L} L${w1 / 2} 0 A${w1 / 2} ${w1 / 2} 0 0 0 ${-w1 / 2} 0 Z`

// ------------------------------------------------------------
// FACE — white of the eye, pupil, highlight; light brows; small
// nose; mouth. Expression changes brows, lids and mouth.
// ------------------------------------------------------------
const BROW = '#8FC8F5', LINE = '#0B1326'
type FaceSpec = { browL: [number, number]; browR: [number, number]; browArc: number; eye: 'open' | 'wide' | 'happy' | 'lidded' | 'squint'; look: number; mouth: string; mouthFill?: string }
const FACES: Record<ExpressionId, FaceSpec> = {
  neutral: { browL: [-122, -120], browR: [-120, -122], browArc: -4, eye: 'open', look: 3, mouth: 'M-4 -63 Q10 -59 24 -65 Q16 -50 2 -56 Q-2 -59 -4 -63 Z', mouthFill: '#F4F7FC' },
  thinking: { browL: [-120, -120], browR: [-132, -126], browArc: -4, eye: 'open', look: 4, mouth: 'M2 -61 Q13 -58 23 -64 Q16 -52 5 -56 Z', mouthFill: '#F4F7FC' },
  shocked: { browL: [-130, -132], browR: [-132, -130], browArc: -6, eye: 'wide', look: 0, mouth: 'M-3 -60 A8 10 0 1 0 13 -60 A8 10 0 1 0 -3 -60', mouthFill: '#0A0F1E' },
  worried: { browL: [-114, -124], browR: [-124, -114], browArc: 2, eye: 'open', look: 0, mouth: 'M-6 -56 Q-1 -62 4 -58 Q9 -54 15 -60' },
  smiling: { browL: [-122, -124], browR: [-124, -122], browArc: -5, eye: 'happy', look: 0, mouth: 'M-8 -64 Q9 -59 26 -66 Q18 -45 0 -52 Q-6 -57 -8 -64 Z', mouthFill: '#F4F7FC' },
  smug: { browL: [-116, -116], browR: [-126, -122], browArc: -3, eye: 'lidded', look: 3, mouth: 'M2 -61 Q14 -59 24 -68 Q18 -54 4 -57 Z', mouthFill: '#F4F7FC' },
  angry: { browL: [-126, -114], browR: [-114, -126], browArc: 2, eye: 'squint', look: 0, mouth: 'M-6 -55 Q5 -63 16 -55' },
}

const Eye: React.FC<{ cx: number; spec: FaceSpec; blink?: number }> = ({ cx, spec, blink = 0 }) => {
  const cy = -100
  // # blink (idle life): a mostly-closed eye is a soft lid curve
  if (blink >= 0.9 && spec.eye !== 'happy') return <path d={`M${cx - 11} ${cy + 1} Q${cx} ${cy + 6} ${cx + 11} ${cy + 1}`} stroke={LINE} strokeWidth={4} fill="none" strokeLinecap="round" />
  if (spec.eye === 'happy') return <path d={`M${cx - 9} ${cy + 2} Q${cx} ${cy - 9} ${cx + 9} ${cy + 2}`} stroke={LINE} strokeWidth={4} fill="none" strokeLinecap="round" />
  const rx = 11.5, ry = (spec.eye === 'wide' ? 15 : spec.eye === 'squint' ? 8 : 13) * (1 - blink * 0.8)
  const lid = spec.eye === 'lidded' ? 8 : spec.eye === 'squint' ? 4 : 0
  const pr = spec.eye === 'wide' ? 6.5 : 8          // # big dark pupil like the reference
  const px = cx + spec.look, py = cy + 1.5
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#F3F6FC" />
      <circle cx={px} cy={py} r={pr} fill={LINE} />
      <circle cx={px + 2.8} cy={py - 3.2} r={2.6} fill="#FFFFFF" />
      <circle cx={px - 2.4} cy={py + 2.6} r={1.1} fill="#FFFFFF" opacity={0.7} />
      {lid > 0 && <path d={`M${cx - rx - 1} ${cy - ry - 1} L${cx + rx + 1} ${cy - ry - 1} L${cx + rx + 1} ${cy - ry + lid + 4} Q${cx} ${cy - ry + lid + 8} ${cx - rx - 1} ${cy - ry + lid + 4} Z`} fill="#1E2F55" />}
      {/* # dark upper lash line */}
      <path d={`M${cx - rx - 1.5} ${cy - ry * 0.25 + (lid > 0 ? lid : 0)} Q${cx} ${cy - ry - 3 + (lid > 0 ? lid + 4 : 0)} ${cx + rx + 1.5} ${cy - ry * 0.35 + (lid > 0 ? lid : 0)}`} stroke={LINE} strokeWidth={3.2} fill="none" strokeLinecap="round" />
    </g>
  )
}

// # to + mix (living film): the face is part-way from `expression` to `to` — brows and gaze slide,
// # eyes and mouth cross-fade (their shapes can't be morphed point by point)
export const FaceHD: React.FC<{ expression: ExpressionId; brow?: string; blink?: number; to?: ExpressionId; mix?: number }> = ({ expression, brow: browColor = BROW, blink = 0, to, mix = 0 }) => {
  const a = FACES[expression], b = FACES[to ?? expression], m = to ? Math.max(0, Math.min(1, mix)) : 0
  const lerp = (x: number, y: number) => x + (y - x) * m
  const s: FaceSpec = { ...a, browL: [lerp(a.browL[0], b.browL[0]), lerp(a.browL[1], b.browL[1])], browR: [lerp(a.browR[0], b.browR[0]), lerp(a.browR[1], b.browR[1])], browArc: lerp(a.browArc, b.browArc), look: lerp(a.look, b.look) }
  const brow = (x1: number, x2: number, y: [number, number]) =>
    <path d={`M${x1} ${y[0]} Q${(x1 + x2) / 2} ${(y[0] + y[1]) / 2 + s.browArc} ${x2} ${y[1]}`} stroke={browColor} strokeWidth={4.5} strokeLinecap="round" fill="none" />
  const eyesMouth = (f: FaceSpec, o: number) => (
    <g opacity={o}>
      <Eye cx={-15} spec={{ ...f, look: s.look }} blink={blink} /><Eye cx={25} spec={{ ...f, look: s.look }} blink={blink} />
      <path d={f.mouth} stroke={f.mouthFill === '#F4F7FC' ? 'none' : LINE} strokeWidth={3.5} fill={f.mouthFill ?? 'none'} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
  return (
    <g data-expression={m >= 0.5 && to ? to : expression}>
      <g transform="translate(0 -3)">{brow(-28, -4, s.browL)}{brow(14, 38, s.browR)}</g>
      <path d="M6 -90 Q11 -80 5 -76" stroke="#0E1730" strokeWidth={3} fill="none" strokeLinecap="round" />
      {m < 1 && eyesMouth(a, 1 - m)}
      {m > 0 && eyesMouth(b, m)}
    </g>
  )
}

// ------------------------------------------------------------
// HEAD — oval with jaw, ears, hair styles, glasses
// ------------------------------------------------------------
const Head: React.FC<{ look: LookHD; expression: ExpressionId; tilt: number; u: (n: string) => string; blink?: number; blend?: { from: ExpressionId; mix: number } }> = ({ look, expression, tilt, u, blink, blend }) => (
  <g transform={`rotate(${tilt} 4 -60)`}>
    <defs>
      <linearGradient id={u('face')} x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor={look.skin[0]} /><stop offset="100%" stopColor={look.skin[1]} /></linearGradient>
    </defs>
    {look.hair === 'bun' && <g><circle cx={-44} cy={-142} r={26} fill={look.hairColor[0]} /><path d="M-66 -150 C-60 -170 -36 -172 -24 -158" stroke={look.hairColor[1]} strokeWidth={4} fill="none" /></g>}
    <ellipse cx={-47} cy={-96} rx={9} ry={14} fill={look.skin[1]} /><ellipse cx={55} cy={-96} rx={9} ry={14} fill={look.skin[1]} />
    <path d="M-46 -104 C-46 -150 -14 -170 8 -168 C42 -166 56 -136 54 -104 C54 -72 44 -50 26 -40 C14 -33 -4 -33 -16 -40 C-34 -50 -46 -74 -46 -104 Z" fill={`url(#${u('face')})`} />
    <path d="M-44 -116 C-46 -80 -36 -52 -16 -40" stroke={look.rim} strokeWidth={3} fill="none" opacity={0.55} />
    {/* # Hair — sculpted chunks with highlight strands and an edge light, after the reference sheet */}
    {look.hair === 'swoop' && <g>
      <path d="M-50 -96 C-58 -132 -50 -166 -22 -182 C2 -196 40 -196 58 -176 C70 -160 66 -130 58 -106 L54 -96 C50 -118 40 -128 26 -132 C8 -136 -14 -132 -30 -122 C-40 -116 -46 -106 -50 -96 Z" fill={look.hairColor[0]} />
      <path d="M-46 -122 C-50 -158 -22 -188 14 -192 C-8 -178 -16 -160 -18 -138 C-28 -136 -38 -130 -46 -122 Z" fill={look.hairColor[0]} />
      <path d="M-22 -140 C-16 -178 16 -204 52 -196 C30 -184 20 -168 16 -146 C4 -148 -10 -146 -22 -140 Z" fill={look.hairColor[0]} />
      <path d="M12 -148 C22 -184 54 -198 76 -170 C58 -170 44 -160 38 -142 C30 -146 20 -148 12 -148 Z" fill={look.hairColor[0]} />
      <path d="M-36 -146 C-26 -170 -8 -182 10 -186" stroke={look.hairColor[1]} strokeWidth={5} fill="none" strokeLinecap="round" />
      <path d="M-6 -160 C8 -182 30 -192 48 -190" stroke={look.hairColor[1]} strokeWidth={5} fill="none" strokeLinecap="round" />
      <path d="M24 -164 C38 -180 56 -182 68 -172" stroke={look.hairColor[1]} strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d="M58 -176 C70 -160 66 -130 58 -106" stroke={look.hairColor[1]} strokeWidth={3} fill="none" opacity={0.8} />
      <path d="M-50 -98 C-52 -88 -50 -80 -46 -76" stroke={look.hairColor[0]} strokeWidth={7} strokeLinecap="round" /></g>}
    {look.hair === 'side' && <g>
      <path d="M-50 -96 C-56 -140 -30 -178 8 -180 C46 -182 66 -156 60 -110 L56 -96 C52 -122 40 -134 18 -138 L-30 -134 C-40 -124 -46 -112 -50 -96 Z" fill={look.hairColor[0]} />
      <path d="M-30 -150 C-10 -174 30 -182 56 -158 C40 -160 22 -156 4 -146 C-8 -142 -20 -142 -30 -150 Z" fill={look.hairColor[0]} />
      <path d="M-30 -150 L-26 -176" stroke="#0A1020" strokeWidth={3} strokeLinecap="round" />
      <path d="M-18 -164 C4 -178 32 -178 52 -160" stroke={look.hairColor[1]} strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d="M-50 -98 C-54 -120 -48 -140 -34 -152 L-28 -140 C-38 -128 -42 -114 -42 -98 Z" fill={look.hairColor[1]} opacity={0.8} />
      <path d="M56 -98 C60 -120 54 -140 40 -152 L34 -140 C44 -128 48 -114 48 -98 Z" fill={look.hairColor[1]} opacity={0.8} />
      <path d="M8 -180 C40 -182 62 -160 60 -112" stroke={look.hairColor[1]} strokeWidth={3} fill="none" opacity={0.8} /></g>}
    {look.hair === 'slick' && <g>
      <path d="M-50 -96 C-58 -142 -26 -184 12 -184 C50 -184 68 -152 60 -106 L56 -96 C52 -122 36 -136 12 -138 C-14 -138 -36 -124 -50 -96 Z" fill={look.hairColor[0]} />
      {[[-40, -150, -30, -186, -12, -150], [-22, -156, -6, -196, 10, -156], [-2, -158, 18, -198, 30, -154], [18, -154, 44, -190, 50, -146], [34, -146, 64, -172, 60, -128]].map(([x1, y1, cx, cy, x2, y2], k) => (
        <path key={k} d={`M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2} Z`} fill={look.hairColor[0]} />))}
      {[[-32, -154, -26, -168], [-12, -158, -6, -174], [8, -160, 14, -176], [28, -154, 36, -168]].map(([x1, y1, x2, y2], k) => (
        <path key={k} d={`M${x1} ${y1} L${x2} ${y2}`} stroke={look.hairColor[1]} strokeWidth={4} strokeLinecap="round" />))}
      <path d="M12 -184 C50 -184 68 -152 60 -106" stroke={look.hairColor[1]} strokeWidth={3} fill="none" opacity={0.8} /></g>}
    {look.hair === 'bun' && <g>
      <path d="M58 -100 C64 -150 30 -182 -6 -180 C-36 -178 -56 -150 -54 -104 C-44 -138 -12 -152 22 -142 C38 -136 52 -122 58 -100 Z" fill={look.hairColor[0]} />
      <path d="M-50 -110 C-40 -150 0 -164 40 -150 C20 -148 -8 -140 -26 -122 C-36 -114 -44 -108 -50 -110 Z" fill={look.hairColor[0]} />
      <path d="M58 -102 C64 -80 60 -58 50 -46" stroke={look.hairColor[0]} strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d="M-6 -180 C-36 -178 -56 -150 -54 -104" stroke={look.hairColor[1]} strokeWidth={4} fill="none" />
      <path d="M58 -100 C64 -150 30 -182 -6 -180" stroke={look.hairColor[1]} strokeWidth={4} fill="none" />
      <path d="M-24 -160 C0 -172 24 -168 40 -152" stroke={look.hairColor[1]} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.7} /></g>}
    {look.hair === 'none' && <g>
      <path d="M-50 -110 L-48 -86 L-42 -88 L-42 -112 Z M54 -110 L52 -86 L46 -88 L46 -112 Z" fill={look.hairColor[0]} /></g>}
    {blend
      ? <FaceHD expression={blend.from} to={expression} mix={blend.mix} brow={look.brow} blink={blink} />
      : <FaceHD expression={expression} brow={look.brow} blink={blink} />}
    {look.glasses && <g fill="rgba(160,215,255,0.07)" stroke={look.frames ?? '#8FD0FF'} strokeWidth={look.frames ? 4 : 3}>
      <circle cx={-15} cy={-100} r={17} /><circle cx={25} cy={-100} r={17} /><path d="M2 -102 Q5 -106 8 -102" fill="none" />
      <path d="M-32 -102 L-44 -104 M42 -102 L52 -104" fill="none" /></g>}
    {look.hardhat && <g>
      <path d="M-56 -118 C-56 -176 -14 -196 8 -196 C46 -196 66 -168 64 -118 Z" fill="#F7C531" />
      <rect x={-66} y={-122} width={142} height={14} rx={7} fill="#E0A912" />
      <path d="M-24 -184 C0 -196 34 -192 52 -170" stroke="#FFE38A" strokeWidth={5} fill="none" strokeLinecap="round" />
      <rect x={2} y={-196} width={12} height={74} rx={5} fill="#E0A912" opacity={0.6} /></g>}
  </g>
)

// ------------------------------------------------------------
// HANDS — palm + fingers in skin tone
// ------------------------------------------------------------
const Hand: React.FC<{ shape: HandShape; skin: string; rim: string }> = ({ shape, skin, rim }) => {
  if (shape === 'pocket') return null
  const f = (x: number, len: number, rot: number, k: number) => <path key={k} d={capsule(len, 11, 9)} transform={`translate(${x} 10) rotate(${rot})`} fill={skin} />
  const fingers =
    shape === 'thumb' ? [<rect key="f" x={-16} y={2} width={32} height={22} rx={10} fill={skin} />, <path key="t" d={capsule(30, 12, 10)} transform="translate(-14 6) rotate(160)" fill={skin} />]
    : shape === 'fist' ? [<rect key="f" x={-16} y={2} width={32} height={22} rx={10} fill={skin} />]
    : shape === 'point' ? [f(-4, 34, 0, 0), <rect key="r" x={0} y={4} width={20} height={18} rx={8} fill={skin} />]
    : shape === 'open' ? [-12, -4, 4, 12].map((x, k) => f(x * 1.2, 26, x * 2.2, k))
    : shape === 'chin' ? [-10, -2, 6].map((x, k) => f(x, 26, -16 + k * 6, k))
    : [-10, -3, 4, 11].map((x, k) => f(x, 22 - Math.abs(x) * 0.3, x * 0.6, k))
  return (
    <g>
      <ellipse cx={0} cy={4} rx={16} ry={16} fill={skin} />
      {fingers}
      {shape !== 'fist' && shape !== 'thumb' && <path d={capsule(20, 11, 9)} transform={`translate(${shape === 'chin' ? 12 : -14} 2) rotate(${shape === 'open' ? 70 : shape === 'chin' ? -60 : 40})`} fill={skin} />}
      <path d="M14 -6 Q19 6 14 16" stroke={rim} strokeWidth={2} fill="none" opacity={0.5} />
    </g>
  )
}

// ------------------------------------------------------------
// ARM — sleeve in the jacket colours (or bare forearm for tees)
// ------------------------------------------------------------
const Arm: React.FC<{ a: ArmPose; side: 1 | -1; look: LookHD }> = ({ a, side, look }) => {
  const S = HD_SKELETON, L1 = S.upperArm * a.up, L2 = S.foreArm * a.fo
  const base = side === 1 ? look.jacket[2] : look.jacket[1]
  return (
    <g transform={`rotate(${a.sh})`}>
      <path d={capsule(L1, 50, 42)} fill={base} />
      <path d={`M${-side * 22} 10 L${-side * 18} ${Math.max(12, L1 - 4)}`} stroke={side === 1 ? look.jacket[1] : look.jacket[0]} strokeWidth={5} strokeLinecap="round" opacity={0.7} />
      <g transform={`translate(0 ${L1}) rotate(${a.el})`}>
        <path d={capsule(L2 + 4, 42, 36)} fill={base} />
        <path d={`M${-side * 18} 6 L${-side * 15} ${Math.max(8, L2 - 6)}`} stroke={side === 1 ? look.jacket[1] : look.jacket[0]} strokeWidth={4} strokeLinecap="round" opacity={0.6} />
        {look.top === 'hivis' && <rect x={-20} y={L2 * 0.45} width={40} height={9} fill="#F4E8C8" opacity={0.85} />}
        {a.hand !== 'pocket' && <rect x={-17} y={L2 - 6} width={34} height={8} rx={4} fill={look.top === 'blazer' ? look.tee : look.jacket[2]} />}
        <g transform={`translate(0 ${L2 + S.handOffset})`}><Hand shape={a.hand} skin={look.skin[0]} rim={look.rim} /></g>
      </g>
    </g>
  )
}

const Leg: React.FC<{ g: LegPose; look: LookHD; side: 1 | -1 }> = ({ g, look, side }) => {
  const S = HD_SKELETON, L1 = S.thigh * g.up, L2 = S.shin * g.lo
  const fill = side === 1 ? look.pants[1] : look.pants[0]
  const shoe = look.shoes === 'sneaker'
    ? <g><path d={`M-26 ${L2 - 4} Q-6 ${L2 - 18} 30 ${L2 - 4} L36 ${L2 + 12} L-30 ${L2 + 12} Z`} fill="#EEF3FA" /><rect x={-31} y={L2 + 10} width={68} height={7} rx={3} fill="#C9D3E0" />
        <path d={`M-6 ${L2 - 8} L14 ${L2 - 6}`} stroke="#9FB2CA" strokeWidth={2} /></g>
    : look.shoes === 'boot'
      ? <path d={`M-28 ${L2 - 16} L28 ${L2 - 16} L34 ${L2 + 16} L-32 ${L2 + 16} Z`} fill="#2A2F3C" />
      : <path d={`M-24 ${L2 - 4} Q0 ${L2 - 14} 30 ${L2 - 2} L34 ${L2 + 12} L-28 ${L2 + 12} Z`} fill="#141824" />
  return (
    <g transform={`rotate(${g.hip})`}>
      <path d={capsule(L1 + 8, 58, 48)} fill={fill} />
      <g transform={`translate(0 ${L1}) rotate(${g.knee})`}>
        <path d={capsule(L2, 48, 42)} fill={fill} />
        <path d={`M${side * 8} -${L1 * 0.6} L${side * 6} ${L2 - 10}`} stroke={look.pants[side === 1 ? 0 : 1]} strokeWidth={2} opacity={0.5} />
        {look.top === 'hivis' && side === -1 && <rect x={-30} y={20} width={20} height={44} rx={3} fill={look.pants[1]} stroke={look.pants[0]} strokeWidth={2} />}
        <g transform={`translate(0 ${L2}) scale(1.3) translate(0 ${-L2})`}>{shoe}</g>
      </g>
    </g>
  )
}

// ------------------------------------------------------------
// TORSO — open blazer over a tee (or shirt / hi-vis jacket)
// ------------------------------------------------------------
const Torso: React.FC<{ look: LookHD }> = ({ look }) => {
  const [hi, base, sh] = look.jacket
  return (
    <g>
      {/* # Tee / shirt in the opening */}
      <path d="M-44 4 L48 4 L46 262 L-42 262 Z" fill={look.tee} />
      <path d="M12 4 L48 4 L46 262 L18 262 Z" fill="#000" opacity={0.08} />
      <rect x={-48} y={258} width={98} height={16} rx={3} fill={look.pants[1]} />
      <rect x={-6} y={260} width={14} height={12} rx={2} fill="#9AA6B8" opacity={0.7} />
      {look.tie && <path d="M-2 14 L10 14 L14 30 L8 150 L2 164 L-4 150 L-8 30 Z" fill={look.tie} />}
      {look.top === 'shirt' && <path d="M-26 0 L4 24 L32 0 L40 14 L4 40 L-34 14 Z" fill={hi} />}
      {/* # Left panel (lit), right panel (shadow) */}
      <path d={look.top === 'shirt'
        ? 'M-30 2 C-74 8 -104 24 -108 68 C-110 120 -98 168 -90 200 C-92 236 -96 262 -98 282 L-10 284 L-6 40 Z'
        : 'M-38 2 C-78 8 -106 24 -110 68 C-112 120 -98 168 -88 200 C-90 236 -94 262 -96 284 L-18 288 L-14 150 Z'} fill={base} />
      <path d={look.top === 'shirt'
        ? 'M36 2 C80 8 110 24 114 68 C116 120 104 168 96 200 C98 236 102 262 104 282 L16 284 L12 40 Z'
        : 'M44 2 C84 8 112 24 116 68 C118 120 104 168 94 200 C96 236 100 262 102 284 L24 288 L20 150 Z'} fill={sh} />
      {/* # soft fold under the chest and at the waist */}
      <path d="M-84 150 C-70 160 -52 164 -36 162" stroke={sh} strokeWidth={3} fill="none" opacity={0.45} />
      <path d="M90 196 C78 204 62 206 50 204" stroke="#000" strokeWidth={3} fill="none" opacity={0.18} />
      {look.top === 'blazer' && <g>
        {/* # Lapels */}
        <path d="M-38 2 L-26 2 L-12 112 L-30 70 L-50 60 Z" fill={hi} opacity={0.9} />
        <path d="M44 2 L32 2 L18 112 L36 70 L56 60 Z" fill={base} opacity={0.9} />
        {/* # Pockets + button */}
        <path d="M-84 226 L-44 230" stroke={sh} strokeWidth={4} strokeLinecap="round" /><path d="M34 230 L76 226" stroke={hi} strokeWidth={4} strokeLinecap="round" opacity={0.6} />
        <circle cx={-15} cy={196} r={4} fill={sh} /></g>}
      {look.top === 'hivis' && <g fill="#F4E8C8" opacity={0.9}>
        <rect x={-100} y={170} width={84} height={14} /><rect x={22} y={170} width={84} height={14} />
        <rect x={-60} y={10} width={14} height={160} /><rect x={50} y={10} width={14} height={160} /></g>}
      {/* # Rim light on the lit edge */}
      <path d="M-110 70 C-112 120 -98 168 -88 200 C-90 236 -94 262 -96 284" stroke={look.rim} strokeWidth={4} fill="none" opacity={0.6} />
      {look.apron && <g>
        <path d="M-66 110 L70 110 L78 330 Q4 344 -74 330 Z" fill="#F0E6D4" />
        <path d="M-60 110 L-34 6 M64 110 L38 6" stroke="#F0E6D4" strokeWidth={9} />
        <rect x={-30} y={190} width={64} height={46} rx={4} fill="none" stroke="#D2C2A6" strokeWidth={3} /></g>}
    </g>
  )
}

// ------------------------------------------------------------
// THE HD CHARACTER
// ------------------------------------------------------------
// # life (optional): blink 0–1, breath −1..1, headTurn degrees — from art/motion/life idleLife()
export const CharacterHD: React.FC<{ pose: Pose; look?: LookHD; frame?: number; breathe?: boolean; life?: { blink: number; breath: number; headTurn: number }; blend?: { from: ExpressionId; mix: number } }> = ({ pose: p, look = LOOKS_HD.hero, frame: f = 0, breathe = true, life, blend }) => {
  const base = useUid('chd')
  const u = (n: string) => `${base}-${n}`
  const S = HD_SKELETON
  const b = life ? life.breath * 1.4 : breathe ? Math.sin(f / 18) * 0.8 : 0
  const crossed = p.r.hand === 'fist' && p.l.hand === 'fist' && Math.abs(p.r.el) > 80
  return (
    <g transform={`translate(0 ${-footDrop(p, S) + p.bob})`}>
      <g transform={`translate(${S.hipL.x} ${S.hipL.y})`}><Leg g={{ ...p.ll, hip: p.ll.hip + 5 }} look={look} side={-1} /></g>
      <g transform={`translate(${S.hipR.x} ${S.hipR.y})`}><Leg g={{ ...p.rl, hip: p.rl.hip - 5 }} look={look} side={1} /></g>
      <g transform={`rotate(${p.lean} ${S.hipCentre.x} ${S.hipCentre.y})`}>
        {/* # Arms that hang behind the body when crossed are drawn first */}
        <g transform={`translate(0 ${b})`}><Torso look={look} /></g>
        <path d="M-16 -30 L18 -30 L20 14 L-16 14 Z" fill={look.skin[1]} />
        <g transform="translate(0 26) scale(1.14) translate(0 -4)"><Head look={look} expression={p.expression} tilt={(life ? life.headTurn : Math.sin(f / 40) * 1.5) + p.head} u={u} blink={life?.blink} blend={blend} /></g>
        <g transform={`translate(0 ${b})`}>
          <g transform={`translate(${S.shoulderL.x} ${S.shoulderL.y})`}><Arm a={p.l} side={-1} look={look} /></g>
          <g transform={`translate(${S.shoulderR.x} ${S.shoulderR.y})`}><Arm a={p.r} side={1} look={look} /></g>
          {crossed && <path d="M-70 186 Q2 168 74 182" stroke={look.rim} strokeWidth={2} fill="none" opacity={0.3} />}
        </g>
      </g>
    </g>
  )
}

