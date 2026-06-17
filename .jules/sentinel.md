## 2024-06-17 - [Predictable PRNG in Deck Shuffling]
**Vulnerability:** The deck shuffling algorithm (`shuffleDeck` in `src/game/cards.js`) uses `Math.random()`, which is a predictable pseudo-random number generator (PRNG).
**Learning:** `Math.random()` is not cryptographically secure and its output can be predicted if a sufficient number of previous outputs are observed. This allows attackers to potentially predict the deck order and gain an unfair advantage in the video poker game.
**Prevention:** For any security-sensitive randomness, such as shuffling decks in a gambling or card game, always use a cryptographically secure pseudo-random number generator (CSPRNG) like `crypto.getRandomValues()` instead of `Math.random()`.
