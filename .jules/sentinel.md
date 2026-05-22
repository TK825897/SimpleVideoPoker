## 2026-05-22 - Cryptographically Secure PRNG for Game Logic
**Vulnerability:** Using `Math.random()` for deck shuffling (or other critical game mechanics) can lead to predictable outcomes, making the game vulnerable to exploitation.
**Learning:** `Math.random()` is not cryptographically secure. In games involving randomness with real or perceived stakes, predictability can compromise game fairness.
**Prevention:** Always use cryptographically secure PRNGs like `crypto.getRandomValues()` (in the browser) or `crypto.randomFillSync` / `crypto.randomBytes` (in Node) for shuffling decks or random number generation in security-sensitive or fairness-sensitive logic.
