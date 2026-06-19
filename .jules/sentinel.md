## 2026-06-19 - Weak Random Number Generation in Card Shuffling
**Vulnerability:** Game logic involving randomness (deck shuffling) used `Math.random()`, which is not cryptographically secure and can be predictable.
**Learning:** For simulations or games where outcomes have financial value (even simulated credits), unpredictable randomness is essential to prevent outcome manipulation. The codebase uses dependency injection for random number functions (e.g. `shuffleDeck(deck, random)`), which is great for deterministic testing but shouldn't default to weak PRNG in production.
**Prevention:** Always use `crypto.getRandomValues()` to generate cryptographically secure pseudo-random numbers when game logic relies on chance (like shuffling cards or rolling dice).
