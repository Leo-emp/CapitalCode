// art/s3d/hero2d.tsx
// -----------------------------------------------------------------------------
// <HeroCard> : OUR usual CapitalCode cast (the approved HD SVG characters from
// art/rig, e.g. the blue-jacket hero) stood up inside the 3D world as a flat
// card. Owner 2026-12-12: "the scenes 3D but heroes 2D" — keep the exact 2D
// drawing we use today, put it in a real 3D set with a moving camera.
//
// How it works, every frame:
//   1. render <CharacterHD> (same component as the 2D videos) to an SVG string
//   2. load that SVG into an <img> (async) -> draw into a canvas -> texture
//   3. the card faces the camera, casts a real shadow (alpha-tested depth)
// Because step 2 is async we hold the Remotion frame (delayRender) and then
// ask R3F to draw again (advance) once the new picture is in the texture.
// -----------------------------------------------------------------------------
import React, { useEffect, useMemo, useRef } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import * as THREE from 'three'
import { useFrame, useThree } from '@react-three/fiber'
import { useDelayRender } from 'remotion'
import { CharacterHD, getLookHD, HD_SKELETON } from '../rig/hd/CharacterHD'
import { footDrop, getPose, type ExpressionId, type Pose } from '../rig/pose'
import { idleLife } from '../motion/life'
import type { V3 } from './look'

// # same numbers as art/rig/Actor.tsx: head top above the neck, standing height
const HEAD_TOP = 204
const STANDING = footDrop(getPose('idle'), HD_SKELETON) + HEAD_TOP
// # the SVG box around the figure (feet at y = 0), wide enough for raised arms
const VW = STANDING * 0.9
const VTOP = -STANDING * 1.12, VBOT = STANDING * 0.04
const VH = VBOT - VTOP
const PX_W = 900, PX_H = Math.round(PX_W * VH / VW)

export type HeroCardProps = {
  id: string
  who?: string                    // # cast id: 'hero' (default), 'worker', 'buyer' ...
  pose: string | Pose             // # pose id or a blended pose (poseAt / mixPose)
  expression?: ExpressionId
  frame: number                   // # drives blink / breath / head sway
  p: V3                           // # feet position in metres
  h?: number                      // # standing height in metres
  flip?: boolean                  // # face the other way
  yaw?: number                    // # fixed yaw; default = turn toward the camera
  life?: number                   // # idle-life seed (blinks, breathing)
  glow?: number                   // # self-light so the flat colours stay true
  squash?: number                 // # vertical squash (anticipation / landing), feet stay put; width keeps volume
  hop?: number                    // # metres off the floor (small jumps)
  lean?: number                   // # radians, tilts the card around the feet
}

export function HeroCard({ id, who = 'hero', pose, expression, frame, p, h = 1.75, flip, yaw, life = 1, glow = 0.5, squash = 1, hop = 0, lean = 0 }: HeroCardProps) {
  const ref = useRef<THREE.Group>(null)
  const { delayRender, continueRender } = useDelayRender()
  const advance = useThree((s) => s.advance)
  const cam = useThree((s) => s.camera)

  // # one canvas + texture + materials per card
  const { canvas, texture, mat, depth } = useMemo(() => {
    const canvas = document.createElement('canvas'); canvas.width = PX_W; canvas.height = PX_H
    const texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace; texture.anisotropy = 16
    const mat = new THREE.MeshStandardMaterial({ map: texture, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.95, metalness: 0, emissive: new THREE.Color('#ffffff'), emissiveMap: texture, emissiveIntensity: glow, envMapIntensity: 0.2 })
    const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: texture, alphaTest: 0.5 })
    return { canvas, texture, mat, depth }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])
  mat.emissiveIntensity = glow

  // # the SVG for this frame (same drawing code as the 2D videos)
  const svg = useMemo(() => {
    const base = typeof pose === 'string' ? getPose(pose) : pose
    const pp = expression ? { ...base, expression } : base
    const l = idleLife(frame, life)
    const body = renderToStaticMarkup(<CharacterHD pose={pp} look={getLookHD(who)} frame={frame} life={l} />)
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${PX_W}" height="${PX_H}" viewBox="${-VW / 2} ${VTOP} ${VW} ${VH}">${body}</svg>`
  }, [pose, expression, frame, who, life])

  // # rasterise it (async) and hold the frame until the texture has it
  useEffect(() => {
    const handle = delayRender(`hero card ${id}`)
    const img = new Image()
    // # bridge (Blender export) waits until no hero picture is still loading
    const w = window as unknown as { __s3dPending?: number }; w.__s3dPending = (w.__s3dPending ?? 0) + 1
    img.onload = () => {
      w.__s3dPending = Math.max(0, (w.__s3dPending ?? 1) - 1)
      const g = canvas.getContext('2d')!
      g.clearRect(0, 0, PX_W, PX_H); g.drawImage(img, 0, 0, PX_W, PX_H)
      texture.needsUpdate = true
      advance(performance.now()) // # draw the 3D frame again with the new picture
      continueRender(handle)
    }
    img.onerror = () => { w.__s3dPending = Math.max(0, (w.__s3dPending ?? 1) - 1); continueRender(handle) }
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
  }, [svg]) // eslint-disable-line react-hooks/exhaustive-deps

  // # always face the camera (billboard around the vertical axis)
  useFrame(() => {
    if (ref.current) ref.current.rotation.y = yaw ?? Math.atan2(cam.position.x - p[0], cam.position.z - p[2])
  })

  // # card size in metres: STANDING units -> h metres
  const k = h / STANDING
  const w = VW * k, hh = VH * k
  const cy = -(VTOP + VH / 2) * k // # centre of the box above the feet
  return (
    <group ref={ref} position={[p[0], p[1] + hop, p[2]]}>
      <group rotation={[0, 0, lean]}>
        <mesh position={[0, cy * squash, 0]} scale={[(flip ? -1 : 1) / Math.sqrt(squash), squash, 1]} castShadow customDepthMaterial={depth} material={mat}>
          <planeGeometry args={[w, hh]} />
        </mesh>
      </group>
    </group>
  )
}
