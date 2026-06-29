## 2026-06-29 - Predictable PRNGs in Game Logic
**Vulnerability:** The deck shuffling algorithm (`shuffleDeck` in `src/game/cards.js`) relied on `Math.random()`, which is a predictable pseudorandom number generator (PRNG) and not cryptographically secure.
**Learning:** Using predictable randomness in core game logic, especially for card shuffling, allows attackers to predict card draws, severely compromising the integrity of the game.
**Prevention:** Always use cryptographically secure PRNGs (CSPRNG), such as `crypto.getRandomValues()`, for any game mechanics involving randomness that affects game outcomes or fairness.
