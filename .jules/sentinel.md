## 2024-06-25 - Weak PRNG in Deck Shuffling
**Vulnerability:** The deck shuffling logic in `src/game/cards.js` used `Math.random()` as its default pseudo-random number generator (PRNG).
**Learning:** `Math.random()` is not cryptographically secure, which means its output is predictable. In game logic such as shuffling cards, an attacker could potentially predict the deck's sequence.
**Prevention:** Game logic involving randomness must use cryptographically secure PRNGs like `crypto.getRandomValues()` instead of `Math.random()`.
