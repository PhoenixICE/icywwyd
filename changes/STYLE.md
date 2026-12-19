# WWYD deck style sheet (approved vocabulary)

Every word in deck text must fit this sheet. Anything not on it is an error, even if no rule names it.
Approved by Icy, 2026-12-19. Enforced by check_terms.mjs (runs inside build_deck.mjs).

## 1. Tiles
- Suited tiles: 1m-9m, 1p-9p, 1s-9s. 0m / 0p / 0s ONLY for a red five; a normal five is 5m / 5p / 5s.
- Honor tiles in a sentence use the full name: Haku, Hatsu, Chun, East, South, West, North.
  "Hatsu is the most dangerous tile here", "Discard Hatsu", "Pon Chun", "Dora is Hatsu", "2-gire West".
- Honor tiles in a tile list, hand, wait or meld notation use the codes Wh, Gr, Rd, E, S, W, N.
  "(S, Gr, 1m, W)", "44556m 666p SS WW", "6s/Gr shanpon", "WhWh pair", "Chi 567p + Pon Rd" inside a list of melds.
- NEVER F / C / P (internal image codes). Never White Dragon / Red Dragon / Green Dragon.
- Seats and rounds are always words: "East (dealer)", "South 2", "Player (North, 4th)".
- A bare letter A-F is an answer option, so write it as "option C" or "C (3p)", never a bare letter beside tiles.
- Groups: honors, terminals, simples, honors & terminals.

## 2. Actions (the only verbs allowed for what happens to a tile)
- discard (preferred) / cut (allowed when the sentence is long and the shorter word reads better)
- draw, keep, hold, pass (a tile not called), push, fold
- call Chi / Pon / Kan, declare Riichi / Ankan, win by Ron / Tsumo, deal in
- tedashi and tsumogiri are nouns or adjectives: "discarded 3m tsumogiri", "a tedashi 4m". Never "tsumogiried", "tsumogiri'd", "tsumogiris".
- "called Pon on 8s", never "ponned"; "called Chi", never "chi'd"; "won by Tsumo on 5p", never "Tsumo'd" / "tsumoed".
- NOT allowed for tiles: shed, trim, dump, toss, throw, ditch, burn, spend, drop, abandon, chuck, bin, rip, slash, flip (except dora indicators: "flips a kan-dora"). This list is examples only; the rule is the allowlist above.

## 3. Japanese terms
- Allowed: everything on the deck's 3 glossary slides, plus Dora, Kan-dora, Ura-dora, Ron, Tsumo, Han, Fu, Yaku, Mangan, Haneman, Baiman, Sanbaiman, Menzen, Furiten, Rinshan, and yaku names (Tanyao, Pinfu, Yakuhai, Ittsu, Sanshoku, Iipeikou, Honitsu, Chinitsu, Toitoi, Kokushi). Room names: Tenhou / Houou, MahjongSoul / Throne / Jade.
- Also allowed (Icy, 2026-12-19): Chiitoi (not Chiitoitsu), Keiten (not keishiki tenpai), sakigiri, mawashi, hanchan, hell wait, ankou, Chase Riichi (not Oikake).
- Any other Japanese term: do not add it. Use English, or flag it for Icy.
- Case: Riichi, Dama, Ron, Tsumo, Pon, Chi, Kan in title case; tenpai, noten, genbutsu, suji, musuji, kabe, ukeire in lower case mid-sentence. ALL CAPS only in badge/tag fields that are already all caps (role_tag, wait_label, guided_focus.tag).
- Spellings: Chiitoi (not Chiitoitsu / Seven Pairs), one-chance (not 1-chance), half-suji, aka 5 for the tile and aka dora for the bonus (not Akadora / AKA DORA), Exhaustive Draw.

## 4. Tone: let the data speak
- No hype: crush, massive, explode, nuke, insane, huge, slash, kill, spike, dodge, escape, backfire, "Myth Busted", "trap" as a verb, "SAFE!".
  Use neutral verbs: beats, lowers, raises, removes, avoids, outperforms, gives up.
