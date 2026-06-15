## 2024-06-15 - [Predictable PRNG in Deck Shuffling]
**Vulnerability:** The `shuffleDeck` function used `Math.random()` as the default random number generator.
**Learning:** `Math.random()` is not cryptographically secure and produces predictable sequences of numbers. In a card game, this could theoretically allow a player to predict the deck order and outcome of the game.
**Prevention:** Always use cryptographically secure random number generators (CSPRNGs) like `crypto.getRandomValues()` for security-sensitive or core game logic involving randomness, specifically when deck shuffling or card drawing is involved.
