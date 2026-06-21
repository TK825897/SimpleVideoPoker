## 2024-05-24 - Insecure Randomness in Deck Shuffling
**Vulnerability:** The game used `Math.random()` for shuffling cards, which is not cryptographically secure and makes the shuffle predictable.
**Learning:** Defaulting to `Math.random()` for game state logic introduces deterministic behavior that attackers could exploit to predict card sequences.
**Prevention:** Always use a cryptographically secure pseudo-random number generator (CSPRNG) like `crypto.getRandomValues()` for game logic, especially when randomness determines outcomes.
