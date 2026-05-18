## 2024-03-24 - [CRITICAL] Insecure Randomness in Game Logic
**Vulnerability:** The application uses `Math.random()` as the default random number generator for shuffling the card deck (`shuffleDeck` in `src/game/cards.js`). `Math.random()` is not cryptographically secure and predictable, which could allow an attacker to predict card sequences in the game.
**Learning:** For any critical game logic involving randomness, such as deck shuffling, predictability is a critical vulnerability.
**Prevention:** Always use cryptographically secure PRNGs like `crypto.getRandomValues()` instead of `Math.random()` for operations where unpredictability is a security requirement.
