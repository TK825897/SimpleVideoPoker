## 2026-06-07 - [Insecure PRNG in Deck Shuffling]
**Vulnerability:** The `shuffleDeck` function used `Math.random()` by default to shuffle the card deck. `Math.random()` is not a cryptographically secure pseudo-random number generator (CSPRNG), making the shuffle logic predictable.
**Learning:** For game logic involving randomness that dictates payout or game outcome, standard PRNGs like `Math.random()` expose the application to prediction attacks.
**Prevention:** Always use cryptographically secure PRNGs such as `crypto.getRandomValues()` for sensitive random operations like deck shuffling, token generation, or cryptographic operations.
