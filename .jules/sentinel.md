## 2026-06-14 - Insecure Randomness in Game Logic
**Vulnerability:** The application was using `Math.random()` to shuffle the deck of cards in `src/game/cards.js`.
**Learning:** `Math.random()` is not cryptographically secure, which means the sequence of "random" numbers can be predicted by an attacker. For game logic involving randomness that dictates winnings or losses, this is a critical vulnerability.
**Prevention:** Always use cryptographically secure pseudo-random number generators (CSPRNG), such as `crypto.getRandomValues()` in browser environments or the equivalent `crypto` module in Node.js, when generating random values for security-sensitive logic, including gambling games.
