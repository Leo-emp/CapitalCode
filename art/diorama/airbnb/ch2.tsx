// ---------------------------------------------------------------- STEP THREE + STEP FOUR (s27–s47)
// ab-fans   s27–s35
//  A) s28–s29 the apartment: the founders stare at the laptop; listing cards sit unbooked; on "two hundred" a nearly
//             empty jar with a $200 / WEEK tag; a calendar page.
//  B) s30     the laptop, bigger on the desk: dark blurry listing photos; a guest squints (can't see) — cross.
//  C) s31–s32 New York brownstones in morning light: the founders walk with a camera, knock, flash at each door; a
//             host waves from her stoop; on "doubled" the jar fills twice as high: $400 / WEEK.
//  D) s33–s35 a guest at a laptop sees sharp bright photos and books (tick); the founders chat with a host on the stoop;
//             on "ads" a megaphone gets a cross; on "you" you shake hands with a line of first fans.
// ab-money  s36–s47
//  A) s37–s41 a booking on a big phone: $100 / NIGHT; the guest's coin goes to the host, a small fee coin flies to the
//             Airbnb jar (+$14), the host sends another (+$3): the jar shows ABOUT $17; the home, bed and towels stay
//             on the host's side.
//  B) s42–s47 your version on a sunny street: months pin up on a board, one $5 coin per month; a megaphone eats $10 to
//             win one customer; one customer leaves after month one (red -$5); then one who stays: months 1–2 repay the
//             $10 (two coins into the megaphone), from month three coins drop into your jar; a door loop: they come back.
import React from 'react'
import { lerp, on, span, easeInOut, easeOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person, type Beat } from '../aimoney/common'
import { B, BDefs, BGrain, Apartment, Brownstones, Camera, Coin, Cross, FlyCoin, Jar, Laptop, ListingCard, Megaphone, MonthPage, PaintedStreet, PhoneB, Shade, Tag, Tick, cues, fadeIn, scene, win, FLOOR } from './kit'
import { Bed, Desk, Towels } from './kit2'

