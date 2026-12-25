// # THROWAWAY SPIKE entry: renders the 3-graphic sample
import React from 'react'
import { Composition, registerRoot } from 'remotion'
import { Sample } from './Sample'
import { AluxStyle } from './AluxStyle'
import { AluxSync, AluxSyncFrames } from './AluxSync'
import { AluxSync3, AluxSync3Frames } from './AluxSync3'
import { RigSheet } from './Rig'
import { BuffetTest, BuffetTestFrames } from './BuffetTest'
import { LuxGate, LuxMoney, LuxCabin, LuxFonts } from './LuxTest'
import { LuxShort, LuxShortFrames } from './LuxShort'

const Root: React.FC = () => (
  <>
    <Composition id="Sample" component={Sample} durationInFrames={430} fps={30} width={1920} height={1080} />
    <Composition id="AluxStyle" component={AluxStyle} durationInFrames={600} fps={30} width={1920} height={1080} />
    <Composition id="AluxSync" component={AluxSync} durationInFrames={AluxSyncFrames} fps={30} width={1920} height={1080} />
    <Composition id="RigSheet" component={RigSheet} durationInFrames={1} fps={30} width={1920} height={780} />
    <Composition id="BuffetTest" component={BuffetTest} durationInFrames={BuffetTestFrames} fps={30} width={1080} height={1920} />
    <Composition id="AluxSync3" component={AluxSync3} durationInFrames={AluxSync3Frames} fps={30} width={1920} height={1080} />
    <Composition id="LuxGate" component={LuxGate} durationInFrames={60} fps={30} width={1080} height={1920} />
    <Composition id="LuxMoney" component={LuxMoney} durationInFrames={60} fps={30} width={1080} height={1920} />
    <Composition id="LuxShort" component={LuxShort} durationInFrames={LuxShortFrames} fps={30} width={1080} height={1920} />
    <Composition id="LuxFonts" component={LuxFonts} durationInFrames={60} fps={30} width={1080} height={1920} />
    <Composition id="LuxCabin" component={LuxCabin} durationInFrames={60} fps={30} width={1080} height={1920} />
  </>
)

registerRoot(Root)
