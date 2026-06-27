## 2024-05-15 - [Insecure Randomness in Deck Shuffling]
**Vulnerability:** Game logic for deck shuffling (`src/game/cards.js`) uses `Math.random()`, which is not cryptographically secure. It allows predictability of the shuffled deck.
**Learning:** `Math.random()` should never be used for security or fairness mechanisms like card shuffling because its sequence of values can be predicted.
**Prevention:** Always use cryptographically secure PRNGs like `crypto.getRandomValues()` instead of `Math.random()` for operations requiring true randomness and fairness.
