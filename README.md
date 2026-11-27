# Bargain Radar — Real Black Friday Deals, Checked Today

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/agungtriyonode/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/agungtriyonode/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A Black Friday deal finder for [make.fun's Black Friday deal finder bounty](https://make.fun/bounty/black-friday-deal-finder-01): 36 real Black Friday and Cyber Monday deals at 6 stores, each price-checked on 27 November 2026 (five kitchen and beauty rows verified on the store's own site on 25 November 2026). Every deal shows its product, store, store link, sale price, usual price, discount, check time and source — plus an honest verdict: **New low**, **Strong price**, or **Routine sale**.

## What it does

- Search across all 36 deals, filter by category (9), store (6) or minimum discount, sort by deal score, biggest discount, most dollars saved, or price.
- A deal score (1–100) ranks each deal from its discount, cash saved and verdict.
- Every deal has its own page with the price math written out, the evidence behind its verdict, and related deals in the same category.
- Static files only: no build step, no network requests, no external fonts or scripts. Works on desktop and on a phone.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

Build the hand-in output (what the grader runs):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `app/index.html` — page shell, controls and footer
- `app/style.css` — all styling
- `app/deals.js` — the 36 checked deals
- `app/dealmath.js` — discount, savings, deal score and money formatting
- `app/dealfilters.js` — search, filter and sort
- `app/dealrender.js` — deal grid and deal detail pages
- `app/main.js` — state, hash routes (`#/` and `#/deal/<id>`) and controls
- `main.ts` — copies `app/` and `screenshots/` to `/output` and writes `dossier.json`
- `screenshots/` — 4 real renders of the site in a browser

Prices in US dollars. Store names belong to their owners; this board is independent and unaffiliated.
