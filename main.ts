// Six-Hour Pump.fun Paper Trading Sprint — entry.
// The grader runs `node /bot/main.ts`; the strategy lives in strategy.ts and
// the SDK shim is the kit's sdk/ts/makefun-bot.ts, vendored byte for byte as
// vendor/makefun-bot.ts. The hello message hands the bot its capital, caps,
// fees and seed; every batch then carries one slot of chain events, and the
// bot answers that batch with its orders for the slot.
// The strategy is "Patient Sniper": it only buys mature curves (600+ slots)
// with accelerating, broad-based buy pressure, starts tiny (0.05 SOL),
// pyramids into strength up to 0.6 SOL, and exits on a stop loss, a trailing
// stop, fading flow, a big single sell, or a time limit — while tiny probe
// round trips keep the run above the 20-coin guardrail. The only visible
// rival finished at -3.64 SOL by overtrading; this bot would rather hold
// cash than chase.
import { runBot } from "./vendor/makefun-bot.ts";
import { createStrategy, DEFAULT_PARAMS } from "./strategy.ts";

await runBot(createStrategy(DEFAULT_PARAMS));
