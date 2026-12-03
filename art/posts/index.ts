// # Every post file is listed here (like art/covers/index.ts), so `cc post …` and the Post composition can find it
import type { Post } from './registry'
import { UBER_RAIN } from './uber-rain'

export const POSTS: Post[] = [
  UBER_RAIN,
]

export const getPost = (id: string): Post => {
  const p = POSTS.find((x) => x.id === id)
  if (!p) throw new Error(`unknown post "${id}"`)
  return p
}
