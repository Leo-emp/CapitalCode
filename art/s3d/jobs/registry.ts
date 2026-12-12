// art/s3d/jobs/registry.ts — every 3D-studio Short, registered as its own composition
// (art/s3d/index.tsx). Each video's art lives in art/s3d/jobs/<name>/ and is its own (isolation gate).
import type React from 'react'
import { Incomes3, INCOMES3_FRAMES } from './incomes3'

export type S3DJob = { id: string; component: React.FC; frames: number }
export const S3D_JOBS: S3DJob[] = [
  { id: 'Incomes3', component: Incomes3, frames: INCOMES3_FRAMES },
]