- No emphasis caps in prose ("EVEN BIGGER", "VERY FIRST", "ALWAYS", "NEVER") -> normal case.
- Exclamation marks: none in prose. Numbers carry the point.
- "Trap" stays only as the established label of the wrong option (trap_label field, "Trap B").

## 5. People and punctuation
- Seats: Player, Shimocha, Toimen, Kamicha, Dealer. "Player" in narration; "you" only in the question prompt.
- Straight apostrophe ' only (never the curly one).

## 6. Glossary terms (always allowed, never replace them with English)
Tedashi, Tsumogiri, Riichi tile, Aka dora, Aka-soba, Shonpai, 1-gire, 2-gire (and 0-gire), X out / X live, Chi, Pon, Kan, Chiitoi, Tanyao, Pinfu, Yakuhai, Ittsu,
Genbutsu, Suji, Nakasuji, Half-suji, Musuji, Morohikkake, Kabe, One-chance, Sotogawa, Betaori,
Ryanmen, Kanchan, Penchan, Shanpon, Tanki, Shanten, Tenpai, Dama, Sensei Riichi, Chase Riichi (the glossary notes the Japanese name Oikake once), Ippatsu, Ura-dora, Keiten, Noten bappu, Renchan, Haitei, Houtei, Honba, Kyotaku,
Gyakugiri, Matagi, Matagi-suji, Ura-suji, Kara-dama, Ukeire, Kuinobashi, Katagari, Ankan, Daiminkan, Shouminkan, Kakan, Sanshoku.
Suit names Manzu / Pinzu / Souzu are allowed (capitalised).

## 7. Rulings
- Riichi after an opponent's Riichi is "Chase Riichi" everywhere (Icy, 2026-12-19); never "Oikake" outside the glossary definition.
- Do NOT replace glossary terms: Kyotaku stays Kyotaku (not "Riichi sticks"), betaori stays betaori, Souzu stays Souzu.
- yaochuu -> "honors & terminals".
- Short forms 1C, 1-Ch, Soto, Soto+1C -> not allowed. Write one-chance / sotogawa; if a tag would overflow, reword it shorter.
- "Aka-5", "Aka-0s" -> aka 5 / aka 0s. "Aka 0p" inside a han list -> "aka 0p".
- "backfire(s)" -> "fails" / "reverses" as fits; no single coined replacement noun.
- "flip" meaning a ranking reversal -> "reversal" / "reverses". Dora indicator flips stay.
- "Trap" stays as a noun naming the wrong option or a known pattern ("4->*2 Trap"); never as hype.
- "feed", "snipe/sniper" -> neutral verbs (deal in, target).
- Never fix facts here; flag suspected factual errors instead.
- Bracket notation "Pon[PPP]" / "Pon[888p]" in prose -> "Pon Wh" / "Pon 8p" style ("called Pon on Wh" in narration).

## Review rulings (2026-12-19)

- **you / Player**: the question brief and hint speak to the viewer ("Which tile do you cut?"). General advice (rule, table rule, caveat that applies to any hand) also says "you". Reveal narration about this specific hand says Player.
- **w/**: allowed only inside brackets, value badges and chart legends where space is tight ("8,000+ w/ Ura"). Titles, headlines and sentences write "with".
- **ura-dora / rinshan**: lowercase in sentences ("an extra ura-dora", "rinshan draw"); capitalized in han lists where it acts as a yaku ("Riichi, Chiitoi, Ura-dora", "Rinshan Tsumo"); title case in slide titles ("Extra Ura-Dora"); short "Ura" inside score brackets.
- **no genbutsu**: say "no genbutsu" / "out of genbutsu", never "naked".
- **Guided hints** steer the reasoning but never name the answer tile.
- **Yaku names**: Houtei (not Houtei Raoyui). Sanankou is approved as a yaku name.
- **Red fives**: tiles are "aka 5" (generic) or 0m/0p/0s (specific). Han lists count them like dora: "Aka 2", "Dora 3".
- **Sotogawa read lost**: say "voids" ("Late Matagi Voids Early Sotogawa"); not ruin, erase or cancel.
