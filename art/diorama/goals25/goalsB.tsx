// ============================================================
// HERO EXPLAINS "10 Financial Goals to Hit Before You Turn 25", part B: goals six to ten (s24-s48), the closing
// foundation line (s49) and the CTA (s50). Same rules as part A: a shot per phrase, every line acted out, rich sets.
// ============================================================
import React from 'react'
import { lerp, clamp01, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade, handOf } from '../story/kit'
import { Coin, Bill, Wallet, SavingsJar, Glow } from '../heropay/props'
import { Kitchen, Study, BankHall, BankFront, ShopStreet, Phone, CoinFlow, BankCard, Coffee } from '../heropay/sets'
import { Label, Check, XMark, Laptop, GrowthChart, SkillIcon, Gem, AssetCard, Gauge, Stairs, GoalEnvelope, Target, Zzz, Sparkle, BB, INK, RED, GREEN, JARD, BUTTER, ORANGE, TEAL, PURPLE, PINK, NAVY, SKY, WOOD, STEEL } from './props'
import { FL, Plant, Floor, Cowork, WorkDesk, CreatorRoom, PlanRoom, BuildSite, Foundation, NightRoom } from './sets'
import { P, still, beat, S, pop, spring, H, fly, NumberCard } from './kit'

// ============================================================ GOAL 6: one high-income skill (s24-s28)
const G6: React.FC<PieceProps> = ({ f, c }) => {
  const s24 = c('s24'), s25 = c('s25'), develop = c('s25:develop'), skill = c('s25:skill'), s26 = c('s26'), market = c('s26:market'), pay = c('s26:pay')
  const s27 = c('s27'), prog = c('s27:programming'), ai = c('s27:ai'), sales = c('s27:sales'), mkt = c('s27:marketing'), video = c('s27:video')
  const s28 = c('s28'), valuable = c('s28:valuable'), assets = c('s28:assets')
  const shot = cut(f, [[s24, 'title'], [s25, 'learn'], [s26, 'market'], [s27, 'skills'], [s28, 'gem']])
  if (shot === 'title') return <Shot cam={still()}><NumberCard n={6} f={f} at={s24}><SkillIcon x={0} y={120} kind="code" s={1.5} /></NumberCard></Shot>
  if (shot === 'learn') {
    // # late in the study you learn at your laptop: code on the screen, a progress bar filling to the end
    const hero = P(330, FL - 4, H)
    const pose = act(f, [[s25, 'type', 'thinking'], [skill, 'fistPump', 'smiling']])
    const k = clamp01((f - develop) / (skill - develop + 30))
    return <Shot cam={still()}>
      <Study id="g6l" t={f} />
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <rect x={430} y={1080} width={560} height={30} rx={10} fill="#C88A58" stroke={INK} strokeWidth={7} />
      <path d="M470 1110 V1440 M950 1110 V1440" stroke={INK} strokeWidth={14} />
      <Laptop x={700} y={1080} s={1.15}>
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-130 + (i % 2) * 24} y={-176 + i * 26} width={[120, 160, 90, 140, 70][i] * clamp01(k * 6 - i)} height={12} rx={6} fill={[TEAL, BUTTER, PINK, SKY, '#7CF0B0'][i]} />)}
        <rect x={-130} y={-40} width={260} height={16} rx={8} fill="#3A3F4E" />
        <rect x={-130} y={-40} width={260 * k} height={16} rx={8} fill={GREEN} />
      </Laptop>
      <Label x={700} y={700} text="NEW SKILL" k={pop(f, skill, 8)} col={TEAL} ink="#FFFFFF" size={60} />
      <Grade id="g6l-g" tint="#FFE2B0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'market') {
    // # the market pays for it: job offers with pay tags fly to you across the cowork floor
    const hero = P(300, FL - 4, H)
    const pose = act(f, [[s26, 'confident', 'smiling'], [market, 'receive', 'smiling'], [pay, 'celebrate', 'smiling']])
    return <Shot cam={still()}>
      <Cowork id="g6m" t={f} />
      {([[0, 500, 640, 560], [8, 660, 690, 790], [16, 820, 720, 1010]] as const).map(([lag, y0, x1, y1], k) => {
        const d = fly(f, market + lag, 16, 1150, y0, x1, y1, 60)
        return d.t > 0 && <g key={k} transform={`translate(${d.x} ${d.y}) rotate(${(k - 1) * 6})`}>
          <rect x={-150} y={-80} width={300} height={160} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
          <text x={-120} y={-28} fill={INK} style={BB(40, 2)}>OFFER</text>
          <rect x={-120} y={0} width={150} height={12} rx={6} fill="#C9C2B4" />
          <rect x={40} y={-30} width={96} height={64} rx={14} fill={JARD} stroke={INK} strokeWidth={5} />
          <text x={88} y={14} textAnchor="middle" fill="#FFFFFF" style={BB(40)}>$$</text>
        </g>
      })}
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <Grade id="g6m-g" tint="#FFE2B0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'skills') {
    // # five well-paid skills pop in an arc around you, one on each word
    const hero = P(540, FL - 4, H)
    const pose = act(f, [[s27, 'present', 'smiling'], [prog, 'countOne', 'smiling'], [sales, 'countA', 'smiling'], [video, 'taDa', 'smiling']])
    const items: [number, number, 'code' | 'ai' | 'sales' | 'marketing' | 'video', number, string][] = [[170, 760, 'code', prog, 'CODING'], [300, 450, 'ai', ai, 'AI'], [540, 330, 'sales', sales, 'SALES'], [780, 450, 'marketing', mkt, 'MARKETING'], [910, 760, 'video', video, 'VIDEO']]
    return <Shot cam={still()}>
      <Cowork id="g6s" t={f} />
      {items.map(([x, y, k, at, l]) => <g key={k}><SkillIcon x={x} y={y} kind={k} s={1} k={spring(f, at)} /><Label x={x} y={y + 125} text={l} k={pop(f, at + 2, 6)} col="#FFFFFF" size={34} /></g>)}
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <Grade id="g6s-g" tint="#FFE2B0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  // # your skill is an asset: you hold up a glowing gem in the bank's spotlight, valued like money
  const hero = P(400, FL - 4, H)
  const pose = act(f, [[s28, 'holdUp', 'smiling'], [valuable, 'holdUp', 'smug']])
  const hand = handOf(pose, hero)
  return <Shot cam={still()}>
    <BankHall id="g6g" t={f} />
    <BankFront />
    <path d="M400 0 H680 L900 1440 H180 Z" fill="#FFF2C8" opacity={0.15} />
    <Cast who="hero" pose={pose} at={hero} f={f} />
    <Gem x={hand.x + 20} y={hand.y - 110} s={1.2 * spring(f, s28)} t={f} />
    <Glow id="g6g-gem" x={hand.x + 20} y={hand.y - 110} r={240} c="#BFF0FF" o={0.5 + 0.3 * pop(f, valuable, 10)} />
    <Label x={760} y={560} text="YOUR SKILLS" k={pop(f, assets, 8)} col={TEAL} ink="#FFFFFF" size={60} />
    <Grade id="g6g-g" tint="#FFE2B0" tintO={0.05} vig={0.3} />
  </Shot>
}

