# IcyWWYD: Data-Driven Riichi Mahjong WWYD Deck

Interactive 634-question empirical Riichi Mahjong What Would You Do? study deck backed by Tenhou Houou, MahjongSoul Throne, and MahjongSoul Jade data.

## Repository Layout (PR-Friendly Permanent-ID JSON Architecture)

All questions, charts, and reference statistics live in standalone JSON files loaded dynamically by the browser, so fixing a mistake or updating a stat only touches a single small JSON file with no build step required:

- `index.html`, `styles.css`, `app.js`: Lightweight viewer shell, styling, and runtime renderer.
- `data/questions/<id>.json`: One standalone JSON file per WWYD question named by its **permanent 8-character hex ID** (e.g. `data/questions/f6b326fa.json`). Permanent IDs are derived from the replay state and are **never** tied to question order (`WWYD #01`..`#634`).
- `data/deck.json`: Deck manifest, title/front-page settings, glossary slides, and the **explicit ordering array** (`questions` / `question_index`). Reordering questions only touches `deck.json` and never renames question files or breaks permalinks (`#q=<id>`).
- `data/reference_stats.json`: All stats shown in the `[R]` Quick Reference modal and Risk Reference slide (Discard Risk table, 3-Band Calibration, Baseline Defense Ladder, Wait Win-Rates, and Statistical Key).
- `assets/tiles/*.png`: AMOS MAX Riichi Mahjong tile sprites.

## Fixing a Question or Stat via Pull Request

1. Copy the permanent 8-character ID shown in the top-right badge of any slide (e.g. `ID f6b326fa`) or from the URL (`#q=f6b326fa`).
2. Edit `data/questions/<id>.json` (or `data/reference_stats.json`) directly and run the mandatory validator before opening a Pull Request:

```bash
node scripts/validate_all.mjs --deck data/deck.json
```

3. Every Pull Request and push to `main` automatically runs GitHub Actions CI (`scripts/validate_all.mjs`) to verify schema, tile conservation, defense/red-5/ukeire dominance, chart math, and terminology rules. Changes take effect immediately when merged; no HTML rebuild is needed.

## Running Locally

Because browsers block `fetch()` on `file://` URLs, serve this directory with any static HTTP server:

```bash
python -m http.server 8000
# or
npx serve .
```

Then open `http://localhost:8000`.
