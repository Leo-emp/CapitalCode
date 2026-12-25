// ============================================================
// HEADLINE COLOUR SYSTEM (owner 2026-11-16): "don't use the same colour choices again and again;
// make sure the colours suit the cover and elevate the overall appearance."
//
// How it works:
//   1. PALS = a library of tested headline palettes (line 1 colour, accent line colour, ring, outline).
//   2. score(pal, bg) rates how well a palette suits the cover's main background colour:
//        - the accent must NOT share the background's hue (no green words on a green cover)
//        - complementary / split-complementary accents score highest (they pop)
//        - the text must contrast strongly with its ring (readable at phone size)
//   3. LOG = every cover's palette, newest last. pick() skips anything used in the last
//      RECENT covers, so colours rotate instead of repeating.
//   Before a cover is shown: `npx tsx temp/palcheck.ts <bg hex>` lists the best unused palettes.
// ============================================================

export type Pal = { id: string; main: string; accent: string; ring: string; outline: string; note: string }

export const PALS: Pal[] = [
  { id: 'red-yellow',   main: '#FF3B30', accent: '#FFE04A', ring: '#FFFFFF', outline: '#05070C', note: 'loud newspaper shock — navy/blue/dark covers' },
  { id: 'white-gold',   main: '#FFFFFF', accent: '#FFC93C', ring: '#0B1020', outline: '#05070C', note: 'premium money feel — navy, purple, deep red, black' },
  { id: 'white-pink',   main: '#FFFFFF', accent: '#FF5FA2', ring: '#0B1A14', outline: '#05070C', note: 'complement of green/teal covers' },
  { id: 'white-mint',   main: '#FFFFFF', accent: '#3DFFB0', ring: '#0A0F24', outline: '#05070C', note: 'fresh pop on navy, purple, red covers' },
  { id: 'white-cyan',   main: '#FFFFFF', accent: '#3FE0FF', ring: '#160A06', outline: '#05070C', note: 'cool pop on red, orange, brown covers' },
  { id: 'white-orange', main: '#FFFFFF', accent: '#FF8A1F', ring: '#081430', outline: '#05070C', note: 'complement of blue covers' },
  { id: 'cream-red',    main: '#FFF4DC', accent: '#FF3A3A', ring: '#1A0A06', outline: '#05070C', note: 'warm editorial — teal, green, dark covers' },
  { id: 'white-lime',   main: '#FFFFFF', accent: '#C2FF3D', ring: '#140A26', outline: '#05070C', note: 'electric on purple / magenta covers' },
  { id: 'white-lilac',  main: '#FFFFFF', accent: '#C9A6FF', ring: '#0E0A1E', outline: '#05070C', note: 'soft luxe on gold, orange, olive covers' },
  { id: 'ink-yellow',   main: '#111111', accent: '#111111', ring: '#FFE04A', outline: '#05070C', note: 'black words on a yellow ring — red, black, deep blue covers' },
  { id: 'white-redring',main: '#FFFFFF', accent: '#FFFFFF', ring: '#E0242A', outline: '#05070C', note: 'white on a red ring — alarm; blue, grey, dark covers' },
  { id: 'white-coral',  main: '#FFFFFF', accent: '#FF6B5A', ring: '#06302E', outline: '#05070C', note: 'teal / turquoise covers' },
  { id: 'yellow-white', main: '#FFE04A', accent: '#FFFFFF', ring: '#1A0A2A', outline: '#05070C', note: 'purple / violet covers' },
  { id: 'sky-white',    main: '#8FD8FF', accent: '#FFFFFF', ring: '#2A0A06', outline: '#05070C', note: 'deep red / maroon covers' },
]

