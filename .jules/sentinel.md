## 2024-05-24 - [CRITICAL] Predictable PRNG in Game Logic
**Vulnerability:** The application used `Math.random()` as the default random number generator for the `shuffleDeck` function in `src/game/cards.js`.
**Learning:** `Math.random()` is not cryptographically secure. In games involving betting or money (even simulated), a predictable PRNG allows an attacker to deduce the internal state and predict future outcomes, such as the exact order of the deck.
**Prevention:** Always use a cryptographically secure random number generator (CSPRNG) like `crypto.getRandomValues()` for game logic involving randomness, such as card shuffling, dice rolling, or loot drops.
