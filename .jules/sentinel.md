## 2024-11-20 - Insecure Randomness in Game Logic
**Vulnerability:** The application used `Math.random()` as the default fallback for generating random numbers during deck shuffling.
**Learning:** `Math.random()` is not cryptographically secure, and can allow determined players to predict future states in card games like video poker by observing a sequence of outputs.
**Prevention:** Always use cryptographically secure pseudo-random number generators (CSPRNGs) such as `crypto.getRandomValues()` for game logic involving randomness, shuffling, and any security-sensitive operations.