// # every cover's headline palette, newest LAST (add one line per new cover)
export const LOG: { cover: string; pal: string; bg: string }[] = [
  { cover: 'v2-ix100', pal: 'red-yellow', bg: '#1E3C8A' },
  { cover: 'v2-vl100', pal: 'white-pink', bg: '#14805A' },
  { cover: 'v2-al189', pal: 'white-cyan', bg: '#E8643A' },
  { cover: 'v2-nk46', pal: 'white-lilac', bg: '#E8A93A' },
  { cover: 'v2-wy800', pal: 'white-gold', bg: '#4A2A8A' },
  { cover: 'v2-ts1', pal: 'cream-red', bg: '#0E5A6A' },
  { cover: 'v2-fr1', pal: 'white-mint', bg: '#B0102A' },
  { cover: 'v2-bp1', pal: 'white-orange', bg: '#1A2350' },
  { cover: 'v2-bb1', pal: 'ink-yellow', bg: '#123A9A' },
  { cover: 'v2-ma1', pal: 'white-lime', bg: '#2A2F45' },
  { cover: 'v2-gr1', pal: 'white-cyan', bg: '#C9772E' },
  { cover: 'v2-ik1', pal: 'white-gold', bg: '#0058A3' },
  { cover: 'v2-aw1', pal: 'white-orange', bg: '#1E6AB0' },
  { cover: 'v2-an1', pal: 'white-mint', bg: '#3A1A14' },
  { cover: 'v2-abn1', pal: 'yellow-white', bg: '#FF9E7A' },
  { cover: 'v2-dbx1', pal: 'white-coral', bg: '#24346E' },
  { cover: 'v2-nv1', pal: 'white-redring', bg: '#0A2A10' },
  { cover: 'v2-tl1', pal: 'ink-yellow', bg: '#2A1A4A' },
  { cover: 'v2-fx1', pal: 'white-lime', bg: '#5A1A6A' },
  { cover: 'v2-oa1', pal: 'white-coral', bg: '#0A3A34' },
  { cover: 'v2-ms1', pal: 'white-gold', bg: '#0A3A8A' },
  { cover: 'v2-ai1', pal: 'white-orange', bg: '#3A1A8A' },
  { cover: 'v2-bu1', pal: 'white-mint', bg: '#B8406E' },
  { cover: 'v2-ga20', pal: 'red-yellow', bg: '#16204A' },
  { cover: 'v2-ap1', pal: 'white-lime', bg: '#2A1050' },
  { cover: 'v2-sal1', pal: 'cream-red', bg: '#0E3A2A' },
  { cover: 'v2-p99', pal: 'white-gold', bg: '#0E5A64' },
  { cover: 'v2-g2k', pal: 'white-orange', bg: '#2E4270' },
  { cover: 'v2-mp1', pal: 'white-mint', bg: '#8A1A28' },
  { cover: 'v2-mc1', pal: 'ink-yellow', bg: '#D8202E' },
  { cover: 'v2-pc1', pal: 'yellow-white', bg: '#3A1450' },
  { cover: 'v2-vs1', pal: 'white-gold', bg: '#1E2A90' },
  { cover: 'v2-lt1', pal: 'white-pink', bg: '#127A4A' },
  { cover: 'v2-lg1', pal: 'white-redring', bg: '#262A48' },
  { cover: 'v2-bd1', pal: 'white-coral', bg: '#0E5A7A' },
  { cover: 'v2-gy22', pal: 'white-cyan', bg: '#F07A3A' },
  { cover: 'v2-ft1', pal: 'white-lime', bg: '#5A2A9A' },
  { cover: 'v2-sv1', pal: 'white-orange', bg: '#1A3E80' },
  { cover: 'v2-od0', pal: 'white-mint', bg: '#7A1420' },
  { cover: 'v2-bf64', pal: 'white-lilac', bg: '#7A4A1A' },
  { cover: 'v2-fp1', pal: 'cream-red', bg: '#0E5A6A' },
  { cover: 'v2-hd15', pal: 'yellow-white', bg: '#C8202E' },
  { cover: 'v2-ix38', pal: 'white-gold', bg: '#1E6A9A' },
  { cover: 'v2-r10', pal: 'red-yellow', bg: '#24306A' },
  { cover: 'v2-ac1', pal: 'white-orange', bg: '#3A86D8' },
  { cover: 'v2-az1', pal: 'white-cyan', bg: '#1A2A4A' },
  { cover: 'v2-us35', pal: 'white-mint', bg: '#8A6030' },
  { cover: 'v2-bn1', pal: 'white-lime', bg: '#9A2A8A' },
  { cover: 'v2-cs2', pal: 'white-gold', bg: '#C8202E' },
  { cover: 'v2-fl1', pal: 'white-coral', bg: '#147A7A' },
  { cover: 'v2-nf1', pal: 'yellow-white', bg: '#34485C' },
  { cover: 'v2-gm2', pal: 'white-lime', bg: '#6A2A9A' },
  { cover: 'v2-pb1', pal: 'white-orange', bg: '#24285A' },
  { cover: 'v2-tr1', pal: 'white-pink', bg: '#14583E' },
  { cover: 'v2-bo1', pal: 'white-redring', bg: '#2E5A9A' },
  { cover: 'v2-cn1', pal: 'red-yellow', bg: '#147A3A' },
  { cover: 'v2-cr1', pal: 'white-gold', bg: '#0E6A7A' },
  { cover: 'v2-go1', pal: 'white-cyan', bg: '#22304E' },
  { cover: 'v2-in2', pal: 'white-lilac', bg: '#E0782A' },
  { cover: 'v2-in1', pal: 'white-orange', bg: '#147A6A' },
  { cover: 'v2-is1', pal: 'white-mint', bg: '#2A3E66' },
  { cover: 'v2-mg2', pal: 'sky-white', bg: '#8A2E1A' },
  { cover: 'v2-pe2', pal: 'yellow-white', bg: '#3A3220' },
  { cover: 'v2-rc2', pal: 'white-redring', bg: '#4A5470' },
  { cover: 'v2-ra1', pal: 'white-pink', bg: '#1E7A4A' },
  { cover: 'v2-ss2', pal: 'red-yellow', bg: '#22346E' },
  { cover: 'v2-tx2', pal: 'white-lime', bg: '#5A3A9A' },
  { cover: 'v2-ec2', pal: 'white-cyan', bg: '#F0A84A' },
  { cover: 'v2-fd2', pal: 'white-orange', bg: '#1E4A4A' },
  { cover: 'v2-re2', pal: 'white-gold', bg: '#2E66A8' },
  { cover: 'v2-nd2', pal: 'white-mint', bg: '#6A1420' },
  { cover: 'v2-ff2', pal: 'white-coral', bg: '#3A78C0' },
  { cover: 'v2-si2', pal: 'white-lilac', bg: '#1E7A52' },
  { cover: 'v2-mn2', pal: 'yellow-white', bg: '#0E5A6A' },
  { cover: 'v2-fu2', pal: 'cream-red', bg: '#4A3A8A' },
  { cover: 'v2-cc2', pal: 'white-orange', bg: '#3A78C8' },
  { cover: 'v2-as1', pal: 'white-lime', bg: '#2A1A50' },
  { cover: 'v2-rb2', pal: 'white-gold', bg: '#34344A' },
  { cover: 'v2-fe2', pal: 'white-redring', bg: '#14705A' },
  { cover: 'v2-gc2', pal: 'white-pink', bg: '#00704A' },
  { cover: 'v2-bb2', pal: 'red-yellow', bg: '#3A86D8' },
  { cover: 'v2-ts2', pal: 'white-cyan', bg: '#4A0E18' },
  { cover: 'v2-sp2', pal: 'white-mint', bg: '#1E1E1E' },
  { cover: 'v2-bk2', pal: 'white-lilac', bg: '#5A4420' },
  { cover: 'v2-sm2', pal: 'sky-white', bg: '#D8702A' },
  { cover: 'v2-sb2', pal: 'white-gold', bg: '#B0203E' },
  { cover: 'v2-bs2', pal: 'white-orange', bg: '#7A1A14' },
  { cover: 'v2-hs2', pal: 'white-pink', bg: '#127080' },
  { cover: 'v2-pa2', pal: 'white-lime', bg: '#24409A' },
  { cover: 'v2-ub2', pal: 'red-yellow', bg: '#2A2A2A' },
  { cover: 'v2-st2', pal: 'white-coral', bg: '#0E5A4A' },
  { cover: 'v2-sa2', pal: 'white-cyan', bg: '#1A2A50' },
  { cover: 'v2-id2', pal: 'cream-red', bg: '#2066A0' },
  { cover: 'v2-sn2', pal: 'white-mint', bg: '#6A2A8A' },
  { cover: 'v2-nvj', pal: 'white-lime', bg: '#4A1A66' },
  { cover: 'v2-nvs', pal: 'white-gold', bg: '#0B2A3A' },
  { cover: 'v2-mk1', pal: 'white-orange', bg: '#2B6CB0' },
  { cover: 'v2-aps1', pal: 'white-cyan', bg: '#F59A3A' }, // # 2026-11-23 airport sandwich story Short
  { cover: 'v2-pz1', pal: 'ink-yellow', bg: '#2E4A7A' }, // # 2026-11-23 bitcoin pizza story Short
  { cover: 'v2-an2', pal: 'white-mint', bg: '#5A2E3A' }, // # 2026-11-24 Anthropic two shares story Short
  { cover: 'v2-nb1', pal: 'white-redring', bg: '#123A2E' }, // # 2026-11-24 Nvidia founder back story Short
  { cover: 'v2-ma1', pal: 'red-yellow', bg: '#3A2A5A' }, // # 2026-11-24 Microsoft saved Apple story Short redo
  { cover: 'v2-ft1', pal: 'white-lime', bg: '#5A3A6A' }, // # 2026-11-24 free trials story Short redo
  { cover: 'v2-ct1', pal: 'ink-yellow', bg: '#2E5AA8' }, // # 2026-11-24 California billionaire tax story Short
  { cover: 'v2-ar1', pal: 'white-redring', bg: '#1E1A2E' }, // # 2026-11-24 Austin Russell story Short
  { cover: 'v2-ds1', pal: 'white-coral', bg: '#0E3A22' }, // # 2026-11-25 sold Friday / missed Monday story Short
  { cover: 'v2-mp1', pal: 'red-yellow', bg: '#2A3A6A' }, // # 2026-11-25 credit card minimum story Short
  { cover: 'v2-nvb', pal: 'white-gold', bg: '#8CC8EC' }, // 2026-11-24 NVIDIA almost lost Jensen
  { cover: 'v2-bf1', pal: 'white-mint', bg: '#F7C89A' }, // # 2026-12-02 buffet manager story Short
  { cover: 'v2-lp-pipes', pal: 'white-orange', bg: '#8ED0F0' }, // # 2026-12-02 Loop Short 1 Income vs 5 Incomes
  { cover: 'v2-lp-salary', pal: 'white-lime', bg: '#3A2A5A' }, // # 2026-12-02 Loop Short How Your Salary Works
  { cover: 'v2-lp-infl', pal: 'cream-red', bg: '#1E6A6A' }, // # 2026-12-02 Loop Short How Inflation Works
  { cover: 'v2-lp-payday', pal: 'white-cyan', bg: '#F6C8A0' }, // # 2026-12-02 Loop Short Payday to Broke
  { cover: 'v2-lp-life', pal: 'sky-white', bg: '#5A1E2A' }, // # 2026-12-02 Loop Short Your Whole Working Life
  { cover: 'v2-lp-same', pal: 'white-lilac', bg: '#C8A040' }, // # 2026-12-02 Loop Short Same Salary Different Future
  { cover: 'v2-lp-night', pal: 'yellow-white', bg: '#2A1E4A' }, // # 2026-12-02 Loop Short While They Slept
  { cover: 'v2-ik2', pal: 'white-orange', bg: '#9CC4A4' }, // # 2026-12-04 IKEA build-it-yourself story Short
  { cover: 'v2-ub3', pal: 'white-lime', bg: '#4A2E6A' }, // # 2026-12-04 Uber rain story Short
  { cover: 'v2-cs1', pal: 'white-mint', bg: '#2A1424' }, // # 2026-12-05 casino chips story Short
  { cover: 'v2-ht1', pal: 'red-yellow', bg: '#3A2A5A' },
  { cover: 'v2-pl1', pal: 'cream-red', bg: '#8EC8F0' }, // # 2026-12-05 plane story Short
  { cover: 'v2-st1', pal: 'white-cyan', bg: '#F2E2C8' }, // # steak
  { cover: 'v2-ly1', pal: 'white-pink', bg: '#CDEFD8' }, // # loyalty
  { cover: 'v2-dr1', pal: 'white-gold', bg: '#4A1E4A' }, // # casino drinks
  { cover: 'v2-pd-free', pal: 'white-lime', bg: '#DFF3E6' }, // # 2026-12-05 Payday → Break Free
  { cover: 'v2-loop-goal', pal: 'red-yellow', bg: '#3A2A6A' },
  { cover: 'v2-loop-degree', pal: 'white-mint', bg: '#7A2A3E' },
  { cover: 'v2-loop-effort', pal: 'cream-red', bg: '#1E6A3A' },
  { cover: 'v2-loop-hours', pal: 'white-orange', bg: '#2A2A6A' },
  { cover: 'v2-tp1', pal: 'white-cyan', bg: '#FFC21E' }, // # 2026-12-06 tip screen 60-90s Short
  { cover: 'v2-hp1', pal: 'white-lilac', bg: '#FFDDB0' }, // # 2026-12-06 Never Broke Before Payday (Hero Explains)
  { cover: 'v2-btc7', pal: 'red-yellow', bg: '#1E2440' }, // # 2026-12-07 Why Is Bitcoin Crashing Right Now? (Hero Explains)
  { cover: 'v2-goals7', pal: 'yellow-white', bg: '#2A4E9A' }, // # 2026-12-07 10 Financial Goals Before 25 (Hero Explains)
  { cover: 'v2-inv8', pal: 'white-gold', bg: '#1E7A5A' }, // # 2026-12-08 How to Invest Your First $1,000 (Hero Explains)
  { cover: 'v2-sig9', pal: 'white-orange', bg: '#3E7BD9' }, // # 2026-12-09 5 Signs You're Doing Well
  { cover: 'v2-sig10', pal: 'white-gold', bg: '#E8553A' }, // # 2026-12-10 5 Signs Financially MIX
  { cover: 'v2-sl11', pal: 'white-orange', bg: '#2B7FD6' }, // # 2026-12-11 Sam vs Leo truck MIX
  { cover: 'v2-buf9', pal: 'red-yellow', bg: '#2E2A6E' }, // # 2026-12-09 Buffett share > house
  { cover: 'v2-trk9', pal: 'white-cyan', bg: '#C8323C' }, // # 2026-12-09 $40K salary $90K truck
  { cover: 'v2-hrs9', pal: 'white-pink', bg: '#0F8A7E' }, // # 2026-12-09 real hourly pay
  { cover: 'bl8', pal: 'white-mint', bg: '#FFB88A' },
  { cover: 'v2-sig11', pal: 'white-coral', bg: '#5FB8EE' }, // # 2026-12-10 5 Signs staircase MIX
  { cover: 'v2-bbd1', pal: 'white-gold', bg: '#8FD0F5' }, // # 2026-12-11 buy borrow die
  { cover: 'v2-pk1', pal: 'white-lilac', bg: '#FFD45E' }, // # 2026-12-12 parking lot cheat code (warm, after 4 blue)
  { cover: 'v2-jk1', pal: 'white-orange', bg: '#A8E6B8' }, // # 2026-12-12 same jacket (mint)
  { cover: 'v2-at1', pal: 'white-cyan', bg: '#FF7A59' }, // # 2026-12-14 ATM cheat code (coral)
  { cover: 'v2-mr1', pal: 'white-orange', bg: '#4FC3D9' }, // # 2026-12-14 chasing money v2 2026-12-15 (morning street, teal sky)
  { cover: 'v2-rs1', pal: 'white-mint', bg: '#F7A8C8' }, // # 2026-12-14 raise (pink)
  { cover: 'v2-loop15-start', pal: 'white-pink', bg: '#2E7E60' }, // # 2026-12-15 loop: same $300, different start (green)
  { cover: 'v2-loop15-tenk', pal: 'white-lilac', bg: '#C86A2A' }, // # 2026-12-15 loop: same $10,000 (orange)
  { cover: 'v2-loop15-asset', pal: 'white-gold', bg: '#2C6AA4' }, // # 2026-12-15 loop: asset vs liability (blue)
  { cover: 'v2-bk1', pal: 'white-cyan', bg: '#5E1F3C' }, // # 2026-12-16 how banks make money (plum lobby)
  { cover: 'v2-ae1', pal: 'white-lime', bg: '#22134F' }, // # 2026-12-17 why AI uses so much electricity (violet server hall)
  { cover: 'v2-qs1', pal: 'white-orange', bg: '#0F4C4A' }, // # 2026-12-17 savings quietly shrinking (teal vault, thief)
  { cover: 'v2-cd1', pal: 'white-redring', bg: '#1C1F52' }, // # 2026-12-17 pay off credit card debt fast (debt-fight arena)
  { cover: 'v2-cs8', pal: 'white-mint', bg: '#F6E3C8' }, // # 2026-12-19 800 credit score (sunlit stair atrium)
  { cover: 'v2-br1', pal: 'white-gold', bg: '#8FD0F5' }, // # 2026-12-17 one house into five (sunny street, 5 numbered houses)
  { cover: 'v2-ent1', pal: 'white-gold', bg: '#4A4596' }, // # 2026-12-19 how to become an entrepreneur (dawn hill, 8 stones)
  { cover: 'v2-rr1', pal: 'white-lime', bg: '#5A4A8E' }, // # 2026-12-21 why the rich keep getting richer (dusk mansion hill)
  { cover: 'v2-mc1', pal: 'white-pink', bg: '#DFF1EA' }, // # 2026-12-21 who actually creates money (bank desk, new loan)
  { cover: 'v2-hb1', pal: 'white-lilac', bg: '#5A2F1F' }, // # 2026-12-23 10 habits cover redone (owner: no angry face, new text)
  { cover: 'v2-pi1', pal: 'white-orange', bg: '#2A2A6E' }, // # 2026-12-21 passive income (7 sources pour into MY INCOME jar)
  { cover: 'v2-fp1', pal: 'white-gold', bg: '#4D8DE8' }, // # 2026-12-21 financial plan (7-step staircase to the house)
  { cover: 'v2-nine1', pal: 'white-lime', bg: '#5A4A8A' }, // # 2026-12-24 is the 9-to-5 keeping you poor (dusk clock tower)
  { cover: 'v2-poor1', pal: 'white-mint', bg: '#A9DDF0' }, // # 2026-12-24 why being poor is expensive (ink market, $$$ tags)
  { cover: 'v2-bins1', pal: 'white-cyan', bg: '#FFC98A' }, // # 2026-12-25 stinky bin cheat code (golden street, cash bin)
  { cover: 'v2-sauna1', pal: 'white-orange', bg: '#6E5A8E' }, // # 2026-12-25 sauna on wheels cheat code (snowy dusk street, glowing box)
  { cover: 'v2-ret1', pal: 'white-lilac', bg: '#FFC870' }, // # 2026-12-26 how much money to retire (golden honey farm, hammock)
  { cover: 'v2-btcg1', pal: 'white-lime', bg: '#8A5FA8' }, // # 2026-12-26 bitcoin to global asset (dusk street, giant coin, junk box)
]
export const RECENT = 4 // # a palette can't come back until 4 other covers have used something else

