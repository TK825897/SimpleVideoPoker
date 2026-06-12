## 2024-06-12 - Insecure Randomness in Deck Shuffling
**Vulnerability:** The game used `Math.random()` as the default random number generator for shuffling the deck. This allows an attacker to potentially predict the shuffle sequence.
**Learning:** `Math.random()` should never be used for critical game logic or security mechanisms, especially in applications where unpredictability is essential for fairness.
**Prevention:** Use cryptographically secure random number generators (CSPRNG), such as `crypto.getRandomValues()`, to generate random values for critical game mechanics like shuffling a deck.
