// # Every art composition is registered here
import React from 'react'
import { Composition } from 'remotion'
import { InkCastTest } from './ink/CastTest'
import { InkTruckSample, TS_FRAMES } from './ink/TruckSample'
import { InkParking, PARKING_FRAMES } from './ink/parking/parking'
import { InkJacket, JACKET_FRAMES } from './ink/jacket/jacket'
import { InkAtm, ATM_FRAMES } from './ink/atm/atm'
import { InkBrrrr, BRRRR_FRAMES } from './ink/brrrr/brrrr'
import { InkMoney, MONEY_FRAMES } from './ink/money/money'
import { InkRaise, RAISE_FRAMES } from './ink/raise/raise'
import { InkLookRich, LOOKRICH_FRAMES } from './ink/lookrich/lookrich'
import { InkBank, BANK_FRAMES } from './ink/bank/bank'
import { InkAI, AI_FRAMES } from './ink/ai/ai'
import { InkInfl, INFL_FRAMES } from './ink/infl/infl'
import { InkPoorx, POORX_FRAMES } from './ink/poorx/poorx'
import { InkBins, BINS_FRAMES } from './ink/bins/bins'
import { InkSauna, SAUNA_FRAMES } from './ink/sauna/sauna'
import { InkHoney, HONEY_FRAMES } from './ink/honey/honey'
import { InkBtc, BTC_FRAMES } from './ink/btc/btc'
import { LogoReveal, LogoStill } from './logo/LogoReveal'
import { CastHD, CastLineup, ExpressionsHD, ExpressionStrip, InfoSheet, ThumbSheet, PoseSheet, PoseStrip, PropSheet, PropSheet2, PropSheet3, SceneSheet, SceneSheet2, SceneSheet3, SceneSheet4, SceneSheet5, SceneSheet6, VariantSheet } from './stylebible/Sheets'
import { Thumbnail } from './thumbnails/Thumbnail'
import { ThumbShort, type ShortThumbProps } from './thumbnails/ThumbShort'
import { ThumbLong, type LongThumbProps } from './thumbnails/ThumbLong'
import { DEMO_FRAMES, LibraryDemo } from './stylebible/Demo'
import { CoverStill } from './covers/CoverStill'
import { Banner, BANNER } from './banner/Banner'
import { BannerPick } from './banner/variants'
import { Avatar, AVATAR } from './banner/Avatar'
import { getCover } from './covers/index'
import { SIZE as COVER_SIZE } from './covers/kit'
import { FPS, H, W } from './tokens'
import { Episode, type EpisodeProps, type EpisodeTimeline } from './episode/Episode'
import { DioramaHook, type HookProps } from './diorama/Hook'
import { StyleTest } from './diorama/styletest/styletest'
import { PuddingTest } from './diorama/storypudding/pdtest'
import { PizzaFilmTest } from './diorama/pizzafilm/filmtest'
import { PizzaToon } from './diorama/pizzafilm/toon'
import { PizzaHeads } from './diorama/pizzafilm/heads'
import { PizzaTrue } from './diorama/pizzatrue/pzt'
import { PizzaNormal } from './diorama/pizzatrue/normal'
import { IncomePipes, IP_FRAMES } from './diorama/incomepipes/ip'
import { SalaryLoop, SL_FRAMES } from './diorama/salary/sl'
import { InflationLoop, INF_FRAMES } from './diorama/inflation/inf'
import { PaydayLoop, PD_FRAMES } from './diorama/payday/pd'
import { PaydayFree, PDF_FRAMES } from './diorama/payday/pdfree'
import { LifeLoop, LIFE_FRAMES } from './diorama/life/life'
import { SameSalaryLoop, MS_FRAMES } from './diorama/mindset/ms'
import { GoalLoop, GL_FRAMES } from './diorama/goal/goal'
import { DegreeLoop, DG_FRAMES } from './diorama/degree/dg'
import { EffortLoop, EF_FRAMES } from './diorama/effort/ef'
import { HoursLoop, HR_FRAMES } from './diorama/hours/hr'
import { StartLoop } from './diorama/loops1215/st' // # 2026-12-15 loops
import { TenKLoop } from './diorama/loops1215/tk'
import { AssetLoop } from './diorama/loops1215/as'
import { FRAMES as L1215_FRAMES } from './diorama/loops1215/common'
import { NightOwnerLoop, NO_FRAMES } from './diorama/night/no'
import { PostStill } from './posts/PostStill'
import { POST_SIZE, type Ratio } from './posts/registry'