const KF = {
  fans27: 's27:fans', hand27: 's27:hand', time27: 's27:time',
  guests28: 's28:guests', website28: 's28:website', long28: 's28:long', nobody28: 's28:nobody', booked28: 's28:booked',
  early29: 's29:early', making29: 's29:making', hundred29: 's29:hundred', week29: 's29:week',
  closely30: 's30:closely', york30: 's30:york', photos30: 's30:photos', terrible30: 's30:terrible', see30: 's30:see', paying30: 's30:paying',
  flew31: 's31:flew', camera31: 's31:camera', door31: 's31:door', door31b: 's31:door#2', photos31: 's31:photos', homes31: 's31:homes', themselves31: 's31:themselves', weekly32: 's32:weekly',
  doubled32: 's32:doubled', hundred32: 's32:hundred',
  much33: 's33:much', taught33: 's33:taught', yes33: 's33:yes',
  three34: 's34:three', slow34: 's34:slow', personal34: 's34:personal', big34: 's34:big', talk34: 's34:talk', fix34: 's34:fix', bugs34: 's34:bugs',
  hundred35: 's35:hundred', ads35: 's35:ads', you35: 's35:you',
}
const FansPiece: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, KF)
  const AB = t.closely30 - 6, BC = t.flew31 - 6, CD = t.much33 - 6
  const Sa = scene(f, -20, AB), Sb = scene(f, AB, BC), Sc = scene(f, BC, CD), Sd = fadeIn(f, CD)
  const walk = easeInOut(span(f, t.flew31, t.homes31 + 10))
  const flash = (a: number) => win(f, a, a + 10, 4)
  return (
    <g>
      <BDefs />
      {(Sa > 0 || Sb > 0) && <g opacity={Math.max(Sa, Sb)}>
        <Apartment f={f} night rug={false} />
        <Desk x={980} y={FLOOR + 40} s={1.15}><Laptop x={0} y={0} s={lerp(0.6, 0.8, Sb)} glow={0.3}>
          {Sa > 0 && [-1, 1].map((k) => <ListingCard key={k} x={k * 92} y={0} s={0.58} hue={k > 0 ? '#A9B8F0' : '#F6A5A0'} />)}
          {Sb > 0 && [-1, 1].map((k) => <ListingCard key={k} x={k * 92} y={0} s={0.58} sharp={0} />)}
        </Laptop></Desk>
        {Sa > 0 && <g opacity={Sa}>
          <Jar x={660} y={FLOOR + 30} k={on(f, t.hundred29 - 4, 10) * 0.12} s={0.9} />
          <Tag x={660} y={700} dx={0} dy={-90} text="$200 A WEEK" size={44} o={on(f, t.hundred29, 8)} />
        </g>}
        <Person f={f} who="roomie" beats={[[0, 'type', 'smiling'], [t.website28, 'present', 'smiling'], [t.nobody28, 'lookFar', 'worried'], [t.booked28, 'slump', 'worried'], [t.closely30, 'measure', 'thinking'], [t.terrible30, 'facepalm', 'worried']]} x={500} y={1010} s={0.85} />
        <Person f={f} who="roomie2" beats={[[0, 'idle', 'neutral'], [t.long28, 'scratchHead', 'worried'], [t.making29, 'emptyPockets', 'worried'], [t.photos30, 'point', 'thinking'], [t.see30, 'shrug', 'worried']]} x={1340} y={1010} s={0.85} flip={Sa > 0.5} />
        <Cross x={980} y={560} r={60} p={span(f, t.terrible30, t.terrible30 + 12) * Sb} />
      </g>}
      {Sc > 0 && <g opacity={Sc}>
        <Brownstones f={f} />
        {[0, 1, 2].map((k) => <g key={k}><circle cx={275 + k * 460} cy={790} r={90} fill="#FFFFFF" opacity={flash([t.door31, t.door31b, t.photos31][k] + 4) * 0.4} /></g>)}
        <Person f={f} who="owner" beats={[[0, 'idle', 'neutral'], [t.photos31, 'waveA', 'smiling', 'waveB', 10], [t.doubled32, 'celebrate', 'smiling']]} x={1195} y={870} s={0.6} o={on(f, t.door31b, 8)} />
        {[0, 1].map((k) => { const x = lerp(-140 - k * 220, 1420 - k * 230, walk); return <Person key={k} f={f} who={k ? 'roomie2' : 'roomie'} beats={[[0, 'walkA', 'smiling', 'walkB', 10], [t.door31, k ? 'point' : 'holdUp', 'smiling'], [t.door31b, 'walkA', 'smiling', 'walkB', 10], [t.photos31, k ? 'talk' : 'holdUp', 'smiling'], [t.themselves31, k ? 'thumbsUp' : 'holdUp', 'smiling'], [t.weekly32, 'idle', 'smiling'], [t.doubled32, 'fistPump', 'smiling']]} x={x} y={1010 + k * 20} s={0.78} /> })}
        <Camera x={lerp(-60, 1480, walk)} y={700} s={0.5} flash={Math.max(flash(t.door31 + 4), flash(t.door31b + 4), flash(t.photos31 + 4), flash(t.themselves31))} />
        <g opacity={on(f, t.doubled32 - 6, 8)}><Jar x={1700} y={FLOOR + 30} k={0.12 + 0.12 * easeOut(span(f, t.doubled32, t.hundred32 + 10))} s={0.9} /><Tag x={1700} y={700} dx={0} dy={-70} text="$400 A WEEK" size={44} o={on(f, t.hundred32, 8)} /></g>
      </g>}
      {Sd > 0 && <g opacity={Sd}>
        <Brownstones f={f} />
        <g opacity={1 - on(f, t.hundred35 - 6, 8)}>
          <Desk x={480} y={FLOOR + 40}><Laptop x={0} y={0} s={0.6}>{[-1, 1].map((k) => <ListingCard key={k} x={k * 92} y={0} s={0.58} hue={k > 0 ? '#FFD37A' : '#7FC8C0'} />)}</Laptop></Desk>
          <Person f={f} who="guest" beats={[[0, 'type', 'thinking'], [t.yes33, 'thumbsUp', 'smiling']]} x={250} y={1010} s={0.78} />
          <Tick x={480} y={480} r={50} p={span(f, t.yes33, t.yes33 + 12)} />
          <Person f={f} who="owner" beats={[[0, 'talk', 'smiling'], [t.bugs34, 'explain', 'thinking']]} x={1300} y={1010} s={0.8} flip />
          <Person f={f} who="roomie" beats={[[0, 'idle', 'smiling'], [t.three34, 'pointUp', 'smiling'], [t.slow34, 'nodA', 'smiling', 'nodB', 12], [t.talk34, 'talk', 'smiling'], [t.fix34, 'thumbsUp', 'smiling']]} x={1000} y={1010} s={0.8} />
        </g>
        <g opacity={on(f, t.hundred35 - 6, 8)}>
          <Megaphone x={420} y={560} s={1} o={1} blast={0.6} />
          <Cross x={460} y={560} r={80} p={span(f, t.ads35, t.ads35 + 12)} />
          <Person f={f} who="owner" beats={[[0, 'handshake', 'smiling'], [t.you35, 'pointUp', 'smiling']]} x={900} y={1010} s={0.82} />
          {[0, 1, 2].map((k) => <Person key={k} f={f} who={['guest', 'guest2', 'buyer'][k]} beats={[[0, 'handshake', 'smiling'], [t.you35, 'clapA', 'smiling', 'clapB', 8]]} x={1160 + k * 220} y={1010 + (k % 2) * 16} s={0.75} flip o={on(f, t.hundred35 - 4 + k * 4, 6)} />)}
        </g>
      </g>}
      <Headline f={f} lines={[[t.fans27, 'WIN FANS BY HAND', B.white, 116], [t.nobody28, 'ALMOST NOBODY BOOKED', B.white, 110], [t.photos30, 'THE PHOTOS WERE TERRIBLE', B.white, 104], [t.flew31, 'DOOR TO DOOR, WITH A CAMERA', B.ink, 98], [t.doubled32, 'REVENUE DOUBLED', B.ink, 116], [t.slow34, 'DO THE SLOW WORK', B.ink, 116], [t.hundred35, 'YOUR FIRST 100 FANS COME FROM YOU', B.ink, 84]]} />
      <BGrain />
    </g>
  )
}
export const AB_FANS = makePiece('ab-fans', 'Step three: the founders stare at their laptop with unbooked listings and a nearly empty jar ($200 a week), the listing photos turn dark and blurry and get a cross; on a New York brownstone street the founders walk door to door with a camera, flashes at each door, a host waves, the jar doubles ($400 a week); a guest sees bright sharp photos and books (tick), a founder chats with a host; a megaphone gets a cross and you shake hands with a line of first fans', {
  mood: 'light', Component: FansPiece, beats: Object.values(KF),
  sfx: [['s30:terrible', 'tick', 0.06], ['s31:door', 'tick', 0.06], ['s31:door#2', 'tick', 0.06], ['s31:photos', 'tick', 0.06], ['s32:doubled', 'cash', 0.07], ['s33:yes', 'pop', 0.06], ['s35:ads', 'tick', 0.06]] })

