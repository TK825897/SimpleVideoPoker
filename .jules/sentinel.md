## 2024-05-24 - [Predictable PRNG in Deck Shuffling]
**Vulnerability:** The application used `Math.random()` to generate random numbers for shuffling the deck in `src/game/cards.js`.
**Learning:** `Math.random()` is not a cryptographically secure pseudorandom number generator (CSPRNG). Its state can be inferred after observing a sufficient number of outputs, which in a game like video poker, could allow an attacker to predict future deck shuffles and cards dealt, removing the element of chance.
**Prevention:** Always use cryptographically secure PRNGs, such as `crypto.getRandomValues()` in the browser, for generating random numbers that dictate critical game logic, outcomes, or cryptographic operations.
