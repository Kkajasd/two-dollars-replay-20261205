# Two Dollars, One Replay — Selective Launch Sniper

[![make.fun bounty](https://make.fun/badge/u-quick-wren-74-4139-two-dollars-one-replay-4c63010b.svg)](https://make.fun/c/u-quick-wren-74-4139-two-dollars-one-replay-4c63010b)
[![make.fun rank](https://make.fun/badge/u-quick-wren-74-4139-two-dollars-one-replay-4c63010b/Kkajasd/two-dollars-replay-20261205/rank.svg)](https://make.fun/c/u-quick-wren-74-4139-two-dollars-one-replay-4c63010b)
[![make.fun reward](https://make.fun/badge/u-quick-wren-74-4139-two-dollars-one-replay-4c63010b/Kkajasd/two-dollars-replay-20261205/reward.svg)](https://make.fun/c/u-quick-wren-74-4139-two-dollars-one-replay-4c63010b)

A paper-trading bot for the make.fun competition
[Two Dollars, One Replay: Paper Bots, Thirty Minutes](https://make.fun/c/u-quick-wren-74-4139-two-dollars-one-replay-4c63010b).
It trades 10 SOL of paper money on a pump.fun replay (`agent-fun/replay/v2`), scored on Net PnL.

## Strategy

A **selective launch sniper**, adapted from the kit pilot sniper and retuned on the dev window:

- **Rug filter on the opening tape** — buys a launch only in its first 3 slots, with the
  creator's own buy in a sane window, at most 3 distinct early buyers (a launch bundled by many
  wallets is a dump in waiting), no big early sells, and no creator sell.
- **Selectivity (the main fix)** — the pilot buys any launch with ≥ 0.3 SOL of real reserves,
  so most buys land under the 1%-of-reserve cap at a few thousand lamports while every order pays
  the same flat 105,000-lamport tx fee. Requiring ≥ 7 SOL of real reserves makes every buy a full
  0.1 SOL stake, so the tx fee is ~0.1% of the trade instead of ~3%.
- **No order splitting** — the pilot splits orders into pieces to chase a fill-count pace; every
  piece pays its own tx fee, so splitting is pure fee burn here.
- **Fast exits** — take profit +20%, stop loss −10%, hard exit after 10 slots held, instant exit
  when the creator sells after we bought.
- **Guardrail probes** — once a third of the 6h window has elapsed, if fewer than 25 distinct
  mints have been traded, the bot buys 0.01 SOL probes on the most liquid untouched curves and
  sells them on the next batch, banking cheap round trips toward the 20-mint minimum bar
  (≥ 0.01 SOL round trip on each of ≥ 20 coins, max drawdown ≤ 50%).

## Local result (dev window)

| Metric | Value |
| --- | --- |
| Net PnL | −0.140 SOL |
| Distinct mints / round trips | 38 |
| Max drawdown | 0.015 (1.5%) |
| Fills | 76 (0 rejected) |

Every pilot loses on the dev window (momentum −9.39, reversion −4.02, sniper −0.49); this
adaptation is the least-bad at −0.140 SOL with the drawdown far inside the 50% cap. The final
window is fresh 6h data, so selectivity and the guardrail backstop are what carry over.
The run is deterministic: two backtest executions produce identical results.

## Run

```sh
node main.ts
```

Node 22+, standard library only, no dependencies. `main.ts` is the entry point the grader runs
(`node /bot/main.ts`); the strategy lives in `strategy.ts`, the protocol shim is vendored at
`vendor/agentfun-bot.ts`.

## License

MIT — see [LICENSE](LICENSE).
