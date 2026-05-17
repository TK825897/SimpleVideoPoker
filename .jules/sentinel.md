## 2024-05-24 - [Insecure Randomness in Game Logic]
**Vulnerability:** The game used `Math.random()` to shuffle the deck in `src/game/cards.js`.
**Learning:** `Math.random()` is not cryptographically secure and its outputs can be predicted. In a game of chance, predicting the PRNG state allows an attacker to know the exact deck composition. The codebase leverages dependency injection, making it easy to swap the default RNG logic out while maintaining deterministic tests.
**Prevention:** Replace `Math.random()` with `crypto.getRandomValues()` for all game logic requiring randomness. When possible, inject the RNG as a parameter to retain testability.