// ------------------------------------------------------------ colour maths
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
export const hue = (h: string) => {
  const [r, g, b] = rgb(h), mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn
  if (d < 0.08) return -1 // # grey / black / white: no hue
  const x = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4
  return (x * 60 + 360) % 360
}
const lum = (h: string) => { const c = rgb(h).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2] }
export const contrast = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05) }
const hueGap = (a: number, b: number) => { const d = Math.abs(a - b) % 360; return d > 180 ? 360 - d : d }

// # how well a palette suits a background (0–100) + why
export const score = (p: Pal, bg: string) => {
  const why: string[] = []
  let s = 50
  const hb = hue(bg)
  // # the colour that carries the eye: accent, or the ring when the words are ink/white
  const key = p.accent === p.main ? p.ring : p.accent
  const hk = hue(key)
  if (hb >= 0 && hk >= 0) {
    const g = hueGap(hb, hk)
    if (g < 40) { s -= 45; why.push('accent same hue as background') }
    else if (g >= 140) { s += 30; why.push('complementary pop') }
    else if (g >= 90) { s += 18; why.push('split-complementary') }
    else { s += 5; why.push('neighbour hue') }
  }
  // # letters get a thin outline then the ring, so the text reads if it contrasts with either one
  const c1 = Math.max(contrast(p.main, p.ring), contrast(p.main, p.outline)), c2 = Math.max(contrast(p.accent, p.ring), contrast(p.accent, p.outline))
  if (Math.min(c1, c2) < 4.5) { s -= 30; why.push('weak text/ring contrast') } else why.push(`contrast ${Math.min(c1, c2).toFixed(1)}`)
  // # the ring must separate from the background too (dark ring on dark bg is fine: the outline + shadow carry it)
  if (contrast(p.ring, bg) > 3) { s += 8; why.push('ring stands off background') }
  return { s: Math.max(0, Math.min(100, s)), why }
}

// # best palettes for a background, skipping the RECENT ones in LOG
// # owner 2026-12-21: NEVER red headline text (red words, red accent line, red ring). Coral is too close to red.
export const BANNED = new Set(['red-yellow', 'cream-red', 'white-redring', 'white-coral'])
export const allowed = (id: string) => !BANNED.has(id) && !id.startsWith('ink-')
export const pick = (bg: string, n = 3) => {
  const recent = new Set(LOG.slice(-RECENT).map((l) => l.pal))
  // # owner 2026-12-07: headline text must never be dark (ink-* = black letters), always bright and eye-catching
  return PALS.filter((p) => !recent.has(p.id) && allowed(p.id)).map((p) => ({ p, ...score(p, bg) })).sort((a, b) => b.s - a.s).slice(0, n)
}
export const pal = (id: string) => { const p = PALS.find((x) => x.id === id); if (!p) throw new Error('no palette ' + id); return p }
// # Head calls pal(); old covers keep rendering, but new ones are checked with allowed() in palcheck