// # Placeholder until the engine passes a real timeline via --props
const EMPTY_TIMELINE: EpisodeTimeline = { fps: FPS, durationInFrames: 90, shots: [{ shot: { id: 'logo', kind: 'brand', start: 0 }, from: 0, to: 90 }], sfx: [] }

export const ArtCompositions: React.FC = () => (
  <>
    <Composition id="InkPoorx" component={InkPoorx} durationInFrames={POORX_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="InkBins" component={InkBins} durationInFrames={BINS_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="InkSauna" component={InkSauna} durationInFrames={SAUNA_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="InkHoney" component={InkHoney} durationInFrames={HONEY_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="InkBtc" component={InkBtc} durationInFrames={BTC_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="InkParking" component={InkParking} durationInFrames={PARKING_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="InkJacket" component={InkJacket} durationInFrames={JACKET_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="InkAtm" component={InkAtm} durationInFrames={ATM_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="InkBrrrr" component={InkBrrrr} durationInFrames={BRRRR_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="InkMoney" component={InkMoney} durationInFrames={MONEY_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="InkRaise" component={InkRaise} durationInFrames={RAISE_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="InkLookRich" component={InkLookRich} durationInFrames={LOOKRICH_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="InkBank" component={InkBank} durationInFrames={BANK_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="InkAI" component={InkAI} durationInFrames={AI_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="InkInfl" component={InkInfl} durationInFrames={INFL_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="InkTruckSample" component={InkTruckSample} durationInFrames={TS_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="InkCastTest" component={InkCastTest} durationInFrames={60} fps={30} width={1080} height={1920} />
    <Composition id="LogoReveal" component={LogoReveal} durationInFrames={90} fps={FPS} width={W} height={H} />
    <Composition id="IncomePipes" component={IncomePipes} durationInFrames={IP_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="SalaryLoop" component={SalaryLoop} durationInFrames={SL_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="InflationLoop" component={InflationLoop} durationInFrames={INF_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="PaydayLoop" component={PaydayLoop} durationInFrames={PD_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="PaydayFree" component={PaydayFree} durationInFrames={PDF_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="LifeLoop" component={LifeLoop} durationInFrames={LIFE_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="TenKLoop" component={TenKLoop} durationInFrames={L1215_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="AssetLoop" component={AssetLoop} durationInFrames={L1215_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="StartLoop" component={StartLoop} durationInFrames={L1215_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="HoursLoop" component={HoursLoop} durationInFrames={HR_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="EffortLoop" component={EffortLoop} durationInFrames={EF_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="DegreeLoop" component={DegreeLoop} durationInFrames={DG_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="GoalLoop" component={GoalLoop} durationInFrames={GL_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="SameSalaryLoop" component={SameSalaryLoop} durationInFrames={MS_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="NightOwnerLoop" component={NightOwnerLoop} durationInFrames={NO_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="PizzaNormal" component={PizzaNormal as React.FC<{ shot: string }>} durationInFrames={1} fps={FPS} width={1080} height={1920} defaultProps={{ shot: "den" }} />
    <Composition id="PizzaTrue" component={PizzaTrue as React.FC<{ shot: string }>} durationInFrames={1} fps={FPS} width={1080} height={1920} defaultProps={{ shot: "den" }} />
    <Composition id="PizzaHeads" component={PizzaHeads} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="PizzaToon" component={PizzaToon as React.FC<{ shot: string }>} durationInFrames={1} fps={FPS} width={1080} height={1920} defaultProps={{ shot: "desk" }} />
    <Composition id="PizzaFilmTest" component={PizzaFilmTest as React.FC<{ shot: string }>} durationInFrames={1} fps={FPS} width={1080} height={1920} defaultProps={{ shot: "desk" }} />
    <Composition id="PuddingTest" component={PuddingTest as React.FC<{ shot: string }>} durationInFrames={1} fps={FPS} width={1080} height={1920} defaultProps={{ shot: "aisle" }} />
    <Composition id="StyleTest" component={StyleTest as React.FC<{ style: string }>} durationInFrames={1} fps={FPS} width={1080} height={1920} defaultProps={{ style: "fable" }} />
    <Composition id="LogoStill" component={LogoStill} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="ExpressionStrip" component={ExpressionStrip} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="CastLineup" component={CastLineup} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="PropSheet" component={PropSheet} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="PropSheet2" component={PropSheet2} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="PropSheet3" component={PropSheet3} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="SceneSheet" component={SceneSheet} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="SceneSheet2" component={SceneSheet2} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="SceneSheet3" component={SceneSheet3} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="InfoSheet" component={InfoSheet} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="ThumbSheet" component={ThumbSheet} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Thumb" component={Thumbnail} durationInFrames={1} fps={FPS} width={1280} height={720}
      defaultProps={{ layout: 'hero-left' as const, words: 'WHO GETS THE $1M?', accent: [3], tone: 'green' as const, character: { pose: 'think' as const, expression: 'shocked' as const }, prop: 'cash-stack' }} />
    {/* # a Short's drawn cover (1080×1920): sticker title, a stake object cut from one frame, a cast close-up */}
    <Composition id="ThumbShort" component={ThumbShort as React.FC<ShortThumbProps>} durationInFrames={1} fps={FPS} width={1080} height={1920}
      defaultProps={{ timeline: EMPTY_TIMELINE, title: [{ t: 'IS $4.99', size: 'm' }, { t: 'REALLY $4?', size: 'l', accent: true }], character: { pose: 'scratchHead', expression: 'thinking' } } as ShortThumbProps} />
    {/* # a long video's thumbnail (1280×720) drawn from the video's own art: panel / banner / stack (2026-11-01 study) */}
    <Composition id="ThumbLong" component={ThumbLong as React.FC<LongThumbProps>} durationInFrames={1} fps={FPS} width={1280} height={720}
      defaultProps={{ timeline: EMPTY_TIMELINE, style: 'panel', words: 'WHY GYMS WANT YOU TO SKIP', accent: [3], crop: { frame: 0, x: 0, y: 0, w: 1920, h: 1080 } } as LongThumbProps} />
    {/* # a custom drawn cover (art/covers): Short 1080×1920 or long 1920×1080, by the cover's canvas */}
    <Composition id="Cover" component={CoverStill as React.FC<{ id: string }>} durationInFrames={1} fps={FPS} width={1080} height={1920} defaultProps={{ id: '' }}
      calculateMetadata={({ props }) => {
        if (!props.id) return {}
        const s = COVER_SIZE[getCover(props.id).canvas]
        return { width: s.w, height: s.h }
      }} />
    {/* # a carousel slide (art/posts): Instagram + Facebook 1080×1350 or TikTok 1080×1920, by ratio */}
    <Composition id="Post" component={PostStill as React.FC<{ id: string; slide: number; ratio: Ratio }>} durationInFrames={1} fps={FPS} width={1080} height={1350}
      defaultProps={{ id: 'uber-rain', slide: 1, ratio: '45' as Ratio }}
      calculateMetadata={({ props }) => ({ width: 1080, height: POST_SIZE[props.ratio].h })} />
    {/* # YouTube channel banner 2560×1440 (guides: show the desktop strip + phone safe box) */}
    <Composition id="Banner" component={Banner as React.FC<{ guides?: boolean }>} durationInFrames={1} fps={FPS} width={BANNER.w} height={BANNER.h} defaultProps={{ guides: false }} />
    <Composition id="Avatar" component={Avatar as React.FC<{ variant?: 'halo' | 'badge' | 'clean'; guides?: boolean }>} durationInFrames={1} fps={FPS} width={AVATAR.w} height={AVATAR.h} defaultProps={{ variant: 'halo', guides: false }} />
    <Composition id="BannerPick" component={BannerPick as React.FC<{ variant: string; guides?: boolean }>} durationInFrames={1} fps={FPS} width={BANNER.w} height={BANNER.h} defaultProps={{ variant: 'bold', guides: false }} />
    <Composition id="LibraryDemo" component={LibraryDemo} durationInFrames={DEMO_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="CastHD" component={CastHD} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="ExpressionsHD" component={ExpressionsHD} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="SceneSheet4" component={SceneSheet4} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="SceneSheet5" component={SceneSheet5} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="SceneSheet6" component={SceneSheet6} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="VariantSheet" component={VariantSheet} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Episode" component={Episode} durationInFrames={90} fps={FPS} width={W} height={H}
      defaultProps={{ timeline: EMPTY_TIMELINE } as EpisodeProps}
      calculateMetadata={({ props }) => ({ durationInFrames: props.timeline.durationInFrames, ...(props.timeline.canvas === 'tall' ? { width: 1080, height: 1920 } : { width: props.width ?? W, height: props.height ?? H }) })} />
    <Composition id="DioramaHook" component={DioramaHook as React.FC<HookProps>} durationInFrames={1040} fps={FPS} width={W} height={H} defaultProps={{ cue: {} } as HookProps} />
    <Composition id="PoseSheet" component={PoseSheet as React.FC<{ page?: number }>} durationInFrames={1} fps={FPS} width={W} height={H} defaultProps={{ page: 0 }} />
    <Composition id="PoseStrip"component={PoseStrip} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
)
