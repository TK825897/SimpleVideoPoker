## 2024-11-20 - [Insecure Randomness in Deck Shuffling]
**Vulnerability:** The `shuffleDeck` function in `src/game/cards.js` defaulted to using `Math.random()`. `Math.random()` is not cryptographically secure, meaning its sequence of generated numbers can potentially be predicted, leading to an unfair advantage or exploit where the deck's order can be known in advance.
**Learning:** Game logic that involves any form of randomness essential to fairness (like shuffling cards) should not rely on standard Math functions. Predictability in these mechanics completely breaks the game's integrity.
**Prevention:** Always use cryptographically secure Pseudo-Random Number Generators (CSPRNGs) such as `crypto.getRandomValues()` for sensitive game mechanics, token generation, or security features.
