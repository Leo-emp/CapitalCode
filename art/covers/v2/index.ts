// # every v2 cover (owner 2026-11-13) — rendered to new_cover.jpg in each video folder by temp/v2all.ts
// # scene-style samples (owner 2026-11-14) go to new_cover_scene.jpg beside it
import type { V2 } from './kit'
import { LONG1 } from './long1'
import { LONG2 } from './long2'
import { LONG3 } from './long3'
import { LONG4 } from './long4'
import { SHORTS1 } from './shorts1'
import { SHORTS2 } from './shorts2'
import { SCENE1 } from './scene1'
import { GYM22SCENE1128 } from './gym22scene1128'
import { BATCH1117 } from './batch1117' // # owner batch 2026-11-17
import { LONG1116 } from './long1116'
import { LONG1117B } from './long1117b'
import { LONG1117C } from './long1117c'
import { LONG1117D } from './long1117d'
import { LONG1117E } from './long1117e'
import { LONG1117F } from './long1117f'
import { NVJENSEN_LONG } from './nvjensen' // # 2026-11-17 Nvidia without Jensen (long)
import { NVBACK1124 } from './nvback1124' // # 2026-11-24 Nvidia almost lost Jensen (3D-world long)
import { LONG1117A } from './long1117a' // # owner 2026-11-17: every packaged long video, batch L1
import { L_TIME2, L_TIME2_TT, L_TIME2_FB } from './time2' // # owner 2026-11-15: new cover for 4 Money Ideas (option A)
import { STAMP1121 } from './stamp1121' // # 2026-11-21 stamp-card story Short
import { RICH1121 } from './rich1121' // # 2026-11-21 rich fable story Short
import { AIRPORT1123 } from './airport1123' // # 2026-11-23 airport sandwich story Short
import { PIZZA1123 } from './pizza1123' // # 2026-11-23 bitcoin pizza story Short
import { NVSTORY1124 } from './nvstory1124' // # 2026-11-24 Nvidia founder back story Short (file nvstory1124; nvback1124 belongs to the 3D long)
import { RUSSELL1124 } from './russell1124' // # 2026-11-24 Austin Russell story Short
import { DIPSELL1125 } from './dipsell1125' // # 2026-11-25 sold Friday / missed Monday story Short
import { MINPAY1125 } from './minpay1125' // # 2026-11-25 credit card minimum story Short
import { CATAX1124 } from './catax1124' // # 2026-11-24 California billionaire tax story Short
import { BUFFET1202 } from './buffet1202' // # 2026-12-02 buffet manager story Short
import { BTC1207COVER } from './btc1207' // # 2026-12-07 Hero Explains Short (Bitcoin crash)
import { GOALS1207COVER } from './goals1207' // # 2026-12-07 Hero Explains Short (10 goals before 25)
import { INVEST1208COVER } from './invest1208' // # 2026-12-08 Hero Explains Short (invest first $1,000)
import { SIGNS1209COVER } from './signs1209' // # 2026-12-09 5 signs you're doing well
import { SAMLEO1211COVER } from './samleo1211' // # 2026-12-11 Sam vs Leo truck (MIX)
import { SIGNS1210COVER } from './signs1210' // # 2026-12-10 5 signs financially (MIX)
import { SIGNS1210BCOVER } from './signs1210b' // # 2026-12-10 5 signs staircase MIX (sig11)
import { BBD1211COVER } from './bbd1211' // # 2026-12-11 buy borrow die: sold stump vs locked money tree (bbd1)
import { REELS1209COVERS } from './reels1209' // # 2026-12-09 Buffett / truck / hours reels
import { HEROPAY1206 } from './heropay1206' // # 2026-12-06 first Hero Explains Short (payday)
import { STORY1206 } from './story1206' // # 2026-12-06 60-90s story Shorts
import { BILLION1207 } from './billion1207' // # 2026-12-07 Billion-Dollar 8 Steps story remake
import { CASINO1205 } from './casino1205' // # 2026-12-05 casino chips story Short
import { IKEA1204 } from './ikea1204' // # 2026-12-04 IKEA build-it-yourself story Short
import { UBER1204 } from './uber1204' // # 2026-12-04 Uber rain story Short
import { STORY4_1205 } from './story4_1205' // # 2026-12-05 four you-story Shorts (plane, steak, loyalty, casino drinks)
import { HOTEL1205 } from './hotel1205' // # 2026-12-05 cheapest-hotel story Short
import { LOOPS1202 } from './loops1202'
import { PAYDAYFREE1205 } from './paydayfree1205' // # 2026-12-05 extended Payday Short
import { LOOPS1215 } from './loops1215' // # 2026-12-15 three YOU-vs-FRIEND loop Shorts (start / tenk / asset)
import { LOOPS1206 } from './loops1206' // # 2026-12-06 four loop Shorts (goal / degree / effort / hours)
import { FTRIAL1124 } from './ftrial1124' // # 2026-11-24 free trials story Short redo
import { MSAPPLE1124 } from './msapple1124' // # 2026-11-24 Microsoft saved Apple story Short redo
import { ANTHRO1124 } from './anthro1124' // # 2026-11-24 Anthropic two shares story Short
import { PK1212COVER } from './pk1212' // # 2026-12-12 parking lot cheat code ink Short
import { JK1212COVER } from './jk1212' // # 2026-12-12 same jacket ink Short
import { AT1214COVER } from './at1214' // # 2026-12-14 ATM cheat code ink Short
import { MR1214COVER } from './mr1214' // # 2026-12-14 chasing money ink Short
import { RS1214COVER } from './rs1214' // # 2026-12-14 raise ink Short
import { BK1216COVER } from './bk1216' // # 2026-12-16 how banks make money ink Short
import { AE1217COVER } from './ae1217' // # 2026-12-17 why AI uses so much electricity ink Short
import { QS1217COVER } from './qs1217' // # 2026-12-17 your savings are quietly shrinking ink Short
import { CCDEBT1217COVER } from './ccdebt1217' // # 2026-12-17 pay off credit card debt fast (Hero Explains)
import { ENT1219COVER } from './ent1219' // # 2026-12-19 how to become an entrepreneur (Hero Explains)
import { FP1221COVER } from './fp1221' // # 2026-12-21 financial plan Short (MIX: 7-step staircase)
import { PI1221COVER } from './pi1221' // # 2026-12-21 passive income Short (MIX from its beach scene)
import { TWO1222COVER } from './two1222'
import { BINS1225COVER } from './bins1225'
import { SAUNA1225COVER } from './sauna1225' // # 2026-12-25 sauna on wheels cheat code (ink Short)
import { RETIRE1226COVER } from './retire1226' // # 2026-12-26 how much money to retire (honey farm ink Short)
import { BTC1226COVER } from './btc1226' // # 2026-12-26 bitcoin almost worthless to global asset (Coin City ink Short)
import { THREE1219COVER } from './three1219' // # 2026-12-21 rich / money / habits Shorts (MIX from their own scenes)
import { CS1219COVER } from './cs1219' // # 2026-12-19 how to get an 800 credit score (Hero Explains)
import { BR1217COVER } from './brrrr1217' // # 2026-12-17 one house into five (ink BRRRR)
export const V2_ALL: V2[] = [...BTC1226COVER, ...RETIRE1226COVER, ...SAUNA1225COVER, ...BINS1225COVER, ...FP1221COVER, ...PI1221COVER, ...TWO1222COVER, ...THREE1219COVER, ...CS1219COVER, ...BR1217COVER, ...CCDEBT1217COVER, ...ENT1219COVER, ...QS1217COVER, ...AE1217COVER, ...BK1216COVER, ...LOOPS1215, ...JK1212COVER, ...AT1214COVER, ...MR1214COVER, ...RS1214COVER, ...PK1212COVER, ...SAMLEO1211COVER, ...BBD1211COVER, ...SIGNS1210BCOVER, ...SIGNS1210COVER, ...REELS1209COVERS, ...SIGNS1209COVER, ...INVEST1208COVER, ...GOALS1207COVER, ...BTC1207COVER, ...BILLION1207, ...HEROPAY1206, ...STORY1206, ...LOOPS1206, ...PAYDAYFREE1205, ...STORY4_1205, ...HOTEL1205, ...CASINO1205, ...UBER1204, ...IKEA1204, ...LOOPS1202, ...BUFFET1202, ...DIPSELL1125, ...MINPAY1125, ...RUSSELL1124, ...CATAX1124, ...FTRIAL1124, ...MSAPPLE1124, ...NVSTORY1124, ...ANTHRO1124, ...PIZZA1123, ...AIRPORT1123, ...RICH1121, ...STAMP1121, ...LONG1, ...LONG2, ...LONG3, ...LONG4, ...SHORTS1, ...SHORTS2, ...SCENE1, ...GYM22SCENE1128, L_TIME2, L_TIME2_TT, L_TIME2_FB, ...LONG1116, ...BATCH1117, ...LONG1117A, ...LONG1117B, ...LONG1117C, ...LONG1117D, ...LONG1117E, ...LONG1117F, ...NVJENSEN_LONG, ...NVBACK1124]
