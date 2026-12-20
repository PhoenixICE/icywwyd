# IcyWWYD: Data-Driven Riichi Mahjong WWYD Deck

Interactive 558-question empirical Riichi Mahjong What Would You Do? study deck backed by Tenhou Houou, MahjongSoul Throne, and MahjongSoul Jade data.

## Repository Layout (PR-Friendly JSON Architecture)

All questions, charts, and reference statistics live in standalone JSON files loaded dynamically by the browser, so fixing a mistake or updating a stat only touches a single small JSON file with no build step required:

- `index.html`, `styles.css`, `app.js`: Lightweight viewer shell, styling, and runtime renderer.
- `data/questions/q*.json`: One standalone JSON file per WWYD question (board state, options, hidden reveal, spotlights, replay outcome, and 3-room chart data).
- `data/reference_stats.json`: All stats shown in the `[R]` Quick Reference modal and Risk Reference slide (Discard Risk table, 3-Band Calibration, Baseline Defense Ladder, Wait Win-Rates, and Statistical Key).
- `data/deck.json`: Deck manifest, title/front-page settings, glossary slides, section order, and question index.
- `assets/tiles/*.png`: AMOS MAX Riichi Mahjong tile sprites.

## Fixing a Question or Stat via Pull Request

1. Find the question file in `data/questions/` (or reference stats in `data/reference_stats.json`).
2. Edit the JSON directly and open a Pull Request. Changes take effect immediately when merged; no HTML rebuild is needed.

## Running Locally

Because browsers block `fetch()` on `file://` URLs, serve this directory with any static HTTP server:

```bash
python -m http.server 8000
# or
npx serve .
```

Then open `http://localhost:8000`.
