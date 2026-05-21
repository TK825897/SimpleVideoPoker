## 2024-06-25 - Predictable PRNG in Deck Shuffling
**Vulnerability:** The game used `Math.random()` to shuffle the deck.
**Learning:** `Math.random()` is not cryptographically secure and can be predictable, allowing a sophisticated user to potentially predict deck outcomes in the client-side game.
**Prevention:** Always use cryptographically secure random number generators, such as `crypto.getRandomValues()`, for any logic involving random chances where fairness and unpredictability are critical, especially in card games or gambling simulations.
