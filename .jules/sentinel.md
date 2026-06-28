## 2026-06-28 - Insecure Randomness in Game Logic
**Vulnerability:** The game was using `Math.random()` to shuffle the deck. `Math.random()` is not a cryptographically secure pseudo-random number generator (CSPRNG).
**Learning:** In games involving real money or requiring fairness, standard PRNGs like `Math.random()` can be predictable, allowing attackers to guess the sequence of cards and potentially cheat.
**Prevention:** Always use a CSPRNG, such as `crypto.getRandomValues()`, for any game logic involving randomness, such as card shuffling or dice rolling, to ensure unpredictability.