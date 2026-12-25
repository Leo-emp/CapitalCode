// # Every post file is listed here (like art/covers/index.ts), so `cc post …` and the Post composition can find it
import type { Post } from './registry'
import { UBER_RAIN } from './uber-rain'
import { IKEA_BUILD } from './ikea-build'
import { BUFFET_SMILE } from './buffet-smile'
import { HOTEL_FEE } from './why-your-hotel-room-costs-more-than-it-said'
import { ANTHROPIC_SHARES } from './anthropic-shares'
import { TAX_REFUND } from './your-tax-refund-is-a-0-loan-to-the-government'

export const POSTS: Post[] = [
  UBER_RAIN,
  IKEA_BUILD,
  BUFFET_SMILE,
  HOTEL_FEE,
  ANTHROPIC_SHARES,
  TAX_REFUND,
]

export const getPost = (id: string): Post => {
  const p = POSTS.find((x) => x.id === id)
  if (!p) throw new Error(`unknown post "${id}"`)
  return p
}
