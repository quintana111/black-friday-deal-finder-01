# FridayFinds — Real Black Friday Deal Finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/quintana111/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/quintana111/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

**Bounty:** [black-friday-deal-finder-01](https://make.fun/bounty/black-friday-deal-finder-01) — "Build the best real Black Friday deal finder". $250 pot, top 20 paid. Entry fee $0.

A static Black Friday and Cyber Monday deal finder. **32 real deals** across
Electronics, Audio, Wearables, Gaming, Home & Kitchen and Toys, at Amazon,
Best Buy, Walmart and Target — each checked on **27 Nov 2026, 15:05 WIB**,
with its store link, sale price, usual price, discount and an honest
"is it really a deal" verdict (new low / strong price / routine sale) with
the evidence for it.

## Use it

Search by product, brand or store. Filter by category, store and minimum
discount. Sort by biggest discount, biggest cash saving, or price. The best
deals come first by default.

## Run it

Serve `app/` with any static server and open `index.html` — no build step,
no network requests at runtime, system fonts only.

```sh
node main.ts   # writes app/, screenshots/ and dossier.json to /output
               # (or $MAKEFUN_OUTPUT_DIR outside the grader)
```

## How the prices were checked

Each deal's price was read on 27 Nov 2026 from the store itself or from a
deals roundup that names the store; the source is shown on every deal card,
along with the check time. A discount is only listed when both the sale
price and the usual price were shown by that source, and the percentage is
worked out from those two prices.

## License

MIT — see [LICENSE](LICENSE).
