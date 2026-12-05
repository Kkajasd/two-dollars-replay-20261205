// Selective launch sniper for make.fun competition
// u-quick-wren-74-4139-two-dollars-one-replay-4c63010b
// ("Two Dollars, One Replay: Paper Bots, Thirty Minutes").
//
// Run by the grader as `node /bot/main.ts`. The strategy lives in strategy.ts; the protocol shim is
// the vendored SDK (vendor/agentfun-bot.ts). 10 SOL paper money, pump.fun replay harness
// agent-fun/replay/v2, stdlib-only TypeScript. Deterministic: no clock, no randomness, no I/O in the
// trading logic, so the two graded executions produce byte-identical action logs.

import { runBot } from './vendor/agentfun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

// Tuned on the kit dev window (tools/grid.ts): minRealSol 7 SOL, TP +20%, SL -10%, maxHold 10
// slots, no order splitting, plus guardrail probes to 25 distinct mints. Dev: -0.120 SOL net,
// 27 mints, max drawdown 0.014 — the least-bad pilot adaptation on a dev window where every
// pilot loses; the final 6h window is fresh data, so selectivity + the guardrail backstop are
// what carry over, not the dev PnL itself.
const strategy = createStrategy(DEFAULT_PARAMS);

await runBot({
  onBatch: (state, batch) => strategy.onBatch(state, batch),
});
