// # The Remotion composition body: one slide (1-based) of one post, in one ratio
import React from 'react'
import { PostFrame } from './frame'
import { getPost } from './index'
import type { Ratio } from './registry'

export const PostStill: React.FC<{ id: string; slide: number; ratio: Ratio }> = ({ id, slide, ratio }) => {
  const post = getPost(id)
  const s = post.slides[slide - 1]
  if (!s) throw new Error(`post "${id}" has no slide ${slide} (it has ${post.slides.length})`)
  return <PostFrame post={post} slide={s} n={slide} total={post.slides.length} ratio={ratio} />
}
