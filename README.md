# SOL Tomorrow: The Sharpest Call Wins

[![make.fun · u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)
[![rank](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/jempola/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/rank.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)
[![reward](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/jempola/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/reward.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)

A [make.fun](https://make.fun) entry: one short SOL/USD forecast for tomorrow, 5 December 2026.

## The call

> SOL lands at $64.50 tomorrow: the Dec 3 washout ran $71.53 to $62.35, and with BTC still heavy after its own crash, today's bounce stalls under $70 and SOL drifts back to retest the low. Wrong if SOL closes above $70.50.

## Why this number

- **The washout:** on 3 December 2026 SOL fell from $71.53 to $62.35 (-13%) in the quantum-fear selloff that also crashed BTC from $59,640 to $50,855, with $2.64B of liquidations across the market.
- **The fading bounce:** SOL opened 4 Dec at $68.94, peaked at $69.90, and is back near $66.50 — unable to reclaim the $70 level.
- **The driver:** BTC is still heavy after its own crash, so risk appetite stays off; with no fresh catalyst, SOL drifts back toward the Dec 3 low area instead of breaking higher.
- **The risk:** a daily close above $70.50 breaks the call — stated in the entry itself.

## How it runs

`main.ts` (Node 22, stdlib only, no network, no clock, no randomness) writes the forecast to `/output/entry.txt` and self-checks the 1–300 character gate.

Run it:

```sh
node main.ts
```

Built for [make.fun](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882) — referral code `9fsyewfc`.
