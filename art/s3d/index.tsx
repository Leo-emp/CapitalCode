// art/s3d/index.tsx — separate Remotion entry for the S3D style (keeps art/index.tsx untouched)
import React from 'react'
import { Composition, registerRoot, continueRender, delayRender, staticFile } from 'remotion'
import { S3DCastSheet } from './CastSheet'
import { S3DFilm } from './film'
import { Captions, NameTag, Subscribe, type Word } from './overlay'
import { SHOTS, FPS } from './spanx/shots'
import words from './spanx/words.json'
import { CafeTest, CAFE_TEST_DUR } from './cafe/test'
import { S3D_JOBS } from './jobs/registry'

// # caption font (Montserrat variable, OFL) — hold the render until it loads
const fontHandle = delayRender('montserrat')
new FontFace('Montserrat', `url(${staticFile('fonts/Montserrat-VF.ttf')})`, { weight: '100 900' })
  .load().then((ff) => { (document.fonts as any).add(ff); continueRender(fontHandle) })
  .catch(() => continueRender(fontHandle))
const monoHandle = delayRender('jetbrains')
new FontFace('JetBrains Mono', `url(${staticFile('fonts/JetBrainsMono-Bold.ttf')})`, { weight: '700' })
  .load().then((ff) => { (document.fonts as any).add(ff); continueRender(monoHandle) })
  .catch(() => continueRender(monoHandle))

const DUR = 68.2
const Spanx: React.FC<{ only?: string }> = ({ only }) => {
  const shots = only ? SHOTS.filter((s) => s.id === only).map((s) => ({ ...s })) : SHOTS
  return (
    <S3DFilm shots={shots} overlay={<>
      <Captions words={words as Word[]} />
      <NameTag text="SARA BLAKELY" x={540} y={360} from={Math.round(11.98 * FPS)} to={Math.round(13.2 * FPS)} />
      <Subscribe from={Math.round(49.2 * FPS)} to={Math.round(51.7 * FPS)} card="Team Scissors?|Subscribe." />
    </>} />
  )
}

const Root: React.FC = () => (
  <>
    <Composition id="S3DCastSheet" component={S3DCastSheet} width={1080} height={1060} fps={30} durationInFrames={1} defaultProps={{ set: undefined as string | undefined }} />
    {S3D_JOBS.map((j) => <Composition key={j.id} id={j.id} component={j.component} width={1080} height={1920} fps={30} durationInFrames={j.frames} />)}
    <Composition id="CafeTest" component={CafeTest} width={1080} height={1920} fps={30} durationInFrames={CAFE_TEST_DUR * 30} />
    <Composition id="Spanx" component={Spanx} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DUR * FPS)} defaultProps={{ only: undefined as string | undefined }} />
  </>
)
registerRoot(Root)
