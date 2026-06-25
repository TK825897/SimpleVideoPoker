## 2024-03-24 - Insecure Randomness in Deck Shuffling
**Vulnerability:** The `shuffleDeck` function in `src/game/cards.js` uses `Math.random()` to shuffle the deck. `Math.random()` is not cryptographically secure, meaning its output can be predicted, allowing an attacker to determine the order of cards in the deck.
**Learning:** Game logic involving randomness, such as deck shuffling, must use cryptographically secure pseudo-random number generators (CSPRNGs) to prevent prediction and manipulation.
**Prevention:** Always use `crypto.getRandomValues()` instead of `Math.random()` for security-sensitive operations or critical game logic involving randomness.