// ============================================================ GOAL 7: an asset that earns (s29-s34)
const G7: React.FC<PieceProps> = ({ f, c }) => {
  const s29 = c('s29'), s30 = c('s30'), asset = c('s30:asset'), generates = c('s30:generates'), s31 = c('s31'), work = c('s31:work'), money = c('s31:money')
  const s32 = c('s32'), own = c('s32:own'), s33 = c('s33'), yt = c('s33:youtube'), saas = c('s33:saas'), web = c('s33:website'), prod = c('s33:product'), music = c('s33:music')
  const s34 = c('s34'), potential = c('s34:potential'), even = c('s34:even'), working = c('s34:working')
  const shot = cut(f, [[s29, 'title'], [s30, 'asset'], [s31, 'work'], [s32, 'own'], [s33, 'list'], [s34, 'sleep']])
  if (shot === 'title') return <Shot cam={still()}><NumberCard n={7} f={f} at={s29}><AssetCard x={0} y={100} kind="channel" s={1.4} t={f} /></NumberCard></Shot>
  if (shot === 'asset' || shot === 'own') {
    // # the creator room: your channel on the screen pays coins into your jar; "something you own": you hold up its key
    const ownShot = shot === 'own'
    const hero = P(300, FL - 4, H)
    const pose = ownShot ? act(f, [[s32, 'holdUp', 'smiling'], [own, 'holdUp', 'smug']]) : act(f, [[s30, 'present', 'smiling'], [generates, 'point', 'smiling']])
    const hand = handOf(pose, hero)
    return <Shot cam={still()}>
      <CreatorRoom id={ownShot ? 'g7o' : 'g7a'} t={f} />
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <WorkDesk x={740} y={1100} w={520} col="#C88A58" />
      <Laptop x={680} y={1100} s={1.05}><rect x={-60} y={-140} width={120} height={84} rx={22} fill={RED} /><path d="M-16 -118 L22 -98 L-16 -78 Z" fill="#FFFFFF" /><rect x={-120} y={-44} width={240} height={14} rx={7} fill={SKY} /></Laptop>
      <SavingsJar id="g7j" x={900} y={1096} s={0.85} grow={0.4} coins={0.3 + 0.5 * clamp01((f - (ownShot ? s32 : generates)) / 60)} />
      <CoinFlow x0={760} y0={960} x1={900} y1={990} p={clamp01((f - (ownShot ? s32 : generates)) / 50)} n={5} />
      {ownShot && <g transform={`translate(${hand.x + 20} ${hand.y - 70}) rotate(-20) scale(${spring(f, s32)})`}>
        <circle cx={0} cy={-60} r={40} fill="none" stroke={BUTTER} strokeWidth={20} /><circle cx={0} cy={-60} r={40} fill="none" stroke={INK} strokeWidth={4} />
        <path d="M0 -20 V80 M0 50 h26 M0 74 h18" stroke={BUTTER} strokeWidth={18} /></g>}
      <Label x={680} y={700} text={ownShot ? 'YOU OWN IT' : 'ASSET'} k={pop(f, ownShot ? own : asset, 8)} col={BUTTER} size={60} />
      <Grade id="g7a-g" tint="#FFE2B0" tintO={0.04} vig={0.3} />
    </Shot>
  }
  if (shot === 'work') {
    // # don't only trade hours for money: at the office the clock ticks and one coin drops per hour, then stops when you stop
    const hero = P(320, FL - 4, H)
    const pose = act(f, [[s31, 'type', 'worried'], [money, 'shrug', 'thinking']])
    const ticks = Math.floor(clamp01((f - s31) / (money - s31 + 8)) * 4)
    return <Shot cam={still()}>
      <Cowork id="g7w" t={f} />
      <g transform="translate(760 560)"><circle r={120} fill="#FFFFFF" stroke={INK} strokeWidth={9} />
        {Array.from({ length: 12 }, (_, k) => <path key={k} d="M0 -104 v16" stroke={INK} strokeWidth={5} transform={`rotate(${k * 30})`} />)}
        <path d="M0 0 V-80" stroke={RED} strokeWidth={8} strokeLinecap="round" transform={`rotate(${(f - s31) * 6})`} /><circle r={10} fill={INK} /></g>
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <WorkDesk x={720} y={1100} w={560} />
      <Laptop x={600} y={1100} s={0.9}><rect x={-120} y={-150} width={240} height={14} rx={7} fill={SKY} /></Laptop>
      {Array.from({ length: ticks }, (_, k) => <Coin key={k} x={860 + k * 40} y={1070 - k * 14} s={0.8} spin={0} />)}
      <Label x={760} y={820} text="1 HOUR = $" k={pop(f, work, 8)} col="#FFFFFF" size={50} />
      <Grade id="g7w-g" tint="#FFE2B0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'list') {
    // # five assets you could build pop up one per word around you
    const hero = P(540, FL - 4, H)
    const pose = act(f, [[s33, 'present', 'smiling'], [yt, 'countOne', 'smiling'], [web, 'countA', 'smiling'], [music, 'taDa', 'smiling']])
    const items: [number, number, 'channel' | 'saas' | 'website' | 'product' | 'music', number, string][] = [[200, 760, 'channel', yt, 'YOUTUBE'], [300, 440, 'saas', saas, 'SAAS'], [540, 300, 'website', web, 'WEBSITE'], [780, 440, 'product', prod, 'PRODUCT'], [880, 760, 'music', music, 'MUSIC']]
    return <Shot cam={still()}>
      <CreatorRoom id="g7l" t={f} />
      {items.map(([x, y, k, at, l]) => <g key={k}><AssetCard x={x} y={y} kind={k} s={0.85} k={spring(f, at)} t={f} /><Label x={x} y={y + 120} text={l} k={pop(f, at + 2, 6)} col="#FFFFFF" size={32} /></g>)}
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <Grade id="g7l-g" tint="#FFE2B0" tintO={0.04} vig={0.3} />
    </Shot>
  }
  // # night: you relax with a warm mug (not working at all), and your channel still pays coins into the jar
  const hero = P(380, FL - 4, H)
  const pose = act(f, [[s34, 'hold', 'smiling'], [even, 'relax', 'smiling']])
  const mh = handOf(pose, hero)
  return <Shot cam={still()}>
    <NightRoom id="g7s" t={f} />
    <Cast who="hero" pose={pose} at={hero} f={f} />
    {f < even + 6 && <Coffee x={mh.x + 20} y={mh.y - 20} s={0.9} t={f} />}
    <rect x={760} y={1300} width={260} height={24} rx={8} fill={WOOD} stroke={INK} strokeWidth={6} />
    <path d="M790 1324 V1440 M990 1324 V1440" stroke={INK} strokeWidth={10} />
    <AssetCard x={830} y={1210} kind="channel" s={0.55} t={f} />
    <SavingsJar id="g7sj" x={960} y={1298} s={0.6} grow={0.4} coins={0.3 + 0.6 * clamp01((f - potential) / 80)} />
    <CoinFlow x0={850} y0={1150} x1={960} y1={1190} p={clamp01((f - potential) / 60)} n={5} />
    <Glow id="g7s-scr" x={830} y={1210} r={180} c="#FF8A8A" o={0.3} />
    <Label x={760} y={560}  text="WHILE YOU RELAX" k={pop(f, working, 8)} col={BUTTER} size={50} />
    <Grade id="g7s-g" tint="#3A4A9A" tintO={0.08} vig={0.36} />
  </Shot>
}

