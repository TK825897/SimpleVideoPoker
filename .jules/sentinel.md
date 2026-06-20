## 2024-06-20 - Insecure Random Number Generation in Game Logic
**Vulnerability:** The deck shuffling function `shuffleDeck` used the non-cryptographically secure `Math.random()` by default, making card deals predictable and vulnerable to exploitation.
**Learning:** Default pseudo-random number generators like `Math.random()` are predictable and must not be used for security-sensitive game logic such as deck shuffling.
**Prevention:** Always use a Cryptographically Secure Pseudo-Random Number Generator (CSPRNG) like `crypto.getRandomValues()` for game state randomness.
