## 2026-06-02 - [Insecure Randomness in Game Logic]
**Vulnerability:** The game logic (`shuffleDeck`) was using `Math.random()` by default to shuffle the deck.
**Learning:** `Math.random()` is not a cryptographically secure pseudo-random number generator (CSPRNG). Using it for critical game functions like deck shuffling allows attackers to predict future cards, completely breaking the fairness of the game.
**Prevention:** Always use `crypto.getRandomValues()` instead of `Math.random()` for any game mechanics involving randomness that needs to be unpredictable.
