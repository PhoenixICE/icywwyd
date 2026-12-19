# WWYD deck terminology changes

Every text field changed by the terminology pass and review, grouped by WWYD (display number). Old text first, then new.
Total: 2440 changed fields.


## Glossary (deck.json)

14 changes

**`.glossary_slides[0].columns[0].items[0][1]`**

- Old: Cutting a tile already held in your hand (bright ivory + cyan bar). Signals hand movement.
- New: Cutting a tile already held in hand (bright ivory + cyan bar). Signals hand movement.

**`.glossary_slides[0].columns[0].items[1][1]`**

- Old: Cutting the tile you just drew (dim slate wash). Signals an unchanged hand.
- New: Cutting the tile just drawn (dim slate wash). Signals an unchanged hand.

**`.glossary_slides[0].columns[0].items[6][0]`**

- Old: Chiitoitsu / Core Yaku
- New: Chiitoi / Core Yaku

**`.glossary_slides[0].columns[0].items[6][1]`**

- Old: Seven Pairs (Chiitoitsu, always tanki). Core yaku: Tanyao (simples), Pinfu, Yakuhai, Ittsu (1–9).
- New: Seven Pairs (Chiitoi, always tanki). Core yaku: Tanyao (simples), Pinfu, Yakuhai, Ittsu (1–9).

**`.glossary_slides[0].columns[1].items[2][1]`**

- Old: Central 4/5/6 with both suji ends genbutsu (e.g., 6s with 3s & 9s safe), killing all ryanmen.
- New: Central 4/5/6 with both suji ends genbutsu (e.g., 6s with 3s & 9s safe), blocking all ryanmen.

**`.glossary_slides[0].columns[1].items[4][1]`**

- Old: Declaration-tile suji trap: suji from a tedashi 4/5/6 Riichi tile (spikes 2/8 & 3/7 kanchan 5×).
- New: Declaration-tile suji trap: suji from a tedashi 4/5/6 Riichi tile (raises 2/8 & 3/7 kanchan 5×).

**`.glossary_slides[1].columns[0].items[4][1]`**

- Old: Single-tile pair wait (needed for Chiitoitsu or 4 completed melds, 3 outs max).
- New: Single-tile pair wait (needed for Chiitoi or 4 completed melds, 3 outs max).

**`.glossary_slides[1].columns[1].items[1][0]`**

- Old: Sensei / Oikake Riichi
- New: Sensei / Chase Riichi

**`.glossary_slides[1].columns[1].items[3][0]`**

- Old: Keishiki tenpai
- New: Keiten (形式聴牌)

**`.glossary_slides[1].columns[1].items[3][1]`**

- Old: Formal tenpai (no yaku): cannot ron, but still collects draw payments (noten bappu).
- New: Formal tenpai (no yaku): cannot Ron, but still collects draw payments (noten bappu).

**`.glossary_slides[1].columns[1].items[6][1]`**

- Old: Repeat counters (+300 pts per honba on ron) and unclaimed 1,000-pt Riichi sticks (Kyotaku).
- New: Repeat counters (+300 pts per honba on Ron) and unclaimed 1,000-pt Riichi sticks (Kyotaku).

**`.glossary_slides[2].columns[0].items[3][1]`**

- Old: Staying silently tenpai (dama) temporarily, then declaring a tsumogiri Riichi later without changing the wait.
- New: Staying silently tenpai (Dama) temporarily, then declaring a tsumogiri Riichi later without changing the wait.

**`.glossary_slides[2].columns[1].items[1][1]`**

- Old: Wait where only one of the two winning tiles actually gives you a yaku.
- New: Wait where only one of the two winning tiles actually gives a yaku.

**`.glossary_slides[2].columns[1].items[3][1]`**

- Old: Winning by ron on the very last discard of the hand (+1 han), giving even yaku-less open hands a sudden win.
- New: Winning by Ron on the very last discard of the hand (+1 han), giving even yaku-less open hands a sudden win.

## WWYD 01 (q84_sole_riichi_ankan_ev)

29 changes

**`.meta.title`**

- Old: Sole-Riichi Ankan Prints +3,501 pts (Kan-Dora + Extra Ura)
- New: Sole-Riichi Ankan Adds +3,501 pts (Kan-Dora + Extra Ura)

**`.meta.difficulty_reason`**

- Old: Straightforward sole-Riichi isolated Ankan (+3,501 pts EV, #1 kan in Mahjong) with only two legal actions.
- New: Straightforward sole-Riichi isolated Ankan (+3,501 pts EV, highest-EV Kan) with only two legal actions.

**`.question.brief[0]`**

- Old: East 3, Turn 7 (43 live tiles left). Player (West, 4th, 21,800) is the SOLE RIICHI on the table (Turn 5), holding a full 8-live-out 2p–5p ryanmen (Sanshoku + Aka 5 potential).
- New: East 3, Turn 7 (43 live tiles left). Player (West, 4th, 21,800) is the sole Riichi on the table (Turn 5), holding a full 8-live-out 2p–5p ryanmen (Sanshoku + aka 5 potential).

**`.question.brief[1]`**

- Old: Player just drew the 4th South wind (S): completing a completely isolated Ankan that does not change Player's 2p–5p wait.
- New: Player just drew the 4th South wind: completing an isolated Ankan that does not change Player's 2p–5p wait.

**`.question.brief[2]`**

- Old: In Riichi, only two plays are legal: declare Ankan S (flipping kan-dora + extra ura-dora + +32 fu) or tsumogiri S. What is the play?
- New: In Riichi, only two plays are legal: declare Ankan South (flipping Kan-dora + extra ura-dora + +32 fu) or discard South tsumogiri. What is the play?

**`.question.guided_focus.tag`**

- Old: SOLE RIICHI · 8-OUT RYANMEN · 4TH S
- New: SOLE RIICHI · 8-OUT RYANMEN · 4TH SOUTH

**`.question.guided_hint`**

- Old: Nobody else is in Riichi: only Riichi players score ura-dora, so who captures the extra ura-dora on top of +32 concealed-honor-kan fu?
- New: Nobody else is in Riichi: only Riichi players score ura-dora, so who captures the extra ura-dora on top of +32 concealed-honor-Kan fu?

**`.question.options[0].title`**

- Old: Declare Ankan S
- New: Declare Ankan South

**`.question.options[0].subtitle`**

- Old: Flips kan-dora + extra ura-dora + rinshan draw + +32 fu
- New: Flips Kan-dora + extra ura-dora + rinshan draw + +32 fu

**`.question.options[1].title`**

- Old: Skip Ankan (tsumogiri S)
- New: Skip Ankan (South tsumogiri)

**`.question.options[1].subtitle`**

- Old: Avoids flipping a kan-dora for defending opponents
- New: Avoids flipping a Kan-dora for defending opponents

**`.reveal.verdict_headline`**

- Old: A: Declare Ankan S
- New: A: Declare Ankan South

**`.reveal.verdict_sub`**

- Old: Sole-Riichi Ankan is the #1 highest-EV kan in Mahjong (+3,501.3 pts, 39.79% win rate)!
- New: Sole-Riichi Ankan is the highest-EV Kan (+3,501.3 pts, 39.79% win rate).

**`.reveal.trap_label`**

- Old: B (Tsumogiri S): passes up an immediate rinshan draw, +32 fu, AND extra ura-dora (only Riichi players score ura-dora)!
- New: B (South tsumogiri): gives up an immediate rinshan draw, +32 fu, and extra ura-dora (only Riichi players score ura-dora)

**`.reveal.spotlights[0].body`**

- Old: When YOU are the only Riichi player, defenders are folding and only YOU can score the extra ura-dora (plus an instant replacement draw and +32 fu for a concealed honor Ankan)!
- New: When Player is the only Riichi player, defenders are folding and only Player can score the extra ura-dora (plus an instant replacement draw and +32 fu for a concealed honor Ankan).

**`.reveal.spotlights[1].body`**

- Old: With all 8 copies of 2p–5p still live and 43 draws remaining, Player is a massive favorite to win the hand: maximizing the upside of an extra dora + ura (only Riichi players score ura-dora).
- New: With all 8 copies of 2p–5p still live and 43 draws remaining, Player is a strong favorite to win the hand: maximizing the upside of an extra dora + ura (only Riichi players score ura-dora).

**`.reveal.spotlights[2].title`**

- Old: Extra Ura-Dora Literally Hits 3p for 12,000 Haneman!
- New: Extra Ura-Dora Hits 3p for 12,000 Haneman

**`.reveal.spotlights[2].body`**

- Old: In the actual game, Player declared Ankan S, flipped extra ura-dora indicator 2p (dora 3p hitting Player's own 3p!), and Tsumo'd 5p for a 12,000 Haneman (+15,000 total)!
- New: In the actual game, Player declared Ankan South, flipped extra ura-dora indicator 2p (dora 3p matching Player's own 3p), and won by Tsumo on 5p for a 12,000 Haneman (+15,000 total).

**`.reveal.outcome_text`**

- Old: Player declared Ankan S, drew cleanly, and Tsumo'd 5p for a massive 6-han 60-fu 12,000 HANEMAN (Riichi + Tsumo + Sanshoku + Aka 5 + Extra Ura 3p = +15,000 pts, vaulting from 4th to 1st)!
- New: Player declared Ankan South and won by Tsumo on 5p for a 6-han 60-fu 12,000 Haneman (Riichi + Tsumo + Sanshoku + aka 5 + Extra Ura 3p = +15,000 pts, moving from 4th to 1st).

**`.chart.kpis[0].delta`**

- Old: 39.79% win!
- New: 39.79% win

**`.chart.kpis[2].sub`**

- Old: n = 7,509 · −3,749 pt swing vs Self-In-Riichi!
- New: n = 7,509 · −3,749 pt swing vs Self-In-Riichi

**`.chart.svg.legend[0].label`**

- Old: Self in Riichi (Take the Ankan!)
- New: Self in Riichi (Take the Ankan)

**`.chart.svg.groups[0].rows[0].tag`**

- Old: +3,501 pts!
- New: +3,501 pts

**`.chart.svg.groups[0].rows[3].tag`**

- Old: −248 pts!
- New: −248 pts

**`.chart.svg.footnote`**

- Old: When you are the sole Riichi with a strong wait, kan-dora + extra ura-dora (only Riichi players score ura-dora) + extra fu + rinshan draw heavily favor Ankan.
- New: When you are the sole Riichi with a strong wait, Kan-dora + extra ura-dora (only Riichi players score ura-dora) + extra fu + rinshan draw heavily favor Ankan.

**`.chart.controls`**

- Old: 99,000 balanced games (1,051,891 rounds across Houou, Throne & Jade) grouped by kan type and active Riichi status.
- New: 99,000 balanced games (1,051,891 rounds across Houou, Throne & Jade) grouped by Kan type and active Riichi status.

**`.chart.table_rule`**

- Old: When YOU are the sole Riichi player with a strong wait and ample draws left, declare legal Ankan: kan-dora + extra ura-dora (only Riichi players score ura-dora) and extra fu drive +3,501 pts average EV.
- New: When you are the sole Riichi player with a strong wait and ample draws left, declare legal Ankan: Kan-dora + extra ura-dora (only Riichi players score ura-dora) and extra fu drive +3,501 pts average EV.

**`.chart.caveat`**

- Old: Skip sole-Riichi Ankan if you already have a huge safe All-Last 1st-place lead (don't create variance) or a 0–1 out dead wait late against dangerous open pushers.
- New: Skip sole-Riichi Ankan if you already have a large safe All-Last 1st-place lead (don't create variance) or a 0–1 out dead wait late against dangerous open pushers.

**`.cheatsheet.rule`**

- Old: Sole Riichi with a good wait: declare legal Ankan for kan-dora + extra ura-dora (+3,501 pts avg EV).
- New: Sole Riichi with a good wait: declare legal Ankan for Kan-dora + extra ura-dora (+3,501 pts avg EV).

## WWYD 02 (q78_cheap_genbutsu_call_tenpai)

13 changes

**`.question.brief[1]`**

- Old: Kamicha just discarded 4s. Calling Chi 4s (with 56s) and cutting 2m enters 1,000-pt open Ittsu tenpai waiting ONLY on 7s kanchan (2 live outs left: two 7s already in Toimen's pond).
- New: Kamicha just discarded 4s. Calling Chi 4s (with 56s) and cutting 2m enters 1,000-pt open Ittsu tenpai waiting only on 7s kanchan (2 live outs left: two 7s already in Toimen's pond).

**`.question.brief[2]`**

- Old: Notice 2m was discarded by Toimen AFTER Shimocha's Riichi (100% genbutsu!). Should you call Chi 4s or Pass?
- New: Notice 2m was discarded by Toimen after Shimocha's Riichi (100% genbutsu). Should you call Chi 4s or Pass?

**`.reveal.verdict_sub`**

- Old: Calling into genbutsu tenpai prints +553 to +1,063 pts EV even at ≤2,000 pts and 1–2 outs!
- New: Calling into genbutsu tenpai gains +553 to +1,063 pts EV even at ≤2,000 pts and 1–2 outs.

**`.reveal.trap_label`**

- Old: B (Pass): throws away +17 to +19 pp win rate and free noten bappu at almost zero extra risk!
- New: B (Pass): gives up +17 to +19 pp win rate and free noten bappu at almost zero extra risk.

**`.reveal.spotlights[0].body`**

- Old: Calling Chi 4s immediately completes open Ittsu (123s + 456s + 789s wait) without shortening your safety.
- New: Calling Chi 4s immediately completes open Ittsu (123s + 456s + 789s wait) without giving up Player's safety.

**`.reveal.spotlights[1].body`**

- Old: Because Toimen discarded 2m after Shimocha declared Riichi, your tenpai discard has 0.00% immediate deal-in risk, and you can still bail later if you draw a dangerous tile.
- New: Because Toimen discarded 2m after Shimocha declared Riichi, Player's tenpai discard has 0.00% immediate deal-in risk, and Player can still fold later on a dangerous draw.

**`.reveal.spotlights[2].title`**

- Old: Massively Positive Even With 1–2 Outs
- New: Positive EV Even With 1–2 Outs

**`.reveal.spotlights[2].body`**

- Old: On ≤2,000-pt open hands with only 1–2 live outs, calling with a genbutsu discard beats passing by +694 pts (Houou), +1,063 pts (Throne), and +553 pts (Jade)!
- New: On ≤2,000-pt open hands with only 1–2 live outs, calling with a genbutsu discard beats passing by +694 pts (Houou), +1,063 pts (Throne), and +553 pts (Jade).

**`.reveal.hidden_hands[0].value_badge`**

- Old: Dealer Riichi hand: ends up dealing 7s into Player!
- New: Dealer Riichi hand: ends up dealing 7s into Player

**`.reveal.outcome_text`**

- Old: Player called Chi 4s, cut 100% genbutsu 2m, and won by Ron on 7s directly off Shimocha Dealer's Riichi (+1,000 hand + 1,000 Riichi stick = +2,000, stopping Dealer's renchan)!
- New: Player called Chi 4s, cut 100% genbutsu 2m, and won by Ron on 7s directly off Shimocha Dealer's Riichi (+1,000 hand + 1,000 Riichi stick = +2,000, stopping Dealer's renchan).

**`.chart.slide_title`**

- Old: Even Cheap (≤2,000-Pt) 1–2 Out Open Calls With a Genbutsu Cut Print +553 to +1,063 pts EV
- New: Even Cheap (≤2,000-Pt) 1–2 Out Open Calls With a Genbutsu Cut Gain +553 to +1,063 pts EV

**`.chart.controls`**

- Old: Already-open 1-shanten facing 1 paid Riichi, first legal chi/pon into non-furiten tenpai with a genbutsu discard, matched on round, placement, melds, turn, dora, value, and wait.
- New: Already-open 1-shanten facing 1 paid Riichi, first legal Chi/Pon into non-furiten tenpai with a genbutsu discard, matched on round, placement, melds, turn, dora, value, and wait.

**`.chart.caveat`**

- Old: Only skip if passing preserves a massive hand upgrade (e.g., Mangan closed/open chase) or you have zero safe tiles left for later turns in All Last.
- New: Only skip if passing preserves a major hand upgrade (e.g., Mangan closed/open chase) or zero safe tiles remain for later turns in All Last.

## WWYD 03 (q91_south_2nd_vs_4th_riichi)

29 changes

**`.meta.title`**

- Old: All-Last 2nd (−2,900) vs. 4th's Riichi: +67 pp Instant 1st!
- New: All-Last 2nd (−2,900) vs. 4th's Riichi: +67 pp Instant 1st

**`.question.brief[0]`**

- Old: South 4 (ALL LAST!), Turn 19: 0 LIVE TILES LEFT (FINAL DISCARD!). Player (West, 2nd, 34,400) trails 1st-place Toimen Dealer (East, 37,300) by 2,900 pts.
- New: South 4 (All Last), Turn 19: 0 live tiles left (final discard). Player (West, 2nd, 34,400) trails 1st-place Toimen Dealer (East, 37,300) by 2,900 pts.

**`.question.brief[1]`**

- Old: 4th-place Kamicha (South, 2,100) declared Riichi on Turn 11! Player has Pon N + Pon 6p and just drew 8m (suji to Kamicha's Turn 8 5m!).
- New: 4th-place Kamicha (South, 2,100) declared Riichi on Turn 11. Player has Pon N + Pon 6p and just drew 8m (suji to Kamicha's Turn 8 5m).

**`.question.brief[2]`**

- Old: Cutting genbutsu 2p breaks tenpai (guaranteeing 2nd place). Pushing suji 8m keeps E tanki tenpai for Exhaustive Draw. Push 8m or fold 2p?
- New: Cutting genbutsu 2p breaks tenpai (guaranteeing 2nd place). Pushing suji 8m keeps East tanki tenpai for Exhaustive Draw. Push 8m or fold 2p?

**`.question.guided_hint`**

- Old: 1st-place Dealer did NOT declare Riichi, if Toimen is noten on Exhaustive Draw, what does a 2-way tenpai (+1,500 vs −1,500 = +3,000 swing) do to your −2,900 gap?
- New: 1st-place Dealer did not declare Riichi, if Toimen is noten on Exhaustive Draw, what does a 2-way tenpai (+1,500 vs −1,500 = +3,000 swing) do to your −2,900 gap?

**`.question.options[0].subtitle`**

- Old: Suji to 5m · keeps E tanki tenpai for Exhaustive Draw!
- New: Suji to 5m · keeps East tanki tenpai for Exhaustive Draw

**`.reveal.verdict_sub`**

- Old: Trailing 1st by <3,000 against 3rd/4th's Riichi, pushing explodes 1st-place win rate by +65.8 to +68.6 pp!
- New: Trailing 1st by <3,000 against 3rd/4th's Riichi, pushing raises 1st-place win rate by +65.8 to +68.6 pp.

**`.reveal.trap_label`**

- Old: B (Fold 2p): throws away an instant All-Last 1st-place comeback by +100 points!
- New: B (Fold 2p): gives up an instant All-Last 1st-place comeback by +100 points.

**`.reveal.spotlights[0].title`**

- Old: −2,900 Flips to +100 on 2-Way Tenpai Draw!
- New: −2,900 Becomes +100 on 2-Way Tenpai Draw

**`.reveal.spotlights[0].body`**

- Old: When 3rd or 4th declares Riichi, 1st place folds noten ~80% of the time! A +1,500 vs −1,500 (+3,000 swing) overtakes a −2,900 gap by +100 pts AND ends All Last because 1st is the noten Dealer!
- New: When 3rd or 4th declares Riichi, 1st place folds noten ~80% of the time. A +1,500 vs −1,500 (+3,000 swing) overtakes a −2,900 gap by +100 pts and ends All Last because 1st is the noten Dealer.

**`.reveal.spotlights[1].body`**

- Old: Kamicha discarded 5m on Turn 8 (plus 4m twice post-Riichi). Pushing suji/kabe/1C here boosts 1st place by +65.9 pp (Houou), +66.5 pp (Throne), and +68.6 pp (Jade)!
- New: Kamicha discarded 5m on Turn 8 (plus 4m twice post-Riichi). Pushing suji/kabe/one-chance here raises 1st place by +65.9 pp (Houou), +66.5 pp (Throne), and +68.6 pp (Jade).

**`.reveal.spotlights[2].title`**

- Old: Instant Hanchan Victory: 35,900 vs 35,800!
- New: Instant Hanchan Win: 35,900 vs 35,800

**`.reveal.spotlights[2].body`**

- Old: Kamicha holds Chiitoitsu waiting 0p (not 8m!) and 1st-place Dealer Toimen is NOTEN, pushing suji 8m wins the entire Hanchan on the spot!
- New: Kamicha holds Chiitoi waiting 0p (not 8m) and 1st-place Dealer Toimen is noten, so pushing suji 8m wins the entire hanchan on the spot.

**`.reveal.hidden_hands[0].wait_label`**

- Old: CHIITOITSU WAIT
- New: CHIITOI WAIT

**`.reveal.hidden_hands[0].value_badge`**

- Old: Suji 8m passes cleanly!
- New: Suji 8m passes cleanly

**`.reveal.hidden_hands[1].value_badge`**

- Old: Noten Dealer ends All Last: Player wins 1st (35,900 vs 35,800)!
- New: Noten Dealer ends All Last: Player wins 1st (35,900 vs 35,800)

**`.reveal.outcome_text`**

- Old: Player pushed suji 8m cleanly into Exhaustive Draw (+1,500 Player & Kamicha vs −1,500 Toimen & Shimocha): overtaking 1st-place noten Dealer by +100 pts (35,900 vs 35,800) to WIN THE HANCHAN!
- New: Player pushed suji 8m cleanly into Exhaustive Draw (+1,500 Player & Kamicha vs −1,500 Toimen & Shimocha): overtaking 1st-place noten Dealer by +100 pts (35,900 vs 35,800) to win the hanchan.

**`.reveal.stat_preview.headline`**

- Old: South 2nd (<3,000) vs 3rd/4th Riichi: +65.8 to +68.6 pp 1st Place!
- New: South 2nd (<3,000) vs 3rd/4th Riichi: +65.8 to +68.6 pp 1st Place

**`.chart.slide_title`**

- Old: South 2nd (<3,000) vs. 3rd/4th's Riichi on Final Discard: +66–+69 pp Instant 1st Place!
- New: South 2nd (<3,000) vs. 3rd/4th's Riichi on Final Discard: +66–+69 pp Instant 1st Place

**`.chart.kpis[0].delta`**

- Old: 80.11% draw catch!
- New: 80.11% draw catch

**`.chart.kpis[1].delta`**

- Old: 78.80% draw catch!
- New: 78.80% draw catch

**`.chart.kpis[2].delta`**

- Old: 79.17% draw catch!
- New: 79.17% draw catch

**`.chart.svg.groups[0].rows[1].tag`**

- Old: vs 0.00% vs 1st!
- New: vs 0.00% vs 1st

**`.chart.svg.groups[1].rows[1].tag`**

- Old: vs 0.00% vs 1st!
- New: vs 0.00% vs 1st

**`.chart.svg.groups[2].rows[1].tag`**

- Old: vs 0.00% vs 1st!
- New: vs 0.00% vs 1st

**`.chart.svg.footnote`**

- Old: Because 3rd/4th declared Riichi instead of 1st, 1st folds ~80% of the time: gifting you 1st on draw!
- New: Because 3rd/4th declared Riichi instead of 1st, 1st folds ~80% of the time: giving you 1st on a draw.

**`.chart.table_rule`**

- Old: In South 2nd (<3,000 behind 1st) on the final discard when 3rd or 4th declared Riichi, PUSH suji/kabe/one-chance for tenpai: you overtake folding 1st +66 to +69 pp of the time!
- New: In South 2nd (<3,000 behind 1st) on the final discard when 3rd or 4th declared Riichi, push suji/kabe/one-chance for tenpai: you overtake folding 1st +66 to +69 pp of the time.

**`.chart.caveat`**

- Old: Only applies when 3rd or 4th declared Riichi (not 1st!) and your gap is <3,000 pts (where a 2-way or 3-way tenpai draw overtakes 1st).
- New: Only applies when 3rd or 4th declared Riichi (not 1st) and the gap is <3,000 pts (where a 2-way or 3-way tenpai draw overtakes 1st).

**`.cheatsheet.rule`**

- Old: South 2nd (<3,000 behind) vs 3rd/4th's Riichi on last tile: push suji/1C for +66–+69 pp 1st place!
- New: South 2nd (<3,000 behind) vs 3rd/4th's Riichi on last tile: push suji/one-chance for +66–+69 pp 1st place.

## WWYD 04 (q32_one_chance_who_cut)

15 changes

**`.question.brief[2]`**

- Old: Look closely at WHO discarded those 7p and 7s copies. What is your cleanest play here?
- New: Look closely at who discarded those 7p and 7s copies. What is your cleanest play here?

**`.question.options[2].subtitle`**

- Old: Push tenpai (Chiitoi 5s wait), 1-chance musuji 6p (3 out on 4p & 7p)
- New: Push tenpai (Chiitoi 5s wait), one-chance musuji 6p (3 out on 4p & 7p)

**`.reveal.trap_label`**

- Old: A (8p): all three 7p came from OTHER seats, so Toimen holds the 4th 7p!
- New: A (8p): all three 7p came from other seats, so Toimen holds the 4th 7p

**`.reveal.spotlights[0].body`**

- Old: One of the three 7s on table is Toimen's own Turn-3 tedashi (1st simple before Riichi). Combining sotogawa + one-chance drops 8s ron risk to just 2.74%–2.95%!
- New: One of the three 7s on table is Toimen's own Turn-3 tedashi (1st simple before Riichi). Combining sotogawa + one-chance lowers 8s Ron risk to 2.74%–2.95%.

**`.reveal.spotlights[1].body`**

- Old: Shimocha cut two 7p (T5, T6) and Kamicha cut the third (T10): Toimen NEVER cut 7p. When other seats dump 3 copies, by process of elimination the odds rise that the 4th copy sits in Riichi's hand (7.64%–7.82%!).
- New: Shimocha cut two 7p (T5, T6) and Kamicha cut the third (T10): Toimen never cut 7p. When other seats discard 3 copies, by process of elimination the odds rise that the 4th copy sits in Riichi's hand (7.64%–7.82%).

**`.reveal.spotlights[2].body`**

- Old: B (8s) gives two consecutive ~2.7% folding turns while completely dodging Toimen's exact 67p → 5p/8p ryanmen wait. By contrast, pushing C (6p) for a 1-live 5s Chiitoi wait exposes a central 6p whose 7p 1-chance came only from other seats (~7.6%-7.9% risk with 78p still live).
- New: B (8s) gives two consecutive ~2.7% folding turns while avoiding Toimen's exact 67p → 5p/8p ryanmen wait. By contrast, pushing C (6p) for a 1-live 5s Chiitoi wait exposes a central 6p whose 7p one-chance came only from other seats (~7.6%-7.9% risk with 78p still live).

**`.reveal.hidden_hands[0].value_badge`**

- Old: Riichi · Haku · Holds the 4th 7p!
- New: Riichi · Yakuhai Haku · Holds 4th 7p

**`.reveal.outcome_text`**

- Old: In the real game, Player pushed 6p to chase Riichi and later dealt 0p into Toimen's exact 67p → 5p/8p ryanmen (5,200 pts). Folding 8s dodges the wait cleanly while 8p deals straight in.
- New: In the real game, Player pushed 6p to chase Riichi and later dealt 0p into Toimen's exact 67p → 5p/8p ryanmen (5,200 pts). Folding 8s avoids the wait while 8p deals in.

**`.chart.slide_title`**

- Old: One-Chance Source Matters 2.8×: Check WHO Discarded the 3rd Copy
- New: One-Chance Source Matters 2.8×: Check Who Discarded the 3rd Copy

**`.chart.svg.legend[0].label`**

- Old: Riichi NEVER cut (others only)
- New: Riichi never cut (others only)

**`.chart.svg.legend[1].label`**

- Old: Riichi cut LATE tedashi
- New: Riichi cut late tedashi

**`.chart.svg.legend[2].label`**

- Old: Riichi cut EARLY tedashi (Recommended)
- New: Riichi cut early tedashi (Recommended)

**`.chart.table_rule`**

- Old: Never trust "3 out = safe one-chance" blindly: check whether Riichi cut one of them early (2.7%–3.0%) or other seats dumped all three (7.6%–7.8%, almost raw musuji!).
- New: Never trust "3 out = safe one-chance" blindly: check whether Riichi cut one of them early (2.7%–3.0%) or other seats discarded all three (7.6%–7.8%, almost raw musuji).

**`.chart.caveat`**

- Old: Even if Riichi cut the 3rd copy LATE (5.2%–5.6%), it is nearly double the danger of an early tedashi cut.
- New: Even if Riichi cut the 3rd copy late (5.2%–5.6%), it is nearly double the danger of an early tedashi cut.

**`.cheatsheet.rule`**

- Old: Check WHO cut one-chance: Riichi early tedashi is ~2.8× safer than others-only.
- New: Check who cut one-chance: Riichi early tedashi is ~2.8× safer than others-only.

## WWYD 05 (q61_kanchan28_beats_kanchan5)

22 changes

**`.meta.title`**

- Old: Kanchan 2/8 Crushes Kanchan 5 (6-Block Cut)
- New: Kanchan 2/8 Beats Kanchan 5 (6-Block Cut)

**`.question.brief[0]`**

- Old: East 1, 1 Honba, Turn 5 (52 left). Trailing 4th (12,000), Player already has Seat Wind + Dora ×3 (S S S = Mangan locked!) and draws 6p to form a 6-block 1-shanten hand.
- New: East 1, 1 Honba, Turn 5 (52 left). Trailing 4th (12,000), Player already has Seat Wind + Dora ×3 (S S S = Mangan locked) and draws 6p to form a 6-block 1-shanten hand.

**`.reveal.verdict_headline`**

- Old: A: Cut 4p (Keep Kanchan 2m, Ditch Kanchan 5p!)
- New: A: Cut 4p (Keep Kanchan 2m, Break Kanchan 5p)

**`.reveal.verdict_sub`**

- Old: Early-game 4-live Kanchan 2/8 wins 57.8% (+2,829 EV) vs. just 44.5% (+2,181 EV) for Kanchan 5 (+13.3 pp)!
- New: Early-game 4-live Kanchan 2/8 wins 57.8% (+2,829 EV) vs. 44.5% (+2,181 EV) for Kanchan 5 (+13.3 pp).

**`.reveal.trap_label`**

- Old: B/C (Cut 1m or 3m to keep 4p–6p): both keep the single WORST bad-wait rank in Mahjong (Kanchan 5)!
- New: B/C (Cut 1m or 3m to keep 4p–6p): both keep the lowest-ranked bad wait (Kanchan 5)

**`.reveal.spotlights[0].title`**

- Old: Kanchan 5 Is the Worst Bad Wait, Even Penchan 3/7 Beats It!
- New: Kanchan 5 Is the Weakest Bad Wait; Even Penchan 3/7 Beats It

**`.reveal.spotlights[0].body`**

- Old: In Early Game (T1–6, 4 live), Kanchan 2/8 wins 57.8% (+2,829) and Penchan 3/7 wins 52.7% (+2,415), whereas central Kanchan 5 sinks to DEAD LAST at 44.5% (+2,181): a massive −13.3 pp plunge!
- New: In Early Game (T1–6, 4 live), Kanchan 2/8 wins 57.8% (+2,829) and Penchan 3/7 wins 52.7% (+2,415), whereas central Kanchan 5 ranks last at 44.5% (+2,181): −13.3 pp.

**`.reveal.spotlights[1].body`**

- Old: Player already discarded 2p on Turn 4 (making a 3p draw awkward/furiten-adjacent). Cutting 4p first keeps a temporary 7p upgrade while locking in the superior 1m–3m Kanchan 2m, whereas both B (1m) and C (3m) break 1m–3m and lock you into weak Kanchan 5p!
- New: Player already discarded 2p on Turn 4 (making a 3p draw awkward/furiten-adjacent). Cutting 4p first keeps a temporary 7p upgrade while locking in the stronger 1m–3m Kanchan 2m, whereas both B (1m) and C (3m) break 1m–3m and lock Player into weak Kanchan 5p.

**`.reveal.spotlights[2].title`**

- Old: Already 4 Han (S ×3) → Speed & Win% Are Everything
- New: Already 4 Han (S ×3) → Speed & Win% Come First

**`.reveal.spotlights[2].body`**

- Old: With Seat Wind + 3 Dora already locked (no Tanyao or aka 5 need), maximizing tenpai win% on the 2/3 of draws where 3s–4s completes first is pure profit!
- New: With Seat Wind + 3 Dora already locked (no Tanyao or aka 5 need), maximizing tenpai win% on the 2/3 of draws where 3s–4s completes first costs nothing.

**`.reveal.hidden_hands[0].value_badge`**

- Old: Aka 0p sits in Shimocha’s hand; 2m is far more likely to drop!
- New: Aka 0p sits in Shimocha's hand; 2m is far likelier to be cut

**`.reveal.hidden_hands[1].value_badge`**

- Old: Dealer also holds 5p, leaving only TWO 5p left in the wall!
- New: Dealer also holds 5p, leaving only two 5p in the wall

**`.reveal.outcome_text`**

- Old: 8d Player immediately broke 4p–6p (cutting 4p, then 6p next turn) to keep Kanchan 2m: then drew 3s/2m and exploded for a 16,000-pt Baiman Tsumo (Riichi, Ippatsu, Tsumo, Sanankou, Seat Wind S, Dora 3, Uradora)!
- New: 8d Player immediately broke 4p–6p (cutting 4p, then 6p next turn) to keep Kanchan 2m, then drew 3s/2m and won a 16,000-pt Baiman by Tsumo (Riichi, Ippatsu, Tsumo, Sanankou, Seat Wind South, Dora 3, Ura-dora).

**`.chart.slide_title`**

- Old: Bad-Wait Hierarchy Myth Busted: Kanchan 2/8 & Penchan 3/7 Both Crush Central Kanchan 5
- New: Bad-Wait Hierarchy: Kanchan 2/8 & Penchan 3/7 Both Beat Central Kanchan 5

**`.chart.kpis[0].sub`**

- Old: T7–11: 43.8% (+1,668), even 2-live beats 4-live K5!
- New: T7–11: 43.8% (+1,668), even 2-live beats 4-live K5

**`.chart.kpis[1].sub`**

- Old: T7–11: 40.9% (+1,444); "Penchan is worst" busted!
- New: T7–11: 40.9% (+1,444); "Penchan is worst" is false

**`.chart.kpis[2].sub`**

- Old: T7–11: 34.4% (+1,124) · opponents hoard 5s & aka 5s
- New: T7–11: 34.4% (+1,124) · opponents keep fives & aka 5s

**`.chart.svg.groups[0].title`**

- Old: Early Game (Turns 1–6 · 4 Live Outs: Player’s Exact Turn 5 Spot!)
- New: Early Game (Turns 1–6 · 4 Live Outs: Player's Exact Turn 5 Spot)

**`.chart.svg.groups[0].rows[0].tag`**

- Old: +2,829 EV (+13.3 pp!)
- New: +2,829 EV (+13.3 pp)

**`.chart.svg.groups[1].subtitle`**

- Old: Even 2-live Kanchan 2/8 (36.1%) beats 4-live Kanchan 5 (34.4%)!
- New: Even 2-live Kanchan 2/8 (36.1%) beats 4-live Kanchan 5 (34.4%)

**`.chart.svg.footnote`**

- Old: Every bad wait obeys the outer-edge law: Kanchan 2/8 > Penchan 3/7 ≥ Kanchan 3/7 > Kanchan 4/6 > Kanchan 5.
- New: Every bad wait follows the outer-edge order: Kanchan 2/8 > Penchan 3/7 ≥ Kanchan 3/7 > Kanchan 4/6 > Kanchan 5.

**`.chart.table_rule`**

- Old: When breaking 6 blocks or picking a bad wait with equal yaku, ALWAYS keep outer Kanchan 2/8 or Penchan 3/7 over central Kanchan 5!
- New: When breaking 6 blocks or picking a bad wait with equal yaku, always keep outer Kanchan 2/8 or Penchan 3/7 over central Kanchan 5.

## WWYD 06 (q87_last_wall_genbutsu_keiten)

27 changes

**`.meta.title`**

- Old: Final Discard: Free Genbutsu Tenpai Beats Pushing!
- New: Final Discard: Free Genbutsu Tenpai Beats Pushing

**`.question.brief[0]`**

- Old: East 4, Turn 18: 0 LIVE TILES LEFT (FINAL DISCARD / HAITEI!). Player (South, 3rd, 18,900) holds a closed hand facing Toimen (North, 1st, 30,900) Riichi from Turn 6.
- New: East 4, Turn 18: 0 live tiles left (final discard / Houtei). Player (South, 3rd, 18,900) holds a closed hand facing Toimen (North, 1st, 30,900) Riichi from Turn 6.

**`.question.brief[2]`**

- Old: With ZERO draws left in the wall, Exhaustive Draw happens immediately if your discard passes. Which tile should you cut?
- New: With zero draws left in the wall, Exhaustive Draw happens immediately if your discard passes. Which tile should you cut?

**`.question.guided_hint`**

- Old: Can ANY player draw another tile after your discard? Does being furiten stop you from collecting noten bappu on Exhaustive Draw?
- New: Can any player draw another tile after your discard? Does being furiten stop you from collecting noten bappu on Exhaustive Draw?

**`.question.options[2].subtitle`**

- Old: 100% safe · keeps tenpai (furiten irrelevant on 0 left!)
- New: 100% safe · keeps tenpai (furiten irrelevant on 0 left)

**`.reveal.verdict_headline`**

- Old: C: Cut Genbutsu 3p (Free Genbutsu Tenpai!)
- New: C: Cut Genbutsu 3p (Free Genbutsu Tenpai)

**`.reveal.verdict_sub`**

- Old: On 0 draws left, furiten does not matter: C (3p) takes free genbutsu tenpai, while B (1p) needlessly breaks tenpai (−3,000 bappu swing) and A (3m) torches −1,905 to −2,634 pts EV!
- New: On 0 draws left, furiten does not matter: C (3p) takes free genbutsu tenpai, while B (1p) needlessly breaks tenpai (−3,000 bappu swing) and A (3m) loses −1,905 to −2,634 pts EV.

**`.reveal.trap_label`**

- Old: A (3m): zero draws left to win anyway, and 3m deals straight into 5,200+ Riichi Houtei!
- New: A (3m): zero draws left to win anyway, and 3m deals into 5,200+ Riichi Houtei.

**`.reveal.spotlights[0].body`**

- Old: Nobody can draw another tile after your discard! Being furiten has ZERO downside on 0 live tiles left: it collects the exact same noten bappu as a non-furiten wait.
- New: Nobody can draw another tile after Player's discard. Being furiten has zero downside on 0 live tiles left: it collects the exact same noten bappu as a non-furiten wait.

**`.reveal.spotlights[1].body`**

- Old: Toimen discarded 3p on Turn 16 (and both Shimocha and Kamicha are 3–4 shanten noten!). Unlike B (1p), which is equally 100% genbutsu yet breaks tenpai to forfeit +3,000 noten bappu, C (3p) stays tenpai at zero risk. Pushing ANY non-genbutsu when a genbutsu keeps tenpai bleeds −1,905 to −2,634 pts (−700 to −961 even on suji/kabe!) and adds +10–11 pp 4th place.
- New: Toimen discarded 3p on Turn 16 (and both Shimocha and Kamicha are 3–4 shanten noten). Unlike B (1p), which is equally 100% genbutsu yet breaks tenpai to forfeit +3,000 noten bappu, C (3p) stays tenpai at zero risk. Pushing any non-genbutsu when a genbutsu keeps tenpai costs −1,905 to −2,634 pts (−700 to −961 even on suji/kabe) and adds +10–11 pp 4th place.

**`.reveal.spotlights[2].title`**

- Old: 3m Deals Straight Into 5,200+ Houtei Ron!
- New: 3m Deals Straight Into 5,200+ Houtei Ron

**`.reveal.spotlights[2].body`**

- Old: Toimen is waiting 3m–6m! Pushing 3m hands Toimen Riichi + Houtei + Aka 5 (5,200, 8,000+ w/ Ura) for ZERO upside.
- New: Toimen is waiting on 3m–6m. Pushing 3m hands Toimen Riichi + Houtei + aka 5 (5,200, 8,000+ w/ Ura) for zero upside.

**`.reveal.hidden_hands[0].value_badge`**

- Old: 3m deals into 5,200 Riichi Houtei Aka 5 (8,000+ w/ Ura)! 3p collects +1,500!
- New: 3m deals into 5,200 Riichi Houtei aka 5 (8,000+ w/ Ura); 3p collects +1,500

**`.reveal.outcome_text`**

- Old: Player disciplinedly cut 100% genbutsu 3p into furiten 3m tenpai, dodging Toimen's 3m–6m Houtei Ron and collecting +1,500 noten bappu on Exhaustive Draw (Player & Toimen +1,500 vs Shimocha & Kamicha −1,500)!
- New: Player cut 100% genbutsu 3p into furiten 3m tenpai, avoiding Toimen's 3m–6m Houtei Ron and collecting +1,500 noten bappu on Exhaustive Draw (Player & Toimen +1,500 vs Shimocha & Kamicha −1,500).

**`.reveal.stat_preview.headline`**

- Old: Final Discard Push When Genbutsu Keeps Tenpai: −1,905 to −2,634 pts!
- New: Final Discard Push When Genbutsu Keeps Tenpai: −1,905 to −2,634 pts

**`.reveal.stat_preview.sub`**

- Old: Even suji/kabe pushes bleed −700 to −961 pts (+3.6–4.6 pp 4th) across all 3 rooms
- New: Even suji/kabe pushes lose −700 to −961 pts (+3.6–4.6 pp 4th) across all 3 rooms

**`.chart.slide_title`**

- Old: Final Discard Blunder: Pushing When Genbutsu Keeps Tenpai Torches −700 to −2,634 pts
- New: Final Discard: Pushing When Genbutsu Keeps Tenpai Loses −700 to −2,634 pts

**`.chart.kpis[0].delta`**

- Old: +9.9–11.4 pp 4th!
- New: +9.9–11.4 pp 4th

**`.chart.kpis[1].delta`**

- Old: +10.0–11.7 pp 4th!
- New: +10.0–11.7 pp 4th

**`.chart.kpis[2].delta`**

- Old: +9.7–11.3 pp 4th!
- New: +9.7–11.3 pp 4th

**`.chart.svg.legend[1].label`**

- Old: Even Suji / Kabe Pushes (Still Loss!)
- New: Even Suji / Kabe Pushes (Still a Loss)

**`.chart.svg.groups[0].rows[1].tag`**

- Old: STILL BLUNDER
- New: STILL A LOSS

**`.chart.svg.groups[1].rows[1].tag`**

- Old: STILL BLUNDER
- New: STILL A LOSS

**`.chart.svg.groups[2].rows[1].tag`**

- Old: STILL BLUNDER
- New: STILL A LOSS

**`.chart.controls`**

- Old: Final draw (0 live tiles left) facing 1 paid Riichi, no prior kan: exact same-hand comparison where a genbutsu tile keeps tenpai.
- New: Final draw (0 live tiles left) facing 1 paid Riichi, no prior Kan: exact same-hand comparison where a genbutsu tile keeps tenpai.

**`.chart.table_rule`**

- Old: On 0 draws left, furiten does not matter: take free genbutsu tenpai! Pushing ANY non-genbutsu (even suji/kabe) has zero upside and torches −700 to −2,634 pts.
- New: On 0 draws left, furiten does not matter: take free genbutsu tenpai. Pushing any non-genbutsu (even suji/kabe) has zero upside and loses −700 to −2,634 pts.

**`.chart.caveat`**

- Old: Only ignore if a second non-Riichi opponent might also ron your genbutsu: against a single Riichi threat, genbutsu-tenpai is strictly dominant.
- New: Only ignore if a second non-Riichi opponent might also win by Ron on your genbutsu: against a single Riichi threat, genbutsu-tenpai is strictly dominant.

## WWYD 07 (q38_fourth_copy_sequence_trap)

30 changes

**`.meta.difficulty_reason`**

- Old: Basic defense check: seeing all 4 copies of 6s only kills pair waits (sequences stay 10.8% live), so cut 3-out North (<0.5%).
- New: Basic defense check: seeing all 4 copies of 6s only removes pair waits (sequences stay 10.8% live), so cut 3-out North (<0.5%).

**`.question.brief[0]`**

- Old: South 1 (Turn 11, 29 left). Player (East Dealer, 1st at 39,000) is 1-shanten with zero genbutsu and zero suji against Kamicha's Ippatsu Riichi (*P).
- New: South 1 (Turn 11, 29 left). Player (East Dealer, 1st at 39,000) is 1-shanten with zero genbutsu and zero suji against Kamicha's Ippatsu Riichi (*Wh).

**`.question.brief[1]`**

- Old: You hold a TRIPLET of 6s, and Toimen already discarded the 4th 6s (Turn 8): ALL FOUR 6s are out (0 live)!
- New: You hold a triplet of 6s, and Toimen already discarded the 4th 6s (Turn 8): all four 6s are out (0 live).

**`.question.guided_focus.tag`**

- Old: ALL 4 COPIES OF 6s OUT!
- New: ALL 4 COPIES OF 6s OUT

**`.question.options[0].subtitle`**

- Old: 4-out triplet (3 in hand + 1 on table = 0 live!)
- New: 4-out triplet (3 in hand + 1 on table = 0 live)

**`.question.options[1].title`**

- Old: Discard North (N)
- New: Discard North

**`.reveal.verdict_headline`**

- Old: B: Discard North (N)
- New: B: Discard North

**`.reveal.verdict_sub`**

- Old: 4-out simples still deal in 10.8%–11.4% when sequences stay live, over 20× riskier than North!
- New: 4-out simples still deal in 10.8%–11.4% when sequences stay live, over 20× riskier than North.

**`.reveal.trap_label`**

- Old: A (4-out 6s): deals straight into Kamicha's 8,000-pt 40s Ippatsu Mangan!
- New: A (4-out 6s): deals into Kamicha's 8,000-pt 40s Ippatsu Mangan.

**`.reveal.spotlights[0].title`**

- Old: Zero 6s Left ≠ Safe When 4s/5s Are Wide Open!
- New: Zero 6s Left ≠ Safe When 4s/5s Are Open

**`.reveal.spotlights[0].body`**

- Old: Knowing all four 6s ONLY kills shanpon and tanki. Because 4s, 5s, and 7s/8s still have live copies, 6s STILL deals into 45s/78s ryanmen and 57s kanchan 10.80%–11.38% of the time!
- New: Knowing all four 6s only removes shanpon and tanki. Because 4s, 5s, and 7s/8s still have live copies, 6s still deals into 45s/78s ryanmen and 57s kanchan 10.80%–11.38% of the time.

**`.reveal.spotlights[1].title`**

- Old: The 4th 6s in Toimen's Pond Is Pure Bait
- New: The 4th 6s in Toimen's Pond Is Misleading

**`.reveal.spotlights[1].body`**

- Old: Spotting the 4th 6s on the table tempts defenders into feeling "zero left = safe." In reality, 4-out simples only drop to 0.00% when their neighboring tiles are also walled (kabe)!
- New: Spotting the 4th 6s on the table tempts defenders into feeling "zero left = safe." In reality, 4-out simples only drop to 0.00% when their neighboring tiles are also walled (kabe).

**`.reveal.spotlights[2].body`**

- Old: 3-out North B (N: 2 in hand + 1 on table in Shimocha's pond, 1 live) has only ~0.48% tanki risk, over 22× safer than "0-live" A (6s)!
- New: 3-out honor B (North: 2 in hand + 1 on table in Shimocha's pond, 1 live) has only ~0.48% tanki risk, over 22× safer than "0-live" A (6s).

**`.reveal.hidden_hands[0].value_badge`**

- Old: Riichi · Ippatsu · Pinfu · 0s (40s = 8,000 Mangan!)
- New: Riichi · Ippatsu · Pinfu · 0s (40s = 8,000 Mangan)

**`.reveal.outcome_text`**

- Old: Player ignored the 4-out 6s illusion and cut North (SAFE!), protecting the 39,000 lead. Two seats later Toimen cut 3s into Kamicha's 8,000 Ippatsu Mangan.
- New: Player ignored the 4-out 6s illusion and cut North, protecting the 39,000 lead. Two seats later Toimen cut 3s into Kamicha's 8,000 Ippatsu Mangan.

**`.chart.kpis[0].delta`**

- Old: Still 10.80% if seq live!
- New: Still 10.80% if seq live

**`.chart.kpis[1].delta`**

- Old: Still 10.97% if seq live!
- New: Still 10.97% if seq live

**`.chart.kpis[2].delta`**

- Old: Still 11.38% if seq live!
- New: Still 11.38% if seq live

**`.chart.svg.legend[2].label`**

- Old: 3-Out Honor 2+1 (Recommended B: N)
- New: 3-Out Honor 2+1 (Recommended B: North)

**`.chart.svg.groups[0].title`**

- Old: Tenhou / Houou: 4-Out Simple (6s) vs. 3-Out Honor 2+1 (B: N)
- New: Tenhou / Houou: 4-Out Simple (6s) vs. 3-Out Honor 2+1 (B: North)

**`.chart.svg.groups[0].rows[0].tag`**

- Old: 22.5× worse than N
- New: 22.5× worse than North

**`.chart.svg.groups[0].rows[2].label`**

- Old: 3-Out Honor 2+1 (Recommended B: N)
- New: 3-Out Honor 2+1 (Recommended B: North)

**`.chart.svg.groups[0].rows[2].tag`**

- Old: CUT N! 22.5× safer
- New: North: 22.5× safer

**`.chart.svg.groups[1].title`**

- Old: MahjongSoul / Throne & Jade: 4-Out Simple vs. 3-Out Honor (B: N)
- New: MahjongSoul / Throne & Jade: 4-Out Simple vs. 3-Out Honor (B: North)

**`.chart.svg.groups[1].rows[1].label`**

- Old: Throne · 3-Out Honor 2+1 (B: N)
- New: Throne · 3-Out Honor 2+1 (B: North)

**`.chart.svg.groups[1].rows[3].label`**

- Old: Jade · 3-Out Honor 2+1 (B: N)
- New: Jade · 3-Out Honor 2+1 (B: North)

**`.chart.svg.footnote`**

- Old: Across 5.87M 4-out tiles with 0 sequence tiles live, only 48 wins occurred across all 3 rooms: 100% of them Kokushi Musou on terminals!
- New: Across 5.87M 4-out tiles with 0 sequence tiles live, only 48 wins occurred across all 3 rooms: 100% of them Kokushi Musou on terminals.

**`.chart.table_rule`**

- Old: Seeing all 4 copies of a suited tile ONLY kills pair waits: NEVER cut a 4-out simple (10.8%–11.4%) over a suji, sotogawa, or 1-gire honor unless its neighboring tiles are dead too!
- New: Seeing all 4 copies of a suited tile only removes pair waits: never cut a 4-out simple (10.8%–11.4%) over a suji, sotogawa, or 1-gire honor unless its neighboring tiles are dead too.

**`.chart.caveat`**

- Old: On honors (no sequences possible), 3-out is the max you can hold-and-cut (<0.5%); on suited tiles, always check the NEIGHBORING tiles!
- New: On honors (no sequences possible), 3-out is the max you can hold-and-cut (<0.5%); on suited tiles, always check the neighboring tiles.

## WWYD 08 (q22_normal_order_2_to_5_contrast)

28 changes

**`.question.brief[0]`**

- Old: South 3, 2 Honba, 1 Kyotaku, Turn 6 (48 left). Player (South, 3rd, 10,100, 2-shanten) holds ZERO genbutsu, ZERO suji, and ZERO honors against Kamicha Dealer (East, 1st, 55,900), who declared Riichi on Turn 5.
- New: South 3, 2 Honba, 1 Kyotaku, Turn 6 (48 left). Player (South, 3rd, 10,100, 2-shanten) holds zero genbutsu, zero suji, and zero honors against Kamicha Dealer (East, 1st, 55,900), who declared Riichi on Turn 5.

**`.question.brief[1]`**

- Old: Check Dealer's manzu discard ORDER carefully: 2m from hand on Turn 3, then *5m Riichi tile from hand on Turn 5 (NOT reverse order 5→2!).
- New: Check Dealer's Manzu discard order carefully: 2m from hand on Turn 3, then *5m Riichi tile from hand on Turn 5 (not reverse order 5→2).

**`.question.brief[2]`**

- Old: Player just drew 1m (2 out, 2 live) and also holds 4m (shonpai, 3 live) in manzu, plus 1p (2 out, 2 live) in untouched pinzu. Dora is 3m.
- New: Player just drew 1m (2 out, 2 live) and also holds 4m (shonpai, 3 live) in Manzu, plus 1p (2 out, 2 live) in untouched Pinzu. Dora is 3m.

**`.question.guided_focus.tag`**

- Old: CHECK ORDER: 2m (T3) -> *5m (T5)!
- New: CHECK ORDER: 2m (T3) -> *5m (T5)

**`.question.guided_hint`**

- Old: Do NOT blindly memorize "cut 4/6 over 1/9"! Verify which tile came FIRST: 2m (Turn 3) then *5m (Turn 5) is NORMAL order, not reverse order!
- New: Do not blindly memorize "cut 4/6 over 1/9". Verify which tile came first: 2m (Turn 3) then *5m (Turn 5) is normal order, not reverse order.

**`.question.options[1].subtitle`**

- Old: Raw musuji terminal in untouched pinzu, 2 out (2 live)
- New: Raw musuji terminal in untouched Pinzu, 2 out (2 live)

**`.reveal.verdict_sub`**

- Old: Normal order 2m → *5m flips the table: terminal 1m (2.43%) crushes central 4m (4.60%) and raw 1p by 2× to 3×!
- New: Normal order 2m → *5m reverses the usual read: terminal 1m (2.43%) beats central 4m (4.60%) and raw 1p by 2× to 3×.

**`.reveal.trap_label`**

- Old: A (4m, central 4/6 after normal 2m→*5m): deals into 4m–7m! / B (1p): raw musuji (~6.7%)
- New: A (4m, central 4/6 after normal 2m→*5m): deals into 4m–7m / B (1p): raw musuji (~6.7%)

**`.reveal.spotlights[0].body`**

- Old: Dealer cut 2m from hand on Turn 3 (right next to Dora 3m!): true early sotogawa! Unlike reverse order 5→2 (which signals 112), an early tedashi 2m drops 1m to 2.16% (2.43% paired)!
- New: Dealer cut 2m from hand on Turn 3 (right next to Dora 3m): true early sotogawa. Unlike reverse order 5→2 (which signals 112), an early tedashi 2m lowers 1m to 2.16% (2.43% paired).

**`.reveal.spotlights[1].title`**

- Old: Later *5m Leaves 56m Ryanmen Live on 4m–7m!
- New: Later *5m Leaves 56m Ryanmen Live on 4m–7m

**`.reveal.spotlights[1].body`**

- Old: Cutting *5m from hand on Turn 5 after an early 2m often comes from 556m → 56m (or 55m tanki/matagi), leaving 4m–7m wide open: exactly what Dealer holds here!
- New: Cutting *5m from hand on Turn 5 after an early 2m often comes from 556m → 56m (or 55m tanki/matagi), leaving 4m–7m wide open: exactly what Dealer holds here.

**`.reveal.spotlights[2].body`**

- Old: C (1m, 2.16% both tedashi) easily beats A (4m, 4.60%, deals in), raw B (1p, ~5.84% deal-in / 6.67% wait in 99,000 Balanced Games), 7p (two live ryanmen even 3 out), 8p (1-chance rank-8 still faces 6-7p/7-9p), and 7m (deals in!).
- New: C (1m, 2.16% both tedashi) easily beats A (4m, 4.60%, deals in), raw B (1p, ~5.84% deal-in / 6.67% wait in 99,000 Balanced Games), 7p (two live ryanmen even 3 out), 8p (one-chance rank-8 still faces 6-7p/7-9p), and 7m (deals in).

**`.reveal.hidden_hands[0].value_badge`**

- Old: 4m–7m Wait (4m & 7m deal in; 1m passes!)
- New: 4m–7m Wait (4m & 7m deal in; 1m passes)

**`.reveal.outcome_text`**

- Old: In the real game, Player misread the pond and discarded 7m instead of tsumogiring 1m, dealing straight into Dealer's 4m–7m for 3,900 + 600 honba (Riichi, Akadora, Uradora)! Tsumogiring 1m passes cleanly.
- New: In the real game, Player misread the pond and discarded 7m instead of discarding 1m tsumogiri, dealing into Dealer's 4m–7m for 3,900 + 600 honba (Riichi, aka dora, Ura-dora). Discarding 1m tsumogiri passes.

**`.reveal.stat_preview.sub`**

- Old: Order flip: 2→5 is −2.17 pp safer on 1/9; 5→*2 is +5.91 pp WORSE on 1/9!
- New: Order reversal: 2→5 is −2.17 pp safer on 1/9; 5→*2 is +5.91 pp worse on 1/9

**`.chart.kpis[0].delta`**

- Old: −2.17 pp (1.9× safer!)
- New: −2.17 pp (1.9× safer)

**`.chart.kpis[0].sub`**

- Old: n = 10,335 matched hands (vs 5→*2: 18.21%!)
- New: n = 10,335 matched hands (vs 5→*2: 18.21%)

**`.chart.kpis[1].delta`**

- Old: −2.24 pp (1.9× safer!)
- New: −2.24 pp (1.9× safer)

**`.chart.kpis[1].sub`**

- Old: n = 8,688 matched hands (vs 5→*2: 16.80%!)
- New: n = 8,688 matched hands (vs 5→*2: 16.80%)

**`.chart.kpis[2].delta`**

- Old: −2.73 pp (2.1× safer!)
- New: −2.73 pp (2.1× safer)

**`.chart.kpis[2].sub`**

- Old: n = 38,154 matched hands (vs 5→*2: 17.63%!)
- New: n = 38,154 matched hands (vs 5→*2: 17.63%)

**`.chart.svg.legend[0].label`**

- Old: Terminal 1/9 (Genuine Sotogawa: CUT THIS!)
- New: Terminal 1/9 (Genuine Sotogawa: Cut This)

**`.chart.svg.legend[1].label`**

- Old: Central 4/6 (45/56 Ryanmen Live!)
- New: Central 4/6 (45/56 Ryanmen Live)

**`.chart.svg.groups[0].title`**

- Old: NORMAL ORDER 2 → 5 / 8 → 5 (Both Tedashi: Terminal 1/9 Crushes 4/6!)
- New: NORMAL ORDER 2 → 5 / 8 → 5 (Both Tedashi: Terminal 1/9 Beats 4/6)

**`.chart.svg.footnote`**

- Old: Total order swing on terminal 1/9: 2.43% (normal 2→5) vs 18.21% (reverse 5→*2): a 7.5× difference purely from which tile left the hand first!
- New: Total order swing on terminal 1/9: 2.43% (normal 2→5) vs 18.21% (reverse 5→*2): a 7.5× difference purely from which tile left the hand first.

**`.chart.table_rule`**

- Old: Never read ponds as an unordered set of tiles: 2→5 makes 1 elite sotogawa (2.4%), while 5→2 turns 1 into an 18% landmine!
- New: Never read ponds as an unordered set of tiles: 2→5 makes 1 a strong sotogawa (2.4%), while 5→2 makes 1 an 18% risk.

**`.chart.caveat`**

- Old: Both tiles must be tedashi for the full signal: 1/9 risk jumps from 2.16% (both tedashi) to 2.69% (2 tsumogiri), 3.79% (5 tsumogiri), and 4.80% (both tsumogiri) in Houou (Throne 2.18%→5.53%, Jade 2.27%→4.45%: over 2× riskier!). Raw non-suji 1/9 (like B: 1p) averages 5.84% deal-in / 6.67% wait (99,000 Balanced Games pooled).
- New: Both tiles must be tedashi for the full signal: 1/9 risk rises from 2.16% (both tedashi) to 2.69% (2 tsumogiri), 3.79% (5 tsumogiri), and 4.80% (both tsumogiri) in Houou (Throne 2.18%→5.53%, Jade 2.27%→4.45%: over 2× riskier). Raw non-suji 1/9 (like B: 1p) averages 5.84% deal-in / 6.67% wait (99,000 Balanced Games pooled).

**`.cheatsheet.rule`**

- Old: Always check 2→5 vs 5→2 ORDER: normal 2→5 makes terminal 1/9 crush 4/6 (2.4% vs 4.6%)!
- New: Always check 2→5 vs 5→2 order: normal 2→5 makes terminal 1/9 beat 4/6 (2.4% vs 4.6%).

## WWYD 09 (q82_late_wall_south_2nd_call)

26 changes

**`.meta.title`**

- Old: All-Last Late-Wall Keiten Call to Steal 1st Place
- New: All-Last Late-Wall Keiten Call for 1st

**`.meta.difficulty_reason`**

- Old: Clear All-Last keiten call: only 4 tiles left, 1,600 behind a folding Dealer, and 1s is clean suji.
- New: Clear All-Last Keiten call: only 4 tiles left, 1,600 behind a folding Dealer, and 1s is clean suji.

**`.question.brief[0]`**

- Old: South 4 (ALL LAST!), Turn 17, ONLY 4 LIVE TILES LEFT! Player (North, 2nd, 31,000) trails 1st-place Shimocha Dealer (East, 32,600) by ONLY 1,600 pts.
- New: South 4 (All Last), Turn 17, only 4 live tiles left. Player (North, 2nd, 31,000) trails 1st-place Shimocha Dealer (East, 32,600) by only 1,600 pts.

**`.question.brief[2]`**

- Old: Calling Chi 7s (with 89s) and cutting suji 1s (4s in Toimen's pond) enters no-yaku keiten (7p kanchan). Should you call Chi 7s for zero yaku or Pass?
- New: Calling Chi 7s (with 89s) and cutting suji 1s (4s in Toimen's pond) enters no-yaku Keiten (7p kanchan). Should you call Chi 7s for zero yaku or Pass?

**`.question.guided_hint`**

- Old: 1st-place Dealer has NOT declared Riichi and is likely folding with 4 tiles left: what happens to your −1,600 gap on an Exhaustive Draw if you take keishiki tenpai?
- New: 1st-place Dealer has not declared Riichi and is likely folding with 4 tiles left: what happens to your −1,600 gap on an Exhaustive Draw if you take Keiten?

**`.question.options[0].subtitle`**

- Old: No-yaku 7p keiten · catches folding 1st on draw!
- New: No-yaku 7p tenpai · catches folding 1st on draw

**`.reveal.verdict_sub`**

- Old: Late-wall calling from South 2nd (<3,000 behind) vs 3rd/4th's Riichi boosts 1st place by +23 to +37 pp!
- New: Late-wall calling from South 2nd (<3,000 behind) vs 3rd/4th's Riichi boosts 1st place by +23 to +37 pp.

**`.reveal.trap_label`**

- Old: B (Pass): throws away an instant 1st-place Hanchan victory on Exhaustive Draw!
- New: B (Pass): gives up an instant 1st-place hanchan win on Exhaustive Draw

**`.reveal.spotlights[0].title`**

- Old: −1,600 Gap Flips Instantly on Exhaustive Draw
- New: −1,600 Gap Reverses on Exhaustive Draw

**`.reveal.spotlights[0].body`**

- Old: With 4 tiles left and 4th in Riichi, 1st-place Dealer (32,600) is folding noten. Taking keiten swings +1,500 vs −1,500 (+3,000 net), vaulting Player to 32,500 vs 31,100 AND ending the game!
- New: With 4 tiles left and 4th in Riichi, 1st-place Dealer (32,600) is folding noten. Taking Keiten swings +1,500 vs −1,500 (+3,000 net), lifting Player to 32,500 vs 31,100 and ending the game.

**`.reveal.spotlights[2].body`**

- Old: Across all 3 rooms, late-wall calls from South 2nd (<3,000 behind 1st) against 3rd/4th's Riichi surge immediate 1st place by +27.1 pp (Houou), +23.1 pp (Throne), and +36.0–37.2 pp (Jade)!
- New: Across all 3 rooms, late-wall calls from South 2nd (<3,000 behind 1st) against 3rd/4th's Riichi raise immediate 1st place by +27.1 pp (Houou), +23.1 pp (Throne), and +36.0–37.2 pp (Jade).

**`.reveal.hidden_hands[0].value_badge`**

- Old: Suji 1s passes cleanly!
- New: Suji 1s passes

**`.reveal.hidden_hands[1].value_badge`**

- Old: Noten Dealer ends All Last: Player steals 1st (32,500 vs 31,100)!
- New: Noten Dealer ends All Last: Player takes 1st (32,500 vs 31,100)

**`.reveal.outcome_text`**

- Old: Player called Chi 7s, cut suji 1s cleanly, and reached Exhaustive Draw (+1,500 Player & Toimen vs −1,500 Shimocha & Kamicha): overtaking the noten Dealer to WIN THE HANCHAN IN 1ST PLACE (32,500 vs 31,100)!
- New: Player called Chi on 7s, cut suji 1s, and reached Exhaustive Draw (+1,500 Player & Toimen vs −1,500 Shimocha & Kamicha), overtaking the noten Dealer to win the hanchan in 1st place (32,500 vs 31,100).

**`.reveal.stat_preview.headline`**

- Old: South 2nd (<3,000) Late-Wall Call vs 3rd/4th Riichi: +23 to +37 pp 1st!
- New: South 2nd (<3,000) Late-Wall Call vs 3rd/4th Riichi: +23 to +37 pp 1st

**`.chart.slide_title`**

- Old: Late-Wall South Placement Surge: +23–+37 pp 1st (2nd Place) & −46–−63 pp 4th (3rd Place)
- New: Late-Wall South Placement Gain: +23–+37 pp 1st (2nd Place) & −46–−63 pp 4th (3rd Place)

**`.chart.kpis[0].delta`**

- Old: 3rd: −63.1 pp 4th!
- New: 3rd: −63.1 pp 4th

**`.chart.kpis[1].delta`**

- Old: 3rd: −49.6 pp 4th!
- New: 3rd: −49.6 pp 4th

**`.chart.kpis[2].delta`**

- Old: 3rd: −45.5 pp 4th!
- New: 3rd: −45.5 pp 4th

**`.chart.svg.groups[0].rows[0].tag`**

- Old: THIS SPOT!
- New: THIS SPOT

**`.chart.svg.groups[1].rows[0].tag`**

- Old: THIS SPOT!
- New: THIS SPOT

**`.chart.svg.groups[2].rows[0].tag`**

- Old: THIS SPOT!
- New: THIS SPOT

**`.chart.svg.footnote`**

- Old: Keishiki tenpai requires zero yaku, in late-wall South gaps <3,000, calling converts folding rivals directly into placement wins.
- New: Keiten requires zero yaku, in late-wall South gaps <3,000, calling converts folding rivals directly into placement wins.

**`.chart.table_rule`**

- Old: In late-wall South (1–16 left) trailing 1st by <3,000 against 3rd/4th's Riichi, aggressively call even no-yaku keiten on reasonable discards (+23 to +37 pp 1st place).
- New: In late-wall South (1–16 left) trailing 1st by <3,000 against 3rd/4th's Riichi, call even for no-yaku Keiten on reasonable discards (+23 to +37 pp 1st place).

**`.chart.caveat`**

- Old: Does NOT work if 1st place is the Riichi player: 1st is already tenpai, so draw tenpai catches 1st 0.00% of the time!
- New: Does not work if 1st place is the Riichi player: 1st is already tenpai, so draw tenpai catches 1st 0.00% of the time.

**`.cheatsheet.rule`**

- Old: Late-wall South 2nd (<3,000 behind) vs 3rd/4th Riichi: call even no-yaku keiten (+23–+37 pp 1st).
- New: Late-wall South 2nd (<3,000 behind) vs 3rd/4th Riichi: call even no-yaku Keiten (+23–+37 pp 1st).

## WWYD 10 (q49_holding_aka5_sotogawa_discount)

17 changes

**`.question.brief[0]`**

- Old: South 2 (Turn 9, 41 left). Player (South, 2nd, 28,800) has 2 open pons (F, 4m), zero genbutsu, zero suji, and zero honors vs. Toimen's Turn-7 Riichi (*8m).
- New: South 2 (Turn 9, 41 left). Player (South, 2nd, 28,800) has 2 open Pons (Gr, 4m), zero genbutsu, zero suji, and zero honors vs. Toimen's Turn-7 Riichi (*8m).

**`.question.brief[1]`**

- Old: Toimen cut early 6s tedashi (Turn 3) AND early 6p tedashi (Turn 5), giving you TWO identical sotogawa 7s vs. 7p options!
- New: Toimen cut early 6s tedashi (Turn 3) and early 6p tedashi (Turn 5), giving you two identical sotogawa 7s vs. 7p options.

**`.question.guided_hint`**

- Old: Both 7s (after T3 6s) and 7p (after T5 6p) are early sotogawa: how does holding 0s in your own hand change BOTH the deal-in probability and expected point loss of 7s vs. 7p?
- New: Both 7s (after T3 6s) and 7p (after T5 6p) are early sotogawa: how does holding 0s in your own hand change both the deal-in probability and expected point loss of 7s vs. 7p?

**`.question.options[0].subtitle`**

- Old: Early T5 6p sotogawa, 0p live (and 5p Dora!), shonpai (3 live)
- New: Early T5 6p sotogawa, 0p live (and 5p Dora), shonpai (3 live)

**`.question.options[1].subtitle`**

- Old: Early T3 6s sotogawa + YOU hold 0s! (pair: 3 out, 1 live)
- New: Early T3 6s sotogawa + you hold 0s (pair: 3 out, 1 live)

**`.reveal.verdict_sub`**

- Old: Holding 0s cuts sotogawa 3/7 expected loss by −50 to −69 pts/tile across all 3 rooms (and dodges 0p/5p dora!)
- New: Holding 0s lowers sotogawa 3/7 expected loss by −50 to −69 pts/tile across all 3 rooms (and avoids 0p/5p dora)

**`.reveal.trap_label`**

- Old: A (7p): 0p is live (and Toimen ACTUALLY holds 0p + 5p Dora for a 12,000 Haneman!)
- New: A (7p): 0p is live (and Toimen holds 0p + 5p Dora for a 12,000 Haneman)

**`.reveal.spotlights[0].title`**

- Old: Holding 0s Shrinks BOTH Deal-In Rate & Cost on 7s
- New: Holding 0s Shrinks Both Deal-In Rate & Cost on 7s

**`.reveal.spotlights[0].body`**

- Old: Because you hold 0s, Toimen cannot hold a 506s / 06s aka-5 block (reducing motivation to keep 56s AND removing +1 aka han on any hit, saving −69 pts/tile in Houou!).
- New: Because Player holds 0s, Toimen cannot hold a 506s / 06s aka 5 block (reducing motivation to keep 56s and removing +1 aka han on any hit, saving −69 pts/tile in Houou).

**`.reveal.spotlights[1].body`**

- Old: 6s was Toimen's Turn-3 opening simple (earlier than Turn-5 6p), and your 7s pair + 1 on table (3 out, 1 live) gives two consecutive low-cost folding turns!
- New: 6s was Toimen's Turn-3 opening simple (earlier than Turn-5 6p), and Player's 7s pair + 1 on table (3 out, 1 live) gives two consecutive low-cost folding turns.

**`.reveal.spotlights[2].title`**

- Old: Why 7p Is Far Costlier (Live 0p + Dora 5p!)
- New: Why 7p Is Far Costlier (Live 0p + Dora 5p)

**`.reveal.spotlights[2].body`**

- Old: Toimen literally holds 0p + 5p (worth 3 dora!). Even when 5p isn't regular dora, a live aka 5 raises both ron rate (3.78% vs. 3.14%) and expected loss (287 vs. 218 pts/tile).
- New: Toimen holds 0p + 5p (worth 3 dora). Even when 5p isn't regular dora, a live aka 5 raises both Ron rate (3.78% vs. 3.14%) and expected loss (287 vs. 218 pts/tile).

**`.reveal.hidden_hands[0].value_badge`**

- Old: Holds 0p + 5p (Dora 3!) → 12,000 Haneman!
- New: Holds 0p + 5p (Dora 3) → 12,000 Haneman

**`.reveal.outcome_text`**

- Old: Player immediately cut the 7s pair twice (SAFE!) after drawing 0s, keeping the 28,800 2nd-place stack safe from any Pinzu catastrophe before Toimen later tsumo'd 2m.
- New: Player cut the 7s pair twice (safe) right after drawing 0s, protecting the 28,800 2nd-place stack from a Pinzu deal-in before Toimen later won by Tsumo on 2m.

**`.chart.svg.footnote`**

- Old: Two compounding effects: holding 0s denies Riichi +1 aka han on any 56s hit AND reduces the odds Riichi kept a 56s shape around 0s (and here 5p is regular dora too!).
- New: Two compounding effects: holding 0s denies Riichi +1 aka han on any 56s hit and reduces the odds Riichi kept a 56s shape around 0s (and here 5p is regular dora too).

**`.chart.table_rule`**

- Old: When breaking a tie between two early sotogawa 3/7 tiles, ALWAYS cut the suit where YOU hold the aka 5 (0m/0p/0s), saving 50–69 pts/tile across all 3 rooms!
- New: When breaking a tie between two early sotogawa 3/7 tiles, always cut the suit where you hold the aka 5 (0m/0p/0s), saving 50–69 pts/tile across all 3 rooms.

**`.cheatsheet.rule`**

- Old: Sotogawa 3/7 tiebreaker: cut the suit where YOU hold 0m/0p/0s (−50 to −69 pts/tile).
- New: Sotogawa 3/7 tiebreaker: cut the suit where you hold 0m/0p/0s (−50 to −69 pts/tile).

## WWYD 11 (q29_sotogawa_1c_vs_suji)

32 changes

**`.question.brief[2]`**

- Old: With Player (T5) and Shimocha (T5) also cutting 4m, three 4m are on the table (1 live!). Compare matched rank-2/8 tiles (1 out, 3 live each): musuji 2m vs. suji 8s! Dora is 1s.
- New: With Player (T5) and Shimocha (T5) also cutting 4m, three 4m are on the table (1 live). Compare matched rank-2/8 tiles (1 out, 3 live each): musuji 2m vs. suji 8s. Dora is 1s.

**`.question.guided_focus.tag`**

- Old: TURN-1 4m TEDASHI + 3x 4m ON TABLE (1-CHANCE!)
- New: TURN-1 4m TEDASHI + 3x 4m ON TABLE (ONE-CHANCE)

**`.question.guided_hint`**

- Old: Most players obey "suji ALWAYS beats musuji!" Check whether musuji 2m combining Turn-1 sotogawa (Toimen's 4m) + one-chance (three 4m out, 1 live) beats pure before-Riichi suji 8s!
- New: Most players obey "suji always beats musuji." Check whether musuji 2m combining Turn-1 sotogawa (Toimen's 4m) + one-chance (three 4m out, 1 live) beats pure before-Riichi suji 8s.

**`.question.options[0].subtitle`**

- Old: Early sotogawa + 1-chance via 4m, 1 out (3 live)
- New: Early sotogawa + one-chance via 4m, 1 out (3 live)

**`.reveal.verdict_sub`**

- Old: On ranks 2/3/7/8, early sotogawa + one-chance A (2m, 3.24%-3.32%) BEATS even before-Riichi suji B (7m) and C (8s) (4.09%-5.11%)!
- New: On ranks 2/3/7/8, early sotogawa + one-chance A (2m, 3.24%-3.32%) beats even before-Riichi suji B (7m) and C (8s) (4.09%-5.11%).

**`.reveal.trap_label`**

- Old: C (8s, pure suji reflex!), deals directly into Dealer's 79s kanchan for 4,500!
- New: C (8s, pure suji reflex): deals into Dealer's 79s kanchan for 4,500.

**`.reveal.spotlights[0].body`**

- Old: Toimen discarded 4m from hand on Turn 1 (first tile of the round!), sharply suppressing 34m ryanmen right from the start.
- New: Toimen discarded 4m from hand on Turn 1 (first tile of the round), suppressing 34m ryanmen from the start.

**`.reveal.spotlights[1].title`**

- Old: Three 4m on the Table Adds One-Chance!
- New: Three 4m on the Table Adds One-Chance

**`.reveal.spotlights[1].body`**

- Old: With Toimen (T1), Player (T5), and Shimocha (T5) all cutting 4m, 3 are out (only 1 live!): stacking early sotogawa + one-chance drops 2m to 3.24%-3.32%!
- New: With Toimen (T1), Player (T5), and Shimocha (T5) all cutting 4m, 3 are out (only 1 live): stacking early sotogawa + one-chance lowers 2m to 3.24%-3.32%.

**`.reveal.spotlights[2].title`**

- Old: Musuji A (2m) Beats Pure Suji C (8s) and B (7m) on Ranks 2/3/7/8!
- New: Musuji A (2m) Beats Pure Suji C (8s) and B (7m) on Ranks 2/3/7/8

**`.reveal.spotlights[2].body`**

- Old: Both pure before-Riichi suji C (8s: 79s kanchan, 88s shanpon, 8s tanki; 4.09% before-Riichi, 5.11% overall) and B (7m: 56m/89m penchan/kanchan plus 77m/7m pairs) stay far riskier than A (2m). Cut 2m over 8s and 7m!
- New: Both pure before-Riichi suji C (8s: 79s kanchan, 88s shanpon, 8s tanki; 4.09% before-Riichi, 5.11% overall) and B (7m: 56m/89m penchan/kanchan plus 77m/7m pairs) stay riskier than A (2m). Cut 2m over 8s and 7m.

**`.reveal.hidden_hands[0].value_badge`**

- Old: 7s-9s Kanchan on 8s (3,900 + 600 honba = 4,500! 2m passes!)
- New: 7s-9s Kanchan on 8s (3,900 + 600 honba = 4,500; 2m passes)

**`.reveal.outcome_text`**

- Old: Player blindly trusted before-Riichi suji 8s and dealt directly into Dealer's 79s kanchan (Riichi + 1 Ura = 3,900 + 600 honba = 4,500 paid; Dealer collected 5,500 with the Riichi stick).
- New: Player trusted before-Riichi suji 8s and dealt into Dealer's 79s kanchan (Riichi + 1 Ura = 3,900 + 600 honba = 4,500 paid; Dealer collected 5,500 with the Riichi stick).

**`.reveal.stat_preview.headline`**

- Old: 2/3/7/8 Sotogawa + 1-Chance: 3.32% vs. Before-Riichi Suji: 4.09%
- New: 2/3/7/8 Sotogawa + One-Chance: 3.32% vs. Before-Riichi Suji: 4.09%

**`.reveal.stat_preview.sub`**

- Old: Beats overall suji (3.24% vs 5.11%) and crushes Riichi-tile suji (3.31% vs 6.21%)!
- New: Beats overall suji (3.24% vs 5.11%) and Riichi-tile suji (3.31% vs 6.21%)

**`.chart.slide_title`**

- Old: On Ranks 2/3/7/8, Early Sotogawa + One-Chance Beats Pure Suji in Every Single Room!
- New: On Ranks 2/3/7/8, Early Sotogawa + One-Chance Beats Pure Suji in Every Room

**`.chart.kpis[0].delta`**

- Old: −1.86 pp (beats early 4.09%!)
- New: −1.86 pp (beats early 4.09%)

**`.chart.kpis[1].delta`**

- Old: −2.63 pp (beats early 4.12%!)
- New: −2.63 pp (beats early 4.12%)

**`.chart.kpis[2].delta`**

- Old: −2.41 pp (beats early 4.20%!)
- New: −2.41 pp (beats early 4.20%)

**`.chart.svg.title`**

- Old: Ranks 2/3/7/8 Head-to-Head Deal-In Rate: Early Sotogawa + 1-Chance vs. Before-Riichi & Riichi-Tile Suji
- New: Ranks 2/3/7/8 Head-to-Head Deal-In Rate: Early Sotogawa + One-Chance vs. Before-Riichi & Riichi-Tile Suji

**`.chart.svg.legend[0].label`**

- Old: Early Sotogawa + 1-Chance (2m: CUT THIS!)
- New: Early Sotogawa + One-Chance (2m: Cut This)

**`.chart.svg.groups[0].subtitle`**

- Old: Sotogawa + 1C beats before-Riichi suji by 0.7–1.0 pp and crushes Riichi-tile suji by 2.9–5.0 pp!
- New: Sotogawa + one-chance beats before-Riichi suji by 0.7–1.0 pp and Riichi-tile suji by 2.9–5.0 pp.

**`.chart.svg.groups[0].rows[0].label`**

- Old: Houou · Soto + 1C (2m)
- New: Houou · Sotogawa + One-Chance (2m)

**`.chart.svg.groups[0].rows[0].tag`**

- Old: BEATS SUJI!
- New: BEATS SUJI

**`.chart.svg.groups[0].rows[3].label`**

- Old: Throne · Soto + 1C (2m)
- New: Throne · Sotogawa + One-Chance (2m)

**`.chart.svg.groups[0].rows[3].tag`**

- Old: BEATS SUJI!
- New: BEATS SUJI

**`.chart.svg.groups[0].rows[6].label`**

- Old: Jade · Soto + 1C (2m)
- New: Jade · Sotogawa + One-Chance (2m)

**`.chart.svg.groups[0].rows[6].tag`**

- Old: BEATS SUJI!
- New: BEATS SUJI

**`.chart.svg.footnote`**

- Old: Before-Riichi n = 5,724 / 4,761 / 20,090 · Riichi-tile suji n = 4,346 / 3,586 / 15,417. Note: on 1/9 terminals, pure suji still wins!
- New: Before-Riichi n = 5,724 / 4,761 / 20,090 · Riichi-tile suji n = 4,346 / 3,586 / 15,417. Note: on 1/9 terminals, pure suji still wins.

**`.chart.table_rule`**

- Old: Break the "suji always beats musuji" dogma on 2/3/7/8: when Riichi cut the connector early AND 3 copies are visible, musuji sotogawa+1C beats even before-Riichi suji!
- New: Break the "suji always beats musuji" rule on 2/3/7/8: when Riichi cut the connector early and 3 copies are visible, musuji sotogawa + one-chance beats even before-Riichi suji.

**`.chart.caveat`**

- Old: Only holds when RIICHI cut one of the 3 copies early from hand! One-chance where Riichi never cut the tile is ~7.7%, far worse than suji.
- New: Only holds when Riichi cut one of the 3 copies early from hand. One-chance where Riichi never cut the tile is ~7.7%, worse than suji.

**`.cheatsheet.rule`**

- Old: On 2/3/7/8, early sotogawa + 1-chance beats even before-Riichi suji!
- New: On 2/3/7/8, early sotogawa + one-chance beats even before-Riichi suji.

## WWYD 12 (q10_south3_endgame)

21 changes

**`.meta.title`**

- Old: South 3rd-Place Pressure (Final Discard!)
- New: South 3rd-Place Pressure (Final Discard)

**`.question.brief[0]`**

- Old: South 3, Turn 18: 0 LIVE TILES LEFT (FINAL DISCARD / HAITEI!). Player (West, 3rd, 20,000) leads 4th-place Dealer Toimen (19,800, RIICHI) by ONLY +200 pts!
- New: South 3, Turn 18: 0 live tiles left (final discard / Houtei). Player (West, 3rd, 20,000) leads 4th-place Dealer Toimen (19,800, Riichi) by only +200 pts.

**`.question.guided_hint`**

- Old: This is the LAST discard before Exhaustive Draw, and 4th-place Dealer is guaranteed tenpai in Riichi. What happens to your +200-pt lead if you fold 6m and pay noten bappu?
- New: This is the last discard before Exhaustive Draw, and 4th-place Dealer is guaranteed tenpai in Riichi. What happens to your +200-pt lead if you fold 6m and pay noten bappu?

**`.reveal.verdict_sub`**

- Old: Keeping tenpai drops to 4th only 16.35% vs. 99.77% guaranteed drop folding 6m!
- New: Keeping tenpai drops to 4th only 16.35% vs. 99.77% when folding 6m.

**`.reveal.trap_label`**

- Old: B (Fold genbutsu 6m): guarantees 99.77% drop to 4th!
- New: B (Fold genbutsu 6m): drops to 4th 99.77% of the time

**`.reveal.spotlights[0].title`**

- Old: Folding 6m = Guaranteed 99.77% Drop to 4th
- New: Folding 6m = 99.77% Drop to 4th

**`.reveal.spotlights[0].body`**

- Old: 4th-place Dealer is guaranteed tenpai in Riichi. Folding 6m locks in a 2,000–4,000 pt noten bappu swing: plunging your +200 lead straight into 4th place 99.77% of the time (into Dealer renchan!).
- New: 4th-place Dealer is guaranteed tenpai in Riichi. Folding 6m locks in a 2,000–4,000 pt noten bappu swing, turning Player's +200 lead into 4th place 99.77% of the time (into Dealer renchan).

**`.reveal.spotlights[1].body`**

- Old: On the final discard, musuji 7s only drops you to 4th if it actually deals in (16.35% average in Houou, and even lower here with 3 out on 7s!).
- New: On the final discard, musuji 7s only drops Player to 4th if it actually deals in (16.35% average in Houou, and even lower here with 3 out on 7s).

**`.reveal.spotlights[2].body`**

- Old: This urgency is specific to 4th's Riichi! Against 1st or 2nd's Riichi on the final discard, folding genbutsu only drops you to 4th 32.5% of the time.
- New: This urgency is specific to 4th's Riichi. Against 1st or 2nd's Riichi on the final discard, folding genbutsu only drops Player to 4th 32.5% of the time.

**`.reveal.hidden_hands[0].value_badge`**

- Old: 7s passes cleanly! (4s would deal in)
- New: 7s passes cleanly (4s would deal in)

**`.reveal.outcome_text`**

- Old: Player pushed 7s cleanly into Exhaustive Draw (+1,000 to Player, East & South; −3,000 North). Player kept 3rd place (21,000 vs. 20,800) heading into Dealer renchan, whereas folding 6m would have plunged Player to 4th (18,500 vs. 21,300)!
- New: Player pushed 7s cleanly into Exhaustive Draw (+1,000 to Player, East & South; −3,000 North). Player kept 3rd place (21,000 vs. 20,800) heading into Dealer renchan, whereas folding 6m would have dropped Player to 4th (18,500 vs. 21,300).

**`.chart.kpis[0].delta`**

- Old: −83.4 pp drop-4th!
- New: −83.4 pp drop-4th

**`.chart.kpis[1].delta`**

- Old: −84.0 pp drop-4th!
- New: −84.0 pp drop-4th

**`.chart.kpis[2].delta`**

- Old: −81.2 pp drop-4th!
- New: −81.2 pp drop-4th

**`.chart.svg.groups[0].rows[0].tag`**

- Old: GUARANTEED 4TH!
- New: NEAR-CERTAIN 4TH

**`.chart.svg.groups[0].rows[3].tag`**

- Old: SAVES 3RD >82%!
- New: SAVES 3RD >82%

**`.chart.svg.groups[1].rows[0].tag`**

- Old: GUARANTEED 4TH!
- New: NEAR-CERTAIN 4TH

**`.chart.svg.groups[1].rows[3].tag`**

- Old: SAVES 3RD >82%!
- New: SAVES 3RD >82%

**`.chart.svg.groups[2].rows[0].tag`**

- Old: GUARANTEED 4TH!
- New: NEAR-CERTAIN 4TH

**`.chart.svg.groups[2].rows[3].tag`**

- Old: SAVES 3RD >82%!
- New: SAVES 3RD >82%

**`.chart.table_rule`**

- Old: In South 3rd (≤3,000 over 4th) facing 4th's Riichi, NEVER fold keishiki tenpai on the final discard, pushing musuji saves 3rd place >82% of the time vs. <1% folding.
- New: In South 3rd (≤3,000 over 4th) facing 4th's Riichi, never fold Keiten on the final discard: pushing musuji saves 3rd place >82% of the time vs. <1% folding.

## WWYD 13 (q51_open_1meld_middle_tsumogiri)

31 changes

**`.question.brief[0]`**

- Old: South 2, 1 Honba (Turn 16, 9 left). Player (North, 1st at 37,900) is 2-shanten with ZERO active Riichis: defending a 6,700 lead.
- New: South 2, 1 Honba (Turn 16, 9 left). Player (North, 1st at 37,900) is 2-shanten with zero active Riichis: defending a 6,700 lead.

**`.question.brief[1]`**

- Old: Watch Dealer Shimocha (2nd at 31,200): only ONE open meld (Chi 5m6m7m showing Dora 5m!), followed by FOUR straight middle-tile tsumogiri (3s, 8p, 4s, 6p)!
- New: Watch Dealer Shimocha (2nd at 31,200): only one open meld (Chi 5m6m7m showing Dora 5m), followed by four straight middle-tile tsumogiri (3s, 8p, 4s, 6p).

**`.question.brief[2]`**

- Old: Toimen also has 1 open meld (Chi 4s0s6s), and Kamicha is open too. With 2-gire East (E), double-kabe 3m, 4m, Hatsu (F), and just-drawn 3s available, which tile is cleanest?
- New: Toimen also has 1 open meld (Chi 4s0s6s), and Kamicha is open too. With 2-gire East, double-kabe 3m, 4m, Hatsu, and just-drawn 3s available, which tile is cleanest?

**`.question.options[0].title`**

- Old: Discard Hatsu (F)
- New: Discard Hatsu

**`.question.options[0].subtitle`**

- Old: 1-gire dragon (genbutsu to Kamicha, LIVE to Dealer Shimocha!)
- New: 1-gire dragon (genbutsu to Kamicha, live to Dealer Shimocha)

**`.question.options[1].subtitle`**

- Old: Double-genbutsu to Dealer Shimocha AND Toimen (4 out, 0 live)
- New: Double-genbutsu to Dealer Shimocha and Toimen (4 out, 0 live)

**`.question.options[2].subtitle`**

- Old: Genbutsu to Dealer, LIVE to Toimen's 0s open hand!
- New: Genbutsu to Dealer, live to Toimen's 0s open hand

**`.question.options[3].title`**

- Old: Discard East (E)
- New: Discard East

**`.question.options[4].subtitle`**

- Old: Double-kabe (all 2m & 4m visible!), 3 live vs. shanpon/tanki
- New: Double-kabe (all 2m & 4m visible), 3 live vs. shanpon/tanki

**`.reveal.verdict_sub`**

- Old: 1-meld open hand + 4× middle (2–8) tsumogiri = 56.28% tenpai (4.64M benchmark; 63.16% in Houou 2024 12k-game streak cohort): cut 0.00% 4-out 3s over D (E) and E (3m)!
- New: 1-meld open hand + 4× middle (2–8) tsumogiri = 56.28% tenpai (4.64M benchmark; 63.16% in Houou 2024 12k-game streak cohort): cut 0.00% 4-out 3s over option D (East) and option E (3m).

**`.reveal.trap_label`**

- Old: A (Hatsu): deals 12,000 Dealer Mangan into Shimocha! (And C 4m deals 3,900 Sanshoku into Toimen!)
- New: A (Hatsu): deals into Shimocha's 12,000 Dealer Mangan (and C (4m) deals into Toimen's 3,900 Sanshoku)

**`.reveal.spotlights[0].title`**

- Old: Only 1 Open Meld, Yet Showing Dora 5m!
- New: Only 1 Open Meld, Yet Showing Dora 5m

**`.reveal.spotlights[0].body`**

- Old: Don't ignore a 1-call Dealer hand! With 5m Dora visible in Chi 5m6m7m, Dealer can easily hold 5,800–12,000 behind just one meld.
- New: Don't ignore a 1-call Dealer hand. With 5m Dora visible in Chi 5m6m7m, Dealer can easily hold 5,800–12,000 behind just one meld.

**`.reveal.spotlights[1].title`**

- Old: Four Straight Middle Tsumogiri (3s, 8p, 4s, 6p) = 56.3%–63.2% Tenpai!
- New: Four Straight Middle Tsumogiri (3s, 8p, 4s, 6p) = 56.3%–63.2% Tenpai

**`.reveal.spotlights[1].body`**

- Old: In the 4.64M-game Houou benchmark, 1-meld 4+ middle (2–8) tsumogiri averages 56.28% tenpai (1.84× base); in the Houou 2024 12k-game consecutive-streak cohort, each turn jumps ~10 pp (25.7% base → 36.0% [1×] → 45.6% [2×] → 54.4% [3×] → 63.2% [4+×], and 58.5% across 2 suits like 3s/8p/4s/6p)!
- New: In the 4.64M-game Houou benchmark, 1-meld 4+ middle (2–8) tsumogiri averages 56.28% tenpai (1.84× base); in the Houou 2024 12k-game consecutive-streak cohort, each turn adds ~10 pp (25.7% base → 36.0% [1×] → 45.6% [2×] → 54.4% [3×] → 63.2% [4+×], and 58.5% across 2 suits like 3s/8p/4s/6p).

**`.reveal.spotlights[2].title`**

- Old: 3s (0.00% Risk) Beats D (2-Gire E) & E (Double-Kabe 3m)
- New: 3s (0.00% Risk) Beats 2-Gire East & Double-Kabe 3m

**`.reveal.spotlights[2].body`**

- Old: Dealer cut 3s twice (T10, T13) and Toimen cut 3s (T12), and all 4 copies of 3s are visible (0 live!), dodging BOTH Dealer's 12,000 Hatsu Mangan (A) AND Toimen's 4m Sanshoku (C). D (2-gire E) is genbutsu to Toimen & Kamicha (0.16% baseline), yet 1 copy remains live to Dealer tanki; E (double-kabe 3m, with 2m & 4m both 4-out) still leaves 3 live copies vs. shanpon/tanki!
- New: Dealer cut 3s twice (T10, T13) and Toimen cut 3s (T12), and all 4 copies of 3s are visible (0 live), avoiding both Dealer's 12,000 Hatsu Mangan (option A) and Toimen's 4m Sanshoku (option C). Option D (2-gire East) is genbutsu to Toimen & Kamicha (0.16% baseline), yet 1 copy remains live to Dealer tanki; option E (double-kabe 3m, with 2m & 4m both 4-out) still leaves 3 live copies vs. shanpon/tanki.

**`.reveal.hidden_hands[0].value_badge`**

- Old: Hatsu · 0m · Dora 3 (5m×3) = 12,000 Dealer Mangan!
- New: Yakuhai Hatsu · 0m · Dora 3 (5m×3) = 12,000 Dealer Mangan

**`.reveal.hidden_hands[1].value_badge`**

- Old: Sanshoku (4m only) · 0s · Dora 1 (5m) = 3,900!
- New: Sanshoku (4m only) · 0s · Dora 1 (5m) = 3,900

**`.reveal.outcome_text`**

- Old: Player folded cleanly (cutting 2-gire East, then surviving to Exhaustive Draw without touching Hatsu or 4m), preserving the 1st-place lead over Dealer's 12,000 Mangan!
- New: Player folded cleanly (cutting 2-gire East, then reaching Exhaustive Draw without touching Hatsu or 4m), keeping the 1st-place lead over Dealer's 12,000 Mangan.

**`.chart.slide_title`**

- Old: 1-Meld Middle Tsumogiri Ladder: +10 pp Per Turn & Up to 73.8% Across 3 Suits!
- New: 1-Meld Middle Tsumogiri Ladder: +10 pp Per Turn & Up to 73.8% Across 3 Suits

**`.chart.kpis[0].delta`**

- Old: 3 suits: 73.76% tenpai!
- New: 3 suits: 73.76% tenpai

**`.chart.kpis[1].delta`**

- Old: Over 1 in 2 tenpai!
- New: Over 1 in 2 tenpai

**`.chart.kpis[2].delta`**

- Old: Over 1 in 2 tenpai!
- New: Over 1 in 2 tenpai

**`.chart.svg.groups[0].subtitle`**

- Old: Each straight middle tsumogiri jumps tenpai by ~+9–10 pp (n = 802k baseline, 4.7k at 4+)
- New: Each straight middle tsumogiri raises tenpai by ~+9–10 pp (n = 802k baseline, 4.7k at 4+)

**`.chart.svg.groups[0].rows[4].label`**

- Old: 4+ in a Row (Shimocha! · n=4.7k)
- New: 4+ in a Row (Shimocha · n=4.7k)

**`.chart.svg.groups[1].subtitle`**

- Old: 1 suit can still be flush shedding; 3 suits means almost zero hand upgrades left!
- New: 1 suit can still be a flush in progress; 3 suits means almost no hand upgrades left

**`.chart.svg.groups[1].rows[2].tag`**

- Old: 3 IN 4 TENPAI!
- New: 3 IN 4 TENPAI

**`.chart.table_rule`**

- Old: Count consecutive middle (2–8) tsumogiri AND suit spread on a 1-meld open hand: 2× hits 46%, 3× hits 54%, and 4+ across 2–3 suits hits 59%–74% tenpai!
- New: Count consecutive middle (2–8) tsumogiri and suit spread on a 1-meld open hand: 2× hits 46%, 3× hits 54%, and 4+ across 2–3 suits hits 59%–74% tenpai.

**`.chart.caveat`**

- Old: Suit spread separates flush builders from locked tenpai: 4× middle tsumogiri in 1 suit is 46.2% (often Honitsu/Chinitsu), whereas 2 suits jumps to 58.5% and 3 suits hits 73.8%! (4× closed honor/terminal tsumogiri is only 4.42%.)
- New: Suit spread separates flush builders from locked tenpai: 4× middle tsumogiri in 1 suit is 46.2% (often Honitsu/Chinitsu), whereas 2 suits rises to 58.5% and 3 suits reaches 73.8%. (4× closed honor/terminal tsumogiri is only 4.42%.)

**`.cheatsheet.rule`**

- Old: 1-meld middle tsumogiri: 1× 36% → 2× 46% → 3× 54% → 4+ 63% (3 suits: 74%!).
- New: 1-meld middle tsumogiri: 1× 36% → 2× 46% → 3× 54% → 4+ 63% (3 suits: 74%).

## WWYD 14 (q43_early_outer_edge_1_not_3)

20 changes

**`.meta.title`**

- Old: Early 9p Protects 8p, Not 7p!
- New: Early 9p Protects 8p, Not 7p

**`.question.brief[1]`**

- Old: Shimocha's SOLE Pinzu discard is Turn-2 9p tedashi, and Shimocha has ZERO Manzu discards.
- New: Shimocha's only Pinzu discard is Turn-2 9p tedashi, and Shimocha has zero Manzu discards.

**`.question.guided_hint`**

- Old: Check which wait on 8p (79p kanchan) vs. 7p (56p ryanmen & 68p kanchan) an early 9p tedashi actually suppresses!
- New: Check which wait on 8p (79p kanchan) vs. 7p (56p ryanmen & 68p kanchan) an early 9p tedashi actually suppresses.

**`.question.options[3].subtitle`**

- Old: Two away from *1s Riichi tile (no 1→3 safety!)
- New: Two away from *1s Riichi tile (no 1→3 safety)

**`.reveal.verdict_sub`**

- Old: Early 9 tedashi cuts 8 risk by −2.21 pp (6.23% vs. 8.44%), while giving ZERO safety to 7 (9.09%)!
- New: Early 9 tedashi cuts 8 risk by −2.21 pp (6.23% vs. 8.44%), while giving zero safety to 7 (9.09%).

**`.reveal.trap_label`**

- Old: A (7p): deals straight into Shimocha's 56p → 4p/7p ryanmen!
- New: A (7p): deals into Shimocha's 56p → 4p/7p ryanmen.

**`.reveal.spotlights[0].body`**

- Old: Dropping 9p early tedashi makes 79p kanchan far less likely, dropping 8p deal-in risk from 8.44% down to 6.23% in Houou (beating unprotected 8m!).
- New: An early 9p tedashi makes 79p kanchan far less likely, lowering 8p deal-in risk from 8.44% down to 6.23% in Houou (beating unprotected 8m).

**`.reveal.spotlights[1].title`**

- Old: Why Early 9p Gives ZERO Safety to A (7p: 9.09%!)
- New: Why Early 9p Gives Zero Safety to A (7p: 9.09%)

**`.reveal.spotlights[1].body`**

- Old: Cutting 9p does NOT touch 56p ryanmen or 68p kanchan: hands cutting 9p early often kept 56p or 678p shapes, making A (7p) slightly WORSE (9.09% vs. 7.95% control)!
- New: Cutting 9p does not touch 56p ryanmen or 68p kanchan: hands cutting 9p early often kept 56p or 678p shapes, making A (7p) slightly worse (9.09% vs. 7.95% control).

**`.reveal.spotlights[2].body`**

- Old: C (8p, 6.23%) cleanly beats unprotected B (8m, 8.44%), trapped A (7p, 9.09%), and D (3s, 9.09%: also 2 away from *1s with zero 1→3 protection!).
- New: C (8p, 6.23%) cleanly beats unprotected B (8m, 8.44%), trapped A (7p, 9.09%), and D (3s, 9.09%: also 2 away from *1s with zero 1→3 protection).

**`.reveal.hidden_hands[0].value_badge`**

- Old: Riichi · 56p untouched by Turn-2 9p!
- New: Riichi · 56p untouched by Turn-2 9p

**`.reveal.outcome_text`**

- Old: In the real game Player cut 1p then 8m, escaping Shimocha's 4p/7p wait (Toimen later won 2,600 on 7m). Choosing 8p over 7p directly dodges Shimocha's 56p ryanmen.
- New: In the real game Player cut 1p then 8m, avoiding Shimocha's 4p/7p wait (Toimen later won 2,600 on 7m). Choosing 8p over 7p directly avoids Shimocha's 56p ryanmen.

**`.reveal.stat_preview.headline`**

- Old: Houou Early 1/9 Tedashi: 2/8 = 6.23% (−2.21 pp) vs. 3/7 = 9.09% (+1.14 pp!)
- New: Houou Early 1/9 Tedashi: 2/8 = 6.23% (−2.21 pp) vs. 3/7 = 9.09% (+1.14 pp)

**`.reveal.stat_preview.sub`**

- Old: Early 1/9 protects 2/8 across all 3 rooms, NEVER 3/7!
- New: Early 1/9 protects 2/8 across all 3 rooms, never 3/7.

**`.chart.slide_title`**

- Old: Early 1/9 Tedashi Protects 2/8 (−1.8 to −2.2 pp), While 3/7 Gets ZERO Safety
- New: Early 1/9 Tedashi Protects 2/8 (−1.8 to −2.2 pp), While 3/7 Gets Zero Safety

**`.chart.svg.legend[0].label`**

- Old: 3/7 After Early 1/9 (Trap 7p: ZERO safety!)
- New: 3/7 After Early 1/9 (Trap 7p: zero safety)

**`.chart.svg.footnote`**

- Old: Early 1/9 suppresses 13/79 kanchan (helping 2/8), but leaves 45/56 ryanmen and 24/68 kanchan completely intact on 3/7!
- New: Early 1/9 suppresses 13/79 kanchan (helping 2/8), but leaves 45/56 ryanmen and 24/68 kanchan completely intact on 3/7.

**`.chart.table_rule`**

- Old: Early 1/9 tedashi protects 2/8 (~−2 pp, beats unprotected 2/8!), but NEVER assume early 1/9 protects 3/7 (8.4%–9.1%: zero benefit!).
- New: Early 1/9 tedashi protects 2/8 (~−2 pp, beats unprotected 2/8), but never assume early 1/9 protects 3/7 (8.4%–9.1%: zero benefit).

**`.chart.caveat`**

- Old: Remember the contrast with early 2/8 tedashi: early 2/8 DOES protect 3/7 strongly (−2.8 to −4.7 pp), whereas early 1/9 only protects 2/8.
- New: Remember the contrast with early 2/8 tedashi: early 2/8 does protect 3/7 strongly (−2.8 to −4.7 pp), whereas early 1/9 only protects 2/8.

**`.cheatsheet.rule`**

- Old: Early 1/9 protects 2/8 (6.2% vs 8.4%), NOT 3/7 (9.1%: zero protection!).
- New: Early 1/9 protects 2/8 (6.2% vs 8.4%), not 3/7 (9.1%: zero protection).

## WWYD 15 (q44_row2_first_simple_sotogawa)

19 changes

**`.question.brief[1]`**

- Old: Look at Dealer's Row 1 (Turns 1–6): 100% honors & terminals (S, F, 1m, W, F, 9m). Dealer's VERY FIRST simple (2–8) was Turn-9 4m tedashi in Row 2!
- New: Look at Dealer's Row 1 (Turns 1–6): 100% honors & terminals (S, Gr, 1m, W, Gr, 9m). Dealer's very first simple (2–8) was Turn-9 4m tedashi in Row 2.

**`.question.brief[2]`**

- Old: Is Turn-9 4m "too late" for sotogawa, or does 3m still crush unprotected 3s and 3p?
- New: Is Turn-9 4m "too late" for sotogawa, or does 3m still beat unprotected 3s and 3p?

**`.question.guided_focus.tag`**

- Old: ROW-1 ALL YAOCHUU → T9 4m = 1ST SIMPLE
- New: ROW 1 HONORS & TERMINALS → T9 4m 1ST SIMPLE

**`.question.guided_hint`**

- Old: Count WHICH ordinal simple (1st simple!) Turn-9 4m was, not just whether it landed in Row 1 vs. Row 2!
- New: Count which ordinal simple (1st simple) Turn-9 4m was, not just whether it landed in Row 1 vs. Row 2.

**`.question.options[2].subtitle`**

- Old: Musuji 3p (5p 1-chance, 0 Pinzu simples cut), shonpai (3 live)
- New: Musuji 3p (5p one-chance, 0 Pinzu simples cut), shonpai (3 live)

**`.reveal.verdict_sub`**

- Old: 1st simple in Row 2 (T7–12) still gives a MASSIVE −5.08 pp sotogawa drop (3.66% vs. 8.74%)!
- New: 1st simple in Row 2 (T7–12) still gives a −5.08 pp sotogawa drop (3.66% vs. 8.74%).

**`.reveal.trap_label`**

- Old: B (3s): deals straight into Dealer's 45s → 3s/6s ryanmen!
- New: B (3s): deals into Dealer's 45s → 3s/6s ryanmen

**`.reveal.spotlights[0].body`**

- Old: Because Dealer spent Turns 1–8 shedding isolated honors and terminals (S, F, 1m, W, F, 9m, 9p, C), their hand only began trimming simples on Turn 9!
- New: Because Dealer used Turns 1–8 to discard isolated honors and terminals (S, Gr, 1m, W, Gr, 9m, 9p, Rd), their hand only began cutting simples on Turn 9.

**`.reveal.spotlights[1].body`**

- Old: A Riichi player's 1st simple in Row 2 (Turns 7–12) actually carries an EVEN BIGGER sotogawa edge (−5.08 pp: 3.66% vs. 8.74%!) than Row 1 (−4.33 pp)!
- New: A Riichi player's 1st simple in Row 2 (Turns 7–12) actually carries a larger sotogawa edge (−5.08 pp: 3.66% vs. 8.74%) than Row 1 (−4.33 pp).

**`.reveal.spotlights[2].title`**

- Old: 3m Dodges Dealer's 45s Ryanmen Cleanly
- New: 3m Avoids Dealer's 45s Ryanmen

**`.reveal.spotlights[2].body`**

- Old: Dealer actually had 406m (already finished!) and waits 3s/6s: cutting A (3m, 3.66%) escapes cleanly while B (3s, 8.74%) deals straight in, and C (3p, 5p 1-chance only from Dora indicator/hand with zero Pinzu cuts from Dealer) still carries ~7.7%–8.7% risk!
- New: Dealer actually had 406m (already complete) and waits 3s/6s: cutting A (3m, 3.66%) passes while B (3s, 8.74%) deals in, and C (3p, 5p one-chance only from Dora indicator/hand with zero Pinzu cuts from Dealer) still carries ~7.7%–8.7% risk.

**`.reveal.hidden_hands[0].value_badge`**

- Old: Riichi · Pinfu · 0m · Dora 1 (6p) = 11,600+!
- New: Riichi · Pinfu · 0m · Dora 1 (6p) = 11,600+

**`.reveal.outcome_text`**

- Old: 8d Player didn't fall for the "Row 1 cutoff" myth and cut 3m (SAFE!), dodging Dealer's 11,600-pt 3s/6s ryanmen to escape into Exhaustive Draw.
- New: 8d Player ignored the "Row 1 cutoff" myth and cut 3m, avoiding Dealer's 11,600-pt 3s/6s ryanmen and reaching Exhaustive Draw.

**`.reveal.stat_preview.sub`**

- Old: n = 14,455 pairs · Even 2nd simple in Row 2 drops risk −4.79 pp!
- New: n = 14,455 pairs · Even 2nd simple in Row 2 lowers risk −4.79 pp

**`.chart.slide_title`**

- Old: Myth Busted: A Row-2 1st Simple Still Gives −4.8 to −5.2 pp Sotogawa Safety!
- New: A Row-2 1st Simple Still Gives −4.8 to −5.2 pp Sotogawa Safety

**`.chart.svg.footnote`**

- Old: The Row-2 1st simple gap (−5.08 pp Houou) is actually LARGER than the Row-1 gap (−4.33 pp) because turn-count doesn't break sotogawa: simple ordinal does!
- New: The Row-2 1st simple gap (−5.08 pp Houou) is actually larger than the Row-1 gap (−4.33 pp) because turn-count doesn't break sotogawa: simple ordinal does.

**`.chart.table_rule`**

- Old: Don't throw away sotogawa at Turn 6! Count which ORDINAL simple (1st or 2nd simple cut before Riichi) it was: a Turn 7–10 1st simple is just as powerful as Row 1.
- New: Don't discount sotogawa after Turn 6. Count which ordinal simple (1st or 2nd simple cut before Riichi) it was: a Turn 7–10 1st simple is as strong as Row 1.

**`.chart.caveat`**

- Old: Make sure the Row-2 simple was cut BEFORE Riichi (not on declaration!) and wasn't followed by a second matagi tedashi in that suit.
- New: Make sure the Row-2 simple was cut before Riichi (not on declaration) and wasn't followed by a second matagi tedashi in that suit.

**`.cheatsheet.rule`**

- Old: Count simple ORDINAL, not Row 1: a Row-2 1st simple still cuts risk by −5.1 pp.
- New: Count simple ordinal, not Row 1: a Row-2 1st simple still cuts risk by −5.1 pp.

## WWYD 16 (q35_sotogawa_beats_both_sides_456)

11 changes

**`.question.brief[1]`**

- Old: Shimocha cut early 3p (Turn 3) AND early 7p (Turn 6) tedashi bracketing 5p, AND cut early 7m tedashi (Turn 4), making 8m clean sotogawa.
- New: Shimocha cut early 3p (Turn 3) and early 7p (Turn 6) tedashi bracketing 5p, and cut early 7m tedashi (Turn 4), making 8m clean sotogawa.

**`.question.guided_hint`**

- Old: Both-sides early tedashi (3p + 7p) cuts 5p risk roughly in half, but compare that against an outer sotogawa 8m (after early 7m) that only has ONE possible ryanmen!
- New: Both-sides early tedashi (3p + 7p) cuts 5p risk roughly in half, but compare that against an outer sotogawa 8m (after early 7m) that only has one possible ryanmen.

**`.reveal.trap_label`**

- Old: A (5p): deals straight into Shimocha's 67p → 5p/8p Ippatsu Mangan!
- New: A (5p): deals straight into Shimocha's 67p → 5p/8p Ippatsu Mangan

**`.reveal.spotlights[0].body`**

- Old: 7m was cut early tedashi with no 6m cut, suppressing 67m ryanmen. With only ONE possible ryanmen direction, outer sotogawa stays down at 4.64%–5.23%!
- New: 7m was cut early tedashi with no 6m cut, suppressing 67m ryanmen. With only one possible ryanmen direction, outer sotogawa stays down at 4.64%–5.23%.

**`.reveal.spotlights[1].title`**

- Old: Why Both-Sides 5p (3p + 7p) Still Bleeds 7.39%
- New: Why Both-Sides 5p (3p + 7p) Is Still 7.39%

**`.reveal.spotlights[1].body`**

- Old: A central 5p faces TWO ryanmen directions (34p and 67p) plus 46p kanchan: Shimocha had 677p, cut the spare 7p on T6, and STILL waited 5p/8p!
- New: A central 5p faces two ryanmen directions (34p and 67p) plus 46p kanchan: Shimocha had 677p, cut the spare 7p on T6, and still waited 5p/8p.

**`.reveal.hidden_hands[0].value_badge`**

- Old: Riichi · Ippatsu · Pinfu · 0m (67p after 3p & 7p!)
- New: Riichi · Ippatsu · Pinfu · 0m (67p after 3p & 7p)

**`.reveal.outcome_text`**

- Old: Player chose clean sotogawa 8m (SAFE!), dodging Shimocha's 5p/8p Ippatsu bomb. Shimocha later won by Tsumo on 8p for 5,200.
- New: Player chose clean sotogawa 8m (safe), avoiding Shimocha's 5p/8p Ippatsu wait. Shimocha later won by Tsumo on 8p for 5,200.

**`.chart.svg.footnote`**

- Old: Even when BOTH sides of 5p were cut early, 5p still has two ryanmen sides (34p & 67p) plus 46p kanchan: outer sotogawa only has one.
- New: Even when both sides of 5p were cut early, 5p still has two ryanmen sides (34p & 67p) plus 46p kanchan: outer sotogawa only has one.

**`.chart.controls`**

- Old: Same-hand paired comparison holding BOTH a both-sides early-tedashi 4/5/6 AND a clean early-tedashi outer sotogawa 1–3/7–9, non-dora, non-genbutsu, ≥2 unseen connectors.
- New: Same-hand paired comparison holding both a both-sides early-tedashi 4/5/6 and a clean early-tedashi outer sotogawa 1–3/7–9, non-dora, non-genbutsu, ≥2 unseen connectors.

**`.chart.table_rule`**

- Old: Use both-sides bracketing to choose BETWEEN central tiles, NEVER cut a both-sides 4/5/6 (~7.1%) over a clean outer sotogawa 1–3/7–9 (~4.9%).
- New: Use both-sides bracketing to choose between central tiles; never cut a both-sides 4/5/6 (~7.1%) over a clean outer sotogawa 1–3/7–9 (~4.9%).

## WWYD 17 (q83_ankan_vs_riichi_trap)

24 changes

**`.meta.title`**

- Old: Ankan vs. Opponent Riichi Trap (Gifting Kan-Dora + Ura)
- New: Ankan vs. Opponent Riichi Trap (Giving Kan-Dora + Ura)

**`.meta.difficulty_reason`**

- Old: Clear kan discipline rule: skip Ankan at 1-shanten against an active Riichi when genbutsu 3m keeps 1-shanten cleanly.
- New: Clear Kan discipline rule: skip Ankan at 1-shanten against an active Riichi when genbutsu 3m keeps 1-shanten cleanly.

**`.question.guided_hint`**

- Old: When your opponent is ALREADY in Riichi and you are still 1-shanten, who gets BOTH the new kan-dora AND the extra ura-dora?
- New: When your opponent is already in Riichi and you are still 1-shanten, who gets both the new kan-dora and the extra ura-dora?

**`.reveal.verdict_sub`**

- Old: Ankan against an active Riichi averages −248.1 pts EV (win rate crashes to 14.58%)!
- New: Ankan against an active Riichi averages −248.1 pts EV (win rate falls to 14.58%).

**`.reveal.trap_label`**

- Old: A (Ankan 6m): hands the Riichi player BOTH a kan-dora AND an extra ura-dora!
- New: A (Ankan 6m): hands the Riichi player both a kan-dora and an extra ura-dora

**`.reveal.spotlights[0].title`**

- Old: 2× Dora Exposure Gifted to Riichi
- New: 2× Dora Exposure Given to Riichi

**`.reveal.spotlights[0].body`**

- Old: Flipping a kan-dora while only 1-shanten against an active Riichi grants the Riichi player BOTH the visible kan-dora AND an extra hidden ura-dora, while you win just 14.58% of the time.
- New: Flipping a kan-dora while only 1-shanten against an active Riichi grants the Riichi player both the visible kan-dora and an extra hidden ura-dora, while Player wins just 14.58% of the time.

**`.reveal.spotlights[2].title`**

- Old: Real-Game Kan-Dora Backfire!
- New: Real-Game Kan-Dora Cost

**`.reveal.spotlights[2].body`**

- Old: In the actual game, Player called Ankan 6m, flipping 3p (kan-dora 4p) directly into Toimen's hand, turning Toimen's Tsumo 2 draws later into 5,200!
- New: In the actual game, Player declared Ankan 6m, flipping 3p (kan-dora 4p) directly into Toimen's hand, turning Toimen's Tsumo 2 draws later into 5,200.

**`.reveal.hidden_hands[0].value_badge`**

- Old: Ankan 6m flipped 3p → kan-dora 4p hit Toimen for 5,200!
- New: Ankan 6m flipped 3p → kan-dora 4p hit Toimen for 5,200

**`.reveal.outcome_text`**

- Old: Player greedily declared Ankan 6m, flipping 3p (kan-dora 4p, directly hitting Toimen's 4p!). Two turns later Toimen Tsumo'd 9p for 5,200 (+2,000 extra from Player's gifted kan-dora, costing Dealer −2,600)!
- New: Player declared Ankan 6m, flipping 3p (kan-dora 4p, matching Toimen's 4p). Two turns later Toimen won by Tsumo on 9p for 5,200 (+2,000 extra from Player's kan-dora, costing Dealer −2,600).

**`.reveal.stat_preview.sub`**

- Old: Contrast with Ankan Self-In-Riichi: +3,501.3 pts EV (39.79% win!)
- New: Contrast with Ankan Self-In-Riichi: +3,501.3 pts EV (39.79% win)

**`.chart.slide_title`**

- Old: Kan EV Discipline: Ankan vs. Riichi Crashes to −248 pts (14.6% Win) vs. +3,501 Self-In-Riichi
- New: Kan EV Discipline: Ankan vs. Riichi Falls to −248 pts (14.6% Win) vs. +3,501 Self-In-Riichi

**`.chart.kpis[0].delta`**

- Old: 39.79% win!
- New: 39.79% win

**`.chart.kpis[2].delta`**

- Old: 14.58% win!
- New: 14.58% win

**`.chart.kpis[2].sub`**

- Old: n = 7,509 · Deal-in 12.32% · Gifts kan-dora + ura
- New: n = 7,509 · Deal-in 12.32% · Gives kan-dora + ura

**`.chart.svg.groups[0].rows[6].label`**

- Old: Ankan (vs. Riichi: TRAP!)
- New: Ankan (vs. Riichi: Trap)

**`.chart.svg.footnote`**

- Old: Average round results across 99,000 games: gifting an active Riichi a kan-dora + extra ura-dora destroys EV.
- New: Average round results across 99,000 games: giving an active Riichi a kan-dora + extra ura-dora turns EV negative.

**`.chart.controls`**

- Old: 99,000 balanced games (1,051,891 rounds across Houou, Throne & Jade) stratified by kan type and active Riichi status at the moment of declaration.
- New: 99,000 balanced games (1,051,891 rounds across Houou, Throne & Jade) stratified by Kan type and active Riichi status at the moment of declaration.

**`.chart.table_rule`**

- Old: Never declare Ankan when an opponent is already in Riichi and you are still 1-shanten or folding: flipping kan-dora + extra ura-dora for their Riichi averages −248 pts.
- New: Never declare Ankan when an opponent is already in Riichi and the hand is still 1-shanten or folding: flipping kan-dora + extra ura-dora for their Riichi averages −248 pts.

**`.cheatsheet.rule`**

- Old: Ankan prints +3,501 pts when YOU are sole Riichi, but bleeds −248 pts against an opponent's Riichi.
- New: Ankan gains +3,501 pts when you are the sole Riichi, but loses −248 pts against an opponent's Riichi.

**`.reveal.hidden_hands[1].role_tag`**

- Old: (none)
- New: SHIMOCHA · SOUTH (2ND) · DAMA

**`.reveal.hidden_hands[1].wait_label`**

- Old: (none)
- New: KANCHAN WAIT (NO YAKU)

**`.reveal.hidden_hands[1].value_badge`**

- Old: (none)
- New: Dama on 3m with no yaku: cannot win by Ron on it, only by Tsumo

## WWYD 18 (q79_wide_ukeire_pass_katagari)

20 changes

**`.question.brief[1]`**

- Old: Kamicha just discarded 9s. Calling Chi 9s (with 78s) forces discarding musuji dora 8p to enter a 1-out katagari wait (6s has NO yaku; only 1 live C remains since Toimen discarded C on Turn 1).
- New: Kamicha just discarded 9s. Calling Chi 9s (with 78s) forces discarding musuji dora 8p to enter a 1-out katagari wait (6s has no yaku; only 1 live Chun remains since Toimen discarded Chun on Turn 1).

**`.question.brief[2]`**

- Old: Passing leaves an ultra-wide 1-shanten (25 live improving copies across 6p–9p, 4s–9s, and C, plus full fold flexibility). Call Chi 9s or Pass?
- New: Passing leaves an ultra-wide 1-shanten (25 live improving copies across 6p–9p, 4s–9s, and Chun, plus full fold flexibility). Call Chi 9s or Pass?

**`.question.guided_hint`**

- Old: Check what happens to calling's win advantage when passing leaves 13+ ukeire AND calling forces a dangerous musuji cut into a katagari wait (only 1 wait has yaku).
- New: Check what happens to calling's win advantage when passing leaves 13+ ukeire and calling forces a dangerous musuji cut into a katagari wait (only 1 wait has yaku).

**`.question.options[0].subtitle`**

- Old: Enters 6s/C katagari (only 1 live scoring out!)
- New: Enters 6s/Rd katagari (only 1 live scoring out)

**`.reveal.verdict_sub`**

- Old: Wide 13+ ukeire slashes calling's win gain by −5.6 to −10.7 pp, and katagari risky calls bleed deal-ins!
- New: Wide 13+ ukeire lowers calling's win gain by −5.6 to −10.7 pp, and risky katagari calls add deal-ins.

**`.reveal.trap_label`**

- Old: A (Chi 9s): pushes dora musuji 8p straight into Toimen's 12,000 Haneman for a 1-out katagari wait!
- New: A (Chi 9s): pushes dora musuji 8p straight into Toimen's 12,000 Haneman for a 1-out katagari wait

**`.reveal.spotlights[0].body`**

- Old: After Chi 789s, 8p is the only tenpai discard, pushing a live dora musuji directly into Toimen's pinzu wait!
- New: After Chi 789s, 8p is the only tenpai discard, pushing a live dora musuji directly into Toimen's Pinzu wait.

**`.reveal.spotlights[1].title`**

- Old: Katagari Trap: Only 1 Live Scoring Out
- New: Katagari Wait: Only 1 Live Scoring Out

**`.reveal.spotlights[1].body`**

- Old: Toimen discarded Chun on Turn 1 and Shimocha holds none, leaving just 1 live C while 6s has ZERO yaku! Katagari non-genbutsu calls drop win gain to +10.8–15.9 pp while still paying +10–17 pp deal-ins.
- New: Toimen discarded Chun on Turn 1 and Shimocha holds none, leaving just 1 live Chun while 6s has zero yaku. Katagari non-genbutsu calls drop win gain to +10.8–15.9 pp while still paying +10–17 pp deal-ins.

**`.reveal.spotlights[2].body`**

- Old: Already holding 3 complete melds (234s, 444m, 678s) + CC + 6s + 8p, passing retains 25 live improving copies (or clean folding). On 13+ ukeire hands, calling loses 5.6–10.7 pp of win advantage!
- New: Already holding 3 complete melds (234s, 444m, 678s) + Rd Rd + 6s + 8p, passing retains 25 live improving copies (or clean folding). On 13+ ukeire hands, calling loses 5.6–10.7 pp of win advantage.

**`.reveal.hidden_hands[0].value_badge`**

- Old: 8p deals straight into Riichi Pinfu Aka Dora (8,000–12,000)!
- New: 8p deals into Riichi, Pinfu, aka dora, Dora (8,000–12,000)

**`.reveal.outcome_text`**

- Old: Player wisely PASSED 9s and folded 4m, dodging an instant 8,000–12,000 deal-in on dora 8p into Toimen's 5p–8p Haneman (Toimen later Tsumo'd 5p for 3,000 from Player instead of a direct hit)!
- New: Player passed 9s and folded 4m, avoiding an 8,000–12,000 deal-in on dora 8p into Toimen's 5p–8p Haneman (Toimen later won by Tsumo on 5p, taking 3,000 from Player instead of a direct hit).

**`.reveal.stat_preview.headline`**

- Old: Wide 13+ Ukeire Cuts Call Win Gain by −5.6 to −10.7 pp
- New: Wide 13+ Ukeire Lowers Call Win Gain by −5.6 to −10.7 pp

**`.chart.slide_title`**

- Old: Wide 13+ Ukeire Slashes Call Win Advantage (−5.6 to −10.7 pp), Especially on Katagari Waits
- New: Wide 13+ Ukeire Lowers Call Win Advantage (−5.6 to −10.7 pp), Especially on Katagari Waits

**`.chart.svg.legend[0].label`**

- Old: Narrow 0–5 Ukeire (Huge Call Boost)
- New: Narrow 0–5 Ukeire (Large Call Gain)

**`.chart.svg.legend[1].label`**

- Old: Wide 13+ Ukeire (Call Edge Collapses)
- New: Wide 13+ Ukeire (Call Edge Shrinks)

**`.chart.svg.groups[0].rows[1].label`**

- Old: Wide 13+ Ukeire (Pass!)
- New: Wide 13+ Ukeire (Pass)

**`.chart.svg.groups[1].rows[1].label`**

- Old: Wide 13+ Ukeire (Pass!)
- New: Wide 13+ Ukeire (Pass)

**`.chart.svg.groups[2].rows[1].label`**

- Old: Wide 13+ Ukeire (Pass!)
- New: Wide 13+ Ukeire (Pass)

**`.chart.svg.footnote`**

- Old: Katagari risky calls further slash win gain to +10.8–15.9 pp while paying the same +9.8–17.0 pp extra deal-in risk.
- New: Katagari risky calls further lower win gain to +10.8–15.9 pp while paying the same +9.8–17.0 pp extra deal-in risk.

## WWYD 19 (q92_south_1st_vs_2nd_riichi)

30 changes

**`.meta.title`**

- Old: All-Last 1st (+2,000) vs. 2nd's Riichi: Push Saves 1st +89 pp!
- New: All-Last 1st (+2,000) vs. 2nd's Riichi: Push Saves 1st +89 pp

**`.meta.difficulty_reason`**

- Old: Clear All-Last push/fold: leading 2nd-place Dealer Riichi by +2,000 on 0 left with a +12,600 4th cushion, pushing suji+1C 1p saves 1st by +85 to +94 pp.
- New: Clear All-Last push/fold: leading 2nd-place Dealer Riichi by +2,000 on 0 left with a +12,600 4th cushion, pushing suji + one-chance 1p saves 1st by +85 to +94 pp.

**`.question.brief[0]`**

- Old: South 4 (ALL LAST!), Turn 18: 0 LIVE TILES LEFT (FINAL DISCARD!). Player (North, 1st, 29,100) leads 2nd-place Shimocha Dealer (East, 27,100, RIICHI Turn 13!) by ONLY 2,000 pts, with a huge +12,600 cushion over 4th (16,500).
- New: South 4 (All Last), Turn 18: 0 live tiles left (final discard). Player (North, 1st, 29,100) leads 2nd-place Shimocha Dealer (East, 27,100, Riichi Turn 13) by only 2,000 pts, with a +12,600 cushion over 4th (16,500).

**`.question.brief[1]`**

- Old: Player has Chi 234m and just drew 1p: cutting post-Riichi genbutsu 2s breaks tenpai, handing 2nd-place Dealer a 3,000–4,000 noten bappu swing and surrendering 1st place!
- New: Player has Chi 234m and just drew 1p: cutting post-Riichi genbutsu 2s breaks tenpai, handing 2nd-place Dealer a 3,000–4,000 noten bappu swing and giving up 1st place.

**`.question.brief[2]`**

- Old: Notice 1p is BOTH suji (4p passed post-Riichi by Toimen) AND one-chance (3 out on 2p!). Push suji+1C 1p or fold genbutsu 2s?
- New: Notice 1p is both suji (4p passed post-Riichi by Toimen) and one-chance (3 out on 2p). Push suji + one-chance 1p or fold genbutsu 2s?

**`.question.guided_focus.tag`**

- Old: ALL LAST · +2,000 OVER 2ND RIICHI · SUJI+1C 1p
- New: +2,000 OVER 2ND RIICHI · SUJI + ONE-CHANCE 1p

**`.question.guided_hint`**

- Old: 2nd-place Dealer is guaranteed tenpai in Riichi and trails by only 2,000 pts: compare your 1st-place survival when pushing suji+1C 1p vs folding genbutsu 2s!
- New: 2nd-place Dealer is guaranteed tenpai in Riichi and trails by only 2,000 pts: compare your 1st-place survival when pushing suji + one-chance 1p vs folding genbutsu 2s.

**`.question.options[0].subtitle`**

- Old: 100% safe (post-Riichi), breaks tenpai (drops behind 2nd!)
- New: 100% safe (post-Riichi), breaks tenpai (drops behind 2nd)

**`.question.options[1].subtitle`**

- Old: 4p post-Riichi + 3 out on 2p · keeps 1s–4s–7s tenpai!
- New: 4p post-Riichi + 3 out on 2p · keeps 1s–4s–7s tenpai

**`.reveal.verdict_sub`**

- Old: Leading 2nd's Riichi by <3,000 on the final discard, pushing saves 1st place by +84.9 to +93.7 pp!
- New: Leading 2nd's Riichi by <3,000 on the final discard, pushing saves 1st place by +84.9 to +93.7 pp.

**`.reveal.trap_label`**

- Old: A (Fold 2s): hands 2nd-place Dealer a guaranteed +3,000/+4,000 draw swing right past you into 1st!
- New: A (Fold 2s): hands 2nd-place Dealer a guaranteed +3,000/+4,000 draw swing past Player into 1st.

**`.reveal.spotlights[0].body`**

- Old: Folding genbutsu 2s guarantees paying at least −1,000/−1,500 while 2nd collects +1,000/+1,500/+3,000: wiping out your +2,000 lead ~100% of the time!
- New: Folding genbutsu 2s guarantees paying at least −1,000/−1,500 while 2nd collects +1,000/+1,500/+3,000: erasing Player's +2,000 lead ~100% of the time.

**`.reveal.spotlights[1].title`**

- Old: 1p Is BOTH Suji (4p) AND One-Chance (Three 2p!)
- New: 1p Is Both Suji (4p) and One-Chance (Three 2p)

**`.reveal.spotlights[1].body`**

- Old: Toimen discarded 4p after Shimocha's Turn 13 Riichi AND 3 copies of 2p are out in ponds! Pushing suji/kabe/1C here preserves 1st place by +84.9 pp (Houou), +93.7 pp (Throne), and +89.2 pp (Jade)!
- New: Toimen discarded 4p after Shimocha's Turn 13 Riichi and 3 copies of 2p are out in ponds. Pushing suji/kabe/one-chance here preserves 1st place by +84.9 pp (Houou), +93.7 pp (Throne), and +89.2 pp (Jade).

**`.reveal.spotlights[2].title`**

- Old: Huge +12,600 Cushion + Irrelevant Furiten on 0 Left
- New: +12,600 Cushion + Irrelevant Furiten on 0 Left

**`.reveal.spotlights[2].body`**

- Old: Although Player's 1s–4s–7s wait is furiten (from Player's Turn 5–6 7s discards), furiten is completely irrelevant with 0 live tiles left in the wall: nobody can draw again, and it collects the exact same Exhaustive Draw tenpai! With a +12,600 cushion over 4th (4th-place impact is tiny: −1.3 to +4.7 pp), pushing B (1p) defends 1st ~90% of the time (whereas A (2s) drops behind 2nd)!
- New: Although Player's 1s–4s–7s wait is furiten (from Player's Turn 5–6 7s discards), furiten is irrelevant with 0 live tiles left in the wall: nobody can draw again, and it collects the same Exhaustive Draw tenpai payment. With a +12,600 cushion over 4th (4th-place impact: −1.3 to +4.7 pp), pushing B (1p) defends 1st ~90% of the time (whereas A (2s) drops behind 2nd).

**`.reveal.hidden_hands[0].value_badge`**

- Old: Suji+1C 1p passes cleanly! 4-way Tenpai Draw holds 1st!
- New: Suji + one-chance 1p passes. 4-way tenpai draw holds 1st

**`.reveal.outcome_text`**

- Old: Player pushed suji + one-chance 1p cleanly into a 4-way Exhaustive Draw (0-pt swing), preserving Player's +2,000 lead in 1st place (29,100 vs 27,100), whereas folding 2s would have dropped Player to 3rd!
- New: Player pushed suji + one-chance 1p into a 4-way Exhaustive Draw (0-pt swing), preserving Player's +2,000 lead in 1st place (29,100 vs 27,100), whereas folding 2s would have dropped Player to 3rd.

**`.reveal.stat_preview.headline`**

- Old: 1st (<3,000 Ahead) vs. 2nd's Riichi: Push Saves 1st by +84.9 to +93.7 pp!
- New: 1st (<3,000 Ahead) vs. 2nd's Riichi: Push Saves 1st by +84.9 to +93.7 pp

**`.chart.slide_title`**

- Old: South 1st (<3,000 Lead) Final Discard: Pushing vs. 2nd's Riichi Preserves 1st by +85–+94 pp!
- New: South 1st (<3,000 Lead) Final Discard: Pushing vs. 2nd's Riichi Preserves 1st by +85–+94 pp

**`.chart.svg.legend[0].label`**

- Old: When 2nd Declared Riichi (MASSIVE PUSH!)
- New: When 2nd Declared Riichi (Large Gain)

**`.chart.svg.groups[0].rows[0].label`**

- Old: vs 2nd Riichi (THIS SPOT)
- New: vs 2nd Riichi (This Spot)

**`.chart.svg.groups[0].rows[0].tag`**

- Old: SAVES 1ST!
- New: SAVES 1ST

**`.chart.svg.groups[1].rows[0].label`**

- Old: vs 2nd Riichi (THIS SPOT)
- New: vs 2nd Riichi (This Spot)

**`.chart.svg.groups[1].rows[0].tag`**

- Old: SAVES 1ST!
- New: SAVES 1ST

**`.chart.svg.groups[2].rows[0].label`**

- Old: vs 2nd Riichi (THIS SPOT)
- New: vs 2nd Riichi (This Spot)

**`.chart.svg.groups[2].rows[0].tag`**

- Old: SAVES 1ST!
- New: SAVES 1ST

**`.chart.table_rule`**

- Old: In South 1st (<3,000 ahead of 2nd) on the final discard facing 2nd's Riichi, push suji/kabe/one-chance to keep tenpai: preserving 1st place by +85 to +94 pp!
- New: In South 1st (<3,000 ahead of 2nd) on the final discard facing 2nd's Riichi, push suji/kabe/one-chance to keep tenpai: preserving 1st place by +85 to +94 pp.

**`.chart.caveat`**

- Old: Only hesitate if 4th is dangerously close (a deal-in drops you to 4th) AND your only tenpai cut is a raw dora central musuji.
- New: Only hesitate if 4th is dangerously close (a deal-in drops you to 4th) and your only tenpai cut is a raw dora central musuji.

**`.cheatsheet.rule`**

- Old: South 1st (<3,000 ahead) vs 2nd's Riichi on last tile: push suji/1C to preserve 1st (+85–+94 pp).
- New: South 1st (<3,000 ahead) vs 2nd's Riichi on last tile: push suji/one-chance to preserve 1st (+85–+94 pp).

## WWYD 20 (q03_morohikkake_suji)

15 changes

**`.question.guided_hint`**

- Old: Both 8s and 8p are suji to a discarded 5: compare WHEN 5s vs. *5p was cut. Which 3-tile shape drops 5 on Riichi declaration to set a kanchan trap?
- New: Both 8s and 8p are suji to a discarded 5: compare when 5s vs. *5p was cut. Which 3-tile shape discards 5 on Riichi declaration to set a kanchan trap?

**`.reveal.trap_label`**

- Old: B (Riichi-tile suji 8p): 5.7× kanchan spike! · C (Musuji 1s): ~5.84% baseline risk
- New: B (Riichi-tile suji 8p): 5.7× kanchan risk · C (Musuji 1s): ~5.84% baseline risk

**`.reveal.spotlights[0].body`**

- Old: Cutting *5p tedashi as the Riichi tile often breaks 579p (or 345579p), spiking 8p kanchan risk 5.7× (5.26% vs. 0.92% in Houou!).
- New: Cutting *5p tedashi as the Riichi tile often breaks 579p (or 345579p), raising 8p kanchan risk 5.7× (5.26% vs. 0.92% in Houou).

**`.reveal.spotlights[1].body`**

- Old: Turn-3 5s was discarded well before tenpai, so 8s carries normal 2.90% suji risk, AND Player holds an 8s pair for 2 guaranteed folding turns.
- New: Turn-3 5s was discarded well before tenpai, so 8s carries normal 2.90% suji risk, and Player holds an 8s pair for 2 guaranteed folding turns.

**`.reveal.spotlights[2].body`**

- Old: Neither 7p nor 9p has 4 out, so 79p kanchan is completely live against B (8p, 6.71%). Meanwhile C (musuji 1s) leaves 23s ryanmen wide open (~5.84% deal-in / 6.67% wait in 99,000 Balanced Games) even though it keeps 1-shanten. Cut paired earlier suji A (8s)!
- New: Neither 7p nor 9p has 4 out, so 79p kanchan is completely live against B (8p, 6.71%). Meanwhile C (musuji 1s) leaves 23s ryanmen open (~5.84% deal-in / 6.67% wait in 99,000 Balanced Games) even though it keeps 1-shanten. Cut paired earlier suji A (8s).

**`.reveal.hidden_hands[0].value_badge`**

- Old: Riichi · 0p (340579p → cut *5p!)
- New: Riichi · 0p (340579p → cut *5p)

**`.reveal.outcome_text`**

- Old: Player folded 8s twice on turns 8–9 without ever touching 8p, dodging South's exact 79p → 8p morohikkake kanchan and escaping to Exhaustive Draw (−1,500 noten).
- New: Player discarded 8s twice on turns 8–9 without touching 8p, avoiding South's exact 79p → 8p morohikkake kanchan and reaching Exhaustive Draw (−1,500 noten).

**`.reveal.stat_preview.sub`**

- Old: +3.81 pp · kanchan jumps 5.26% vs. 0.92% (5.7×!)
- New: +3.81 pp · kanchan 5.26% vs. 0.92% (5.7×)

**`.chart.svg.groups[0].subtitle`**

- Old: n = 8,820 pairs · Kanchan surge 5.7×
- New: n = 8,820 pairs · Kanchan risk 5.7×

**`.chart.svg.groups[1].subtitle`**

- Old: n = 7,311 pairs · Kanchan surge 5.0×
- New: n = 7,311 pairs · Kanchan risk 5.0×

**`.chart.svg.groups[2].subtitle`**

- Old: n = 30,032 pairs · Kanchan surge 6.4×
- New: n = 30,032 pairs · Kanchan risk 6.4×

**`.chart.svg.groups[3].subtitle`**

- Old: n = 2,270 pairs · 0.00% kanchan (terminals immune!)
- New: n = 2,270 pairs · 0.00% kanchan (terminals immune)

**`.chart.svg.footnote`**

- Old: Rank 3/7 shows the same surge (+2.96 to +4.76 pp); only 1/9 terminals are structurally immune to morohikkake kanchan.
- New: Rank 3/7 shows the same rise (+2.96 to +4.76 pp); only 1/9 terminals are structurally immune to morohikkake kanchan.

**`.chart.table_rule`**

- Old: Never treat Riichi-tile suji 2/8 or 3/7 as equal to earlier suji: cut earlier suji first (2.3× safer), unless 1/3 or 7/9 kabe kills the kanchan.
- New: Never treat Riichi-tile suji 2/8 or 3/7 as equal to earlier suji: cut earlier suji first (2.3× safer), unless 1/3 or 7/9 kabe rules out the kanchan.

**`.chart.caveat`**

- Old: Rank 1/9 is structurally immune (1.41% Riichi-tile vs 2.20% earlier in Houou; 0.00% kanchan) because terminals cannot form kanchan waits: do not over-fear 1/9 Riichi-tile suji! Raw non-suji 1/9 (like 1s) is far worse at 5.84% deal-in / 6.67% wait (99,000 Balanced Games pooled).
- New: Rank 1/9 is structurally immune (1.41% Riichi-tile vs 2.20% earlier in Houou; 0.00% kanchan) because terminals cannot form kanchan waits: do not over-fear 1/9 Riichi-tile suji. Raw non-suji 1/9 (like 1s) is far worse at 5.84% deal-in / 6.67% wait (99,000 Balanced Games pooled).

## WWYD 21 (q55_late_terminal_vs_middle_tanki)

15 changes

**`.meta.difficulty_reason`**

- Old: Late-game Chiitoitsu tanki inversion: 1-gire terminal 9s (2 live) beats shonpai middle 5s (3 live) by 4.4x EV.
- New: Late-game Chiitoi tanki inversion: 1-gire terminal 9s (2 live) beats shonpai middle 5s (3 live) by 4.4x EV.

**`.question.brief[0]`**

- Old: East 2, Turn 12 (25 left). Tied at 25,000, Player draws 9s for closed Chiitoitsu Aka 1 (0m) tenpai against Toimen’s 2-meld open hand.
- New: East 2, Turn 12 (25 left). Tied at 25,000, Player draws 9s for closed Chiitoi tenpai with aka 0m against Toimen's 2-meld open hand.

**`.question.guided_hint`**

- Old: Shimocha discarded 9s on Turn 4 (1-gire = 2 live), while 5s is still shonpai (3 live) on Turn 12. Which tile gets held inside opponent sequences vs. tossed against Riichi?
- New: Shimocha discarded 9s on Turn 4 (1-gire = 2 live), while 5s is still shonpai (3 live) on Turn 12. Which tile gets held inside opponent sequences vs. discarded against Riichi?

**`.reveal.verdict_sub`**

- Old: Turn 12+ 2-live terminal 1/9 wins 32.8% (+1,744 EV) vs. 18.4% (+398 EV) for 3-live middle 5!
- New: Turn 12+ 2-live terminal 1/9 wins 32.8% (+1,744 EV) vs. 18.4% (+398 EV) for 3-live middle 5.

**`.reveal.trap_label`**

- Old: A (Wait on shonpai 3-live 5s): 4.4× worse avg EV, and Dealer holds 0s + 5s!
- New: A (Wait on shonpai 3-live 5s): 4.4× worse avg EV, and Dealer holds 0s + 5s.

**`.reveal.spotlights[0].body`**

- Old: Terminals sit on the outside edge of sequences and rarely fit Tanyao hands; once one 9s is already out (Shimocha T4), opponents happily pitch another 9s when folding or pushing.
- New: Terminals sit on the outside edge of sequences and rarely fit Tanyao hands; once one 9s is already out (Shimocha T4), opponents readily discard another 9s when folding or pushing.

**`.reveal.spotlights[1].body`**

- Old: Middle 5 tiles connect to 3–4–5–6–7 sequences and hold aka 5 value: opponents lock them inside melds AND refuse to cut raw 5s against Riichi (18.4% win, +398 EV!).
- New: Middle 5 tiles connect to 3–4–5–6–7 sequences and hold aka 5 value: opponents lock them inside melds and refuse to cut raw 5s against Riichi (18.4% win, +398 EV).

**`.reveal.hidden_hands[0].role_tag`**

- Old: SHIMOCHA · EAST DEALER · HOLDING 0s 5s AND 9s!
- New: SHIMOCHA · EAST DEALER · HOLDING 0s 5s AND 9s

**`.reveal.hidden_hands[0].value_badge`**

- Old: Holds 0s + 5s (locking 5s!) and tosses 9s into Player’s Riichi!
- New: Holds 0s + 5s (locking 5s) and discards 9s into Player's Riichi

**`.reveal.outcome_text`**

- Old: Player cut shonpai 5s and declared Riichi on 1-gire terminal 9s. Shimocha (who had locked two 5s in hand!) opened up to push and discarded 9s straight into Player's 6,400-pt Ron (Riichi, Chiitoitsu, Aka 0m, Uradora)!
- New: Player cut shonpai 5s and declared Riichi on 1-gire terminal 9s. Shimocha (holding two 5s) opened up to push and discarded 9s into Player's 6,400-pt Ron (Riichi, Chiitoi, aka 0m, Ura-dora).

**`.chart.kpis[1].sub`**

- Old: Visibility inversion applies to terminals too!
- New: Visibility inversion applies to terminals too

**`.chart.svg.groups[0].rows[0].tag`**

- Old: +1,744 EV (4.4×!)
- New: +1,744 EV (4.4×)

**`.chart.controls`**

- Old: 2024–2026 Riichi tanki study (2,604,187 games / 20,266,822 Riichis across Houou, Throne & Jade), split by turn range, tile rank, and live outs. Equal hand yaku (non-Tanyao Chiitoitsu).
- New: 2024–2026 Riichi tanki study (2,604,187 games / 20,266,822 Riichis across Houou, Throne & Jade), split by turn range, tile rank, and live outs. Equal hand yaku (non-Tanyao Chiitoi).

**`.chart.table_rule`**

- Old: On suited tanki waits from Turn 7+, always take an outer 1-gire terminal (1/9) over a shonpai middle 4/5/6, even with 1 fewer live out!
- New: On suited tanki waits from Turn 7+, always take an outer 1-gire terminal (1/9) over a shonpai middle 4/5/6, even with 1 fewer live out.

**`.cheatsheet.rule`**

- Old: Turn 12+ suited tanki: 2-live terminal 1/9 crushes 3-live middle 5 (4.4× EV).
- New: Turn 12+ suited tanki: 2-live terminal 1/9 beats 3-live middle 5 (4.4× EV).

## WWYD 22 (q31_half_suji_sotogawa_1c)

36 changes

**`.meta.title`**

- Old: Half-Suji + Early Tedashi + 1-Chance
- New: Half-Suji + Early Tedashi + One-Chance

**`.question.brief[0]`**

- Old: South 1, 0 Honba, Turn 11 (27 left). Player (West, 3rd, 22,000) is 2-shanten with ZERO genbutsu, ZERO full suji, and ZERO honors against Kamicha (South, 1st, 32,500), who declared Riichi on Turn 8 (*9p).
- New: South 1, 0 Honba, Turn 11 (27 left). Player (West, 3rd, 22,000) is 2-shanten with zero genbutsu, zero full suji, and zero honors against Kamicha (South, 1st, 32,500), who declared Riichi on Turn 8 (*9p).

**`.question.brief[1]`**

- Old: Player holds THREE identical shonpai central half-suji pairs (2 in hand, 2 live each): 6m (9m passed), 6s (9s passed), and 6p (*9p passed).
- New: Player holds three identical shonpai central half-suji pairs (2 in hand, 2 live each): 6m (9m passed), 6s (9s passed), and 6p (*9p passed).

**`.question.brief[2]`**

- Old: Now check the OPEN 45 side of 6p: Kamicha cut early 5p from hand on Turn 6 (first simple!), and THREE 5p are out on table (1 live)! Which half-suji 6 pair do you break? Dora is West (W).
- New: Now check the open 45 side of 6p: Kamicha cut an early 5p from hand on Turn 6 (first simple), and three 5p are out on table (1 live). Which half-suji 6 pair do you break? Dora is West.

**`.question.guided_focus.tag`**

- Old: *9p HALF-SUJI + EARLY 5p + 3x 5p (1C)!
- New: *9p HALF-SUJI + EARLY 5p + 3x 5p OUT

**`.question.guided_hint`**

- Old: All three rank-6 pairs (6m, 6s, 6p) look like scary central half-suji tiles (~8.3%): EXCEPT 6p's open 45p side is shielded by Kamicha's early 5p tedashi AND one-chance (3 out, 1 live on 5p)!
- New: All three rank-6 tiles (6m, 6s, 6p) look like ordinary half-suji (~8.3%). Check the open ryanmen side of each one: early tedashi and how many connectors are already out.

**`.question.options[2].subtitle`**

- Old: Half-suji *9p + early 5p + 1C, shonpai pair (2 live)
- New: Half-suji *9p + early 5p + one-chance, shonpai (2 live)

**`.reveal.verdict_sub`**

- Old: Central C (6p, half-suji + early 5p + 1C) plunges to 2.45%, crushing ordinary half-suji A (6m) & B (6s) (8.30%) by 3.4×!
- New: Central C (6p, half-suji + early 5p + one-chance) drops to 2.45%, 3.4× safer than ordinary half-suji A (6m) & B (6s) (8.30%).

**`.reveal.trap_label`**

- Old: A (6m, ordinary half-suji), deals directly into Kamicha's 45m -> 3m–6m Pinfu!
- New: A (6m, ordinary half-suji): deals into Kamicha's 45m -> 3m–6m Pinfu.

**`.reveal.spotlights[0].title`**

- Old: Early 5p Tedashi + 3 Out (1 Live) 5p Shields the Open Side!
- New: Early 5p Tedashi + 3 Out (1 Live) 5p Shields the Open Side

**`.reveal.spotlights[0].body`**

- Old: Kamicha cut 5p from hand on Turn 6 (first simple!), and Toimen cut two more 5p on Turns 9–10 (3 out, 1 live!). That slashes 45p ryanmen odds on 6p!
- New: Kamicha cut 5p from hand on Turn 6 (first simple), and Toimen cut two more 5p on Turns 9–10 (3 out, 1 live). That sharply lowers 45p ryanmen odds on 6p.

**`.reveal.spotlights[1].body`**

- Old: With *9p genbutsu killing 78p ryanmen AND early 5p + 1C shielding 45p, central 6p plunges from 8.30% down to 2.45%, beating even full nakasuji (3.72%)!
- New: With *9p genbutsu ruling out 78p ryanmen and early 5p + one-chance shielding 45p, central 6p drops from 8.30% to 2.45%, beating even full nakasuji (3.72%).

**`.reveal.spotlights[2].title`**

- Old: Central 6p Is the #1 Safest Tile in the Hand!
- New: Central 6p Is the #1 Safest Tile in the Hand

**`.reveal.spotlights[2].body`**

- Old: Ordinary half-suji A (6m) and B (6s) leave 45m and 45s completely wide open (8.30%!). Breaking the 6p pair gives two turns of 2.45% defense and dodges Kamicha's 3m–6m wait cleanly.
- New: Ordinary half-suji A (6m) and B (6s) leave 45m and 45s fully open (8.30%). Breaking the 6p pair gives two turns of 2.45% defense and avoids Kamicha's 3m–6m wait.

**`.reveal.hidden_hands[0].wait_label`**

- Old: RYANMEN WAIT (OPEN SIDE!)
- New: RYANMEN WAIT (OPEN SIDE)

**`.reveal.hidden_hands[0].value_badge`**

- Old: 3m–6m Pinfu Wait (6m deals in; 6p passes!)
- New: 3m–6m Pinfu Wait (6m deals in; 6p passes)

**`.reveal.outcome_text`**

- Old: Player read the 5p x3 + *9p shield and cut 6p safely, dodging Kamicha's 3m–6m wait. On the very next draw Kamicha tsumoed 6m for 2,700 (Riichi + Tsumo + Pinfu).
- New: Player read the 5p x3 + *9p shield and cut 6p safely, avoiding Kamicha's 3m–6m wait. On the very next draw Kamicha won by Tsumo on 6m for 2,700 (Riichi + Tsumo + Pinfu).

**`.reveal.stat_preview.headline`**

- Old: Central 4/5/6 Half-Suji + Early Tedashi + 1C: 2.45% vs. 8.30%
- New: 4/5/6 Half-Suji + Early Tedashi + One-Chance: 2.45% vs. 8.30%

**`.reveal.stat_preview.sub`**

- Old: −5.85 pp (3.4× safer than half-suji; even beats full nakasuji 3.72%!)
- New: −5.85 pp (3.4× safer than half-suji; even beats full nakasuji 3.72%)

**`.chart.slide_title`**

- Old: Half-Suji 4/5/6 + Early Tedashi + One-Chance Plunges to 2.45%, Crushing Half-Suji (8.3%) & Even Full Nakasuji!
- New: Half-Suji 4/5/6 + Early Tedashi + One-Chance Drops to 2.45%, Beating Half-Suji (8.3%) & Even Full Nakasuji

**`.chart.kpis[0].delta`**

- Old: −5.85 pp (3.4× safer!)
- New: −5.85 pp (3.4× safer)

**`.chart.kpis[0].sub`**

- Old: n = 5,641 · Even beats full nakasuji (2.83% vs 3.72%)!
- New: n = 5,641 · Even beats full nakasuji (2.83% vs 3.72%)

**`.chart.kpis[1].delta`**

- Old: −5.19 pp (2.9× safer!)
- New: −5.19 pp (2.9× safer)

**`.chart.kpis[1].sub`**

- Old: n = 4,832 · Even beats full nakasuji (2.20% vs 4.04%)!
- New: n = 4,832 · Even beats full nakasuji (2.20% vs 4.04%)

**`.chart.kpis[2].delta`**

- Old: −5.97 pp (3.4× safer!)
- New: −5.97 pp (3.4× safer)

**`.chart.kpis[2].sub`**

- Old: n = 21,321 · Even beats full nakasuji (3.17% vs 3.45%)!
- New: n = 21,321 · Even beats full nakasuji (3.17% vs 3.45%)

**`.chart.svg.title`**

- Old: Central 4/5/6 Deal-In Rate: Half-Suji + Early Tedashi + 1C vs. Ordinary Half-Suji & Full Nakasuji
- New: Central 4/5/6 Deal-In Rate: Half-Suji + Early Tedashi + One-Chance vs. Ordinary Half-Suji & Full Nakasuji

**`.chart.svg.legend[0].label`**

- Old: Half-Suji + Early Tedashi + 1C (6p: CUT THIS!)
- New: Half-Suji + Early Tedashi + One-Chance (6p)

**`.chart.svg.legend[2].label`**

- Old: Ordinary Half-Suji 4/5/6 (6m/6s: OPEN SIDE!)
- New: Ordinary Half-Suji 4/5/6 (6m/6s: Open Side)

**`.chart.svg.groups[0].subtitle`**

- Old: Sealing one side by suji and the open side by early tedashi + 1C turns central 4/5/6 into elite defense
- New: Sealing one side by suji and the open side by early tedashi + one-chance makes central 4/5/6 a strong defense

**`.chart.svg.groups[0].rows[0].label`**

- Old: Houou · Half-Suji + Soto + 1C (6p)
- New: Houou · Half-Suji + Sotogawa + One-Chance (6p)

**`.chart.svg.groups[0].rows[3].label`**

- Old: Throne · Half-Suji + Soto + 1C (6p)
- New: Throne · Half-Suji + Sotogawa + One-Chance (6p)

**`.chart.svg.groups[0].rows[6].label`**

- Old: Jade · Half-Suji + Soto + 1C (6p)
- New: Jade · Half-Suji + Sotogawa + One-Chance (6p)

**`.chart.table_rule`**

- Old: Do not automatically fear a central 4/5/6 half-suji: when its open side is covered by Riichi's early tedashi + one-chance (3 out), it drops to ~2.5% and beats even full nakasuji!
- New: Do not automatically fear a central 4/5/6 half-suji: when its open side is covered by Riichi's early tedashi + one-chance (3 out), it drops to ~2.5% and beats even full nakasuji.

**`.chart.caveat`**

- Old: Requires RIICHI to have discarded the connector early from hand; if 3 copies came only from OTHER seats, half-suji stays ~7.9%!
- New: Requires Riichi to have discarded the connector early from hand; if 3 copies came only from other seats, half-suji stays ~7.9%.

**`.cheatsheet.rule`**

- Old: Half-suji 4/5/6 + early tedashi + 1C drops to ~2.5%: beats even full nakasuji!
- New: Half-suji 4/5/6 + early tedashi + one-chance: ~2.5%, beats even full nakasuji.

## WWYD 23 (q47_late_urasuji_keeps_sotogawa)

33 changes

**`.meta.title`**

- Old: Late Ura-Suji Does NOT Kill Early Sotogawa
- New: Late Ura-Suji Does Not Void Early Sotogawa

**`.question.brief[0]`**

- Old: East 3 (Turn 13, 22 left). Player (North, 2nd, 25,000) has 2 open dragon pons (C, F), 1-shanten, zero genbutsu and zero suji vs. Dealer Shimocha's Turn-12 Riichi (*8s).
- New: East 3 (Turn 13, 22 left). Player (North, 2nd, 25,000) has open Chun and Hatsu Pons, 1-shanten, zero genbutsu and zero suji vs. Dealer Shimocha's Turn-12 Riichi (*8s).

**`.question.brief[1]`**

- Old: Look at Dealer's Souzu cuts: Turn-4 6s tedashi (early sotogawa for 7s!), followed by Turn-12 *8s tedashi Riichi tile (ura-suji for 4s–7s!).
- New: Look at Dealer's Souzu cuts: Turn-4 6s tedashi (early sotogawa for 7s), followed by Turn-12 *8s tedashi Riichi tile (ura-suji for 4s–7s).

**`.question.brief[2]`**

- Old: Does Dealer's *8s ura-suji Riichi tile ruin your early 6s sotogawa on 7s, or does 7s still crush unprotected 7p and ura-suji 4s?
- New: Does Dealer's *8s ura-suji Riichi tile void your early 6s sotogawa on 7s, or is 7s still safer than unprotected 7p and ura-suji 4s?

**`.question.guided_hint`**

- Old: Unlike late matagi (cutting 5s/6s), cutting *8s ura-suji does NOT signal a retained 56s block. Does early 6s sotogawa survive a late *8s Riichi tile?
- New: Unlike late matagi (cutting 5s/6s), cutting *8s ura-suji does not signal a retained 56s block. Does early 6s sotogawa survive a late *8s Riichi tile?

**`.question.options[2].subtitle`**

- Old: Central musuji 4s (directly inside 4s–7s ura-suji!)
- New: Central musuji 4s (directly inside 4s–7s ura-suji)

**`.reveal.verdict_sub`**

- Old: Early 6s sotogawa SURVIVES late *8s ura-suji completely: B (7s, 3.19%) beats both A (7p) and central ura-suji C (4s)!
- New: Early 6s sotogawa holds after late *8s ura-suji: B (7s, 3.19%) beats both A (7p) and central ura-suji C (4s).

**`.reveal.trap_label`**

- Old: A (7p): deals straight into Dealer's 1p–4p–7p 3-sided Mangan!
- New: A (7p): deals into Dealer's 1p–4p–7p 3-sided Mangan.

**`.reveal.spotlights[0].title`**

- Old: Turn-4 6s Tedashi Keeps 7s Ultra-Safe
- New: Turn-4 6s Tedashi Keeps 7s Safe

**`.reveal.spotlights[0].body`**

- Old: Dealer cut 6s on Turn 4 and never touched 5s or 6s again: suppressing 56s ryanmen cleanly all the way to Turn 12!
- New: Dealer cut 6s on Turn 4 and never cut 5s or 6s again, suppressing 56s ryanmen all the way to Turn 12.

**`.reveal.spotlights[1].title`**

- Old: Why Late *8s Ura-Suji Does NOT Undo Early 6s
- New: Why Late *8s Ura-Suji Does Not Undo Early 6s

**`.reveal.spotlights[1].body`**

- Old: In fact, adding a late ura-suji declaration (*8s or *3s) to early 6s leaves 7s at 3.19% (Houou), 3.17% (Throne), and 3.74% (Jade), even slightly SAFER than early-only!
- New: In fact, adding a late ura-suji declaration (*8s or *3s) to early 6s leaves 7s at 3.19% (Houou), 3.17% (Throne), and 3.74% (Jade), even slightly safer than early-only.

**`.reveal.spotlights[2].title`**

- Old: Don't Panic Over Ura-Suji: Cut B (7s) Over A (7p) and C (4s)!
- New: Ura-Suji Is Not a Reason to Fold: Cut B (7s) Over A (7p) and C (4s)

**`.reveal.spotlights[2].body`**

- Old: Panicking at *8s and fleeing to unprotected A (7p) deals straight into Dealer's 23406p → 1p/4p/7p 3-sided Mangan, while central ura-suji C (4s, ~7.96%–9.21% with open 23s/56s waits) is over 2.5× riskier than early-6s-protected B (7s, 3.19%)!
- New: Switching at *8s to unprotected A (7p) deals into Dealer's 23406p → 1p/4p/7p 3-sided Mangan, while central ura-suji C (4s, ~7.96%–9.21% with open 23s/56s waits) is over 2.5× riskier than early-6s-protected B (7s, 3.19%).

**`.reveal.hidden_hands[0].value_badge`**

- Old: Riichi · Pinfu · 0p (23406p = 7,700–12,000!)
- New: Riichi · Pinfu · 0p (23406p = 7,700–12,000)

**`.reveal.outcome_text`**

- Old: Player didn't panic over Dealer's *8s ura-suji and cut 7s (SAFE!), dodging Dealer's 1p/4p/7p 3-sided wait and securing tenpai draw (+1,500).
- New: Player didn't panic over Dealer's *8s ura-suji and cut 7s, avoiding Dealer's 1p/4p/7p 3-sided wait and securing tenpai draw (+1,500).

**`.reveal.stat_preview.sub`**

- Old: −0.50 pp (zero undo!) · Throne 3.17% · Jade 3.74%
- New: −0.50 pp (no undo) · Throne 3.17% · Jade 3.74%

**`.chart.slide_title`**

- Old: Contrast: Late Ura-Suji Does NOT Undo Early Sotogawa (Stays 3.2%–3.7%!)
- New: Contrast: Late Ura-Suji Does Not Undo Early Sotogawa (Stays 3.2%–3.7%)

**`.chart.kpis[0].delta`**

- Old: −0.50 pp (sotogawa INTACT!)
- New: −0.50 pp (sotogawa intact)

**`.chart.kpis[0].sub`**

- Old: n = 2,864 (vs 9.55% late matagi!)
- New: n = 2,864 (vs 9.55% late matagi)

**`.chart.kpis[1].delta`**

- Old: −0.89 pp (sotogawa INTACT!)
- New: −0.89 pp (sotogawa intact)

**`.chart.kpis[1].sub`**

- Old: n = 5,856 (vs 8.34% late matagi!)
- New: n = 5,856 (vs 8.34% late matagi)

**`.chart.kpis[2].delta`**

- Old: −0.27 pp (sotogawa INTACT!)
- New: −0.27 pp (sotogawa intact)

**`.chart.kpis[2].sub`**

- Old: n = 36,037 (vs 7.10% late matagi!)
- New: n = 36,037 (vs 7.10% late matagi)

**`.chart.svg.legend[0].label`**

- Old: Early + Late Matagi (Erased!)
- New: Early + Late Matagi (Voided)

**`.chart.svg.groups[0].rows[0].tag`**

- Old: ERASED!
- New: VOIDED

**`.chart.svg.groups[0].rows[2].tag`**

- Old: INTACT!
- New: INTACT

**`.chart.svg.groups[1].rows[2].tag`**

- Old: INTACT!
- New: INTACT

**`.chart.svg.groups[2].rows[2].tag`**

- Old: INTACT!
- New: INTACT

**`.chart.svg.footnote`**

- Old: Key distinction: late matagi (5s/6s) signals a retained 56s block; late ura-suji (*8s/*3s) does not: early 6s sotogawa stays ~3.2%–3.7%!
- New: Key distinction: late matagi (5s/6s) signals a retained 56s block; late ura-suji (*8s/*3s) does not: early 6s sotogawa stays ~3.2%–3.7%.

**`.chart.table_rule`**

- Old: Separate late MATAGI (kills sotogawa!) from late URA-SUJI (keeps sotogawa intact at 3.2%–3.7%!), never abandon early 4/6 sotogawa over a *2/*7 or *8/*3 Riichi tile.
- New: Separate late matagi (voids sotogawa) from late ura-suji (keeps sotogawa intact at 3.2%–3.7%); never give up early 4/6 sotogawa over a *2/*7 or *8/*3 Riichi tile.

**`.chart.caveat`**

- Old: Only 7s (the outer sotogawa tile) enjoys this shield: inner 4s in the same ura-suji pair has NO sotogawa protection!
- New: Only 7s (the outer sotogawa tile) has this shield: inner 4s in the same ura-suji pair has no sotogawa protection.

**`.cheatsheet.rule`**

- Old: Late ura-suji (*8s/*3s) does NOT erase early 6s sotogawa (stays 3.19% Houou).
- New: Late ura-suji (*8s/*3s) does not void early 6s sotogawa (stays 3.19% Houou).

## WWYD 24 (q60_outer_1469_ryanmen_rank)

22 changes

**`.question.brief[1]`**

- Old: Two clean ryanmen choices give 100% IDENTICAL yaku and han (neither is Tanyao): cut 1m for 6-live 4p–7p ryanmen, OR cut 7p for 5-live 1m–4m ryanmen (one 1m already in Shimocha’s pond).
- New: Two clean ryanmen choices give 100% identical yaku and han (neither is Tanyao): cut 1m for 6-live 4p–7p ryanmen, or cut 7p for 5-live 1m–4m ryanmen (one 1m already in Shimocha's pond).

**`.question.guided_focus.tag`**

- Old: 5-LIVE 1m–4m VS 6-LIVE 4p–7p (IDENTICAL YAKU!)
- New: 5-LIVE 1m–4m VS 6-LIVE 4p–7p (IDENTICAL YAKU)

**`.reveal.verdict_sub`**

- Old: Outer 1–4/6–9 ryanmen outperforms central 3–6/4–7 by +8.9 pp at equal outs, even 4–5 live beats 6-live!
- New: Outer 1–4/6–9 ryanmen outperforms central 3–6/4–7 by +8.9 pp at equal outs, even 4–5 live beats 6-live.

**`.reveal.trap_label`**

- Old: A (Take 6-live 4p–7p): raw out counting overlooks how much easier 1m gets discarded vs 4p/7p!
- New: A (Take 6-live 4p–7p): raw out counting overlooks how much more often 1m gets discarded than 4p/7p

**`.reveal.spotlights[0].title`**

- Old: Not All Ryanmen Are Equal: 1–4/6–9 Crushes 3–6/4–7
- New: Not All Ryanmen Are Equal: 1–4/6–9 Beats 3–6/4–7

**`.reveal.spotlights[0].body`**

- Old: In Mid Game (T7–11), 6-live 1–4/6–9 wins 57.8% (+3,193 EV) vs. 48.9% (+2,716 EV) for 6-live 3–6/4–7 (+8.9 pp!). Remarkably, even 4–5 live 1–4/6–9 (50.8%) STILL beats 6-live 3–6/4–7 (48.9%)!
- New: In Mid Game (T7–11), 6-live 1–4/6–9 wins 57.8% (+3,193 EV) vs. 48.9% (+2,716 EV) for 6-live 3–6/4–7 (+8.9 pp). Even 4–5 live 1–4/6–9 (50.8%) still beats 6-live 3–6/4–7 (48.9%).

**`.reveal.spotlights[1].body`**

- Old: Even with one 1m already in Shimocha’s pond (5 live vs 6 live), opponents shed edge terminals 1m/9m early and during betaori, while central 4p and 7p stay locked inside melds!
- New: Even with one 1m already in Shimocha's pond (5 live vs 6 live), opponents discard edge terminals 1m/9m early and during betaori, while central 4p and 7p stay locked inside melds.

**`.reveal.spotlights[2].body`**

- Old: Because Player holds 1m 2m 3m either way, NEITHER wait has Tanyao: both are identical Riichi + Pinfu + Dora 1 (3s). Wait quality alone decides the hand!
- New: Because Player holds 1m 2m 3m either way, neither wait has Tanyao: both are identical Riichi + Pinfu + Dora 1 (3s). Wait quality alone decides the hand.

**`.reveal.hidden_hands[0].wait_label`**

- Old: NOTEN · FEEDS RIICHI
- New: NOTEN · DEALS IN

**`.reveal.hidden_hands[0].value_badge`**

- Old: Discards terminal 1m right into Player’s 1m–4m Riichi!
- New: Discards terminal 1m into Player's 1m–4m Riichi

**`.reveal.hidden_hands[1].value_badge`**

- Old: Holds central pinzu, far less likely to drop 4p or 7p
- New: Holds central Pinzu, far less likely to discard 4p or 7p

**`.reveal.outcome_text`**

- Old: Player skipped the 6-out 4p–7p trap, cut 7p to declare Riichi on 5-out 1m–4m, and won a 3,900-pt Ron on terminal 1m from Toimen (Riichi, Pinfu, Dora 3s, Uradora)!
- New: Player turned down the 6-out 4p–7p wait, cut 7p to declare Riichi on 5-out 1m–4m, and won a 3,900-pt Ron on terminal 1m from Toimen (Riichi, Pinfu, Dora 3s, Ura-dora).

**`.reveal.stat_preview.headline`**

- Old: T7–11 Ryanmen: 4–5 Live 1–4/6–9 (50.8%) > 6-Live 3–6/4–7 (48.9%)!
- New: T7–11 Ryanmen: 4–5 Live 1–4/6–9 (50.8%) > 6-Live 3–6/4–7 (48.9%)

**`.chart.slide_title`**

- Old: Ryanmen Hierarchy: Outer 1–4/6–9 Beats Central 3–6/4–7 by +8–10 pp (Even Down 1 Out!)
- New: Ryanmen Hierarchy: Outer 1–4/6–9 Beats Central 3–6/4–7 by +8–10 pp (Even Down 1 Out)

**`.chart.kpis[0].sub`**

- Old: 4–5 live 1–4/6–9 (50.8%) STILL beats 6-live 3–6/4–7!
- New: 4–5 live 1–4/6–9 (50.8%) still beats 6-live 3–6/4–7

**`.chart.svg.groups[0].title`**

- Old: Mid Game (Turns 7–11: Player’s Exact Turn 7 Spot!)
- New: Mid Game (Turns 7–11: Player's Exact Turn 7 Spot)

**`.chart.svg.groups[0].rows[1].tag`**

- Old: Beats 6-live 4–7!
- New: Beats 6-live 4–7

**`.chart.svg.groups[1].subtitle`**

- Old: Outer 1–4/6–9 dominates at every stage of the round
- New: Outer 1–4/6–9 leads at every stage of the round

**`.chart.svg.groups[1].rows[0].tag`**

- Old: +9.8 pp!
- New: +9.8 pp

**`.chart.svg.groups[1].rows[2].tag`**

- Old: +7.5 pp!
- New: +7.5 pp

**`.chart.table_rule`**

- Old: When yaku and value are equal, ALWAYS prefer an outer 1–4/6–9 ryanmen over a central 3–6/4–7 ryanmen, even when 1–4/6–9 has 1 fewer live out!
- New: When yaku and value are equal, always prefer an outer 1–4/6–9 ryanmen over a central 3–6/4–7 ryanmen, even when 1–4/6–9 has 1 fewer live out.

**`.chart.caveat`**

- Old: If the central 3–6/4–7 ryanmen adds Tanyao, Dora, or Aka 5 (+1 han), the extra han usually outweighs the wait-edge difference.
- New: If the central 3–6/4–7 ryanmen adds Tanyao, Dora, or aka 5 (+1 han), the extra han usually outweighs the wait-edge difference.

## WWYD 25 (q05_open_3rd_suit)

12 changes

**`.question.brief[1]`**

- Old: Shimocha Dealer (East, 21,700) has 2 open melds, Pon 222p (Pinzu) & Pon 444s (Souzu, 3 DORA ON TABLE!), followed by two straight tsumogiri.
- New: Shimocha Dealer (East, 21,700) has 2 open melds, Pon 222p (Pinzu) & Pon 444s (Souzu, 3 dora on table), followed by two straight tsumogiri.

**`.reveal.verdict_sub`**

- Old: Called-suit 5s (3 out, 1 live; keeps 1-shanten) dodges the 47.5% 3rd-suit minefield
- New: Called-suit 5s (3 out, 1 live; keeps 1-shanten) avoids the 47.5% 3rd-suit wait zone

**`.reveal.trap_label`**

- Old: A (4m) & B (2m) (uncalled 3rd-suit Manzu): A deals into 12,000 Mangan! / C (4p): breaks 1-shanten
- New: A (4m) & B (2m) (uncalled 3rd-suit Manzu): A deals into 12,000 Mangan / C (4p): breaks 1-shanten

**`.reveal.spotlights[1].body`**

- Old: After post-call tsumogiri, 2-call open hands are tenpai ~60% of the time (60.9% Houou), and with 2+ dora on table average 9,857 pts: higher than Riichi (9,039)!
- New: After post-call tsumogiri, 2-call open hands are tenpai ~60% of the time (60.9% Houou), and with 2+ dora on table average 9,857 pts: higher than Riichi (9,039).

**`.reveal.spotlights[2].body`**

- Old: Uncalled 3rd-suit A (4m) and B (2m) both hit the 47.5% Manzu wait zone (4.10% vs 2.89% matched rank) while dropping Player to 2-shanten, and A (4m) deals directly into 12,000! C (4p, with 2p kabe and 6p 1-chance) also breaks 456p to 2-shanten, whereas D (5s, 3 out, 1 live) dodges Manzu AND keeps 1-shanten!
- New: Uncalled 3rd-suit A (4m) and B (2m) both hit the 47.5% Manzu wait zone (4.10% vs 2.89% matched rank) while dropping Player to 2-shanten, and A (4m) deals directly into 12,000. C (4p, with 2p kabe and 6p one-chance) also breaks 456p to 2-shanten, whereas D (5s, 3 out, 1 live) avoids Manzu and keeps 1-shanten.

**`.reveal.hidden_hands[0].value_badge`**

- Old: Tanyao · Dora 3 · 0m = 12,000 Dealer Mangan!
- New: Tanyao · Dora 3 · 0m = 12,000 Dealer Mangan

**`.reveal.hidden_hands[1].value_badge`**

- Old: Open Tenpai on W / C (5s & 4p safe)
- New: Open Tenpai on W / Rd (5s & 4p safe)

**`.reveal.outcome_text`**

- Old: Player trusted the called-suit read and discarded 5s (even refusing to cut a drawn 4m on the next turn!), completely dodging Dealer's 12,000-pt 4m Mangan and escaping via Exhaustive Draw (−1,500).
- New: Player trusted the called-suit read and discarded 5s (even keeping a drawn 4m on the next turn), avoiding Dealer's 12,000-pt 4m Mangan and reaching Exhaustive Draw (−1,500).

**`.chart.slide_title`**

- Old: After 2 Calls in 2 Suits, Waits Flood the Uncalled 3rd Suit: & Tsumogiri Signals 60% Tenpai
- New: After 2 Calls in 2 Suits, Waits Concentrate in the Uncalled 3rd Suit & Tsumogiri Signals 60% Tenpai

**`.chart.svg.groups[1].subtitle`**

- Old: 2024–2026 Avg Win Value: 0 dora on table 4,823 → 1 dora 5,701 → 2+ dora on table 9,857 pts!
- New: 2024–2026 Avg Win Value: 0 dora on table 4,823 → 1 dora 5,701 → 2+ dora on table 9,857 pts

**`.chart.table_rule`**

- Old: Against 2 open melds in 2 suits, fear the UNCALLED 3rd suit most (not the called suits!), and treat 2+ dora on table + post-call tsumogiri like a live Mangan Riichi.
- New: Against 2 open melds in 2 suits, fear the uncalled 3rd suit most (not the called suits), and treat 2+ dora on table + post-call tsumogiri like a live Mangan Riichi.

**`.chart.caveat`**

- Old: Does not apply to Honitsu/Chinitsu flush hands (where calls are concentrated in ONE suit + honors, making the called suit the danger zone).
- New: Does not apply to Honitsu/Chinitsu flush hands (where calls are concentrated in one suit + honors, making the called suit the danger zone).

## WWYD 26 (q52_1shanten_genbutsu_first_order)

25 changes

**`.meta.title`**

- Old: 1-Shanten Order: Spend Genbutsu First!
- New: 1-Shanten Order: Discard Genbutsu First

**`.question.brief[0]`**

- Old: East 2 (Turn 8, 40 left). Player (South, 1st at 27,000) is closed 1-shanten (12345m 77m 34567s + floating 4p & Chun) facing Shimocha's Ippatsu Riichi (*9m).
- New: East 2 (Turn 8, 40 left). Player (South, 1st at 27,000) is closed 1-shanten (12345m 77m 34567s + floating 4p & Rd) facing Shimocha's Ippatsu Riichi (*9m).

**`.question.brief[1]`**

- Old: Cutting genbutsu Chun (C) OR pushing live musuji 4p leaves the EXACT SAME 16-tile tenpai draws (3m, 6m, 2s, 5s, 8s)!
- New: Cutting genbutsu Chun or pushing live musuji 4p leaves the exact same 16-tile tenpai draws (3m, 6m, 2s, 5s, 8s).

**`.question.brief[2]`**

- Old: Should you push 4p now (saving Chun for your tenpai declaration), or spend genbutsu Chun first?
- New: Should you push 4p now (saving Chun for your tenpai declaration), or discard genbutsu Chun first?

**`.question.guided_focus.tag`**

- Old: EXACT SAME 16 DRAWS: C VS 4p
- New: EXACT SAME 16 DRAWS: CHUN VS 4p

**`.question.guided_hint`**

- Old: Both Chun and 4p give the exact same 16 tenpai draws: compare pushing 4p immediately on Ippatsu vs. spending genbutsu Chun first and keeping the option to fold if you brick!
- New: Both Chun and 4p give the exact same 16 tenpai draws: compare pushing 4p immediately on Ippatsu vs. discarding genbutsu Chun first and keeping the option to fold if you miss.

**`.question.options[0].title`**

- Old: Discard Chun (C)
- New: Discard Chun

**`.reveal.verdict_headline`**

- Old: A: Discard Chun (C)
- New: A: Discard Chun

**`.reveal.verdict_sub`**

- Old: At identical 1-shanten draws, spending genbutsu FIRST cuts whole-hand deal-ins by −2.83 to −3.25 pp!
- New: At identical 1-shanten draws, discarding genbutsu first lowers whole-hand deal-ins by −2.83 to −3.25 pp.

**`.reveal.trap_label`**

- Old: B (Push 4p first): deals straight into Shimocha's 1p–4p–7p Ippatsu Riichi (3,900–8,000+ w/ Ura; 8,000 Ittsu on 1p)!
- New: B (Push 4p first): deals into Shimocha's 1p–4p–7p Ippatsu Riichi (3,900–8,000+ w/ Ura; 8,000 Ittsu on 1p)

**`.reveal.spotlights[0].title`**

- Old: Genbutsu Chun First Keeps 100% of Your Ukeire + Fold Option
- New: Genbutsu Chun First Keeps 100% of the Ukeire + Fold Option

**`.reveal.spotlights[0].body`**

- Old: Cutting Chun now costs ZERO ukeire (same 3m/6m/2s/5s/8s draws), avoids Ippatsu completely, AND lets you fold 5m/7s cleanly if you miss tenpai or the board gets deadlier!
- New: Cutting Chun now costs zero ukeire (same 3m/6m/2s/5s/8s draws), avoids Ippatsu, and lets Player fold 5m/7s if tenpai is missed or the board gets more dangerous.

**`.reveal.spotlights[1].title`**

- Old: Why the "Sakigiri" (Push-First) Fallacy Bleeds −3 pp
- New: Why the Sakigiri (Push-First) Fallacy Costs −3 pp

**`.reveal.spotlights[1].body`**

- Old: Saving Chun for tenpai only pays off on the small slice of hands where you actually hit tenpai AND survive pushing 4p first: here pushing 4p deals 3,900+ (up to 8,000+ w/ Ura) IMMEDIATELY on Ippatsu!
- New: Saving Chun for tenpai only pays off when Player actually reaches tenpai and survives pushing 4p first: here pushing 4p deals in for 3,900+ (up to 8,000+ w/ Ura) on Ippatsu.

**`.reveal.spotlights[2].title`**

- Old: Shimocha's Turn-2 Chun Makes Chun 100% Spotless
- New: Shimocha's Turn-2 Chun Makes Chun 100% Safe

**`.reveal.spotlights[2].body`**

- Old: Win rate stays virtually identical (9.92% vs. 10.19% Throne), while whole-hand deal-ins plummet from 12.38% → 9.54% in Houou!
- New: Win rate stays nearly identical (9.92% vs. 10.19% Throne), while whole-hand deal-ins fall from 12.38% → 9.54% in Houou.

**`.reveal.hidden_hands[0].value_badge`**

- Old: Riichi · Ippatsu · Pinfu (3,900–8,000+ on 4p w/ Ura; 8,000 Ittsu on 1p!)
- New: Riichi · Ippatsu · Pinfu (3,900–8,000+ on 4p w/ Ura; 8,000 Ittsu on 1p)

**`.reveal.outcome_text`**

- Old: 8d Player spent genbutsu Chun first (SAFE!), completely dodging Shimocha's 1p–4p–7p Ippatsu Riichi (3,900+ on 4p, up to Mangan w/ Ura)! Shimocha later won by Tsumo on 1p for 8,000 Ittsu Mangan.
- New: 8d Player discarded genbutsu Chun first, avoiding Shimocha's 1p–4p–7p Ippatsu Riichi (3,900+ on 4p, up to Mangan w/ Ura). Shimocha later won by Tsumo on 1p for 8,000 Ittsu Mangan.

**`.chart.slide_title`**

- Old: Same-Draws 1-Shanten Order: Spending Genbutsu First Cuts Deal-Ins by ~3 pp
- New: Same-Draws 1-Shanten Order: Discarding Genbutsu First Lowers Deal-Ins by ~3 pp

**`.chart.svg.legend[1].label`**

- Old: Spend Genbutsu First (Recommended Chun)
- New: Discard Genbutsu First (Recommended Chun)

**`.chart.svg.footnote`**

- Old: Own win rate barely moves (9.92% vs. 10.19% Throne, −0.27 pp) while deal-ins plunge −2.83 to −3.25 pp: genbutsu-first dominates on EV!
- New: Own win rate barely moves (9.92% vs. 10.19% Throne, −0.27 pp) while deal-ins fall −2.83 to −3.25 pp: genbutsu-first wins on EV.

**`.chart.controls`**

- Old: 2024 matched comparison: closed 1-shanten facing 1 paid Riichi where cutting genbutsu first and cutting non-genbutsu first leave the EXACT SAME tenpai-producing draws.
- New: 2024 matched comparison: closed 1-shanten facing 1 paid Riichi where cutting genbutsu first and cutting non-genbutsu first leave the exact same tenpai-producing draws.

**`.chart.table_rule`**

- Old: When 1-shanten against Riichi with two cuts that leave identical draws, ALWAYS spend the genbutsu FIRST, never "sakigiri" a live musuji just to save a genbutsu for tenpai!
- New: When 1-shanten against Riichi with two cuts that leave identical draws, always discard the genbutsu first; never sakigiri a live musuji just to save a genbutsu for tenpai.

**`.chart.caveat`**

- Old: Only if pushing first meaningfully improves your tenpai ukeire or wait quality (not identical draws!) is there an actual trade-off to weigh.
- New: Only if pushing first meaningfully improves your tenpai ukeire or wait quality (not identical draws) is there an actual trade-off to weigh.

**`.cheatsheet.rule`**

- Old: Same-draws 1-shanten vs. Riichi: ALWAYS cut genbutsu first (−2.8 to −3.3 pp deal-ins).
- New: Same-draws 1-shanten vs. Riichi: always cut genbutsu first (−2.8 to −3.3 pp deal-ins).

## WWYD 27 (q01_4_to_2_trap)

15 changes

**`.question.brief[1]`**

- Old: Kamicha (South, 2nd at 28,300) declared Riichi with tedashi 2p right after tedashi 4p: Ippatsu LIVE.
- New: Kamicha (South, 2nd at 28,300) declared Riichi with tedashi 2p right after tedashi 4p: Ippatsu live.

**`.question.guided_hint`**

- Old: Look at Kamicha's turns 5–6 tedashi sequence (4p → *2p). What 3-tile shape cuts 4p then 2p on tenpai, and which suji end does it trap?
- New: Look at Kamicha's turns 5–6 tedashi sequence (4p → *2p). What 3-tile shape cuts 4p then 2p on tenpai, and which suji end does it leave dangerous?

**`.question.options[2].title`**

- Old: Discard Chun (Rd)
- New: Discard Chun

**`.question.options[2].subtitle`**

- Old: Shonpai Red Dragon (3 live)
- New: Shonpai Chun (3 live)

**`.reveal.verdict_sub`**

- Old: Suji 3/7 crushes Suji 1/9 by −6.93 pp after 4 → *2 tedashi
- New: Suji 3/7 beats Suji 1/9 by −6.93 pp after 4 → *2 tedashi

**`.reveal.trap_label`**

- Old: A (Suji 1p): classic 112p shanpon trap! · C (Shonpai Chun): 3.22% deal-in
- New: A (Suji 1p): classic 112p shanpon trap · C (Shonpai Chun): 3.22% deal-in

**`.reveal.spotlights[0].body`**

- Old: Cutting 4p then declaring Riichi on tedashi *2p screams 112p (or 1124p → 112p → 11p). Kamicha kept 1p as a pair and dropped the redundant 2p on tenpai.
- New: Cutting 4p then declaring Riichi on tedashi *2p points to 112p (or 1124p → 112p → 11p). Kamicha kept 1p as a pair and discarded the redundant 2p on tenpai.

**`.reveal.spotlights[1].title`**

- Old: Why Suji 1p Explodes to 9.31%
- New: Why Suji 1p Rises to 9.31%

**`.reveal.spotlights[1].body`**

- Old: Suji only blocks ryanmen, never shanpon. With 1p shonpai (3 live), 78.4% of all 1p rons after 4 → *2 are shanpon waits!
- New: Suji only blocks ryanmen, never shanpon. With 1p shonpai (3 live), 78.4% of all 1p deal-ins after 4 → *2 are shanpon waits.

**`.reveal.spotlights[2].body`**

- Old: Because 4p already eliminated 56p ryanmen AND the 2p Riichi tile confirms Kamicha's last shape was on the low side of Pinzu, B (7p) drops to 2.38%: nearly 4× safer than A (1p, 9.31%) AND safer than C (Chun, shonpai 3.22% deal-in / 4.32% wait with 3.38% shanpon and yakuhai risk).
- New: Because 4p already eliminated 56p ryanmen and the 2p Riichi tile confirms Kamicha's last shape was on the low side of Pinzu, B (7p) drops to 2.38%: nearly 4× safer than A (1p, 9.31%) and safer than C (Chun, shonpai 3.22% deal-in / 4.32% wait with 3.38% shanpon and yakuhai risk).

**`.reveal.outcome_text`**

- Old: Player read 4p → *2p and cut 7p (safe!). Two turns later on Ippatsu, East fell for suji 1p and dealt 5,200 pts into Kamicha's 1p/N shanpon (+6,200 to South).
- New: Player read 4p → *2p and cut 7p. Two turns later on Ippatsu, East fell for suji 1p and dealt 5,200 pts into Kamicha's 1p/N shanpon (+6,200 to South).

**`.reveal.stat_preview.sub`**

- Old: +6.93 pp flip · 78.4% shanpon (n = 1,891)
- New: +6.93 pp reversal · 78.4% shanpon (n = 1,891)

**`.chart.svg.footnote`**

- Old: In Houou, 138 of 176 rons on suji 1/9 after 4 → *2 tedashi are shanpon waits (78.4%), proving the 112p shape mechanism.
- New: In Houou, 138 of 176 deal-ins on suji 1/9 after 4 → *2 tedashi are shanpon waits (78.4%), proving the 112p shape mechanism.

**`.chart.controls`**

- Old: Same-hand comparison holding BOTH suji 1/9 and suji 3/7 in the same suit after earlier 4 (or 6) + tedashi 2 (or 8) Riichi tile (no intervening 3/5/6). Equal in-hand & on-table copies, non-dora, non-genbutsu.
- New: Same-hand comparison holding both suji 1/9 and suji 3/7 in the same suit after earlier 4 (or 6) + tedashi 2 (or 8) Riichi tile (no intervening 3/5/6). Equal in-hand & on-table copies, non-dora, non-genbutsu.

**`.chart.table_rule`**

- Old: When a Riichi cuts 4 → *2 (or 6 → *8) tedashi, NEVER trust suji 1/9: cut the opposite-end suji 3/7 instead (3×–4× safer across all 3 rooms).
- New: When a Riichi cuts 4 → *2 (or 6 → *8) tedashi, never trust suji 1/9: cut the opposite-end suji 3/7 instead (3×–4× safer across all 3 rooms).

## WWYD 28 (q23_aka5_musuji_3_vs_1)

40 changes

**`.meta.title`**

- Old: Aka-Soba Flip: Musuji 3 Beats 1
- New: Aka-Soba Reversal: Musuji 3 Over 1

**`.meta.category`**

- Old: AKA-5 EVIDENCE · MUSUJI 3 VS 1
- New: AKA 5 EVIDENCE · MUSUJI 3 VS 1

**`.meta.difficulty_reason`**

- Old: Counter-intuitive aka-5 inversion: after 0s tedashi kills 45s ryanmen, musuji 3s (3.61%) beats terminal 1s (8.23%).
- New: Counter-intuitive aka 5 inversion: after 0s tedashi rules out 45s ryanmen, musuji 3s (3.61%) beats terminal 1s (8.23%).

**`.question.brief[0]`**

- Old: South 4 (All Last!), 0 Honba, Turn 7 (46 left). Player (South, 3rd, 18,300, open Pon PPP & Pon 9s9s9s) has ZERO genbutsu and ZERO suji against Toimen (North, 4th, 13,400, Ippatsu LIVE).
- New: South 4 (All Last), 0 Honba, Turn 7 (46 left). Player (South, 3rd, 18,300, open Pon Wh & Pon 9s) has zero genbutsu and zero suji against Toimen (North, 4th, 13,400, Ippatsu live).

**`.question.brief[1]`**

- Old: Toimen discarded aka 0s from hand on Turn 4 (the ONLY souzu tile in Toimen's pond!) and declared Riichi with *8m on Turn 6.
- New: Toimen discarded aka 0s from hand on Turn 4 (the only Souzu tile in Toimen's pond) and declared Riichi with *8m on Turn 6.

**`.question.brief[2]`**

- Old: Player holds BOTH souzu musuji tiles at equal visibility (shonpai, 3 live each): 3s vs. 1s, plus drawn 7m (adjacent to *8m). Dora is 1p.
- New: Player holds both Souzu musuji tiles at equal visibility (shonpai, 3 live each): 3s vs. 1s, plus drawn 7m (adjacent to *8m). Dora is 1p.

**`.question.guided_focus.tag`**

- Old: 0s TEDASHI (T4) -> COMPARE 3s VS 1s!
- New: 0s TEDASHI (T4) -> COMPARE 3s VS 1s

**`.question.guided_hint`**

- Old: Every textbook ranks terminal 1s safer than musuji 3s. After an opponent discards aka 0s from hand, which shape is KILLED (45s) and which shape stays ALIVE (23s)?
- New: Every textbook ranks terminal 1s safer than musuji 3s. After an opponent discards aka 0s from hand, which shape is ruled out (45s) and which shape stays alive (23s)?

**`.question.options[1].subtitle`**

- Old: Terminal 1 in aka-0s suit, shonpai (3 live)
- New: Terminal 1 in aka 0s suit, shonpai (3 live)

**`.question.options[2].subtitle`**

- Old: Musuji 3 in aka-0s suit, shonpai (3 live)
- New: Musuji 3 in aka 0s suit, shonpai (3 live)

**`.reveal.verdict_sub`**

- Old: After aka 0s tedashi, musuji 3s (2.5%–3.6%) CRUSHES terminal 1s (8.2%–8.7%) by more than 2.5×!
- New: After aka 0s tedashi, musuji 3s (2.5%–3.6%) beats terminal 1s (8.2%–8.7%) by over 2×.

**`.reveal.trap_label`**

- Old: B (1s, terminal in aka-0s suit): deals into 1s–4s (5,200)! · A (7m): *8m matagi (7.41% deal-in)
- New: B (1s, terminal in aka 0s suit): deals into 1s–4s (5,200) · A (7m): *8m matagi (7.41% deal-in)

**`.reveal.spotlights[0].title`**

- Old: Aka 0s Tedashi Kills 45s Ryanmen 29×!
- New: Aka 0s Tedashi Lowers 45s Ryanmen 29×

**`.reveal.spotlights[0].body`**

- Old: Nobody discards aka 0s while keeping a normal 5s for 45s! So 3s ryanmen collapses from 3.78% down to 0.04%–0.13%, dropping musuji 3s to just 2.54%–3.61%!
- New: Nobody discards aka 0s while keeping a normal 5s for 45s. So 3s ryanmen falls from 3.78% to 0.04%–0.13%, lowering musuji 3s to 2.54%–3.61%.

**`.reveal.spotlights[1].title`**

- Old: Meanwhile 23s Ryanmen Needs ZERO 5s!
- New: Meanwhile 23s Ryanmen Needs No 5s

**`.reveal.spotlights[1].body`**

- Old: Because Toimen couldn't hold 456s with the discarded 0s, remaining souzu shapes skew straight onto 23s ryanmen, spiking terminal 1s UP to 8.23%–8.67% (HIGHER than normal 1s)!
- New: Because Toimen couldn't hold 456s with the discarded 0s, remaining Souzu shapes skew toward 23s ryanmen, raising terminal 1s to 8.23%–8.67% (higher than normal 1s).

**`.reveal.spotlights[2].body`**

- Old: Cutting musuji C (3s, 2.54%–3.61%) over terminal B (1s, 8.23%–8.67%) feels backwards, yet 3s is 2.3×–3.3× safer than 1s across all 3 rooms AND crushes A (7m, matagi straddling tedashi *8m at 7.41% deal-in / 8.72% wait in 99,000 Balanced Games, even though 7m keeps 1-shanten)!
- New: Cutting musuji C (3s, 2.54%–3.61%) over terminal B (1s, 8.23%–8.67%) feels backwards, yet 3s is 2.3×–3.3× safer than 1s across all 3 rooms and beats A (7m, matagi straddling tedashi *8m at 7.41% deal-in / 8.72% wait in 99,000 Balanced Games, even though 7m keeps 1-shanten).

**`.reveal.hidden_hands[0].value_badge`**

- Old: 1s–4s Wait (1s deals in for 5,200; 3s passes!)
- New: 1s–4s Wait (1s deals in for 5,200; 3s passes)

**`.reveal.outcome_text`**

- Old: Player dodged 1s (tsumogirying 7m); Kamicha later dealt 1s directly into Toimen for 5,200 (Riichi + 2 Dora; 7,200 with sticks).
- New: Player avoided 1s (discarding 7m tsumogiri); Kamicha later dealt 1s into Toimen for 5,200 (Riichi + 2 Dora; 7,200 with sticks).

**`.reveal.stat_preview.sub`**

- Old: 3/7 ryanmen collapses to 0.04%–0.13%, while 1/9 spikes ABOVE normal 1/9!
- New: 3/7 ryanmen falls to 0.04%–0.13%, while 1/9 rises above normal 1/9

**`.chart.slide_title`**

- Old: After Aka 5 Tedashi, Musuji 3/7 Plunges to 2.5%–3.6% While Terminal 1/9 Surges Above 8.2%!
- New: After Aka 5 Tedashi, Musuji 3/7 Drops to 2.5%–3.6% While Terminal 1/9 Rises Above 8.2%

**`.chart.kpis[0].delta`**

- Old: −4.62 pp (2.3× safer!)
- New: −4.62 pp (2.3× safer)

**`.chart.kpis[1].delta`**

- Old: −5.42 pp (2.7× safer!)
- New: −5.42 pp (2.7× safer)

**`.chart.kpis[2].delta`**

- Old: −5.78 pp (3.3× safer!)
- New: −5.78 pp (3.3× safer)

**`.chart.svg.title`**

- Old: Deal-In Rate in the Aka-5 Suit: Musuji 3/7 vs. Musuji 1/9 (With Normal 3/7)
- New: Deal-In Rate in the Aka 5 Suit: Musuji 3/7 vs. Musuji 1/9 (With Normal 3/7)

**`.chart.svg.legend[0].label`**

- Old: Aka-5 Suit Musuji 3/7 (45 Ryanmen Dead!)
- New: Aka 5 Suit Musuji 3/7 (No 45 Ryanmen)

**`.chart.svg.legend[1].label`**

- Old: Aka-5 Suit Musuji 1/9 (23 Ryanmen Spikes!)
- New: Aka 5 Suit Musuji 1/9 (More 23 Ryanmen)

**`.chart.svg.groups[0].title`**

- Old: 2022–2026 BOARD EVIDENCE: AKA-5 SUIT COMPLETE RANK INVERSION
- New: 2022–2026 BOARD EVIDENCE: AKA 5 SUIT COMPLETE RANK INVERSION

**`.chart.svg.groups[0].subtitle`**

- Old: Musuji 3/7 drops ~6–7 pp while Musuji 1/9 rises +0.8 to +1.6 pp above normal 1/9!
- New: Musuji 3/7 drops ~6–7 pp while Musuji 1/9 rises +0.8 to +1.6 pp above normal 1/9

**`.chart.svg.groups[0].rows[0].label`**

- Old: Houou · Aka-5 Musuji 3/7 (3s)
- New: Houou · Aka 5 Musuji 3/7 (3s)

**`.chart.svg.groups[0].rows[1].label`**

- Old: Houou · Aka-5 Musuji 1/9 (1s)
- New: Houou · Aka 5 Musuji 1/9 (1s)

**`.chart.svg.groups[0].rows[3].label`**

- Old: Throne · Aka-5 Musuji 3/7 (3s)
- New: Throne · Aka 5 Musuji 3/7 (3s)

**`.chart.svg.groups[0].rows[4].label`**

- Old: Throne · Aka-5 Musuji 1/9 (1s)
- New: Throne · Aka 5 Musuji 1/9 (1s)

**`.chart.svg.groups[0].rows[5].label`**

- Old: Jade · Aka-5 Musuji 3/7 (3s)
- New: Jade · Aka 5 Musuji 3/7 (3s)

**`.chart.svg.groups[0].rows[6].label`**

- Old: Jade · Aka-5 Musuji 1/9 (1s)
- New: Jade · Aka 5 Musuji 1/9 (1s)

**`.chart.svg.footnote`**

- Old: Exact wait breakdown (99,000 games): 0s → 3s true wait 3.38% (ryanmen 0.13%!) vs 0s → 1s true wait 8.67% (23s ryanmen 7.07%!).
- New: Exact wait breakdown (99,000 games): 0s → 3s true wait 3.38% (ryanmen 0.13%) vs 0s → 1s true wait 8.67% (23s ryanmen 7.07%).

**`.chart.controls`**

- Old: 2022–2026 boardEvidence.red (musuji-3/same-rank/all & musuji-1/same-rank/all), non-dora, non-genbutsu, no normal 5 cut in aka-5 suit.
- New: 2022–2026 boardEvidence.red (musuji-3/same-rank/all & musuji-1/same-rank/all), non-dora, non-genbutsu, no normal 5 cut in aka 5 suit.

**`.chart.table_rule`**

- Old: In a suit where Riichi cut the aka 5 from hand, INVERT your terminal intuition: musuji 3/7 (2.5%–3.6%) crushes musuji 1/9 (8.2%–8.7%)!
- New: In a suit where Riichi cut the aka 5 from hand, invert your terminal intuition: musuji 3/7 (2.5%–3.6%) beats musuji 1/9 (8.2%–8.7%).

**`.chart.caveat`**

- Old: 12 penchan still accounts for roughly half of 3/7's remaining 2.5%–3.6% risk, if 2 is also walled, 3 drops near 1%! Matagi-suji straddling a tedashi Riichi tile (like A: 7m next to *8m) averages 7.41% deal-in / 8.72% wait (99,000 Balanced Games pooled).
- New: 12 penchan still accounts for roughly half of 3/7's remaining 2.5%–3.6% risk; if 2 is also walled, 3 drops near 1%. Matagi-suji straddling a tedashi Riichi tile (like A: 7m next to *8m) averages 7.41% deal-in / 8.72% wait (99,000 Balanced Games pooled).

**`.cheatsheet.rule`**

- Old: After aka 5 tedashi, musuji 3/7 (2.5%–3.6%) crushes terminal 1/9 (8.2%–8.7%)!
- New: After aka 5 tedashi, musuji 3/7 (2.5%–3.6%) beats terminal 1/9 (8.2%–8.7%).

## WWYD 29 (q02_aka5_half_suji)

20 changes

**`.meta.title`**

- Old: The 0s Half-Suji Miracle (Aka-Soba)
- New: The 0s Half-Suji Read (Aka-Soba)

**`.meta.difficulty_reason`**

- Old: Counter-intuitive aka-5 inversion: half-suji 4s after *0s and 1s (1.00%) beats both earlier suji 7m (5.26%) and suji terminal 9m.
- New: Counter-intuitive aka 5 inversion: half-suji 4s after *0s and 1s (1.00%) beats both earlier suji 7m (5.26%) and suji terminal 9m.

**`.question.brief[2]`**

- Old: Player holds earlier suji 7m, suji terminal 9m, half-suji 4s (7s unpassed), and shonpai Haku (Wh).
- New: Player holds earlier suji 7m, suji terminal 9m, half-suji 4s (7s unpassed), and shonpai Haku.

**`.question.options[3].title`**

- Old: Discard Haku (Wh)
- New: Discard Haku

**`.question.options[3].subtitle`**

- Old: Shonpai White Dragon (3 live)
- New: Shonpai Haku (3 live)

**`.reveal.verdict_sub`**

- Old: Aka 5 half-suji 4/6 crushes suji 3/7, nakasuji & even suji 1/9
- New: Aka 5 half-suji 4/6 beats suji 3/7, nakasuji & even suji 1/9

**`.reveal.trap_label`**

- Old: A (Suji 7m: deals into 12,300!) / B (Suji 9m) / D (Shonpai P)
- New: A (Suji 7m: deals into 12,300) / B (Suji 9m) / D (Shonpai Haku)

**`.reveal.spotlights[0].title`**

- Old: 0s Kills 56s & 35s
- New: 0s Removes 56s & 35s

**`.reveal.spotlights[1].title`**

- Old: 1s Genbutsu Kills 23s: Beats B (9m) & D (Haku)
- New: 1s Genbutsu Removes 23s: Beats B (9m) & D (Haku)

**`.reveal.spotlights[1].body`**

- Old: Turn-6 1s eliminates the only remaining ryanmen (23s). Half-suji C (4s) drops to 0.38%–1.00%, beating B (suji terminal 9m, 2.70% Houou) AND D (shonpai Haku / P, 3.22% deal-in / 4.32% wait in 99,000 Balanced Games) while keeping 2-shanten!
- New: Turn-6 1s eliminates the only remaining ryanmen (23s). Half-suji C (4s) drops to 0.38%–1.00%, beating B (suji terminal 9m, 2.70% Houou) and D (shonpai Haku, 3.22% deal-in / 4.32% wait in 99,000 Balanced Games) while keeping 2-shanten.

**`.reveal.spotlights[2].title`**

- Old: Earlier Suji 7m Still Bleeds Penchan
- New: Earlier Suji 7m Still Loses to Penchan

**`.reveal.spotlights[2].body`**

- Old: Turn-5 4m only blocks 56m ryanmen, leaving 89m penchan, 68m kanchan, and 77m shanpon wide open (5.26% in Houou, over 5× deadlier than 4s!).
- New: Turn-5 4m only blocks 56m ryanmen, leaving 89m penchan, 68m kanchan, and 77m shanpon wide open (5.26% in Houou, over 5× riskier than 4s).

**`.reveal.hidden_hands[0].value_badge`**

- Old: Riichi · Ittsu · Dora 3 (NNN) = 12,300 Haneman!
- New: Riichi · Ittsu · Dora 3 (NNN) = 12,300 Haneman

**`.reveal.outcome_text`**

- Old: 9d Player nailed the aka-soba read and cut 4s, dodging West's 12,300-pt 7m Haneman! Two turns later East dealt 4m into North's 3,900 open hand; Player escaped with 0 loss.
- New: 9d Player made the aka-soba read and cut 4s, avoiding West's 12,300-pt 7m Haneman. Two turns later East dealt 4m into North's 3,900 open hand; Player lost 0 points.

**`.chart.kpis[0].sub`**

- Old: n = 4,486 paired hands · 5.3× safer!
- New: n = 4,486 paired hands · 5.3× safer

**`.chart.kpis[1].sub`**

- Old: n = 3,586 paired hands · 8.9× safer!
- New: n = 3,586 paired hands · 8.9× safer

**`.chart.kpis[2].sub`**

- Old: n = 15,615 paired hands · 14.9× safer!
- New: n = 15,615 paired hands · 14.9× safer

**`.chart.svg.groups[2].rows[0].label`**

- Old: Shonpai 0-Gire Honor (D: P, 99k)
- New: Shonpai 0-Gire Honor (D: Haku, 99k)

**`.chart.table_rule`**

- Old: When a Riichi discards an aka 5 (0m/0p/0s) and the outer 1/9 is genbutsu, treat half-suji 4/6 as elite betaori: safer than suji 3/7, full nakasuji 4/5/6, AND suji 1/9 terminals.
- New: When a Riichi discards an aka 5 (0m/0p/0s) and the outer 1/9 is genbutsu, treat half-suji 4/6 as a top betaori tile: safer than suji 3/7, full nakasuji 4/5/6, and suji 1/9 terminals.

**`.chart.caveat`**

- Old: Requires outer 1/9 genbutsu AND aka 5 (0m/0p/0s). Full Nakasuji 4/5/6 also loses in Throne (3.39% vs 0.47%) and Jade (3.33% vs 0.41%); Shonpai 0-gire honor (3.22% deal-in / 4.32% wait) is from 99,000 Balanced Games (pooled).
- New: Requires outer 1/9 genbutsu and aka 5 (0m/0p/0s). Full Nakasuji 4/5/6 also loses in Throne (3.39% vs 0.47%) and Jade (3.33% vs 0.41%); Shonpai 0-gire honor (3.22% deal-in / 4.32% wait) is from 99,000 Balanced Games (pooled).

## WWYD 30 (q28_double_inward_decl_backfire)

33 changes

**`.meta.title`**

- Old: Late 2nd Inside Cut Kills Sotogawa (7p + *8p)
- New: Late 2nd Inside Cut Voids Sotogawa (7p + *8p)

**`.meta.category`**

- Old: SOTOGAWA · LATE DOUBLE-CUT BACKFIRE
- New: SOTOGAWA · LATE DOUBLE-CUT REVERSAL

**`.meta.difficulty_reason`**

- Old: Sotogawa trap vs 1 Riichi: early 7p followed by *8p Riichi tile triggers the 7788→78 backfire on 9p, making single-sotogawa 8m far safer.
- New: Sotogawa fails vs 1 Riichi: early 7p followed by *8p Riichi tile leaves a 7788→78 ryanmen on 9p, making single-sotogawa 8m far safer.

**`.question.brief[0]`**

- Old: East 4, 0 Honba, 1 Riichi stick, Turn 7 (44 left). Kamicha (South, 4th, 19,100) declared Riichi on Turn 7 (*8p tedashi, Ippatsu live). Player (West, 2nd, 22,000) holds zero genbutsu, zero full suji, and zero honors (while Toimen East Dealer is open with Pon E).
- New: East 4, 0 Honba, 1 Riichi stick, Turn 7 (44 left). Kamicha (South, 4th, 19,100) declared Riichi on Turn 7 (*8p tedashi, Ippatsu live). Player (West, 2nd, 22,000) holds zero genbutsu, zero full suji, and zero honors (while Toimen East Dealer is open with Pon East).

**`.question.brief[1]`**

- Old: Check Kamicha's pond: Turn-4 7m (single Row-1 tedashi outside 8m), vs Turn-6 7p followed immediately by Turn-7 *8p Riichi tile (two adjacent inside tedashi outside 9p!).
- New: Check Kamicha's pond: Turn-4 7m (single Row-1 tedashi outside 8m), vs Turn-6 7p followed immediately by Turn-7 *8p Riichi tile (two adjacent inside tedashi outside 9p).

**`.question.guided_focus.tag`**

- Old: 7p + *8p RIICHI TILE VS SINGLE 7m!
- New: 7p + *8p RIICHI TILE VS SINGLE 7m

**`.question.guided_hint`**

- Old: Think about what 4-tile pinzu shape discards 7p on Turn 6 and *8p from hand on Turn 7 as the Riichi tile: what wait stays in the hand?
- New: Think about what 4-tile Pinzu shape discards 7p on Turn 6 and *8p from hand on Turn 7 as the Riichi tile: what wait stays in the hand?

**`.question.options[1].subtitle`**

- Old: Outside SINGLE Row-1 7m, shonpai pair (2 live)
- New: Outside single Row-1 7m, shonpai pair (2 live)

**`.reveal.verdict_sub`**

- Old: 7p + *8p Riichi tile = 7788p → 78p ryanmen trap (~81% ryanmen!): single 7m sotogawa 8m crushes 9p!
- New: 7p + *8p Riichi tile = 7788p → 78p ryanmen (~81% ryanmen): single 7m sotogawa 8m beats 9p.

**`.reveal.trap_label`**

- Old: A (9p, tsumogiri into 7p + *8p), deals straight into Kamicha's 78p ryanmen for 3,900!
- New: A (9p, tsumogiri into 7p + *8p), deals straight into Kamicha's 78p ryanmen for 3,900

**`.reveal.spotlights[0].title`**

- Old: 7p (T6) + *8p (T7) = Textbook 7788p → 78p!
- New: 7p (T6) + *8p (T7) = Textbook 7788p → 78p

**`.reveal.spotlights[0].body`**

- Old: Kamicha held 7788p, cut 7p on Turn 6 and *8p on Turn 7, leaving a live 78p ryanmen waiting on 6p–9p! Roughly 81% of double-cut backfire deal-ins are retained ryanmen just like this.
- New: Kamicha held 7788p, cut 7p on Turn 6 and *8p on Turn 7, leaving a live 78p ryanmen waiting on 6p–9p. Roughly 81% of double-cut deal-ins are retained ryanmen just like this.

**`.reveal.spotlights[1].title`**

- Old: Single Row-1 7m = Clean 3.34% Sotogawa!
- New: Single Row-1 7m = Clean 3.34% Sotogawa

**`.reveal.spotlights[1].body`**

- Old: Kamicha cut ONLY 7m from hand on Turn 4 (no 6m or 8m). That keeps 8m at classic single-sotogawa safety (3.34%), over 2x safer than double-cut 9p!
- New: Kamicha cut only 7m from hand on Turn 4 (no 6m or 8m). That keeps 8m at classic single-sotogawa safety (3.34%), over 2x safer than double-cut 9p.

**`.reveal.spotlights[2].title`**

- Old: Even Rank-8 Single Sotogawa Crushes Terminal-9 Double Cut!
- New: Even Rank-8 Single Sotogawa Beats Terminal-9 Double Cut

**`.reveal.spotlights[2].body`**

- Old: Notice 8m (rank 8!) still beats terminal 9p when 9p suffers a 7p + *8p backfire. Never blindly trust a terminal after two adjacent inside cuts!
- New: Notice 8m (rank 8) still beats terminal 9p when 9p follows a 7p + *8p double cut. Never blindly trust a terminal after two adjacent inside cuts.

**`.reveal.hidden_hands[0].value_badge`**

- Old: 6p–9p Pinfu Wait (9p deals in; 8m passes!)
- New: 6p–9p Pinfu Wait (9p deals in; 8m passes)

**`.reveal.outcome_text`**

- Old: Player immediately tsumogiried 9p and dealt straight into Kamicha's 7p–8p ryanmen (Riichi + Ippatsu + Pinfu = 3,900 paid; Kamicha collected 4,900 with the Riichi stick).
- New: Player immediately discarded 9p tsumogiri and dealt straight into Kamicha's 7p–8p ryanmen (Riichi + Ippatsu + Pinfu = 3,900 paid; Kamicha collected 4,900 with the Riichi stick).

**`.reveal.stat_preview.headline`**

- Old: Double Inside-Cut Backfire: ~81% of Hits Are Retained Ryanmen (7788 → 78!)
- New: Double Inside Cut: ~81% of Hits Are Retained Ryanmen (7788 → 78)

**`.reveal.stat_preview.sub`**

- Old: Single Row-1 sotogawa (3.34%) crushes double inside cuts (7.18%)!
- New: Single Row-1 sotogawa (3.34%) beats double inside cuts (7.18%)

**`.chart.slide_title`**

- Old: The 7788 → 78 Backfire Hits Row 2 & Riichi Tiles Too: Single Sotogawa Beats Double Cut >2x
- New: The 7788 → 78 Pattern Applies to Row 2 & Riichi Tiles Too: Single Sotogawa Beats Double Cut >2x

**`.chart.kpis[0].delta`**

- Old: ~81% retained ryanmen!
- New: ~81% retained ryanmen

**`.chart.kpis[1].delta`**

- Old: ~81% retained ryanmen!
- New: ~81% retained ryanmen

**`.chart.kpis[2].delta`**

- Old: ~81% retained ryanmen!
- New: ~81% retained ryanmen

**`.chart.svg.title`**

- Old: Why 7p + *8p Backfires: Deal-In Rate by Inside Tedashi Pattern (Single vs. Double)
- New: Why 7p + *8p Fails: Deal-In Rate by Inside Tedashi Pattern (Single vs. Double)

**`.chart.svg.legend[0].label`**

- Old: Single Row-1 Inside Tedashi (8m: SAFE!)
- New: Single Row-1 Inside Tedashi (8m: Safer)

**`.chart.svg.legend[1].label`**

- Old: Double Inside Tedashi (9p: 7788→78 TRAP!)
- New: Double Inside Tedashi (9p: 7788→78 Trap)

**`.chart.svg.groups[0].subtitle`**

- Old: A 2nd adjacent inside tedashi in Row 2 or on the Riichi tile triggers the same backfire
- New: A 2nd adjacent inside tedashi in Row 2 or on the Riichi tile voids sotogawa the same way

**`.chart.svg.groups[0].rows[0].tag`**

- Old: CUT 8m!
- New: CUT 8m

**`.chart.svg.footnote`**

- Old: When the 2nd inside tile IS the Riichi tile (*8p after 7p), it screams 7788p → 78p or 788p → 78p: treat 9p as raw musuji!
- New: When the 2nd inside tile is the Riichi tile (*8p after 7p), it points to 7788p → 78p or 788p → 78p: treat 9p as raw musuji.

**`.chart.table_rule`**

- Old: When an early inside cut (7p) is followed by its neighbor (*8p) later or as the Riichi tile, CANCEL the sotogawa read immediately and cut a clean single-sotogawa tile (8m) instead!
- New: When an early inside cut (7p) is followed by its neighbor (*8p) later or as the Riichi tile, void the sotogawa read immediately and cut a clean single-sotogawa tile (8m) instead.

**`.chart.caveat`**

- Old: Notice 8m is rank 8 and 9p is rank 9: a clean single-sotogawa 2/8 STILL beats a double-cut 1/9 terminal!
- New: Notice 8m is rank 8 and 9p is rank 9: a clean single-sotogawa 2/8 still beats a double-cut 1/9 terminal.

**`.cheatsheet.rule`**

- Old: Early 7 + late/Riichi-tile *8 cancels sotogawa (7788→78 ryanmen!): cut single sotogawa instead.
- New: Early 7 + late/Riichi-tile *8 voids sotogawa (7788→78 ryanmen): cut single sotogawa instead.

## WWYD 31 (q16_chiitoi_row1_3known_honor)

34 changes

**`.meta.title`**

- Old: When 3-Out Honors Betray You
- New: When 3-Out Honors Are Not Safe

**`.meta.category`**

- Old: RIVER TELLS · CHIITOITSU 3-OUT HONOR
- New: RIVER TELLS · CHIITOI 3-OUT HONOR

**`.meta.difficulty_reason`**

- Old: Chiitoitsu river read vs 1 Riichi: Row-1 middle-heavy discards triple 3-out honor risk (0.99%, 92.9% Chiitoitsu), making 3-out suji 1s safer than Haku.
- New: Chiitoi river read vs 1 Riichi: Row-1 middle-heavy discards triple 3-out honor risk (0.99%, 92.9% Chiitoi), making 3-out suji 1s safer than Haku.

**`.question.brief[0]`**

- Old: East 3, 0 Honba, Turn 13 (21 left). Toimen (West, 1st, 27,900) declared Riichi on Turn 12 (*9m, Ippatsu LIVE). Player (East Dealer, 3rd, 24,600) holds ZERO genbutsu and must choose a safe exit.
- New: East 3, 0 Honba, Turn 13 (21 left). Toimen (West, 1st, 27,900) declared Riichi on Turn 12 (*9m, Ippatsu live). Player (East Dealer, 3rd, 24,600) holds zero genbutsu and must choose a safe exit.

**`.question.brief[2]`**

- Old: LOOK AT TOIMEN'S ROW 1: 4s, 1p, 7m, 5p, 2s, 6p (four middle 3–7 tedashi with ZERO honors!): which exit is safest? Dora is 5s.
- New: Look at Toimen's Row 1: 4s, 1p, 7m, 5p, 2s, 6p (four middle 3–7 tedashi, zero honors): which exit is safest? Dora is 5s.

**`.question.guided_focus.tag`**

- Old: ROW-1: 4s 7m 5p 6p · ZERO HONORS!
- New: ROW-1: 4s 7m 5p 6p · ZERO HONORS

**`.question.options[0].title`**

- Old: Discard P
- New: Discard Haku

**`.question.options[2].title`**

- Old: Discard W
- New: Discard West

**`.question.options[5].subtitle`**

- Old: Suji 3/7 via 6p + 1-chance 4p, 3 out (1 live)
- New: Suji 3/7 via 6p + one-chance 4p, 3 out (1 live)

**`.reveal.verdict_sub`**

- Old: Middle-heavy Row-1 discards triple 3-out honor risk (A: P, C: W) to 0.99% (92.9% Chiitoitsu!): 3-out suji terminal B (1s) beats all other suji (D/E/F) too!
- New: Middle-heavy Row-1 discards triple 3-out honor risk (A: Haku, C: West) to 0.99% (92.9% Chiitoi): 3-out suji terminal B (1s) beats all other suji (D/E/F) too.

**`.reveal.trap_label`**

- Old: A (P, 2-gire honor reflex!) & C (W, 1-gire honor): Chiitoitsu traps! / D (3-live 9p), E (8p kanchan) & F (3p penchan/kanchan)
- New: A (Haku, 2-gire honor reflex) & C (West, 1-gire honor): Chiitoi traps / D (3-live 9p), E (8p kanchan) & F (3p penchan/kanchan)

**`.reveal.spotlights[0].title`**

- Old: Middle-Heavy Row-1 Chiitoitsu Alarm
- New: Middle-Heavy Row-1 Chiitoi Alarm

**`.reveal.spotlights[0].body`**

- Old: Cutting 4s, 7m, 5p, 6p from hand in Row 1 with ZERO honors spikes Chiitoitsu odds 4.9× (20.38% vs 4.13% in Houou)!
- New: Cutting 4s, 7m, 5p, 6p from hand in Row 1 with zero honors raises Chiitoi odds 4.9× (20.38% vs 4.13% in Houou).

**`.reveal.spotlights[1].title`**

- Old: Even 3-Out Honors (A: P, C: W) Triple to ~1.00%!
- New: Even 3-Out Honors (A: Haku, C: West) Triple to ~1.00%

**`.reveal.spotlights[1].body`**

- Old: Normally a 3-out honor is ~0.29% risk. Against a Row-1 middle-heavy pond, A (2-gire P) JUMPS 3.4×–3.7× to 0.99%–1.09% (over 91% Chiitoitsu tanki!), and C (1-gire W) is even worse (only 1 on table AND breaks WW pair to 3-shanten)!
- New: Normally a 3-out honor is ~0.29% risk. Against a Row-1 middle-heavy pond, A (2-gire Haku) rises 3.4×–3.7× to 0.99%–1.09% (over 91% Chiitoi tanki), and C (1-gire West) is worse still (only 1 on table and breaks WW pair to 3-shanten).

**`.reveal.spotlights[2].body`**

- Old: With 3 copies of B (1s) in hand (1 live) AND 4s cut, 1s has zero ryanmen/kanchan/penchan/shanpon (~0.28%). D (shonpai 9p) leaves 3 live Chiitoi copies + shanpon; E (8p) still loses to 79p kanchan; F (3p) still faces 12p penchan and 24p kanchan!
- New: With 3 copies of B (1s) in hand (1 live) and 4s cut, 1s has zero ryanmen/kanchan/penchan/shanpon (~0.28%). D (shonpai 9p) leaves 3 live Chiitoi copies + shanpon; E (8p) still loses to 79p kanchan; F (3p) still faces 12p penchan and 24p kanchan.

**`.reveal.hidden_hands[0].wait_label`**

- Old: CHIITOITSU TANKI
- New: CHIITOI TANKI

**`.reveal.hidden_hands[0].value_badge`**

- Old: Hell-Wait P Tanki (6,400 Ippatsu! 1s passes!)
- New: Hell Wait Haku Tanki (6,400 Ippatsu; 1s passes)

**`.reveal.outcome_text`**

- Old: Player trusted 2-gire P and dealt directly into Toimen's hell-wait P tanki (Riichi + Ippatsu + Chiitoitsu = 6,400 paid; Toimen collected 7,400 with the Riichi stick).
- New: Player trusted 2-gire Haku and dealt into Toimen's hell wait Haku tanki (Riichi + Ippatsu + Chiitoi = 6,400 paid; Toimen collected 7,400 with the Riichi stick).

**`.reveal.stat_preview.headline`**

- Old: 3-Out Honor Risk: 0.29% Normal → 0.99% vs. Row-1 Tell (3.4x!)
- New: 3-Out Honor Risk: 0.29% Normal → 0.99% vs. Row-1 Tell (3.4x)

**`.chart.slide_title`**

- Old: Row-1 Middle-Heavy Discards Triple 3-Out Honor Deal-In Risk (92% Chiitoitsu!)
- New: Row-1 Middle-Heavy Discards Triple 3-Out Honor Deal-In Risk (92% Chiitoi)

**`.chart.kpis[0].delta`**

- Old: 92.9% Chiitoitsu!
- New: 92.9% Chiitoi

**`.chart.kpis[1].delta`**

- Old: 91.7% Chiitoitsu!
- New: 91.7% Chiitoi

**`.chart.kpis[2].delta`**

- Old: 91.6% Chiitoitsu!
- New: 91.6% Chiitoi

**`.chart.svg.legend[0].label`**

- Old: 3-Out Honor w/ Row-1 Tell (A: P)
- New: 3-Out Honor w/ Row-1 Tell (A: Haku)

**`.chart.svg.legend[1].label`**

- Old: 3-Out Suji 1/9 (B: 1s, Recommended!)
- New: 3-Out Suji 1/9 (B: 1s, Recommended)

**`.chart.svg.groups[0].title`**

- Old: 3-OUT HONOR SPIKES TO ~1.0% UNDER ROW-1 TELL, WHILE 3-OUT SUJI 1/9 STAYS ~0.28%–0.33%
- New: 3-OUT HONOR RISES TO ~1.0% UNDER ROW-1 TELL, WHILE 3-OUT SUJI 1/9 STAYS ~0.28%–0.33%

**`.chart.svg.groups[0].rows[0].label`**

- Old: Houou · 3-Out Honor Tell (A: P)
- New: Houou · 3-Out Honor Tell (A: Haku)

**`.chart.svg.groups[0].rows[3].label`**

- Old: Throne · 3-Out Honor Tell (A: P)
- New: Throne · 3-Out Honor Tell (A: Haku)

**`.chart.svg.groups[0].rows[6].label`**

- Old: Jade · 3-Out Honor Tell (A: P)
- New: Jade · 3-Out Honor Tell (A: Haku)

**`.chart.svg.footnote`**

- Old: Shonpai honors jump even worse (Houou 4.49% vs nakasuji 2.58%). Under a Chiitoi Row-1 tell, prefer 3-out suji 1/9 over even 3-out honors!
- New: Shonpai honors rise even higher (Houou 4.49% vs nakasuji 2.58%). Under a Chiitoi Row-1 tell, prefer 3-out suji 1/9 over even 3-out honors.

**`.chart.controls`**

- Old: 2022–2026 3-out (1 live) honors facing Row-1 Chiitoitsu tell (>=3 distinct 3–7 tedashi across >=2 suits, <=1 honor) vs normal openings.
- New: 2022–2026 3-out (1 live) honors facing Row-1 Chiitoi tell (>=3 distinct 3–7 tedashi across >=2 suits, <=1 honor) vs normal openings.

**`.chart.table_rule`**

- Old: Against a Row-1 middle-heavy pond (3+ distinct 3–7 tedashi, <=1 honor), treat even 3-out honors as ~1% Chiitoitsu traps and prefer 3-out suji terminals!
- New: Against a Row-1 middle-heavy pond (3+ distinct 3–7 tedashi, <=1 honor), treat even 3-out honors as ~1% Chiitoi risks and prefer 3-out suji terminals.

**`.cheatsheet.rule`**

- Old: Row-1 middle-heavy discards (3+ 3–7 tedashi): 3-out honors triple to ~1% (92% Chiitoi)!
- New: Row-1 middle-heavy discards (3+ 3–7 tedashi): 3-out honors triple to ~1% (92% Chiitoi).

## WWYD 32 (q48_suji_dora_gravity_trap)

28 changes

**`.meta.difficulty_reason`**

- Old: Counter-intuitive defense tradeoff: suji exact dora 7s is 2.1x deadlier (~6.8%) plus extra han, so 1-gire honor East (1.51% deal-in / 2.13% wait) beats suji.
- New: Counter-intuitive defense tradeoff: suji exact dora 7s is 2.1x riskier (~6.8%) plus extra han, so 1-gire honor East (1.51% deal-in / 2.13% wait) beats suji.

**`.question.brief[1]`**

- Old: Dora is 7s (indicator 6s). Toimen passed 4s on Turn 7, making 7s a pure SUJI tile, while East (E) is a 1-gire honor (2 out, 2 live).
- New: Dora is 7s (indicator 6s). Toimen passed 4s on Turn 7, making 7s a pure suji tile, while East is a 1-gire honor (2 out, 2 live).

**`.question.brief[2]`**

- Old: Do you trust suji 7s (the exact Dora!), or cut 1-gire East?
- New: Do you trust suji 7s (the exact Dora), or cut 1-gire East?

**`.question.guided_focus.tag`**

- Old: SUJI 7s IS THE EXACT DORA!
- New: SUJI 7s IS THE EXACT DORA

**`.question.options[0].title`**

- Old: Discard East (E)
- New: Discard East

**`.question.options[1].subtitle`**

- Old: Suji to Turn-7 4s, EXACT DORA, shonpai (3 live)
- New: Suji to Turn-7 4s, exact Dora, shonpai (3 live)

**`.question.options[2].title`**

- Old: Discard Haku (P)
- New: Discard Haku

**`.reveal.verdict_headline`**

- Old: A: Discard East (E)
- New: A: Discard East

**`.reveal.verdict_sub`**

- Old: Suji Exact Dora B (7s, 6.21%–6.84%) is 2.1× deadlier than normal suji (3.21%), AND >4× riskier than 1-gire A (E: 1.51% deal-in / 2.13% wait) vs. shonpai C (P: 3.22% deal-in / 4.32% wait)!
- New: Suji Exact Dora B (7s, 6.21%–6.84%) is 2.1× riskier than normal suji (3.21%) and >4× riskier than 1-gire A (East: 1.51% deal-in / 2.13% wait) vs. shonpai C (Haku: 3.22% deal-in / 4.32% wait).

**`.reveal.trap_label`**

- Old: B (Suji Dora 7s): deals straight into Toimen's 89s penchan for 5,200–8,000+!
- New: B (Suji Dora 7s): deals into Toimen's 89s penchan for 5,200–8,000+

**`.reveal.spotlights[0].title`**

- Old: Why Suji Exact Dora Explodes to 6.21%–6.84%
- New: Why Suji Exact Dora Rises to 6.21%–6.84%

**`.reveal.spotlights[0].body`**

- Old: Opponents keep awkward 89s penchan, 68s kanchan, and 77s pairs specifically to catch the Dora! Suji only blocks 56s ryanmen, leaving exact-dora suji as deadly as a raw non-suji 1/9 (6.67%)!
- New: Opponents keep awkward 89s penchan, 68s kanchan, and 77s pairs specifically to catch the Dora. Suji only blocks 56s ryanmen, leaving exact-dora suji as risky as a raw non-suji 1/9 (6.67%).

**`.reveal.spotlights[1].title`**

- Old: Turn-7 4s Suji Does NOT Stop 89s Penchan
- New: Turn-7 4s Suji Does Not Stop 89s Penchan

**`.reveal.spotlights[1].body`**

- Old: Toimen held 0m + 89s and declared Turn-4 Riichi on a pure 7s Dora penchan! Every hit also gifts the opponent +1 han for the Dora itself.
- New: Toimen held 0m + 89s and declared Turn-4 Riichi on a pure 7s Dora penchan. Every hit also gives the opponent +1 han for the Dora itself.

**`.reveal.spotlights[2].title`**

- Old: 1-Gire A (East: 1.51% Deal-In) Beats B (7s) and Shonpai C (P: 3.22%)
- New: 1-Gire A (East: 1.51% Deal-In) Beats B (7s) and Shonpai C (Haku: 3.22%)

**`.reveal.spotlights[2].body`**

- Old: In South 1, East is neither round wind nor Toimen's seat wind: cutting 1-gire A (E, 1.51% deal-in / 2.13% wait in 99k Balanced Games) protects your 32,900 lead at less than half the deal-in risk of shonpai dragon C (P: 3.22% deal-in / 4.32% wait) and 1/4 the risk of suji dora B (7s: 6.21%–6.84% + extra han)!
- New: In South 1, East is neither round wind nor Toimen's seat wind: cutting 1-gire A (East, 1.51% deal-in / 2.13% wait in 99k Balanced Games) protects Player's 32,900 lead at less than half the deal-in risk of shonpai dragon C (Haku: 3.22% deal-in / 4.32% wait) and 1/4 the risk of suji dora B (7s: 6.21%–6.84% + extra han).

**`.reveal.hidden_hands[0].value_badge`**

- Old: Riichi · 0m · Dora 1 (7s) = 5,200–8,000+!
- New: Riichi · 0m · Dora 1 (7s) = 5,200–8,000+

**`.reveal.outcome_text`**

- Old: 8d Player refused to touch Suji Dora 7s and cut 1-gire East (SAFE!), dodging Toimen's exact 89s → 7s penchan. Kamicha later won 5,200 off Toimen.
- New: 8d Player held Suji Dora 7s and cut 1-gire East, avoiding Toimen's exact 89s → 7s penchan. Kamicha later won 5,200 off Toimen.

**`.reveal.stat_preview.headline`**

- Old: Houou Suji Exact Dora: 6.21% vs. 3.16% Normal Suji (1.97×!)
- New: Houou Suji Exact Dora: 6.21% vs. 3.16% Normal Suji (1.97×)

**`.reveal.stat_preview.sub`**

- Old: Combined 2.60M games: 6.75% vs. 3.21% (2.10×) + extra dora han!
- New: Combined 2.60M games: 6.75% vs. 3.21% (2.10×) + extra dora han

**`.chart.slide_title`**

- Old: Dora Gravity Doubles Suji Deal-In Frequency (2.1×) AND Inflates Every Hit by +1 Han
- New: Dora Gravity Doubles Suji Deal-In Frequency (2.1×) and Adds +1 Han to Every Hit

**`.chart.kpis[1].sub`**

- Old: Matches raw non-suji 1/9 (6.67%)!
- New: Matches raw non-suji 1/9 (6.67%)

**`.chart.svg.groups[0].rows[2].label`**

- Old: 0-Gire Shonpai Honor (C: P · 99k)
- New: 0-Gire Shonpai Honor (C: Haku · 99k)

**`.chart.svg.groups[0].rows[3].label`**

- Old: 1-Gire Honor (A: E · 99k Deal-In)
- New: 1-Gire Honor (A: East · 99k Deal-In)

**`.chart.svg.footnote`**

- Old: Non-suji exact dora also surges to 11.02% (vs. 8.32% non-dora), and even the non-suji dora indicator adds +1.13 pp (9.35% vs. 8.22%).
- New: Non-suji exact dora also rises to 11.02% (vs. 8.32% non-dora), and even the non-suji dora indicator adds +1.13 pp (9.35% vs. 8.22%).

**`.chart.table_rule`**

- Old: Treat a Suji Exact Dora (~6.2%–6.8% + extra han!) as a live musuji terminal: ALWAYS cut a 1-gire honor (1.51% deal-in / 2.13% wait) ahead of shonpai honors (3.22% deal-in) and suji dora!
- New: Treat a Suji Exact Dora (~6.2%–6.8% + extra han) as a live musuji terminal: always cut a 1-gire honor (1.51% deal-in / 2.13% wait) ahead of shonpai honors (3.22% deal-in) and suji dora.

**`.chart.caveat`**

- Old: Only if you see 3 out on the suji dora (killing shanpon) OR kabe kills its kanchan/penchan does suji dora recover normal safety. Note: 1.51% (1-gire) and 3.22% (0-gire) are deal-in rates from the 99,000 Balanced Games benchmark (wait rates: 2.13% and 4.32%).
- New: Only if 3 are out on the suji dora (ruling out shanpon) or kabe rules out its kanchan/penchan does suji dora recover normal safety. Note: 1.51% (1-gire) and 3.22% (0-gire) are deal-in rates from the 99,000 Balanced Games benchmark (wait rates: 2.13% and 4.32%).

**`.cheatsheet.rule`**

- Old: Suji exact dora is 2.1× deadlier (~6.8%) + costs an extra han; cut 1-gire honors first!
- New: Suji exact dora is 2.1× riskier (~6.8%) + costs an extra han; cut 1-gire honors first.

## WWYD 33 (q81_late_wall_cheap_noten_call)

18 changes

**`.question.brief[0]`**

- Old: East 3, Turn 17, ONLY 7 LIVE TILES LEFT! Player (South, 3rd, 18,300) is open with Chi 234m facing Shimocha (West, 2nd, 32,100) Riichi from Turn 9.
- New: East 3, Turn 17, only 7 live tiles left. Player (South, 3rd, 18,300) is open with Chi 234m facing Shimocha (West, 2nd, 32,100) Riichi from Turn 9.

**`.question.brief[1]`**

- Old: Kamicha just discarded 7m. Calling Pon 7m and pushing non-genbutsu suji 3m (6m in Shimocha's pond) enters 1,000-pt Tanyao tenpai waiting on 7s kanchan, with ONLY 1 LIVE OUT LEFT (3 out on 7s)!
- New: Kamicha just discarded 7m. Calling Pon 7m and pushing non-genbutsu suji 3m (6m in Shimocha's pond) enters 1,000-pt Tanyao tenpai waiting on 7s kanchan, with only 1 live out left (3 out on 7s).

**`.question.brief[2]`**

- Old: Why on earth push a non-genbutsu tile with only 7 draws left for a 1-out 1,000-pt hand? Should you call Pon 7m or Pass?
- New: Why push a non-genbutsu tile with only 7 draws left for a 1-out 1,000-pt hand? Should you call Pon 7m or pass?

**`.question.guided_hint`**

- Old: With only 7 draws left in the wall, you are NOT calling to win a 1,000-pt hand: calculate the Exhaustive Draw noten bappu swing!
- New: With only 7 draws left in the wall, you are not calling to win a 1,000-pt hand: calculate the Exhaustive Draw noten bappu swing.

**`.reveal.verdict_sub`**

- Old: Late-wall (1–16 left) cheap 1–2 out non-genbutsu calls print +441 to +955 pts via +965–+1,649 draw transfer!
- New: Late-wall (1–16 left) cheap 1–2 out non-genbutsu calls earn +441 to +955 pts via +965–+1,649 draw transfer.

**`.reveal.trap_label`**

- Old: A (Pass): sacrifices a massive +1,420 to +1,649 pt draw-transfer engine on a safe suji 3m!
- New: A (Pass): gives up a +1,420 to +1,649 pt draw-transfer edge on a safe suji 3m.

**`.reveal.spotlights[1].title`**

- Old: You Are Calling for Noten Bappu, Not to Win!
- New: Player Is Calling for Noten Bappu, Not to Win

**`.reveal.spotlights[1].body`**

- Old: With 1–8 tiles left, cheap ≤2,000-pt 1–2 out non-genbutsu calls earn +1,420 pts (Houou), +1,649 pts (Throne), and +1,510 pts (Jade) in draw transfer alone!
- New: With 1–8 tiles left, cheap ≤2,000-pt 1–2 out non-genbutsu calls earn +1,420 pts (Houou), +1,649 pts (Throne), and +1,510 pts (Jade) in draw transfer alone.

**`.reveal.hidden_hands[0].value_badge`**

- Old: Suji 3m passes cleanly into 2-way Tenpai Draw!
- New: Suji 3m passes cleanly into 2-way Tenpai Draw

**`.reveal.outcome_text`**

- Old: Player called Pon 7m, cut suji 3m cleanly, and reached Exhaustive Draw (+1,500 for Player & Shimocha vs −1,500 each for Toimen & Kamicha: a +3,000 swing vs folding)!
- New: Player called Pon 7m, cut suji 3m cleanly, and reached Exhaustive Draw (+1,500 for Player & Shimocha vs −1,500 each for Toimen & Kamicha: a +3,000 swing vs folding).

**`.reveal.stat_preview.sub`**

- Old: Powered by +965 to +1,649 pts of Exhaustive Draw noten bappu transfer!
- New: Powered by +965 to +1,649 pts of Exhaustive Draw noten bappu transfer

**`.chart.slide_title`**

- Old: With 1–16 Tiles Left, Even 1–2 Out Cheap Non-Genbutsu Calls Print EV via Noten Bappu
- New: With 1–16 Tiles Left, Even 1–2 Out Cheap Non-Genbutsu Calls Earn EV via Noten Bappu

**`.chart.kpis[1].sub`**

- Old: 2024 1–16 left · 1–8 left surges to +920 pts (+1,649 draw!)
- New: 2024 1–16 left · 1–8 left rises to +920 pts (+1,649 draw)

**`.chart.svg.groups[1].rows[1].tag`**

- Old: 1–8: +920!
- New: 1–8: +920

**`.chart.svg.groups[1].rows[2].tag`**

- Old: MASSIVE!
- New: LARGEST GAIN

**`.chart.svg.groups[2].rows[1].tag`**

- Old: 1–8: +822!
- New: 1–8: +822

**`.chart.svg.groups[2].rows[2].tag`**

- Old: MASSIVE!
- New: LARGEST GAIN

**`.chart.caveat`**

- Old: Reverses if your only post-call discard is a raw dora musuji into a high-value Riichi when you already hold a safe placement lead.
- New: Reverses if the only post-call discard is a raw dora musuji into a high-value Riichi when you already hold a safe placement lead.

## WWYD 34 (q20_gyakugiri_5_to_2_decl)

29 changes

**`.meta.difficulty_reason`**

- Old: Sharp reverse-order inversion: 5m -> *2m tedashi turns terminal 1m into an 18.21% shanpon/tanki trap, making central 4m safer by -5.91 pp.
- New: Sharp reverse-order inversion: 5m -> *2m tedashi turns terminal 1m into an 18.21% shanpon/tanki risk, making central 4m safer by -5.91 pp.

**`.question.brief[0]`**

- Old: South 2, 0 Honba, Turn 9 (37 live tiles left). Player (East Dealer, 2nd, 25,700) is closed 1-shanten with ZERO genbutsu, ZERO suji, and ZERO honors against Toimen’s Turn-8 Ippatsu Riichi (*2m).
- New: South 2, 0 Honba, Turn 9 (37 live tiles left). Player (East Dealer, 2nd, 25,700) is closed 1-shanten with zero genbutsu, zero suji, and zero honors against Toimen's Turn-8 Ippatsu Riichi (*2m).

**`.question.brief[1]`**

- Old: Toimen cut 5m tedashi on Turn 5, then declared Riichi on *2m tedashi on Turn 8 (reverse order 5m → *2m, zero 4-out dead tiles on the entire board, and zero 1-chance near 1m or 4m!).
- New: Toimen cut 5m tedashi on Turn 5, then declared Riichi on *2m tedashi on Turn 8 (reverse order 5m → *2m, zero 4-out dead tiles on the entire board, and zero one-chance near 1m or 4m).

**`.question.guided_focus.tag`**

- Old: 5m (T5) -> *2m (T8) REVERSE ORDER!
- New: 5m (T5) -> *2m (T8) REVERSE ORDER

**`.question.guided_hint`**

- Old: Normally terminal 1m looks far safer than central 4m after 2m is cut! Ask what cutting 5m BEFORE *2m tedashi (gyakugiri) does to 1m versus 4m.
- New: Normally terminal 1m looks far safer than central 4m after 2m is cut. Ask what cutting 5m before *2m tedashi (gyakugiri) does to 1m versus 4m.

**`.reveal.verdict_sub`**

- Old: Reverse order 5m → *2m makes terminal 1m an 18.21% bomb: central 4m beats 1m by −5.91 pp (12.30% vs 18.21%)!
- New: Reverse order 5m → *2m makes terminal 1m an 18.21% risk: central 4m beats 1m by −5.91 pp (12.30% vs 18.21%).

**`.reveal.trap_label`**

- Old: A (1m, fake sotogawa terminal): 5m→*2m spikes 1m to 18.21% in Houou (108 1-only vs 22 4-only hits!)
- New: A (1m, fake sotogawa terminal): 5m→*2m raises 1m to 18.21% in Houou (108 1-only vs 22 4-only hits)

**`.reveal.spotlights[0].body`**

- Old: Cutting 5m tedashi on Turn 5 suppresses 56m ryanmen (which would hit 4m alone), removing a huge share of central 4m’s normal danger.
- New: Cutting 5m tedashi on Turn 5 suppresses 56m ryanmen (which would hit 4m alone), removing a large share of central 4m's normal danger.

**`.reveal.spotlights[1].title`**

- Old: Later *2m Tedashi Riichi Tile Screams 112m → 11m!
- New: Later *2m Tedashi Riichi Tile Points to 112m → 11m

**`.reveal.spotlights[1].body`**

- Old: Reverse order 5m → *2m tedashi is the classic gyakugiri signature of 112m → 11m shanpon (hitting 1m alone!) or 223m → 23m, spiking terminal 1m to 18.21% in Houou!
- New: Reverse order 5m → *2m tedashi is the classic gyakugiri signature of 112m → 11m shanpon (hitting 1m alone) or 223m → 23m, raising terminal 1m to 18.21% in Houou.

**`.reveal.spotlights[2].title`**

- Old: Central 4m Beats Terminal 1m by −5.91 pp!
- New: Central 4m Beats Terminal 1m by −5.91 pp

**`.reveal.spotlights[2].body`**

- Old: In 2022–2026 same-hand 1 vs. 4 comparisons after 5→*2 tedashi, central 4 beats terminal 1 across every room: Houou 12.30% vs 18.21%, Throne 11.17% vs 16.80%, Jade 13.25% vs 17.63%!
- New: In 2022–2026 same-hand 1 vs. 4 comparisons after 5→*2 tedashi, central 4 beats terminal 1 across every room: Houou 12.30% vs 18.21%, Throne 11.17% vs 16.80%, Jade 13.25% vs 17.63%.

**`.reveal.hidden_hands[0].value_badge`**

- Old: Riichi · Pinfu · 0s (both 1m & 4m pass here; 3s/6s deal in!)
- New: Riichi · Pinfu · 0s (both 1m & 4m pass here; 3s/6s deal in)

**`.reveal.outcome_text`**

- Old: In the real game, Player cut 1m twice and survived only because Toimen had already locked 123m and waited on 3s–6s–9s (Shimocha later won on Toimen’s 4m for 8,000). Across 1,455 Houou 5→*2 hands, cutting 4m over 1m slashes deal-in risk by −5.91 pp!
- New: In the real game, Player cut 1m twice and survived only because Toimen had already locked 123m and waited on 3s–6s–9s (Shimocha later won by Ron on Toimen's 4m for 8,000). Across 1,455 Houou 5→*2 hands, cutting 4m over 1m lowers deal-in risk by −5.91 pp.

**`.reveal.stat_preview.sub`**

- Old: +5.91 pp worse on terminal 1 (108 vs 22 exclusive hits in Houou!)
- New: +5.91 pp worse on terminal 1 (108 vs 22 exclusive hits in Houou)

**`.chart.slide_title`**

- Old: Reverse Order 5 → *2 (Gyakugiri) Flips Terminal 1 Into an 18% Trap: Worse Than Central 4!
- New: Reverse Order 5 → *2 (Gyakugiri) Makes Terminal 1 an 18% Risk: Worse Than Central 4

**`.chart.kpis[0].delta`**

- Old: +5.91 pp worse on 1!
- New: +5.91 pp worse on 1

**`.chart.kpis[0].sub`**

- Old: n = 1,455 pairs (108 1-only vs 22 4-only!)
- New: n = 1,455 pairs (108 1-only vs 22 4-only)

**`.chart.kpis[1].delta`**

- Old: +5.63 pp worse on 1!
- New: +5.63 pp worse on 1

**`.chart.kpis[2].delta`**

- Old: +4.38 pp worse on 1!
- New: +4.38 pp worse on 1

**`.chart.kpis[2].sub`**

- Old: n = 5,064 pairs (vs normal 2→5: 2.44%!)
- New: n = 5,064 pairs (vs normal 2→5: 2.44%)

**`.chart.svg.legend[0].label`**

- Old: Terminal 1/9 (Fake Sotogawa Trap!)
- New: Terminal 1/9 (Fake Sotogawa Trap)

**`.chart.svg.groups[0].title`**

- Old: REVERSE ORDER 5 → *2 DECLARATION (Central 4 Beats Terminal 1 by 4.4–5.9 pp!)
- New: REVERSE ORDER 5 → *2 DECLARATION (Central 4 Beats Terminal 1 by 4.4–5.9 pp)

**`.chart.svg.groups[1].title`**

- Old: CONTRAST: NORMAL ORDER 2 → 5 (Terminal 1 Is 6× Safer!)
- New: CONTRAST: NORMAL ORDER 2 → 5 (Terminal 1 Is 6× Safer)

**`.chart.svg.groups[1].subtitle`**

- Old: Order is everything: 2→5 makes 1 genuine sotogawa (2.4% vs 4.6%)
- New: Order matters: 2→5 makes 1 genuine sotogawa (2.4% vs 4.6%)

**`.chart.svg.footnote`**

- Old: Even when BOTH 5 and 2 are cut before Riichi (all timings), 1 still hits 15.60% vs 4 at 11.42% in Houou (+4.18 pp).
- New: Even when both 5 and 2 are cut before Riichi (all timings), 1 still hits 15.60% vs 4 at 11.42% in Houou (+4.18 pp).

**`.chart.table_rule`**

- Old: When Riichi cuts 5 BEFORE 2 (gyakugiri), NEVER treat 1 as safe sotogawa: 1 explodes to 15%–18%, making central 4 safer than terminal 1!
- New: When Riichi cuts 5 before 2 (gyakugiri), do not treat 1 as safe sotogawa: 1 rises to 15%–18%, making central 4 safer than terminal 1.

**`.chart.caveat`**

- Old: Both 1 (18%) and 4 (12%) are still dangerous: if you hold a clean genbutsu, suji, or safe honor, cut that first. When forced to pick between 1 and 4 in a 5→*2 suit, 4 beats 1 by 4.4–5.9 pp!
- New: Both 1 (18%) and 4 (12%) are still dangerous: with a clean genbutsu, suji, or safe honor in hand, cut that first. When forced to pick between 1 and 4 in a 5→*2 suit, 4 beats 1 by 4.4–5.9 pp.

**`.cheatsheet.rule`**

- Old: After 5 → *2 tedashi (gyakugiri), terminal 1 explodes to ~18%: cut 4 over 1!
- New: After 5 → *2 tedashi (gyakugiri), terminal 1 rises to ~18%: cut 4 over 1.

## WWYD 35 (q45_simple_to_terminal_return_myth)

23 changes

**`.meta.title`**

- Old: Simple → Terminal Return Does NOT Kill Sotogawa
- New: Simple → Terminal Return Does Not Remove Sotogawa

**`.meta.difficulty_reason`**

- Old: Myth-busting sotogawa read: cross-suit 6p -> 1m tedashi does NOT ruin 7p sotogawa (2.49%), so trust 7p over unprotected 7m.
- New: Sotogawa myth check: cross-suit 6p -> 1m tedashi does not void 7p sotogawa (2.49%), so trust 7p over unprotected 7m.

**`.question.brief[1]`**

- Old: Look at Dealer's opening: Turn-2 6p tedashi (1st simple!) immediately followed by Turn-3 1m tedashi (a cross-suit terminal!).
- New: Look at Dealer's opening: Turn-2 6p tedashi (1st simple) immediately followed by Turn-3 1m tedashi (a cross-suit terminal).

**`.question.brief[2]`**

- Old: Classic theory warns "6p before 1m means 566p, ruining 7p sotogawa!" Should you abandon 7p and cut 7m instead?
- New: Classic theory warns "6p before 1m means 566p, voiding 7p sotogawa." Should you give up on 7p and cut 7m instead?

**`.question.guided_hint`**

- Old: Test the classic "simple before terminal = 566p" myth against real 4-million-game data: does cutting 1m tedashi after 6p actually ruin 7p sotogawa?
- New: Test the classic "simple before terminal = 566p" myth against real 4-million-game data: does cutting 1m tedashi after 6p actually void 7p sotogawa?

**`.reveal.verdict_sub`**

- Old: Simple → Terminal tedashi actually has LESS 566p (8.28% vs. 11.22%) and SAFER 7p (2.49% vs. 2.76%)!
- New: Simple → Terminal tedashi actually has less 566p (8.28% vs. 11.22%) and safer 7p (2.49% vs. 2.76%).

**`.reveal.trap_label`**

- Old: A (7m): deals straight into Dealer's 06m → 4m/7m Mangan ryanmen!
- New: A (7m): deals into Dealer's 06m → 4m/7m Mangan ryanmen.

**`.reveal.spotlights[0].title`**

- Old: Turn-2 6p → Turn-3 1m Tedashi Is NOT a 566p Trap!
- New: Turn-2 6p → Turn-3 1m Tedashi Is Not a 566p Trap

**`.reveal.spotlights[0].body`**

- Old: In the data, a cross-suit terminal tedashi right after 6p actually holds 566p LESS often (8.28% vs. 11.22%!) than tsumogiri, leaving 7p at an ultra-safe 2.49%–2.66%!
- New: In the data, a cross-suit terminal tedashi right after 6p actually holds 566p less often (8.28% vs. 11.22%) than tsumogiri, leaving 7p at a low 2.49%–2.66%.

**`.reveal.spotlights[1].body`**

- Old: Dealer held 234p + spare 6p alongside 1m (hoping for 12m/13m or keeping 1m safer), then cut 1m on Turn 3, leaving zero 56p ryanmen!
- New: Dealer held 234p + spare 6p alongside 1m (hoping for 12m/13m or keeping 1m safer), then cut 1m on Turn 3, leaving zero 56p ryanmen.

**`.reveal.spotlights[2].body`**

- Old: Abandoning C (7p) because of an "inverted" 6p → 1m discard order sends A (7m) straight into Dealer's 06m ryanmen, while unprotected musuji B (2p, ~7.3% baseline with zero early 3p/4p cuts) also loses both safety and your 22p pair!
- New: Giving up C (7p) because of an "inverted" 6p → 1m discard order sends A (7m) into Dealer's 06m ryanmen, while unprotected musuji B (2p, ~7.3% baseline with zero early 3p/4p cuts) also loses both safety and Player's 22p pair.

**`.reveal.hidden_hands[0].value_badge`**

- Old: Riichi · Pinfu · 0m (06m → 4m/7m!)
- New: Riichi · Pinfu · 0m (06m → 4m/7m)

**`.reveal.outcome_text`**

- Old: Player didn't get spooked by the 6p → 1m return order and tsumogiri'd 7p (SAFE!), dodging Dealer's 4m/7m ryanmen to escape into Exhaustive Draw.
- New: Player ignored the 6p → 1m return order and discarded 7p tsumogiri (safe), avoiding Dealer's 4m/7m ryanmen and reaching Exhaustive Draw.

**`.chart.slide_title`**

- Old: Myth Busted: Simple → Cross-Suit Terminal Tedashi Makes Sotogawa Slightly SAFER
- New: Simple → Cross-Suit Terminal Tedashi Makes Sotogawa Slightly Safer

**`.chart.kpis[0].delta`**

- Old: −0.27 pp (SAFER, not trap!)
- New: −0.27 pp (safer, not a trap)

**`.chart.kpis[1].delta`**

- Old: −0.08 pp (SAFER, not trap!)
- New: −0.08 pp (safer, not a trap)

**`.chart.kpis[2].delta`**

- Old: −0.11 pp (SAFER, not trap!)
- New: −0.11 pp (safer, not a trap)

**`.chart.svg.groups[0].rows[2].tag`**

- Old: NO TRAP!
- New: NO TRAP

**`.chart.svg.footnote`**

- Old: Opposite of textbook folklore: retained 445/566 shapes actually occur LESS often after terminal tedashi (8.28%–8.79%) than after terminal tsumogiri (10.90%–11.22%)!
- New: Opposite of textbook folklore: retained 445/566 shapes actually occur less often after terminal tedashi (8.28%–8.79%) than after terminal tsumogiri (10.90%–11.22%).

**`.chart.table_rule`**

- Old: Never abandon clean early 4/6 sotogawa (~2.5%) just because a cross-suit terminal tedashi followed it: the "simple-before-terminal = 445" rule is a myth!
- New: Never give up clean early 4/6 sotogawa (~2.5%) just because a cross-suit terminal tedashi followed it: the "simple-before-terminal = 445" rule is a myth.

**`.chart.caveat`**

- Old: What ACTUALLY ruins early sotogawa is a SAME-SUIT double-inward cut (3+2) or a LATE same-suit matagi tedashi, NOT a cross-suit terminal.
- New: What actually voids early sotogawa is a same-suit double-inward cut (3+2) or a late same-suit matagi tedashi, not a cross-suit terminal.

**`.cheatsheet.rule`**

- Old: 4/6 → cross-suit 1/9 tedashi does NOT ruin sotogawa (2.49%: stays ultra-safe!).
- New: 4/6 → cross-suit 1/9 tedashi does not void sotogawa (2.49%: stays very safe).

**`.cheatsheet.metric`**

- Old: 2.49% vs 2.76% Houou (myth busted)
- New: 2.49% vs 2.76% Houou (myth disproved)

## WWYD 36 (q15_decl_suji_kanchan_wall)

25 changes

**`.question.brief[0]`**

- Old: East 1, 1 Honba, Turn 14 (15 left). Player (South, 2nd, 22,400, open 0p6p7p) holds ZERO genbutsu against Toimen (North, 4th, 21,400), who declared Riichi on Turn 7.
- New: East 1, 1 Honba, Turn 14 (15 left). Player (South, 2nd, 22,400, open 0p6p7p) holds zero genbutsu against Toimen (North, 4th, 21,400), who declared Riichi on Turn 7.

**`.question.brief[2]`**

- Old: Player just drew 3m and holds both 3m (2 out, 2 live) and 3p (2 out, 2 live): check the ponds carefully for manzu vs. pinzu walls! Dora is 4p.
- New: Player just drew 3m and holds both 3m (2 out, 2 live) and 3p (2 out, 2 live): check the ponds carefully for Manzu vs. Pinzu walls. Dora is 4p.

**`.question.guided_focus.tag`**

- Old: COUNT ALL FOUR 2m ON THE TABLE!
- New: COUNT ALL FOUR 2m ON THE TABLE

**`.question.guided_hint`**

- Old: Riichi-tile suji 3m normally hits 7.4% (mostly 24m kanchan and 12m penchan). Count how many copies of 2m are out across Kamicha's and Toimen's ponds!
- New: Riichi-tile suji 3m normally hits 7.4% (mostly 24m kanchan and 12m penchan). Count how many copies of 2m are out across Kamicha's and Toimen's ponds.

**`.reveal.verdict_sub`**

- Old: 4 out (0 live) 2m disarms *6m Riichi-tile suji 3m to 1.63%: 2.5× safer than unblocked earlier suji 3p (4.13%)!
- New: 4 out (0 live) 2m disarms *6m Riichi-tile suji 3m to 1.63%: 2.5× safer than unblocked earlier suji 3p (4.13%).

**`.reveal.trap_label`**

- Old: B (3p, earlier suji with open 2p/4p), deals directly into Toimen's 1p–2p penchan!
- New: B (3p, earlier suji with open 2p/4p), deals directly into Toimen's 1p–2p penchan

**`.reveal.spotlights[0].title`**

- Old: *6m Riichi Tile Normally Traps 3m (7.4%)
- New: *6m Riichi Tile: 3m Normally 7.4% Risk

**`.reveal.spotlights[0].body`**

- Old: When 2m and 4m are still live, *6m Riichi-tile suji 3m spikes to 7.24%–8.20% because of 24m kanchan and 12m penchan.
- New: When 2m and 4m are still live, *6m Riichi-tile suji 3m rises to 7.24%–8.20% because of 24m kanchan and 12m penchan.

**`.reveal.spotlights[1].title`**

- Old: All Four 2m Visible = 0% Kanchan & 0% Penchan!
- New: All Four 2m Visible = 0% Kanchan & 0% Penchan

**`.reveal.spotlights[1].body`**

- Old: Kamicha cut two 2m and Toimen tsumogiried two 2m (4 out, 0 live!). That single wall eliminates BOTH 24m kanchan AND 12m penchan on 3m, dropping 3m to 1.63%!
- New: Kamicha cut two 2m and Toimen discarded two 2m tsumogiri (4 out, 0 live). That single wall eliminates both 24m kanchan and 12m penchan on 3m, dropping 3m to 1.63%.

**`.reveal.spotlights[2].title`**

- Old: Disarmed A (3m) Crushes Unblocked B (3p)
- New: Disarmed A (3m) Beats Unblocked B (3p)

**`.reveal.spotlights[2].body`**

- Old: Meanwhile 2p and 4p are wide open for B (earlier suji 3p, 4.13%: 2.5× deadlier than walled A: 3m). Tsumogiri disarmed 3m!
- New: Meanwhile 2p and 4p are wide open for B (earlier suji 3p, 4.13%: 2.5× riskier than walled A: 3m). The tsumogiri discards disarmed 3m.

**`.reveal.hidden_hands[0].value_badge`**

- Old: 1p–2p Penchan on 3p (3m passes cleanly!)
- New: 1p–2p Penchan on 3p (3m passes cleanly)

**`.reveal.outcome_text`**

- Old: Player spotted the 4-copy 2m wall and immediately tsumogiried 3m, dodging Toimen's 3p penchan completely! The round reached Exhaustive Draw.
- New: Player spotted the 4-copy 2m wall and immediately discarded 3m tsumogiri, avoiding Toimen's 3p penchan. The round reached Exhaustive Draw.

**`.reveal.stat_preview.headline`**

- Old: 3/7 Riichi-Tile Suji w/ 4-Out Wall: 1.63% vs. Unblocked Earlier 3/7: 4.13%
- New: 3/7 Riichi-Tile Suji with 4-Out Wall: 1.63% vs. Unblocked Earlier 3/7: 4.13%

**`.reveal.stat_preview.sub`**

- Old: 0.00% kanchan & penchan: 2.5× SAFER than earlier suji!
- New: 0.00% kanchan & penchan: 2.5× safer than earlier suji

**`.chart.kpis[0].delta`**

- Old: −5.61 pp · beats 4.13% early!
- New: −5.61 pp · beats 4.13% early

**`.chart.kpis[1].delta`**

- Old: −5.86 pp · 0.00% kanchan!
- New: −5.86 pp · 0.00% kanchan

**`.chart.kpis[2].delta`**

- Old: −6.25 pp · beats early!
- New: −6.25 pp · beats early

**`.chart.svg.legend[2].label`**

- Old: Riichi-Tile Suji 3/7 (4-Out Kanchan Wall: Disarmed!)
- New: Riichi-Tile Suji 3/7 (4-Out Kanchan Wall: Disarmed)

**`.chart.svg.groups[0].title`**

- Old: RANK 3/7 SUJI: WALLING 2 OR 4 KILLS MOROHIKKAKE COMPLETELY
- New: RANK 3/7 SUJI: WALLING 2 OR 4 REMOVES MOROHIKKAKE COMPLETELY

**`.chart.svg.footnote`**

- Old: For 3 (after *6), 4 out on 2 kills BOTH 12 penchan and 24 kanchan; 4 out on 4 kills 24 kanchan. For 2 (after *5), 4 out on 1 or 3 disarms it (4 out on 4 does NOT!).
- New: For 3 (after *6), 4 out on 2 removes both 12 penchan and 24 kanchan; 4 out on 4 removes 24 kanchan. For 2 (after *5), 4 out on 1 or 3 disarms it (4 out on 4 does not).

**`.chart.table_rule`**

- Old: Before rejecting a Riichi-tile suji, check for a 4-out kanchan wall (2/4 for rank 3; 1/3 for rank 2). When walled, it drops to ~1.6% and beats unblocked earlier suji!
- New: Before rejecting a Riichi-tile suji, check for a 4-out kanchan wall (2/4 for rank 3; 1/3 for rank 2). When walled, it drops to ~1.6% and beats unblocked earlier suji.

**`.chart.caveat`**

- Old: Only the KANCHAN tile disarms morohikkake: 4 out on 4 does NOT disarm Riichi-tile suji 2 (13 kanchan is still live!).
- New: Only the kanchan tile disarms morohikkake: 4 out on 4 does not disarm Riichi-tile suji 2 (13 kanchan is still live).

**`.cheatsheet.rule`**

- Old: 4-out kanchan wall (2/4 for 3; 1/3 for 2) disarms Riichi-tile suji to ~1.7%!
- New: 4-out kanchan wall (2/4 for 3; 1/3 for 2) disarms Riichi-tile suji to ~1.7%.

## WWYD 37 (q34_central_both_sides_tedashi)

17 changes

**`.question.brief[1]`**

- Old: Shimocha (4th, 1,000) discarded 8s tedashi (Turn 2) and 4s tedashi (Turn 4), but has discarded ZERO Manzu all round.
- New: Shimocha (4th, 1,000) discarded 8s tedashi (Turn 2) and 4s tedashi (Turn 4), but has discarded zero Manzu all round.

**`.question.brief[2]`**

- Old: You hold musuji 6s (keeps 2m–5m tenpai!) vs. untouched Manzu 6m. Which tile is safest?
- New: You hold musuji 6s (keeps 2m–5m tenpai) vs. untouched Manzu 6m. Which tile is safest?

**`.question.guided_hint`**

- Old: Look at Shimocha's Turns 2 and 4 early tedashi (8s and 4s). How do early tedashi cuts on BOTH sides of a central 6s affect its ryanmen deal-in risk?
- New: Look at Shimocha's Turns 2 and 4 early tedashi (8s and 4s). How do early tedashi cuts on both sides of a central 6s affect its ryanmen deal-in risk?

**`.reveal.verdict_sub`**

- Old: Early tedashi on BOTH sides cuts central 4/5/6 risk in HALF: 6.48% vs. 13.29% (−6.81 pp)
- New: Early tedashi on both sides halves central 4/5/6 risk: 6.48% vs. 13.29% (−6.81 pp)

**`.reveal.trap_label`**

- Old: B (6m): deals straight into Shimocha's 78m → 6m/9m Ippatsu Riichi!
- New: B (6m): deals into Shimocha's 78m → 6m/9m Ippatsu Riichi.

**`.reveal.spotlights[1].body`**

- Old: Cutting 4s on Turn 4 suppresses the low-side 45s ryanmen too! With BOTH sides pruned early, central 6s risk drops from 13.29% down to 6.48%: HALF the danger!
- New: Cutting 4s on Turn 4 suppresses the low-side 45s ryanmen too. With both sides cut early, central 6s risk drops from 13.29% down to 6.48%: half the risk.

**`.reveal.spotlights[2].title`**

- Old: Safest Tile AND Keeps Dealer Ryanmen Tenpai
- New: Safest Tile and Keeps Dealer Ryanmen Tenpai

**`.reveal.spotlights[2].body`**

- Old: A (6s) is both your safest central cut AND maintains your 2m–5m Dealer tenpai, while untouched B (6m) breaks tenpai and deals directly into Shimocha's 78m ryanmen.
- New: A (6s) is both the safest central cut and keeps the 2m–5m Dealer tenpai, while untouched B (6m) breaks tenpai and deals directly into Shimocha's 78m ryanmen.

**`.reveal.hidden_hands[0].value_badge`**

- Old: Riichi · Ippatsu · 0m (5,200+ on 6m!)
- New: Riichi · Ippatsu · 0m (5,200+ on 6m)

**`.reveal.outcome_text`**

- Old: 9d Dealer read Shimocha's 8s + 4s bracket immediately and tsumogiri'd 6s (SAFE!), keeping 2m–5m tenpai. Two turns later Player drew and cut 9m into Shimocha for 2,600.
- New: 9d Dealer read Shimocha's 8s + 4s bracket immediately and discarded 6s tsumogiri (safe), keeping 2m–5m tenpai. Two turns later Player drew and cut 9m into Shimocha for 2,600.

**`.reveal.stat_preview.sub`**

- Old: −6.81 pp (risk cut in half!) · also beats one-side only (12.04%)
- New: −6.81 pp (risk cut in half) · also beats one-side only (12.04%)

**`.chart.slide_title`**

- Old: Early Tedashi on BOTH Sides Cuts Central 4/5/6 Deal-In Risk in Half
- New: Early Tedashi on Both Sides Cuts Central 4/5/6 Deal-In Risk in Half

**`.chart.svg.legend[2].label`**

- Old: BOTH sides early tedashi (Recommended 6s)
- New: Both sides early tedashi (Recommended 6s)

**`.chart.svg.footnote`**

- Old: Cutting ONLY one side drops risk weakly (~−1.3 to −2.7 pp) because danger stays concentrated on the uncut side; BOTH sides are needed to halve risk.
- New: Cutting only one side drops risk weakly (~−1.3 to −2.7 pp) because danger stays concentrated on the uncut side; both sides are needed to halve risk.

**`.chart.table_rule`**

- Old: When forced to cut a musuji central 4/5/6, look for early tedashi on BOTH sides of it (e.g., 4s + 8s for 6s): risk drops in half from ~13.5% to ~6.5%–7.3%.
- New: When forced to cut a musuji central 4/5/6, look for early tedashi on both sides of it (e.g., 4s + 8s for 6s): risk drops in half from ~13.5% to ~6.5%–7.3%.

**`.chart.caveat`**

- Old: One side cut alone barely helps (10.8%–12.0%), and even a both-sides 4/5/6 (~7.4%) is STILL riskier than a clean sotogawa 1–3/7–9 (~5.2%)!
- New: One side cut alone barely helps (10.8%–12.0%), and even a both-sides 4/5/6 (~7.4%) is still riskier than a clean sotogawa 1–3/7–9 (~5.2%).

**`.cheatsheet.rule`**

- Old: Early tedashi on BOTH sides halves central 4/5/6 risk (~13.5% → ~6.9%).
- New: Early tedashi on both sides halves central 4/5/6 risk (~13.5% → ~6.9%).

## WWYD 38 (q08_late_honor_tanki)

34 changes

**`.meta.difficulty_reason`**

- Old: Counter-intuitive wait inversion (2-live 1-gire W beats 3-live shonpai C on Turn 11) plus Riichi vs Dama choice.
- New: Counter-intuitive wait inversion (2-live 1-gire West beats 3-live shonpai Chun on Turn 11) plus Riichi vs Dama choice.

**`.question.brief[0]`**

- Old: East 3, Turn 11 (31 left). Leading 1st (39,000), Player draws Dora E to reach Chiitoitsu Dora 2 tenpai!
- New: East 3, Turn 11 (31 left). Leading 1st (39,000), Player draws Dora East to reach Chiitoi Dora 2 tenpai.

**`.question.brief[1]`**

- Old: Choose between two non-dora honor tanki waits: Red Dragon (Chun / C, shonpai = 3 live) vs. Guest Wind West (W, 1-gire in Shimocha's pond = 2 live).
- New: Choose between two non-dora honor tanki waits: Chun (shonpai = 3 live) vs. Guest Wind West (1-gire in Shimocha's pond = 2 live).

**`.question.brief[2]`**

- Old: Should you wait on 3-live Chun or 2-live W, and declare Riichi or stay Dama?
- New: Should you wait on 3-live Chun or 2-live West, and declare Riichi or stay Dama?

**`.question.guided_focus.tag`**

- Old: CHECK TABLE: 1-GIRE W VS SHONPAI C
- New: CHECK TABLE: 1-GIRE WEST VS SHONPAI CHUN

**`.question.guided_hint`**

- Old: It is Turn 11. Shimocha already discarded W (1-gire = 2 live), while C is shonpai (3 live). Which honor gets locked in pairs vs. tossed by defenders?
- New: It is Turn 11. Shimocha already discarded West (1-gire = 2 live), while Chun is shonpai (3 live). Which honor gets locked in pairs vs. discarded by defenders?

**`.question.options[0].title`**

- Old: Discard W & Riichi on Chun (Rd)
- New: Discard West & Riichi on Chun

**`.question.options[1].title`**

- Old: Discard W & Stay Dama on Chun (Rd)
- New: Discard West & Stay Dama on Chun

**`.question.options[2].title`**

- Old: Discard Chun (Rd) & Stay Dama on W
- New: Discard Chun & Stay Dama on West

**`.question.options[3].title`**

- Old: Discard Chun (Rd) & Riichi on W
- New: Discard Chun & Riichi on West

**`.reveal.verdict_headline`**

- Old: D: Cut Chun (C) & Riichi on W
- New: D: Cut Chun & Riichi on West

**`.reveal.verdict_sub`**

- Old: Mid/late game 1-gire (2 live) honor crushes shonpai (3 live) by +16 pp & +1,573 EV
- New: Mid/late game 1-gire (2 live) honor beats shonpai (3 live) by +16 pp & +1,573 EV

**`.reveal.trap_label`**

- Old: A/B (Wait on shonpai 3-live C): 2 of 3 locked in West's hand!
- New: A/B (Wait on shonpai 3-live Chun): 2 of 3 locked in West's hand

**`.reveal.spotlights[0].body`**

- Old: By Turn 11, shonpai yakuhai like A/B (wait on 3-live C) are heavily concentrated as opponent pairs/triplets or dead wall, AND defenders refuse to drop shonpai dragons.
- New: By Turn 11, shonpai yakuhai like A/B (wait on 3-live Chun) are heavily concentrated as opponent pairs/triplets or dead wall, and defenders refuse to discard shonpai dragons.

**`.reveal.spotlights[1].title`**

- Old: 1-Gire Guest Wind Gets Fed Straight to Riichi
- New: 1-Gire Guest Wind Gets Discarded Into Riichi

**`.reveal.spotlights[1].body`**

- Old: Once 1 copy of W sits in Shimocha's pond (1-gire), opponents treat W as safe betaori (1.51% normal deal-in) and toss it right into your Riichi tanki!
- New: Once 1 copy of West sits in Shimocha's pond (1-gire), opponents treat West as safe betaori (1.51% normal deal-in) and discard it into Player's Riichi tanki.

**`.reveal.spotlights[2].body`**

- Old: T7–11 2-live Guest Wind wins 56.4% (+3,883 EV) vs. 40.4% (+2,310 EV) for 3-live Yakuhai. Unlike C (staying Dama on W for 6,400), at ~39k in East with 0 opponent Riichis, declaring D (Riichi) on 1-gire W (56.4% win) still beats Dama by unlocking Mangan/Haneman while defenders toss 1-gire W (whereas against an existing Riichi at 40k+, Tenhou's Agari Value Index tightens toward Dama/fold).
- New: T7–11 2-live Guest Wind wins 56.4% (+3,883 EV) vs. 40.4% (+2,310 EV) for 3-live Yakuhai. Unlike option C (staying Dama on West for 6,400), at ~39k in East with 0 opponent Riichis, declaring D (Riichi) on 1-gire West (56.4% win) still beats Dama by unlocking Mangan/Haneman while defenders discard 1-gire West (whereas against an existing Riichi at 40k+, a win is worth less to a leader, so the choice tips toward Dama or fold).

**`.reveal.hidden_hands[0].role_tag`**

- Old: SHIMOCHA · WEST · OPEN ×1 (HOLDING Rd PAIR!)
- New: SHIMOCHA · WEST · OPEN ×1 (HOLDING CHUN PAIR)

**`.reveal.hidden_hands[0].value_badge`**

- Old: Holding C C: 2 of 3 remaining Rd were dead in West's hand!
- New: Holding Rd Rd: 2 of 3 remaining Chun were dead in West's hand

**`.reveal.hidden_hands[1].value_badge`**

- Old: Both remaining W tiles were live in the wall!
- New: Both remaining West tiles were live in the wall

**`.reveal.outcome_text`**

- Old: Player cut C (West ponned it!) and declared Riichi on 1-gire W. On the very next cycle, East drew W, saw 1 copy in West's pond, tossed W, and Player won an 8,000-pt Mangan Ron (39,000 → 47,000)!
- New: Player cut Chun (West called Pon on it) and declared Riichi on 1-gire West. On the next cycle, East drew a West tile, saw 1 copy in West's pond, discarded it, and Player won an 8,000-pt Mangan Ron (39,000 → 47,000).

**`.reveal.stat_preview.sub`**

- Old: T12+ Inversion: 40.9% (+2,579) vs. 21.3% (+648), nearly 4× Net EV!
- New: T12+ Inversion: 40.9% (+2,579) vs. 21.3% (+648), nearly 4× Net EV

**`.chart.slide_title`**

- Old: Mid-to-Late Honor Tanki Inversion: 1-Gire (2 Live) Crushes Shonpai (3 Live) by Up to 4× EV
- New: Mid-to-Late Honor Tanki Inversion: 1-Gire (2 Live) Beats Shonpai (3 Live) by Up to 4× EV

**`.chart.kpis[1].sub`**

- Old: Even 1-Live (36.4% / +2,357) crushes 3-Live!
- New: Even 1-Live (36.4% / +2,357) beats 3-Live

**`.chart.kpis[2].delta`**

- Old: 1.9× Win% · 4.0× Net EV!
- New: 1.9× Win% · 4.0× Net EV

**`.chart.svg.legend[0].label`**

- Old: 2 Live (1-Gire: Best!)
- New: 2 Live (1-Gire: Best)

**`.chart.svg.groups[0].subtitle`**

- Old: Player's exact Turn 11 choice: 2-live Guest Wind W vs. 3-live Yakuhai Rd (C)
- New: Player's exact Turn 11 choice: 2-live Guest Wind West vs. 3-live Yakuhai Chun

**`.chart.svg.groups[0].rows[0].label`**

- Old: Guest Wind · 1-Gire (2 live W)
- New: Guest Wind · 1-Gire (2 live West)

**`.chart.svg.groups[0].rows[3].label`**

- Old: Yakuhai · Shonpai (3 live C)
- New: Yakuhai · Shonpai (3 live Chun)

**`.chart.svg.groups[1].title`**

- Old: Late Game (Turns 12+): Massive Inversion (Even 1-Live Beats 3-Live!)
- New: Late Game (Turns 12+): Inversion Widens (Even 1-Live Beats 3-Live)

**`.chart.svg.groups[1].rows[3].tag`**

- Old: +2,579 EV (4×!)
- New: +2,579 EV (4×)

**`.chart.svg.footnote`**

- Old: Why: Late-game shonpai honors are disproportionately held in opponent pairs (3.22% deal-in fear), whereas 1-gire honors get fed freely.
- New: Why: Late-game shonpai honors are disproportionately held in opponent pairs (3.22% deal-in fear), whereas 1-gire honors get discarded freely.

**`.chart.table_rule`**

- Old: From Turn 7 onward, ALWAYS pick a 1-gire (2 live) honor tanki over a shonpai (3 live) honor; in T12+, even a 2-gire (1 live) honor beats shonpai!
- New: From Turn 7 onward, always pick a 1-gire (2 live) honor tanki over a shonpai (3 live) honor; in T12+, even a 2-gire (1 live) honor beats shonpai.

**`.chart.caveat`**

- Old: In early game (Turns 1–6), 3-live Guest Winds still slightly edge 2-live (70.8% / +5,497 vs 69.5% / +4,981) because opponents have not yet locked pairs. At ~39k in East with 0 Riichis, 1-gire W Riichi (56.4% win) still beats Dama (6,400), whereas against an existing Riichi at 40k+ Tenhou's Agari Value Index tightens toward Dama/fold.
- New: In early game (Turns 1–6), 3-live Guest Winds still slightly edge 2-live (70.8% / +5,497 vs 69.5% / +4,981) because opponents have not yet locked pairs. At ~39k in East with 0 Riichis, 1-gire West Riichi (56.4% win) still beats Dama (6,400), whereas against an existing Riichi at 40k+, a win is worth less to a leader, so the choice tips toward Dama or fold.

## WWYD 39 (q42_early_outer_edge_2_to_3)

20 changes

**`.meta.difficulty_reason`**

- Old: Counter-intuitive inward edge read: an early Turn-2 2p tedashi slashes adjacent 3p risk by -4.65 pp (killing 12p/24p), whereas Turn-3 1s gives zero safety to 3s.
- New: Counter-intuitive inward edge read: an early Turn-2 2p tedashi lowers adjacent 3p risk by -4.65 pp (ruling out 12p/24p), whereas Turn-3 1s gives zero safety to 3s.

**`.question.brief[0]`**

- Old: East 3, 1 Honba (Turn 5, 51 left). Player (West, 4th, 15,100) has zero genbutsu, zero suji, and zero honors against Dealer Toimen's blazing Turn-4 Riichi (*8s).
- New: East 3, 1 Honba (Turn 5, 51 left). Player (West, 4th, 15,100) has zero genbutsu, zero suji, and zero honors against Dealer Toimen's early Turn-4 Riichi (*8s).

**`.question.brief[1]`**

- Old: Toimen's SOLE Pinzu discard is Turn-2 2p tedashi, and Toimen has ZERO Manzu discards.
- New: Toimen's sole Pinzu discard is Turn-2 2p tedashi, and Toimen has zero Manzu discards.

**`.question.brief[2]`**

- Old: Between musuji 3p (next to Toimen's early 2p!) and musuji 3m (or 8m), which tile is significantly safer?
- New: Between musuji 3p (next to Toimen's early 2p) and musuji 3m (or 8m), which tile is significantly safer?

**`.question.options[3].subtitle`**

- Old: After Dealer's Turn-3 1s tedashi (1→3 gives 0 protection!)
- New: After Dealer's Turn-3 1s tedashi (1→3 gives 0 protection)

**`.reveal.verdict_sub`**

- Old: Early 2 tedashi slashes adjacent 3 risk by −4.65 pp in Houou (6.85% vs. 11.50%)!
- New: Early 2 tedashi lowers adjacent 3 risk by −4.65 pp in Houou (6.85% vs. 11.50%).

**`.reveal.trap_label`**

- Old: A (3m): deals straight into Dealer's exact 12m penchan wait!
- New: A (3m): deals into Dealer's exact 12m penchan wait.

**`.reveal.spotlights[0].title`**

- Old: Early 2p Tedashi Kills 12p Penchan & 24p Kanchan
- New: Early 2p Tedashi Rules Out 12p Penchan & 24p Kanchan

**`.reveal.spotlights[0].body`**

- Old: Cutting a standalone 2p on Turn 2 almost never leaves 12p or 24p in hand: slashing 3p deal-in risk from 11.50% down to 6.85% in Houou!
- New: Cutting a standalone 2p on Turn 2 almost never leaves 12p or 24p in hand, lowering 3p deal-in risk from 11.50% to 6.85% in Houou.

**`.reveal.spotlights[1].title`**

- Old: Bonus Trap D (3s): Turn-3 1s Does NOT Protect 3s!
- New: Bonus Trap D (3s): Turn-3 1s Does Not Protect 3s

**`.reveal.spotlights[1].body`**

- Old: Unlike 2p → 3p (−4.65 pp), an early 1s cut gives ZERO protection to D (3s: 9.09% vs. 7.95%!) because 24s kanchan and 45s ryanmen stay wide open.
- New: Unlike 2p → 3p (−4.65 pp), an early 1s cut gives zero protection to D (3s: 9.09% vs. 7.95%) because 24s kanchan and 45s ryanmen stay wide open.

**`.reveal.spotlights[2].body`**

- Old: When folding vs. Dealer Riichi, B (3p, 6.85%) beats A (3m, hitting Dealer's exact 12m penchan), D (3s, 9.09%), and even 1-shanten push C (8m, ~8.4% unprotected 2/8)!
- New: When folding vs. Dealer Riichi, B (3p, 6.85%) beats A (3m, hitting Dealer's exact 12m penchan), D (3s, 9.09%), and even 1-shanten push C (8m, ~8.4% unprotected 2/8).

**`.reveal.hidden_hands[0].value_badge`**

- Old: Riichi · 0s (Exact 12m penchan that early 2p kills!)
- New: Riichi · 0s (12m penchan on 3m)

**`.reveal.outcome_text`**

- Old: In the real game Player cut 8m keeping 1-shanten (safe), dodging Dealer's exact 12m → 3m penchan wait; Kamicha later won an 8,000 Ippatsu Ron from Shimocha.
- New: In the real game Player cut 8m keeping 1-shanten (safe), avoiding Dealer's exact 12m → 3m penchan wait; Kamicha later won an 8,000 Ippatsu Ron from Shimocha.

**`.chart.slide_title`**

- Old: Safety Flows INWARD From Edge Cuts Too: Early 2 Cuts 3 Risk by 2.8–4.7 pp
- New: Safety Flows Inward From Edge Cuts Too: Early 2 Lowers 3 Risk by 2.8–4.7 pp

**`.chart.svg.groups[0].subtitle`**

- Old: n = 2,775 / 2,531 · −4.65 pp drop!
- New: n = 2,775 / 2,531 · −4.65 pp drop

**`.chart.svg.footnote`**

- Old: Mechanism: early 2 (or 8) tedashi suppresses BOTH 12 penchan AND 24 kanchan on 3 (leaving only 45 ryanmen and pair waits).
- New: Mechanism: early 2 (or 8) tedashi suppresses both 12 penchan and 24 kanchan on 3 (leaving only 45 ryanmen and pair waits).

**`.chart.table_rule`**

- Old: When forced to cut a musuji 3/7, pick the suit with an early 2/8 tedashi (6.9%–7.5%): it slashes penchan + kanchan risk by 2.8–4.7 pp!
- New: When forced to cut a musuji 3/7, pick the suit with an early 2/8 tedashi (6.9%–7.5%): it lowers penchan + kanchan risk by 2.8–4.7 pp.

**`.chart.caveat`**

- Old: Only applies to EARLY pre-Riichi 2/8 tedashi (not a late declaration *2, which can be 234 → cut *2 or 223 → cut *2!).
- New: Only applies to early pre-Riichi 2/8 tedashi (not a late declaration *2, which can be 234 → cut *2 or 223 → cut *2).

**`.cheatsheet.rule`**

- Old: Early 2/8 tedashi protects adjacent 3/7 (−2.8 to −4.7 pp) by killing 12 & 24 waits.
- New: Early 2/8 tedashi protects adjacent 3/7 (−2.8 to −4.7 pp) by ruling out 12 & 24 waits.

## WWYD 40 (q80_cheap_ryanmen_open_call)

16 changes

**`.meta.difficulty_reason`**

- Old: Counter-intuitive calling tradeoff: 6 live full-yaku ryanmen outs flip a 2,000-pt non-genbutsu call cleanly positive (+463 to +638 pts EV vs passing).
- New: Counter-intuitive calling tradeoff: 6 live full-yaku ryanmen outs turn a 2,000-pt non-genbutsu call positive (+463 to +638 pts EV vs passing).

**`.question.brief[0]`**

- Old: East 1, Turn 7 (46 live tiles left). Player (West, 3rd in a flat 25,000/25,000/25,000/24,000 table) is open with Pon F facing Shimocha (North, 4th, 24,000) Ippatsu-LIVE Riichi from Turn 6.
- New: East 1, Turn 7 (46 live tiles left). Player (West, 3rd in a flat 25,000/25,000/25,000/24,000 table) is open with Pon Hatsu facing Shimocha (North, 4th, 24,000) Ippatsu-live Riichi from Turn 6.

**`.question.brief[1]`**

- Old: Kamicha just discarded 4s. Calling Chi 4s (consuming 3s 0s) locks in Hatsu + Aka 0s (2,000 pts, full yaku on BOTH ends!) and enters a 6-live-out 2p–5p ryanmen, requiring a non-genbutsu 7m discard into Ippatsu.
- New: Kamicha just discarded 4s. Calling Chi 4s (consuming 3s 0s) locks in Yakuhai Hatsu + aka 0s (2,000 pts, full yaku on both ends) and enters a 6-live-out 2p–5p ryanmen, requiring a non-genbutsu 7m discard into Ippatsu.

**`.question.options[1].subtitle`**

- Old: 2,000-pt Hatsu Aka 0s · full-yaku 2p–5p ryanmen (6 live outs)
- New: 2,000-pt Hatsu + aka 0s · full-yaku 2p–5p ryanmen (6 live outs)

**`.reveal.verdict_sub`**

- Old: Cheap (≤2,000-pt) non-genbutsu calls with 5+ full-yaku outs gain +463 to +638 pts EV across all 3 rooms!
- New: Cheap (≤2,000-pt) non-genbutsu calls with 5+ full-yaku outs gain +463 to +638 pts EV across all 3 rooms.

**`.reveal.trap_label`**

- Old: A (Pass): surrenders a 6-out full-yaku ryanmen + Riichi stick (+3,000 total swing) for a slow 8-ukeire 1-shanten!
- New: A (Pass): gives up a 6-out full-yaku ryanmen + Riichi stick (+3,000 total swing) for a slow 8-ukeire 1-shanten

**`.reveal.spotlights[0].body`**

- Old: Filling the 3s–0s kanchan guarantees Hatsu + Aka 0s (2,000 pts) on BOTH 2p and 5p (6 live outs), avoiding katagari and jumping straight to high-speed tenpai.
- New: Filling the 3s–0s kanchan guarantees Yakuhai Hatsu + aka 0s (2,000 pts) on both 2p and 5p (6 live outs), avoiding katagari and reaching fast tenpai.

**`.reveal.spotlights[1].title`**

- Old: 5+ Live Outs Flips Cheap Non-Genbutsu Calls Positive
- New: 5+ Live Outs Make Cheap Non-Genbutsu Calls Positive

**`.reveal.spotlights[1].body`**

- Old: While 1–2 out cheap non-genbutsu calls are fragile mid-game, 5+ live full-yaku outs deliver +565 pts (Houou), +463 pts (Throne), and +638 pts (Jade)!
- New: While 1–2 out cheap non-genbutsu calls are fragile mid-game, 5+ live full-yaku outs deliver +565 pts (Houou), +463 pts (Throne), and +638 pts (Jade).

**`.reveal.spotlights[2].body`**

- Old: Shimocha’s Turn 6 Riichi is Chiitoitsu waiting on 2m: raw 7m passes cleanly into Ippatsu, and winning captures Shimocha’s 1,000-pt Riichi stick too.
- New: Shimocha's Turn 6 Riichi is Chiitoi waiting on 2m: raw 7m passes cleanly into Ippatsu, and winning captures Shimocha's 1,000-pt Riichi stick too.

**`.reveal.hidden_hands[0].value_badge`**

- Old: Chiitoitsu 2m tanki: 7m passes cleanly into Ippatsu!
- New: Chiitoi 2m tanki: 7m passes cleanly into Ippatsu

**`.reveal.outcome_text`**

- Old: Player called Chi 4s, pushed 7m cleanly into Shimocha’s Ippatsu, and won a 2,000-pt Ron on 2p from Toimen (East Dealer) plus the 1,000-pt Riichi stick (+3,000 total)!
- New: Player called Chi on 4s, pushed 7m into Shimocha's Ippatsu, and won a 2,000-pt Ron on 2p from Toimen (East Dealer) plus the 1,000-pt Riichi stick (+3,000 total).

**`.chart.slide_title`**

- Old: Even at ≤2,000 Pts, 5+ Out Full-Yaku Non-Genbutsu Calls Print +463 to +638 pts EV
- New: Even at ≤2,000 Pts, 5+ Out Full-Yaku Non-Genbutsu Calls Gain +463 to +638 pts EV

**`.chart.svg.legend[0].label`**

- Old: 5+ Live Full-Yaku Outs (Clear Call!)
- New: 5+ Live Full-Yaku Outs (Clear Call)

**`.chart.caveat`**

- Old: Avoid calling on a dangerous central dora musuji when your wait is katagari or only 1–2 outs mid-game.
- New: Avoid calling on a dangerous central dora musuji when the wait is katagari or only 1–2 outs mid-game.

**`.cheatsheet.rule`**

- Old: Cheap ≤2,000 non-genbutsu open call into 5+ live full-yaku outs: CALL (+463–+638 pts EV).
- New: Cheap ≤2,000 non-genbutsu open call into 5+ live full-yaku outs: call (+463–+638 pts EV).

## WWYD 41 (q90_south_2nd_vs_leader_riichi)

30 changes

**`.meta.title`**

- Old: South 2nd (<3,000 Behind) vs. 1st's Riichi: 0.00% Catch!
- New: South 2nd (<3,000 Behind) vs. 1st's Riichi: 0.00% Catch

**`.question.brief[0]`**

- Old: South 3, Turn 18: 0 LIVE TILES LEFT (FINAL DISCARD!). Player (South, 2nd, 27,000) trails 1st-place Kamicha Dealer (East, 27,400, RIICHI Turn 10!) by ONLY 400 pts, while 3rd (22,600) and 4th (22,000) sit just 4,400–5,000 behind!
- New: South 3, Turn 18: 0 live tiles left (final discard). Player (South, 2nd, 27,000) trails 1st-place Kamicha Dealer (East, 27,400, Riichi Turn 10) by only 400 pts, while 3rd (22,600) and 4th (22,000) sit just 4,400–5,000 behind.

**`.question.guided_hint`**

- Old: 1st place is ALREADY tenpai in Riichi, if you push 6m and reach Exhaustive Draw, how often can noten bappu let you overtake 1st?
- New: 1st place is already tenpai in Riichi, if you push 6m and reach Exhaustive Draw, how often can noten bappu let you overtake 1st?

**`.reveal.verdict_sub`**

- Old: When 1st declared Riichi, pushing tenpai on the final discard catches 1st EXACTLY 0.00% of the time!
- New: When 1st declared Riichi, pushing tenpai on the final discard catches 1st exactly 0.00% of the time.

**`.reveal.trap_label`**

- Old: A (6m): 0.00% chance to catch 1st AND deals straight into 1st Dealer's 3m–6m Houtei into 4th!
- New: A (6m): 0.00% chance to catch 1st and deals into 1st Dealer's 3m–6m Houtei, dropping to 4th.

**`.reveal.spotlights[0].title`**

- Old: 1st Place Is ALREADY Tenpai in Riichi!
- New: 1st Place Is Already Tenpai in Riichi

**`.reveal.spotlights[0].body`**

- Old: Because 1st is guaranteed tenpai, BOTH Player and 1st receive the exact same tenpai payment on a draw, keeping the gap frozen at −400! Across 72,007 verified draws (Houou/Throne/Jade), pushing catches 1st 0 out of 72,007 times (0.00%)!
- New: Because 1st is guaranteed tenpai, both Player and 1st receive the exact same tenpai payment on a draw, keeping the gap frozen at −400. Across 72,007 verified draws (Houou/Throne/Jade), pushing catches 1st 0 out of 72,007 times (0.00%).

**`.reveal.spotlights[1].body`**

- Old: With 3rd (22,600) and 4th (22,000) just 5,000 behind, pushing adds +1.0 to +4.2 pp 4th-place risk for 0.00 pp 1st-place upside!
- New: With 3rd (22,600) and 4th (22,000) just 5,000 behind, pushing adds +1.0 to +4.2 pp 4th-place risk for 0.00 pp 1st-place upside.

**`.reveal.spotlights[2].title`**

- Old: 6m Deals Into 1st Dealer's 3m–6m Houtei Bomb!
- New: 6m Deals Into 1st Dealer's 3m–6m Houtei Wait

**`.reveal.spotlights[2].body`**

- Old: 1st-place Dealer holds 34405m 12344p 345s: waiting 3m–6m! Pushing 6m deals into a 7,700–12,000 Dealer Houtei, plunging Player from 2nd straight to 4th!
- New: 1st-place Dealer holds 34405m 12344p 345s: waiting 3m–6m. Pushing 6m deals into a 7,700–12,000 Dealer Houtei, dropping Player from 2nd to 4th.

**`.reveal.hidden_hands[0].value_badge`**

- Old: 6m deals into 12,000 Dealer Houtei → Player plunges to 4th!
- New: 6m deals into 12,000 Dealer Houtei → Player drops to 4th

**`.reveal.outcome_text`**

- Old: Player smartly FOLDED post-Riichi genbutsu 8m, dodging 1st Dealer's 3m–6m Houtei bomb! Even paying −1,000 noten, Player stayed cleanly in 2nd (26,000 vs 21,600 3rd / 21,000 4th) heading into renchan!
- New: Player folded with post-Riichi genbutsu 8m, avoiding 1st Dealer's 3m–6m Houtei wait. Even paying −1,000 noten, Player stayed in 2nd (26,000 vs 21,600 3rd / 21,000 4th) heading into renchan.

**`.reveal.stat_preview.headline`**

- Old: 2nd vs. 1st's Riichi on Final Discard: 0.00% 1st Gain (0 / 72,007 Draws!)
- New: 2nd vs. 1st's Riichi on Final Discard: 0.00% 1st Gain (0 / 72,007 Draws)

**`.reveal.stat_preview.sub`**

- Old: Contrast vs. 3rd/4th's Riichi: +65.8 to +68.6 pp instant 1st-place capture!
- New: Contrast vs. 3rd/4th's Riichi: +65.8 to +68.6 pp instant 1st-place capture

**`.chart.slide_title`**

- Old: South 2nd (<3,000 Behind) Final Discard Flip: 0.00% vs. 1st's Riichi vs. +66–+69 pp vs. 3rd/4th!
- New: South 2nd (<3,000 Behind) Final Discard: 0.00% vs. 1st's Riichi vs. +66–+69 pp vs. 3rd/4th

**`.chart.kpis[0].delta`**

- Old: 0 / 13,439 draws!
- New: 0 / 13,439 draws

**`.chart.kpis[1].delta`**

- Old: 0 / 10,518 draws!
- New: 0 / 10,518 draws

**`.chart.kpis[2].delta`**

- Old: 0 / 48,050 draws!
- New: 0 / 48,050 draws

**`.chart.svg.legend[0].label`**

- Old: When 3rd or 4th Declared Riichi (PUSH!)
- New: When 3rd or 4th Declared Riichi (Push)

**`.chart.svg.legend[1].label`**

- Old: When 1st (Leader) Declared Riichi (0.00%: FOLD!)
- New: When 1st (Leader) Declared Riichi (0.00%: Fold)

**`.chart.svg.groups[0].rows[1].label`**

- Old: vs 1st Riichi (THIS SPOT)
- New: vs 1st Riichi (This Spot)

**`.chart.svg.groups[0].rows[1].tag`**

- Old: 0% CATCH · +4th!
- New: 0% CATCH · +4th

**`.chart.svg.groups[1].rows[1].label`**

- Old: vs 1st Riichi (THIS SPOT)
- New: vs 1st Riichi (This Spot)

**`.chart.svg.groups[1].rows[1].tag`**

- Old: 0% CATCH · +4th!
- New: 0% CATCH · +4th

**`.chart.svg.groups[2].rows[1].label`**

- Old: vs 1st Riichi (THIS SPOT)
- New: vs 1st Riichi (This Spot)

**`.chart.svg.groups[2].rows[1].tag`**

- Old: 0% CATCH · +4th!
- New: 0% CATCH · +4th

**`.chart.svg.footnote`**

- Old: When 1st declared Riichi, 4th-place risk also rises +0.98 to +4.21 pp while 1st-place capture is mathematically ZERO.
- New: When 1st declared Riichi, 4th-place risk also rises +0.98 to +4.21 pp while 1st-place capture is mathematically zero.

**`.chart.table_rule`**

- Old: In South 2nd (<3,000 behind 1st) on the final discard, ALWAYS check WHO declared Riichi: against 1st's Riichi, draw tenpai catches 1st 0.00% of the time: FOLD risky tiles!
- New: In South 2nd (<3,000 behind 1st) on the final discard, always check who declared Riichi: against 1st's Riichi, draw tenpai catches 1st 0.00% of the time: fold risky tiles.

**`.chart.caveat`**

- Old: Only push a safe suji against 1st's Riichi if you need noten bappu to stay ahead of a surging 3rd/4th, not to catch 1st.
- New: Only push a safe suji against 1st's Riichi if you need noten bappu to stay ahead of a closing 3rd/4th, not to catch 1st.

**`.cheatsheet.rule`**

- Old: South <3,000 final discard: 2nd vs 1st's Riichi = 0.00% catch (fold!); 2nd vs 3rd/4th = +67 pp (push!); 1st vs 2nd = +89 pp (push!).
- New: South <3,000 final discard: 2nd vs 1st's Riichi = 0.00% catch (fold); 2nd vs 3rd/4th = +67 pp (push); 1st vs 2nd = +89 pp (push).

## WWYD 42 (q41_uncut_suit_myth_vs_related)

22 changes

**`.meta.difficulty_reason`**

- Old: Myth-busting multi-opponent defense: 4 unrelated high Souzu cuts add 0% safety to 3s, while untouched-suit terminal 9p has fewer waits and is genbutsu to open Shimocha.
- New: Multi-opponent defense myth: 4 unrelated high Souzu cuts add 0% safety to 3s, while untouched-suit terminal 9p has fewer waits and is genbutsu to open Shimocha.

**`.question.brief[1]`**

- Old: Toimen's river has FOUR Souzu discards (8s, *9s, 8s, 7s), and ZERO Pinzu discards (completely untouched suit!).
- New: Toimen's river has four Souzu discards (8s, *9s, 8s, 7s), and zero Pinzu discards (an untouched suit).

**`.question.guided_hint`**

- Old: Look closely at WHICH Souzu tiles Toimen threw (8s, 9s, 8s, 7s). Do unrelated high-end cuts actually reduce risk on low-end 3s, or is an untouched-suit terminal 9p far safer?
- New: Look closely at which Souzu tiles Toimen discarded (8s, 9s, 8s, 7s). Do unrelated high-end cuts actually reduce risk on low-end 3s, or is an untouched-suit terminal 9p far safer?

**`.question.options[1].subtitle`**

- Old: Central musuji in untouched Pinzu (and live vs. Shimocha!)
- New: Central musuji in untouched Pinzu (and live vs. Shimocha)

**`.reveal.verdict_sub`**

- Old: Unrelated suit cuts add ~0.0% safety (8.50% vs. 8.14%): untouched-suit terminal C (9p) crushes busy-suit A (3s) and central untouched B (6p)!
- New: Unrelated suit cuts add ~0.0% safety (8.50% vs. 8.14%): untouched-suit terminal C (9p) beats busy-suit A (3s) and central untouched B (6p).

**`.reveal.trap_label`**

- Old: A (3s): deals straight into Toimen's 8,000-pt 3m/6m/3s Mangan!
- New: A (3s): deals into Toimen's 8,000-pt 3m/6m/3s Mangan.

**`.reveal.spotlights[0].title`**

- Old: Four Unrelated Souzu Cuts Give ZERO Safety to 3s
- New: Four Unrelated Souzu Cuts Give Zero Safety to 3s

**`.reveal.spotlights[0].body`**

- Old: Cutting 8s, *9s, 8s, 7s creates zero suji, zero sotogawa, and zero kabe for 3s. In the data, 3+ unrelated cuts in a suit actually carry 8.50% risk vs. 8.14% in an untouched suit!
- New: Cutting 8s, *9s, 8s, 7s creates zero suji, zero sotogawa, and zero kabe for 3s. In the data, 3+ unrelated cuts in a suit actually carry 8.50% risk vs. 8.14% in an untouched suit.

**`.reveal.spotlights[1].body`**

- Old: Terminal 9p can only lose to 78p ryanmen (and Player holds TWO 7p + 8p, choking 78p combos!), PLUS 9p is 100% genbutsu to Shimocha's open tenpai hand!
- New: Terminal 9p can only lose to 78p ryanmen (and Player holds two 7p + 8p, blocking 78p combos), plus 9p is 100% genbutsu to Shimocha's open tenpai hand.

**`.reveal.spotlights[2].title`**

- Old: Bonus: C (9p) Dodges Shimocha While B (6p) Deals In!
- New: Bonus: C (9p) Avoids Shimocha While B (6p) Deals In

**`.reveal.spotlights[2].body`**

- Old: Shimocha (Pon Chun) is already tenpai on 3p/6p: cutting central untouched B (6p) hits 11.82% untouched-4/5/6 risk vs. Riichi AND deals straight into Shimocha, while C (9p) was cut by Shimocha on Turn 1!
- New: Shimocha (Pon Chun) is already tenpai on 3p/6p: cutting central untouched B (6p) carries 11.82% untouched-4/5/6 risk vs. Riichi and deals into Shimocha, while C (9p) was cut by Shimocha on Turn 1.

**`.reveal.hidden_hands[0].value_badge`**

- Old: Riichi · Tanyao · 0m · Ura (8,000 Mangan!)
- New: Riichi · Tanyao · 0m · Ura (8,000 Mangan)

**`.reveal.hidden_hands[1].value_badge`**

- Old: Chun · Tenpai on 3p/6p!
- New: Pon Chun · Tenpai on 3p/6p

**`.reveal.outcome_text`**

- Old: Player ignored the "untouched suit" myth and cut 9p (SAFE to both Toimen and Shimocha!). On the very next draw Toimen tsumo'd 3s for 8,000 Mangan.
- New: Player ignored the "untouched suit" myth and cut 9p (safe vs both Toimen and Shimocha). On the next draw Toimen won by Tsumo on 3s for 8,000 Mangan.

**`.reveal.stat_preview.sub`**

- Old: Unrelated discards in a suit add ZERO safety across all 3 rooms!
- New: Unrelated discards in a suit add no safety across all 3 rooms.

**`.chart.svg.groups[0].rows[1].tag`**

- Old: NO SAFETY!
- New: NO SAFETY

**`.chart.svg.groups[1].rows[3].tag`**

- Old: NO SAFETY!
- New: NO SAFETY

**`.chart.svg.groups[2].title`**

- Old: Why C (9p) Crushes B (6p) & A (3s) in Untouched Suits
- New: Why C (9p) Beats B (6p) & A (3s) in Untouched Suits

**`.chart.svg.groups[2].rows[0].tag`**

- Old: CUT 9p! −3.77 pp
- New: CUT 9p · −3.77 pp

**`.chart.svg.groups[2].rows[2].tag`**

- Old: AVOID 6p! +Live Open
- New: AVOID 6p · +Live Open

**`.chart.svg.footnote`**

- Old: Why do raw stats make busy suits look safer (7.5% vs 9.6%)? ONLY because busy suits contain more suji/kabe/sotogawa! Free live musuji is actually 9.8%–9.9% vs. 9.6%–9.7%.
- New: Why do raw stats make busy suits look safer (7.5% vs 9.6%)? Only because busy suits contain more suji/kabe/sotogawa. Free live musuji is actually 9.8%–9.9% vs. 9.6%–9.7%.

**`.chart.table_rule`**

- Old: Ignore how "busy" a suit looks unless its discards actually create suji, sotogawa, or kabe: ALWAYS prefer a real clue or safer rank (terminal 9p, one-chance) in an untouched suit!
- New: Ignore how "busy" a suit looks unless its discards actually create suji, sotogawa, or kabe: always prefer a real clue or safer rank (terminal 9p, one-chance) in an untouched suit.

## WWYD 43 (q85_interrupted_chi_tell)

25 changes

**`.meta.title`**

- Old: The Interrupted-Chi Tell (4.4–5.3× Shimocha Chi Spike)
- New: The Interrupted-Chi Tell (4.4–5.3× Shimocha Chi Rate)

**`.meta.difficulty_reason`**

- Old: Early-game call-read tell: Toimen ponning your 4p skips Dealer Shimocha and spikes Shimocha's Chi rate 4.4x–5.3x if you cut suji 1p next.
- New: Early-game call-read tell: Toimen calling Pon on your 4p skips Dealer Shimocha and raises Shimocha's Chi rate 4.4x–5.3x if you cut suji 1p next.

**`.question.brief[0]`**

- Old: East 4, Turn 2 (64 live tiles left). On Turn 1, Player (North, 4th, 10,900) discarded 4p, and Toimen (South, 3rd, 17,500) IMMEDIATELY called Pon 4p: skipping Player's 1st-place Dealer Shimocha (East, 49,100)!
- New: East 4, Turn 2 (64 live tiles left). On Turn 1, Player (North, 4th, 10,900) discarded 4p, and Toimen (South, 3rd, 17,500) immediately called Pon on 4p, skipping Player's 1st-place Dealer Shimocha (East, 49,100).

**`.question.brief[1]`**

- Old: Now on Turn 2, Player holds two equally isolated, non-dora terminals with identical tile efficiency: 1p (suji to the ponned 4p!) and 9s (unrelated suit, not yet discarded by Shimocha).
- New: Now on Turn 2, Player holds two equally isolated, non-dora terminals with identical tile efficiency: 1p (suji to the called 4p) and 9s (unrelated suit, not yet discarded by Shimocha).

**`.question.brief[2]`**

- Old: Assuming you want to shed an isolated terminal first without accelerating Dealer Shimocha, which terminal should you cut right now?
- New: Assuming you want to discard an isolated terminal first without accelerating Dealer Shimocha, which terminal should you cut right now?

**`.question.guided_focus.tag`**

- Old: TOIMEN PONNED 4p · SKIPPED DEALER SHIMOCHA
- New: TOIMEN PON 4p · SKIPPED DEALER SHIMOCHA

**`.question.guided_hint`**

- Old: When a Turn 1–5 same-suit Pon preempts Shimocha's turn on 4p, what happens to Shimocha's likelihood of calling Chi on your VERY NEXT 1p discard?
- New: When a Turn 1–5 same-suit Pon preempts Shimocha's turn on 4p, what happens to Shimocha's likelihood of calling Chi on your next 1p discard?

**`.question.options[0].subtitle`**

- Old: Isolated terminal · same-suit suji to ponned 4p
- New: Isolated terminal · same-suit suji to called 4p

**`.reveal.verdict_headline`**

- Old: C: Cut 9s (Hold 1p!)
- New: C: Cut 9s (Hold 1p)

**`.reveal.verdict_sub`**

- Old: Toimen's Pon 4p skipped Shimocha: cutting suji 1p next spikes Shimocha's Chi rate 4.4x–5.3x (13.34% vs 2.53%)!
- New: Toimen's Pon 4p skipped Shimocha: cutting suji 1p next raises Shimocha's Chi rate 4.4x–5.3x (13.34% vs 2.53%).

**`.reveal.trap_label`**

- Old: A (1p): feeds directly into Dealer Shimocha's interrupted 2p–3p–0p pinzu shape!
- New: A (1p): gives Dealer Shimocha a Chi on the interrupted 2p–3p–0p Pinzu shape

**`.reveal.spotlights[0].body`**

- Old: On Turn 1 you discarded 4p and Toimen called Pon, jumping over Shimocha. Because Pon beats Chi in Mahjong rules, Shimocha may have held 23p (or 35p) ready to call your 4p: making Shimocha's Chi rate on your next 1p jump 5.3x!
- New: On Turn 1 Player discarded 4p and Toimen called Pon, skipping Shimocha. Because Pon beats Chi in Mahjong rules, Shimocha may have held 23p (or 35p) ready to call that 4p, making Shimocha's Chi rate on Player's next 1p rise 5.3x.

**`.reveal.spotlights[1].title`**

- Old: 4.4×–5.3× Chi Spike on Your Next 1p Cut!
- New: 4.4×–5.3× Chi Rate on the Next 1p Cut

**`.reveal.spotlights[1].body`**

- Old: Across all three rooms, cutting 1p immediately after a same-suit Pon skipped Shimocha gets Chi'd 10.3%–13.3% of the time vs 2.3%–2.6% normally (and only 3.5%–4.5% after an other-suit Pon)!
- New: Across all three rooms, cutting 1p immediately after a same-suit Pon skipped Shimocha gets called for Chi 10.3%–13.3% of the time vs 2.3%–2.6% normally (and only 3.5%–4.5% after an other-suit Pon).

**`.reveal.spotlights[2].body`**

- Old: 1p and 9s are equally isolated terminals in your hand, yet cutting 9s avoids feeding Dealer Shimocha a free 23p Chi, whereas B (Chun) would throw away a live yakuhai dragon (0 out) needed for speed and value in 4th place!
- New: 1p and 9s are equally isolated terminals in Player's hand, yet cutting 9s avoids giving Dealer Shimocha a free 23p Chi, whereas B (Chun) would give up a live yakuhai dragon (0 out) needed for speed and value in 4th place.

**`.reveal.hidden_hands[0].value_badge`**

- Old: Pon 4p depleted 4p: 1p feeds Dealer's pinzu sequence directly!
- New: Pon 4p depleted 4p: 1p completes Dealer's Pinzu sequence

**`.reveal.stat_preview.headline`**

- Old: Shimocha Next-Turn Chi Rate: 13.34% vs. 2.53% (5.27x Houou!)
- New: Shimocha Next-Turn Chi Rate: 13.34% vs. 2.53% (5.27x Houou)

**`.chart.slide_title`**

- Old: Interrupted-Chi Tell: A Same-Suit Pon Skipping Shimocha Spikes Next-Turn Suji Chi 4.4x–5.3x
- New: Interrupted-Chi Tell: A Same-Suit Pon Skipping Shimocha Raises Next-Turn Suji Chi 4.4x–5.3x

**`.chart.svg.groups[0].rows[0].tag`**

- Old: 5.27× SPIKE!
- New: 5.27× HIGHER

**`.chart.svg.groups[1].rows[0].tag`**

- Old: 4.54× SPIKE!
- New: 4.54× HIGHER

**`.chart.svg.groups[2].rows[0].tag`**

- Old: 4.42× SPIKE!
- New: 4.42× HIGHER

**`.chart.svg.footnote`**

- Old: Replicates cleanly across holdouts (Houou 2025: 10.79% vs 2.71%; Jade 2025: 9.51% vs 2.35%; Throne 2023 pilot: 12.52% vs 2.72%) and on table-facing observable rates (Houou 2.28% vs 0.46% = 5.0×).
- New: Replicates across holdouts (Houou 2025: 10.79% vs 2.71%; Jade 2025: 9.51% vs 2.35%; Throne 2023 pilot: 12.52% vs 2.72%) and on table-facing observable rates (Houou 2.28% vs 0.46% = 5.0×).

**`.chart.table_rule`**

- Old: Right after a Pon skips your Shimocha on suited tile X, hold X±3 in that suit and cut an equivalent isolated tile from another suit first: X±3 gets Chi'd 4.4–5.3× more often!
- New: Right after a Pon skips your Shimocha on suited tile X, hold X±3 in that suit and cut an equivalent isolated tile from another suit first: X±3 gets called for Chi 4.4–5.3× more often.

**`.chart.caveat`**

- Old: Only break ties between equal-efficiency discards (or against a dangerous Dealer/fast Shimocha); never cripple your own hand shape just to hold a terminal.
- New: Only break ties between equal-efficiency discards (or against a dangerous Dealer/fast Shimocha); never weaken your own hand shape just to hold a terminal.

**`.cheatsheet.rule`**

- Old: After an early Pon skips Shimocha on suited tile X, hold X±3: Shimocha Chi rate spikes 4.4–5.3×!
- New: After an early Pon skips Shimocha on suited tile X, hold X±3: Shimocha Chi rate rises 4.4–5.3×.

## WWYD 44 (q25_aka5_to_riichi3_suji2_trap)

31 changes

**`.meta.title`**

- Old: Aka 5 → *7 Suji 8 Landmine
- New: Aka 5 → *7 Suji 8 Trap

**`.meta.category`**

- Old: AKA-5 TRAP · 0m→*7m SUJI 8 BOMB
- New: AKA 5 TRAP · 0m→*7m SUJI 8 RISK

**`.meta.difficulty_reason`**

- Old: Sharp aka-5 pattern trap vs 1 Riichi: 0m tedashi followed by *7m Riichi tile spikes near suji 8m over 2x to 10.76% (79% tanki/shanpon).
- New: Sharp aka 5 pattern trap vs 1 Riichi: 0m tedashi followed by *7m Riichi tile raises near suji 8m over 2x to 10.76% (79% tanki/shanpon).

**`.question.brief[0]`**

- Old: East 4, 2 Honba, 2 Riichi sticks, Turn 5 (50 left). Player (North, 1st, 31,200) is 2-shanten with ZERO genbutsu against East Dealer Shimocha (3rd, 21,600), who just declared Riichi (Ippatsu live).
- New: East 4, 2 Honba, 2 Riichi sticks, Turn 5 (50 left). Player (North, 1st, 31,200) is 2-shanten with zero genbutsu against East Dealer Shimocha (3rd, 21,600), who just declared Riichi (Ippatsu live).

**`.question.brief[2]`**

- Old: Both near suji 8m and opposite suji 2m are shonpai (3 live each, non-dora; Dora is 4s). Which suji do you cut to dodge Dealer Ippatsu?
- New: Both near suji 8m and opposite suji 2m are shonpai (3 live each, non-dora; Dora is 4s). Which suji do you cut to avoid Dealer Ippatsu?

**`.question.guided_focus.tag`**

- Old: 0m TEDASHI (T4) -> *7m RIICHI TILE (T5)!
- New: 0m TEDASHI (T4) -> *7m RIICHI TILE (T5)

**`.question.guided_hint`**

- Old: Cutting aka 0m tedashi right before declaring Riichi on *7m tedashi makes near suji 8m MORE THAN TWICE as deadly as normal 5→*7. Which side of 0m stays clean?
- New: Cutting aka 0m tedashi right before declaring Riichi on *7m tedashi makes near suji 8m more than twice as risky as normal 5→*7. Which side of 0m stays clean?

**`.reveal.verdict_sub`**

- Old: Aka 0m → *7m tedashi explodes near suji 8m to 10.76% (over 2× normal 5→*7!): cut opposite suji 2m (~2.5%)!
- New: Aka 0m → *7m tedashi raises near suji 8m to 10.76% (over 2× normal 5→*7): cut opposite suji 2m (~2.5%).

**`.reveal.trap_label`**

- Old: A (8m, near suji): deals straight into Dealer Shimocha’s 8m/C shanpon on Ippatsu!
- New: A (8m, near suji): deals into Dealer Shimocha's 8m/Rd shanpon on Ippatsu.

**`.reveal.spotlights[0].title`**

- Old: Turn 4 Aka 0m Tedashi Signals Fixed High Manzu!
- New: Turn 4 Aka 0m Tedashi Signals Fixed High Manzu

**`.reveal.spotlights[1].title`**

- Old: *7m Tedashi Riichi Tile = 8m Tanki / Shanpon Bomb!
- New: *7m Tedashi Riichi Tile = 8m Tanki / Shanpon Risk

**`.reveal.spotlights[1].body`**

- Old: Following aka 0m tedashi with *7m tedashi rockets near suji 8m to 10.76% in Houou (91 tanki + 55 shanpon vs only 17 kanchan!): as lethal as a raw central 4/5/6!
- New: Following aka 0m tedashi with *7m tedashi raises near suji 8m to 10.76% in Houou (91 tanki + 55 shanpon vs only 17 kanchan): as risky as a raw central 4/5/6.

**`.reveal.spotlights[2].body`**

- Old: All the danger piles onto the NEAR side (8m). Opposite-side suji 2m stays at just 2.46% in Houou (4.4× safer than 8m!), and passes Dealer Ippatsu cleanly.
- New: All the danger piles onto the near side (8m). Opposite-side suji 2m stays at just 2.46% in Houou (4.4× safer than 8m), and passes Dealer Ippatsu cleanly.

**`.reveal.hidden_hands[0].wait_label`**

- Old: SHANPON WAIT (8m / C)
- New: SHANPON WAIT (8m / Rd)

**`.reveal.hidden_hands[0].value_badge`**

- Old: 8m/C Shanpon (8m deals in on Ippatsu; 2m passes!)
- New: 8m/Rd Shanpon (8m deals in on Ippatsu; 2m passes)

**`.reveal.outcome_text`**

- Old: Player read the 0m→*7m trap cleanly, cutting opposite suji 2m to dodge Dealer’s 8m/C shanpon on Ippatsu! Eleven turns later Toimen dealt C into Shimocha (Riichi, Chun, Ura = 3,900 + 600 honba), while Player stayed safely in 1st.
- New: Player read the 0m→*7m trap cleanly, cutting opposite suji 2m to avoid Dealer's 8m/Rd shanpon on Ippatsu. Eleven turns later Toimen dealt Chun into Shimocha (Riichi, Yakuhai Chun, Ura = 3,900 + 600 honba), while Player stayed in 1st.

**`.reveal.stat_preview.headline`**

- Old: Aka 5 → *7/*3 Near Suji Risk: 10.76% Houou (vs 4.99% Normal 5→*7/*3!)
- New: Aka 5 → *7/*3 Near Suji Risk: 10.76% Houou (vs 4.99% Normal 5→*7/*3)

**`.reveal.stat_preview.sub`**

- Old: Over 2× deadlier than normal 5→*7/*3: 79% tanki/shanpon!
- New: Over 2× riskier than normal 5→*7/*3: 79% tanki/shanpon

**`.chart.slide_title`**

- Old: Aka 5 → *7/*3 Tedashi MORE THAN DOUBLES Near Suji 8/2 Danger, Turning It Into an 8%–11% Landmine!
- New: Aka 5 → *7/*3 Tedashi More Than Doubles Near Suji 8/2 Risk, to 8%–11%

**`.chart.kpis[0].delta`**

- Old: +5.77 pp over normal 5→*7/*3!
- New: +5.77 pp over normal 5→*7/*3

**`.chart.kpis[1].delta`**

- Old: +4.12 pp over normal 5→*7/*3!
- New: +4.12 pp over normal 5→*7/*3

**`.chart.kpis[2].delta`**

- Old: +3.22 pp over normal 5→*7/*3!
- New: +3.22 pp over normal 5→*7/*3

**`.chart.svg.legend[0].label`**

- Old: Aka 5 → *7/*3 Near Suji 8/2 (LANDMINE!)
- New: Aka 5 → *7/*3 Near Suji 8/2 (High Risk)

**`.chart.svg.legend[2].label`**

- Old: Opposite-Side Suji 2/8 (SAFE!)
- New: Opposite-Side Suji 2/8 (Safe)

**`.chart.svg.groups[0].rows[0].tag`**

- Old: 10.8% BOMB!
- New: 10.8% RISK

**`.chart.svg.groups[0].rows[3].tag`**

- Old: 8.7% BOMB!
- New: 8.7% RISK

**`.chart.svg.groups[0].rows[6].tag`**

- Old: 7.7% BOMB!
- New: 7.7% RISK

**`.chart.svg.footnote`**

- Old: Why it happens: holding 078m or 0788m and cutting 0m then *7m leaves 8m tanki (91 hits in Houou) or 88m shanpon (55 hits, like Shimocha’s exact hand here!), far more than 79m kanchan (17 hits).
- New: Why it happens: holding 078m or 0788m and cutting 0m then *7m leaves 8m tanki (91 hits in Houou) or 88m shanpon (55 hits, like Shimocha's exact hand here), far more than 79m kanchan (17 hits).

**`.chart.table_rule`**

- Old: Treat aka 5 → *7/*3 tedashi as a RED ALERT on near suji 8/2 (7.7%–10.8%!): NEVER cut near suji 8/2 when opposite suji 2/8 or another safe suji is available!
- New: Treat aka 5 → *7/*3 tedashi as a warning sign on near suji 8/2 (7.7%–10.8%): never cut near suji 8/2 when opposite suji 2/8 or another safe suji is available.

**`.chart.caveat`**

- Old: Tanki (91) + shanpon (55) drive 79% of all Houou deal-ins here, so near suji 8/2 stays lethal even when 7/3 is wide open and kanchan is only a minor piece of the risk.
- New: Tanki (91) + shanpon (55) drive 79% of all Houou deal-ins here, so near suji 8/2 stays dangerous even when 7/3 is wide open and kanchan is only a minor piece of the risk.

**`.cheatsheet.rule`**

- Old: Aka 5 → *7/*3 tedashi explodes near suji 8/2 to ~10.8% (tanki/shanpon): cut opposite suji 2/8!
- New: Aka 5 → *7/*3 tedashi raises near suji 8/2 to ~10.8% (tanki/shanpon): cut opposite suji 2/8.

## WWYD 45 (q76_riichi_tile_half_suji_4_vs_1)

17 changes

**`.meta.difficulty_reason`**

- Old: Riichi-tile timing trap: when 7p is the Riichi tile, half-suji 4p loses to musuji terminal 1p on BOTH deal-in rate (6.16% vs 5.20%) AND expected cost (+66.7 pts), while 1p also keeps 1-shanten.
- New: Riichi-tile timing trap: when 7p is the Riichi tile, half-suji 4p loses to musuji terminal 1p on both deal-in rate (6.16% vs 5.20%) and expected cost (+66.7 pts), while 1p also keeps 1-shanten.

**`.question.brief[0]`**

- Old: South 1, 1 Honba, Turn 8 (39 live tiles left). Player (West, 2nd, 32,300) is closed 1-shanten with ZERO genbutsu, ZERO full suji, and ZERO honors against 1st-place Kamicha’s Turn-8 Ippatsu Riichi (*7p).
- New: South 1, 1 Honba, Turn 8 (39 live tiles left). Player (West, 2nd, 32,300) is closed 1-shanten with zero genbutsu, zero full suji, and zero honors against 1st-place Kamicha's Turn-8 Ippatsu Riichi (*7p).

**`.question.brief[1]`**

- Old: Kamicha’s Riichi tile was *7p tedashi (the first 7p in Kamicha’s pond), making 4p Riichi-tile half-suji while 1p is raw musuji (2p is only 2 out, zero 1-chance or kabe!).
- New: Kamicha's Riichi tile was *7p tedashi (the first 7p in Kamicha's pond), making 4p Riichi-tile half-suji while 1p is raw musuji (2p is only 2 out, zero one-chance or kabe).

**`.question.guided_hint`**

- Old: When 7p first appears ON the Riichi turn itself (not earlier), check which non-ryanmen waits around *7p remain live on 4p versus terminal 1p.
- New: When 7p first appears on the Riichi turn itself (not earlier), check which non-ryanmen waits around *7p remain live on 4p versus terminal 1p.

**`.reveal.verdict_sub`**

- Old: When 7/3 is the Riichi tile, musuji 1/9 beats half-suji 4/6 on BOTH hit rate (5.20% vs 6.16%) AND cost (−66.7 pts): and 1p dodges Ippatsu!
- New: When 7/3 is the Riichi tile, musuji 1/9 beats half-suji 4/6 on both hit rate (5.20% vs 6.16%) and cost (−66.7 pts), and 1p avoids the Ippatsu deal-in.

**`.reveal.trap_label`**

- Old: A (4p): deals straight into Kamicha’s 3p–0p → 4p Ippatsu kanchan for 8,000 Mangan!
- New: A (4p): deals into Kamicha's 3p–0p → 4p Ippatsu kanchan for 8,000 Mangan.

**`.reveal.spotlights[0].body`**

- Old: Unlike an early Turn 3–5 discard, *7p held until the Riichi turn often comes from 357p or 447p, leaving 4p exposed to kanchan and shanpon waits plus Tanyao!
- New: Unlike an early Turn 3–5 discard, *7p held until the Riichi turn often comes from 357p or 447p, leaving 4p exposed to kanchan and shanpon waits plus Tanyao.

**`.reveal.spotlights[1].title`**

- Old: Musuji 1p Wins on Hit%, Cost, AND Hand Shape!
- New: Musuji 1p Wins on Hit%, Cost, and Hand Shape

**`.reveal.spotlights[1].body`**

- Old: When 7/3 is the Riichi tile, musuji 1/9 beats half-suji 4/6 by −0.75 to −0.96 pp in deal-in rate AND −67 to −69 pts in expected cost across all 3 rooms, while keeping 1-shanten!
- New: When 7/3 is the Riichi tile, musuji 1/9 beats half-suji 4/6 by −0.75 to −0.96 pp in deal-in rate and −67 to −69 pts in expected cost across all 3 rooms, while keeping 1-shanten.

**`.reveal.spotlights[2].title`**

- Old: Exact 3p–0p Kanchan Ippatsu Bomb Dodged!
- New: Exact 3p–0p Kanchan Ippatsu Deal-In Avoided

**`.reveal.spotlights[2].body`**

- Old: Kamicha holds 22205789m 30p 456s: waiting purely on 4p kanchan (3p–0p). Half-suji 4p deals straight into Riichi Ippatsu Aka-2 (8,000 Mangan!), while 1p passes cleanly!
- New: Kamicha holds 22205789m 30p 456s: waiting purely on 4p kanchan (3p–0p). Half-suji 4p deals into Riichi Ippatsu Aka 2 (8,000 Mangan), while 1p passes.

**`.reveal.hidden_hands[0].value_badge`**

- Old: 4p deals into Riichi · Ippatsu · 0m · 0p (8,000 Mangan!); 1p passes!
- New: 4p deals into Riichi · Ippatsu · 0m · 0p (8,000 Mangan); 1p passes

**`.reveal.outcome_text`**

- Old: The 7d Houou Player cut 1p cleanly twice, dodging Kamicha’s 4p Ippatsu kanchan! Kamicha later won by Tsumo on 4p (7,900 all-in), costing Player only 2,000 instead of a direct 8,000 Mangan deal-in.
- New: The 7d Houou Player cut 1p twice, avoiding Kamicha's 4p Ippatsu kanchan. Kamicha later won by Tsumo on 4p (2,000/3,900), costing Player only 2,000 instead of a direct 8,000 Mangan deal-in.

**`.chart.slide_title`**

- Old: When 3/7 Is the Riichi Tile, Musuji 1/9 Beats Half-Suji 4/6 on BOTH Hit Rate and Cost
- New: When 3/7 Is the Riichi Tile, Musuji 1/9 Beats Half-Suji 4/6 on Both Hit Rate and Cost

**`.chart.svg.footnote`**

- Old: Riichi-tile 3/7 simultaneously strips 4/6 of its hit-rate edge AND amplifies its Tanyao cost penalty.
- New: Riichi-tile 3/7 simultaneously strips 4/6 of its hit-rate edge and amplifies its Tanyao cost penalty.

**`.chart.table_rule`**

- Old: Never trust half-suji 4/6 when 7/3 was the Riichi tile: musuji terminal 1/9 beats it on BOTH deal-in rate and expected cost (−67 to −69 pts).
- New: Never trust half-suji 4/6 when 7/3 was the Riichi tile: musuji terminal 1/9 beats it on both deal-in rate and expected cost (−67 to −69 pts).

**`.cheatsheet.rule`**

- Old: Riichi-tile 3/7: musuji 1/9 beats half-suji 4/6 on BOTH hit rate and expected cost.
- New: Riichi-tile 3/7: musuji 1/9 beats half-suji 4/6 on both hit rate and expected cost.

## WWYD 46 (q86_kuinobashi_chi_read)

25 changes

**`.meta.title`**

- Old: Kuinobashi Chi Read (7s for 567s + Cut 1s → 2s–5s!)
- New: Kuinobashi Chi Read (7s for 567s + Cut 1s → 2s–5s)

**`.meta.difficulty_reason`**

- Old: Open-hand call reading tradeoff: spotting sideways 7s in 567s plus immediate 1s cut flags 2s–5s ryanmen (3.6x danger vs 7,700+ threat) so you hold 2s and cut 9p.
- New: Open-hand call reading tradeoff: spotting sideways 7s in 567s plus immediate 1s cut flags 2s–5s ryanmen (3.6x danger vs 7,700+ threat) so Player holds 2s and cuts 9p.

**`.question.brief[0]`**

- Old: East 2, Turn 10 (36 live tiles left). Toimen (North, 2nd, 25,000) has 3 OPEN MELDS including Pon P, and P (Haku) IS THE DORA (3 visible dora = 7,700–8,000 Mangan threat!).
- New: East 2, Turn 10 (36 live tiles left). Toimen (North, 2nd, 25,000) has 3 open melds including Pon Haku, and Haku is the Dora (3 visible dora = 7,700–8,000 Mangan threat).

**`.question.brief[1]`**

- Old: On Toimen's 3rd meld just now, Toimen claimed 7s (sideways!) for 567s and IMMEDIATELY discarded 1s. Player is 1-shanten and just drew 2s.
- New: On Toimen's 3rd meld just now, Toimen claimed 7s (sideways) for 567s and immediately discarded 1s. Player is 1-shanten and just drew 2s.

**`.question.brief[2]`**

- Old: Normally tsumogiri 2s keeps max 1-shanten efficiency (11 ukeire vs 8 ukeire for 9p). Should you tsumogiri 2s, or hold 2s back and cut 9p?
- New: Normally a tsumogiri 2s keeps max 1-shanten efficiency (11 ukeire vs 8 ukeire for 9p). Should you discard 2s tsumogiri, or hold 2s back and cut 9p?

**`.question.guided_focus.tag`**

- Old: CLAIMED 7s FOR 567s + CUT 1s!
- New: CLAIMED 7s FOR 567s + CUT 1s

**`.question.guided_hint`**

- Old: Reconstruct what 5-tile souzu shape turns into 567s plus a 1s discard when claiming 7s, and notice which ryanmen remains!
- New: Reconstruct what 5-tile Souzu shape turns into 567s plus a 1s discard when claiming 7s, and notice which ryanmen remains.

**`.question.options[0].subtitle`**

- Old: Keeps max 11 ukeire (1-shanten), shonpai souzu (3 live)
- New: Keeps max 11 ukeire (1-shanten), shonpai Souzu (3 live)

**`.reveal.verdict_headline`**

- Old: B: Discard 9p (Hold Back 2s!)
- New: B: Discard 9p (Hold Back 2s)

**`.reveal.verdict_sub`**

- Old: Claiming 7s for 567s + cutting 1s spikes the 2s–5s ryanmen 2.5x–3.6x (6.52% vs 2.87% ron)!
- New: Claiming 7s for 567s + cutting 1s raises the 2s–5s ryanmen 2.5x–3.6x (6.52% vs 2.87% Ron).

**`.reveal.trap_label`**

- Old: A (2s): walks straight into Toimen's textbook 13456s → 34s kuinobashi 7,700 hand!
- New: A (2s): deals into Toimen's textbook 13456s → 34s kuinobashi 7,700 hand.

**`.reveal.spotlights[0].title`**

- Old: Check the Sideways Tile: 7s Called for 567s!
- New: Check the Sideways Tile: 7s Called for 567s

**`.reveal.spotlights[0].body`**

- Old: Players who only see "567s" miss WHICH tile was called. Claiming the outer 7s (from 13456s) and discarding 1s is textbook kuinobashi: shifting a 13s kanchan into a 34s ryanmen!
- New: Players who only see "567s" miss which tile was called. Claiming the outer 7s (from 13456s) and discarding 1s is textbook kuinobashi: shifting a 13s kanchan into a 34s ryanmen.

**`.reveal.spotlights[1].title`**

- Old: 1s Discard Points Straight to 2s–5s (3.59×!)
- New: 1s Discard Points to 2s–5s (3.59×)

**`.reveal.spotlights[1].body`**

- Old: Across 14 kuinobashi patterns, claiming the edge tile + cutting the far tile spikes the exact target ryanmen from 1.38% to 4.96% in Houou (3.59×) and total ron from 2.87% to 6.52%!
- New: Across 14 kuinobashi patterns, claiming the edge tile + cutting the far tile raises the exact target ryanmen from 1.38% to 4.96% in Houou (3.59×) and total Ron from 2.87% to 6.52%.

**`.reveal.spotlights[2].title`**

- Old: Cut 9p to Keep 1-Shanten & Dodge 7,700!
- New: Cut 9p to Keep 1-Shanten & Avoid 7,700

**`.reveal.spotlights[2].body`**

- Old: Toimen holds [1p 1p 3s 4s] + Pon[PPP] (Haku + 3 Dora = 7,700 on 2s, 8,000 Mangan on 0s!). Cutting 9p gives up just 3 ukeire (8p) to stay 1-shanten while holding back the 2s bomb (and 9p is genbutsu to Dealer Kamicha!).
- New: Toimen holds [1p 1p 3s 4s] + Pon Wh (Yakuhai Haku + 3 Dora = 7,700 on 2s, 8,000 Mangan on 0s). Cutting 9p gives up just 3 ukeire (8p) to stay 1-shanten while holding back the 2s (and 9p is genbutsu to Dealer Kamicha).

**`.reveal.hidden_hands[0].value_badge`**

- Old: 2s deals into Haku + 3 Dora = 7,700 (8,000 on 0s); 9p passes!
- New: 2s deals into Yakuhai Haku + 3 Dora = 7,700 (8,000 on 0s); 9p passes

**`.reveal.outcome_text`**

- Old: In the real game, Player also spotted Toimen's 7s-call + 1s-cut kuinobashi, refused to tsumogiri 2s (folding 2m instead), dodged the 7,700 trap, and collected +1,500 tenpai at Exhaustive Draw!
- New: In the real game, Player also spotted Toimen's 7s-call + 1s-cut kuinobashi, held 2s (folding 2m instead), avoided the 7,700 hand, and collected +1,500 tenpai at Exhaustive Draw.

**`.reveal.stat_preview.headline`**

- Old: Kuinobashi Target Ryanmen: 4.96% vs. 1.38% (3.59× Houou!)
- New: Kuinobashi Target Ryanmen: 4.96% vs. 1.38% (3.59× Houou)

**`.reveal.stat_preview.sub`**

- Old: Total ron: Houou 6.52% vs 2.87% · Throne 6.81% vs 3.20% · Jade 6.35% vs 3.43%
- New: Total Ron: Houou 6.52% vs 2.87% · Throne 6.81% vs 3.20% · Jade 6.35% vs 3.43%

**`.chart.slide_title`**

- Old: Kuinobashi Chi Read: Outer-Tile Claim + Far Discard Spikes Target Ryanmen 2.5×–3.6×
- New: Kuinobashi Chi Read: Outer-Tile Claim + Far Discard Raises Target Ryanmen 2.5×–3.6×

**`.chart.table_rule`**

- Old: Always check WHICH tile is sideways inside an opponent's Chi: calling the outer tile + cutting the far tile in the same suit (kuinobashi) marks the shifted ryanmen as 2.5–3.6× deadlier!
- New: Always check which tile is sideways inside an opponent's Chi: calling the outer tile + cutting the far tile in the same suit (kuinobashi) marks the shifted ryanmen as 2.5–3.6× riskier.

**`.chart.caveat`**

- Old: Only applies when the sideways called tile is the outer end of the sequence; calling 5s or 6s for 567s + cutting 1s shows no kuinobashi spike.
- New: Only applies when the sideways called tile is the outer end of the sequence; calling 5s or 6s for 567s + cutting 1s shows no kuinobashi effect.

**`.cheatsheet.rule`**

- Old: Check the sideways tile in a Chi: outer-tile kuinobashi + far discard spikes target ryanmen 2.5–3.6×.
- New: Check the sideways tile in a Chi: outer-tile kuinobashi + far discard raises target ryanmen 2.5–3.6×.

## WWYD 47 (q30_sotogawa_1c_19_exception)

40 changes

**`.meta.title`**

- Old: The 1/9 Exception: Suji Beats 1-Chance
- New: The 1/9 Exception: Suji Beats One-Chance

**`.meta.difficulty_reason`**

- Old: Rank-boundary exception vs 1 Riichi: on 1/9 terminals, pure suji 9s (1.56%, 0% kanchan/penchan) flips back ahead of sotogawa + one-chance 9m (2.36%).
- New: Rank-boundary exception vs 1 Riichi: on 1/9 terminals, pure suji 9s (1.56%, 0% kanchan/penchan) moves back ahead of sotogawa + one-chance 9m (2.36%).

**`.question.brief[0]`**

- Old: East 3, 0 Honba, Turn 13 (21 left). Player (East Dealer, 2nd, 25,500) holds ZERO genbutsu against Kamicha (North, 1st, 29,100), who declared Riichi on Turn 9 (*9p).
- New: East 3, 0 Honba, Turn 13 (21 left). Player (East Dealer, 2nd, 25,500) holds zero genbutsu against Kamicha (North, 1st, 29,100), who declared Riichi on Turn 9 (*9p).

**`.question.brief[1]`**

- Old: Kamicha cut 6s on Turn 2 (making 9s a before-Riichi 1/9 suji), AND cut early 8m from hand on Turn 5 with THREE 8m out (1 live, making 9m early sotogawa + one-chance!).
- New: Kamicha cut 6s on Turn 2 (making 9s a before-Riichi 1/9 suji), and cut early 8m from hand on Turn 5 with three 8m out (1 live, making 9m early sotogawa + one-chance).

**`.question.brief[2]`**

- Old: Player just drew 9m and holds BOTH exact rank-9 terminals at identical visibility (3 out, 1 live each): 9m vs. 9s! Dora is 3p.
- New: Player just drew 9m and holds both exact rank-9 terminals at identical visibility (3 out, 1 live each): 9m vs. 9s. Dora is 3p.

**`.question.guided_focus.tag`**

- Old: RANK 1/9 EXCEPTION: 9s SUJI VS 9m SOTO+1C!
- New: 1/9 EXCEPTION: SUJI 9s VS ONE-CHANCE 9m

**`.question.guided_hint`**

- Old: On 2/3/7/8, early sotogawa + one-chance beats pure suji: WHY does the verdict FLIP BACK on 1/9 terminals? Check which wait shapes 9s suji can lose to vs. 9m!
- New: On 2/3/7/8, early sotogawa + one-chance beats pure suji: why does the verdict reverse on 1/9 terminals? Check which wait shapes 9s suji can lose to vs. 9m.

**`.question.options[0].subtitle`**

- Old: Early sotogawa + 1-chance via 8m, 3 out (1 live)
- New: Early sotogawa + one-chance via 8m, 3 out (1 live)

**`.reveal.verdict_sub`**

- Old: The 1/9 Exception: pure suji B (9s, 1.56%, 0% ryanmen/kanchan/penchan!) beats sotogawa+1C A (9m, 2.36%) and 2/8 suji C (8p)!
- New: The 1/9 Exception: pure suji B (9s, 1.56%, 0% ryanmen/kanchan/penchan) beats sotogawa + one-chance A (9m, 2.36%) and 2/8 suji C (8p).

**`.reveal.trap_label`**

- Old: A (9m, instant tsumogiri into sotogawa + 1-chance), deals into Kamicha's 3m–6m–9m Pinfu!
- New: A (9m tsumogiri, sotogawa + one-chance): deals into Kamicha's 3m–6m–9m Pinfu.

**`.reveal.spotlights[0].title`**

- Old: One-Chance Still Leaves 1 Copy of 8m for 7m–8m!
- New: One-Chance Still Leaves 1 Copy of 8m for 7m–8m

**`.reveal.spotlights[0].body`**

- Old: Even with three 8m visible (including Kamicha's Turn-5 8m), the 4th 8m CAN still sit in Kamicha's hand as 7m–8m ryanmen: exactly what happened here!
- New: Even with three 8m visible (including Kamicha's Turn-5 8m), the 4th 8m can still sit in Kamicha's hand as 7m–8m ryanmen, as happened here.

**`.reveal.spotlights[1].title`**

- Old: Suji 9s Has ZERO Ryanmen, Kanchan, OR Penchan!
- New: Suji 9s Has Zero Ryanmen, Kanchan, or Penchan

**`.reveal.spotlights[1].body`**

- Old: Unlike 2/3/7/8 suji (which lose to kanchan/penchan), suji 1/9 has ZERO ryanmen, ZERO kanchan, and ZERO penchan, plus 3 out on 9s kills 99s shanpon too!
- New: Unlike 2/3/7/8 suji (which lose to kanchan/penchan), suji 1/9 has zero ryanmen, zero kanchan, and zero penchan, plus 3 out on 9s rules out 99s shanpon too.

**`.reveal.spotlights[2].title`**

- Old: Cut Suji 9s Over Sotogawa+1C 9m Every Time
- New: Cut Suji 9s Over Sotogawa + One-Chance 9m

**`.reveal.spotlights[2].body`**

- Old: With 3 out on suji B (9s: 1 in hand + 2 on table, 1 live), ONLY a rare 9s tanki can beat it, whereas A (9m) still loses to 78m ryanmen and 2/8 suji C (8p, 2 live) still loses to 79p kanchan, 88p shanpon, and 8p tanki (~3.58%-3.83%) while breaking your 88p pair!
- New: With 3 out on suji B (9s: 1 in hand + 2 on table, 1 live), only a rare 9s tanki can beat it, whereas A (9m) still loses to 78m ryanmen and 2/8 suji C (8p, 2 live) still loses to 79p kanchan, 88p shanpon, and 8p tanki (~3.58%-3.83%) while breaking Player's 88p pair.

**`.reveal.hidden_hands[0].value_badge`**

- Old: 3m–6m–9m Pinfu Wait (9m deals in; 9s passes!)
- New: 3m–6m–9m Pinfu Wait (9m deals in; 9s passes)

**`.reveal.outcome_text`**

- Old: Player immediately tsumogiried 9m (trusting 8m sotogawa + one-chance!) and dealt straight into Kamicha's 3m–6m–9m wait (Riichi + Pinfu + 1 Ura = 3,900 paid; Kamicha collected 4,900 with the Riichi stick).
- New: Player discarded 9m tsumogiri (trusting 8m sotogawa + one-chance) and dealt into Kamicha's 3m–6m–9m wait (Riichi + Pinfu + 1 Ura = 3,900 paid; Kamicha collected 4,900 with the Riichi stick).

**`.reveal.stat_preview.headline`**

- Old: 1/9 Exception: Suji 1/9 1.56% Beats Sotogawa+1C 2.36% (+0.80 pp)
- New: 1/9 Exception: Suji 1.56% Beats Sotogawa + One-Chance 2.36% (+0.80 pp)

**`.reveal.stat_preview.sub`**

- Old: Throne 2.01% vs 2.90% (+0.89 pp) · Suji 1/9 has 0% kanchan/penchan!
- New: Throne 2.01% vs 2.90% (+0.89 pp) · Suji 1/9 has 0% kanchan/penchan

**`.chart.slide_title`**

- Old: The 1/9 Exception: On Terminals, Pure Suji Still Beats Sotogawa + One-Chance!
- New: The 1/9 Exception: On Terminals, Pure Suji Still Beats Sotogawa + One-Chance

**`.chart.kpis[0].headline`**

- Old: Suji 1.56% vs Soto+1C 2.36%
- New: Suji 1.56% vs 2.36%

**`.chart.kpis[0].delta`**

- Old: −0.80 pp (Suji WINS!)
- New: −0.80 pp (suji wins)

**`.chart.kpis[0].sub`**

- Old: n = 1,992 head-to-head 1/9 spots (1.5x safer!)
- New: n = 1,992 head-to-head 1/9 spots (1.5x safer)

**`.chart.kpis[1].headline`**

- Old: Suji 2.01% vs Soto+1C 2.90%
- New: Suji 2.01% vs 2.90%

**`.chart.kpis[1].delta`**

- Old: −0.89 pp (Suji WINS!)
- New: −0.89 pp (suji wins)

**`.chart.kpis[1].sub`**

- Old: n = 1,689 head-to-head 1/9 spots (1.4x safer!)
- New: n = 1,689 head-to-head 1/9 spots (1.4x safer)

**`.chart.kpis[2].headline`**

- Old: Suji 2.11% vs Soto+1C 2.04%
- New: Suji 2.11% vs 2.04%

**`.chart.kpis[2].sub`**

- Old: Sharp contrast vs 2/3/7/8 where Soto+1C wins by −2.4 pp!
- New: vs 2/3/7/8, where sotogawa + one-chance wins by −2.4 pp

**`.chart.svg.legend[0].label`**

- Old: Pure Suji 1/9 (9s: 0% Ryanmen/Kanchan/Penchan!)
- New: Pure Suji 1/9 (9s: 0% Ryanmen/Kanchan/Penchan)

**`.chart.svg.legend[1].label`**

- Old: Early Sotogawa + 1-Chance 1/9 (9m: 1 Copy Left!)
- New: Early Sotogawa + One-Chance 1/9 (9m: 1 Copy Left)

**`.chart.svg.groups[0].rows[0].tag`**

- Old: SUJI WINS!
- New: SUJI WINS

**`.chart.svg.groups[0].rows[1].label`**

- Old: Houou · Soto + 1C 1/9 (9m)
- New: Houou · Sotogawa + One-Chance 1/9 (9m)

**`.chart.svg.groups[0].rows[2].tag`**

- Old: SUJI WINS!
- New: SUJI WINS

**`.chart.svg.groups[0].rows[3].label`**

- Old: Throne · Soto + 1C 1/9 (9m)
- New: Throne · Sotogawa + One-Chance 1/9 (9m)

**`.chart.svg.groups[0].rows[5].label`**

- Old: Jade · Soto + 1C 1/9 (9m)
- New: Jade · Sotogawa + One-Chance 1/9 (9m)

**`.chart.svg.footnote`**

- Old: Why 1/9 flips back: 2/3/7/8 suji can still lose to kanchan & penchan (~4.1%–5.6%), whereas 1/9 suji has ZERO ryanmen, ZERO kanchan, and ZERO penchan!
- New: Why 1/9 reverses: 2/3/7/8 suji can still lose to kanchan & penchan (~4.1%–5.6%), whereas 1/9 suji has zero ryanmen, zero kanchan, and zero penchan.

**`.chart.table_rule`**

- Old: Remember the rank boundary: early sotogawa + 1-chance beats suji on 2/3/7/8: EXCEPT on 1/9 terminals, where pure suji STILL wins!
- New: Remember the rank boundary: early sotogawa + one-chance beats suji on 2/3/7/8, except on 1/9 terminals, where pure suji still wins.

**`.chart.caveat`**

- Old: Only a 4-visible kabe wall (killing 78 ryanmen completely!) equals or beats pure 1/9 suji: one-chance still leaves 1 live copy!
- New: Only a 4-visible kabe wall (removing 78 ryanmen completely) equals or beats pure 1/9 suji: one-chance still leaves 1 live copy.

**`.cheatsheet.rule`**

- Old: 1/9 Exception: pure suji 1/9 beats sotogawa + 1-chance (0% ryanmen/kanchan/penchan)!
- New: 1/9 Exception: pure suji 1/9 beats sotogawa + one-chance (0% ryanmen/kanchan/penchan).

## WWYD 48 (q62_term_honor_shanpon_beats_ryanmen)

20 changes

**`.question.brief[1]`**

- Old: Compare two Riichi waits with identical base value (no Pinfu, Yakuhai, or Tanyao difference): cut 1m for a 6-live central 3m–6m ryanmen, OR cut 2m for a 4-live Terminal/Honor shanpon (1m / Guest Wind N: both shonpai!).
- New: Compare two Riichi waits with identical base value (no Pinfu, Yakuhai, or Tanyao difference): cut 1m for a 6-live central 3m–6m ryanmen, or cut 2m for a 4-live Terminal/Honor shanpon (1m / Guest Wind North: both shonpai).

**`.reveal.verdict_sub`**

- Old: T7–11 4-live Term/Honor shanpon wins 53.6% (+2,888 EV), beating 6-live 3–6/4–7 ryanmen (48.9% / +2,716)!
- New: T7–11 4-live Term/Honor shanpon wins 53.6% (+2,888 EV), beating 6-live 3–6/4–7 ryanmen (48.9% / +2,716).

**`.reveal.trap_label`**

- Old: A/B (Take 6-live 3m–6m): lower win rate (48.9% vs 53.6%), lower EV, AND throws away Sanankou Tsumo!
- New: A/B (Take 6-live 3m–6m): lower win rate (48.9% vs 53.6%), lower EV, and gives up Sanankou on Tsumo

**`.reveal.spotlights[0].title`**

- Old: 4-Live Term/Honor Shanpon Outperforms 6-Live Central Ryanmen!
- New: 4-Live Term/Honor Shanpon Outperforms 6-Live Central Ryanmen

**`.reveal.spotlights[0].body`**

- Old: In Mid Game (T7–11), 4-live 1+ Term/Honor shanpon wins 53.6% (+2,888 EV) and Both-Honor shanpon wins 58.5% (+4,172 EV): BOTH crush 6-live central 3–6/4–7 ryanmen (48.9% / +2,716 EV)!
- New: In Mid Game (T7–11), 4-live 1+ Term/Honor shanpon wins 53.6% (+2,888 EV) and Both-Honor shanpon wins 58.5% (+4,172 EV): both beat 6-live central 3–6/4–7 ryanmen (48.9% / +2,716 EV).

**`.reveal.spotlights[1].title`**

- Old: 2m Is Genbutsu to Toimen & Hides Your Manzu Wait Better
- New: 2m Is Genbutsu to Toimen & Hides the Manzu Wait Better

**`.reveal.spotlights[1].body`**

- Old: Cutting 2m (already in Toimen’s pond twice!) also avoids cutting 1m from a suspicious manzu Honitsu hand, while neither 1m nor N has appeared anywhere yet (full 4 live outs).
- New: Cutting 2m (already in Toimen's pond twice) also avoids cutting 1m from a suspicious Manzu Honitsu hand, while neither 1m nor North has appeared anywhere yet (full 4 live outs).

**`.reveal.spotlights[2].title`**

- Old: Bonus Synergy: Tsumo Adds Sanankou (+2 Han → Haneman!)
- New: Bonus: Tsumo Adds Sanankou (+2 Han → Haneman)

**`.reveal.spotlights[2].body`**

- Old: On top of the superior win rate (53.6% vs 48.9%), waiting on 1m/N with two concealed triplets (7m ×3, S ×3) upgrades every Tsumo from Mangan straight to Haneman (12,000)! Avoid D (Dama on 1m/N) and B (Dama on 3m–6m): in East 1 tied at 25,000 with zero active Riichis, C (Riichi) turns 6,400 into 8,000–12,000+ instead of capping you at 6,400.
- New: On top of the higher win rate (53.6% vs 48.9%), waiting on 1m/N with two concealed triplets (7m ×3, S ×3) upgrades every Tsumo from Mangan to Haneman (12,000). Avoid D (Dama on 1m/N) and B (Dama on 3m–6m): in East 1 tied at 25,000 with zero active Riichis, C (Riichi) turns 6,400 into 8,000–12,000+ instead of capping Player at 6,400.

**`.reveal.hidden_hands[0].value_badge`**

- Old: Holds central manzu: would lock 3m/6m, while 1m and N sit live in the wall!
- New: Holds central Manzu: would lock 3m/6m, while 1m and North sit live in the wall

**`.reveal.hidden_hands[1].value_badge`**

- Old: Locks TWO copies of 3m, leaving 3m–6m depleted to just 2 true wall copies!
- New: Locks two copies of 3m, leaving 3m–6m with just 2 true wall copies

**`.reveal.outcome_text`**

- Old: 8d Player cut 2m and declared Riichi on the 4-out 1m/N shanpon (avoiding Kamicha’s locked 3m pair!). Player soon Tsumo’d Guest Wind N for a massive 12,000-pt Haneman (Riichi, Tsumo, Sanankou, Honitsu, Uradora)!
- New: 8d Player cut 2m and declared Riichi on the 4-out 1m/N shanpon (avoiding Kamicha's locked 3m pair). Player soon won by Tsumo on Guest Wind North for a 12,000-pt Haneman (Riichi, Tsumo, Sanankou, Honitsu, Ura-dora).

**`.reveal.stat_preview.sub`**

- Old: Both-Honor Shanpon surges to 58.5% (+4,172) vs Both 3–7 Shanpon 42.3% (+1,974)
- New: Both-Honor Shanpon rises to 58.5% (+4,172) vs Both 3–7 Shanpon 42.3% (+1,974)

**`.chart.kpis[0].sub`**

- Old: Even 3-live Both Honor (56.9%) beats 6-live 3–6/4–7!
- New: Even 3-live Both Honor (56.9%) beats 6-live 3–6/4–7

**`.chart.kpis[1].sub`**

- Old: Player’s exact 1m/N shanpon wait!
- New: Player's exact 1m/N shanpon wait

**`.chart.kpis[2].delta`**

- Old: T12+ crashes to 23.9%
- New: T12+ falls to 23.9%

**`.chart.svg.groups[0].rows[1].tag`**

- Old: +2,888 EV (+4.7 pp!)
- New: +2,888 EV (+4.7 pp)

**`.chart.svg.groups[0].rows[3].label`**

- Old: 3–6/4–7 Ryanmen (3m–6m · 6 live!)
- New: 3–6/4–7 Ryanmen (3m–6m · 6 live)

**`.chart.svg.footnote`**

- Old: At 4 live outs, Term/Honor and Both-Honor shanpons get discarded far more freely than central 3–6/4–7 ryanmen (and also dodge Pinfu/Tanyao locks).
- New: At 4 live outs, Term/Honor and Both-Honor shanpons get discarded far more freely than central 3–6/4–7 ryanmen (and also avoid Pinfu/Tanyao locks).

**`.chart.table_rule`**

- Old: Do not blindly prefer a 6-out central 3–6/4–7 ryanmen over a 4-out Honor or Terminal/Honor shanpon: check tile quality (and Sanankou/Yakuhai upside) first!
- New: Do not blindly prefer a 6-out central 3–6/4–7 ryanmen over a 4-out Honor or Terminal/Honor shanpon: check tile quality (and Sanankou/Yakuhai upside) first.

## WWYD 49 (q17_open_sanshoku_3rd_suit)

26 changes

**`.meta.title`**

- Old: The Open Sanshoku 3rd-Suit Bomb
- New: The Open Sanshoku 3rd-Suit Risk

**`.question.brief[0]`**

- Old: East 4, 1 Honba, Turn 12 (24 left). Player (North, 1st, 29,500, 1-shanten) faces Toimen (South, 2nd, 26,500) who has TWO open matching sequences: Chi 2s3s4s and Chi 2m3m4m.
- New: East 4, 1 Honba, Turn 12 (24 left). Player (North, 1st, 29,500, 1-shanten) faces Toimen (South, 2nd, 26,500) who has two open matching sequences: Chi 2s3s4s and Chi 2m3m4m.

**`.question.brief[1]`**

- Old: Toimen just tsumogiri'd 1m (only 9p cut from pinzu!). Player has ZERO genbutsu to Toimen and just drew 2p.
- New: Toimen just discarded 1m tsumogiri (only 9p cut from Pinzu). Player has zero genbutsu to Toimen and just drew 2p.

**`.question.guided_focus.tag`**

- Old: MATCHING MELDS: 234s + 234m!
- New: MATCHING MELDS: 234s + 234m

**`.question.guided_hint`**

- Old: 2p is a floating tile you just drew, tempting an instant tsumogiri, yet Toimen called TWO identical 234 sequences in souzu and manzu. How dangerous are 2/3/4 in the 3rd suit?
- New: 2p is a floating tile you just drew, tempting an instant tsumogiri, yet Toimen called two identical 234 sequences in Souzu and Manzu. How dangerous are 2/3/4 in the 3rd suit?

**`.reveal.verdict_sub`**

- Old: Matching-sequence Sanshoku bomb spikes 3rd-suit on-ranks 5.3×–5.9× (5.67%–8.50% vs 1.03%–1.45%)!
- New: Matching-sequence Sanshoku raises 3rd-suit on-rank risk 5.3×–5.9× (5.67%–8.50% vs 1.03%–1.45%).

**`.reveal.trap_label`**

- Old: A (2p, instant tsumogiri into 3rd-suit on-rank): 3,900 Sanshoku! · C (7p): 3rd-suit off-rank (3.63%)
- New: A (2p, instant tsumogiri into 3rd-suit on-rank): 3,900 Sanshoku · C (7p): 3rd-suit off-rank (3.63%)

**`.reveal.spotlights[0].body`**

- Old: Toimen opened with a 234 sequence in souzu, signaling either Tanyao or a 234 Sanshoku plan.
- New: Toimen opened with a 234 sequence in Souzu, signaling either Tanyao or a 234 Sanshoku plan.

**`.reveal.spotlights[1].title`**

- Old: Matching Sequence: Chi 2m3m4m = Sanshoku Alarm!
- New: Matching Sequence: Chi 2m3m4m = Sanshoku Warning

**`.reveal.spotlights[1].body`**

- Old: Calling a SECOND identical 234 sequence in manzu concentrates both yaku and waits on 2/3/4p in the uncalled 3rd suit, spiking 3rd-suit on-ranks 5.5× over called suits!
- New: Calling a second identical 234 sequence in Manzu concentrates both yaku and waits on 2/3/4p in the uncalled 3rd suit, raising 3rd-suit on-rank risk 5.5× over called suits.

**`.reveal.spotlights[2].title`**

- Old: Cut From Called Suits (B: 2s), Never Pinzu (A: 2p or C: 7p)!
- New: Cut From Called Suits (B: 2s), Never Pinzu (A: 2p or C: 7p)

**`.reveal.spotlights[2].body`**

- Old: Called-suit on-rank B (2s) sits at just 1.03% in Houou, far safer than both A (2p, 5.67% Sanshoku on-rank bomb) and C (7p, 3.63% off-rank 3rd-suit tile, still biased toward Pinzu at 47.5% wait share). Stick to called suits!
- New: Called-suit on-rank B (2s) sits at just 1.03% in Houou, far safer than both A (2p, 5.67% Sanshoku on-rank risk) and C (7p, 3.63% off-rank 3rd-suit tile, still biased toward Pinzu at 47.5% wait share). Stick to called suits.

**`.reveal.hidden_hands[0].value_badge`**

- Old: 2p–5p–8p Wait (2p = 3,900 Sanshoku; 2s passes!)
- New: 2p–5p–8p Wait (2p = 3,900 Sanshoku; 2s passes)

**`.reveal.outcome_text`**

- Old: Player wisely refused to tsumogiri 2p and cut from the called manzu suit (7m); Shimocha later dealt 8p into Toimen for 2,000 + 300 honba = 2,300.
- New: Player kept 2p instead of discarding it tsumogiri and cut from the called Manzu suit (7m); Shimocha later dealt 8p into Toimen for 2,000 + 300 honba = 2,300.

**`.reveal.stat_preview.sub`**

- Old: 5.5× riskier in Houou · 5.9× in Throne · 5.3× in Jade!
- New: 5.5× riskier in Houou · 5.9× in Throne · 5.3× in Jade

**`.chart.slide_title`**

- Old: Two Matching Open Sequences Turn 3rd-Suit On-Rank Tiles Into a 5.3×–5.9× Sanshoku Landmine
- New: Two Matching Open Sequences Make 3rd-Suit On-Rank Tiles 5.3×–5.9× Riskier (Sanshoku)

**`.chart.kpis[0].delta`**

- Old: +4.64 pp (5.5× riskier!)
- New: +4.64 pp (5.5× riskier)

**`.chart.kpis[1].delta`**

- Old: +7.05 pp (5.9× riskier!)
- New: +7.05 pp (5.9× riskier)

**`.chart.kpis[2].delta`**

- Old: +6.09 pp (5.3× riskier!)
- New: +6.09 pp (5.3× riskier)

**`.chart.svg.groups[0].title`**

- Old: ON-RANK SANSHOKU TARGETS (5.3×–5.9× Gap Across All Rooms!)
- New: ON-RANK SANSHOKU TARGETS (5.3×–5.9× Gap Across All Rooms)

**`.chart.svg.groups[0].rows[0].tag`**

- Old: 5.5× BOMB
- New: 5.5× RISK

**`.chart.svg.groups[0].rows[2].tag`**

- Old: 5.9× BOMB
- New: 5.9× RISK

**`.chart.svg.groups[0].rows[4].tag`**

- Old: 5.3× BOMB
- New: 5.3× RISK

**`.chart.svg.footnote`**

- Old: Even when Toimen's hand also has Tanyao, the exact 3rd-suit matching ranks carry BOTH the highest ron rate AND the highest Sanshoku value!
- New: Even when Toimen's hand also has Tanyao, the exact 3rd-suit matching ranks carry both the highest Ron rate and the highest Sanshoku value.

**`.chart.table_rule`**

- Old: Against two matching Chi sequences (e.g., 234m + 234s), NEVER throw the matching ranks in the uncalled 3rd suit: bail out with called-suit tiles instead!
- New: Against two matching Chi sequences (e.g., 234m + 234s), never discard the matching ranks in the uncalled 3rd suit: fold with called-suit tiles instead.

**`.cheatsheet.rule`**

- Old: Vs 2 matching Chi melds, 3rd-suit on-ranks are 5.3×–5.9× riskier: cut called suits!
- New: Vs 2 matching Chi melds, 3rd-suit on-ranks are 5.3×–5.9× riskier: cut called suits.

## WWYD 50 (q46_late_matagi_undoes_sotogawa)

26 changes

**`.meta.title`**

- Old: Late Matagi Erases Early Sotogawa
- New: Late Matagi Voids Early Sotogawa

**`.meta.difficulty_reason`**

- Old: Counter-intuitive sotogawa inversion vs 1 Ippatsu Riichi: late *7s matagi Riichi tile erases early 7s sotogawa (9.55%), making shonpai clean-sotogawa 8p (4.21%) over 2x safer than 1-gire 8s.
- New: Counter-intuitive sotogawa inversion vs 1 Ippatsu Riichi: late *7s matagi Riichi tile voids early 7s sotogawa (9.55%), making shonpai clean-sotogawa 8p (4.21%) over 2x safer than 1-gire 8s.

**`.question.brief[0]`**

- Old: East 2, 0 Honba (Turn 8, 41 left). Player (East Dealer, 3rd, 24,400) is 2-shanten with ZERO genbutsu, ZERO suji, and ZERO honors against Toimen’s Turn-7 Ippatsu Riichi (*7s).
- New: East 2, 0 Honba (Turn 8, 41 left). Player (East Dealer, 3rd, 24,400) is 2-shanten with zero genbutsu, zero suji, and zero honors against Toimen's Turn-7 Ippatsu Riichi (*7s).

**`.question.brief[1]`**

- Old: Look at Toimen’s pond: Turn-3 7p tedashi (clean early sotogawa for 8p), AND Turn-6 7s tedashi PLUS Turn-7 *7s tedashi Riichi tile!
- New: Look at Toimen's pond: Turn-3 7p tedashi (clean early sotogawa for 8p), and Turn-6 7s tedashi plus Turn-7 *7s tedashi Riichi tile.

**`.question.guided_hint`**

- Old: Why does cutting a SECOND 7s tedashi as the Riichi tile (*7s) completely destroy the early Turn-6 7s sotogawa clue for 8s, even when one 8s is already on the table?
- New: Why does cutting a second 7s tedashi as the Riichi tile (*7s) void the early Turn-6 7s sotogawa clue for 8s, even when one 8s is already on the table?

**`.reveal.verdict_sub`**

- Old: Late matagi tedashi (*7s) explodes early sotogawa from 4.21% up to 9.55% (+5.33 pp: worse than raw baseline!)
- New: Late matagi tedashi (*7s) raises early sotogawa risk from 4.21% to 9.55% (+5.33 pp: worse than raw baseline)

**`.reveal.trap_label`**

- Old: A (8s): late *7s matagi Riichi tile erases early 7s sotogawa, spiking risk to 9.55% (over 2× worse than 8p!)
- New: A (8s): late *7s matagi Riichi tile voids early 7s sotogawa, raising risk to 9.55% (over 2× riskier than 8p)

**`.reveal.spotlights[0].title`**

- Old: Turn-7 *7s Tedashi Completely Erases Turn-6 7s Sotogawa
- New: Turn-7 *7s Tedashi Completely Voids Turn-6 7s Sotogawa

**`.reveal.spotlights[0].body`**

- Old: Cutting 7s on Turn 6 AND dropping another *7s tedashi as the Riichi tile screams 7788s → 788s or 6778s/778s matagi! Risk surges from 4.21% to 9.55% in Houou (worse than raw baseline!).
- New: Cutting 7s on Turn 6 and another *7s tedashi as the Riichi tile points to 7788s → 788s or 6778s/778s matagi. Risk rises from 4.21% to 9.55% in Houou (worse than raw baseline).

**`.reveal.spotlights[1].title`**

- Old: Turn-3 7p Remains Pure, Untouched Sotogawa
- New: Turn-3 7p Remains Clean, Untouched Sotogawa

**`.reveal.spotlights[1].body`**

- Old: Toimen discarded 7p once on Turn 3 and never touched Pinzu again, keeping B (8p) clean at 4.21% across Houou (over 2× safer than A (8s, 9.55%) and nearly 2× safer than unprotected raw terminal C (1m, ~8.05% baseline)!).
- New: Toimen discarded 7p once on Turn 3 and never touched Pinzu again, keeping B (8p) clean at 4.21% across Houou (over 2× safer than A (8s, 9.55%) and nearly 2× safer than unprotected raw terminal C (1m, ~8.05% baseline)).

**`.reveal.spotlights[2].title`**

- Old: Cut Clean Sotogawa 8p (Played by the 7d Dealer!)
- New: Cut Clean Sotogawa 8p (Played by the 7d Dealer)

**`.reveal.spotlights[2].body`**

- Old: Even though 8s already has a copy on the table (2 out vs shonpai 8p), a late matagi Riichi tile (*7s) erases sotogawa completely: stick with untouched early sotogawa 8p!
- New: Even though 8s already has a copy on the table (2 out vs shonpai 8p), a late matagi Riichi tile (*7s) voids sotogawa completely: stick with untouched early sotogawa 8p.

**`.reveal.hidden_hands[0].value_badge`**

- Old: Riichi · Pinfu · 0s (5p in hand deals in!)
- New: Riichi · Pinfu · 0s (5p in hand deals in)

**`.reveal.outcome_text`**

- Old: In the real game, the 7d Dealer correctly ignored the tainted 8s and cut clean early-sotogawa 8p on Turn 8 to clear Ippatsu safely (Toimen later tsumo’d 2p for 8,000). Across 2024 Houou, clean sotogawa 8p (4.21%) cuts deal-in risk by more than HALF compared to late-matagi 8s (9.55%)!
- New: In the real game, the 7d Dealer correctly ignored the tainted 8s and cut clean early-sotogawa 8p on Turn 8 to clear Ippatsu safely (Toimen later won by Tsumo on 2p for 8,000). Across 2024 Houou, clean sotogawa 8p (4.21%) has less than half the deal-in risk of late-matagi 8s (9.55%).

**`.reveal.stat_preview.sub`**

- Old: +5.33 pp surge: worse than raw baseline (8.05%)!
- New: +5.33 pp: worse than raw baseline (8.05%)

**`.chart.slide_title`**

- Old: A Late Matagi Tedashi Completely Erases Early Sotogawa Across All 3 Rooms
- New: A Late Matagi Tedashi Completely Voids Early Sotogawa Across All 3 Rooms

**`.chart.kpis[0].delta`**

- Old: +5.33 pp (sotogawa DEAD!)
- New: +5.33 pp (sotogawa void)

**`.chart.kpis[0].sub`**

- Old: nBoth = 490 · Worse than raw baseline 8.05%!
- New: nBoth = 490 · Worse than raw baseline 8.05%

**`.chart.kpis[1].delta`**

- Old: +4.11 pp (sotogawa DEAD!)
- New: +4.11 pp (sotogawa void)

**`.chart.kpis[2].delta`**

- Old: +3.15 pp (sotogawa DEAD!)
- New: +3.15 pp (sotogawa void)

**`.chart.svg.groups[0].rows[0].tag`**

- Old: +5.33 pp!
- New: +5.33 pp

**`.chart.svg.footnote`**

- Old: Even a late matagi tedashi 1–2 cuts BEFORE Riichi spikes early sotogawa to 8.41% (Houou), 6.22% (Throne), and 5.91% (Jade)!
- New: Even a late matagi tedashi 1–2 cuts before Riichi raises early sotogawa to 8.41% (Houou), 6.22% (Throne), and 5.91% (Jade).

**`.chart.table_rule`**

- Old: If Riichi cut an inside tile early AND later cut another nearby matagi tile tedashi near or on Riichi, cancel the sotogawa read: risk jumps right back to raw musuji (7.1%–9.6%)!
- New: If Riichi cut an inside tile early and later cut another nearby matagi tile tedashi near or on Riichi, void the sotogawa read: risk returns to raw musuji (7.1%–9.6%).

**`.chart.caveat`**

- Old: Only same-suit matagi tedashi kills sotogawa: a late ura-suji Riichi tile does NOT erase early sotogawa safety.
- New: Only same-suit matagi tedashi voids sotogawa: a late ura-suji Riichi tile does not void early sotogawa safety.

**`.cheatsheet.rule`**

- Old: Late matagi tedashi erases early sotogawa completely (4.21% → 9.55% Houou).
- New: Late matagi tedashi voids early sotogawa completely (4.21% → 9.55% Houou).

## WWYD 51 (q11_5_to_3_symmetry_breaker)

14 changes

**`.meta.difficulty_reason`**

- Old: Order-sensitive suji inversion vs 1 Riichi: cutting 5p then *7p breaks 2p/8p symmetry, spiking near suji 8p over 2x (5.51% vs 2.46%).
- New: Order-sensitive suji inversion vs 1 Riichi: cutting 5p then *7p breaks 2p/8p symmetry, raising near suji 8p over 2x (5.51% vs 2.46%).

**`.question.brief[0]`**

- Old: East 3, 1 Honba, Turn 9 (37 left). Player (West, 4th, 13,100) has ZERO genbutsu against Shimocha (North, 3rd, 16,000), who just declared Riichi (Ippatsu LIVE).
- New: East 3, 1 Honba, Turn 9 (37 left). Player (West, 4th, 13,100) has zero genbutsu against Shimocha (North, 3rd, 16,000), who just declared Riichi (Ippatsu live).

**`.reveal.verdict_sub`**

- Old: Far suji 2p (2.46%) crushes near suji 8p (5.51%) after 5p → *7p tedashi
- New: Far suji 2p (2.46%) beats near suji 8p (5.51%) after 5p → *7p tedashi

**`.reveal.trap_label`**

- Old: B (8p, near suji pair after 5p→*7p), deals into Shimocha's 8p kanchan! · C (5s): raw musuji (~9.6%)
- New: B (8p, near suji pair after 5p→*7p): deals into Shimocha's 8p kanchan · C (5s): raw musuji (~9.6%)

**`.reveal.spotlights[1].body`**

- Old: The *7p Riichi tile cut from hand comes from 5788p, 5778p, or 579p shapes, spiking near suji 8p to 5.51% while far suji 2p drops to 2.46%!
- New: The *7p Riichi tile cut from hand comes from 5788p, 5778p, or 579p shapes, raising near suji 8p to 5.51% while far suji 2p falls to 2.46%.

**`.reveal.spotlights[2].body`**

- Old: Holding two 8p reduces shanpon odds but does NOT stop 7p–9p kanchan! Single far suji A (2p, 2.46%) is far safer than both paired near suji B (8p, 5.51%) and pushing raw central musuji C (5s, ~9.61% baseline risk in 99,000 Balanced Games with a weak 5-out 1-shanten).
- New: Holding two 8p reduces shanpon odds but does not stop 7p–9p kanchan. Single far suji A (2p, 2.46%) is far safer than both paired near suji B (8p, 5.51%) and pushing raw central musuji C (5s, ~9.61% baseline risk in 99,000 Balanced Games with a weak 5-out 1-shanten).

**`.reveal.hidden_hands[0].value_badge`**

- Old: 7p–9p Kanchan on 8p (2p passes cleanly!)
- New: 7p–9p Kanchan on 8p (2p passes)

**`.reveal.stat_preview.headline`**

- Old: 5→*3/*7 Suji Flip: Near 5.51% vs. Far 2.46% (+3.05 pp)
- New: 5→*3/*7 Suji Reversal: Near 5.51% vs. Far 2.46% (+3.05 pp)

**`.reveal.stat_preview.sub`**

- Old: With normal 5 alone, 2 and 8 are tied (3.07% vs 3.07%); *7p Riichi tile breaks symmetry >2x!
- New: With normal 5 alone, 2 and 8 are tied (3.07% vs 3.07%); *7p Riichi tile breaks symmetry >2x.

**`.chart.slide_title`**

- Old: 5 → *3 / *7 Tedashi Riichi Tile Shatters 2 vs. 8 Suji Symmetry Across All Three Rooms
- New: 5 → *3 / *7 Tedashi Riichi Tile Breaks 2 vs. 8 Suji Symmetry Across All Three Rooms

**`.chart.svg.groups[0].title`**

- Old: WITH 5 → *3 / *7 TEDASHI RIICHI TILE (Near Side Spikes >2x!)
- New: WITH 5 → *3 / *7 TEDASHI RIICHI TILE (Near Side Rises >2x)

**`.chart.table_rule`**

- Old: After normal 5 -> *7 (or *3) tedashi Riichi, always prefer the FAR suji (2 after *7, or 8 after *3) over the NEAR suji: more than 2x safer across all rooms.
- New: After normal 5 -> *7 (or *3) tedashi Riichi, always prefer the far suji (2 after *7, or 8 after *3) over the near suji: more than 2x safer across all rooms.

**`.chart.caveat`**

- Old: If the earlier 5 was an aka 5 (0m/0p/0s), the near suji explodes even higher to ~10.8%, never trust a paired near suji against 5 → *3/*7! Raw non-suji 3–7 (like C: 5s) averages 9.61% deal-in / 10.04% wait (99,000 Balanced Games pooled).
- New: If the earlier 5 was an aka 5 (0m/0p/0s), the near suji rises to ~10.8%; never trust a paired near suji against 5 → *3/*7. Raw non-suji 3–7 (like C: 5s) averages 9.61% deal-in / 10.04% wait (99,000 Balanced Games pooled).

**`.cheatsheet.rule`**

- Old: After 5 → *3/*7 tedashi, cut FAR suji (8/2) over NEAR suji (2/8).
- New: After 5 → *3/*7 tedashi, cut far suji (8/2) over near suji (2/8).

## WWYD 52 (q13_aka5_half_suji_vs_nakasuji)

30 changes

**`.meta.category`**

- Old: AKA-5 EVIDENCE · HALF-SUJI MIRACLE
- New: AKA 5 EVIDENCE · HALF-SUJI INVERSION

**`.meta.difficulty_reason`**

- Old: Clear suji inversion vs 1 Riichi: half-suji 4m after aka 0m tedashi (1.07%) crushes full nakasuji 5s (3.04%).
- New: Clear suji inversion vs 1 Riichi: half-suji 4m after aka 0m tedashi (1.07%) beats full nakasuji 5s (3.04%).

**`.question.brief[1]`**

- Old: Compare 5s (FULL nakasuji: Kamicha cut both 8s and 2s!) against 4m (ONLY half-suji: Kamicha cut 1m, never cut 7m, and discarded aka 0m from hand as the Riichi tile).
- New: Compare 5s (full nakasuji: Kamicha cut both 8s and 2s) against 4m (only half-suji: Kamicha cut 1m, never cut 7m, and discarded aka 0m from hand as the Riichi tile).

**`.question.brief[2]`**

- Old: Standard suji theory puts a full nakasuji pair (5s) ahead of a half-suji singleton (4m). Which tile is actually far safer here? Dora is Chun (C).
- New: Standard suji theory puts a full nakasuji pair (5s) ahead of a half-suji singleton (4m). Which tile is actually far safer here? Dora is Chun.

**`.question.options[1].title`**

- Old: Discard West (W)
- New: Discard West

**`.question.options[2].subtitle`**

- Old: Aka-5 half-suji, 1m safe, shonpai (3 live)
- New: Aka 5 half-suji, 1m safe, shonpai (3 live)

**`.reveal.verdict_sub`**

- Old: Aka-5 half-suji 4m (0.41%–1.07%) crushes full nakasuji 5s (3.04%–3.39%) by 3×–8×!
- New: Aka 5 half-suji 4m (0.41%–1.07%) beats full nakasuji 5s (3.04%–3.39%) by 3×–8×.

**`.reveal.trap_label`**

- Old: A (5s, full nakasuji), deals directly into Kamicha's 46s kanchan on Ippatsu! · B (Shonpai W): 3.22% deal-in
- New: A (5s, full nakasuji): deals into Kamicha's 46s kanchan on Ippatsu · B (Shonpai West): 3.22% deal-in

**`.reveal.spotlights[0].title`**

- Old: Aka 0m Tedashi Kills 5m Shapes
- New: Aka 0m Tedashi Blocks 5m Shapes

**`.reveal.spotlights[0].body`**

- Old: Kamicha cut aka 0m from hand as the Riichi tile on Turn 6. Players almost never discard an aka 5 while keeping a normal 5 for 56m ryanmen or 35m kanchan!
- New: Kamicha cut aka 0m from hand as the Riichi tile on Turn 6. Players almost never discard an aka 5 while keeping a normal 5 for 56m ryanmen or 35m kanchan.

**`.reveal.spotlights[1].body`**

- Old: With 1m passed on Turn 1, 23m ryanmen is furiten and 0m tedashi suppresses 56m/35m, leaving 4m at just 0.41%–1.07% across all rooms with zero kabe needed!
- New: With 1m passed on Turn 1, 23m ryanmen is furiten and 0m tedashi suppresses 56m/35m, leaving 4m at just 0.41%–1.07% across all rooms with zero kabe needed.

**`.reveal.spotlights[2].title`**

- Old: 3×–8× Safer Than A (Nakasuji 5s) and B (Shonpai W)
- New: 3×–8× Safer Than A (Nakasuji 5s) and B (Shonpai West)

**`.reveal.spotlights[2].body`**

- Old: Full nakasuji pair A (5s) still loses to 46s kanchan, 55s shanpon, and 5s tanki (3.04%–3.39%), while shonpai honor pair B (West / W) averages 3.22% deal-in / 4.32% wait (99,000 Balanced Games, mostly 3.38% shanpon). Cut aka-5 half-suji C (4m, 0.41%–1.07%) over both!
- New: Full nakasuji pair A (5s) still loses to 46s kanchan, 55s shanpon, and 5s tanki (3.04%–3.39%), while shonpai honor pair B (West) averages 3.22% deal-in / 4.32% wait (99,000 Balanced Games, mostly 3.38% shanpon). Cut aka 5 half-suji C (4m, 0.41%–1.07%) over both.

**`.reveal.hidden_hands[0].value_badge`**

- Old: Riichi · Ippatsu (2,600+ w/ Ura on 5s; 4m passes!)
- New: Riichi · Ippatsu (2,600+ w/ Ura on 5s; 4m passes)

**`.reveal.outcome_text`**

- Old: 8d Dealer read the aka 0m + 1m half-suji immediately and cut 4m (safe!), dodging Kamicha's 4s/5s Ippatsu trap. Kamicha later won by Tsumo on 4s for 2,000 (Riichi + Tsumo).
- New: 8d Dealer read the aka 0m + 1m half-suji immediately and cut 4m, avoiding Kamicha's 4s/5s Ippatsu wait. Kamicha later won by Tsumo on 4s for 2,000 (Riichi + Tsumo).

**`.reveal.stat_preview.headline`**

- Old: Aka-5 Half-Suji 4 vs. Full Nakasuji: 1.07% vs. 3.04%
- New: Aka 5 Half-Suji 4 vs. Full Nakasuji: 1.07% vs. 3.04%

**`.chart.slide_title`**

- Old: Aka-5 Half-Suji (4 w/ 1 Safe) Crushes Full Nakasuji 4/5/6 in Every Room (3×–8× Safer!)
- New: Aka 5 Half-Suji (4 w/ 1 Safe) Beats Full Nakasuji 4/5/6 in Every Room (3×–8× Safer)

**`.chart.svg.title`**

- Old: Head-to-Head Deal-In Rate: Aka-5 Half-Suji 4/6 (Outer 1/9 Safe) vs. Full Nakasuji 4/5/6
- New: Head-to-Head Deal-In Rate: Aka 5 Half-Suji 4/6 (Outer 1/9 Safe) vs. Full Nakasuji 4/5/6

**`.chart.svg.legend[0].label`**

- Old: Aka-5 Half-Suji 4/6 (1/9 Safe)
- New: Aka 5 Half-Suji 4/6 (1/9 Safe)

**`.chart.svg.groups[0].rows[0].label`**

- Old: Houou · Aka-5 Half-Suji (4m)
- New: Houou · Aka 5 Half-Suji (4m)

**`.chart.svg.groups[0].rows[2].label`**

- Old: Throne · Aka-5 Half-Suji (4m)
- New: Throne · Aka 5 Half-Suji (4m)

**`.chart.svg.groups[0].rows[4].label`**

- Old: Jade · Aka-5 Half-Suji (4m)
- New: Jade · Aka 5 Half-Suji (4m)

**`.chart.svg.groups[1].title`**

- Old: REFERENCE BENCHMARK: SHONPAI 0-GIRE HONOR (B: West / W)
- New: REFERENCE BENCHMARK: SHONPAI 0-GIRE HONOR (B: WEST)

**`.chart.svg.groups[1].subtitle`**

- Old: 99,000 Balanced Games (pooled): shonpai honor is 3×–8× riskier than aka-5 half-suji 4m
- New: 99,000 Balanced Games (pooled): shonpai honor is 3×–8× riskier than aka 5 half-suji 4m

**`.chart.svg.groups[1].rows[0].label`**

- Old: Shonpai 0-Gire Honor (B: W, 99k)
- New: Shonpai 0-Gire Honor (B: West, 99k)

**`.chart.svg.footnote`**

- Old: Only works when the OUTER end (1 for 4, or 9 for 6) is genbutsu! If only the inner end (7 for 4) is safe, 23 ryanmen needs no 5 and stays dangerous.
- New: Only works when the outer end (1 for 4, or 9 for 6) is genbutsu. If only the inner end (7 for 4) is safe, 23 ryanmen needs no 5 and stays dangerous.

**`.chart.controls`**

- Old: 2022–2026 direct head-to-head comparisons, equal in-hand & on-table counts, non-dora, non-genbutsu, no normal 5 cut later in the aka-5 suit.
- New: 2022–2026 direct head-to-head comparisons, equal in-hand & on-table counts, non-dora, non-genbutsu, no normal 5 cut later in the aka 5 suit.

**`.chart.table_rule`**

- Old: When Riichi cut an aka 5 from hand and 1 (or 9) is genbutsu, treat half-suji 4 (or 6) as elite defense: cut it OVER full nakasuji 4/5/6 and suji 2/8!
- New: When Riichi cut an aka 5 from hand and 1 (or 9) is genbutsu, treat half-suji 4 (or 6) as strong defense: cut it over full nakasuji 4/5/6 and suji 2/8.

**`.chart.caveat`**

- Old: Check which end is safe! 4 with 1 safe kills 23 AND 56; 4 with only 7 safe leaves 23 wide open and is NOT safe. Shonpai 0-gire honor (3.22% deal-in / 4.32% wait) is from 99,000 Balanced Games (pooled).
- New: Check which end is safe. 4 with 1 safe rules out 23 and 56; 4 with only 7 safe leaves 23 open and is not safe. Shonpai 0-gire honor (3.22% deal-in / 4.32% wait) is from 99,000 Balanced Games (pooled).

**`.cheatsheet.rule`**

- Old: Aka-5 half-suji 4/6 (outer 1/9 safe) beats even full nakasuji 4/5/6.
- New: Aka 5 half-suji 4/6 (outer 1/9 safe) beats even full nakasuji 4/5/6.

## WWYD 53 (q53_1shanten_safe_tenpai_ukeire)

32 changes

**`.meta.difficulty_reason`**

- Old: Equal-ukeire 1-shanten tradeoff: cutting W over 7s keeps 12 safe-tenpai draws (via 2nd genbutsu W) instead of 0.
- New: Equal-ukeire 1-shanten tradeoff: cutting West over 7s keeps 12 safe-tenpai draws (via 2nd genbutsu West) instead of 0.

**`.question.brief[0]`**

- Old: South 2 (Turn 12, 22 left). Player (North, 4th at 9,900) is closed 1-shanten (44556m 666p 67s SS WW, 2 Dora 5m!) facing Kamicha's Turn-6 Riichi (*8m).
- New: South 2 (Turn 12, 22 left). Player (North, 4th at 9,900) is closed 1-shanten (44556m 666p 67s SS WW, 2 Dora 5m) facing Kamicha's Turn-6 Riichi (*8m).

**`.question.brief[1]`**

- Old: You have TWO genbutsu cuts that BOTH keep the maximum 12-tile ukeire: cutting West (W) OR cutting 7s!
- New: You have two genbutsu cuts that both keep the maximum 12-tile ukeire: cutting West or cutting 7s.

**`.question.brief[2]`**

- Old: Wait: check what you have to discard when you reach tenpai after each cut. Which genbutsu unlocks SAFE tenpai?
- New: Wait: check what you have to discard when you reach tenpai after each cut. Which genbutsu unlocks safe tenpai?

**`.question.guided_focus.tag`**

- Old: BOTH W & 7s = GENBUTSU + 12 UKEIRE!
- New: BOTH WEST & 7s = GENBUTSU + 12 UKEIRE

**`.question.guided_hint`**

- Old: After cutting 7s (keeping WW/SS), EVERY tenpai draw forces you to cut a non-genbutsu (musuji 6s or suji 6p)! After cutting W (keeping 67s + 2nd W), how many of your 12 tenpai draws let you reach tenpai by cutting genbutsu W?
- New: After cutting 7s (keeping WW/SS), every tenpai draw forces you to cut a non-genbutsu (musuji 6s or suji 6p). After cutting West (keeping 67s + 2nd West), how many of your 12 tenpai draws let you reach tenpai by cutting genbutsu West?

**`.question.options[0].subtitle`**

- Old: Genbutsu, 12 ukeire (3m/6m/6s/S/W): ZERO safe-tenpai draws!
- New: Genbutsu, 12 ukeire (3m/6m/6s/S/W): zero safe-tenpai draws

**`.question.options[1].title`**

- Old: Discard South (S)
- New: Discard South

**`.question.options[1].subtitle`**

- Old: Live musuji, 12 ukeire: unnecessary push!
- New: Live musuji, 12 ukeire: unnecessary push

**`.question.options[2].title`**

- Old: Discard West (W)
- New: Discard West

**`.question.options[2].subtitle`**

- Old: Genbutsu, 12 ukeire (3m/6m/5s/8s): ALL 12 reach tenpai via genbutsu!
- New: Genbutsu, 12 ukeire (3m/6m/5s/8s): all 12 reach tenpai via genbutsu

**`.reveal.verdict_headline`**

- Old: C: Discard West (W)
- New: C: Discard West

**`.reveal.verdict_sub`**

- Old: Keeping 4+ safe-tenpai draws boosts safe-tenpai rate 7.5× (7.43% vs. 0.93%) AND boosts win rate +2.21 pp!
- New: Keeping 4+ safe-tenpai draws raises safe-tenpai rate 7.5× (7.43% vs. 0.93%) and win rate by +2.21 pp.

**`.reveal.trap_label`**

- Old: A (Cut 7s): traps you into pushing live 6s on tenpai, which DEALS STRAIGHT INTO Kamicha's 3s/6s!
- New: A (Cut 7s): forces Player to push live 6s on tenpai, which deals into Kamicha's 3s/6s

**`.reveal.spotlights[0].title`**

- Old: Cut W: ALL 12 Tenpai Draws Exit via Genbutsu W!
- New: Cut West: All 12 Tenpai Draws Exit via Genbutsu West

**`.reveal.spotlights[0].body`**

- Old: Keeping 44556m 666p 67s SS + spare genbutsu W means drawing 3m/6m/5s/8s (12 tiles!) lets you reach Mangan tenpai by cutting your 2nd genbutsu W: 100% risk-free!
- New: Keeping 44556m 666p 67s SS + spare genbutsu West means drawing 3m/6m/5s/8s (12 tiles) lets Player reach Mangan tenpai by cutting the 2nd genbutsu West with no deal-in risk.

**`.reveal.spotlights[1].title`**

- Old: Why Cutting 7s Is a Hidden Trap (0 Safe-Tenpai Draws!)
- New: Why Cutting 7s Is a Hidden Trap (0 Safe-Tenpai Draws)

**`.reveal.spotlights[1].body`**

- Old: Cutting 7s leaves 44556m 666p SS WW + floating 6s, if you draw 3m, 6m, or S, you MUST push musuji 6s (which literally deals straight into Kamicha's 40s → 3s/6s wait!)!
- New: Cutting 7s leaves 44556m 666p SS WW + floating 6s: on a 3m, 6m, or S draw, Player must push musuji 6s (which deals into Kamicha's 40s → 3s/6s wait).

**`.reveal.spotlights[2].title`**

- Old: Kamicha's Pond: 7s Is Genbutsu, 6s Is a Live Bomb
- New: Kamicha's Pond: 7s Is Genbutsu, 6s Is Live

**`.reveal.spotlights[2].body`**

- Old: Even though both W and 7s are genbutsu with identical 12 raw ukeire, cutting W keeps your 67s ryanmen AND your 2nd genbutsu W, turning 0 safe-tenpai draws into 12! Also skip B (South / S): S is shonpai and live against Kamicha (~3.22% deal-in) for the same 12 ukeire while breaking your S pair without keeping a genbutsu tenpai exit.
- New: Even though both West and 7s are genbutsu with identical 12 raw ukeire, cutting West keeps the 67s ryanmen and the 2nd genbutsu West, turning 0 safe-tenpai draws into 12. Also skip B (South): South is shonpai and live against Kamicha (~3.22% deal-in) for the same 12 ukeire while breaking the South pair without keeping a genbutsu tenpai exit.

**`.reveal.hidden_hands[0].value_badge`**

- Old: Riichi · 0m · 0s (40s → 6s deals in!)
- New: Riichi · 0m · 0s (40s → 6s deals in)

**`.reveal.outcome_text`**

- Old: 8d Player spotted the safe-tenpai ukeire immediately and cut W, then safely folded the 2nd W next turn to dodge Kamicha's 3s/6s wait and reach Exhaustive Draw.
- New: 8d Player spotted the safe-tenpai ukeire immediately and cut West, then discarded the 2nd West next turn to avoid Kamicha's 3s/6s wait and reach Exhaustive Draw.

**`.chart.kpis[1].sub`**

- Old: Later deal-in −0.75 pp too!
- New: Later deal-in −0.75 pp too

**`.chart.kpis[2].sub`**

- Old: Later deal-in −0.93 pp too!
- New: Later deal-in −0.93 pp too

**`.chart.svg.legend[1].label`**

- Old: 4+ Safe-Tenpai Draws Kept (Recommended W)
- New: 4+ Safe-Tenpai Draws Kept (Recommended West)

**`.chart.svg.groups[0].subtitle`**

- Old: n = 22,087 / 16,072 · Own win +2.21 pp!
- New: n = 22,087 / 16,072 · Own win +2.21 pp

**`.chart.svg.groups[0].rows[1].label`**

- Old: 4+ Safe-Tenpai Draws (Cut W)
- New: 4+ Safe-Tenpai Draws (Cut West)

**`.chart.svg.footnote`**

- Old: Even after pushing a non-genbutsu tile, keeping 4+ safe-tenpai draws still boosts safe tenpai 6.56% vs. 1.58% (+4.98 pp), boosts wins +1.06 pp, and cuts later deal-ins −0.97 pp!
- New: Even after pushing a non-genbutsu tile, keeping 4+ safe-tenpai draws still boosts safe tenpai 6.56% vs. 1.58% (+4.98 pp), boosts wins +1.06 pp, and lowers later deal-ins −0.97 pp.

**`.chart.controls`**

- Old: 2024 matched comparison at EQUAL total 1-shanten ukeire against 1 paid Riichi: 4+ draws reaching tenpai by cutting genbutsu vs. 0 such draws.
- New: 2024 matched comparison at equal total 1-shanten ukeire against 1 paid Riichi: 4+ draws reaching tenpai by cutting genbutsu vs. 0 such draws.

**`.chart.table_rule`**

- Old: When two 1-shanten cuts have equal ukeire against Riichi, ALWAYS count safe-tenpai draws, keeping a spare genbutsu to discard on tenpai multiplies safe tenpais 7.5× and boosts wins +2 pp!
- New: When two 1-shanten cuts have equal ukeire against Riichi, always count safe-tenpai draws: keeping a spare genbutsu to discard on tenpai multiplies safe tenpais 7.5× and boosts wins +2 pp.

**`.chart.caveat`**

- Old: Check both safety AND wait quality: here cutting W ALSO upgrades your Souzu wait from shanpon/tanki to a live 5s–8s ryanmen!
- New: Check both safety and wait quality: here cutting West also upgrades the Souzu wait from shanpon/tanki to a live 5s–8s ryanmen.

**`.cheatsheet.rule`**

- Old: Equal-ukeire 1-shanten vs. Riichi: choose the cut keeping 4+ safe-tenpai draws (7.5× safe tenpai!).
- New: Equal-ukeire 1-shanten vs. Riichi: choose the cut keeping 4+ safe-tenpai draws (7.5× safe tenpai).

## WWYD 54 (q27_double_inward_row1_backfire)

32 changes

**`.meta.title`**

- Old: Double Inside Cut Backfire (2p + 3p)
- New: Double Inside Cuts Raise Risk (2p + 3p)

**`.meta.category`**

- Old: SOTOGAWA · DOUBLE INSIDE BACKFIRE
- New: SOTOGAWA · DOUBLE INSIDE CUT

**`.meta.difficulty_reason`**

- Old: Counter-intuitive sotogawa inversion vs 1 Riichi: cutting both 2p and 3p in Row 1 backfires (7.18%) compared to single 8s sotogawa (3.34%).
- New: Counter-intuitive sotogawa inversion vs 1 Riichi: cutting both 2p and 3p in Row 1 raises risk (7.18%) compared to single 8s sotogawa (3.34%).

**`.question.brief[1]`**

- Old: Check Kamicha's Row 1 carefully: 2p (Turn 4), 8s (Turn 5), and 3p (Turn 6), all cut from hand! Pinzu has TWO inside cuts outside 1p (2p AND 3p), while souzu has just ONE (8s outside 9s).
- New: Check Kamicha's Row 1 carefully: 2p (Turn 4), 8s (Turn 5), and 3p (Turn 6), all cut from hand. Pinzu has two inside cuts outside 1p (2p and 3p), while Souzu has just one (8s outside 9s).

**`.question.guided_focus.tag`**

- Old: ROW 1: BOTH 2p + 3p VS SINGLE 8s!
- New: ROW 1: BOTH 2p + 3p VS SINGLE 8s

**`.question.guided_hint`**

- Old: Intuition says "two sotogawa clues (2p AND 3p) = double safety on 1p!" In real games, what happens when a Riichi hand cuts BOTH adjacent inside tiles in Row 1?
- New: Intuition says "two sotogawa clues (2p and 3p) = double safety on 1p." In real games, what happens when a Riichi hand cuts both adjacent inside tiles in Row 1?

**`.question.options[0].subtitle`**

- Old: Outside BOTH Row-1 2p & 3p, 2 out (2 live)
- New: Outside both Row-1 2p & 3p, 2 out (2 live)

**`.question.options[2].subtitle`**

- Old: Outside SINGLE Row-1 8s, 3 out (1 live)
- New: Outside single Row-1 8s, 3 out (1 live)

**`.reveal.verdict_sub`**

- Old: Cutting BOTH 2p + 3p in Row 1 BACKFIRES to 7.18% (>2x worse!): single early 8s sotogawa C (9s) stays 3.34%, beating A (1p) and raw musuji B (8p)!
- New: Cutting both 2p + 3p in Row 1 raises risk to 7.18% (>2x worse): single early 8s sotogawa C (9s) stays 3.34%, beating A (1p) and raw musuji B (8p).

**`.reveal.trap_label`**

- Old: A (1p, double 2p+3p fake safety), deals straight into Dealer's 9,600 Ippatsu Chiitoitsu!
- New: A (1p, double 2p+3p fake safety), deals into Dealer's 9,600 Ippatsu Chiitoi.

**`.reveal.spotlights[0].title`**

- Old: Cutting BOTH 2p & 3p in Row 1 Backfires 2.15×!
- New: Cutting Both 2p & 3p in Row 1 Raises Risk 2.15×

**`.reveal.spotlights[0].body`**

- Old: Cutting both adjacent inside tiles (2p on Turn 4 AND 3p on Turn 6) from hand is a classic Chiitoitsu or 2233p shape tell. Instead of making 1p safer, it BACKFIRES to 7.18% (vs 8.07% raw musuji)!
- New: Cutting both adjacent inside tiles (2p on Turn 4 and 3p on Turn 6) from hand is a classic Chiitoi or 2233p shape tell. Instead of making 1p safer, it raises risk to 7.18% (vs 8.07% raw musuji).

**`.reveal.spotlights[1].title`**

- Old: Single Early 8s = Classic 3.34% Sotogawa!
- New: Single Early 8s = Classic 3.34% Sotogawa

**`.reveal.spotlights[1].body`**

- Old: ONE isolated inside tedashi (8s on Turn 5) cuts outer 9s deal-in risk more than in half: 3.34% vs 8.07% baseline!
- New: One isolated inside tedashi (8s on Turn 5) cuts outer 9s deal-in risk more than in half: 3.34% vs 8.07% baseline.

**`.reveal.spotlights[2].title`**

- Old: One Clue Beats Two Clues: Cut 9s Over 1p!
- New: One Clue Beats Two Clues: Cut 9s Over 1p

**`.reveal.spotlights[2].body`**

- Old: Never assume two sotogawa cuts stack for double safety: clean single-cut C (9s, 3.34%, 3 out) crushes double-cut A (1p, 7.18%) and raw 3-in-hand musuji B (8p), which still leaves 67p ryanmen and 79p kanchan wide open (~7.28% baseline).
- New: Never assume two sotogawa cuts stack for double safety: clean single-cut C (9s, 3.34%, 3 out) beats double-cut A (1p, 7.18%) and raw 3-in-hand musuji B (8p), which still leaves 67p ryanmen and 79p kanchan wide open (~7.28% baseline).

**`.reveal.hidden_hands[0].wait_label`**

- Old: CHIITOITSU TANKI
- New: CHIITOI TANKI

**`.reveal.hidden_hands[0].value_badge`**

- Old: 1p Tanki (9,600 Ippatsu! 9s passes cleanly!)
- New: 1p Tanki (9,600 Ippatsu; 9s passes cleanly)

**`.reveal.outcome_text`**

- Old: Player immediately tsumogiried 1p (trusting 2p + 3p double sotogawa!) and dealt directly into Dealer's 1p Ippatsu Chiitoitsu for 9,600 (Dealer collected 10,600 with the Riichi stick).
- New: Player immediately discarded 1p tsumogiri (trusting 2p + 3p double sotogawa) and dealt directly into Dealer's 1p Ippatsu Chiitoi for 9,600 (Dealer collected 10,600 with the Riichi stick).

**`.reveal.stat_preview.headline`**

- Old: Row-1 Double Cut (2+3): 7.18% vs. Single Sotogawa: 3.34% (2.15x!)
- New: Row-1 Double Cut (2+3): 7.18% vs. Single Sotogawa: 3.34% (2.15x)

**`.reveal.stat_preview.sub`**

- Old: Nearly wipes out all sotogawa safety (raw baseline: 8.07%)!
- New: Removes nearly all sotogawa safety (raw baseline: 8.07%).

**`.chart.slide_title`**

- Old: Two Adjacent Row-1 Cuts Backfire to >2x the Risk of a Single Sotogawa Cut!
- New: Two Adjacent Row-1 Cuts Carry >2x the Risk of a Single Sotogawa Cut

**`.chart.kpis[0].delta`**

- Old: +3.84 pp backfire!
- New: +3.84 pp worse

**`.chart.kpis[1].delta`**

- Old: +2.78 pp backfire!
- New: +2.78 pp worse

**`.chart.kpis[2].delta`**

- Old: +2.36 pp backfire!
- New: +2.36 pp worse

**`.chart.svg.legend[0].label`**

- Old: ONE Row-1 Inside Tedashi (Clean Sotogawa!)
- New: One Row-1 Inside Tedashi (Clean Sotogawa)

**`.chart.svg.legend[1].label`**

- Old: BOTH Adjacent Row-1 Tedashi (BACKFIRE!)
- New: Both Adjacent Row-1 Tedashi (Higher Risk)

**`.chart.svg.groups[0].subtitle`**

- Old: Cutting BOTH adjacent tiles in Row 1 erases almost the entire sotogawa discount
- New: Cutting both adjacent tiles in Row 1 voids almost the entire sotogawa discount

**`.chart.svg.groups[0].rows[1].tag`**

- Old: BACKFIRE!
- New: RISK RISES

**`.chart.svg.footnote`**

- Old: Why it backfires: players cutting both adjacent ranks from hand in Row 1 retained BOTH ranks continuously (e.g. 2233 → 23!) in ~18% of cases, driving ~81% of deal-ins, plus Chiitoi shapes!
- New: Why risk rises: players cutting both adjacent ranks from hand in Row 1 retained both ranks continuously (e.g. 2233 → 23) in ~18% of cases, driving ~81% of deal-ins, plus Chiitoi shapes.

**`.chart.table_rule`**

- Old: Do NOT stack sotogawa clues: ONE Row-1 inside tedashi is safe (3.3%); TWO adjacent inside tedashi (like 2p+3p) BACKFIRE to 5.6%–7.2%!
- New: Do not stack sotogawa clues: one Row-1 inside tedashi is safe (3.3%); two adjacent inside tedashi (like 2p+3p) raise risk to 5.6%–7.2%.

**`.cheatsheet.rule`**

- Old: Two adjacent Row-1 inside cuts (like 2+3) BACKFIRE (>2x riskier than one clean sotogawa cut)!
- New: Two adjacent Row-1 inside cuts (like 2+3) are >2x riskier than one clean sotogawa cut.

## WWYD 55 (q24_aka5_musuji_3_vs_suji3)

41 changes

**`.meta.title`**

- Old: Aka-5 Musuji 3 + Penchan Shield
- New: Aka 5 Musuji 3 + Penchan Shield

**`.meta.category`**

- Old: AKA-5 EVIDENCE · MUSUJI 3 VS SUJI 3
- New: AKA 5 EVIDENCE · MUSUJI 3 VS SUJI 3

**`.meta.difficulty_reason`**

- Old: Counter-intuitive aka-5 read vs 1 Riichi: pre-Riichi aka 0s plus 4x 2s kabe makes musuji 3s beat nakasuji 5m and suji 7m.
- New: Counter-intuitive aka 5 read vs 1 Riichi: pre-Riichi aka 0s plus 4x 2s kabe makes musuji 3s beat nakasuji 5m and suji 7m.

**`.question.brief[0]`**

- Old: South 2, 0 Honba, Turn 13 (17 left). Player (West, 1st, 44,000) holds ZERO genbutsu against Toimen Dealer (East, 4th, 10,200), who declared Riichi on Turn 6.
- New: South 2, 0 Honba, Turn 13 (17 left). Player (West, 1st, 44,000) holds zero genbutsu against Toimen Dealer (East, 4th, 10,200), who declared Riichi on Turn 6.

**`.question.brief[2]`**

- Old: Before trusting manzu suji (7m or 5m), count ALL FOUR copies of 2s on the board and compare musuji 3s (shonpai pair, 2 live) vs. suji 7m (shonpai pair, 2 live)! Dora is 6m.
- New: Before trusting manzu suji (7m or 5m), count all four copies of 2s on the board and compare musuji 3s (shonpai pair, 2 live) vs. suji 7m (shonpai pair, 2 live). Dora is 6m.

**`.question.guided_focus.tag`**

- Old: 0s TEDASHI + ALL 4x 2s OUT (0 LIVE)!
- New: 0s TEDASHI + ALL 4x 2s OUT (0 LIVE)

**`.question.guided_hint`**

- Old: Musuji 3s after aka 0s tedashi ALREADY beats ordinary 3/7 suji (3.0%–3.6% vs 6.3%–6.4%). Now count the four visible 2s on the table: what happens to 12s penchan and 24s kanchan?
- New: Musuji 3s after aka 0s tedashi already beats ordinary 3/7 suji (3.0%–3.6% vs 6.3%–6.4%). Now count the four visible 2s on the table: what happens to 12s penchan and 24s kanchan?

**`.question.options[0].subtitle`**

- Old: Aka-0s musuji 3 + 4× 2s kabe, shonpai pair (2 live)
- New: Aka 0s musuji 3 + 4× 2s kabe, shonpai pair (2 live)

**`.reveal.verdict_sub`**

- Old: Aka-0s musuji 3s + 4× 2s Penchan Shield plunges to 1.02%–1.30%, crushing Riichi-tile suji 7m and nakasuji 5m!
- New: Aka 0s musuji 3s + 4× 2s Penchan Shield falls to 1.02%–1.30%, beating Riichi-tile suji 7m and nakasuji 5m.

**`.reveal.trap_label`**

- Old: C (7m, *4m Riichi-tile suji): deals into Dealer's 6m–8m kanchan! · B (5m): full nakasuji (~3.17%)
- New: C (7m, *4m Riichi-tile suji): deals into Dealer's 6m–8m kanchan · B (5m): full nakasuji (~3.17%)

**`.reveal.spotlights[0].title`**

- Old: Aka 0s Tedashi Kills 45s Ryanmen (0.04%!)
- New: Aka 0s Tedashi Removes 45s Ryanmen (0.04%)

**`.reveal.spotlights[0].body`**

- Old: Even BEFORE counting 2s, pre-Riichi aka 0s makes musuji 3s (3.61% Houou) beat ordinary 3/7 suji (6.32%) by −2.71 pp!
- New: Even before counting 2s, pre-Riichi aka 0s makes musuji 3s (3.61% Houou) beat ordinary 3/7 suji (6.32%) by −2.71 pp.

**`.reveal.spotlights[1].title`**

- Old: All Four 2s Out (0 Live) = Total Penchan & Kanchan Shield!
- New: All Four 2s Out (0 Live) = Full Penchan & Kanchan Shield

**`.reveal.spotlights[1].body`**

- Old: Toimen cut 2s, Shimocha cut 2s, and Player cut two 2s (4 out, 0 live!). That kills BOTH 12s penchan (which caused 65% of remaining hits!) AND 24s kanchan, dropping 3s to 1.30% (0% penchan, 0% kanchan)!
- New: Toimen cut 2s, Shimocha cut 2s, and Player cut two 2s (4 out, 0 live). That removes both 12s penchan (which caused 65% of remaining hits) and 24s kanchan, lowering 3s to 1.30% (0% penchan, 0% kanchan).

**`.reveal.spotlights[2].title`**

- Old: Bulletproof A (3s) Beats Both C (7m Suji) & B (5m Nakasuji)
- New: A (3s) Beats Both C (7m Suji) & B (5m Nakasuji)

**`.reveal.spotlights[2].body`**

- Old: With 45s killed by 0s AND 12s/24s killed by four 2s, A (3s, 1.30%) beats even full nakasuji B (5m, 3.17% deal-in / 3.16% wait in 99,000 Balanced Games, plus 6m is Dora!) and crushes *4m Riichi-tile suji C (7m, 7.24%–8.20%)!
- New: With 45s removed by 0s and 12s/24s removed by four 2s, A (3s, 1.30%) beats even full nakasuji B (5m, 3.17% deal-in / 3.16% wait in 99,000 Balanced Games, plus 6m is Dora) and *4m Riichi-tile suji C (7m, 7.24%–8.20%).

**`.reveal.hidden_hands[0].wait_label`**

- Old: KANCHAN WAIT (MOROHIKKAKE!)
- New: KANCHAN WAIT (MOROHIKKAKE)

**`.reveal.hidden_hands[0].value_badge`**

- Old: 6m–8m Kanchan on 7m (3s passes cleanly!)
- New: 6m–8m Kanchan on 7m (3s passes cleanly)

**`.reveal.outcome_text`**

- Old: Player spotted the 0s + 4-copy 2s Penchan Shield and cleanly cut 3s over both 5m nakasuji and 7m suji, dodging Dealer's 7m kanchan completely through Exhaustive Draw!
- New: Player spotted the 0s + 4-copy 2s Penchan Shield and cut 3s over both 5m nakasuji and 7m suji, avoiding Dealer's 7m kanchan through Exhaustive Draw.

**`.reveal.stat_preview.headline`**

- Old: Aka-5 Musuji 3/7 w/ 4× 2/8 Wall: 1.30% (0.00% Penchan & Kanchan!)
- New: Aka 5 Musuji 3/7 with 4× 2/8 Wall: 1.30% (0.00% Penchan & Kanchan)

**`.reveal.stat_preview.sub`**

- Old: Beats ordinary 3/7 suji (6.32%) by nearly 5× and even nakasuji (~3.0%)!
- New: Beats ordinary 3/7 suji (6.32%) by nearly 5× and even nakasuji (~3.0%)

**`.chart.slide_title`**

- Old: Aka-5 Musuji 3/7 Already Beats 3/7 Suji, And a 4-Copy 2/8 Penchan Shield Drops It to ~1.0%–1.3%!
- New: Aka 5 Musuji 3/7 Already Beats 3/7 Suji, And a 4-Copy 2/8 Penchan Shield Drops It to ~1.0%–1.3%

**`.chart.kpis[0].delta`**

- Old: 0.00% penchan & kanchan!
- New: 0.00% penchan & kanchan

**`.chart.kpis[0].sub`**

- Old: Wall-2 n = 2,841 · Unwalled aka-3 vs suji-3: 3.61% vs 6.32%
- New: Wall-2 n = 2,841 · Unwalled musuji 3 vs suji 3: 3.61% vs 6.32%

**`.chart.kpis[1].delta`**

- Old: 0.00% penchan & kanchan!
- New: 0.00% penchan & kanchan

**`.chart.kpis[1].sub`**

- Old: Wall-2 n = 2,300 · Unwalled aka-3 vs suji-3: 3.06% vs 6.42%
- New: Wall-2 n = 2,300 · Unwalled musuji 3 vs suji 3: 3.06% vs 6.42%

**`.chart.kpis[2].delta`**

- Old: 0.00% penchan & kanchan!
- New: 0.00% penchan & kanchan

**`.chart.kpis[2].sub`**

- Old: Wall-2 n = 9,836 · Unwalled aka-3 vs suji-3: 2.96% vs 6.40%
- New: Wall-2 n = 9,836 · Unwalled musuji 3 vs suji 3: 2.96% vs 6.40%

**`.chart.svg.title`**

- Old: Aka-5 Musuji 3/7 (Open vs. 4× 2/8 Penchan Shield) vs. Ordinary 3/7 Suji
- New: Aka 5 Musuji 3/7 (Open vs. 4× 2/8 Penchan Shield) vs. Ordinary 3/7 Suji

**`.chart.svg.legend[0].label`**

- Old: Aka-5 Musuji 3/7 + 4-Vis 2/8 Wall (0% Pen/Kan!)
- New: Aka 5 Musuji 3/7 + 4-Vis 2/8 Wall (0% Pen/Kan)

**`.chart.svg.legend[1].label`**

- Old: Aka-5 Musuji 3/7 (Pre-Riichi Aka-5, Open 2/8)
- New: Aka 5 Musuji 3/7 (Pre-Riichi Aka 5, Open 2/8)

**`.chart.svg.groups[0].subtitle`**

- Old: Even without the wall, pre-Riichi aka-5 musuji 3/7 beats ordinary 3/7 suji by 2.7–3.4 pp!
- New: Even without the wall, pre-Riichi aka 5 musuji 3/7 beats ordinary 3/7 suji by 2.7–3.4 pp.

**`.chart.svg.groups[0].rows[0].label`**

- Old: Houou · Aka-5 3/7 + 4x 2/8 Wall
- New: Houou · Aka 5 3/7 + 4x 2/8 Wall

**`.chart.svg.groups[0].rows[1].label`**

- Old: Houou · Aka-5 3/7 (Open)
- New: Houou · Aka 5 3/7 (Open)

**`.chart.svg.groups[0].rows[3].label`**

- Old: Throne · Aka-5 3/7 + 4x 2/8 Wall
- New: Throne · Aka 5 3/7 + 4x 2/8 Wall

**`.chart.svg.groups[0].rows[4].label`**

- Old: Throne · Aka-5 3/7 (Open)
- New: Throne · Aka 5 3/7 (Open)

**`.chart.svg.groups[0].rows[6].label`**

- Old: Jade · Aka-5 3/7 + 4x 2/8 Wall
- New: Jade · Aka 5 3/7 + 4x 2/8 Wall

**`.chart.svg.groups[0].rows[7].label`**

- Old: Jade · Aka-5 3/7 (Open)
- New: Jade · Aka 5 3/7 (Open)

**`.chart.svg.footnote`**

- Old: Without a 2/8 wall, 12/89 penchan alone accounts for ~65% of aka-5 musuji 3/7 hits (Houou 1.76% of 2.72%). Walling 2/8 wipes out both penchan and kanchan!
- New: Without a 2/8 wall, 12/89 penchan alone accounts for ~65% of aka 5 musuji 3/7 hits (Houou 1.76% of 2.72%). Walling 2/8 removes both penchan and kanchan.

**`.chart.table_rule`**

- Old: After pre-Riichi aka 5 tedashi, musuji 3/7 beats other-suit 3/7 suji outright, and when all four 2s (or 8s) are visible, it becomes ~1.2% elite defense!
- New: After pre-Riichi aka 5 tedashi, musuji 3/7 beats other-suit 3/7 suji outright, and when all four 2s (or 8s) are visible, it falls to ~1.2% deal-in.

**`.cheatsheet.rule`**

- Old: Aka-5 musuji 3/7 beats 3/7 suji, and 4 visible 2/8s drops it to ~1.2%!
- New: Aka 5 musuji 3/7 beats 3/7 suji, and 4 visible 2/8s drops it to ~1.2%.

## WWYD 56 (q04_chiitoitsu_opening)

32 changes

**`.meta.title`**

- Old: Chiitoitsu / Middle-Before-Honor Tell
- New: Chiitoi / Middle-Before-Honor Tell

**`.meta.category`**

- Old: OPENING TELL · CHIITOITSU
- New: OPENING TELL · CHIITOI

**`.meta.difficulty_reason`**

- Old: Chiitoitsu opening inversion: Dealer Row 1 middle-before-honor tell flips shonpai N riskier than full nakasuji 6s.
- New: Chiitoi opening inversion: Dealer Row 1 middle-before-honor tell makes shonpai North riskier than full nakasuji 6s.

**`.question.brief[1]`**

- Old: Runaway Dealer Toimen (East, 1st, 50,100) opened Row 1 with 3s, 5m, 9s, 1s, C, *7p: 3 middle 3–7 tedashi across 3 suits, 0 tedashi honors.
- New: Runaway Dealer Toimen (East, 1st, 50,100) opened Row 1 with 3s, 5m, 9s, 1s, Rd, *7p: 3 middle 3–7 tedashi across 3 suits, 0 tedashi honors.

**`.question.brief[2]`**

- Old: Player holds shonpai guest wind N pair (2 out, 2 live), suji terminal 9p (3 live), suji 8m pair (3 out, 1 live), and full nakasuji 6s (3s & 9s in Dealer's Row 1, 2 out, 2 live).
- New: Player holds shonpai guest wind North pair (2 out, 2 live), suji terminal 9p (3 live), suji 8m pair (3 out, 1 live), and full nakasuji 6s (3s & 9s in Dealer's Row 1, 2 out, 2 live).

**`.question.guided_hint`**

- Old: Count Dealer's Row-1 tedashi: 3s, 5m, *7p; three middle tiles across three suits with zero tedashi honors. What hand type throws middle tiles before honors?
- New: Count Dealer's Row-1 tedashi: 3s, 5m, *7p; three middle tiles across three suits with zero tedashi honors. What hand type discards middle tiles before honors?

**`.question.options[0].title`**

- Old: Discard N
- New: Discard North

**`.reveal.verdict_sub`**

- Old: Middle-heavy Row 1 flips shonpai honors (A: N) to 2×–2.7× deadlier than nakasuji C (6s), which also beats B (9p) and D (8m)
- New: Middle-heavy Row 1 makes shonpai honors (A: North) 2×–2.7× riskier than nakasuji C (6s), which also beats B (9p) and D (8m)

**`.reveal.trap_label`**

- Old: A (Shonpai N pair): deals into Dealer Chiitoitsu! / B (3-live 9p) & D (8m suji 2/8, 1 live): higher risk
- New: A (Shonpai North pair): deals into Dealer Chiitoi / B (3-live 9p) & D (8m suji 2/8, 1 live): higher risk

**`.reveal.spotlights[0].title`**

- Old: Row-1 Middle-Heavy Chiitoitsu Tell
- New: Row-1 Middle-Heavy Chiitoi Tell

**`.reveal.spotlights[0].body`**

- Old: ≥3 distinct 3–7 tedashi across ≥2 suits with ≤1 honor in Row 1 boosts Chiitoitsu probability nearly 5× (20.4% vs. 4.1% in Houou) and honor waits 2.64×.
- New: ≥3 distinct 3–7 tedashi across ≥2 suits with ≤1 honor in Row 1 boosts Chiitoi probability nearly 5× (20.4% vs. 4.1% in Houou) and honor waits 2.64×.

**`.reveal.spotlights[1].title`**

- Old: Shonpai N Is Prime Tanki Bait
- New: Shonpai North Is a Top Tanki Target

**`.reveal.spotlights[1].body`**

- Old: Shonpai honors (0 on table) are textbook Chiitoitsu tanki targets: jumping to 4.49%–5.65% deal-in risk, often for 4,800–12,000 pts.
- New: Shonpai honors (0 on table) are textbook Chiitoi tanki targets: rising to 4.49%–5.65% deal-in risk, often for 4,800–12,000 pts.

**`.reveal.spotlights[2].title`**

- Old: Full Nakasuji 6s (2 Out) Beats A (N), B (9p), and D (8m)
- New: Full Nakasuji 6s (2 Out) Beats A (North), B (9p), and D (8m)

**`.reveal.spotlights[2].body`**

- Old: Both 3s and 9s sit in Dealer's Row 1, eliminating every ryanmen on C (6s, 2.09%–2.68%). Under this Row-1 tell, shonpai A (N) jumps to 4.49%–5.65% (9.39% honor-wait share), D (8m, suji 2/8 via T2 5m, 3 out / 1 live with dora indicator 8m) still leaves wide-open 79m dora-9m kanchan (3.74%–4.39% suji 2/8 under the tell), and 3-live B (9p) risks Chiitoitsu terminal tanki (3.57% terminal share vs 1.91% central)!
- New: Both 3s and 9s sit in Dealer's Row 1, eliminating every ryanmen on C (6s, 2.09%–2.68%). Under this Row-1 tell, shonpai A (North) rises to 4.49%–5.65% (9.39% honor-wait share), D (8m, suji 2/8 via T2 5m, 3 out / 1 live with dora indicator 8m) still leaves wide-open 79m dora-9m kanchan (3.74%–4.39% suji 2/8 under the tell), and 3-live B (9p) risks Chiitoi terminal tanki (3.57% terminal share vs 1.91% central).

**`.reveal.hidden_hands[0].wait_label`**

- Old: CHIITOITSU TANKI
- New: CHIITOI TANKI

**`.reveal.hidden_hands[0].value_badge`**

- Old: Riichi · Chiitoitsu (4,800 Dealer Ron!)
- New: Riichi · Chiitoi (4,800 Dealer Ron)

**`.reveal.outcome_text`**

- Old: Even a 9d Player trusted the guest-wind pair instinct, cut N, and dealt straight into Dealer's 4,800-pt Chiitoitsu Ron (+5,800 to East, dropping Player to 4th!). Nakasuji 6s passed.
- New: Even a 9d Player trusted the guest-wind pair instinct, cut North, and dealt into Dealer's 4,800-pt Chiitoi Ron (+5,800 to East, dropping Player to 4th). Nakasuji 6s passed.

**`.reveal.stat_preview.headline`**

- Old: Houou w/ Opening: 4.49% (Shonpai Honor) vs. 2.58% (Nakasuji)
- New: Houou with Opening: 4.49% (Shonpai Honor) vs. 2.58% (Nakasuji)

**`.chart.slide_title`**

- Old: Middle-Heavy Row 1 Lifts Chiitoitsu ~5× & Makes Shonpai Honors 2×–2.7× Riskier Than Nakasuji
- New: Middle-Heavy Row 1 Lifts Chiitoi ~5× & Makes Shonpai Honors 2×–2.7× Riskier Than Nakasuji

**`.chart.svg.title`**

- Old: With Middle-Heavy Row 1: Shonpai Honor vs. Nakasuji 4/5/6 & Chiitoitsu Prevalence
- New: With Middle-Heavy Row 1: Shonpai Honor vs. Nakasuji 4/5/6 & Chiitoi Prevalence

**`.chart.svg.groups[0].rows[0].label`**

- Old: Houou · Shonpai Honor (N)
- New: Houou · Shonpai Honor (North)

**`.chart.svg.groups[0].rows[2].label`**

- Old: Throne · Shonpai Honor (N)
- New: Throne · Shonpai Honor (North)

**`.chart.svg.groups[0].rows[4].label`**

- Old: Jade · Shonpai Honor (N)
- New: Jade · Shonpai Honor (North)

**`.chart.svg.groups[1].title`**

- Old: Why It Flips: Chiitoitsu Share of All Riichis (%)
- New: Why It Reverses: Chiitoi Share of All Riichis (%)

**`.chart.svg.groups[1].subtitle`**

- Old: 2024–2026 Middle-Before-Honor honor-wait rate also surges 2.64× (16.76% vs 6.34%)
- New: 2024–2026 Middle-Before-Honor honor-wait rate also rises 2.64× (16.76% vs 6.34%)

**`.chart.svg.groups[1].rows[0].label`**

- Old: Houou · WITH Row-1 Tell
- New: Houou · With Row-1 Tell

**`.chart.svg.groups[1].rows[2].label`**

- Old: Throne · WITH Row-1 Tell
- New: Throne · With Row-1 Tell

**`.chart.svg.groups[1].rows[4].label`**

- Old: Jade · WITH Row-1 Tell
- New: Jade · With Row-1 Tell

**`.chart.svg.footnote`**

- Old: All 3 rooms show a 4.7×–4.9× Chiitoitsu surge and 1.7×–2.7× higher risk on shonpai honors than central nakasuji 4/5/6.
- New: All 3 rooms show a 4.7×–4.9× Chiitoi rise and 1.7×–2.7× higher risk on shonpai honors than central nakasuji 4/5/6.

**`.chart.table_rule`**

- Old: Spot ≥3 middle 3–7 tedashi with ≤1 honor in Row 1? Stop dumping shonpai honors: cut full nakasuji 4/5/6 (especially 1+ on table) instead.
- New: Spot ≥3 middle 3–7 tedashi with ≤1 honor in Row 1? Stop discarding shonpai honors: cut full nakasuji 4/5/6 (especially 1+ on table) instead.

**`.chart.caveat`**

- Old: 1-gire or 2-gire honors are much safer against Chiitoitsu tanki; this inversion specifically punishes shonpai (0 on table) honors. Under the tell, Suji 2/8 (like 8m) runs 3.74% Houou / 4.39% Throne / 3.84% Jade, and Chiitoitsu terminal-wait share is 3.57% vs 1.91% central (fiveView).
- New: 1-gire or 2-gire honors are much safer against Chiitoi tanki; this inversion specifically applies to shonpai (0 on table) honors. Under the tell, suji 2/8 (like 8m) runs 3.74% Houou / 4.39% Throne / 3.84% Jade, and Chiitoi terminal-wait share is 3.57% vs 1.91% central (fiveView).

## WWYD 57 (q14_decl_suji_19_immunity)

24 changes

**`.question.brief[1]`**

- Old: Compare 3p (earlier suji from Turn-7 6p, cut BEFORE Riichi) against 1s (Riichi-tile suji from *4s, cut ON the Riichi turn itself!). Both candidates are 2 out (2 live).
- New: Compare 3p (earlier suji from Turn-7 6p, cut before Riichi) against 1s (Riichi-tile suji from *4s, cut on the Riichi turn itself). Both candidates are 2 out (2 live).

**`.question.brief[2]`**

- Old: Conventional wisdom fears Riichi-tile suji as morohikkake traps. Between earlier suji 3p and Riichi-tile suji 1s, which tile is safest? Dora is East (E).
- New: Conventional wisdom fears Riichi-tile suji as morohikkake traps. Between earlier suji 3p and Riichi-tile suji 1s, which tile is safest? Dora is East.

**`.question.guided_focus.tag`**

- Old: RIICHI TILE *4s VS EARLIER 6p!
- New: RIICHI TILE *4s VS EARLIER 6p

**`.question.guided_hint`**

- Old: Why are 3/7 Riichi-tile suji dangerous morohikkake traps (7.4%–8.8%), while 1/9 Riichi-tile suji CANNOT lose to a kanchan?
- New: Why are 3/7 Riichi-tile suji dangerous morohikkake traps (7.4%–8.8%), while 1/9 Riichi-tile suji cannot lose to a kanchan?

**`.reveal.verdict_sub`**

- Old: 1/9 Riichi-tile suji has 0.00% kanchan (1.41%!), crushing earlier 3/7 suji (4.43%) by >3×!
- New: 1/9 Riichi-tile suji has 0.00% kanchan (1.41%), beating earlier 3/7 suji (4.43%) by >3×.

**`.reveal.trap_label`**

- Old: A (3p, earlier 3/7 suji), deals directly into Kamicha's 2p/3p shanpon!
- New: A (3p, earlier 3/7 suji), deals directly into Kamicha's 2p/3p shanpon

**`.reveal.spotlights[0].body`**

- Old: A 46 -> *4 morohikkake trap needs a kanchan outside the Riichi tile, which is IMPOSSIBLE for 1s/9s! 1/9 Riichi-tile suji has 0.00% kanchan (just 1.41% total risk).
- New: A 46 -> *4 morohikkake trap needs a kanchan outside the Riichi tile, which is impossible for 1s/9s. 1/9 Riichi-tile suji has 0.00% kanchan (just 1.41% total risk).

**`.reveal.spotlights[1].body`**

- Old: Even though 6p was cut BEFORE Riichi, suji 3p still faces 12p penchan, 24p kanchan, and 33p shanpon (4.07%–4.43%: roughly 3× riskier than Riichi-tile suji 1s!).
- New: Even though 6p was cut before Riichi, suji 3p still faces 12p penchan, 24p kanchan, and 33p shanpon (4.07%–4.43%: roughly 3× riskier than Riichi-tile suji 1s).

**`.reveal.spotlights[2].body`**

- Old: Never dodge a 1/9 suji just because 4/6 was the Riichi tile. Across 13,000+ hands, B (1/9 Riichi-tile suji 1s) beats A (earlier 3/7 suji 3p) by 2.0 to 3.0 pp in every room (and both 1s & 3p are also genbutsu to Shimocha)!
- New: Never avoid a 1/9 suji just because 4/6 was the Riichi tile. Across 13,000+ hands, B (1/9 Riichi-tile suji 1s) beats A (earlier 3/7 suji 3p) by 2.0 to 3.0 pp in every room (and both 1s & 3p are also genbutsu to Shimocha).

**`.reveal.hidden_hands[0].value_badge`**

- Old: Riichi (1,300+ w/ Ura on 3p; 1s passes!)
- New: Riichi (1,300+ w/ Ura on 3p; 1s passes)

**`.reveal.outcome_text`**

- Old: Player correctly cut Riichi-tile suji 1s first (safe!), then on the very next turn trusted earlier suji 3p and dealt directly into Kamicha's 2p/3p shanpon (1,300; Kamicha collected 2,300 with the Riichi stick).
- New: Player correctly cut Riichi-tile suji 1s first (safe), then on the next turn trusted earlier suji 3p and dealt directly into Kamicha's 2p/3p shanpon (1,300; Kamicha collected 2,300 with the Riichi stick).

**`.reveal.stat_preview.headline`**

- Old: 1/9 Riichi-Tile Suji (1.41%) vs. 3/7 Earlier Suji (4.43%)!
- New: 1/9 Riichi-Tile Suji (1.41%) vs. 3/7 Earlier Suji (4.43%)

**`.reveal.stat_preview.sub`**

- Old: 3/7 Riichi-tile suji spikes to 7.39% (morohikkake) · 1/9 has 0.00% kanchan!
- New: 3/7 Riichi-tile suji rises to 7.39% (morohikkake) · 1/9 has 0.00% kanchan

**`.chart.slide_title`**

- Old: 1/9 Terminals Are Immune to the Riichi-Tile Suji Trap (0.00% Kanchan!)
- New: 1/9 Terminals Are Immune to the Riichi-Tile Suji Trap (0.00% Kanchan)

**`.chart.kpis[0].delta`**

- Old: 0.00% kanchan!
- New: 0.00% kanchan

**`.chart.kpis[0].sub`**

- Old: 1/9 n = 2,270 · 3/7 Riichi-tile suji spikes to 7.39%
- New: 1/9 n = 2,270 · 3/7 Riichi-tile suji rises to 7.39%

**`.chart.kpis[1].delta`**

- Old: 0.00% kanchan!
- New: 0.00% kanchan

**`.chart.kpis[1].sub`**

- Old: 1/9 n = 2,017 · 3/7 Riichi-tile suji spikes to 7.75%
- New: 1/9 n = 2,017 · 3/7 Riichi-tile suji rises to 7.75%

**`.chart.kpis[2].delta`**

- Old: 0.00% kanchan!
- New: 0.00% kanchan

**`.chart.kpis[2].sub`**

- Old: 1/9 n = 8,713 · 3/7 Riichi-tile suji spikes to 8.83%
- New: 1/9 n = 8,713 · 3/7 Riichi-tile suji rises to 8.83%

**`.chart.svg.legend[0].label`**

- Old: 1/9 Riichi-Tile Suji (0% Kanchan: Immune!)
- New: 1/9 Riichi-Tile Suji (0% Kanchan: Immune)

**`.chart.svg.footnote`**

- Old: Why 3/7 spikes to 7.4%–8.8% on Riichi-tile 6/4 while 1/9 stays 1.4%–2.1%: 3/7 loses to 24/68 kanchan (morohikkake), while 1/9 cannot form a kanchan!
- New: Why 3/7 rises to 7.4%–8.8% on Riichi-tile 6/4 while 1/9 stays 1.4%–2.1%: 3/7 loses to 24/68 kanchan (morohikkake), while 1/9 cannot form a kanchan.

**`.chart.table_rule`**

- Old: Fear Riichi-tile suji on 3/7 (7.4%–8.8% trap!) and 2/8, NOT on 1/9: 1/9 Riichi-tile suji (1.4%–2.1%) still crushes earlier 3/7 suji (4.1%–4.4%)!
- New: Fear Riichi-tile suji on 3/7 (7.4%–8.8%) and 2/8, not on 1/9: 1/9 Riichi-tile suji (1.4%–2.1%) still beats earlier 3/7 suji (4.1%–4.4%).

**`.cheatsheet.rule`**

- Old: 1/9 Riichi-tile suji has 0% kanchan (1.41%) and beats earlier 3/7 suji (4.43%)!
- New: 1/9 Riichi-tile suji has 0% kanchan (1.41%) and beats earlier 3/7 suji (4.43%).

## WWYD 58 (q54_late_honor_1live_vs_3live)

29 changes

**`.meta.difficulty_reason`**

- Old: Strong Turn-14 Chiitoitsu tanki inversion: 2-gire Guest Wind N (1 live) crushes shonpai Seat Wind W (3 live).
- New: Strong Turn-14 Chiitoi tanki inversion: 2-gire Guest Wind North (1 live) beats shonpai Seat Wind West (3 live).

**`.question.brief[0]`**

- Old: East 2, Turn 14 (17 left). Sitting 3rd (25,000), Player draws P to complete Chiitoitsu tenpai against two open opponents (Toimen Dealer & Kamicha).
- New: East 2, Turn 14 (17 left). Sitting 3rd (25,000), Player draws Haku to complete Chiitoi tenpai against two open opponents (Toimen Dealer & Kamicha).

**`.question.brief[1]`**

- Old: Choose between two non-dora honor tanki waits: Seat Wind W (shonpai = 3 live outs) vs. Guest Wind N (2-gire in Shimocha & Toimen ponds = only 1 live out left!).
- New: Choose between two non-dora honor tanki waits: Seat Wind West (shonpai = 3 live outs) vs. Guest Wind North (2-gire in Shimocha & Toimen ponds = only 1 live out left).

**`.question.brief[2]`**

- Old: Should you trust 3 live outs on W, or gamble on the single remaining N, and Riichi or stay Dama?
- New: Should you trust 3 live outs on West, or gamble on the single remaining North, and Riichi or stay Dama?

**`.question.guided_focus.tag`**

- Old: TURN 14: 2-GIRE N (1 LIVE) VS SHONPAI W (3 LIVE)
- New: TURN 14: 2-GIRE NORTH (1 LIVE) VS SHONPAI WEST (3 LIVE)

**`.question.guided_hint`**

- Old: It is Turn 14: 2 copies of N are already out (2-gire = 1 live), while W is still shonpai (3 live). Where are shonpai honors hiding by Turn 14?
- New: It is Turn 14: 2 copies of North are already out (2-gire = 1 live), while West is still shonpai (3 live). Where are shonpai honors hiding by Turn 14?

**`.question.options[0].title`**

- Old: Cut N & Riichi on W
- New: Cut North & Riichi on West

**`.question.options[1].title`**

- Old: Cut N & Stay Dama on W
- New: Cut North & Stay Dama on West

**`.question.options[2].title`**

- Old: Cut W & Riichi on N
- New: Cut West & Riichi on North

**`.question.options[3].title`**

- Old: Cut W & Stay Dama on N
- New: Cut West & Stay Dama on North

**`.reveal.verdict_headline`**

- Old: C: Cut W & Riichi on 1-Live N
- New: C: Cut West & Riichi on 1-Live North

**`.reveal.verdict_sub`**

- Old: Turn 12+ 1-live (2-gire) honor beats 3-live (shonpai) Yakuhai by +15.1 pp & 3.6× avg EV!
- New: Turn 12+ 1-live (2-gire) honor beats 3-live (shonpai) Yakuhai by +15.1 pp & 3.6× avg EV.

**`.reveal.trap_label`**

- Old: A/B (Wait on shonpai 3-live W): ALL THREE remaining W are locked in Dealer's triplet!
- New: A/B (Wait on shonpai 3-live West): all three remaining West are locked in Dealer's triplet.

**`.reveal.spotlights[0].title`**

- Old: 2-Gire Guest Wind N Gets Tossed Freely
- New: 2-Gire Guest Wind North Gets Discarded Freely

**`.reveal.spotlights[0].body`**

- Old: With N already in Shimocha’s (T9) and Toimen’s (T5) ponds, 2-gire honors carry a tiny 0.16% baseline deal-in rate: opponents discard the last N on sight even into Riichi!
- New: With North already in Shimocha's (T9) and Toimen's (T5) ponds, 2-gire honors carry a 0.16% baseline deal-in rate: opponents discard the last North on sight even into Riichi.

**`.reveal.spotlights[1].body`**

- Old: By Turn 14, a shonpai honor (W) is heavily concentrated inside opponent pairs/triplets, and defenders fear its 3.22% deal-in rate. Here Dealer literally holds W W W!
- New: By Turn 14, a shonpai honor (West) is heavily concentrated inside opponent pairs/triplets, and defenders fear its 3.22% deal-in rate. Here Dealer holds W W W.

**`.reveal.spotlights[2].body`**

- Old: In T12+, 1-live Guest Wind Riichi wins 36.4% (+2,357 EV) vs. just 21.3% (+648 EV) for 3-live Yakuhai: thus C (Riichi on N) also crushes D (Stay Dama on N), because D caps your payout at 1,600 pts when opponents already toss 2-gire N freely into Riichi while C unlocks 3,200–6,400+ with Ippatsu/Ura.
- New: In T12+, 1-live Guest Wind Riichi wins 36.4% (+2,357 EV) vs. just 21.3% (+648 EV) for 3-live Yakuhai: thus C (Riichi on North) also beats D (Stay Dama on North), because D caps the payout at 1,600 pts when opponents already discard 2-gire North freely into Riichi, while C unlocks 3,200–6,400+ with Ippatsu/Ura.

**`.reveal.hidden_hands[0].role_tag`**

- Old: TOIMEN · EAST DEALER · OPEN ×1 (LOCKED W ×3!)
- New: TOIMEN · EAST DEALER · OPEN ×1 (LOCKED WEST ×3)

**`.reveal.hidden_hands[0].value_badge`**

- Old: Holding W W W: ALL 3 remaining W tiles were dead in Dealer’s hand!
- New: Holding W W W: all 3 remaining West tiles were dead in Dealer's hand

**`.reveal.outcome_text`**

- Old: Player cut shonpai W and declared Riichi on the single live N. Shimocha drew the last N, trusted the 2-gire honor against Riichi, and tossed it straight into Player's 3,200-pt Ron (Riichi, Chiitoitsu, Uradora)!
- New: Player cut shonpai West and declared Riichi on the single live North. Shimocha drew the last North, trusted the 2-gire honor against Riichi, and discarded it into Player's 3,200-pt Ron (Riichi, Chiitoi, Ura-dora).

**`.chart.slide_title`**

- Old: Turn 12+ Extreme Tanki Inversion: Even 1-Live (2-Gire) Honors Crush 3-Live (Shonpai) Honors
- New: Turn 12+ Tanki Inversion: Even 1-Live (2-Gire) Honors Beat 3-Live (Shonpai) Honors

**`.chart.svg.legend[1].label`**

- Old: 1-Live (2 Visible: This Hand!)
- New: 1-Live (2 Visible: This Hand)

**`.chart.svg.groups[0].rows[1].label`**

- Old: 1-Live (2-gire: N here)
- New: 1-Live (2-gire: North here)

**`.chart.svg.groups[0].rows[1].tag`**

- Old: +2,357 EV (3.6×!)
- New: +2,357 EV (3.6×)

**`.chart.svg.groups[1].subtitle`**

- Old: Defenders hoard shonpai dragons & seat winds
- New: Defenders keep shonpai dragons & seat winds

**`.chart.svg.groups[1].rows[2].label`**

- Old: 3-Live (shonpai: W here)
- New: 3-Live (shonpai: West here)

**`.chart.svg.footnote`**

- Old: 2-gire honors feel virtually genbutsu (0.16% baseline deal-in) so opponents toss the final copy into Riichi; shonpai honors stay locked in hands.
- New: 2-gire honors feel virtually genbutsu (0.16% baseline deal-in) so opponents discard the final copy into Riichi; shonpai honors stay locked in hands.

**`.chart.table_rule`**

- Old: From Turn 12 onward, ALWAYS choose a 2-gire (1-live) honor tanki over a shonpai (3-live) honor: 1 live tile that opponents freely discard beats 3 tiles locked in their hands!
- New: From Turn 12 onward, always choose a 2-gire (1-live) honor tanki over a shonpai (3-live) honor: 1 live tile that opponents freely discard beats 3 tiles locked in their hands.

**`.chart.caveat`**

- Old: Only in early game (Turns 1–6) does 3-live Guest Wind still edge 2-live (70.8% vs 69.5%) and crush 1-live (52.0%); never take 1-live on Turn 4.
- New: Only in early game (Turns 1–6) does 3-live Guest Wind still edge 2-live (70.8% vs 69.5%) and clearly beat 1-live (52.0%); never take 1-live on Turn 4.

## WWYD 59 (q06_two_riichi_paradox)

22 changes

**`.meta.category`**

- Old: MULTI-RIICHI · EV FLIP
- New: TWO-RIICHI · EV REVERSAL

**`.question.brief[0]`**

- Old: East 2, 2 Honba, 4 Kyotaku (+4,000 sticks!). Turn 7 (42 left). Player (North, 3rd, 22,800) has ZERO common genbutsu.
- New: East 2, 2 Honba, 4 Kyotaku (+4,000 sticks). Turn 7 (42 left). Player (North, 3rd, 22,800) has zero common genbutsu.

**`.question.brief[1]`**

- Old: Shimocha Dealer (East, 1st, 32,600) declared RIICHI #1 (*3s); Toimen (South, 4th, 13,900) chased with RIICHI #2 (*3s, Ippatsu LIVE).
- New: Shimocha Dealer (East, 1st, 32,600) declared Riichi #1 (*3s); Toimen (South, 4th, 13,900) chased with Riichi #2 (*3s, Ippatsu live).

**`.question.guided_hint`**

- Old: Both 3p and 3m are exact rank-3 single-genbutsu with equal visibility. Compare #1 (Dealer) vs. #2 (Non-Dealer chase with Ippatsu) on both hit rate AND point cost.
- New: Both 3p and 3m are exact rank-3 single-genbutsu with equal visibility. Compare #1 (Dealer) vs. #2 (Non-Dealer chase with Ippatsu) on both hit rate and point cost.

**`.reveal.trap_label`**

- Old: B (3m, musuji vs #1 Dealer) & C (6m, only suji vs #2): BOTH deal into 3m-6m-9m!
- New: B (3m, musuji vs #1 Dealer) & C (6m, only suji vs #2): both deal into 3m-6m-9m

**`.reveal.spotlights[0].body`**

- Old: Despite #2 holding more ryanmen overall (64.1% vs 56.0%), on matched musuji pairs #2 rons LESS often than #1 in every room (7.93% vs 10.31% in Houou, −2.39 pp)!
- New: Despite #2 holding more ryanmen overall (64.1% vs 56.0%), on matched musuji pairs #2 wins by Ron less often than #1 in every room (7.93% vs 10.31% in Houou, −2.39 pp).

**`.reveal.spotlights[1].body`**

- Old: When #1 is Dealer, lower hit rate AND non-dealer payout align: cutting against #2 costs 471 pts EV vs. 746 pts against #1 Dealer, even WITH #2's Ippatsu live!
- New: When #1 is Dealer, lower hit rate and non-dealer payout align: cutting against #2 costs 471 pts EV vs. 746 pts against #1 Dealer, even with #2's Ippatsu live.

**`.reveal.spotlights[2].title`**

- Old: Remember the Dealer #2 Flip Caveat (and Why C Fails)
- New: Remember the Dealer #2 Reversal Caveat (and Why C Fails)

**`.reveal.spotlights[2].body`**

- Old: A (3p) is 100% genbutsu vs #1 Dealer and faces only #2 (471 pts EV), beating B (3m, musuji vs #1 Dealer, 746 pts) AND C (6m, suji only vs #2 but live 3-6-9m musuji vs #1 Dealer!). Caveat: if #2 IS Dealer with Ippatsu, EV flips (+265 pts: 764 vs 499): then cut against #1 instead!
- New: A (3p) is 100% genbutsu vs #1 Dealer and faces only #2 (471 pts EV), beating B (3m, musuji vs #1 Dealer, 746 pts) and C (6m, suji only vs #2 but live 3-6-9m musuji vs #1 Dealer). Caveat: if #2 is Dealer with Ippatsu, EV reverses (+265 pts: 764 vs 499): then cut against #1 instead.

**`.reveal.hidden_hands[0].value_badge`**

- Old: 3m–6m–9m Wait (both 3m & 6m deal in!)
- New: 3m–6m–9m Wait (both 3m & 6m deal in)

**`.reveal.hidden_hands[1].value_badge`**

- Old: 4s / C Wait (3p passes cleanly!)
- New: 4s / Rd Wait (3p passes cleanly)

**`.reveal.outcome_text`**

- Old: Player tsumogiried 3p against #2 despite Ippatsu, dodging Dealer's 3m–6m–9m wait completely! (Dealer later tsumoed 3m for 10,600; Player escaped deal-in.)
- New: Player discarded 3p tsumogiri against #2 despite Ippatsu, avoiding Dealer's 3m–6m–9m wait. (Dealer later won by Tsumo on 3m for 10,600; Player avoided the deal-in.)

**`.reveal.stat_preview.sub`**

- Old: #1 Dealer Cost: 471 vs 746 pts (−275) · Flip when #2 Dealer (+265)
- New: #1 Dealer Cost: 471 vs 746 pts (−275) · Reverses when #2 Dealer (+265)

**`.chart.slide_title`**

- Old: 2nd Riichi Hits Matched Musuji Less Often: Until Dealer + Ippatsu Flips Expected Cost
- New: 2nd Riichi Hits Matched Musuji Less Often: Until Dealer + Ippatsu Reverses Expected Cost

**`.chart.kpis[0].sub`**

- Old: n = 15,192 pairs · #2 Dealer flip: +265 pts
- New: n = 15,192 pairs · #2 Dealer reversal: +265 pts

**`.chart.kpis[1].sub`**

- Old: n = 13,663 pairs · #2 Dealer flip: +157 pts
- New: n = 13,663 pairs · #2 Dealer reversal: +157 pts

**`.chart.kpis[2].sub`**

- Old: n = 59,863 pairs · #2 Dealer flip: +299 pts
- New: n = 59,863 pairs · #2 Dealer reversal: +299 pts

**`.chart.svg.groups[0].title`**

- Old: THIS HAND: 1st Riichi Is Dealer (Push Against #2 Wins Big!)
- New: THIS HAND: 1st Riichi Is Dealer (Push Against #2 Wins)

**`.chart.svg.groups[0].subtitle`**

- Old: Matched hit rate is ALSO lower vs #2 in every room (−2.05 to −3.07 pp)
- New: Matched hit rate is also lower vs #2 in every room (−2.05 to −3.07 pp)

**`.chart.svg.groups[1].title`**

- Old: THE CAVEAT FLIP: 2nd Riichi Is Dealer w/ Ippatsu (Cut vs #1 Wins!)
- New: THE CAVEAT REVERSAL: 2nd Riichi Is Dealer with Ippatsu (Cut vs #1 Wins)

**`.chart.svg.groups[1].subtitle`**

- Old: Dealer 1.5× + Ippatsu overwhelms #2's lower hit rate by +157 to +299 pts
- New: Dealer 1.5× + Ippatsu outweighs #2's lower hit rate by +157 to +299 pts

**`.chart.table_rule`**

- Old: Do not blindly dodge the chasing Riichi: when #1 is Dealer (or neither is Dealer without Ippatsu), cut against #2. When #2 is Dealer with Ippatsu, cut against #1.
- New: Do not blindly avoid the chasing Riichi: when #1 is Dealer (or neither is Dealer without Ippatsu), cut against #2. When #2 is Dealer with Ippatsu, cut against #1.

## WWYD 60 (q37_3known_suji_19_beats_honor)

24 changes

**`.meta.difficulty_reason`**

- Old: Razor-thin 3-out tiebreaker inversion: 3-out suji 1m (0.28%) edges out 3-out honor Hatsu (0.44%) in all three rooms.
- New: Narrow 3-out tiebreaker inversion: 3-out suji 1m (0.28%) edges out 3-out honor Hatsu (0.44%) in all three rooms.

**`.question.brief[1]`**

- Old: Kamicha just cut 4m on Turn 14, making 1m a suji terminal. You hold TWO 3-out (1 live) pairs with the exact same 2-in-hand + 1-on-table split (F and 1m), plus several other defensive exits (3p suji+kabe, 2p kabe, P 1-gire, 5p double-kabe; Dora is W).
- New: Kamicha just cut 4m on Turn 14, making 1m a suji terminal. You hold two 3-out (1 live) pairs with the exact same 2-in-hand + 1-on-table split (Hatsu and 1m), plus several other defensive exits (3p suji+kabe, 2p kabe, Haku 1-gire, 5p double-kabe; Dora is West).

**`.question.guided_hint`**

- Old: Both Hatsu and suji 1m have 3 copies out (only 1 live) and zero ryanmen/kanchan/penchan/shanpon waits. Which tile do Riichi hands prefer to KEEP for a single tanki wait?
- New: Both Hatsu and suji 1m have 3 copies out (only 1 live) and zero ryanmen/kanchan/penchan/shanpon waits. Which tile do Riichi hands prefer to keep for a single tanki wait?

**`.question.options[4].title`**

- Old: Discard Haku (P)
- New: Discard Haku

**`.reveal.verdict_sub`**

- Old: At 3 out (1 live), suji 1/9 terminal C (1m, 0.28%) edges out 3-out honor A (F, 0.44%) and crushes D (2p kabe, 1.45%), E (P 1-gire, 1.51%), B (3p), and F (5p)
- New: At 3 out (1 live), suji 1/9 terminal C (1m, 0.28%) edges out 3-out honor A (Hatsu, 0.44%) and beats D (2p kabe, 1.45%), E (Haku 1-gire, 1.51%), B (3p), and F (5p)

**`.reveal.trap_label`**

- Old: A (Hatsu): deals straight into Kamicha's Chiitoitsu Hatsu tanki!
- New: A (Hatsu): deals into Kamicha's Chiitoi Hatsu tanki

**`.reveal.spotlights[0].title`**

- Old: Turn-14 4m Makes 1m Suji: Zero Ryanmen, Zero Shanpon!
- New: Turn-14 4m Makes 1m Suji: Zero Ryanmen, Zero Shanpon

**`.reveal.spotlights[0].body`**

- Old: With 4m passed and 3 copies of 1m accounted for, 1m cannot lose to 23m ryanmen OR 11m shanpon (nor kanchan/penchan!). Only a rare 1m tanki can ever hit it (0.28% Houou).
- New: With 4m passed and 3 copies of 1m accounted for, 1m cannot lose to 23m ryanmen or 11m shanpon (nor kanchan/penchan). Only a rare 1m tanki can ever hit it (0.28% Houou).

**`.reveal.spotlights[1].body`**

- Old: Both tiles can ONLY lose to a tanki on the lone 4th copy, and players keep honors for Chiitoitsu/tanki waits ~1.5x more often than terminals (0.44% vs 0.28% in Houou)!
- New: Both tiles can only lose to a tanki on the lone 4th copy, and players keep honors for Chiitoi/tanki waits ~1.5x more often than terminals (0.44% vs 0.28% in Houou).

**`.reveal.spotlights[2].body`**

- Old: Cutting C (1m) twice carries you all the way to Exhaustive Draw without touching A (F). Meanwhile, D (2p kabe, 1.45% deal-in in 99k Balanced Games), E (P 1-gire, 1.51% deal-in, 2 live), F (5p double-kabe, 2 live shanpon/tanki), and B (3p suji+4p kabe, still loses to 12p penchan + 33p shanpon) all stay 5x–9x riskier than 3-out suji 1m!
- New: Cutting C (1m) twice carries Player to Exhaustive Draw without touching A (Hatsu). Meanwhile, D (2p kabe, 1.45% deal-in in 99k Balanced Games), E (Haku 1-gire, 1.51% deal-in, 2 live), F (5p double-kabe, 2 live shanpon/tanki), and B (3p suji+4p kabe, still loses to 12p penchan + 33p shanpon) all stay 5x–9x riskier than 3-out suji 1m.

**`.reveal.hidden_hands[0].wait_label`**

- Old: CHIITOITSU TANKI
- New: CHIITOI TANKI

**`.reveal.hidden_hands[0].value_badge`**

- Old: Riichi · Chiitoitsu · 0s (6,400+!)
- New: Riichi · Chiitoi · 0s (6,400+)

**`.reveal.outcome_text`**

- Old: 8d Player read the 3-out suji flip and cut 1m twice on Turns 15–16, completely dodging Kamicha's Chiitoitsu Hatsu tanki to reach Exhaustive Draw (−1,000 noten).
- New: 8d Player read the 3-out suji reversal and cut 1m twice on Turns 15–16, avoiding Kamicha's Chiitoi Hatsu tanki to reach Exhaustive Draw (−1,000 noten).

**`.reveal.stat_preview.headline`**

- Old: Houou 3-Out Flip: Suji 1/9 (0.28%) Beats Honor (0.44%)
- New: Houou 3-Out Reversal: Suji 1/9 (0.28%) Beats Honor (0.44%)

**`.reveal.stat_preview.sub`**

- Old: Consistent in all 3 rooms (n = 327,733 hands) · Only flips at 3 out!
- New: Consistent in all 3 rooms (n = 327,733 hands) · Only reverses at 3 out

**`.chart.slide_title`**

- Old: The 3-Out Flip: Suji 1/9 Terminals Edge Out 3-Out Honors in All 3 Rooms
- New: The 3-Out Reversal: Suji 1/9 Terminals Edge Out 3-Out Honors in All 3 Rooms

**`.chart.svg.legend[2].label`**

- Old: 1-Out / 2-Out Suji 1/9 (Still Loses to Honor!)
- New: 1-Out / 2-Out Suji 1/9 (Still Loses to Honor)

**`.chart.svg.groups[0].title`**

- Old: 3-Out Suji 1/9 vs. 3-Out Honor (THE FLIP)
- New: 3-Out Suji 1/9 vs. 3-Out Honor (The Reversal)

**`.chart.svg.groups[1].subtitle`**

- Old: Shanpon still alive: here 3-out honor wins easily!
- New: Shanpon still alive: here 3-out honor wins.

**`.chart.svg.footnote`**

- Old: Once shanpon is dead at 3 known copies, Chiitoitsu preference for honor tanki flips suji 1/9 ahead of honors in every room.
- New: Once shanpon is dead at 3 known copies, Chiitoi preference for honor tanki moves suji 1/9 ahead of honors in every room.

**`.chart.controls`**

- Old: Head-to-head comparison holding BOTH a 3-out honor and a suji 1/9 terminal, non-dora, non-genbutsu, across Houou, Throne, and Jade.
- New: Head-to-head comparison holding both a 3-out honor and a suji 1/9 terminal, non-dora, non-genbutsu, across Houou, Throne, and Jade.

**`.chart.table_rule`**

- Old: At 1–2 out, 3-out honors beat suji 1/9 easily; once a suji 1/9 reaches 3 out (1 live), suji 1/9 flips ahead of a 3-out honor (0.28% vs 0.44%)!
- New: At 1–2 out, 3-out honors beat suji 1/9 easily; once a suji 1/9 reaches 3 out (1 live), suji 1/9 moves ahead of a 3-out honor (0.28% vs 0.44%).

**`.chart.caveat`**

- Old: Never extend this to 1-out or 2-out suji 1/9 (1.4%–2.7%), which can still lose to shanpon and are 3x–6x riskier than a 3-out honor. In the 99,000 Balanced Games benchmark (mahjong_theories_report.md), 2/8 kabe (2p: 1.45% deal-in, n = 17,876) and 1-gire honors (P: 1.51% deal-in, n = 359,271) are also 5x riskier than 3-out suji 1/9 (0.28%).
- New: Never extend this to 1-out or 2-out suji 1/9 (1.4%–2.7%), which can still lose to shanpon and are 3x–6x riskier than a 3-out honor. In the 99,000 Balanced Games benchmark (mahjong_theories_report.md), 2/8 kabe (2p: 1.45% deal-in, n = 17,876) and 1-gire honors (Haku: 1.51% deal-in, n = 359,271) are also 5x riskier than 3-out suji 1/9 (0.28%).

**`.cheatsheet.rule`**

- Old: At 3 out (1 live): suji 1/9 (0.28%) edges out 3-out honors (0.44%): tanki honor bias!
- New: At 3 out (1 live): suji 1/9 (0.28%) edges out 3-out honors (0.44%): tanki honor bias.

## WWYD 61 (q88_last_wall_forced_suji_push)

27 changes

**`.meta.title`**

- Old: Final Discard: Forced Suji/Kabe Push Prints +1,850 pts!
- New: Final Discard: Forced Suji/Kabe Push Earns +1,850 pts

**`.meta.difficulty_reason`**

- Old: Counter-intuitive endgame EV tradeoff: on the final discard in neutral score, overcoming Houtei fear to push suji 7s prints +1,722 to +1,970 pts over genbutsu fold.
- New: Counter-intuitive endgame EV tradeoff: on the final discard in neutral score, overcoming Houtei fear to push suji 7s earns +1,722 to +1,970 pts over genbutsu fold.

**`.question.brief[0]`**

- Old: East 2, Turn 19: 0 LIVE TILES LEFT (FINAL DISCARD!). Neutral scores (Player 1st 26,000; Shimocha/Kamicha 25,000; Toimen 4th 23,000, RIICHI Turn 14).
- New: East 2, Turn 19: 0 live tiles left (final discard). Neutral scores (Player 1st 26,000; Shimocha/Kamicha 25,000; Toimen 4th 23,000, Riichi Turn 14).

**`.question.brief[2]`**

- Old: Cutting non-dora 7s (full suji to Toimen's three 4s discards!) keeps closed tenpai (6m tanki) for Exhaustive Draw. Push suji 7s or fold genbutsu 8p?
- New: Cutting non-dora 7s (full suji to Toimen's three 4s discards) keeps closed tenpai (6m tanki) for Exhaustive Draw. Push suji 7s or fold genbutsu 8p?

**`.question.options[1].title`**

- Old: Push 6m (4m kabe / 5m 1-chance)
- New: Push 6m (4m kabe / 5m one-chance)

**`.question.options[1].subtitle`**

- Old: Keeps tenpai (4s–7s), 4m kabe + 5m 1-chance (78m ryanmen still live)
- New: Keeps tenpai (4s–7s), 4m kabe + 5m one-chance (78m ryanmen still live)

**`.question.options[2].subtitle`**

- Old: Non-dora suji to 4s · keeps closed tenpai!
- New: Non-dora suji to 4s · keeps closed tenpai

**`.reveal.verdict_sub`**

- Old: Forced suji/kabe pushes (C: 7s) on the final discard print +1,722 to +1,970 pts (+12.6 pp 1st, −12.0 pp 4th), crushing both B (1-chance 6m) and folding A (8p)!
- New: Forced suji/kabe pushes (C: 7s) on the final discard earn +1,722 to +1,970 pts (+12.6 pp 1st, −12.0 pp 4th), beating both B (one-chance 6m) and folding A (8p).

**`.reveal.trap_label`**

- Old: A (Fold 8p): fears Houtei too much, giving away ~+1,850 pts EV on a safe suji tile!
- New: A (Fold 8p): fears Houtei too much, giving up ~+1,850 pts EV on a safe suji tile

**`.reveal.spotlights[1].title`**

- Old: Massive +1,722 to +1,970 pt Same-Hand EV Gain
- New: +1,722 to +1,970 pt Same-Hand EV Gain

**`.reveal.spotlights[1].body`**

- Old: Across 84,000+ final-discard hands where every genbutsu breaks tenpai, pushing full suji C (7s) crushes folding A (8p) by +1,825–1,884 pts in Houou, +1,745–1,970 in Throne, and +1,722–1,944 in Jade, and far beats B (6m), which only has 5m 1-chance (+351 to +746 pts Houou) while leaving 78m ryanmen live!
- New: Across 84,000+ final-discard hands where every genbutsu breaks tenpai, pushing full suji C (7s) beats folding A (8p) by +1,825–1,884 pts in Houou, +1,745–1,970 in Throne, and +1,722–1,944 in Jade, and clearly beats B (6m), which only has 5m one-chance (+351 to +746 pts Houou) while leaving 78m ryanmen live.

**`.reveal.spotlights[2].title`**

- Old: Outpaces Houtei Risk by a Mile
- New: Outweighs Houtei Risk

**`.reveal.spotlights[2].body`**

- Old: Folding genbutsu 8p locks in a guaranteed −1,500/−1,000 noten penalty vs +1,500 tenpai (+3,000 swing), whereas Toimen is waiting 2p–5p!
- New: Folding genbutsu 8p locks in a guaranteed −1,500/−1,000 noten penalty vs +1,500 tenpai (+3,000 swing), whereas Toimen is waiting 2p–5p.

**`.reveal.hidden_hands[0].value_badge`**

- Old: Suji 7s passes cleanly into +1,500 Tenpai Draw!
- New: Suji 7s passes cleanly into +1,500 Tenpai Draw

**`.reveal.outcome_text`**

- Old: Player pushed suji 7s cleanly into Exhaustive Draw (+1,500 Player & Toimen vs −1,500 Kamicha & Shimocha: a +3,000 swing over folding 8p)!
- New: Player pushed suji 7s cleanly into Exhaustive Draw (+1,500 Player & Toimen vs −1,500 Kamicha & Shimocha: a +3,000 swing over folding 8p).

**`.chart.slide_title`**

- Old: Final Discard Forced Push Split: Suji/Kabe Prints +1,850 pts vs. Intact Musuji Negative!
- New: Final Discard Forced Push Split: Suji/Kabe Earns +1,850 pts vs. Intact Musuji Negative

**`.chart.kpis[0].sub`**

- Old: Suji/Kabe n = 15,724 · 1C: +351..+746 · Intact: −735..+5
- New: Suji/Kabe n=15,724 · One-chance +351..+746 · Intact −735..+5

**`.chart.kpis[1].sub`**

- Old: Suji/Kabe n = 13,080 · 1C: +156..+828 · Intact: −864..+61
- New: Suji/Kabe n=13,080 · One-chance +156..+828 · Intact −864..+61

**`.chart.kpis[2].sub`**

- Old: Suji/Kabe n = 55,185 · 1C: +174..+833 · Intact: −929..+24
- New: Suji/Kabe n=55,185 · One-chance +174..+833 · Intact −929..+24

**`.chart.svg.legend[0].label`**

- Old: Forced Suji / Kabe Push (MASSIVE +EV)
- New: Forced Suji / Kabe Push (Strong +EV)

**`.chart.svg.groups[0].rows[0].label`**

- Old: Suji / Kabe (Push 7s!)
- New: Suji / Kabe (Push 7s)

**`.chart.svg.groups[1].rows[0].label`**

- Old: Suji / Kabe (Push 7s!)
- New: Suji / Kabe (Push 7s)

**`.chart.svg.groups[2].rows[0].label`**

- Old: Suji / Kabe (Push 7s!)
- New: Suji / Kabe (Push 7s)

**`.chart.svg.footnote`**

- Old: Exact same-hand comparison including Houtei & all seats' rons: suji/kabe pushes crush folding in neutral score.
- New: Exact same-hand comparison including Houtei & every seat's Ron: suji/kabe pushes beat folding in neutral score.

**`.chart.controls`**

- Old: Final draw (0 live tiles left) facing 1 paid Riichi, no prior kan, every genbutsu breaks tenpai, comparing Push minus Genbutsu Fold on the exact same hands.
- New: Final draw (0 live tiles left) facing 1 paid Riichi, no prior Kan, every genbutsu breaks tenpai, comparing Push minus Genbutsu Fold on the exact same hands.

**`.chart.table_rule`**

- Old: In neutral score on the final discard, ALWAYS push a non-dora suji or 4-out kabe tile to keep tenpai (+1,722 to +1,970 pts EV, +12.6 pp 1st, −11.8 pp 4th).
- New: In neutral score on the final discard, always push a non-dora suji or 4-out kabe tile to keep tenpai (+1,722 to +1,970 pts EV, +12.6 pp 1st, −11.8 pp 4th).

**`.cheatsheet.rule`**

- Old: Final discard in neutral score: forced suji/kabe push prints +1,722 to +1,970 pts EV.
- New: Final discard in neutral score: forced suji/kabe push earns +1,722 to +1,970 pts EV.

## WWYD 62 (q39_passed_genbutsu_after_tedashi)

22 changes

**`.meta.difficulty_reason`**

- Old: True multi-opponent tradeoff: both 1s and 4p are Riichi genbutsu, but stale 1s deals into closed pusher Kamicha while post-tedashi 4p dodges both.
- New: True multi-opponent tradeoff: both 1s and 4p are Riichi genbutsu, but stale 1s deals into closed pusher Kamicha while post-tedashi 4p avoids both.

**`.question.brief[1]`**

- Old: Watch Kamicha (South, CLOSED!): Kamicha has pushed 5 musuji into Dealer's Riichi: ending with Turn-10 7p tedashi, followed by FIVE straight tsumogiri (W, 7m, 9s, S, 2m).
- New: Watch Kamicha (South, closed): Kamicha has pushed 5 musuji into Dealer's Riichi: ending with Turn-10 7p tedashi, followed by five straight tsumogiri (W, 7m, 9s, S, 2m).

**`.question.guided_hint`**

- Old: Check WHEN 4p and 1s passed relative to Kamicha's last tedashi (Turn-10 7p). One passed AFTER Kamicha locked their hand; the other passed BEFORE!
- New: Check when 4p and 1s passed relative to Kamicha's last tedashi (Turn-10 7p). One passed after Kamicha locked their hand; the other passed before.

**`.question.options[0].subtitle`**

- Old: Riichi genbutsu (passed Turn 6, BEFORE Kamicha's T10 7p tedashi)
- New: Riichi genbutsu (passed Turn 6, before Kamicha's T10 7p tedashi)

**`.question.options[1].subtitle`**

- Old: Riichi genbutsu (passed Turn 9, BEFORE Kamicha's T10 7p tedashi)
- New: Riichi genbutsu (passed Turn 9, before Kamicha's T10 7p tedashi)

**`.question.options[2].subtitle`**

- Old: Riichi genbutsu (passed Turn 15, AFTER Kamicha's T10 7p tedashi)
- New: Riichi genbutsu (passed Turn 15, after Kamicha's T10 7p tedashi)

**`.reveal.trap_label`**

- Old: A (Stale 1s): deals straight into Kamicha's 8,000-pt closed Mangan dama!
- New: A (Stale 1s): deals into Kamicha's 8,000-pt closed Mangan Dama

**`.reveal.spotlights[0].body`**

- Old: Pushing musuji into Dealer Riichi then going 5× straight tsumogiri (W, 7m, 9s, S, 2m) screams closed tenpai! Anything passed BEFORE Turn-10 7p is stale and live.
- New: Pushing musuji into Dealer Riichi then going 5× straight tsumogiri (W, 7m, 9s, S, 2m) points to closed tenpai. Anything passed before Turn-10 7p is stale and live.

**`.reveal.spotlights[1].title`**

- Old: Toimen's Turn-15 4p Passed AFTER Kamicha's Last Tedashi
- New: Toimen's Turn-15 4p Passed After Kamicha's Last Tedashi

**`.reveal.spotlights[1].body`**

- Old: Because Kamicha only tsumogiri'd after Toimen's T15 4p, Kamicha CANNOT have switched onto a 4p wait without being furiten (0.043% Houou!).
- New: Because Kamicha only discarded tsumogiri after Toimen's T15 4p, Kamicha cannot have switched onto a 4p wait without being furiten (0.043% Houou).

**`.reveal.spotlights[2].title`**

- Old: Why Stale A (Turn-6 1s) and B (Turn-9 7s) Are Landmines
- New: Why Stale A (Turn-6 1s) and B (Turn-9 7s) Are Dangerous

**`.reveal.spotlights[2].body`**

- Old: A (1s) passed on Turn 6 and B (7s) passed on Turn 9: both BEFORE Kamicha's Turn-10 7p tedashi completed their 23s → 1s/4s Pinfu + 3-dora Mangan dama!
- New: A (1s) passed on Turn 6 and B (7s) passed on Turn 9: both before Kamicha's Turn-10 7p tedashi completed their 23s → 1s/4s Pinfu + 3-dora Mangan Dama.

**`.reveal.hidden_hands[0].value_badge`**

- Old: Pinfu · 0p · 0s · Dora 1 (6s) = 7,700/8,000!
- New: Pinfu · 0p · 0s · Dora 1 (6s) = 7,700/8,000

**`.reveal.outcome_text`**

- Old: 8d Player tracked Kamicha's T10 7p tedashi and cut fresh Riichi-genbutsu 4p (100% safe to BOTH Dealer and Kamicha!). Shimocha drew 2s Tsumo on the very next turn for 1,100.
- New: 8d Player tracked Kamicha's T10 7p tedashi and cut fresh Riichi-genbutsu 4p (100% safe to both Dealer and Kamicha). Shimocha won by Tsumo on 2s the next turn for 1,100.

**`.reveal.stat_preview.sub`**

- Old: 61.5× riskier on stale genbutsu (Throne 136×, Jade 483×!)
- New: 61.5× riskier on stale genbutsu (Throne 136×, Jade 483×)

**`.chart.slide_title`**

- Old: Check Closed Pushers' Last Tedashi: Stale Riichi-Genbutsu Is 61×–483× Deadlier
- New: Check Closed Pushers' Last Tedashi: Stale Riichi-Genbutsu Is 61×–483× Riskier

**`.chart.svg.legend[0].label`**

- Old: Passed BEFORE last tedashi (Stale Trap 1s)
- New: Passed before last tedashi (Stale Trap 1s)

**`.chart.svg.legend[1].label`**

- Old: Passed AFTER last tedashi (Recommended 4p)
- New: Passed after last tedashi (Recommended 4p)

**`.chart.svg.footnote`**

- Old: The rare ~0.005%–0.04% hits after a closed player's last tedashi occur only from temporary furiten / missed-ron edge cases or houtei-only yaku.
- New: The rare ~0.005%–0.04% hits after a closed player's last tedashi occur only from temporary furiten / missed-Ron edge cases or Houtei-only yaku.

**`.chart.controls`**

- Old: Same-hand comparison of two Riichi-genbutsu (neither in the closed opponent's own pond), equal rank/copies/dora, testing ron by the closed non-Riichi opponent.
- New: Same-hand comparison of two Riichi-genbutsu (neither in the closed opponent's own pond), equal rank/copies/dora, testing Ron by the closed non-Riichi opponent.

**`.chart.table_rule`**

- Old: Never grab a random Riichi-genbutsu when a closed opponent is pushing: ALWAYS prefer a genbutsu passed AFTER their last tedashi (0.01%–0.04% vs. 2.3%–3.0%!).
- New: Never pick a random Riichi-genbutsu when a closed opponent is pushing: always prefer a genbutsu passed after their last tedashi (0.01%–0.04% vs. 2.3%–3.0%).

**`.cheatsheet.rule`**

- Old: Vs. a closed pusher, cut Riichi-genbutsu passed AFTER their last tedashi (61×–483× safer).
- New: Vs. a closed pusher, cut Riichi-genbutsu passed after their last tedashi (61×–483× safer).

## WWYD 63 (q93_open_passed_tile_beats_suji)

35 changes

**`.meta.title`**

- Old: Open Pass Memory (25× Safer Than Suji!)
- New: Open Pass Memory (25× Safer Than Suji)

**`.meta.difficulty_reason`**

- Old: Deep open-hand timeline read: central musuji 4p (6p 1-chance) passed during a 5-tsumogiri streak beats outer suji 3p by 25×.
- New: Deep open-hand timeline read: central musuji 4p (6p one-chance) passed during a 5-tsumogiri streak beats outer suji 3p by 25×.

**`.question.brief[0]`**

- Old: East 3, Turn 14 (15 live tiles left). Shimocha (West, 4th, 16,500) has 3 OPEN MELDS (Pon C + Chi 567p + Pon 888p, Dora is 1p!) and has made 5 CONSECUTIVE TSUMOGIRIS since cutting 6p from hand on Turn 10.
- New: East 3, Turn 14 (15 live tiles left). Shimocha (West, 4th, 16,500) has 3 open melds (Pon Rd + Chi 567p + Pon 888p, Dora is 1p) and has discarded tsumogiri 5 times in a row since cutting 6p from hand on Turn 10.

**`.question.brief[1]`**

- Old: Player (South, 3rd, 20,500) is 1-shanten for a 4-han Mangan hand (Round Wind East + 2 Dora 1p + Aka 0s), holds ZERO tiles from Shimocha's pond, and just drew 3p.
- New: Player (South, 3rd, 20,500) is 1-shanten for a 4-han Mangan hand (Round Wind East + 2 Dora 1p + aka 0s), holds zero tiles from Shimocha's pond, and just drew 3p.

**`.question.brief[2]`**

- Old: Keeping 1-shanten comes down to cutting outer suji 3p (suji to Shimocha's Turn-10 6p), central 4p (which Player discarded last turn and Shimocha did NOT ron!), or 3-out Round Wind E (which abandons East yaku and was never passed after Turn 10). Which discard is best?
- New: Keeping 1-shanten comes down to cutting outer suji 3p (suji to Shimocha's Turn-10 6p), central 4p (which Player discarded last turn and Shimocha passed), or 3-out Round Wind East (which gives up East yaku and was never passed after Turn 10). Which discard is best?

**`.question.guided_focus.tag`**

- Old: 5 STRAIGHT TSUMOGIRIS · PASSED 4p LAST TURN!
- New: 5 TSUMOGIRI DISCARDS · PASSED 4p LAST TURN

**`.question.guided_hint`**

- Old: Shimocha already has guaranteed Chun yaku and has not made a single tedashi since Turn 10: compare a tile Shimocha passed after their last tedashi against an unpassed outer suji!
- New: Shimocha already has guaranteed Yakuhai Chun and has not made a single tedashi since Turn 10: compare a tile Shimocha passed after their last tedashi against an unpassed outer suji.

**`.question.options[0].title`**

- Old: Tsumogiri outer suji 3p
- New: Discard outer suji 3p

**`.question.options[1].subtitle`**

- Old: Passed musuji (4p: 2 out, 2 live; 6p 1-chance), keeps 1-shanten
- New: Passed musuji (4p: 2 out, 2 live; 6p one-chance), keeps 1-shanten

**`.question.options[2].title`**

- Old: Cut 3-out honor E
- New: Cut 3-out honor East

**`.reveal.verdict_sub`**

- Old: A tile passed after an open caller's last tedashi (B: 4p) is 18×–27× safer than outer suji (0.065% vs 1.625%), beating both A (3p) and C (E)!
- New: A tile passed after an open caller's last tedashi (B: 4p) is 18×–27× safer than outer suji (0.065% vs 1.625%), beating both A (3p) and C (East).

**`.reveal.trap_label`**

- Old: A (3p): unpassed outer suji 3p deals straight into Shimocha's 12p penchan!
- New: A (3p): unpassed outer suji 3p deals into Shimocha's 12p penchan

**`.reveal.spotlights[0].title`**

- Old: 5 Straight Tsumogiris Since Turn-10 6p Tedashi
- New: 5 Tsumogiri Discards Since Turn-10 6p Tedashi

**`.reveal.spotlights[0].body`**

- Old: Shimocha's last tedashi was 6p on Turn 10, followed by 5 straight tsumogiris (9m, F, 7s, W, 8s). Shimocha's wait has been frozen the entire time!
- New: Shimocha's last tedashi was 6p on Turn 10, followed by 5 tsumogiri discards (9m, Gr, 7s, W, 8s). Shimocha's wait has not changed since.

**`.reveal.spotlights[1].title`**

- Old: Passed 4p Last Turn Is Virtually Genbutsu (0.065%!)
- New: Passed 4p Last Turn Is Virtually Genbutsu (0.065%)

**`.reveal.spotlights[1].body`**

- Old: Because Shimocha already has guaranteed Chun yaku and passed your 4p on Turn 13 without ronning, 4p deals in just 0.065% in Houou: 25× safer than outer suji (1.625%) and 43× safer than kabe (1.155%)!
- New: Because Shimocha already has guaranteed Yakuhai Chun and passed Player's 4p on Turn 13 without calling Ron, 4p deals in just 0.065% in Houou: 25× safer than outer suji (1.625%) and 43× safer than kabe (1.155%).

**`.reveal.spotlights[2].title`**

- Old: Outer Suji 3p Hits 12p Penchan & E Loses East Yaku!
- New: Outer Suji 3p Hits 12p Penchan & East Loses Its Yaku

**`.reveal.spotlights[2].body`**

- Old: Shimocha holds 88m 12p + Pon[CCC] + Chi[567p] + Pon[888p]: waiting purely on 3p penchan (Chun + Dora 1p = 2,000 pts) that bypasses 6p suji, so A (3p) deals in directly! Meanwhile, C (3-out honor E) was discarded by Kamicha on Turn 6 (never passed after Shimocha's Turn-10 tedashi, so still vulnerable to a tanki) and needlessly throws away Player's Round-Wind East Mangan yaku.
- New: Shimocha holds 88m 12p + Pon Rd + Chi 567p + Pon 8p: waiting purely on 3p penchan (Yakuhai Chun + Dora 1p = 2,000 pts) that bypasses 6p suji, so A (3p) deals in directly. Meanwhile, C (3-out honor East) was discarded by Kamicha on Turn 6 (never passed after Shimocha's Turn-10 tedashi, so still vulnerable to a tanki) and needlessly gives up Player's Round-Wind East Mangan yaku.

**`.reveal.hidden_hands[0].value_badge`**

- Old: 3p deals into Chun + Dora 1p (2,000 pts)! Passed 4p is safe!
- New: 3p deals into Chun + Dora 1p (2,000 pts). Passed 4p is safe.

**`.reveal.outcome_text`**

- Old: Player tracked Shimocha's 5-tsumogiri streak and Turn-13 passed 4p, holding back outer suji 3p to discard central musuji 4p again and dodging Shimocha's exact 3p penchan cleanly through Exhaustive Draw!
- New: Player tracked Shimocha's 5-tsumogiri streak and Turn-13 passed 4p, holding back outer suji 3p to discard central musuji 4p again, avoiding Shimocha's exact 3p penchan through Exhaustive Draw.

**`.reveal.stat_preview.headline`**

- Old: Open Passed Tile vs. Outer Suji: 0.065% vs. 1.625% (25× Safer Houou!)
- New: Open Passed Tile vs. Outer Suji: 0.065% vs. 1.625% (25× Safer, Houou)

**`.reveal.stat_preview.sub`**

- Old: Throne 0.074% vs 1.334% (18×) · Jade 0.054% vs 1.480% (27×) · vs Kabe: 0.027% vs 1.155% (43×!)
- New: Throne 0.074% vs 1.334% (18×) · Jade 0.054% vs 1.480% (27×) · vs Kabe: 0.027% vs 1.155% (43×)

**`.chart.slide_title`**

- Old: Open-Hand Pass Memory: Tiles Passed Since Last Tedashi Are 18×–27× Safer Than Suji!
- New: Open-Hand Pass Memory: Tiles Passed Since Last Tedashi Are 18×–27× Safer Than Suji

**`.chart.kpis[0].delta`**

- Old: 25× safer than suji!
- New: 25× safer than suji

**`.chart.kpis[0].sub`**

- Old: n = 35,323 hands · vs Kabe: 0.027% vs 1.155% (43×!)
- New: n = 35,323 hands · vs Kabe: 0.027% vs 1.155% (43×)

**`.chart.kpis[1].delta`**

- Old: 18× safer than suji!
- New: 18× safer than suji

**`.chart.kpis[2].delta`**

- Old: 27× safer than suji!
- New: 27× safer than suji

**`.chart.svg.legend[0].label`**

- Old: Passed Since Last Tedashi (Cut 4p!)
- New: Passed Since Last Tedashi (Cut 4p)

**`.chart.svg.groups[0].rows[0].tag`**

- Old: 25× SAFER!
- New: 25× SAFER

**`.chart.svg.groups[1].rows[0].tag`**

- Old: 18× SAFER!
- New: 18× SAFER

**`.chart.svg.groups[2].rows[0].tag`**

- Old: 27× SAFER!
- New: 27× SAFER

**`.chart.svg.footnote`**

- Old: CRITICAL WARNING: This 25× shield resets 28× the instant the caller makes a tedashi, AND explodes 45× on the final Houtei discard!
- New: Warning: this 25× edge resets 28× once the caller makes a tedashi, and rises 45× on the final Houtei discard.

**`.chart.table_rule`**

- Old: Against an open threat who has only tsumogiri'd since their last tedashi, treat any tile passed by another player since that tedashi as near-genbutsu: 18–27× safer than suji and 7–43× safer than kabe!
- New: Against an open threat who has only discarded tsumogiri since their last tedashi, treat any tile passed by another player since that tedashi as near-genbutsu: 18–27× safer than suji and 7–43× safer than kabe.

**`.chart.caveat`**

- Old: Passed tiles beat unpassed suji, kabe, and unpassed 1-gire honors alike, with two deadly exceptions: (1) ANY new tedashi resets passed-tile risk 25–31× immediately; (2) On the FINAL discard (Houtei), passed tiles explode 40–50× against no-yaku keiten hands!
- New: Passed tiles beat unpassed suji, kabe, and unpassed 1-gire honors alike, with two exceptions: (1) any new tedashi resets passed-tile risk 25–31× immediately; (2) on the final discard (Houtei), passed-tile risk rises 40–50× against no-yaku Keiten hands.

**`.cheatsheet.rule`**

- Old: Open pass memory is 18–27× safer than suji on earlier turns, but resets 28× on tedashi & explodes 45× on Houtei!
- New: Open pass memory is 18–27× safer than suji on earlier turns, but resets 28× on tedashi & rises 45× on Houtei.

## WWYD 64 (q33_one_chance_held_vs_public)

19 changes

**`.question.brief[1]`**

- Old: Compare two mirror outer one-chance tiles (1 out, 3 live each, non-dora): 3m (with three 4m in YOUR OWN hand) vs. 7s (with three 6s on the table from Kamicha and Player).
- New: Compare two mirror outer one-chance tiles (1 out, 3 live each, non-dora): 3m (with three 4m in your own hand) vs. 7s (with three 6s on the table from Kamicha and Player).

**`.question.guided_hint`**

- Old: Toimen never cut 4m or 6s. When other players dump three 6s while Toimen stays silent, compare where the lone 4th 6s is likely hiding vs. the lone 4th 4m when all three 4m are concealed in your own hand.
- New: Toimen never cut 4m or 6s. When other players discard three 6s while Toimen stays silent, compare where the lone 4th 6s is likely hiding vs. the lone 4th 4m when all three 4m are concealed in your own hand.

**`.reveal.trap_label`**

- Old: A (7s, table one-chance), deals directly into Toimen's 56s ryanmen Mangan!
- New: A (7s, table one-chance): deals into Toimen's 56s ryanmen Mangan.

**`.reveal.spotlights[1].body`**

- Old: Kamicha (T5) and Player (T2, T3) dumped all three 6s while Toimen stayed silent on 56s. When other seats reject 3 copies, the lone 4th copy is slightly more likely to sit in Riichi's hand (7.96% in Houou).
- New: Kamicha (T5) and Player (T2, T3) discarded all three 6s while Toimen stayed silent on 56s. When other seats reject 3 copies, the lone 4th copy is slightly more likely to sit in Riichi's hand (7.96% in Houou).

**`.reveal.spotlights[2].body`**

- Old: Neither tile is truly safe (~7.1% vs ~8.0%), and neither has a 4-out dead kabe wall nearby. When forced to break an otherwise even one-chance tie, trust held copies over table copies!
- New: Neither tile is truly safe (~7.1% vs ~8.0%), and neither has a 4-out dead kabe wall nearby. When forced to break an otherwise even one-chance tie, trust held copies over table copies.

**`.reveal.hidden_hands[0].wait_label`**

- Old: RYANMEN WAIT (4th 6s IN HAND!)
- New: RYANMEN WAIT (4th 6s IN HAND)

**`.reveal.hidden_hands[0].value_badge`**

- Old: 5s-6s Ryanmen on 4s-7s (8,000 Mangan; 3m passes!)
- New: 5s-6s Ryanmen on 4s-7s (8,000 Mangan; 3m passes)

**`.reveal.outcome_text`**

- Old: Player avoided 7s (cutting 2s on Turn 12 and 3m safely on Turn 13); Toimen tsumoed 7s on Turn 14 for 8,000 Mangan (Riichi + Tsumo + Pinfu + Iipeikou + Aka 5; 9,600 collected with 2 honba and the Riichi stick).
- New: Player avoided 7s (cutting 2s on Turn 12 and 3m safely on Turn 13); Toimen won by Tsumo on 7s on Turn 14 for 8,000 Mangan (Riichi + Tsumo + Pinfu + Iipeikou + aka 5; 9,600 collected with 2 honba and the Riichi stick).

**`.chart.svg.legend[0].label`**

- Old: Held Copies One-Chance (3m: CUT THIS!)
- New: Held Copies One-Chance (3m: Cut This)

**`.chart.svg.groups[0].rows[0].label`**

- Old: Houou · Held 1C (3m)
- New: Houou · Held One-Chance (3m)

**`.chart.svg.groups[0].rows[1].label`**

- Old: Houou · Table 1C (7s)
- New: Houou · Table One-Chance (7s)

**`.chart.svg.groups[0].rows[2].label`**

- Old: Throne · Held 1C (3m)
- New: Throne · Held One-Chance (3m)

**`.chart.svg.groups[0].rows[3].label`**

- Old: Throne · Table 1C (7s)
- New: Throne · Table One-Chance (7s)

**`.chart.svg.groups[0].rows[4].label`**

- Old: Jade · Held 1C (3m)
- New: Jade · Held One-Chance (3m)

**`.chart.svg.groups[0].rows[5].label`**

- Old: Jade · Table 1C (7s)
- New: Jade · Table One-Chance (7s)

**`.chart.svg.footnote`**

- Old: Modest tiebreaker (-0.70 to -0.84 pp). Flip (outer[4]): if Riichi cut a connector early, table 1C wins (Houou 2.77% vs 6.41%).
- New: Modest tiebreaker (-0.70 to -0.84 pp). Reversal (outer[4]): if Riichi cut a connector early, table one-chance wins (Houou 2.77% vs 6.41%).

**`.chart.controls`**

- Old: 2022-2026 oneSource.outer[3] (effective-sample-weighted across years): first response vs 1 paid Riichi, outer ranks 1-3/7-9, Riichi cut NEITHER ryanmen connector through declaration, matched on rank, copies, turn, dealer, round, calls, place, and dora.
- New: 2022-2026 oneSource.outer[3] (effective-sample-weighted across years): first response vs 1 paid Riichi, outer ranks 1-3/7-9, Riichi cut neither ryanmen connector through declaration, matched on rank, copies, turn, dealer, round, calls, place, and dora.

**`.chart.table_rule`**

- Old: Treat this as a clean tiebreaker when everything else is equal: if Riichi never cut either connector, one-chance built from your own hand (~7.1%) slightly beats 3 copies dumped by other seats (~8.0%).
- New: Treat this as a clean tiebreaker when everything else is equal: if Riichi never cut either connector, one-chance built from your own hand (~7.1%) slightly beats 3 copies discarded by other seats (~8.0%).

**`.chart.caveat`**

- Old: This is only a -0.7 to -0.9 pp tiebreaker, NOT a safe tile (~7.1% is still dangerous)! Always check suji, kabe, dora proximity, and whether Riichi cut the connector early (which flips table 1C down to 2.77%!).
- New: This is only a -0.7 to -0.9 pp tiebreaker, not a safe tile (~7.1% is still dangerous). Always check suji, kabe, dora proximity, and whether Riichi cut the connector early (which lowers table one-chance to 2.77%).

## WWYD 65 (q59_south4_4100_cushion_fold)

29 changes

**`.meta.title`**

- Old: The 4,100-Point Cushion Flip (All-Last)
- New: 4,100-Point Cushion Reversal (All-Last)

**`.meta.difficulty_reason`**

- Old: All-Last placement inversion: a +5,900 lead over 4th beats max noten bappu (4,000), flipping final-discard push from save to +8–10 pp extra 4th risk.
- New: All-Last placement inversion: a +5,900 lead over 4th beats max noten bappu (4,000), reversing final-discard push from save to +8–10 pp extra 4th risk.

**`.question.brief[0]`**

- Old: South 4 (All-Last!), Turn 18: 0 LIVE TILES LEFT (FINAL DISCARD / HAITEI!). Player (West, 3rd, 21,100, open 2p3p4p) leads 4th-place Shimocha (15,200, RIICHI #1) by +5,900 pts!
- New: South 4 (All-Last), Turn 18: 0 live tiles left (final discard / Haitei). Player (West, 3rd, 21,100, open 2p3p4p) leads 4th-place Shimocha (15,200, Riichi #1) by +5,900 pts.

**`.question.brief[1]`**

- Old: Drawing 2m gives two choices: push 2m (keeps 4p–7p tenpai for Exhaustive Draw) or fold Shimocha’s sideways Riichi tile 3m (100% genbutsu, breaks tenpai).
- New: Drawing 2m gives two choices: push 2m (keeps 4p–7p tenpai for Exhaustive Draw) or fold Shimocha's sideways Riichi tile 3m (100% genbutsu, breaks tenpai).

**`.question.guided_hint`**

- Old: What is the MAXIMUM noten bappu swing between you and 4th place if you fold genbutsu 3m? Can an Exhaustive Draw drop a +5,900 lead into 4th?
- New: What is the maximum noten bappu swing between you and 4th place if you fold genbutsu 3m? Can an Exhaustive Draw drop a +5,900 lead into 4th?

**`.question.options[1].subtitle`**

- Old: 100% safe · breaks tenpai, locks 3rd!
- New: 100% safe · breaks tenpai, locks 3rd

**`.reveal.verdict_headline`**

- Old: B: Fold Genbutsu 3m (Lock 3rd at 0% Risk!)
- New: B: Fold Genbutsu 3m (Lock 3rd at 0% Risk)

**`.reveal.verdict_sub`**

- Old: Leading 4th by 4,100+ flips South 3rd-place pressure 180°: pushing RAISES 4th place by +6.2 to +10.5 pp!
- New: Leading 4th by 4,100+ reverses South 3rd-place pressure 180°: pushing raises 4th place by +6.2 to +10.5 pp.

**`.reveal.trap_label`**

- Old: A (Push 2m): DEALS STRAIGHT INTO 4TH’S 2m–5m HOUTEI MANGAN (8,000+), plunging you into 4th!
- New: A (Push 2m): deals into 4th's 2m–5m Houtei Mangan (8,000+), dropping Player to 4th

**`.reveal.spotlights[0].title`**

- Old: Max Draw Swing Is 4,000 → +5,900 Lead = 0% Draw Drop!
- New: Max Draw Swing Is 4,000 → +5,900 Lead = 0% Draw Drop

**`.reveal.spotlights[0].body`**

- Old: Even if 4th is the sole tenpai (+3,000) and Player pays −1,000, the maximum swing is 4,000 pts (20,100 vs 18,200). Folding 3m GUARANTEES 3rd place at literally 0.00% risk!
- New: Even if 4th is the sole tenpai (+3,000) and Player pays −1,000, the maximum swing is 4,000 pts (20,100 vs 18,200). Folding 3m guarantees 3rd place at 0.00% risk.

**`.reveal.spotlights[1].title`**

- Old: Shimocha’s Riichi Tile *3m Is 100% Genbutsu
- New: Shimocha's Riichi Tile *3m Is 100% Genbutsu

**`.reveal.spotlights[1].body`**

- Old: Cutting *3m ends the round safely on Exhaustive Draw. Notice the exact opposite of <3,000 leads (where folding drops to 4th 99.8%): once past 4,100+, dealing into Houtei is the ONLY way to finish 4th!
- New: Cutting *3m ends the round safely on Exhaustive Draw. This is the opposite of <3,000 leads (where folding drops to 4th 99.8%): past 4,100+, dealing in on Houtei is the only way to finish 4th.

**`.reveal.spotlights[2].title`**

- Old: Pushing 2m Walks Into Game-Ending Houtei Mangan
- New: Pushing 2m Deals Into a Game-Ending Houtei Mangan

**`.reveal.spotlights[2].body`**

- Old: Even on safer suji/kabe/one-chance final pushes with a 4,100+ lead, pushing increases 4th-place rate by +7.8–+8.8 pp in Houou (+9.2–+10.5 pp Throne). Here A (2m) is raw musuji, leaves a furiten 4p-7p (draw-only, with 7p in Player's T10 pond), AND directly hits Shimocha’s 2m–5m wait!
- New: Even on safer suji/kabe/one-chance final pushes with a 4,100+ lead, pushing increases 4th-place rate by +7.8–+8.8 pp in Houou (+9.2–+10.5 pp Throne). Here A (2m) is raw musuji, leaves a furiten 4p-7p (draw-only, with 7p in Player's T10 pond), and deals into Shimocha's 2m–5m wait.

**`.reveal.hidden_hands[0].value_badge`**

- Old: Pushing 2m = Riichi + Houtei + Aka 0m + Dora 7m = 8,000+ Mangan → instant 4th!
- New: Pushing 2m = Riichi + Houtei + aka 0m + Dora 7m = 8,000+ Mangan → instant 4th

**`.reveal.hidden_hands[1].value_badge`**

- Old: Draw pays S2:+3,000, S0/S1/S3:−1,000 → Player finishes 3rd (20,100 vs 18,200)!
- New: Draw pays S2:+3,000, S0/S1/S3:−1,000 → Player finishes 3rd (20,100 vs 18,200)

**`.reveal.outcome_text`**

- Old: Player recognized the 4,100+ cushion and folded genbutsu 3m, dodging Shimocha’s 8,000+ Houtei Mangan on 2m! The round ended in Exhaustive Draw (20,100 vs 18,200), locking 3rd place safely (with Dealer East noten, ending the hanchan).
- New: Player recognized the 4,100+ cushion and folded genbutsu 3m, avoiding Shimocha's 8,000+ Houtei Mangan on 2m. The round ended in Exhaustive Draw (20,100 vs 18,200), locking 3rd place (with Dealer East noten, ending the hanchan).

**`.reveal.stat_preview.headline`**

- Old: South 3rd vs 4th Riichi (4,100+ Lead): Pushing RAISES 4th by +7.8–+10.5 pp!
- New: South 3rd vs 4th Riichi (4,100+ Lead): Pushing Raises 4th by +7.8–+10.5 pp

**`.reveal.stat_preview.sub`**

- Old: 180° flip from <3,000 lead (−87.3 pp 4th) · consistent across all 3 rooms
- New: 180° reversal from <3,000 lead (−87.3 pp 4th) · consistent across all 3 rooms

**`.chart.slide_title`**

- Old: The 4,100-Point Cushion Flip: Pushing Against 4th’s Riichi Flips From −87 pp to +8–10 pp 4th!
- New: The 4,100-Point Cushion Reversal: Pushing Against 4th's Riichi Goes From −87 pp to +8–10 pp 4th

**`.chart.svg.groups[0].subtitle`**

- Old: Raw points +1,353..+1,563, yet 4th place jumps +7.76 to +8.77 pp!
- New: Raw points +1,353..+1,563, yet 4th place rises +7.76 to +8.77 pp

**`.chart.svg.groups[0].rows[0].tag`**

- Old: Houtei suicide!
- New: Houtei deal-in

**`.chart.svg.groups[0].rows[1].tag`**

- Old: Guaranteed 3rd!
- New: Guaranteed 3rd

**`.chart.svg.groups[1].subtitle`**

- Old: Raw points +1,020..+1,438, yet 4th place jumps +9.18 to +10.53 pp!
- New: Raw points +1,020..+1,438, yet 4th place rises +9.18 to +10.53 pp

**`.chart.svg.groups[2].subtitle`**

- Old: Raw points +1,361..+1,674, yet 4th place jumps +6.20 to +7.59 pp!
- New: Raw points +1,361..+1,674, yet 4th place rises +6.20 to +7.59 pp

**`.chart.svg.footnote`**

- Old: head-to-head comparison: when your lead over 4th is <3,000, pushing tenpai SAVES 4th by −87 to −89 pp; once your lead is >=4,100, pushing ADDS +6.2 to +10.5 pp of 4ths!
- New: Head-to-head comparison: when your lead over 4th is <3,000, pushing tenpai saves 4th by −87 to −89 pp; once your lead is >=4,100, pushing adds +6.2 to +10.5 pp of 4ths.

**`.chart.table_rule`**

- Old: On All-Last final discard in 3rd vs 4th's Riichi, check the exact gap BEFORE pushing: if you lead 4th by >=4,100, FOLD GENBUTSU for 0% draw-drop risk!
- New: On All-Last final discard in 3rd vs 4th's Riichi, check the exact gap before pushing: if you lead 4th by >=4,100, fold genbutsu for 0% draw-drop risk.

**`.cheatsheet.rule`**

- Old: South 3rd vs 4th Riichi on final discard with 4,100+ lead: ALWAYS fold genbutsu.
- New: South 3rd vs 4th Riichi on final discard with 4,100+ lead: always fold genbutsu.

## WWYD 66 (q50_closed_musuji_456_dama_detector)

34 changes

**`.meta.difficulty_reason`**

- Old: Multi-opponent threat tradeoff: must spot closed Dealer Shimocha’s live 4m tedashi push (23.5% dama alert) and cut 4-out (0 live) P over Riichi-only genbutsu 3m while keeping the 2-Dora C pair over double-genbutsu C.
- New: Multi-opponent threat tradeoff: must spot closed Dealer Shimocha's live 4m tedashi push (23.5% Dama alert) and cut 4-out (0 live) Haku over Riichi-only genbutsu 3m while keeping the 2-Dora Chun pair over double-genbutsu Chun.

**`.question.brief[0]`**

- Old: South 2, 0 Honba (Turn 13, 18 left). Player (North, 2nd, 31,000) holds 1-shanten Chiitoitsu with a pair of Dora C (Chun) against 1st-place Toimen’s Turn-11 Riichi (*3p).
- New: South 2, 0 Honba (Turn 13, 18 left). Player (North, 2nd, 31,000) holds 1-shanten Chiitoi with a pair of Dora Chun against 1st-place Toimen's Turn-11 Riichi (*3p).

**`.question.brief[1]`**

- Old: Watch Shimocha (East Dealer, CLOSED, 3rd at 14,800!): Shimocha just pushed live non-suji 4m tedashi (Turn 13) straight into Toimen’s Riichi (7m was never cut!).
- New: Watch Shimocha (East Dealer, closed, 3rd at 14,800): Shimocha just pushed a live non-suji 4m tedashi (Turn 13) straight into Toimen's Riichi (7m was never cut).

**`.question.brief[2]`**

- Old: You hold three defensive candidates: just-drawn 3m (Toimen genbutsu, keeps Chiitoitsu 1-shanten!), Dora C (double-genbutsu to Toimen & Shimocha), and Haku (P, Shimocha genbutsu with 2 on table + 2 in hand = 4 out / 0 live!). Which tile should you cut?
- New: You hold three defensive candidates: just-drawn 3m (Toimen genbutsu, keeps Chiitoi 1-shanten), Dora Chun (double-genbutsu to Toimen & Shimocha), and Haku (Shimocha genbutsu with 2 on table + 2 in hand = 4 out / 0 live). Which tile should you cut?

**`.question.guided_focus.tag`**

- Old: CLOSED DEALER PUSHED 4m TEDASHI!
- New: CLOSED DEALER PUSHED 4m TEDASHI

**`.question.guided_hint`**

- Old: When a closed opponent pushes a live non-suji 4/5/6 tedashi into Riichi, nearly 1 in 4 times they are already DAMA TENPAI! Check which 0.00% safe exit covers BOTH Toimen AND Dealer Shimocha without throwing away your 2 Dora!
- New: When a closed opponent pushes a live non-suji 4/5/6 tedashi into Riichi, nearly 1 in 4 times they are already Dama tenpai. Check which 0.00% safe exit covers both Toimen and Dealer Shimocha without giving up your 2 Dora.

**`.question.options[0].subtitle`**

- Old: Toimen genbutsu (T6 3m), keeps Chiitoitsu 1-shanten, live vs. Dealer Shimocha!
- New: Toimen genbutsu (T6 3m), keeps Chiitoi 1-shanten, live vs. Dealer Shimocha

**`.question.options[1].title`**

- Old: Discard C (Dora)
- New: Discard Chun (Dora)

**`.question.options[1].subtitle`**

- Old: Double-genbutsu (Toimen T13 & Shimocha T11), yet sacrifices 2 Dora!
- New: Double-genbutsu (Toimen T13 & Shimocha T11), yet sacrifices 2 Dora

**`.question.options[2].title`**

- Old: Discard P (Haku)
- New: Discard Haku

**`.question.options[2].subtitle`**

- Old: 4 out (0 live: 2 in hand + 2 on table), 0.00% safe & keeps 2-Dora C pair
- New: 4 out (0 live: 2 in hand + 2 on table), 0.00% safe & keeps 2-Dora Chun pair

**`.reveal.verdict_headline`**

- Old: C: Discard P (Haku)
- New: C: Discard Haku

**`.reveal.verdict_sub`**

- Old: Closed non-suji 4/5/6 tedashi vs. Riichi = 23.5% dama tenpai (3.6× baseline!): defend vs. Shimocha with 0.00% 4-out C (P) instead of A (3m), while keeping 2 Dora over B (Dora C)!
- New: Closed non-suji 4/5/6 tedashi vs. Riichi = 23.5% Dama tenpai (3.6× baseline): defend vs. Shimocha with 0.00% 4-out C (Haku) instead of A (3m), and keep 2 Dora over B (Dora Chun).

**`.reveal.trap_label`**

- Old: A (3m): deals straight into Dealer Shimocha’s 7,700-pt closed 3m/6m dama! (And B: C needlessly sacrifices 2 Dora.)
- New: A (3m): deals into Dealer Shimocha's 7,700-pt closed 3m/6m Dama. (And B (Chun) needlessly sacrifices 2 Dora.)

**`.reveal.spotlights[0].title`**

- Old: Turn-13 Non-Suji 4m Tedashi = 23.5% Dama Siren
- New: Turn-13 Non-Suji 4m Tedashi = 23.5% Dama Signal

**`.reveal.spotlights[0].body`**

- Old: Closed opponents who cut genbutsu are dama only 1.51%–1.70% of the time (Houou 1.51%, Throne 1.68%, Jade 1.70%), but pushing a live non-suji 4/5/6 tedashi spikes closed dama tenpai to 22.7%–23.5% (nearly 1 in 4!).
- New: Closed opponents who cut genbutsu are Dama only 1.51%–1.70% of the time (Houou 1.51%, Throne 1.68%, Jade 1.70%), but pushing a live non-suji 4/5/6 tedashi raises closed Dama tenpai to 22.7%–23.5% (nearly 1 in 4).

**`.reveal.spotlights[1].title`**

- Old: C (P) Is 4 Out (0 Live) = 0.00% Risk & Keeps 2 Dora Over B (C)!
- New: C (Haku) Is 4 Out (0 Live) = 0.00% Risk & Keeps 2 Dora Over B (Chun)

**`.reveal.spotlights[1].body`**

- Old: Shimocha cut P at T1 and T10 and you hold the other two P: all 4 copies are visible (0 live!), giving C (P) 0.00% risk against Toimen Riichi, Dealer Shimocha, and Kamicha. Unlike B (Dora C), which is equally 0.00% double-genbutsu (Shimocha T11 & Toimen T13) yet dumps 2 Dora, C (P) keeps your C C pair intact!
- New: Shimocha cut Haku at T1 and T10 and Player holds the other two Haku: all 4 copies are visible (0 live), giving C (Haku) 0.00% risk against Toimen's Riichi, Dealer Shimocha, and Kamicha. Unlike B (Dora Chun), which is equally 0.00% double-genbutsu (Shimocha T11 & Toimen T13) yet discards 2 Dora, C (Haku) keeps the Rd Rd pair intact.

**`.reveal.spotlights[2].title`**

- Old: Keeping Chiitoitsu With A (3m) Walks Into 7,700 Dealer Dama
- New: Keeping Chiitoi With A (3m) Walks Into 7,700 Dealer Dama

**`.reveal.spotlights[2].body`**

- Old: Dealer Shimocha holds South triplet + Aka 0m + Aka 0s on a silent 45m → 3m/6m ryanmen for 7,700 pts! Folding 0.00% C (P) dodges it completely while preserving your 2-Dora C pair.
- New: Dealer Shimocha holds a South triplet + aka 0m + aka 0s on a silent 45m → 3m/6m ryanmen for 7,700 pts. Folding 0.00% C (Haku) avoids it while keeping the 2-Dora Chun pair.

**`.reveal.hidden_hands[0].value_badge`**

- Old: South · 0m · 0s = 7,700 Dealer Dama!
- New: South · 0m · 0s = 7,700 Dealer Dama

**`.reveal.outcome_text`**

- Old: In the real game, the 8d Player tsumogiri’d 3m to keep 1-shanten Chiitoitsu + 2 Dora and dealt straight into Dealer Shimocha’s 3m/6m closed dama for 7,700 pts (Shimocha collected 8,700 with the Riichi stick). Folding 4-out (0 live) P was 0.00% risk against the entire table while keeping the 2-Dora C pair!
- New: In the real game, the 8d Player discarded 3m tsumogiri to keep 1-shanten Chiitoi + 2 Dora and dealt into Dealer Shimocha's 3m/6m closed Dama for 7,700 pts (Shimocha collected 8,700 with the Riichi stick). Folding 4-out (0 live) Haku was 0.00% risk against the whole table and kept the 2-Dora Chun pair.

**`.reveal.stat_preview.sub`**

- Old: 3.61× surge (Throne 23.16%, Jade 22.74%) · vs. 1.51% Houou (1.68% Throne, 1.70% Jade) if cutting genbutsu
- New: 3.61× baseline (Throne 23.16%, Jade 22.74%) · vs. 1.51% Houou (1.68% Throne, 1.70% Jade) if cutting genbutsu

**`.chart.slide_title`**

- Old: Dama Detector: Closed Non-Suji 4/5/6 Tedashi Into Riichi = ~1 in 4 Ready!
- New: Dama Detector: Closed Non-Suji 4/5/6 Tedashi Into Riichi = ~1 in 4 Ready

**`.chart.kpis[0].delta`**

- Old: 3.61× baseline dama!
- New: 3.61× baseline Dama

**`.chart.kpis[1].delta`**

- Old: 3.56× baseline dama!
- New: 3.56× baseline Dama

**`.chart.kpis[2].delta`**

- Old: 3.54× baseline dama!
- New: 3.54× baseline Dama

**`.chart.svg.legend[0].label`**

- Old: Pushed Non-Suji 4/5/6 Tedashi (Shimocha 4m!)
- New: Pushed Non-Suji 4/5/6 Tedashi (Shimocha 4m)

**`.chart.svg.groups[0].rows[0].tag`**

- Old: 3.61× DAMA!
- New: 3.61× DAMA

**`.chart.svg.footnote`**

- Old: Once a closed opponent pushes a live non-suji 4/5/6 tedashi into Riichi, defend against them like a second Riichi: prioritize 0.00% exits (4-out / double-genbutsu) without dumping Dora unnecessarily!
- New: Once a closed opponent pushes a live non-suji 4/5/6 tedashi into Riichi, defend against them like a second Riichi: prioritize 0.00% exits (4-out / double-genbutsu) without discarding Dora unnecessarily.

**`.chart.controls`**

- Old: 2024–2026 dataset (n = 300.6M decisions, 1.58M non-suji 4/5/6 tedashi pushes) measuring true closed dama tenpai probability on Turns 8–15 vs. active Riichi.
- New: 2024–2026 dataset (n = 300.6M decisions, 1.58M non-suji 4/5/6 tedashi pushes) measuring true closed Dama tenpai probability on Turns 8–15 vs. active Riichi.

**`.chart.table_rule`**

- Old: When a closed player pushes a live non-suji 4/5/6 tedashi into Riichi (~23.5% dama!), stop tossing careless Riichi-genbutsu: cut a 0.00% exit vs. both threats (4-out or double-genbutsu, keeping Dora if tied) first.
- New: When a closed player pushes a live non-suji 4/5/6 tedashi into Riichi (~23.5% Dama), stop discarding Riichi-only genbutsu: cut a 0.00% exit vs. both threats (4-out or double-genbutsu, keeping Dora if tied) first.

**`.chart.caveat`**

- Old: Only live non-suji 4/5/6 tedashi triggers this 23.5% alert; a closed player cutting genbutsu tedashi is folding (1.51% Houou, 1.68% Throne, 1.70% Jade dama).
- New: Only live non-suji 4/5/6 tedashi triggers this 23.5% alert; a closed player cutting genbutsu tedashi is folding (1.51% Houou, 1.68% Throne, 1.70% Jade Dama).

**`.cheatsheet.rule`**

- Old: Closed non-suji 4/5/6 tedashi vs. Riichi = 23.5% dama; prioritize 0.00% exits vs. both!
- New: Closed non-suji 4/5/6 tedashi vs. Riichi = 23.5% Dama; prioritize 0.00% exits vs. both.

## WWYD 67 (q75_tanyao_half_suji_cost_flip)

25 changes

**`.question.brief[1]`**

- Old: Genbutsu 8s (passed by Shimocha on Turn 9) breaks your open 2p–5p tenpai, while pushing 6s or 9s keeps tenpai. Toimen cut 3s BEFORE Riichi (Turn 5), making 6s half-suji while 9s is a musuji terminal.
- New: Genbutsu 8s (passed by Shimocha on Turn 9) breaks your open 2p–5p tenpai, while pushing 6s or 9s keeps tenpai. Toimen cut 3s before Riichi (Turn 5), making 6s half-suji while 9s is a musuji terminal.

**`.question.options[0].subtitle`**

- Old: Half-suji to earlier 3s (8s 1-chance), 2 out (2 live)
- New: Half-suji to earlier 3s (8s one-chance), 2 out (2 live)

**`.question.options[1].subtitle`**

- Old: Musuji terminal (8s 1-chance), 2 out (2 live)
- New: Musuji terminal (8s one-chance), 2 out (2 live)

**`.reveal.verdict_sub`**

- Old: Half-suji 6s hits slightly less (7.50% vs 7.94%) yet COSTS MORE (+26.5 pts/cut) via Tanyao!
- New: Half-suji 6s hits slightly less (7.50% vs 7.94%) yet costs more (+26.5 pts/cut) via Tanyao.

**`.reveal.trap_label`**

- Old: A (6s): adds Tanyao (+1 han) on 21–24% of shared 78s rons (+524–+596 pts/ron)!
- New: A (6s): adds Tanyao (+1 han) on 21–24% of shared 78s Rons (+524–+596 pts/Ron)

**`.reveal.spotlights[0].title`**

- Old: Earlier 3s Leaves Shared 78s Ryanmen (1-Chance via 8s)
- New: Earlier 3s Leaves Shared 78s Ryanmen (One-Chance via 8s)

**`.reveal.spotlights[0].body`**

- Old: Toimen discarded 3s on Turn 5 before declaring Riichi on Turn 8. Three 8s are out (making 78s 1-chance for BOTH 6s and 9s symmetrically), and on that shared ryanmen, 6s is a simple while 9s is a terminal.
- New: Toimen discarded 3s on Turn 5 before declaring Riichi on Turn 8. Three 8s are out (making 78s one-chance for both 6s and 9s symmetrically), and on that shared ryanmen, 6s is a simple while 9s is a terminal.

**`.reveal.spotlights[1].body`**

- Old: Across 448,000+ hands, 4/6 deals in ~0.4 pp less than 1/9, yet expected cost FLIPS completely (+22 to +30 pts cheaper for 1/9) because 4/6 adds Tanyao in 21–24% of shared rons.
- New: Across 448,000+ hands, 4/6 deals in ~0.4 pp less than 1/9, yet expected cost flips completely (+22 to +30 pts cheaper for 1/9) because 4/6 adds Tanyao in 21–24% of shared Rons.

**`.reveal.spotlights[2].body`**

- Old: Toimen actually holds Tanyao-shaped 455667m 22444p 78s: 9s pays just 1,300 (Riichi 1 han 40 fu), whereas 6s adds Tanyao and DOUBLES the bill to 2,600+!
- New: Toimen actually holds Tanyao-shaped 455667m 22444p 78s: 9s pays just 1,300 (Riichi 1 han 40 fu), whereas 6s adds Tanyao and doubles the cost to 2,600+.

**`.reveal.hidden_hands[0].value_badge`**

- Old: 9s = 1,300 (Riichi only) vs 6s = 2,600+ (Riichi + Tanyao!)
- New: 9s = 1,300 (Riichi only) vs 6s = 2,600+ (Riichi + Tanyao)

**`.reveal.outcome_text`**

- Old: Player cut 9s and dealt into Toimen's 6s–9s ryanmen for ONLY 1,300 pts (Riichi, 1 han 40 fu), saving 1,300+ pts compared to half-suji 6s, which would have gifted Tanyao!
- New: Player cut 9s and dealt into Toimen's 6s–9s ryanmen for only 1,300 pts (Riichi, 1 han 40 fu), saving 1,300+ pts compared to half-suji 6s, which would have added Tanyao.

**`.reveal.stat_preview.sub`**

- Old: Houou +26.5 pts · Throne +29.6 pts · Jade +22.1 pts (Tanyao adds +524–+596/ron)
- New: Houou +26.5 pts · Throne +29.6 pts · Jade +22.1 pts (Tanyao adds +524–+596/Ron)

**`.chart.kpis[0].sub`**

- Old: Hit: 7.94% vs 7.50% (n = 76,579) · Per ron: 4,632 vs 5,253
- New: Hit: 7.94% vs 7.50% (n = 76,579) · Per Ron: 4,632 vs 5,253

**`.chart.kpis[1].sub`**

- Old: Hit: 7.92% vs 7.60% (n = 68,073) · Per ron: 4,701 vs 5,215
- New: Hit: 7.92% vs 7.60% (n = 68,073) · Per Ron: 4,701 vs 5,215

**`.chart.kpis[2].sub`**

- Old: Hit: 7.86% vs 7.44% (n = 303,638) · Per ron: 4,711 vs 5,261
- New: Hit: 7.86% vs 7.44% (n = 303,638) · Per Ron: 4,711 vs 5,261

**`.chart.svg.groups[0].subtitle`**

- Old: n = 76,579 hands · Shared ron: 4,805 vs 5,402 (+597)
- New: n = 76,579 hands · Shared Ron: 4,805 vs 5,402 (+597)

**`.chart.svg.groups[0].rows[1].tag`**

- Old: 7.50% hit · Tanyao!
- New: 7.50% hit · Tanyao

**`.chart.svg.groups[1].subtitle`**

- Old: n = 68,073 hands · Per ron: 4,701 vs 5,215 (+514)
- New: n = 68,073 hands · Per Ron: 4,701 vs 5,215 (+514)

**`.chart.svg.groups[1].rows[1].tag`**

- Old: 7.60% hit · Tanyao!
- New: 7.60% hit · Tanyao

**`.chart.svg.groups[2].subtitle`**

- Old: n = 303,638 hands · Per ron: 4,711 vs 5,261 (+550)
- New: n = 303,638 hands · Per Ron: 4,711 vs 5,261 (+550)

**`.chart.svg.groups[2].rows[1].tag`**

- Old: 7.44% hit · Tanyao!
- New: 7.44% hit · Tanyao

**`.chart.svg.footnote`**

- Old: When Tanyao is removed on shared 23/78 rons, the gap flips back to −28 to −60 pts, proving Tanyao drives the entire reversal.
- New: When Tanyao is removed on shared 23/78 Rons, the gap reverses to −28 to −60 pts, proving Tanyao drives the entire reversal.

**`.chart.controls`**

- Old: Head-to-head 4 vs 1 (or 6 vs 9) in the same suit at equal in-hand & on-table copies, non-dora, vs 1 Riichi where 7 (or 3) passed before Riichi. Scores ALL standard yaku including Chiitoitsu (so Chiitoitsu 1/9 rons are already inside 9s 7.94% & 369.8 pts).
- New: Head-to-head 4 vs 1 (or 6 vs 9) in the same suit at equal in-hand & on-table copies, non-dora, vs 1 Riichi where 7 (or 3) passed before Riichi. Scores all standard yaku including Chiitoi (so Chiitoi 1/9 Rons are already inside 9s 7.94% & 369.8 pts).

**`.chart.table_rule`**

- Old: When holding equal-copy 4 & 1 (or 6 & 9) after an earlier 7 (or 3) discard, prefer musuji terminal 1/9 over half-suji 4/6: denying Tanyao cuts expected cost by 22–30 pts.
- New: When holding equal-copy 4 & 1 (or 6 & 9) after an earlier 7 (or 3) discard, prefer musuji terminal 1/9 over half-suji 4/6: denying Tanyao lowers expected cost by 22–30 pts.

**`.chart.caveat`**

- Old: Chiitoitsu 1/9 tanki rons are ALREADY included in 9s 7.94% and 369.8 pts average cost. Still reverse this against an obvious Row-1 Chiitoitsu pond (3+ middle 3–7 tedashi, ≤1 honor), when 1/9 is dora, or when even a 1,300 ron busts you.
- New: Chiitoi 1/9 tanki Rons are already included in 9s 7.94% and 369.8 pts average cost. Still reverse this against an obvious Row-1 Chiitoi pond (3+ middle 3–7 tedashi, ≤1 honor), when 1/9 is dora, or when even a 1,300 Ron ends the game for you.

## WWYD 68 (q12_4_to_2_three_known_counter)

24 changes

**`.meta.difficulty_reason`**

- Old: Double inversion: 4m -> *2m shanpon trap reverses back to safe when 3 copies of 1m are accounted for (1 live kills shanpon).
- New: Double inversion: 4m -> *2m shanpon trap reverses back to safe when 3 copies of 1m are accounted for (1 live rules out shanpon).

**`.question.brief[0]`**

- Old: South 1, 0 Honba, Turn 8 (38 left). Player (North, 2nd, 27,000) holds ZERO genbutsu against Kamicha (West, 4th, 4,900), who declared Riichi on Turn 5.
- New: South 1, 0 Honba, Turn 8 (38 left). Player (North, 2nd, 27,000) holds zero genbutsu against Kamicha (West, 4th, 4,900), who declared Riichi on Turn 5.

**`.question.brief[2]`**

- Old: Player just drew 1m and holds two manzu suji: 1m (3 out, 1 live: 1 on table in Shimocha's pond + 2 in hand!) vs. 7m (shonpai pair, 2 live). Dora is 9s.
- New: Player just drew 1m and holds two manzu suji: 1m (3 out, 1 live: 1 on table in Shimocha's pond + 2 in hand) vs. 7m (shonpai pair, 2 live). Dora is 9s.

**`.question.guided_focus.tag`**

- Old: 4m → *2m WITH 3 OUT OF 1m (1 LIVE)!
- New: 4m → *2m WITH 3 OUT OF 1m (1 LIVE)

**`.question.guided_hint`**

- Old: Normally 4m → *2m makes 1m a 9.3% landmine: WHY? Because 78.4% of those hits are 11m shanpon. Count how many 1m copies are already accounted for!
- New: Normally 4m → *2m makes 1m a 9.3% risk. Why? Because 78.4% of those hits are 11m shanpon. Count how many 1m copies are already accounted for.

**`.question.options[2].subtitle`**

- Old: 1-chance musuji terminal (8p 3 out), 3 out (1 live)
- New: One-chance musuji terminal (8p 3 out), 3 out (1 live)

**`.reveal.verdict_sub`**

- Old: With 3 copies of 1m accounted for (1 live), 11m shanpon is IMPOSSIBLE: flipping 1m back safer than 7m!
- New: With 3 copies of 1m accounted for (1 live), 11m shanpon is impossible, making 1m safer than 7m again.

**`.reveal.trap_label`**

- Old: A (7m, far suji), deals directly into Kamicha's 7m–8m wait! · C (9p): 1-chance musuji (~4.45%)
- New: A (7m, far suji): deals into Kamicha's 7m–8m wait · C (9p): one-chance musuji (~4.45%)

**`.reveal.spotlights[1].body`**

- Old: Shimocha cut 1m on Turn 1 and Player holds two 1m (3 out, only 1 live). Kamicha can hold at most ONE 1m, mathematically killing 11m shanpon!
- New: Shimocha cut 1m on Turn 1 and Player holds two 1m (3 out, only 1 live). Kamicha can hold at most one 1m, ruling out 11m shanpon.

**`.reveal.spotlights[2].title`**

- Old: B (1m) Flips Back Safer Than A (7m) and C (9p)
- New: B (1m) Becomes Safer Than A (7m) and C (9p)

**`.reveal.spotlights[2].body`**

- Old: With shanpon dead and no kanchan/penchan possible on a suji 1, only a rare 1m tanki (~1.6%–2.1%) survives, making B (1m) safer than BOTH unblocked A (7m, which loses to 68m/89m/77m/7m) AND C (9p, a 1-chance musuji terminal at 4.45% deal-in / 4.47% wait in 99,000 Balanced Games even though 9p keeps 1-shanten)!
- New: With shanpon ruled out and no kanchan/penchan possible on a suji 1, only a rare 1m tanki (~1.6%–2.1%) remains, making B (1m) safer than both unblocked A (7m, which loses to 68m/89m/77m/7m) and C (9p, a one-chance musuji terminal at 4.45% deal-in / 4.47% wait in 99,000 Balanced Games even though 9p keeps 1-shanten).

**`.reveal.hidden_hands[0].value_badge`**

- Old: 7m–9m–9m–9m Wait on 7m & 8m (1m passes!)
- New: 7m–9m–9m–9m Wait on 7m & 8m (1m passes)

**`.reveal.outcome_text`**

- Old: Player immediately tsumogiri'd 1m, dodging Kamicha's 7m–8m wait completely! The round ended in an Exhaustive Draw.
- New: Player immediately discarded 1m tsumogiri, avoiding Kamicha's 7m–8m wait. The round ended in an Exhaustive Draw.

**`.reveal.stat_preview.sub`**

- Old: When 3 copies of 1/9 are accounted for (1 live), shanpon = 0% → cut 1/9!
- New: When 3 copies of 1/9 are accounted for (1 live), shanpon = 0% → cut 1/9

**`.chart.slide_title`**

- Old: 4 → *2 Trap Collapses at 1 Live Copy of 1/9 Because 78% of Hits Are Shanpon
- New: 4 → *2 Trap Fails at 1 Live Copy of 1/9 Because 78% of Hits Are Shanpon

**`.chart.kpis[0].delta`**

- Old: 138 / 176 hits killed!
- New: 138 / 176 hits removed

**`.chart.kpis[1].delta`**

- Old: 119 / 145 hits killed!
- New: 119 / 145 hits removed

**`.chart.kpis[2].delta`**

- Old: 390 / 528 hits killed!
- New: 390 / 528 hits removed

**`.chart.svg.title`**

- Old: Why Counting Copies Flips 4 → *2 Back: Wait-Type Breakdown of Suji 1 Hits After 4 → *2
- New: Why Counting Copies Reverses 4 → *2: Wait-Type Breakdown of Suji 1 Hits After 4 → *2

**`.chart.svg.legend[0].label`**

- Old: 11 Shanpon (KILLED when 3 copies of 1 known!)
- New: 11 Shanpon (Removed when 3 copies of 1 known)

**`.chart.table_rule`**

- Old: Never apply the 4→*2 rule blindly: count on-table + in-hand copies of 1/9 first. At 3 out (1 live), shanpon is dead and 1/9 flips back to safe!
- New: Never apply the 4→*2 rule blindly: count on-table + in-hand copies of 1/9 first. At 3 out (1 live), shanpon is impossible and 1/9 is safe again.

**`.chart.caveat`**

- Old: Only 3 copies accounted for (1 live) kills shanpon. At 2 out (2 live), the opponent can still hold a pair for the 4→*2 shanpon trap. Note 1-chance musuji 1/9 (like C: 9p) still averages 4.45% deal-in (99,000 Balanced Games pooled).
- New: Only 3 copies accounted for (1 live) rules out shanpon. At 2 out (2 live), the opponent can still hold a pair for the 4→*2 shanpon trap. Note one-chance musuji 1/9 (like C: 9p) still averages 4.45% deal-in (99,000 Balanced Games pooled).

**`.cheatsheet.rule`**

- Old: 4→*2 is ~78% shanpon; at 3 out (1 live) of 1/9, shanpon is dead so 1/9 flips back safe!
- New: 4→*2 is ~78% shanpon; at 3 out (1 live) of 1/9, shanpon is impossible so 1/9 is safe again.

**`.cheatsheet.metric`**

- Old: Shanpon 0% (78% of hits killed)
- New: Shanpon 0% (78% of hits removed)

## WWYD 69 (q19_two_riichi_kabe_ryanmen)

23 changes

**`.question.brief[0]`**

- Old: East 3, 0 Honba, Turn 13 (21 left). Player (East Dealer, 1st, 28,700) faces TWO non-dealer Riichis with ZERO common genbutsu: Toimen #1 (*3s, Turn 8) and Shimocha #2 (*1m, Turn 9).
- New: East 3, 0 Honba, Turn 13 (21 left). Player (East Dealer, 1st, 28,700) faces two non-dealer Riichis with zero common genbutsu: Toimen #1 (*3s, Turn 8) and Shimocha #2 (*1m, Turn 9).

**`.question.brief[2]`**

- Old: Before choosing by declaration order, count ALL FOUR copies of 4p across the table! Dora is 7p.
- New: Before choosing by declaration order, count all four copies of 4p across the table. Dora is 7p.

**`.question.guided_focus.tag`**

- Old: ALL 4x 4p OUT (0 RYANMEN VS #1!)
- New: ALL 4x 4p OUT (0 RYANMEN VS #1)

**`.question.guided_hint`**

- Old: Declaration order says #2 hits matched musuji slightly less than #1: EXCEPT here 3p and 7m are NOT equal! Count available ryanmen: 4p is 4-visible (kabe!), while 5m–6m is wide open.
- New: Declaration order says #2 hits matched musuji slightly less than #1, except here 3p and 7m are not equal. Count available ryanmen: 4p is 4-visible (kabe), while 5m–6m is wide open.

**`.question.options[1].subtitle`**

- Old: Suji to BOTH, live to BOTH, shonpai (3 live)
- New: Suji to both, live to both, shonpai (3 live)

**`.reveal.verdict_sub`**

- Old: 0 available ryanmen vs #1 (1.37%) CRUSHES 1 live ryanmen vs #2 (11.37%) by −10.00 pp!
- New: 0 available ryanmen vs #1 (1.37%) beats 1 live ryanmen vs #2 (11.37%) by −10.00 pp.

**`.reveal.trap_label`**

- Old: C (7m, live ryanmen vs #2): deals into 4m–7m Pinfu! / B (1p): live to BOTH Riichis (~3%)
- New: C (7m, live ryanmen vs #2): deals into 4m–7m Pinfu / B (1p): live to both Riichis (~3%)

**`.reveal.spotlights[0].title`**

- Old: 4p Kabe Wall Kills 45p Ryanmen & 24p Kanchan
- New: 4p Kabe Rules Out 45p Ryanmen & 24p Kanchan

**`.reveal.spotlights[0].body`**

- Old: Shimocha cut two 4p, Kamicha cut 4p, and Toimen cut 4p (4 out, 0 live!). 3p has ZERO available ryanmen against #1, dropping its hit rate to 1.37%!
- New: Shimocha cut two 4p, Kamicha cut 4p, and Toimen cut 4p (4 out, 0 live). 3p has zero available ryanmen against #1, lowering its hit rate to 1.37%.

**`.reveal.spotlights[1].body`**

- Old: With 4p walled AND 3p genbutsu to #2, A (3p) can only lose to a rare #1 12p penchan or tanki/shanpon (~1.4%), beating even double-suji B (1p, live to BOTH Riichis for ~3% combined shanpon/tanki risk)!
- New: With 4p walled and 3p genbutsu to #2, A (3p) can only lose to a rare #1 12p penchan or tanki/shanpon (~1.4%), beating even double-suji B (1p, live to both Riichis for ~3% combined shanpon/tanki risk).

**`.reveal.spotlights[2].body`**

- Old: One extra live ryanmen swings hit rate by 8–10 pp, completely dwarfing the 2–3 pp declaration-order effect. Cut kabe-shielded A (3p, 1.37%) over both double-suji B (1p) and live C (7m, 11.37%)!
- New: One extra live ryanmen swings hit rate by 8–10 pp, far outweighing the 2–3 pp declaration-order effect. Cut kabe-shielded A (3p, 1.37%) over both double-suji B (1p) and live C (7m, 11.37%).

**`.reveal.hidden_hands[0].value_badge`**

- Old: 2m / 3m Shanpon (3p passes cleanly!)
- New: 2m / 3m Shanpon (3p passes)

**`.reveal.hidden_hands[1].value_badge`**

- Old: 4m–7m Ryanmen (tsumoed 7m next turn for 5,200!)
- New: 4m–7m Ryanmen (Tsumo on 7m next turn, 5,200)

**`.reveal.outcome_text`**

- Old: Player avoided 7m (cutting double-suji 1p); Shimocha immediately tsumoed 7m on the very next draw for 5,200 (Riichi + Tsumo + Pinfu + 1 Dora; 7,200 with 2 Riichi sticks).
- New: Player avoided 7m (cutting double-suji 1p); Shimocha won by Tsumo on 7m on the very next draw for 5,200 (Riichi + Tsumo + Pinfu + 1 Dora; 7,200 with 2 Riichi sticks).

**`.reveal.stat_preview.sub`**

- Old: −10.00 pp gap: Extra ryanmen crushes declaration order!
- New: −10.00 pp gap: extra ryanmen outweighs declaration order

**`.chart.slide_title`**

- Old: Layer 1 Beats Layer 3: One Extra Available Ryanmen Overrides Declaration Order by 8–10 pp!
- New: Layer 1 Beats Layer 3: One Extra Available Ryanmen Overrides Declaration Order by 8–10 pp

**`.chart.kpis[0].delta`**

- Old: −10.00 pp (8.3× safer!)
- New: −10.00 pp (8.3× safer)

**`.chart.kpis[1].delta`**

- Old: −7.51 pp (8.0× safer!)
- New: −7.51 pp (8.0× safer)

**`.chart.kpis[2].delta`**

- Old: −7.37 pp (5.7× safer!)
- New: −7.37 pp (5.7× safer)

**`.chart.svg.groups[0].title`**

- Old: 0 RYANMEN VS #1 vs. 1 LIVE RYANMEN VS #2 (Kabe Destroys Declaration Order!)
- New: 0 RYANMEN VS #1 vs. 1 LIVE RYANMEN VS #2 (Kabe Outweighs Declaration Order)

**`.chart.table_rule`**

- Old: In Two-Riichi defense, ALWAYS count available ryanmen (kabe/suji) FIRST before using declaration order: 0 ryanmen vs #1 beats 1 live ryanmen vs #2 by 8×!
- New: In Two-Riichi defense, always count available ryanmen (kabe/suji) first before using declaration order: 0 ryanmen vs #1 beats 1 live ryanmen vs #2 by 8×.

**`.chart.caveat`**

- Old: Double-suji 1p is suji to both, but still exposes you to shanpon/tanki from BOTH Riichis (~3% combined), whereas 3p is 100% safe to #2 and only ~1.4% to #1!
- New: Double-suji 1p is suji to both, but still exposes you to shanpon/tanki from both Riichis (~3% combined), whereas 3p is 100% safe to #2 and only ~1.4% to #1.

**`.cheatsheet.rule`**

- Old: Two-Riichi Layer 1: Kabe (0 ryanmen vs #1) crushes 1 live ryanmen vs #2!
- New: Two-Riichi Layer 1: Kabe (0 ryanmen vs #1) beats 1 live ryanmen vs #2.

## WWYD 70 (q89_last_wall_intact_musuji_fold)

23 changes

**`.meta.title`**

- Old: Final Discard: Fold Raw Intact-Ryanmen Central Musuji!
- New: Final Discard: Fold Raw Intact-Ryanmen Central Musuji

**`.meta.difficulty_reason`**

- Old: Sharp final-discard EV cliff: unlike suji/kabe keiten pushes (+1,850), intact-ryanmen central 4p flips EV-negative with Houtei.
- New: Sharp final-discard EV cliff: unlike suji/kabe Keiten pushes (+1,850), intact-ryanmen central 4p turns EV-negative with Houtei.

**`.question.brief[0]`**

- Old: East 3, Turn 19: 0 LIVE TILES LEFT (FINAL DISCARD!). Neutral East scores (Kamicha 39,400; Player 2nd 27,000; Toimen 3rd 19,800 RIICHI Turn 9; Dealer 12,800).
- New: East 3, Turn 19: 0 live tiles left (final discard). Neutral East scores (Kamicha 39,400; Player 2nd 27,000; Toimen 3rd 19,800 Riichi Turn 9; Dealer 12,800).

**`.question.brief[1]`**

- Old: Player has 3 open melds and just drew 8s, reaching tenpai (waiting 7s kanchan) ONLY by pushing raw central musuji 4p: neither 1p nor 7p is genbutsu, and 2p/3p/5p/6p all have 2+ live copies!
- New: Player has 3 open melds and just drew 8s, reaching tenpai (waiting 7s kanchan) only by pushing raw central musuji 4p: neither 1p nor 7p is genbutsu, and 2p/3p/5p/6p all have 2+ live copies.

**`.question.guided_hint`**

- Old: Do NOT lump raw intact-ryanmen central 4/5/6 musuji together with suji/kabe on the final discard: check where Houtei flips EV negative!
- New: Do not lump raw intact-ryanmen central 4/5/6 musuji together with suji/kabe on the final discard: check where Houtei turns EV negative.

**`.reveal.verdict_sub`**

- Old: Pushing intact-ryanmen central musuji on the final discard is EV-negative (−735 to +5 pts Houou)!
- New: Pushing intact-ryanmen central musuji on the final discard is EV-negative (−735 to +5 pts Houou).

**`.reveal.trap_label`**

- Old: B (4p): faces BOTH intact 23p & 56p ryanmen plus +1 han Houtei, dealing straight into 1p–4p!
- New: B (4p): faces both intact 23p & 56p ryanmen plus +1 han Houtei, dealing into 1p–4p.

**`.reveal.spotlights[0].body`**

- Old: Neither 1p nor 7p is genbutsu to Toimen, and 2p/3p/5p/6p all have ≥2 live copies. With +1 han Houtei, pushing intact-ryanmen musuji averages −735 to +5 pts in Houou (−833 to −50 in 2026!), −864 to +61 in Throne, and −929 to +24 in Jade!
- New: Neither 1p nor 7p is genbutsu to Toimen, and 2p/3p/5p/6p all have ≥2 live copies. With +1 han Houtei, pushing intact-ryanmen musuji averages −735 to +5 pts in Houou (−833 to −50 in 2026), −864 to +61 in Throne, and −929 to +24 in Jade.

**`.reveal.spotlights[1].body`**

- Old: With no desperate South placement emergency, folding Toimen's Riichi tile 6s dodges a massive Houtei bomb at the cost of just −1,500 noten.
- New: With no South placement emergency, folding Toimen's Riichi tile 6s avoids a Houtei deal-in at the cost of just −1,500 noten.

**`.reveal.spotlights[2].title`**

- Old: 4p Deals Straight Into Toimen's 1p–4p Wait!
- New: 4p Deals Into Toimen's 1p–4p Wait

**`.reveal.spotlights[2].body`**

- Old: Toimen holds 12233789p 567s PP: waiting 1p–4p! Pushing 4p pays Riichi + Houtei (and potential Ura) straight to Toimen.
- New: Toimen holds 12233789p 567s WhWh: waiting 1p–4p. Pushing 4p pays Riichi + Houtei (and potential Ura) to Toimen.

**`.reveal.hidden_hands[0].value_badge`**

- Old: 4p deals directly into Riichi Houtei! 6s folds safely!
- New: 4p deals into Riichi Houtei; 6s folds safely

**`.reveal.outcome_text`**

- Old: Player calmly FOLDED genbutsu 6s (Toimen's Riichi tile), dodging Toimen's 1p–4p Houtei Ron and holding 2nd place cleanly into East 4!
- New: Player folded genbutsu 6s (Toimen's Riichi tile), avoiding Toimen's 1p–4p Houtei Ron and holding 2nd place into East 4.

**`.reveal.stat_preview.sub`**

- Old: Throne −864 to +61 pts · Jade −929 to +24 pts (vs +1,850 pts for Suji/Kabe!)
- New: Throne −864 to +61 pts · Jade −929 to +24 pts (vs +1,850 pts for Suji/Kabe)

**`.chart.slide_title`**

- Old: Final Discard Cliff: Intact-Ryanmen Central Musuji Flips EV-Negative in All 3 Rooms
- New: Final Discard Cliff: Intact-Ryanmen Central Musuji Turns EV-Negative in All 3 Rooms

**`.chart.kpis[0].delta`**

- Old: 2026: −833 to −50!
- New: 2026: −833 to −50

**`.chart.svg.legend[1].label`**

- Old: Intact-Ryanmen Musuji Lower Bound (Negative EV!)
- New: Intact-Ryanmen Musuji Lower Bound (Negative EV)

**`.chart.svg.groups[0].rows[1].tag`**

- Old: FOLD GENBUTSU!
- New: FOLD GENBUTSU

**`.chart.svg.groups[1].rows[1].tag`**

- Old: FOLD GENBUTSU!
- New: FOLD GENBUTSU

**`.chart.svg.groups[2].rows[1].tag`**

- Old: FOLD GENBUTSU!
- New: FOLD GENBUTSU

**`.chart.controls`**

- Old: Final draw (0 left) facing 1 Riichi, no prior kan, every genbutsu breaks tenpai, neutral score; intact-ryanmen musuji has neither side suji and ≥2 live copies of neighboring tiles.
- New: Final draw (0 left) facing 1 Riichi, no prior Kan, every genbutsu breaks tenpai, neutral score; intact-ryanmen musuji has neither side suji and ≥2 live copies of neighboring tiles.

**`.chart.table_rule`**

- Old: Do NOT blindly push raw intact-ryanmen central musuji (4/5/6) on the final discard in neutral score: fold genbutsu instead (−735 to +5 pts vs +1,850 on suji/kabe).
- New: Do not blindly push raw intact-ryanmen central musuji (4/5/6) on the final discard in neutral score: fold genbutsu instead (−735 to +5 pts vs +1,850 on suji/kabe).

**`.cheatsheet.rule`**

- Old: Final discard in neutral score: FOLD raw intact-ryanmen central musuji (4/5/6): EV is negative/zero.
- New: Final discard in neutral score: fold raw intact-ryanmen central musuji (4/5/6): EV is negative/zero.

## WWYD 71 (q36_honor_3_known_1plus2_split)

16 changes

**`.meta.title`**

- Old: 3-Out Honor Split: 1+2 Crushes 2+1
- New: 3-Out Honor Split: 1+2 Beats 2+1

**`.question.brief[0]`**

- Old: South 1, 0 Honba (Turn 10, 32 left). Player (East Dealer, 3rd, 24,800) holds zero genbutsu and zero suji against Kamicha's Turn-10 Riichi (*9p, Ippatsu live; Dora is F).
- New: South 1, 0 Honba (Turn 10, 32 left). Player (East Dealer, 3rd, 24,800) holds zero genbutsu and zero suji against Kamicha's Turn-10 Riichi (*9p, Ippatsu live; Dora is Hatsu).

**`.question.brief[1]`**

- Old: You hold TWO honors that each have 3 copies out (only 1 live): Chun (1 in hand + 2 on table, 2-gire) and North (2 in hand + 1 on table, 1-gire).
- New: You hold two honors that each have 3 copies out (only 1 live): Chun (1 in hand + 2 on table, 2-gire) and North (2 in hand + 1 on table, 1-gire).

**`.question.guided_hint`**

- Old: Both Chun and North have 3 out (1 live), so only a tanki wait can hit them: ask why 2 on table (2-gire, 1+2) signals lower tanki risk than 1 on table (1-gire, 2+1)!
- New: Both Chun and North have 3 out (1 live), so only a tanki wait can hit them: ask why 2 on table (2-gire, 1+2) signals lower tanki risk than 1 on table (1-gire, 2+1).

**`.question.options[1].title`**

- Old: Discard North (N)
- New: Discard North

**`.reveal.verdict_sub`**

- Old: 1 in hand + 2 on table (0.13%) is 3.7x safer than 2 in hand + 1 on table (0.48%)!
- New: 1 in hand + 2 on table (0.13%) is 3.7x safer than 2 in hand + 1 on table (0.48%).

**`.reveal.trap_label`**

- Old: B (North): 1-gire honors look just as safe on paper, yet get held for tanki waits 3.7x more often!
- New: B (North): 1-gire honors look just as safe on paper, yet get held for tanki waits 3.7x more often

**`.reveal.spotlights[0].body`**

- Old: Because two other players already discarded Chun, any Riichi player hoping to trap with a 1-gire honor tanki sees Chun is already dead-looking, dropping 1+2 risk to 0.11%–0.16%!
- New: Because two other players already discarded Chun, a Riichi player looking for a 1-gire honor tanki sees Chun as nearly dead, lowering 1+2 risk to 0.11%–0.16%.

**`.reveal.spotlights[1].title`**

- Old: 1-Gire North: Only One on Table = Prime Tanki Bait
- New: 1-Gire North: Only One on Table = Likely Tanki Wait

**`.reveal.spotlights[1].body`**

- Old: To Kamicha's eyes, North looks like a prime 1-gire honor tanki (Kamicha cannot see the TWO Norths in Player's hand!), spiking 2+1 risk 3×–4× higher (0.44%–0.48%)!
- New: To Kamicha, North looks like a good 1-gire honor tanki (Kamicha cannot see the two North tiles in Player's hand), raising 2+1 risk 3×–4× (0.44%–0.48%).

**`.reveal.hidden_hands[0].value_badge`**

- Old: Riichi · Iipeikou · 0p · Ura = 8,000 Mangan!
- New: Riichi · Iipeikou · 0p · Ura = 8,000 Mangan

**`.reveal.outcome_text`**

- Old: Player correctly cut 1+2 Chun first (SAFE!), then on the very next turn broke the 2+1 North pair and dealt 8,000 Mangan directly into Kamicha's North tanki!
- New: Player cut 1+2 Chun first, then on the next turn broke the 2+1 North pair and dealt an 8,000 Mangan into Kamicha's North tanki.

**`.reveal.stat_preview.sub`**

- Old: 3.7x riskier on 2+1 (n = 56,532 hands) · 3 in hand ankou = 0.43%
- New: 3.7x riskier on 2+1 (n = 56,532 hands) · 3 in hand (ankou) = 0.43%

**`.chart.slide_title`**

- Old: When 3 Copies Are Out, Cut 1-in-Hand + 2-on-Table Over 2-in-Hand + 1-on-Table (3x–4x Safer!)
- New: When 3 Copies Are Out, Cut 1-in-Hand + 2-on-Table Over 2-in-Hand + 1-on-Table (3x–4x Safer)

**`.chart.svg.footnote`**

- Old: The exact same split is even sharper on 3-out suji 1/9 terminals: Houou 0.09% (1+2) vs. 0.75% (2+1) = 8.3x safer!
- New: The exact same split is even sharper on 3-out suji 1/9 terminals: Houou 0.09% (1+2) vs. 0.75% (2+1) = 8.3x safer.

**`.chart.caveat`**

- Old: Both remain ultra-safe (<0.5%) compared to almost any suited tile: use this tiebreaker when choosing which 3-out honor to cut first.
- New: Both remain very safe (<0.5%) compared to almost any suited tile: use this tiebreaker when choosing which 3-out honor to cut first.

## WWYD 72 (q94_open_passed_houtei_trap)

40 changes

**`.meta.title`**

- Old: The 45× Houtei Trap on Open-Caller Passed Tiles!
- New: The 45× Houtei Trap on Open-Caller Passed Tiles

**`.meta.difficulty_reason`**

- Old: Rare endgame rule trap: tiles passed earlier by an open caller stay near-genbutsu all round, then spike 40x–50x on the final discard via Houtei-only yaku.
- New: Rare endgame rule trap: tiles passed earlier by an open caller stay near-genbutsu all round, then rise 40x–50x on the final discard via Houtei-only yaku.

**`.question.brief[0]`**

- Old: South 2, Turn 18: 0 LIVE TILES LEFT (FINAL DISCARD / HOUTEI!). Player (North, 1st, 38,000) is noten and folding with no active Riichi on the table.
- New: South 2, Turn 18: 0 live tiles left (final discard / Houtei). Player (North, 1st, 38,000) is noten and folding with no active Riichi on the table.

**`.question.brief[1]`**

- Old: Kamicha (West, 3rd, 18,600) opened with Pon 055s on Turn 3, made their last tedashi (9s) on Turn 4, and then made 14 STRAIGHT TSUMOGIRIS in a row!
- New: Kamicha (West, 3rd, 18,600) opened with Pon 055s on Turn 3, made their last tedashi (9s) on Turn 4, and then discarded tsumogiri 14 times in a row.

**`.question.brief[2]`**

- Old: Right after Kamicha's Turn 4 9s, Player discarded 6s, and Kamicha passed it! Now on the final discard against 3 open opponents, Player holds passed 6s, Kamicha-pond genbutsu 1p (4 visible / 0 live), kabe+1-chance 4p, and 3-out Dora E (Shimocha genbutsu). Which tile is truly 0.00% safe?
- New: Right after Kamicha's Turn 4 9s, Player discarded 6s, and Kamicha passed it. Now on the final discard against 3 open opponents, Player holds passed 6s, Kamicha-pond genbutsu 1p (4 visible / 0 live), kabe+one-chance 4p, and 3-out Dora East (Shimocha genbutsu). Which tile is truly 0.00% safe?

**`.question.guided_focus.tag`**

- Old: 0 LEFT (HOUTEI!) · 14 TSUMOGIRIS · NO OBVIOUS YAKU
- New: 0 LEFT (HOUTEI) · 14× TSUMOGIRI · NO OBVIOUS YAKU

**`.question.guided_hint`**

- Old: On ordinary turns, a tile passed 14 tsumogiris ago is 99.99% safe: what brand-new yaku suddenly turns ON for a no-yaku open keiten hand on the FINAL discard?
- New: On ordinary turns, a tile passed 14 discards ago is 99.99% safe: what new yaku turns on for a no-yaku open Keiten hand on the final discard?

**`.question.options[0].subtitle`**

- Old: Passed by Kamicha 14 tsumogiris ago (Turn 4!)
- New: Passed by Kamicha 14 discards ago (Turn 4)

**`.question.options[1].subtitle`**

- Old: In Kamicha's OWN pond (Turn 7) + 4 visible / 0 live: 0.00% Houtei risk!
- New: In Kamicha's own pond (Turn 7) + 4 visible / 0 live: 0.00% Houtei risk

**`.question.options[2].title`**

- Old: Cut kabe + 1-chance 4p
- New: Cut kabe + one-chance 4p

**`.question.options[2].subtitle`**

- Old: 3p kabe + 6p 1-chance (2 live) · unpassed Houtei risk vs all 3
- New: 3p kabe + 6p one-chance (2 live) · unpassed Houtei risk vs all 3

**`.question.options[3].title`**

- Old: Cut 3-out Dora E
- New: Cut 3-out Dora East

**`.reveal.verdict_headline`**

- Old: B: Cut True Genbutsu 1p (NOT Passed 6s!)
- New: B: Cut True Genbutsu 1p (Not Passed 6s)

**`.reveal.verdict_sub`**

- Old: On the final discard (Houtei), deal-in on open-caller passed tiles (A: 6s) EXPLODES 40×–50× (95% Houtei-only yaku), while B (1p) guarantees 0.00% safety over C (4p) and D (E)!
- New: On the final discard (Houtei), deal-in on open-caller passed tiles (A: 6s) rises 40×–50× (95% Houtei-only yaku), while B (1p) carries 0.00% risk, ahead of C (4p) and D (East).

**`.reveal.trap_label`**

- Old: A (6s): Kamicha held NO yaku on 6s all round until Houtei turned ON on the final tile!
- New: A (6s): Kamicha had no yaku on 6s all round until Houtei applied on the final tile.

**`.reveal.spotlights[0].title`**

- Old: Pon 055s With No Guaranteed Yaku = Keiten Danger!
- New: Pon 055s, No Guaranteed Yaku: Keiten Risk

**`.reveal.spotlights[0].body`**

- Old: Kamicha held 456p 234s 66s FF + Pon[055s]: waiting 6s/F shanpon where F had Hatsu yaku, but 6s had ZERO ordinary yaku (katagari)!
- New: Kamicha held 456p 234s 66s Gr Gr + Pon 055s: waiting 6s/Gr shanpon where Hatsu had Yakuhai, but 6s had no ordinary yaku (katagari).

**`.reveal.spotlights[1].title`**

- Old: Why Kamicha Passed 6s on Turn 4: Until Houtei!
- New: Why Kamicha Passed 6s on Turn 4: Until Houtei

**`.reveal.spotlights[1].body`**

- Old: Kamicha couldn't ron Player's Turn 4 6s due to no yaku (and isn't furiten on 6s because it wasn't in Kamicha's own pond!). On draw 70, Houtei Raoyui grants a brand-new yaku, spiking passed-tile deal-ins 49.6× in Houou (0.010% → 0.496%, 95.5% Houtei-only)!
- New: Kamicha couldn't Ron Player's Turn 4 6s due to no yaku (and isn't furiten on 6s because it wasn't in Kamicha's own pond). On draw 70, Houtei grants a new yaku, raising passed-tile deal-ins 49.6× in Houou (0.010% → 0.496%, 95.5% Houtei-only).

**`.reveal.spotlights[2].title`**

- Old: Only Kamicha's OWN Pond (1p) Is 0.00% Genbutsu
- New: Only Kamicha's Own Pond (1p) Is 0.00% Genbutsu

**`.reveal.spotlights[2].body`**

- Old: Kamicha discarded 1p on Turn 7 and Player holds the other 3 copies (4 visible / 0 live!), making B (1p) 0.00% impossible to deal into ANY of the 3 open hands on Houtei. By contrast, C (4p: 3p kabe + 6p 1-chance, 2 live) is not genbutsu to anyone and still risks 56p or tanki/shanpon Houtei, while D (E: genbutsu to Shimocha only) leaves 1 live Dora E copy that can deal into a Kamicha or Toimen Houtei tanki!
- New: Kamicha discarded 1p on Turn 7 and Player holds the other 3 copies (4 visible / 0 live), so B (1p) cannot deal into any of the 3 open hands on Houtei (0.00%). By contrast, C (4p: 3p kabe + 6p one-chance, 2 live) is not genbutsu to anyone and still risks 56p or tanki/shanpon Houtei, while D (East: genbutsu to Shimocha only) leaves 1 live Dora East copy that can deal into a Kamicha or Toimen Houtei tanki.

**`.reveal.hidden_hands[0].role_tag`**

- Old: KAMICHA · WEST (3RD) · 14 TSUMOGIRIS
- New: KAMICHA · WEST (3RD) · 14× TSUMOGIRI

**`.reveal.hidden_hands[0].value_badge`**

- Old: 6s deals into Houtei + Aka 5 = 2,000 (+1,300 sticks)! 1p = 0.00%!
- New: 6s deals into Houtei + aka 5 = 2,000 (+1,300 sticks). 1p = 0.00%.

**`.reveal.outcome_text`**

- Old: Player trusted the passed 6s on the final discard, and dealt straight into Kamicha's Houtei-only Ron (Houtei Raoyui + Aka 5 = 2,000 + 300 honba + 1,000 stick = −2,300 from Player, +3,300 to Kamicha)!
- New: Player trusted the passed 6s on the final discard, and dealt into Kamicha's Houtei-only Ron (Houtei + aka 5 = 2,000 + 300 honba + 1,000 stick = −2,300 from Player, +3,300 to Kamicha).

**`.reveal.stat_preview.headline`**

- Old: Final Discard Houtei Spike on Passed Tiles: 0.010% → 0.496% (49.6×!)
- New: Final Discard Houtei Rise on Passed Tiles: 0.010% → 0.496% (49.6×)

**`.chart.slide_title`**

- Old: Final-Discard Houtei Trap: Passed Tiles Explode 40×–50× (95% Needed Houtei for Yaku!)
- New: Final-Discard Houtei Trap: Passed Tiles Rise 40×–50× (95% Needed Houtei for Yaku)

**`.chart.kpis[0].delta`**

- Old: 49.6× Houtei spike!
- New: 49.6× on Houtei

**`.chart.kpis[0].sub`**

- Old: 178/35,908 final discard · 170/178 (95.5%) Houtei-only yaku!
- New: 178/35,908 final discard · 170/178 (95.5%) Houtei-only yaku

**`.chart.kpis[1].delta`**

- Old: 40.0× Houtei spike!
- New: 40.0× on Houtei

**`.chart.kpis[1].sub`**

- Old: 160/28,594 final discard · 151/160 (94.4%) Houtei-only yaku!
- New: 160/28,594 final discard · 151/160 (94.4%) Houtei-only yaku

**`.chart.kpis[2].delta`**

- Old: 50.5× Houtei spike!
- New: 50.5× on Houtei

**`.chart.kpis[2].sub`**

- Old: 714/117,863 final discard · 678/714 (95.0%) Houtei-only yaku!
- New: 714/117,863 final discard · 678/714 (95.0%) Houtei-only yaku

**`.chart.svg.legend[0].label`**

- Old: Final Discard (Draw 70: Houtei Explosion!)
- New: Final Discard (Draw 70: Houtei)

**`.chart.svg.groups[0].rows[0].tag`**

- Old: 49.6× · 95.5% Houtei!
- New: 49.6× · 95.5% Houtei

**`.chart.svg.groups[1].rows[0].tag`**

- Old: 40.0× · 94.4% Houtei!
- New: 40.0× · 94.4% Houtei

**`.chart.svg.groups[2].rows[0].tag`**

- Old: 50.5× · 95.0% Houtei!
- New: 50.5× · 95.0% Houtei

**`.chart.svg.footnote`**

- Old: Next-tedashi reset is also massive (25–31×: 0.030% → 0.829% Houou); on draw 70, ONLY the caller's own pond is 0.00% safe.
- New: Next-tedashi reset is also large (25–31×: 0.030% → 0.829% Houou); on draw 70, only the caller's own pond is 0.00% safe.

**`.chart.table_rule`**

- Old: Open-caller passed tiles are ultra-safe (~0.01%) on earlier turns, NOT on the final discard! With 0 tiles left, Houtei grants a free yaku to yakunashi tenpai: always prefer true genbutsu from their own pond.
- New: Open-caller passed tiles are very safe (~0.01%) on earlier turns, not on the final discard. With 0 tiles left, Houtei grants a free yaku to a no-yaku tenpai: always prefer true genbutsu from their own pond.

**`.chart.caveat`**

- Old: Only safe on Houtei if the tile is in the caller's own pond (true furiten genbutsu) or the caller already clearly locked in an unextra yaku on every possible wait.
- New: Only safe on Houtei if the tile is in the caller's own pond (true furiten genbutsu) or the caller already clearly locked in a yaku on every possible wait.

**`.cheatsheet.rule`**

- Old: Final discard (Houtei): open-caller passed tiles explode 40–50× (95% keiten!): cut caller's own pond only.
- New: Final discard (Houtei): open-caller passed tiles rise 40–50× (95% Keiten): cut caller's own pond only.

## WWYD 73 (q40_cross_suit_tedashi_stale_pass)

25 changes

**`.question.brief[1]`**

- Old: Watch Kamicha (North, CLOSED!): on Turn 14 Kamicha cut 4s tedashi (Souzu!), then tsumogiri'd 6p on Turn 15.
- New: Watch Kamicha (North, closed): on Turn 14 Kamicha cut 4s tedashi (Souzu), then discarded 6p tsumogiri on Turn 15.

**`.question.guided_focus.tag`**

- Old: T14 4s TEDASHI (CROSS-SUIT!) → 6p
- New: T14 4s TEDASHI (CROSS-SUIT) → 6p

**`.question.guided_hint`**

- Old: Do not assume a Souzu tedashi (4s) leaves earlier Manzu passes (7m, 2m) safe: ANY tedashi can complete a block elsewhere in the hand and lock tenpai on Manzu!
- New: Do not assume a Souzu tedashi (4s) leaves earlier Manzu passes (7m, 2m) safe: any tedashi can complete a block elsewhere in the hand and lock tenpai on Manzu.

**`.question.options[0].subtitle`**

- Old: Riichi genbutsu passed Turn 15 (AFTER Kamicha's T14 4s tedashi)
- New: Riichi genbutsu passed Turn 15 (after Kamicha's T14 4s tedashi)

**`.question.options[1].subtitle`**

- Old: Riichi genbutsu passed Turn 6 (BEFORE Kamicha's T14 4s tedashi)
- New: Riichi genbutsu passed Turn 6 (before Kamicha's T14 4s tedashi)

**`.question.options[2].subtitle`**

- Old: Riichi genbutsu passed Turn 14 (just BEFORE Kamicha's T14 4s)
- New: Riichi genbutsu passed Turn 14 (just before Kamicha's T14 4s)

**`.reveal.verdict_sub`**

- Old: Even a CROSS-SUIT tedashi makes earlier passes 80×–176× riskier (0.667% vs. 0.004% Houou)
- New: Even a cross-suit tedashi makes earlier passes 80×–176× riskier (0.667% vs. 0.004% Houou)

**`.reveal.trap_label`**

- Old: B (Stale 7m): deals straight into Kamicha's 8,000-pt Chun + Dora 3 Mangan dama!
- New: B (Stale 7m): deals into Kamicha's 8,000-pt Yakuhai Chun + Dora 3 Mangan Dama

**`.reveal.spotlights[0].body`**

- Old: Cutting 4s from 4567s completed Kamicha's Souzu meld and locked their 56m → 4m/7m Mangan dama! A cross-suit tedashi invalidates EVERY tile passed before it.
- New: Cutting 4s from 4567s completed Kamicha's Souzu meld and locked their 56m → 4m/7m Mangan Dama. A cross-suit tedashi invalidates every tile passed before it.

**`.reveal.spotlights[1].title`**

- Old: Player's Own Turn-15 8p Passed AFTER Kamicha's 4s
- New: Player's Own Turn-15 8p Passed After Kamicha's 4s

**`.reveal.spotlights[1].body`**

- Old: Because 8p passed on Turn 15 (after Kamicha's T14 4s tedashi) and Kamicha only tsumogiri'd 6p since, cutting your second 8p is 0.004% spotless against Kamicha AND genbutsu to Toimen!
- New: Because 8p passed on Turn 15 (after Kamicha's T14 4s tedashi) and Kamicha has only discarded 6p tsumogiri since, Player's second 8p carries 0.004% risk against Kamicha and is genbutsu to Toimen.

**`.reveal.spotlights[2].body`**

- Old: Both Toimen's T6 B (7m) AND T14 C (2m) occurred BEFORE Kamicha's Turn-14 4s tedashi: never trust a "different suit" excuse to cut stale genbutsu over A (8p).
- New: Both Toimen's T6 B (7m) and T14 C (2m) occurred before Kamicha's Turn-14 4s tedashi: never trust a "different suit" excuse to cut stale genbutsu over A (8p).

**`.reveal.hidden_hands[0].value_badge`**

- Old: Chun · Dora 3 (CCC) = 8,000 Mangan!
- New: Yakuhai Chun · Dora 3 = 8,000 Mangan

**`.reveal.hidden_hands[1].value_badge`**

- Old: Riichi · Dora 1 (4th Chun dead in Kamicha!)
- New: Riichi · Dora 1 (4th Chun held by Kamicha)

**`.reveal.outcome_text`**

- Old: Player respected Kamicha's cross-suit 4s tedashi and cut fresh post-tedashi genbutsu 8p (SAFE!), dodging Kamicha's 8,000 Mangan dama and reaching Exhaustive Draw.
- New: Player respected Kamicha's cross-suit 4s tedashi and cut fresh post-tedashi genbutsu 8p, avoiding Kamicha's 8,000 Mangan Dama and reaching Exhaustive Draw.

**`.reveal.stat_preview.sub`**

- Old: 176× riskier even when tedashi is in a DIFFERENT suit (n = 26,385 pairs)
- New: 176× riskier even when tedashi is in a different suit (n = 26,385 pairs)

**`.chart.slide_title`**

- Old: A Cross-Suit Tedashi STILL Ruins Every Earlier Pass by 80×–176×
- New: A Cross-Suit Tedashi Still Makes Every Earlier Pass 80×–176× Riskier

**`.chart.svg.title`**

- Old: Closed-Opponent Dama Ron Risk (%) When Last Tedashi Was in a DIFFERENT Suit (2022–2026)
- New: Closed-Opponent Dama Ron Risk (%) When Last Tedashi Was in a Different Suit (2022–2026)

**`.chart.svg.legend[0].label`**

- Old: Passed BEFORE cross-suit tedashi (Stale 7m)
- New: Passed before cross-suit tedashi (Stale 7m)

**`.chart.svg.legend[1].label`**

- Old: Passed AFTER cross-suit tedashi (Fresh 8p)
- New: Passed after cross-suit tedashi (Fresh 8p)

**`.chart.svg.footnote`**

- Old: Why? A tedashi in Souzu (4s) often completes the 4th meld and transitions a 1-shanten hand into tenpai on an untouched Manzu block (56m → 4m/7m)!
- New: Why? A tedashi in Souzu (4s) often completes the 4th meld and transitions a 1-shanten hand into tenpai on an untouched Manzu block (56m → 4m/7m).

**`.chart.controls`**

- Old: Same-hand paired Riichi-genbutsu passed before vs. after a closed opponent's last tedashi specifically when that tedashi was in a DIFFERENT suit from the candidate tile.
- New: Same-hand paired Riichi-genbutsu passed before vs. after a closed opponent's last tedashi specifically when that tedashi was in a different suit from the candidate tile.

**`.chart.table_rule`**

- Old: ANY tedashi, even in a totally unrelated suit, resets earlier pass safety against a closed opponent; always track the timeline and cut the freshest post-tedashi genbutsu.
- New: Any tedashi, even in a totally unrelated suit, resets earlier pass safety against a closed opponent; always track the timeline and cut the freshest post-tedashi genbutsu.

**`.chart.caveat`**

- Old: Notice seat order on the same turn: Toimen's T14 2m came BEFORE Kamicha's T14 4s, whereas Player's T15 8p came AFTER!
- New: Notice seat order on the same turn: Toimen's T14 2m came before Kamicha's T14 4s, whereas Player's T15 8p came after.

**`.cheatsheet.rule`**

- Old: Cross-suit tedashi STILL spoils earlier passes (80×–176×); cut post-tedashi genbutsu.
- New: Cross-suit tedashi still spoils earlier passes (80×–176×); cut post-tedashi genbutsu.

## WWYD 74 (q18_two_riichi_2nd_dealer_flip)

32 changes

**`.meta.title`**

- Old: When Dealer #2 Flips the EV
- New: When Dealer #2 Reverses EV

**`.meta.category`**

- Old: MULTI-RIICHI · DEALER #2 FLIP
- New: MULTI-RIICHI · DEALER #2 SWING

**`.meta.difficulty_reason`**

- Old: Double-Riichi EV tradeoff: even though #2 hits less often (8.30% vs 9.80%), Dealer 1.5x + Ippatsu flips EV by +265 pts so you cut against #1 instead.
- New: Two-Riichi EV tradeoff: even though #2 hits less often in this setup (8.30% vs 9.80%), Dealer 1.5x + Ippatsu swings EV by +265 pts so Player cuts against #1 instead.

**`.question.brief[0]`**

- Old: East 1, 0 Honba, 2 Kyotaku, Turn 6 (46 left). Player (North, 2nd, 25,000, 2-shanten) holds ZERO common genbutsu, ZERO common suji, and ZERO honors against TWO active Riichis!
- New: East 1, 0 Honba, 2 Kyotaku, Turn 6 (46 left). Player (North, 2nd, 25,000, 2-shanten) holds zero common genbutsu, zero common suji, and zero honors against two active Riichis.

**`.question.brief[1]`**

- Old: Toimen (South, 4th, 24,000) declared RIICHI #1 (*5p, Turn 5, NO Ippatsu). Shimocha Dealer (East, 3rd, 24,000) just chased with RIICHI #2 (*7s, Turn 6, Ippatsu LIVE!).
- New: Toimen (South, 4th, 24,000) declared Riichi #1 (*5p, Turn 5, no Ippatsu). Shimocha Dealer (East, 3rd, 24,000) just chased with Riichi #2 (*7s, Turn 6, Ippatsu live).

**`.question.brief[2]`**

- Old: Player holds an exact matched terminal single-genbutsu pair (2 out, 2 live each, no 1-chance or kabe): 9p (safe vs #2 Dealer, musuji vs #1) vs. 1s (safe vs #1, musuji vs #2 Dealer), plus 8m (safe vs #2 Dealer, rank-8 musuji vs #1). Dora is 5m.
- New: Player holds an exact matched terminal single-genbutsu pair (2 out, 2 live each, no one-chance or kabe): 9p (safe vs #2 Dealer, musuji vs #1) vs. 1s (safe vs #1, musuji vs #2 Dealer), plus 8m (safe vs #2 Dealer, rank-8 musuji vs #1). Dora is 5m.

**`.question.guided_focus.tag`**

- Old: RIICHI #2 = DEALER + IPPATSU!
- New: RIICHI #2 = DEALER + IPPATSU

**`.question.guided_hint`**

- Old: Normally 2nd Riichi hits matched musuji LESS often than 1st Riichi (7.9% vs 10.3%). Does that still hold on EXPECTED POINT COST when #2 is Dealer with Ippatsu live?
- New: Across all two-Riichi spots, 2nd Riichi hits matched musuji less often than 1st Riichi (7.9% vs 10.3%). Does that still hold on expected point cost when #2 is Dealer with Ippatsu live?

**`.reveal.verdict_sub`**

- Old: Dealer #2 + Ippatsu flips expected cost by +265 pts (764 vs 499 pts): push against #1 with terminal 9p instead!
- New: Dealer #2 + Ippatsu swings expected cost by +265 pts (764 vs 499 pts): push against #1 with terminal 9p instead.

**`.reveal.trap_label`**

- Old: B (1s, terminal musuji vs #2 Dealer Ippatsu): +265 pts EV! / A (8m, rank-8 musuji vs #1): extra kanchan risk
- New: B (1s, terminal musuji vs #2 Dealer Ippatsu): +265 pts EV / A (8m, rank-8 musuji vs #1): extra kanchan risk

**`.reveal.spotlights[0].title`**

- Old: #2 Is Dealer + Ippatsu = +265 pts Cost Flip!
- New: #2 Is Dealer + Ippatsu = +265 pts Cost Swing

**`.reveal.spotlights[0].body`**

- Old: Even though #2 still hits slightly less often (8.30% vs 9.80%), Dealer 1.5× payout plus live Ippatsu drives #2's expected cost to 764 pts vs. 499 pts against #1!
- New: In this Dealer-#2 setup, #2 still hits slightly less often (8.30% vs 9.80%), but Dealer 1.5× payout plus live Ippatsu drives #2's expected cost to 764 pts vs. 499 pts against #1.

**`.reveal.spotlights[1].body`**

- Old: Toimen already passed Ippatsu (Turn 6 9s tsumogiri) and pays non-dealer rates. Cutting against #1 saves ~265 pts EV in Houou (+157 Throne, +299 Jade)!
- New: Toimen already passed Ippatsu (Turn 6 9s tsumogiri) and pays non-dealer rates. Cutting against #1 saves ~265 pts EV in Houou (+157 Throne, +299 Jade).

**`.reveal.spotlights[2].body`**

- Old: C (9p) is 100% genbutsu vs Dealer #2 (Turn 2) and is a pure terminal vs #1, beating A (8m, rank-8 musuji vs #1 with extra 7-9m kanchan and 6-7m ryanmen risk, plus drops to 3-shanten), 2s/8s (only suji vs #2), and B (1s, live to Dealer #2 Ippatsu at 764 pts EV)!
- New: C (9p) is 100% genbutsu vs Dealer #2 (Turn 2) and is a pure terminal vs #1, beating A (8m, rank-8 musuji vs #1 with extra 7-9m kanchan and 6-7m ryanmen risk, plus drops to 3-shanten), 2s/8s (only suji vs #2), and B (1s, live to Dealer #2 Ippatsu at 764 pts EV).

**`.reveal.hidden_hands[0].value_badge`**

- Old: 4s Wait (Dealer Mangan + Ippatsu threat!)
- New: 4s Wait (Dealer Mangan + Ippatsu threat)

**`.reveal.hidden_hands[1].wait_label`**

- Old: CHIITOITSU TANKI
- New: CHIITOI TANKI

**`.reveal.hidden_hands[1].value_badge`**

- Old: 5m Dora Tanki (9p passes cleanly!)
- New: 5m Dora Tanki (9p passes cleanly)

**`.reveal.outcome_text`**

- Old: Player made the textbook EV cut on Turn 6, discarding 9p (genbutsu vs Dealer #2, terminal musuji vs #1). Both Riichis missed and the round ended in Exhaustive Draw!
- New: Player made the textbook EV cut on Turn 6, discarding 9p (genbutsu vs Dealer #2, terminal musuji vs #1). Both Riichis missed and the round ended in Exhaustive Draw.

**`.reveal.stat_preview.sub`**

- Old: +265 pts EV flip in Houou · +157 Throne · +299 Jade
- New: +265 pts EV swing in Houou · +157 Throne · +299 Jade

**`.chart.slide_title`**

- Old: Dealer + Ippatsu Overwhelms the 2nd-Riichi Hit-Rate Discount by +157 to +299 pts EV
- New: Dealer + Ippatsu Outweighs the 2nd-Riichi Hit-Rate Discount by +157 to +299 pts EV

**`.chart.kpis[0].delta`**

- Old: −265 pts cutting vs #1!
- New: −265 pts cutting vs #1

**`.chart.kpis[1].delta`**

- Old: −157 pts cutting vs #1!
- New: −157 pts cutting vs #1

**`.chart.kpis[1].sub`**

- Old: n = 3,725 hands (Dealer 1.5x flips EV!)
- New: n = 3,725 hands (Dealer 1.5x swings EV)

**`.chart.kpis[2].delta`**

- Old: −299 pts cutting vs #1!
- New: −299 pts cutting vs #1

**`.chart.kpis[2].sub`**

- Old: n = 16,583 hands (largest EV swing!)
- New: n = 16,583 hands (largest EV swing)

**`.chart.svg.legend[0].label`**

- Old: Cut vs. #1 Non-Dealer (RECOMMENDED!)
- New: Cut vs. #1 Non-Dealer (Recommended)

**`.chart.svg.legend[1].label`**

- Old: Cut vs. #2 Dealer + Ippatsu (TRAP!)
- New: Cut vs. #2 Dealer + Ippatsu (Trap)

**`.chart.svg.groups[0].title`**

- Old: 2ND RIICHI IS DEALER (1.5× + Ippatsu Overwhelms Lower Hit Rate!)
- New: 2ND RIICHI IS DEALER (1.5× + Ippatsu Outweighs Lower Hit Rate)

**`.chart.svg.footnote`**

- Old: Exact reverse of #1 Dealer (Houou 746 vs 471 pts). Always check WHO is Dealer before applying the 2nd-Riichi hit-rate discount!
- New: Exact reverse of #1 Dealer (Houou 746 vs 471 pts). Always check who is Dealer before applying the 2nd-Riichi hit-rate discount.

**`.chart.table_rule`**

- Old: Two-Riichi EV rule: cut against #2 normally, EXCEPT when #2 is Dealer with Ippatsu live: then Dealer 1.5× + Ippatsu flips EV by +265 pts, so cut against #1!
- New: Two-Riichi EV rule: cut against #2 normally, except when #2 is Dealer with Ippatsu live: then Dealer 1.5× + Ippatsu swings EV by +265 pts, so cut against #1.

**`.chart.caveat`**

- Old: If #1 has a huge visible dora/aka threat or 0 available ryanmen via kabe, tile-level wait count still overrides seat multiplier. Note baseline non-suji 1/9 (5.84% deal-in / 6.67% wait) is also safer than non-suji 2/8 (7.28% deal-in / 7.60% wait, 99,000 Balanced Games pooled).
- New: If #1 has a large visible dora/aka threat or 0 available ryanmen via kabe, tile-level wait count still overrides seat multiplier. Note baseline non-suji 1/9 (5.84% deal-in / 6.67% wait) is also safer than non-suji 2/8 (7.28% deal-in / 7.60% wait, 99,000 Balanced Games pooled).

**`.cheatsheet.rule`**

- Old: When #2 Riichi is Dealer w/ Ippatsu, EV flips (+265 pts): cut against #1 instead!
- New: When #2 Riichi is Dealer with Ippatsu, EV swings (+265 pts): cut against #1 instead.

## WWYD 75 (q77_half_suji_6_beats_outer_3)

15 changes

**`.question.brief[0]`**

- Old: South 4 (All Last), Turn 8 (39 live tiles left). Player (North, 2nd, 24,300) is open with Pon 2p and just drew 7m to reach open Tanyao + Aka 5 tenpai (waiting 6m kanchan) facing Shimocha Dealer (East, 3rd, 22,900) Riichi from Turn 7.
- New: South 4 (All Last), Turn 8 (39 live tiles left). Player (North, 2nd, 24,300) is open with Pon 2p and just drew 7m to reach open Tanyao + aka 5 tenpai (waiting 6m kanchan) facing Shimocha Dealer (East, 3rd, 22,900) Riichi from Turn 7.

**`.question.brief[1]`**

- Old: Player holds ZERO genbutsu and ZERO full suji vs Shimocha. Both 4p and 7p keep the EXACT SAME 6m tenpai (4p–0p–6p–7p block), are non-dora, and are shonpai (3 live each).
- New: Player holds zero genbutsu and zero full suji vs Shimocha. Both 4p and 7p keep the exact same 6m tenpai (4p–0p–6p–7p block), are non-dora, and are shonpai (3 live each).

**`.question.guided_focus.tag`**

- Old: 1p GENBUTSU · 4p VS 7p (SAME 6m WAIT!)
- New: 1p GENBUTSU · 4p VS 7p (SAME 6m WAIT)

**`.question.guided_hint`**

- Old: Both 4p and 7p keep the exact same 6m wait and both are simples (zero Tanyao difference!): check which one still loses to an extra 89p penchan or 68p kanchan.
- New: Both 4p and 7p keep the exact same 6m wait and both are simples (zero Tanyao difference): check which one still loses to an extra 89p penchan or 68p kanchan.

**`.reveal.verdict_sub`**

- Old: The exact opposite of 4 vs 1: after 1/9 genbutsu, central 4/6 beats outer 7/3 by −1.48 pp & −63.3 pts!
- New: The exact opposite of 4 vs 1: after 1/9 genbutsu, central 4/6 beats outer 7/3 by −1.48 pp & −63.3 pts.

**`.reveal.trap_label`**

- Old: B (7p): loses to 89p penchan AND 68p kanchan with zero Tanyao discount vs 4p!
- New: B (7p): loses to 89p penchan and 68p kanchan with zero Tanyao discount vs 4p

**`.reveal.spotlights[1].title`**

- Old: Identical 6m Wait: 4p Strictly Dominates 7p!
- New: Identical 6m Wait: 4p Strictly Dominates 7p

**`.reveal.spotlights[1].body`**

- Old: Unlike 4 vs 1, BOTH 4p and 7p are simples (equal Tanyao exposure!), while outer 7p ALSO loses to 89p penchan and 68p kanchan. Even when BOTH cuts keep tenpai (equal-outs), 4/6 beats 7/3 in every room (5.95% vs 6.74% Houou; 6.35% vs 8.04% Throne; 6.97% vs 8.33% Jade)!
- New: Unlike 4 vs 1, both 4p and 7p are simples (equal Tanyao exposure), while outer 7p also loses to 89p penchan and 68p kanchan. Even when both cuts keep tenpai (equal-outs), 4/6 beats 7/3 in every room (5.95% vs 6.74% Houou; 6.35% vs 8.04% Throne; 6.97% vs 8.33% Jade).

**`.reveal.spotlights[2].title`**

- Old: Exact 68p Kanchan Punishes Outer 7p!
- New: Exact 68p Kanchan Punishes Outer 7p

**`.reveal.spotlights[2].body`**

- Old: Shimocha Dealer holds 456m 68p 67899s CCC: waiting purely on 7p kanchan! Cutting 7p deals straight into Dealer Riichi Chun (3,900), while central half-suji 4p passes cleanly.
- New: Shimocha Dealer holds 456m 68p 67899s Rd Rd Rd: waiting only on 7p kanchan. Cutting 7p deals straight into Dealer Riichi Yakuhai Chun (3,900), while central half-suji 4p passes cleanly.

**`.reveal.hidden_hands[0].value_badge`**

- Old: 7p deals into Dealer Riichi Chun (3,900); central 4p passes cleanly!
- New: 7p deals into Dealer Riichi Yakuhai Chun (3,900); central 4p passes cleanly

**`.reveal.outcome_text`**

- Old: Player made the textbook cut of central half-suji 4p on Turn 8, staying tenpai on 6m while cleanly dodging Shimocha Dealer's 7p kanchan wait for 7 turns (before eventually dealing 7p on Turn 15).
- New: Player made the textbook cut of central half-suji 4p on Turn 8, staying tenpai on 6m while avoiding Shimocha Dealer's 7p kanchan wait for 7 turns (before eventually dealing in with 7p on Turn 15).

**`.chart.slide_title`**

- Old: After 1/9 Genbutsu, Central Half-Suji 4/6 Crushes Outer 7/3 Across 2.95M Paired Hands
- New: After 1/9 Genbutsu, Central Half-Suji 4/6 Beats Outer 7/3 Across 2.95M Paired Hands

**`.chart.table_rule`**

- Old: Do not blindly prefer outer 3/7 over central 6/4 when 9/1 is genbutsu: both are simples, so 4/6 avoids 12/89 penchan & 24/68 kanchan and wins by −1.4 pp and −60 pts (including equal-outs tenpai pushes!).
- New: Do not blindly prefer outer 3/7 over central 6/4 when 9/1 is genbutsu: both are simples, so 4/6 avoids 12/89 penchan & 24/68 kanchan and wins by −1.4 pp and −60 pts (including equal-outs tenpai pushes).

**`.chart.caveat`**

- Old: Only flips on 4 vs 1 / 6 vs 9 (where 1/9 denies Tanyao) or if 4/6 is dora or aka 5.
- New: Only reverses on 4 vs 1 / 6 vs 9 (where 1/9 denies Tanyao) or if 4/6 is dora or aka 5.

## WWYD 76 (q95_mangan_tenpai_musuji_push)

19 changes

**`.meta.difficulty_reason`**

- Old: Open 11,600 Dealer Mangan on an 8-live ryanmen with zero genbutsu/suji/kabe/safe honors: holding tenpai with 6s crushes breaking tenpai on 7s or 4s.
- New: Open 11,600 Dealer Mangan on an 8-live ryanmen with zero genbutsu/suji/kabe/safe honors: holding tenpai with 6s beats breaking tenpai on 7s or 4s.

**`.question.brief[0]`**

- Old: East 1, 1 Honba, 1 Riichi stick, Turn 8 (42 live tiles left). Leading 1st (37,700) as East Dealer with open 6p7p8p, Player draws 6s against Toimen's Ippatsu-live non-dealer Riichi (*P).
- New: East 1, 1 Honba, 1 Riichi stick, Turn 8 (42 live tiles left). Leading 1st (37,700) as East Dealer with open 6p7p8p, Player draws 6s against Toimen's Ippatsu-live non-dealer Riichi (*Wh).

**`.question.brief[1]`**

- Old: Player holds ZERO genbutsu, ZERO suji, ZERO kabe or one-chance blocks, and ZERO honors in hand -- every possible discard is raw musuji.
- New: Player holds zero genbutsu, zero suji, zero kabe or one-chance blocks, and zero honors in hand -- every possible discard is raw musuji.

**`.question.brief[2]`**

- Old: Cutting 6s holds an 11,600 Dealer Mangan (Tanyao, Dora 5s, Aka 0m/0s) on a clean 8-live 2p-5p ryanmen. Do you push 6s or break tenpai onto 7s or 4s?
- New: Cutting 6s holds an 11,600 Dealer Mangan (Tanyao, Dora 5s, aka 0m/0s) on a clean 8-live 2p-5p ryanmen. Do you push 6s or break tenpai onto 7s or 4s?

**`.question.guided_hint`**

- Old: With zero genbutsu, suji, or safe honors to bail to, breaking tenpai still cuts raw musuji while throwing away an 8-live 11,600 Dealer Mangan.
- New: With zero genbutsu, suji, or safe honors to fall back on, breaking tenpai still cuts raw musuji while giving up an 8-live 11,600 Dealer Mangan.

**`.reveal.verdict_headline`**

- Old: A: Push 6s (Hold 11,600 8-Live Dealer Mangan Tenpai!)
- New: A: Push 6s (Hold 11,600 8-Live Dealer Mangan Tenpai)

**`.reveal.verdict_sub`**

- Old: Zero genbutsu exists anyway: Dealer good-wait pushes crush folding by +2,364 pts EV in Houou (+896 vs -1,468) while B (7s) and C (4s) both deal into Toimen!
- New: Zero genbutsu exists anyway: Dealer good-wait pushes beat folding by +2,364 pts EV in Houou (+896 vs -1,468) while B (7s) and C (4s) both deal into Toimen.

**`.reveal.trap_label`**

- Old: B (7s) & C (4s): breaking an 11,600 tenpai with no safe tile still fires raw musuji straight into Toimen's 4s-7s Ippatsu!
- New: B (7s) & C (4s): breaking an 11,600 tenpai with no safe tile still cuts raw musuji into Toimen's 4s-7s Ippatsu.

**`.reveal.spotlights[0].body`**

- Old: Cutting A (6s) keeps Tanyao + Dora 5s (0s) + Aka 0m + Aka 0s = 4 han 11,600 (3s gives the identical 2p-5p tenpai). Even in PF_H5 when defenders DO hold a safe tile, Dealer good-wait pushes beat folding by +2,364 pts all-round EV (+896 vs -1,468; non-dealer good-wait pushes gain +1,553 to +2,473 pts)!
- New: Cutting A (6s) keeps Tanyao + Dora 5s (0s) + aka 0m + aka 0s = 4 han 11,600 (3s gives the identical 2p-5p tenpai). Even in PF_H5 when defenders do hold a safe tile, Dealer good-wait pushes beat folding by +2,364 pts all-round EV (+896 vs -1,468; non-dealer good-wait pushes gain +1,553 to +2,473 pts).

**`.reveal.spotlights[1].body`**

- Old: Toimen's pond (9p, 9m, 8p, S, *P) gives Player zero genbutsu, zero suji, zero one-chance, and zero honors. You cannot play betaori without a safe tile.
- New: Toimen's pond (9p, 9m, 8p, S, *Wh) gives Player zero genbutsu, zero suji, zero one-chance, and zero honors. Player cannot play betaori without a safe tile.

**`.reveal.spotlights[2].title`**

- Old: B (7s) & C (4s) Forfeit Mangan AND Walk Into 4s-7s Ippatsu
- New: B (7s) & C (4s) Give Up Mangan and Deal Into 4s-7s Ippatsu

**`.reveal.spotlights[2].body`**

- Old: Option B (cutting pair 7s) and Option C (cutting 4s) both drop to 1-shanten while still cutting raw souzu musuji -- and both deal directly into Toimen's 4s-7s Ippatsu!
- New: Option B (cutting pair 7s) and option C (cutting 4s) both drop to 1-shanten while still cutting raw Souzu musuji -- and both deal directly into Toimen's 4s-7s Ippatsu.

**`.reveal.hidden_hands[0].value_badge`**

- Old: 6s passes cleanly! Both 4s and 7s deal straight into Ippatsu!
- New: 6s passes cleanly. Both 4s and 7s deal into Ippatsu.

**`.reveal.outcome_text`**

- Old: 7d Player pushed 6s (tsumogiri) cleanly into Toimen's Ippatsu, and on the very next draw Toimen (10d) drew and discarded 2p straight into Player's 11,600-pt Dealer Mangan (+12,900 with 1 Honba and Riichi stick)!
- New: 7d Player pushed 6s (tsumogiri) into Toimen's Ippatsu, and on the next draw Toimen (10d) drew and discarded 2p into Player's 11,600-pt Dealer Mangan (+12,900 with 1 Honba and Riichi stick).

**`.reveal.stat_preview.headline`**

- Old: Good-Wait Tenpai vs Non-Dealer Riichi (PF_H5): Win 37.7% vs 4.3% | +2,364 pts EV Swing!
- New: Good-Wait Tenpai vs Non-Dealer Riichi (PF_H5): Win 37.7% vs 4.3% | +2,364 pts EV Swing

**`.chart.slide_title`**

- Old: Good-Wait Tenpai vs Non-Dealer Riichi (PF_H5): Pushing Crushes Folding Across All 3 Rooms
- New: Good-Wait Tenpai vs Non-Dealer Riichi (PF_H5): Pushing Beats Folding Across All 3 Rooms

**`.chart.table_rule`**

- Old: With Mangan good-wait tenpai against a non-dealer Riichi and zero genbutsu/suji/kabe, ALWAYS push the raw musuji tenpai cut rather than breaking the hand onto another unguided musuji.
- New: With Mangan good-wait tenpai against a non-dealer Riichi and zero genbutsu/suji/kabe, always push the raw musuji tenpai cut rather than breaking the hand onto another unguided musuji.

**`.chart.caveat`**

- Old: Unlike closed 4+ han good-wait tenpai where staying Dama beats Riichi EV (HE_2), an open Mangan has no Dama-vs-Riichi tradeoff; only fold in All-Last when a single ron drops you below target placement.
- New: Unlike closed 4+ han good-wait tenpai where staying Dama beats Riichi EV (HE_2), an open Mangan has no Dama-vs-Riichi tradeoff; only fold in All-Last when a single Ron drops you below target placement.

**`.cheatsheet.rule`**

- Old: Mangan good-wait tenpai vs non-dealer Riichi (no genbutsu): PUSH raw musuji to keep tenpai.
- New: Mangan good-wait tenpai vs non-dealer Riichi (no genbutsu): push raw musuji to keep tenpai.

## WWYD 77 (q69_cheap_open_musuji_fold)

31 changes

**`.meta.difficulty_reason`**

- Old: Straightforward push/fold discipline: folding genbutsu 6p (breaking 456p cleanly) beats firing raw central musuji 4s into Dealer Ippatsu Riichi for a 1,000-pt 1-out bad wait.
- New: Straightforward push/fold discipline: folding genbutsu 6p (breaking 456p cleanly) beats pushing raw central musuji 4s into Dealer Ippatsu Riichi for a 1,000-pt 1-out bad wait.

**`.question.brief[0]`**

- Old: East 4, 4 Honba, Turn 14 (17 live tiles left). Sitting 4th (5,300) with open Pon FFF (0 dora = 1,000 pts), Player draws 4s against Dealer Kamicha’s Turn-14 Ippatsu Riichi (*3p).
- New: East 4, 4 Honba, Turn 14 (17 live tiles left). Sitting 4th (5,300) with an open Hatsu Pon (0 dora = 1,000 pts), Player draws 4s against Dealer Kamicha's Turn-14 Ippatsu Riichi (*3p).

**`.question.brief[1]`**

- Old: Keeping tenpai requires pushing raw central musuji 4s (BOTH 2s–3s and 5s–6s ryanmen wide open, zero 1-chance or kabe!) for a 1,000-pt Kanchan 8m wait with ONLY 1 live out left (three 8m already in ponds).
- New: Keeping tenpai requires pushing raw central musuji 4s (both 2s–3s and 5s–6s ryanmen open, zero one-chance or kabe) for a 1,000-pt Kanchan 8m wait with only 1 live out left (three 8m already in ponds).

**`.question.guided_focus.tag`**

- Old: 1,000 OPEN · ONLY 1 OUT · RAW CENTRAL 4s VS DEALER IPPATSU!
- New: 1,000 OPEN · ONLY 1 OUT · RAW CENTRAL 4s VS DEALER IPPATSU

**`.question.guided_hint`**

- Old: Check the two key thresholds: ONLY 1 live out (three 8m already in Shimocha & Toimen’s ponds), AND 4s is an unrestricted central musuji on Dealer Ippatsu (≥16% risk!). Where does Push EV cross below zero?
- New: Check the two key thresholds: only 1 live out (three 8m already in Shimocha & Toimen's ponds), and 4s is an unrestricted central musuji on Dealer Ippatsu (≥16% risk). Where does Push EV cross below zero?

**`.reveal.verdict_headline`**

- Old: A: Fold Genbutsu 6p (Unrestricted 4s Crashes EV Below Zero!)
- New: A: Fold Genbutsu 6p (Unrestricted 4s Puts EV Below Zero)

**`.reveal.verdict_sub`**

- Old: On ≤2,000 open tenpai with 1–2 outs, pushing ≥8–16% risk flips sharply NEGATIVE (−322 to −967 Houou; −2,595 Jade)!
- New: On ≤2,000 open tenpai with 1–2 outs, pushing ≥8–16% risk turns negative (−322 to −967 Houou; −2,595 Jade).

**`.reveal.trap_label`**

- Old: B (Push 4s): DEALS STRAIGHT INTO DEALER’S 4s–7s IPPATSU RIICHI FOR 12,000+!
- New: B (Push 4s): deals into Dealer's 4s–7s Ippatsu Riichi for 12,000+.

**`.reveal.spotlights[0].title`**

- Old: Deal-In Risk Cliff: 1–2 Out Cheap Open Hands Collapse Above 8% Risk!
- New: Deal-In Risk Cliff: 1–2 Out Cheap Open Hands Turn Negative Above 8% Risk

**`.reveal.spotlights[0].body`**

- Old: In Houou (2024, 17–32 left), ≤2,000 open tenpai with 1–2 outs gains +504 pts at <8% risk, flips to −322 pts at 8–16% risk, and crashes to −967 pts at ≥16% risk (−2,595 in Jade)! Central musuji 4s on Dealer Ippatsu sits right off the cliff!
- New: In Houou (2024, 17–32 left), ≤2,000 open tenpai with 1–2 outs gains +504 pts at <8% risk, falls to −322 pts at 8–16% risk, and to −967 pts at ≥16% risk (−2,595 in Jade). Central musuji 4s on Dealer Ippatsu sits in the ≥16% band.

**`.reveal.spotlights[1].title`**

- Old: Only 1 Live Out Left on Kanchan 8m (Three 8m Already Gone!)
- New: Only 1 Live Out Left on Kanchan 8m (Three 8m Already Gone)

**`.reveal.spotlights[1].body`**

- Old: Shimocha (T8) and Toimen (T8 & T10) already discarded THREE copies of 8m, leaving just 1 live out for a mere 1,000 pts: zero justification to fire raw central 4s into Dealer Ippatsu.
- New: Shimocha (T8) and Toimen (T8 & T10) already discarded three copies of 8m, leaving just 1 live out for 1,000 pts: no reason to push raw central 4s into Dealer Ippatsu.

**`.reveal.spotlights[2].title`**

- Old: True Fold With Genbutsu 6p Dodges Instant 12,000+ Bust!
- New: True Fold With Genbutsu 6p Avoids a 12,000+ Deal-In

**`.reveal.spotlights[2].body`**

- Old: Cutting Kamicha’s T12 genbutsu 6p breaks your 456p sequence cleanly (zero mawashi illusions) while keeping suji 9p pair backup to survive the final 4 turns safely.
- New: Cutting Kamicha's T12 genbutsu 6p breaks Player's 456p sequence cleanly (no mawashi) while keeping a suji 9p pair as backup for the final 4 turns.

**`.reveal.hidden_hands[0].value_badge`**

- Old: Pushing 4s deals into Dealer Riichi · Ippatsu · 2 Dora 1s (12,000 + 1,200 honba!)
- New: Pushing 4s deals into Dealer Riichi · Ippatsu · 2 Dora 1s (12,000 + 1,200 honba)

**`.reveal.outcome_text`**

- Old: In the real game, the 7d Player respected the 1-out cliff and folded (breaking their suji 9p pair cleanly to Exhaustive Draw instead of pushing 4s). Folding 100% genbutsu 6p is even cleaner on Ippatsu, dodging Dealer’s 12,000+ 4s–7s Mangan with zero risk!
- New: In the real game, the 7d Player respected the 1-out cliff and folded (breaking their suji 9p pair cleanly to Exhaustive Draw instead of pushing 4s). Folding 100% genbutsu 6p is cleaner on Ippatsu, avoiding Dealer's 12,000+ 4s–7s Mangan with zero risk.

**`.reveal.stat_preview.sub`**

- Old: Jade ≥16% risk plunges to −2,595 pts · fold raw central musuji on 1–2 out cheap open hands!
- New: Jade ≥16% risk falls to −2,595 pts · fold raw central musuji on 1–2 out cheap open hands

**`.chart.slide_title`**

- Old: Cheap Open Tenpai (≤2,000, 1–2 Outs) Risk Cliff: EV Turns Deeply Negative Above 8% Risk
- New: Cheap Open Tenpai (≤2,000, 1–2 Outs) Risk Cliff: EV Turns Negative Above 8% Risk

**`.chart.kpis[0].room`**

- Old: SAFE RISK (<8%)
- New: LOW RISK (<8%)

**`.chart.kpis[0].sub`**

- Old: Low-risk suji/kabe/1-chance stays profitable
- New: Low-risk suji/kabe/one-chance stays profitable

**`.chart.kpis[1].delta`**

- Old: Flips NEGATIVE (Houou/Jade)
- New: Turns negative (Houou/Jade)

**`.chart.kpis[1].sub`**

- Old: Throne hits 0 pts: cliff starts right at 8%!
- New: Throne hits 0 pts: cliff starts at 8%

**`.chart.kpis[2].delta`**

- Old: Severe EV bleed (Houou/Jade)
- New: Largest EV loss (Houou/Jade)

**`.chart.kpis[2].sub`**

- Old: Raw central 4/5/6 or dora vs Dealer = FOLD!
- New: Raw central 4/5/6 or dora vs Dealer = fold

**`.chart.svg.legend[1].label`**

- Old: Negative EV Magnitude (Fold!)
- New: Negative EV Magnitude (Fold)

**`.chart.svg.groups[0].subtitle`**

- Old: Contrast 1–2 outs (flips negative!) vs 5+ outs (stays +EV even at 8–16%)
- New: Contrast 1–2 outs (turns negative) vs 5+ outs (stays +EV even at 8–16%)

**`.chart.svg.groups[0].rows[1].tag`**

- Old: NEGATIVE!
- New: NEGATIVE

**`.chart.svg.groups[0].rows[2].tag`**

- Old: FOLD!
- New: FOLD

**`.chart.svg.groups[1].rows[2].tag`**

- Old: CATASTROPHIC!
- New: LARGEST LOSS

**`.chart.table_rule`**

- Old: On a cheap (≤2,000) open tenpai with only 1–2 live outs, ALWAYS fold genbutsu when keeping tenpai forces an unrestricted central 4/5/6 musuji (≥8–16% risk)!
- New: On a cheap (≤2,000) open tenpai with only 1–2 live outs, fold genbutsu when keeping tenpai forces an unrestricted central 4/5/6 musuji (≥8–16% risk).

**`.cheatsheet.rule`**

- Old: Cheap open tenpai (≤2,000, 1–2 outs) facing raw central 4/5/6 musuji: FOLD genbutsu.
- New: Cheap open tenpai (≤2,000, 1–2 outs) facing raw central 4/5/6 musuji: fold genbutsu.

## WWYD 78 (q64_true_wide_1shanten_push)

27 changes

**`.question.brief[0]`**

- Old: East 2, 1 Honba, Turn 7 (44 left). Sitting 3rd (22,900), Player draws 0m against Kamicha Dealer’s Ippatsu-LIVE Riichi (*8s).
- New: East 2, 1 Honba, Turn 7 (44 left). Sitting 3rd (22,900), Player draws 0m against Kamicha Dealer's Ippatsu-live Riichi (*8s).

**`.question.brief[1]`**

- Old: Player holds a 4-Dora Mangan closed 1-shanten (Dora 5s + 0s + 0m = 4 Dora!): cutting 2-out terminal 9p keeps 13 ukeire where EVERY improving draw leaves a 6–7 live-out ryanmen (avg wait 6.46!).
- New: Player holds a 4-Dora Mangan closed 1-shanten (Dora 5s + 0s + 0m = 4 Dora): cutting 2-out terminal 9p keeps 13 ukeire where every improving draw leaves a 6–7 live-out ryanmen (avg wait 6.46).

**`.question.brief[2]`**

- Old: Cutting Dealer’s genbutsu 8p drops you to 2-shanten. Do you fold genbutsu 8p or push 9p?
- New: Cutting Dealer's genbutsu 8p drops you to 2-shanten. Do you fold genbutsu 8p or push 9p?

**`.question.guided_hint`**

- Old: Contrast this 13-ukeire hand with a fake-wide hand: EVERY single draw (3m, 6m, 2p, 5p) leaves a clean 6–7 out ryanmen AND 4 Dora (8,000+ Mangan)!
- New: Contrast this 13-ukeire hand with a fake-wide hand: every single draw (3m, 6m, 2p, 5p) leaves a clean 6–7 out ryanmen and 4 Dora (8,000+ Mangan).

**`.question.options[1].subtitle`**

- Old: 13 ukeire · 6.46 avg wait · 4 Dora!
- New: 13 ukeire · 6.46 avg wait · 4 Dora

**`.reveal.verdict_headline`**

- Old: B: Push 2-Out Terminal 9p (True-Wide 4-Dora Push!)
- New: B: Push 2-Out Terminal 9p (True-Wide 4-Dora Push)

**`.reveal.verdict_sub`**

- Old: 13-ukeire double-ryanmen averaging 6.46 live outs (+7.6–8.9 pp win gain) + 4 Dora Mangan demands a push!
- New: 13-ukeire double-ryanmen averaging 6.46 live outs (+7.6–8.9 pp win gain) + 4 Dora Mangan favors a push.

**`.reveal.trap_label`**

- Old: A (Fold genbutsu 8p): throws away an 8,000–12,000 true double-ryanmen against a 2-out terminal risk!
- New: A (Fold genbutsu 8p): gives up an 8,000–12,000 true double-ryanmen against a 2-out terminal risk

**`.reveal.spotlights[0].title`**

- Old: 13 Ukeire × 6.46 Average Projected Live Wait (5+ Live Outs!)
- New: 13 Ukeire × 6.46 Average Projected Live Wait (5+ Live Outs)

**`.reveal.spotlights[0].body`**

- Old: Cutting 9p keeps 3m–6m (6 live) and 2p–5p (7 live): EVERY improving draw reaches a 6–7 out ryanmen (avg 6.46)! At matched 8–15 ukeire, 5+ avg wait hands DOUBLE the win gain (+7.6–8.9 pp vs +2.0–4.4 pp for <3)!
- New: Cutting 9p keeps 3m–6m (6 live) and 2p–5p (7 live): every improving draw reaches a 6–7 out ryanmen (avg 6.46). At matched 8–15 ukeire, 5+ avg wait hands double the win gain (+7.6–8.9 pp vs +2.0–4.4 pp for <3).

**`.reveal.spotlights[1].body`**

- Old: Even without Riichi, Tanyao + 4 Dora is already an 8,000-pt Mangan (with 2p chi into tenpai!). Against Dealer Riichi, 0–1 Dora barely breaks even (+57 pts), whereas 3+ Dora jumps to +968 pts (+1,014 pts even on Dealer Ippatsu)!
- New: Even without Riichi, Tanyao + 4 Dora is already an 8,000-pt Mangan (with a 2p Chi into tenpai). Against Dealer Riichi, 0–1 Dora barely breaks even (+57 pts), whereas 3+ Dora rises to +968 pts (+1,014 pts even on Dealer Ippatsu).

**`.reveal.spotlights[2].title`**

- Old: Folding Genbutsu 8p Destroys the Hand
- New: Folding Genbutsu 8p Breaks the Hand

**`.reveal.spotlights[2].body`**

- Old: Cutting 8p breaks the 6p7p8p sequence, dropping Player to 2-shanten and forfeiting huge Mangan equity on Turn 7 (44 tiles left).
- New: Cutting 8p breaks the 6p7p8p sequence, dropping Player to 2-shanten and giving up Mangan equity on Turn 7 (44 tiles left).

**`.reveal.hidden_hands[0].value_badge`**

- Old: 9p passes cleanly! Dealer’s wait is in souzu (1s–4s)
- New: 9p passes cleanly; Dealer's wait is in Souzu (1s–4s)

**`.reveal.hidden_hands[1].value_badge`**

- Old: Later discards 3m into Player’s 8,000-pt Mangan!
- New: Later discards 3m into Player's 8,000-pt Mangan

**`.reveal.outcome_text`**

- Old: 8d Player pushed 2-out terminal 9p cleanly into Dealer's Ippatsu, chi'd Dealer's 2p next cycle into 3m–6m Mangan tenpai, and won an 8,000-pt Ron on 3m from Shimocha (Tanyao, Dora 3, Aka 0m/0s)!
- New: 8d Player pushed 2-out terminal 9p cleanly into Dealer's Ippatsu, called Chi on Dealer's 2p next cycle for 3m–6m Mangan tenpai, and won an 8,000-pt Ron on 3m from Shimocha (Tanyao, Dora 3, aka 0m/0s).

**`.reveal.stat_preview.headline`**

- Old: True-Wide 5+ Avg Wait: +7.6–8.9 pp Win Gain · 3+ Dora vs Dealer Ippatsu: +1,014 pts EV!
- New: True-Wide 5+ Avg Wait: +7.6–8.9 pp Win Gain · 3+ Dora vs Dealer Ippatsu: +1,014 pts EV

**`.reveal.stat_preview.sub`**

- Old: Houou 2024 (n=51.4k): Dealer cuts 0–1 Dora push to +57 pts, but 2–3+ Dora stays +603 to +1,014 pts
- New: Houou 2024 (n=51.4k): Dealer lowers 0–1 Dora push to +57 pts, but 2–3+ Dora stays +603 to +1,014 pts

**`.chart.kpis[1].delta`**

- Old: Dealer Ippatsu 3+D: +1,014 pts!
- New: Dealer Ippatsu 3+D: +1,014 pts

**`.chart.kpis[2].delta`**

- Old: +694 pts on Dealer Ippatsu!
- New: +694 pts on Dealer Ippatsu

**`.chart.svg.legend[2].label`**

- Old: 0–1 Dora vs Dealer (Marginal EV: Fold!)
- New: 0–1 Dora vs Dealer (Marginal EV: Fold)

**`.chart.svg.groups[1].rows[0].tag`**

- Old: EV +57 (Marginal!)
- New: EV +57 (Marginal)

**`.chart.svg.groups[1].rows[2].tag`**

- Old: EV +1,014 pts!
- New: EV +1,014 pts

**`.chart.svg.groups[1].rows[3].tag`**

- Old: EV +694 pts!
- New: EV +694 pts

**`.chart.svg.footnote`**

- Old: Dealer Riichi halves generic push EV (+240 vs +500) and kills 0–1 Dora pushes (+57 pts), but 3–4 Dora Mangan + 13-ukeire double-ryanmen on a 2-out terminal 9p still crushes Dealer Ippatsu!
- New: Dealer Riichi halves generic push EV (+240 vs +500) and reduces 0–1 Dora pushes to +57 pts, but 3–4 Dora Mangan + 13-ukeire double-ryanmen on a 2-out terminal 9p still beats Dealer Ippatsu.

**`.chart.table_rule`**

- Old: Against Dealer Ippatsu, fold cheap 0–1 Dora 1-shanten (+57 pts marginal), but PUSH 2–4 Dora true-wide double-ryanmen (5+ avg wait) on a moderate cut (+694 to +1,014 pts EV)!
- New: Against Dealer Ippatsu, fold cheap 0–1 Dora 1-shanten (+57 pts marginal), but push 2–4 Dora true-wide double-ryanmen (5+ avg wait) on a moderate cut (+694 to +1,014 pts EV).

**`.cheatsheet.rule`**

- Old: True-wide 1-shanten (5+ avg projected wait, 2+ dora, moderate cut): PUSH.
- New: True-wide 1-shanten (5+ avg projected wait, 2+ dora, moderate cut): push.

## WWYD 79 (q58_first_tsumogiri_riichi_push)

19 changes

**`.meta.title`**

- Old: First Tsumogiri Riichi: Attack, Don’t Freeze
- New: First Tsumogiri Riichi: Attack, Don't Freeze

**`.question.brief[1]`**

- Old: Kamicha (East Dealer, 1st, 27,900) declared a FIRST tsumogiri Riichi (*1p, Turn 7) after 4 straight tsumogiri (9p → P → S → *1p) and 3 more tsumogiri since.
- New: Kamicha (East Dealer, 1st, 27,900) declared a first tsumogiri Riichi (*1p, Turn 7) after 4 straight tsumogiri (9p → Wh → S → *1p) and 3 more tsumogiri since.

**`.question.guided_focus.tag`**

- Old: FIRST TSUMOGIRI RIICHI (NOT A CHASE!)
- New: FIRST TSUMOGIRI RIICHI (NOT A CHASE)

**`.question.guided_hint`**

- Old: Notice Kamicha is the FIRST Riichi, NOT a chase Riichi! How strong is a First tsumogiri Riichi compared to a Chase tsumogiri Riichi?
- New: Notice Kamicha is the first Riichi, not a Chase Riichi. How strong is a First tsumogiri Riichi compared to a Chase tsumogiri Riichi?

**`.reveal.verdict_headline`**

- Old: B: Push 3p & Chase Riichi (5,200+ Ryanmen!)
- New: B: Push 3p & Chase Riichi (5,200+ Ryanmen)

**`.reveal.verdict_sub`**

- Old: FIRST tsumogiri Riichi is weak: only 24.1% ryanmen, 39.1% kara-dama, 11.0% 4+ han (vs 26.4% on Chase)!
- New: First tsumogiri Riichi is weak: only 24.1% ryanmen, 39.1% kara-dama, 11.0% 4+ han (vs 26.4% on Chase).

**`.reveal.trap_label`**

- Old: A (Fold 2m): confuses a weak FIRST tsumogiri Riichi with a 4+ han CHASE tsumogiri monster and surrenders a 5,200+ ryanmen!
- New: A (Fold 2m): confuses a weak first tsumogiri Riichi with a 4+ han chase tsumogiri Riichi and gives up a 5,200+ ryanmen

**`.reveal.spotlights[0].title`**

- Old: First vs. Chase Tsumogiri: Night-and-Day Split!
- New: First vs. Chase Tsumogiri: A Clear Split

**`.reveal.spotlights[0].body`**

- Old: In Houou, a FIRST tsumogiri Riichi (n=94,700) is only 24.09% ryanmen (vs 42.01% tedashi first) and 39.14% no-yaku kara-dama, with just 11.03% 4+ han prior dama (less than HALF of Chase tsumogiri’s 26.37%)!
- New: In Houou, a first tsumogiri Riichi (n=94,700) is only 24.09% ryanmen (vs 42.01% tedashi first) and 39.14% no-yaku kara-dama, with just 11.03% 4+ han prior Dama (less than half of Chase tsumogiri's 26.37%).

**`.reveal.spotlights[1].body`**

- Old: Why did East Dealer Kamicha delay before declaring First tsumogiri Riichi? Waiting to improve a bad 0-yaku shape: here a single-tile 5s kanchan with 0 yaku!
- New: Why did East Dealer Kamicha delay before declaring First tsumogiri Riichi? Waiting to improve a bad 0-yaku shape: here a single-tile 5s kanchan with 0 yaku.

**`.reveal.spotlights[2].body`**

- Old: With a 7-live-out 3m–6m ryanmen worth 5,200+ (3 han 40 fu before Tsumo/Ippatsu) and no Dama yaku, pushing 3p in B (Chase Riichi) crushes folding genbutsu A (2m), even against an East Dealer First tsumogiri Riichi.
- New: With a 7-live-out 3m–6m ryanmen worth 5,200+ (3 han 40 fu before Tsumo/Ippatsu) and no Dama yaku, pushing 3p in B (Chase Riichi) beats folding genbutsu A (2m), even against an East Dealer First tsumogiri Riichi.

**`.reveal.hidden_hands[0].value_badge`**

- Old: 0-yaku single-tile 5s kanchan: classic weak First tsumogiri profile!
- New: 0-yaku single-tile 5s kanchan: classic weak First tsumogiri profile

**`.reveal.outcome_text`**

- Old: Player recognized the First (not Chase) tsumogiri profile, chased Riichi by pushing 3p cleanly, and hit an Ippatsu Tsumo on 6m for an 8,000-pt Mangan (Riichi, Ippatsu, Tsumo, Aka 2, +9,000 net with sticks)!
- New: Player recognized the First (not Chase) tsumogiri profile, chased Riichi by pushing 3p cleanly, and won by Tsumo on 6m with Ippatsu for an 8,000-pt Mangan (Riichi, Ippatsu, Tsumo, Aka 2, +9,000 net with sticks).

**`.chart.slide_title`**

- Old: First vs. Chase Tsumogiri Riichi: First Is 24% Ryanmen & 39% Kara-Dama, Not a Monster
- New: First vs. Chase Tsumogiri Riichi: First Is 24% Ryanmen & 39% Kara-Dama, Not a Strong Hand

**`.chart.svg.groups[0].rows[0].tag`**

- Old: 2.4× LESS than Chase
- New: 2.4× lower than Chase

**`.chart.svg.footnote`**

- Old: Never lump First and Chase tsumogiri together: First is mostly bad-wait kara-dama (24% ryanmen); Chase is 64–69% prior dama.
- New: Never lump First and Chase tsumogiri together: First is mostly bad-wait kara-dama (24% ryanmen); Chase is 64–69% prior Dama.

**`.chart.table_rule`**

- Old: Push good ryanmen tenpai confidently against a FIRST tsumogiri Riichi (only 24% ryanmen, ~40% kara-dama): save your fear for a CHASE tsumogiri Riichi!
- New: Push good ryanmen tenpai confidently against a first tsumogiri Riichi (only 24% ryanmen, ~40% kara-dama): save your fear for a chase tsumogiri Riichi.

**`.chart.caveat`**

- Old: First tsumogiri Riichi still has a 42.7% win rate and +2,482 EV overall: chase with strong 3,900–5,200+ good-wait tenpai (even vs. Dealer), not junk 1-han bad waits or 2-shanten hands.
- New: First tsumogiri Riichi still has a 42.7% win rate and +2,482 EV overall: chase with strong 3,900–5,200+ good-wait tenpai (even vs. Dealer), not weak 1-han bad waits or 2-shanten hands.

**`.cheatsheet.rule`**

- Old: FIRST tsumogiri Riichi = only 24% ryanmen & ~40% kara-dama; attack with strong tenpai.
- New: First tsumogiri Riichi = only 24% ryanmen & ~40% kara-dama; attack with strong tenpai.

## WWYD 80 (q73_early_sotogawa_1shanten_push)

37 changes

**`.meta.title`**

- Old: Early Sotogawa +12 Ukeire Push (17 Ukeire!)
- New: Early Sotogawa +12 Ukeire Push (17 Ukeire)

**`.meta.difficulty_reason`**

- Old: 2-way South 1 push/fold tradeoff: Turn 5 7p tedashi halves 8p risk while jumping ukeire +12 (5 to 17 wide) with 2 Dora.
- New: 2-way South 1 push/fold tradeoff: Turn 5 7p tedashi halves 8p risk while raising ukeire +12 (5 to 17 wide) with 2 Dora.

**`.question.brief[0]`**

- Old: South 1, Turn 9 (37 live tiles left). In a balanced table (East Dealer 3rd at 22,200 vs 21,200/24,100/31,500) holding 2 Dora (2s, 2s), Player draws 5p against 4th-place Shimocha’s Ippatsu-LIVE Riichi (*1s).
- New: South 1, Turn 9 (37 live tiles left). In a balanced table (East Dealer 3rd at 22,200 vs 21,200/24,100/31,500) holding 2 Dora (2s, 2s), Player draws 5p against 4th-place Shimocha's Ippatsu-live Riichi (*1s).

**`.question.brief[1]`**

- Old: Look at Shimocha’s pond: Turn 5 7p tedashi makes outer 8p classic EARLY SOTOGAWA, while that same 7p is 100% genbutsu!
- New: Look at Shimocha's pond: Turn 5 7p tedashi makes outer 8p classic early sotogawa, while that same 7p is 100% genbutsu.

**`.question.brief[2]`**

- Old: Cutting genbutsu 7p keeps 1-shanten at only 5 ukeire (8p×2, 5s×3); pushing early-sotogawa 8p jumps to 17 ukeire (+12 extra draws into 16+ wide!). Do you cut safe 7p or push early-sotogawa 8p?
- New: Cutting genbutsu 7p keeps 1-shanten at only 5 ukeire (8p×2, 5s×3); pushing early-sotogawa 8p raises it to 17 ukeire (+12 extra draws into 16+ wide). Do you cut safe 7p or push early-sotogawa 8p?

**`.question.guided_focus.tag`**

- Old: SHIMOCHA T5 7p TEDASHI -> 8p IS EARLY SOTOGAWA (+12 UKEIRE!)
- New: SHIMOCHA T5 7p TEDASHI -> 8p IS EARLY SOTOGAWA (+12 UKEIRE)

**`.question.guided_hint`**

- Old: Both 7p and 8p keep 2 Dora and 1-shanten, but 8p adds +12 ukeire (5 → 17 wide!) while T5 7p tedashi cuts 8p’s deal-in risk in HALF!
- New: Both 7p and 8p keep 2 Dora and 1-shanten, but 8p adds +12 ukeire (5 → 17 wide) while T5 7p tedashi cuts 8p's deal-in risk in half.

**`.question.options[0].subtitle`**

- Old: +12 ukeire (17 total) · T5 7p halves risk!
- New: +12 ukeire (17 total) · T5 7p halves risk

**`.reveal.verdict_headline`**

- Old: A: Push Early-Sotogawa 8p (+12 Ukeire Into 17 Wide!)
- New: A: Push Early-Sotogawa 8p (+12 Ukeire Into 17 Wide)

**`.reveal.verdict_sub`**

- Old: Early inside tedashi (T5 7p) slashes deal-in in HALF (9.26% → 4.39%) while +4+ ukeire gains +6.75 pp wins!
- New: Early inside tedashi (T5 7p) halves deal-in (9.26% → 4.39%) while +4+ ukeire gains +6.75 pp wins.

**`.reveal.trap_label`**

- Old: B (Cut genbutsu 7p): collapses ukeire from 17 down to 5 with 2 Dora in hand when early-sotogawa 8p is half-risk!
- New: B (Cut genbutsu 7p): lowers ukeire from 17 down to 5 with 2 Dora in hand when early-sotogawa 8p is half-risk

**`.reveal.spotlights[0].title`**

- Old: Turn 5 Inside 7p Tedashi Halves 8p’s Deal-In Risk!
- New: Turn 5 Inside 7p Tedashi Halves 8p's Deal-In Risk

**`.reveal.spotlights[0].body`**

- Old: When a Riichi player tedashi-discards an inside tile (7p) on Turns 1–6, pushing the outside 8p/9p for +4+ ukeire cuts deal-in in HALF across every room: Houou 9.26% → 4.39% (−4.87 pp), Throne 9.64% → 4.51%, Jade 9.83% → 4.24%!
- New: When a Riichi player discards an inside tile (7p) tedashi on Turns 1–6, pushing the outside 8p/9p for +4+ ukeire halves deal-in across every room: Houou 9.26% → 4.39% (−4.87 pp), Throne 9.64% → 4.51%, Jade 9.83% → 4.24%.

**`.reveal.spotlights[1].title`**

- Old: +12 Extra Ukeire (5 → 17 Wide) With 2 Dora + Dealer EV!
- New: +12 Extra Ukeire (5 → 17 Wide) With 2 Dora + Dealer EV

**`.reveal.spotlights[1].body`**

- Old: Cutting 8p keeps 55667p 22335s (4p×4, 7p×2, 2s×2, 3s×2, 4s×4, 5s×3 = 17 ukeire!): leaping past 16+ wide where early-sotogawa +4+ pushes deliver +6.75 pp wins (Houou) and +5.04 pp (Jade)!
- New: Cutting 8p keeps 55667p 22335s (4p×4, 7p×2, 2s×2, 3s×2, 4s×4, 5s×3 = 17 ukeire): moving past 16+ wide where early-sotogawa +4+ pushes deliver +6.75 pp wins (Houou) and +5.04 pp (Jade).

**`.reveal.spotlights[2].title`**

- Old: Zero-Gain Contrast: ONLY Push Sotogawa When It Adds Real Ukeire!
- New: Zero-Gain Contrast: Only Push Sotogawa When It Adds Real Ukeire

**`.reveal.spotlights[2].body`**

- Old: Pushing an early-sotogawa tile for ZERO extra ukeire burns +6.5 to +16.2 pp deal-ins for negative win gain: the +12 ukeire surge and 2 Dora (not blind sotogawa) are what make 8p mandatory here!
- New: Pushing an early-sotogawa tile for zero extra ukeire adds +6.5 to +16.2 pp deal-ins for negative win gain: the +12 ukeire and 2 Dora (not blind sotogawa) are what make 8p mandatory here.

**`.reveal.hidden_hands[0].value_badge`**

- Old: Waiting on 5m kanchan: early-sotogawa 8p passes cleanly into Ippatsu!
- New: Waiting on 5m kanchan: early-sotogawa 8p passes cleanly into Ippatsu.

**`.reveal.outcome_text`**

- Old: Player pushed early-sotogawa 8p cleanly into Shimocha’s Ippatsu (keeping all 17 ukeire!), drew 4s on Turn 10 to reach Riichi on 4p–7p, and won a 12,000-pt Dealer Mangan Ron on 7p directly off Shimocha (Riichi, Ippatsu, Iipeikou, Dora 2, +13,000 net with sticks)!
- New: Player pushed early-sotogawa 8p cleanly into Shimocha's Ippatsu (keeping all 17 ukeire), drew 4s on Turn 10 to reach Riichi on 4p–7p, and won a 12,000-pt Dealer Mangan Ron on 7p directly off Shimocha (Riichi, Ippatsu, Iipeikou, Dora 2, +13,000 net with sticks).

**`.reveal.stat_preview.sub`**

- Old: Gains +6.75 pp wins (Houou) · Contrast: 0-extra-ukeire sotogawa push loses −6.21 pp wins!
- New: Gains +6.75 pp wins (Houou) · Contrast: 0-extra-ukeire sotogawa push loses −6.21 pp wins

**`.chart.slide_title`**

- Old: Early Sotogawa 1-Shanten Push: Halves Deal-In Risk & Pays Off ONLY for +4+ Extra Ukeire
- New: Early Sotogawa 1-Shanten Push: Halves Deal-In Risk & Pays Off Only for +4+ Extra Ukeire

**`.chart.kpis[0].delta`**

- Old: −4.87 pp deal-in (HALF!)
- New: −4.87 pp deal-in (half)

**`.chart.kpis[0].sub`**

- Old: +4+ ukeire gains +6.75 pp wins (vs −6.21 pp at +0!)
- New: +4+ ukeire gains +6.75 pp wins (vs −6.21 pp at +0)

**`.chart.kpis[1].delta`**

- Old: −5.13 pp deal-in (HALF!)
- New: −5.13 pp deal-in (half)

**`.chart.kpis[1].sub`**

- Old: Early T1–6 inside tedashi slashes outer risk
- New: Early T1–6 inside tedashi lowers outer risk

**`.chart.kpis[2].delta`**

- Old: −5.59 pp deal-in (HALF!)
- New: −5.59 pp deal-in (half)

**`.chart.svg.legend[1].label`**

- Old: Early T1–6 Sotogawa (8p after T5 7p here!)
- New: Early T1–6 Sotogawa (8p after T5 7p here)

**`.chart.svg.groups[0].subtitle`**

- Old: Win gain +6.75 pp for +4+ ukeire (vs −6.21 pp / +12.76 pp pay if +0 ukeire!)
- New: Win gain +6.75 pp for +4+ ukeire (vs −6.21 pp / +12.76 pp pay if +0 ukeire)

**`.chart.svg.groups[0].rows[1].tag`**

- Old: −4.87 pp (HALF!)
- New: −4.87 pp (half)

**`.chart.svg.groups[1].subtitle`**

- Old: Identical >50% legal-ron drop
- New: Identical >50% legal-Ron drop

**`.chart.svg.groups[1].rows[1].tag`**

- Old: −5.13 pp!
- New: −5.13 pp

**`.chart.svg.groups[2].rows[1].tag`**

- Old: −5.59 pp!
- New: −5.59 pp

**`.chart.svg.footnote`**

- Old: Two conditions MUST hold together: (1) early T1–6 inside tedashi (halving risk), AND (2) +4+ real extra ukeire (never push sotogawa for +0 ukeire!).
- New: Two conditions must hold together: (1) early T1–6 inside tedashi (halving risk), and (2) +4+ real extra ukeire (never push sotogawa for +0 ukeire).

**`.chart.controls`**

- Old: 2024 closed 1-shanten vs. 1 paid Riichi where a genbutsu ALSO keeps 1-shanten: compares pushing an outer tile outside an early T1–6 inside tedashi adding +4+ ukeire vs. +0 extra ukeire.
- New: 2024 closed 1-shanten vs. 1 paid Riichi where a genbutsu also keeps 1-shanten: compares pushing an outer tile outside an early T1–6 inside tedashi adding +4+ ukeire vs. +0 extra ukeire.

**`.chart.table_rule`**

- Old: When holding a genbutsu that keeps 1-shanten AND an early-sotogawa outer tile (after T1–6 inside tedashi), push the sotogawa ONLY when it adds +4+ extra ukeire (especially into 16+ total with 2+ dora)!
- New: When holding a genbutsu that keeps 1-shanten and an early-sotogawa outer tile (after T1–6 inside tedashi), push the sotogawa only when it adds +4+ extra ukeire (especially into 16+ total with 2+ dora).

**`.chart.caveat`**

- Old: If the early-sotogawa cut adds ZERO extra ukeire ("just slightly cleaner shape"), ALWAYS cut the genbutsu instead (pushing burns +6.5 to +16.2 pp deal-ins for zero gain)!
- New: If the early-sotogawa cut adds zero extra ukeire ("just slightly cleaner shape"), always cut the genbutsu instead (pushing adds +6.5 to +16.2 pp deal-ins for zero gain).

**`.cheatsheet.rule`**

- Old: Early sotogawa 1-shanten push: YES for +4+ ukeire (halves risk); NO for +0 ukeire.
- New: Early sotogawa 1-shanten push: yes for +4+ ukeire (halves risk); no for +0 ukeire.

## WWYD 81 (q96_open_dora_threat_musuji_push)

22 changes

**`.meta.difficulty_reason`**

- Old: With 0 Dora and only a 6-live Chiitoitsu-only 1-shanten against a 3-meld 2+ visible-Dora open threat and zero genbutsu, retreating with 3p avoids feeding Shimocha's untouched souzu suit.
- New: With 0 Dora and only a 6-live Chiitoi-only 1-shanten against a 3-meld 2+ visible-Dora open threat and zero genbutsu, retreating with 3p avoids dealing into Shimocha's untouched Souzu suit.

**`.question.brief[0]`**

- Old: East Dealer in 3rd (17,700) with 0 Dora, drawing 6s for a 6-live Chiitoitsu 1-shanten.
- New: East Dealer in 3rd (17,700) with 0 Dora, drawing 6s for a 6-live Chiitoi 1-shanten.

**`.question.brief[1]`**

- Old: Shimocha (2nd, 20,600) has 3 melds with 2 visible Dora (Chi 4m0m6m + Pon C, W) and zero souzu cut.
- New: Shimocha (2nd, 20,600) has 3 melds with 2 visible Dora (Chi 4m0m6m + Pon Rd, W) and zero Souzu cut.

**`.question.guided_hint`**

- Old: Compare your 0-Dora 6-live Chiitoitsu 1-shanten against Shimocha's 2+ visible Dora and untouched souzu.
- New: Compare your 0-Dora 6-live Chiitoi 1-shanten against Shimocha's 2+ visible Dora and untouched Souzu.

**`.question.options[0].subtitle`**

- Old: Raw central musuji · 6 live outs (Chiitoitsu)
- New: Raw central musuji · 6 live outs (Chiitoi)

**`.question.options[1].subtitle`**

- Old: Raw 3/7 musuji · 6 live outs (Chiitoitsu)
- New: Raw 3/7 musuji · 6 live outs (Chiitoi)

**`.question.options[2].subtitle`**

- Old: Raw central musuji · 6 live outs (Chiitoitsu)
- New: Raw central musuji · 6 live outs (Chiitoi)

**`.question.options[3].subtitle`**

- Old: Avoids untouched souzu & central 4p vs 2+ Dora
- New: Avoids untouched Souzu & central 4p vs 2+ Dora

**`.reveal.verdict_headline`**

- Old: D: Fold 3p (Retreat From Untouched Souzu Into 2+ Dora Open Threat!)
- New: D: Fold 3p (Retreat From Untouched Souzu Into 2+ Dora Open Threat)

**`.reveal.verdict_sub`**

- Old: Visible Dora on a 2+ meld open threat slashes 1-shanten push EV by -713 to -953 pts (PF_H6: +306 -> -647 / -947 Houou), while A (4s) deals straight in!
- New: Visible Dora on a 2+ meld open threat lowers 1-shanten push EV by -713 to -953 pts (PF_H6: +306 -> -647 / -947 Houou), while option A (4s) deals in.

**`.reveal.trap_label`**

- Old: A (4s) deals straight into Shimocha's 3,900 shanpon, and B (7s) / C (4p) also risk raw central musuji for a 0-Dora 6-live Chiitoitsu!
- New: A (4s) deals into Shimocha's 3,900 shanpon, and B (7s) / C (4p) also risk raw central musuji for a 0-Dora 6-live Chiitoi.

**`.reveal.spotlights[0].title`**

- Old: 2+ Visible Dora + Pon C Slashes Push EV by Nearly 1,000 Pts
- New: 2+ Visible Dora + Pon Chun Lowers Push EV by Nearly 1,000 Pts

**`.reveal.spotlights[0].body`**

- Old: Shimocha's Chi 4m0m6m shows 2 visible Dora (4m + 0m) alongside Pon C and Pon W, with zero souzu discarded. In PF_H6 (Houou_7d8d), pushing 1_Good1Shanten drops from +306 EV (0 Dora) to -647 EV (2+ Dora), and 1_Std1Shanten drops to -947 all-round EV (-857 nf_ev)!
- New: Shimocha's Chi 4m0m6m shows 2 visible Dora (4m + 0m) alongside Pon Chun and Pon West, with zero Souzu discarded. In PF_H6 (Houou_7d8d), pushing 1_Good1Shanten drops from +306 EV (0 Dora) to -647 EV (2+ Dora), and 1_Std1Shanten drops to -947 all-round EV (-857 nf_ev).

**`.reveal.spotlights[1].title`**

- Old: A (4s), B (7s), and C (4p) Only Keep 6 Live Chiitoitsu Outs
- New: A (4s), B (7s), and C (4p) Only Keep 6 Live Chiitoi Outs

**`.reveal.spotlights[1].body`**

- Old: Because 2m2m2m locks standard shape, pushing A (4s), B (7s), or C (4p) only leaves a 0-Dora 6-live Chiitoitsu 1-shanten (two tiles) while cutting raw musuji -- and A (4s) immediately deals into Shimocha's 7m-4s shanpon!
- New: Because 2m2m2m locks standard shape, pushing A (4s), B (7s), or C (4p) only leaves a 0-Dora 6-live Chiitoi 1-shanten (two tiles) while cutting raw musuji -- and A (4s) immediately deals into Shimocha's 7m-4s shanpon.

**`.reveal.spotlights[2].body`**

- Old: Cutting D (3p) steps back to 2-shanten in pinzu (where Shimocha already cut 8p, 8p, 9p) while keeping 1s1s 2s2s intact instead of feeding live souzu (4s, 7s) or central 4p. Moreover, South 3's +2,800 cushion over 4th reinforces folding 3p rather than firing raw musuji into Shimocha's 2-Dora open hand.
- New: Cutting D (3p) steps back to 2-shanten in Pinzu (where Shimocha already cut 8p, 8p, 9p) while keeping 1s1s 2s2s intact instead of pushing live Souzu (4s, 7s) or central 4p. Moreover, South 3's +2,800 cushion over 4th reinforces folding 3p rather than pushing raw musuji into Shimocha's 2-Dora open hand.

**`.reveal.hidden_hands[0].value_badge`**

- Old: 3 han 30 fu (3,900, Chun + Dora 4m + Aka 0m) -- 4s deals straight in!
- New: 3 han 30 fu (3,900, Yakuhai Chun + Dora 4m + aka 0m) -- 4s deals in

**`.reveal.outcome_text`**

- Old: 7d Player retreated with 3p, dodging Shimocha's 4s Ron completely. Toimen later drew a Rinshan Tsumo on 5m (5,200), keeping Player ahead of 4th entering All-Last!
- New: 7d Player retreated with 3p, avoiding Shimocha's 4s Ron. Toimen later won by Rinshan Tsumo on 5m (5,200), keeping Player ahead of 4th entering All-Last.

**`.reveal.stat_preview.headline`**

- Old: PF_H6 Open Threat (2+ Melds): 0 Dora -> 2+ Dora Collapses Push EV (+306 -> -647 / -947 Houou)
- New: PF_H6 Open Threat (2+ Melds): 0 Dora -> 2+ Dora Lowers Push EV (+306 -> -647 / -947 Houou)

**`.chart.svg.footnote`**

- Old: Even 0_BadWait tenpai drops from +649 EV (0 Dora) to -106 EV (2+ Dora) in Houou_7d8d (n=25,720). With 0 genbutsu and a 0-Dora 6-live 1-shanten, do not feed central musuji into a 2+ Dora open hand.
- New: Even 0_BadWait tenpai drops from +649 EV (0 Dora) to -106 EV (2+ Dora) in Houou_7d8d (n=25,720). With 0 genbutsu and a 0-Dora 6-live 1-shanten, do not push central musuji into a 2+ Dora open hand.

**`.chart.table_rule`**

- Old: Against a 0-Dora 2-meld open hand, good 1-shanten pushes are +306 EV; once 2+ visible Dora appear on the melds, abandon weak 0-Dora 1-shanten hands and cut lowest-damage tiles instead of live central musuji.
- New: Against a 0-Dora 2-meld open hand, good 1-shanten pushes are +306 EV; once 2+ visible Dora appear on the melds, fold weak 0-Dora 1-shanten hands and cut lowest-damage tiles instead of live central musuji.

**`.cheatsheet.rule`**

- Old: Vs 2+ visible-Dora open threat: abandon weak 0-Dora 1-shanten; avoid untouched central musuji.
- New: Vs 2+ visible-Dora open threat: fold weak 0-Dora 1-shanten; avoid untouched central musuji.

## WWYD 82 (q74_only_one_genbutsu_depletion)

37 changes

**`.meta.title`**

- Old: The "Only One Genbutsu" Trap (49% Naked Next Turn)
- New: The "Only One Genbutsu" Trap (49% No Genbutsu Next Turn)

**`.meta.difficulty_reason`**

- Old: Multi-factor push/fold tradeoff: folding your only genbutsu on Turn 7 leaves you naked 49% of the time next turn while 8s Pon makes 9s one-chance.
- New: Multi-factor push/fold tradeoff: folding your only genbutsu on Turn 7 leaves you with no genbutsu 49% of the time next turn while 8s Pon makes 9s one-chance.

**`.question.brief[0]`**

- Old: East 4, Turn 7 (45 live tiles left!). Sitting 3rd as East Dealer (22,400) with Dora 5p, Player draws 3p for closed 3s–6s ryanmen tenpai against Kamicha’s early Ippatsu-LIVE Riichi (*2p).
- New: East 4, Turn 7 (45 live tiles left). Sitting 3rd as East Dealer (22,400) with Dora 5p, Player draws 3p for closed 3s–6s ryanmen tenpai against Kamicha's early Ippatsu-live Riichi (*2p).

**`.question.brief[1]`**

- Old: Check Player's genbutsu count against Kamicha: you hold EXACTLY ONE genbutsu tile (2p), and cutting 2p breaks tenpai! Meanwhile, 1st-place Toimen (36,400) has 2 open melds (Pon C and Pon 8s), creating a multi-threat table while making outer terminal 9s ONE-CHANCE.
- New: Check Player's genbutsu count against Kamicha: you hold exactly one genbutsu tile (2p), and cutting 2p breaks tenpai. Meanwhile, 1st-place Toimen (36,400) has 2 open melds (Pon Chun and Pon 8s), creating a multi-threat table while making outer terminal 9s one-chance.

**`.question.brief[2]`**

- Old: With 45 live draws still left and ONLY ONE genbutsu in hand, do you bail with 2p or chase Riichi cutting one-chance 9s?
- New: With 45 live draws still left and only one genbutsu in hand, do you fold with 2p or chase Riichi cutting one-chance 9s?

**`.question.guided_focus.tag`**

- Old: ONLY 1 GENBUTSU (2p) · 45 DRAWS LEFT · 8s ×3 ONE-CHANCE 9s!
- New: ONLY 1 GENBUTSU (2p) · 45 DRAWS LEFT · 8s ×3 ONE-CHANCE 9s

**`.question.guided_hint`**

- Old: If you burn your ONLY genbutsu (2p) on Turn 7 to break Dealer ryanmen tenpai, how often are you completely OUT of genbutsu on Turn 8?!
- New: If you discard your only genbutsu (2p) on Turn 7 and break Dealer ryanmen tenpai, how often are you out of genbutsu on Turn 8?

**`.question.options[0].title`**

- Old: Fold your ONLY genbutsu 2p
- New: Fold your only genbutsu 2p

**`.question.options[0].subtitle`**

- Old: Breaks tenpai · 0 genbutsu left for Turn 8!
- New: Breaks tenpai · 0 genbutsu left for Turn 8

**`.question.options[1].subtitle`**

- Old: Dealer Dora 1 ryanmen 3s–6s (3× 8s out!)
- New: Dealer Dora 1 ryanmen 3s–6s (3× 8s out)

**`.reveal.verdict_headline`**

- Old: B: Push One-Chance 9s & Declare Chase Riichi!
- New: B: Push One-Chance 9s & Declare Chase Riichi

**`.reveal.verdict_sub`**

- Old: Cutting your ONLY genbutsu leaves you 100% naked on the VERY NEXT TURN 48%–49% of the time (vs 0.2% with 2)!
- New: Cutting the only genbutsu leaves Player with no genbutsu on the next turn 48%–49% of the time (vs 0.2% with 2).

**`.reveal.trap_label`**

- Old: A (Fold your only genbutsu 2p): destroys Dealer ryanmen tenpai only to be dry ~49% of the time on Turn 8!
- New: A (Fold your only genbutsu 2p): breaks Dealer ryanmen tenpai, then has no genbutsu ~49% of the time on Turn 8

**`.reveal.spotlights[0].title`**

- Old: Only ONE Genbutsu (*2p) = 49.09% Completely Naked on Turn 8!
- New: Only One Genbutsu (*2p) = 49.09% No Genbutsu on Turn 8

**`.reveal.spotlights[0].body`**

- Old: In Houou (n=11,007), players who fold their ONLY genbutsu wake up with ZERO genbutsu on the very next turn 49.09% of the time (Throne 47.59%, Jade 47.81%), vs. just 0.20% with 2 genbutsu, causing significantly higher LATER deal-ins to the SAME Riichi (+1.3 to +2.0 pp)!
- New: In Houou (n=11,007), players who fold their only genbutsu have zero genbutsu on the next turn 49.09% of the time (Throne 47.59%, Jade 47.81%), vs. 0.20% with 2 genbutsu, and later deal-ins to the same Riichi rise +1.3 to +2.0 pp.

**`.reveal.spotlights[1].title`**

- Old: Toimen’s 2 Open Melds & 8s Pon Make Terminal 9s One-Chance!
- New: Toimen's 2 Open Melds & 8s Pon Make Terminal 9s One-Chance

**`.reveal.spotlights[1].body`**

- Old: Alongside Kamicha's Riichi, 1st-place Toimen (36,400) holds 2 open melds (Pon C and Pon 8s) in a multi-threat spot (1 Riichi + 2-meld open hand). With three 8s already locked in Toimen's open Pon, only 1 copy of 8s remains live: drastically capping Kamicha's 7s8s → 6s–9s ryanmen risk on 9s!
- New: Alongside Kamicha's Riichi, 1st-place Toimen (36,400) holds 2 open melds (Pon Chun and Pon 8s) in a multi-threat spot (1 Riichi + 2-meld open hand). With three 8s already locked in Toimen's open Pon, only 1 copy of 8s remains live, limiting Kamicha's 7s8s → 6s–9s ryanmen risk on 9s.

**`.reveal.spotlights[2].title`**

- Old: Borderline Dealer Ryanmen Tips Cleanly From Fold → Chase NOW!
- New: Borderline Dealer Ryanmen Tips From Fold → Chase Now

**`.reveal.spotlights[2].body`**

- Old: When folding leaves you naked next turn with 45 tiles still left in the wall, pushing one-chance 9s for Dealer Riichi + Dora 1 (5p) on a live 3s–6s ryanmen is a massive EV swing!
- New: When folding leaves Player with no genbutsu next turn with 45 tiles still left in the wall, pushing one-chance 9s for Dealer Riichi + Dora 1 (5p) on a live 3s–6s ryanmen is the higher-EV play.

**`.reveal.hidden_hands[0].value_badge`**

- Old: One-chance 9s passes cleanly: Kamicha later feeds 6s to Player!
- New: One-chance 9s passes: Kamicha later deals in with 6s

**`.reveal.outcome_text`**

- Old: Dealer refused to burn their only genbutsu 2p on Turn 7, pushed one-chance 9s to declare Chase Riichi on 3s–6s, and WON a 3,900-pt Ron directly off Kamicha on 6s (Riichi, Dora 5p, Uradora)!
- New: Dealer kept their only genbutsu 2p on Turn 7, pushed one-chance 9s to declare Chase Riichi on 3s–6s, and won a 3,900-pt Ron off Kamicha on 6s (Riichi, Dora 5p, Ura-dora).

**`.reveal.stat_preview.headline`**

- Old: Empty of Genbutsu Next Turn: 49.09% (1 Genb) vs. 0.20% (2 Genb) in Houou!
- New: No Genbutsu Next Turn: 49.09% (Held 1) vs. 0.20% (Held 2) in Houou

**`.reveal.stat_preview.sub`**

- Old: Later deal-in to the SAME Riichi rises +1.49 pp Houou (2026) · +1.68 pp Throne · +1.30–1.97 pp Jade
- New: Later deal-in to the same Riichi rises +1.49 pp Houou (2026) · +1.68 pp Throne · +1.30–1.97 pp Jade

**`.chart.slide_title`**

- Old: The "Only One Genbutsu" Trap: 48–49% Naked Next Turn & Higher Later Deal-Ins to the Same Riichi
- New: The "Only One Genbutsu" Trap: 48–49% No Genbutsu Next Turn & Higher Later Deal-Ins to the Same Riichi

**`.chart.kpis[0].sub`**

- Old: 5,403 / 11,007 naked next turn (vs 34 / 16,848)
- New: 5,403 / 11,007 no genbutsu next turn (vs 34 / 16,848)

**`.chart.kpis[1].sub`**

- Old: 3,876 / 8,145 naked next turn (2026: +2.90 pp)
- New: 3,876 / 8,145 no genbutsu next turn (2026: +2.90 pp)

**`.chart.kpis[2].sub`**

- Old: 17,502 / 36,608 naked next turn (2024 & 2026)
- New: 17,502 / 36,608 no genbutsu next turn (2024 & 2026)

**`.chart.svg.title`**

- Old: Probability of Being Completely Out of Genbutsu on the VERY NEXT TURN (%) After Folding Tenpai
- New: Probability of Being Completely Out of Genbutsu on the Next Turn (%) After Folding Tenpai

**`.chart.svg.legend[0].label`**

- Old: Held ONLY 1 Genbutsu (Naked Next Turn!)
- New: Held Only 1 Genbutsu (No Genbutsu Next Turn)

**`.chart.svg.groups[0].subtitle`**

- Old: 1 genb n=11,007 vs 2 genb n=16,848 · Spare suji 1/9 fails to substitute (4.49% vs 4.53%)
- New: 1 genbutsu n=11,007 vs 2 genbutsu n=16,848 · Spare suji 1/9 fails to substitute (4.49% vs 4.53%)

**`.chart.svg.groups[0].rows[0].tag`**

- Old: Naked next turn!
- New: No genbutsu next turn

**`.chart.svg.groups[1].subtitle`**

- Old: 1 genb n=8,145 vs 2 genb n=13,176
- New: 1 genbutsu n=8,145 vs 2 genbutsu n=13,176

**`.chart.svg.groups[2].subtitle`**

- Old: 1 genb n=36,608 vs 2 genb n=57,282
- New: 1 genbutsu n=36,608 vs 2 genbutsu n=57,282

**`.chart.svg.footnote`**

- Old: A spare suji 1/9 does NOT substitute for a 2nd genbutsu (Houou 4.49% vs 4.53% later deal-in). Early/mid-game 1-genbutsu tenpai tips toward Push NOW!
- New: A spare suji 1/9 does not substitute for a 2nd genbutsu (Houou 4.49% vs 4.53% later deal-in). Early/mid-game 1-genbutsu tenpai tips toward Push now.

**`.chart.table_rule`**

- Old: When holding a borderline early/mid-game closed tenpai with ONLY ONE genbutsu (and a reasonable push), tip toward Pushing/Chasing NOW, folding leaves you naked ~49% of the time on the very next turn!
- New: When holding a borderline early/mid-game closed tenpai with only one genbutsu (and a reasonable push), tip toward pushing/chasing now: folding leaves you with no genbutsu ~49% of the time on the next turn.

**`.chart.caveat`**

- Old: With a truly junk 1,300 bad-wait hand facing a raw central 4/5/6 or dora push in South 4 with a big lead, folding your 1 genbutsu can still beat instant Ippatsu suicide.
- New: With a truly junk 1,300 bad-wait hand facing a raw central 4/5/6 or dora push in South 4 with a big lead, folding your 1 genbutsu can still beat an instant Ippatsu deal-in.

**`.cheatsheet.rule`**

- Old: Only 1 genbutsu in early/mid tenpai: 49% naked next turn; tip borderline hands to PUSH!
- New: Only 1 genbutsu in early/mid tenpai: 49% no genbutsu next turn; tip borderline hands to push.

## WWYD 83 (q70_smaller_push_ryanmen_route)

30 changes

**`.question.brief[0]`**

- Old: East 4, 2 Honba, Turn 6 (46 left). Leading 1st (37,300) with 2 Aka Dora (0p, 0s), Player draws 4p against Kamicha’s Ippatsu-LIVE Riichi (*9m).
- New: East 4, 2 Honba, Turn 6 (46 left). Leading 1st (37,300) with 2 aka dora (0p, 0s), Player draws 4p against Kamicha's Ippatsu-live Riichi (*9m).

**`.question.brief[1]`**

- Old: Genbutsu 7p drops to 2-shanten. Two 1-shanten push cuts both keep both Aka Dora: widest cut 7m (14 ukeire, raw unrestricted musuji!) vs. smaller push 4p (12 ukeire, ONLY 2 fewer ukeire, 100% NAKASUJI against Kamicha’s 1p & 7p!).
- New: Genbutsu 7p drops to 2-shanten. Two 1-shanten push cuts both keep both aka dora: widest cut 7m (14 ukeire, raw unrestricted musuji) vs. smaller push 4p (12 ukeire, only 2 fewer ukeire, 100% nakasuji against Kamicha's 1p & 7p).

**`.question.guided_focus.tag`**

- Old: KAMICHA POND HAS 1p AND 7p → 4p IS 100% SUJI!
- New: KAMICHA POND HAS 1p AND 7p → 4p IS 100% SUJI

**`.question.guided_hint`**

- Old: Giving up just 2 ukeire (14 → 12) swaps a raw musuji (7m) for a double-suji (4p, zero unrestricted ryanmen!). How much does that slash deal-in risk vs. win rate?
- New: Giving up just 2 ukeire (14 → 12) swaps a raw musuji (7m) for a double-suji (4p, zero unrestricted ryanmen). How much does that lower deal-in risk vs. win rate?

**`.question.options[0].subtitle`**

- Old: Raw musuji into Ippatsu!
- New: Raw musuji into Ippatsu

**`.question.options[2].subtitle`**

- Old: −2 ukeire · 100% suji (1p & 7p in pond!)
- New: −2 ukeire · 100% suji (1p & 7p in pond)

**`.reveal.verdict_headline`**

- Old: C: Smaller Push Suji 4p (Cuts Deal-In Risk in HALF for Just 2 Ukeire!)
- New: C: Smaller Push Suji 4p (Halves Deal-In Risk for Just 2 Ukeire)

**`.reveal.verdict_sub`**

- Old: Trading 1–3 ukeire for ryanmen protection slashes deal-in risk 11.38% → 5.63% (−5.75 pp) for only −1.79 pp wins!
- New: Trading 1–3 ukeire for ryanmen protection lowers deal-in risk 11.38% → 5.63% (−5.75 pp) for only −1.79 pp wins.

**`.reveal.trap_label`**

- Old: A (Push max-ukeire 7m): DEALS STRAIGHT INTO KAMICHA’S 4m–7m IPPATSU!
- New: A (Push max-ukeire 7m): deals into Kamicha's 4m–7m Ippatsu.

**`.reveal.spotlights[0].title`**

- Old: 1p (T4) + 7p (T5) Make 4p 100% Nakasuji!
- New: 1p (T4) + 7p (T5) Make 4p 100% Nakasuji

**`.reveal.spotlights[0].body`**

- Old: Both ryanmen directions on 4p are blocked (1p–4p AND 4p–7p). Across 59,607 Houou pairs, trading 1–3 ukeire for ryanmen protection slashes deal-in risk in HALF: 11.38% → 5.63% (−5.75 pp)!
- New: Both ryanmen directions on 4p are blocked (1p–4p and 4p–7p). Across 59,607 Houou pairs, trading 1–3 ukeire for ryanmen protection halves deal-in risk: 11.38% → 5.63% (−5.75 pp).

**`.reveal.spotlights[1].title`**

- Old: You Lose Only 2 Tiny Draws (1× 4p, 1× 1s): Avg Wait Even Rises!
- New: Only 2 Draws Lost (1× 4p, 1× 1s): Avg Wait Even Rises

**`.reveal.spotlights[1].body`**

- Old: Cutting 4p keeps the full 3p–6p ryanmen + 2m kanchan (12 ukeire, avg projected wait ticks UP 5.14 → 5.33!), costing less than 2 pp of wins (−1.79 pp Houou) while saving −5.05 pp in actual deal-ins! Meanwhile, B (Fold genbutsu 7p) drops a 2-Aka-Dora (0p, 0s) 12-ukeire 1-shanten to 2-shanten on Turn 6 (46 left), giving up huge EV when C (4p) already cuts risk in half.
- New: Cutting 4p keeps the full 3p–6p ryanmen + 2m kanchan (12 ukeire, avg projected wait rises 5.14 → 5.33), costing less than 2 pp of wins (−1.79 pp Houou) while saving −5.05 pp in actual deal-ins. Meanwhile, B (Fold genbutsu 7p) drops a 2-aka-dora (0p, 0s) 12-ukeire 1-shanten to 2-shanten on Turn 6 (46 left), giving up EV when C (4p) already halves the risk.

**`.reveal.spotlights[2].title`**

- Old: Raw Musuji 7m Walks Straight Into Kamicha’s 4m–7m Ippatsu!
- New: Raw Musuji 7m Walks Into Kamicha's 4m–7m Ippatsu

**`.reveal.spotlights[2].body`**

- Old: Kamicha’s Riichi tile was *9m (NOT suji for 7m!), leaving 4m–7m completely open, pushing max-ukeire 7m deals in on Turn 6 Ippatsu!
- New: Kamicha's Riichi tile was *9m (not suji for 7m), leaving 4m–7m open; pushing max-ukeire 7m deals in on Turn 6 Ippatsu.

**`.reveal.hidden_hands[0].value_badge`**

- Old: Suji 4p passes cleanly! Max-ukeire 7m deals straight into Ippatsu!
- New: Suji 4p passes cleanly. Max-ukeire 7m deals into Ippatsu.

**`.reveal.outcome_text`**

- Old: 8d Player took the textbook Smaller Push 4p (100% suji vs Kamicha AND genbutsu vs Dealer!), dodging Kamicha’s 4m–7m Ippatsu! (When Player drew 2m next turn for tenpai and finally cut 7m, Kamicha indeed Ronned 7m, proving 4p saved an instant Turn-6 Ippatsu bomb!)
- New: 8d Player took the Smaller Push 4p (100% suji vs Kamicha and genbutsu vs Dealer), avoiding Kamicha's 4m–7m Ippatsu. (When Player drew 2m next turn for tenpai and then cut 7m, Kamicha won by Ron on 7m, so 4p had avoided a Turn-6 Ippatsu deal-in.)

**`.reveal.stat_preview.sub`**

- Old: Matched play: Deal-ins drop −5.05 to −7.08 pp while wins drop only −1.79 to −2.99 pp!
- New: Matched play: deal-ins drop −5.05 to −7.08 pp while wins drop only −1.79 to −2.99 pp

**`.chart.kpis[0].delta`**

- Old: −5.75 pp deal-in (HALF!)
- New: −5.75 pp deal-in (half)

**`.chart.kpis[1].delta`**

- Old: −5.66 pp deal-in (HALF!)
- New: −5.66 pp deal-in (half)

**`.chart.kpis[2].delta`**

- Old: −5.70 pp deal-in (HALF!)
- New: −5.70 pp deal-in (half)

**`.chart.svg.legend[1].label`**

- Old: Smaller Push (−1..3 Ukeire · Suji/Kabe/1-Ch)
- New: Smaller Push (−1..3 · Suji/Kabe/One-Chance)

**`.chart.svg.groups[0].rows[1].tag`**

- Old: −5.75 pp (HALF!)
- New: −5.75 pp (half)

**`.chart.svg.groups[1].rows[1].tag`**

- Old: −5.66 pp!
- New: −5.66 pp

**`.chart.svg.groups[2].subtitle`**

- Old: 2026 matched play: −7.82 pp deal-in (+0.16 pp win!)
- New: 2026 matched play: −7.82 pp deal-in (+0.16 pp win)

**`.chart.svg.groups[2].rows[1].tag`**

- Old: −5.70 pp!
- New: −5.70 pp

**`.chart.svg.footnote`**

- Old: Huge 3:1 trade-off: giving up 1–3 ukeire to remove a live ryanmen direction saves ~5–7 pp deal-in for <2–3 pp win loss.
- New: 3:1 trade-off: giving up 1–3 ukeire to remove a live ryanmen direction saves ~5–7 pp deal-in for <2–3 pp win loss.

**`.chart.table_rule`**

- Old: When pushing a valuable closed 1-shanten, HAPPILY sacrifice 1–3 ukeire if the alternative cut gains real ryanmen protection (suji, kabe, or one-chance)!
- New: When pushing a valuable closed 1-shanten, give up 1–3 ukeire if the alternative cut gains real ryanmen protection (suji, kabe, or one-chance).

**`.chart.caveat`**

- Old: NEVER make this trade if the smaller cut has the SAME unrestricted ryanmen directions and only gives you +1/+2 extra self-copies!
- New: Never make this trade if the smaller cut has the same unrestricted ryanmen directions and only gives +1/+2 extra self-copies.

**`.cheatsheet.rule`**

- Old: 1-shanten push: gladly give up 1–3 ukeire for suji/kabe/1-chance (halves deal-in!).
- New: 1-shanten push: give up 1–3 ukeire for suji/kabe/one-chance (halves deal-in).

## WWYD 84 (q68_cheap_open_limited_push)

25 changes

**`.question.brief[0]`**

- Old: East 1, 3 Honba, 1 Riichi stick, Turn 13 (20 live tiles left). Tied at 21,500 with open 1s2s3s (Ittsu), Player draws 6p against Kamicha’s Riichi (*7m).
- New: East 1, 3 Honba, 1 Riichi stick, Turn 13 (20 live tiles left). Tied at 21,500 with open 1s2s3s (Ittsu), Player draws 6p against Kamicha's Riichi (*7m).

**`.question.brief[2]`**

- Old: Check BOTH ryanmen directions on 6p against Kamicha (3p in pond + Shimocha’s 7p Pon!). Do you fold genbutsu 7m or push 6p?
- New: Check both ryanmen directions on 6p against Kamicha (3p in pond + Shimocha's 7p Pon). Do you fold genbutsu 7m or push 6p?

**`.question.guided_focus.tag`**

- Old: CHECK 6p SAFETY: 3p SUJI + 7p ONE-CHANCE!
- New: CHECK 6p SAFETY: 3p SUJI + 7p ONE-CHANCE

**`.question.guided_hint`**

- Old: Kamicha discarded 3p (suji for 3p–6p), and Shimocha ponned 7p 7p 7p (one-chance for 6p–9p!). Is pushing a 1,000-pt 3-out open tenpai +EV when EVERY ryanmen on your discard is limited?
- New: Kamicha discarded 3p (suji for 3p–6p), and Shimocha called Pon on 7p (one-chance for 6p–9p). Is pushing a 1,000-pt 3-out open tenpai +EV when every ryanmen on your discard is limited?

**`.question.options[0].subtitle`**

- Old: 100% safe · abandon 1,000-pt bad wait
- New: 100% safe · gives up 1,000-pt bad wait

**`.question.options[1].title`**

- Old: Push 6p (All-Ryanmen-Limited!)
- New: Push 6p (All-Ryanmen-Limited)

**`.reveal.verdict_headline`**

- Old: B: Push 6p (All-Ryanmen-Limited Cheap Push = +496 to +781 EV!)
- New: B: Push 6p (All-Ryanmen-Limited Cheap Push = +496 to +781 EV)

**`.reveal.verdict_sub`**

- Old: When EVERY ryanmen on your discard is limited (suji/kabe/one-chance), even a ≤2,000 1–4 out open tenpai beats folding by +500–+780 pts!
- New: When every ryanmen on your discard is limited (suji/kabe/one-chance), even a ≤2,000 1–4 out open tenpai beats folding by +500–+780 pts.

**`.reveal.trap_label`**

- Old: A (Fold genbutsu 7m): leaves +500 to +780 EV (plus 1,900 stick/honba!) on the table!
- New: A (Fold genbutsu 7m): gives up +500 to +780 EV (plus 1,900 stick/honba)

**`.reveal.spotlights[1].title`**

- Old: High Ryanmen (7p8p → 6p–9p) Is Limited by 7p One-Chance!
- New: High Ryanmen (7p8p → 6p–9p) Is Limited by 7p One-Chance

**`.reveal.spotlights[1].body`**

- Old: Shimocha's open Pon of 7p 7p 7p leaves only 1 live 7p! With BOTH ryanmen limited, deal-in risk plunges from 11.6% → 4.5%–5.1% across all 3 rooms, making even a 1,000-pt 3-out push worth +496 to +781 pts over folding!
- New: Shimocha's open Pon of 7p 7p 7p leaves only 1 live 7p. With both ryanmen limited, deal-in risk falls from 11.6% → 4.5%–5.1% across all 3 rooms, making even a 1,000-pt 3-out push worth +496 to +781 pts over folding.

**`.reveal.spotlights[2].title`**

- Old: Plus 3 Honba + 1 Riichi Stick = 2,900 Effective Value!
- New: Plus 3 Honba + 1 Riichi Stick = 2,900 Effective Value

**`.reveal.spotlights[2].body`**

- Old: Even at base 1,000–2,000 pts, limited-ryanmen cheap pushes are strongly +EV; with 1,900 extra points on the table (and 20 draws left in the 17–32 window), pushing 6p is a slam dunk!
- New: Even at base 1,000–2,000 pts, limited-ryanmen cheap pushes are strongly +EV; with 1,900 extra points on the table (and 20 draws left in the 17–32 window), pushing 6p is clearly +EV.

**`.reveal.hidden_hands[0].value_badge`**

- Old: 6p passes cleanly! Kamicha draws 7s next cycle and feeds Player!
- New: 6p passes cleanly; Kamicha draws 7s next cycle and deals in

**`.reveal.outcome_text`**

- Old: Player pushed all-ryanmen-limited 6p cleanly into Kamicha’s Riichi, and on the VERY NEXT CYCLE Kamicha drew 7s and tossed 7s straight into Player’s 1,000-pt Ittsu Ron (+2,900 with stick & 3 honba)!
- New: Player pushed all-ryanmen-limited 6p cleanly into Kamicha's Riichi, and on the next cycle Kamicha drew 7s and discarded it into Player's 1,000-pt Ittsu Ron (+2,900 with stick & 3 honba).

**`.reveal.stat_preview.headline`**

- Old: Cheap Open Tenpai (≤2,000, 1–4 Outs, 17–32 Left): All-Ryanmen-Limited = +496 to +781 pts!
- New: Cheap Open Tenpai (≤2,000, 1–4 Outs, 17–32 Left): All-Ryanmen-Limited = +496 to +781 pts

**`.chart.slide_title`**

- Old: Cheap Open Tenpai (≤2,000, 1–4 Outs): All-Ryanmen-Limited Pushes Beat Folding by +450–+780 Pts!
- New: Cheap Open Tenpai (≤2,000, 1–4 Outs): All-Ryanmen-Limited Pushes Beat Folding by +450–+780 Pts

**`.chart.kpis[0].sub`**

- Old: 2024 +496 · 2025 +781 · 2026 +762 (vs −120 unr!)
- New: 2024 +496 · 2025 +781 · 2026 +762 (vs −120 unr)

**`.chart.svg.legend[0].label`**

- Old: All Ryanmen Limited (Suji / Kabe / 1-Chance)
- New: All Ryanmen Limited (Suji / Kabe / One-Chance)

**`.chart.svg.groups[0].subtitle`**

- Old: 2026 unrestricted flips negative (−120 pts) while limited hits +762 (+956 direct diff!)
- New: 2026 unrestricted turns negative (−120 pts) while limited hits +762 (+956 direct diff)

**`.chart.svg.groups[0].rows[2].tag`**

- Old: vs −120 unr!
- New: vs −120 unr

**`.chart.svg.footnote`**

- Old: Non-dora/non-aka suited pushes where every ryanmen is limited (suji, kabe, or one-chance) cut deal-in risk >2× and turn cheap open tenpai strongly +EV.
- New: Non-dora/non-aka suited pushes where every ryanmen is limited (suji, kabe, or one-chance) lower deal-in risk >2× and turn cheap open tenpai strongly +EV.

**`.chart.table_rule`**

- Old: Even with a cheap 1,000–2,000 pt bad-wait (1–4 out) open tenpai, PUSH when EVERY ryanmen on your discard is limited by suji, kabe, or one-chance!
- New: Even with a cheap 1,000–2,000 pt bad-wait (1–4 out) open tenpai, push when every ryanmen on your discard is limited by suji, kabe, or one-chance.

**`.chart.caveat`**

- Old: The moment your push is an unrestricted central musuji (especially with only 1–2 live outs or dora/aka 5), EV flips sharply negative: fold instead!
- New: The moment your push is an unrestricted central musuji (especially with only 1–2 live outs or dora/aka 5), EV turns sharply negative: fold instead.

**`.cheatsheet.rule`**

- Old: Cheap open tenpai (≤2,000, 1–4 outs) with ALL ryanmen limited: PUSH (+500–+780 EV).
- New: Cheap open tenpai (≤2,000, 1–4 outs) with all ryanmen limited: push (+500–+780 EV).

## WWYD 85 (q97_no_genbutsu_1shanten_sacrifice_ev)

19 changes

**`.meta.difficulty_reason`**

- Old: South 3 4-way 2,300-pt race vs Dealer Ippatsu with zero genbutsu/suji/kabe/safe honors: 20-live (16+ band) + 2 Aka Dora justifies outer 8s over narrowing central 6s/0p or breaking 9m.
- New: South 3 4-way 2,300-pt race vs Dealer Ippatsu with zero genbutsu/suji/kabe/safe honors: 20-live (16+ band) + 2 aka dora justifies outer 8s over narrowing central 6s/0p or breaking 9m.

**`.question.brief[1]`**

- Old: Player holds 2 Aka Dora (0p, 0s) in a closed 1-shanten, with ZERO genbutsu, ZERO suji, ZERO kabe/one-chance blocks, and ZERO honors against Kamicha.
- New: Player holds 2 aka dora (0p, 0s) in a closed 1-shanten, with zero genbutsu, zero suji, zero kabe/one-chance blocks, and zero honors against Kamicha.

**`.question.guided_hint`**

- Old: Check the ukeire jump (9-12 live vs 20 live in the 16+ band), the 2 Aka Dora value, and whether narrowing/breaking onto central 6s/0p or raw 9m actually buys safety.
- New: Check the ukeire jump (9-12 live vs 20 live in the 16+ band), the 2 aka dora value, and whether narrowing/breaking onto central 6s/0p or raw 9m actually buys safety.

**`.question.options[0].subtitle`**

- Old: Raw 2/8 musuji · keeps 2 Aka Dora & Pinfu shape
- New: Raw 2/8 musuji · keeps 2 aka dora & Pinfu shape

**`.question.options[2].title`**

- Old: Dump aka 0p (11 raw / 9 live ukeire)
- New: Cut aka 0p (11 raw / 9 live ukeire)

**`.question.options[2].subtitle`**

- Old: Raw 4/5/6 musuji · burns Aka Dora & drops to 1-10 band
- New: Raw 4/5/6 musuji · loses aka dora & drops to 1-10 band

**`.reveal.verdict_headline`**

- Old: A: Push Outer 8s (20 Live Ukeire + 2 Aka Dora Beats Narrowing or Breaking!)
- New: A: Push Outer 8s (20 Live Ukeire + 2 aka dora Beats Narrowing or Breaking)

**`.reveal.verdict_sub`**

- Old: Jumping from low (1-10) to high (16+) ukeire triples the win-rate edge (+3.90 -> +10.42 pp Houou) while outer 8s avoids central 4/5/6 cuts B (6s) and C (0p)!
- New: Jumping from low (1-10) to high (16+) ukeire raises the win-rate edge (+3.90 -> +10.42 pp Houou) while outer 8s avoids the central 4/5/6 cuts of options B (6s) and C (0p).

**`.reveal.trap_label`**

- Old: B (6s) & C (0p) shed 8-12 ukeire while cutting riskier central 4/5/6 musuji, and D (9m) drops to 2-shanten without any genbutsu!
- New: B (6s) & C (0p) give up 8-12 ukeire while cutting riskier central 4/5/6 musuji, and D (9m) drops to 2-shanten without any genbutsu.

**`.reveal.spotlights[0].title`**

- Old: 23 Raw (20 Live) Ukeire + 2 Aka Dora in a 2,300-Pt South 3 Deadlock
- New: 23 Raw (20 Live) Ukeire + 2 aka dora in a 2,300-Pt South 3 Deadlock

**`.reveal.spotlights[0].body`**

- Old: Cutting A (8s) keeps 4m, 4p, 7p, 1s, 3s, 4s, 7s (20 live outs, 16+ band) plus 0p + 0s for a 3,900-8,000+ Pinfu hand. In Houou 2024 sacrifice (n=342,164), 16+ ukeire yields 13.34% raw win rate (+10.42 pp extra wins vs +14.51 pp extra deal-ins over genbutsu), more than double 1-10 ukeire (+3.90 pp)!
- New: Cutting A (8s) keeps 4m, 4p, 7p, 1s, 3s, 4s, 7s (20 live outs, 16+ band) plus 0p + 0s for a 3,900-8,000+ Pinfu hand. In Houou 2024 sacrifice (n=342,164), 16+ ukeire yields 13.34% raw win rate (+10.42 pp extra wins vs +14.51 pp extra deal-ins over genbutsu), more than double 1-10 ukeire (+3.90 pp).

**`.reveal.spotlights[1].title`**

- Old: Dealer Ippatsu Halves Generic 1-Shanten EV, But Score & Value Tip Push
- New: Dealer Ippatsu Nearly Doubles the 1-Shanten Loss, But Score & Value Tip Push

**`.reveal.spotlights[1].body`**

- Old: Kamicha's Dealer Riichi cuts generic 1_Good1Shanten EV from -749 (AtkChild) to -1,402 (AtkDealer, PF_H5 Houou_7d8d). Yet with 0 genbutsu, D (9m) still cuts a raw terminal musuji while ruining a 2-Aka 20-live hand at 25,500 vs 23,300-25,600.
- New: Kamicha's Dealer Riichi lowers a generic good-shape 1-shanten push from −749 EV (vs a non-dealer) to −1,402 EV (vs the Dealer, Houou 7d–8d). Yet with 0 genbutsu, D (9m) still cuts a raw terminal musuji while breaking a 2-aka-dora 20-live hand at 25,500 vs 23,300–25,600.

**`.reveal.spotlights[2].body`**

- Old: Both B (6s, 15 raw / 12 live, mid band) and C (0p, 11 raw / 9 live, low band) discard central 4/5/6 musuji -- strictly worse risk AND far fewer winning outs than outer 2/8 A (8s)!
- New: Both B (6s, 15 raw / 12 live, mid band) and C (0p, 11 raw / 9 live, low band) discard central 4/5/6 musuji -- strictly worse risk and far fewer winning outs than outer 2/8 A (8s).

**`.reveal.hidden_hands[0].value_badge`**

- Old: Outer 8s passes cleanly! Dealer waits on 3m-6m.
- New: Outer 8s passes cleanly. Dealer waits on 3m-6m.

**`.reveal.outcome_text`**

- Old: 8d Player pushed outer 8s cleanly into Dealer's Ippatsu, drew 0m next turn to reach Pinfu 4p-7p tenpai with 3 Aka Dora, and won a 7,700-pt Ron on 7p off Shimocha (8,700 with Riichi stick)!
- New: 8d Player pushed outer 8s cleanly into Dealer's Ippatsu, drew 0m next turn to reach Pinfu 4p-7p tenpai with 3 aka dora, and won a 7,700-pt Ron on 7p off Shimocha (8,700 with Riichi stick).

**`.reveal.stat_preview.headline`**

- Old: 1-Shanten Ukeire Ladder (Houou 2024): 16+ = +10.42 pp Wins vs 1-10 = +3.90 pp!
- New: 1-Shanten Ukeire Ladder (Houou 2024): 16+ = +10.42 pp Wins vs 1-10 = +3.90 pp

**`.chart.svg.footnote`**

- Old: Note: sacrifice measures push-minus-genbutsu pp deltas across ukeire bands (where genbutsu exists). With 0 genbutsu + 20 live ukeire + 2 Aka Dora, outer 8s beats shedding to 6s/0p or breaking 9m.
- New: Note: sacrifice measures push-minus-genbutsu pp deltas across ukeire bands (where genbutsu exists). With 0 genbutsu + 20 live ukeire + 2 aka dora, outer 8s beats discarding 6s/0p or breaking 9m.

**`.chart.table_rule`**

- Old: When holding zero genbutsu against Dealer Riichi in a tight South game, push the max-ukeire outer musuji (16+ ukeire + 2+ Dora) rather than shedding ukeire on central tiles or breaking into a blind 2-shanten musuji.
- New: When holding zero genbutsu against Dealer Riichi in a tight South game, push the max-ukeire outer musuji (16+ ukeire + 2+ Dora) rather than giving up ukeire on central tiles or breaking into a blind 2-shanten musuji.

## WWYD 86 (q63_fake_wide_1shanten_fold)

27 changes

**`.question.brief[0]`**

- Old: South 2, 1 Honba, Turn 8 (39 left). Narrowly leading 1st (26,400), Player faces Kamicha’s Ippatsu-LIVE Riichi (*8p) AND Toimen Dealer’s 2-meld open hand.
- New: South 2, 1 Honba, Turn 8 (39 left). Narrowly leading 1st (26,400), Player faces Kamicha's Ippatsu-live Riichi (*8p) and Toimen Dealer's 2-meld open hand.

**`.question.brief[2]`**

- Old: Look closely at what wait remains after your 12 improving draws, and compare safety against BOTH Kamicha and Toimen Dealer! Do you push or fold?
- New: Look closely at what wait remains after your 12 improving draws, and compare safety against both Kamicha and Toimen Dealer. Do you push or fold?

**`.question.guided_focus.tag`**

- Old: 12 UKEIRE, BUT CHECK YOUR PROJECTED WAIT!
- New: 12 UKEIRE, BUT CHECK YOUR PROJECTED WAIT

**`.question.guided_hint`**

- Old: Count how many copies of 7p, 8p, and 9p are ALREADY gone! On 11 of your 12 improving draws (1s/3s/4s/8s), how many live winning outs will your tenpai actually have?
- New: Count how many copies of 7p, 8p, and 9p are already gone. On 11 of your 12 improving draws (1s/3s/4s/8s), how many live winning outs will your tenpai actually have?

**`.question.options[3].subtitle`**

- Old: 3 out (1 live), NOT genbutsu vs. Toimen Dealer's 2 melds
- New: 3 out (1 live), not genbutsu vs. Toimen Dealer's 2 melds

**`.question.options[4].subtitle`**

- Old: 2 out (2 live), LIVE musuji vs. Toimen Dealer (Pon 2m)
- New: 2 out (2 live), live musuji vs. Toimen Dealer (Pon 2m)

**`.reveal.verdict_headline`**

- Old: B: Fold Genbutsu 9p (Avg Projected Wait Is Only 1.50 Outs!)
- New: B: Fold Genbutsu 9p (Avg Projected Wait Is Only 1.50 Outs)

**`.reveal.verdict_sub`**

- Old: Matched at 8–15 ukeire, hands averaging <3 projected outs gain only +2.0–4.4 pp wins: B (9p) beats D (8p) & E (3m) against Toimen Dealer!
- New: Matched at 8–15 ukeire, hands averaging <3 projected outs gain only +2.0–4.4 pp wins: B (9p) beats D (8p) & E (3m) against Toimen Dealer.

**`.reveal.trap_label`**

- Old: A/C (Push 6s or 3s): BOTH deal straight into Kamicha’s 3s–6s Ippatsu Riichi!
- New: A/C (Push 6s or 3s): both deal into Kamicha's 3s–6s Ippatsu Riichi.

**`.reveal.spotlights[0].title`**

- Old: Depleted 7p–8p–9p Leaves Only 1.50 Avg Live Outs!
- New: Depleted 7p–8p–9p Leaves Only 1.50 Avg Live Outs

**`.reveal.spotlights[0].body`**

- Old: All four 9p (2 pond + 2 hand) and three 8p (2 pond + 1 hand) are already visible! On 11 of your 12 improving draws (1s, 3s, 4s, 8s), you reach a miserable 1-live-out 8p wait: weighted avg = 1.50 copies (<3 avg live outs)!
- New: All four 9p (2 pond + 2 hand) and three 8p (2 pond + 1 hand) are already visible. On 11 of the 12 improving draws (1s, 3s, 4s, 8s), Player reaches a 1-live-out 8p wait: weighted avg = 1.50 copies (<3 avg live outs).

**`.reveal.spotlights[1].body`**

- Old: 9p sits in BOTH Kamicha’s (T8) and Toimen Dealer’s (T4) ponds AND is 4 out (0 live)! D (8p) is genbutsu to Kamicha & Shimocha (1 live, 7p 1-chance) but NOT genbutsu to Toimen’s 2-meld Dealer hand; E (3m) is genbutsu to Kamicha only (2 live) and live musuji into Toimen Dealer (Pon 2m, T8 1m)!
- New: 9p sits in both Kamicha's (T8) and Toimen Dealer's (T4) ponds and is 4 out (0 live). D (8p) is genbutsu to Kamicha & Shimocha (1 live, 7p one-chance) but not genbutsu to Toimen's 2-meld Dealer hand; E (3m) is genbutsu to Kamicha only (2 live) and live musuji into Toimen Dealer (Pon 2m, T8 1m).

**`.reveal.spotlights[2].title`**

- Old: Pushing Dora 6s Walks Into Kamicha’s 3s–6s Ippatsu
- New: Pushing Dora 6s Walks Into Kamicha's 3s–6s Ippatsu

**`.reveal.spotlights[2].body`**

- Old: Cutting raw central Dora 6s (or 3s) hands Kamicha an instant 12,000+ Haneman Ippatsu (Riichi, Ippatsu, Pinfu, Dora 6s, Aka 0m, Aka 0p)!
- New: Cutting raw central Dora 6s (or 3s) deals into Kamicha's 12,000+ Haneman Ippatsu (Riichi, Ippatsu, Pinfu, Dora 6s, aka 0m, aka 0p).

**`.reveal.hidden_hands[0].value_badge`**

- Old: 0m + 0p + Pinfu + Ippatsu: 6s deals into 12,000+ Haneman!
- New: 0m + 0p + Pinfu + Ippatsu: 6s deals into 12,000+ Haneman

**`.reveal.outcome_text`**

- Old: Player spotted the depleted 1.50-out projected wait and folded common genbutsu 9p, dodging Kamicha’s devastating 3s–6s Ippatsu Haneman! Shimocha dealt 5,800 into Dealer on the very next turn.
- New: Player spotted the depleted 1.50-out projected wait and folded common genbutsu 9p, avoiding Kamicha's 3s–6s Ippatsu Haneman. Shimocha dealt 5,800 into Dealer on the next turn.

**`.chart.slide_title`**

- Old: Same 8–15 Ukeire, Different Future: Avg Projected Wait <3 Halves Your Push Win Gain
- New: Same 8–15 Ukeire, Different Future: Avg Projected Wait <3 Halves the Push Win Gain

**`.chart.kpis[2].sub`**

- Old: 2026: −0.08 vs +7.83 pp (−7.91 pp!)
- New: 2026: −0.08 vs +7.83 pp (−7.91 pp)

**`.chart.svg.title`**

- Old: Extra Win Gain From Pushing 1-Shanten Minus Genbutsu (pp) at EXACTLY Matched 8–15 Ukeire
- New: Extra Win Gain From Pushing 1-Shanten Minus Genbutsu (pp) at Exactly Matched 8–15 Ukeire

**`.chart.svg.legend[1].label`**

- Old: Avg Projected Wait <3 Copies (Fake-Wide: Here!)
- New: Avg Projected Wait <3 Copies (Fake-Wide: This Hand)

**`.chart.svg.groups[0].rows[1].tag`**

- Old: −5.59 pp!
- New: −5.59 pp

**`.chart.svg.groups[0].rows[3].tag`**

- Old: −4.48 pp!
- New: −4.48 pp

**`.chart.svg.groups[1].rows[1].tag`**

- Old: −3.94 pp!
- New: −3.94 pp

**`.chart.svg.groups[2].rows[1].tag`**

- Old: −3.85 pp!
- New: −3.85 pp

**`.chart.svg.footnote`**

- Old: Even holding BOTH ukeire AND best tenpai wait (5–8 outs) identical, avg 5+ still beats 3–<5 by +1.7 to +3.2 pp in every room.
- New: Even holding both ukeire and best tenpai wait (5–8 outs) identical, avg 5+ still beats 3–<5 by +1.7 to +3.2 pp in every room.

**`.chart.table_rule`**

- Old: Before pushing a 10–14 ukeire 1-shanten against Riichi, check the AVERAGE live wait across all improving draws, if depleted blocks leave <3 avg outs, FOLD genbutsu!
- New: Before pushing a 10–14 ukeire 1-shanten against Riichi, check the average live wait across all improving draws; if depleted blocks leave <3 avg outs, fold genbutsu.

**`.cheatsheet.rule`**

- Old: Fake-wide 1-shanten (avg projected wait <3 outs): FOLD; half the win gain of 5+ wait.
- New: Fake-wide 1-shanten (avg projected wait <3 outs): fold; half the win gain of 5+ wait.

## WWYD 87 (q71_smaller_push_self_copy_trap)

30 changes

**`.meta.difficulty_reason`**

- Old: Three-way 1-shanten push/fold tradeoff from 4th: cutting 3s for 2 self-copies only saves -0.84 pp and throws away 3 vital ukeire compared to 7m.
- New: Three-way 1-shanten push/fold tradeoff from 4th: cutting 3s for 2 self-copies only saves -0.84 pp and gives up 3 ukeire compared to 7m.

**`.question.brief[0]`**

- Old: South 2, 2 Honba, Turn 8 (39 left). Deep in 4th (8,100) with Dora 1m ×2, Player draws 4m against Kamicha’s Ippatsu-LIVE Riichi (*3p).
- New: South 2, 2 Honba, Turn 8 (39 left). Deep in 4th (8,100) with Dora 1m ×2, Player draws 4m against Kamicha's Ippatsu-live Riichi (*3p).

**`.question.brief[1]`**

- Old: Genbutsu 8s drops to 2-shanten. Compare two 1-shanten pushes at the EXACT same rank distance from 5 (7 vs 3), BOTH with 1 unrestricted ryanmen (ZERO suji/kabe/one-chance on either!):
- New: Genbutsu 8s drops to 2-shanten. Compare two 1-shanten pushes at the exact same rank distance from 5 (7 vs 3), both with 1 unrestricted ryanmen (zero suji/kabe/one-chance on either):

**`.question.guided_focus.tag`**

- Old: 7m (15 UKE · 1 COPY) VS 3s (12 UKE · 2 COPIES): SAME RYANMEN!
- New: 7m (15 UKE · 1 COPY) VS 3s (12 UKE · 2 COPIES): SAME RYANMEN

**`.question.guided_hint`**

- Old: Neither 7m nor 3s is suji, kabe, or one-chance: BOTH face 1 full live ryanmen! How much deal-in risk do extra self-copies ALONE actually save?
- New: Neither 7m nor 3s is suji, kabe, or one-chance: both face 1 full live ryanmen. How much deal-in risk do extra self-copies alone actually save?

**`.question.options[1].subtitle`**

- Old: Abandon 2-Dora double-ryanmen from 8,100 in 4th
- New: Give up 2-Dora double-ryanmen from 8,100 in 4th

**`.question.options[2].subtitle`**

- Old: 1 ryanmen dir · keeps full 15-tile speed!
- New: 1 ryanmen dir · keeps full 15-tile speed

**`.reveal.verdict_headline`**

- Old: C: Discard 7m (Keep Full 15 Ukeire!)
- New: C: Discard 7m (Keep Full 15 Ukeire)

**`.reveal.verdict_sub`**

- Old: Same ryanmen directions + extra self-copies saves a tiny −0.84 pp (8.68% → 7.84%), NOT worth losing 3 ukeire!
- New: Same ryanmen directions + extra self-copies saves only −0.84 pp (8.68% → 7.84%), not worth losing 3 ukeire.

**`.reveal.trap_label`**

- Old: A (Cut pair-tile 3s): burns 3 ukeire (15 → 12) for a measly −0.84 pp safety gain!
- New: A (Cut pair-tile 3s): gives up 3 ukeire (15 → 12) for a −0.84 pp safety gain.

**`.reveal.spotlights[0].title`**

- Old: Self-Copies Alone Barely Move Deal-In Risk (−0.64 to −0.84 pp!)
- New: Self-Copies Alone Barely Move Deal-In Risk (−0.64 to −0.84 pp)

**`.reveal.spotlights[0].body`**

- Old: Unlike suji/kabe/one-chance (−5.75 pp!), cutting a musuji with extra self-copies but the SAME live ryanmen only reduces deal-in from 8.68% → 7.84% in Houou (n=26,137), 8.76% → 7.93% Throne, and 8.65% → 8.01% Jade!
- New: Unlike suji/kabe/one-chance (−5.75 pp), cutting a musuji with extra self-copies but the same live ryanmen only reduces deal-in from 8.68% → 7.84% in Houou (n=26,137), 8.76% → 7.93% Throne, and 8.65% → 8.01% Jade.

**`.reveal.spotlights[1].title`**

- Old: Cutting 3s Throws Away 3 Vital Improving Draws (15 → 12!)
- New: Cutting 3s Gives Up 3 Improving Draws (15 → 12)

**`.reveal.spotlights[1].body`**

- Old: Holding 2s 3s 3s keeps 1m (1) + 3s (2) as extra tenpai draws alongside 1s/4s/4p/7p (15 ukeire total). Breaking 3s dumps 3 draws while STILL exposing you to Kamicha’s full 4s5s → 3s–6s ryanmen!
- New: Holding 2s 3s 3s keeps 1m (1) + 3s (2) as extra tenpai draws alongside 1s/4s/4p/7p (15 ukeire total). Breaking 3s loses 3 draws while still exposing Player to Kamicha's full 4s5s → 3s–6s ryanmen.

**`.reveal.spotlights[2].body`**

- Old: C (7m) has only 1 ryanmen direction (56m, not 89m) while keeping full 15-tile speed (1m, 4p, 7p, 1s, 4s) for a 2-Dora comeback hand from 8,100 in 4th: far better than A (3s, −3 ukeire for −0.84 pp) and B (Fold genbutsu 8s, which drops a 2-Dora double-ryanmen 1-shanten to 2-shanten in deep 4th)!
- New: C (7m) has only 1 ryanmen direction (56m, not 89m) while keeping full 15-tile speed (1m, 4p, 7p, 1s, 4s) for a 2-Dora comeback hand from 8,100 in 4th: far better than A (3s, −3 ukeire for −0.84 pp) and B (Fold genbutsu 8s, which drops a 2-Dora double-ryanmen 1-shanten to 2-shanten in deep 4th).

**`.reveal.hidden_hands[0].value_badge`**

- Old: 7m passes cleanly! Player draws 1s next turn & chases Riichi!
- New: 7m passes. Player draws 1s next turn & declares Chase Riichi

**`.reveal.outcome_text`**

- Old: Player avoided the self-copy trap, kept all 15 ukeire by pushing 7m cleanly, drew 1s on the VERY NEXT TURN to declare Chase Riichi on 4p–7p, and Ronned Kamicha on 7p for 7,700 pts (Riichi, Pinfu, Dora 1m ×2, Uradora) to climb right back into the game!
- New: Player avoided the self-copy trap, kept all 15 ukeire by pushing 7m, drew 1s on the very next turn to declare Chase Riichi on 4p–7p, and won by Ron on Kamicha's 7p for 7,700 pts (Riichi, Pinfu, Dora 1m ×2, Ura-dora) to climb back into the game.

**`.reveal.stat_preview.sub`**

- Old: 2024 actual play (self-copies only): Houou Won −0.81 pp / All deal-ins −1.15 pp (vs −6.19 pp for ryanmen protection!)
- New: 2024 actual play (self-copies only): Houou Won −0.81 pp / All deal-ins −1.15 pp (vs −6.19 pp for ryanmen protection)

**`.chart.kpis[0].sub`**

- Old: Same-hand n=26,137 · 2024 stock Paid now −2.27 pp (route −6.11!)
- New: Same-hand n=26,137 · 2024 stock Paid now −2.27 pp (route −6.11)

**`.chart.kpis[1].sub`**

- Old: Same-hand n=22,271 · 2024 stock All DI −6.46 pp (route −9.35!)
- New: Same-hand n=22,271 · 2024 stock All DI −6.46 pp (route −9.35)

**`.chart.kpis[2].sub`**

- Old: Same-hand n=96,622 · 2024 stock Paid now −3.93 pp (route −6.22!)
- New: Same-hand n=96,622 · 2024 stock Paid now −3.93 pp (route −6.22)

**`.chart.svg.legend[0].label`**

- Old: Ryanmen Protection Saved (Worth It!)
- New: Ryanmen Protection Saved (Worth It)

**`.chart.svg.groups[0].rows[1].tag`**

- Old: 7× smaller!
- New: 7× smaller

**`.chart.svg.groups[1].rows[1].tag`**

- Old: Paid now −2.27 · CI spans 0!
- New: Paid now −2.27 · CI spans 0

**`.chart.svg.groups[1].rows[3].tag`**

- Old: Paid now −3.93 (~1:1 vs Won!)
- New: Paid now −3.93 (~1:1 vs Won)

**`.chart.svg.footnote`**

- Old: Actual play confirms it: in Houou 2024, self-copy cuts saved just −1.15 pp all deal-ins (95% CI [−7.25, +4.95]) and in Jade lost −3.02 pp wins for only −3.57 pp deal-ins (vs −7.18 pp on ryanmen protection!).
- New: Actual play confirms it: in Houou 2024, self-copy cuts saved just −1.15 pp all deal-ins (95% CI [−7.25, +4.95]) and in Jade lost −3.02 pp wins for only −3.57 pp deal-ins (vs −7.18 pp on ryanmen protection).

**`.chart.controls`**

- Old: 2022–2026 closed 1-shanten vs 1 Riichi where the narrower push (−1..3 ukeire) faces the SAME live ryanmen waits and only has extra visible copies of the discard itself.
- New: 2022–2026 closed 1-shanten vs 1 Riichi where the narrower push (−1..3 ukeire) faces the same live ryanmen waits and only has extra visible copies of the discard itself.

**`.chart.table_rule`**

- Old: Only sacrifice 1–3 ukeire on 1-shanten when the safer tile actually removes a ryanmen wait (suji, kabe, or one-chance). Extra self-copies alone save under 1% and are NOT worth slowing down!
- New: Only sacrifice 1–3 ukeire on 1-shanten when the safer tile actually removes a ryanmen wait (suji, kabe, or one-chance). Extra self-copies alone save under 1% and are not worth slowing down.

**`.chart.caveat`**

- Old: When two cuts have EQUAL ukeire and equal ryanmen directions (no ukeire lost!), then extra self-copies are a free tiebreaker.
- New: When two cuts have equal ukeire and equal ryanmen directions (no ukeire lost), then extra self-copies are a free tiebreaker.

**`.cheatsheet.rule`**

- Old: 1-shanten push: NEVER drop 2–3 ukeire just for extra self-copies (same ryanmen).
- New: 1-shanten push: never give up 2–3 ukeire just for extra self-copies (same ryanmen).

## WWYD 88 (q98_uncontested_cheap_goodwait_riichi)

10 changes

**`.meta.title`**

- Old: Cheap Good Wait: Never Slow-Play 2,000 Pinfu
- New: Cheap Good Wait: Never Dama a 2,000 Pinfu

**`.reveal.verdict_sub`**

- Old: Uncontested 2-han ryanmen at Turns 5-8: Riichi more than doubles round EV (+2,639 vs +1,217 in Houou) at the same ~64% win rate! Option B (Stay Dama) leaves +1,422 EV on the table.
- New: Uncontested 2-han ryanmen at Turns 5-8: Riichi more than doubles round EV (+2,639 vs +1,217 in Houou) at the same ~64% win rate. Option B (Stay Dama) leaves +1,422 EV on the table.

**`.reveal.trap_label`**

- Old: B (Stay Dama): wins 63.6% vs 63.9% (virtually identical hit rate!), yet earns less than half the round EV (+1,217 vs +2,639)
- New: B (Stay Dama): wins 63.6% vs 63.9% (nearly identical hit rate), yet earns less than half the round EV (+1,217 vs +2,639)

**`.reveal.spotlights[1].title`**

- Old: Option B (Stay Dama) Throws Away +1,422 Round EV
- New: Option B (Stay Dama) Gives Up +1,422 Round EV

**`.chart.svg.groups[0].rows[0].tag`**

- Old: +1,422 EV!
- New: +1,422 EV

**`.chart.svg.groups[1].rows[0].tag`**

- Old: +1,387 EV!
- New: +1,387 EV

**`.chart.svg.groups[2].rows[0].tag`**

- Old: +1,380 nf EV!
- New: +1,380 nf EV

**`.chart.table_rule`**

- Old: With an uncontested 1-2 han good-wait tenpai at Turns 5-12, ALWAYS declare Riichi: you hold the same ~64% win rate while more than doubling round EV.
- New: With an uncontested 1-2 han good-wait tenpai at Turns 5-12, always declare Riichi: you hold the same ~64% win rate while more than doubling round EV.

**`.chart.caveat`**

- Old: Flip to Dama once your closed good-wait hand reaches 4+ han Mangan/Haneman (GoodWait | High: +6,286 Dama vs +5,853 Riichi in Houou T5-8), or in South All-Last when 2,000 Dama already secures 1st.
- New: Switch to Dama once your closed good-wait hand reaches 4+ han Mangan/Haneman (GoodWait | High: +6,286 Dama vs +5,853 Riichi in Houou T5-8), or in South All-Last when 2,000 Dama already secures 1st.

**`.cheatsheet.rule`**

- Old: Uncontested 1-2 han good wait (T5-12): ALWAYS Riichi (same ~64% win rate, 2x EV).
- New: Uncontested 1-2 han good wait (T5-12): always Riichi (same ~64% win rate, 2x EV).

## WWYD 89 (q99_uncontested_mangan_goodwait_dama)

9 changes

**`.meta.title`**

- Old: Closed Haneman Good Wait: Dama Prints More EV
- New: Closed Haneman Good Wait: Dama Earns More EV

**`.question.brief[0]`**

- Old: East 1 (Turn 11, 29 left). All four seats sit tied at 25,000. As Dealer, Player draws 2p holding closed Tanyao + Dora 4 (0m, 5m, 5m with 4m indicator) waiting on 5p-8p (7 live outs) for 5 han 40 fu = 12,000 Mangan on Ron (6,000-all Haneman on Tsumo)!
- New: East 1 (Turn 11, 29 left). All four seats sit tied at 25,000. As Dealer, Player draws 2p holding closed Tanyao + Dora 4 (0m, 5m, 5m with 4m indicator) waiting on 5p-8p (7 live outs) for 5 han 40 fu = 12,000 Mangan on Ron (6,000-all Haneman on Tsumo).

**`.reveal.verdict_sub`**

- Old: On GoodWait | High (4+ han Mangan/Haneman ryanmen), Dama beats Riichi EV in every turn band across all 3 rooms (+5,262 vs +4,577 EV and 61.1% vs 51.5% win rate in Houou T9-12)! Option B (Declare Riichi) forfeits -685 EV.
- New: On GoodWait | High (4+ han Mangan/Haneman ryanmen), Dama beats Riichi EV in every turn band across all 3 rooms (+5,262 vs +4,577 EV and 61.1% vs 51.5% win rate in Houou T9-12). Option B (Declare Riichi) forfeits -685 EV.

**`.reveal.trap_label`**

- Old: B (Declare Riichi): slashes win rate by -9.6 pp (51.5% vs 61.1% at T9-12) and drops round EV by -685 pts while freezing the table
- New: B (Declare Riichi): lowers win rate by -9.6 pp (51.5% vs 61.1% at T9-12) and round EV by -685 pts while freezing the table

**`.reveal.spotlights[1].title`**

- Old: GoodWait | High Dama Crushes Riichi in Every Turn Band
- New: GoodWait | High Dama Beats Riichi in Every Turn Band

**`.reveal.outcome_text`**

- Old: 8d Player tsumogiri'd 2p and stayed DAMA on 5p-8p. On Turn 13, staying unlocked let Player draw 0s and swap 8s -> 0s (recorded 3 standard dora + 2 aka dora), upgrading from 12,000 to an 18,000 silent Ron when Kamicha (North) dropped 8p on Turn 16 (Tanyao, Dora 3, Aka 2)!
- New: 8d Player discarded 2p tsumogiri and stayed Dama on 5p-8p. On Turn 13, staying unlocked let Player draw 0s and replace 8s with 0s (recorded 3 standard dora + 2 aka dora), upgrading from 12,000 to an 18,000 silent Ron when Kamicha (North) discarded 8p on Turn 16 (Tanyao, Dora 3, Aka 2).

**`.chart.table_rule`**

- Old: With an uncontested 4+ han Mangan/Haneman GOOD wait (ryanmen/6+ outs), stay DAMA across T5-8, T9-12, and T13+ to capture ~9-10 pp more wins without paying 1,000 pts.
- New: With an uncontested 4+ han Mangan/Haneman good wait (ryanmen/6+ outs), stay Dama across T5-8, T9-12, and T13+ to capture ~9-10 pp more wins without paying 1,000 pts.

**`.chart.caveat`**

- Old: Wait shape flips the verdict: on BadWait | High (kanchan/penchan/shanpon Mangan), Riichi still outperforms Dama EV in Houou (+3,741 vs +3,561 at T5-8; +2,659 vs +2,567 at T9-12), though Dama preserves lower 4th risk.
- New: Wait shape reverses the verdict: on BadWait | High (kanchan/penchan/shanpon Mangan), Riichi still outperforms Dama EV in Houou (+3,741 vs +3,561 at T5-8; +2,659 vs +2,567 at T9-12), though Dama preserves lower 4th risk.

**`.cheatsheet.rule`**

- Old: Uncontested 4+ han Mangan/Haneman GOOD wait: stay Dama (+9.6 pp win, +685 EV at T9-12).
- New: Uncontested 4+ han Mangan/Haneman good wait: stay Dama (+9.6 pp win, +685 EV at T9-12).

## WWYD 90 (q100_uncontested_cheap_badwait_riichi)

8 changes

**`.meta.title`**

- Old: 1,300 Kanchan: Why Dama Traps Cheap Bad Waits
- New: 1,300 Kanchan: Why Dama Hurts Cheap Bad Waits

**`.question.brief[0]`**

- Old: East 2 (Turn 8, 40 left). In 2nd (22,000, tied with Shimocha; Dealer Kamicha leads at 37,000), Player draws 5s to reach closed tenpai cutting 3m for Tanyao-only (1,300 pts) on a 7m kanchan (all 4 outs live!).
- New: East 2 (Turn 8, 40 left). In 2nd (22,000, tied with Shimocha; Dealer Kamicha leads at 37,000), Player draws 5s to reach closed tenpai cutting 3m for Tanyao-only (1,300 pts) on a 7m kanchan (all 4 outs live).

**`.reveal.verdict_sub`**

- Old: On BadWait | Low at Turns 5-8, Riichi wins +10.3 pp MORE often (50.0% vs 39.7%) and prints +845 higher round EV (+1,394 vs +549 in Houou) than Option B (Stay Dama)!
- New: On BadWait | Low at Turns 5-8, Riichi wins +10.3 pp more often (50.0% vs 39.7%) and earns +845 higher round EV (+1,394 vs +549 in Houou) than Option B (Stay Dama).

**`.reveal.trap_label`**

- Old: B (Stay Dama): fears locking a kanchan 7m, yet actually wins 10.3 pp LESS often and earns +549 vs +1,394 EV
- New: B (Stay Dama): fears locking a kanchan 7m, yet actually wins 10.3 pp less often and earns +549 vs +1,394 EV

**`.reveal.spotlights[1].body`**

- Old: In HE_2 (BadWait | Low | T5-8), Option B (Stay Dama) suffers a -10.3 pp drop in win rate (39.7% vs 50.0% in Houou_7d8d) because unthreatened opponents push fast hands and win the round first, collapsing round EV from +1,394 down to +549 (and +2,214 vs +1,634 on BadWait | Mid).
- New: In HE_2 (BadWait | Low | T5-8), Option B (Stay Dama) suffers a -10.3 pp drop in win rate (39.7% vs 50.0% in Houou_7d8d) because unthreatened opponents push fast hands and win the round first, lowering round EV from +1,394 to +549 (and +2,214 vs +1,634 on BadWait | Mid).

**`.chart.slide_title`**

- Old: Uncontested Cheap Bad Wait (T5-8): Riichi Wins +10 to +11 pp More & Prints +845 EV
- New: Uncontested Cheap Bad Wait (T5-8): Riichi Wins +10 to +11 pp More & Earns +845 EV

**`.chart.caveat`**

- Old: Only 4+ han Mangan GOOD waits (GoodWait | High) beat Riichi in Dama; on BadWait | Low, Dama is strictly dominated unless your wait is an active Riichi's genbutsu or you hold an immediate multi-tile ryanmen upgrade.
- New: Only 4+ han Mangan good waits (GoodWait | High) beat Riichi in Dama; on BadWait | Low, Dama is strictly dominated unless your wait is an active Riichi's genbutsu or you hold an immediate multi-tile ryanmen upgrade.

**`.cheatsheet.rule`**

- Old: Uncontested 1-2 han bad wait (T5-10): Riichi crushes Dama (+10.3 pp win, +845 EV).
- New: Uncontested 1-2 han bad wait (T5-10): Riichi beats Dama (+10.3 pp win, +845 EV).

## WWYD 91 (q09_genbutsu_wait_dama)

30 changes

**`.meta.title`**

- Old: Genbutsu on Your Wait (Dama vs. Chase)
- New: Genbutsu on the Wait (Dama vs. Chase)

**`.meta.category`**

- Old: DAMA VS. OIKAKE
- New: DAMA VS. CHASE RIICHI

**`.meta.difficulty_reason`**

- Old: Tactical Dama vs Chase tradeoff: Dealer's *5p Riichi tile turns 5p into a 2.8x folding-player ron magnet if you stay Dama.
- New: Tactical Dama vs Chase tradeoff: Dealer's *5p Riichi tile gives Dama 2.8x more Rons on 5p from folding players.

**`.question.brief[0]`**

- Old: East 2 (Turn 8, 38 left). Leading 1st (38,500), Player draws 3rd Haku (Wh), cutting genbutsu 7s gives closed ryanmen tenpai on 5p–8p for 5,200 pts!
- New: East 2 (Turn 8, 38 left). Leading 1st (38,500), Player draws 3rd Haku; cutting genbutsu 7s gives closed ryanmen tenpai on 5p–8p for 5,200 pts.

**`.question.brief[1]`**

- Old: Shimocha 4th-place Dealer (13,700) declared Riichi on sideways *5p, making 5p 100% genbutsu to Dealer (3 live copies left!).
- New: Shimocha 4th-place Dealer (13,700) declared Riichi on sideways *5p, making 5p 100% genbutsu to Dealer (3 live copies left).

**`.question.brief[2]`**

- Old: Do you declare Oikake Riichi (Chase), stay Dama (5,200), or break tenpai to fold?
- New: Do you declare Chase Riichi, stay Dama (5,200), or break tenpai to fold?

**`.question.guided_focus.tag`**

- Old: DEALER RIICHI TILE IS *5p!
- New: DEALER RIICHI TILE IS *5p

**`.question.guided_hint`**

- Old: Look at Dealer's sideways *5p: it is ONE END of your 5p–8p ryanmen! What will the other two folding players do with 5p if you stay Dama vs. declare Chase Riichi?
- New: Look at Dealer's sideways *5p: it is one end of your 5p–8p ryanmen. What will the other two folding players do with 5p if you stay Dama vs. declare Chase Riichi?

**`.reveal.verdict_sub`**

- Old: Dama harvests 7.54%/copy on Dealer's genbutsu 5p vs. 2.67% on Chase Riichi
- New: Dama wins 7.54%/copy on Dealer's genbutsu 5p vs. 2.67% on Chase Riichi

**`.reveal.trap_label`**

- Old: A (Chase Riichi): slashes 5p ron harvest by nearly 3×! · C (Fold 0s): breaks 5,200 tenpai
- New: A (Chase Riichi): lowers 5p Ron rate nearly 3× · C (Fold 0s): breaks 5,200 tenpai

**`.reveal.spotlights[0].title`**

- Old: Dealer's *5p Turns 5p Into a Magnet
- New: Dealer's *5p Makes 5p a Likely Discard

**`.reveal.spotlights[0].body`**

- Old: Because 5p is genbutsu to Dealer's Riichi, the other two players eagerly discard 5p when folding, giving Player a massive 7.54% ron rate per live copy in Dama (3.35× higher than 8p's 2.25%)!
- New: Because 5p is genbutsu to Dealer's Riichi, the other two players readily discard 5p when folding, giving Player a 7.54% Ron rate per live copy in Dama (3.35× higher than 8p's 2.25%).

**`.reveal.spotlights[1].body`**

- Old: Declaring Oikake Riichi instantly turns 5p into a live musuji against Player, collapsing ron harvest from 7.54% down to 2.67% per copy (nearly a 3× drop!).
- New: Declaring Chase Riichi instantly turns 5p into a live musuji against Player, lowering the Ron rate from 7.54% to 2.67% per copy (nearly a 3× drop).

**`.reveal.spotlights[2].body`**

- Old: At 38,500 in 1st place against a 4th-place Dealer, B (Dama cutting genbutsu 7s) banks 5,200 (+1,000 stick) while keeping full freedom to fold later, far better than C (folding genbutsu 0s immediately and throwing away a live 5,200 tenpai while cutting a 100% safe tile anyway).
- New: At 38,500 in 1st place against a 4th-place Dealer, B (Dama cutting genbutsu 7s) secures 5,200 (+1,000 stick) while keeping full freedom to fold later, far better than C (folding genbutsu 0s immediately and giving up a live 5,200 tenpai while cutting a 100% safe tile anyway).

**`.reveal.hidden_hands[0].value_badge`**

- Old: 6m–9m Wait (Dora 2 99p + 0p = 12,000+!)
- New: 6m–9m Wait (Dora 2 99p + 0p = 12,000+)

**`.reveal.hidden_hands[1].role_tag`**

- Old: KAMICHA · WEST · FOLDING WITH 5p!
- New: KAMICHA · WEST · FOLDING WITH 5p

**`.reveal.hidden_hands[1].value_badge`**

- Old: 2-shanten, holding Dealer's genbutsu 5p: feeds Player's Dama!
- New: 2-shanten, holding Dealer's genbutsu 5p: deals into Player's Dama

**`.reveal.outcome_text`**

- Old: Player cut 7s and stayed DAMA. Three turns later, West folded against Dealer by throwing Dealer's genbutsu 5p, straight into Player's 5,200-pt Dama trap (+6,200, locking 1st at 44,700)!
- New: Player cut 7s and stayed Dama. Three turns later, West folded against Dealer by discarding Dealer's genbutsu 5p into Player's 5,200-pt Dama wait (+6,200, securing 1st at 44,700).

**`.chart.slide_title`**

- Old: Dama Harvests 2.8× More Rons From the Other Two Seats When One Wait End Is Genbutsu
- New: Dama Gains 2.8× More Rons From the Other Two Seats When One Wait End Is Genbutsu

**`.chart.kpis[0].delta`**

- Old: 2.82× more rons in Dama
- New: 2.82× more Rons in Dama

**`.chart.kpis[1].delta`**

- Old: 2.86× more rons in Dama
- New: 2.86× more Rons in Dama

**`.chart.kpis[2].delta`**

- Old: 2.42× more rons in Dama
- New: 2.42× more Rons in Dama

**`.chart.svg.groups[0].rows[0].tag`**

- Old: 3.35× vs 8p!
- New: 3.35× vs 8p

**`.chart.svg.groups[1].rows[0].tag`**

- Old: 3.44× vs 8p!
- New: 3.44× vs 8p

**`.chart.svg.groups[2].rows[0].tag`**

- Old: 3.28× vs 8p!
- New: 3.28× vs 8p

**`.chart.svg.footnote`**

- Old: Every room shows an identical ~3.3× Dama harvest boost on Dealer's genbutsu end, and ~2.8× collapse if you declare Chase Riichi.
- New: Every room shows an identical ~3.3× Dama Ron-rate gain on Dealer's genbutsu end, and a ~2.8× drop with Chase Riichi.

**`.chart.controls`**

- Old: Closed non-furiten ryanmen tenpai with ron yaku on both ends facing 1 Riichi (1 end genbutsu to Riichi, equal live copies). Ron rate per live copy from the other 2 players.
- New: Closed non-furiten ryanmen tenpai with Ron yaku on both ends facing 1 Riichi (1 end genbutsu to Riichi, equal live copies). Ron rate per live copy from the other 2 players.

**`.chart.table_rule`**

- Old: With a 5,200+ closed tenpai whose wait overlaps the 1st Riichi's genbutsu (and 2–3 live copies left), stay DAMA to let folding opponents feed your trap.
- New: With a 5,200+ closed tenpai whose wait overlaps the 1st Riichi's genbutsu (and 2–3 live copies left), stay Dama to let folding opponents deal into the wait.

**`.chart.caveat`**

- Old: When your hand has NO yaku (must Riichi) or only 1,300 pts while trailing badly in 4th, chasing for Ippatsu/Ura upside can still outweigh the ron-rate drop.
- New: When the hand has no yaku (must Riichi) or only 1,300 pts while trailing badly in 4th, chasing for Ippatsu/Ura upside can still outweigh the Ron-rate drop.

**`.cheatsheet.rule`**

- Old: 5,200+ ryanmen with 1 end genbutsu to Riichi: stay Dama (2.8× ron harvest).
- New: 5,200+ ryanmen with 1 end genbutsu to Riichi: stay Dama (2.8× Ron rate).

## WWYD 92 (q66_medium2nd_chase_riichi)

26 changes

**`.question.brief[0]`**

- Old: South 4 (All-Last!), 0 Honba, 1 Riichi stick on table, Turn 8 (37 left). In 2nd place (31,500), Player trails 1st-place Kamicha (38,500) by 7,000 pts while 3rd-place Toimen (16,400) is in Riichi (*5p).
- New: South 4 (All-Last), 0 Honba, 1 Riichi stick on table, Turn 8 (37 left). In 2nd place (31,500), Player trails 1st-place Kamicha (38,500) by 7,000 pts while 3rd-place Toimen (16,400) is in Riichi (*5p).

**`.question.brief[2]`**

- Old: A 2,000 Dama win (+1,000 stick) CANNOT catch 1st from ANY seat (34,500 < 38,500). Do you stay Dama, Chase Riichi, or fold genbutsu 5p?
- New: A 2,000 Dama win (+1,000 stick) cannot catch 1st from any seat (34,500 < 38,500). Do you stay Dama, Chase Riichi, or fold genbutsu 5p?

**`.question.guided_focus.tag`**

- Old: ALL-LAST · 7,000 BEHIND 1ST · 2,000 DAMA LOCKS 2ND!
- New: ALL-LAST · 7,000 BEHIND 1ST · 2,000 DAMA LOCKS 2ND

**`.question.guided_hint`**

- Old: You have an enormous +18,900 buffer over 4th place and trail 1st by 7,000 in All-Last. What does staying Dama achieve vs. declaring Chase Riichi on 4p–7p?
- New: You have a +18,900 buffer over 4th place and trail 1st by 7,000 in All-Last. What does staying Dama achieve vs. declaring Chase Riichi on 4p–7p?

**`.question.options[0].subtitle`**

- Old: 2,000 pts · guarantees 2nd, 0% 1st!
- New: 2,000 pts · guarantees 2nd, 0% 1st

**`.question.options[2].subtitle`**

- Old: 4p–7p · unlocks Mangan to win 1st!
- New: 4p–7p · unlocks Mangan to win 1st

**`.reveal.verdict_headline`**

- Old: C: Cut Suji 7m & Declare Chase Riichi!
- New: C: Cut Suji 7m & Declare Chase Riichi

**`.reveal.verdict_sub`**

- Old: From Medium 2nd (3,100–8,000 behind 1st), Chase Riichi surges +15.1 pp net 1st (+18.5 pp when some wins clear)!
- New: From Medium 2nd (3,100–8,000 behind 1st), Chase Riichi adds +15.1 pp net 1st (+18.5 pp when some wins clear).

**`.reveal.trap_label`**

- Old: A (Stay Dama at 2,000): throws away +15 to +18 pp of 1st-place equity while 4th is 18,900 pts away!
- New: A (Stay Dama at 2,000): gives up +15 to +18 pp of 1st-place equity while 4th is 18,900 pts away.

**`.reveal.spotlights[0].title`**

- Old: Medium 2nd (3,100–8,000 Gap) = Exact Opposite of Close 2nd!
- New: Medium 2nd (3,100–8,000 Gap) = Opposite of Close 2nd

**`.reveal.spotlights[0].body`**

- Old: In Houou (n=11,705), chasing from Medium 2nd gains 1st 1,851–1,852 times vs. only 81 lost (+15.12 pp net 1st; +18.47 pp when Dama falls short!), and Throne matches at +14.52 pp (+17.78 pp)!
- New: In Houou (n=11,705), chasing from Medium 2nd gains 1st 1,851–1,852 times vs. only 81 lost (+15.12 pp net 1st; +18.47 pp when Dama falls short), and Throne matches at +14.52 pp (+17.78 pp).

**`.reveal.spotlights[1].title`**

- Old: Suji 7m Entry (T2 4m in Toimen’s Pond) + Massive 4th Buffer
- New: Suji 7m Entry (T2 4m in Toimen's Pond) + 18,900 Buffer Over 4th

**`.reveal.spotlights[1].body`**

- Old: 7m is suji against Toimen’s T2 4m, AND Player leads 4th-place Dealer (12,600) by +18,900 pts, virtually eliminating 4th-place downside while chasing 1st!
- New: 7m is suji against Toimen's T2 4m, and Player leads 4th-place Dealer (12,600) by +18,900 pts, nearly removing 4th-place downside while chasing 1st.

**`.reveal.spotlights[2].body`**

- Old: In Dama, 2,000 + 1,000 stick = 34,500 (0% chance to catch 38,500 even on a direct hit!). C (Chase Riichi) turns Tsumo + Ura, Ippatsu, or direct hit + Ura into an instant 1st-place comeback, whereas B (Fold genbutsu 5p) surrenders a clean suji-entry 4p–7p ryanmen with a +18,900 buffer over 4th.
- New: In Dama, 2,000 + 1,000 stick = 34,500 (0% chance to catch 38,500 even on a direct hit). C (Chase Riichi) turns Tsumo + Ura, Ippatsu, or direct hit + Ura into a 1st-place comeback, whereas B (Fold genbutsu 5p) gives up a clean suji-entry 4p–7p ryanmen with a +18,900 buffer over 4th.

**`.reveal.hidden_hands[0].value_badge`**

- Old: Suji 7m passes cleanly! Toimen later discards 7p into Player’s Chase Riichi
- New: Suji 7m passes cleanly. Toimen later discards 7p into Player's Chase Riichi

**`.reveal.outcome_text`**

- Old: 8d Player immediately declared Chase Riichi cutting suji 7m on 4p–7p. Player won a 3,900-pt Ron on 7p from Toimen (Riichi, Pinfu, Tanyao, Uradora: securing a rock-solid 2nd while taking every live shot at 1st; staying Dama had 0% shot at 1st!).
- New: 8d Player declared Chase Riichi cutting suji 7m on 4p–7p. Player won a 3,900-pt Ron on 7p from Toimen (Riichi, Pinfu, Tanyao, Ura-dora: securing 2nd while keeping every live shot at 1st; staying Dama had 0% shot at 1st).

**`.chart.slide_title`**

- Old: South Medium 2nd (3,100–8,000 Behind): Chasing Gains +14.5 to +18.5 pp Net 1st Place!
- New: South Medium 2nd (3,100–8,000 Behind): Chasing Gains +14.5 to +18.5 pp Net 1st Place

**`.chart.svg.legend[0].label`**

- Old: Medium 2nd (3,100–8,000 Behind: Chase!)
- New: Medium 2nd (3,100–8,000 Behind: Chase)

**`.chart.svg.groups[0].subtitle`**

- Old: Contrast with Close 2nd ≤3,000 (−2.21 pp net 1st!)
- New: Contrast with Close 2nd ≤3,000 (−2.21 pp net 1st)

**`.chart.svg.groups[0].rows[0].tag`**

- Old: 22.9× gained vs lost!
- New: 22.9× gained vs lost

**`.chart.svg.groups[0].rows[1].tag`**

- Old: Huge 1st surge!
- New: Largest 1st gain

**`.chart.svg.groups[1].rows[1].tag`**

- Old: 23.4× gained vs lost!
- New: 23.4× gained vs lost

**`.chart.svg.footnote`**

- Old: Never stay timid Dama from 3,100–8,000 behind 1st with a good ryanmen: the 1,000 stick buys +15 to +18 pp of 1st-place equity for ~1.2% 4th risk.
- New: Never stay Dama from 3,100–8,000 behind 1st with a good ryanmen: the 1,000 stick buys +15 to +18 pp of 1st-place equity for ~1.2% 4th risk.

**`.chart.table_rule`**

- Old: In South Medium 2nd (3,100–8,000 behind 1st) when Dama falls short, ALWAYS declare Chase Riichi on a good ryanmen!
- New: In South Medium 2nd (3,100–8,000 behind 1st) when Dama falls short, declare Chase Riichi on a good ryanmen.

**`.chart.caveat`**

- Old: Only stay Dama in this gap range if your wait includes the 1st Riichi’s genbutsu AND a direct Dama ron off 1st already overtakes 1st (direct-hit sniper).
- New: Only stay Dama in this gap range if the wait includes the 1st Riichi's genbutsu and a direct Dama Ron off 1st already overtakes 1st (direct hit).

**`.cheatsheet.rule`**

- Old: South medium 2nd (3,100–8,000 behind, Dama short): ALWAYS Chase Riichi.
- New: South medium 2nd (3,100–8,000 behind, Dama short): always Chase Riichi.

## WWYD 93 (q101_wait_study_rival_payer_dama)

28 changes

**`.meta.category`**

- Old: RIICHI VS DAMA · GENBUTSU FEEDERS
- New: RIICHI VS DAMA · GENBUTSU WAIT

**`.meta.difficulty_reason`**

- Old: South 3 2nd place (+400 over 3rd, -5,300 behind 1st Dealer) vs 4th's Riichi: staying Dama on Toimen's genbutsu kanchan 8s harvests +19.94 pp rival-payer rons and avoids +9.8 pp 4th-place chase risk.
- New: South 3 2nd place (+400 over 3rd, -5,300 behind 1st Dealer) vs 4th's Riichi: staying Dama on Toimen's genbutsu kanchan 8s gains +19.94 pp rival-payer Rons and avoids +9.8 pp 4th-place chase risk.

**`.question.brief[1]`**

- Old: Drawing 6p lets Player cut 9m (genbutsu & suji to 1st Dealer) for closed 8,000 Mangan (Iipeikou, Dora F x2, Aka 0p) on a kanchan 8s wait -- and Toimen discarded 8s on Turn 5 (2 live copies left after Shimocha's Turn 8 8s).
- New: Drawing 6p lets Player cut 9m (genbutsu & suji to 1st Dealer) for closed 8,000 Mangan (Iipeikou, Dora Hatsu x2, aka 0p) on a kanchan 8s wait -- and Toimen discarded 8s on Turn 5 (2 live copies left after Shimocha's Turn 8 8s).

**`.reveal.verdict_headline`**

- Old: A: Cut 9m & Stay Dama (8,000 Mangan + Rival Feeders)
- New: A: Cut 9m & Stay Dama (8,000 Mangan + Rival Deal-Ins)

**`.reveal.verdict_sub`**

- Old: Staying Dama on 1st Riichi's genbutsu harvests +19.94 pp more confirmed rons from the other two players in Houou (26.40% vs 6.46%), while Option B (Chase Riichi) slashes that edge and spikes 4th-place risk; Option C (Fold 7p) surrenders a 9,900-pt 1st-place turnaround.
- New: Staying Dama on 1st Riichi's genbutsu gains +19.94 pp more confirmed Rons from the other two players in Houou (26.40% vs 6.46%), while Option B (Chase Riichi) lowers that edge and raises 4th-place risk; Option C (Fold 7p) gives up a 9,900-pt 1st-place turnaround.

**`.reveal.trap_label`**

- Old: B (Chase Riichi): warns Shimocha & Kamicha off 8s (collapsing rival-payer edge from +19.94 pp to +5.87 pp) and spikes 4th-place risk
- New: B (Chase Riichi): warns Shimocha & Kamicha off 8s (lowering rival-payer edge from +19.94 pp to +5.87 pp) and raises 4th-place risk

**`.reveal.spotlights[0].title`**

- Old: Toimen's Turn 5 8s Turns 8s Into a Feeder Magnet
- New: Toimen's Turn 5 8s Makes 8s a Likely Discard

**`.reveal.spotlights[0].body`**

- Old: Because 8s is genbutsu to Toimen's Riichi, both Shimocha (1st Dealer) and Kamicha (3rd) treat 8s as a 100% safe tile. In Houou 2024 waitStudy, staying Dama on a genbutsu wait hits the other two seats 26.40% vs 6.46% (+19.94 pp, n=1,710/1,905) and +12.60 pp early-opponent rons.
- New: Because 8s is genbutsu to Toimen's Riichi, both Shimocha (1st Dealer) and Kamicha (3rd) treat 8s as a 100% safe tile. In Houou 2024 waitStudy, staying Dama on a genbutsu wait hits the other two seats 26.40% vs 6.46% (+19.94 pp, n=1,710/1,905) and +12.60 pp early-opponent Rons.

**`.reveal.spotlights[1].title`**

- Old: 9,900 Takes 1st Already; Option B (Chase Riichi) Backfires
- New: 9,900 Takes 1st Already; Option B (Chase Riichi) Only Adds Risk

**`.reveal.spotlights[1].body`**

- Old: Iipeikou + Dora F x2 + Aka 0p pays 8,000 (9,900 with 3 Honba + stick), overtaking 1st Dealer from ANY seat (35,900 vs 22,400/31,300)! Option B (Chase Riichi) drops confirmed rival-payer rons from 26.40% to 10.85% (+5.87 pp edge) and jumps BadWait | High 4th risk (27.0% vs 17.2% in HE_2 T9-12).
- New: Iipeikou + Dora Hatsu x2 + aka 0p pays 8,000 (9,900 with 3 Honba + stick), overtaking 1st Dealer from any seat (35,900 vs 22,400/31,300). Option B (Chase Riichi) lowers confirmed rival-payer Rons from 26.40% to 10.85% (+5.87 pp edge) and raises BadWait | High 4th risk (27.0% vs 17.2% in HE_2 T9-12).

**`.reveal.spotlights[2].body`**

- Old: Although 7p is 4 out (0 live) genbutsu to Toimen and suji to Shimocha, Option C (Fold 7p) abandons an 8,000-pt Mangan that takes 1st in South 3 while cutting 9m (genbutsu & suji to 1st Dealer, terminal vs 4th) keeps full fold flexibility in Dama if you later draw 7s.
- New: Although 7p is 4 out (0 live) genbutsu to Toimen and suji to Shimocha, Option C (Fold 7p) gives up an 8,000-pt Mangan that takes 1st in South 3 while cutting 9m (genbutsu & suji to 1st Dealer, terminal vs 4th) keeps full fold flexibility in Dama if Player later draws 7s.

**`.reveal.hidden_hands[0].value_badge`**

- Old: 4s-7s (8s is Toimen's T5 genbutsu; Dama lets Player bail if drawing 7s)
- New: 4s-7s (8s is Toimen's T5 genbutsu; Dama lets Player fold if drawing 7s)

**`.reveal.hidden_hands[1].value_badge`**

- Old: Holds the 2nd 8s (genbutsu to Toimen) and drops it next turn into Player's Dama!
- New: Holds the 2nd 8s (genbutsu to Toimen) and discards it next turn into Player's Dama

**`.reveal.outcome_text`**

- Old: 7d Player cut 9m and stayed DAMA on kanchan 8s. On the VERY NEXT TURN, 8d Shimocha (1st Dealer) drew 8p and tossed Toimen's genbutsu 8s straight into Player's 8,000-pt Mangan Ron (Iipeikou, Dora F x2, Aka 0p = +9,900 with 3 Honba + stick, surging to 35,900 in 1st)!
- New: 7d Player cut 9m and stayed Dama on kanchan 8s. On the very next turn, 8d Shimocha (1st Dealer) drew 8p and discarded Toimen's genbutsu 8s into Player's 8,000-pt Mangan Ron (Iipeikou, Dora Hatsu x2, aka 0p = +9,900 with 3 Honba + stick, rising to 35,900 in 1st).

**`.reveal.stat_preview.sub`**

- Old: Chase drops edge to +5.87 pp (10.85% vs 4.99%) · replicated in Throne & Jade
- New: Chase lowers edge to +5.87 pp (10.85% vs 4.99%) · replicated in Throne & Jade

**`.chart.slide_title`**

- Old: Genbutsu Wait vs. 1 Riichi: Dama Harvests +16.9 to +19.9 pp Rival Rons (Chase Loses It)
- New: Genbutsu Wait vs. 1 Riichi: Dama Gains +16.9 to +19.9 pp Rival Rons (Chase Loses It)

**`.chart.svg.groups[0].subtitle`**

- Old: Paired per-copy ron rate (Dama): 6.87% vs 2.10% (+4.77 pp) vs Chase +1.83 pp
- New: Paired per-copy Ron rate (Dama): 6.87% vs 2.10% (+4.77 pp) vs Chase +1.83 pp

**`.chart.svg.groups[0].rows[0].tag`**

- Old: +19.94 pp!
- New: +19.94 pp

**`.chart.svg.groups[1].subtitle`**

- Old: Early-opponent ron boost: +11.07 pp in Dama vs +3.05 pp in Chase
- New: Early-opponent Ron boost: +11.07 pp in Dama vs +3.05 pp in Chase

**`.chart.svg.groups[1].rows[0].tag`**

- Old: +18.24 pp!
- New: +18.24 pp

**`.chart.svg.groups[2].subtitle`**

- Old: Early-opponent ron boost: +10.34 pp in Dama vs +3.64 pp in Chase
- New: Early-opponent Ron boost: +10.34 pp in Dama vs +3.64 pp in Chase

**`.chart.svg.groups[2].rows[0].tag`**

- Old: +16.90 pp!
- New: +16.90 pp

**`.chart.svg.footnote`**

- Old: WaitStudy (2024) pairs closed 1-end-genbutsu vs non-genbutsu ryanmen waits; HE_2 BadWait | High (T9-12) adds 27.0% vs 17.2% 4th-place risk if you chase.
- New: WaitStudy (2024) pairs closed 1-end-genbutsu vs non-genbutsu ryanmen waits; HE_2 BadWait | High (T9-12) adds 27.0% vs 17.2% 4th-place risk when chasing.

**`.chart.controls`**

- Old: tools/BuildHtmlReport/replay-census.json waitStudy (2024, comparisons any/ordered): paired closed 1-end-genbutsu vs non-genbutsu waits vs 1 Riichi; confirmed ron rate from the other 2 players.
- New: tools/BuildHtmlReport/replay-census.json waitStudy (2024, comparisons any/ordered): paired closed 1-end-genbutsu vs non-genbutsu waits vs 1 Riichi; confirmed Ron rate from the other 2 players.

**`.chart.table_rule`**

- Old: When holding a 3,900-8,000+ closed tenpai whose wait is the 1st Riichi's genbutsu (even on a kanchan/shanpon), stay DAMA so folding opponents feed your trap (+16.9 to +19.9 pp rons).
- New: When holding a 3,900-8,000+ closed tenpai whose wait is the 1st Riichi's genbutsu (even on a kanchan/shanpon), stay Dama so folding opponents deal into the wait (+16.9 to +19.9 pp Rons).

**`.chart.caveat`**

- Old: In HE_2 Houou_7d8d BadWait | High | T9-12 (n=591,452 Dama vs 244,628 Riichi), chasing uncontested pays +2,659 vs +2,567 round EV while jumping 4th-place rate from 17.2% to 27.0% -- against an active Riichi, Dama wins cleanly.
- New: In HE_2 Houou_7d8d BadWait | High | T9-12 (n=591,452 Dama vs 244,628 Riichi), chasing uncontested pays +2,659 vs +2,567 round EV while raising 4th-place rate from 17.2% to 27.0% -- against an active Riichi, Dama wins cleanly.

**`.cheatsheet.rule`**

- Old: Closed 5,200-8,000+ wait on 1st Riichi's genbutsu: stay Dama to harvest rival payers.
- New: Closed 5,200-8,000+ wait on 1st Riichi's genbutsu: stay Dama to win off rival payers.

**`.cheatsheet.metric`**

- Old: +19.94 pp rival rons (Houou)
- New: +19.94 pp rival Rons (Houou)

## WWYD 94 (q57_musuji_tedashi_still_dama)

29 changes

**`.meta.category`**

- Old: DAMA VS. OIKAKE
- New: DAMA VS. CHASE RIICHI

**`.meta.difficulty_reason`**

- Old: Dama vs oikake judgment: cutting musuji 6s tedashi does NOT give away a genbutsu-end 2m dama trap, so staying dama for 8,000 Mangan still prints.
- New: Dama vs Chase Riichi judgment: cutting musuji 6s tedashi does not give away a genbutsu-end 2m Dama wait, so staying Dama for 8,000 Mangan still pays.

**`.question.brief[0]`**

- Old: East 4, Turn 12 (21 left). In 4th (13,500), Player draws 4s against Shimocha Dealer’s Riichi (*1s), holding 8,000-pt Mangan (Pinfu, Tanyao, Dora 4p ×2, Aka 0p) on 2m–5m.
- New: East 4, Turn 12 (21 left). In 4th (13,500), Player draws 4s against Shimocha Dealer's Riichi (*1s), holding 8,000-pt Mangan (Pinfu, Tanyao, Dora 4p ×2, aka 0p) on 2m–5m.

**`.question.brief[1]`**

- Old: To enter tenpai, you MUST push a raw central musuji tedashi (6s, NOT tsumogiri!). Meanwhile, 2m is Shimocha Dealer’s genbutsu (T6, 3 live copies left).
- New: To enter tenpai, you must push a raw central musuji tedashi (6s, not tsumogiri). Meanwhile, 2m is Shimocha Dealer's genbutsu (T6, 3 live copies left).

**`.question.guided_hint`**

- Old: Do opponents actually stop discarding Dealer’s held genbutsu (2m) after watching you push a dangerous musuji tedashi (6s) in Dama?
- New: Do opponents actually stop discarding Dealer's held genbutsu (2m) after watching you push a dangerous musuji tedashi (6s) in Dama?

**`.question.options[1].subtitle`**

- Old: My 6s tedashi gave me away anyway!
- New: My 6s tedashi gave me away anyway

**`.question.options[2].subtitle`**

- Old: Abandon 8,000 Mangan tenpai
- New: Give up 8,000 Mangan tenpai

**`.reveal.verdict_sub`**

- Old: Pushing musuji tedashi does NOT stop opponents from tossing Dealer’s genbutsu (17.7% vs 18.7%)!
- New: Pushing musuji tedashi does not stop opponents from discarding Dealer's genbutsu (17.7% vs 18.7%).

**`.reveal.trap_label`**

- Old: B (Chase Riichi): scares Toimen off 2m and cuts genbutsu ron harvest nearly 3×!
- New: B (Chase Riichi): scares Toimen off 2m and cuts the genbutsu Ron rate nearly 3×

**`.reveal.spotlights[0].body`**

- Old: In Houou, after pushing a dangerous musuji tedashi vs. tsumogiri in Dama, the next seat holding 1st Riichi’s genbutsu STILL discards it 17.70% vs. 18.72% of the time (2026: 17.24% vs 13.21%)!
- New: In Houou, after pushing a dangerous musuji tedashi vs. tsumogiri in Dama, the next seat holding 1st Riichi's genbutsu still discards it 17.70% vs. 18.72% of the time (2026: 17.24% vs 13.21%).

**`.reveal.spotlights[1].title`**

- Old: Dealer’s T6 2m Leaves 3 live copies Live
- New: Dealer's T6 2m Leaves 3 Copies Live

**`.reveal.spotlights[1].body`**

- Old: With 2m genbutsu to Dealer and 3 copies still live, staying silent in Dama harvests 7.54%/copy from the other 2 seats vs. just 2.67% if you declare Chase Riichi.
- New: With 2m genbutsu to Dealer and 3 copies still live, staying silent in Dama wins 7.54%/copy from the other 2 seats vs. just 2.67% if Player declares Chase Riichi.

**`.reveal.spotlights[2].title`**

- Old: Already 8,000 Mangan + Keeps Fold Escape Hatch
- New: Already 8,000 Mangan + Keeps Fold Option

**`.reveal.spotlights[2].body`**

- Old: Pinfu + Tanyao + Dora 4p ×2 + Aka 0p is already 5-han Mangan (8,000) in Dama, chasing adds minimal value while warning off Toimen and locking you into Dealer’s 4p–7p wait! Likewise, C (Fold genbutsu 4s) surrenders an 8,000-pt Mangan ryanmen from 4th place (13,500) despite 3 live copies of Dealer genbutsu 2m waiting to be tossed.
- New: Pinfu + Tanyao + Dora 4p ×2 + aka 0p is already 5-han Mangan (8,000) in Dama, chasing adds minimal value while warning off Toimen and locking Player into Dealer's 4p–7p wait. Likewise, C (Fold genbutsu 4s) gives up an 8,000-pt Mangan ryanmen from 4th place (13,500) despite 3 live copies of Dealer genbutsu 2m still to be discarded.

**`.reveal.hidden_hands[0].role_tag`**

- Old: TOIMEN · SOUTH (1ST · 55,500) · HOLDING 2m!
- New: TOIMEN · SOUTH (1ST · 55,500) · HOLDING 2m

**`.reveal.hidden_hands[0].value_badge`**

- Old: Sees Player’s 6s tedashi, STILL discards Dealer’s genbutsu 2m next turn!
- New: Sees Player's 6s tedashi, still discards Dealer's genbutsu 2m next turn.

**`.reveal.hidden_hands[1].value_badge`**

- Old: 6s passes cleanly; staying Dama avoids locking into 4p/7p!
- New: 6s passes cleanly; staying Dama avoids locking into 4p/7p.

**`.reveal.outcome_text`**

- Old: Player pushed raw musuji tedashi 6s and stayed DAMA. On the VERY NEXT TURN, 8d Toimen (1st) saw the 6s tedashi, drew 4p, and STILL tossed Dealer’s genbutsu 2m: walking straight into Player’s 8,000-pt Mangan Ron (+9,000)!
- New: Player pushed raw musuji tedashi 6s and stayed Dama. On the next turn, 8d Toimen (1st) saw the 6s tedashi, drew 4p, and still discarded Dealer's genbutsu 2m into Player's 8,000-pt Mangan Ron (+9,000).

**`.reveal.stat_preview.sub`**

- Old: No warning penalty in Dama, whereas Chase Riichi collapses harvest 2.8×!
- New: No warning penalty in Dama, whereas Chase Riichi cuts the Ron rate 2.8×.

**`.chart.slide_title`**

- Old: Dangerous Musuji Tedashi Does NOT Scare Defenders Off 1st Riichi’s Genbutsu in Dama
- New: Dangerous Musuji Tedashi Does Not Scare Defenders Off 1st Riichi's Genbutsu in Dama

**`.chart.kpis[0].sub`**

- Old: Next seat still tosses held genbutsu after tedashi!
- New: Next seat still discards held genbutsu after tedashi

**`.chart.kpis[1].delta`**

- Old: +4.45 pp (no drop!)
- New: +4.45 pp (no drop)

**`.chart.svg.title`**

- Old: Rate Next Defender Discards 1st Riichi’s Held Genbutsu (%): Musuji Tedashi vs. Tsumogiri Dama
- New: Rate Next Defender Discards 1st Riichi's Held Genbutsu (%): Musuji Tedashi vs. Tsumogiri Dama

**`.chart.svg.groups[1].subtitle`**

- Old: Elite Throne defenders still feed 1st Riichi’s genbutsu
- New: Elite Throne defenders still discard 1st Riichi's genbutsu

**`.chart.svg.footnote`**

- Old: Defenders focus almost exclusively on the visible Riichi player; pushing musuji tedashi in Dama preserves the full genbutsu ron trap.
- New: Defenders focus almost exclusively on the visible Riichi player; pushing musuji tedashi in Dama preserves the full genbutsu Ron chance.

**`.chart.table_rule`**

- Old: Never convert a 5,200–8,000 genbutsu-wait Dama into Chase Riichi just because your entry cut is a dangerous musuji tedashi: defenders still throw the 1st Riichi’s genbutsu!
- New: Never convert a 5,200–8,000 genbutsu-wait Dama into Chase Riichi just because the entry cut is a dangerous musuji tedashi: defenders still discard the 1st Riichi's genbutsu.

**`.chart.caveat`**

- Old: If your hand lacks ordinary yaku or needs +1 han to clear a South All-Last score threshold, Chase Riichi still takes priority.
- New: If the hand lacks ordinary yaku or needs +1 han to clear a South All-Last score threshold, Chase Riichi still takes priority.

**`.cheatsheet.rule`**

- Old: Pushing musuji tedashi does NOT blow your Dama cover, still stay Dama on genbutsu waits.
- New: Pushing musuji tedashi does not reveal a Dama hand; still stay Dama on genbutsu waits.

**`.cheatsheet.metric`**

- Old: 17.7% vs 18.7% still tossed
- New: 17.7% vs 18.7% still cut

## WWYD 95 (q65_close2nd_chase_stick_dama)

24 changes

**`.question.brief[0]`**

- Old: South 4 (All-Last!), 1 Honba, 2 Riichi sticks on table, Turn 13 (21 left). In 2nd place (30,800), Player trails 1st Shimocha (33,000) by ONLY 2,200 pts while 4th-place Dealer Toimen (15,600) is in Riichi (*5p) and 3rd-place Kamicha (18,600) has 2 open melds (Chi 2m3m4m, Chi 2s3s4s).
- New: South 4 (All-Last), 1 Honba, 2 Riichi sticks on table, Turn 13 (21 left). In 2nd place (30,800), Player trails 1st Shimocha (33,000) by only 2,200 pts while 4th-place Dealer Toimen (15,600) is in Riichi (*5p) and 3rd-place Kamicha (18,600) has 2 open melds (Chi 2m3m4m, Chi 2s3s4s).

**`.question.brief[2]`**

- Old: ANY win (3,900 + 2,300 table sticks/honba = +6,200) already wins 1st place! Do you declare Chase Riichi or stay Dama?
- New: Any win (3,900 + 2,300 table sticks/honba = +6,200) already wins 1st place. Do you declare Chase Riichi or stay Dama?

**`.question.guided_focus.tag`**

- Old: ALL-LAST · ONLY 2,200 BEHIND 1ST · 3,900 ALREADY WINS!
- New: ALL-LAST · ONLY 2,200 BEHIND 1ST · 3,900 ALREADY WINS

**`.question.guided_hint`**

- Old: Every single Dama win already locks 1st place (37,000 vs 33,000). What does paying a 1,000-pt chase Riichi stick actually gain vs. cost you?
- New: Every single Dama win already locks 1st place (37,000 vs 33,000). What does paying a 1,000-pt Chase Riichi stick actually gain vs. cost you?

**`.question.options[0].subtitle`**

- Old: 3,900 on 3p–6p · ANY win takes 1st!
- New: 3,900 on 3p–6p · any win takes 1st

**`.reveal.verdict_headline`**

- Old: A: Cut Genbutsu 2m & Stay Dama (Zero Chase Upside!)
- New: A: Cut Genbutsu 2m & Stay Dama (Zero Chase Upside)

**`.reveal.verdict_sub`**

- Old: From close 2nd (≤3,000 behind) when all wins clear 1st, chasing loses 1st 255 vs 0 gained (−2.40 pp) & adds +1.26% 4ths!
- New: From close 2nd (≤3,000 behind) when all wins clear 1st, chasing loses 1st 255 vs 0 gained (−2.40 pp) & adds +1.26% 4ths.

**`.reveal.trap_label`**

- Old: B (Chase Riichi): ZERO 1st-place upside, −1,000 stick loss on draw/other win, AND locks out folding!
- New: B (Chase Riichi): zero 1st-place upside, −1,000 stick loss on draw/other win, and locks out folding.

**`.reveal.spotlights[0].title`**

- Old: 0 Gained vs. 255 Lost 1sts in Houou (When All Wins Take 1st!)
- New: 0 Gained vs. 255 Lost 1sts in Houou (When All Wins Take 1st)

**`.reveal.spotlights[0].body`**

- Old: When every ordinary Dama win already takes 1st (n=10,637 Houou; 11,409 Throne), paying the 1,000-pt chase stick gains literally 0 first places while LOSING 1st 255 times (−2.40 pp) and adding +1.26% 4ths!
- New: When every ordinary Dama win already takes 1st (n=10,637 Houou; 11,409 Throne), paying the 1,000-pt chase stick gains 0 first places while losing 1st 255 times (−2.40 pp) and adding +1.26% 4ths.

**`.reveal.spotlights[1].title`**

- Old: Genbutsu 2m Entry Preserves Silence & Fold Escape Hatch
- New: Genbutsu 2m Entry Keeps Dama Silence & the Option to Fold

**`.reveal.spotlights[1].body`**

- Old: Cutting Toimen’s fresh T13 genbutsu 2m keeps your 3p–6p tenpai invisible so opponents keep discarding 3p/6p, AND lets you fold if you draw danger tiles against Toimen’s Dealer Riichi or Kamicha’s 2 open melds (2m3m4m, 2s3s4s with Dora 2s)! Meanwhile, C (Fold genbutsu 5p) abandons a 3,900-pt 3p–6p tenpai that wins 1st place immediately on any Ron or Tsumo while entering on 100% genbutsu 2m.
- New: Cutting Toimen's fresh T13 genbutsu 2m keeps Player's 3p–6p tenpai hidden so opponents keep discarding 3p/6p, and lets Player fold on danger draws against Toimen's Dealer Riichi or Kamicha's 2 open melds (2m3m4m, 2s3s4s with Dora 2s). Meanwhile, C (Fold genbutsu 5p) gives up a 3,900-pt 3p–6p tenpai that wins 1st place immediately on any Ron or Tsumo while entering on 100% genbutsu 2m.

**`.reveal.spotlights[2].title`**

- Old: Staying Dama Even Lets You Upgrade to Aka 0p!
- New: Staying Dama Also Allows an Upgrade to Aka 0p

**`.reveal.spotlights[2].body`**

- Old: Because Player stayed unlocked in Dama, Player could even swap 5p → 0p two turns later without risking a 1,000-pt deposit or scaring off the table.
- New: Because Player stayed unlocked in Dama, Player could even replace 5p with 0p two turns later without risking a 1,000-pt deposit or scaring off the table.

**`.reveal.hidden_hands[0].value_badge`**

- Old: Stay unlocked in Dama so you can bail if you draw 1s/4s late!
- New: Stay unlocked in Dama so you can fold if you draw 1s/4s late

**`.reveal.outcome_text`**

- Old: Player cut genbutsu 2m and stayed DAMA (later swapping 5p → 0p), then Tsumo’d 3p for an 8,000-pt Mangan (Tsumo, Pinfu, Sanshoku, Aka 0p) to win the hanchan in 1st place (41,100 vs 31,000)!
- New: Player cut genbutsu 2m and stayed Dama (later replacing 5p with 0p), then won by Tsumo on 3p for an 8,000-pt Mangan (Tsumo, Pinfu, Sanshoku, aka 0p) to win the hanchan in 1st place (41,100 vs 31,000).

**`.chart.svg.legend[0].label`**

- Old: 1st Places LOST by Chasing
- New: 1st Places Lost by Chasing

**`.chart.svg.legend[1].label`**

- Old: 1st Places GAINED by Chasing
- New: 1st Places Gained by Chasing

**`.chart.svg.groups[0].rows[0].tag`**

- Old: −2.40 pp net!
- New: −2.40 pp net

**`.chart.svg.groups[1].rows[0].tag`**

- Old: −2.41 pp net!
- New: −2.41 pp net

**`.chart.controls`**

- Old: 2022–2026 South 1–4 closed non-furiten tenpai with ordinary yaku on EVERY wait vs. 1 paid Riichi; same-hand replay holding observed winners fixed.
- New: 2022–2026 South 1–4 closed non-furiten tenpai with ordinary yaku on every wait vs. 1 paid Riichi; same-hand replay holding observed winners fixed.

**`.chart.table_rule`**

- Old: In South close 2nd place (≤3,000 behind 1st) when your ordinary Dama win already clears 1st, NEVER pay a chase Riichi stick: stay Dama!
- New: In South close 2nd place (≤3,000 behind 1st) when your ordinary Dama win already clears 1st, never pay a Chase Riichi stick: stay Dama.

**`.chart.caveat`**

- Old: Once your deficit to 1st expands to 3,100–8,000 (where Dama falls short), the exact opposite rule applies: Chase Riichi jumps +15 to +18 pp in 1st place!
- New: Once your deficit to 1st expands to 3,100–8,000 (where Dama falls short), the opposite rule applies: Chase Riichi gains +15 to +18 pp in 1st place.

**`.cheatsheet.rule`**

- Old: South close 2nd (≤3,000 behind) when Dama clears 1st: NEVER chase; stay Dama.
- New: South close 2nd (≤3,000 behind) when Dama clears 1st: never chase; stay Dama.

## WWYD 96 (q56_south2_dama_leader_sniper)

29 changes

**`.meta.title`**

- Old: South 2nd-Place Direct-Hit Genbutsu Sniper
- New: South 2nd-Place Direct-Hit Genbutsu Dama

**`.meta.category`**

- Old: DAMA VS. OIKAKE
- New: DAMA VS. CHASE RIICHI

**`.meta.difficulty_reason`**

- Old: Multi-opponent placement sniper: in South 2nd vs 4th Riichi, staying Dama on 4th's genbutsu 9s snipes the folding Leader 5.7-9.0x more.
- New: Multi-opponent placement target: in South 2nd vs 4th Riichi, staying Dama on 4th's genbutsu 9s wins off the folding Leader 5.7-9.0x more.

**`.question.brief[2]`**

- Old: A 3,900 ron from 3rd/4th (+1,000 stick) leaves you short of 1st, but a DIRECT HIT on 1st overtakes 1st! Do you Chase Riichi or stay Dama?
- New: A 3,900 Ron from 3rd/4th (+1,000 stick) leaves you short of 1st, but a direct hit on 1st overtakes 1st. Do you Chase Riichi or stay Dama?

**`.question.guided_hint`**

- Old: 1st place wants to fold safely against 4th’s Riichi. What will 1st do with Shimocha’s genbutsu 9s if you stay silent in Dama vs. if you declare Chase Riichi?
- New: 1st place wants to fold safely against 4th's Riichi. What will 1st do with Shimocha's genbutsu 9s if you stay silent in Dama vs. if you declare Chase Riichi?

**`.reveal.verdict_headline`**

- Old: C: Cut 7s & Stay Dama (Snipe 1st Place!)
- New: C: Cut 7s & Stay Dama (Target 1st Place)

**`.reveal.verdict_sub`**

- Old: South 2nd staying Dama with a genbutsu wait hits 1st place directly 11.5%–12.9% vs. 1.3%–2.3%!
- New: South 2nd staying Dama with a genbutsu wait hits 1st place directly 11.5%–12.9% vs. 1.3%–2.3%.

**`.reveal.trap_label`**

- Old: A (Chase Riichi): immediately warns 1st place NOT to throw 9s!
- New: A (Chase Riichi): warns 1st place not to discard 9s

**`.reveal.spotlights[0].title`**

- Old: Shimocha’s 9s Turns 9s Into 1st’s Favorite Safe Tile
- New: Shimocha's 9s Turns 9s Into 1st's Favorite Safe Tile

**`.reveal.spotlights[0].body`**

- Old: Shimocha discarded 9s on T4 and T7. Because 1st place (32,800) is folding against 4th’s Riichi, 1st will happily toss 9s into an invisible Dama trap!
- New: Shimocha discarded 9s on T4 and T7. Because 1st place (32,800) is folding against 4th's Riichi, 1st will readily discard 9s into a hidden Dama wait.

**`.reveal.spotlights[1].title`**

- Old: Direct-Hit Math: 3,900 Off 1st = Instant 1st Place!
- New: Direct-Hit Math: 3,900 Off 1st = Instant 1st Place

**`.reveal.spotlights[1].body`**

- Old: Ron from 3rd/4th = +4,900 (29,500 vs 32,800, still 2nd). Direct hit on 1st swings 8,800 pts (29,500 vs 28,900): vaulting Player straight into 1st before All-Last! By contrast, B (Fold genbutsu 3p) abandons a clean 3,900-pt 6s–9s tenpai despite a risk-free 7s genbutsu entry, throwing away your best shot to overtake 1st.
- New: Ron from 3rd/4th = +4,900 (29,500 vs 32,800, still 2nd). Direct hit on 1st swings 8,800 pts (29,500 vs 28,900), moving Player into 1st before All-Last. By contrast, B (Fold genbutsu 3p) breaks a clean 3,900-pt 6s–9s tenpai despite a risk-free 7s genbutsu entry, giving up the best shot to overtake 1st.

**`.reveal.spotlights[2].body`**

- Old: Cutting Shimocha’s fresh genbutsu 7s looks like a standard fold, giving 1st place zero reason to suspect Player is tenpai on 6s–9s.
- New: Cutting Shimocha's fresh genbutsu 7s looks like a standard fold, giving 1st place zero reason to suspect Player is tenpai on 6s–9s.

**`.reveal.hidden_hands[0].role_tag`**

- Old: KAMICHA · SOUTH (1ST · 32,800) · HOLDING 9s!
- New: KAMICHA · SOUTH (1ST · 32,800) · HOLDING 9s

**`.reveal.hidden_hands[0].value_badge`**

- Old: Holds Shimocha’s genbutsu 9s: walks right into Player’s Dama!
- New: Holds Shimocha's genbutsu 9s: deals into Player's Dama

**`.reveal.hidden_hands[1].value_badge`**

- Old: Pinfu Riichi, folding 1st only cares about Shimocha’s genbutsu
- New: Pinfu Riichi, folding 1st only cares about Shimocha's genbutsu

**`.reveal.outcome_text`**

- Old: 9d Player cut genbutsu 7s and stayed DAMA. Kamicha (1st) folded against Shimocha’s Riichi by discarding Shimocha’s genbutsu 9s: walking straight into Player’s 3,900-pt Ron (+4,900 vs −3,900 = 29,500 vs 28,900, taking 1st place heading into South 4)!
- New: 9d Player cut genbutsu 7s and stayed Dama. Kamicha (1st) folded against Shimocha's Riichi by discarding Shimocha's genbutsu 9s, dealing into Player's 3,900-pt Ron (+4,900 vs −3,900 = 29,500 vs 28,900, taking 1st place heading into South 4).

**`.reveal.stat_preview.sub`**

- Old: 5.7×–9.0× higher direct ron from the folding Leader across all 3 rooms
- New: 5.7×–9.0× higher direct Ron from the folding Leader across all 3 rooms

**`.chart.slide_title`**

- Old: South 2nd Direct-Hit Sniper: Dama With a Genbutsu Wait Hits 1st Place 5.7×–9.0× More Often
- New: South 2nd Direct-Hit Dama: A Genbutsu Wait Hits 1st Place 5.7×–9.0× More Often

**`.chart.svg.groups[0].subtitle`**

- Old: Only direct ron from 1st takes 1st; 3rd/4th declared Riichi
- New: Only direct Ron from 1st takes 1st; 3rd/4th declared Riichi

**`.chart.svg.groups[0].rows[0].tag`**

- Old: +10.24 pp (9.0×!)
- New: +10.24 pp (9.0×)

**`.chart.svg.groups[0].rows[2].tag`**

- Old: +10.65 pp (5.7×!)
- New: +10.65 pp (5.7×)

**`.chart.svg.groups[1].rows[0].tag`**

- Old: +10.32 pp (7.5×!)
- New: +10.32 pp (7.5×)

**`.chart.svg.groups[2].rows[0].tag`**

- Old: +7.63 pp (4.9×!)
- New: +7.63 pp (4.9×)

**`.chart.svg.footnote`**

- Old: Paired ryanmen overall (2022–2026): staying Dama harvests 7.54%/copy vs 2.67%/copy on Chase Riichi (Houou).
- New: Paired ryanmen overall (2022–2026): staying Dama wins 7.54%/copy vs 2.67%/copy on Chase Riichi (Houou).

**`.chart.controls`**

- Old: South 2nd-place closed non-furiten tenpai with ordinary yaku facing 3rd/4th's paid Riichi, where ONLY a direct ron off 1st overtakes 1st.
- New: South 2nd-place closed non-furiten tenpai with ordinary yaku facing 3rd/4th's paid Riichi, where only a direct Ron off 1st overtakes 1st.

**`.chart.table_rule`**

- Old: In South 2nd place when a direct Dama ron off 1st overtakes 1st and your wait includes 3rd/4th’s genbutsu, ALWAYS stay Dama to snipe the folding Leader!
- New: In South 2nd place when a direct Dama Ron off 1st overtakes 1st and your wait includes 3rd/4th's genbutsu, always stay Dama to target the folding Leader.

**`.chart.caveat`**

- Old: If even a direct Dama ron off 1st falls short of 1st place (e.g., 2,000 hand trailing by 7,000 in All-Last), Chase Riichi is mandatory for extra han.
- New: If even a direct Dama Ron off 1st falls short of 1st place (e.g., 2,000 hand trailing by 7,000 in All-Last), Chase Riichi is mandatory for extra han.

**`.cheatsheet.rule`**

- Old: South 2nd direct-hit gap + genbutsu wait vs 3rd/4th Riichi: stay Dama to snipe 1st.
- New: South 2nd direct-hit gap + genbutsu wait vs 3rd/4th Riichi: stay Dama to target 1st.

## WWYD 97 (q67_close3rd_chase_stick_dama)

25 changes

**`.meta.difficulty_reason`**

- Old: Subtle South placement inversion: in close 3rd (+800 over 4th), the 1,000-pt Chase Riichi stick alone drops you to 4th 7.22% of the time.
- New: Subtle South placement inversion: in close 3rd (+800 over 4th), the 1,000-pt Chase Riichi stick alone drops 3rd to 4th 7.22% of the time.

**`.question.brief[0]`**

- Old: South 3, 1 Honba, 1 Riichi stick, Turn 8 (39 left). In 3rd place (13,500), Player leads 4th-place Shimocha (12,700) by ONLY +800 pts while 2nd-place Dealer Toimen (18,600) is in Riichi (*9m).
- New: South 3, 1 Honba, 1 Riichi stick, Turn 8 (39 left). In 3rd place (13,500), Player leads 4th-place Shimocha (12,700) by only +800 pts while 2nd-place Dealer Toimen (18,600) is in Riichi (*9m).

**`.question.brief[2]`**

- Old: Paying a 1,000-pt Chase Riichi stick IMMEDIATELY drops you to 12,500 (BEHIND 4th’s 12,700!). Do you Chase Riichi, fold genbutsu 4p, or stay Dama?
- New: Paying a 1,000-pt Chase Riichi stick immediately drops you to 12,500 (behind 4th's 12,700). Do you Chase Riichi, fold genbutsu 4p, or stay Dama?

**`.question.guided_focus.tag`**

- Old: ONLY +800 ABOVE 4TH · 1,000 STICK DROPS YOU TO 4TH!
- New: ONLY +800 ABOVE 4TH · 1,000 STICK DROPS YOU TO 4TH

**`.question.guided_hint`**

- Old: You already hold 5,200 pts in Dama (which vaults you into 2nd!). How often does the 1,000-pt chase deposit ALONE dump a close 3rd-place player into 4th?
- New: You already hold 5,200 pts in Dama (which lifts you into 2nd). How often does the 1,000-pt chase deposit alone drop a close 3rd-place player into 4th?

**`.question.options[1].subtitle`**

- Old: Abandon 5,200 ryanmen tenpai
- New: Give up 5,200 ryanmen tenpai

**`.question.options[2].subtitle`**

- Old: 5s–8s · keeps +800 lead over 4th & fold option!
- New: 5s–8s · keeps +800 lead over 4th & fold option

**`.reveal.verdict_headline`**

- Old: C: Cut 7m & Stay Dama (Protect Your +800 Lead Over 4th!)
- New: C: Cut 7m & Stay Dama (Protects the +800 Lead Over 4th)

**`.reveal.verdict_sub`**

- Old: From close 3rd (≤3,000 above 4th), the 1,000-pt chase stick ALONE drops you to 4th 7.22% of the time!
- New: From close 3rd (≤3,000 above 4th), the 1,000-pt chase stick alone drops Player to 4th 7.22% of the time.

**`.reveal.trap_label`**

- Old: A (Chase Riichi): immediately puts you 200 pts BEHIND 4th on any draw or other-seat win!
- New: A (Chase Riichi): immediately puts Player 200 pts behind 4th on any draw or other-seat win

**`.reveal.spotlights[0].title`**

- Old: The 1,000-Pt Stick Alone Triggers a 7.2% Drop to 4th!
- New: The 1,000-Pt Stick Alone Triggers a 7.2% Drop to 4th

**`.reveal.spotlights[0].body`**

- Old: In Houou (n=26,798) and Throne (n=26,600), the 1,000-pt chase deposit ALONE dumps close 3rd (≤3,000 above 4th) into 4th place 7.22% and 7.18% of the time (+6.99% on yaku hands in Houou)!
- New: In Houou (n=26,798) and Throne (n=26,600), the 1,000-pt chase deposit alone drops close 3rd (≤3,000 above 4th) into 4th place 7.22% and 7.18% of the time (+6.99% on yaku hands in Houou).

**`.reveal.spotlights[1].title`**

- Old: 5,200 Dama Already Vaults You Straight Into 2nd Place
- New: 5,200 Dama Already Lifts Player Into 2nd Place

**`.reveal.spotlights[1].body`**

- Old: With 1st way ahead at 54,200, you aren’t chasing 1st: you’re fighting 4th avoidance and 2nd place! A 5,200 Dama win (+1,300 stick/honba) launches Player to 20,000 (clean 2nd) without risking the 1,000-pt drop! Meanwhile, B (Fold genbutsu 4p) abandons a 5,200-pt 2-Dora 5s–8s ryanmen on Turn 8 that vaults you straight into 2nd place.
- New: With 1st far ahead at 54,200, Player isn't chasing 1st: the fight is 4th avoidance and 2nd place. A 5,200 Dama win (+1,300 stick/honba) lifts Player to 20,000 (clean 2nd) without risking the 1,000-pt drop. Meanwhile, B (Fold genbutsu 4p) gives up a 5,200-pt 2-Dora 5s–8s ryanmen on Turn 8 that lifts Player into 2nd place.

**`.reveal.spotlights[2].body`**

- Old: If Toimen Dealer pushes or you draw a lethal tile late, Dama lets you bail out cleanly while keeping your 13,500 > 12,700 edge over 4th.
- New: If Toimen Dealer pushes or Player draws a dangerous tile late, Dama lets Player fold while keeping the 13,500 > 12,700 edge over 4th.

**`.reveal.hidden_hands[0].wait_label`**

- Old: CHIITOITSU WAIT
- New: CHIITOI WAIT

**`.reveal.hidden_hands[0].value_badge`**

- Old: 7m passes cleanly! Dealer soon draws & drops 5s into Player’s Dama!
- New: 7m passes. Dealer soon draws & discards 5s into Player's Dama

**`.reveal.outcome_text`**

- Old: 8d Player respected the +800 gap over 4th, cut 7m and stayed DAMA (5,200) on 5s–8s. Toimen Dealer tossed 5s straight into Player’s 5,200-pt Ron (Tanyao, Dora 4m, Aka 0s): catapulting Player from 3rd to 2nd (20,000 vs 13,100)!
- New: 8d Player respected the +800 gap over 4th, cut 7m and stayed Dama (5,200) on 5s–8s. Toimen Dealer discarded 5s into Player's 5,200-pt Ron (Tanyao, Dora 4m, aka 0s), moving Player from 3rd to 2nd (20,000 vs 13,100).

**`.chart.slide_title`**

- Old: Close 3rd Place (≤3,000 Above 4th): The 1,000-Pt Chase Stick ALONE Drops You to 4th ~7.2%!
- New: Close 3rd Place (≤3,000 Above 4th): The 1,000-Pt Chase Stick Alone Drops 3rd to 4th ~7.2%

**`.chart.svg.title`**

- Old: Added 4th-Place Rate (%) From the 1,000-Pt Chase Deposit ALONE in South Close 3rd (≤3,000 Above 4th)
- New: Added 4th-Place Rate (%) From the 1,000-Pt Chase Deposit Alone in South Close 3rd (≤3,000 Above 4th)

**`.chart.svg.groups[0].rows[0].tag`**

- Old: Pure 1,000-pt tax!
- New: Pure 1,000-pt cost

**`.chart.svg.footnote`**

- Old: In Houou/Throne, 4th-place penalties heavily outweigh 1st-place bonuses: paying +7% added 4ths when 1st is unreachable (54,200!) is huge negative placement EV.
- New: In Houou/Throne, 4th-place penalties heavily outweigh 1st-place bonuses: paying +7% added 4ths when 1st is unreachable (54,200) is strongly negative placement EV.

**`.chart.controls`**

- Old: 2022–2026 South 1–4 close 3rd place (≤3,000 above 4th after 1st Riichi stick) facing 1 Riichi; testing how often the 1,000-pt stick alone flips 3rd to 4th.
- New: 2022–2026 South 1–4 close 3rd place (≤3,000 above 4th after 1st Riichi stick) facing 1 Riichi; testing how often the 1,000-pt stick alone drops 3rd to 4th.

**`.chart.table_rule`**

- Old: In South close 3rd (≤3,000 above 4th, especially ≤1,500) with an existing-yaku 3,900–5,200 tenpai, STAY DAMA to dodge the 7.2% stick-induced 4th-place drop!
- New: In South close 3rd (≤3,000 above 4th, especially ≤1,500) with an existing-yaku 3,900–5,200 tenpai, stay Dama to avoid the 7.2% stick-induced 4th-place drop.

**`.chart.caveat`**

- Old: If your hand has NO yaku (must Riichi to win) or is only 1,300 pts while 4th is Dealer in All-Last, chasing can still be necessary.
- New: If the hand has no yaku (must Riichi to win) or is only 1,300 pts while 4th is Dealer in All-Last, chasing can still be necessary.
