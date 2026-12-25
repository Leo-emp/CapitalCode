# Hero Explains Shorts (third Short type, since 2026-12-06)

A how-to Short told straight to the viewer ("you"): a promise, numbered steps, one most-important rule, a payoff.
Our usual hero (navy skin, glasses, blue jacket) acts out every line as "you" in full, rich, illustrated sets.
Source refs: the owner's 6 penguin-mascot how-to Shorts, saved in `research/references/mascot_explainer/`:
the videos `m1_six_multipliers.mp4` … `m6_retire_by_60.mp4`, their transcripts (`m1…m6 .txt`) and `NOTES.md`
(script formula + visual devices). Read NOTES.md and the transcripts in full before writing; watch frames of a
ref (ffmpeg) when a topic needs one of their devices (a growing table, title cards, colour-coded props).
We never copy their mascot, figures or wording. Our own look = the finished payday video below.

**Owner-approved example:** job `temp/jobs/20261206-1750_never-broke-before-payday`, art `art/diorama/heropay/`,
package `output/shorts/Never Broke Before Payday_2026-12-06_21-52`. It is ONE example, not a template:
the owner said "every topic is different" and "dont make everything as a rule for every video".

## Flow

1. `cc new "<topic>" --hero` → a Short job with `format: "hero-explains"` and a 120–300 word range.
2. **Topic:** a practical how-to/system/number a normal viewer can act on (budgeting, saving, debt, first
   investing steps, a "how much do I need" table). Click-worthy, one clear promise.