// ============================================================ GOAL 8: first ten thousand dollars of net worth (s35-s39)
const G8: React.FC<PieceProps> = ({ f, c }) => {
  const s35 = c('s35'), s36 = c('s36'), first = c('s36:first'), net = c('s36:net'), worth = c('s36:worth')
  const s37 = c('s37'), own = c('s37:own'), subtract = c('s37:subtract'), owe = c('s37:owe'), reaching = c('s37:reaching'), dollars = c('s37:dollars')
  const s38 = c('s38'), milestone = c('s38:milestone'), rich = c('s38:rich'), s39 = c('s39'), proving = c('s39:proving'), manage = c('s39:manage'), wealth = c('s39:wealth')
  const shot = cut(f, [[s35, 'title'], [s36, 'gauge'], [s37, 'calc'], [s38, 'rich'], [s39, 'stairs']])
  if (shot === 'title') return <Shot cam={still()}><NumberCard n={8} f={f} at={s35}><Gauge x={0} y={140} s={0.9} k={clamp01((f - s35) / 30)} text="$10,000" /></NumberCard></Shot>
  if (shot === 'gauge') {
    // # in the kitchen a big net-worth gauge climbs to $10,000 and you cheer
    const hero = P(260, FL - 4, H)
    const pose = act(f, [[s36, 'point', 'smiling'], [worth, 'celebrate', 'smiling']])
    const k = clamp01((f - first) / (worth - first + 10))
    return <Shot cam={still()}>
      <Kitchen id="g8g" t={f} />
      <Gauge x={720} y={760} s={1.05} k={k} text={`$${Math.round(k * 10).toLocaleString()},000`.replace('$0,000', '$0')} />
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <Label x={720} y={1030} text="NET WORTH" k={pop(f, net, 8)} col={GREEN} ink="#FFFFFF" size={56} />
      <Sparkle x={720} y={700} k={clamp01((f - worth) / 16)} r={260} />
      <Grade id="g8g-g" tint="#FFE2B0" tintO={0.05} vig={0.28} />
    </Shot>
  }
  if (shot === 'calc') {
    // # own minus owe: what you own (savings, laptop, car) on the left, what you owe (a loan) on the right, the result below
    const hero = P(900, FL - 4, H)
    const pose = act(f, [[s37, 'think', 'thinking'], [own, 'countOne', 'smiling'], [owe, 'countA', 'smiling'], [reaching, 'point', 'smiling']])
    const tile = (x: number, y: number, at: number, label: string, col: string, icon: React.ReactNode) => <g transform={`translate(${x} ${y}) scale(${1.2 * spring(f, at)})`} opacity={pop(f, at, 6)}>
      <rect x={-110} y={-80} width={220} height={160} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={7} />{icon}
      <text y={64} textAnchor="middle" fill={col} style={BB(32, 2)}>{label}</text>
    </g>
    return <Shot cam={still()}>
      <PlanRoom id="g8c" t={f} />
      <text x={290} y={320} textAnchor="middle" fill={GREEN} style={BB(64, 3)} opacity={pop(f, own, 6)}>OWN</text>
      <text x={790} y={320} textAnchor="middle" fill={RED} style={BB(64, 3)} opacity={pop(f, owe, 6)}>OWE</text>
      {tile(200, 440, own, 'SAVINGS', GREEN, <SavingsJar id="g8cj" x={0} y={30} s={0.45} grow={0.4} coins={0.7} />)}
      {tile(380, 440, own + 5, 'LAPTOP', GREEN, <Laptop x={0} y={30} s={0.32} />)}
      {tile(290, 640, own + 10, 'CAR', GREEN, <g><rect x={-60} y={-30} width={120} height={46} rx={14} fill={ORANGE} stroke={INK} strokeWidth={4} /><circle cx={-34} cy={18} r={14} fill={INK} /><circle cx={34} cy={18} r={14} fill={INK} /></g>)}
      <text x={540} y={560} textAnchor="middle" fill={INK} style={BB(140)} opacity={pop(f, subtract, 6)}>−</text>
      {tile(790, 540, owe, 'LOAN', RED, <g><rect x={-46} y={-56} width={92} height={80} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><text y={0} textAnchor="middle" fill={RED} style={BB(40)}>IOU</text></g>)}
      <g opacity={pop(f, reaching, 8)} transform={`translate(420 1000) scale(${spring(f, reaching)})`}>
        <rect x={-260} y={-70} width={520} height={130} rx={26} fill={GREEN} stroke={INK} strokeWidth={8} />
        <text y={28} textAnchor="middle" fill="#FFFFFF" style={BB(80, 2)}>= $10,000</text>
      </g>
      <Cast who="hero" pose={pose} at={hero} f={f} flip />
      <Grade id="g8c-g" tint="#FFE2B0" tintO={0.04} vig={0.26} />
    </Shot>
  }
  if (shot === 'rich') {
    // # not about looking rich: you walk past a flashy watch and a sports-car poster in a shop window; both get a red X
    const hero = P(300, FL - 4, H)
    const pose = act(f, [[s38, 'walkA', 'smiling', 'walkB', 14], [rich, 'crossNoA', 'smug']])
    return <Shot cam={still()}>
      <ShopStreet id="g8r" t={f} />
      <g transform="translate(760 760)">
        <rect x={-220} y={-220} width={440} height={400} rx={16} fill="#2A2A3A" stroke={INK} strokeWidth={8} />
        <path d="M-180 60 Q-170 -10 -100 -20 L-40 -80 H80 L140 -20 Q200 -10 200 60 Z" fill={RED} stroke={INK} strokeWidth={6} />
        <circle cx={-110} cy={70} r={30} fill={INK} /><circle cx={130} cy={70} r={30} fill={INK} />
        <g transform="translate(0 -150)"><circle r={44} fill={BUTTER} stroke={INK} strokeWidth={6} /><circle r={30} fill="#FFFFFF" stroke={INK} strokeWidth={3} /><rect x={-14} y={-80} width={28} height={36} fill={BUTTER} stroke={INK} strokeWidth={4} /><rect x={-14} y={44} width={28} height={36} fill={BUTTER} stroke={INK} strokeWidth={4} /></g>
        <Sparkle x={150} y={-150} k={((f - s38) % 30) / 30} r={50} c="#FFFFFF" />
      </g>
      <XMark x={760} y={760} s={2} k={pop(f, rich, 8)} />
      <Cast who="hero" pose={pose} at={{ ...hero, x: hero.x + clamp01((f - s38) / 60) * 60 }} f={f} />
      <Label x={760} y={1110} text="NOT FOR SHOW" k={pop(f, milestone, 8)} col="#FFFFFF" size={50} />
      <Grade id="g8r-g" tint="#FFE2B0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  // # proving you can build wealth: on the building site you plant a flag on the first step of a long staircase
  const hero = P(250, FL - 4, H)
  const pose = act(f, [[s39, 'confident', 'smiling'], [proving, 'point', 'smiling'], [wealth, 'fistPump', 'smiling']])
  return <Shot cam={still()}>
    <BuildSite id="g8s" t={f} />
    <Stairs x={420} y={FL} n={5} w={130} h={100} flag={spring(f, manage)} />
    <Cast who="hero" pose={pose} at={hero} f={f} />
    <Label x={760} y={600} text="FIRST $10K" k={pop(f, proving, 8)} col={GREEN} ink="#FFFFFF" size={60} />
    <Grade id="g8s-g" tint="#FFE2B0" tintO={0.05} vig={0.26} />
  </Shot>
}

// ============================================================ GOAL 9: save ten percent for big life goals (s40-s42)
const G9: React.FC<PieceProps> = ({ f, c }) => {
  const s40 = c('s40'), s41 = c('s41'), ten = c('s41:ten'), life = c('s41:life'), goals = c('s41:goals')
  const s42 = c('s42'), monthly = c('s42:monthly'), account = c('s42:account'), separate = c('s42:separate'), big = c('s42:big'), abroad = c('s42:abroad'), business = c('s42:business'), education = c('s42:education'), home = c('s42:home')
  const shot = cut(f, [[s40, 'title'], [s41, 'save'], [big, 'goals']])
  if (shot === 'title') return <Shot cam={still()}><NumberCard n={9} f={f} at={s40}><GoalEnvelope x={0} y={120} kind="home" s={1.5} fill={0.6} /></NumberCard></Shot>
  if (shot === 'save') {
    // # at the bank: ten coins, one in ten goes into a separate LIFE GOALS savings account (a new card at the counter)
    const hero = P(280, FL - 4, H)
    const pose = act(f, [[s41, 'present', 'smiling'], [ten, 'point', 'smiling'], [monthly, 'countOne', 'smiling'], [separate, 'holdUp', 'smiling']])
    const hand = handOf(pose, hero)
    const d = fly(f, ten + 8, 18, 450 + 9 * 56, 860, 800, 600, 120)
    const d2 = fly(f, separate, 14, 800, 600, hand.x + 20, hand.y - 40, 60)
    return <Shot cam={still()}>
      <BankHall id="g9s" t={f} />
      <BankFront />
      {Array.from({ length: 10 }, (_, k) => k === 9 && d.t > 0 ? null : <Coin key={k} x={450 + k * 56} y={860} s={0.9} spin={0} o={pop(f, s41 + k * 2, 5)} />)}
      {d.t > 0 && d.t < 1 && <Coin x={d.x} y={d.y} s={1.05} spin={f / 5} />}
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <BankCard x={d2.t > 0 ? d2.x : 800} y={d2.t > 0 ? d2.y : 600} s={0.9} r={-6} col={JARD} label="GOALS" o={pop(f, life, 8)} />
      <Label x={760} y={420} text="LIFE GOALS" k={pop(f, goals, 8)} col={JARD} ink="#FFFFFF" size={60} />
      <Glow id="g9s-acc" x={d2.t > 0 ? d2.x : 800} y={d2.t > 0 ? d2.y : 600} r={200} c="#C8FFD8" o={0.5 * pop(f, account, 8)} />
      <Label x={760} y={1080} text="SEPARATE ACCOUNT" k={pop(f, account, 8)} col="#FFFFFF" size={46} />
      <Grade id="g9s-g" tint="#FFE2B0" tintO={0.05} vig={0.28} />
    </Shot>
  }
  // # big future expenses: four goal envelopes pop up one per word and fill with savings
  const hero = P(540, FL - 4, H)
  const pose = act(f, [[big, 'present', 'smiling'], [abroad, 'countOne', 'smiling'], [business, 'countA', 'smiling'], [education, 'countB', 'smiling'], [home, 'taDa', 'smiling']])
  const env: [number, number, 'abroad' | 'business' | 'education' | 'home', number, string][] = [[240, 470, 'abroad', abroad, 'ABROAD'], [840, 470, 'business', business, 'BUSINESS'], [240, 820, 'education', education, 'EDUCATION'], [840, 820, 'home', home, 'HOME']]
  return <Shot cam={still()}>
    <Kitchen id="g9g" t={f} />
    {env.map(([x, y, k, at, l]) => <g key={k}><GoalEnvelope x={x} y={y} kind={k} s={1.15} k={spring(f, at)} fill={clamp01((f - at - 10) / 40)} /><Label x={x} y={y + 140} text={l} k={pop(f, at + 3, 6)} col="#FFFFFF" size={38} /></g>)}
    <Cast who="hero" pose={pose} at={hero} f={f} />
    <Grade id="g9g-g" tint="#FFE2B0" tintO={0.05} vig={0.28} />
  </Shot>
}

// ============================================================ GOAL 10: a five-year plan (s43-s48)
const G10: React.FC<PieceProps> = ({ f, c }) => {
  const s43 = c('s43'), s44 = c('s44'), five = c('s44:fiveyear'), plan = c('s44:plan'), s45 = c('s45'), next = c('s45:next'), year = c('s45:year')
  const s46 = c('s46'), thirty = c('s46:thirty'), s47 = c('s47'), income = c('s47:income'), inv = c('s47:investments'), sav = c('s47:savings'), bus = c('s47:businesses')
  const s48 = c('s48'), there = c('s48:there')
  const shot = cut(f, [[s43, 'title'], [s44, 'plan'], [s45, 'think'], [s47, 'targets'], [s48, 'path']])
  if (shot === 'title') return <Shot cam={still()}><NumberCard n={10} f={f} at={s43}><Target x={0} y={120} s={1.6} k={clamp01((f - s43 - 6) / 12)} /></NumberCard></Shot>
  // # the planning room whiteboard: a timeline from 25 to 30 is drawn while you hold the marker
  const timeline = (k: number, upto = 5) => <g>
    <path d={`M330 540 H${330 + 640 * k}`} stroke={INK} strokeWidth={12} strokeLinecap="round" />
    {Array.from({ length: 6 }, (_, i) => i / 5 <= k + 0.001 ? <g key={i}>
      <circle cx={330 + i * 128} cy={540} r={i === 0 || i === 5 ? 34 : 22} fill={i === 5 ? JARD : i <= upto ? BUTTER : '#FFFFFF'} stroke={INK} strokeWidth={6} />
      <text x={330 + i * 128} y={620} textAnchor="middle" fill={INK} style={BB(i === 0 || i === 5 ? 52 : 40)}>{25 + i}</text>
    </g> : null)}
  </g>
  if (shot === 'plan') {
    const hero = P(170, FL - 4, H)
    const pose = act(f, [[s44, 'present', 'smiling'], [five, 'point', 'smiling'], [plan, 'confident', 'smiling']])
    return <Shot cam={still()}>
      <PlanRoom id="g10p" t={f} />
      {timeline(clamp01((f - s44) / 40))}
      <text x={540} y={380} textAnchor="middle" fill={NAVY} style={BB(70, 3)} opacity={pop(f, plan, 8)}>5-YEAR PLAN</text>
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <Grade id="g10p-g" tint="#FFE2B0" tintO={0.04} vig={0.26} />
    </Shot>
  }
  if (shot === 'think') {
    // # not just next year (the 26 dot, small) but thirty: a thought bubble of your life at 30 (home, full jar, growing chart)
    const at30 = f >= s46
    const hero = P(170, FL - 4, H)
    const pose = act(f, [[s45, 'think', 'thinking'], [s46, 'lookFar', 'smiling'], [thirty, 'pointUp', 'smiling']])
    return <Shot cam={still()}>
      <PlanRoom id="g10t" t={f} />
      {timeline(1, 0)}
      <circle cx={458} cy={540} r={44} fill="none" stroke={RED} strokeWidth={8} opacity={at30 ? 0.3 : pop(f, next, 8)} />
      <circle cx={970} cy={540} r={56} fill="none" stroke={JARD} strokeWidth={10} opacity={pop(f, thirty, 8)} />
      {at30 && <g transform={`translate(720 1000) scale(${spring(f, s46)})`}>
        {[[-260, 210, 20], [-300, 260, 12]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#FFFFFF" stroke={INK} strokeWidth={5} />)}
        <ellipse rx={300} ry={200} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
        <path d="M-200 60 L-120 -10 L-40 60 V140 H-200 Z" fill={BUTTER} stroke={INK} strokeWidth={6} />
        <SavingsJar id="g10tj" x={70} y={140} s={0.6} grow={0.9} coins={1} />
        <GrowthChart x={190} y={140} s={0.5} k={1} n={5} />
        <text x={0} y={-110} textAnchor="middle" fill={JARD} style={BB(56, 3)}>AT 30</text>
      </g>}
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <Label x={458} y={430} text="NEXT YEAR" k={at30 ? 0 : pop(f, year, 8)} col={RED} ink="#FFFFFF" size={40} />
      <Grade id="g10t-g" tint="#FFE2B0" tintO={0.04} vig={0.26} />
    </Shot>
  }
  if (shot === 'targets') {
    // # four targets on the board, an arrow hits each one as it's named
    const hero = P(540, FL - 4, H)
    const pose = act(f, [[s47, 'explain', 'smiling'], [income, 'countOne', 'smiling'], [sav, 'countB', 'smiling'], [bus, 'taDa', 'smiling']])
    const tg: [number, number, number, string][] = [[260, 420, income, 'INCOME'], [820, 420, inv, 'INVEST'], [260, 760, sav, 'SAVINGS'], [820, 760, bus, 'BUSINESS']]
    return <Shot cam={still()}>
      <PlanRoom id="g10g" t={f} />
      {tg.map(([x, y, at, l]) => <Target key={l} x={x} y={y} s={1.15} k={clamp01((f - at) / 10)} icon={l} />)}
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <Grade id="g10g-g" tint="#FFE2B0" tintO={0.04} vig={0.26} />
    </Shot>
  }
  // # then the plan: a stepping path climbs from 25 to 30 with a check at the top
  const hero = P(170, FL - 4, H)
  const pose = act(f, [[s48, 'point', 'smiling'], [there, 'thumbsUp', 'smiling']])
  const k = clamp01((f - s48) / (there - s48 + 10))
  return <Shot cam={still()}>
    <PlanRoom id="g10a" t={f} />
    {Array.from({ length: 6 }, (_, i) => i / 5 <= k + 0.001 ? <g key={i}>
      <rect x={330 + i * 120} y={760 - i * 80} width={110} height={40} rx={10} fill={i === 5 ? JARD : BUTTER} stroke={INK} strokeWidth={6} />
      <text x={385 + i * 120} y={740 - i * 80} textAnchor="middle" fill={INK} style={BB(40)}>{25 + i}</text>
    </g> : null)}
    <Check x={920} y={240} s={1.4} k={pop(f, there, 8)} />
    <Cast who="hero" pose={pose} at={hero} f={f} />
    <Grade id="g10a-g" tint="#FFE2B0" tintO={0.04} vig={0.26} />
  </Shot>
}

// ============================================================ CLOSE (s49) + CTA (s50)
const GEnd: React.FC<PieceProps> = ({ f, c }) => {
  const s49 = c('s49'), build = c('s49:build'), foundation = c('s49:foundation'), opp = c('s49:opportunity'), wealthy = c('s49:wealthy'), life = c('s49:life'), s50 = c('s50'), follow = c('s50:follow')
  // # the building site: the foundation blocks stack up under you; on "wealthy" a house frame rises on top; then you wave
  const hero = P(540, FL - 300, H)
  const pose = act(f, [[s49, 'present', 'smiling'], [foundation, 'pointDown', 'smiling'], [wealthy, 'celebrate', 'smiling'], [s50, 'waveA', 'smiling', 'waveB', 14]])
  const fk = clamp01((f - build) / (foundation - build + 30))
  return <Shot cam={still()}>
    <BuildSite id="ge" t={f} />
    <Foundation x={540} y={FL} k={fk} w={700} />
    {/* house frame rising behind you on "wealthy" */}
    <g opacity={pop(f, wealthy, 10)} transform={`translate(540 ${FL - 210}) scale(1 ${pop(f, wealthy, 16)})`}>
      <path d="M-300 0 V-420 M300 0 V-420 M-300 -420 L0 -640 L300 -420 M-150 0 V-420 M150 0 V-420 M-300 -210 H300" stroke={WOOD} strokeWidth={22} fill="none" strokeLinejoin="round" />
      <path d="M-300 0 V-420 M300 0 V-420 M-300 -420 L0 -640 L300 -420" stroke={INK} strokeWidth={5} fill="none" />
    </g>
    <Cast who="hero" pose={pose} at={{ ...hero, y: FL - 210 * fk - 4 }} f={f} />
    <SavingsJar id="gej" x={150} y={FL - 4} s={0.8} grow={0.9} coins={0.9} />
    <Wallet x={930} y={FL - 30} s={0.8} cash={0.8} />
    <Sparkle x={540} y={700} k={clamp01((f - life) / 18)} r={300} />
    <Glow id="ge-opp" x={540} y={FL - 100} r={420} c="#FFF2C0" o={0.45 * pop(f, opp, 10)} />
    <Label x={540} y={300} text="FOUNDATION" k={pop(f, foundation, 8) * (f < s50 ? 1 : 0)} col={BUTTER} size={64} />
    <Grade id="ge-g" tint="#FFD8A0" tintO={0.06} vig={0.26} />
  </Shot>
}

export const GOALS25B = [
  makePiece('g25-g6', 'Goal 6: NUMBER 6 card with a code badge; in the study you learn a new skill on your laptop; job offers with pay tags fly to you in the cowork; five skill badges (coding, AI, sales, marketing, video) pop around you; at the bank you hold up a glowing gem (your skills)',
    { canvas: 'tall', mood: 'light', Component: G6, beats: [...beat('s24', ['']), ...beat('s25', ['', 'develop', 'skill']), ...beat('s26', ['', 'market', 'pay']), ...beat('s27', ['', 'programming', 'ai', 'sales', 'marketing', 'video']), ...beat('s28', ['', 'valuable', 'assets'])],
      scenes: [S('s24', 'number six', ['light rays', 'NUMBER 6', 'code badge']), S('s25', 'learn a skill', ['study', 'desk', 'laptop code', 'progress bar']), S('s26', 'the market pays', ['cowork', 'job offers', 'pay tags']), S('s27', 'five skills', ['cowork', 'coding', 'AI', 'sales', 'marketing', 'video']), S('s28', 'skills are assets', ['bank', 'spotlight', 'gem'])], sfx: [] }),
  makePiece('g25-g7', 'Goal 7: NUMBER 7 card with a channel tile; in your creator room your channel pays coins into a jar; at the office one coin per hour, then nothing; you hold up the key to what you own; five assets (YouTube, SaaS, website, product, music) pop up; at night you relax with a mug while the channel still pays',
    { canvas: 'tall', mood: 'light', Component: G7, beats: [...beat('s29', ['']), ...beat('s30', ['', 'asset', 'generates']), ...beat('s31', ['', 'work', 'money']), ...beat('s32', ['', 'own']), ...beat('s33', ['', 'youtube', 'saas', 'website', 'product', 'music']), ...beat('s34', ['', 'potential', 'even', 'working'])],
      scenes: [S('s29', 'number seven', ['light rays', 'NUMBER 7', 'channel tile']), S('s30', 'an asset that earns', ['creator room', 'neon sign', 'ring light', 'laptop', 'jar', 'coins']), S('s31', 'hours for money', ['cowork', 'clock', 'desk', 'coins']), S('s32', 'something you own', ['creator room', 'laptop', 'key', 'jar']), S('s33', 'five assets', ['creator room', 'YouTube', 'SaaS', 'website', 'product', 'music']), S('s34', 'earns while you relax', ['night room', 'sofa', 'moon window', 'mug', 'channel', 'jar'])], sfx: [] }),
  makePiece('g25-g8', 'Goal 8: NUMBER 8 card with a gauge; in the kitchen a net-worth gauge climbs to $10,000; on the whiteboard OWN (savings, laptop, car) minus OWE (loan) = $10,000; a flashy watch and sports car in a shop window get a red X; on the building site you plant a flag on the first step',
    { canvas: 'tall', mood: 'light', Component: G8, beats: [...beat('s35', ['']), ...beat('s36', ['', 'first', 'net', 'worth']), ...beat('s37', ['', 'own', 'subtract', 'owe', 'reaching']), ...beat('s38', ['', 'milestone', 'rich']), ...beat('s39', ['', 'proving', 'manage', 'wealth'])],
      scenes: [S('s35', 'number eight', ['light rays', 'NUMBER 8', 'gauge']), S('s36', 'net worth gauge', ['kitchen', 'gauge', 'sparkle']), S('s37', 'own minus owe', ['plan room', 'whiteboard', 'savings', 'laptop', 'car', 'loan', 'result']), S('s38', 'not looking rich', ['shop street', 'shop window', 'sports car', 'watch', 'red X']), S('s39', 'first step', ['building site', 'crane', 'stairs', 'flag'])], sfx: [] }),
  makePiece('g25-g9', 'Goal 9: NUMBER 9 card with a goal envelope; at the bank one coin in ten goes into a separate LIFE GOALS account card; in the kitchen four envelopes (abroad, business, education, home) pop up and fill',
    { canvas: 'tall', mood: 'light', Component: G9, beats: [...beat('s40', ['']), ...beat('s41', ['', 'ten', 'life', 'goals']), ...beat('s42', ['', 'monthly', 'separate', 'account', 'big', 'abroad', 'business', 'education', 'home'])],
      scenes: [S('s40', 'number nine', ['light rays', 'NUMBER 9', 'envelope']), S('s41', 'ten percent for goals', ['bank', 'counter', 'coins', 'goals card']), S('s42:big', 'big future expenses', ['kitchen', 'abroad', 'business', 'education', 'home'])], sfx: [] }),
  makePiece('g25-g10', 'Goal 10: NUMBER 10 card with a target; in the planning room a timeline from 25 to 30 is drawn; next year is circled small, then a thought bubble of your life at 30; four targets get hit; a stepping path climbs from 25 to 30 with a check',
    { canvas: 'tall', mood: 'light', Component: G10, beats: [...beat('s43', ['']), ...beat('s44', ['', 'fiveyear', 'plan']), ...beat('s45', ['', 'next', 'year']), ...beat('s46', ['', 'thirty']), ...beat('s47', ['', 'income', 'investments', 'savings', 'businesses']), ...beat('s48', ['', 'there'])],
      scenes: [S('s43', 'number ten', ['light rays', 'NUMBER 10', 'target']), S('s44', 'five-year plan', ['plan room', 'whiteboard', 'timeline', 'sticky notes']), S('s45', 'next year vs thirty', ['plan room', 'timeline', 'thought bubble', 'home', 'jar']), S('s47', 'four targets', ['plan room', 'targets', 'arrows']), S('s48', 'the plan', ['plan room', 'steps', 'check'])], sfx: [] }),
  makePiece('g25-end', 'Close + CTA: on a sunny building site the foundation blocks stack up under you, a house frame rises behind you on "wealthy"; then you wave',
    { canvas: 'tall', mood: 'light', Component: GEnd, beats: [...beat('s49', ['', 'build', 'foundation', 'opportunity', 'wealthy', 'life']), ...beat('s50', ['', 'follow'])],
      scenes: [S('s49', 'the foundation', ['building site', 'crane', 'city', 'foundation blocks', 'house frame', 'jar', 'wallet'])], sfx: [] }),
]
