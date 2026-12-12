// art/s3d/CastSheet.tsx — 2D test sheet of the S3D cast (looks x moods), for review stills
import React, { useEffect, useRef } from 'react'
import { AbsoluteFill } from 'remotion'
import { drawPerson, type Look, type Mood, type Pose } from './cutout'

const SA: Look = { fem: true, hair: 'bob', hairColor: '#e2b45a', outfit: 'shirt', top: '#e2574c', pants: '#f6f3ec' }
type Cl = { look: Look; mood: Mood; pose?: Pose }
export const POSES: Cl[] = [
  { look: SA, mood: 'smile', pose: { armL: [20, -150], armR: [20, -150] } },
  { look: SA, mood: 'smile', pose: { armL: [30, -130], armR: [30, -130] } },
  { look: SA, mood: 'smile', pose: { armL: [15, -120], armR: [40, -110] } },
  { look: SA, mood: 'smile', pose: { armL: [10, -100], armR: [25, -140] } },
]
const CELLS: Cl[] = [
  { look: { outfit: 'shirt', tie: '#1d2747' }, mood: 'smile' },
  { look: { outfit: 'shirt', tie: '#1d2747' }, mood: 'laugh', pose: { armL: [60, 70], armR: [150, 10] } },
  { look: { outfit: 'overall', top: '#8fa3bd' }, mood: 'angry', pose: { armL: [20, 80], armR: [20, 80] } },
  { look: { outfit: 'shirt', tie: '#1d2747' }, mood: 'sad' },
  { look: { outfit: 'tee', top: '#f6f2ea', stripes: '#c84a42', kid: true, hair: 'kid' }, mood: 'grin', pose: { walk: 0.25 } },
  { look: { outfit: 'suit', top: '#f4f2ee', top2: '#8c929c', tie: '#b3242a', hair: 'slick', hairColor: '#8b8a86', glasses: true }, mood: 'smug' },
  { look: { outfit: 'sweater', top: '#3b4870', hair: 'white', hairColor: '#e9e6e0', old: true }, mood: 'proud' },
  { look: { outfit: 'apron', top: '#f2efe8', hair: 'bald', hairColor: '#5c4a3c', mustache: true }, mood: 'shock' },
]
function Cell({ c }: { c: Cl }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => { drawPerson(ref.current!.getContext('2d')!, c.look, c.pose ?? {}, { mood: c.mood }) }, [c])
  return <canvas ref={ref} width={1000} height={2000} style={{ width: 250, height: 500 }} />
}
export const S3DCastSheet: React.FC<{ set?: string }> = ({ set }) => (
  <AbsoluteFill style={{ background: '#c9b49a', flexDirection: 'row', flexWrap: 'wrap', padding: 20, gap: 10 }}>
    {(set === 'poses' ? POSES : CELLS).map((c, i) => <Cell key={i} c={c} />)}
  </AbsoluteFill>
)
