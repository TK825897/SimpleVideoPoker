## 2026-05-27 - Weak PRNG in Card Shuffling
**Vulnerability:** The deck shuffling logic used `Math.random()` as its default random number generator, which is not cryptographically secure.
**Learning:** `Math.random()` produces predictable sequences, which could allow a player to predict the deck order and gain an unfair advantage in a card game.
**Prevention:** Always use a cryptographically secure pseudo-random number generator (CSPRNG) like `crypto.getRandomValues()` to generate random numbers for game logic where unpredictability is required.
