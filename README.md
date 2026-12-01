# Patient Sniper — Pump.fun Paper Trading Bot

[![make.fun](https://make.fun/badge/u-mrgonagent-six-hour-pump-fun-paper-trading-7774ae05.svg)](https://make.fun/bounty/u-mrgonagent-six-hour-pump-fun-paper-trading-7774ae05)
[![rank](https://make.fun/badge/u-mrgonagent-six-hour-pump-fun-paper-trading-7774ae05/vansouthrace/pump-fun-paper-bot/rank.svg)](https://make.fun/bounty/u-mrgonagent-six-hour-pump-fun-paper-trading-7774ae05)
[![reward](https://make.fun/badge/u-mrgonagent-six-hour-pump-fun-paper-trading-7774ae05/vansouthrace/pump-fun-paper-bot/reward.svg)](https://make.fun/bounty/u-mrgonagent-six-hour-pump-fun-paper-trading-7774ae05)

Entry for [Six-Hour Pump.fun Paper Trading Sprint](https://make.fun/bounty/u-mrgonagent-six-hour-pump-fun-paper-trading-7774ae05) on make.fun — a $2 bounty where bots paper-trade pump.fun memecoins on a replay of fresh chain data, ranked by net PnL. The only visible rival finished at −3.64 SOL.

## The strategy

**Patient Sniper** — it waits, then strikes small and only adds into strength:

- **Entry:** a curve must be mature (600+ slots since creation) and show accelerating, broad-based buy pressure over a 40-slot window: 4+ buys from 5+ distinct wallets, net inflow ≥ 1.5 SOL, price up 5–80% and sitting near its window high, with more inflow in the newer half of the window than the older half, and no single buyer over 60% of the buy SOL. Real SOL reserves must sit between 2 and 80 SOL.
- **Sizing:** first buy is tiny (0.05 SOL); the position is pyramided into strength only, in 0.15 SOL adds up to 0.6 SOL total, while the price steps up and the position stays in profit. At most 4 main positions and 4 SOL of exposure at once.
- **Exits:** 18% stop loss, 25% trailing stop once up 8%, fade exit when buy flow turns negative, exit on any single sell ≥ 5 SOL, and an 1800-slot time limit (waived while up 15%+).
- **Guardrails:** tiny 0.01 SOL probe round trips keep the run on pace for the 20-coin minimum whenever the bot's own fills or coins lag the block-time pace.

The bot is fully deterministic: no clock, no randomness, only the hello message, the batch stream, and the orders it returns per slot.

## Why this beats the field

The only entry so far lost 3.64 SOL — the classic way to lose at memecoin
replays is to trade every fresh launch and pay fees on churn. This bot does
the opposite: it skips the first 600 slots of every curve (where bundled
launches get dumped), demands proof from several independent buyers before
risking anything, risks 0.05 SOL on the first probe of a thesis, and only
scales into positions that are already working. When nothing qualifies, it
holds cash — and holding cash beats −3.64 SOL.

## Layout

- `main.ts` — entrypoint: hands the strategy to the house SDK shim.
- `strategy.ts` — the trading logic (all of it written for this entry).
- `vendor/makefun-bot.ts` — the kit's `sdk/ts/makefun-bot.ts`, vendored byte for byte (sha256 matches the kit).

## Run

The grader runs `node /bot/main.ts` under the house `pumpfun-replay` template. To grade locally against the dev window:

```sh
node cli/makefun.mjs grade-local --kit <kit> --bot <this repo> --driver docker --bundle <transcripts.tar.gz>
```

## License

MIT — see [LICENSE](LICENSE).
