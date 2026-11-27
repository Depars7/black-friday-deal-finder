# Real Deal — Black Friday 2026

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Depars7/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Depars7/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A Black Friday and Cyber Monday deal finder of real deals, checked today. Thirty-two deals across nine categories from Amazon, Best Buy, Walmart and Target — each with its store, a link to it there, the sale price, the usual price and the time its price was checked — searchable and filterable by category, store and discount, with an honest verdict on every deal saying whether it is really a deal.

## What makes a deal real

Every deal carries a verdict computed from its checked prices: **REAL DEAL** (40% off or more), **GOOD DEAL** (20–39% off), **MODEST CUT** (under 20% off) — plus a short note saying why it is genuinely good, or, where the discount is thin, why it is barely a deal at all. Prices were checked on Friday 27 November 2026, 08:10 UTC, from deal roundups that name the store, the sale price and the usual price; a deal whose price or store could not be verified was left out rather than guessed.

## Run it

The site is plain static files under `app/` — no build step, no network request at runtime. Serve it and open `app/index.html`, or run the program to hand it in:

```sh
node serve.ts   # then open http://localhost:8080
```

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # copies app/ + screenshots/ to /output and writes /output/dossier.json
```

## The site

- Search by product, store or category; filter by category, store and discount (20%+, 40%+, 50%+); sort by biggest discount, biggest saving or lowest price.
- A deal detail view with the full price story, the verdict and its reason, the store link, and the check time and source.
- A phone layout (single column at 390px) alongside the desktop board.

---

<sub>Entered on [make.fun](https://make.fun/?ref=msejxs9e&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
