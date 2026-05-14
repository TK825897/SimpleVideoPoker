# Simple Video Poker

A local-only browser video poker simulator. It uses a standard 52-card deck, lets the player bet credits, hold cards, draw once, and pays out based on Jacks or Better video poker rankings.

## Run Locally

From the project directory:

```bash
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

The game is static and does not require an internet connection during play.

## Project Structure

```text
src/
  game/       Pure card, state, and poker-hand logic
  storage/    Local save/load helpers
  ui/         DOM rendering and event binding
```

## Defaults

- Starting credits: `100`
- Minimum bet: `1`
- Maximum bet: `5`
- Payout table: Jacks or Better
