## 2026-06-01 - Insecure Randomness in Game Logic
**Vulnerability:** The application was using `Math.random()` to shuffle the deck of cards. `Math.random()` is not a cryptographically secure pseudo-random number generator (CSPRNG), making the shuffled deck predictable.
**Learning:** Using predictable random numbers for critical game logic like shuffling allows attackers to predict outcomes, destroying the integrity of the game. Dependency injection for `randomFn` must be maintained so testing is still possible, but the default should be secure.
**Prevention:** Always use `crypto.getRandomValues()` for game logic involving randomness or shuffling instead of `Math.random()`.
