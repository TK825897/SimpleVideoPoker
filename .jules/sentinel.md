## 2026-05-31 - Weak PRNG in Game Logic
**Vulnerability:** The game used `Math.random()` to shuffle the card deck. `Math.random()` is not a cryptographically secure pseudo-random number generator (CSPRNG), making the deck order potentially predictable.
**Learning:** Game logic that involves randomness (like shuffling cards, dealing, or dice rolling) needs to be secure to prevent players from predicting outcomes, even in local simulators, as a best practice.
**Prevention:** Always use `crypto.getRandomValues()` (or other CSPRNGs depending on the environment) instead of `Math.random()` for any security-sensitive or game-critical randomness.
