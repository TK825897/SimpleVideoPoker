## 2024-05-24 - Cryptographically Insecure PRNG in Game Logic
**Vulnerability:** The game used `Math.random()` to shuffle the deck in `src/game/cards.js`.
**Learning:** `Math.random()` is not cryptographically secure, meaning the PRNG state can potentially be inferred by an attacker after observing a number of outputs, which allows them to predict the sequence of cards in the shuffled deck. This is a critical issue for any casino or gambling-style game.
**Prevention:** Always use a cryptographically secure pseudo-random number generator (CSPRNG) like `crypto.getRandomValues()` for shuffling decks or generating random outcomes in security-sensitive contexts.
