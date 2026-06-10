## 2026-06-10 - Insecure PRNG in Card Shuffling
**Vulnerability:** The game uses `Math.random()` to shuffle the deck, which is a predictable pseudo-random number generator and not suitable for cryptographic or security-sensitive operations like shuffling cards in a game involving bets.
**Learning:** Even in a local-only browser game without a backend, game logic involving randomness must be cryptographically secure to prevent prediction of deck state and outcomes.
**Prevention:** Always use cryptographically secure PRNGs like `crypto.getRandomValues()` instead of `Math.random()` for any game state involving cards, bets, or probabilities.
