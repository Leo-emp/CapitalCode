// # THROWAWAY SPIKE entry: example carousel slides (style C) for the owner to react to
import React from 'react'
import { Composition, registerRoot } from 'remotion'
import { loadBrandFonts } from '../../art/fonts'
import { UberPost } from './UberPosts'

loadBrandFonts()

const Root: React.FC = () => (
  <>
    {/* # Instagram + Facebook feed post (4:5) */}
    <Composition id="UberPost45" component={UberPost as React.FC<{ slide: number; ratio: '45' | '916' }>} durationInFrames={1} fps={30} width={1080} height={1350} defaultProps={{ slide: 1, ratio: '45' as const }} />
    {/* # TikTok photo post (9:16) */}
    <Composition id="UberPost916" component={UberPost as React.FC<{ slide: number; ratio: '45' | '916' }>} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ slide: 1, ratio: '916' as const }} />
  </>
)
registerRoot(Root)