const KM = {
  money36: 's36:money', math36: 's36:math',
  business37: 's37:business', huge37: 's37:huge', little37: 's37:little', again37: 's37:again', again37b: 's37:again#2',
  airbnb38: 's38:airbnb', book38: 's38:book', home38: 's38:home', hundred38: 's38:hundred', night38: 's38:night',
  bookings39: 's39:bookings', guest39: 's39:guest', fee39: 's39:fee', fourteen39: 's39:fourteen', top39: 's39:top',
  host40: 's40:host', three40: 's40:three',
  keeps41: 's41:keeps', seventeen41: 's41:seventeen', owning41: 's41:owning', bed41: 's41:bed', towels41: 's41:towels',
  version42: 's42:version', five42: 's42:five', month42: 's42:month',
  ten43: 's43:ten', ads43: 's43:ads', customer43: 's43:customer',
  once44: 's44:once', leaves44: 's44:leaves', five44: 's44:five', lose44: 's44:lose', sale44: 's44:sale',
  stays45: 's45:stays', two45: 's45:two', back45: 's45:back', three45: 's45:three', coming45: 's45:coming',
  same46: 's46:same', cost46: 's46:cost', difference46: 's46:difference', back46: 's46:back',
  build47: 's47:build', again47: 's47:again',
}
const MoneyPiece: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, KM)
  const AB = t.version42 - 6
  const Sa = scene(f, -20, AB), Sb = fadeIn(f, AB)
  // # scene B timeline: customer 1 leaves; customer 2 stays
  const stay = on(f, t.stays45 - 6, 8)
  const m = (k: number) => t.stays45 + k * 16
  return (
    <g>
      <BDefs />
      {Sa > 0 && <g opacity={Sa}>
        <PaintedStreet f={f} night={false} hotel={false} />
        <rect width={1920} height={1080} fill="#FFF1DE" opacity={0.35} />
        {/* # the host's side: home, bed, towels */}
        <g opacity={on(f, t.host40 - 6, 8)}><Bed x={1500} y={FLOOR + 40} s={0.8} /><Towels x={1760} y={FLOOR + 40} s={0.8} /></g>
        <PhoneB x={960} y={520} s={0.78} o={on(f, t.book38 - 6, 8)}>
          <ListingCard x={0} y={-110} s={0.8} />
          <rect x={-100} y={20} width={200} height={70} rx={14} fill={B.coral} /><text y={70} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 52px "Bebas Neue"' }}>$100</text>
          <rect x={-100} y={110} width={200} height={70} rx={14} fill={on(f, t.fee39, 6) > 0.5 ? '#FFE3C8' : '#EEF2F7'} />
        </PhoneB>
        <Person f={f} who="guest" beats={[[0, 'idle', 'smiling'], [t.business37, 'think', 'thinking'], [t.huge37, 'shrug', 'neutral'], [t.book38, 'phone', 'smiling'], [t.bookings39, 'point', 'smiling'], [t.guest39, 'offer', 'smiling'], [t.top39, 'shrug', 'neutral'], [t.keeps41, 'idle', 'smiling']]} x={420} y={1010} s={0.85} />
        <Person f={f} who="owner" beats={[[0, 'idle', 'neutral'], [t.host40, 'offer', 'smiling'], [t.owning41, 'present', 'smiling'], [t.towels41, 'thumbsUp', 'smiling']]} x={1260} y={1010} s={0.85} flip />
        <FlyCoin a={[500, 720]} b={[1200, 720]} t={span(f, t.hundred38, t.hundred38 + 24)} r={34} label="$100" />
        <Jar x={960} y={FLOOR + 50} k={0.05 + 0.14 * on(f, t.fourteen39, 10) + 0.04 * on(f, t.three40, 10)} s={0.8} o={on(f, t.fee39 - 6, 8)} />
        <FlyCoin a={[500, 720]} b={[960, 860]} t={span(f, t.fourteen39 - 6, t.fourteen39 + 14)} r={26} label="$14" />
        <FlyCoin a={[1220, 720]} b={[960, 860]} t={span(f, t.three40 - 6, t.three40 + 14)} r={22} label="$3" />
        <Tag x={960} y={1030} dx={0} dy={0} text="AIRBNB KEEPS ~$17" color={B.gold} size={46} o={on(f, t.seventeen41 - 2, 8)} />
      </g>}
      {Sb > 0 && <g opacity={Sb}>
        <Apartment f={f} night={false} rug={false} window={false} />
        {/* # the month board on the wall: one $5 coin per month for each customer */}
        <g transform="translate(540 300)"><rect x={-40} y={-30} width={700} height={300} rx={16} fill="#FFFFFF" opacity={0.75} />
          {[0, 1, 2, 3].map((k) => <g key={k}><MonthPage x={60 + k * 165} y={90} s={0.7} n={k + 1} o={on(f, (stay > 0.5 ? m(k) : t.five42 + k * 6) - 4, 6)} lit={stay > 0.5 ? win(f, m(k), m(k) + 16) : 0} />
            <Coin x={60 + k * 165} y={210} r={26} label="$5" o={stay > 0.5 ? on(f, m(k), 6) : (k === 0 ? on(f, t.once44, 6) : 0)} /></g>)}
        </g>
        <Megaphone x={1290} y={460} s={0.9} blast={win(f, t.ten43, t.customer43 + 10)} o={on(f, t.ten43 - 6, 8)} />
        <FlyCoin a={[1500, 880]} b={[1250, 470]} t={span(f, t.ten43 + 2, t.ten43 + 22)} r={30} label="$10" />
        <Person f={f} who="hero" beats={[[0, 'present', 'smiling'], [t.five42, 'countOne', 'smiling'], [t.ten43, 'offer', 'worried'], [t.leaves44, 'point', 'worried'], [t.lose44, 'despair', 'worried'], [t.stays45, 'point', 'smiling'], [t.three45, 'celebrate', 'smiling'], [t.same46, 'countA', 'thinking'], [t.cost46, 'countB', 'thinking'], [t.difference46, 'explain', 'smiling'], [t.build47, 'pointUp', 'smiling']]} x={1480} y={1010} s={0.85} flip />
        {/* # customer one pays once and walks out; customer two stays */}
        <Person f={f} who="guest2" beats={[[0, 'offer', 'smiling'], [t.leaves44, 'walkA', 'neutral', 'walkB', 10]]} x={lerp(760, -200, easeInOut(span(f, t.leaves44, t.five44 + 10)))} y={1010} s={0.8} o={1 - stay} />
        <Tag x={600} y={620} dx={0} dy={0} text="-$5" color={B.red} ink={B.white} size={70} o={win(f, t.lose44 - 2, t.stays45 - 4)} />
        <Person f={f} who="guest" beats={[[0, 'idle', 'smiling'], [t.stays45, 'offer', 'smiling'], [t.three45, 'thumbsUp', 'smiling'], [t.back46, 'waveA', 'smiling', 'waveB', 10]]} x={760} y={1010} s={0.8} o={stay} />
        {[0, 1].map((k) => <FlyCoin key={k} a={[60 + k * 165 + 540, 510]} b={[1250, 470]} t={span(f, m(k) + 6, m(k) + 22)} r={22} label="$5" />)}
        <Tick x={1290} y={330} r={44} p={span(f, t.back45, t.back45 + 12)} />
        <Jar x={1000} y={FLOOR + 40} k={0.2 * span(f, m(2) + 4, m(2) + 16) + 0.2 * span(f, m(3) + 4, m(3) + 16) + 0.3 * span(f, t.again47 - 10, t.again47 + 20)} s={0.8} o={on(f, m(2) - 6, 8)} />
        {[2, 3].map((k) => <FlyCoin key={k} a={[60 + k * 165 + 540, 510]} b={[1000, 800]} t={span(f, m(k) + 6, m(k) + 22)} r={22} label="$5" />)}
      </g>}
      <Headline f={f} lines={[[t.money36, 'MAKE THE MONEY MATH WORK', B.ink, 104], [t.little37, 'A LITTLE, AGAIN AND AGAIN', B.ink, 104], [t.hundred38, '$100 A NIGHT', B.ink, 116], [t.keeps41, 'AIRBNB KEEPS ~$17', B.ink, 116], [t.version42, 'YOUR VERSION: $5 A MONTH', B.ink, 104], [t.ten43, '$10 TO WIN A CUSTOMER', B.ink, 104], [t.lose44, 'PAYS ONCE: YOU LOSE $5', B.ink, 104], [t.stays45, 'STAYS: PAID BACK BY MONTH 2', B.ink, 96], [t.three45, 'MONTH 3: PROFIT', B.ink, 116], [t.build47, 'BUILD SOMETHING THEY COME BACK TO', B.ink, 84]]} />
      <BGrain />
    </g>
  )
}
export const AB_MONEY = makePiece('ab-money', 'Step four: a booking on a big phone ($100 a night), the guest’s $100 coin flies to the host while a $14 fee coin and the host’s $3 coin drop into the Airbnb jar (keeps about $17), the bed and towels stay on the host’s side; your version: month pages on a wall board, a megaphone eats $10 to win one customer, a customer pays one $5 coin and walks out (-$5), then a customer who stays: two $5 coins pay back the megaphone and from month three the coins drop into your jar', {
  mood: 'light', Component: MoneyPiece, beats: Object.values(KM),
  sfx: [['s38:hundred', 'cash', 0.06], ['s39:fourteen', 'pop', 0.06], ['s40:three', 'pop', 0.06], ['s43:ten', 'whoosh', 0.06], ['s44:leaves', 'swish', 0.05], ['s45:three', 'cash', 0.07]] })