3. **Facts:** every number and product claim sourced in facts.json (our own maths, never the refs' figures).
4. **Script, then STOP:** write it, self-review it against the checklist below, run `cc gate-script`, and show
   the owner the full script. **Never voice or draw before the owner explicitly approves the script.**
5. After approval: voice (Azure Andrew HD 48 kHz; one take, CTA in the same chapter and pace as the narration, never a separate recording).
6. **Hook scene first:** draw it, check stills every 0.5 s yourself, show the owner, wait for an OK on the look.
7. Then draw the rest, self-check stills at each phrase (overlaps, faces covered, labels on props, feet above
   the caption band), `cc gate-plan`, `cc gate-stills`, `cc render`, `cc gate-video`, open the video for the owner.
8. Owner says OK → `metadata.json` (3 titles, description with sources, tags, `thumbnails: [{ cover: "v2-<id>-yt" }]`),
   record `steps.critic.ownerApproved` with their words (no Critic for CapitalCode), `cc package`, then the drawn
   cover (`art/covers/v2/<topic><date>.tsx`, `pair3`, `Part` boxes so the cover gate sees props;
   `npx tsx scripts/cover-v2render.ts <id>-yt <id>-fb <id>-tt` and `python scripts/cover-placev2.py short <id> "<title>"`).

## Script checklist (what always holds)

- Hook library (owner 2026-12-07): `research/references/hooks/HOOKS.md` (56 templates + 5 rules). Optional
  inspiration, NOT a required starting point (owner: "not every topic has to start from those hooks"). Many
  topics are best with their own plain hook (e.g. the refs' "Here's how much you need to…"). Whatever hook is
  used: specific, literally true, and the video delivers it.
- The hook is chosen per topic. "If you don't want to <pain> again, do these exact steps." suits fix-a-problem
  topics only; others use the refs' types ("Here's exactly how to…", "Here's how much you need to…").
- Goals/milestones lists (ref m7): every item takes real work and has a measurable target (an amount, a %, a score,
  every month/year). Opening an account or knowing a fact is not a goal. One short line per item.
- Every line serves the hook's promise. No story setup before the steps, unless the topic truly needs one.
- Steps are real actions people can do, with real product names ("Open a high-yield savings account"),
  never made-up labels ("a bills account").
- Each step's mechanism is literally true and works for ANY viewer's numbers: test a high-bills case and a
  low-income case. No fixed percentages that break.
- Nothing implies suffering or starving yourself. Plain spoken words. Every number written as words.
- End: "Here's the most important part." + the rule in one line + a payoff that answers the hook,
  then ONE "Follow for more …" line fitted to the topic (rule r159) as the last sentence of the same chapter (short reels: no CTA, end on the comment question).
- Self-review the whole script before showing it. The owner should not have to catch logic errors.

## Visual rules for this format

- Rich, dense, polished sets for every section (never the refs' flat empty background). A new shot per phrase;
  each line acted out literally. Recurring colour-coded props help (payday: blue lockbox, green jar, yellow wallet).
- Short title cards ("STEP ONE") with that step's prop are fine between steps.
- **The hero appears only where it naturally fits the line** (owner 2026-12-08: "Hero doesnt need to be there for
  every scene. only when it naturally fits."). Lines about money, an app, a bill or a number can be the object
  alone. The format still lifts the presenter cap for the shots where he does fit.
- Feet and key art stay above the caption band (y 1450+); text inside the safe zone.
- **Hard cuts between scenes, no zig-zag wipe and no whoosh** (owner: "i dont want the transitions").
  The `hero-explains` format makes this the default.
- Audio: the normal Shorts standard (≈ −13.8 LUFS, no compressor). Don't change it without the owner.
- The owner does not like our older explainer Shorts. Don't borrow explainer traits without asking.

## Surprise and feeling (owner 2026-12-08, binding)

Owner-pasted critique of the payday / 10-goals / Bitcoin Shorts: the visuals are **too predictable**
(hero stands, explains, text appears, next scene, repeat) and they **explain but don't create curiosity**.
Viewers must *feel* the money problem and wonder "wait, what happens next?".

**Literal first (owner 2026-12-08: "shots must represent the lines as usual").** Every shot still acts out
exactly what its line says. Surprise is in HOW the line is shown, never a shot that ignores or replaces the
line. If a surprise idea doesn't match the words, drop the surprise, not the line.

- **Show the problem happening to the money itself**, not the hero standing beside a prop: a balance ticking
  $2,000 → $3, bills chasing the hero round the room, a wallet physically shrinking, a payday calendar
  counting down while cash vanishes, the hero opening the bank app and recoiling.
- **One unexpected visual turn every ~5–8 s**: something transforms, breaks, chases, falls, flies or grows.
  The next shot must not be guessable from the last one.
- **Vary what the hero does.** No more than 2 shots in a row of the hero standing and presenting. Mix in
  running, hiding, grabbing, falling, being chased, close-ups of a hand or a phone screen, and shots with
  no hero at all (just the money, the app or the bill).
- **Vary the camera**: wide room → tight phone screen → over-the-shoulder → top-down desk. Not the same
  framing for every step.
- **Text comes last.** A label only names what the picture already shows. Never a text card as the main event.
- **Stills self-check**: before showing stills, look at 3 in a row and ask "could I have guessed this
  frame?" If yes, redraw it.

## Rich every shot + emotional connection (owner 2026-12-08, binding)

Owner: "every scenes, every shots must be detail dense, beautiful, rich and polished, and also, we need to aim
for emotional connections with viewers".

- **Every shot is rich, including object-only shots** (a phone, a bill, a wallet): a real setting behind it
  (desk, kitchen counter, bed sheet, café table) with layered props, light, shadow and texture. Never an object
  floating on a flat colour.
- **Emotional connection**: each video picks the feeling the viewer already knows (the dread of checking the
  balance, the embarrassment of a declined card, the relief of a full savings jar, the pride of a goal ticked)
  and shows that moment honestly, from their point of view. Small real-life details make it theirs: a cold
  coffee, a late-night phone glow, a cracked phone case, a sticky note on the fridge.
- **Arc of feeling**: tension (the problem hurts) → turn (the fix) → relief or pride (how it feels after).
  The last shots should feel warm, not just finish the list.
- Faces, when the hero is in the shot, carry the feeling (worried, relieved, proud). Pick the expression
  from the line, never a default smile.

## Entertaining to keep watching (owner 2026-12-08, binding)

Owner: "like they must feel entertaining to keep watching". Useful is not enough; the video has to be fun to watch.

- **Playful exaggeration**: cartoon physics and humour on top of the literal line (bills with grumpy faces,
  a wallet that sighs, coins that run away, the hero's tiny victory dance). Funny, never silly enough to hide the line.
- **Something moves every moment**: no frame just sits there; even a still beat has a blinking light, swinging
  tag, steam, a pet, a ticking clock.
- **Open a small question early, answer it later** (e.g. a locked box shown in the hook, opened at the end),
  so people stay to see it pay off.
- **Small rewards along the way**: a satisfying moment each step (a stamp slams, a jar fills, a chain snaps).
- **Self-check on stills**: "would a stranger smile or lean in at this frame?" If not, add the joke, the
  movement or the payoff.
