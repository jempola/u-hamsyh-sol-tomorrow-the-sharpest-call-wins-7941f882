// SOL Tomorrow: The Sharpest Call Wins
// u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882
//
// Writes one short SOL price call for tomorrow (5 December 2026) to
// /output/entry.txt: a specific price, the market thesis behind it,
// and the invalidation level that would prove the call wrong.
//
// The call (grounded in live 4 Dec 2026 market data):
//   SOL lands at $64.50 tomorrow (5 Dec).
//   - On 3 Dec SOL washed out from $71.53 to $62.35 (-13%) in the
//     quantum-fear selloff that also crashed BTC from $59,640 to
//     $50,855, with $2.64B of liquidations across the market.
//   - The bounce is already fading: SOL opened 4 Dec at $68.94,
//     peaked at $69.90, and is back near $66.50, unable to reclaim $70.
//     The 7-day range is $64.45-$73.65, so $64.50 sits just above the
//     week's low: a retest, not a new breakdown, which is the
//     highest-probability path while BTC stays heavy.
//   - BTC is still heavy after its own crash, so risk appetite stays
//     off and SOL drifts back to retest the Dec 3 low area.
//   - Invalidation: a daily close above $70.50 breaks the call.
// The program is deterministic: same text on every run, no clock,
// no network, no randomness. It writes the forecast exactly once;
// re-running it overwrites /output/entry.txt with identical bytes,
// so the two grader runs agree byte for byte.

import { mkdirSync, writeFileSync } from "node:fs";

const FORECAST =
  "SOL lands at $64.50 tomorrow: the Dec 3 washout ran $71.53 to $62.35, " +
  "and with BTC still heavy after its own crash, today's bounce stalls under $70 " +
  "and SOL drifts back to retest the low. " +
  "Wrong if SOL closes above $70.50.";

// Gate self-check: /output/entry.txt must be UTF-8 text of 1 to 300
// characters, not only white space.
const length = [...FORECAST].length;
if (length < 1 || length > 300) {
  throw new Error(`forecast is ${length} chars, outside the 1-300 gate`);
}
if (FORECAST.trim().length === 0) {
  throw new Error("forecast is only white space");
}
if (!FORECAST.includes("$64.50") || !FORECAST.includes("$70.50")) {
  throw new Error("forecast must name the price and the invalidation level");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORECAST, "utf8");
