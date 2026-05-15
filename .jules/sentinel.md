## 2024-05-18 - [Weak PRNG in Card Shuffling]
**Vulnerability:** The `shuffleDeck` function in `src/game/cards.js` relied on `Math.random()` by default. This is a non-cryptographic PRNG, which is predictable and poses a severe security/fairness risk in a gambling or card game scenario where state predictability could be exploited.
**Learning:** Even simple client-side games should use secure randomness (`crypto.getRandomValues`) for critical mechanics like shuffling to prevent PRNG state inference and subsequent outcome prediction.
**Prevention:** Always default to `crypto.getRandomValues()` (wrapped into a utility function yielding `[0, 1)` if needed) instead of `Math.random()` for any security-sensitive or fairness-critical operations.
