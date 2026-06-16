## 2026-06-16 - [Fix Weak Random Number Generation in Deck Shuffling]
**Vulnerability:** The deck shuffling algorithm in `src/game/cards.js` used `Math.random()`, which is a predictable pseudorandom number generator (PRNG) and not cryptographically secure.
**Learning:** Game logic involving randomness, such as shuffling a deck of cards, must use cryptographically secure PRNGs. Predictable PRNGs can allow attackers to determine the initial seed and predict future card draws, giving them an unfair advantage.
**Prevention:** Always use `crypto.getRandomValues()` instead of `Math.random()` for any security-sensitive or game-critical logic involving randomness.
